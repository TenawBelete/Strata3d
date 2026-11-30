/* Eutopia4D: OpenGeoWorld's road builder (src/roads.js, MIT, Urban Geo Analytics) on the real 3D city.
   OpenStreetMap streets around a point become ribbons that follow the ground of the Google tiles:
   carriageway (dashed centre line on 2+ lane roads), sidewalks, footways, paths, bridges; tunnels skipped.
   Ground height: rays cast down onto the tiles on a 2 m grid, then the 30th percentile in a 5 x 5 window
   (cars, trees and walls stand above the ground, so a low value is the street surface).
   Sidewalks where OSM has no sidewalk tag are assumed from the street type, as in OpenGeoWorld. */
import { buildRoads, createRoadKit } from './src/roads.js';

const EPS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://overpass.kumi.systems/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter'];
const W = { motorway: 14, trunk: 12, primary: 10, secondary: 8, tertiary: 7, unclassified: 5.5, residential: 6, living_street: 5, service: 4, pedestrian: 6, track: 3, footway: 2, path: 1.5, cycleway: 2 };

function overpass(q){
  const ctl = [];
  const via = ep => { const c = new AbortController(); ctl.push(c); const to = setTimeout(() => c.abort(), 60000);
    return fetch(ep, {method: 'POST', body: 'data=' + encodeURIComponent(q), signal: c.signal}).then(r => { clearTimeout(to); if (!r.ok) throw new Error('overpass ' + r.status); return r.json(); }); };
  return new Promise((res, rej) => { let left = EPS.length, last, won = false; const timers = [];
    EPS.forEach((ep, i) => timers.push(setTimeout(() => { if (won){ return; }
      via(ep).then(v => { if (won) return; won = true; timers.forEach(clearTimeout); ctl.forEach(c => { try { c.abort(); } catch(e){} }); res(v); },
        e => { last = e; if (--left === 0 && !won) rej(last); }); }, i*1200))); });
}

function osmRoad(el){
  const t = el.tags || {}, hw = (t.highway || '').replace(/_link$/, '');
  if (!(hw in W) || !el.geometry) return null;
  const lanes = parseFloat(t.lanes) || 0, width = parseFloat(t.width) || (lanes ? lanes*3.2 : W[hw]);
  const footway = /footway|cycleway|pedestrian/.test(hw), path = /path|track/.test(hw);
  const sw = (t.sidewalk || t['sidewalk:both'] || '').toLowerCase();
  const assumed = /primary|secondary|tertiary|residential|living_street|unclassified/.test(hw) && !sw;
  return { line: el.geometry.map(p => [p.lat, p.lon]), width, lanes: lanes || (width >= 6 ? 2 : 1), kind: footway ? 'footway' : path ? 'path' : 'road',
    sides: { left: sw === 'both' || sw === 'left' || assumed, right: sw === 'both' || sw === 'right' || assumed },
    bridge: !!t.bridge && t.bridge !== 'no', tunnel: !!t.tunnel && t.tunnel !== 'no', layer: +t.layer || 0 };
}

