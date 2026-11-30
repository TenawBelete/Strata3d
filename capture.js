import * as T from 'three';
import {readCapture,loadCapture} from './capture-model.js?v=addons-1';
async function loadCatalog(){
  const response=await fetch('./captures/release.json');
  if(!response.ok)return;
  for(const slug of await response.json()){
    const option=document.createElement('option');
    option.value=slug;
    document.querySelector('#available').append(option);
  }
}
loadCatalog().catch(()=>{ /* Direct links also work without the list. */ });

const id = new URLSearchParams(location.search).get('scene');
const status = document.querySelector('[role=status]');
if (id && /^[a-z0-9][a-z0-9-]{0,63}$/.test(id)) {
  document.querySelector('input').value = id;
  explore().catch(error => {status.textContent = 'Could not open capture. '+error.message;});
}

async function explore(){
  status.textContent = 'Loading reconstructed geometry…';
  const capture=await readCapture(id);
  const {base,info}=capture;
  const earth=new URL('strata8.html',location.href);
  earth.searchParams.set(info.registration?'capture':'review',id);
  if(info.takes?.some(t=>t.sha256==='2893fcb88dda3028741ec6ec2c7915ac84339195109627033c9f587b72353cb2'))earth.searchParams.set('place','eiffel');
  const towerTake=info.takes?.some(t=>t.sha256==='dfc2c7960fc8749421b8b24d82cfa059876085d331d966faa00828cc60b56e89');
  if(towerTake)earth.searchParams.set('place','ie-tower');
  document.querySelector('#return-earth').href=earth.href;
  if(info.registration || earth.searchParams.has('place')){
    const onFoot=document.querySelector('#earth-foot');
    const target=new URL(earth);
    target.searchParams.set('onfoot','1');
    target.searchParams.delete('review');
    onFoot.href=target.href;onFoot.hidden=false;
  }
  const canvas=document.querySelector('canvas');
  const renderer=new T.WebGLRenderer({canvas,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new T.Scene();
  scene.background=new T.Color(0x27303a);
  const world=await loadCapture(capture,renderer);
  if(info.registration){
    const link=document.querySelector('#mapped');
    link.href='strata8.html?capture='+encodeURIComponent(id);
    link.hidden=false;
  }
  scene.add(world);
  const box=new T.Box3().setFromObject(world);
  const size=box.getSize(new T.Vector3()).length();
  const camera=new T.PerspectiveCamera(65,1,size*.0001,size*8);
  const poses=info.cameras;
  const first=new T.Vector3().fromArray(poses[0].position);
  // Monocular captures have no gravity reference. Express both geometry and
  // navigation in the opening camera frame before applying a level walk.
  const firstOrientation=new T.Quaternion().fromArray(poses[0].rotation);
  world.quaternion.copy(firstOrientation).invert();
  world.position.copy(first).negate().applyQuaternion(world.quaternion);
  const pathLength=poses.slice(1).reduce((sum,p,i)=>sum+new T.Vector3().fromArray(p.position).distanceTo(new T.Vector3().fromArray(poses[i].position)),0);
  const speed=Math.max(size*.065,pathLength/Math.max(1,info.frames/info.fps));
  const keys=new Set();
  const rotation=new T.Euler(0,0,0,'YXZ');
  let reference=0;
  const image=document.querySelector('#source');
  const compare=document.querySelector('#compare');
  const coverage=document.querySelector('#coverage');
  const floorButton=document.querySelector('#ground-walk');
  const probe=new T.Raycaster();
  const up=new T.Vector3(0,1,0);
  const down=new T.Vector3(0,-1,0);
  const normalMatrix=new T.Matrix3();
  const normal=new T.Vector3();
  const origin=new T.Vector3(), candidate=new T.Vector3();
  let eyeHeight=0, pickingFloor=false;
  function floorAt(x,y,z,far){
    origin.set(x,y,z);
    probe.set(origin,down);
    probe.far=far;
    const hit=probe.intersectObject(world,true)[0];
    if(!hit?.face)return null;
    normalMatrix.getNormalMatrix(hit.object.matrixWorld);
    normal.copy(hit.face.normal).applyNormalMatrix(normalMatrix);
    return normal.y>=.78 ? hit.point.y : null;
  }
  // Check a footprint, not a single triangle sticking out from a facade.
  function support(point,height){
    const r=height*.23;
    const center=floorAt(point.x,point.y,point.z,height*1.45);
    if(center===null || Math.abs(point.y-center-height)>height*.35)return null;
    for(const [dx,dz] of [[r,0],[-r,0],[0,r],[0,-r]]){
      const y=floorAt(point.x+dx,point.y,point.z+dz,height*1.45);
      if(y===null || Math.abs(y-center)>height*.16)return null;
    }
    return center;
  }
  function startWalk(height){
    eyeHeight=height;
    rotation.z=0;
    rotation.x=-.15;
    coverage.textContent='Ground walk · WASD to walk · Shift to sprint · drag to look';
    floorButton.textContent='Inspect mesh';
    pickingFloor=false;
    canvas.focus();
  }
  function inspect(){
    eyeHeight=0;pickingFloor=false;
    floorButton.textContent='Select a floor to walk';
    coverage.textContent='Mesh inspection. Select a photographed floor to enter ground walk.';
  }
  function place(index,allowWalk=true){
    world.quaternion.copy(firstOrientation).invert();
    world.position.copy(first).negate().applyQuaternion(world.quaternion);
    const pose=poses[index];
    camera.position.fromArray(pose.position).sub(first).applyQuaternion(world.quaternion);
    camera.quaternion.fromArray(pose.rotation).premultiply(world.quaternion);
    camera.fov=65;
    camera.updateProjectionMatrix();
    world.updateMatrixWorld(true);
    inspect();
    rotation.setFromQuaternion(camera.quaternion,'YXZ');
    if(allowWalk){
      const y=floorAt(camera.position.x,camera.position.y,camera.position.z,size*.3);
      const h=camera.position.y-y;
      if(y!==null && h>size*.001 && support(camera.position,h)!==null)startWalk(h);
    }
    image.hidden=true;
    compare.textContent='Show source frame';
    canvas.focus();
  }
  if(info.references?.length){
    compare.hidden=false;
    const next=document.querySelector('#next');next.hidden=false;
    next.onclick=()=>{
      reference=(reference+1)%info.references.length;
      place(info.references[reference].camera);
    };
    compare.onclick=()=>{
      if(image.hidden){
        const ref=info.references[reference];
        place(ref.camera,false);
        image.src=new URL(ref.image,base);
        image.hidden=false;
        compare.textContent='Show mesh';
      }else place(info.references[reference].camera);
    };
  }
  function reset(){
    reference=0;
    place(0);
  }
  document.querySelector('#reset').hidden=false;
  document.querySelector('#reset').onclick=reset;
  floorButton.hidden=false;
  coverage.hidden=false;
  floorButton.onclick=()=>{
    if(eyeHeight||pickingFloor){inspect();return;}
    image.hidden=true;compare.textContent='Show source frame';
    pickingFloor=true;
    floorButton.textContent='Cancel floor selection';
    coverage.textContent='Click a reconstructed floor or pavement surface.';
  };
  reset();
  canvas.onkeydown=e=>{if(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();keys.add(e.code);}};
  canvas.onkeyup=e=>keys.delete(e.code);
  canvas.onblur=()=>keys.clear();
  canvas.onpointerdown=e=>{canvas.focus();canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){rotation.y-=e.movementX*.003;rotation.x=T.MathUtils.clamp(rotation.x-e.movementY*.003,-1.5,1.5);}};
  canvas.addEventListener('click',event=>{
    if(!event.shiftKey && !pickingFloor)return;
    const bounds=canvas.getBoundingClientRect(), ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2((event.clientX-bounds.left)/bounds.width*2-1,
      1-(event.clientY-bounds.top)/bounds.height*2),camera);
    const hit=ray.intersectObject(world,true)[0];
    if(pickingFloor){
      if(!hit?.face){coverage.textContent='No reconstructed surface here. Select another point or inspect the mesh.';return;}
      // The picked surface supplies a local vertical even for a tilted source camera.
      const localUp=hit.face.normal.clone().applyNormalMatrix(normalMatrix.getNormalMatrix(hit.object.matrixWorld));
      if(localUp.y<.5){coverage.textContent='That surface is too steep. Choose pavement or floor.';return;}
      const alignment=new T.Quaternion().setFromUnitVectors(localUp,up);
      const previousQ=world.quaternion.clone(),previousP=world.position.clone();
      world.quaternion.premultiply(alignment);
      world.position.applyQuaternion(alignment);
      world.updateMatrixWorld(true);
      const h=Math.max(size*.008,Math.min(hit.distance*.16,size*.08));
      candidate.copy(hit.point).applyQuaternion(alignment).addScaledVector(up,h);
      if(support(candidate,h)===null){
        world.quaternion.copy(previousQ);world.position.copy(previousP);world.updateMatrixWorld(true);
        coverage.textContent='Too little connected surface here. Choose a wider patch of pavement.';return;
      }
      camera.position.copy(candidate);
      camera.quaternion.premultiply(alignment);
      rotation.setFromQuaternion(camera.quaternion,'YXZ');
      startWalk(h);return;
    }
    if(hit)status.textContent='Model XYZ: '+world.worldToLocal(hit.point).toArray().map(x=>x.toFixed(6)).join(', ');
  });
  const resize=()=>{renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();};
  resize();window.addEventListener('resize',resize);
  const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b));
  const step=new T.Vector3();
  let last=performance.now();
  renderer.setAnimationLoop(now=>{
    const dt=Math.min(.05,(now-last)/1000);last=now;
    rotation.y+=dt*1.6*axis('ArrowLeft','ArrowRight');
    camera.quaternion.setFromEuler(rotation);
    step.set(axis('KeyD','KeyA'),axis('KeyE','KeyQ'),axis('KeyS','KeyW')).clampLength(0,1);
    step.applyAxisAngle(up,rotation.y);
    const sprint=keys.has('ShiftLeft')||keys.has('ShiftRight')?3:1;
    if(eyeHeight){
      step.y=0;
      if(step.lengthSq()){
        candidate.copy(camera.position).addScaledVector(step,eyeHeight*1.4*sprint*dt);
        const y=support(candidate,eyeHeight);
        if(y!==null){candidate.y=y+eyeHeight;camera.position.copy(candidate);}
      }
    }else camera.position.addScaledVector(step,speed*dt*sprint);
    renderer.render(scene,camera);
  });
  status.textContent=info.source;
}

