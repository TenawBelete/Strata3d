import {gradeCourtyard} from './courtyard-weather.js';
// The corridor follows the open Calle Mayor ways in the OSM extract.
// Heights are IGN MDT02 plus the project's measured ellipsoid offset.
export async function loadCalleMayor(T,renderer,ellipsoid){
  const loader=new T.TextureLoader();
  const styles=["cream","rose","stone-house","yellow-house","tavern","museum"];
  const [route,ortho,stone,asphalt,buildings,fronts,granite,slabs,balcony,shop]=await Promise.all([
    fetch('data/calle-mayor/route.json').then(r=>{if(!r.ok)throw Error('Calle Mayor route unavailable');return r.json();}),
    loader.loadAsync('data/calle-mayor/surface.webp'),loader.loadAsync('data/plaza-interior/cobbles.jpg'),
    loader.loadAsync('data/market-route/asphalt.webp'),
    fetch('data/calle-mayor/buildings.json').then(r=>r.json()),
    Promise.all(styles.map(name=>loader.loadAsync('data/market-route/'+name+'.webp'))),
    loader.loadAsync('data/plaza-road/granite.webp'),loader.loadAsync('data/plaza-road/side-paving.webp'),
    loader.loadAsync('data/plaza-road/balcony.webp'),loader.loadAsync('data/plaza-road/shop.webp')
  ]);
  for(const texture of [ortho,stone,asphalt,granite,slabs,balcony,shop]){
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
  }
  for(const texture of [stone,asphalt,granite,slabs])texture.wrapS=texture.wrapT=T.MirroredRepeatWrapping;
  // Same Y-up ECEF orientation as the streaming globe.
  const points=route.points.map(([lat,lon,height])=>{
    const v=new T.Vector3();ellipsoid.getCartographicToPosition(lat*Math.PI/180,lon*Math.PI/180,height,v);
    return v.set(v.x,v.z,-v.y);
  });
  const origin=points[0],total=route.points.at(-1)[3],pos=[],uv=[],detail=[],index=[];
  const roadWidth=kind=>kind==='tertiary'?4.15:kind==='residential'?3:4.6;
  const basis=points.map((p,i)=>{
    const tangent=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize();
    return tangent.cross(p.clone().normalize()).normalize(); // right of the westbound walker
  });
  for(let i=0;i<points.length;i++){
    const [,,,dist,kind]=route.points[i],w=roadWidth(kind),outer=w+(kind==='pedestrian'?1:2);
    for(const offset of [-outer,-w,0,w,outer]){
      const pt=points[i].clone().addScaledVector(basis[i],offset).sub(origin);pos.push(...pt.toArray());
      uv.push(.5-offset/22,1-dist/total);
      detail.push(offset,dist,kind==='pedestrian'?0:1,w);
    }
    if(i)for(let j=0;j<4;j++){
      const a=(i-1)*5+j,b=a+5;index.push(a,b,b+1,a,b+1,a+1);
    }
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geom.setAttribute('roadDetail',new T.Float32BufferAttribute(detail,4));geom.setIndex(index);
  const material=new T.MeshBasicMaterial({map:ortho,side:T.DoubleSide});
  material.onBeforeCompile=s=>{
    s.uniforms.cobbles={value:stone};s.uniforms.asphalt={value:asphalt};
    s.vertexShader='attribute vec4 roadDetail; varying vec4 detail;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndetail=roadDetail;');
    s.fragmentShader='uniform sampler2D cobbles;uniform sampler2D asphalt;varying vec4 detail;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      vec3 aerial=texture2D(map,vMapUv).rgb;
      float carriage=(1.-smoothstep(detail.w-.12,detail.w+.12,abs(detail.x)))*detail.z;
      vec3 filmed=mix(texture2D(cobbles,detail.xy/.96).rgb,texture2D(asphalt,detail.xy/1.5).rgb,carriage);
      diffuseColor.rgb=filmed*mix(.72,1.48,smoothstep(.07,.65,dot(aerial,vec3(.25,.65,.1))));
    `);
  };
  const surface=new T.Mesh(geom,material);surface.position.copy(origin);surface.visible=false;
  // Build the complete neighbourhood before entering Run. All geometry is
  // relative to the first station so centimetre detail survives GPU precision.
  const up=origin.clone().normalize();
  const east=new T.Vector3(-origin.z,0,origin.x).negate().normalize();
  const north=new T.Vector3().crossVectors(up,east).normalize();
  const local=points.map(p=>p.clone().sub(origin));
  const stations=local.map(p=>new T.Vector2(p.dot(east),p.dot(north)));
  function ground(x,y){
    let best=Infinity,height=0;
    for(let i=0;i<stations.length;i++){
      const d=(stations[i].x-x)**2+(stations[i].y-y)**2;
      if(d<best){best=d;height=local[i].dot(up);}
    }
    return height;
  }
  function vertex(x,y,h){return east.clone().multiplyScalar(x).addScaledVector(north,y).addScaledVector(up,h).toArray();}
  const batches=Array.from({length:styles.length+2},()=>({pos:[],uv:[]}));
  function face(batch,verts,coords,indices){
    for(const i of indices){batch.pos.push(...verts[i]);batch.uv.push(...coords[i]);}
  }
  const quad=[0,1,2,0,2,3], roof=batches[styles.length],base=batches.at(-1);
  for(const [id,[height,ring]] of buildings.entries()){
    const z=ring.map(([x,y])=>ground(x,y)),top=Math.max(...z)+height;
    for(let j=0;j<ring.length;j++){
      const k=(j+1)%ring.length,[x,y]=ring[j],[xx,yy]=ring[k],n=Math.max(1,Math.round(Math.hypot(xx-x,yy-y)/13));
      face(batches[id%styles.length],[vertex(x,y,z[j]-2),vertex(xx,yy,z[k]-2),vertex(xx,yy,top),vertex(x,y,top)],[[0,0],[n,0],[n,1],[0,1]],quad);
    }
    const tris=T.ShapeUtils.triangulateShape(ring.map(([x,y])=>new T.Vector2(x,y)),[]);
    face(roof,ring.map(([x,y])=>vertex(x,y,top)),ring.map(()=>[0,0]),tris.flat());
  }
  for(let x=-1100;x<160;x+=10)for(let y=-350;y<160;y+=10){
    const ring=[[x,y],[x+10,y],[x+10,y+10],[x,y+10]];
    face(base,ring.map(([a,b])=>vertex(a,b,ground(a,b)-.85)),ring.map(([a,b])=>[a/2,b/2]),quad);
  }
  const materials=fronts.map(map=>{
    map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=renderer.capabilities.getMaxAnisotropy();
    return new T.MeshBasicMaterial({map,side:T.DoubleSide});
  });
  materials.push(new T.MeshBasicMaterial({color:0x937060,side:T.DoubleSide}),new T.MeshBasicMaterial({map:stone,side:T.DoubleSide}));
  batches.forEach((batch,i)=>{
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(batch.pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(batch.uv,2));surface.add(new T.Mesh(g,materials[i]));
  });
  // Register the photographed north arch to the plaza end of Siete de Julio.
  const archX=-61+225/1525*122;
  const right=east.clone().multiplyScalar(Math.cos(.065)).addScaledVector(north,-Math.sin(.065));
  const back=north.clone().multiplyScalar(-Math.cos(.065)).addScaledVector(east,-Math.sin(.065));
  function geo(lat,lon){
    const v=new T.Vector3();
    ellipsoid.getCartographicToPosition(lat*Math.PI/180,lon*Math.PI/180,0,v);
    return v.set(v.x,v.z,-v.y);
  }
  const at=geo(40.4157571,-3.707947),join=geo(40.4161249,-3.7080199);
  const near=points.reduce((a,b)=>b.distanceToSquared(join)<a.distanceToSquared(join)?b:a);
  join.normalize().multiplyScalar(near.length());
  at.normalize().multiplyScalar(join.length());
  const frame=new T.Matrix4().makeBasis(right,up,back).setPosition(at.clone().addScaledVector(right,-archX));
  const inverse=frame.clone().invert(),mouth=join.clone().applyMatrix4(inverse);
  const corridor=new T.Group();corridor.position.setFromMatrixPosition(frame).sub(origin);
  corridor.quaternion.setFromRotationMatrix(frame);surface.add(corridor);
  const path=[[archX,.8],[archX,-5.8],[mouth.x,mouth.z+4],[mouth.x,mouth.z]];
  const clipMatrix=inverse.clone().multiply(new T.Matrix4().makeTranslation(...origin.toArray()));
  for(const m of materials){
    m.onBeforeCompile=shader=>{
      shader.uniforms.plazaFrame={value:clipMatrix};
      shader.vertexShader='uniform mat4 plazaFrame;varying vec3 plazaPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplazaPoint=(plazaFrame*vec4(position,1.)).xyz;');
      shader.fragmentShader='varying vec3 plazaPoint;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
        float x=mix(${archX.toFixed(4)},${mouth.x.toFixed(4)},clamp((plazaPoint.z+5.8)/${(mouth.z+9.8).toFixed(4)},0.,1.));
        if((abs(plazaPoint.x)<61.4 && plazaPoint.z>-3.35 && plazaPoint.z<92.4) ||
           (abs(plazaPoint.x-x)<3.65 && plazaPoint.z<=.8 && plazaPoint.z>${mouth.z.toFixed(4)})) discard;`);
    };
  }
  function panel(verts,mat,u,v){
    const batch={pos:[],uv:[]};face(batch,verts,[[0,0],[u,0],[u,v],[0,v]],quad);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(batch.pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(batch.uv,2));corridor.add(new T.Mesh(g,mat));
  }
  // The plaza opening is traced at columns 191..259 of the north elevation.
  // Carry that same ellipse through the reveal so its crown meets the facade.
  const half=34/1525*122, spring=(160-35)*.0396, crown=(160+12)*.0396;
  const threshold=-5.8, steps=4, tread=.38, rise=.135;
  const stairEnd=threshold-steps*tread;
  const paving=new T.MeshBasicMaterial({map:slabs,side:T.DoubleSide});
  const lining=new T.MeshBasicMaterial({map:granite,side:T.DoubleSide,vertexColors:true});
  const frontsHere=[0xb4a28a,0xa59c8b].map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide}));
  const reveal=new T.MeshBasicMaterial({color:0xdac8aa,side:T.DoubleSide,vertexColors:true});
  function shadedPlaster(material){
    material.onBeforeCompile=shader=>{
      shader.uniforms.masonry={value:granite};
      shader.vertexShader='varying vec3 portalLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nportalLocal=position;');
      shader.fragmentShader='uniform sampler2D masonry; varying vec3 portalLocal;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float grain=dot(texture2D(masonry,vec2(portalLocal.x+portalLocal.z,portalLocal.y)*.65).rgb,vec3(.21,.72,.07));
        float sky=smoothstep(0.,15.,portalLocal.y);
        diffuseColor.rgb*=mix(.39,.89,sky)*(.86+.42*grain);`);
    };
  }
  frontsHere.forEach(shadedPlaster);
  const upperBay=new T.MeshBasicMaterial({map:balcony,color:0xb0a89c});
  const doorway=new T.MeshBasicMaterial({map:shop,color:0xd9cfbf});
  function strip(points,uvs,colors,mat=lining){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uvs.flat(),2));
    g.setAttribute('color',new T.Float32BufferAttribute(colors.flatMap(v=>[v,v,v]),3));
    g.setIndex(quad);corridor.add(new T.Mesh(g,mat));
  }
  const profile=[[-half,0]];
  for(let i=0;i<=32;i++){
    const angle=Math.PI*i/32;
    profile.push([-half*Math.cos(angle),spring+(crown-spring)*Math.sin(angle)]);
  }
  profile.push([half,0]);
  const depth=[.01,-1.1,-2.9,-4.7,threshold],light=[.59,.36,.27,.34,.53];
  let distance=0;
  for(let j=1;j<profile.length;j++){
    const [x,y]=profile[j-1],[xx,yy]=profile[j],next=distance+Math.hypot(xx-x,yy-y);
    for(let i=1;i<depth.length;i++){
      const a=depth[i-1],b=depth[i];
      strip([[archX+x,y,a],[archX+xx,yy,a],[archX+xx,yy,b],[archX+x,y,b]],
        [[distance/2,a/2],[next/2,a/2],[next/2,b/2],[distance/2,b/2]],
        [light[i-1],light[i-1],light[i],light[i]],j===1||j===profile.length-1?lining:reveal);
    }
    distance=next;
  }
  // The street-side elevation spans the passage and has windows over the arch.
  const plaster=new T.MeshBasicMaterial({color:0xb5a187,side:T.DoubleSide});
  shadedPlaster(plaster);
  const trim=new T.MeshBasicMaterial({map:granite,color:0x928474,side:T.DoubleSide});
  const recess=new T.MeshBasicMaterial({color:0x35312d});
  function block(x,y,z,w,h,d,mat){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
    part.position.set(archX+x,y,z);corridor.add(part);
  }
  for(let i=2;i<profile.length-1;i++){
    const [l,y]=profile[i-1],[r,h]=profile[i];
    panel([[archX+l,y,threshold],[archX+r,h,threshold],[archX+r,17,threshold],[archX+l,17,threshold]],plaster,1,1);
    strip([[archX+l,y,threshold-.035],[archX+r,h,threshold-.035],
      [archX+r*1.10,h+.28,threshold-.035],[archX+l*1.10,y+.28,threshold-.035]],
      [[i/12,0],[(i+1)/12,0],[(i+1)/12,.15],[i/12,.15]],[.76,.76,.85,.85]);
  }
  for(const side of [-1,1]){
    block(side*(half+.2),8.5,threshold+.04,.40,17,.08,plaster);
    block(side*(half+.12),spring/2,threshold,.24,spring,.2,trim);
    block(side*(half+.12),spring,threshold,.45,.22,.43,trim);
  }
  block(0,crown+.17,threshold-.14,.34,.42,.22,trim);
  for(const y of [8.65,12.2,15.65]){
    block(0,y,threshold-.07,1.05,1.48,.12,recess);
    block(0,y-.78,threshold-.10,1.22,.12,.26,trim);
  }
  function streetHeight(z){
    if(z>=threshold)return 0;
    if(z>=stairEnd)return -rise*Math.min(steps,Math.ceil((threshold-z)/tread));
    return -steps*rise*T.MathUtils.clamp((z-mouth.z)/(stairEnd-mouth.z),0,1);
  }
  function floorSpan(x,z,h,xx,zz,hh){
    panel([[x-3,h,z],[x+3,h,z],[xx+3,hh,zz],[xx-3,hh,zz]],paving,3,Math.max(.12,Math.abs(zz-z)/2));
  }
  floorSpan(archX,.8,.025,archX,threshold,.025);
  for(let i=0;i<steps;i++){
    const z=threshold-i*tread,h=.025-i*rise;
    floorSpan(archX,z,h,archX,z,h-rise);
    floorSpan(archX,z,h-rise,archX,z-tread,h-rise);
  }
  const street=[[archX,stairEnd],...path.slice(2)];
  const details=new Map(),unit=new T.BoxGeometry(1,1,1);
  function bayPart(mat,x,y,z,w,h,d,yaw){
    const m=new T.Matrix4().compose(new T.Vector3(x,y,z),
      new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw),new T.Vector3(w,h,d));
    if(!details.has(mat))details.set(mat,[]);
    details.get(mat).push(m);
  }
  const sill=new T.MeshBasicMaterial({map:granite,color:0x827c73});
  const iron=new T.MeshBasicMaterial({color:0x3c3834});
  for(let i=1;i<street.length;i++){
    const [a,z]=street[i-1],[b,w]=street[i],h=streetHeight(z),hh=streetHeight(w);
    floorSpan(a,z,h+.025,b,w,hh+.025);
    for(const side of [-1,1]){
      const l=a+3*side,r=b+3*side;
      panel([[l,h,z],[r,hh,w],[r,hh+13,w],[l,h+13,z]],frontsHere[(side+1)/2],Math.max(1,Math.round(Math.abs(z-w)/12)),1);
      const length=Math.hypot(w-z,r-l),n=Math.max(1,Math.round(length/3.65));
      const yaw=Math.atan2(r-l,w-z),dx=(r-l)/length,dz=(w-z)/length;
      const nx=dz*side,nz=-dx*side;
      for(let bay=0;bay<n;bay++){
        const t=(bay+.5)/n,x=l+t*(r-l),y=h+t*(hh-h),zz=z+t*(w-z);
        bayPart(sill,x,y+.22,zz,.14,.44,length/n,yaw);
        bayPart(sill,x,y+3.27,zz,.20,.17,length/n,yaw);
        bayPart(doorway,x+nx*.055,y+1.6,zz+nz*.055,.14,3.2,length/n*.76,yaw);
        for(const level of [4.95,8.25,11.55]){
          bayPart(upperBay,x+nx*.04,y+level,zz+nz*.04,.12,2.18,1.63,yaw);
          bayPart(sill,x+nx*.22,y+level-1.06,zz+nz*.22,.5,.16,1.93,yaw);
          bayPart(iron,x+nx*.46,y+level-.40,zz+nz*.46,.045,.055,1.85,yaw);
          for(let bar=-4;bar<=4;bar++)
            bayPart(iron,x+nx*.46+dx*bar*.21,y+level-.73,zz+nz*.46+dz*bar*.21,.025,.63,.025,yaw);
        }
      }
    }
  }
  for(const side of [-1,1]){
    const x=archX+side*3;
    panel([[x,-steps*rise,stairEnd],[x,0,threshold],[x,13,threshold],[x,13,stairEnd]],frontsHere[(side+1)/2],.12,1);
  }
  for(const [mat,matrices] of details){
    const mesh=new T.InstancedMesh(unit,mat,matrices.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));corridor.add(mesh);
  }
  const courtyardStart=new T.Vector3(archX,0,24).applyMatrix4(frame);
  let courtyard;
  function attachCourtyard(plaza){
    courtyard=plaza.visuals;plaza.setEntrance(true);
    courtyard.position.setFromMatrixPosition(frame);courtyard.quaternion.copy(corridor.quaternion);
    courtyard.visible=true;courtyard.updateMatrixWorld(true);
    plaza.updateMonument(new T.Vector3(archX,1.75,24));
  }
  const offset=new T.Vector3(),delta=new T.Vector3(),nearest=new T.Vector3();
  function sample(p){
    const localPoint=offset.copy(p).applyMatrix4(inverse);
    if(courtyard && ((Math.abs(localPoint.x)<62 && localPoint.z>=0 && localPoint.z<93) || (localPoint.z>=mouth.z && localPoint.z<1 && Math.abs(localPoint.x-archX)<13))){
      localPoint.y=streetHeight(localPoint.z);return localPoint.applyMatrix4(frame).length();
    }
    let min=Infinity,segment=0;
    for(let i=1;i<points.length;i++){
      delta.subVectors(points[i],points[i-1]);offset.subVectors(p,points[i-1]);
      const t=T.MathUtils.clamp(offset.dot(delta)/delta.lengthSq(),0,1);
      offset.addScaledVector(delta,-t);
      if(offset.lengthSq()<min){min=offset.lengthSq();segment=i;nearest.copy(points[i-1]).addScaledVector(delta,t);}
    }
    const right=basis[segment],width=roadWidth(route.points[segment][4]);
    const lateral=Math.abs(offset.subVectors(p,nearest).dot(right));
    if(lateral>width+2 || min>144)return null;
    return nearest.length();
  }
  function stop(){surface.visible=false;if(courtyard)courtyard.visible=false;}
  const grade=gradeCourtyard(T,surface);
  return {surface,sample,stop,attachCourtyard,courtyardStart,exit:at,light:grade.light};
}
