/* Eutopia4D — live: see the other people who are signed in, where they really are, and talk to them.

   Each browser sends where it stands (Earth-centred metres), which way it faces, how fast it moves, and
   whether it is walking or flying, about five times a second while moving (every 2 s when still), to the
   room at ./room (live/worker.js). Everyone else appears as a walking figure with a name tag; people flying
   show as a small light. Text chat shows in the panel and as a speech bubble over the person. Voice is
   off until you press the microphone: then browsers call each other directly (WebRTC) and you hear people
   from where they stand, louder when closer, silent beyond 80 m.

   Only on the hosted site (…/eutopia4d/…) or with ?live=wss://… — the local Mac server has no room.
   Drawn like the avatar in strata8-me.js: in a small scene of its own, relative to the camera, so figures
   stay steady at Earth-centred coordinates. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const SAMPLES = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/';
const HEIGHT = 1.75, SEE = 1500, TAG = 400, HEAR = 80, MAX_CALLS = 8;
const ICE = [{ urls: 'stun:stun.cloudflare.com:3478' }, { urls: 'stun:stun.l.google.com:19302' }];
const query = new URLSearchParams(location.search);
const ROOM = query.get('live') || (/\/eutopia4d\//.test(location.pathname)
  ? location.href.split(/[?#]/)[0].replace(/[^/]*$/, 'room').replace(/^http/, 'ws') : null);

if (ROOM) main();

async function main() {
  while (!window.__strata8 || !window.__strata8.renderer) await sleep(300);
  const S = window.__strata8, walk = S.walk, renderer = S.renderer;
  const peers = new Map();                     // id -> person
  let ws = null, myId = null, backoff = 1000, lastSend = 0, lastSent = null;
  let nick = load('eutopia.nick') || '';

  // ---- scene for the other people (origin = the camera) -------------------------------------------------
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera();
  scene.add(new THREE.HemisphereLight(0xe3ecf5, 0x6e6252, 1.25));
  const sun = new THREE.DirectionalLight(0xfff4e2, 2.0); scene.add(sun, sun.target);
  let template = null, templateLoading = null;
  function loadTemplate() {
    if (templateLoading) return templateLoading;
    const loader = new GLTFLoader(), load1 = u => new Promise(r => loader.load(u, r, undefined, () => r(null)));
    return templateLoading = Promise.all([load1(SAMPLES + 'Michelle.glb'), load1(SAMPLES + 'Soldier.glb')]).then(([g, clips]) => {
      if (!g || !clips) return null;
      const model = g.scene; model.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
      const target = skinned(model), source = skinned(clips.scene);
      const norm = n => n.replace(/^mixamorig[:_]?/i, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
      const srcByNorm = {}; source.skeleton.bones.forEach(b => { srcByNorm[norm(b.name)] = b.name; });
      const names = {}; target.skeleton.bones.forEach(b => { if (srcByNorm[norm(b.name)]) names[b.name] = srcByNorm[norm(b.name)]; });
      const hip = source.skeleton.bones.find(b => /hips$/i.test(b.name))?.name || 'mixamorigHips';
      const anims = {};
      for (const name of ['Idle', 'Walk', 'Run']) {
        const clip = clips.animations.find(c => c.name === name); if (!clip) continue;
        try {
          const rc = SkeletonUtils.retargetClip(target, source, clip, { names, hip, useFirstFramePosition: true });
          rc.tracks.forEach(t => { t.name = t.name.replace(/^\.bones\[([^\]]+)\]\./, '$1.'); });
          rc.tracks = rc.tracks.filter(t => /quaternion$/.test(t.name) || /hips/i.test(t.name));
          anims[name] = rc;
        } catch (e) { console.warn('live: retarget', name, e); }
      }
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), k = HEIGHT/(size.y || 1);
      model.scale.multiplyScalar(k);
      model.position.set(-(box.min.x + size.x/2)*k, -box.min.y*k, -(box.min.z + size.z/2)*k);
      const holder = new THREE.Group(); holder.add(model);
      const toe = target.skeleton.bones.find(b => /lefttoebase$/i.test(norm(b.name))), foot = target.skeleton.bones.find(b => /leftfoot$/i.test(norm(b.name)));
      if (toe && foot) {
        model.updateMatrixWorld(true);
        if (toe.getWorldPosition(new THREE.Vector3()).sub(foot.getWorldPosition(new THREE.Vector3())).z < 0) holder.rotation.y = Math.PI;
      }
      return template = { holder, anims };
    });
  }
  function figure(p) {                         // build this person's walking figure (or a light while flying)
    p.group = new THREE.Group(); p.group.matrixAutoUpdate = false; scene.add(p.group);
    p.light = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), new THREE.MeshBasicMaterial({ color: 0x8fd3ff }));
    p.light.position.y = 0.6; p.group.add(p.light);
    loadTemplate().then(t => {
      if (!t || !peers.has(p.id)) return;
      p.body = SkeletonUtils.clone(t.holder); p.group.add(p.body);
      p.mixer = new THREE.AnimationMixer(p.body); p.actions = {};
      for (const [n, clip] of Object.entries(t.anims)) { const a = p.mixer.clipAction(clip); a.play(); a.setEffectiveWeight(n === 'Idle' ? 1 : 0); p.actions[n] = a; }
      p.current = 'Idle';
    });
  }

  // ---- connection --------------------------------------------------------------------------------------
  function connect() {
    ui.status('connecting');
    try { ws = ROOM === 'demo' ? new DemoSocket() : new WebSocket(ROOM); } catch (e) { return retry(); }
    ws.onopen = () => { backoff = 1000; send({ t: 'hello', name: nick }); };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } on(m); };
    ws.onclose = () => { myId = null; for (const id of [...peers.keys()]) drop(id); ui.people(); retry(); };
  }
  function retry() { ui.status('offline — retrying'); setTimeout(connect, backoff); backoff = Math.min(backoff*2, 20000); }
  function send(m) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }
  function on(m) {
    if (m.t === 'welcome') {
      myId = m.id; if (!nick) { nick = m.name; save('eutopia.nick', nick); }
      ui.status('live'); ui.me(nick);
      m.peers.forEach(add); (m.chat || []).forEach(c => ui.say(c, true)); ui.people();
      if (voice.on) send({ t: 'voice', on: true });
      lastSent = null;
    } else if (m.t === 'join') { add(m); ui.note(m.name + ' joined'); ui.people(); voice.check(peers.get(m.id)); }
    else if (m.t === 'leave') { const p = peers.get(m.id); if (p) ui.note(p.name + ' left'); drop(m.id); ui.people(); }
    else if (m.t === 'name') { if (m.id === myId) { nick = m.name; ui.me(nick); } else { const p = peers.get(m.id); if (p) { p.name = m.name; p.tagName.textContent = m.name; ui.people(); } } }
    else if (m.t === 'pos') { const p = peers.get(m.id); if (p) state(p, m); }
    else if (m.t === 'chat') { ui.say(m); const p = peers.get(m.id); if (p) bubble(p, m.text); else if (m.id === myId) bubble(null, m.text); }
    else if (m.t === 'voice') { const p = peers.get(m.id); if (p) { p.voice = m.on; ui.people(); voice.check(p); } }
    else if (m.t === 'rtc') { const p = peers.get(m.from); if (p) voice.signal(p, m.data); }
  }
  function add(info) {
    if (info.id === myId || peers.has(info.id)) return;
    const p = { id: info.id, name: info.name, voice: !!info.voice, pos: null, target: null, yaw: 0, yawT: 0, v: 0, m: 'walk', seen: 0, lift: 0, liftT: 0, gAt: 0 };
    p.tag = document.createElement('div'); p.tag.className = 'live-tag';
    p.tagName = document.createElement('b'); p.tagName.textContent = p.name; p.tag.append(p.tagName);
    p.tagSay = document.createElement('span'); p.tag.append(p.tagSay);
    ui.tags.append(p.tag);
    peers.set(p.id, p); figure(p);
    if (info.s) state(p, info.s);
  }
  function drop(id) {
    const p = peers.get(id); if (!p) return;
    voice.hang(p); p.tag.remove(); scene.remove(p.group); peers.delete(id);
  }
  function state(p, s) {
    const t = new THREE.Vector3(...s.p);
    if (!p.pos || p.pos.distanceTo(t) > 60) { p.pos = t.clone(); p.yaw = s.y; }
    p.target = t; p.yawT = s.y; p.v = s.v; p.m = s.m; p.seen = performance.now();
  }
  function bubble(p, text) {
    if (!p) return;
    p.tagSay.textContent = text.length > 90 ? text.slice(0, 88) + '…' : text; p.tag.classList.add('says');
    clearTimeout(p.sayT); p.sayT = setTimeout(() => p.tag.classList.remove('says'), 7000);
  }

  // ---- my own position, a few times a second -----------------------------------------------------------
  function mine() {
    const pos = S.camera.position, b = basis(pos);
    const onFoot = walk.on && walk.mode === 'run' && walk.h < 8;
    const p = onFoot ? b.U.clone().multiplyScalar(walk.gr + walk.jo) : pos.clone();
    const sp = walk.on ? walk.vel.length() : 0;
    const y = sp > 0.35 ? Math.atan2(walk.vel.dot(b.E), walk.vel.dot(b.N)) : walk.yaw;
    return { p, y, v: sp, m: onFoot ? 'walk' : 'fly' };
  }
  function tick(now) {
    if (!myId) return;
    const s = mine(), moved = !lastSent || s.p.distanceTo(lastSent.p) > 0.15 || Math.abs(s.y - lastSent.y) > 0.08 || s.m !== lastSent.m;
    if ((moved && now - lastSend > 200) || now - lastSend > 2000) {
      send({ t: 'pos', p: [s.p.x, s.p.y, s.p.z], y: +s.y.toFixed(3), v: +s.v.toFixed(2), m: s.m });
      lastSend = now; lastSent = s;
    }
  }

  // ---- animate and draw -----------------------------------------------------------------------------------
  const H = renderHooks(renderer, S), v3 = new THREE.Vector3(), m4 = new THREE.Matrix4();
  H.post.push({ order: 22, fn: (camera, draw) => {
    if (!peers.size) return;
    const c = camera.position, b0 = basis(c);
    sun.position.copy(b0.U).multiplyScalar(0.8).addScaledVector(b0.N, -0.45).addScaledVector(b0.E, -0.35).multiplyScalar(10);
    let any = false;
    for (const p of peers.values()) {
      if (!p.pos) { p.group.visible = false; continue; }
      const f = feet(p), rel = v3.copy(f).sub(c), d = rel.length();
      p.group.visible = d < SEE; if (!p.group.visible) continue; any = true;
      const b = basis(f), F = b.N.clone().multiplyScalar(Math.cos(p.yaw)).addScaledVector(b.E, Math.sin(p.yaw));
      m4.makeBasis(new THREE.Vector3().crossVectors(b.U, F), b.U, F).setPosition(rel);
      p.group.matrix.copy(m4); p.group.matrixWorldNeedsUpdate = true;
      const walking = p.m === 'walk';
      if (p.body) p.body.visible = walking; p.light.visible = !walking || !p.body;
    }
    if (!any) return;
    cam.copy(camera, false); cam.position.set(0, 0, 0); cam.updateMatrixWorld(true);
    draw(scene, cam);
    // name tags and bubbles, placed after drawing with the same camera
    const w = innerWidth, h = innerHeight;
    for (const p of peers.values()) {
      if (!p.pos || !p.group.visible) { p.tag.style.display = 'none'; continue; }
      const f = feet(p), head = v3.copy(f).sub(c).addScaledVector(basis(f).U, p.m === 'walk' ? HEIGHT + 0.35 : 1.6);
      const d = head.length(), s = head.clone().project(cam);
      if (d > TAG || s.z > 1 || s.z < -1) { p.tag.style.display = 'none'; continue; }
      p.tag.style.display = '';
      p.tag.style.transform = `translate(${((s.x + 1)/2*w).toFixed(1)}px, ${((1 - s.y)/2*h).toFixed(1)}px) translate(-50%, -100%) scale(${Math.max(0.6, Math.min(1, 30/d)).toFixed(2)})`;
      p.tag.style.opacity = d > 200 ? 0.55 : 1;
    }
  } });
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last)/1000); last = now;
    for (const p of peers.values()) {
      if (!p.pos || !p.target) continue;
      p.pos.lerp(p.target, 1 - Math.exp(-dt*8));
      // each browser loads the map at its own detail, so 'the ground' differs by metres between two people:
      // stand walking people on the ground as this browser sees it
      if (p.m === 'walk' && now - p.gAt > 400 && S.groundAt && p.pos.distanceTo(S.camera.position) < TAG) {
        p.gAt = now;
        // every surface under them; near you, take the one level with your own ground (people nearby mostly share
        // it), farther away the one nearest to where they say they are
        const hits = S.groundAt(p.pos, 8) || [], near = p.pos.distanceTo(S.camera.position) < 60 && walk.on && walk.mode === 'run';
        const ref = near ? walk.gr : p.pos.length();
        let r = hits.reduce((best, h) => best == null || Math.abs(h - ref) < Math.abs(best - ref) ? h : best, null);
        if (near && (r == null || Math.abs(r - walk.gr) > 1.5)) r = walk.gr;   // inside a 3D capture the map has no ground: use yours
        if (r != null) { const off = r - p.pos.length(); if (Math.abs(off) < 15) p.liftT = off; }
      } else if (p.m !== 'walk') p.liftT = 0;
      p.lift += (p.liftT - p.lift)*Math.min(1, dt*6);
      let dy = p.yawT - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); p.yaw += dy*Math.min(1, dt*8);
      if (p.mixer) {
        const moving = performance.now() - p.seen < 2500 ? p.v : 0;
        const want = moving < 0.35 ? 'Idle' : moving < 3.2 ? 'Walk' : 'Run';
        if (want !== p.current && p.actions[want]) { p.actions[want].reset().setEffectiveWeight(1).fadeIn(0.25); p.actions[p.current]?.fadeOut(0.25); p.current = want; }
        if (p.actions.Walk) p.actions.Walk.timeScale = Math.max(0.6, moving/1.45);
        if (p.actions.Run) p.actions.Run.timeScale = Math.max(0.7, moving/5.2);
        p.mixer.update(dt);
      }
    }
    tick(now); voice.frame();
    requestAnimationFrame(frame);
  }

  // ---- voice: direct calls between browsers, heard from where people stand ------------------------------------
  const voice = {
    on: false, mic: null, muted: false, ac: null, meter: null,
    async toggle() {
      if (!this.on) {
        try { this.ac = this.ac || new AudioContext(); await this.ac.resume(); } catch {}
        try { this.mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
        catch (e) { this.mic = null; ui.note('Microphone not allowed — you can listen, others cannot hear you'); }
        if (this.mic && this.ac) { const an = this.ac.createAnalyser(); an.fftSize = 512; this.ac.createMediaStreamSource(this.mic).connect(an); this.meter = an; }
        this.on = true; this.muted = false; send({ t: 'voice', on: true });
        for (const p of peers.values()) this.check(p);
      } else if (this.mic && !this.muted) { this.muted = true; this.mic.getAudioTracks().forEach(t => t.enabled = false); }
      else if (this.mic && this.muted) { this.muted = false; this.mic.getAudioTracks().forEach(t => t.enabled = true); }
      ui.voice();
    },
    leave() {
      this.on = false; send({ t: 'voice', on: false });
      for (const p of peers.values()) this.hang(p);
      this.mic?.getTracks().forEach(t => t.stop()); this.mic = null; this.meter = null; ui.voice();
    },
    check(p) {                               // call when both are in voice; the lower id makes the offer
      if (!p) return;
      if (!(this.on && p.voice)) { this.hang(p); return; }
      if (p.pc || myId > p.id) return;
      if ([...peers.values()].filter(q => q.pc).length >= MAX_CALLS) return;
      this.open(p).then(async pc => { await pc.setLocalDescription(await pc.createOffer()); send({ t: 'rtc', to: p.id, data: { sdp: pc.localDescription } }); });
    },
    async open(p) {
      const pc = p.pc = new RTCPeerConnection({ iceServers: ICE }); p.cands = [];
      if (this.mic) this.mic.getAudioTracks().forEach(t => pc.addTrack(t, this.mic));
      else pc.addTransceiver('audio', { direction: 'recvonly' });
      pc.onicecandidate = e => { if (e.candidate) send({ t: 'rtc', to: p.id, data: { cand: e.candidate } }); };
      pc.ontrack = e => this.hear(p, e.streams[0] || new MediaStream([e.track]));
      pc.onconnectionstatechange = () => { p.rtc = pc.connectionState; ui.people(); if (pc.connectionState === 'failed') { this.hang(p); setTimeout(() => this.check(p), 3000); } };
      return pc;
    },
    async signal(p, d) {
      if (!this.on || !d) return;
      try {
        if (d.sdp && d.sdp.type === 'offer') {
          if (p.pc) this.hang(p);
          const pc = await this.open(p);
          await pc.setRemoteDescription(d.sdp); await pc.setLocalDescription(await pc.createAnswer());
          send({ t: 'rtc', to: p.id, data: { sdp: pc.localDescription } });
          for (const c of p.cands.splice(0)) await pc.addIceCandidate(c);
        } else if (d.sdp && d.sdp.type === 'answer' && p.pc) {
          await p.pc.setRemoteDescription(d.sdp); for (const c of p.cands.splice(0)) await p.pc.addIceCandidate(c);
        } else if (d.cand && p.pc) {
          if (p.pc.remoteDescription) await p.pc.addIceCandidate(d.cand); else p.cands.push(d.cand);
        }
      } catch (e) { console.warn('live: voice', e); }
    },
    hear(p, stream) {
      if (!this.ac || p.audio) return;
      const el = new Audio(); el.srcObject = stream; el.muted = true; el.play().catch(() => {});   // Chrome needs this to start the stream
      const src = this.ac.createMediaStreamSource(stream), gain = this.ac.createGain(), an = this.ac.createAnalyser(); an.fftSize = 512;
      const pan = new PannerNode(this.ac, { panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 2, maxDistance: HEAR, rolloffFactor: 1.3 });
      src.connect(an); src.connect(gain).connect(pan).connect(this.ac.destination);
      p.audio = { el, src, gain, pan, an, buf: new Uint8Array(an.fftSize) };
    },
    hang(p) {
      if (p.pc) { try { p.pc.close(); } catch {} p.pc = null; p.rtc = null; }
      if (p.audio) { try { p.audio.src.disconnect(); p.audio.pan.disconnect(); p.audio.el.srcObject = null; } catch {} p.audio = null; }
      p.tag?.classList.remove('talking');
    },
    frame() {
      if (!this.ac || !this.on) return;
      const c = S.camera, L = this.ac.listener, f = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion), u = c.up;
      if (L.forwardX) { L.positionX.value = 0; L.positionY.value = 0; L.positionZ.value = 0; L.forwardX.value = f.x; L.forwardY.value = f.y; L.forwardZ.value = f.z; L.upX.value = u.x; L.upY.value = u.y; L.upZ.value = u.z; }
      else L.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z);
      for (const p of peers.values()) {
        if (!p.audio || !p.pos) continue;
        const f = feet(p), rel = f.clone().sub(c.position).addScaledVector(basis(f).U, 1.6), d = rel.length();
        p.audio.pan.positionX.value = rel.x; p.audio.pan.positionY.value = rel.y; p.audio.pan.positionZ.value = rel.z;
        p.audio.gain.gain.value = d > HEAR ? 0 : 1;
        p.tag.classList.toggle('talking', level(p.audio.an, p.audio.buf) > 0.02 && d <= HEAR);
      }
      if (this.meter) ui.speaking(!this.muted && level(this.meter, this.mbuf || (this.mbuf = new Uint8Array(512))) > 0.02);
    },
  };
  function level(an, buf) { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) { const x = (v - 128)/128; s += x*x; } return Math.sqrt(s/buf.length); }

  // ---- go to someone ---------------------------------------------------------------------------------------
  function goTo(p) {
    if (!p.pos) return;
    const f = feet(p), b = basis(f), spot = f.clone().addScaledVector(b.E, 2.2);
    S.enterWalk('run', spot);
    setTimeout(() => { const bb = basis(S.camera.position), dir = f.clone().sub(spot); walk.yaw = Math.atan2(dir.dot(bb.E), dir.dot(bb.N)); }, 50);
  }

  // ---- the panel ----------------------------------------------------------------------------------------------
  const ui = (() => {
    const css = document.createElement('style'); css.textContent = `
      #live{position:fixed;left:12px;bottom:150px;width:300px;z-index:40;font:13px/1.35 system-ui,-apple-system,sans-serif;color:#f2f5f8;
        background:rgba(18,22,28,.82);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:12px;overflow:hidden}
      #live header{display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;user-select:none}
      #live header .dot{width:8px;height:8px;border-radius:50%;background:#888}#live.on header .dot{background:#4ade80}
      #live header .count{flex:1;font-weight:600}#live button{font:inherit;color:inherit;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:3px 8px;cursor:pointer}
      #live button.hot{background:#16a34a;border-color:#16a34a}#live button.muted{background:#b45309;border-color:#b45309}#live button.speaking{box-shadow:0 0 0 2px #4ade80}
      #live .body{border-top:1px solid rgba(255,255,255,.1)}#live.closed .body{display:none}
      #live .who{padding:6px 10px;max-height:96px;overflow:auto;display:flex;flex-direction:column;gap:3px}
      #live .who div{display:flex;align-items:center;gap:6px}#live .who span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      #live .who small{opacity:.6}#live .who button{padding:1px 6px;font-size:12px}
      #live .log{padding:6px 10px;height:150px;overflow:auto;border-top:1px solid rgba(255,255,255,.08)}
      #live .log p{margin:0 0 4px}#live .log b{color:#9cc9ff;font-weight:600}#live .log i{opacity:.55;font-style:normal}
      #live form{display:flex;border-top:1px solid rgba(255,255,255,.1)}#live input{flex:1;font:inherit;color:inherit;background:transparent;border:0;padding:8px 10px;outline:0}
      #live-tags{position:fixed;inset:0;pointer-events:none;z-index:30;overflow:hidden}
      .live-tag{position:absolute;left:0;top:0;transform-origin:50% 100%;display:flex;flex-direction:column;align-items:center;gap:3px;font:600 13px system-ui,sans-serif;color:#fff;text-shadow:0 1px 3px #000}
      .live-tag b{background:rgba(18,22,28,.7);padding:2px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.18)}
      .live-tag.talking b{border-color:#4ade80;box-shadow:0 0 0 2px rgba(74,222,128,.5)}
      .live-tag span{display:none;order:-1;max-width:220px;background:#fff;color:#111;text-shadow:none;font-weight:500;padding:5px 9px;border-radius:12px;white-space:normal;text-align:center}
      .live-tag.says span{display:block}
      @media (max-width:640px){#live{width:calc(100vw - 24px);bottom:110px}#live .log{height:110px}}`;
    document.head.append(css);
    const el = document.createElement('section'); el.id = 'live'; el.setAttribute('aria-label', 'People here and chat');
    el.innerHTML = `<header><i class="dot"></i><span class="count">Connecting…</span>
        <button class="mic" title="Voice: join, then mute / unmute (key M)">🎤 Voice</button><button class="fold" aria-label="Fold">–</button></header>
      <div class="body"><div class="who"></div><div class="log" aria-live="polite"></div>
      <form><input maxlength="300" placeholder="Say something… (Enter)" aria-label="Chat message"></form></div>`;
    document.body.append(el);
    const tags = document.createElement('div'); tags.id = 'live-tags'; document.body.append(tags);
    const $ = s => el.querySelector(s), count = $('.count'), who = $('.who'), log = $('.log'), input = $('input'), mic = $('.mic');
    let status = 'connecting';
    if (load('eutopia.live.closed') === '1') el.classList.add('closed');
    el.querySelector('header').addEventListener('click', e => { if (e.target.closest('button.mic')) return; el.classList.toggle('closed'); save('eutopia.live.closed', el.classList.contains('closed') ? '1' : '0'); });
    mic.addEventListener('click', () => voice.toggle());
    $('form').addEventListener('submit', e => {
      e.preventDefault(); const text = input.value.trim(); if (!text) return;
      if (/^\/name\s+/.test(text)) { send({ t: 'name', name: text.replace(/^\/name\s+/, '') }); save('eutopia.nick', text.replace(/^\/name\s+/, '')); }
      else if (text === '/leave') voice.leave();
      else send({ t: 'chat', text });
      input.value = '';
    });
    input.addEventListener('focus', () => { for (const k in walk.keys) walk.keys[k] = false; });
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.blur(); e.stopPropagation(); } });
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || '')) return;
      if (e.key === 'Enter') { el.classList.remove('closed'); input.focus(); e.preventDefault(); }
      if (e.key === 'm' || e.key === 'M') voice.toggle();
    });
    function line(html) { const p = document.createElement('p'); p.innerHTML = html; log.append(p); while (log.children.length > 80) log.firstChild.remove(); log.scrollTop = log.scrollHeight; }
    return {
      tags,
      status(s) { status = s; el.classList.toggle('on', s === 'live'); this.people(); },
      me(n) { this.myName = n; this.people(); },
      people() {
        if (status !== 'live') { count.textContent = status === 'connecting' ? 'Connecting…' : 'Offline — retrying'; who.innerHTML = ''; return; }
        count.textContent = (peers.size + 1) + (peers.size ? ' people here' : ' — only you so far');
        who.innerHTML = '';
        const row = (name, note, p) => {
          const d = document.createElement('div'), s = document.createElement('span'); s.textContent = name; d.append(s);
          if (note) { const n = document.createElement('small'); n.textContent = note; d.append(n); }
          if (p) { const b = document.createElement('button'); b.textContent = 'Go'; b.title = 'Walk next to ' + p.name; b.onclick = () => goTo(p); d.append(b); }
          who.append(d);
        };
        row((this.myName || 'You') + ' (you)', voice.on ? (voice.muted ? '🔇' : '🎤') : '');
        for (const p of peers.values()) row(p.name, (p.voice ? (p.rtc === 'connected' ? '🔊' : '🎤…') : '') + (p.pos ? ' ' + dist(p) : ''), p);
      },
      say(m, old) { line(`<b>${esc(m.name)}</b> ${esc(m.text)}` + (old ? ' <i>earlier</i>' : '')); },
      note(t) { line(`<i>${esc(t)}</i>`); },
      voice() {
        mic.classList.toggle('hot', voice.on && !voice.muted); mic.classList.toggle('muted', voice.on && voice.muted);
        mic.textContent = !voice.on ? '🎤 Voice' : voice.muted ? '🔇 Muted' : '🎤 On'; this.people();
      },
      speaking(on) { mic.classList.toggle('speaking', on); },
    };
  })();
  function dist(p) { const d = p.pos.distanceTo(S.camera.position); return d < 1000 ? Math.round(d) + ' m' : (d/1000).toFixed(d < 1e4 ? 1 : 0) + ' km'; }
  setInterval(() => { if (peers.size) ui.people(); }, 3000);
  window.__live = { peers, send, voice, get id() { return myId; } };
  connect();
  requestAnimationFrame(frame);
}

// ---- ?live=demo: two pretend people beside you, to try the figures, tags and chat without a server ----------
class DemoSocket {
  constructor() { this.readyState = 0; this.me = null; this.t0 = 0; setTimeout(() => { this.readyState = 1; this.onopen?.(); }, 50); }
  emit(m) { setTimeout(() => this.onmessage?.({ data: JSON.stringify(m) }), 10); }
  send(raw) {
    const m = JSON.parse(raw);
    if (m.t === 'hello') this.emit({ t: 'welcome', id: 'zzzzzzzz', name: m.name || 'You', peers: [], chat: [{ t: 'chat', id: 'x', name: 'Eutopia', text: 'Demo room: two pretend people will appear next to you once you walk.', at: Date.now() }] });
    if (m.t === 'chat') this.emit({ t: 'chat', id: 'zzzzzzzz', name: 'You', text: m.text, at: Date.now() });
    if (m.t === 'pos' && m.m === 'walk' && !this.me) { this.me = new THREE.Vector3(...m.p); this.start(); }
  }
  start() {
    this.emit({ t: 'join', id: 'aaaaaaa1', name: 'Lucía', voice: false, s: null });
    this.emit({ t: 'join', id: 'aaaaaaa2', name: 'Marco', voice: false, s: null });
    const b = basis(this.me), t0 = performance.now();
    const at = (e, n) => this.me.clone().addScaledVector(b.E, e).addScaledVector(b.N, n);
    this.timer = setInterval(() => {
      const t = (performance.now() - t0)/1000, a = t*1.4/6;
      const p1 = at(6*Math.cos(a), 6*Math.sin(a)), dir = b.E.clone().multiplyScalar(-Math.sin(a)).add(b.N.clone().multiplyScalar(Math.cos(a)));
      this.emit({ t: 'pos', id: 'aaaaaaa1', p: [p1.x, p1.y, p1.z], y: Math.atan2(dir.dot(b.E), dir.dot(b.N)), v: 1.4, m: 'walk' });
      const p2 = at(0, 4);
      this.emit({ t: 'pos', id: 'aaaaaaa2', p: [p2.x, p2.y, p2.z], y: Math.PI, v: 0, m: 'walk' });
    }, 200);
    setTimeout(() => this.emit({ t: 'chat', id: 'aaaaaaa2', name: 'Marco', text: 'Hola! This is the park in Madrid 👋', at: Date.now() }), 2500);
    setTimeout(() => this.emit({ t: 'chat', id: 'aaaaaaa1', name: 'Lucía', text: 'Walking round you in a circle', at: Date.now() }), 5000);
  }
  close() { clearInterval(this.timer); }
}

// ---- helpers ------------------------------------------------------------------------------------------------
function feet(p) { return p.pos.clone().addScaledVector(p.pos.clone().normalize(), p.lift || 0); }
function basis(p) { const U = p.clone().normalize(), N = new THREE.Vector3(0, 1, 0); N.addScaledVector(U, -N.dot(U)).normalize(); return { U, N, E: new THREE.Vector3().crossVectors(N, U) }; }
function skinned(root) { let s = null; root.traverse(o => { if (!s && o.isSkinnedMesh) s = o; }); return s; }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function load(k) { try { return localStorage.getItem(k); } catch { return null; } }
function save(k, v) { try { localStorage.setItem(k, v); } catch {} }
// shared render hooks (same code in geosplat.js and strata8-me.js; whichever loads first installs it)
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
