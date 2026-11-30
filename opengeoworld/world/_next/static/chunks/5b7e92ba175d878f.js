(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,24776,e=>{"use strict";var t=e.i(30808),i=e.i(24114),a=e.i(89824),s=e.i(3056),o=e.i(67217);class n{constructor(e={}){this.atlas=e.atlas,this.block=e.block,this.loadID=-1,this.factory=this}load(e){return new Promise((t,i)=>{this.loadID++;let a=this.loadID;try{this.atlas.load(e).then(i=>{a==this.loadID&&(this.remove(this.block),this.block=this.atlas.addImage(i,e),t())})}catch(e){console.error(e)}})}get url(){return this.block.url}set url(e){this.load(e)}dispose(){this.atlas.remove(this.block)}remove(e){null!=e&&this.atlas.remove(e)}}class r{constructor(){this.atlas=null}static async preload(){let e={name:"DEFAULT_PLAYER_AVATAR_PICTURE",url:o.DEFAULT_PLAYER_AVATAR_PICTURE};await s.default.loadTextures([e])}get(){let e=s.default.DEFAULT_PLAYER_AVATAR_PICTURE.source.data;return new n({atlas:this.atlas,block:this.atlas.addImage(e,o.DEFAULT_PLAYER_AVATAR_PICTURE),factory:this})}setAtlas(e){this.atlas=e}dispose(){}}var l=e.i(40838),c=e.i(70584),u=i,h=e.i(69988);e.i(90587);var d=e.i(59207);let p=document.createElement("canvas"),m=p.getContext("2d");m.fillStyle="black";class f extends u.CanvasTexture{constructor(e){const t=document.createElement("canvas");t.width=h.TEXTURE_SIZE,t.height=h.TEXTURE_SIZE;const i=t.getContext("2d");i.canvas.width=h.TEXTURE_SIZE,i.canvas.height=h.TEXTURE_SIZE,i.clearRect(0,0,h.TEXTURE_SIZE,h.TEXTURE_SIZE),super(t),this.canvas=t,this.minFilter=u.LinearMipmapLinearFilter,this.magFilter=u.LinearFilter,this.needsUpdate=!0,o.FBO_DEBUG}update(e,t,i){t+e.width>this.width||i+e.height>this.height||d.default.copyTextureToTexture({x:t,y:i},{image:e},this)}erase(e,t,i){p.width=e.width,p.height=e.height,m.fillRect(0,0,p.width,p.height),t+e.width>this.width||i+e.height>this.height||d.default.copyTextureToTexture({x:t,y:i},{image:p},this)}}var v=e.i(19972),g=e.i(25206),y=e.i(53284),b=e.i(62221);e.i(34493);var x=e.i(26515);class w extends y.default{constructor(e={}){if(super(),this.frame=0,this.opts=e,this.blocks=[],this.distanceBased=!0==e.distance,this.maxTexture=1,this.megaTextures=[],this.packer=new c.default(h.TEXTURE_SIZE,h.TEXTURE_SIZE),this.packer.init(h.TEXTURE_SIZE,h.TEXTURE_SIZE),this.textureIndex=0,this.debugMeshes=[],this.seen={},this._init=!1,this.drawn={},this.distanceBased&&e.elementSize){let t=Math.floor(h.TEXTURE_SIZE/e.elementSize.w),i=Math.floor(h.TEXTURE_SIZE/e.elementSize.h);this.distanceBasedMaxElements=t*i}this.updateEvent=this.update.bind(this),v.default.on(g.EngineEvents.PRE_RENDER,this.updateEvent)}remove(e){let t=this.blocks.indexOf(e);if(-1==t){e.dead=!0;return}this.megaTextures[e.textureIndex],void 0!=this.drawn[e.url]&&(this.drawn[e.url]<=1||this.drawn[e.url]--),this.emit(h.ATLAS_EVENTS.REMOVE_BLOCK,e),this.blocks.splice(t,1),e=null,this.calculateBlocks(),this.emit(h.ATLAS_EVENTS.BLOCK_DATA,this.blocks)}add(e){return new Promise(t=>{this.seen[e]?t(this.pushBlock(this.seen[e].img,e)):this.load(e).then(async i=>{if(this.seen[e]){var a=this.pushBlock(this.seen[e].img,e);t(a)}else{var a=this.pushBlock(i,e);this.seen[e]=a,t(a)}})})}addImage(e,t=null,i={}){var a=this.pushBlock(e,t||e.src);return this.distanceBased&&(a.distance=i.distance),this.seen[t]=a,a}pushBlock(e,t){let i={img:e,url:t,w:e.naturalWidth||e.width,h:e.naturalHeigh||e.height};return this.blocks.push(i),this.calculateBlocks(),this.emit(h.ATLAS_EVENTS.BLOCK_DATA,this.blocks),i}update(){let e={};if(this.frame++,!1==this.needsDraw&&!1==this.distanceBased)return;if(this.distanceBased){if(this.frame%2==0)this.calculateBlocks();else if(!1==this.needsDraw)return}this.needsDraw=!1,this.drawn={};let t=0,i=this.distanceBased?Math.min(this.distanceBasedMaxElements,this.blocks.length):this.blocks.length;for(;t<i;){let e=this.blocks[t];var a=!0;null!=e.lastDraw&&e.lastDraw.x==e.fit.x&&e.lastDraw.y==e.fit.y&&e.textureIndex==e.lastDraw.textureIndex&&(a=!1),t++}let s=0,o=this.distanceBased?this.maxTexture:this.megaTextures.length;for(;s<o;){for(t=0;t<this.blocks.length;){let i=this.blocks[t],o=this.megaTextures[i.textureIndex];if(s==i.textureIndex){let t=i.img;var a=!0;null!=i.lastDraw&&i.lastDraw.x==i.fit.x&&i.lastDraw.y==i.fit.y&&i.textureIndex==i.lastDraw.textureIndex&&(a=!1),null==this.drawn[i.url]&&(this.drawn[i.url]=0),a&&0==this.drawn[i.url]&&o.update(t,i.fit.x,i.fit.y),this.drawn[i.url]++,i.lastDraw={textureIndex:i.textureIndex,x:i.fit.x,y:i.fit.y},e[i.url]={atlas:{x:i.uvScale.x,y:i.uvScale.y,z:i.uvPos.x,w:i.uvPos.y},textureIndex:i.textureIndex}}t++}s++}let n=this.debugMeshes.length;if(n){let e=0,t=5*n,i=t/Math.max(n-1,1);for(;e<n;){let a=1==n?0:i*e-.5*t;this.debugMeshes[e].position.set(a,14,0),e++}}this.blocks.blockMap=e,this.emit(h.ATLAS_EVENTS.BLOCK_DATA,this.blocks)}log(){let e=0;for(;e<this.blocks.length;)e++}calculateBlocks(){this.resetFit(),this.packer.reset(),this.distanceBased&&this.blocks.sort((e,t)=>{if(null==e.wrapper||e.wrapper?.visible==!1)return e.lastDraw=null,1;if(null==t.wrapper||t.wrapper?.visible==!1)return t.lastDraw=null,-1;if(e.wrapper?.distance&&t.wrapper?.distance){if(e.wrapper.distance>t.wrapper.distance)return 1;if(e.wrapper.distance<t.wrapper.distance)return -1}});let e={needsFitData:h.TEXTURE_SIZE};this.distanceBased&&(e.max=this.maxTexture);let t=this.packer.fit(this.blocks,e);if(this.needsDraw=!0,this.distanceBased){let e=0;for(;e<Math.min(this.distanceBasedMaxElements,this.blocks.length);)this.blocks[e].wrapper&&(this.blocks[e].wrapper._drawIndex&&this.blocks[e].wrapper._drawIndex!=e&&(this.blocks.lastDraw=null),this.blocks[e].wrapper._drawIndex=e),e++}this.blocks.length&&this.createTexs(t)}getNonFit(){let e=0,t=[];for(;e<this.blocks.length;)null==this.blocks[e].fit&&t.push(this.blocks[e]),e++;return t}resetFit(){}createTexs(e){let t=0;for(;t<e+1;){if(null==this.megaTextures[t]&&(!1==this.distanceBased||!0==this.distanceBased&&t<this.maxTexture)){let e=new f;if(this.megaTextures.push(e),e.index=this.megaTextures.length,this.emit(h.ATLAS_EVENTS.NEW_TEX,e),this.opts?.debug||0){let t=new b.default(new i.PlaneGeometry(3,3),new i.MeshBasicMaterial({side:2,map:e,transparent:!0,alphaTest:.01}),{occlusionMaterial:new i.MeshBasicMaterial({color:0})});t.scale.set(-2,2,2),l.default.add(t),this.debugMeshes.push(t),t.material.needsUpdate=!0}}t++}}load(e){return new Promise(t=>{if(null!=this.seen[e])return void t(this.seen[e].img);let i=e.split(".").pop();x.AssetResolver.fetch(e,{type:"texture"}).then(e=>e.blob()).then(e=>{o.BITMAP_SUPPORT&&"svg"!=i?t(createImageBitmap(e,{imageOrientation:"flipY"})):this.imgMiddleWare(e).then(e=>{t(e)})})})}imgMiddleWare(e){return new Promise(t=>{let i=new Image;i.onload=()=>{t(i)},i.src=URL.createObjectURL(e)})}dispose(){this.updateEvent&&(v.default.off(g.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null),this.blocks=[];let e=0;for(;e<this.megaTextures.length;)this.megaTextures[e].dispose(),e++;for(e=0;e<this.debugMeshes.length;){var t=this.debugMeshes[e];l.default.remove(t),t.geometry.dispose(),t.material.dispose(),t=null,e++}this.debugMeshes=[],this.megaTextures=[],this.packer=null}}class S{constructor(){this.atlas=null}get(e){return new w(e)}}class C{constructor(e={}){this.vrm=e.vrm,this.picture=e.picture,this._text=e.text,this._position=new i.Vector3(-1e-5,-1e-5,-1e-5),this.data=e.data,this.scale=new i.Vector3(1,1,1),this.data.scale&&(this.scale.x=this.data.scale.x,this.scale.y=this.data.scale.y,this.scale.z=this.data.scale.z),this._visible=!0,this.__objectSource=null}attachTo(e){this.__objectSource=e}_tmpEuler=new i.Euler(0,0,0,"YXZ");updateFromSource(e=null){if(null==(e??=this.__objectSource)||!0==e.__DISABLE_UPDATE_FROM_SOURCE)return;this.position=e.positionWorld??e.position;let t=e.quaternionWorld??e.quaternion;"YXZ"===e.rotation.order&&t.equals(e.quaternion)?this.rotation=e.rotation.y:(this._tmpEuler.setFromQuaternion(t,"YXZ"),this.rotation=this._tmpEuler.y);let i=e.scaleWorld??e.scale;null!=i&&(this.scale.x=i.x,this.scale.y=i.y,this.scale.z=i.z,this.vrm.setScale(i.x))}set position(e){(e.x!=this._position.x||e.y!=this._position.y||e.z!=this._position.z)&&(this._position.set(e.x,e.y,e.z),this.vrm.position.copy(this._position),this.setTextPosition())}setTextPosition(){this._text&&(this._text.position={x:this.position.x,y:this.position.y+this.vrm.headPosition.y+.3,z:this.position.z})}set rotation(e){this.vrm.rotation=e}get rotation(){return this.vrm.rotation}get position(){return this._position}loadPicture(e){return null==this.picture?Promise.resolve():new Promise(t=>{this.picture.load(e).then(()=>{t()})})}set text(e){null!=this._text&&(this._text.update(e),this.reset(),this.setTextPosition())}get text(){return this._text}reset(){this.position=this._position}set nameDisplayWithPicture(e){this.data.nameDisplayWithPicture=e,this.name=this._text?.url}get nameDisplayWithPicture(){return this.data.nameDisplayWithPicture}set visible(e){this._visible=e,this.vrm.visible=e}get visible(){return this._visible}async updateVRM(e,t={}){this.data=Object.assign(this.data,t),await this.vrm.update(e,this.data)}dispose(){this.vrm.dispose(),this.picture?.dispose(),this._text?.dispose()}}let _={w:256*(o.IS_MOBILE?1:2),h:50*(o.IS_MOBILE?1:2),aspect:1,fontSize:27*(o.IS_MOBILE?1:2)};_.aspect=_.w/_.h,new class{constructor(){this.CANVAS_SIZE=_}get(e,t=null,i=!1){let a=document.createElement("canvas"),s=_.fontSize,o=a.getContext("2d");o.canvas.width=_.w,o.canvas.height=_.h,o.fillStyle="#fff",o.font=`bold ${.5*s}px/${s}px 'SpaceGrotesk', Arial, sans-serif`,o.shadowColor="rgba(0, 0, 0, 0.2)",o.shadowBlur=1,o.lineWidth=2,o.textAlign="center",o.textBaseline="middle",this.ctx=o,this.canvas=a;let n=i&&e.length>18?`${e.slice(0,18)}...`:e;return this.ctx.globalAlpha=0,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.ctx.globalAlpha=1,this.ctx.fillText(n,this.ctx.canvas.width/2,this.ctx.canvas.height/2),o.measureText(n),this.ctx.canvas.width,this.canvas.nameDisplayWithPicture=i,this.canvas}};var M=e.i(36828);let E={awaitAvatarLoading:!0,awaitPictureLoading:!0,awaitLoaderThrottle:0,ignoreLOD:!1,text:"anonymous",name:"",nameDisplayWithPicture:!1,useCpuAnimation:!1,plugins:[]};class T extends i.Object3D{constructor(){super(),this.main=null,this.container=new i.Group,this.container.autoUpdateMatrixWorld=!1,this.atlasFactory=new S,this.atlasAvatar=this.atlasFactory.get({debug:!1}),this.pictureFactory=new r,this.pictureFactory.setAtlas(this.atlasAvatar),this.vrmFactory=new a.VRMFactory({avatarFactory:this}),this.vrmFactory.setAtlas(this.atlasAvatar),this.container.add(this.vrmFactory),this.add(this.container),this._init=!1,this._isInit=!1,globalThis.AvatarFactory=this}preload(){return new Promise(e=>{let t=[];t.push(this.vrmFactory.preload()),t.push(r.preload()),Promise.all(t).then(()=>{this._isInit=!1,e()})})}async get(e,t={}){this._isInit&&await this.initialisation;let i=null,a=null;!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation);var s=Object.assign({},E,t);i=this.pictureFactory.get();let o=await this.vrmFactory.get(e,s,i);s.picture&&(!0==s.awaitPictureLoading?await i.load(s.picture):setTimeout(()=>{i.load(s.picture).then(()=>{o.url=i.url})},s.awaitLoaderThrottle)),a=await M.default.get({instanced:!0,text:t.text,align:"center",textColor:0xffffff,opacity:1,position:{x:0,y:5,z:0},scale:{x:.5,y:.5,z:.5}});let n=new C({vrm:o,picture:i,text:a,data:s});return t.main&&(this.main=n),n}dispose(){this.atlasAvatar.dispose(),this.atlasAvatar=null,this.atlasFactory=null,this.pictureFactory.dispose(),this.pictureFactory=null,this.vrmFactory.disposeAll(),this.vrmFactory=null}}var D=e.i(55140),P=e.i(19352),F=e.i(5814);class I extends D.DefaultComponentFactory{static getTitle(e){let t=e.name;if(!t){let i=e.url.lastIndexOf("/");t=e.url.substring(i+1)}return t}Type=t.AvatarComponent;avatarFactory=null;static info={type:"avatar",title:"Avatar",image:"https://cyber.mypinata.cloud/ipfs/QmckGHe9wkas8fid4weNqL8kpSviW3Q8emeQtwJoVbWFzj?filename=avatar.png",draggable:!0,transform:!0};static{const e={id:"",kit:"cyber",type:"avatar",name:"",url:F.Assets.vrms.sunshine,picture:"",awaitAvatarLoading:!0,awaitPictureLoading:!0,awaitLoaderThrottle:0,text:"",nameDisplayWithPicture:!0,animation:"IDLE",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},plugins:[],renderMode:"default",useCpuAnimation:!1,opacity:1,ignoreLOD:!1};this.setDataConfig({defaultData:e,valuePaths:["plugins"]})}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);"headless"===(this.space.options?.runtime??"web")&&(e.useCpuAnimation=!0);let i=new t.AvatarComponent({space:this.space,container:this.container,info:this.info,data:e,avatarFactory:this.avatarFactory});return await i.onInit(),i}async init(e){if(this.space=e.space,this.avatarFactory=new T,this.space.add(this.avatarFactory),!P.default.hasAnimations){let e=await P.default.loadDefault();P.default.setAnimationJSON(e.anims)}}dispose(){this.avatarFactory.dispose()}}e.s(["AvatarComponentFactory",()=>I],24776)},28319,e=>{"use strict";var t=e.i(55140),i=e.i(88060);class a extends t.DefaultComponentFactory{Type=i.MeshComponent;static info={type:"mesh",title:"Mesh",image:"https://cyber.mypinata.cloud/ipfs/QmUvrG68Hf3FYXfPXcWtsAN27B4k9EJoXeaxvMhdbRckRU?filename=navmesh.png",help:{desc:"A utility primitive shape mesh"},description:"A utility primitive shape mesh",tipNeeded:!0,draggable:!0,transform:!0};static{this.setDataConfig({defaultData:{kit:"cyber",name:"",comment:"",type:"mesh",renderMode:"default",wireframe:!1,castShadow:!0,receiveShadow:!0,geometry:{type:"box",boxParams:{},sphereParams:{radius:1,widthSegments:32,heightSegments:32},cylinderParams:{radiusTop:1,radiusBottom:1,height:1,radialSegments:32,heightSegments:1,openEnded:!1}},color:"#ffffff",image:"",opacity:1,plugins:[],scale:{x:1,y:1,z:1},position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},display:!0,displayInEditor:!0},valuePaths:["plugins"]})}static getTitle(e){return e.name||e.geometry?.type}}e.s(["MeshComponentFactory",()=>a])},83374,e=>{"use strict";var t=e.i(13391),i=e.i(24114),a=e.i(41671),s=e.i(40838),o=i,n=e.i(31587),r=e.i(67217),l=e.i(6204);class c extends o.Object3D{constructor(e){super();const{instancedMeshes:t,collisionNode:i,useTransparency:a}=e;this.opts=e,this.useTransparency=a,this.collisionNode=i,this.setInstances(t)}addItem=e=>{let t=0,i=null;for(;t<this.instances.length;){let a=this.instances[t].add(e);0==t?(i=a).copyInstances=[]:i.copyInstances.push(a),t++}try{i.buildCollisionMesh=this.buildCollisionMesh.bind(null,this.instances)}catch(e){}return i.useTransparency=this.useTransparency,i};removeItem=e=>{let t=0,i=e.copyInstances;for(;t<i.length;){let e=i[t];e.mesh.remove(e),t++}e.mesh.remove(e)};_geometry=null;_material=null;buildCollisionMesh=e=>{if(null==this._geometry){if(null!=this.collisionNode)this._geometry=this.collisionNode.geometry;else{let t=[];e.forEach(e=>{let i=new o.BufferGeometry;e.geometry.attributes.position&&i.setAttribute("position",new o.BufferAttribute(e.geometry.attributes.position.array,3)),e.geometry.attributes.normal&&i.setAttribute("normal",new o.BufferAttribute(e.geometry.attributes.normal.array,3)),e.geometry.index&&i.setIndex(new o.BufferAttribute(e.geometry.index.array,1)),t.push(i)});let i=(0,n.mergeBufferGeometries)(t,!1,{forceList:["position"]});this._geometry=i}this._material=new o.MeshBasicMaterial({color:0xff0000,wireframe:!0,side:2})}let t=new o.Mesh(this._geometry,this._material);return t.visible=!0,t.updateMatrixWorld(),r.DEBUG_PHYSICS,this._collisionMesh=t,t};setInstances(e){this.instances=e;let t=0;for(;t<e.length;)this.add(e[t]),t++}dispose(){let e=0;for(;e<this.instances.length;)this.instances[e].dispose(),e++}}var u=i,h=e.i(19972),d=e.i(25206),p=e.i(12110),m=e.i(86410);class f extends u.Object3D{constructor(e,t){super(),this.isClassic=!0,this.__cacheKey=null,this.gltf=e,this.opts=t,this._hasActiveAnimations=!1,this.add(e.scene),t.position&&this.position.copy(t.position),t.scale&&this.scale.copy(t.scale),t.rotation&&this.rotation.set(t.rotation.x,t.rotation.y,t.rotation.z),this.paused=!0,this.actions={},this.activeAnimations=t.animations??{},this._opacity=t.opacity??1,this.animations=this.gltf.animations.slice(),this.opacity=this._opacity,this.useTransparency=t.useTransparency??!1}set opacity(e){this.gltf.scene.traverse(t=>{if(null!=t.material)if(Array.isArray(t.material))for(var i=0;i<t.material.length;i++)null==t.material[i]._originalOpacity&&(t.material[i]._originalOpacity=t.material[i].opacity),t.material[i].opacity=e*t.material[i]._originalOpacity;else null==t.material._originalOpacity&&(t.material._originalOpacity=t.material.opacity),t.material.opacity=e*t.material._originalOpacity}),this._opacity=e}get opacity(){return this._opacity}updateCoords(e,t,i){this.position.copy(e),this.quaternion.copy(t),this.scale.copy(i),this.collisionMesh&&(this.collisionMesh.position.copy(e),this.collisionMesh.quaternion.copy(t),this.collisionMesh.scale.copy(i))}update(e){this.mixer.update(e)}stopAllAnimations=({fadeOut:e=.1})=>{Object.keys(this.activeAnimations).forEach(t=>{this.stop(t,{fadeOut:e})})};play=(e,t={})=>{let i=0,a=!1;for(;i<this.animations.length;)this.animations[i].name==e&&(a=!0),i++;if(a){this.addEvents(),null==this.mixer&&(this.mixer=new u.AnimationMixer(this.gltf.scene));let i=this.animations.find(t=>t.name.toUpperCase()==e.toUpperCase());var s=this.mixer.existingAction(i);if(null==s&&(s=this.mixer.clipAction(i)),!t.reset&&s.isRunning())return;t.stopAll&&this.stopAllAnimations(t);let a=null;null!=t.callback&&(null!=s.__funcListener&&(this.mixer.removeEventListener("loop",s.__funcListener),this.mixer.removeEventListener("finished",s.__funcListener),s.__funcListener=null),s.__funcListener=e=>{e.action==s&&("finished"==e.type&&(this.mixer.removeEventListener("loop",s.__funcListener),this.mixer.removeEventListener("finished",s.__funcListener),s.__funcListener=null),t.callback(e))},this.mixer.addEventListener("loop",s.__funcListener),this.mixer.addEventListener("finished",s.__funcListener)),null!=t.loop&&("once"==t.loop&&(a=u.LoopOnce),"repeat"==t.loop&&(a=u.LoopRepeat),"pingpong"==t.loop&&(a=u.LoopPingPong)),null!=t.repetitions&&(s.repetitions=t.repetitions),s.clampWhenFinished=t.clampWhenFinished??!1,s.reset().setEffectiveTimeScale(t.timeScale??1).setEffectiveWeight(t.weight??1).fadeIn(t.fadeIn||0).setLoop(a??u.LoopRepeat,t.repetitions??1/0).play(),this.activeAnimations[e]=!0}else console.error("animation not found",e)};stop=(e=null,t={})=>{if(!this.activeAnimations[e])return void console.error("STOP Animation not found",e);delete this.activeAnimations[e];let i=this.animations.find(t=>t.name.toUpperCase()==e.toUpperCase()),a=this.mixer.existingAction(i);null!=a&&(t.fadeOut?a.fadeOut(t.fadeOut??0):a.stop(),a.__funcListener&&a.__funcListener({type:"finished",action:a}))};stopAll(e=!0){this.activeAnimations={},this.mixer?.setTime(0),this.mixer?.stopAllAction(),!0==e&&this.removeEvents()}setAnimationAtTime(e,t){let i=this.animations.find(t=>t.name==e);var a=this.mixer.existingAction(i);null==a&&(a=this.mixer.clipAction(i)),a.play(),a.time=t,a._mixer?.update(0)}getAnimationData(){let e={};return this.gltf.animations.forEach(t=>{e[t.name]=t}),e}buildCollisionMesh(){let e=(0,m.buildCollisionMeshFromScene)(this.gltf.scene,this.parent);if(e)return this.collisionMesh=e,r.DEBUG_PHYSICS&&s.default.add(e),e}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this),h.default.on(d.EngineEvents.PRE_RENDER,this.updateEvent))}removeEvents(){null!=this.updateEvent&&(h.default.off(d.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null)}dispose(e=!1){this.mixer&&(this.mixer=null),this.removeEvents(),this.gltf.scene.traverse(e=>{null!=e.dispose&&e.dispose()}),!0==e&&(0,p.disposeThreeResources)(this.gltf.scene)}}let v=new i.Box3,g=new i.Vector3,y=new i.Matrix4,b=new i.Vector3,x=new i.Vector3,w=new i.Quaternion;class S{constructor(){this.classics={},this.instances={},this.GLTFManager=t.default.getInstance()}async get(e,t){var i=t.url;r.COMPRESSED_SUPPORT?r.COMPRESSED_SUPPORT&&t.optimized?.low_compressed!=null&&t.optimized?.low_compressed!=""&&(i=t.optimized.low_compressed):t.optimized?.low&&!r.IS_DESKTOP&&(i=t.optimized?.low),t.url=i;var a=this.getPluginString(t),s=i+a;let o=s;if(!0==this.GLTFManager.isLock(s)&&await this.GLTFManager.loadOnce({name:s,url:i}),null==this.instances[i+a]&&null==this.classics[s]){let n=await this.GLTFManager.loadObject({name:s,url:i});if(this.detectTransparency(n,t),s=i+(a=this.getPluginString(t)),null==this.instances[i+a]&&null==this.classics[s]){let i=n.animations.length>0;if(!1==r.IS_EDIT_MODE&&(i=i&&!0==t.enableAnimation),!0==i||t.forceUnique)this.classics[s]=n,this.classics[s]=this.cloneGltf(n.scene,n.animations,!0),this.classics[s].content=[];else{let i=this.updateToInstance(n,t);this.instances[s]=new c(i),this.instances[s].count=0,e.add(this.instances[s])}}this.GLTFManager.unlock(o),s!==o&&this.GLTFManager.unlock(s)}if(null!=this.instances[s]){this.instances[s].count++;let e=this.instances[s].addItem(t);return e.__cacheKey=s,e}{let i=this.classics[s],a=this.cloneGltf(i.scene,i.animations);this.upgradeObject(a.scene,t);let o=new f(a,t);return o.__cacheKey=s,this.classics[s].content.push(o),e.add(o),o}}updateToInstance(e,t){let i=[],s=0;var o=[];for(e.scene.traverse(e=>{if(e.isMesh)if(e.name.includes("LOD")){let t=parseInt(e.name.split("LOD")[1]);null==i[t]&&(i[t]=e)}else o.push(e)}),i=i.filter(e=>null!=e),0==o.length&&i.length>0&&(i[0].name=i[0].name.replace("LOD",""),i.splice(0,1)),this.flattenSceneHierarchy(e,t,i),s=0;s<i.length;)e.scene.remove(i[s]),s++;let n=this.computeBoundingSphere(e.scene),c=[];s=0;for(var u=null,h=null;s<e.scene.children.length;){let t=e.scene.children[s];t.name.includes("_collision")&&(h=t),s++}for(null!=h&&e.scene.remove(h),s=0;s<e.scene.children.length;){let o=e.scene.children[s];i.length>0&&(o.geometry.lod=i.map(e=>e.geometry));let h=!0==t.useTransparency||o.material.transparent;null==o.geometry.attributes.normal&&o.geometry.computeVertexNormals();var d=new a.default(o.geometry,{rotation:!0,scale:!0,isStatic:!0===t.fixedTransform&&!1===r.IS_EDIT_MODE,useGeometryColor:null!=o.geometry.attributes.color,opacity:!0,transparencySorting:h,copyBuffer:u,boundingSphere:n,useNormal:!0,name:o.name+"_geometry"}),p=l.default.get(o,d,o.material,{enableRealTimeShadow:t.enableRealTimeShadow,instance:!0,renderMode:t.renderMode,skinning:!1,useTransparency:h,plugins:t.plugins||[],envmapIntensity:t.envmapIntensity?t.envmapIntensity:1});p.name=o.name,null==u&&(u=p.geometry),s++,c.push(p)}return{instancedMeshes:c,collisionNode:h,useTransparency:t.useTransparency}}flattenSceneHierarchy(e,t,a){let s=0;for(;s<a.length;){let e=a[s];e.__previousParent=e.parent,e.__previousParent.remove(e),s++}for(!0===t.center?(v.setFromObject(e.scene),v.getCenter(g),y.makeTranslation(-g.x,-g.y,-g.z)):y.identity(),s=0;s<a.length;){let e=a[s];e.__previousParent.add(e),s++}let o=new i.Object3D,n=[],r={};e.scene.traverse(e=>{if(e.isMesh)if(null!=r[e.geometry.uuid])r[e.geometry.uuid]=e.geometry;else{this.desinterleave(e.geometry);let t=e.geometry.uuid,a=new i.BufferGeometry;for(let t in a.name=e.geometry.name,e.geometry.attributes){let s=e.geometry.attributes[t],o=new i.BufferAttribute(new s.array.constructor(s.array),s.itemSize,s.normalized);a.setAttribute(t,o)}null!=e.geometry.index&&a.setIndex(new i.BufferAttribute(e.geometry.index.array,1)),e.geometry=a,r[t]=a}}),e.scene.updateWorldMatrix(!0,!0);let l={},c={};e.scene.traverse(e=>{e.isMesh&&(c[e.geometry.uuid]=e.geometry.clone())}),e.scene.traverse(e=>{e.isMesh&&(e.matrixWorld.decompose(b,w,x),null!=l[e.geometry.uuid]&&!1==l[e.geometry.uuid].matrixWorld.equals(e.matrixWorld)&&(e.geometry=c[e.geometry.uuid].clone()),e.geometry.applyMatrix4(e.matrixWorld),e.geometry.applyMatrix4(y),l[e.geometry.uuid]={geometry:e.geometry,matrixWorld:e.matrixWorld},e.position.set(0,0,0),e.rotation.set(0,0,0),e.quaternion.set(0,0,0,1),e.scale.set(1,1,1),x.x*x.y*x.z<0&&e.geometry.index.array.reverse(),n.push(e))}),o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.set(1,1,1),o.add(...n),e.scene=o}computeBoundingSphere(e){let t=new i.Box3().setFromObject(e),a=new i.Vector3;return t.getCenter(a),t.getBoundingSphere(new i.Sphere(a))}desinterleave(e){let t=e.attributes;for(let e in t)t.hasOwnProperty(e)&&t[e].isInterleavedBufferAttribute&&(t[e]=t[e].clone())}cloneGltf(e,t,a=!1){let s={animations:this.cloneAnimations(t),scene:e.clone(!0)},o={};e.traverse(e=>{e.isSkinnedMesh&&(o[e.name]=e)});let n={},r={};for(let e in s.scene.traverse(e=>{e.isBone&&(n[e.name]=e),e.isSkinnedMesh&&(r[e.name]=e)}),o){let t=o[e].skeleton,a=r[e],s=[];for(let e=0;e<t.bones.length;++e){let i=n[t.bones[e].name];s.push(i)}a.bind(new i.Skeleton(s,t.boneInverses),a.matrixWorld),a.receiveShadow=!0,a.castShadow=!0}return s}cloneAnimations(e){let t=[];return e.forEach(e=>{let a=i.AnimationClip.parse(JSON.parse(JSON.stringify(e.toJSON())));t.push(a)}),t}upgradeObject(e,t={}){let i=[];e.traverse(e=>{e.material&&i.push(e)});let a=new Map,s={},o=0;for(;o<i.length;){let e=i[o];if(e.material.transparent=!0,e.isMesh){let i;void 0!==e.skeleton?(i=l.default.get(e,e.geometry,e.material,{enableRealTimeShadow:t.enableRealTimeShadow,instance:!1,renderMode:t.renderMode,skinning:!0,plugins:t.plugins||[],useTransparency:t.useTransparency,envmapIntensity:t.envmapIntensity?t.envmapIntensity:1,visibleOnOcclusion:!0,visibleOnMirror:!1}),null==s[e.material.uuid]&&(s[e.material.uuid]=i),i.bind(e.skeleton,e.matrixWorld),i.skeleton=e.skeleton,i.bindMatrix.copy(e.bindMatrix),i.bindMatrixInverse.copy(e.bindMatrixInverse)):i=l.default.get(e,e.geometry,e.material,{enableRealTimeShadow:t.enableRealTimeShadow,instance:!1,renderMode:t.renderMode,useTransparency:t.useTransparency,plugins:t.plugins||[],envmapIntensity:t.envmapIntensity?t.envmapIntensity:1,visibleOnOcclusion:!0}),i.position.copy(e.position),i.rotation.copy(e.rotation),i.scale.copy(e.scale),i.name=e.name,i.receiveShadow=!0,a.set(i,{parent:e.parent,children:e.children});let o=e.parent;o.add(i),o.remove(e)}o++}a.forEach((e,t)=>{e.children.forEach(e=>{t.add(e)})}),e.updateMatrixWorld(),!0===t.center&&this.center(e)}center(e){let t=new i.Box3().setFromObject(e,!0),a=new i.Vector3;t.getSize(a),t.setFromObject(e);let s=new i.Vector3;t.getCenter(s),e.position.x-=s.x,e.position.y-=s.y,e.position.z-=s.z}removeInstance(e){let t=e?.__cacheKey;if(t&&(this.instances[t]&&this.instances[t].removeItem(e),this.classics[t])){let i=this.classics[t].content.indexOf(e);e.parent.remove(e),e.stop(),this.classics[t].content.splice(i,1),0==this.classics[t].content.length?(e.dispose(!0),(0,p.disposeThreeResources)(this.classics[t].scene),this.GLTFManager.freeRessource(t),this.classics[t]=null):e.dispose()}}dispose(e){let t=e?.__cacheKey;if(t&&(this.instances[t]&&(this.instances[t].parent&&this.instances[t].parent.remove(this.instances[t]),this.instances[t].dispose(),delete this.instances[t]),this.classics[t])){let e=0;for(;e<this.classics[t].content.length;){let i=this.classics[t].content[e];i.parent&&i.parent.remove(i),i.dispose(),e++}(0,p.disposeThreeResources)(this.classics[t].scene),delete this.classics[t]}}disposeAll(){for(let e in this.instances){this.instances[e].parent&&this.instances[e].parent.remove(this.instances[e]);let t=0;for(;t<this.instances[e].instances.length;){let i=this.instances[e].instances[t];(0,p.DisposePipelinesMeshes)(i),i.dispose(),t++}this.GLTFManager.freeAllRessources()}for(let e in this.instances={},this.classics)if(this.classics[e]){let t=0;for(;t<this.classics[e].content.length;){let i=this.classics[e].content[t];i.parent&&i.parent.remove(i),i.dispose(),t++}(0,p.disposeThreeResources)(this.classics[e].scene),delete this.classics[e]}this.classics={},this.GLTFManager=null}isValid(e){return!0}detectTransparency(e,t){null==t.useTransparency&&(t.useTransparency=!1,e.scene.traverse(e=>{e.isMesh&&!1==e.name.includes("LOD")&&!1==e.name.includes("collision")&&!0==e.material.transparent&&(t.useTransparency=!0)}))}getPluginString(e){var t="";if(null!=e.plugins){let s=0;for(;s<e.plugins.length;){if(t+=e.plugins[s].name+",",null!=e.plugins[s].uniforms)for(var i in e.plugins[s].uniforms){var a=e.plugins[s].uniforms[i];null!=a&&"number"==typeof a.value&&(t+=i+":"+a.value+",")}s++}}if(null!=e.renderMode&&"default"!=e.renderMode&&(t+=e.renderMode+","),!1==r.IS_EDIT_MODE){let i=!0==e.enableAnimation;!0==i&&(t+="animated"+i+",")}return!0==e.enableRealTimeShadow&&(t+="realTimeShadow"+e.enableRealTimeShadow+","),e.center&&(t+="center,"),e.fixedTransform&&(t+="fixedTransform,"),t+="transparency"+e.useTransparency+","}}e.s(["ModelFactory",()=>S],83374)},53011,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(83374),o=e.i(59815),n=e.i(68920),r=e.i(73775),l=t([n]);[n]=l.then?(await l)():l;class c extends a.DefaultComponentFactory{Type=o.ModelComponent;static info={type:"model",title:"Model",image:"https://cyber.mypinata.cloud/ipfs/QmdMuK7WHQtmhRWK5weDfdptXg6iSnu9Rox2wfYqGkFNBd",transform:!0,draggable:!0};static getTitle(e){let t=r.default.current?.components?.byInternalId(e.id),i=t.data.name,a=t.data.url;if(!i)if(a){let t=e.url.lastIndexOf("/");i=e.url.substring(t+1)}else i="Model";return i}static{this.setDataConfig({defaultData:{kit:"cyber",type:"model",name:"",url:"",optimized:{high:"",low:"",low_compressed:""},mime_type:"model/gltf-binary",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},envmap:"scene",envmapIntensity:1,animations:{},meta:{addedBy:"",placeholder:""},renderMode:"default",plugins:[],enableAnimation:!1,opacity:1,enableRealTimeShadow:!1,useTransparency:!1,center:!1,fixedTransform:!1},valuePaths:["animations","optimized","plugins"]})}modelFactory=null;async init(e){return this.modelFactory=new s.ModelFactory,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new o.ModelComponent({space:this.space,container:this.container,info:this.info,data:e,modelFactory:this.modelFactory});return await t.onInit(),t}upgradeData(e){return null==e.enableAnimation&&(e.enableAnimation=Object.keys(e.animations||{}).length>0),super.upgradeData(e)}validate(e){}dispose(){super.dispose(),this.modelFactory.disposeAll(),this.modelFactory=null}}e.s(["ModelComponentFactory",()=>c]),i()}catch(e){i(e)}},!1),18599,e=>{"use strict";var t=e.i(55140),i=e.i(92838),a=e.i(2644);class s extends t.DefaultComponentFactory{Type=i.TerrainComponent;static info={type:"terrain",title:"Terrain",image:"https://cyber.mypinata.cloud/ipfs/QmSVtTTDF6vAZazNEDy68QKhbiPW2vFWE9qa4bUJZHsQZb?filename=terrain.png",help:{desc:"Build a terrain"},batchDraw:!1,draggable:!0,studioTab:"worldSettings"};static{const e={id:`terrain-${Date.now()}`,kit:"cyber",type:"terrain",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1e3,y:150,z:1e3},color:"#bbbbbb",noiseEnabled:!1,definition:100,seed:4321,noiseDomain:5,smoothCenter:.5,smoothLength:.1,islandSmooth:1,islandLength:.1,innerRadius:0,textureOpts:a.presetImages.wooden,tiles:20,mode:a.MODES.shader,shader:a.SHADERS.grid,shape:a.TERRAIN_SHAPES.plane,griddiv:180,lineWidth:.5,gridColor:"#000000",edgeTransition:5,noTileDisplacement:1,smoothAngle:.7,visibleOnOcclusion:!0,textureSideOpts:a.presetImages.grass,collider:{enabled:!0,rigidbodyType:"FIXED",colliderType:"MESH"}};this.setDataConfig({defaultData:e})}}e.s(["TerrainComponentFactory",()=>s])},3674,e=>{"use strict";var t=e.i(29),i=e.i(55140);class a extends i.DefaultComponentFactory{Type=t.BackgroundComponent;static info={type:"background",title:"Sky",image:"https://cyber.mypinata.cloud/ipfs/QmZQy9vvsE1AQCVc1dUd5DgW69qpekMJt7Go1uN1gY85Yi?filename=sky.png",help:{desc:"Set the Background as one of our presets or upload your own."},required:!0,singleton:!0,priority:4};static{this.setDataConfig({defaultData:{id:"background",kit:"cyber",type:"background",options:{type:"color",color:"#000000"}}})}}e.s(["BackgroundComponentFactory",()=>a])},96310,e=>{"use strict";var t=e.i(40865),i=e.i(55140);class a extends i.DefaultComponentFactory{Type=t.LightingComponent;static info={type:"lighting",title:"Lighting",image:"https://cyber.mypinata.cloud/ipfs/QmS5LxCrxXFhbCzi9Ena9fKHTjV18mri9TJ81NZrg3MMvv?filename=lighting.png",help:{desc:"Adjust the light to change shadows in your world"},description:"Adjust the light to change shadows in your world",tipNeeded:!0,singleton:!0,required:!0};static{this.setDataConfig({defaultData:{id:"lighting",kit:"cyber",type:"lighting",enabled:!0,lightDirection:{x:-1,y:-1,z:-1},lightPosition:{x:200,y:200,z:200},bias:-.002,near:139.4,far:513,intensity:1,size:100}})}}e.s(["LightingComponentFactory",()=>a])},69937,e=>{"use strict";var t=e.i(55140),i=e.i(96646);class a extends t.DefaultComponentFactory{Type=i.WaterComponent;static info={type:"water",title:"Water",image:"https://cyber.mypinata.cloud/ipfs/QmY6NtjH9oj1sJ8rSdzSDVH4R2ymadg7MLqbGrvAMbZuLa?filename=water.png",singleton:!0,disableLock:!0};static{this.setDataConfig({defaultData:{id:"water",kit:"cyber",type:"water",color:"#001E0F",opacity:1,scale:{x:1e3,z:1e3},position:{x:0,y:1,z:0},collider:{enabled:!0,rigidbodyType:"FIXED",colliderType:"MESH"}}})}static validateCreation(e){return null!=e.reflector?{success:!1,message:"You have already selected a reflector for your world."}:{success:!0}}}e.s(["WaterComponentFactory",()=>a])},2845,e=>{"use strict";var t=e.i(47367),i=e.i(55140);class a extends i.DefaultComponentFactory{Type=t.FogComponent;static info={type:"fog",title:"Fog",image:"https://cyber.mypinata.cloud/ipfs/QmWrn71XnFAnNSfiAZvR2yWuHmzWRnuWvzkBzbQqWi5KLE?filename=fog.png",help:{tip:"Tip: Fog can soften the hard edge of your World"},singleton:!0,priority:6,disableLock:!0};static{this.setDataConfig({defaultData:{id:"fog",kit:"cyber",type:"fog",enabled:!0,near:300,far:500,fadeColor:"#054d73"}})}}e.s(["FogComponentFactory",()=>a])},57654,e=>{"use strict";var t=e.i(55140),i=e.i(5694),a=e.i(82214);class s extends t.DefaultComponentFactory{Type=a.PostProcessingComponent;static info={type:"postprocessing",title:"Filters",image:"https://cyber.mypinata.cloud/ipfs/QmUngiVamm1DRTfXnLnvWVrtigSkZ8QfiQJow6xCnPvt8F?filename=filters.png",help:{desc:"Add a filter to your entire world.  Choose between one of our presets or upload your own."},singleton:!0,required:!1,disableLock:!0};static{const e={id:"postprocessing",kit:"cyber",type:"postprocessing",enabled:!0,postProType:i.POST_TYPES.BLOOM,bloomOpts:i.POST_PROCESSINGS.Bloom.opts,lutOpts:i.POST_PROCESSINGS.LookUpTable.opts,tvOpts:i.POST_PROCESSINGS.TV.opts,trippyOpts:i.POST_PROCESSINGS.Trippy.opts};this.setDataConfig({defaultData:e})}}e.s(["PostProComponentFactory",()=>s])},70413,e=>{"use strict";var t=e.i(55140),i=e.i(19427),a=e.i(5814);let s={bump:{id:"bump",name:"Bump",image:a.Assets.normalMaps.bump,path:a.Assets.normalMaps.bump,format:".jpg"},ice:{id:"ice",name:"Ice",format:".jpg",image:a.Assets.normalMaps.ice,path:a.Assets.normalMaps.ice},holes:{id:"holes",name:"Holes",format:".jpg",image:a.Assets.normalMaps.holes,path:a.Assets.normalMaps.holes},ancient:{id:"ancient",name:"Ancient",format:".jpg",image:a.Assets.normalMaps.ancient,path:a.Assets.normalMaps.ancient},bricks:{id:"bricks",name:"Bricks",format:".jpg",image:a.Assets.normalMaps.bricks,path:a.Assets.normalMaps.bricks},metalsheet:{id:"metalsheet",name:"Metal Sheet",format:".jpg",image:a.Assets.normalMaps.metalsheet,path:a.Assets.normalMaps.metalsheet}};class o extends t.DefaultComponentFactory{Type=i.ReflectorComponent;static info={type:"reflector",title:"Reflector",image:"https://cyber.mypinata.cloud/ipfs/QmdPukshr3Xwe2vuNkaQYFt46LxLSpDnn2LKYF1Nxiiz36?filename=reflector.png",singleton:!0,required:!1,transform:{position:!0,rotation:!0}};static{const e={id:"reflector",kit:"cyber",type:"reflector",color:"#9fbada",position:{x:0,y:.01,z:0},scale:{x:1e3,z:1e3},opacity:1,blur:!0,normalmap:{enabled:!1,strength:.5,tiles:.3,images:s.bump,customImage:null},collider:{enabled:!0,rigidbodyType:"FIXED",colliderType:"MESH"}};this.setDataConfig({defaultData:e})}static validateCreation(e){return null!=e.water?{success:!1,message:"You have already selected a water surface for your world."}:{success:!0}}}e.s(["ReflectorComponentFactory",()=>o],70413)},93275,e=>{"use strict";var t=e.i(55140),i=e.i(79304);class a extends t.DefaultComponentFactory{Type=i.RainComponent;static info={type:"rain",title:"Rain",image:"https://cyber.mypinata.cloud/ipfs/QmPFNnYC2jXH1BQubSoremAJhwhSxwJ5vpAEFjEPLF18Ps?filename=rain.png",singleton:!0,disableLock:!0};static{this.setDataConfig({defaultData:{id:"rain",kit:"cyber",type:"rain",intensity:.5}})}}e.s(["RainComponentFactory",()=>a])},77056,e=>{"use strict";var t=e.i(20632),i=e.i(33513),a=e.i(55140);class s extends a.DefaultComponentFactory{Type=i.EnvmapComponent;static info={type:"envmap",title:"Envmap",image:"https://cyber.mypinata.cloud/ipfs/QmNtLjmgPjgEXcoEAzyxGv5qH6K6Q38EMDGceR5PTT91HN?filename=envmap.png",description:"Simulates realistic backgrounds and surroundings",tipNeeded:!0,singleton:!0,required:!0,draggable:!1,priority:t.COMPONENT_PRIORITY.LOW};static{this.setDataConfig({defaultData:{id:"envmap",kit:"cyber",type:"envmap",options:{type:"scene"}}})}}e.s(["EnvmapComponentFactory",()=>s])},13176,e=>{"use strict";var t=e.i(55140),i=e.i(59563);class a extends t.DefaultComponentFactory{Type=i.VRMAnimsComponent;static info={type:"vrm-anims",title:"Avatar animations",image:"https://cyber.mypinata.cloud/ipfs/QmNz4BsKXy37omp8tpvmdZFANsw5d98K3S5nes16HHkYi5?filename=avatar-animation.png",help:{desc:"A tool to customize avatar animations"},description:"A tool to customize avatar animations",tipNeeded:!0,singleton:!0,required:!1,priority:1,disableLock:!0};static{this.setDataConfig({defaultData:{id:"vrm-anims",kit:"cyber",type:"vrm-anims",anims:{},url:null},valuePaths:["anims"]})}}e.s(["VRMAnimsComponentFactory",()=>a])},33627,e=>{"use strict";var t=e.i(55140),i=e.i(91175),a=e.i(36828);class s extends t.DefaultComponentFactory{Type=i.TextComponent;static info={type:"text",title:"Text",image:"https://cyber.mypinata.cloud/ipfs/QmRpqVn3VWewraxYCEUfYKqQ8tyz8C1txLx8vEp3myJRRg?filename=text.png",draggable:!0,transform:!0,is2D:!0,studioTab:"worldSettings"};static getTitle(e){return e.name||e.text.slice(0,10)+(e.text.length>10?"...":"")}static{this.setDataConfig({defaultData:{kit:"cyber",type:"text",name:"",text:"Placeholder",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},align:"left",font:"aeonik-bold",lineHeight:60,textColor:"#ffffff",textTransform:"none",width:500,opacity:1,meta:{addedBy:"",placeholder:null}}})}dispose(){a.default.dispose()}}e.s(["TextComponentFactory",()=>s])},85564,e=>{"use strict";var t=e.i(24114),i=e.i(51740),a=e.i(3056),s=e.i(41671),o=e.i(55815),n=e.i(18176),r=e.i(12161),l=e.i(90242),c=e.i(62057),u=e.i(12110),h=e.i(99990);class d{constructor(){this.baseGeometry=new t.PlaneGeometry(1,1),this.baseGeometry.computeBoundingSphere(),this.instances={},this.wrappers={}}async get(e,s){let o=this.getInfos(s);if(!0==a.default.isLock(o)&&await a.default.loadOnce({name:o,url:o}),null==this.instances[o]){var n=a.default[o];null==n&&(n=await a.default.loadOnce({name:o,url:o})),n.colorSpace=t.SRGBColorSpace,!1==s.useMipMap&&(n.generateMipmaps=!1),null!=s.minFilter&&(n.minFilter=i[s.minFilter]),null!=s.magFilter&&(n.magFilter=i[s.magFilter]),this._texture=n,n.needsUpdate=!0,a.default.unlock(o),this.instances[o]=this.updateToInstance(n,s,o),e.add(this.instances[o])}return this.instances[o].add(s)}updateToInstance(e,t,i){let a=new h.default,u={side:2,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8},d=new n.default({...u,plugins:[a]}),p=new r.default({...u,plugins:[a]}),m=new l.default(u);d.map=e,p.map=e;let f=e.source?.data,v=f?.width&&f?.height?f.width/f.height:1;var g=new o.default(new s.default(this.baseGeometry,{rotation:!0,scale:!0,boundingSphere:this.baseGeometry.boundingSphere,useNormal:!0,transparencySorting:!0,opacity:!0,name:i+"_geometry",scaleRatio:v}),d,{visibleOnOcclusion:!0,lightingMaterial:p,occlusionMaterial:m,type:t.url,debug:!0});return g.receiveShadow=!0,g.castShadow=!0,g.customDepthMaterial=new c.default,g}dispose(e){e.mesh.remove(e)}disposeAll(){for(let e in this.instances)this.instances[e]&&(this.instances[e].parent&&this.instances[e].parent.remove(this.instances[e]),(0,u.DisposePipelinesMeshes)(this.instances[e]),this.instances[e].dispose(),this.instances[e]=null,a.default.remove(e));this.instances={}}getInfos(e){var t=e.url+"?";return!1==e.useMipMap&&(t+="mipMap=false&"),null!=e.minFilter&&(t+="minFilter="+e.minFilter+"&"),null!=e.magFilter&&(t+="magFilter="+e.magFilter+"&"),t}}e.s(["ImageFactory",()=>d])},86075,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(85564),o=e.i(38386),n=t([o]);[o]=n.then?(await n)():n;class r extends a.DefaultComponentFactory{Type=o.ImageComponent;static info={type:"image",title:"Image",image:"https://cyber.mypinata.cloud/ipfs/QmRMDB3BLksFgLoiM1mWsvPiP1y3HTTFa9aGzVgL9MP9Fd",draggable:!0,transform:!0,is2D:!0};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"image",name:"",url:"",mime_type:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},hd:!1,useMipMap:!0,minFilter:"LinearMipmapLinearFilter",magFilter:"LinearFilter",opacity:1,borderColor:"#000000",borderSize:.05,borderDepth:.1,borderOpacity:1,hasBorder:!1,meta:{addedBy:"",placeholder:""}}})}imageFactory=null;async init(e){return this.imageFactory=new s.ImageFactory,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new o.ImageComponent({space:this.space,container:this.container,info:this.info,data:e,imageFactory:this.imageFactory});return await t.onInit(),t}dispose(){super.dispose(),this.imageFactory.disposeAll(),this.imageFactory=null}}e.s(["ImageComponentFactory",()=>r]),i()}catch(e){i(e)}},!1),86644,e=>{"use strict";var t=e.i(24114),i=e.i(3056),a=t,s=e.i(62221),o=e.i(12110);class n extends a.Object3D{constructor(e={},t={},i={}){super(),this._opacity=i.opacity||1,this.currentInstanceContent=e.content,this.baseGeometry=new a.PlaneGeometry(1,1),this.curvedGeometry=null,this.mesh=new s.default(this.baseGeometry,new a.MeshBasicMaterial({side:2,map:e.previewTexture,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,transparent:!0}),{lightingMaterial:new a.MeshLambertMaterial({name:"VIDEO_LIGHTING_MATERIAL",side:2,map:e.previewTexture,transparent:!0}),occlusionMaterial:new a.MeshBasicMaterial({name:"VIDEO_OCCLUSION_MATERIAL",side:2,color:0})}),"curved"==i.displayMode&&this.updateDisplayMode(i),this.scale.set(e.previewTexture.ratio,1,1),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0,this.textures=e,this.videoData=t,i.opacity&&(this.opacity=i.opacity),this._isPlaying=!1,this.isPreview=!0,t.video?(this.scaleRatio=t.video.videoWidth/t.video.videoHeight,this.scale.set(this.scaleRatio,1,1)):this.scaleRatio=1,this.add(this.mesh)}play(){null!=this.videoData.video&&!1==this._isPlaying&&(this.videoData.video.play().catch(()=>{}),this.mesh.diffuseMaterials.material.map=this.videoData.videoTexture,this.mesh.lightingMaterials.material.map=this.videoData.videoTexture,this._isPlaying=!0,this.isPreview=!1)}pause(){null!=this.videoData.video&&!0==this._isPlaying&&(this.videoData.video.pause(),this._isPlaying=!1)}updateDisplayMode(e){"curved"==e.displayMode&&0!=e.curvedAngle?(null==this.curvedGeometry&&(this.curvedGeometry=new a.PlaneGeometry(1,1,30,1)),this.mesh.geometry=this.curvedGeometry,this.planeCurve(this.curvedGeometry,e.curvedAngle)):this.mesh.geometry=this.baseGeometry}planeCurve(e,t){let i=.5*e.parameters.width,s=new a.Vector2(-i,0),o=new a.Vector2(0,t),n=new a.Vector2(i,0),r=new a.Vector2().subVectors(s,o),l=new a.Vector2().subVectors(o,n),c=new a.Vector2().subVectors(s,n),u=r.length()*l.length()*c.length()/(2*Math.abs(r.cross(c)));(u==1/0||isNaN(u))&&(u=0);let h=new a.Vector2(0,t-u),d=2*(new a.Vector2().subVectors(s,h).angle()-.5*Math.PI),p=e.attributes.uv,m=e.attributes.position,f=new a.Vector2;for(let e=0;e<p.count;e++){let t=1-p.getX(e),i=m.getY(e);f.copy(n).rotateAround(h,d*t),m.setXYZ(e,f.x,i,-f.y)}m.needsUpdate=!0}stop(){null!=this.videoData.video&&(this._isPlaying||!1==this.isPreview)&&(this.videoData.video.pause(),this.mesh.diffuseMaterials.material.map=this.textures.previewTexture,this.mesh.lightingMaterials.material.map=this.textures.previewTexture,this.isPreview=!0,this._isPlaying=!1)}set opacity(e){this._opacity=e,this.mesh.material.opacity=e,this.mesh.diffuseMaterials.material.opacity=e,this.mesh.lightingMaterials.material.opacity=e}get opacity(){return this._opacity}buildCollisionMesh(){let e=new a.BufferGeometry;e.setAttribute("position",this.baseGeometry.getAttribute("position")),e.setAttribute("uv",this.baseGeometry.getAttribute("uv")),e.setIndex(this.baseGeometry.getIndex());let t=new a.MeshBasicMaterial({color:0xffffff,wireframe:!0,side:a.DoubleSide}),i=new a.Mesh(e,t);return i.scale.copy(this.scale),i.visible=!1,i}dispose(){if(this.stop(),null!=this.textures.previewTexture){let e=this.currentInstanceContent.indexOf(this);e>-1&&this.currentInstanceContent.splice(e,1),0==this.currentInstanceContent.length&&this.textures.previewTexture.dispose()}this.textures.previewTexture.dispose(),null!=this.videoData.videoTexture&&this.videoData.videoTexture.dispose(),null!=this.videoData.video&&(this.videoData.video=null),this.mesh&&((0,o.DisposePipelinesMeshes)(this.mesh,!0),this.mesh.dispose(),this.mesh=null)}}var r=e.i(5814);class l{constructor(){this.instances={}}async getPreviewOnly(e,a){if(!0==i.default.isLock(a.preview)&&await i.default.loadOnce({name:a.preview,url:a.preview}),null==this.instances[a.url+a.preview]){var s=a.preview;(null==s||s.endsWith(".mp4"))&&(s=r.Assets.textures.impact);let e=await i.default.loadOnce({name:s,url:s});e.colorSpace=t.SRGBColorSpace,e.ratio=e.source.data.width/e.source.data.height,i.default.unlock(s),this.instances[a.url+a.preview]={previewTexture:e,content:[]}}var o=new n(this.instances[a.url+a.preview],{video:null,videoTexture:null},a);return o.scaleRatio=this.instances[a.url+a.preview].previewTexture.ratio||1,this.instances[a.url+a.preview].content.push(o),e.add(o),o}async loadVideo(e,i){if(e.videoData?.video)return e.videoData.video;let a=await this.getVideo(i),s=new t.VideoTexture(a);return s.colorSpace=t.SRGBColorSpace,s.generateMipmaps=!1,e.videoData={video:a,videoTexture:s},e.scaleRatio=a.videoWidth/a.videoHeight,e.scale.set(e.scaleRatio,1,1),a}async get(e,t){let i=await this.getPreviewOnly(e,t);return t.url&&await this.loadVideo(i,t.url),i}dispose(e){}disposeAll(){for(let e in this.instances){let t=0;for(;t<this.instances[e].content.length;)this.instances[e].content[t].parent&&this.instances[e].content[t].parent.remove(this.instances[e].content[t]),this.instances[e].content[t].dispose(),this.instances[e].content[t]=null,i.default.remove(e),t++}this.instances={}}async getVideo(e){var t=document.createElement("video");t.crossOrigin="anonymous",t.playsInline=!0,t.muted=!0,t.loop=!0,t.src=e;var i=new Promise((e,i)=>{t.onloadeddata=t=>{e()},t.onerror=e=>{console.error("video.onerror",e),i()}});return t.load(),await i,t}}e.s(["VideoFactory",()=>l],86644)},93739,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(39374),o=e.i(86644),n=t([s]);[s]=n.then?(await n)():n;class r extends a.DefaultComponentFactory{Type=s.VideoComponent;static info={type:"video",title:"Video",image:"https://cyber.mypinata.cloud/ipfs/QmXTXCGaXGBxivCpdDNZQEx1qeCaTx1JmtbSUEhgCFJFCD",transform:!0,draggable:!0,is2D:!0};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"video",name:"",url:"",mime_type:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},borderColor:"#000000",borderSize:.05,borderDepth:.1,borderOpacity:1,hasBorder:!1,opacity:1,volume:1,audioType:"spatial",audioRange:3,autoPlay:!1,displayMode:"flat",curvedAngle:Math.PI/4,muted:!1,loadDistance:20,actionKey:"",focusDistance:9,infoBgColor:"#091117",infoTextColor:"#ffffff",infoOpacity:75,buttons:[],meta:{addedBy:"",placeholder:""}}})}videoFactory=null;async init(e){return this.videoFactory=new o.VideoFactory,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new s.VideoComponent({space:this.space,container:this.container,info:this.info,data:e,videoFactory:this.videoFactory});return await t.onInit(),t}dispose(){super.dispose(),this.videoFactory.disposeAll(),this.videoFactory=null}}e.s(["VideoComponentFactory",()=>r]),i()}catch(e){i(e)}},!1),1567,e=>{"use strict";var t=e.i(55140),i=e.i(95502),a=e.i(24114);class s extends a.InstancedBufferGeometry{constructor(e={}){super(),this.maxInstancedCount=e.lines;let t=new a.PlaneGeometry(1,10,1,e.divisions);t.translate(0,t.parameters.height/2,0),t.needsUpdate=!0,t.index&&this.setIndex(new a.BufferAttribute(t.index.array,1)),t.attributes.position&&this.setAttribute("position",new a.BufferAttribute(t.attributes.position.array,3)),t.attributes.uv&&this.setAttribute("uv",new a.BufferAttribute(t.attributes.uv.array,2));let i=0,s=[];for(;i<e.lines;)s.push(i/e.lines),i++;this.setAttribute("offset",new a.InstancedBufferAttribute(new Float32Array(s),1,!1,1))}}var o=a;let n=`
uniform float timer;
uniform float invaspect;
uniform vec2  invresolution;
uniform float aspect;


uniform vec2 resolution;

uniform float linewidth;
uniform float lineHeight;

varying vec2  vUv;

attribute float offset;

varying float loopAlpha;


#ifdef USE_FOG
	
	uniform float fogNear;

	uniform float fogFar;

#endif

uniform float radius;

#include <fog_pars_vertex>

vec2 circlePos( float angle ){
	
	return vec2(  cos( angle ),  sin( angle ) );

}


#define PI 3.1415926535897

uniform float divisions;

uniform float direction;

vec3 getPos( float offset, float displacement, float r ){

	vec2 cPos = circlePos( displacement * PI * 2.0  ) * r;

	return vec3(cPos.x, 0.0,  cPos.y);
}

float hash13(vec3 p3)
{
	p3  = fract(p3 * .1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
}

void main() {
	

	// float seed = hash13( offset  * 100.0);

	// float seed2 = hash13( offset * 100.0 + 100.0);

	// float seed3 = hash13( offset * 100.0 - 100.0);

	// float seed4 = hash13( offset * 20.0 - 50.0) * 10.1416;

	

	// float r = mod(radius * mix( 0.3, 1.0, seed2) - timer, radius);

	float llHeight = lineHeight;

	vUv = uv;

	mat4 m = projectionMatrix * modelViewMatrix;
	

	// float r = mod(seed * radius - timer, radius);
	float r = mod( offset * radius + (timer * direction) + 0.1, radius);

	loopAlpha = sin( PI * (r / radius) );


	// vec3 instancePrevious   =  getPos(offset , vUv.y - divisions, r );

	vec3 instanceStart   	=  getPos(offset , vUv.y, r );

	vec3 instanceEnd        =  getPos(offset , vUv.y + divisions, r );




	vec4 currentProjected = m * vec4( instanceStart, 1.0);

	vec2 currentScreen = currentProjected.xy / currentProjected.w;

	currentScreen.x *= aspect;


	vec4 nextProjected = m * vec4( instanceEnd, 1.0);

	vec2 nextScreen = nextProjected.xy / nextProjected.w;

	nextScreen.x *= aspect;

	vec2 dir = normalize(nextScreen - currentScreen);
	vec2 normal = vec2(-dir.y, dir.x);

	//extrude from center & correct aspect ratio
	normal *= linewidth * 0.5;
	normal.x /= aspect;

	vec4 offset = vec4(normal * sign(position.x), 0.0, 0.0);
	

	gl_Position = currentProjected + offset;

	// vec2 currentScreen = currentProjected.xy / currentProjected.w;

//correct for aspect ratio (screenWidth / screenHeight)
	// currentScreen.x *= aspect;



	// vec4 start 	= modelViewMatrix * vec4( instanceStart, 1.0 );
	
	// vec4 end 	= modelViewMatrix * vec4( instanceEnd, 1.0 );

	// // clip space
	// vec4 clipStart = projectionMatrix * start;
	// vec4 clipEnd = projectionMatrix * end;

	// // ndc space
	// vec2 ndcStart = clipStart.xy / clipStart.w;
	// vec2 ndcEnd = clipEnd.xy / clipEnd.w;

	// // direction
	// vec2 dir = ndcEnd - ndcStart;

	// // account for clip-space aspect ratio
	// dir.x /= invaspect;
	// dir = normalize( dir );

	// vec4 finalPosition = m * vec4(instanceStart, 1.0);

	// // perpendicular to dir
	// //vec4 offset = vec4( dir.y, dir.x, 0.0, 1.0 );

	// vec4 normal = vec4( -dir.y, dir.x, 0., 1. );



    // normal.xy *= .5 * linewidth;
    // normal *= projectionMatrix;
    // if( sizeAttenuation == 0. ) {
    //     normal.xy *= finalPosition.w;
    //     normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    // }

	

	// finalPosition.xy += normal.xy *  sign( position.x );

	// gl_Position = finalPosition;

	

	vec3 transformed = instanceStart.xyz;

	vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

	#include <worldpos_vertex>

	#include <fog_vertex>
	  
}   


`,r=`

varying vec2  vUv;

varying float loopAlpha;

varying vec3 debug;

uniform vec3 color;

#include <fog_pars_fragment>


void main() {

	float sides = sin(vUv.x * 3.1416);

	float alpha = sides * loopAlpha;
	// float alpha = sides ; ;

	// vec3 colorA = vec3(0.0, 0.5, 1.0);
	// vec3 colorB = vec3(1.0, 1.0, 1.0);

	// vec3 c = mix( colorA, colorB, vUv.y);

	if( alpha < 0.1 ) {

		discard;
	}

	gl_FragColor 	= vec4(color, alpha);
	// gl_FragColor 	= vec4(debug, 1.0);

	#ifdef OCCLUSION 

		gl_FragColor.rgb = vec3(0.0);
		
	#else

		#include <colorspace_fragment>

		#include <fog_fragment>

	#endif

 
}`;var l=e.i(32845);class c extends o.ShaderMaterial{constructor(e){let t={vertexShader:n,fragmentShader:r,uniforms:{direction:{value:e.direction},timer:l.default.timer,invaspect:l.default.invaspect,aspect:l.default.aspect,invresolution:l.default.invresolution,resolution:l.default.resolution,height:{value:e.height},radius:{value:e.radius},linewidth:{value:e.linewidth},lineHeight:{value:e.lineHeight},divisions:{value:1/e.divisions},color:{value:new o.Color(e.color??0xffffff)}},fog:!0,transparent:!0,side:2};t.uniforms=Object.assign(t.uniforms,o.UniformsLib.fog),super(t)}}var u=e.i(62221);class h extends u.default{constructor(e){super(new s(e),new c(e),{visibleOnMirror:!1}),this.frustumCulled=!1}get radius(){return this.material.uniforms.radius.value}set radius(e){this.material.uniforms.radius.value=e}get lineWidth(){return this.material.uniforms.linewidth.value}set lineWidth(e){this.material.uniforms.linewidth.value=e}get color(){return this.material.uniforms.color.value.getHex()}set color(e){this.material.uniforms.color.value.set(e)}get direction(){return this.material.uniforms.direction.value}set direction(e){this.material.uniforms.direction.value=e}}let d={height:.5,radius:5,linewidth:.14,divisions:100,position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},lines:4,direction:-1,target:null};class p{get(e){let t=Object.assign(d,e),i=new h(t);return t.position&&i.position.set(t.position.x,t.position.y,t.position.z),t.rotation&&i.rotation.set(t.rotation.x,t.rotation.y,t.rotation.z),i}}class m extends t.DefaultComponentFactory{Type=i.WaveComponent;static info={type:"wave",title:"Wave",image:"https://cyber.mypinata.cloud/ipfs/QmWvKkHzUEX4P6WTPhY3exVyhMMz1kUJDPh19c3xyhtxJM",draggable:!0};static{this.setDataConfig({defaultData:{kit:"cyber",type:"wave",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},height:.5,radius:5,linewidth:.14,divisions:100,lines:4,direction:-1,color:"#ffffff",target:null}})}waveFactory=null;async init(e){return this.waveFactory=new p,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.WaveComponent({space:this.space,container:this.container,info:this.info,data:e,waveFactory:this.waveFactory});return await t.onInit(),t}dispose(){super.dispose(),this.waveFactory=null}}e.s(["WaveComponentFactory",()=>m],1567)},72495,e=>{"use strict";var t=e.i(55140),i=e.i(20321),a=e.i(3056),s=e.i(24114),o=s;let n=`
attribute vec3 offset;

attribute vec3 scale;

attribute float aOpacity;

varying float vAlpha;

varying vec2 vUv;

attribute vec4 atlas;

varying vec3 vEye;

#define FADE_DISTANCE_MIN  30.0
#define FADE_DISTANCE_MAX  100.0

#include <fog_pars_vertex>

vec3 billboard(vec3 v, mat4 view, vec3 center, float size, vec3 off) {


	vec3 lookat = (cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 100.0);

    vec3 look = normalize(lookat - center);
    // vec3 look = normalize(cameraPosition - center);
    vec3 cameraUp = vec3(view[0][1], view[1][1], view[2][1]);
    vec3 billboardRight = cross(cameraUp, look);
    vec3 billboardUp = cross(look, billboardRight);
    vec3 pos = off + billboardRight * v.x * size + billboardUp * v.y * size;
    return pos;
}


void main(){

    // vOpacity = aOpacity;
    
    vUv = uv;

    vUv = ( vUv * atlas.xy) + atlas.zw;

    vec3 transformed =   billboard( vec3(  position.xy, 0.0) , viewMatrix, offset, scale.x, offset.xyz );

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

    // float vEye = mvPosition.z;

	float distToCamera = smoothstep(FADE_DISTANCE_MIN ,FADE_DISTANCE_MAX, -mvPosition.z);

    gl_Position = projectionMatrix * mvPosition;

    vAlpha = distToCamera * aOpacity;

    #include <worldpos_vertex>

    #include <fog_vertex>
}

`,r=`
varying vec2 vUv;

uniform sampler2D tInput;

varying vec3 vEye;

varying float vAlpha;

#include <fog_pars_fragment>

void main(){

    gl_FragColor = texture2D( tInput, vUv );

    gl_FragColor.a *= vAlpha;

    #include <colorspace_fragment>

    #include <fog_fragment>

}`;class l extends o.ShaderMaterial{constructor(e={}){var t={};t.vertexShader=n,t.fragmentShader=r,t.uniforms={tInput:{value:e.texture}},t.uniforms=Object.assign(t.uniforms,o.UniformsLib.fog),t.transparent=!0,t.side=0,t.depthWrite=!1,t.depthTest=!1,t.fog=!0,super(t)}}var c=e.i(55815),u=e.i(41671);e.i(62057);var h=e.i(5814);class d{constructor(){this.isInit=!1,this._init=!1,this._instances={}}async preload(){let e={name:"CLOUD_TEXTURE",url:h.Assets.textures.cloudsalt};await a.default.loadTextures([e])}async get(e,t={}){if(this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation),null==this._instances.clouds){let t=new s.PlaneGeometry(2,2);this._instances.clouds=new c.default(new u.default(t,{scale:!0,opacity:!0,atlas:!0,boundingSphere:t.boundingSphere,transparencySorting:!0,name:"cloud_geometry"}),new l({texture:a.default.CLOUD_TEXTURE}),{visibleOnOcclusion:!1,type:"CLOUD"}),e.add(this._instances.clouds)}null==t.atlas&&(t.atlas=Math.floor(4*Math.random()));let i=this._instances.clouds.add(t);return this.setAtlas(i,t),i}buildCollisionMesh(){if(null==this.collisionMesh){let e=new s.BoxGeometry(2,2,2);this.collisionMesh=new Mesh(e)}return this.collisionMesh.visible=!1,mesh}setAtlas(e,t){if(null!=t.atlas)switch(parseInt(t.atlas)){case 0:e.atlas={x:.5,y:.5,z:0,w:0};break;case 1:e.atlas={x:.5,y:.5,z:.5,w:0};break;case 2:e.atlas={x:.5,y:.5,z:0,w:.5};break;case 3:e.atlas={x:.5,y:.5,z:.5,w:.5}}}disposeAll(){this._instances.clouds&&(this._instances.clouds.parent&&this._instances.clouds.parent.remove(this._instances.clouds),this._instances.clouds.geometry.dispose(),this._instances.clouds.dispose(),this._instances.clouds=null)}}class p extends t.DefaultComponentFactory{Type=i.CloudComponent;static info={type:"cloud",title:"Cloud",image:"https://cyber.mypinata.cloud/ipfs/QmWCyBSPXH34DmRedQUuGvUENtfABu6dc8KmcXDmq1Gpbq",singleton:!1,required:!1,priority:11,transform:!0};static{this.setDataConfig({defaultData:{kit:"cyber",type:"cloud",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},opacity:1,scale:{x:1,y:1,z:1},atlas:0}})}cloudFactory=null;async init(e){return this.cloudFactory=new d,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.CloudComponent({space:this.space,container:this.container,info:this.info,data:e,cloudFactory:this.cloudFactory});return await t.onInit(),t}dispose(){super.dispose(),this.cloudFactory=null}}e.s(["CloudComponentFactory",()=>p],72495)},83136,e=>{"use strict";var t=e.i(55140),i=e.i(20002),a=e.i(24114),s=e.i(55815),o=e.i(41671);let n=`
attribute   vec3 icolor;

attribute   vec3 offset;

attribute   vec3 scale;

attribute   vec4 rotation;

attribute   float aOpacity;

varying     vec2 vUv;

varying     vec3 vNormal;

varying     vec3 vEye;

varying     float vOpacity;

#include <fog_pars_vertex>

#define INSTANCE



vec3 applyQuat( vec4 q, vec3 v ){

    return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
}
 

mat3 rotateY(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition(){

    #ifndef INSTANCE

       return position;

    #endif

    vec4 quat = rotation;

    vec3 pos = position;

    #ifdef ROTATING

        pos = rotateY(timer)  * pos;

    #endif

    return applyQuat ( quat, ( pos * scale )) + offset;

}


vec3 getNormal(){

    #ifndef INSTANCE

       return normal;

    #endif

    vec4 quat = rotation;

    vec3 pos = normal;

    #ifdef ROTATING

        pos = rotateY(timer)  * pos;

    #endif

    return applyQuat ( quat, ( pos * scale ));

}


void main(){

    vOpacity = aOpacity;

    vUv = uv;

    vec3 normal = getNormal();

    vNormal =  normalize(normalMatrix * normal);

    vec3 transformed = getPosition();

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0);

    gl_Position = projectionMatrix * mvPosition;

    vEye = mvPosition.xyz;

    #include <worldpos_vertex>

    #include <fog_vertex>
}`,r=`
float hash(float p) { p = fract(p * 0.011); p *= p + 7.5; p *= p + p; return fract(p); }
float hash(vec2 p) {vec3 p3 = fract(vec3(p.xyx) * 0.13); p3 += dot(p3, p3.yzx + 3.333); return fract((p3.x + p3.y) * p3.z); }
float noise1D(vec3 coord) {
    float x = (coord.x + coord.y) + coord.z * 50.0;
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), u);
    // return x;
}

#include <fog_pars_fragment>


#define FADE_DISTANCE_MIN 30.0
#define FADE_DISTANCE_MAX 40.0

uniform     float timer;

varying     float vOpacity;

varying     vec3 vNormal;

varying     vec3 vEye;

varying     vec2 vUv;

void main(){


    vec4 final = vec4(1., 1., 1., 1.);

    float distToCamera = smoothstep(FADE_DISTANCE_MIN ,FADE_DISTANCE_MAX, -vEye.z);

    float rim = 0.8 * abs( dot( vNormal, normalize( vEye ) ) );

    rim = smoothstep( 0.0, 1., rim );

    final.a =  rim * vOpacity;

    // vec3 x = vec3(vUv.y * 4.0 + timer * 0.01);
    vec3 x = vec3(vUv.y * 4.0 + timer * 0.05);
     x.y -= timer;
    float noise = noise1D(x);
    final.a = mix( 0.0, 1.5, final.a * smoothstep(0.1, 1.0, sin( 3.1416 * vUv.x )) * mix(0.9, 1., noise) * distToCamera);
    
    gl_FragColor = final;

    #include <colorspace_fragment>

    #include <fog_fragment>
}

`;var l=e.i(32845);class c{constructor(){this.isInit=!1,this._init=!1,this._instances={}}async preload(){let e=new a.CatmullRomCurve3([new a.Vector3(0,0,0),new a.Vector3(0,5,0),new a.Vector3(0,10,0)]);this.geometry=new a.TubeGeometry(e,3,5,8,!1)}async get(e,t={}){if(this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation),null==this.mesh){let t=this.geometry;t.computeBoundingSphere();let i={name:"GODRAY_MATERIAL",uniforms:{timer:l.default.timer},vertexShader:n,fragmentShader:r,transparent:!0,depthWrite:!1,side:2,fog:!0};i.uniforms=Object.assign(i.uniforms,a.UniformsLib.fog);let c=new a.ShaderMaterial(i),u=new a.ShaderMaterial(i);this.mesh=new s.default(new o.default(t,{scale:!0,opacity:!0,useNormal:!0,transparencySorting:!0,color:!0,rotation:!0,boundingSphere:t.boundingSphere,name:"godray_geometry"}),c,{lightingMaterial:u,visibleOnOcclusion:!0,type:"GODRAY"}),this.mesh.renderOrder=1e5,e.add(this.mesh)}let i=this.mesh.add(t);return i.buildCollisionMesh=this.buildCollisionMesh,i}onCollision(e){}buildCollisionMesh=()=>{null==this._material&&(this._material=new a.MeshBasicMaterial({color:0xff0000,wireframe:!0}));let e=new a.Mesh(this.geometry,this._material);return e.visible=!1,e.updateMatrixWorld(),this._collisionMesh=e,e};disposeAll(){this.mesh&&(this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose(),this.mesh=null)}}class u extends t.DefaultComponentFactory{Type=i.GodrayComponent;static info={type:"godray",title:"Godray",image:"https://cyber.mypinata.cloud/ipfs/QmYCMkRiYvwEHW2SSLgmASSxP8FpGRZ8hep5dEUDGecqeV?filename=godray.png",draggable:!0,transform:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{kit:"cyber",type:"godray",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:10,z:1},opacity:1,color:0xffffff}})}godrayFactory=null;async init(e){return this.godrayFactory=new c,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.GodrayComponent({space:this.space,container:this.container,info:this.info,data:e,godrayFactory:this.godrayFactory});return await t.onInit(),t}dispose(){super.dispose(),this.godrayFactory=null}}e.s(["GodrayComponentFactory",()=>u],83136)},95112,e=>{"use strict";var t=e.i(55140),i=e.i(70966),a=e.i(24114),s=e.i(55815),o=e.i(41671),n=e.i(44);let r=`
attribute float vertexAnimation;

attribute vec3 offset;

attribute vec4 rotation;

attribute vec3 scale;

uniform float timer;

attribute float randomID;

mat3 calcLookAtMatrix(vec3 origin, vec3 target, float roll) {
  vec3 rr = vec3(sin(roll), cos(roll), 0.0);
  vec3 ww = normalize(target - origin);
  vec3 uu = normalize(cross(ww, rr));
  vec3 vv = normalize(cross(uu, ww));

  return mat3(uu, vv, ww);
}
varying vec2 vUv;

vec3 calcPos( float t, float radius, vec3 center ){

    return vec3(
        radius * cos( t ) + center.x,
        center.y + sin(t * 2.0),
        radius * sin( t ) + center.z
    );
   
}

float nrand( vec2 n )
{
	return fract(sin(dot(n.xy, vec2(12.9898, 78.233)))* 43758.5453);
}

varying vec2 vHighPrecisionZW;

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

#include <fog_pars_vertex>


${n.default}

void main() {

    
    #ifdef ANIMATED

        float randomFloat = nrand( vec2(offset.x, offset.z) );
        // float randDirection = nrand( offset.xy * 40.0);
        float randDirection = nrand( vec2(offset.z, offset.x) );

    #else

        float randomFloat = nrand( vec2(randomID) * 40.0);
        // float randDirection = nrand( offset.xy * 40.0);
        float randDirection = nrand( vec2(randomID) * 10.0);

    #endif

    float rT = ( randomFloat + timer) * mix( when_gt( randDirection, 0.5 ), -1.0, 1.0);

	vUv = uv;

	vec3 p = vec3( position);

	float range = 1.0;

	float t = (rT * 16. * mix(0.8, 1.2, range)) + range;
	p.y = (sin( t ) + 1.) * vertexAnimation;
 
    #ifdef ANIMATED

        vec3 cPos = calcPos( rT, 5.0, offset );
        vec3 target = calcPos( rT + 0.01, 5.0, offset );
        mat3 camMat = calcLookAtMatrix(target,cPos,0.0);

	    vec3 transformed = (p * camMat) * 0.4 * scale + cPos;

    
    #else

        vec3 transformed = getPositionWithOptions( p, scale * 0.4, rotation, offset);

    
    #endif



    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

	gl_Position = projectionMatrix * mvPosition;

    vHighPrecisionZW = gl_Position.zw;

    #include <worldpos_vertex>

    #include <fog_vertex>

}
`,l=`
varying vec2 vUv;

uniform sampler2D map;

#include <fog_pars_fragment>

void main() {

	gl_FragColor = texture2D(map, vUv);

	if(gl_FragColor.a < 0.01){
		discard;
	}

	#include <colorspace_fragment>

	#include <fog_fragment>
}
`,c=`
#include <common>
#include <packing>

varying vec2 vUv;

uniform sampler2D map;

varying vec2 vHighPrecisionZW;

void main() {

	vec4 color = texture2D(map, vUv);

	if(color.a < 0.01){
		discard;
	}

    float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

    gl_FragColor = packDepthToRGBA( fragCoordZ );
    
}
`;var u=a;class h extends u.BufferGeometry{constructor(){super(),this.setAttribute("position",new u.BufferAttribute(new Float32Array([0,0,-1,-1,0,0,0,0,1,0,0,1,1,0,0,0,0,-1]),3)),this.setAttribute("uv",new u.BufferAttribute(new Float32Array([.504255,.028216,.985024,.508985,.504255,.989754,.503497,.990385,.022727,.509615,.503497,.028846]),2)),this.customAttributes=[{name:"vertexAnimation",content:new u.BufferAttribute(new Int16Array([0,1,0,0,1,0]),1)}]}}var d=e.i(32845),p=e.i(3056),m=e.i(5814),f=e.i(67217);class v{constructor(e={}){this.factoryOptions=e,this._init=!1,this._instances={}}async preload(){this.geometry=new h;let e={name:"BIRD_TEXTURE",url:m.Assets.textures.butterfly};null==p.default.BIRD_TEXTURE&&await p.default.loadTextures([e]),this.texture=p.default.BIRD_TEXTURE,this.texture.colorSpace=a.SRGBColorSpace,this.texture.needsUpdate=!0}async get(e,t={}){if(this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation),null==this.mesh){let i=this.geometry;i.computeBoundingSphere();let n={name:"bird_material",side:2,uniforms:{timer:d.default.timer,map:{value:this.texture}},vertexShader:r,fragmentShader:l,transparent:!0,fog:!0,defines:{INSTANCE:1}};(!0==this.factoryOptions.animated||null==this.factoryOptions.animated)&&(n.defines.ANIMATED=1),n.uniforms=Object.assign(n.uniforms,a.UniformsLib.fog);let u=new a.ShaderMaterial(n),h=new a.ShaderMaterial(n);this.mesh=new s.default(new o.default(i,{shadow:t.shadow,scale:!0,opacity:!0,useNormal:!0,color:!0,rotation:!0,randomID:!0!=this.factoryOptions.animated,boundingSphere:i.boundingSphere,name:"bird_geometry"}),u,{lightingMaterial:h,visibleOnOcclusion:!0,type:"BIRD"}),this.mesh.customDepthMaterial=new a.ShaderMaterial({side:2,uniforms:{timer:d.default.timer,map:{value:this.texture}},vertexShader:r,fragmentShader:c}),(!0==this.factoryOptions.animated||null==this.factoryOptions.animated)&&(this.mesh.customDepthMaterial.defines.ANIMATED=1),this.mesh.layers.disableAll(),this.mesh.layers.enable(f.CAMERA_LAYERS.DYNAMIC),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,e.add(this.mesh)}let i=this.mesh.add(t);return i.buildCollisionMesh=this.buildCollisionMesh,i}onCollision(e){}buildCollisionMesh=()=>{null==this._material&&(this._material=new a.MeshBasicMaterial({color:0xff0000,wireframe:!0}));let e=new a.Mesh(this.geometry,this._material);return e.visible=!0,e.updateMatrixWorld(),this._collisionMesh=e,e};disposeAll(){this.mesh&&(this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose(),this.mesh=null)}}class g extends t.DefaultComponentFactory{Type=i.BirdComponent;static info={type:"bird",title:"Bird",image:"https://cyber.mypinata.cloud/ipfs/QmdCDUBBPQApgDNLZHZH5BKaGoJ1zDjgC3T2V7tBhGUzsH?filename=butterfly.png",transform:!0,draggable:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{kit:"cyber",type:"bird",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},opacity:1,color:0xffffff}})}birdFactory=null;async init(e){return this.birdFactory=new v,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.BirdComponent({space:this.space,container:this.container,info:this.info,data:e,birdFactory:this.birdFactory});return await t.onInit(),t}dispose(){super.dispose(),this.birdFactory=null}}e.s(["BirdComponentFactory",()=>g],95112)},5142,e=>{"use strict";var t=e.i(18176),i=e.i(23276),a=e.i(55815),s=e.i(41671),o=e.i(24114),n=e.i(19972),r=e.i(25206),l=e.i(48866),c=e.i(528);class u extends o.Group{constructor(e,t,i={}){super(),this.lodMeshes=e,this.masterGeometry=t,this.instanceType=i.type,e.forEach((e,t)=>{e._lodIndex=t,e._isLODChild=!0,this.add(e)}),this.instances=[],this.count=-1,this.instancesCount=0,this.wrapperFlagUpdates=[],this._visible=!0,this.addEvents()}get visible(){return this._visible}set visible(e){this._visible=e}setScaleRatio(e){this._scaleRatio=e,this.lodMeshes.forEach(t=>t.setScaleRatio(e))}sort(e,t=!1){if(0===this.instances.length){this.masterGeometry._maxInstanceCount=0,this.lodMeshes.forEach(e=>{e.geometry._maxInstanceCount=0,e.visible=!1});return}if(null!=this.masterGeometry.useUniqueFrustumTestFunction){let t=e&&e.frustum?e.frustum:l.default._frustum;if(!1===this.masterGeometry.useUniqueFrustumTestFunction(t)){this.masterGeometry._maxInstanceCount=0,this.lodMeshes.forEach(e=>{e.geometry._maxInstanceCount=0,e.visible=!1});return}}if(this.masterGeometry.copyBuffer){if(this.masterGeometry.bufferVersion!=this.masterGeometry.copyBuffer.bufferVersion&&this.masterGeometry.updateCopyBuffers(this.masterGeometry.copyBuffer),this.masterGeometry._maxInstanceCount=this.masterGeometry.copyBuffer._maxInstanceCount,this.masterGeometry.projMatrix=this.masterGeometry.copyBuffer.projMatrix,this.masterGeometry._wMatrix=this.masterGeometry.copyBuffer._wMatrix,this.masterGeometry.computeClosestDistance(e),this.masterGeometry._lods){let e=0;for(;e<this.masterGeometry._lods.length;){let t=this.masterGeometry._lods[e],i=this.masterGeometry.copyBuffer._lods[e];t._maxInstanceCount=i._maxInstanceCount,t._closestDistance=i._closestDistance,e++}}}else!0===this.masterGeometry.useSorting?(this.masterGeometry.sort(this.instances,e),this.masterGeometry.computeClosestDistance(e)):this.instancesCount!==this.instances.length&&(this.masterGeometry.assemble(this.instances),this.instancesCount=this.instances.length);if(!1===this.masterGeometry.useSorting){let e=0;for(;e<this.wrapperFlagUpdates.length;)this.masterGeometry.updateNonSorted(this.wrapperFlagUpdates[e]),e++;this.wrapperFlagUpdates=[],this.masterGeometry.rangeNonSorted(this.instances)}let i=!1;this.lodMeshes.forEach((e,t)=>{let a=this.masterGeometry._lods[t],s=a._maxInstanceCount>0;e.visible=s,s&&(i=!0,e._closestDistance=a._closestDistance||this.masterGeometry._closestDistance)}),this._visible=i}add(e){return e._isLODChild||e.isObject3D?super.add(e):this.addInstance(e)}addInstance(e){if(null==this.masterGeometry)return;this.count++,null!=this._scaleRatio&&(e.scaleRatio=this._scaleRatio);let t=this.count;!1===this.masterGeometry.useSorting&&(this.lodMeshes[0].nonUsedIndexes&&this.lodMeshes[0].nonUsedIndexes.length>0&&(t=this.lodMeshes[0].nonUsedIndexes.shift()),this.lodMeshes[0].usedIndexes&&this.lodMeshes[0].usedIndexes.push(t));let i=new c.default(this,this.masterGeometry,t,e);return this.instances.push(i),!1===this.masterGeometry.useSorting&&this.wrapperFlagUpdates.push(i),i}wrapperUpdate(e){this.wrapperFlagUpdates.push(e)}remove(e){return e._isLODChild||e.isObject3D?super.remove(e):this.removeInstance(e)}removeInstance(e){if(null==this.masterGeometry)return;let t=-1;if(!1===this.masterGeometry.useSorting){let t=this.lodMeshes[0].usedIndexes?.indexOf(e.id);void 0!==t&&-1!==t&&(this.lodMeshes[0].usedIndexes.splice(t,1),this.lodMeshes[0].nonUsedIndexes.push(e.id))}else if(-1===(t=this.instances.indexOf(e)))return;this.instances.splice(t,1)}_update(e,t,i=!1){let a=this;for(;null!==a.parent;)a=a.parent;null!=a&&a===e&&this.sort(t,i)}addEvents(){null==this.updateEvent&&(this.updateEvent=this._update.bind(this),n.default.on(r.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent))}removeEvents(){null!=this.updateEvent&&(n.default.off(r.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent),this.updateEvent=null)}dispose(){this.removeEvents(),this.lodMeshes.forEach(e=>{e.dispose&&e.dispose()})}reset(){this.dispose()}get geometry(){return this.masterGeometry}get baseGeometry(){return this.masterGeometry}get material(){return this.lodMeshes[0]?.material}set material(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.material=e})}get customDepthMaterial(){return this.lodMeshes[0]?.customDepthMaterial}set customDepthMaterial(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.customDepthMaterial=e})}get castShadow(){return this.lodMeshes[0]?.castShadow}set castShadow(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.castShadow=e})}get receiveShadow(){return this.lodMeshes[0]?.receiveShadow}set receiveShadow(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.receiveShadow=e})}get frustumCulled(){return this.lodMeshes[0]?.frustumCulled}set frustumCulled(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.frustumCulled=e})}get layers(){return this.lodMeshes[0]?.layers}set layers(e){this.lodMeshes&&this.lodMeshes.forEach(t=>{t.layers&&e&&(t.layers.mask=e.mask)})}}var h=e.i(62057),d=e.i(67217),p=e.i(21045),m=0;class f{constructor(e={}){this.isInit=!1,this._init=!1,this._instances={}}async preload(){}get(e,o={}){let n,r;var l=Object.assign({material:null,useGeometryColor:!1,useNormal:!0,scale:!0,opacity:!0,rotation:!0,rotationY:!1,boundingSphere:null,name:"custom_instanced_geometry",plugins:null,chunks:null,enableRealTimeShadow:!1,useFrustumCulling:!0,useSorting:!0,atlas:!1,randomID:!1},o);let c=l.baseMesh,f=c.geometry.clone();c.geometry.lod&&(f.lod=c.geometry.lod.map(e=>e.clone())),f.computeBoundingSphere();let v={};l.plugins&&(v.plugins=l.plugins),l.chunks&&(v.chunks=l.chunks),l.material?(l.material.diffuseMaterial?(n=l.material.diffuseMaterial).side=2:n=l.material,l.material.lightingMaterial?((r=l.material.lightingMaterial).side=2,r.envMapIntensity=0):r=l.material):((n=new t.default((0,p.withUnlitEmissive)(v,c.material))).copy(c.material),(0,p.applyUnlitEmissive)(n,c.material),n.side=2,(r=new i.default(v)).copy(c.material),r.side=2,r.envMapIntensity=0);let g={useGeometryColor:l.useGeometryColor,scale:l.scale,opacity:l.opacity,useNormal:l.useNormal,rotation:l.rotation,rotationY:l.rotationY,boundingSphere:f.boundingSphere,name:"custom_instanced_geometry"+m,plugins:l.plugins,chunks:l.chunks,useFrustumCulling:l.useFrustumCulling,useSorting:l.useSorting,atlas:l.atlas,randomID:l.randomID};g=Object.assign(g,l.instancedGeometryOptions);let y={lightingMaterial:r,occlusionMaterial:n,lightingOcclusionMaterial:r,visibleOnOcclusion:!0,type:"custom_instanced_mesh"+m};l.material?.occlusionMaterial&&(y.occlusionMaterial=l.material.occlusionMaterial),l.material?.lightingOcclusionMaterial&&(y.lightingOcclusionMaterial=l.material.lightingOcclusionMaterial);let b=function(e,t,i={},o={}){let n=new s.default(e,i);return n.isLOD?new u(n.getLODGeometries().map((e,i)=>{let s=new a.default(e,t,{...o,_isLODChild:!0});return s.frustumCulled=!1,s._lodIndex=i,s._isLODChild=!0,s}),n,o):new a.default(n,t,o)}(f,n,g,y);m++,!0==l.enableRealTimeShadow&&(b.layers.disableAll(),b.layers.enable(d.CAMERA_LAYERS.DYNAMIC));let x={defines:{SHADOW:"",DEBUG:""}};return l.plugins&&(x.plugins=l.plugins,x.chunks=l.chunks),b.frustumCulled=!1,b.customDepthMaterial=new h.default(x),b.castShadow=!0,b.receiveShadow=!0,e&&e.add(b),b}wrapperUpdate(e){this.mesh.wrapperUpdate(e)}onCollision(e){}}e.s(["InstancedMeshFactory",()=>f],5142)},23198,e=>{"use strict";var t=e.i(5142),i=e.i(24114),a=e.i(19972),s=e.i(25206);class o extends i.ShaderMaterial{constructor(e){let t={vertexShader:`

                attribute vec3 offset;
                attribute vec4 rotation;
                attribute vec3 scale;

                float nrand( vec2 n )
                {
                    return fract(sin(dot(n.xy, vec2(12.9898, 78.233)))* 43758.5453);
                }

                vec3 applyQuat( vec4 q, vec3 v ){

                    return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
                }

                vec3 getPosition(){


                    vec4 quat = rotation;

                    vec3 pos = position;

                    return applyQuat ( quat, ( pos * scale )) + offset;

                }


                // FOG
                #include <common>
                #include <fog_pars_vertex>
                // FOG
                #include <shadowmap_pars_vertex>
                uniform sampler2D uNoiseTexture;
                uniform float uNoiseScale;
                uniform float uTime;

                uniform float colorRepartition;
                
                varying vec3 vColor;
                varying vec2 vGlobalUV;
                varying vec2 vUv;
                varying vec3 vNormal;
                varying vec3 vViewPosition;
                varying vec2 vWindColor;
                varying vec4 localworldPosition;

                varying vec3 baseColor;
                varying vec3 tipCol1;
                varying vec3 tipCol2;

                uniform vec3 uBaseColor;
                uniform vec3 uTipColor1;
                uniform vec3 uTipColor2;

                uniform vec3 uBaseColor2;
                uniform vec3 uTipColor3;
                uniform vec3 uTipColor4;

                float when_gt(float x, float y) {
                    return max(sign(x - y), 0.0);
                }

                  
                void main() {   

                    float r = rand( vec2( offset.x +  offset.y, offset.z ) * 10.0 );

                    float a = when_gt(r,colorRepartition);

                    baseColor = mix( uBaseColor, uBaseColor2,  a);

                    tipCol1 = mix( uTipColor1, uTipColor3, a );

                    tipCol2 = mix( uTipColor2, uTipColor4, a );

                    vec3 position = getPosition();
                   
                    #include <color_vertex>
                    
                    // FOG
                    #include <begin_vertex>
                    #include <project_vertex>
                    // FOG
                    
                    // SHADOW
                    #include <beginnormal_vertex>
                    #include <defaultnormal_vertex>
                    #include <worldpos_vertex>
                    #include <shadowmap_vertex>
                    // SHADOW

                    // wind effect
                    vec2 uWindDirection = vec2(1.0,1.0);
                    float uWindAmp = 0.1;
                    float uWindFreq = 50.;
                    float uSpeed = 1.0;
                    float uNoiseFactor = 5.50;
                    float uNoiseSpeed = 0.002;

                    vec2 windDirection = normalize(uWindDirection); // Normalize the wind direction
                    vec4 modelPosition = vec4(position, 1.0);;

                    float terrainSize = 100.;
                    vGlobalUV = (terrainSize-vec2(modelPosition.xz))/terrainSize;

                    vec4 noise = texture2D(uNoiseTexture,vGlobalUV+uTime*uNoiseSpeed);

                    float sinWave = sin(uWindFreq*dot(windDirection, vGlobalUV) + noise.g*uNoiseFactor + uTime * uSpeed) * uWindAmp * (1.-uv.y);

                    float xDisp = sinWave;
                    float zDisp = sinWave;
                    modelPosition.x += xDisp;
                    modelPosition.z += zDisp;

                    // use perlinNoise to vary the terrainHeight of the grass
                    modelPosition.y += exp(texture2D(uNoiseTexture,vGlobalUV * uNoiseScale).r) * 0.5 * (1.-uv.y);

                    vec4 viewPosition = viewMatrix * modelPosition;
                    vec4 projectedPosition = projectionMatrix * viewPosition;
                    gl_Position = projectedPosition;

                    // assign varyings
                    vUv = vec2(uv.x,1.-uv.y);
                    vNormal = normalize(normalMatrix * normal);
                    vWindColor = vec2(xDisp,zDisp);
                    vViewPosition = mvPosition.xyz;
                    localworldPosition = vec4( modelMatrix * vec4(position, 1.0) );

                    #include <fog_vertex>

                }
            `,fragmentShader:`

                #include <alphatest_pars_fragment>
                #include <alphamap_pars_fragment>
                // FOG
                #include <fog_pars_fragment>
                // FOG

                #include <common>
                #include <packing>
                #include <lights_pars_begin>
                #include <shadowmap_pars_fragment>
                #include <shadowmask_pars_fragment>
                
                uniform float uTime;
             
                uniform sampler2D uGrassAlphaTexture;
                uniform sampler2D uNoiseTexture;
                uniform float uNoiseScale;
                uniform int uEnableShadows;
                
                uniform float uGrassLightIntensity;
                uniform float uShadowDarkness;
                // uniform float uDayTime;
                varying vec3 vColor;
                
                varying vec2 vUv;
                varying vec2 vGlobalUV;
                varying vec3 vNormal;
                varying vec3 vViewPosition;
                varying vec2 vWindColor;

                varying vec3 baseColor;
                varying vec3 tipCol1;
                varying vec3 tipCol2;
                
                void main() {
                    vec4 grassAlpha = texture2D(uGrassAlphaTexture,vUv);

                    vec4 grassVariation = texture2D(uNoiseTexture, vGlobalUV * uNoiseScale);
                    vec3 tipColor = mix(tipCol1,tipCol2,grassVariation.r);
                    
                    vec4 diffuseColor = vec4( mix(baseColor,tipColor,vUv.y), step(0.1,grassAlpha.r) );
                    vec3 grassFinalColor = diffuseColor.rgb * uGrassLightIntensity;
                    
                    // light calculation derived from <lights_fragment_begin>
                    vec3 geometryPosition = vViewPosition;
                    vec3 geometryNormal = vNormal;
                    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
                    vec3 geometryClearcoatNormal;
                    IncidentLight directLight;
                    float shadow = 0.0;
                    float currentShadow = 0.0;
                    float NdotL;
                    float weight;
                    if(uEnableShadows == 1){
                        #if ( NUM_DIR_LIGHTS > 0) 
                        DirectionalLight directionalLight;
                        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
                        DirectionalLightShadow directionalLightShadow;
                        #endif
                        #pragma unroll_loop_start
                        for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
                            directionalLight = directionalLights[ i ];
                            getDirectionalLightInfo( directionalLight, directLight );
                            directionalLightShadow = directionalLightShadows[ i ];
                            currentShadow = getShadow( directionalShadowMap[ i ], 
                            directionalLightShadow.shadowMapSize, 
                            directionalLightShadow.shadowBias, 
                            directionalLightShadow.shadowRadius, 
                            vDirectionalShadowCoord[ i ] );
                            currentShadow = all( bvec2( directLight.visible, receiveShadow ) ) ? currentShadow : 1.0;
                            weight = clamp( pow( length( vDirectionalShadowCoord[ i ].xy * 2. - 1. ), 4. ), .0, 1. );

                            shadow += mix( currentShadow, 1., weight);
                        }
                        #pragma unroll_loop_end
                        #endif
                        grassFinalColor = mix(grassFinalColor , grassFinalColor * uShadowDarkness,  1.-shadow) ;
                    } else{
                        grassFinalColor = grassFinalColor ;
                    }
                    diffuseColor.rgb = clamp(diffuseColor.rgb*shadow,0.0,1.0);

                     if ( diffuseColor.a < 0.1 ) discard;
                    gl_FragColor = vec4(grassFinalColor ,1.0);
                    

                    // uncomment to visualize wind
                    // vec3 windColorViz = vec3((vWindColor.x+vWindColor.y)/2.);
                    // gl_FragColor = vec4(windColorViz,1.0);
                    
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>

                    // FOG
                    #include <fog_fragment>
                    // FOG

                }
      
            `,uniforms:{alphaTest:.1,uTime:{value:0},uTipColor1:{value:new i.Color(e.uTipColor1)},uTipColor2:{value:new i.Color(e.uTipColor2)},uBaseColor:{value:new i.Color(e.uBaseColor)},uTipColor3:{value:new i.Color(e.uTipColor3)},uTipColor4:{value:new i.Color(e.uTipColor4)},uBaseColor2:{value:new i.Color(e.uBaseColor2)},uEnableShadows:{value:!0},uShadowDarkness:{value:.5},uGrassLightIntensity:{value:1},colorRepartition:{value:e.colorRepartition},uNoiseScale:{value:1.5},uNoiseTexture:{value:new i.Texture},uGrassAlphaTexture:{value:new i.Texture}},alphaTest:.1,transparent:!1,side:2,lights:!0,fog:!0};t.uniforms=i.UniformsUtils.merge([t.uniforms,i.UniformsLib.common,i.UniformsLib.specularmap,i.UniformsLib.envmap,i.UniformsLib.aomap,i.UniformsLib.lightmap,i.UniformsLib.emissivemap,i.UniformsLib.bumpmap,i.UniformsLib.normalmap,i.UniformsLib.displacementmap,i.UniformsLib.fog,i.UniformsLib.lights,{emissive:{value:new i.Color(0)}}]),super(t),this.alphaTest=.1;const a=new i.TextureLoader;a.load("https://raw.githubusercontent.com/thebenezer/FluffyGrass/34745a1028067e90591bd388df60117edbefa23a/public/grass.jpeg",e=>{this.uniforms.uGrassAlphaTexture.value=e,e.needsUpdate=!0}),a.load("https://raw.githubusercontent.com/thebenezer/FluffyGrass/34745a1028067e90591bd388df60117edbefa23a/public/perlinnoise.webp",e=>{e.wrapS=e.wrapT=i.RepeatWrapping,this.uniforms.uNoiseTexture.value=e,e.needsUpdate=!0}),this.addEvents()}updateColors(e){this.uniforms.uBaseColor.value.setHex(e.uBaseColor),this.uniforms.uTipColor1.value.setHex(e.uTipColor1),this.uniforms.uTipColor2.value.setHex(e.uTipColor2),this.uniforms.uBaseColor2.value.setHex(e.uBaseColor2),this.uniforms.uTipColor3.value.setHex(e.uTipColor3),this.uniforms.uTipColor4.value.setHex(e.uTipColor4),this.uniforms.colorRepartition.value=e.colorRepartition}update(e){this.uniforms.uTime.value+=e}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this)),a.default.on(s.EngineEvents.PRE_RENDER,this.updateEvent)}removeEvents(){null!=this.updateEvent&&(a.default.off(s.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null)}dispose(){this.removeEvents(),super.dispose()}}var n=i;class r extends n.ShaderMaterial{constructor(){let e={vertexShader:`

                attribute vec3 offset;
                attribute vec4 rotation;
                attribute vec3 scale;


                vec3 applyQuat( vec4 q, vec3 v ){

                    return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
                }

                vec3 getPosition(){


                    vec4 quat = rotation;

                    vec3 pos = position;

                    return applyQuat ( quat, ( pos * scale )) + offset;

                }

                varying vec2 vHighPrecisionZW;
                // FOG
                #include <common>
                #include <fog_pars_vertex>
                // FOG
                #include <shadowmap_pars_vertex>
                uniform sampler2D uNoiseTexture;
                uniform float uNoiseScale;
                uniform float uTime;
                
                varying vec3 vColor;
                varying vec2 vGlobalUV;
                varying vec2 vUv;
                varying vec3 vNormal;
                varying vec3 vViewPosition;
                varying vec2 vWindColor;
                void main() {

                    vec3 position = getPosition();
                   
                    #include <color_vertex>
                    
                    // FOG
                    #include <begin_vertex>
                    #include <project_vertex>
                    // FOG
                    
                    // SHADOW
                    #include <beginnormal_vertex>
                    #include <defaultnormal_vertex>
                    #include <worldpos_vertex>
                    #include <shadowmap_vertex>
                    // SHADOW

                    // wind effect
                    vec2 uWindDirection = vec2(1.0,1.0);
                    float uWindAmp = 0.1;
                    float uWindFreq = 50.;
                    float uSpeed = 1.0;
                    float uNoiseFactor = 5.50;
                    float uNoiseSpeed = 0.001;

                    vec2 windDirection = normalize(uWindDirection); // Normalize the wind direction
                    vec4 modelPosition = vec4(position, 1.0);;

                    float terrainSize = 100.;
                    vGlobalUV = (terrainSize-vec2(modelPosition.xz))/terrainSize;

                    vec4 noise = texture2D(uNoiseTexture,vGlobalUV+uTime*uNoiseSpeed);

                    float sinWave = sin(uWindFreq*dot(windDirection, vGlobalUV) + noise.g*uNoiseFactor + uTime * uSpeed) * uWindAmp * (1.-uv.y);

                    float xDisp = sinWave;
                    float zDisp = sinWave;
                    modelPosition.x += xDisp;
                    modelPosition.z += zDisp;

                    // use perlinNoise to vary the terrainHeight of the grass
                    modelPosition.y += exp(texture2D(uNoiseTexture,vGlobalUV * uNoiseScale).r) * 0.5 * (1.-uv.y);

                    vec4 viewPosition = viewMatrix * modelPosition;
                    vec4 projectedPosition = projectionMatrix * viewPosition;
                    gl_Position = projectedPosition;

                    vUv = vec2(uv.x,1.-uv.y);
                    vHighPrecisionZW = gl_Position.zw;

                }
            `,fragmentShader:`

                #include <common>
                #include <packing>

                uniform sampler2D uGrassAlphaTexture;

                varying vec2 vUv;
                
                varying vec2 vHighPrecisionZW;
                
                void main() {

                    vec4 grassAlpha = texture2D(uGrassAlphaTexture,vUv);

                    if( grassAlpha.r < 0.1 ) discard;
                
                    float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
                
                    #if (DEPTH_PACKING == 3200)
                
                        gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), 1.0 );
                
                    #elif DEPTH_PACKING == 3201
                
                        gl_FragColor = packDepthToRGBA( fragCoordZ );
                
                    #endif
                }
            
      
            `,uniforms:{alphaTest:.1,uTime:{value:0},uTipColor1:{value:new n.Color("#9bd38d")},uTipColor2:{value:new n.Color("#1f352a")},uBaseColor:{value:new n.Color("#313f1b")},uEnableShadows:{value:!0},uShadowDarkness:{value:.5},uGrassLightIntensity:{value:1},uNoiseScale:{value:1.5},uNoiseTexture:{value:new n.Texture},uGrassAlphaTexture:{value:new n.Texture}},alphaTest:.1,transparent:!1,side:2,lights:!0,fog:!0};e.uniforms=n.UniformsUtils.merge([e.uniforms,n.UniformsLib.common,n.UniformsLib.specularmap,n.UniformsLib.envmap,n.UniformsLib.aomap,n.UniformsLib.lightmap,n.UniformsLib.emissivemap,n.UniformsLib.bumpmap,n.UniformsLib.normalmap,n.UniformsLib.displacementmap,n.UniformsLib.fog,n.UniformsLib.lights,{emissive:{value:new n.Color(0)}}]),e.defines={DEPTH_PACKING:n.RGBADepthPacking},super(e),this.alphaTest=.1;const t=new n.TextureLoader;t.load("https://raw.githubusercontent.com/thebenezer/FluffyGrass/34745a1028067e90591bd388df60117edbefa23a/public/grass.jpeg",e=>{this.uniforms.uGrassAlphaTexture.value=e,e.needsUpdate=!0}),t.load("https://raw.githubusercontent.com/thebenezer/FluffyGrass/34745a1028067e90591bd388df60117edbefa23a/public/perlinnoise.webp",e=>{e.wrapS=e.wrapT=n.RepeatWrapping,this.uniforms.uNoiseTexture.value=e,e.needsUpdate=!0}),this.addEvents()}update(e){this.uniforms.uTime.value+=e}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this)),a.default.on(s.EngineEvents.PRE_RENDER,this.updateEvent)}removeEvents(){null!=this.updateEvent&&(a.default.off(s.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null)}dispose(){this.removeEvents(),super.dispose()}}var l=e.i(62221);new i.Vector3;let c=new i.Matrix4,u=new i.Euler;class h{data;quadGeo;_baseMesh;mesh;material;constructor(e){this.quadGeo=e.quadGeometry,this.data=e.data,this._create(e.parent)}_create(e){let a=this.quadGeo;var s=new o(this.data);this.material=s,this._baseMesh=new l.default(a,new i.MeshBasicMaterial({color:0xffffff,transparent:!1}));let n=new t.InstancedMeshFactory,c={type:"scattermesh",baseMesh:this._baseMesh,material:s,enableRealTimeShadow:!1,instancedGeometryOptions:{}};this._baseMesh.geometry.computeBoundingBox(),this.mesh=n.get(e,c),this.mesh.customDepthMaterial=new r,null!=e&&e.add(this.mesh)}update(e){this.data=e,this.material.updateColors(e)}add(e){let t={position:e.position,rotation:e.rotation,scale:e.scale,boundingBox:null},a=new i.Vector3().subVectors(this._baseMesh.geometry.boundingBox.max,this._baseMesh.geometry.boundingBox.min),s=new i.BoxGeometry(a.x,a.y,a.z);return s.scale(t.scale.x,t.scale.y,t.scale.z),u.set(t.rotation.x,t.rotation.y,t.rotation.z),c.makeRotationFromEuler(u),s.applyMatrix4(c),s.translate(t.position.x,t.position.y,t.position.z),s.computeBoundingBox(),t.boundingBox=s.boundingBox.clone(),this.mesh.add(t)}remove(e){this.mesh.remove(e)}}e.s(["GrassBatch",()=>h],23198)},97396,e=>e.a(async(t,i)=>{try{var a=e.i(3702),s=e.i(24114),o=e.i(23198),n=t([a]);[a]=n.then?(await n)():n,new s.Vector3,new s.Matrix4,new s.Euler;let r=["color","uBaseColor","uTipColor1","uTipColor2","uTipColor3","uTipColor4","uBaseColor2","colorRepartition"];class l{batches;quadGeo;parent;constructor(){this.batches={}}async preload(e){this.parent=e.parent,this.quadGeo=(await a.Plugins.GENERATIVE.QuadFactory.get()).geometry}getKey(e){return r.map(t=>e[t]).join("")}getBatch(e){let t=this.getKey(e),i=this.batches[t];return null==i&&(i=new o.GrassBatch({parent:this.parent,data:e,quadGeometry:this.quadGeo}),this.batches[t]=i),{key:t,batch:i}}get(e){let{key:t,batch:i}=this.getBatch(e),a=i.add(e),s=new c;return s._setOpts({key:t,batch:i,data:e,wrapper:a}),s}update(e,t){let i=this.getKey(t);if(i!==e.key)if(e.batch.mesh.instances.length>1){let{batch:a}=this.getBatch(t);e.batch.remove(e.wrapper);let s=a.add(t);e._setOpts({key:i,batch:a,data:t,wrapper:s}),e.key=i}else delete this.batches[e.key],e.key=i,e.batch.update(t),this.batches[i]=e.batch}}class c{key;batch;data;wrapper;component;setComponent(e){this.component=e,this.wrapper?.attachTo(e)}_setOpts(e){this.key=e.key,this.batch=e.batch,this.data=e.data,this.wrapper=e.wrapper,this.wrapper.attachTo(this.component)}buildCollisionMesh(){return this.wrapper?.buildCollisionMesh()}updateFromSource(){return this.wrapper.updateFromSource()}destroy(){this.batch.remove(this.wrapper)}}new l,e.s(["GrassFactory",()=>l]),i()}catch(e){i(e)}},!1),10411,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(47021),o=e.i(97396),n=t([o]);[o]=n.then?(await n)():n;class r extends a.DefaultComponentFactory{Type=s.GrassComponent;static info={type:"grass",title:"Grass",draggable:!0,image:"https://cyber.mypinata.cloud/ipfs/QmPBH7vfhVDPgRMA9yC4znQ9SKHCEYXb93pZiyQdzMAP2y?filename=iframe.png",studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{kit:"cyber",type:"grass",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:5,y:5,z:5},color:0xffffff,uTipColor1:0x9bd38d,uTipColor2:2045226,uBaseColor:3227419,uTipColor3:8569507,uTipColor4:2045226,uBaseColor2:3227419,colorRepartition:.5}})}grassFactory=null;async init(e){return this.grassFactory=new o.GrassFactory,await this.grassFactory.preload({parent:this.space}),super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new s.GrassComponent({space:this.space,container:this.container,info:this.info,data:e,grassFactory:this.grassFactory});return await t.onInit(),t}dispose(){super.dispose(),this.grassFactory=null}}e.s(["GrassComponentFactory",()=>r]),i()}catch(e){i(e)}},!1),59998,e=>{"use strict";var t=e.i(55140),i=e.i(12679);class a extends t.DefaultComponentFactory{Type=i.DustComponent;static info={type:"dust",title:"Dust",image:"https://cyber.mypinata.cloud/ipfs/QmWH25ux4LFXSNiBT6n4tmRWr1ciVLUYR7stCPw51SBvEz"};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"dust",spawnDistance:2,decaySpeed:1.5,randomXZ:.9,spawnSource:{x:0,y:0,z:0},scale:1,condition:null,target:null}})}}e.s(["DustComponentFactory",()=>a])},64275,e=>{"use strict";var t=e.i(55140),i=e.i(33427),a=e.i(24114),s=a;let o=`
attribute vec3 offset;

attribute vec3 scale;

attribute float rotationY;

varying vec2 vUv;

uniform float timer;

attribute vec4 atlas;

varying vec3 vEye;

varying float vOpacity;

#include <fog_pars_vertex>

vec2 rotate(vec2 v, float a) {
	float s = sin(a);
	float c = cos(a);
	mat2 m = mat2(c, s, -s, c);
	return m * v;
}

vec3 billboard(vec3 v, mat4 view, vec3 center, float size, vec3 off) {


	vec3 lookat = (cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 3000.0);

    vec3 look = normalize(lookat - center);
    // vec3 look = normalize(cameraPosition - center);
    vec3 cameraUp = vec3(view[0][1], view[1][1], view[2][1]);
    vec3 billboardRight = cross(cameraUp, look);
    vec3 billboardUp = cross(look, billboardRight);
    vec3 pos = off + billboardRight * v.x * size + billboardUp * v.y * size;
    return pos;
}


void main(){

    vUv = uv;

    vUv = ( vUv * atlas.xy) + atlas.zw;

    vec2 p = rotate(position.xy, rotationY + timer);

    vec3 transformed =   billboard( vec3(  p, 0.0) , viewMatrix, offset, scale.x, offset.xyz );

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

    gl_Position = projectionMatrix * mvPosition;

    vEye = mvPosition.xyz;

    #include <worldpos_vertex>

    #include <fog_vertex>
}`,n=`
varying vec2 vUv;

uniform sampler2D tInput;

varying vec3 vEye;

uniform vec3 color;


#define FADE_DISTANCE_MIN  30.0
#define FADE_DISTANCE_MAX  100.0

#include <fog_pars_fragment>


void main(){

    gl_FragColor = texture2D( tInput, vUv );

    if( gl_FragColor.a < 0.01 ) {
        discard;
    }

    gl_FragColor.rgb *= color;

    #include <fog_fragment>

    #include <colorspace_fragment>
}`;var r=e.i(32845);class l extends s.ShaderMaterial{constructor(e={}){var t={};t.vertexShader=o,t.fragmentShader=n,t.uniforms={tInput:{value:e.texture},timer:r.default.timer,color:{value:new s.Color(e.color||0xff0000)}},t.uniforms=Object.assign(t.uniforms,s.UniformsLib.fog),t.transparent=!0,t.side=0,t.depthTest=!1,t.fog=!0,super(t)}}var c=e.i(55815),u=e.i(41671),h=e.i(3056),d=e.i(35259);let p={spawnDistance:2,decaySpeed:1.5,randomXZ:.9,spawnSource:{x:0,y:0,z:0},scale:1,condition:null},m=[{x:.5,y:.5,z:0,w:0},{x:.5,y:.5,z:0,w:.5},{x:.5,y:.5,z:.5,w:.5},{x:.5,y:.5,z:.5,w:0}],f=0;new a.Vector3,new a.Vector3,new a.Vector3;class v{constructor(e,t={}){this.mesh=e,this.data=Object.assign(p,t),this.target=this.data.target,this.activeWrappers=[]}impact(e,t=this.data.scale){var i=Math.random()*t+.5;let a=this.mesh.add({position:{x:e.x+(Math.random()-Math.random()),y:e.y,z:e.z+(Math.random()-Math.random())},rotationY:2*Math.PI*Math.random(),scale:{x:i,y:i,z:i},atlas:m[f++%4]});this.activeWrappers.push(a),d.default.delayedCall(.1,()=>{this.activeWrappers.splice(this.activeWrappers.indexOf(a),1),this.mesh.remove(a)})}decay(e,t){let i={scale:e.scale.x,finalScale:0,posX:e.position.x,posY:e.position.y,posZ:e.position.z};e.tween=d.default.to(i,{posX:i.posX+.5*t.direction.x,posY:i.posY+.5*t.direction.y+1,posZ:i.posZ+.5*t.direction.z,scale:i.finalScale,duration:this.data.decaySpeed,ease:"power4.easeOut",onUpdate:()=>{e.scale.set(i.scale,i.scale,i.scale),e.setPosition({x:i.posX,y:i.posY,z:i.posZ})},onComplete:()=>{this.activeWrappers.splice(this.activeWrappers.indexOf(e),1),e.tween=null,this.mesh.remove(e)}}),this.activeWrappers.push(e)}dispose(){let e=0;for(;e<this.activeWrappers.length;){let t=this.activeWrappers[e];null!=t.tween&&(t.tween.kill(),this.mesh.remove(t),t.tween=null),e++}this.activeWrappers=[]}}var g=e.i(5814);class y{constructor(){this.isInit=!1,this._init=!1,this._instances=[],this.mesh=null}async preload(){let e={name:"IMPACT_TEXTURE",url:g.Assets.textures.impact};await h.default.loadTextures([e]),this.texture=h.default.IMPACT_TEXTURE,this.texture.colorSpace=a.SRGBColorSpace,this.texture.needsUpdate=!0}async get(e,t={}){if(this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation),null==this.mesh){let e=new a.PlaneGeometry(2,2);this.mesh=new c.default(new u.default(e,{scale:!0,boundingSphere:e.boundingSphere,transparencySorting:!0,name:"impact_geometry",rotationY:!0,atlas:!0}),new l({color:t.color,texture:this.texture}),{visibleOnOcclusion:!1,type:"IMPACT"})}let i=new v(this.mesh,t);return this._instances.push(i),i}dispose(){this.disposeAll()}disposeAll(){let e=0;for(;e<this._instances.length;)this._instances[e].dispose(),e++;this.instances=[],this.mesh&&(this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose(),this.mesh=null)}}class b extends t.DefaultComponentFactory{Type=i.ImpactComponent;impactFactory=null;static info={type:"impact",title:"Impact",image:"https://cyber.mypinata.cloud/ipfs/QmeHbpcFbaNChzbYFY8xvJRETCmQtWe4oUQrmFkG7hqt3w"};async init(e){return this.impactFactory=new y,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.ImpactComponent({space:this.space,container:this.container,info:this.info,data:e,impactFactory:this.impactFactory});return await t.onInit(),t}async addInstance(e){return await this.createInstance(e)}static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"impact"}})}}e.s(["ImpactComponentFactory",()=>b],64275)},73975,e=>{"use strict";var t=e.i(55140),i=e.i(96099),a=e.i(24114),s=e.i(35259),o=e.i(62221),n=a;let r=`
varying vec3 vEye;


#include <fog_pars_vertex>

vec2 rotate(vec2 v, float a) {
	float s = sin(a);
	float c = cos(a);
	mat2 m = mat2(c, s, -s, c);
	return m * v;
}

//  vec3 billboardX(vec3 v, mat4 view, vec3 center, vec3 size) {
//     vec3 look = cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 3000.0;
//     look.y = 0.0;
//     look = normalize(look);

//     vec3 billboardUp = vec3(0., 1., 0.);
//     vec3 billboardRight = cross(billboardUp, look);
//     vec3 pos = center + billboardRight * v.x * size.x + billboardUp * v.y * size.y;
//     return pos;
// }

vec3 billboard(vec3 v, mat4 view, vec3 center, vec2 scale, vec3 off) {

    vec3 camView = vec3(view[0][2], view[1][2], view[2][2]);
	vec3 lookat = (cameraPosition + (camView) * 3000.0);

    vec3 look = normalize(lookat - center);
    // vec3 look = normalize(cameraPosition - center);
    vec3 cameraUp = vec3(view[0][1], view[1][1], view[2][1]);
    vec3 billboardRight = cross(cameraUp, look);
    vec3 billboardUp = cross(look, billboardRight);
    vec3 pos = billboardRight * v.x * scale.x + billboardUp * v.y * scale.y;

    pos -= camView * 0.1;
    return pos;
}


void main(){

    vec3 transformed = position;
    vec2 scale = vec2(0.0);

    scale.x = length(modelMatrix[0]);
    scale.y = length(modelMatrix[1]);

    vec3 center = modelMatrix[3].xyz;

    transformed.xyz =  billboard( transformed.xyz , viewMatrix, center, vec2(1.0), center );

    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    gl_Position = projectionMatrix * mvPosition;


    #include <worldpos_vertex>

    #include <fog_vertex>
}`,l=`
#include <fog_pars_fragment>

uniform vec3 color;

uniform float opacity;

void main(){

    gl_FragColor = vec4(color, opacity);
   
    #include <fog_fragment>

    #include <colorspace_fragment>
}`;e.i(32845);class c extends n.ShaderMaterial{constructor(e={}){var t={};t.vertexShader=r,t.fragmentShader=l,t.uniforms={opacity:{value:e.opacity},color:{value:new n.Color(e.color)}},t.uniforms=Object.assign(t.uniforms,n.UniformsLib.fog),t.transparent=!0,t.side=2,t.fog=!0,super(t)}}var u=e.i(12110);class h extends a.Object3D{constructor(e){super(),this.opts=e,this.backgroundMesh=null,this.text=e.textBlock,this.parent=e.parent,this.text.attachTo(this.parent),this.update()}update(e={}){e.text&&(this.text.update(e.text),this.text.attachTo(this.parent)),this.background=this.getBackground(),this.background.position.set(this.text.size.center.x,this.text.size.center.y,0),!1==this.opts.billboard&&(this.background.position.z=-.1),this.hide()}show(e=.05,t=0,i=null){return new Promise(a=>{i?.aborted||(this.tween=s.default.delayedCall(t,()=>{i?.aborted||(this.backgroundMesh.visible=!0,this.nextShow(0,e,a,i))}))})}async showScript(e){let t=0;for(;t<e.texts.length;){if(this.hide(),this.update({text:e.texts[t]}),await this.show(e.speed,e.signal),e.signal?.aborted||(this.tween=s.default.delayedCall(e.delay,()=>{}),await this.tween,e.signal?.aborted))return;t++}this.tween=s.default.delayedCall(e.delay,()=>{}),this.hide()}nextShow(e=0,t=.2,i,a){if(e<this.text.wrappers.length){let o=this.text.wrappers[e];this.tween=s.default.delayedCall(t,()=>{a?.aborted||(o.opacity=1,this.nextShow(e++,t,i,a))}),e++}else i()}hide(){let e=this.text.wrappers,t=0;for(;t<e.length;)e[t].opacity=0,t++;this.backgroundMesh.visible=!1}getBackground(){let e=-(.5*this.text.size.width)-.5,t=-(.5*this.text.size.height)-.5,i=this.text.size.width+1,s=this.text.size.height+1,n=new a.Shape;n.moveTo(e,t+.5),n.lineTo(e,t+s-.5),n.quadraticCurveTo(e,t+s,e+.5,t+s),n.lineTo(e+i-.5,t+s),n.quadraticCurveTo(e+i,t+s,e+i,t+s-.5),n.lineTo(e+i,t+.5),n.quadraticCurveTo(e+i,t,e+i-.5,t),n.lineTo(e+.5,t),n.quadraticCurveTo(e,t,e,t+.5);let r=new a.ShapeGeometry(n);if(null==this.backgroundMesh){var l;l=!1==this.opts.billboard?new a.MeshBasicMaterial({color:this.opts.backgroundColor,transparent:!0,opacity:this.opts.backgroundOpacity,side:2}):new c({color:this.opts.backgroundColor,transparent:!0,opacity:this.opts.backgroundOpacity,side:2}),this.backgroundMesh=new o.default(r,l,{lightingMaterial:l,visibleOnOcclusion:!1}),this.opts.billboard,this.add(this.backgroundMesh)}else this.backgroundMesh.geometry.dispose(),this.backgroundMesh.geometry=null;return this.backgroundMesh.geometry=r,this.backgroundMesh}dispose(){this.tween&&this.tween.kill(),this.text.dispose(),this.backgroundMesh&&((0,u.DisposePipelinesMeshes)(this.backgroundMesh),this.backgroundMesh.dispose(),this.backgroundMesh=null)}}var d=e.i(36828),p={position:{x:0,y:0,z:0},align:"center",width:800,color:0xffffff,backgroundOpacity:.5,backgroundColor:21247,text:"hello world"};class m{constructor(){this.isInit=!1,this._init=!1,this._instances=[]}async preload(){}async get(e,t={}){var i=Object.assign({},p,t),a=await d.default.get({instanced:!0,instancedBillBoard:t.billboard,text:t.text,align:t.align,textColor:i.color,width:i.width,opacity:1,position:{x:0,y:5,z:0},scale:{x:1,y:1,z:1},parent:t.parent});i.textBlock=a;let s=new h(i);return e.add(s),s}disposeAll(){}}class f extends t.DefaultComponentFactory{Type=i.DialogComponent;static info={type:"dialog",title:"Dialog",image:"/components/model.png"};static{this.setDataConfig({defaultData:{kit:"cyber",type:"dialog",name:"",billboard:!0,backgroundOpacity:1,position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1}}})}dialogFactory=null;async init(e){return this.dialogFactory=new m,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.DialogComponent({space:this.space,container:this.container,info:this.info,data:e,dialogFactory:this.dialogFactory});return await t.onInit(),t}dispose(){super.dispose(),this.dialogFactory.disposeAll(),this.dialogFactory=null}}e.s(["DialogComponentFactory",()=>f],73975)},14196,e=>{"use strict";var t=e.i(24114),i=e.i(19972),a=e.i(59207),s=e.i(67217),o=e.i(43076);let n="FREE";class r{constructor(e){this.fbo=e,this.renderer=a.default,this.autoUpdate=!1,this.scene=new t.Scene,this.camera=new t.OrthographicCamera(-1,1,1,-1,1e-6,1e3),this.lockMode={x:0,y:1},this.raycaster=new t.Raycaster,this.mouse=new t.Vector2,this.offset={x:0,y:0},this.offsetRatio={x:0,y:0},this.attach(e),this.setSize(s.VIEW.w,s.VIEW.h),this.setMode(this.lockMode)}setMode(e){e==n&&this.lockMode!=n?this.addEvents():this.removeEvents(),this.lockMode=e,this.setViewOffset(this.offset)}setViewOffset(e){this.lockMode==n?(e.x=Math.max(Math.min(e.x,.5*s.VIEW.w-.5*this.quad.scale.x),-(.5*s.VIEW.w)+.5*this.quad.scale.x),e.y=Math.max(Math.min(e.y,.5*s.VIEW.h-.5*this.quad.scale.y),-(.5*s.VIEW.h)+.5*this.quad.scale.y)):(e.x=(0,o.default)(.5*s.VIEW.w-.5*this.quad.scale.x,-(.5*s.VIEW.w)+.5*this.quad.scale.x,this.lockMode.x),e.y=(0,o.default)(.5*s.VIEW.h-.5*this.quad.scale.y,-(.5*s.VIEW.h)+.5*this.quad.scale.y,this.lockMode.y)),this.camera.setViewOffset(s.VIEW.w,s.VIEW.h,e.x,-e.y,s.VIEW.w,s.VIEW.h)}performMouseDown(e){return this.mouse.x=e.rawEvent.clientX/this.renderer.domElement.clientWidth*2-1,this.mouse.y=-(2*(e.rawEvent.clientY/this.renderer.domElement.clientHeight))+1,this.raycaster.setFromCamera(this.mouse,this.camera),this.raycaster.intersectObject(this.scene,!0).length>0}attach(){if(null==this.quad){let e=new t.MeshBasicMaterial({map:null==this.fbo.texture?this.fbo:this.fbo.texture,side:t.DoubleSide});this.quad=new t.Mesh(new t.PlaneGeometry(1,1),e),this.quad.visible=!0,this.scene.add(this.quad)}let e=this.fbo.width/s.DPI,i=this.fbo.height/s.DPI;this.quad.width=e,this.quad.height=i,this.quad.scale.set(e,i,1),this.quad.material.map=null==this.fbo.texture?this.fbo:this.fbo.texture}refresh(e){this.fbo=e,this.attach(),this.setViewOffset(this.offset)}mouseDown(e){this.performMouseDown(e)&&(e.rawEvent.preventDefault(),this.dragging=!0,this.mouseStart.x=e.rawEvent.clientX,this.mouseStart.y=e.rawEvent.clientY,this.offsetStart.x=this.offset.x)}mouseMove(e){this.dragging&&(e.rawEvent.preventDefault(),this.offset.x=-(this.offsetStart.x+(e.rawEvent.clientX-this.mouseStart.x)),this.offset.y=this.offsetStart.y+(e.rawEvent.clientY-this.mouseStart.y),this.setViewOffset(this.offset))}mouseUp(e){this.dragging=!1}mouseLeave(e){this.dragging=!1}addEvents(){this.dragging=!1,this.mouseStart={x:0,y:0},this.offsetStart={x:0,y:0},null==this.mouseDownEvent&&(this.mouseDownEvent=this.mouseDown.bind(this),this.mouseMoveEvent=this.mouseMove.bind(this),this.mouseUpEvent=this.mouseUp.bind(this),this.mouseLeaveEvent=this.mouseLeave.bind(this),i.default.on(EngineEvents.MOUSE_DOWN,this.mouseDownEvent),i.default.on(EngineEvents.MOUSE_MOVE,this.mouseMoveEvent),i.default.on(EngineEvents.MOUSE_UP,this.mouseUpEvent),i.default.on(EngineEvents.MOUSE_LEAVE,this.mouseLeaveEvent))}removeEvents(){null!=this.mouseDownEvent&&(i.default.off(EngineEvents.MOUSE_DOWN,this.mouseDownEvent),i.default.off(EngineEvents.MOUSE_MOVE,this.mouseMoveEvent),i.default.off(EngineEvents.MOUSE_UP,this.mouseUpEvent),i.default.off(EngineEvents.MOUSE_LEAVE,this.mouseLeaveEvent),this.mouseDownEvent=null,this.mouseMoveEvent=null,this.mouseUpEvent=null,this.mouseLeaveEvent=null)}setSize(e,t){this.camera.left=-(e/2),this.camera.right=e/2,this.camera.top=t/2,this.camera.bottom=-(t/2),this.camera.updateProjectionMatrix(),this.setViewOffset(this.offset)}update(){let e=this.renderer.getRenderTarget();this.renderer.setRenderTarget(null);let t=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.render(this.scene,this.camera),this.renderer.autoClear=t,this.renderer.setRenderTarget(e)}dispose(){this.removeEvents(),this.quad&&(this.quad.geometry.dispose(),this.quad.material.dispose(),this.quad=null),this.camera=null,this.scene=null,this.raycaster=null}}e.s(["default",()=>r])},54113,e=>e.a(async(t,i)=>{try{var a=e.i(24114),s=e.i(19972),o=e.i(25206),n=e.i(67217),r=e.i(68920),l=e.i(81462),c=e.i(40838),u=e.i(14196),h=e.i(59207),d=e.i(5814),p=e.i(3056),m=e.i(62221),f=t([r]);[r]=f.then?(await f)():f;let v=new a.Vector3,g=new a.Vector3,y=new a.Quaternion;class b extends a.PerspectiveCamera{constructor(e,t){super(t.fov,t.aspect,t.near,t.far),this.opts=t,this.layers.enableAll(),this.layers.disable(n.CAMERA_LAYERS.EDITOR),this._ratio=25/9,this._previewSize=512,this._lockMode={x:0,y:0},t.lockMode&&(this._lockMode=t.lockMode),t.previewRatio&&(this._ratio=t.previewRatio),t._previewSize&&(this._previewSize=t._previewSize),this.frustum=new a.Frustum,this.projScreenMatrix=new a.Matrix4,n.IS_EDIT_MODE&&this.addCameraIcon(),this.space=e,e.add(this)}async addCameraIcon(){if(null==this.cameraIconMesh){if(null==p.default.CAMERA_ICON){let e={name:"CAMERA_ICON",url:d.Assets.textures.cameraIcon};await p.default.loadTextures([e])}this.cameraIconMesh=new m.default(new a.PlaneGeometry(2,2),new a.MeshBasicMaterial({map:p.default.CAMERA_ICON,transparent:!0,alphaTest:.5}),{occlusionMaterial:new a.MeshBasicMaterial({map:p.default.CAMERA_ICON,color:0,transparent:!0,alphaTest:.5})}),this.add(this.cameraIconMesh),this.cameraIconMesh.onBeforeRender=(e,t,i,a,s,o)=>{this.cameraIconMesh.matrixWorld.decompose(v,y,g),this.cameraIconMesh.matrixWorld.compose(v,i.quaternion,g)}}}renderUpdate(){this.helper&&(this.helper.userData._previousVisibility=this.helper.visible,this.helper.visible=!1),this.projScreenMatrix.multiplyMatrices(this.projectionMatrix,this.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreenMatrix);let e=c.default.matrixWorldAutoUpdate;c.default.matrixWorldAutoUpdate=!1;let t=h.default.getRenderTarget();h.default.setRenderTarget(this.renderTarget),h.default.clear(),h.default.setRenderTarget(t),l.default.render(c.default,this,this.renderTarget),this.windowRenderer.update(),this.helper&&(this.helper.visible=this.helper.userData._previousVisibility),c.default.matrixWorldAutoUpdate=e}addEvents(){null==this.updateEvent&&n.IS_EDIT_MODE&&(this.updateEvent=this.renderUpdate.bind(this),s.default.on(o.EngineEvents.POST_RENDER,this.updateEvent),this.resizeEvent=this.resize.bind(this),s.default.on(o.EngineEvents.RESIZE,this.resizeEvent),this.resize())}removeEvents(){null!=this.updateEvent&&(s.default.off(o.EngineEvents.POST_RENDER,this.updateEvent),this.updateEvent=null),null!=this.resizeEvent&&(s.default.off(o.EngineEvents.RESIZE,this.resizeEvent),this.resizeEvent=null)}resize(e=n.VIEW.w,t=n.VIEW.h){this.aspect=this.previewSize*n.DPI*this.ratio/(this.previewSize*n.DPI),this.updateProjectionMatrix(),this.helper&&this.helper.update(),this.windowRenderer&&this.windowRenderer.setSize(e,t)}togglePreview(e){!0==e&&null==this.renderTarget&&(this.renderTarget=new a.WebGLRenderTarget(this._previewSize*n.DPI,this._previewSize*n.DPI/this._ratio,{minFilter:a.LinearFilter,magFilter:a.NearestFilter,format:a.RGBAFormat,stencilBuffer:!1,depthBuffer:!0,type:a.FloatType,generateMipmaps:!1}),this.windowRenderer=new u.default(this.renderTarget),this.windowRenderer.setMode(this._lockMode)),!0==e?this.addEvents():this.removeEvents()}set ratio(e){this._ratio=e,this.renderTarget&&(this.renderTarget.setSize(this._previewSize*n.DPI,this._previewSize*n.DPI/this._ratio),this.windowRenderer.refresh(this.renderTarget),this.resize())}get ratio(){return this._ratio}set previewSize(e){this._previewSize=e,this.renderTarget&&(this.renderTarget.setSize(this._previewSize*n.DPI,this._previewSize*n.DPI/this._ratio),this.windowRenderer.refresh(this.renderTarget),this.resize())}get previewSize(){return this._previewSize}set lockMode(e){this._lockMode=e,this.windowRenderer&&this.windowRenderer.setMode(e)}get lockMode(){return this._lockMode}toggleHelper(e){!1==n.IS_EDIT_MODE||(!0==e&&null==this.helper&&(this.helper=new a.CameraHelper(this),c.default.add(this.helper),this.helper.visible=!1),(null!=this.helper||!1!=e)&&(null!=this.helper&&(this.helper.visible=e),!0==this.helper.visible?this.addCameraEvents():this.removeCameraEvents(),this.updateHelper()))}updateHelper(){this.helper&&this.helper.visible&&(this.helper.matrixWorld=this.matrixWorld,this.helper.update())}addCameraEvents(){null==this.cameraUpdateEvent&&(this.cameraUpdateEvent=this.updateHelper.bind(this),s.default.on(o.EngineEvents.LATE_UPDATE,this.cameraUpdateEvent))}removeCameraEvents(){this.cameraUpdateEvent&&(s.default.off(o.EngineEvents.LATE_UPDATE,this.cameraUpdateEvent),this.cameraUpdateEvent=null)}dispose(){this.removeEvents(),this.removeCameraEvents(),this.helper&&(this.helper.dispose(),this.helper.parent.remove(this.helper),this.helper=null),this.windowRenderer&&(this.windowRenderer.dispose(),this.windowRenderer=null),this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null)}}e.s(["default",()=>b]),i()}catch(e){i(e)}},!1),25841,e=>e.a(async(t,i)=>{try{var a=e.i(54113),s=t([a]);[a]=s.then?(await s)():s;class o{get(e,t){return new a.default(e,t)}}e.s(["CameraFactory",()=>o]),i()}catch(e){i(e)}},!1),15494,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(74640),o=e.i(25841),n=t([o]);[o]=n.then?(await n)():n;class r extends a.DefaultComponentFactory{Type=s.CameraComponent;static info={type:"camera",title:"Camera",image:"https://cyber.mypinata.cloud/ipfs/QmSTnsJqN5NdX3UBic6mGeubtkEEnTeNhauVtfqUWUyYh4?filename=camera.png",studioTab:"worldSettings",description:"Fixed-position or spline-following camera",tipNeeded:!0,singleton:!1,draggable:!0,required:!1,priority:11};static{this.setDataConfig({defaultData:{kit:"cyber",type:"camera",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},previewSize:256,toggleHelper:!1,togglePreview:!1,previewRatio:4/3,splineDuration:5,splineProgression:0,behavior:"free",naturalMovement:!1,naturalMovementForce:.5,fov:60}})}cameraFactory=null;async init(e){return this.cameraFactory=new o.CameraFactory,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new s.CameraComponent({space:this.space,container:this.container,info:this.info,data:e,cameraFactory:this.cameraFactory});return await t.onInit(),t}dispose(){super.dispose(),this.cameraFactory=null}}e.s(["CameraComponentFactory",()=>r]),i()}catch(e){i(e)}},!1),1318,e=>{"use strict";var t=e.i(55140),i=e.i(54420);class a extends t.DefaultComponentFactory{Type=i.BatchComponent;static info={type:"batch",title:"Batch",image:"https://cyber.mypinata.cloud/ipfs/QmNXXDpHzigkpD9vwPYDcF8mi7zvY4z953mC92ak2aVmec?filename=batch.png",description:"Groups rendering tasks to boost performances",studioTab:"worldSettings",tipNeeded:!0,batchDraw:!1};static{this.setDataConfig({defaultData:{kit:"cyber",type:"batch",name:"",positions:[],rotations:[],scales:[],useOctreeSorting:!0,useTransparency:!1,preset:null,debug:!1},valuePaths:["positions","rotations","scales","preset"]})}async init(e){return super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.BatchComponent({space:this.space,container:this.container,info:this.info,data:e});return await t.onInit(),t}dispose(){super.dispose()}}e.s(["BatchComponentFactory",()=>a])},53590,e=>e.a(async(t,i)=>{try{var a=e.i(55140),s=e.i(16290),o=t([s]);[s]=o.then?(await o)():o;class n extends a.DefaultComponentFactory{Type=s.IframeComponent;static info={type:"iframe",title:"Iframe",image:"https://cyber.mypinata.cloud/ipfs/Qmc4CdgczeQ7hAj8dAtFiFgPUuDE2zntmoRC2TvWuiDLCm?filename=iframe.png",draggable:!0,transform:!0,is2D:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"iframe",name:"",url:"https://docs.oncyber.io/",mime_type:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:16,y:9,z:1},opacity:1,borderColor:"#000000",borderSize:.05,borderDepth:.1,borderOpacity:1,hasBorder:!1,youtubeOpts:{autoPlay:!0,audioType:"ambient",audioRange:3,volume:1},display:!0,meta:{addedBy:"",placeholder:""},collider:{enabled:!0,sensor:!0,rigidbodyType:"KINEMATIC",colliderType:"CUBE"}}})}async init(e){return super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new s.IframeComponent({space:this.space,container:this.container,info:this.info,data:e});return await t.onInit(),t}dispose(){super.dispose()}}e.s(["IframeComponentFactory",()=>n]),i()}catch(e){i(e)}},!1),945,e=>{"use strict";var t=e.i(55140),i=e.i(95592),a=e.i(40057);function s(e,t){return null==e?{type:"constant",value:t}:"number"==typeof e?{type:"constant",value:e}:e}function o(e){let t=[],i=[],a=Math.min(e.points.length,8);for(let s=0;s<8;s++)if(s<a)t.push(e.points[s].pos),i.push(e.points[s].value);else{let s=a>0?e.points[a-1]:{pos:1,value:1};t.push(s.pos),i.push(s.value)}return{positions:t,values:i,count:a}}function n(e,t){return`
    uniform float ${e}Positions[8];
    uniform float ${e}Values[8];

    float evaluate_${e}(float t) {
        if (t <= ${e}Positions[0]) return ${e}Values[0];

        for (int i = 1; i < ${t}; i++) {
            if (t <= ${e}Positions[i]) {
                float segT = (t - ${e}Positions[i - 1])
                           / (${e}Positions[i] - ${e}Positions[i - 1]);
                return mix(${e}Values[i - 1], ${e}Values[i], segT);
            }
        }

        return ${e}Values[${t} - 1];
    }
    `}function r(e,t,i){let a=s(e,i),o=s(t,i);return a.type!==o.type||"curve"===a.type&&"curve"===o.type&&a.points.length!==o.points.length?"rebuild":"none"}function l(e,t){let i=e.pointCount??t.pointCount??4,a=[];for(let s=0;s<i;s++)a.push({pos:e[`pos${s}`]??t[`pos${s}`]??0,value:e[`val${s}`]??t[`val${s}`]??0});return{type:"curve",points:a}}function c(e,t){return null==e[t]&&null!=e.pos0}function u(e){let{optsPath:t,field:i,getConfig:a,maxVal:s=2,step:o=.01}=e,n=()=>a()[i],r=()=>n()?.points?.length??4,l={};l.pointCount={type:"select",label:"Points",value:{get:()=>r(),set(e){let t=n();if(!t)return;let i=t.points.length;if(e!==i)if(e>i)for(let a=i;a<e;a++){let e=t.points[t.points.length-1]?.pos??0;t.points.push({pos:Math.min(e+.1,1),value:1})}else t.points.length=e}},items:[2,3,4,5,6,7,8].map(e=>({id:e,label:String(e)})),mode:"buttons"};for(let e=0;e<8;e++){let t=e;l[`pos${e}`]={type:"number",label:`Position ${e+1}`,value:{get:()=>n()?.points[t]?.pos??0,set(e){let i=n();i&&i.points[t]&&(i.points[t].pos=e)}},step:o,min:0,max:1,visible:()=>r()>t},l[`val${e}`]={type:"number",label:`Value ${e+1}`,value:{get:()=>n()?.points[t]?.value??0,set(e){let i=n();i&&i.points[t]&&(i.points[t].value=e)}},step:o,min:0,max:s,visible:()=>r()>t}}return l}function h(e){if((null==e.scale||"object"!=typeof e.scale||!("type"in e.scale))&&(null!=e.useScaleRange||null!=e.scale&&"object"==typeof e.scale&&"x"in e.scale||null!=e.scaleVariance||null!=e.scaleMin)){if(e.useScaleRange){let t=e.scaleMin??{x:.5,y:.5,z:.5},i=e.scaleMax??{x:.5,y:.5,z:.5};e.scale={type:"interval",min:(t.x+t.y+t.z)/3,max:(i.x+i.y+i.z)/3}}else{let t=e.scale??{x:1,y:1,z:1},i=(t.x+t.y+t.z)/3,a=e.scaleVariance??0;.001>Math.abs(a)?e.scale={type:"constant",value:i}:e.scale={type:"interval",min:i,max:i+a}}delete e.useScaleRange,delete e.scaleMin,delete e.scaleMax,delete e.scaleVariance}}class d{host;config;static behaviorName="scale";static label="Scale";static defaults={animateIn:!0,animateOut:!0,scale:{type:"interval",min:.5,max:1.5}};constructor(e,t){this.host=e,this.config=t,h(this.config)}getScaleGen(){return s(this.config.scale,1)}getPlugin(){let e=this.config,t={name:"ParticleScalePlugin",uniforms:{},vertexShaderHooks:{main:`
                    float tempScale = 1.0;

                    #ifdef ANIMATE_IN
                        float animateInFactor = smoothstep(0.0, 0.2, life);
                        tempScale *= animateInFactor;
                    #endif

                    #ifndef PERPETUAL_LIFE

                        #ifdef ANIMATE_OUT
                            float animateOutFactor = smoothstep(0.8, 1.0, life);
                            tempScale *= 1.0 - animateOutFactor;
                        #endif
                    #endif

                    particleScale *= tempScale;
                `},defines:[]};return e.animateIn&&(t.defines.ANIMATE_IN=""),e.animateOut&&(t.defines.ANIMATE_OUT=""),t}applySpawnData(e,t){if(e.scale){let t=function(e,t){switch(e.type){case"constant":return e.value;case"interval":return e.min+Math.random()*(e.max-e.min);case"curve":return function(e,t){if(0===e.length)return 0;if(t<=e[0].pos)return e[0].value;for(let i=1;i<e.length;i++)if(t<=e[i].pos){let a=e[i].pos-e[i-1].pos,s=a>0?(t-e[i-1].pos)/a:0;return e[i-1].value+(e[i].value-e[i-1].value)*s}return e[e.length-1].value}(e.points,(void 0)??0)}}(this.getScaleGen());e.scale.x=t,e.scale.y=t,e.scale.z=t}}onConfigChange(e,t){return(this.config=e,h(this.config),e.animateIn!==t.animateIn||e.animateOut!==t.animateOut||"rebuild"===r(e.scale,t.scale,1))?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=function(e){let{field:t,getConfig:i,max:a=10,min:s=0,step:o=.001,label:n="Value"}=e,r=()=>i()[t],l=()=>{let e=r();return e?.type==="interval"?"interval":"constant"},c={};return c.mode={type:"select",label:"Mode",value:{get:()=>l(),set(e){let a=i(),s=r();if("constant"===e){let e=s?.type==="constant"?s.value:s?.type==="interval"?(s.min+s.max)/2:1;a[t]={type:"constant",value:e}}else{let e=s?.type==="constant"?s.value:s?.type==="interval"?s.min:1;a[t]={type:"interval",min:.5*e,max:1.5*e}}}},items:[{id:"constant",label:"Constant"},{id:"interval",label:"Interval"}],mode:"buttons"},c.value={type:"number",label:n,value:{get(){let e=r();return e?.type==="constant"?e.value:1},set(e){i()[t]={type:"constant",value:e}}},step:o,min:s,max:a,visible:()=>"constant"===l()},c.min={type:"number",label:`${n} Min`,value:{get(){let e=r();return e?.type==="interval"?e.min:0},set(e){let a=i(),s=r(),o=s?.type==="interval"?s.max:1;a[t]={type:"interval",min:e,max:o}}},step:o,min:s,max:a,visible:()=>"interval"===l()},c.max={type:"number",label:`${n} Max`,value:{get(){let e=r();return e?.type==="interval"?e.max:1},set(e){let a=i(),s=r(),o=s?.type==="interval"?s.min:0;a[t]={type:"interval",min:o,max:e}}},step:o,min:s,max:a,visible:()=>"interval"===l()},c}({optsPath:t,field:"scale",getConfig:()=>this.config,max:10,min:.001,step:.001,label:"Scale"});return{type:"folder",label:d.label,children:{animateIn:{type:"checkbox",label:"Animate In",value:[...t,"animateIn"]},animateOut:{type:"checkbox",label:"Animate Out",value:[...t,"animateOut"]},...i}}}dispose(){}}class p{host;config;static behaviorName="rotation";static label="Rotation";static defaults={startingRotation:{x:0,y:0,z:0},randomRangeRotation:{x:0,y:0,z:0},rotationAxis:{x:0,y:1,z:0},billboardStartingRotation:0,billboardRandomRangeRotation:0,rotationSpeed:1};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){let e=this.config,t={name:"ParticleRotationPlugin",uniforms:{urotationAxis:{value:e.rotationAxis??p.defaults.rotationAxis},urotationSpeed:{value:e.rotationSpeed??p.defaults.rotationSpeed}},vertexShaderHooks:{prefix:`
                    uniform vec3 urotationAxis;
                    uniform float urotationSpeed;
                `,main:`
                    rotationAxis += urotationAxis;
                    rotationSpeed += urotationSpeed;
                `,suffix:""},defines:[]};return this.plugin=t,t}applySpawnData(e,t){let i=this.config;if(t.billboard)e.rotationY=(i.billboardStartingRotation??p.defaults.billboardStartingRotation)+Math.random()*(i.billboardRandomRangeRotation??p.defaults.billboardRandomRangeRotation);else{let t=i.startingRotation??p.defaults.startingRotation,a=i.randomRangeRotation??p.defaults.randomRangeRotation;e.rotation.x=t.x+(Math.random()-Math.random())*a.x,e.rotation.y=t.y+(Math.random()-Math.random())*a.y,e.rotation.z=t.z+(Math.random()-Math.random())*a.z}}onFrame(e){this.plugin&&(this.plugin.uniforms.urotationSpeed.value=this.config.rotationSpeed??p.defaults.rotationSpeed)}onConfigChange(e,t){return this.config=e,"none"}getGUI(e){let t=[...e,"options"],i=()=>!0===this.host.data.billboard,a=()=>!1===this.host.data.billboard;return{type:"folder",label:p.label,children:{startingRotation:{type:"xyz",label:"Starting Rotation",value:[...t,"startingRotation"],step:.01,visible:a},randomRangeRotation:{type:"xyz",label:"Random Range Rotation",value:[...t,"randomRangeRotation"],step:.01,min:0,max:3.1416,visible:a},rotationAxis:{type:"xyz",label:"Rotation Axis Over Time",value:[...t,"rotationAxis"],step:.01,min:0,max:3.1416,visible:a},billboardStartingRotation:{type:"number",label:"Billboard Starting Rotation",value:[...t,"billboardStartingRotation"],step:.01,min:-3.1416,max:3.1416,visible:i},billboardRandomRangeRotation:{type:"number",label:"Billboard Random Range Rotation",value:[...t,"billboardRandomRangeRotation"],step:.01,min:-3.1416,max:3.1416,visible:i},rotationSpeed:{type:"number",label:"Rotation Speed",value:[...t,"rotationSpeed"],step:.01,min:-10,max:10}}}}dispose(){this.plugin=null}}var m=e.i(24114);let f=new m.Color;class v{host;config;static behaviorName="color";static label="Color";static defaults={colors:[0xffffff,0xffffff,0xffffff,0xffffff]};constructor(e,t){this.host=e,this.config=t}getPlugin(){return{name:"ParticleColorPlugin",attributes:{instanceColor:{name:"instanceColor",array:[],length:3,defaultValue:[1,1,1]}},defines:{USE_INSTANCING_COLOR:"",USE_COLOR:""},chunks:{fragment:{},vertex:{color_vertex:`
                        #if defined( USE_COLOR_ALPHA )
                            vColor = vec4( 1.0 );
                        #elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
                            vColor = vec3( 1.0 );
                        #endif
                        #ifdef USE_INSTANCING_COLOR
                            vColor.xyz *= instanceColor.xyz;
                        #endif
                    `}}}}applySpawnData(e,t){let i=this.config.colors??v.defaults.colors,a=i.length;if(a>0){let t=Math.round(Math.random()*(a-1));f.setHex(i[t]),e.instanceColor=[f.r,f.g,f.b]}}onConfigChange(e,t){return this.config=e,"none"}getGUI(e){let t=[...e,"options"],i=this.config.colors??v.defaults.colors,a={};for(let e=0;e<i.length;e++)a["color"+e]={type:"color",label:"Color "+(e+1),value:[...t,"colors",String(e)]};return{type:"folder",label:v.label,children:a}}dispose(){}}var g=e.i(26657);class y{host;config;static behaviorName="noise";static label="Noise";static defaults={curlEnabled:!0,curlPower:1,curlDomain:.1,curlSpeed:.1,curlSpeedVariation:.1};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){let e=this.config;if(!e.curlEnabled)return this.plugin=null,null;let t={name:"ParticleNoisePlugin",uniforms:{curlPower:{value:e.curlPower??y.defaults.curlPower},curlDomain:{value:e.curlDomain??y.defaults.curlDomain},curlSpeed:{value:e.curlSpeed??y.defaults.curlSpeed},curlSpeedVariation:{value:e.curlSpeedVariation??y.defaults.curlSpeedVariation}},vertexShaderHooks:{prefix:g.curl_noise+`
                    uniform float curlPower;
                    uniform float curlDomain;
                    uniform float curlSpeed;
                    uniform float curlSpeedVariation;
                `,main:`
                    float noiseScale = curlDomain;

                    float curlTimer = (pluginTimer * (curlSpeed + curlSpeedVariation * nrand( vec2(randomID) * 40.0 ) ) ) ;
                    vec3 posX = (offset + vec3(curlTimer) * noiseScale );
                    vec3 posY = posX + vec3(31.341, -43.23, 12.34f);
                    vec3 posZ = posX + vec3(-231.341, 124.23, -54.34);
                    vec3 derivX = SimplexPerlin3D_Deriv(posX);
                    vec3 derivY = SimplexPerlin3D_Deriv(posY);
                    vec3 derivZ = SimplexPerlin3D_Deriv(posZ);
                    vec3 curlDir = vec3(derivZ.y - derivY.z, derivX.z - derivZ.x, derivY.x - derivX.y);

                    particlePosition += curlDir * curlPower;
                `,suffix:""},defines:[]};return this.plugin=t,t}onFrame(e){this.plugin?.uniforms.curlPower!=null&&this.config.curlEnabled&&(this.plugin.uniforms.curlPower.value=this.config.curlPower??y.defaults.curlPower,this.plugin.uniforms.curlDomain.value=this.config.curlDomain??y.defaults.curlDomain,this.plugin.uniforms.curlSpeed.value=this.config.curlSpeed??y.defaults.curlSpeed,this.plugin.uniforms.curlSpeedVariation.value=this.config.curlSpeedVariation??y.defaults.curlSpeedVariation)}onConfigChange(e,t){return(this.config=e,e.curlEnabled!==t.curlEnabled)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!0===this.config.curlEnabled;return{type:"folder",label:y.label,children:{curlEnabled:{type:"checkbox",label:"Curl Enabled",value:[...t,"curlEnabled"]},curlPower:{type:"number",label:"Curl Power",value:[...t,"curlPower"],step:.01,min:0,max:1,visible:i},curlDomain:{type:"number",label:"Curl Domain",value:[...t,"curlDomain"],step:.01,min:0,max:1,visible:i},curlSpeed:{type:"number",label:"Curl Speed",value:[...t,"curlSpeed"],step:.01,min:0,max:5,visible:i},curlSpeedVariation:{type:"number",label:"Curl Speed Variation",value:[...t,"curlSpeedVariation"],step:.01,min:0,max:5,visible:i}}}}dispose(){this.plugin=null}}class b{host;config;static behaviorName="spawnPosition";static label="Spawn Position";static defaults={displacement:{x:5,y:5,z:5},offset:{x:0,y:0,z:0},aroundSource:!1,aroundSourceMinMax:{x:2,y:4}};constructor(e,t){this.host=e,this.config=t}applySpawnData(e,t){let i=this.config,a=i.displacement??b.defaults.displacement,s=i.offset??b.defaults.offset;if(e.position.x+=(Math.random()-Math.random())*a.x,e.position.y+=(Math.random()-Math.random())*a.y,e.position.z+=(Math.random()-Math.random())*a.z,e.position.x+=s.x,e.position.y+=s.y,e.position.z+=s.z,i.aroundSource){let t=i.aroundSourceMinMax??b.defaults.aroundSourceMinMax,a=Math.random()*Math.PI*2,s=t.x+Math.random()*(t.y-t.x),o=t.x+Math.random()*(t.y-t.x);e.position.x+=s*Math.cos(a),e.position.z+=o*Math.sin(a)}}onConfigChange(e,t){return this.config=e,"none"}getGUI(e){let t=[...e,"options"];return{type:"folder",label:b.label,children:{displacement:{type:"xyz",label:"Displacement Range",value:[...t,"displacement"],step:.01},offset:{type:"xyz",label:"Offset",value:[...t,"offset"],step:.01},aroundSource:{type:"checkbox",label:"Spawn Around Source",value:[...t,"aroundSource"]},aroundSourceMinMax:{type:"xyz",label:"Around Source Radius",value:[...t,"aroundSourceMinMax"],step:.01,visible:()=>!0===this.config.aroundSource}}}}dispose(){}}var x=e.i(18176),w=e.i(23276);e.i(34493);var S=e.i(26515);class C{host;config;static behaviorName="material";static label="Material";static defaults={color:0xffffff,useEmissiveColor:!1,emissiveColor:0xffffff,emissiveForce:1,mode:"Standard",roughness:.9,metalness:.1,envMapIntensity:.5,blending:1,depthTest:!0,depthWrite:!0,transparent:!1,opacity:1,alphaTest:.5,shadowAlphaTest:.5,side:2,forceSinglePass:!0,image:null,textureFilter:m.LinearMipmapLinearFilter,imageUseAtlas:!1,imageAtlasSize:{x:1,y:1},imageNormal:null,imageRoughness:null,normalScale:{x:.3,y:.3}};plugin;texture;normalTexture;roughnessTexture;lastImageUrl;lastNormalUrl;lastRoughnessUrl;constructor(e,t){this.host=e,this.config=t,this.plugin=null,this.texture=null,this.normalTexture=null,this.roughnessTexture=null,this.lastImageUrl=null,this.lastNormalUrl=null,this.lastRoughnessUrl=null}getPlugin(){let e=this.config,t={name:"ParticleMaterialPlugin",uniforms:{alphaTestShadow:{value:e.shadowAlphaTest??C.defaults.shadowAlphaTest}},vertexShaderHooks:{prefix:`
                    #if defined(ATLAS) && defined(USE_MAP)
                        attribute vec4 atlas;
                    #endif
                `,main:"",suffix:`
                    #if defined(ATLAS) && defined(USE_MAP)
                        vMapUv =  atlas.xy + atlas.zw * vMapUv;
                    #endif
                `},fragmentShaderHooks:{prefix:`
                    #ifdef SHADOW
                        uniform float alphaTestShadow;
                    #endif
                `,suffix:""},defines:[]};return e.imageUseAtlas&&(t.defines.ATLAS=""),this.plugin=t,t}getMaterialConstructors(){let e="Standard"===this.config.mode;return{diffuseMaterial:x.default,occlusionMaterial:x.default,lightingMaterial:e?w.default:x.default,lightingOcclusionMaterial:e?w.default:x.default}}getGeometryOptions(){return this.config.imageUseAtlas?{atlas:!0}:null}applySpawnData(e,t){let i=this.config;if(i.imageUseAtlas){let t=i.imageAtlasSize??C.defaults.imageAtlasSize,a=Math.ceil(Math.random()*t.x)-1,s=Math.ceil(Math.random()*t.y)-1;e.atlas=this._getAtlasData(a,s,t.x,t.y)}}async setupMaterial(e){if(null==e)return;let t=this.config;if(t.image?.url!=null){if(this.lastImageUrl!==t.image.url){this.texture=new m.Texture,this.texture.colorSpace=m.SRGBColorSpace;let e=this.texture;this._loadImage(t.image.url).then(t=>{t&&(e.image=t,e.needsUpdate=!0)})}this.lastImageUrl=t.image.url}else this.texture=null,this.lastImageUrl=null;if(this.texture&&(this.texture.minFilter=t.textureFilter??C.defaults.textureFilter,this.texture.needsUpdate=!0),t.imageNormal?.url!=null){if(this.lastNormalUrl!==t.imageNormal.url){this.normalTexture=new m.Texture;let e=this.normalTexture;this._loadImage(t.imageNormal.url).then(t=>{t&&(e.image=t,e.needsUpdate=!0)})}this.lastNormalUrl=t.imageNormal.url}else this.normalTexture=null,this.lastNormalUrl=null;if(t.imageRoughness?.url!=null){if(this.lastRoughnessUrl!==t.imageRoughness.url){this.roughnessTexture=new m.Texture;let e=this.roughnessTexture;this._loadImage(t.imageRoughness.url).then(t=>{t&&(e.image=t,e.needsUpdate=!0)})}this.lastRoughnessUrl=t.imageRoughness.url}else this.roughnessTexture=null,this.lastRoughnessUrl=null;this._updateMaterialSettings(e.lightingMaterials?.material),this._updateMaterialSettings(e.lightingMaterials?.occlusionMaterial,!0),this._updateMaterialSettings(e.diffuseMaterials?.material),this._updateMaterialSettings(e.diffuseMaterials?.occlusionMaterial,!0),this.plugin&&(this.plugin.uniforms.alphaTestShadow.value=t.shadowAlphaTest??C.defaults.shadowAlphaTest)}onConfigChange(e,t){return(this.config=e,e.imageUseAtlas!==t.imageUseAtlas||e.mode!==t.mode||e.forceSinglePass!==t.forceSinglePass||e.imageAtlasSize?.x!==t.imageAtlasSize?.x||e.imageAtlasSize?.y!==t.imageAtlasSize?.y)?"rebuild":"material"}getGUI(e){let t=[...e,"options"],i=()=>"Standard"===this.config.mode,a=()=>!0===this.config.useEmissiveColor,s=()=>!0===this.config.imageUseAtlas;return{type:"folder",label:C.label,children:{color:{type:"color",label:"Color",value:[...t,"color"]},useEmissiveColor:{type:"checkbox",label:"Use Bloom Emissive",value:[...t,"useEmissiveColor"]},emissiveColor:{type:"color",label:"Bloom Emissive Color",value:[...t,"emissiveColor"],visible:a},emissiveForce:{type:"number",label:"Emissive Force",value:[...t,"emissiveForce"],step:.01,min:0,max:10,visible:a},mode:{type:"select",label:"Mode",value:[...t,"mode"],items:[{id:"Unlit",label:"Unlit"},{id:"Standard",label:"Standard"}],mode:"buttons"},roughness:{type:"number",label:"Roughness",value:[...t,"roughness"],step:.01,min:0,max:1,visible:i},metalness:{type:"number",label:"Metalness",value:[...t,"metalness"],step:.01,min:0,max:1,visible:i},envMapIntensity:{type:"number",label:"Env Map Intensity",value:[...t,"envMapIntensity"],step:.01,min:0,max:1,visible:i},blending:{type:"select",label:"Blending",value:[...t,"blending"],items:[{id:1,label:"Normal"},{id:2,label:"Additive"},{id:3,label:"Subtractive"},{id:4,label:"Multiply"}]},depthTest:{type:"checkbox",label:"Depth Test",value:[...t,"depthTest"]},depthWrite:{type:"checkbox",label:"Depth Write",value:[...t,"depthWrite"]},transparent:{type:"checkbox",label:"Transparent",value:[...t,"transparent"]},opacity:{type:"number",label:"Opacity",value:[...t,"opacity"],step:.01,min:0,max:1},alphaTest:{type:"number",label:"Alpha Test",value:[...t,"alphaTest"],step:.01,min:0,max:1},shadowAlphaTest:{type:"number",label:"Shadow Alpha Test",value:[...t,"shadowAlphaTest"],step:.01,min:0,max:1},side:{type:"number",label:"Side",value:[...t,"side"],step:1,min:0,max:2},forceSinglePass:{type:"checkbox",label:"Force Single Pass",value:[...t,"forceSinglePass"]},image:{type:"resource",label:"Image",value:[...t,"image"],typeof:"image"},textureFilter:{type:"select",label:"Texture Filter",value:[...t,"textureFilter"],items:[{id:m.LinearMipmapLinearFilter,label:"LinearMipmapLinearFilter"},{id:m.LinearFilter,label:"LinearFilter"}]},imageUseAtlas:{type:"checkbox",label:"Image Use Atlas",value:[...t,"imageUseAtlas"]},imageAtlasSize:{type:"xyz",label:"Image Atlas Size",value:[...t,"imageAtlasSize"],step:1,min:1,max:32,visible:s},imageNormal:{type:"resource",label:"Normal Map",value:[...t,"imageNormal"],typeof:"image",visible:i},imageRoughness:{type:"resource",label:"Roughness Map",value:[...t,"imageRoughness"],typeof:"image",visible:i},normalScale:{type:"xyz",label:"Normal Scale",value:[...t,"normalScale"],step:.01,visible:i}}}}dispose(){this.plugin=null,this.texture=null,this.normalTexture=null,this.roughnessTexture=null}_getAtlasData(e,t,i,a){let s=1/i,o=1/a;return{x:e*s,y:t*o,z:s,w:o}}_updateMaterialSettings(e,t=!1){if(null==e)return;let i=this.config,a="MeshBasicMaterial"===e.type;if(!a){e.metalness=i.metalness??C.defaults.metalness,e.roughness=i.roughness??C.defaults.roughness,e.envMapIntensity=i.envMapIntensity??C.defaults.envMapIntensity;let t=i.normalScale??C.defaults.normalScale;e.normalScale.set(t.x,t.y)}if(e.alphaTest=i.alphaTest??C.defaults.alphaTest,e.side=i.side??C.defaults.side,e.forceSinglePass=i.forceSinglePass??C.defaults.forceSinglePass,t)if(i.useEmissiveColor){e.color.setHex(i.emissiveColor??C.defaults.emissiveColor);let t=i.emissiveForce??C.defaults.emissiveForce;e.color.r*=t,e.color.g*=t,e.color.b*=t}else e.color.setHex(0);else e.color.setHex(i.color??C.defaults.color);e.blending=+(i.blending??C.defaults.blending),e.depthTest=i.depthTest??C.defaults.depthTest,e.depthWrite=i.depthWrite??C.defaults.depthWrite,e.transparent=i.transparent??C.defaults.transparent,e.opacity=i.opacity??C.defaults.opacity,e.map!==this.texture&&(e.map=this.texture,e.needsUpdate=!0),a||e.normalMap===this.normalTexture||(e.normalMap=this.normalTexture,e.needsUpdate=!0),a||e.roughnessMap===this.roughnessTexture||(e.roughnessMap=this.roughnessTexture,e.needsUpdate=!0)}async _loadImage(e){return new Promise(t=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>t(i),i.onerror=()=>t(null),i.src=S.AssetResolver.resolve(e,{type:"texture"})})}}class _{host;config;static behaviorName="frustumTest";static label="Frustum Test";static defaults={radius:12,display:!0};debugMesh;sphere;_currentFrame;_testedFrame;_setup;_lastFrustumResult;constructor(e,t){this.host=e,this.config=t,this.debugMesh=null,this.sphere=new m.Sphere,this._currentFrame=-1,this._testedFrame=-1,this._setup=!1,this._lastFrustumResult=!1}init(){let e=this.config.radius??_.defaults.radius;this.debugMesh=new m.Mesh(new m.SphereGeometry(e,16,16),new m.MeshBasicMaterial({color:"green",transparent:!0,opacity:.5,depthWrite:!1})),this.debugMesh.visible=!1}onFrame(e){this._currentFrame++,this._setup||this._trySetup()}async setupMaterial(e){this._trySetup()}onConfigChange(e,t){if(this.config=e,e.radius!==t.radius&&this.debugMesh){this.debugMesh.geometry.dispose();let t=e.radius??_.defaults.radius;this.debugMesh.geometry=new m.SphereGeometry(t,16,16),this.debugMesh.geometry.computeBoundingSphere()}return"none"}getGUI(e){let t=[...e,"options"];return{type:"folder",label:_.label,children:{radius:{type:"number",label:"Radius",value:[...t,"radius"],step:.5,min:1,max:100},display:{type:"checkbox",label:"Display Debug Sphere",value:[...t,"display"]}}}}dispose(){this._setup=!1,this.debugMesh&&(this.debugMesh.parent&&this.debugMesh.parent.remove(this.debugMesh),this.debugMesh.geometry.dispose(),this.debugMesh.material.dispose(),this.debugMesh=null)}_trySetup(){let e=this.host.getMesh?.();if(null!=e&&e.geometry&&(e.geometry.setUniqueFrustumTest?.(this._customFrustumTest.bind(this)),this._setup=!0,this.debugMesh)){let e=this.host.data.source??this.host;e.add?.(this.debugMesh)}}_customFrustumTest(e){if(this._testedFrame!==this._currentFrame){let t=this.config.radius??_.defaults.radius;this.debugMesh&&(this.sphere.radius=t,this.sphere.center.set(this.debugMesh.matrixWorld.elements[12],this.debugMesh.matrixWorld.elements[13],this.debugMesh.matrixWorld.elements[14])),this._lastFrustumResult=e.intersectsSphere(this.sphere),this._testedFrame=this._currentFrame}return this._lastFrustumResult}}class M{host;config;static behaviorName="forces";static label="Forces";static defaults={initialVelocity:{x:0,y:1,z:0},initialVelocityRange:{x:0,y:0,z:0},followSourceDirection:!1,followSourceVelocityScale:1,gravity:{x:0,y:-9.8,z:0},wind:{x:0,y:0,z:0},drag:0};plugin;_currentFrame;_tempVec;constructor(e,t){this.host=e,this.config=t,this.plugin=null,this._currentFrame=-1,this._tempVec=new m.Vector3}getPlugin(){let e=this.config,t=e.initialVelocity??M.defaults.initialVelocity,i=e.initialVelocityRange??M.defaults.initialVelocityRange,a=e.gravity??M.defaults.gravity,s=e.wind??M.defaults.wind,o=e.drag??M.defaults.drag,n=!!e.followSourceDirection,r={name:"ParticleForcesPlugin",uniforms:{initialVelocity:{value:t},initialVelocityRange:{value:i},forcesGravity:{value:a},forcesWind:{value:s},forcesDrag:{value:o}},vertexShaderHooks:{prefix:`
                    uniform vec3 initialVelocity;
                    uniform vec3 initialVelocityRange;
                    uniform vec3 forcesGravity;
                    uniform vec3 forcesWind;
                    uniform float forcesDrag;
                    ${n?"attribute vec3 sourceDirection;":""}
                `,main:`
                    ${n?"particlePosition += sourceDirection * vTimerDiff;":""}

                    particlePosition += initialVelocity * vTimerDiff;

                    ${n?`
                    particlePosition.x += nrand( vec2(randomID) * 10.0  + 43.2 ) * initialVelocityRange.x * vTimerDiff;
                    particlePosition.y += nrand( vec2(randomID) * 20.0 - 12.3  ) * initialVelocityRange.y * vTimerDiff;
                    particlePosition.z += nrand( vec2(randomID) * 1.0  + 57.3  ) * initialVelocityRange.z * vTimerDiff;
                    `:`
                    particlePosition.x += nrand( vec2(randomID) * 10.0  + 43.2 ) * initialVelocityRange.x;
                    particlePosition.y += nrand( vec2(randomID) * 20.0 - 12.3  ) * initialVelocityRange.y;
                    particlePosition.z += nrand( vec2(randomID) * 1.0  + 57.3  ) * initialVelocityRange.z;
                    `}

                    vec3 forcesAccel = forcesGravity + forcesWind;
                    float t = vTimerDiff;

                    if (forcesDrag > 0.001) {
                        float eDrag = forcesDrag;
                        float expTerm = 1.0 - exp(-eDrag * t);
                        float dampedT = expTerm / eDrag;
                        particlePosition += forcesAccel * (t - dampedT) / eDrag;
                    } else {
                        particlePosition += 0.5 * forcesAccel * t * t;
                    }
                `,suffix:""},defines:[]};return n&&(r.attributes={sourceDirection:{name:"sourceDirection",array:[],length:3,defaultValue:[0,0,0]}}),this.plugin=r,r}applySpawnData(e,t){let i=this.config;if(null!=this.host.data.source&&i.followSourceDirection){if(e.frame!==this._currentFrame){let t=this.host.data.source.matrixWorld.elements;this._tempVec.set(t[8],t[9],t[10]).normalize(),this._currentFrame=e.frame}let t=i.followSourceVelocityScale??M.defaults.followSourceVelocityScale;e.sourceDirection=[-this._tempVec.x*t,-this._tempVec.y*t,-this._tempVec.z*t]}}onFrame(e){if(!this.plugin)return;let t=this.config,i=this.plugin.uniforms;i.initialVelocity.value=t.initialVelocity??M.defaults.initialVelocity,i.initialVelocityRange.value=t.initialVelocityRange??M.defaults.initialVelocityRange,i.forcesGravity.value=t.gravity??M.defaults.gravity,i.forcesWind.value=t.wind??M.defaults.wind,i.forcesDrag.value=t.drag??M.defaults.drag}onConfigChange(e,t){return(this.config=e,e.followSourceDirection!==t.followSourceDirection)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>null!=this.host.data.source,a=()=>i()&&!0===this.config.followSourceDirection;return{type:"folder",label:M.label,children:{initialVelocity:{type:"xyz",label:"Initial Velocity",value:[...t,"initialVelocity"],step:.01},initialVelocityRange:{type:"xyz",label:"Velocity Randomness",value:[...t,"initialVelocityRange"],step:.01},followSourceDirection:{type:"checkbox",label:"Follow Source Direction",value:[...t,"followSourceDirection"],visible:i},followSourceVelocityScale:{type:"number",label:"Follow Source Velocity Scale",value:[...t,"followSourceVelocityScale"],min:-50,max:50,visible:a},gravity:{type:"xyz",label:"Gravity",value:[...t,"gravity"],step:.1,min:-50,max:50},wind:{type:"xyz",label:"Wind",value:[...t,"wind"],step:.1,min:-50,max:50},drag:{type:"number",label:"Drag",value:[...t,"drag"],step:.01,min:0,max:10}}}}dispose(){this.plugin=null}}let E=new m.Color;class T{host;config;static behaviorName="gradient";static label="Gradient";static defaults={enabled:!0,stopCount:2,color0:0xffffff,color1:0,color2:0xff8800,color3:0,alpha0:1,alpha1:0,alpha2:.5,alpha3:0,pos0:0,pos1:1,pos2:.5,pos3:.75};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){let e=this.config;if(!e.enabled)return this.plugin=null,null;let t=e.stopCount??T.defaults.stopCount,i=e=>(E.setHex(e),{x:E.r,y:E.g,z:E.b}),a={name:"ParticleGradientPlugin",uniforms:{gradColor0:{value:i(e.color0??T.defaults.color0)},gradColor1:{value:i(e.color1??T.defaults.color1)},gradAlpha0:{value:e.alpha0??T.defaults.alpha0},gradAlpha1:{value:e.alpha1??T.defaults.alpha1},gradPos0:{value:e.pos0??T.defaults.pos0},gradPos1:{value:e.pos1??T.defaults.pos1}},vertexShaderHooks:{prefix:"",main:"",suffix:""},fragmentShaderHooks:{prefix:`
                    uniform vec3  gradColor0;
                    uniform vec3  gradColor1;
                    uniform float gradAlpha0;
                    uniform float gradAlpha1;
                    uniform float gradPos0;
                    uniform float gradPos1;

                    #if GRADIENT_STOPS >= 3
                        uniform vec3  gradColor2;
                        uniform float gradAlpha2;
                        uniform float gradPos2;
                    #endif

                    #if GRADIENT_STOPS >= 4
                        uniform vec3  gradColor3;
                        uniform float gradAlpha3;
                        uniform float gradPos3;
                    #endif

                    vec4 sampleGradient(float t) {
                        vec3  col = gradColor0;
                        float a   = gradAlpha0;

                        float f01 = smoothstep(gradPos0, gradPos1, t);
                        col = mix(gradColor0, gradColor1, f01);
                        a   = mix(gradAlpha0, gradAlpha1, f01);

                        #if GRADIENT_STOPS >= 3
                            float f12 = smoothstep(gradPos1, gradPos2, t);
                            col = mix(col, gradColor2, f12);
                            a   = mix(a,   gradAlpha2, f12);
                        #endif

                        #if GRADIENT_STOPS >= 4
                            float f23 = smoothstep(gradPos2, gradPos3, t);
                            col = mix(col, gradColor3, f23);
                            a   = mix(a,   gradAlpha3, f23);
                        #endif

                        return vec4(col, a);
                    }
                `,main:"",suffix:`
                    vec4 grad = sampleGradient(vLife);
                    gl_FragColor.rgb *= grad.rgb;
                    gl_FragColor.a   *= grad.a;
                `},defines:{GRADIENT_STOPS:String(t)}};return t>=3&&(a.uniforms.gradColor2={value:i(e.color2??T.defaults.color2)},a.uniforms.gradAlpha2={value:e.alpha2??T.defaults.alpha2},a.uniforms.gradPos2={value:e.pos2??T.defaults.pos2}),t>=4&&(a.uniforms.gradColor3={value:i(e.color3??T.defaults.color3)},a.uniforms.gradAlpha3={value:e.alpha3??T.defaults.alpha3},a.uniforms.gradPos3={value:e.pos3??T.defaults.pos3}),this.plugin=a,a}onFrame(e){if(!this.plugin||!this.config.enabled)return;let t=this.config,i=T.defaults,a=this.plugin.uniforms,s=e=>(E.setHex(e),{x:E.r,y:E.g,z:E.b});a.gradColor0.value=s(t.color0??i.color0),a.gradColor1.value=s(t.color1??i.color1),a.gradAlpha0.value=t.alpha0??i.alpha0,a.gradAlpha1.value=t.alpha1??i.alpha1,a.gradPos0.value=t.pos0??i.pos0,a.gradPos1.value=t.pos1??i.pos1,a.gradColor2&&(a.gradColor2.value=s(t.color2??i.color2),a.gradAlpha2.value=t.alpha2??i.alpha2,a.gradPos2.value=t.pos2??i.pos2),a.gradColor3&&(a.gradColor3.value=s(t.color3??i.color3),a.gradAlpha3.value=t.alpha3??i.alpha3,a.gradPos3.value=t.pos3??i.pos3)}onConfigChange(e,t){return(this.config=e,e.enabled!==t.enabled||e.stopCount!==t.stopCount)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!1!==this.config.enabled,a=e=>()=>i()&&(this.config.stopCount??T.defaults.stopCount)>=e;return{type:"folder",label:T.label,children:{enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"]},stopCount:{type:"select",label:"Stops",value:[...t,"stopCount"],items:[{id:2,label:"2"},{id:3,label:"3"},{id:4,label:"4"}],mode:"buttons",visible:i},color0:{type:"color",label:"Color 1",value:[...t,"color0"],visible:i},alpha0:{type:"number",label:"Alpha 1",value:[...t,"alpha0"],step:.01,min:0,max:1,visible:i},pos0:{type:"number",label:"Position 1",value:[...t,"pos0"],step:.01,min:0,max:1,visible:i},color1:{type:"color",label:"Color 2",value:[...t,"color1"],visible:i},alpha1:{type:"number",label:"Alpha 2",value:[...t,"alpha1"],step:.01,min:0,max:1,visible:i},pos1:{type:"number",label:"Position 2",value:[...t,"pos1"],step:.01,min:0,max:1,visible:i},color2:{type:"color",label:"Color 3",value:[...t,"color2"],visible:a(3)},alpha2:{type:"number",label:"Alpha 3",value:[...t,"alpha2"],step:.01,min:0,max:1,visible:a(3)},pos2:{type:"number",label:"Position 3",value:[...t,"pos2"],step:.01,min:0,max:1,visible:a(3)},color3:{type:"color",label:"Color 4",value:[...t,"color3"],visible:a(4)},alpha3:{type:"number",label:"Alpha 4",value:[...t,"alpha3"],step:.01,min:0,max:1,visible:a(4)},pos3:{type:"number",label:"Position 4",value:[...t,"pos3"],step:.01,min:0,max:1,visible:a(4)}}}}dispose(){this.plugin=null}}let D={enabled:!0,pointCount:4,pos0:0,val0:0,pos1:.1,val1:1,pos2:.8,val2:1,pos3:1,val3:0,pos4:.25,val4:1,pos5:.5,val5:1,pos6:.6,val6:1,pos7:.75,val7:1};function P(e){c(e,"sizeCurve")&&(e.sizeCurve=l(e,D))}let F={type:"curve",points:[{pos:0,value:0},{pos:.1,value:1},{pos:.8,value:1},{pos:1,value:0}]};class I{host;config;static behaviorName="sizeOverLife";static label="Size Over Life";static defaults={enabled:!0,sizeCurve:F};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null,P(this.config)}getCurve(){return this.config.sizeCurve??F}getPlugin(){if(!this.config.enabled)return this.plugin=null,null;let{positions:e,values:t,count:i}=o(this.getCurve()),a={name:"ParticleSizeOverLifePlugin",uniforms:{solPositions:{value:e},solValues:{value:t}},vertexShaderHooks:{prefix:n("sol","SOL_POINT_COUNT")+`
                    float evaluateSizeOverLife(float t) {
                        return evaluate_sol(t);
                    }
                    `,main:`
                    #ifndef PERPETUAL_LIFE
                        float solMultiplier = evaluateSizeOverLife(life);
                        particleScale *= solMultiplier;
                    #endif
                `},defines:{SOL_POINT_COUNT:String(i)}};return this.plugin=a,a}onFrame(e){if(!this.plugin||!this.config.enabled)return;let{positions:t,values:i}=o(this.getCurve()),a=this.plugin.uniforms;a.solPositions.value=t,a.solValues.value=i}onConfigChange(e,t){return(this.config=e,P(this.config),e.enabled!==t.enabled||"rebuild"===r(e.sizeCurve,t.sizeCurve,0))?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!1!==this.config.enabled,a=u({optsPath:t,field:"sizeCurve",getConfig:()=>this.config,maxVal:2,step:.01});for(let e of Object.keys(a)){let t=a[e],s=t.visible;t.visible=s?()=>i()&&s():i}let s={enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"]},...a};return{type:"folder",label:I.label,children:s}}dispose(){this.plugin=null}}let A={enabled:!0,pointCount:4,pos0:0,val0:0,pos1:.1,val1:1,pos2:.8,val2:1,pos3:1,val3:0,pos4:.25,val4:1,pos5:.5,val5:1,pos6:.6,val6:1,pos7:.75,val7:1};function R(e){c(e,"speedCurve")&&(e.speedCurve=l(e,A))}let O={type:"curve",points:[{pos:0,value:0},{pos:.1,value:1},{pos:.8,value:1},{pos:1,value:0}]};class z{host;config;static behaviorName="speedOverLife";static label="Speed Over Life";static defaults={enabled:!0,speedCurve:O};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null,R(this.config)}getCurve(){return this.config.speedCurve??O}getPlugin(){if(!this.config.enabled)return this.plugin=null,null;let{positions:e,values:t,count:i}=o(this.getCurve()),a={name:"ParticleSpeedOverLifePlugin",uniforms:{splPositions:{value:e},splValues:{value:t}},vertexShaderHooks:{prefix:n("spl","SPL_POINT_COUNT")+`
    float integrate_spl(float t) {
        float result = 0.0;

        for (int i = 1; i < SPL_POINT_COUNT; i++) {
            float segStart = splPositions[i - 1];
            float segEnd   = splPositions[i];

            if (t <= segStart) break;

            float clampedEnd = min(t, segEnd);
            float dt = clampedEnd - segStart;
            float segLen = segEnd - segStart;

            float frac = dt / max(segLen, 0.0001);
            float valAtEnd = mix(splValues[i - 1], splValues[i], frac);

            result += dt * (splValues[i - 1] + valAtEnd) * 0.5;
        }

        return result;
    }
    `+`
                    float evaluateSpeedOverLife(float t) {
                        return evaluate_spl(t);
                    }

                    float integrateSpeedOverLife(float t) {
                        return integrate_spl(t);
                    }
                    `,main:`
                    #ifndef PERPETUAL_LIFE
                        float splIntegral = integrateSpeedOverLife(life);
                        float splLinear   = life;
                        float splScale    = (splLinear > 0.001) ? splIntegral / splLinear : splValues[0];

                        vec3 splDisplacement = particlePosition - offset;
                        particlePosition = offset + splDisplacement * splScale;
                    #endif
                `},defines:{SPL_POINT_COUNT:String(i)}};return this.plugin=a,a}onFrame(e){if(!this.plugin||!this.config.enabled)return;let{positions:t,values:i}=o(this.getCurve()),a=this.plugin.uniforms;a.splPositions.value=t,a.splValues.value=i}onConfigChange(e,t){return(this.config=e,R(this.config),e.enabled!==t.enabled||"rebuild"===r(e.speedCurve,t.speedCurve,0))?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!1!==this.config.enabled,a=u({optsPath:t,field:"speedCurve",getConfig:()=>this.config,maxVal:3,step:.01});for(let e of Object.keys(a)){let t=a[e],s=t.visible;t.visible=s?()=>i()&&s():i}let s={enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"]},...a};return{type:"folder",label:z.label,children:s}}dispose(){this.plugin=null}}class k{host;config;static behaviorName="shapeEmitter";static label="Emitter Shape";static defaults={shape:"cone",coneAngle:25,coneRadius:1,sphereRadius:1,circleRadius:1,boxSize:{x:1,y:1,z:1},discRadius:1,discInnerRadius:0,setDirection:!1,directionStrength:1};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){if(!this.config.setDirection)return null;let e={name:"ParticleShapeEmitterPlugin",uniforms:{},attributes:{shapeDirection:{name:"shapeDirection",array:[],length:3,defaultValue:[0,1,0]}},vertexShaderHooks:{prefix:`
                    attribute vec3 shapeDirection;
                `,main:`
                    particlePosition += shapeDirection * vTimerDiff;
                `,suffix:""},defines:[]};return this.plugin=e,e}applySpawnData(e,t){let i=this.config,a=i.shape??k.defaults.shape,s=0,o=0,n=0,r=0,l=1,c=0;switch(a){case"cone":{let e=(i.coneAngle??k.defaults.coneAngle)*Math.PI/180,t=i.coneRadius??k.defaults.coneRadius,a=Math.random()*Math.PI*2,u=Math.random()*e,h=Math.sin(u),d=Math.sqrt(Math.random())*t;s=d*Math.cos(a),o=0,n=d*Math.sin(a),r=h*Math.cos(a),l=Math.cos(u),c=h*Math.sin(a);break}case"sphere":{let e=i.sphereRadius??k.defaults.sphereRadius,t=2*Math.PI*Math.random(),a=Math.acos(2*Math.random()-1),u=Math.sin(a);r=u*Math.cos(t),l=u*Math.sin(t),c=Math.cos(a),s=r*e,o=l*e,n=c*e;break}case"hemisphere":{let e=i.sphereRadius??k.defaults.sphereRadius,t=2*Math.PI*Math.random(),a=Math.acos(1-.5*Math.random()*2),u=Math.sin(a);r=u*Math.cos(t),l=Math.cos(a),c=u*Math.sin(t),s=r*e,o=l*e,n=c*e;break}case"circle":{let e=i.circleRadius??k.defaults.circleRadius,t=Math.random()*Math.PI*2;s=Math.cos(t)*e,o=0,n=Math.sin(t)*e,r=Math.cos(t),l=0,c=Math.sin(t);break}case"box-edge":{let e=i.boxSize??k.defaults.boxSize,t=2*Math.random()-1,a=2*Math.random()-1;switch(Math.floor(6*Math.random())){case 0:s=e.x,o=t*e.y,n=a*e.z,r=1,l=0,c=0;break;case 1:s=-e.x,o=t*e.y,n=a*e.z,r=-1,l=0,c=0;break;case 2:s=t*e.x,o=e.y,n=a*e.z,r=0,l=1,c=0;break;case 3:s=t*e.x,o=-e.y,n=a*e.z,r=0,l=-1,c=0;break;case 4:s=t*e.x,o=a*e.y,n=e.z,r=0,l=0,c=1;break;case 5:s=t*e.x,o=a*e.y,n=-e.z,r=0,l=0,c=-1}break}case"disc":{let e=i.discRadius??k.defaults.discRadius,t=i.discInnerRadius??k.defaults.discInnerRadius,a=Math.random()*Math.PI*2,u=Math.sqrt(t*t+Math.random()*(e*e-t*t));s=Math.cos(a)*u,o=0,n=Math.sin(a)*u,r=0,l=1,c=0}}if(e.position.x+=s,e.position.y+=o,e.position.z+=n,i.setDirection){let t=i.directionStrength??k.defaults.directionStrength;e.shapeDirection=[r*t,l*t,c*t]}}onConfigChange(e,t){return(this.config=e,e.setDirection!==t.setDirection)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=e=>()=>(this.config.shape??"cone")===e,a=(...e)=>()=>e.includes(this.config.shape??"cone");return{type:"folder",label:k.label,children:{shape:{type:"select",label:"Shape",value:[...t,"shape"],items:[{id:"cone",label:"Cone"},{id:"sphere",label:"Sphere"},{id:"hemisphere",label:"Hemisphere"},{id:"circle",label:"Circle"},{id:"box-edge",label:"Box Edge"},{id:"disc",label:"Disc"}]},coneAngle:{type:"number",label:"Cone Angle",value:[...t,"coneAngle"],min:0,max:90,step:.5,visible:i("cone")},coneRadius:{type:"number",label:"Cone Radius",value:[...t,"coneRadius"],min:0,max:50,step:.01,visible:i("cone")},sphereRadius:{type:"number",label:"Sphere Radius",value:[...t,"sphereRadius"],min:0,max:50,step:.01,visible:a("sphere","hemisphere")},circleRadius:{type:"number",label:"Circle Radius",value:[...t,"circleRadius"],min:0,max:50,step:.01,visible:i("circle")},boxSize:{type:"xyz",label:"Box Half-Extents",value:[...t,"boxSize"],min:0,max:50,step:.01,visible:i("box-edge")},discRadius:{type:"number",label:"Disc Radius",value:[...t,"discRadius"],min:0,max:50,step:.01,visible:i("disc")},discInnerRadius:{type:"number",label:"Inner Radius",value:[...t,"discInnerRadius"],min:0,max:50,step:.01,visible:i("disc")},setDirection:{type:"checkbox",label:"Set Initial Direction",value:[...t,"setDirection"]},directionStrength:{type:"number",label:"Direction Strength",value:[...t,"directionStrength"],min:0,max:50,step:.01,visible:()=>!0===this.config.setDirection}}}}dispose(){this.plugin=null}}class L{host;config;static behaviorName="flipbook";static label="Flipbook Animation";static defaults={enabled:!0,totalFrames:16,loop:!1,loopCount:1,randomStartFrame:!1};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){let e=this.config;if(!e.enabled)return this.plugin=null,null;let t={name:"ParticleFlipbookPlugin",uniforms:{flipbookTotalFrames:{value:e.totalFrames??L.defaults.totalFrames},flipbookLoopCount:{value:e.loop?e.loopCount??L.defaults.loopCount:1}},attributes:{flipbookOffset:{name:"flipbookOffset",array:[],length:1,defaultValue:0}},vertexShaderHooks:{prefix:`
                    #ifdef FLIPBOOK
                        uniform float flipbookTotalFrames;
                        uniform float flipbookLoopCount;
                        attribute float flipbookOffset;
                    #endif
                `,main:"",suffix:`
                    #if defined(FLIPBOOK) && defined(ATLAS) && defined(USE_MAP)
                        float fbLife = vLife * flipbookLoopCount;
                        float fbT = fract(fbLife) + flipbookOffset;
                        fbT = fract(fbT);

                        float fbFrame = floor(fbT * flipbookTotalFrames);
                        fbFrame = min(fbFrame, flipbookTotalFrames - 1.0);

                        float fbCols = atlas.z > 0.0 ? (1.0 / atlas.z) : 1.0;
                        float fbRows = atlas.w > 0.0 ? (1.0 / atlas.w) : 1.0;

                        float fbCol = mod(fbFrame, fbCols);
                        float fbRow = floor(fbFrame / fbCols);

                        vec2 fbCellSize = vec2(atlas.z, atlas.w);
                        vec2 fbOffset = vec2(fbCol * atlas.z, fbRow * atlas.w);

                        vMapUv = fbOffset + fbCellSize * particleUV;
                    #endif
                `},defines:{FLIPBOOK:""}};return this.plugin=t,t}getGeometryOptions(){return this.config.enabled?{atlas:!0}:null}applySpawnData(e,t){let i=this.config;if(i.enabled)if(i.randomStartFrame){let t=i.totalFrames??L.defaults.totalFrames;e.flipbookOffset=Math.floor(Math.random()*t)/t}else e.flipbookOffset=0}onFrame(e){if(!this.plugin||!this.config.enabled)return;let t=this.config,i=L.defaults,a=this.plugin.uniforms;a.flipbookTotalFrames.value=t.totalFrames??i.totalFrames,a.flipbookLoopCount.value=t.loop?t.loopCount??i.loopCount:1}onConfigChange(e,t){return(this.config=e,e.enabled!==t.enabled||e.randomStartFrame!==t.randomStartFrame)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!1!==this.config.enabled,a=()=>i()&&!0===this.config.loop;return{type:"folder",label:L.label,children:{enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"]},totalFrames:{type:"number",label:"Total Frames",value:[...t,"totalFrames"],step:1,min:1,max:256,visible:i},loop:{type:"checkbox",label:"Loop",value:[...t,"loop"],visible:i},loopCount:{type:"number",label:"Loop Count",value:[...t,"loopCount"],step:1,min:1,max:20,visible:a},randomStartFrame:{type:"checkbox",label:"Random Start Frame",value:[...t,"randomStartFrame"],visible:i}}}}dispose(){this.plugin=null}}class U{host;config;static behaviorName="fbmNoise";static label="FBM Noise";static defaults={fbmEnabled:!0,fbmPower:1,fbmDomain:.1,fbmSpeed:.1,fbmSpeedVariation:.1,fbmOctaves:2,fbmLacunarity:2,fbmPersistence:.5};plugin;constructor(e,t){this.host=e,this.config=t,this.plugin=null}getPlugin(){let e=this.config;if(!e.fbmEnabled)return this.plugin=null,null;let t=Math.max(1,Math.min(4,Math.round(e.fbmOctaves??U.defaults.fbmOctaves))),i={name:"ParticleFbmNoisePlugin",uniforms:{fbmPower:{value:e.fbmPower??U.defaults.fbmPower},fbmDomain:{value:e.fbmDomain??U.defaults.fbmDomain},fbmSpeed:{value:e.fbmSpeed??U.defaults.fbmSpeed},fbmSpeedVariation:{value:e.fbmSpeedVariation??U.defaults.fbmSpeedVariation},fbmLacunarity:{value:e.fbmLacunarity??U.defaults.fbmLacunarity},fbmPersistence:{value:e.fbmPersistence??U.defaults.fbmPersistence}},vertexShaderHooks:{prefix:g.curl_noise+`
                    uniform float fbmPower;
                    uniform float fbmDomain;
                    uniform float fbmSpeed;
                    uniform float fbmSpeedVariation;
                    uniform float fbmLacunarity;
                    uniform float fbmPersistence;
                `,main:`
                    {
                        float noiseScale = fbmDomain;
                        float fbmTimer = pluginTimer * (fbmSpeed + fbmSpeedVariation * nrand(vec2(randomID) * 40.0));

                        vec3 curlAccum = vec3(0.0);
                        float freq = 1.0;
                        float amp  = 1.0;

                        for (int i = 0; i < FBM_OCTAVES; i++) {
                            vec3 p = (offset + vec3(fbmTimer)) * noiseScale * freq;
                            vec3 pX = p;
                            vec3 pY = p + vec3(31.341, -43.23, 12.34);
                            vec3 pZ = p + vec3(-231.341, 124.23, -54.34);

                            vec3 derivX = SimplexPerlin3D_Deriv(pX);
                            vec3 derivY = SimplexPerlin3D_Deriv(pY);
                            vec3 derivZ = SimplexPerlin3D_Deriv(pZ);

                            vec3 curl = vec3(
                                derivZ.y - derivY.z,
                                derivX.z - derivZ.x,
                                derivY.x - derivX.y
                            );

                            curlAccum += curl * amp;
                            freq *= fbmLacunarity;
                            amp  *= fbmPersistence;
                        }

                        particlePosition += curlAccum * fbmPower;
                    }
                `,suffix:""},defines:[{name:"FBM_OCTAVES",value:String(t)}]};return this.plugin=i,i}onFrame(e){this.plugin?.uniforms.fbmPower!=null&&this.config.fbmEnabled&&(this.plugin.uniforms.fbmPower.value=this.config.fbmPower??U.defaults.fbmPower,this.plugin.uniforms.fbmDomain.value=this.config.fbmDomain??U.defaults.fbmDomain,this.plugin.uniforms.fbmSpeed.value=this.config.fbmSpeed??U.defaults.fbmSpeed,this.plugin.uniforms.fbmSpeedVariation.value=this.config.fbmSpeedVariation??U.defaults.fbmSpeedVariation,this.plugin.uniforms.fbmLacunarity.value=this.config.fbmLacunarity??U.defaults.fbmLacunarity,this.plugin.uniforms.fbmPersistence.value=this.config.fbmPersistence??U.defaults.fbmPersistence)}onConfigChange(e,t){return(this.config=e,e.fbmEnabled!==t.fbmEnabled||e.fbmOctaves!==t.fbmOctaves)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!0===this.config.fbmEnabled;return{type:"folder",label:U.label,children:{fbmEnabled:{type:"checkbox",label:"Enabled",value:[...t,"fbmEnabled"]},fbmPower:{type:"number",label:"Power",value:[...t,"fbmPower"],step:.01,min:0,max:2,visible:i},fbmDomain:{type:"number",label:"Domain",value:[...t,"fbmDomain"],step:.01,min:0,max:1,visible:i},fbmSpeed:{type:"number",label:"Speed",value:[...t,"fbmSpeed"],step:.01,min:0,max:5,visible:i},fbmSpeedVariation:{type:"number",label:"Speed Variation",value:[...t,"fbmSpeedVariation"],step:.01,min:0,max:5,visible:i},fbmOctaves:{type:"number",label:"Octaves",value:[...t,"fbmOctaves"],step:1,min:1,max:4,visible:i},fbmLacunarity:{type:"number",label:"Lacunarity",value:[...t,"fbmLacunarity"],step:.1,min:1,max:4,visible:i},fbmPersistence:{type:"number",label:"Persistence",value:[...t,"fbmPersistence"],step:.01,min:0,max:1,visible:i}}}}dispose(){this.plugin=null}}class V{host;config;static behaviorName="softParticles";static label="Soft Particles";static defaults={enabled:!0,fadeDistance:1,cameraNear:.1,cameraFar:1e3};plugin;depthTexture;constructor(e,t){this.host=e,this.config=t,this.plugin=null,this.depthTexture=null}init(){this._acquireDepthTexture()}getPlugin(){let e=this.config;if(!e.enabled)return this.plugin=null,null;let t=null!=this.depthTexture,i={name:"ParticleSoftPlugin",uniforms:{softFadeDistance:{value:e.fadeDistance??V.defaults.fadeDistance},softCameraNear:{value:e.cameraNear??V.defaults.cameraNear},softCameraFar:{value:e.cameraFar??V.defaults.cameraFar},softDepthTexture:{value:this.depthTexture},softResolution:{value:{x:1,y:1}}},vertexShaderHooks:{prefix:`
                    #ifdef SOFT_PARTICLES
                        varying float vSoftViewZ;
                    #endif
                `,main:"",suffix:`
                    #ifdef SOFT_PARTICLES
                        vSoftViewZ = mvPosition.z;
                    #endif
                `},fragmentShaderHooks:{prefix:`
                    #ifdef SOFT_PARTICLES
                        uniform float softFadeDistance;
                        uniform float softCameraNear;
                        uniform float softCameraFar;
                        uniform sampler2D softDepthTexture;
                        uniform vec2 softResolution;
                        varying float vSoftViewZ;

                        float softPerspectiveDepthToViewZ(float depth, float near, float far) {
                            return (near * far) / ((far - near) * depth - far);
                        }
                    #endif
                `,main:"",suffix:`
                    #ifdef SOFT_PARTICLES
                        vec2 softScreenUV = gl_FragCoord.xy / softResolution;
                        float softSceneDepthRaw = texture2D(softDepthTexture, softScreenUV).r;

                        float softSceneViewZ = softPerspectiveDepthToViewZ(softSceneDepthRaw, softCameraNear, softCameraFar);

                        float softFragViewZ = vSoftViewZ;

                        float softDepthDiff = softSceneViewZ - softFragViewZ;

                        float softFade = clamp(softDepthDiff / softFadeDistance, 0.0, 1.0);

                        gl_FragColor.a *= softFade;
                    #endif
                `},defines:{}};return t&&(i.defines.SOFT_PARTICLES=""),this.plugin=i,i}setupMaterial(e){if(this.plugin&&this.config.enabled){!this.depthTexture&&(this._acquireDepthTexture(),this.depthTexture&&this.plugin&&(this.plugin.uniforms.softDepthTexture.value=this.depthTexture));try{let e=this.host.container?.space?.shared;e?.resolution?.value&&(this.plugin.uniforms.softResolution.value=e.resolution.value)}catch{}}}onFrame(e){if(!this.plugin||!this.config.enabled)return;let t=this.config,i=V.defaults;this.plugin.uniforms.softFadeDistance.value=t.fadeDistance??i.fadeDistance;try{let e=this.host.container?.space?.camera;e&&(this.plugin.uniforms.softCameraNear.value=e.near??i.cameraNear,this.plugin.uniforms.softCameraFar.value=e.far??i.cameraFar)}catch{}}onConfigChange(e,t){return(this.config=e,e.enabled!==t.enabled)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>!0===this.config.enabled;return{type:"folder",label:V.label,children:{enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"]},fadeDistance:{type:"number",label:"Fade Distance",value:[...t,"fadeDistance"],step:.01,min:.01,max:10,visible:i,info:"World-space distance over which particles fade near geometry"}}}}dispose(){this.plugin=null,this.depthTexture=null}_acquireDepthTexture(){try{let e=globalThis.__postProcessing;e?.target?.depthTexture&&(this.depthTexture=e.target.depthTexture)}catch{this.depthTexture=null}}}class N{host;config;static behaviorName="depthCollision";static label="Depth Collision";static defaults={mode:"ground",groundY:0,bounce:0,cameraNear:.1,cameraFar:1e3,offset:0};plugin;depthTexture;constructor(e,t){this.host=e,this.config=t,this.plugin=null,this.depthTexture=null}init(){this._acquireDepthTexture()}getPlugin(){let e=this.config;return"ground"===(e.mode??N.defaults.mode)?this._buildGroundPlugin(e):this._buildDepthPlugin(e)}setupMaterial(e){if(this.plugin&&"depth"===(this.config.mode??N.defaults.mode)){!this.depthTexture&&(this._acquireDepthTexture(),this.depthTexture&&this.plugin&&(this.plugin.uniforms.dcDepthTexture.value=this.depthTexture));try{let e=this.host.container?.space?.shared;e?.resolution?.value&&(this.plugin.uniforms.dcResolution.value=e.resolution.value)}catch{}}}onFrame(e){if(!this.plugin)return;let t=this.config,i=N.defaults;if("ground"===(t.mode??i.mode))this.plugin.uniforms.dcGroundY.value=t.groundY??i.groundY,this.plugin.uniforms.dcBounce.value=t.bounce??i.bounce,this.plugin.uniforms.dcOffset.value=t.offset??i.offset;else{this.plugin.uniforms.dcBounce.value=t.bounce??i.bounce,this.plugin.uniforms.dcOffset.value=t.offset??i.offset;try{let e=this.host.container?.space?.camera;e&&(this.plugin.uniforms.dcCameraNear.value=e.near??i.cameraNear,this.plugin.uniforms.dcCameraFar.value=e.far??i.cameraFar)}catch{}}}onConfigChange(e,t){return(this.config=e,e.mode!==t.mode)?"rebuild":"none"}getGUI(e){let t=[...e,"options"],i=()=>(this.config.mode??"ground")==="ground";return{type:"folder",label:N.label,children:{mode:{type:"select",label:"Mode",value:[...t,"mode"],items:[{id:"ground",label:"Ground Plane"},{id:"depth",label:"Depth Buffer"}]},groundY:{type:"number",label:"Ground Y",value:[...t,"groundY"],step:.1,min:-100,max:100,visible:i,info:"World-space Y coordinate of the collision plane"},bounce:{type:"number",label:"Bounce",value:[...t,"bounce"],step:.01,min:0,max:1,info:"0 = hard clamp, 1 = full elastic reflection"},offset:{type:"number",label:"Surface Offset",value:[...t,"offset"],step:.01,min:0,max:5,info:"Extra distance from collision surface to prevent z-fighting"}}}}dispose(){this.plugin=null,this.depthTexture=null}_buildGroundPlugin(e){let t={name:"ParticleDepthCollisionPlugin",uniforms:{dcGroundY:{value:e.groundY??N.defaults.groundY},dcBounce:{value:e.bounce??N.defaults.bounce},dcOffset:{value:e.offset??N.defaults.offset}},vertexShaderHooks:{prefix:`
                    uniform float dcGroundY;
                    uniform float dcBounce;
                    uniform float dcOffset;
                `,main:`
                    // Ground-plane collision
                    float dcSurface = dcGroundY + dcOffset;
                    if (particlePosition.y < dcSurface) {
                        if (dcBounce > 0.001) {
                            // Reflect: mirror the penetration distance
                            float dcPenetration = dcSurface - particlePosition.y;
                            particlePosition.y = dcSurface + dcPenetration * dcBounce;
                        } else {
                            // Hard clamp
                            particlePosition.y = dcSurface;
                        }
                    }
                `,suffix:""},defines:{}};return t.defines.DC_GROUND="",this.plugin=t,t}_buildDepthPlugin(e){let t=null!=this.depthTexture,i={name:"ParticleDepthCollisionPlugin",uniforms:{dcBounce:{value:e.bounce??N.defaults.bounce},dcOffset:{value:e.offset??N.defaults.offset},dcCameraNear:{value:e.cameraNear??N.defaults.cameraNear},dcCameraFar:{value:e.cameraFar??N.defaults.cameraFar},dcDepthTexture:{value:this.depthTexture},dcResolution:{value:{x:1,y:1}}},vertexShaderHooks:{prefix:`
                    #ifdef DC_DEPTH
                        uniform float dcBounce;
                        uniform float dcOffset;
                        uniform float dcCameraNear;
                        uniform float dcCameraFar;
                        uniform sampler2D dcDepthTexture;
                        uniform vec2 dcResolution;

                        float dcPerspectiveDepthToViewZ(float depth, float near, float far) {
                            return (near * far) / ((far - near) * depth - far);
                        }
                    #endif
                `,main:"",suffix:`
                    #ifdef DC_DEPTH
                        // After mvPosition is computed, project to screen
                        vec4 dcClipPos = projectionMatrix * mvPosition;
                        vec2 dcNDC = dcClipPos.xy / dcClipPos.w;
                        vec2 dcScreenUV = dcNDC * 0.5 + 0.5;

                        float dcSceneDepthRaw = texture2D(dcDepthTexture, dcScreenUV).r;
                        float dcSceneViewZ = dcPerspectiveDepthToViewZ(dcSceneDepthRaw, dcCameraNear, dcCameraFar);
                        float dcFragViewZ = mvPosition.z;

                        // Particle is behind scene surface when fragViewZ < sceneViewZ (both negative in view space)
                        float dcDepthDiff = dcSceneViewZ - dcFragViewZ;
                        if (dcDepthDiff > 0.0) {
                            // Push particle forward to surface + offset
                            float dcCorrection = dcDepthDiff + dcOffset;
                            if (dcBounce > 0.001) {
                                mvPosition.z = dcSceneViewZ + dcCorrection * dcBounce;
                            } else {
                                mvPosition.z = dcSceneViewZ + dcOffset;
                            }
                        }
                    #endif
                `},fragmentShaderHooks:{prefix:"",main:"",suffix:""},defines:{}};return t&&(i.defines.DC_DEPTH=""),this.plugin=i,i}_acquireDepthTexture(){try{let e=globalThis.__postProcessing;e?.target?.depthTexture&&(this.depthTexture=e.target.depthTexture)}catch{this.depthTexture=null}}}class B{host;config;static behaviorName="sorting";static label="Sorting";static defaults={enabled:!0};constructor(e,t){this.host=e,this.config=t}getGeometryOptions(){return this.config.enabled?{useSorting:!0}:null}onConfigChange(e,t){return(this.config=e,e.enabled!==t.enabled)?"rebuild":"none"}getGUI(e){let t=[...e,"options"];return{type:"folder",label:B.label,children:{enabled:{type:"checkbox",label:"Enabled",value:[...t,"enabled"],info:"Sort particles back-to-front for correct alpha blending"}}}}dispose(){}}a.ParticleBehaviorRegistry.register(M),a.ParticleBehaviorRegistry.register(d),a.ParticleBehaviorRegistry.register(p),a.ParticleBehaviorRegistry.register(v),a.ParticleBehaviorRegistry.register(y),a.ParticleBehaviorRegistry.register(b),a.ParticleBehaviorRegistry.register(C),a.ParticleBehaviorRegistry.register(_),a.ParticleBehaviorRegistry.register(T),a.ParticleBehaviorRegistry.register(I),a.ParticleBehaviorRegistry.register(z),a.ParticleBehaviorRegistry.register(k),a.ParticleBehaviorRegistry.register(L),a.ParticleBehaviorRegistry.register(U),a.ParticleBehaviorRegistry.register(V),a.ParticleBehaviorRegistry.register(N),a.ParticleBehaviorRegistry.register(B);class G extends t.DefaultComponentFactory{Type=i.ParticlesComponent;static info={type:"particles",title:"particles",image:"https://cyber.mypinata.cloud/ipfs/QmYzQWNkreX2MrypGBWPEUzWLxA2BLjGhegxvZrAq9CLUC",hidden:!0,draggable:!0,transform:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"particles",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},primitive:"plane",billboard:!0,lifeSpan:5,autoSpawn:!0,autoSpawnRate:10,perpetualLife:!1,instantSpawn:!1,maximumSpawn:100,attachToSource:!1,useSourceRotation:!1,useSourceScale:!1,shadowCast:!1,receiveShadow:!1,source:null,behaviors:[]},valuePaths:["behaviors"]})}async init(e){return super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.ParticlesComponent({space:this.space,container:this.container,info:this.info,data:e});return await t.onInit(),t}dispose(){super.dispose()}}e.s(["ParticlesComponentFactory",()=>G],945)},47254,e=>{"use strict";var t=e.i(55140),i=e.i(10155),a=e.i(16808),s=e.i(19972),o=e.i(25206),n=e.i(40838);class r extends t.DefaultComponentFactory{Type=i.QuarksComponent;static info={type:"quarks",title:"Quarks Effect",image:"https://cyber.mypinata.cloud/ipfs/QmWM4wvcfR9cUm9jQWyxgqmFs4Kowoud7Qow78ZLQ9P8ph",draggable:!0,transform:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"quarks",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},url:"",autoPlay:!0,looping:!0,speed:1}})}_batchedRenderer=null;_updateEvent=null;async init(e){return this._batchedRenderer=new a.BatchedRenderer,n.default.add(this._batchedRenderer),this._updateEvent=e=>{this._batchedRenderer?.update(e)},s.default.on(o.EngineEvents.LATE_UPDATE,this._updateEvent),super.init(e)}async createInstance(e){let t=new i.QuarksComponent({space:this.space,container:this.container,info:this.info,data:e,batchedRenderer:this._batchedRenderer});return await t.onInit(),t}dispose(){this._updateEvent&&(s.default.off(o.EngineEvents.LATE_UPDATE,this._updateEvent),this._updateEvent=null),this._batchedRenderer&&(n.default.remove(this._batchedRenderer),this._batchedRenderer=null),super.dispose()}}e.s(["QuarksComponentFactory",()=>r])},70765,e=>{"use strict";var t=e.i(69337),i=e.i(55140);e.i(34493);var a=e.i(26515);class s{_cache={};_urls={};fetchAudio(e){return null==this._cache[e]&&(this._cache[e]=a.AssetResolver.fetch(e,{type:"audio"}).then(t=>{if(t.ok)return t.blob();throw Error("Failed to load audio at "+e)})),this._cache[e]}async loadAudio(e){let t=await this.fetchAudio(e),i=this._urls[e];null==i&&(i=URL.createObjectURL(t),this._urls[e]=i);let a=new Audio;a.muted=!0;let s=new Promise((t,i)=>{a.addEventListener("canplaythrough",()=>t(),{once:!0}),a.addEventListener("error",()=>i(Error("Failed to load audio: "+e)),{once:!0})});return a.src=i,await s,a}dispose(){for(let e in this._urls)URL.revokeObjectURL(this._urls[e]);for(let e in this._cache)this._cache[e]=null}}class o extends i.DefaultComponentFactory{Type=t.AudioComponent;audioLoader=new s;static info={type:"audio",title:"Audio",image:"https://cyber.mypinata.cloud/ipfs/QmbDnBLeDaUUxw25hqq3Q2eLmfr8a2qKuw3snsnLzBMnUt",autoPlace:!0,draggable:!0,transform:!0,is2D:!0};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"audio",name:"",url:"",mime_type:"audio/mpeg",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},volume:1,loop:!1,audioType:"ambient",audioRange:3,autoPlay:!1,playbackRate:1,meta:{addedBy:"",placeholder:""}}})}async createInstance(e){let i=new t.AudioComponent({space:this.space,container:this.container,info:this.info,data:e});return i._loader=this.audioLoader,await i.onInit(),i}upgradeData(e){return e.ambient&&!e.audioType&&(e.audioType="ambient",delete e.ambient),super.upgradeData(e)}dispose(){this.audioLoader.dispose()}}e.s(["AudioComponentFactory",()=>o],70765)},34254,e=>{"use strict";var t=e.i(55140),i=e.i(81819),a=e.i(3056),s=e.i(24114),o=s;let n=`
attribute vec3 offset;

attribute vec3 scale;

attribute float aOpacity;

attribute float aspectRatioDisplay;

varying vec2 vUv;

attribute vec4 atlas;

attribute vec3 icolor;

varying vec3 vColor;


varying vec3 vEye;

varying float vOpacity;

#include <fog_pars_vertex>

vec3 billboard(vec3 v, mat4 view, vec3 center, float size, vec3 off) {


	vec3 lookat = (cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 3000.0);

    vec3 look = normalize(lookat - center);
    // vec3 look = normalize(cameraPosition - center);
    vec3 cameraUp = vec3(view[0][1], view[1][1], view[2][1]);
    vec3 billboardRight = cross(cameraUp, look);
    vec3 billboardUp = cross(look, billboardRight);
    vec3 pos = off + billboardRight * v.x * size + billboardUp * v.y * size;
    return pos;
}


void main(){

    vColor = icolor;

    vOpacity = aOpacity;

    vUv   = atlas.xy + atlas.zw * uv;
    
    vUv.y = 1.0 - vUv.y;
    
    vec3 position = position;

    position.x *= aspectRatioDisplay;

    position.y *= -1.0;

    vec3 transformed =   billboard( vec3(  position.xy, 0.0) , viewMatrix, offset, scale.x, offset.xyz );

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

    gl_Position = projectionMatrix * mvPosition;

    vEye = mvPosition.xyz;

    #include <worldpos_vertex>

    #include <fog_vertex>
}`,r=`
attribute vec3 offset;

attribute vec3 scale;

attribute float aOpacity;

varying vec2 vUv;

attribute vec4 atlas;

attribute vec4 rotation;

varying vec3 vEye;

varying float vOpacity;

#include <fog_pars_vertex>

attribute float aspectRatioDisplay;

attribute vec3 icolor;

varying vec3 vColor;

vec3 applyQuat( vec4 q, vec3 v ){

    return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
}

// vec4 quat_from_axis_angle(vec3 axis, float angle){

//     float half_angle = (angle * 0.5);

//     return vec4( axis * sin(half_angle) , cos(half_angle));
// }

  
// vec4 quat_mult(vec4 q1, vec4 q2){ 
  
//     return vec4(
//      q2.xyz * q1.w + q1.xyz * q2.w + cross(q1.xyz, q2.xyz),
//      q1.w * q2.w - dot(q1.xyz, q2.xyz)
//  );
// }
 


mat3 rotateY(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition(){

    vec4 quat = rotation;

    vec3 pos = position;

    return applyQuat ( quat, ( pos * scale )) + offset;

}

void main(){

    vColor = icolor;

    vOpacity = aOpacity;

    vUv   = atlas.xy + atlas.zw * uv;
    
    vUv.y = 1.0 - vUv.y;
    
    vec3 position = position;

    position.x *= aspectRatioDisplay;

    position.y *= -1.0;

    vec3 transformed =   getPosition();

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

    gl_Position = projectionMatrix * mvPosition;

    vEye = mvPosition.xyz;

    #include <worldpos_vertex>

    #include <fog_vertex>
}`,l=`
varying vec2 vUv;

uniform sampler2D tInput;

varying vec3 vEye;

varying float vOpacity;

#define FADE_DISTANCE_MIN  30.0
#define FADE_DISTANCE_MAX  100.0

#include <fog_pars_fragment>

varying vec3 vColor;


void main(){

    gl_FragColor = texture2D( tInput, vUv );

    gl_FragColor.rgb = vColor;

    gl_FragColor.a *= vOpacity;

    if( gl_FragColor.a < 0.1 ) {

        discard;
    }
    
    // float distToCamera = smoothstep(FADE_DISTANCE_MIN ,FADE_DISTANCE_MAX, -vEye.z);

    // gl_FragColor.a = gl_FragColor.a * distToCamera;

    #include <fog_fragment>

   #include <colorspace_fragment>

}`;class c extends o.ShaderMaterial{constructor(e={}){var t={};e.billboard?t.vertexShader=n:t.vertexShader=r,t.fragmentShader=l,t.uniforms={tInput:{value:e.texture}},t.uniforms=Object.assign(t.uniforms,o.UniformsLib.fog),t.transparent=!0,t.side=2,t.depthWrite=!1,t.depthTest=!0,t.fog=!0,super(t)}}var u=e.i(55815),h=e.i(41671),d=e.i(48866),p=e.i(19972),m=e.i(25206),f=e.i(67217);let v="key_command";class g{constructor(e,t,i){this.interactionDistance=t.distance,this.distanceTarget=t.distanceTarget,this._currentAtlas=v,this._mouse=new s.Vector2,this._raycaster=new s.Raycaster,this.mesh=e,this.instance=e.add(t),this.visible=!1,this.json=i,this.key=t.key,this.callback=null,this.enterCallback=null,this.exitCallback=null,this.active=!0,this.frames=this.processFrames(this.json.frames),this.maxW=this.json.meta.size.w,this.maxH=this.json.meta.size.h,t.atlas?this.atlas=t.atlas:this.atlas=v,this.instance.opacity=t.opacity||1,t?.manualUpdate||this.addEvents(),f.IS_MOBILE&&(this._mobileRaycastMesh=new s.Mesh(new s.BoxGeometry(2,2,2),new s.MeshBasicMaterial({color:0xff0000,transparent:!0,side:2})),this._mobileRaycastMesh.visible=!1)}set distanceTarget(e){null==e&&(e=d.default.current.position),this._distanceTarget=e}get distanceTarget(){return this._distanceTarget}set atlas(e){null==this.frames[e]&&(f.IS_MOBILE?e="tap-outline":console.error("atlas not found",e)),this._currentAtlas=e;let t=this.frames[e].frame,i=this.frames[e].sourceSize.w/this.frames[e].sourceSize.h;this.aspectRatioDisplay=i,this.uvsOffset={x:t.x/this.maxW,y:t.y/this.maxH},this.uvMultiply={x:t.w/this.maxW,y:t.h/this.maxH},this.instance.atlas={x:this.uvsOffset.x,y:this.uvsOffset.y,z:this.uvMultiply.x,w:this.uvMultiply.y}}set aspectRatioDisplay(e){this.instance.aspectRatioDisplay=e}get aspectRatioDisplay(){return this.instance.aspectRatioDisplay}get atlas(){return this._currentAtlas}attachTo(e,t){this.source=e,this.instance.attachTo(e,t),this._mobileRaycastMesh&&e.add(this._mobileRaycastMesh)}processFrames(e){let t=0,i={};for(;t<e.length;){let a=e[t];i[a.filename.replace(".png","")]=a,t++}return i}_pos=new s.Vector3;update(){let e=this.source??this.instance;this._pos.copy(e.positionWorld??e.position).distanceTo(this.distanceTarget)<this.interactionDistance&&!0==this.active?e.visible=!0:e.visible=!1,!0==e.visible&&null!=this.callback?this.addKeyEvents():this.removeKeyEvents()}onClick(e){this._mouse.x=e.rawEvent.clientX/f.CANVAS.clientWidth*2-1,this._mouse.y=-(2*(e.rawEvent.clientY/f.CANVAS.clientHeight))+1,this._raycaster.setFromCamera(this._mouse,d.default.current),this._raycaster.intersectObject(this._mobileRaycastMesh,!0).length>0&&this.runCallback(this.callback)}runCallback(e){try{e()}catch(e){console.error(e)}}onKey(e){if(Array.isArray(this.key)){-1!=this.key.indexOf(e.code)&&this.callback();return}e.code==this.key&&this.runCallback(this.callback)}dispose(){this.removeEvents(),this.removeKeyEvents(),this.mesh.remove(this.instance),this._mobileRaycastMesh&&(this._mobileRaycastMesh.parent.remove(this._mobileRaycastMesh),this._mobileRaycastMesh.geometry.dispose(),this._mobileRaycastMesh.material.dispose(),this._mobileRaycastMesh=null),this._mouse=null,this._raycaster=null}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this),p.default.on(m.EngineEvents.UPDATE,this.updateEvent))}removeEvents(){this.updateEvent&&(p.default.off(m.EngineEvents.UPDATE,this.updateEvent),this.updateEvent=null)}addKeyEvents(){null==this.keyEvent&&(f.IS_MOBILE?(this.keyEvent=this.onClick.bind(this),p.default.on(m.EngineEvents.CLICK,this.keyEvent)):(this.keyEvent=this.onKey.bind(this),p.default.on(m.EngineEvents.KEY_DOWN,this.keyEvent)),this.enterCallback&&this.runCallback(this.enterCallback))}removeKeyEvents(){null!=this.keyEvent&&(p.default.off(m.EngineEvents.KEY_DOWN,this.keyEvent),p.default.off(m.EngineEvents.CLICK,this.keyEvent),this.keyEvent=null,this.exitCallback&&this.runCallback(this.exitCallback))}set active(e){this._active=e}get active(){return this._active}set opacity(e){this.instance.opacity=e}get opacity(){return this.instance.opacity}set color(e){this.instance.setColor(e)}get color(){return this.instance.color}}var y=e.i(12110),b=e.i(5814);e.i(34493);var x=e.i(26515);class w{static get name(){return"AspectPlugin"}constructor(){this.attributes={aspectRatioDisplay:{name:"aspectRatioDisplay",array:[],length:1,defaultValue:1}}}}class S{static _instance=null;static get instance(){return null==this._instance&&(this._instance=new S),this._instance}constructor(){this.isInit=!1,this._init=!1,this.mesh=null,this.meshes={},this.instances=[]}async preload(){let e={name:"SPRITE_UI_TEXTURE",url:f.IS_MOBILE?b.Assets.sprites.mobileuikeys:b.Assets.sprites.uikeys};await a.default.loadTextures([e]),f.IS_MOBILE?this.json=await (await x.AssetResolver.fetch(b.Assets.sprites.mobileuikeysJSON,{type:"other"})).json():this.json=await (await x.AssetResolver.fetch(b.Assets.sprites.uikeysJSON,{type:"other"})).json()}async get(e,t={}){if(this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(),await this.initialisation),null==this.meshes["useBillBoard"+t.billboard]){let i=new s.PlaneGeometry(2,2);i.deleteAttribute("normal");let o=new w;this.meshes["useBillBoard"+t.billboard]=new u.default(new h.default(i,{scale:!0,opacity:!0,rotation:!t.billboard,atlas:!0,color:!0,boundingSphere:i.boundingSphere,transparencySorting:!0,plugins:[o],name:"interaction_geometry"}),new c({billboard:t.billboard,texture:a.default.SPRITE_UI_TEXTURE}),{visibleOnOcclusion:!1,type:"INTERACTION"}),e.add(this.meshes["useBillBoard"+t.billboard])}let i=new g(this.meshes["useBillBoard"+t.billboard],t,this.json);return this.instances.push(i),i}dispose(){let e=0;for(;e<this.instances.length;)this.instances[e].dispose(),e++;this.mesh&&((0,y.DisposePipelinesMeshes)(this.mesh,!0),this.mesh.dispose(),this.mesh=null,this.instances=null)}buildCollisionMesh=()=>{null==this._material&&(this._material=new s.MeshBasicMaterial({color:0xff0000,wireframe:!0}));let e=new s.Mesh(new s.BoxGeometry(2,2),this._material);return e.visible=!0,e.updateMatrixWorld(),this._collisionMesh=e,e}}class C extends t.DefaultComponentFactory{Type=i.InteractionComponent;static info={type:"interaction",title:"Interaction",image:"/components/model.png"};static{const e={kit:"cyber",type:"interaction",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},opacity:1,scale:{x:.5,y:.5,z:.5},atlas:f.IS_MOBILE?"tap-outline":"keyboard_e",distanceTarget:null,distance:10,key:"KeyE",billboard:!0};this.setDataConfig({defaultData:e})}interactionFactory=null;async init(e){return this.interactionFactory=S.instance,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.InteractionComponent({space:this.space,container:this.container,info:this.info,data:e,interactionFactory:this.interactionFactory});return await t.onInit(),t}dispose(){super.dispose(),this.interactionFactory.dispose(),this.interactionFactory=null}}e.s(["InteractionComponentFactory",()=>C],34254)},79300,e=>{"use strict";var t=e.i(55140),i=e.i(31664),a=e.i(5142);class s extends t.DefaultComponentFactory{Type=i.InstancedMeshComponent;instancedMeshFactory=null;static info={type:"instancedmesh",title:"instancedmesh",image:"/components/model.png"};static{this.setDataConfig({defaultData:{kit:"cyber",type:"instancedmesh",name:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},scale:{x:1,y:1,z:1},useFrustumCulling:!0,useSorting:!0}})}async init(e){return this.instancedMeshFactory=new a.InstancedMeshFactory,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new i.InstancedMeshComponent({space:this.space,container:this.container,info:this.info,data:e,instancedMeshFactory:this.instancedMeshFactory});return await t.onInit(),t}dispose(){super.dispose()}}e.s(["InstancedMeshComponentFactory",()=>s])},77300,e=>{"use strict";var t=e.i(55140),i=e.i(24114),a=e.i(67217),s=e.i(53284),o=e.i(19972),n=e.i(25206),r=e.i(65334),l=e.i(51710),c=e.i(87918),u=e.i(19396);class h extends u.LineSegmentsGeometry{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,i=new Float32Array(2*t);for(let a=0;a<t;a+=3)i[2*a]=e[a],i[2*a+1]=e[a+1],i[2*a+2]=e[a+2],i[2*a+3]=e[a+3],i[2*a+4]=e[a+4],i[2*a+5]=e[a+5];return super.setPositions(i),this}setColors(e){let t=e.length-3,i=new Float32Array(2*t);for(let a=0;a<t;a+=3)i[2*a]=e[a],i[2*a+1]=e[a+1],i[2*a+2]=e[a+2],i[2*a+3]=e[a+3],i[2*a+4]=e[a+4],i[2*a+5]=e[a+5];return super.setColors(i),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}var d=e.i(95137);class p extends c.LineSegments2{constructor(e=new h,t=new d.LineMaterial({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}var m=e.i(89782);let f=new m.LineMaterial2({color:0}),v=new m.LineMaterial2({color:65280});new m.LineMaterial2({color:255});let g=Object.assign({},l.DEFAULT_STATE);class y extends p{constructor(e,t,i={}){let a=Object.assign({},l.DEFAULT_PIPELINE_OPTIONS);a=Object.assign(a,i),super(e,t),this.isPipeLineMesh=!0,this.useLighting=!1,this._material=t,this.pipeLineSwitch=!1,this.pipelineOptions=a,this.emitter=new s.default({scope:"engine"});var o=this.pipelineOptions.occlusionMaterial||t.occlusionMaterial;o?o!=t&&(null==o.defines&&(o.defines={}),null!=t.defines&&(o.defines=JSON.parse(JSON.stringify(o.defines)),o.defines=Object.assign(o.defines,t.defines)),o.defines.OCCLUSION=""):o=t;var n=this.pipelineOptions.mirrorMaterial||t.mirrorMaterial;n?n!=t&&(n.defines=Object.assign({},t.defines),n.defines.MIRROR=""):n=t,this.diffuseMaterials={material:t,occlusionMaterial:o,mirrorMaterial:n};const c=this.pipelineOptions.lightingMaterial||t;if(c!=t){this.useLighting=!0;var u=this.pipelineOptions.lightingOcclusionMaterial||c.occlusionMaterial||this.pipelineOptions.occlusionMaterial;u?u!=c&&(null==u.defines&&(u.defines={}),null!=c.defines&&(u.defines=JSON.parse(JSON.stringify(u.defines)),u.defines=Object.assign(u.defines,c.defines)),u.defines.OCCLUSION=""):u=c;var h=this.pipelineOptions.lightingMirrorMaterial||c.mirrorMaterial;h?h!=c&&(h.defines=Object.assign({},c.defines),h.defines.MIRROR=""):h=c,this.lightingMaterials={material:c,occlusionMaterial:u,mirrorMaterial:h}}this._addEvents(),this.material=t,this._mirrorPreviousVisibility=null,this._diffusePreviousVisibility=null,this._occlusionPreviousVisibility=null,this.currentMode=this.diffuseMaterials,this.useLighting&&!0===r.CURRENT_LIGHTING_STATE&&this._onLighting(!0)}overrideOcclusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e,this.lightingMaterials&&(this.lightingMaterials.occlusionMaterial=e)}set material(e){this._material=e,!1==this.pipeLineSwitch&&this.currentMode&&(this.currentMode.material=e)}get material(){return this._material}set diffuseMaterial(e){this.diffuseMaterials.material=e,this.material=e}get diffuseMaterial(){return this.diffuseMaterials.material}set mirrorMaterial(e){this.diffuseMaterials.mirrorMaterial=e}get mirrorMaterial(){return this.diffuseMaterials.mirrorMaterial}set occlusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e}get occlusionMaterial(){return this.diffuseMaterials.occlusionMaterial}clone(){return this}_onOcclusion(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnOcclusion&&(!0==e?(this._occlusionPreviousVisibility=this.visible,this.visible=!1):this.visible=this._occlusionPreviousVisibility||this.visible),!1==this.pipelineOptions.visibleOnDiffuse&&(!0==e?(this._diffusePreviousVisibility=this.visible,this.visible=!0==this._diffusePreviousVisibility||this.visible):(this._diffusePreviousVisibility=this.visible,this.visible=!1)),this.material=e?this.currentMode.occlusionMaterial?this.currentMode.occlusionMaterial:f:this.currentMode.material,!0==e&&null!=this.pipelineOptions.overrideOcclusionMaterial&&(this.material=this.pipelineOptions.overrideOcclusionMaterial),g.occlusion=e)}_onMirror(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!1):this.visible=this._mirrorPreviousVisibility),!0==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!0):(this.visible=null!=this._mirrorPreviousVisibility?this._mirrorPreviousVisibility:this.visible,this._mirrorPreviousVisibility=null)),this.material=e?this.currentMode.mirrorMaterial?this.currentMode.mirrorMaterial:v:this.currentMode.material,g.mirror=e)}_onLighting(e){this.currentMode=e?this.lightingMaterials:this.diffuseMaterials,g.lighting=e,this._onMirror(g.mirror),this._onOcclusion(g.occlusion),g.mirror||g.occlusion||(this._material=this.currentMode.material)}_addEvents(){null==this.occlusionEvent&&(this.occlusionEvent=this._onOcclusion.bind(this),o.default.on(n.EngineEvents.OCCLUSION,this.occlusionEvent)),null==this.mirrorEvent&&(this.mirrorEvent=this._onMirror.bind(this),o.default.on(n.EngineEvents.MIRROR,this.mirrorEvent)),this.useLighting&&null==this.lightingEvent&&(this.lightingEvent=this._onLighting.bind(this),o.default.on(n.EngineEvents.LIGHTING,this.lightingEvent))}_removeEvents(){this.occlusionEvent&&o.default.off(n.EngineEvents.OCCLUSION,this.occlusionEvent),this.occlusionEvent&&o.default.off(n.EngineEvents.MIRROR,this.mirrorEvent),this.lightingEvent&&o.default.off(n.EngineEvents.LIGHTING,this.lightingEvent)}destroy(){this.emitter.removeAllListeners(),this._removeEvents()}dispose(){this.destroy()}raycast(e,t){let i=this.material.linewidth;this.material.linewidth=Math.max(this.pipelineOptions.raycastLineWidth,i),super.raycast(e,t),this.material.linewidth=i}}var b=e.i(62221);let x=new i.BoxGeometry(2,2,2),w=new i.Vector3,S=new i.Quaternion,C=new i.MeshBasicMaterial({color:0xff0000,transparent:!0,depthTest:!1,depthWrite:!1});class _ extends i.Group{constructor(e={}){super(),this._color=e.color;let t=e.points;if(null==t){t=[];let e=0;for(;e<4;)0==e?t.push(0,0,0):t.push(5*e,0,5*Math.random()),e++}if(this.definition=e.definition||250,this._closed=e.closed||!1,this.dataPositions=this.dataPointToVector3(t),this.closed=e.closed||!1,this.sectorHelpers=[],a.IS_EDIT_MODE||!0==e.display){let t=new h;const i=new m.LineMaterial2({color:this._color,linewidth:e.lineWidth,opacity:e.opacity,side:2,fog:!0,transparent:!0}),s=new m.LineMaterial2({color:0,linewidth:e.lineWidth,opacity:e.opacity,side:2,fog:!0,transparent:!0});this.meshLine=new y(t,i,{visibleOnOcclusion:!0,occlusionMaterial:s,visibleOnMirror:!1,raycastLineWidth:20}),a.IS_EDIT_MODE&&(this.meshLine.layers.disableAll(),this.meshLine.layers.enable(a.CAMERA_LAYERS.EDITOR)),this.add(this.meshLine)}this.visible=a.IS_EDIT_MODE}syncPoints(e){this.dataPositions=this.dataPointToVector3(e),this.updateCurve(),this.updateLines(),this.sectorHelpers.length>0&&(this.removeSectors(),this.displaySectors())}dataPointToVector3(e){let t=[],a=0;for(;a<e.length;)t.push(new i.Vector3(e[a],e[a+1],e[a+2])),a+=3;return t}getDataPoints(){let e=[];return this.dataPositions.forEach(t=>{e.push(t.x,t.y,t.z)}),e}getBakedPointAt(e){let t=Math.min(Math.max(e,0),1),i=this.spacedPoints[Math.floor(t*(this.spacedPoints.length-1))].clone();return i.applyMatrix4(this.matrixWorld),i}getPointAt(e){var t=this.curve.getPointAt(e).clone();return t.applyMatrix4(this.matrixWorld),t}getUtoTmapping(e){return this.curve.getUtoTmapping(e)}getPoint(e){return this.curve.getPoint(e).clone().applyMatrix4(this.matrixWorld)}getPointAtIndex(e){return this.dataPositions[e].clone().applyMatrix4(this.matrixWorld)}setPointAtIndex(e,t){this.dataPositions[e].copy(t),this.updateCurve(),this.updateLines()}updateCurve(){this.curve=new i.CatmullRomCurve3(this.dataPositions,this.closed,"chordal"),this.curve.arcLengthDivisions=this.definition,this.curve.updateArcLengths(),this.spacedPoints=this.curve.getSpacedPoints(this.definition)}updateLines(){if(null!=this.meshLine){let e=new h,t=new Float32Array(3*this.spacedPoints.length);this.spacedPoints.forEach((e,i)=>{null!=e.x?(t[3*i]=e.x,t[3*i+1]=e.y,t[3*i+2]=e.z):(t[3*i]=e[0],t[3*i+1]=e[1],t[3*i+2]=e[2])}),e.setPositions(t),this.meshLine.geometry.dispose(),this.meshLine.geometry=e}}displaySectors(){let e=0;for(;e<this.dataPositions.length;)this.showSector(this.dataPositions[e]),e++}showSector(e){C.depthTest=!0!=a.IS_EDIT_MODE;let t=new b.default(x,C.clone(),{visibleOnMirror:!1,visibleOnOcclusion:!0,occlusionMaterial:new i.MeshBasicMaterial({color:0})});t.onBeforeRender=(e,i,a,s,o,n)=>{w.setFromMatrixPosition(t.matrixWorld),t.matrixWorld.compose(w,S,t.scale)},this.sectorHelpers.push(t),t.renderOrder=1e9,t.position.copy(e),!0==a.IS_EDIT_MODE&&(t.layers.disableAll(),t.layers.enable(a.CAMERA_LAYERS.EDITOR)),this.add(t)}updateFromSectors(){this.dataPositions=this.sectorHelpers.map(e=>e.position.clone()),this.updateCurve(),this.updateLines()}addPointAtIndex(e){let t=this.dataPositions[e].clone();t.x+=3,t.y+=3,this.dataPositions.splice(e+1,0,t),0!=this.sectorHelpers.length&&this.sectorHelpers.length!=this.dataPositions.length&&this.showSector(t),this.updateCurve(),this.updateLines()}addPoint(e){null==e&&(e=this.dataPositions[this.dataPositions.length-1].clone(),e.x+=3,e.y+=3),this.dataPositions.push(e),0!=this.sectorHelpers.length&&this.sectorHelpers.length!=this.dataPositions.length&&this.showSector(e),this.updateCurve(),this.updateLines()}deletePointAtIndex(e){null!=this.dataPositions[e]&&this.dataPositions.length>4&&(this.dataPositions.splice(e,1),this.updateCurve(),this.updateLines())}deletePoint(e){if(this.dataPositions.length<=4)return;let t=this.sectorHelpers.indexOf(e);-1!=t&&(this.dataPositions.splice(t,1),this.remove(this.sectorHelpers[t]),this.sectorHelpers.splice(t,1),this.updateCurve(),this.updateLines())}getPoints(){return this.dataPositions}getSectors(){return this.sectorHelpers}removeSectors(){let e=0;for(;e<this.sectorHelpers.length;)this.remove(this.sectorHelpers[e]),e++;this.sectorHelpers=[]}set color(e){this.meshLine&&(this._color=e,this.meshLine.material.color.set(e))}get color(){return this.meshLine.material.color}set closed(e){this._closed=e,this.curve&&(this.curve.closed=e,this.updateCurve(),this.updateLines())}get closed(){return this._closed}set smoothness(e){e!=this.definition&&(this.definition=e,this.updateCurve(),this.updateLines())}get smoothness(){return this.definition}set lineWidth(e){this.meshLine&&(this.meshLine.material.linewidth=e)}get lineWidth(){return this.meshLine?.material?.linewidth||0}set opacity(e){this.meshLine&&(this.meshLine.material.opacity=e,this.meshLine.diffuseMaterials.occlusionMaterial.opacity=e,this.meshLine.lightingMaterials?.occlusionMaterial&&(this.meshLine.lightingMaterials.occlusionMaterial.opacity=e),this.meshLine.visible=e>.01),this.sectorHelpers.forEach(t=>{t.material.opacity=e,t?.lightingMaterials?.occlusionMaterial&&(t.lightingMaterials.occlusionMaterial.opacity=e),t.visible=e>.01})}get opacity(){return this.meshLine?.material?.opacity||0}destroy(){this.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.dispose())})}}class M{constructor(){this.instances=[]}get(e,t){return new _(t)}disposeAll(){}}var E=e.i(6154);class T extends t.DefaultComponentFactory{Type=E.SplineComponent;static info={type:"spline",title:"Spline",image:"https://cyber.mypinata.cloud/ipfs/QmNd22NR8SKyVnEcsbNeiWArj8hA3r9sTtxcmVp8EF1HSE?filename=spline.png",description:"Series of points forming a smooth path for cameras, objects, and avatars",tipNeeded:!0,draggable:!0,transform:!0,studioTab:"worldSettings"};static{this.setDataConfig({defaultData:{id:"",kit:"cyber",type:"spline",name:"",url:"",mime_type:"",position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0},color:"#ffffff",smoothness:1e3,points:[0,0,0,3,0,3,-3,-3,6,3,3,9],closed:!1,preset:null,lineWidth:3,opacity:1,display:!1,followerCount:1,followerOffsetVariation:{x:0,y:0,z:0},followerSpeed:1,followerSpeedVariation:0,followerRotation:0}})}splineFactory=null;async init(e){return this.splineFactory=new M,super.init(e)}async createInstance(e){if(null==this.Type)throw Error("Type not set for default component factory "+this.info.type);let t=new E.SplineComponent({space:this.space,container:this.container,info:this.info,data:e,splineFactory:this.splineFactory});return await t.onInit(),t}dispose(){super.dispose(),this.splineFactory.disposeAll(),this.splineFactory=null}}e.s(["SplineComponentFactory",()=>T],77300)},71574,e=>e.a(async(t,i)=>{try{var a=e.i(24776),s=e.i(28319),o=e.i(53011),n=e.i(18599),r=e.i(26311),l=e.i(27817),c=e.i(8775),u=e.i(72841),h=e.i(3674),d=e.i(96310),p=e.i(69937),m=e.i(2845),f=e.i(57654),v=e.i(70413),g=e.i(93275),y=e.i(77056),b=e.i(13176),x=e.i(33627),w=e.i(86075),S=e.i(93739),C=e.i(1567),_=e.i(72495),M=e.i(83136),E=e.i(95112),T=e.i(10411),D=e.i(59998),P=e.i(64275),F=e.i(73975),I=e.i(15494),A=e.i(1318),R=e.i(53590),O=e.i(945),z=e.i(47254),k=e.i(70765),L=e.i(34254),U=e.i(79300),V=e.i(77300),N=t([o,w,S,T,I,R]);[o,w,S,T,I,R]=N.then?(await N)():N;let B=[a.AvatarComponentFactory,s.MeshComponentFactory,o.ModelComponentFactory,n.TerrainComponentFactory,r.DestinationComponentFactory,l.GroupComponentFactory,c.NavmeshComponentFactory,u.ObjectComponentFactory,k.AudioComponentFactory,L.InteractionComponentFactory,U.InstancedMeshComponentFactory,V.SplineComponentFactory,h.BackgroundComponentFactory,d.LightingComponentFactory,p.WaterComponentFactory,m.FogComponentFactory,f.PostProComponentFactory,v.ReflectorComponentFactory,g.RainComponentFactory,y.EnvmapComponentFactory,b.VRMAnimsComponentFactory,x.TextComponentFactory,w.ImageComponentFactory,S.VideoComponentFactory,C.WaveComponentFactory,_.CloudComponentFactory,M.GodrayComponentFactory,E.BirdComponentFactory,T.GrassComponentFactory,D.DustComponentFactory,P.ImpactComponentFactory,F.DialogComponentFactory,I.CameraComponentFactory,A.BatchComponentFactory,R.IframeComponentFactory,O.ParticlesComponentFactory,z.QuarksComponentFactory];e.s(["components",0,B]),i()}catch(e){i(e)}},!1)]);