// The static viewer also runs on Pages. Uploads are offered by the local worker.
const upload = document.querySelector('#upload');
const jobStatus = document.querySelector('#jobStatus');
const launch = document.querySelector('#openJob');
const workerHelp = document.querySelector('#workerHelp');
async function followJob(scene) {
  const url = new URL(location.href);
  url.searchParams.set('job', scene);
  history.replaceState(null, '', url);
  upload.querySelector('button').disabled = true;
  document.querySelector('#workstation').open = true;
  while (true) {
    try {
      const reply = await fetch('./api/captures/'+scene, {cache:'no-store'});
      if (reply.status === 404) {
        jobStatus.textContent = 'This worker has no record of this job.';
        break;
      }
      if (!reply.ok) throw Error();
      const job = await reply.json();
      jobStatus.textContent = job.message;
      if (job.state === 'ready') {
        launch.href = 'capture.html?scene='+scene;
        launch.hidden = false;
        break;
      }
      if (job.state === 'failed') break;
    } catch {
      jobStatus.textContent = 'Waiting to reconnect to the capture workstation…';
    }
    await new Promise(resolve=>setTimeout(resolve,2500));
  }
  upload.querySelector('button').disabled = false;
}
async function connectWorker(){
  const reply = await fetch('./api/captures');
  if (!reply.ok || (await reply.json()).version !== 1) return;
  workerHelp.hidden = true;
  upload.hidden = false;
  const job = new URL(location.href).searchParams.get('job');
  if (job && /^take-[0-9a-f]{32}$/.test(job)) await followJob(job);
}
connectWorker().catch(()=>{ /* Static hosting retains the launch instructions. */ });
upload.onsubmit = async event => {
  event.preventDefault();
  const file = upload.elements.video.files[0];
  launch.hidden = true;
  if (!file || file.size > 512*1024**2 || !file.size) {
    jobStatus.textContent = 'Choose a nonempty video up to 512 MiB.';
    return;
  }
  upload.querySelector('button').disabled = true;
  jobStatus.textContent = 'Uploading '+file.name+'…';
  try {
    const query = new URLSearchParams({name:file.name, source:upload.elements.source.value, detail:upload.elements.detail.value});
    const reply = await fetch('./api/captures?'+query,{method:'POST',headers:{'X-Strata-Upload':'1'},body:file});
    const result = await reply.json();
    if (!reply.ok) throw Error(result.message);
    await followJob(result.scene);
  } catch(error) {
    jobStatus.textContent = 'Upload failed. '+error.message;
    upload.querySelector('button').disabled = false;
  }
};
