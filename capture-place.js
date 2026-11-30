// Place a video reconstruction on the real Earth and walk into it.
// The capture covers a chosen radius around a point you click on the globe;
// outside that circle the streaming tiles and the normal Run mode are untouched.
import * as T from 'three';
import {readCapture,loadCapture} from './capture-model.js?v=addons-1';

const STORE='strata8.capture.placement';
const $=id=>document.getElementById(id);

export function createCapturePlacer({camera,renderer,getTiles,say}){
  // One uniform object per value, shared by every patched tile material, so a
  // slider moves the cut for all of them without walking the tile tree.
  const U={
    uCapOn:{value:0}, uCapR:{value:60},
    uCapC:{value:new T.Vector3()}, uCapView:{value:new T.Matrix4()}
  };
  // The capture hangs off the Scene, not off tiles.group: 3d-tiles-renderer
  // does not draw foreign children of its own group. We therefore keep the
  // placement in the tiles' local frame and re-compose it every frame.
  let model=null, modelSpan=1, armed=false, current=null;
  let localMatrix=new T.Matrix4();
  const picker=new T.Raycaster(), pointer=new T.Vector2();

  function status(text){ const el=$('cap-status'); if(el)el.textContent=text; }

  // ---- tile cut -----------------------------------------------------------
  function patch(material){
    if(material.userData.capPatched)return;
    material.userData.capPatched=1;
    const previous=material.onBeforeCompile;
    material.onBeforeCompile=function(shader,rd){
      if(previous)previous.call(this,shader,rd);
      Object.assign(shader.uniforms,U);
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>','#include <common>\n#ifdef CAP_ON\nuniform mat4 uCapView; varying vec3 vCapP;\n#endif')
        .replace('#include <project_vertex>','#include <project_vertex>\n#ifdef CAP_ON\nvCapP=(uCapView*vec4(mvPosition.xyz,1.0)).xyz;\n#endif');
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>','#include <common>\n#ifdef CAP_ON\nuniform float uCapOn; uniform float uCapR; uniform vec3 uCapC; varying vec3 vCapP;\n#endif')
        .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
#ifdef CAP_ON
if(uCapOn>0.5){
  vec3 capD=vCapP-uCapC;
  vec3 capUp=normalize(uCapC);
  float capV=dot(capD,capUp);
  float capH=length(capD-capV*capUp);
  if(capH<uCapR && capV>-12.0 && capV<220.0) discard;
}
#endif`);
    };
    material.needsUpdate=true;
  }
  function setDefine(material,on){
    patch(material);
    const has=Object.hasOwn(material.defines||{},'CAP_ON');
    if(on===has)return;
    material.defines=material.defines||{};
    if(on)material.defines.CAP_ON=''; else delete material.defines.CAP_ON;
    material.needsUpdate=true;
  }
  function eachMaterial(root,on){
    root.traverse(o=>{
      if(!o.isMesh||!o.material)return;
      if(Array.isArray(o.material))o.material.forEach(m=>setDefine(m,on));
      else setDefine(o.material,on);
    });
  }
  // Called from the tiles' load-model event so newly streamed tiles get the cut.
  function onTileModel(scene){ if(current && U.uCapOn.value && scene)eachMaterial(scene,true); }

  function applyCutToLoadedTiles(on){
    const tiles=getTiles();
    if(tiles&&tiles.group && (on || U.uCapOn.value))eachMaterial(tiles.group,on);
    U.uCapOn.value=on?1:0;
  }

  // ---- placement maths ----------------------------------------------------
  function frame(anchor,headingDeg,metres,lift){
    const up=anchor.clone().normalize();
    let north=new T.Vector3(0,0,1);
    north.addScaledVector(up,-north.dot(up));
    if(north.lengthSq()<1e-9)north.set(1,0,0).addScaledVector(up,-up.x);
    north.normalize();
    const east=new T.Vector3().crossVectors(north,up).normalize();
    const a=T.MathUtils.degToRad(headingDeg);
    const forward=north.clone().multiplyScalar(Math.cos(a)).addScaledVector(east,Math.sin(a)).normalize();
    const scale=metres/modelSpan;
    // Model is Y-up with its ground near Y=0: map model +Y to local up and the
    // model's -Z (three.js forward) to the chosen heading. The basis must stay
    // right-handed, or the determinant flips and every face is culled as back.
    const zAxis=forward.clone().negate();
    const xAxis=new T.Vector3().crossVectors(up,zAxis).normalize();
    const m=new T.Matrix4().makeBasis(
      xAxis.multiplyScalar(scale),
      up.clone().multiplyScalar(scale),
      zAxis.multiplyScalar(scale));
    m.setPosition(anchor.clone().addScaledVector(up,lift));
    return m;
  }

  function reading(){
    return {
      scene:$('cap-name').value.trim(),
      radius:+$('cap-radius').value,
      metres:+$('cap-size').value,
      headingDeg:+$('cap-heading').value,
      lift:+$('cap-lift').value
    };
  }

  function refreshLabels(){
    $('cap-radius-v').textContent=$('cap-radius').value+' m';
    $('cap-size-v').textContent=$('cap-size').value+' m';
    $('cap-heading-v').textContent=$('cap-heading').value+'°';
    $('cap-lift-v').textContent=(+$('cap-lift').value).toFixed(1)+' m';
  }

  function reposition(){
    if(!model||!current)return;
    const v=reading();
    current.radius=v.radius; current.metres=v.metres;
    current.headingDeg=v.headingDeg; current.lift=v.lift;
    localMatrix.copy(frame(current.anchor,v.headingDeg,v.metres,v.lift));
    model.matrixAutoUpdate=false;
    syncMatrix();
    U.uCapR.value=v.radius;
    U.uCapC.value.copy(current.anchor);
    save();
  }

  function syncMatrix(){
    const tiles=getTiles();
    if(!model||!tiles||!tiles.group)return;
    model.matrix.multiplyMatrices(tiles.group.matrixWorld,localMatrix);
    model.matrixWorldNeedsUpdate=true;
  }

  function save(){
    if(!current)return;
    try{
      localStorage.setItem(STORE,JSON.stringify({
        scene:current.scene, anchor:current.anchor.toArray(),
        radius:current.radius, metres:current.metres,
        headingDeg:current.headingDeg, lift:current.lift
      }));
    }catch(e){ /* private browsing: placement simply is not remembered */ }
  }

  let generation=0;
  async function show(scene,anchor,settings){
    const version=++generation;
    const tiles=getTiles();
    if(!tiles){ status('Connect Earth first.'); return; }
    status('Loading '+scene+'…');
    let capture;
    try{ capture=await readCapture(scene); }
    catch(error){ status('Could not read that capture: '+error.message); return; }
    let built;
    try{built=await loadCapture(capture,renderer);}
    catch(error){if(version===generation)status('Could not load geometry: '+error.message);return;}
    if(version!==generation || tiles!==getTiles()){dispose(built);return;}
    const box=new T.Box3().setFromObject(built);
    const size=box.getSize(new T.Vector3());
    modelSpan=Math.max(1e-6,Math.hypot(size.x,size.z));
    // Re-centre horizontally and drop the model's own ground to y=0.
    const centre=box.getCenter(new T.Vector3());
    built.position.set(-centre.x,-box.min.y,-centre.z);
    const holder=new T.Group();
    holder.add(built);
    if(model)dispose(model);
    model=holder;
    // Walk up from the tiles group to whatever root is actually rendered.
    let root=tiles.group; while(root.parent)root=root.parent;
    root.add(model);
    current={scene,anchor:anchor.clone(),...settings};
    $('cap-name').value=scene;
    $('cap-radius').value=settings.radius;
    $('cap-size').value=settings.metres;
    $('cap-heading').value=settings.headingDeg;
    $('cap-lift').value=settings.lift;
    refreshLabels();
    reposition();
    applyCutToLoadedTiles($('cap-cut').checked);
    status('Placed. Press Run to walk into it. Sliders adjust it live.');
  }

  function dispose(root){
    root.removeFromParent();
    const assets=new Set();
    root.traverse(o=>{
      if(!o.isMesh)return;
      assets.add(o.geometry);
      for(const m of [].concat(o.material)){assets.add(m);if(m.map)assets.add(m.map);}
    });
    assets.forEach(asset=>asset.dispose());
  }
  function clear(){
    generation++;
    armed=false;
    renderer.domElement.style.cursor='';
    if(model)dispose(model);
    model=null; current=null;
    applyCutToLoadedTiles(false);
    try{ localStorage.removeItem(STORE); }catch(e){}
    status('Cleared. The tiles are untouched again.');
  }

  // ---- picking ------------------------------------------------------------
  function onCanvasClick(event){
    if(!armed)return;
    const tiles=getTiles();
    if(!tiles){ status('Connect Earth first.'); return; }
    armed=false;
    renderer.domElement.style.cursor='';
    const rect=renderer.domElement.getBoundingClientRect();
    pointer.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
    picker.setFromCamera(pointer,camera);
    const hit=picker.intersectObject(tiles.group,true)[0];
    if(!hit){ status('No map surface there. Press Place on Earth and try again.'); return; }
    event.stopPropagation();
    const anchor=tiles.group.worldToLocal(hit.point.clone());
    const v=reading();
    if(!v.scene){ status('Choose a capture first.'); return; }
    show(v.scene,anchor,{radius:v.radius,metres:v.metres,headingDeg:v.headingDeg,lift:v.lift});
  }

  // ---- capture list -------------------------------------------------------
  async function fillList(){
    const names=new Set();
    try{
      const released=await fetch('./captures/release.json').then(r=>r.ok?r.json():[]);
      if(Array.isArray(released))released.forEach(n=>typeof n==='string'&&names.add(n));
    }catch(e){}
    try{
      const response=await fetch('./api/captures');
      if(response.ok){const data=await response.json();(data.scenes||[]).forEach(n=>names.add(n));}
    }catch(e){}
    try{
      const seen=JSON.parse(localStorage.getItem('strata8.capture.seen')||'[]');
      if(Array.isArray(seen))seen.forEach(n=>names.add(n));
    }catch(e){}
    const list=$('cap-names');
    list.replaceChildren(...[...names].sort().map(n=>{
      const option=document.createElement('option'); option.value=n; return option;
    }));
    return names;
  }
  function remember(name){
    try{
      const seen=new Set(JSON.parse(localStorage.getItem('strata8.capture.seen')||'[]'));
      seen.add(name);
      localStorage.setItem('strata8.capture.seen',JSON.stringify([...seen]));
    }catch(e){}
  }

  // ---- upload (only when served by tools/capture/serve.py) -----------------
  async function connectWorker(){
    try{
      const reply=await fetch('./api/captures');
      if(!reply.ok||(await reply.json()).version!==1)return;
    }catch(e){ return; }
    const sample=await fetch('./data/building-samples/ie-tower-madrid-test.mp4',{method:'HEAD'});
    $('ie-download').hidden=!sample.ok;
    $('cap-upload-help').hidden=true;
    $('cap-upload').hidden=false;
  }
  async function follow(scene){
    const job=$('cap-job');
    for(;;){
      try{
        const reply=await fetch('./api/captures/'+scene,{cache:'no-store'});
        if(reply.status===404){ job.textContent='This worker has no record of that job.'; break; }
        const state=await reply.json();
        job.textContent=state.message;
        if(state.state==='ready'){
          remember(scene); await fillList();
          $('cap-name').value=scene;
          job.textContent=state.message+' ';
          const link=document.createElement('a');
          link.href='capture.html?scene='+encodeURIComponent(scene);
          link.textContent='Inspect reconstructed mesh';
          job.append(link);
          break;
        }
        if(state.state==='failed')break;
      }catch(e){ job.textContent='Waiting to reconnect to the capture workstation…'; }
      await new Promise(r=>setTimeout(r,2500));
    }
    $('cap-upload').querySelector('button').disabled=false;
  }

  // ---- wiring -------------------------------------------------------------
  function init(){
    const panel=$('cap-panel'), toolbar=$('top');
    const fitPanel=()=>{
      const top=Math.ceil(toolbar.getBoundingClientRect().bottom)+8;
      panel.style.top=top+'px';
      panel.style.maxHeight='max(0px, calc(100dvh - '+(top+10)+'px))';
    };
    new ResizeObserver(fitPanel).observe(toolbar);
    fitPanel();
    $('capture-btn').addEventListener('click',()=>{
      panel.hidden=!panel.hidden;
      if(!panel.hidden){ fillList(); connectWorker(); }
    });
    for(const id of ['cap-radius','cap-size','cap-heading','cap-lift'])
      $(id).addEventListener('input',()=>{ refreshLabels(); reposition(); });
    $('cap-place').addEventListener('click',()=>{
      if(!$('cap-name').value.trim()){ status('Choose a capture first.'); return; }
      armed=true;
      renderer.domElement.style.cursor='crosshair';
      status('Click the building or the ground where it should sit.');
    });
    $('cap-clear').addEventListener('click',clear);
    $('cap-cut').onchange=()=>applyCutToLoadedTiles(Boolean(current && $('cap-cut').checked));
    const selected=new URL(location.href).searchParams.get('review');
    if(selected && /^[a-z0-9][a-z0-9-]{0,63}$/.test(selected)){
      $('cap-name').value=selected;
      panel.hidden=false;fillList();connectWorker();
    }
    const query=new URLSearchParams(location.search);
    if(query.get('place')==='ie-tower' && query.get('onfoot')!=='1'){
      panel.hidden=false;
      $('cap-upload-box').open=true;
      fillList();connectWorker();
    }
    $('cap-upload').elements.video.onchange=event=>{
      const file=event.target.files[0];
      if(file?.name==='ie-tower-madrid-test.mp4'){
        $('cap-upload').elements.source.value='Caleido Madrid — IE Tower exterior, local test';
        $('cap-upload').elements.detail.value='preview';
      }
    };
    renderer.domElement.addEventListener('click',onCanvasClick,true);
    $('cap-upload').addEventListener('submit',async event=>{
      event.preventDefault();
      const form=event.currentTarget, file=form.elements.video.files[0], job=$('cap-job');
      if(!file||!file.size||file.size>512*1024**2){ job.textContent='Choose a nonempty video up to 512 MiB.'; return; }
      form.querySelector('button').disabled=true;
      job.textContent='Uploading '+file.name+'…';
      try{
        const query=new URLSearchParams({name:file.name,source:form.elements.source.value,detail:form.elements.detail.value});
        const reply=await fetch('./api/captures?'+query,{method:'POST',headers:{'X-Strata-Upload':'1'},body:file});
        const result=await reply.json();
        if(!reply.ok)throw Error(result.message);
        await follow(result.scene);
      }catch(error){
        job.textContent='Upload failed. '+error.message;
        form.querySelector('button').disabled=false;
      }
    });
    refreshLabels();
    // Restore the previous placement once the tiles exist.
    let restored=false;
    const restore=()=>{
      if(restored||!getTiles())return;
      restored=true;
      let saved=null;
      try{ saved=JSON.parse(localStorage.getItem(STORE)||'null'); }catch(e){}
      if(!saved||!saved.scene||!Array.isArray(saved.anchor))return;
      if(selected && selected!==saved.scene)return;
      show(saved.scene,new T.Vector3().fromArray(saved.anchor),{
        radius:saved.radius??60, metres:saved.metres??120,
        headingDeg:saved.headingDeg??0, lift:saved.lift??0
      }).catch(()=>{});
    };
    return {restore};
  }

  const api=init();

  return {
    onTileModel,
    // Called once per frame: the cut is evaluated in the tiles' own frame.
    update(){
      api.restore();
      if(!current)return;
      const tiles=getTiles();
      if(!tiles||!tiles.group)return;
      syncMatrix();
      U.uCapView.value.copy(tiles.group.matrixWorld).invert().multiply(camera.matrixWorld);
    }
  };
}
