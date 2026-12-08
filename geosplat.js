/* Eutopia4D — a 3D capture (Gaussian splat) placed on the real Earth.

   Opened by strata8.html?gsplat=<name>. Reads, from captures/<name>/:
     geo.json       COLMAP -> local east/north/up metres (tools/splat/geo.py: from the photos' GPS,
                    or tools/splat/fit_footprint.py: from an OpenStreetMap outline)
     versions.json  every cleaned build of the splat (newest last); &sv=N opens version N
     <file>.spz     the splat itself, in COLMAP coordinates
   East/north come from the fit. Height is snapped to Google's ground: under every camera the ground the
   photos saw is compared with a ray cast onto Google's mesh, and the median difference is used.
   Inside the captured area Google's own mesh is cut away so the capture replaces it.

   Keys: G walk here · R filmed route (if any) · V overview · H capture on/off · C cut on/off · T Google on/off
         B next version · Esc leave a walk                                                                  */

const SPARK_URL = 'https://esm.sh/@sparkjsdev/spark@2.4.0?external=three';
const EYE = 1.6;                       // metres: camera height above the ground in the photos
let FOV = 50;                          // the app's own field of view, restored after a photo view

export async function start(S, name) {
  const T = S.THREE;
  while (!S.tiles) await sleep(300);
  const query = new URLSearchParams(location.search);
  const dir = 'captures/' + name + '/';
  const ui = card(name);

  // ---- load --------------------------------------------------------------------------------------
  const geoFile = dir + 'geo' + (query.get('geo') ? '.' + query.get('geo') : '') + '.json';
  const [geo, Spark, versions, meta] = await Promise.all([
    fetch(geoFile, { cache: 'no-store' }).then(r => r.json()),
    import(SPARK_URL),
    fetch(dir + 'versions.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null),
    fetch('captures/index.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null)
      .then(ix => ix && (ix.captures || []).find(c => c.name === name)).catch(() => null)]);
  ui.title(meta && meta.title || pretty(name), meta && meta.place || (geo.kind === 'aerial' ? 'drone capture' : 'on-foot capture'));
  const api = window.__geosplat = { geo };
  FOV = S.camera.fov;

  // ---- frames: local east/north/up metres -> world ------------------------------------------------
  const tiles = S.tiles, ell = tiles.ellipsoid;
  tiles.group.updateMatrixWorld(true);
  const world = (lat, lon, h) => { const p = new T.Vector3(); ell.getCartographicToPosition(lat*Math.PI/180, lon*Math.PI/180, h, p); return p.applyMatrix4(tiles.group.matrixWorld); };
  const O = world(geo.lat0, geo.lon0, 0), up = world(geo.lat0, geo.lon0, 1).sub(O).normalize();
  const north = world(geo.lat0 + 1e-5, geo.lon0, 0).sub(O); north.addScaledVector(up, -north.dot(up)).normalize();
  const east = new T.Vector3().crossVectors(north, up).normalize();
  const W = new T.Matrix4().makeBasis(east, north, up).setPosition(O);
  const enu = (x, y, z) => new T.Vector3(x, y, z).applyMatrix4(W);
  const M = new T.Matrix4().fromArray(geo.M);                    // COLMAP -> ENU (relative to the GPS mean height)
  const aerial = geo.kind === 'aerial', zc = geo.h0_gps;
  const cams = geo.cams_enu_ground;                              // [east, north, up, ground under the camera]
  const cx = avg(cams.map(c => c[0])), cy = avg(cams.map(c => c[1]));
  let gGround = zc;                                              // Google's ground height at the centre, once measured

  function overview() {
    route.stop(false);
    if (S.walk.on) S.exitWalk();
    if (S.controls) S.controls.enabled = true;
    S.camera.fov = FOV;
    const d = aerial ? 380 : 75, h = aerial ? 300 : 45;
    aim(enu(cx, cy - d, gGround + h), enu(cx, cy, gGround + (aerial ? 0 : 8)), 0.3);
  }
  function aim(from, to, near) {
    S.camera.position.copy(from); S.camera.up.copy(up); S.camera.lookAt(to);
    S.camera.near = near; S.camera.updateProjectionMatrix(); S.camera.updateMatrixWorld();
  }

  // ---- filmed route (captures that come with the video's camera path) -----------------------------
  const route = await filmedRoute(T, S, geo, dir, M, enu, up, ui, overview);

  // start high above the site so Google streams the tiles the height snap needs
  aim(enu(cx, cy - 500, zc + 1500), enu(cx, cy, zc), 1);

  // ---- the splat and its versions -----------------------------------------------------------------
  // Precision: the map works in Earth-centred metres (millions), where the GPU's 32-bit floats step in half
  // metres and splats smear into streaks. So the splats live in their own small scene around the capture's
  // origin O, drawn right after the map with a copy of the camera shifted by -O (in JavaScript's 64-bit
  // floats). Same view, same depth buffer, so the map still hides and is hidden by the splats correctly.
  const splatScene = new T.Scene(), splatCam = new T.PerspectiveCamera();
  const spark = new Spark.SparkRenderer({ renderer: S.renderer }); splatScene.add(spark);
  const W0 = W.clone().setPosition(0, 0, 0);                    // ENU -> world rotation, origin at O
  renderHooks(S.renderer, S).post.push({ order: 10, fn: (camera, draw) => {
    splatCam.copy(camera, false); splatCam.position.sub(O); splatCam.updateMatrixWorld(true);   // not its children (rain, effects)
    draw(splatScene, splatCam);
  } });
  let vi = versions ? Math.max(0, versions.findIndex(v => v.v === +query.get('sv'))) : -1;
  if (versions && !query.get('sv')) {                 // newest full build (light builds are there for slow devices)
    vi = versions.length - 1;
    for (let k = versions.length - 1; k >= 0; k--) if (!/^Light build/.test(versions[k].note || '')) { vi = k; break; }
  }
  // phones and small laptops get the version's small build (about a third of a million points) when there is one
  const small = query.get('lite') === '1' || (query.get('lite') !== '0' &&
    (window.STRATA_TIER === 'low' || matchMedia('(pointer: coarse)').matches || (navigator.deviceMemory || 8) <= 4));
  const fileOf = i => dir + (i >= 0 ? ((small && versions[i].mobile) || versions[i].file) : name + '.spz');
  // the part of a version beyond the photos' coverage (far trees, background): shown on foot, hidden in flight
  const outerOf = i => (i >= 0 && !small && versions[i].outer) ? dir + versions[i].outer : null;
  let mesh = newMesh(fileOf(vi)), lift = 0, outer = outerOf(vi) ? newMesh(outerOf(vi), true) : null;
  function newMesh(url, quiet) {
    const m = new Spark.SplatMesh({ url, onProgress: quiet ? undefined : e => {
      if (e.loaded) ui.status(e.total && e.loaded >= e.total ? 'Preparing the 3D view… (a few seconds)' :
        'Loading the 3D capture… ' + (e.total ? Math.round(e.loaded*100/e.total) + '% of ' + (e.total/1e6).toFixed(0) : (e.loaded/1e6).toFixed(0)) + ' MB');
    } });
    m.frustumCulled = false; return m;
  }
  function place(dz) {
    lift = dz;
    new T.Matrix4().multiplyMatrices(W0, new T.Matrix4().makeTranslation(0, 0, zc + dz)).multiply(M)
      .decompose(mesh.position, mesh.quaternion, mesh.scale);
    mesh.updateMatrixWorld(true);
    if (outer) { outer.position.copy(mesh.position); outer.quaternion.copy(mesh.quaternion); outer.scale.copy(mesh.scale); outer.updateMatrixWorld(true); }
  }
  place(0); splatScene.add(mesh); if (outer) splatScene.add(outer);
  ui.status('Loading the capture and the map…');
  let haveSplat = true;
  try { await mesh.initialized; } catch (e) { haveSplat = false; mesh.visible = false; ui.status('Could not load the capture file.'); }
  let manual = false;                                 // the person picked a version: leave it alone
  ui.versions(versions, vi, i => { manual = true; setVersion(i); });

  async function setVersion(i) {
    if (!versions || i === vi) return;
    ui.status('Loading version ' + versions[i].v + '…');
    const next = newMesh(fileOf(i)), visible = mesh.visible;
    await next.initialized;
    if (outer) { splatScene.remove(outer); outer.dispose && outer.dispose(); outer = null; }
    if (outerOf(i)) { outer = newMesh(outerOf(i), true); splatScene.add(outer); }
    maskFor(i);
    const old = mesh; mesh = next; vi = i; place(lift); mesh.visible = visible;
    splatScene.add(mesh); splatScene.remove(old); old.dispose && old.dispose();
    api.mesh = mesh; ui.versions(versions, vi, k => { manual = true; setVersion(k); }); ui.stats(stats()); ui.status('');
  }

  // ---- smooth walking: on a machine that can't draw the full build fast enough on foot, switch once to its
  // light build (same capture, the most visible third of the points). Picking a version by hand turns this off.
  (function smooth() {
    let frames = 0, since = performance.now(), done = false;
    const tick = () => {
      const w = S.walk, onFoot = w.on && w.mode === 'run' && w.h < 8 && mesh.visible;
      if (!onFoot || manual || done || !versions) { frames = 0; since = performance.now(); }
      else if (++frames, performance.now() - since > 4000) {
        const fps = frames*1000/(performance.now() - since); frames = 0; since = performance.now();
        if (fps < 24) {
          done = true;
          const cur = versions[vi].v, li = versions.findIndex(v => (/^Light build of v(\d+)/.exec(v.note || '') || [])[1] == cur);
          if (li >= 0) setVersion(li).then(() => ui.status('Light build for smooth walking (' + Math.round(fps) + ' fps on the full one) · B or the list to change'));
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();

  // ---- height: snap to Google's ground ------------------------------------------------------------
  // The lowest surface straight down is the ground: under trees, pergolas and bridges the first hit is a roof.
  const ray = new T.Raycaster();
  const googleZ = (x, y) => {
    ray.set(enu(x, y, zc + 3000), up.clone().negate()); ray.far = 6000; ray.firstHitOnly = false;
    const hits = ray.intersectObject(tiles.group, true);
    return hits.length ? hits[hits.length - 1].point.clone().sub(O).dot(up) : null;
  };
  let diffs = [];
  function measure(step = 1) {                                   // -> median Google ground, fills diffs
    const gz = []; diffs = [];
    for (let i = 0; i < cams.length; i += step) {
      const c = cams[i];
      if (c[3] === null) continue;
      const g = googleZ(c[0], c[1]); if (g === null) continue;
      gz.push(g); diffs.push(g - (c[3] + zc));
    }
    return gz.length ? median(gz) : null;
  }
  const need = Math.min(25, Math.ceil(cams.length*0.6));
  // Coarse tiles sag far below the real surface: measure, fly lower over the site, measure again until stable.
  for (const above of [400, 120]) {
    let prev = null, stable = 0;
    for (let k = 0; k < 45 && stable < 3; k++) {
      await sleep(900);
      const g = measure(); if (g === null || diffs.length < need) continue;
      aim(enu(cx, cy - above*1.2, g + above), enu(cx, cy, g), 1);
      stable = (prev !== null && Math.abs(g - prev) < 0.25) ? stable + 1 : 0; prev = g;
      ui.status('Matching the map’s ground… ' + Math.round(above) + ' m up');
    }
  }
  { const g = measure(); if (g !== null) gGround = g; }
  let shift = diffs.length ? median(diffs) : 0;
  let spread = diffs.length ? median(diffs.map(v => Math.abs(v - shift))) : null;
  place(shift); overview();
  Object.assign(api, { heightOffset: shift, groundSpread: spread, groundSamples: diffs.length });

  // ---- cut Google's mesh where the capture replaces it --------------------------------------------
  // Cut wherever the capture has content: on foot the photos see far past the path (the pipeline keeps
  // 120 m), from a drone about the flown area. Where both overlap, the map shows through thin surfaces.
  const r90 = sorted(cams.map(c => Math.hypot(c[0] - cx, c[1] - cy)))[Math.floor(cams.length*0.9)];
  const rCut = geo.cut_radius || (aerial ? Math.max(20, r90 + 6) : Math.max(120, r90 + 60));   // = the pipeline's crop
  const centre = enu(cx, cy, gGround);
  // Google's ground goes too: where both grounds overlap they fight in the depth buffer (a checkered pattern).
  const cut = googleCut(T, tiles, centre, up, rCut, aerial ? [-6, 80] : [-6, 30], { O, east, north });
  let cutWanted = true;
  // A version may carry a coverage mask (1 m grid of where the photos pin the ground down). In the air the
  // map is then cut only there, so the area around the walked path shows Google's map, not a pale hole.
  async function maskFor(i) {
    const f = versions && i >= 0 && versions[i].mask;
    cut.setMask(f ? await fetch(dir + f, { cache: 'no-cache' }).then(r => r.json()).catch(() => null) : null);
  }
  maskFor(vi);
  // On foot only: from the air an on-foot capture never saw roofs and backyards, so Google stays whole.
  loop(() => {
    const d = S.camera.position.clone().sub(centre), h = d.dot(up), hz = d.addScaledVector(up, -h).length();
    // in the air the map is cut only where the photos pin the ground down (no pale hole around the path);
    // on foot the whole circle stays cut: Google's own trees and roofs would cross the photographed scene
    const fly = cut.hasMask && h > 6;
    cut.maskOn = fly;
    cut.foot = cut.hasMask; cut.groundZ = zc + lift;              // the map's flat ground stays as a floor under the capture
    if (outer) outer.visible = mesh.visible && !fly;
    cut.on = cutWanted && mesh.visible && (aerial || fly || (h < 40 && hz < rCut*1.6));
    window.__captureDaylight = mesh.visible && h < 40 && hz < rCut*1.2;   // keep the photos' real colours on foot
  });
  // Walking: Google's tree blobs inside the cut are invisible, so they must not stop or lift the walker.
  window.__hitFilter = p => !cut.on || !cut.contains(p);

  // Tiles keep refining after the first snap (a coarse tile can read 100 m off and still look 'stable'):
  // re-measure for up to three minutes and follow Google's ground if it moves. Each check casts a ray per photo
  // into the map, which froze the page for about a quarter of a second, so it now samples about 60 photos,
  // every 3 s, and stops once the ground has held still for five checks in a row.
  const t0 = performance.now(), step = Math.max(1, Math.floor(cams.length/60));
  let still = 0;
  (function refine() {
    if (performance.now() - t0 > 180000 || still >= 5) return;
    const g = measure(step);
    if (g !== null && diffs.length >= Math.min(need, 20)) {
      const m = median(diffs);
      if (Math.abs(m - lift) > 0.3) { place(m); gGround = g; centre.copy(enu(cx, cy, g)); api.heightOffset = shift = m; still = 0; } else still++;
      spread = median(diffs.map(v => Math.abs(v - m))); Object.assign(api, { groundSamples: diffs.length, groundSpread: spread }); ui.stats(stats());
    }
    setTimeout(refine, 3000);
  })();

  // ---- walk where the photographer stood ----------------------------------------------------------
  let spot = 0;
  const bySouth = cams.slice().sort((a, b) => a[1] - b[1]);
  // Photo spots: where a photo was taken, looking where it looked (sideways photos, not the ground shots).
  const photoSpots = geo.cams_view ? cams.map((c, i) => i).filter(i => geo.cams_view[i][2] > -0.35) : [];
  const spotList = photoSpots.length ? Array.from({ length: Math.min(8, photoSpots.length) }, (_, k) => photoSpots[Math.floor((k + 0.5)*photoSpots.length/Math.min(8, photoSpots.length))]) : [];
  function photoPose(i) {
    const c = cams[i], v = geo.cams_view[i];
    return { eye: enu(c[0], c[1], c[2] + zc + api.heightOffset), look: new T.Vector3(v[0], v[1], v[2]) };
  }
  function walkHere() {
    if (route.spot(spot)) { spot++; return; }
    if (spotList.length) {
      const k = spot++ % spotList.length, { eye, look } = photoPose(spotList[k]);
      if (S.walk.on) S.exitWalk();
      S.camera.fov = FOV; S.camera.updateProjectionMatrix();
      S.enterWalk('run', eye.clone().addScaledVector(up, -1.75));
      S.walk.yaw = Math.atan2(look.x, look.y); S.walk.pitch = Math.asin(T.MathUtils.clamp(look.z, -0.6, 0.6));
      ui.status('Walking from photo ' + (k + 1) + ' of ' + spotList.length + ' · G for the next one');
      return;
    }
    spot++;
    const c = bySouth[[0.08, 0.5, 0.9].map(f => Math.floor(bySouth.length*f))[(spot - 1) % 3]];
    const ground = (c[3] != null ? c[3] : c[2] - EYE) + zc + api.heightOffset;
    if (S.walk.on) S.exitWalk();
    S.enterWalk('run', enu(c[0], c[1], ground));
    S.walk.yaw = Math.atan2(cx - c[0], cy - c[1]); S.walk.pitch = 0.05;
    ui.status('Walking · spot ' + ((spot - 1) % 3 + 1) + ' of 3 · G for the next one');
  }

  // ---- controls -----------------------------------------------------------------------------------
  const actions = {
    walk: walkHere,
    overview,
    splat: () => { mesh.visible = !mesh.visible; sync(); },
    cut: () => { cutWanted = !cutWanted; sync(); },
    google: () => { tiles.group.visible = !tiles.group.visible; sync(); },
    route: () => route.toggle(),
    next: () => { manual = true; versions && setVersion((vi + 1) % versions.length); },
  };
  const sync = () => ui.pressed({ splat: mesh.visible, cut: cutWanted, google: tiles.group.visible });
  ui.actions(actions, route.available, route.stops);
  sync();
  const KEYS = { g: 'walk', v: 'overview', h: 'splat', c: 'cut', t: 'google', r: 'route', b: 'next' };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') route.stop(true);
    else if (KEYS[k] && (k !== 'r' || route.available)) actions[KEYS[k]]();
  });

  function stats() {
    const n = mesh.numSplats || mesh.packedSplats?.numSplats;
    return [
      ['Points', n ? n.toLocaleString() : '—'],
      ['Photos', geo.cameras + (geo.method ? '' : ' · ' + geo.inliers + ' agree with GPS')],
      ['Placement', geo.resid_h_median == null ? (geo.method || '—')
        : (geo.method ? 'outline fit ' : 'GPS ') + '±' + geo.resid_h_median.toFixed(1) + ' m'],
      ['Height', diffs.length ? 'matched to the map ±' + (spread ?? 0).toFixed(1) + ' m' : 'no map ground found'],
    ];
  }
  ui.stats(stats());
  ui.status(haveSplat ? 'Ready · press G to walk' : 'Could not load the capture file.');
  function viewFromPhoto(which) {
    const i = typeof which === 'number' ? which : (geo.cams_names || []).indexOf(which);
    if (!geo.cams_view || i < 0) return false;
    const { eye, look } = photoPose(i), u = geo.cams_up ? geo.cams_up[i] : [0, 0, 1];
    route.stop(false); if (S.walk.on) S.exitWalk(); if (S.controls) S.controls.enabled = false;
    const upW = enu(u[0], u[1], u[2]).sub(enu(0, 0, 0)).normalize(), dirW = enu(look.x, look.y, look.z).sub(enu(0, 0, 0)).normalize();
    S.camera.position.copy(eye); S.camera.up.copy(upW); S.camera.lookAt(eye.clone().add(dirW));
    if (geo.vfov) S.camera.fov = geo.vfov;
    S.camera.near = 0.1; S.camera.updateProjectionMatrix(); S.camera.updateMatrixWorld();
    ui.status('Seen from photo ' + (geo.cams_names ? geo.cams_names[i] : i) + ' · V to leave');
    return true;
  }
  Object.assign(api, { spark, viewFromPhoto, cut, cutRadius: rCut, setCut: v => { cutWanted = !!v; sync(); }, walkHere, googleZ, haveSplat, setVersion,
    mesh, overview, enu, up, get version() { return versions ? versions[vi].v : null; } });
  // Open at ground level from the capture's best photo spot (start_photo in captures/index.json): from above,
  // the edges the photos never saw show as haze. ?view=above keeps the view from above.
  const startPhoto = query.get('view') === 'above' || query.get('photo') ? null : meta && meta.start_photo;
  if (haveSplat && startPhoto && viewFromPhoto(startPhoto)) ui.status('Ready · press G to walk · V for the view from above');
}

// ===================================================================================================
// Google mesh cut: a vertical cylinder around the capture where the map's own surfaces are discarded.
function googleCut(T, tiles, centre, up, radius, [hMin, hMax], frame) {
  const blank = new T.DataTexture(new Uint8Array([0]), 1, 1, T.RedFormat, T.UnsignedByteType); blank.needsUpdate = true;
  const u = { uGsOn: { value: 1 }, uGsC: { value: centre }, uGsUp: { value: up.clone() }, uGsR: { value: radius }, uGsH: { value: new T.Vector2(hMin, hMax) },
    uGsMOn: { value: 0 }, uGsM: { value: blank }, uGsMB: { value: new T.Vector4(0, 0, 1, 1) },
    uGsO: { value: frame.O.clone() }, uGsE: { value: frame.east.clone() }, uGsN: { value: frame.north.clone() },
    uGsFoot: { value: 0 }, uGsG: { value: blank }, uGsGB: { value: new T.Vector4(0, 0, 1, 1) }, uGsGz: { value: 0 } };
  let groundTex = null;
  let mask = null;
  const done = new WeakSet();
  const patch = root => root.traverse(o => {
    if (!o.isMesh || !o.material) return;
    for (const mat of [o.material].flat()) {
      if (done.has(mat)) continue; done.add(mat);
      const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
      mat.customProgramCacheKey = () => key + '|gs-cut';
      mat.onBeforeCompile = function (sh, r) {
        if (prev) prev.call(this, sh, r);
        Object.assign(sh.uniforms, u);
        // the map's ground stays as a floor under the capture, pushed to 60 cm below the surveyed ground so
        // the photographed ground always draws on top and any gap between splats shows ground, not sky
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vGsW,vGsV; uniform float uGsOn,uGsR,uGsFoot,uGsGz; uniform vec3 uGsC,uGsUp,uGsO,uGsE,uGsN; uniform vec4 uGsGB; uniform sampler2D uGsG;')
          .replace('#include <project_vertex>',
            'if(uGsOn>0.5&&uGsFoot>0.5){ vec3 w=(modelMatrix*vec4(transformed,1.0)).xyz; vec3 d=w-uGsC; float h=dot(d,uGsUp); vec3 hz=d-h*uGsUp;' +
            ' if(dot(hz,hz)<uGsR*uGsR){ vec3 q=w-uGsO; vec2 gv=(vec2(dot(q,uGsE),dot(q,uGsN))-uGsGB.xy)/uGsGB.zw;' +
            '  float gz=(gv.x>=0.0&&gv.y>=0.0&&gv.x<1.0&&gv.y<1.0) ? texture2D(uGsG,gv).r+uGsGz : dot(uGsC-uGsO,uGsUp);' +
            '  float z=dot(q,uGsUp); if(z<gz+1.2){ float drop=max(0.4,z-(gz-0.6));' +
            '   transformed-=normalize((inverse(modelMatrix)*vec4(uGsUp,0.0)).xyz)*drop/length((modelMatrix*vec4(1.0,0.0,0.0,0.0)).xyz); } } }\n' +
            '#include <project_vertex>\nvGsW=(modelMatrix*vec4(transformed,1.0)).xyz; vGsV=mvPosition.xyz;');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float uGsOn,uGsR,uGsMOn,uGsFoot,uGsGz; uniform vec2 uGsH; uniform vec3 uGsC,uGsUp,uGsO,uGsE,uGsN; uniform vec4 uGsMB,uGsGB; uniform sampler2D uGsM,uGsG; varying vec3 vGsW,vGsV;')
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' +
            'if(uGsOn>0.5){ vec3 d=vGsW-uGsC; float h=dot(d,uGsUp); bool inside; bool inMask=false;' +
            ' vec3 q=vGsW-uGsO; vec2 en=vec2(dot(q,uGsE),dot(q,uGsN));' +
            ' if(uGsMOn>0.5||uGsFoot>0.5){ vec2 uv=(en-uGsMB.xy)/uGsMB.zw; inMask=uv.x>=0.0&&uv.y>=0.0&&uv.x<1.0&&uv.y<1.0&&texture2D(uGsM,uv).r>0.5; }' +
            ' if(uGsMOn>0.5){ inside=inMask; }' +
            ' else { vec3 hz=d-h*uGsUp; inside=dot(hz,hz)<uGsR*uGsR; }' +
            '  if(inside && uGsFoot>0.5){ vec2 gv=(en-uGsGB.xy)/uGsGB.zw;' +
            '   float gz=(gv.x>=0.0&&gv.y>=0.0&&gv.x<1.0&&gv.y<1.0) ? texture2D(uGsG,gv).r+uGsGz : dot(uGsC-uGsO,uGsUp);' +
            '   vec3 nV=normalize(cross(dFdx(vGsV),dFdy(vGsV))); float flat_=abs(dot(nV,normalize((viewMatrix*vec4(uGsUp,0.0)).xyz)));' +
            '   if(dot(q,uGsUp)<gz+1.0 && flat_>0.85) inside=false; }' +
            ' if(inside && h>uGsH.x && h<uGsH.y) discard; }');
      };
      mat.needsUpdate = true;
    }
  });
  patch(tiles.group);
  tiles.addEventListener('load-model', e => e && e.scene && patch(e.scene));
  setInterval(() => patch(tiles.group), 400);   // the app swaps tile materials after load (time, relief modes)
  return {
    uniforms: u,
    get on() { return u.uGsOn.value > 0.5; }, set on(v) { u.uGsOn.value = v ? 1 : 0; },
    get value() { return u.uGsOn.value; },
    get hasMask() { return !!mask; },
    get maskOn() { return u.uGsMOn.value > 0.5; }, set maskOn(v) { u.uGsMOn.value = v && mask ? 1 : 0; },
    set foot(v) { u.uGsFoot.value = v && mask && groundTex ? 1 : 0; },   // keep the map's ground outside the mask
    set groundZ(z) { u.uGsGz.value = z; },
    setMask(m) {                                       // {x0, y0, cell, nx, ny, bits: base64 of packed rows, south first}
      if (!m || !m.bits) { mask = null; u.uGsMOn.value = 0; u.uGsFoot.value = 0; return; }
      const raw = atob(m.bits), cells = new Uint8Array(m.nx*m.ny);
      for (let k = 0; k < cells.length; k++) cells[k] = (raw.charCodeAt(k >> 3) >> (7 - (k & 7))) & 1 ? 255 : 0;
      const tex = new T.DataTexture(cells, m.nx, m.ny, T.RedFormat, T.UnsignedByteType);
      tex.unpackAlignment = 1; tex.magFilter = tex.minFilter = T.NearestFilter; tex.needsUpdate = true;
      if (u.uGsM.value !== blank) u.uGsM.value.dispose();
      u.uGsM.value = tex; u.uGsMB.value.set(m.x0, m.y0, m.nx*m.cell, m.ny*m.cell); mask = { ...m, cells };
      if (groundTex) { groundTex.dispose(); groundTex = null; u.uGsG.value = blank; }
      if (m.ground && m.ground.data) {                 // surveyed ground heights (LiDAR), capture frame
        const b = atob(m.ground.data), bytes = new Uint8Array(b.length);
        for (let k = 0; k < b.length; k++) bytes[k] = b.charCodeAt(k);
        groundTex = new T.DataTexture(new Float32Array(bytes.buffer), m.ground.nx, m.ground.ny, T.RedFormat, T.FloatType);
        groundTex.magFilter = groundTex.minFilter = T.NearestFilter; groundTex.needsUpdate = true;
        u.uGsG.value = groundTex; u.uGsGB.value.set(m.ground.x0, m.ground.y0, m.ground.nx*m.ground.cell, m.ground.ny*m.ground.cell);
      }
    },
    contains(p) {
      const d = p.clone().sub(centre), h = d.dot(up);
      if (h <= u.uGsH.value.x || h >= u.uGsH.value.y) return false;
      if (u.uGsMOn.value > 0.5 && mask) {
        const q = p.clone().sub(frame.O), i = Math.floor((q.dot(frame.east) - mask.x0)/mask.cell), j = Math.floor((q.dot(frame.north) - mask.y0)/mask.cell);
        return i >= 0 && j >= 0 && i < mask.nx && j < mask.ny && mask.cells[j*mask.nx + i] > 0;
      }
      return d.addScaledVector(up, -h).length() < radius;
    },
  };
}

// ===================================================================================================
// Filmed route: replays the video's own camera path (W/S move along it, drag to look around).
async function filmedRoute(T, S, geo, dir, M, enu, up, ui, overview) {
  const none = { available: false, stops: [], toggle() {}, stop() {}, spot: () => false };
  if (!geo.route_file) return none;
  const data = await fetch(new URL(geo.route_file, new URL(dir + 'geo.json', location.href))).then(r => r.json()).catch(() => null);
  if (!data || !data.cams || data.cams.length < 2) return none;
  const Wr = new T.Matrix4().extractRotation(new T.Matrix4().makeBasis(...basis(T, enu))), Mr = new T.Matrix4().extractRotation(M);
  const poses = data.cams.map(c => {
    const l = new T.Vector3().fromArray(c.p).applyMatrix4(M);
    const cm = new T.Matrix4().set(c.m[0], c.m[1], c.m[2], 0, c.m[3], c.m[4], c.m[5], 0, c.m[6], c.m[7], c.m[8], 0, 0, 0, 0, 1);
    return { p: enu(l.x, l.y, l.z), q: new T.Quaternion().setFromRotationMatrix(Wr.clone().multiply(Mr).multiply(cm)) };
  });
  const len = [0]; for (let i = 1; i < poses.length; i++) len.push(len[i - 1] + poses[i - 1].p.distanceTo(poses[i].p));
  const total = len[len.length - 1];
  let active = false, dist = 0, target = 0, last = 0, yaw = 0, pitch = 0, drag = null;
  const keys = Object.create(null), look = new T.Quaternion(), eul = new T.Euler(0, 0, 0, 'YXZ');
  function frame(d) {
    d = T.MathUtils.clamp(d, 0, total);
    let lo = 0, hi = len.length - 1;
    while (lo + 1 < hi) { const mid = (lo + hi) >> 1; if (len[mid] < d) lo = mid; else hi = mid; }
    const f = len[hi] - len[lo] > 1e-5 ? (d - len[lo])/(len[hi] - len[lo]) : 0, a = poses[lo], b = poses[hi];
    S.camera.position.copy(a.p).lerp(b.p, f);
    S.camera.quaternion.copy(a.q).slerp(b.q, f).multiply(look.setFromEuler(eul.set(pitch, yaw, 0)));
    if (data.vfov && data.aspect) {
      S.camera.fov = S.camera.aspect > data.aspect ? T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(data.vfov)/2)*data.aspect/S.camera.aspect)) : data.vfov;
      S.camera.updateProjectionMatrix();
    }
    S.camera.up.copy(up); S.camera.updateMatrixWorld();
  }
  function start(i) {
    if (S.walk.on) S.exitWalk();
    if (S.controls) S.controls.enabled = false;
    i = T.MathUtils.clamp(Math.round(i ?? geo.route_start_frame ?? 0), 0, poses.length - 1);
    active = true; yaw = pitch = 0; last = performance.now(); dist = target = len[i]; frame(dist);
    ui.status('Filmed route · W/S move along it · drag to look · Esc to leave');
  }
  function stop(toOverview) {
    if (!active) return;
    active = false; if (S.controls) S.controls.enabled = true; S.camera.fov = 50; S.camera.updateProjectionMatrix();
    if (toOverview) overview();
  }
  addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
  addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; });
  addEventListener('blur', () => { for (const k in keys) delete keys[k]; drag = null; });
  S.renderer.domElement.addEventListener('pointerdown', e => { if (active) drag = [e.clientX, e.clientY]; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointermove', e => {
    if (!active || !drag) return;
    yaw -= (e.clientX - drag[0])*0.003; pitch = T.MathUtils.clamp(pitch - (e.clientY - drag[1])*0.003, -1.2, 1.2); drag = [e.clientX, e.clientY];
  });
  loop(() => {
    if (!active) return;
    const now = performance.now(), dt = Math.min(0.1, (now - last)/1000); last = now;
    const dir = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0);
    target = T.MathUtils.clamp(target + dir*dt*(geo.route_speed_mps || 1.6)*(keys.shift ? 2.5 : 1), 0, total);
    dist += (target - dist)*(1 - Math.exp(-dt*8)); frame(dist);
  });
  const spots = geo.route_spot_frames || [136, 184, 328];
  return {
    available: true,
    stops: (geo.route_stops || []).map(([label, f]) => [label, () => start(f)]),
    toggle: () => active ? stop(true) : start(),
    stop,
    spot(n) {                        // free walk from a pose along the filmed route
      if (active) stop(false);
      const pose = poses[T.MathUtils.clamp(spots[n % spots.length], 0, poses.length - 1)];
      if (S.walk.on) S.exitWalk();
      S.enterWalk('run', pose.p.clone().addScaledVector(up, -EYE));
      const fwd = new T.Vector3(0, 0, -1).applyQuaternion(pose.q), [e, nrt] = basis(T, enu);
      S.walk.yaw = Math.atan2(fwd.dot(e), fwd.dot(nrt)); S.walk.pitch = 0.05;
      ui.status('Walking · spot ' + (n % spots.length + 1) + ' of ' + spots.length + ' · G for the next one');
      return true;
    },
  };
}
function basis(T, enu) {
  const o = enu(0, 0, 0);
  return [enu(1, 0, 0).sub(o).normalize(), enu(0, 1, 0).sub(o).normalize(), enu(0, 0, 1).sub(o).normalize()];
}