export async function build(S, lat, lon, R = 250, say = () => {}){
  const T = S.THREE, tiles = S.tiles, ell = tiles.ellipsoid;
  const kx = 111320*Math.cos(lat*Math.PI/180), ky = 110574;
  say('3D roads: asking OpenStreetMap…');
  const key = 'strata8.ogw-roads.' + lat.toFixed(4) + ',' + lon.toFixed(4) + ',' + R;
  let els; try { els = JSON.parse(localStorage.getItem(key) || 'null'); } catch(e){}
  if (!els){
    const q = `[out:json][timeout:25];way(around:${R*1.3},${lat},${lon})["highway"]["area"!="yes"];out geom tags;`;
    els = (await overpass(q)).elements || [];
    try { localStorage.setItem(key, JSON.stringify(els.map(e => ({tags: e.tags, geometry: e.geometry})))); } catch(e){}
  }
  const roads = els.map(osmRoad).filter(Boolean).map(r => ({...r, line: r.line.map(([la, lo]) => [(lo - lon)*kx, (la - lat)*ky])}));
  // world frame at the anchor: x east, y up, z south (OpenGeoWorld's glTF frame)
  tiles.group.updateMatrixWorld(true);
  const E = (la, lo, h) => { const p = new T.Vector3(); ell.getCartographicToPosition(la*Math.PI/180, lo*Math.PI/180, h, p); return p.applyMatrix4(tiles.group.matrixWorld); };
  const O = E(lat, lon, 0), up = E(lat, lon, 1).sub(O).normalize(), north = E(lat + 1e-5, lon, 0).sub(O); north.addScaledVector(up, -north.dot(up)).normalize();
  const east = new T.Vector3().crossVectors(north, up).normalize();
  // ground: a smooth road surface instead of the raw tiles (cars, trees and kerbs make the tiles bumpy).
  // 1) every 2.5 m along each street: 5 rays down (centre, both sides, ahead, behind), the median;
  // 2) gaps (tiles not loaded there) filled along the street; 3) median + average along the street;
  // 4) one shared height field from all streets, so crossing streets meet at the same height.
  say('3D roads: measuring the ground under ' + roads.length + ' streets…');
  const meshes = []; tiles.group.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
  const rc = new T.Raycaster(); rc.far = 700; const dn = up.clone().negate(), top0 = new T.Vector3();
  const ray = (e, n) => { top0.copy(O).addScaledVector(east, e).addScaledVector(north, n).addScaledVector(up, 1200);
    rc.set(top0, dn); const h = rc.intersectObjects(meshes, false)[0]; return h ? 1200 - h.distance : NaN; };
  const STEP = 2.5, stations = []; let rays = 0, lastYield = performance.now();
  for (const r of roads){
    if (r.tunnel) continue;
    const L = r.line, pts = [];
    for (let i = 0; i < L.length - 1; i++){ const [a, b] = [L[i], L[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.ceil(d/STEP));
      for (let j = 0; j < k; j++) pts.push([a[0] + (b[0] - a[0])*j/k, a[1] + (b[1] - a[1])*j/k, (b[0] - a[0])/(d || 1), (b[1] - a[1])/(d || 1)]); }
    const last = L[L.length - 1], pl = pts[pts.length - 1]; pts.push([last[0], last[1], pl ? pl[2] : 1, pl ? pl[3] : 0]);
    const off = Math.max(1, r.width/3), h = [];
    for (const [e, n, ux, uy] of pts){
      if (Math.abs(e) > R*1.25 || Math.abs(n) > R*1.25){ h.push(NaN); continue; }
      const v = [ray(e, n), ray(e - uy*off, n + ux*off), ray(e + uy*off, n - ux*off), ray(e + ux*1.2, n + uy*1.2), ray(e - ux*1.2, n - uy*1.2)].filter(Number.isFinite).sort((a, b) => a - b);
      rays += 5; h.push(v.length ? v[Math.floor((v.length - 1)/2)] : NaN);
      if (performance.now() - lastYield > 40){ await new Promise(res => setTimeout(res, 0)); lastYield = performance.now(); }
    }
    // fill gaps along the street (linear between known stations, flat at the ends)
    const known = h.map((v, i) => Number.isFinite(v) ? i : -1).filter(i => i >= 0);
    if (!known.length) continue;
    for (let i = 0; i < h.length; i++) if (!Number.isFinite(h[i])){
      let a = -1, b = -1; for (const k of known){ if (k < i) a = k; else { b = k; break; } }
      h[i] = a < 0 ? h[b] : b < 0 ? h[a] : h[a] + (h[b] - h[a])*(i - a)/(b - a); }
    // smooth: median of 7, then average of 5 (about 15 m and 10 m)
    const med = h.map((_, i) => { const w = h.slice(Math.max(0, i - 3), i + 4).sort((a, b) => a - b); return w[w.length >> 1]; });
    const sm = med.map((_, i) => { const w = med.slice(Math.max(0, i - 2), i + 3); return w.reduce((a, b) => a + b, 0)/w.length; });
    pts.forEach((p, i) => stations.push([p[0], p[1], sm[i], Math.max(4, r.width/2 + 3)]));
  }
  // shared height field: inverse-distance average of the stations within reach (spatial hash, 8 m cells)
  const HC = 8, hash = new Map();
  for (const s of stations){ const k = Math.floor(s[0]/HC) + ',' + Math.floor(s[1]/HC); if (!hash.has(k)) hash.set(k, []); hash.get(k).push(s); }
  const allMed = stations.map(s => s[2]).sort((a, b) => a - b)[stations.length >> 1] ?? 700;
  const terrainAt = (e, n) => { let sw = 0, sh = 0, best = null, bd = 1e9; const ci = Math.floor(e/HC), cj = Math.floor(n/HC);
    for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++){ const list = hash.get((ci + di) + ',' + (cj + dj)); if (!list) continue;
      for (const s of list){ const d = Math.hypot(s[0] - e, s[1] - n); if (d < bd){ bd = d; best = s; } if (d > s[3]*2) continue; const w = 1/(0.5 + d*d); sw += w; sh += w*s[2]; } }
    return (sw ? sh/sw : best ? best[2] : allMed) + 0.12; };
  const raw = {size: rays};
  const kit = createRoadKit();
  const built = buildRoads(roads, { terrainAt, size: R, kit });
  // unlit materials, like the photographed tiles; drawn just in front of the tile surface
  const group = new T.Group(); group.name = 'ogw-roads';
  group.matrixAutoUpdate = false; group.matrix.makeBasis(east, up, north.clone().negate()).setPosition(O);
  for (const [mat, p] of built.parts){
    if (!p.pos.length) continue;
    // drop triangles where the ground is unknown (tiles not loaded there yet)
    const pos = [], uv = [];
    for (let t = 0; t < p.pos.length; t += 9){ let ok = true; for (let k = 0; k < 9; k++) if (!Number.isFinite(p.pos[t + k])){ ok = false; break; }
      if (ok){ for (let k = 0; k < 9; k++) pos.push(p.pos[t + k]); for (let k = 0; k < 6; k++) uv.push(p.uv[t/9*6 + k]); } }
    if (!pos.length) continue;
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    const m = new T.MeshBasicMaterial({ map: mat.map, color: 0xc8c8c8, side: mat.side, alphaTest: mat.alphaTest || 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 });
    // draw order where ribbons overlap: sidewalks and paths under, roads over, centre lines on top
    const rank = {sidewalk: 0, path: 1, paved: 1, bridge: 1, road: 2, 'road-line': 3}[mat.name] ?? 1;
    m.polygonOffsetFactor = -2 - rank; m.polygonOffsetUnits = -6 - 4*rank;
    const mesh = new T.Mesh(g, m); mesh.name = mat.name; mesh.renderOrder = 10 + rank; group.add(mesh);
  }
  group.updateMatrixWorld(true);
  S.scene.add(group);
  say('3D roads: ' + built.count + ' streets built from OpenStreetMap (' + raw.size + ' ground rays)');
  return group;
}
