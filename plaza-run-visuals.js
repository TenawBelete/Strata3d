import {buildPlazaInterior} from './plaza-interior.js?v=siete-1';
import {buildEntrance} from './plaza-entrance.js';
import {courtyardPhotograph,plazaMonument,cafeTerraces} from './plaza-courtyard.js?v=run-1';
import {loadPlazaPaving} from './plaza-frontage-walls.js?v=run-1';

export async function loadPlazaRunVisuals(THREE, renderer) {
  const loader=new THREE.TextureLoader();
  const [photo,paving,monument]=await Promise.all([
    loader.loadAsync('data/panaderia/courtyard-walk-registered.webp'),
    loader.loadAsync('data/panaderia/paving-sample.jpg'),
    plazaMonument()
  ]);
  for(const texture of [photo,paving]){
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
  }
  const floor=await loadPlazaPaving(loader,renderer,paving);
  const courtyard=await courtyardPhotograph(photo,floor,monument,loader,renderer);
  const entrance=await buildEntrance(THREE,loader,renderer);
  courtyard.visuals.add(entrance);
  entrance.visible=false;
  const floorMesh=courtyard.visuals.getObjectByName('Plaza paving');
  const originalFloor=floorMesh.material;
  const filmedFloor=originalFloor.clone();
  filmedFloor.onBeforeCompile=shader=>{
    originalFloor.onBeforeCompile(shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>',
      '#include <clipping_planes_fragment>\nif(abs(pavingPoint.x-32.)<4. && pavingPoint.z>=92.) discard;');
  };
  const interior=await buildPlazaInterior(THREE,loader,renderer);
  const terraces=cafeTerraces();
  // Photographs already contain daylight. Keep the terrace furniture in that
  // same exposure regardless of the Earth scene's artificial lighting.
  terraces.traverse(mesh=>{
    if(mesh.isMesh)mesh.material=new THREE.MeshBasicMaterial({color:mesh.material.color,side:THREE.DoubleSide});
  });
  interior.add(terraces);
  const roofMaterials=courtyard.panoramaWalls.map(mesh=>{
    const original=mesh.material,roof=original.clone();
    roof.customProgramCacheKey=()=>'plaza-roof-height';
    roof.onBeforeCompile=s=>{
      s.uniforms.wallOffset={value:mesh.position.y};
      s.vertexShader='uniform float wallOffset; varying float plazaHeight;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplazaHeight=position.y+wallOffset;');
      s.fragmentShader='varying float plazaHeight;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(plazaHeight<19.05)discard;');
    };
    return {mesh,original,roof};
  });
  courtyard.visuals.add(interior);
  courtyard.setEntrance=enabled=>{
    entrance.visible=interior.visible=enabled;
    floorMesh.material=enabled?filmedFloor:originalFloor;
    for(const {mesh,original,roof} of roofMaterials)mesh.material=enabled?roof:original;
    courtyard.grade.refresh();
  };
  courtyard.setEntrance(false);
  return courtyard;
}