// ===================================================================================================
// The capture card (top right).
function card(name) {
  if (!document.getElementById('gs-css')) {
    const st = document.createElement('style'); st.id = 'gs-css';
    st.textContent = `
#gs-card{position:absolute;right:14px;top:14px;z-index:6;width:min(320px,calc(100% - 28px));padding:12px 14px 10px;color:var(--fg,#f0eee8);font:13px/1.45 system-ui,-apple-system,sans-serif}
#gs-card header{display:flex;align-items:flex-start;gap:10px}
#gs-card .gs-mark{width:30px;height:30px;border-radius:9px;flex:none;display:grid;place-items:center;font-size:15px;background:linear-gradient(135deg,#7fe0c4,#3a8fd6);color:#06251c;box-shadow:0 0 14px rgba(93,202,165,.35)}
#gs-card h3{margin:0;font-size:15px;font-weight:650;letter-spacing:.01em}
#gs-card .gs-sub{font-size:11.5px;color:var(--dim,#a2a29a)}
#gs-card .gs-min{margin-left:auto;background:transparent;border:0;color:var(--dim,#a2a29a);font-size:16px;padding:0 4px;cursor:pointer}
#gs-card .gs-status{margin:8px 0 2px;font-size:12px;color:#cfe9df;min-height:1em}
#gs-card .gs-status:empty{display:none}
#gs-card .gs-body{margin-top:8px}
#gs-card.min .gs-body,#gs-card.min .gs-status{display:none}
#gs-card .gs-ver{display:flex;gap:6px;align-items:center}
#gs-card [hidden]{display:none!important}
#gs-card select{flex:1;background:rgba(0,0,0,.35);color:inherit;border:1px solid var(--line,rgba(255,255,255,.13));border-radius:8px;padding:6px 8px;font:inherit}
#gs-card .gs-note{font-size:11.5px;color:var(--dim,#a2a29a);margin:5px 0 8px;line-height:1.35}
#gs-card dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0 0 10px;font-size:12px}
#gs-card dt{color:var(--dim,#a2a29a)} #gs-card dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}
#gs-card .gs-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#gs-card .gs-acts button,#gs-card .gs-stops button{padding:7px 9px;font-size:12.5px;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:6px}
#gs-card .gs-acts button.primary{grid-column:1 / -1;background:var(--accent,#5dcaa5);color:#06251c;border-color:var(--accent,#5dcaa5);font-weight:650}
#gs-card .gs-acts button[aria-pressed=false]{opacity:.55}
#gs-card kbd{font:600 10px/1 ui-monospace,Menlo,monospace;padding:2px 5px;border-radius:4px;background:rgba(255,255,255,.1);color:var(--dim,#a2a29a)}
#gs-card .primary kbd{background:rgba(6,37,28,.15);color:#06251c}
#gs-card .gs-stops{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#gs-card details{margin-top:9px;font-size:11.5px;color:var(--dim,#a2a29a)}
#gs-card summary{cursor:pointer;list-style:none} #gs-card summary::before{content:'⌨  '}
#gs-card details p{margin:5px 0 0;line-height:1.6}
body.has-gs #top{width:min(860px,calc(100% - 370px))}
@media (max-width:900px){body.has-gs #top{width:calc(100% - 28px)}#gs-card{top:auto;bottom:40px}}`;
    document.head.appendChild(st);
  }
  const el = document.createElement('section');
  el.id = 'gs-card'; el.className = 'glass'; el.setAttribute('aria-label', '3D capture');
  el.innerHTML = `<header><div class="gs-mark">✦</div><div><h3></h3><div class="gs-sub"></div></div>
      <button class="gs-min" title="Collapse" aria-label="Collapse">–</button></header>
    <div class="gs-status"></div>
    <div class="gs-body">
      <div class="gs-ver" hidden><select aria-label="Version"></select></div><div class="gs-note"></div>
      <dl></dl>
      <div class="gs-acts"></div><div class="gs-stops"></div>
      <details><summary>Keyboard</summary><p>
        <kbd>G</kbd> walk where the photos were taken · <kbd>W A S D</kbd> move · drag to look · <kbd>Esc</kbd> leave<br>
        <kbd>H</kbd> capture on/off · <kbd>C</kbd> map cut · <kbd>T</kbd> map on/off · <kbd>V</kbd> overview · <kbd>B</kbd> next version</p></details>
    </div>`;
  document.body.appendChild(el); document.body.classList.add('has-gs');
  if (innerWidth < 900) el.classList.add('min');     // small screens: start folded, the map comes first
  const $ = s => el.querySelector(s);
  const fold = () => { $('.gs-min').textContent = el.classList.contains('min') ? '+' : '–'; };
  $('.gs-min').onclick = () => { el.classList.toggle('min'); fold(); };
  fold();
  $('h3').textContent = pretty(name);
  const buttons = {};
  return {
    title(t, sub) {
      $('h3').textContent = t; $('.gs-sub').textContent = sub || ''; document.title = t + ' — Eutopia4D';
      const q = document.getElementById('q'); if (q) q.value = t;            // the search box names where you are
    },
    status(t) { $('.gs-status').textContent = t || ''; },
    versions(list, i, onPick) {
      if (!list) return;
      $('.gs-ver').hidden = false;
      const sel = $('select');
      sel.innerHTML = list.map((v, k) => `<option value="${k}">Version ${v.v}${k === list.length - 1 ? ' · newest' : ''}</option>`).join('');
      sel.value = String(i); sel.onchange = () => onPick(+sel.value);
      $('.gs-note').textContent = list[i].note || '';
    },
    stats(rows) { $('dl').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join(''); },
    actions(a, hasRoute, stops) {
      const defs = [['walk', 'Walk here', 'G', 'primary'], ...(hasRoute ? [['route', 'Filmed route', 'R']] : []),
        ['overview', 'Overview', 'V'], ['splat', 'Capture', 'H'], ['cut', 'Map cut', 'C'], ['google', 'Map', 'T']];
      $('.gs-acts').innerHTML = '';
      for (const [k, label, key, cls] of defs) {
        const b = document.createElement('button'); b.className = cls || '';
        b.innerHTML = `<span>${label}</span><kbd>${key}</kbd>`; b.onclick = () => { a[k](); b.blur(); };
        $('.gs-acts').appendChild(b); buttons[k] = b;
      }
      $('.gs-stops').innerHTML = '';
      for (const [label, go] of stops) { const b = document.createElement('button'); b.textContent = label; b.onclick = go; $('.gs-stops').appendChild(b); }
    },
    pressed(state) { for (const k in state) buttons[k] && buttons[k].setAttribute('aria-pressed', String(state[k])); },
  };
}

