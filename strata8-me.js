/* Eutopia4D — "Me": your own avatar, walking where you walk, at your real height.

   P cycles the view while you walk or run on the ground: your eyes → behind you → facing you (to see yourself).
   The avatar is, in order of preference:
     · data/avatar/me.spz — a 3D capture of you (Eutopia-Me.command; me.json {"kind":"splat","matrix":[…]} stands
       it up at your height, feet at the origin, facing +z). Photoreal, but a still pose.
     · data/avatar/me.glb — a rigged, Mixamo-compatible GLB, scaled to me.json {"height": 1.75}. It walks.
     · a stand-in character until either exists.
   Walk / run / idle come from the Mixamo clips in three.js's Soldier sample, retargeted onto the avatar's bones.

   Precision: the map lives in Earth-centred metres (millions); GPU skinning there shakes and smears. The avatar
   is drawn in its own little scene whose origin is the avatar's feet, right after the map, with a copy of the
   camera shifted by the same amount (in JavaScript's 64-bit numbers), sharing the map's depth buffer. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const SAMPLES = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/';
const VIEWS = ['eyes', 'behind', 'front'];

(async function main() {
  while (!window.__strata8 || !window.__strata8.tiles) await sleep(300);
  const S = window.__strata8, walk = S.walk, renderer = S.renderer;
  let view = 'eyes', ready = false, avatar = null;

  // ---- the avatar's own small scene -------------------------------------------------------------------
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera();
  const rig = new THREE.Group(); scene.add(rig);                 // origin = the avatar's feet
  const sky = new THREE.HemisphereLight(0xe3ecf5, 0x6e6252, 1.15); scene.add(sky);
  const sun = new THREE.DirectionalLight(0xfff4e2, 2.2); scene.add(sun, sun.target);
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); } catch (e) {}
  scene.environmentIntensity = 0.55;
  rig.add(contactShadow());

  // ---- load: your avatar (or a stand-in) and the walk cycles --------------------------------------------
  const loader = new GLTFLoader(), draco = new DRACOLoader();
  draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/draco/gltf/'); loader.setDRACOLoader(draco);
  const load = url => new Promise(res => loader.load(url, res, undefined, () => res(null)));
  const meta = await fetch('data/avatar/me.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const height = +meta.height || 1.75;
  async function buildSplat() {
    const Spark = await import('https://esm.sh/@sparkjsdev/spark@2.4.0?external=three').catch(() => null);
    if (!Spark) return null;
    if (!scene.__spark) { scene.__spark = new Spark.SparkRenderer({ renderer }); scene.add(scene.__spark); }
    const mesh = new Spark.SplatMesh({ url: 'data/avatar/' + (meta.file || 'me.spz') + '?' + Date.now() });
    mesh.frustumCulled = false;
    try { await mesh.initialized; } catch (e) { return null; }
    if (!((mesh.numSplats || mesh.packedSplats?.numSplats) > 0)) return null;
    new THREE.Matrix4().fromArray(meta.matrix).decompose(mesh.position, mesh.quaternion, mesh.scale);
    const holder = new THREE.Group(); holder.add(mesh);
    return { holder, mixer: null, actions: {}, mine: true, kind: 'splat' };
  }
  async function build() {
    if (meta.kind === 'splat' && Array.isArray(meta.matrix)) {
      const s = await buildSplat().catch(e => { console.warn('me: 3D capture', e); return null; });
      if (s) return s;
    }
    const [mine, clips] = await Promise.all([load('data/avatar/me.glb?' + Date.now()), load(SAMPLES + 'Soldier.glb')]);
    const g = mine || await load(SAMPLES + 'Michelle.glb');
    if (!g || !clips) return null;
    const model = g.scene;
    model.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } });
    // Idle / Walk / Run retargeted from the Mixamo sample onto this skeleton, matching bones by name with or
    // without the "mixamorig" prefix. Done before scaling, at the rigs' own sizes (as the crowd in Life does).
    const target = skinned(model), source = skinned(clips.scene);
    const norm = n => n.replace(/^mixamorig[:_]?/i, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
    const srcByNorm = {}; source.skeleton.bones.forEach(b => { srcByNorm[norm(b.name)] = b.name; });
    const names = {}; target.skeleton.bones.forEach(b => { if (srcByNorm[norm(b.name)]) names[b.name] = srcByNorm[norm(b.name)]; });
    const hip = source.skeleton.bones.find(b => /hips$/i.test(b.name))?.name || 'mixamorigHips';
    const mixer = new THREE.AnimationMixer(model), actions = {};
    for (const name of ['Idle', 'Walk', 'Run']) {
      const clip = clips.animations.find(c => c.name === name); if (!clip) continue;
      try {
        const rc = SkeletonUtils.retargetClip(target, source, clip, { names, hip, useFirstFramePosition: true });
        rc.tracks.forEach(t => { t.name = t.name.replace(/^\.bones\[([^\]]+)\]\./, '$1.'); });
        rc.tracks = rc.tracks.filter(t => /quaternion$/.test(t.name) || /hips/i.test(t.name));
        actions[name] = mixer.clipAction(rc, model);
      } catch (e) { console.warn('me: retarget ' + name, e); }
    }
    // then: your height, feet on the ground, centred (measured in the bind pose)
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
    const k = height/(size.y || 1); model.scale.multiplyScalar(k);
    model.position.set(-(box.min.x + size.x/2)*k, -box.min.y*k, -(box.min.z + size.z/2)*k);
    const holder = new THREE.Group(); holder.add(model);
    // which way does it face? toes point forward; turn it round if they point to -Z
    const toe = target.skeleton.bones.find(b => /lefttoebase$/i.test(norm(b.name))), foot = target.skeleton.bones.find(b => /leftfoot$/i.test(norm(b.name)));
    if (toe && foot) {
      model.updateMatrixWorld(true);
      const d = toe.getWorldPosition(new THREE.Vector3()).sub(foot.getWorldPosition(new THREE.Vector3()));
      if (d.z < 0) holder.rotation.y = Math.PI;
    }
    Object.values(actions).forEach(a => { a.play(); a.setEffectiveWeight(0); });
    if (actions.Idle) actions.Idle.setEffectiveWeight(1);
    return { holder, mixer, actions, mine: !!mine };
  }

  // ---- views --------------------------------------------------------------------------------------------
  function basis(p) {
    const U = p.clone().normalize(), N = new THREE.Vector3(0, 1, 0); N.addScaledVector(U, -N.dot(U)).normalize();
    return { U, N, E: new THREE.Vector3().crossVectors(N, U) };
  }
  const onGround = () => walk.on && walk.mode === 'run' && walk.h < 8;
  async function cycle() {
    if (!onGround()) { note('Land and run first (the Run button), then press P'); return; }
    view = VIEWS[(VIEWS.indexOf(view) + 1) % VIEWS.length];
    if (view !== 'eyes' && !avatar) {
      note('Loading your avatar…');
      avatar = await build();
      if (!avatar) { view = 'eyes'; note('Could not load the avatar'); return; }
      rig.add(avatar.holder); ready = true;
    }
    note(view === 'eyes' ? 'Seeing through your eyes · P to see yourself'
      : (view === 'behind' ? 'You, from behind' : 'You, from the front') + ' · '
        + (avatar.kind === 'splat' ? (meta.label ? meta.label + ' · ' : 'your 3D capture (a still pose) · ') : avatar.mine ? '' : 'stand-in until your avatar is added · ') + 'P for the next view');
  }
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || '')) return;
    if (e.key === 'p' || e.key === 'P') cycle();
  });
  document.getElementById('me-btn')?.addEventListener('click', cycle);
  window.__me = { cycle, get view() { return view; }, get avatar() { return avatar; } };

  // ---- animation: pick idle / walk / run by speed, face the walking direction ----------------------------
  let last = performance.now(), current = 'Idle', yaw = 0;
  function animate(dt) {
    if (!avatar) return;
    if (!avatar.mixer) { const t = walk.vel.length() > 0.35 ? Math.atan2(walk.vel.dot(basis(S.camera.position).E), walk.vel.dot(basis(S.camera.position).N)) : walk.yaw;
      let d = t - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d*Math.min(1, dt*8); return; }
    const speed = walk.vel.length(), want = speed < 0.35 ? 'Idle' : speed < 3.2 ? 'Walk' : 'Run';
    const A = avatar.actions;
    if (A[want] && want !== current) {
      A[want].reset().setEffectiveWeight(1).fadeIn(0.25); if (A[current]) A[current].fadeOut(0.25); current = want;
    }
    if (A.Walk) A.Walk.timeScale = Math.max(0.6, speed/1.45);
    if (A.Run) A.Run.timeScale = Math.max(0.7, speed/5.2);
    // turn smoothly towards where you move (or look, when standing)
    const target = speed > 0.35 ? Math.atan2(walk.vel.dot(basis(S.camera.position).E), walk.vel.dot(basis(S.camera.position).N)) : walk.yaw;
    let d = target - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d*Math.min(1, dt*8);
    avatar.mixer.update(dt);
  }

  // ---- drawing: the map and captures from the third-person camera, then you -------------------------------
  const H = renderHooks(renderer, S);
  let feet = new THREE.Vector3();
  H.pre.push(camera => {                                           // move the camera behind / in front of you
    if (view === 'eyes' || !ready || !onGround()) return null;
    const b = basis(camera.position); feet = b.U.clone().multiplyScalar(walk.gr + walk.jo);
    const head = feet.clone().addScaledVector(b.U, height*0.88);
    const look = b.N.clone().multiplyScalar(Math.cos(walk.yaw)).addScaledVector(b.E, Math.sin(walk.yaw));
    const p = camera.position.clone(), q = camera.quaternion.clone(), up = camera.up.clone();
    if (view === 'behind') camera.position.copy(head).addScaledVector(look, -2.9).addScaledVector(b.U, 0.45);
    else camera.position.copy(head).addScaledVector(look, 2.4).addScaledVector(b.U, 0.05);
    camera.up.copy(b.U);
    camera.lookAt(view === 'behind' ? head.clone().addScaledVector(look, 2.0).addScaledVector(b.U, -0.25) : head.clone().addScaledVector(b.U, -0.35));
    camera.updateMatrixWorld();
    return () => { camera.position.copy(p); camera.quaternion.copy(q); camera.up.copy(up); camera.updateMatrixWorld(); };
  });
  H.post.push({ order: 20, fn: (camera, draw) => {                 // you, in a frame at your feet
    if (view === 'eyes' || !ready || !onGround()) return;
    const b = basis(feet), F = b.N.clone().multiplyScalar(Math.cos(yaw)).addScaledVector(b.E, Math.sin(yaw));
    rig.matrixAutoUpdate = false;
    rig.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(b.U, F), b.U, F));
    rig.position.set(0, 0, 0); rig.updateMatrix(); rig.updateMatrixWorld(true);
    const sunDir = b.U.clone().multiplyScalar(0.8).addScaledVector(b.N, -0.45).addScaledVector(b.E, -0.35).normalize();
    sun.position.copy(sunDir).multiplyScalar(10); sky.position.copy(b.U);
    cam.copy(camera, false); cam.position.sub(feet); cam.updateMatrixWorld(true);
    draw(scene, cam);
  } });
  (function frame() {
    const now = performance.now(), dt = Math.min(0.1, (now - last)/1000); last = now;
    if (view !== 'eyes' && !onGround()) view = 'eyes';
    animate(dt);
    requestAnimationFrame(frame);
  })();

  // ---- small helpers ------------------------------------------------------------------------------------
  function note(t) { const h = document.getElementById('hint'); if (h) { h.textContent = t; h.classList.remove('hide'); } }
  function skinned(root) { let s = null; root.traverse(o => { if (!s && o.isSkinnedMesh) s = o; }); return s; }
  function contactShadow() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI/2; m.position.y = 0.015; m.renderOrder = -1; return m;
  }
})();
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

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

