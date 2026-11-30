import * as T from 'three';
// Bare specifiers: each page's importmap resolves these against the same
// three build it loads, so a vendored loader never runs against a CDN core.
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
import {MTLLoader} from 'three/addons/loaders/MTLLoader.js';

export async function readCapture(id){
  if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(id))throw Error('Invalid scene identifier.');
  const base = new URL('./captures/'+id+'/',location.href);
  const response = await fetch(new URL('scene.json',base));
  if(!response.ok)throw Error('Check the scene name and build output.');
  return {base,info:await response.json()};
}

export async function loadCapture({base,info},renderer){
  const manager = new T.LoadingManager();
  manager.setURLModifier(path=>{
    const url=new URL(path,base);
    if(!url.href.startsWith(base.href))throw Error('Asset outside capture folder.');
    return url.href;
  });
  const materials=await new MTLLoader(manager).loadAsync(new URL(info.material,base).href);
  const world=await new OBJLoader(manager).setMaterials(materials).loadAsync(new URL(info.mesh,base).href);
  const surfaces=new Map();
  function photographed(material){
    if(!surfaces.has(material)){
      const map=material.map;
      if(map)map.anisotropy=renderer.capabilities.getMaxAnisotropy();
      surfaces.set(material,new T.MeshBasicMaterial({map,color:material.color}));
    }
    return surfaces.get(material);
  }
  world.traverse(object=>{
    if(object.isMesh)object.material=Array.isArray(object.material)
      ? object.material.map(photographed) : photographed(object.material);
  });
  return world;
}

export function placeOnEarth(model,registration,earthGroup){
  const rows=registration?.modelToEcefRows;
  if(registration?.crs!=='EPSG:4978' || registration.version!==1 ||
     !Array.isArray(rows) || rows.length!==4 ||
     !rows.every(row=>Array.isArray(row) && row.length===4 && row.every(Number.isFinite))){
    throw Error('This capture needs a validated Earth registration.');
  }
  model.matrix.set(...rows.flat());
  model.matrixAutoUpdate=false;
  model.matrixWorldNeedsUpdate=true;
  earthGroup.add(model);
  model.updateWorldMatrix(true,true);
}