// ---- shared render hooks (same code in geosplat.js and strata8-me.js; whichever loads first installs it) ----
// pre(camera) may move the camera for this frame and returns an undo; post(camera, draw) draws extra local
// scenes after the map into the same colour and depth buffers, in order.
function renderHooks(renderer, S) {
  if (renderer.__eutopia) return renderer.__eutopia;
  const draw = renderer.render.bind(renderer);
  const H = renderer.__eutopia = { draw, pre: [], post: [] };
  renderer.render = function (scene, camera) {
    if (scene !== S.scene || camera !== S.camera) return draw(scene, camera);
    const undo = H.pre.map(f => f(camera)).filter(Boolean);
    draw(scene, camera);
    const clear = renderer.autoClear; renderer.autoClear = false;
    for (const p of H.post.slice().sort((a, b) => a.order - b.order)) p.fn(camera, draw);
    renderer.autoClear = clear;
    undo.reverse().forEach(u => u());
  };
  return H;
}

// ---- small helpers ------------------------------------------------------------------------------
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function loop(fn) { (function f() { fn(); requestAnimationFrame(f); })(); }
function avg(a) { return a.reduce((s, v) => s + v, 0)/a.length; }
function sorted(a) { return a.slice().sort((x, y) => x - y); }
function median(a) { const s = sorted(a); return s[s.length >> 1]; }
function pretty(n) { return n.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
