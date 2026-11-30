(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,40838,e=>{"use strict";var t=e.i(24114),i=e.i(67217);class s extends t.Scene{constructor(){super(),i.DEBUG&&(globalThis.scene=this),this.matrixAutoUpdate=!1}setState(){return Promise.resolve()}}let a=new s;e.s(["default",0,a])},43076,e=>{"use strict";e.s(["default",0,function(e,t,i){return e*(1-i)+t*i}])},48866,e=>{"use strict";var t=e.i(24114),i=e.i(19972),s=e.i(25206),a=e.i(40838),r=e.i(67217),o=e.i(43076),n=e.i(68156),l=1;let h=new t.Vector3(0,2.8,10),d=new t.Vector3(0,2.8,0),c=new t.PerspectiveCamera(65,1,.5,3e3);c.layers.enableAll();let u=new class{_current=null;_frustum;_projScreenMatrix;constructor(){this._frustum=new t.Frustum,this._projScreenMatrix=new t.Matrix4,this._addEvents(),this.current=c,globalThis.$cam=this}reset(){this.current=c,c instanceof t.PerspectiveCamera&&(c.fov=65,c.near=.5,c.far=3e3,c.aspect=1,c.position.copy(h),c.lookAt(d),c.updateProjectionMatrix())}_addEvents(){i.default.on(s.EngineEvents.LATE_UPDATE,this._update),i.default.on(s.EngineEvents.RESIZE,this._resize)}_resize=(e,i)=>{this.current instanceof t.PerspectiveCamera&&(this.current.fov=(l=(0,n.default)(.5,1,r.VIEW.w/r.VIEW.h),(0,o.default)(90,65,l)),this.current.aspect=e/i,this.current.updateProjectionMatrix())};_update=()=>{this._projScreenMatrix.multiplyMatrices(this._current.projectionMatrix,this._current.matrixWorldInverse),this._frustum.setFromProjectionMatrix(this._projScreenMatrix)};isInFrustum(e){return this._frustum.intersectsObject(e)}set current(e){this._current&&this._current.parent===a.default&&a.default.remove(this._current),this._current=e,e&&!e.parent&&a.default.add(e),this._update()}get current(){return this._current}};e.s(["default",0,u],48866)},34493,12208,e=>{"use strict";var t=e.i(26515),i=e.i(24114);function s(){i.DefaultLoadingManager.setURLModifier(e=>e.startsWith("http://")||e.startsWith("https://")||e.startsWith("blob:")||e.startsWith("data:")?e:t.AssetResolver.resolve(e,{type:"other"}))}function a(e){let s=new i.LoadingManager;return s.setURLModifier(i=>i.startsWith("http://")||i.startsWith("https://")||i.startsWith("blob:")||i.startsWith("data:")?i:t.AssetResolver.resolve(i,{type:e})),s}e.s(["configureDefaultLoadingManager",()=>s,"createTypedLoadingManager",()=>a],12208),e.s([],34493)},47465,e=>{"use strict";e.i(34493);var t=e.i(26515);async function i(e){return(await t.AssetResolver.fetch(e,{type:"other"})).json()}e.s(["Subsystems",0,{gltf:null,textures:null,envmap:null,renderer:null},"loadJson",()=>i])},46309,e=>{"use strict";let t=0;e.s(["getFrame",0,()=>t,"incrementFrame",0,()=>++t])},65334,e=>{"use strict";var t=e.i(19972),i=e.i(25206),s=null;function a(e){e!=s&&(s=e,t.default.emit(i.EngineEvents.LIGHTING,s))}e.s(["CURRENT_LIGHTING_STATE",()=>s,"SET_LIGHTING_STATE",()=>a])},46965,e=>{"use strict";var t=e.i(24114),i=e.i(53284);class s extends t.Group{$emitter=new i.default({scope:"engine",parent:this});constructor(){super()}hasListeners(e){return this.$emitter.hasListeners(e)}on(e,t){this.$emitter.on(e,t)}once(e,t){this.$emitter.once(e,t)}off(e,t){this.$emitter.off(e,t)}emit(e,...t){this.$emitter.emit(e,...t)}_emitError(e,t){this.$emitter._emitError({...this.$emitter._getErrPayload(e),...t})}}e.s(["default",()=>s])},93483,e=>{"use strict";var t,i=e.i(46965),s=e.i(24114),a=e.i(19972),r=e.i(25206),o=e.i(67217),n=e.i(54465),l=e.i(46309);class h{opts;_frame;_inFrustrum;constructor(e){this.opts=e,this._frame=-1,this._inFrustrum=!1,this._onPreUpdate=()=>{let e=this._inFrustrum;this._inFrustrum=this._frame===(0,l.getFrame)(),e&&!this._inFrustrum?this.opts.component.emit(this.opts.component.EVENTS.VIEW_EXIT):!e&&this._inFrustrum&&this.opts.component.emit(this.opts.component.EVENTS.VIEW_ENTER)};const t=e.mesh.onBeforeRender;a.default.on(r.EngineEvents.UPDATE,this._onPreUpdate),e.mesh.onBeforeRender=(e,...i)=>{t?.(e,...i),this._frame=(0,l.getFrame)()},e.component.on(e.component.EVENTS.DISPOSED,()=>{this.dispose()})}_onPreUpdate;dispose(){a.default.off(r.EngineEvents.UPDATE,this._onPreUpdate)}}let d={COLLISION_ENTER:"COLLISION_ENTER",COLLISION_STAY:"COLLISION_STAY",COLLISION_EXIT:"COLLISION_EXIT",SENSOR_ENTER:"SENSOR_ENTER",SENSOR_STAY:"SENSOR_STAY",SENSOR_EXIT:"SENSOR_EXIT"},c={CHILD_ADDED:"CHILD_ADDED",CHILD_REMOVED:"CHILD_REMOVED",CHILDREN_LOADED:"CHILDREN_LOADED",MATRIX_CHANGED:"MATRIX_CHANGED",READY:"READY",ATTACHED:"ATTACHED",DISPOSED:"DISPOSED",VIEW_ENTER:"VIEW_ENTER",VIEW_EXIT:"VIEW_EXIT",...d},u=new s.Matrix4,p=Symbol("@oo/options"),f={position:!0,rotation:!0,scale:!0};class m extends i.default{opts;EVENTS;isComponent;collider;rigidBody;geometry;material;[t=p];space;container;info;wasDisposed;get _componentFactory(){return this.space.registry.componentTypes[this.opts.data.type]}_data;_currentData;_dataListeners;_listenersPaused;_dataConfig;_changeCallbacks;_changeCallbackKeys;_isLoading;constructor(e){super(),this.opts=e,this.EVENTS=c,this.isComponent=!0,this.collider=null,this.rigidBody=null,this[t]={persistent:!1,createdOnInit:!1},this._dataListeners=[],this._listenersPaused=!1,this._changeCallbacks={},this._changeCallbackKeys=null,this._isLoading=!0,this._valuePathSet=null,this._dataChangeScheduled=!1,this._isProgress=!1,this._dataChangeListener=()=>{this._dataChangeScheduled||(this._dataChangeScheduled=!0,a.default.once(r.EngineEvents.UPDATE,this._onDataChange))},this._onDataChange=()=>{try{if(this.wasDisposed)return;this._dataChangeScheduled=!1;let e={isProgress:this._isProgress,prev:this._currentData};e.prev.script!==this.data.script&&(this.container._updateComponentScriptId(this,this.data.script?.identifier,e.prev.script?.identifier),this.container._updateComponentTag(this,this.data.script?.tag,e.prev.script?.tag)),this._updateTransform(e),null==this._changeCallbackKeys&&(this._changeCallbackKeys=Object.keys(this._changeCallbacks));for(let t=0;t<this._changeCallbackKeys.length;t++){let i=this._changeCallbackKeys[t],s=this._changeCallbacks[i];s&&this.data[i]!==this._currentData[i]&&s.call(this,this.data[i],e)}this.onDataChange(e),this.emit("data",{data:this.data,prev:this._currentData}),this._currentData={...this.data}}finally{this._isProgress=!1}},this._prevMatrix=new s.Matrix4,this._needsDecompose=!0,this._worldPos=new s.Vector3,this._worldQuat=new s.Quaternion,this._worldSc=new s.Vector3(1,1,1),this._worldRot=new s.Euler,this._needsInv=!0,this._matWorldInv=new s.Matrix4,this._worldQuatInv=new s.Quaternion,this.#e=null,this._componentBBox=new s.Box3,this._componentDimensions=new s.Vector3,e&&(this.space=e.space,this.container=e.container,this.$emitter._aOpts.data=e.data,this._initData(e.data),this.info=e.info,this.name=this.data.name||this.data.id)}_initData(e){this._dataConfig=this._componentFactory.dataConfig,this._data=e,this._currentData={...this._data},this._dataListeners.push(this._dataChangeListener)}_frustumChecker;enableFrustumCheck(e){this._frustumChecker&&this.disableFrustumCheck(),this._frustumChecker=new h({component:this,mesh:e??this.getCollisionMesh()})}disableFrustumCheck(){this._frustumChecker?.dispose(),this._frustumChecker=null}onViewEnter(e){return this.on(c.VIEW_ENTER,e)}onViewExit(e){return this.on(c.VIEW_EXIT,e)}get isInView(){return this._frustumChecker?._inFrustrum}get data(){return this._data}_applyData(e){this._data=e,this._notifyDataListeners()}async onInit(){if(this.info.transform&&(this._updateTransform(null),this.updateMatrixWorld(!0)),o.IS_EDIT_MODE?await this.init():await (0,n.withTimeout)(this.init(),this.info.initTimeout||n.LOAD_TIMEOUT),!this.wasDisposed){this._currentData={...this.data};try{this.container.loaded.then(()=>{this.wasDisposed||(this.emit(c.READY),this._onReady())})}catch(e){}}}async _onReady(){}_onDispose(){this.wasDisposed||(this.wasDisposed=!0,this.emit(this.EVENTS.DISPOSED),this.dispose(),this._dataListeners=[],this.space=null,this.container=null,this.opts=null)}setData(e,t=!0){let i=this._getValuePathSet();for(let t of Object.keys(e)){let s=e[t];null!=s&&"object"==typeof s&&!Array.isArray(s)&&i[t]?this._data[t]={...this._data[t],...s}:this._data[t]=s}t&&this._notifyDataListeners()}_valuePathSet;_getValuePathSet(){if(null==this._valuePathSet){this._valuePathSet={position:!0,rotation:!0,scale:!0,"collider.translationLock":!0,"collider.rotationLock":!0};let e=this._dataConfig?.valuePaths;if(e)for(let t of e)this._valuePathSet[t]=!0}return this._valuePathSet}_notifyDataListeners(){if(!this._listenersPaused)for(let e=0;e<this._dataListeners.length;e++)this._dataListeners[e]()}_assignXYZ(e,t){let i=this._data[e];if(null==t||null==i)return null;let s={};return null!=t.x&&null!=i.x&&(s.x=t.x),null!=t.y&&null!=i.y&&(s.y=t.y),null!=t.z&&null!=i.z&&(s.z=t.z),this._data[e]={...this._data[e],...s},this._notifyDataListeners(),s}getTransformData(){let e=this.data,t={};return e.position&&(t.position={...e.position}),e.rotation&&(t.rotation={...e.rotation}),e.scale&&(t.scale={...e.scale}),t}syncWithTransform(e=!1){this._isProgress=!0;try{this._listenersPaused=!0,this._assignXYZ("position",this.position),this._assignXYZ("rotation",this.rotation),this._assignXYZ("scale",this.scale)}finally{this._listenersPaused=!1,this._notifyDataListeners()}}_updateTransform(e,t=this.info.transform??f){if(!1===t)return;let i=this.data,s=e?.prev;if(!0===t&&(t=f),t?.position&&s?.position!==i.position&&this.position.copy(i.position),t?.rotation&&s?.rotation!==i.rotation){let e=i.rotation;this.rotation.set(e.x,e.y,e.z)}t?.scale&&s?.scale!==i.scale&&this.scale.copy(i.scale)}async init(){}onDataChange(e){}_dataChangeScheduled;_isProgress;_dataChangeListener;_onDataChange;add(e){return super.add(e),e instanceof m&&(this.emit(c.CHILD_ADDED,e),!1==this._isLoading&&e.isPersistent&&this._emitChildrenLoaded(),e.emit(c.ATTACHED)),this}_emitChildrenLoaded(){this.emit(c.CHILDREN_LOADED,this.childComponents.filter(e=>e.isPersistent))}remove(e){return super.remove(e),e instanceof m&&(this.emit(c.CHILD_REMOVED,e),!1==this._isLoading&&e.isPersistent&&this._emitChildrenLoaded()),this}dispose(){}_prevMatrix;_needsDecompose;_worldPos;_worldQuat;_worldSc;_worldRot;_needsInv;_matWorldInv;_worldQuatInv;updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.equals(this._prevMatrix)||(this._prevMatrix.copy(this.matrixWorld),this._needsDecompose=!0,this._needsInv=!0,this.emit(c.MATRIX_CHANGED,this))}_isParentIdentity(){return this.parent===this.container||this.parent?.matrixWorld.equals(u)}_decomposeWorldMatrix(){this._isParentIdentity()?(this._worldPos.copy(this.position),this._worldQuat.copy(this.quaternion),this._worldSc.copy(this.scale)):this.matrixWorld.decompose(this._worldPos,this._worldQuat,this._worldSc),this._needsDecompose=!1}_inverse(){this._matWorldInv.copy(this.matrixWorld).invert(),this._worldQuatInv.copy(this._worldQuat).invert(),this._needsInv=!1}get positionWorld(){return this._needsDecompose&&this._decomposeWorldMatrix(),this._worldPos}get quaternionWorld(){return this._needsDecompose&&this._decomposeWorldMatrix(),this._worldQuat}get rotationWorld(){return this._needsDecompose&&this._decomposeWorldMatrix(),this._worldRot.setFromQuaternion(this._worldQuat),this._worldQuat}get scaleWorld(){return this._needsDecompose&&this._decomposeWorldMatrix(),this._worldSc}get _matrixWorldInv(){return this._needsInv&&this._inverse(),this._matWorldInv}get _worldQuaternionInv(){return this._needsInv&&this._inverse(),this._worldQuatInv}_setWorldPosAndQuat(e,t){if(this._isParentIdentity())this.position.copy(e),this._worldPos.copy(e),this.quaternion.copy(t),this._worldQuat.copy(t);else{this.matrixWorld.compose(e,t,this.scaleWorld);let i=this.parent._matrixWorldInv;if(null==i)return;this.matrix.copy(this.matrixWorld).premultiply(i),this.matrix.decompose(this.position,this.quaternion,this.scale),this.matrixNeedsUpdate=!1,this.matrixWorldNeedsUpdate=!1,this.childrenNeedsUpdate=!0,this.updateMatrixWorld(!1),this._worldPos.copy(e),this._worldQuat.copy(t),this._needsDecompose=!1}}_setWorldPosition(e){this._isParentIdentity()?(this.position.copy(e),this._worldPos.copy(e)):this._setWorldPosAndQuat(e,this.quaternionWorld)}_setWorldQuaternion(e){this._isParentIdentity()?(this.quaternion.copy(e),this._worldQuat.copy(e)):this._setWorldPosAndQuat(this.positionWorld,e)}on(e,t){return super.on(e,t),d[e]&&this.rigidBody&&this.rigidBody.__updateActiveEvents(),()=>{this.off(e,t)}}off(e,t){super.off(e,t),d[e]&&this.rigidBody&&this.rigidBody.__updateActiveEvents()}onMatrixChanged(e){return this.on(c.MATRIX_CHANGED,e)}offMatrixChanged(e){this.off(c.MATRIX_CHANGED,e)}onCollisionEnter(e){return this.on(c.COLLISION_ENTER,e)}onCollisionExit(e){return this.on(c.COLLISION_EXIT,e)}onCollisionStay(e){return this.on(c.COLLISION_STAY,e)}onSensorEnter(e){return this.on(c.SENSOR_ENTER,e)}onSensorExit(e){return this.on(c.SENSOR_EXIT,e)}onSensorStay(e){return this.on(c.SENSOR_STAY,e)}get componentId(){return this.data.id}get componentName(){return this.data.name}get componentType(){return this.data.type}get identifier(){return this.data.script?.identifier}get tag(){return this.data.script?.tag}_sortChildren(){this.children.sort((e,t)=>(e.data?._index??Number.MAX_SAFE_INTEGER)-(t.data?._index??Number.MAX_SAFE_INTEGER)),this._isLoading||this._emitChildrenLoaded()}get childComponents(){return this.children.filter(e=>e instanceof m).sort((e,t)=>e.data._index-t.data._index)}get parentComponent(){return this.parent instanceof m?this.parent:null}isDescendantOf(e){let t=this.parent;for(;null!=t;){if(t===e)return!0;t=t.parent}return!1}_onCreateCollisionMesh(){return null}#e;getCollisionMesh(){return null==this.#e&&(this.#e=this._onCreateCollisionMesh(),null!=this.#e&&this.add(this.#e)),this.#e}_getCollisionInfo(e){return e}_componentBBox;getBBox(e=this._componentBBox){return this._getBBoxImp(e)}_getBBoxImp(e){return e.setFromObject(this),e.min.addScalar(-Number.EPSILON),e.max.addScalar(Number.EPSILON),e}get isPersistent(){return this[p].persistent}_componentDimensions;getDimensions(e=this._componentDimensions){return this.getBBox().getSize(e),e}duplicate(e){return this.container.duplicate(this,e)}get isBehavior(){return!1}destroy(){null!=this.container&&this.container.destroy(this)}getDataNode(e={}){let t=structuredClone(this._data);e.template&&(delete t.id,delete t.script?.identifier,delete t.parentId);let i={};return this.childComponents.forEach(t=>{t.isPersistent&&(i[t.data.id]=t.getDataNode(e))}),{...t,children:i}}_canBatchDraw(){return!["group","text","godray","iframe"].includes(this.info.type)&&!1!==this.info.batchDraw&&!this.info.singleton&&null!=this.getCollisionMesh()}}e.s(["Component3D",()=>m,"OPTS",0,p],93483)},28413,48944,1425,e=>{"use strict";let t=Object.freeze({DYNAMIC_PLAYER:"DYNAMIC_PLAYER",DYNAMIC:"DYNAMIC",KINEMATIC:"KINEMATIC",FIXED:"FIXED",PLAYER:"PLAYER",VEHICULE:"VEHICULE"});e.s(["COLLIDER_TYPES",0,{CUBE:"CUBE",MESH:"MESH",SPHERE:"SPHERE",CAPSULE:"CAPSULE",CYLINDER:"CYLINDER"},"RIGIDBODY_TYPES",0,t],48944),e.s(["DEFAULT_CHARACTER_CONTROLLER_OPTIONS",0,{offset:.08,applyImpulsesToDynamicBodies:!0,applyGravity:!0,maxSlopeClimbAngle:30*Math.PI/180,minSlopeSlideAngle:20*Math.PI/180,characterMass:1,slideEnabled:!0,snapToGround:1,autoStep:{maxHeight:.3,minWidth:.2},maxVelocity:5,dampling:1,advancedAnimations:!1}],1425),e.s([],28413)},20632,54973,e=>{"use strict";var t=e.i(93483);function i(e=21){let t="",s=e;for(;s--;)t+="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64*Math.random()|0];return t}e.s(["nanoid",()=>i],54973),e.i(28413);var s=e.i(48944),a=e.i(24114);class r{opts;physics;constructor(e){this.opts=e,this.physics=e.space.physics}_getMeshBounds(e,t,i){null==t.geometry.boundingBox&&t.geometry.computeBoundingBox();let s=t.geometry.boundingBox.clone();t.updateMatrix(),s.applyMatrix4(t.matrix).applyMatrix4(new a.Matrix4().makeScale(i.x,i.y,i.z));let r=s.getSize(new a.Vector3),o=s.getCenter(new a.Vector3),n=.5*Math.max(r.x,r.z);return{width:r.x,height:r.y,depth:r.z,center:o,radius:n}}_getMeshBoundingSphere(e,t,i){null==t.geometry.boundingSphere&&t.geometry.computeBoundingSphere();let s=t.geometry.boundingSphere.radius*Math.max(i.x*t.scale.x,i.y*t.scale.y,i.z*t.scale.z),a=t.geometry.boundingSphere.center.clone();return a.add(t.position),{center:a,radius:s}}toIndexedGeometry(e){let t=[],i=[],s=new Map;for(let a=0;a<e.length;a+=3){let r=`${e[a]},${e[a+1]},${e[a+2]}`;if(s.has(r))i.push(s.get(r));else{let o=t.length/3;t.push(e[a],e[a+1],e[a+2]),s.set(r,o),i.push(o)}}return{vertices:new Float32Array(t),indices:new Uint32Array(i)}}_getColliderOpts(e,t,i,a){let r=a??e.getCollisionMesh();if(null==r)return null;let o={...t};if(o.type===s.COLLIDER_TYPES.SPHERE){let t=this._getMeshBoundingSphere(e,r,i);o.radius??=t.radius,o.position??={...t.center}}else if(o.type===s.COLLIDER_TYPES.CUBE){let{width:t,height:s,depth:a,center:n}=this._getMeshBounds(e,r,i);o.width??=t,o.height??=s,o.depth??=a,o.position??={...n}}else if(o.type===s.COLLIDER_TYPES.CYLINDER){let{radius:t,height:s,center:a}=this._getMeshBounds(e,r,i);o.radius??=t,o.height??=s,o.position??={...a}}else if(o.type===s.COLLIDER_TYPES.CAPSULE){let{radius:t,height:s,center:a}=this._getMeshBounds(e,r,i);o.radius??=t,o.height??=s-2*t,o.position??={...a}}else if(o.type===s.COLLIDER_TYPES.MESH){let e=r.geometry.clone();r.updateMatrix(),e.applyMatrix4(r.matrix);let t=e.attributes.position.array,s=e.index?.array;if(null==s){let e=this.toIndexedGeometry(t);t=e.vertices,s=e.indices}for(let e=0;e<t.length;e+=3)t[e]*=i.x,t[e+1]*=i.y,t[e+2]*=i.z;o.vertices=t,o.indices=s}return o}_SIMPLE_getColliderOpts(e,t,i){let a=Array.isArray(t=e._getCollisionInfo(t))?t:[t],r=[];return a.forEach(t=>{let a={type:(t.colliderType||s.COLLIDER_TYPES.MESH).toUpperCase(),isSensor:t.isSensor??!1,restitution:t.dynamicProps?.restitution,friction:t.dynamicProps?.friction,groups:t.groups,mass:t.dynamicProps?.mass,position:t.position,radius:t.radius,height:t.height,width:t.width,depth:t.depth};r.push(this._getColliderOpts(e,a,i,t.colliderMesh))}),r}_getRigidBodyOpts(e,t){e.updateWorldMatrix(!0,!0);let i=e.positionWorld??e.position,a=e.quaternionWorld??e.quaternion,r=e.scaleWorld??e.scale,o=this._SIMPLE_getColliderOpts(e,t,r);return{type:(t.rigidbodyType||s.RIGIDBODY_TYPES.FIXED).toUpperCase(),position:{x:i.x,y:i.y,z:i.z},quaternion:{x:a.x,y:a.y,z:a.z,w:a.w},linearDamping:t.dynamicProps?.linearDamping,angularDamping:t.dynamicProps?.angularDamping,translationLock:t.translationLock??[!1,!1,!1],rotationLock:t.rotationLock??[!1,!1,!1],colliders:o}}async init(e){let t=e.data.collider;if(!(null!=t&&(t.enabled??!0))||null==e.getCollisionMesh())return;let i=this._getRigidBodyOpts(e,t);if(null==i)return;let s=this.physics.createRigidBody({component:e,rigitBodyOpts:i});e.rigidBody=s,e.collider=s.colliders[0]}update(){}dispose(e){null!=e.rigidBody&&this.physics.removeRigidBody(e.rigidBody)}}var o=e.i(54465);class n{static info=null;static dataConfig={};static getTitle(e){return e.name||e.type}static createDataWrapper(e){this.dataConfig={...e}}static setDataConfig(e){this.dataConfig={...this.dataConfig,...e}}static getDefaultData(){return structuredClone(this.dataConfig.defaultData??{})}static async onPreload(){return this.preload()}static async onShutdown(){return this.shutdown()}opts;space;container;mixins=[];get info(){return this.constructor.info}async onInit(e){return this.opts=e,this.space=e.space,this.container=e.container,this.mixins=[new r(e)],this.init(this.opts)}get dataConfig(){return this.constructor.dataConfig}async onResolve(){return this.resolve()}wasDisposed=!1;onDispose(){if(!this.wasDisposed)return this.wasDisposed=!0,this.dispose()}onValidate(e){return this.validate(e)}async onAddInstance(e,t){(e=this.upgradeData(e)).id=e.id||`${e.type}-${i()}`,this.validate(e);let s=await this.addInstance(e,t);return await Promise.all(this.mixins.map(e=>e.init(s))),s}onGetDefInstanceData(e){return this.constructor.getDefaultData()}upgradeData(e){let t=this.onGetDefInstanceData(e);return e=(0,o.upgradeData)(e,t)}onRemoveInstance(e){return this.mixins.forEach(t=>{t.dispose(e)}),this.removeInstance(e)}static validateCreation(e){return{success:!0,message:""}}static async preload(){}static async shutdown(){}async init(e){}async resolve(){}dispose(){}validate(e){}async addInstance(e,i){let s=await this.createInstance(e);return s[t.OPTS].persistent=!!i.persistent,i.parent.add(s),s}removeInstance(e){e.info.required,e?.parent?.remove(e),e._onDispose()}createInstance(e){throw"abstract"}static _patchMeta(){}async _patch(e){}}e.s(["COMPONENT_PRIORITY",0,{HIGH:1,GROUPS:2,MEDIUM:5,AFTER_KIT:10,LOW:20},"ComponentFactory",()=>n],20632)},62221,51710,e=>{"use strict";var t=e.i(24114),i=e.i(19972),s=e.i(25206),a=e.i(65334),r={visibleOnDiffuse:!0,visibleOnOcclusion:!0,visibleOnMirror:!0,mirrorMaterial:null,occlusionMaterial:null,lightingMaterial:null,lightingMirrorMaterial:null,lightingOcclusionMaterial:null,overrideOcclusionMaterial:null,raycastLineWidth:5},o={mirror:!1,lighting:!1,occlusion:!1};e.s(["DEFAULT_PIPELINE_OPTIONS",()=>r,"DEFAULT_STATE",()=>o,"RENDER_MODES",0,{TOON:"toon",FUTURE:"future",FIRE:"fire",GLITCH:"glitch",GHOST:"ghost",SELECT:"select",ERROR:"error"}],51710);var n=e.i(53284);let l=new t.MeshBasicMaterial({color:0xff0000}),h=new t.MeshBasicMaterial({color:65280}),d=Object.assign({},o);class c extends t.Mesh{constructor(e,t,i={}){let s=Object.assign({},r);s=Object.assign(s,i),super(e,t),this.isPipeLineMesh=!0,this.useLighting=!1,this._material=t,this.pipeLineSwitch=!1,this.pipelineOptions=s,this.emitter=new n.default({scope:"engine"}),this.updateMaterials(t,i),this._addEvents(),this._mirrorPreviousVisibility=null,this._diffusePreviousVisibility=null,this._occlusionPreviousVisibility=null,this.currentMode=this.diffuseMaterials,this.useLighting&&!0===a.CURRENT_LIGHTING_STATE&&this._onLighting(!0)}updateMaterials(e,t={}){Object.assign(this.pipelineOptions,t);var i=this.pipelineOptions.occlusionMaterial||e.occlusionMaterial;i?i!=e&&(null==i.defines&&(i.defines={}),null!=e.defines&&(i.defines=JSON.parse(JSON.stringify(i.defines)),i.defines=Object.assign(i.defines,e.defines)),i.defines.OCCLUSION=""):i=e;var s=this.pipelineOptions.mirrorMaterial||e.mirrorMaterial;s?s!=e&&(s.defines=Object.assign({},e.defines),s.defines.MIRROR=""):s=e,this.diffuseMaterials={material:e,occlusionMaterial:i,mirrorMaterial:s};let r=this.pipelineOptions.lightingMaterial||e;if(r!=e){this.useLighting=!0;var o=this.pipelineOptions.lightingOcclusionMaterial||r.occlusionMaterial||this.pipelineOptions.occlusionMaterial;o?o!=r&&(null==o.defines&&(o.defines={}),null!=r.defines&&(o.defines=JSON.parse(JSON.stringify(o.defines)),o.defines=Object.assign(o.defines,r.defines)),o.defines.OCCLUSION=""):o=r;var n=this.pipelineOptions.lightingMirrorMaterial||r.mirrorMaterial;n?n!=r&&(n.defines=Object.assign({},r.defines),n.defines.MIRROR=""):n=r,this.lightingMaterials={material:r,occlusionMaterial:o,mirrorMaterial:n}}this.material=e,this._addEvents(),this.useLighting&&!0===a.CURRENT_LIGHTING_STATE&&this._onLighting(!0)}overrideOcclusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e,this.lightingMaterials&&(this.lightingMaterials.occlusionMaterial=e)}set material(e){this._material=e,!1==this.pipeLineSwitch&&this.currentMode&&(this.currentMode.material=e)}get material(){return this._material}set diffuseMaterial(e){this.diffuseMaterials.material=e,this.material=e}get diffuseMaterial(){return this.diffuseMaterials.material}set mirrorMaterial(e){this.diffuseMaterials.mirrorMaterial=e}get mirrorMaterial(){return this.diffuseMaterials.mirrorMaterial}set occlusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e}get occlusionMaterial(){return this.diffuseMaterials.occlusionMaterial}clone(){return this}_onOcclusion(e){this.pipeLineSwitch=e,this.geometry,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnOcclusion&&(!0==e?(this._occlusionPreviousVisibility=this.visible,this.visible=!1):this.visible=this._occlusionPreviousVisibility||this.visible),!1==this.pipelineOptions.visibleOnDiffuse&&(!0==e?(this._diffusePreviousVisibility=this.visible,this.visible=!0==this._diffusePreviousVisibility||this.visible):(this._diffusePreviousVisibility=this.visible,this.visible=!1)),this.material=e?this.currentMode.occlusionMaterial?this.currentMode.occlusionMaterial:l:this.currentMode.material,!0==e&&null!=this.pipelineOptions.overrideOcclusionMaterial&&(this.material=this.pipelineOptions.overrideOcclusionMaterial),d.occlusion=e)}_onMirror(e){this.geometry,this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!1):this.visible=this._mirrorPreviousVisibility),!0==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!0):(this.visible=null!=this._mirrorPreviousVisibility?this._mirrorPreviousVisibility:this.visible,this._mirrorPreviousVisibility=null)),this.material=e?this.currentMode.mirrorMaterial?this.currentMode.mirrorMaterial:h:this.currentMode.material,d.mirror=e)}_onLighting(e){this.currentMode=e?this.lightingMaterials:this.diffuseMaterials,d.lighting=e,this._onMirror(d.mirror),this._onOcclusion(d.occlusion),d.mirror||d.occlusion||(this._material=this.currentMode.material)}_addEvents(){null==this.occlusionEvent&&(this.occlusionEvent=this._onOcclusion.bind(this),i.default.on(s.EngineEvents.OCCLUSION,this.occlusionEvent)),null==this.mirrorEvent&&(this.mirrorEvent=this._onMirror.bind(this),i.default.on(s.EngineEvents.MIRROR,this.mirrorEvent)),this.useLighting&&null==this.lightingEvent&&(this.lightingEvent=this._onLighting.bind(this),i.default.on(s.EngineEvents.LIGHTING,this.lightingEvent))}_removeEvents(){this.occlusionEvent&&i.default.off(s.EngineEvents.OCCLUSION,this.occlusionEvent),this.occlusionEvent&&i.default.off(s.EngineEvents.MIRROR,this.mirrorEvent),this.lightingEvent&&i.default.off(s.EngineEvents.LIGHTING,this.lightingEvent)}destroy(){this.emitter.removeAllListeners(),this._removeEvents()}dispose(){this.destroy()}}e.s(["default",()=>c],62221)},12110,e=>{"use strict";var t=e.i(24114);function i(e){!e?.geometry?.userData.isShared&&(r(e),e?.geometry?.dispose(),e&&(e.geometry=null)),s(e?.material),e?.dispose?.()}function s(e){if(Array.isArray(e))e.forEach(s);else if(e instanceof t.Material){if(e.userData.isShared)return;for(let i in e){let s=e[i];s&&!s.userData?.isShared&&"function"==typeof s.dispose&&(s instanceof t.Texture&&(s?.renderTarget&&s.renderTarget.dispose(),s?.source?.data?.close!=null&&s.source.data.close()),s.dispose(),e[i]=null)}if(e instanceof t.ShaderMaterial||e instanceof t.RawShaderMaterial)for(let t in e.uniforms){let i=e.uniforms[t];i?.value?.userData?.isShared||(i?.value?.dispose&&i.value.dispose(),i?.value?.renderTarget&&i.value.renderTarget.dispose(),i?.value?.source?.data?.close!=null&&i.value.source.data.close())}e.dispose()}}function a(e){if(e instanceof t.Material&&!e.userData.isShared){for(let i in e){let s=e[i];s&&!s.userData?.isShared&&"function"==typeof s.dispose&&(s instanceof t.Texture&&(s?.renderTarget&&s.renderTarget.dispose(),s?.source?.data?.close!=null&&s.source.data.close()),s.dispose(),e[i]=null)}if(e instanceof t.ShaderMaterial||e instanceof t.RawShaderMaterial)for(let t in e.uniforms){let i=e.uniforms[t];i?.value?.userData?.isShared||(i?.value?.dispose&&i.value.dispose(),i?.value?.renderTarget&&i.value.renderTarget.dispose(),i?.value?.source?.data?.close!=null&&i.value.source.data.close())}}}function r(e,t=!1){null!=e&&(e.diffuseMaterials?.material&&(e.diffuseMaterials.material instanceof Array?e.diffuseMaterials.material.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.diffuseMaterials.material.dispose(),!1==t&&a(e.diffuseMaterials.material))),e.diffuseMaterials?.occlusionMaterial&&(e.diffuseMaterials.occlusionMaterial instanceof Array?e.diffuseMaterials.occlusionMaterial.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.diffuseMaterials.occlusionMaterial.dispose(),!1==t&&a(e.diffuseMaterials.occlusionMaterial))),e.diffuseMaterials?.mirrorMaterial&&(e.diffuseMaterials.mirrorMaterial instanceof Array?e.diffuseMaterials.mirrorMaterial.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.diffuseMaterials.mirrorMaterial.dispose(),!1==t&&a(e.diffuseMaterials.mirrorMaterial))),e.lightingMaterials?.material&&(e.lightingMaterials.material instanceof Array?e.lightingMaterials.material.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.lightingMaterials.material.dispose(),!1==t&&a(e.lightingMaterials.material))),e.lightingMaterials?.occlusionMaterial&&(e.lightingMaterials.occlusionMaterial instanceof Array?e.lightingMaterials.occlusionMaterial.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.lightingMaterials.occlusionMaterial.dispose(),!1==t&&a(e.lightingMaterials.occlusionMaterial))),e.lightingMaterials?.mirrorMaterial&&(e.lightingMaterials.mirrorMaterial instanceof Array?e.lightingMaterials.mirrorMaterial.forEach(e=>{e.dispose(),!1==t&&a(e)}):(e.lightingMaterials.mirrorMaterial.dispose(),!1==t&&a(e.lightingMaterials.mirrorMaterial))),e.customDepthMaterial&&(e.customDepthMaterial.dispose(),!1==t&&a(e.customDepthMaterial)),e.geometry&&(e.geometry.dispose(),e.geometry=null))}e.s(["DisposePipelinesMeshes",()=>r,"disposeMaterial",()=>s,"disposeObject3D",()=>function e(s){if(null!=s)if(s instanceof t.Mesh||s instanceof t.Sprite)i(s);else if(s instanceof t.Light)s.dispose();else for(let t=0;t<s.children.length;t++)e(s.children[t])},"disposeThreeResources",()=>function e(s){if(s.geometry)null!=s.dispose&&s.dispose(),i(s);else if(s instanceof t.Light)s.dispose();else for(let t=0;t<s.children.length;t++)e(s.children[t])}])},38520,e=>{"use strict";var t=e.i(24114);let i=`
#ifdef USE_FOG

    uniform vec3 fogColor;
    varying float vFogDepth;
    uniform vec3 fogFadeColor;
    uniform sampler2D fogTexture;
    uniform float fogTextureEnabled;
    uniform vec3 fogTextureCubeUVSize;
    varying vec3 vFogPosition;

    #define fogCubeUVMinMipLevel 4.0
    #define fogCubeUVMinTileSize 16.0

    float getFogFace(vec3 direction) {
        vec3 absDirection = abs(direction);
        float face = -1.0;

        if (absDirection.x > absDirection.z) {
            if (absDirection.x > absDirection.y) {
                face = direction.x > 0.0 ? 0.0 : 3.0;
            } else {
                face = direction.y > 0.0 ? 1.0 : 4.0;
            }
        } else {
            if (absDirection.z > absDirection.y) {
                face = direction.z > 0.0 ? 2.0 : 5.0;
            } else {
                face = direction.y > 0.0 ? 1.0 : 4.0;
            }
        }

        return face;
    }

    vec2 getFogUV(vec3 direction, float face) {
        vec2 uv;

        if (face == 0.0) {
            uv = vec2(direction.z, direction.y) / abs(direction.x);
        } else if (face == 1.0) {
            uv = vec2(-direction.x, -direction.z) / abs(direction.y);
        } else if (face == 2.0) {
            uv = vec2(-direction.x, direction.y) / abs(direction.z);
        } else if (face == 3.0) {
            uv = vec2(-direction.z, direction.y) / abs(direction.x);
        } else if (face == 4.0) {
            uv = vec2(-direction.x, direction.z) / abs(direction.y);
        } else {
            uv = vec2(direction.x, direction.y) / abs(direction.z);
        }

        return 0.5 * (uv + 1.0);
    }

    vec3 fogBilinearCubeUV(sampler2D envMap, vec3 direction, float mipInt) {
        float face = getFogFace(direction);

        float filterInt = max(fogCubeUVMinMipLevel - mipInt, 0.0);
        mipInt = max(mipInt, fogCubeUVMinMipLevel);

        float faceSize = exp2(mipInt);
        vec2 uv = getFogUV(direction, face) * (faceSize - 2.0) + 1.0;

        if (face > 2.0) {
            uv.y += faceSize;
            face -= 3.0;
        }

        uv.x += face * faceSize;
        uv.x += filterInt * 3.0 * fogCubeUVMinTileSize;
        uv.y += 4.0 * (exp2(fogTextureCubeUVSize.z) - faceSize);

        uv.x *= fogTextureCubeUVSize.x;
        uv.y *= fogTextureCubeUVSize.y;

        #ifdef texture2DGradEXT
            return texture2DGradEXT(envMap, uv, vec2(0.0), vec2(0.0)).rgb;
        #else
            return texture2D(envMap, uv).rgb;
        #endif
    }

    #define fogCubeUVR0 1.0
    #define fogCubeUVM0 -2.0
    #define fogCubeUVR1 0.8
    #define fogCubeUVM1 -1.0
    #define fogCubeUVR4 0.4
    #define fogCubeUVM4 2.0
    #define fogCubeUVR5 0.305
    #define fogCubeUVM5 3.0
    #define fogCubeUVR6 0.21
    #define fogCubeUVM6 4.0

    float fogRoughnessToMip(float roughness) {
        float mip = 0.0;

        if (roughness >= fogCubeUVR1) {
            mip = (fogCubeUVR0 - roughness) * (fogCubeUVM1 - fogCubeUVM0) / (fogCubeUVR0 - fogCubeUVR1) + fogCubeUVM0;
        } else if (roughness >= fogCubeUVR4) {
            mip = (fogCubeUVR1 - roughness) * (fogCubeUVM4 - fogCubeUVM1) / (fogCubeUVR1 - fogCubeUVR4) + fogCubeUVM1;
        } else if (roughness >= fogCubeUVR5) {
            mip = (fogCubeUVR4 - roughness) * (fogCubeUVM5 - fogCubeUVM4) / (fogCubeUVR4 - fogCubeUVR5) + fogCubeUVM4;
        } else if (roughness >= fogCubeUVR6) {
            mip = (fogCubeUVR5 - roughness) * (fogCubeUVM6 - fogCubeUVM5) / (fogCubeUVR5 - fogCubeUVR6) + fogCubeUVM5;
        } else {
            mip = -2.0 * log2(1.16 * roughness);
        }

        return mip;
    }

    vec4 fogTextureCubeUV(sampler2D envMap, vec3 sampleDir, float roughness) {
        float mip = clamp(fogRoughnessToMip(roughness), fogCubeUVM0, fogTextureCubeUVSize.z);
        float mipF = fract(mip);
        float mipInt = floor(mip);

        vec3 color0 = fogBilinearCubeUV(envMap, sampleDir, mipInt);

        if (mipF == 0.0) {
            return vec4(color0, 1.0);
        }

        vec3 color1 = fogBilinearCubeUV(envMap, sampleDir, mipInt + 1.0);
        return vec4(mix(color0, color1, mipF), 1.0);
    }

    #ifdef FOG_EXP2

        uniform float fogDensity;

    #else

        uniform float fogNear;
        uniform float fogFar;

    #endif

#endif
`,s=`
#ifdef USE_FOG

    #ifdef FOG_EXP2

        float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

    #else

        float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

    #endif

    fogFactor = clamp(fogFactor, 0.0, 1.0);

    // Slightly front-load fog response so distant geometry blends earlier.
    float shapedFogFactor = pow(fogFactor, 0.9);

    vec3 closeColor = gl_FragColor.rgb;
    vec3 midColor = fogFadeColor;
    vec3 farColor = fogColor;

    vec3 fogView = cameraPosition.xyz - vFogPosition.xyz;
    float fogViewLen = max(length(fogView), 0.0001);
    vec3 viewDir = fogView / fogViewLen;

    // Add a small horizon + ground-height haze boost for more natural distance blending.
    float horizon = clamp(1.0 - abs(viewDir.y), 0.0, 1.0);
    float horizonBoost = smoothstep(0.35, 1.0, horizon) * 0.20;
    float heightBoost = smoothstep(-5.0, 60.0, cameraPosition.y - vFogPosition.y) * 0.18;

    float boostedFogFactor = clamp(
        shapedFogFactor + (horizonBoost + heightBoost) * shapedFogFactor,
        0.0,
        1.0
    );

    if (fogTextureEnabled > 0.5) {
        vec3 p = fogView / fogViewLen;
        farColor = fogTextureCubeUV(fogTexture, -p, 0.0).rgb;
        farColor = linearToOutputTexel(vec4(farColor, 1.0)).rgb;

        // On textured backgrounds, pull mid-fog toward sampled far color to avoid flat color bands.
        vec3 textureMidColor = mix(fogFadeColor, farColor, 0.45);
        float textureMidInfluence = smoothstep(0.2, 0.7, boostedFogFactor);
        midColor = mix(fogFadeColor, textureMidColor, textureMidInfluence);
    }

    float midFogFactor = smoothstep(0.0, 0.72, boostedFogFactor);

    vec3 blendedColor = mix(closeColor, midColor, midFogFactor);
    blendedColor = mix(blendedColor, farColor, boostedFogFactor);

    // Subtle atmospheric desaturation with distance.
    float luma = dot(blendedColor, vec3(0.299, 0.587, 0.114));
    float desaturation = boostedFogFactor * 0.20;
    blendedColor = mix(blendedColor, vec3(luma), desaturation);

    gl_FragColor.rgb = blendedColor;

#endif`,a=`
#ifdef USE_FOG

    varying float vFogDepth;
    varying vec3 vFogPosition;

#endif
`,r=`
#ifdef USE_FOG

    vFogDepth = -mvPosition.z;

    #ifdef USE_SPRITE
        vFogPosition = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    #else
        vec4 fogWorldPosition = vec4(transformed, 1.0);

        #ifdef USE_BATCHING
            fogWorldPosition = batchingMatrix * fogWorldPosition;
        #endif

        #ifdef USE_INSTANCING
            fogWorldPosition = instanceMatrix * fogWorldPosition;
        #endif

        fogWorldPosition = modelMatrix * fogWorldPosition;
        vFogPosition = fogWorldPosition.xyz;
    #endif

#endif
`,o=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`,n=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	uniform int shadowOnlyLightIndex;

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): create uniforms for area light shadows

	#endif
	*/

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		float hard_shadow = step( compare , distribution.x ); // Hard Shadow

		if (hard_shadow != 1.0 ) {

			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	// 5-parameter version (used by custom lightfragment.glsl.ts)
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );


			

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		shadow = smoothstep(0.3, 0.9, shadow);

		return shadow;

	}

	// 6-parameter version (used by standard Three.js lights_fragment_begin)
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = getShadow( shadowMap, shadowMapSize, shadowBias, shadowRadius, shadowCoord );

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// dp = normalized distance from light to fragment position
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
		dp += shadowBias;

		// bd3D = base direction 3D
		vec3 bd3D = normalize( lightToPosition );

		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );

		#else // no percentage-closer filtering

			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

		#endif

	}

	// 8-parameter version (used by standard Three.js lights_fragment_begin)
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = getPointShadow( shadowMap, shadowMapSize, shadowBias, shadowRadius, shadowCoord, shadowCameraNear, shadowCameraFar );

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif`,l=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	// grab real time first

	float maxRealtime = 1.0;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

		directionalLightShadow = directionalLightShadows[ i ];

		#endif

		if( float(UNROLLED_LOOP_INDEX) == float(shadowOnlyLightIndex) ){

            float d  = ( directLight.visible && receiveShadow ) ?

				( 1.0  - ( 1.0 -getShadow(
					directionalShadowMap[ i ],
					directionalLightShadow.shadowMapSize,
					directionalLightShadow.shadowBias,
					directionalLightShadow.shadowRadius,
					vDirectionalShadowCoord[ i ]
				)  ) * 1.0  )

				: 1.0;

			maxRealtime = min( d , maxRealtime);

        }
	}
	#pragma unroll_loop_end

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

		directionalLightShadow = directionalLightShadows[ i ];

		#endif

        if( float(UNROLLED_LOOP_INDEX) == float(shadowOnlyLightIndex) ){

        }
        else {

			float c =
			( directLight.visible && receiveShadow ) ? 

				( 1.0  - ( 1.0 -getShadow( 
					directionalShadowMap[ i ], 
					directionalLightShadow.shadowMapSize, 
					directionalLightShadow.shadowBias, 
					directionalLightShadow.shadowRadius, 
					vDirectionalShadowCoord[ i ] 
				)  )  )
				
				
				: 1.0;

			c = min( c , maxRealtime );

			directLight.color *= c;

            RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
        }

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif`;var h=e.i(32845),d=/([\s\S]*?\bvoid\b +\bmain\b[\s\S]*?{)([\s\S]*)}/m;let c=e=>""!=e?"\n"+e+"\n\n":"",u=e=>`${c(e.prefix)}$1${c(e.main)}$2${c(e.suffix)}}`,p=!1;function f(e,t){t?.fog!==!1&&e?.uniforms!=null&&(e.uniforms.fogFadeColor=h.default.fogFadeColor,e.uniforms.fogTexture=h.default.fogTexture,e.uniforms.fogTextureEnabled=h.default.fogTextureEnabled,e.uniforms.fogTextureCubeUVSize=h.default.fogTextureCubeUVSize)}let m=(e,t)=>{var i="";if(null!=e._data.uniforms)for(let t in e._data.uniforms)i+=t+",";if(null!=e._data.vertexShaderHooks&&(null!=e._data.vertexShaderHooks.prefix&&(i+=e._data.vertexShaderHooks.prefix),null!=e._data.vertexShaderHooks.main&&(i+=e._data.vertexShaderHooks.main),null!=e._data.vertexShaderHooks.suffix&&(i+=e._data.vertexShaderHooks.suffix)),null!=e._data.fragmentShaderHooks&&(null!=e._data.fragmentShaderHooks.prefix&&(i+=e._data.fragmentShaderHooks.prefix),null!=e._data.fragmentShaderHooks.main&&(i+=e._data.fragmentShaderHooks.main),null!=e._data.fragmentShaderHooks.suffix&&(i+=e._data.fragmentShaderHooks.suffix)),null!=e._data.defines)for(let t in e._data.defines)i+=t+","+e._data.defines[t]+",";if(null!=e._data.chunks)for(let t in e._data.chunks)i+=t+",";if(!0==e.transparent&&(i+="transparent,"),null!=e._data.plugins&&e._data.plugins.length>0){let t=0;for(;t<e._data.plugins.length;){if(i+=e._data.plugins[t].name+".",null!=e._data.plugins[t].defines)for(let s in e._data.plugins[t].defines)i+=s+","+e._data.plugins[t].defines[s]+",";null!=e._data.plugins[t].vertexShaderHooks&&(null!=e._data.plugins[t].vertexShaderHooks.prefix&&(i+=e._data.plugins[t].vertexShaderHooks.prefix),null!=e._data.plugins[t].vertexShaderHooks.main&&(i+=e._data.plugins[t].vertexShaderHooks.main),null!=e._data.plugins[t].vertexShaderHooks.suffix&&(i+=e._data.plugins[t].vertexShaderHooks.suffix)),null!=e._data.plugins[t].fragmentShaderHooks&&(null!=e._data.plugins[t].fragmentShaderHooks.prefix&&(i+=e._data.plugins[t].fragmentShaderHooks.prefix),null!=e._data.plugins[t].fragmentShaderHooks.main&&(i+=e._data.plugins[t].fragmentShaderHooks.main),null!=e._data.plugins[t].fragmentShaderHooks.suffix&&(i+=e._data.plugins[t].fragmentShaderHooks.suffix)),t++}}if(""!=i){var s=(i+=t+",").replace(/[\n\r]/g,"").replace(/\s/g,"");s=s.split("").reduce((e,t)=>(e<<5)-e+t.charCodeAt(0)|0,0),e.customProgramCacheKey=function(){return s}}},g=(e,i=null)=>{e.onBeforeCompile=s=>{let a=Object.assign({prefix:"",main:"",suffix:""},e._data.vertexShaderHooks),r=Object.assign({prefix:"",main:"",suffix:""},e._data.fragmentShaderHooks);try{e._data.uniforms=Object.assign(s.uniforms,e._data.uniforms)}catch(e){}let o=null!=i?t.ShaderLib[i]:s;if(s.vertexShader=o.vertexShader.replace(d,u(a)),s.fragmentShader=o.fragmentShader.replace("void main() {",r.prefix+"\nvoid main() {"),s.fragmentShader=s.fragmentShader.replace("void main() {","void main() {\n"+r.main),s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",r.suffix+"\n#include <fog_fragment>"),null!=e._data.chunks){if(null!=e._data.chunks.vertex)for(let t in e._data.chunks.vertex)s.vertexShader=s.vertexShader.replace(`#include <${t}>`,e._data.chunks.vertex[t]);if(null!=e._data.chunks.fragment)for(let t in e._data.chunks.fragment)s.fragmentShader=s.fragmentShader.replace(`#include <${t}>`,e._data.chunks.fragment[t])}if(null!=e._data.replacers){if(null!=e._data.replacers.vertex){let t=0;for(;t<e._data.replacers.vertex.length;){let i=e._data.replacers.vertex[t];s.vertexShader=s.vertexShader.replace(i.source,i.replace),t++}}if(null!=e._data.replacers.fragment){let t=0;for(;t<e._data.replacers.fragment.length;){let i=e._data.replacers.fragment[t];s.fragmentShader=s.fragmentShader.replace(i.source,i.replace),t++}}}if(null==s.defines&&(s.defines={}),e._data.defines)for(let t in e._data.defines)s.defines[t]=e._data.defines[t];if(e._data.plugins&&e._data.plugins.length>0){let t=e._data.plugins.length-1;for(;t>-1;){let a=e._data.plugins[t],r=Object.assign({prefix:"",main:"",suffix:""},a.vertexShaderHooks),o=Object.assign({prefix:"",main:"",suffix:""},a.fragmentShaderHooks);if(r.suffix="",o.suffix="",s.vertexShader=s.vertexShader.replace(d,u(r)),s.fragmentShader=s.fragmentShader.replace(d,u(o)),e._data.uniforms=Object.assign({},a.uniforms,e._data.uniforms),null!=a.chunks){if(null!=a.chunks.vertex)for(let e in a.chunks.vertex)s.vertexShader=s.vertexShader.replace(`#include <${e}>`,a.chunks.vertex[e]);if(null!=a.chunks.fragment)for(let e in a.chunks.fragment)s.fragmentShader=s.fragmentShader.replace(`#include <${e}>`,a.chunks.fragment[e])}if(null!=a.replacers){if(null!=a.replacers.vertex){let e=0;for(;e<a.replacers.vertex.length;){let t=a.replacers.vertex[e];s.vertexShader=s.vertexShader.replace(t.source,t.replace),e++}}if(null!=a.replacers.fragment){let e=0;for(;e<a.replacers.fragment.length;){let t=a.replacers.fragment[e];s.fragmentShader=s.fragmentShader.replace(t.source,t.replace),e++}}}for(let e in a.defines)s.defines[e]=a.defines[e];null!=a.transparent&&"shadow"!=i&&(e.transparent=a.transparent||e.transparent),t--}for(t=0;t<e._data.plugins.length;){let i=e._data.plugins[t],a=Object.assign({prefix:"",main:"",suffix:""},i.vertexShaderHooks),r=Object.assign({prefix:"",main:"",suffix:""},i.fragmentShaderHooks);a.prefix="",r.prefix="",a.main="",r.main="",s.vertexShader=s.vertexShader.replace(d,u(a)),s.fragmentShader=s.fragmentShader.replace(d,u(r)),t++}}f(s,e),!1!==e.receiveShadow&&(e._data.uniforms.shadowOnlyLightIndex=h.default.shadowOnlyLightIndex),s.uniforms=e._data.uniforms,e.uniforms=e._data.uniforms,e.shader=s}};var v=function(){!function(){if(p)return;p=!0;let e=t.Material.prototype.onBeforeCompile;t.Material.prototype.onBeforeCompile=function(t,i){e.call(this,t,i),f(t,this)}}(),t.ShaderChunk.fog_pars_fragment=i,t.ShaderChunk.fog_fragment=s,t.ShaderChunk.fog_pars_vertex=a,t.ShaderChunk.fog_vertex=r,t.ShaderChunk.colorSpaces_fragment=o,t.ShaderChunk.shadowmap_pars_fragment=n,t.ShaderChunk.lights_fragment_begin=l};t.ShadowMaterial;class _ extends t.MeshBasicMaterial{constructor(e={}){super(e),this._data=e,m(this,"basic"),g(this,"basic")}}class y extends t.LineBasicMaterial{constructor(e={}){super(e),this._data=e,m(this,"basic"),g(this,"basic")}}class w extends t.MeshToonMaterial{constructor(e={}){super(e),this._data=e,m(this,"toon"),g(this,"toon")}copy(e){if(void 0!==e.name&&(this.name=e.name),void 0!==e.blending&&(this.blending=e.blending),void 0!==e.side&&(this.side=e.side),void 0!==e.vertexColors&&(this.vertexColors=e.vertexColors),void 0!==e.opacity&&(this.opacity=e.opacity),void 0!==e.transparent&&(this.transparent=e.transparent),void 0!==e.blendSrc&&(this.blendSrc=e.blendSrc),void 0!==e.blendDst&&(this.blendDst=e.blendDst),void 0!==e.blendEquation&&(this.blendEquation=e.blendEquation),void 0!==e.blendSrcAlpha&&(this.blendSrcAlpha=e.blendSrcAlpha),void 0!==e.blendDstAlpha&&(this.blendDstAlpha=e.blendDstAlpha),void 0!==e.blendEquationAlpha&&(this.blendEquationAlpha=e.blendEquationAlpha),void 0!==e.blendColor&&this.blendColor.copy(e.blendColor),void 0!==e.blendAlpha&&(this.blendAlpha=e.blendAlpha),void 0!==e.depthFunc&&(this.depthFunc=e.depthFunc),void 0!==e.depthTest&&(this.depthTest=e.depthTest),void 0!==e.depthWrite&&(this.depthWrite=e.depthWrite),void 0!==e.stencilWriteMask&&(this.stencilWriteMask=e.stencilWriteMask),void 0!==e.stencilFunc&&(this.stencilFunc=e.stencilFunc),void 0!==e.stencilRef&&(this.stencilRef=e.stencilRef),void 0!==e.stencilFuncMask&&(this.stencilFuncMask=e.stencilFuncMask),void 0!==e.stencilFail&&(this.stencilFail=e.stencilFail),void 0!==e.stencilZFail&&(this.stencilZFail=e.stencilZFail),void 0!==e.stencilZPass&&(this.stencilZPass=e.stencilZPass),void 0!==e.stencilWrite&&(this.stencilWrite=e.stencilWrite),void 0!==e.clippingPlanes){let t=e.clippingPlanes,i=null;if(null!==t){let e=t.length;i=Array(e);for(let s=0;s!==e;++s)i[s]=t[s].clone()}this.clippingPlanes=i}return void 0!==e.clipIntersection&&(this.clipIntersection=e.clipIntersection),void 0!==e.clipShadows&&(this.clipShadows=e.clipShadows),void 0!==e.shadowSide&&(this.shadowSide=e.shadowSide),void 0!==e.colorWrite&&(this.colorWrite=e.colorWrite),void 0!==e.precision&&(this.precision=e.precision),void 0!==e.polygonOffset&&(this.polygonOffset=e.polygonOffset),void 0!==e.polygonOffsetFactor&&(this.polygonOffsetFactor=e.polygonOffsetFactor),void 0!==e.polygonOffsetUnits&&(this.polygonOffsetUnits=e.polygonOffsetUnits),void 0!==e.dithering&&(this.dithering=e.dithering),void 0!==e.alphaTest&&(this.alphaTest=e.alphaTest),void 0!==e.alphaHash&&(this.alphaHash=e.alphaHash),void 0!==e.alphaToCoverage&&(this.alphaToCoverage=e.alphaToCoverage),void 0!==e.premultipliedAlpha&&(this.premultipliedAlpha=e.premultipliedAlpha),void 0!==e.forceSinglePass&&(this.forceSinglePass=e.forceSinglePass),void 0!==e.visible&&(this.visible=e.visible),void 0!==e.toneMapped&&(this.toneMapped=e.toneMapped),void 0!==e.userData&&(this.userData=JSON.parse(JSON.stringify(e.userData))),void 0!==e.color&&this.color.copy(e.color),void 0!==e.map&&(this.map=e.map),void 0!==e.lightMap&&(this.lightMap=e.lightMap),void 0!==e.lightMapIntensity&&(this.lightMapIntensity=e.lightMapIntensity),void 0!==e.aoMap&&(this.aoMap=e.aoMap),void 0!==e.aoMapIntensity&&(this.aoMapIntensity=e.aoMapIntensity),void 0!==e.emissive&&this.emissive.copy(e.emissive),void 0!==e.emissiveMap&&(this.emissiveMap=e.emissiveMap),void 0!==e.emissiveIntensity&&(this.emissiveIntensity=e.emissiveIntensity),void 0!==e.bumpMap&&(this.bumpMap=e.bumpMap),void 0!==e.bumpScale&&(this.bumpScale=e.bumpScale),void 0!==e.normalMap&&(this.normalMap=e.normalMap),void 0!==e.normalMapType&&(this.normalMapType=e.normalMapType),void 0!==e.normalScale&&this.normalScale.copy(e.normalScale),void 0!==e.displacementMap&&(this.displacementMap=e.displacementMap),void 0!==e.displacementScale&&(this.displacementScale=e.displacementScale),void 0!==e.displacementBias&&(this.displacementBias=e.displacementBias),void 0!==e.specularMap&&(this.specularMap=e.specularMap),void 0!==e.alphaMap&&(this.alphaMap=e.alphaMap),void 0!==e.envMap&&(this.envMap=e.envMap),void 0!==e.combine&&(this.combine=e.combine),void 0!==e.reflectivity&&(this.reflectivity=e.reflectivity),void 0!==e.refractionRatio&&(this.refractionRatio=e.refractionRatio),void 0!==e.wireframe&&(this.wireframe=e.wireframe),void 0!==e.wireframeLinewidth&&(this.wireframeLinewidth=e.wireframeLinewidth),void 0!==e.wireframeLinecap&&(this.wireframeLinecap=e.wireframeLinecap),void 0!==e.wireframeLinejoin&&(this.wireframeLinejoin=e.wireframeLinejoin),void 0!==e.flatShading&&(this.flatShading=e.flatShading),void 0!==e.fog&&(this.fog=e.fog),this}}class M extends t.MeshLambertMaterial{constructor(e={}){super(e),this._data=e,m(this,"lambert"),g(this,"lambert")}copy(e){if(void 0!==e.name&&(this.name=e.name),void 0!==e.blending&&(this.blending=e.blending),void 0!==e.side&&(this.side=e.side),void 0!==e.vertexColors&&(this.vertexColors=e.vertexColors),void 0!==e.opacity&&(this.opacity=e.opacity),void 0!==e.transparent&&(this.transparent=e.transparent),void 0!==e.blendSrc&&(this.blendSrc=e.blendSrc),void 0!==e.blendDst&&(this.blendDst=e.blendDst),void 0!==e.blendEquation&&(this.blendEquation=e.blendEquation),void 0!==e.blendSrcAlpha&&(this.blendSrcAlpha=e.blendSrcAlpha),void 0!==e.blendDstAlpha&&(this.blendDstAlpha=e.blendDstAlpha),void 0!==e.blendEquationAlpha&&(this.blendEquationAlpha=e.blendEquationAlpha),void 0!==e.blendColor&&this.blendColor.copy(e.blendColor),void 0!==e.blendAlpha&&(this.blendAlpha=e.blendAlpha),void 0!==e.depthFunc&&(this.depthFunc=e.depthFunc),void 0!==e.depthTest&&(this.depthTest=e.depthTest),void 0!==e.depthWrite&&(this.depthWrite=e.depthWrite),void 0!==e.stencilWriteMask&&(this.stencilWriteMask=e.stencilWriteMask),void 0!==e.stencilFunc&&(this.stencilFunc=e.stencilFunc),void 0!==e.stencilRef&&(this.stencilRef=e.stencilRef),void 0!==e.stencilFuncMask&&(this.stencilFuncMask=e.stencilFuncMask),void 0!==e.stencilFail&&(this.stencilFail=e.stencilFail),void 0!==e.stencilZFail&&(this.stencilZFail=e.stencilZFail),void 0!==e.stencilZPass&&(this.stencilZPass=e.stencilZPass),void 0!==e.stencilWrite&&(this.stencilWrite=e.stencilWrite),void 0!==e.clippingPlanes){let t=e.clippingPlanes,i=null;if(null!==t){let e=t.length;i=Array(e);for(let s=0;s!==e;++s)i[s]=t[s].clone()}this.clippingPlanes=i}return void 0!==e.clipIntersection&&(this.clipIntersection=e.clipIntersection),void 0!==e.clipShadows&&(this.clipShadows=e.clipShadows),void 0!==e.shadowSide&&(this.shadowSide=e.shadowSide),void 0!==e.colorWrite&&(this.colorWrite=e.colorWrite),void 0!==e.precision&&(this.precision=e.precision),void 0!==e.polygonOffset&&(this.polygonOffset=e.polygonOffset),void 0!==e.polygonOffsetFactor&&(this.polygonOffsetFactor=e.polygonOffsetFactor),void 0!==e.polygonOffsetUnits&&(this.polygonOffsetUnits=e.polygonOffsetUnits),void 0!==e.dithering&&(this.dithering=e.dithering),void 0!==e.alphaTest&&(this.alphaTest=e.alphaTest),void 0!==e.alphaHash&&(this.alphaHash=e.alphaHash),void 0!==e.alphaToCoverage&&(this.alphaToCoverage=e.alphaToCoverage),void 0!==e.premultipliedAlpha&&(this.premultipliedAlpha=e.premultipliedAlpha),void 0!==e.forceSinglePass&&(this.forceSinglePass=e.forceSinglePass),void 0!==e.visible&&(this.visible=e.visible),void 0!==e.toneMapped&&(this.toneMapped=e.toneMapped),void 0!==e.userData&&(this.userData=JSON.parse(JSON.stringify(e.userData))),void 0!==e.color&&this.color.copy(e.color),void 0!==e.map&&(this.map=e.map),void 0!==e.lightMap&&(this.lightMap=e.lightMap),void 0!==e.lightMapIntensity&&(this.lightMapIntensity=e.lightMapIntensity),void 0!==e.aoMap&&(this.aoMap=e.aoMap),void 0!==e.aoMapIntensity&&(this.aoMapIntensity=e.aoMapIntensity),void 0!==e.emissive&&this.emissive.copy(e.emissive),void 0!==e.emissiveMap&&(this.emissiveMap=e.emissiveMap),void 0!==e.emissiveIntensity&&(this.emissiveIntensity=e.emissiveIntensity),void 0!==e.bumpMap&&(this.bumpMap=e.bumpMap),void 0!==e.bumpScale&&(this.bumpScale=e.bumpScale),void 0!==e.normalMap&&(this.normalMap=e.normalMap),void 0!==e.normalMapType&&(this.normalMapType=e.normalMapType),void 0!==e.normalScale&&this.normalScale.copy(e.normalScale),void 0!==e.displacementMap&&(this.displacementMap=e.displacementMap),void 0!==e.displacementScale&&(this.displacementScale=e.displacementScale),void 0!==e.displacementBias&&(this.displacementBias=e.displacementBias),void 0!==e.specularMap&&(this.specularMap=e.specularMap),void 0!==e.alphaMap&&(this.alphaMap=e.alphaMap),void 0!==e.envMap&&(this.envMap=e.envMap),void 0!==e.combine&&(this.combine=e.combine),void 0!==e.reflectivity&&(this.reflectivity=e.reflectivity),void 0!==e.refractionRatio&&(this.refractionRatio=e.refractionRatio),void 0!==e.wireframe&&(this.wireframe=e.wireframe),void 0!==e.wireframeLinewidth&&(this.wireframeLinewidth=e.wireframeLinewidth),void 0!==e.wireframeLinecap&&(this.wireframeLinecap=e.wireframeLinecap),void 0!==e.wireframeLinejoin&&(this.wireframeLinejoin=e.wireframeLinejoin),void 0!==e.flatShading&&(this.flatShading=e.flatShading),void 0!==e.fog&&(this.fog=e.fog),this}}class x extends t.MeshStandardMaterial{constructor(e={}){super(e),this._data=e,m(this,"standard"),g(this,"standard")}copy(e){if(void 0!==e.name&&(this.name=e.name),void 0!==e.blending&&(this.blending=e.blending),void 0!==e.side&&(this.side=e.side),void 0!==e.vertexColors&&(this.vertexColors=e.vertexColors),void 0!==e.opacity&&(this.opacity=e.opacity),void 0!==e.transparent&&(this.transparent=e.transparent),void 0!==e.blendSrc&&(this.blendSrc=e.blendSrc),void 0!==e.blendDst&&(this.blendDst=e.blendDst),void 0!==e.blendEquation&&(this.blendEquation=e.blendEquation),void 0!==e.blendSrcAlpha&&(this.blendSrcAlpha=e.blendSrcAlpha),void 0!==e.blendDstAlpha&&(this.blendDstAlpha=e.blendDstAlpha),void 0!==e.blendEquationAlpha&&(this.blendEquationAlpha=e.blendEquationAlpha),void 0!==e.blendColor&&this.blendColor.copy(e.blendColor),void 0!==e.blendAlpha&&(this.blendAlpha=e.blendAlpha),void 0!==e.depthFunc&&(this.depthFunc=e.depthFunc),void 0!==e.depthTest&&(this.depthTest=e.depthTest),void 0!==e.depthWrite&&(this.depthWrite=e.depthWrite),void 0!==e.stencilWriteMask&&(this.stencilWriteMask=e.stencilWriteMask),void 0!==e.stencilFunc&&(this.stencilFunc=e.stencilFunc),void 0!==e.stencilRef&&(this.stencilRef=e.stencilRef),void 0!==e.stencilFuncMask&&(this.stencilFuncMask=e.stencilFuncMask),void 0!==e.stencilFail&&(this.stencilFail=e.stencilFail),void 0!==e.stencilZFail&&(this.stencilZFail=e.stencilZFail),void 0!==e.stencilZPass&&(this.stencilZPass=e.stencilZPass),void 0!==e.stencilWrite&&(this.stencilWrite=e.stencilWrite),void 0!==e.clippingPlanes){let t=e.clippingPlanes,i=null;if(null!==t){let e=t.length;i=Array(e);for(let s=0;s!==e;++s)i[s]=t[s].clone()}this.clippingPlanes=i}return void 0!==e.clipIntersection&&(this.clipIntersection=e.clipIntersection),void 0!==e.clipShadows&&(this.clipShadows=e.clipShadows),void 0!==e.shadowSide&&(this.shadowSide=e.shadowSide),void 0!==e.colorWrite&&(this.colorWrite=e.colorWrite),void 0!==e.precision&&(this.precision=e.precision),void 0!==e.polygonOffset&&(this.polygonOffset=e.polygonOffset),void 0!==e.polygonOffsetFactor&&(this.polygonOffsetFactor=e.polygonOffsetFactor),void 0!==e.polygonOffsetUnits&&(this.polygonOffsetUnits=e.polygonOffsetUnits),void 0!==e.dithering&&(this.dithering=e.dithering),void 0!==e.alphaTest&&(this.alphaTest=e.alphaTest),void 0!==e.alphaHash&&(this.alphaHash=e.alphaHash),void 0!==e.alphaToCoverage&&(this.alphaToCoverage=e.alphaToCoverage),void 0!==e.premultipliedAlpha&&(this.premultipliedAlpha=e.premultipliedAlpha),void 0!==e.forceSinglePass&&(this.forceSinglePass=e.forceSinglePass),void 0!==e.visible&&(this.visible=e.visible),void 0!==e.toneMapped&&(this.toneMapped=e.toneMapped),void 0!==e.userData&&(this.userData=JSON.parse(JSON.stringify(e.userData))),this.defines={STANDARD:""},void 0!==e.color&&this.color.copy(e.color),this.roughness=void 0!==e.roughness?e.roughness:1,this.metalness=void 0!==e.metalness?e.metalness:0,void 0!==e.map&&(this.map=e.map),void 0!==e.lightMap&&(this.lightMap=e.lightMap),void 0!==e.lightMapIntensity&&(this.lightMapIntensity=e.lightMapIntensity),void 0!==e.aoMap&&(this.aoMap=e.aoMap),void 0!==e.aoMapIntensity&&(this.aoMapIntensity=e.aoMapIntensity),void 0!==e.emissive&&this.emissive.copy(e.emissive),void 0!==e.emissiveMap&&(this.emissiveMap=e.emissiveMap),void 0!==e.emissiveIntensity&&(this.emissiveIntensity=e.emissiveIntensity),void 0!==e.bumpMap&&(this.bumpMap=e.bumpMap),void 0!==e.bumpScale&&(this.bumpScale=e.bumpScale),void 0!==e.normalMap&&(this.normalMap=e.normalMap),void 0!==e.normalMapType&&(this.normalMapType=e.normalMapType),void 0!==e.normalScale&&this.normalScale.copy(e.normalScale),void 0!==e.displacementMap&&(this.displacementMap=e.displacementMap),void 0!==e.displacementScale&&(this.displacementScale=e.displacementScale),void 0!==e.displacementBias&&(this.displacementBias=e.displacementBias),void 0!==e.roughnessMap&&(this.roughnessMap=e.roughnessMap),void 0!==e.metalnessMap&&(this.metalnessMap=e.metalnessMap),void 0!==e.alphaMap&&(this.alphaMap=e.alphaMap),void 0!==e.envMap&&(this.envMap=e.envMap),void 0!==e.envMapIntensity&&(this.envMapIntensity=e.envMapIntensity),void 0!==e.wireframe&&(this.wireframe=e.wireframe),void 0!==e.wireframeLinewidth&&(this.wireframeLinewidth=e.wireframeLinewidth),void 0!==e.wireframeLinecap&&(this.wireframeLinecap=e.wireframeLinecap),void 0!==e.wireframeLinejoin&&(this.wireframeLinejoin=e.wireframeLinejoin),void 0!==e.flatShading&&(this.flatShading=e.flatShading),void 0!==e.fog&&(this.fog=e.fog),this}}class b extends t.MeshDepthMaterial{constructor(e={}){e.depthPacking=t.RGBADepthPacking,super(e),this._data=e,this.debug=!1,m(this,"depth"),g(this,"depth")}}class S extends t.ShaderMaterial{constructor(e={}){super(e),this._data=e,this.debug=!1,g(this)}}class C extends t.MeshBasicMaterial{constructor(e){super(Object.assign({},e)),this.onBeforeCompile=e=>{f(e,this),e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`

                    vec4 p = vec4( transformed, 1.0 );
                    vec3 scale = vec3(0.0);

                    scale.x = length(modelMatrix[0]);
                    scale.y = length(modelMatrix[1]);
                    scale.z = length(modelMatrix[2]);

                    #ifdef USE_INSTANCING
                        p = instanceMatrix * vec4(0, 0, 0, 1.0);

                        scale.x = length(instanceMatrix[0]);
                        scale.y = length(instanceMatrix[1]);
                        scale.z = length(instanceMatrix[2]);

                    #endif
                    p.xyz =  billboardX( position.xyz , viewMatrix, p.xyz , scale );

                    vec4 mvPosition = modelViewMatrix * p;
                    gl_Position = projectionMatrix * mvPosition;

                    `),e.vertexShader=e.vertexShader.replace("void main() {",`
                    vec3 billboardX(vec3 v, mat4 view, vec3 center, vec3 size) {
                        vec3 look = cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 3000.0;
                        look.y = 0.0;
                        look = normalize(look);

                        vec3 billboardUp = vec3(0., 1., 0.);
                        vec3 billboardRight = cross(billboardUp, look);
                        vec3 pos = center + billboardRight * v.x * size.x + billboardUp * v.y * size.y;
                        return pos;
                    }
                    void main() {
                `)}}}e.s(["BillboardYMaterial",()=>C,"LineBasicMaterial",()=>y,"MeshBasicMaterial",()=>_,"MeshLambertMaterial",()=>M,"MeshShadowMaterial",()=>b,"MeshStandardMaterial",()=>x,"MeshToonMaterial",()=>w,"ShaderMaterial",()=>S,"ShaderOverride",()=>v],38520)},35884,e=>{"use strict";var t=e.i(24114),i=e.i(67217);function s(e){let s=new t.Box3;e.traverse(e=>{if(e.geometry)try{s.expandByObject(e)}catch(e){}});let a=s.getSize(new t.Vector3),r=i.MAXIMUM_VRM_BOX/a.y,o=s.clone().applyMatrix4(new t.Matrix4().makeScale(r,r,r));return{vrmSize:o.getSize(new t.Vector3),baseScaleRatio:r,vrmBBox:o}}e.s(["computeVrmBBox",()=>s])},31587,e=>{"use strict";var t=e.i(24114);function i(e,a=!1,r={}){let o=r.forceList||[],n=null!==e[0].index,l=new Set(Object.keys(e[0].attributes)),h=new Set;o.length>0?o.forEach(e=>{l.has(e)&&h.add(e)}):h=l;let d=new Set(Object.keys(e[0].morphAttributes)),c={},u={},p=e[0].morphTargetsRelative,f=new t.BufferGeometry,m=0;for(let t=0;t<e.length;++t){let i=e[t],s=0;if(n!==(null!==i.index))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let e in i.attributes)if(0!=o.length)o.includes(e)&&(void 0===c[e]&&(c[e]=[]),c[e].push(i.attributes[e]),s++);else{if(!h.has(e))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+'. All geometries must have compatible attributes; make sure "'+e+'" attribute exists among all geometries, or in none of them.'),null;void 0===c[e]&&(c[e]=[]),c[e].push(i.attributes[e]),s++}if(s!==h.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+". Make sure all geometries have the same number of attributes."),null;if(!0!==r.ignoreMorphTargets){if(p!==i.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let e in i.morphAttributes){if(!d.has(e))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+".  .morphAttributes must be consistent throughout all geometries."),null;void 0===u[e]&&(u[e]=[]),u[e].push(i.morphAttributes[e])}}if(a){let e;if(n)e=i.index.count;else{if(void 0===i.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+t+". The geometry must have either an index or a position attribute"),null;e=i.attributes.position.count}f.addGroup(m,e,t),m+=e}}if(n){let t=0,i=[];for(let s=0;s<e.length;++s){let a=e[s].index;for(let e=0;e<a.count;++e)i.push(a.getX(e)+t);t+=e[s].attributes.position.count}f.setIndex(i)}for(let e in c)if(0===o.length||o.includes(e)){let t=s(c[e]);if(!t)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+e+" attribute."),null;f.setAttribute(e,t)}for(let e in u){let t=u[e][0].length;if(0===t)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[e]=[];for(let i=0;i<t;++i){let t=[];for(let s=0;s<u[e].length;++s)t.push(u[e][s][i]);let a=s(t);if(!a)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+e+" morphAttribute."),null;f.morphAttributes[e].push(a)}}return f}function s(e){let i,s,a,r=-1,o=0;for(let t=0;t<e.length;++t){let n=e[t];if(void 0===i&&(i=n.array.constructor),i!==n.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===s&&(s=n.itemSize),s!==n.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===a&&(a=n.normalized),a!==n.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===r&&(r=n.gpuType),r!==n.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=n.count*s}let n=new i(o),l=new t.BufferAttribute(n,s,a),h=0;for(let t=0;t<e.length;++t){let i=e[t];if(i.isInterleavedBufferAttribute){let e=h/s;for(let t=0,a=i.count;t<a;t++)for(let a=0;a<s;a++){var d,c,u,p;let s=function(e,t,i){let s=e.array[t*e.itemSize+i];return e.normalized&&(s=function(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}(s,e.array)),s}(i,t,a);d=l,c=t+e,u=a,p=s,d.normalized&&(p=function(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(0xffffffff*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(0x7fffffff*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error("Invalid component type.")}}(p,d.array)),d.array[c*d.itemSize+u]=p}}else n.set(i.array,h);h+=i.count*s}return void 0!==r&&(l.gpuType=r),l}function a(e){let i,s=e.data.array.constructor,a=e.count,r=e.itemSize,o=e.normalized,n=new s(a*r);i=e.isInstancedInterleavedBufferAttribute?new t.InstancedBufferAttribute(n,r,o,e.meshPerAttribute):new t.BufferAttribute(n,r,o);for(let t=0;t<a;t++)i.setX(t,e.getX(t)),r>=2&&i.setY(t,e.getY(t)),r>=3&&i.setZ(t,e.getZ(t)),r>=4&&i.setW(t,e.getW(t));return i}function r(e){let t=e.attributes,i=e.morphTargets,s=new Map;for(let e in t){let i=t[e];i.isInterleavedBufferAttribute&&(s.has(i)||s.set(i,a(i)),t[e]=s.get(i))}for(let e in i){let t=i[e];t.isInterleavedBufferAttribute&&(s.has(t)||s.set(t,a(t)),i[e]=s.get(t))}}e.s(["deinterleaveGeometry",()=>r,"mergeBufferGeometries",()=>i])},84403,e=>{"use strict";var t=e.i(67217),i=e.i(47465),s=e.i(19972),a=e.i(25206),r=e.i(31587),o=e.i(40838),n=e.i(38520),l=e.i(24114),h=e.i(12110),d=l;let c=`
varying vec2 vUv;

uniform sampler2D tInput;

varying vec3 emissiveColor;

uniform float selected;

uniform float ratio;

varying vec3 vNormal;

 float when_gt(float x, float y) {
   return max(sign(x - y), 0.0);
 }

 vec2 correctRatio(vec2 inUv, float baseratio, float asp){

     return mix(
         vec2(
             inUv.x,
             inUv.y * baseratio / asp + .5 * ( 1. - baseratio / asp )
         ),
         vec2(
             inUv.x * asp / baseratio + .5 * ( 1. - asp / baseratio),
             inUv.y
         )
         ,when_gt(baseratio, asp)
     );
 }


#include <fog_pars_vertex>

void main() {

	vNormal = normal;

	emissiveColor =  mix( vec3(0.0), vec3(0.0, 1.0, 0.0), selected );

	vUv = correctRatio( uv, 1.0, ratio ) ;

    vec3 transformed = position;

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );


    #include <worldpos_vertex>

    #include <fog_vertex>


	gl_Position = projectionMatrix * modelViewMatrix * vec4( transformed, 1.0 );
}
`,u=`
varying vec2 vUv;
varying float sides;

varying vec3 emissiveColor;

uniform sampler2D tInput;

uniform float selected;

varying vec3 vNormal;

float when_gt(float x, float y) {
   return max(sign(x - y), 0.0);
}

#include <fog_pars_fragment>

void main() {

	vec4 final = texture2D(tInput, vUv);

	final.rgb *= (1.0 - selected);

	final = mix( vec4(emissiveColor, 1.0) ,final, final.a);

    gl_FragColor =  vec4(  mix( final.rgb, vec3((0.0 - selected)), when_gt( 0.5,  abs(vNormal.z) )), 1.0);

	#include <fog_fragment>

}
`;class p extends d.ShaderMaterial{constructor(e){let t={vertexShader:c,fragmentShader:u,uniforms:{tInput:{value:e.map},ratio:{value:e.ratio},selected:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,fog:!0};t.uniforms=Object.assign(t.uniforms,d.UniformsLib.fog),super(t)}}var f=e.i(62221),m=e.i(5814);let g=[1,1,.1],v=new l.MeshBasicMaterial({color:0}),_=null;class y extends f.default{placeholderId;constructor(e){const t=e.size||g,s=new p({map:(_||(_=i.Subsystems.textures?.textureLoader?i.Subsystems.textures.textureLoader.load(m.Assets.textures["art-placeholder"]):new l.Texture),_),ratio:t[0]/t[1]});super(new l.BoxGeometry(t[0],t[1],t[2]),s,{visibleOnMirror:!1,occlusionMaterial:v}),this.name="Placeholder",this.placeholderId=e.id}setSelected(e){this.material.uniforms.selected.value=+!!e}}let w=new class{create(e){return new y(e)}};function M(e,t){let i=0,s=null;for(;i<e.children.length;)e.children[i].name.toLowerCase()==t&&(s=e.children[i]),i++;return s}let x=/^((\d+)portal_preview$|portal_preview_(\d+))$/i;class b extends l.Group{portals={};placeholders={};portalsMixer=null;artworkScale=1;constructor(e){super(),this.opts=e,this.addEvents()}buildCollisionMesh(){let e=[];if(this.colliderMeshes.forEach(t=>{if(t.isMesh){t.updateMatrixWorld();let i=t.geometry.clone();i.applyMatrix4(t.matrixWorld),(0,r.deinterleaveGeometry)(i),e.push(i)}}),0==e.length)return;let i=(0,r.mergeBufferGeometries)(e,!1,{forceList:["position"],ignoreMorphTargets:!0}),s=new l.Mesh(i,new l.MeshBasicMaterial({color:0xff00ff,wireframe:!0}));return this.collisionMesh=s,t.DEBUG_PHYSICS&&o.default.add(s),s}update=e=>{this.mixer&&this.mixer.update(e),this.portalsMixer&&this.portalsMixer.update(e)};addEvents(){s.default.on(a.EngineEvents.PRE_RENDER,this.update)}removeEvents(){s.default.off(a.EngineEvents.PRE_RENDER,this.update)}async get(e){let{paths:s}=this.opts,{low:a,mid:r,high:o,low_compressed:h}=s,d=o;0===t.GPU_TIER.tier?d=a:1===t.GPU_TIER.tier&&(d=r),t.IS_MOBILE&&t.COMPRESSED_SUPPORT&&h&&(d=h);let c=await i.Subsystems.gltf.loadGLTF(d),u=[],p=[],f=[],m=[];c.scene.traverse(e=>{e.name.includes("Portal_Preview_")&&f.push(e),(e.name.includes("Portal_Door_")||e.name.includes("Portal_Mesh_"))&&m.push(e)}),this.mixer=new l.AnimationMixer(c.scene),this.portalsMixer=new l.AnimationMixer(c.scene),f.forEach(e=>{let t=x.exec(e.name);this.portals[e.name]={mesh:e,door:m.find(e=>e.name.includes(`Portal_Door_${t?.[3]}`)),animations:{open:c.animations.filter(e=>e.name.includes(`Portal_Open_${t?.[3]}`)).map(e=>this.portalsMixer.clipAction(e)),close:c.animations.filter(e=>e.name.includes(`Portal_Close_${t?.[3]}`)).map(e=>this.portalsMixer.clipAction(e))}}});let g=M(c.scene,"grass");g?.traverse?.(e=>{e.material&&(e.material=new n.BillboardYMaterial(e.material))});let v=M(c.scene,"floor");v?.traverse?.(e=>{e.material&&u.push(e)});let _=M(c.scene,"floor_invisible");_?.traverse?.(e=>{e.material&&(u.push(e),e.visible=!1)}),c.scene.remove(_);let y=M(c.scene,"collision");y?.traverse(e=>{e.material&&u.push(e)});let b=M(c.scene,"collision_invisible");b?.traverse(e=>{e.material&&u.push(e),e.visible=!1});let S=M(c.scene,"placeholder");S?.traverse?.(e=>{e.material&&p.push(e)}),p.forEach(e=>{e.parent.remove(e)}),p.forEach(e=>{let t=this.placeholderId(e),i=w.create({id:t,size:this.opts.params?.placeholderSize});e.getWorldPosition(i.position),e.getWorldQuaternion(i.quaternion),e.getWorldScale(i.scale),this.opts.params?.version===1&&i.scale.setScalar(1),i.name=e.name,i.visible=!1,this.placeholders[t]=i,c.scene.add(i)}),this.scene=c.scene,this.colliderMeshes=u,this.add(c.scene),c.animations.filter(e=>!e.name.toLowerCase().includes("portal_")).forEach(e=>{this.mixer.clipAction(e).play()}),this.artworkScale=this.getArtworkScale()}placeholderId(e){let t=e.position,i=e.rotation;return t.x.toFixed(2)+"X"+t.y.toFixed(2)+"X"+t.z.toFixed(2)+"X"+i.x.toFixed(2)+"X"+i.y.toFixed(2)+"X"+i.z.toFixed(2)}getArtworkScale(){return 200/(this.opts.params?.artworkScale??15)}destroy(){this.mixer?.stopAllAction(),this.mixer=null,this.portalsMixer?.stopAllAction(),this.portalsMixer=null,this.placeholders={},this.portals={},this.removeEvents(),(0,h.disposeObject3D)(this)}}let S=new class{async get(e){return this.wrapper=new b(e),await this.wrapper.get(),this.wrapper}dispose(){this.wrapper.dispose()}};var C=e.i(93483);class E extends C.Component3D{_destination=null;async init(){this.data.paths&&(this.data.paths.high||this.data.paths.mid||this.data.paths.low)&&(this._destination=await S.get(this.data),this.add(this._destination))}get portals(){return this._destination?.portals??{}}get placeholders(){return this._destination?.placeholders??{}}get portalsMixer(){return this._destination?.portalsMixer??null}get artworkScale(){return this._destination?.artworkScale??1}getCollisionMesh(){return this._destination?.buildCollisionMesh()}async onDataChange(e){!e.isProgress&&this.data.paths?.high&&(this._destination&&(this._destination.destroy(),this.remove(this._destination),this._destination=null),await this.init())}dispose(){super.dispose(),this._destination?.destroy()}}e.s(["DestinationComponent",()=>E],84403)},39758,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(67217);class a extends t.Component3D{_mesh=null;async init(){s.IS_EDIT_MODE&&(this._mesh=new i.Mesh(new i.BoxGeometry(1,1,1),new i.MeshBasicMaterial({color:0xff0000})),this.add(this._mesh),this._mesh.visible=!1),this.on(this.EVENTS.CHILD_ADDED,this._update3D),this.on(this.EVENTS.CHILD_REMOVED,this._update3D),this._update3D()}_update3D=()=>{s.IS_EDIT_MODE&&(this._mesh.visible=0==this.childComponents.length)};onDataChange(e){this._update3D(),s.IS_EDIT_MODE&&!e?.isProgress&&this.childComponents.length>0&&(0,s.SET_SHADOW_NEEDS_UPDATE)(!0)}dispose(){this.off(this.EVENTS.CHILD_ADDED,this._update3D),this.off(this.EVENTS.CHILD_REMOVED,this._update3D)}_childBBox=new i.Box3;getCollisionMesh(){return this._mesh}_getBBoxImp(e){let t=this._childBBox;return this.childComponents.forEach(i=>{i.updateMatrixWorld(!1),i.getBBox(t),e.union(t)}),e}}e.s(["GroupComponent",()=>a])},66116,e=>{"use strict";var t=e.i(24114);e.i(28413);var i=e.i(48944);function s(e){switch(e.type){case"plane":{let{width:i,height:s}=e.boxParams??{};return new t.PlaneGeometry(i||1,s||1)}case"box":{let{width:i,height:s,depth:a}=e.boxParams??{};return new t.BoxGeometry(i||1,s||1,a||1)}case"sphere":{let{radius:i,widthSegments:s,heightSegments:a}=e.sphereParams;return new t.SphereGeometry(i,s,a)}case"cylinder":{let{radiusTop:i,radiusBottom:s,height:a,radialSegments:r,heightSegments:o,openEnded:n}=e.cylinderParams;return new t.CylinderGeometry(i,s,a,r,o,n)}case"dome":{let{radius:i,widthSegments:s,heightSegments:a}=e.sphereParams;return new t.SphereGeometry(i,s,a,0,2*Math.PI,0,.5*Math.PI)}default:return console.error(`Unknown geometry type: ${e.type}`),new t.BoxGeometry}}function a(e,t){if("sphere"===e.type)return i.COLLIDER_TYPES.SPHERE;if("BoxGeometry"===t.type)return i.COLLIDER_TYPES.CUBE;if("CylinderGeometry"===t.type){let e=t.parameters;if(e.radiusTop===e.radiusBottom)return i.COLLIDER_TYPES.CYLINDER}}e.s(["createMeshGeometry",()=>s,"getMeshColliderType",()=>a])},89782,e=>{"use strict";var t=e.i(32845),i=e.i(24114);i.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:t.default.resolution,dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},i.ShaderLib.line={uniforms:i.UniformsUtils.merge([i.UniformsLib.common,i.UniformsLib.fog,i.UniformsLib.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				// get the offset direction as perpendicular to the view vector
				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 offset;
				if ( position.y < 0.5 ) {

					offset = normalize( cross( start.xyz, worldDir ) );

				} else {

					offset = normalize( cross( end.xyz, worldDir ) );

				}

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// extend the line bounds to encompass  endcaps
					start.xyz += - worldDir * linewidth * 0.5;
					end.xyz += worldDir * linewidth * 0.5;

					// shift the position of the quad so it hugs the forward edge of the line
					offset.xy -= dir * forwardOffset;
					offset.z += 0.5;

				#endif

				// endcaps
				if ( position.y > 1.0 || position.y < 0.0 ) {

					offset.xy += dir * 2.0 * forwardOffset;

				}

				// adjust for linewidth
				offset *= linewidth * 0.5;

				// set the world position
				worldPos = ( position.y < 0.5 ) ? start : end;
				worldPos.xyz += offset;

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			vec4 worldPosition = modelMatrix * vec4( instanceStart, 1.0 );

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>

			// The engine's fog chunk (xtend/override/fog-vertex) reads the
			// local vertex position from 'transformed', which lines don't
			// otherwise declare: without it this shader fails to compile and
			// the line is never drawn.
			vec3 transformed = ( position.y < 0.5 ) ? instanceStart : instanceEnd;

			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};let s=i.ShaderLib.line;class a extends i.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:i.UniformsUtils.clone(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.uniforms.resolution=t.default.resolution,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}e.s(["LineMaterial2",()=>a])},50738,e=>{e.v("/opengeoworld/world/_next/static/media/navmesh.worker.690451b2.ts")},35839,e=>{e.v(e.b(["static/chunks/403690c3ea803e15.js","static/chunks/d9999a8021fb3d03.js","static/chunks/turbopack-d7ef449597641a62.js"]))},15059,92281,e=>{"use strict";var t=e.i(93483);e.i(33474);var i=e.i(96162),s=e.i(24114),a=e.i(48866),r=e.i(19972),o=e.i(25206),n=e.i(89782),l=s,h=e.i(39633),d=e.i(12110),c=e.i(26244);let u={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class p{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new S(e)}),this.register(function(e){return new C(e)}),this.register(function(e){return new D(e)}),this.register(function(e){return new I(e)}),this.register(function(e){return new L(e)}),this.register(function(e){return new P(e)}),this.register(function(e){return new E(e)}),this.register(function(e){return new T(e)}),this.register(function(e){return new A(e)}),this.register(function(e){return new O(e)}),this.register(function(e){return new R(e)}),this.register(function(e){return new U(e)}),this.register(function(e){return new N(e)}),this.register(function(e){return new H(e)})}register(e){return -1===this.pluginCallbacks.indexOf(e)&&this.pluginCallbacks.push(e),this}unregister(e){return -1!==this.pluginCallbacks.indexOf(e)&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){let a=new b,r=[];for(let e=0,t=this.pluginCallbacks.length;e<t;e++)r.push(this.pluginCallbacks[e](a));a.setPlugins(r),a.setTextureUtils(this.textureUtils),a.writeAsync(e,t,s).catch(i)}parseAsync(e,t){let i=this;return new Promise(function(s,a){i.parse(e,s,a,t)})}}let f="KHR_mesh_quantization",m={};m[s.NearestFilter]=9728,m[s.NearestMipmapNearestFilter]=9984,m[s.NearestMipmapLinearFilter]=9986,m[s.LinearFilter]=9729,m[s.LinearMipmapNearestFilter]=9985,m[s.LinearMipmapLinearFilter]=9987,m[s.ClampToEdgeWrapping]=33071,m[s.RepeatWrapping]=10497,m[s.MirroredRepeatWrapping]=33648;let g={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},v=new s.Color;function _(e,t){return e.length===t.length&&e.every(function(e,i){return e===t[i]})}function y(e){return 4*Math.ceil(e/4)}function w(e,t=0){let i=y(e.byteLength);if(i!==e.byteLength){let s=new Uint8Array(i);if(s.set(new Uint8Array(e)),0!==t)for(let a=e.byteLength;a<i;a++)s[a]=t;return s.buffer}return e}function M(){return"u"<typeof document&&"u">typeof OffscreenCanvas?new OffscreenCanvas(1,1):document.createElement("canvas")}function x(e,t){let i;return void 0!==e.toBlob?new Promise(i=>e.toBlob(i,t)):("image/jpeg"===t?i=.92:"image/webp"===t&&(i=.8),e.convertToBlob({type:t,quality:i}))}class b{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+s.REVISION}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this.buffers,a=this.json;i=this.options;let r=this.extensionsUsed,o=this.extensionsRequired,n=new Blob(s,{type:"application/octet-stream"}),l=Object.keys(r),h=Object.keys(o);if(l.length>0&&(a.extensionsUsed=l),h.length>0&&(a.extensionsRequired=h),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=n.size),!0===i.binary){let e=new FileReader;e.readAsArrayBuffer(n),e.onloadend=function(){var i;let s=w(e.result),r=new DataView(new ArrayBuffer(8));r.setUint32(0,s.byteLength,!0),r.setUint32(4,5130562,!0);let o=w((i=JSON.stringify(a),new TextEncoder().encode(i).buffer),32),n=new DataView(new ArrayBuffer(8));n.setUint32(0,o.byteLength,!0),n.setUint32(4,0x4e4f534a,!0);let l=new ArrayBuffer(12),h=new DataView(l);h.setUint32(0,0x46546c67,!0),h.setUint32(4,2,!0);let d=12+n.byteLength+o.byteLength+r.byteLength+s.byteLength;h.setUint32(8,d,!0);let c=new Blob([l,n,o,r,s],{type:"application/octet-stream"}),u=new FileReader;u.readAsArrayBuffer(c),u.onloadend=function(){t(u.result)}}}else if(a.buffers&&a.buffers.length>0){let e=new FileReader;e.readAsDataURL(n),e.onloadend=function(){let i=e.result;a.buffers[0].uri=i,t(a)}}else t(a)}serializeUserData(e,t){if(0===Object.keys(e.userData).length)return;let i=this.options,s=this.extensionsUsed;try{let a=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&a.gltfExtensions){for(let e in void 0===t.extensions&&(t.extensions={}),a.gltfExtensions)t.extensions[e]=a.gltfExtensions[e],s[e]=!0;delete a.gltfExtensions}Object.keys(a).length>0&&(t.extras=a)}catch(t){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+t.message)}}getUID(e,t=!1){if(!1===this.uids.has(e)){let t=new Map;t.set(!0,this.uid++),t.set(!1,this.uid++),this.uids.set(e,t)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let t=new s.Vector3;for(let i=0,s=e.count;i<s;i++)if(Math.abs(t.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let i=e.clone(),a=new s.Vector3;for(let e=0,t=i.count;e<t;e++)a.fromBufferAttribute(i,e),0===a.x&&0===a.y&&0===a.z?a.setX(1):a.normalize(),i.setXYZ(e,a.x,a.y,a.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1,s={};(0!==t.offset.x||0!==t.offset.y)&&(s.offset=t.offset.toArray(),i=!0),0!==t.rotation&&(s.rotation=t.rotation,i=!0),(1!==t.repeat.x||1!==t.repeat.y)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(e){return e.colorSpace===s.SRGBColorSpace?function(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}:function(e){return e}}e instanceof s.CompressedTexture&&(e=await this.decompressTextureAsync(e)),t instanceof s.CompressedTexture&&(t=await this.decompressTextureAsync(t));let a=e?e.image:null,r=t?t.image:null,o=Math.max(a?a.width:0,r?r.width:0),n=Math.max(a?a.height:0,r?r.height:0),l=M();l.width=o,l.height=n;let h=l.getContext("2d",{willReadFrequently:!0});h.fillStyle="#00ffff",h.fillRect(0,0,o,n);let d=h.getImageData(0,0,o,n);if(a){h.drawImage(a,0,0,o,n);let t=i(e),s=h.getImageData(0,0,o,n).data;for(let e=2;e<s.length;e+=4)d.data[e]=256*t(s[e]/256)}if(r){h.drawImage(r,0,0,o,n);let e=i(t),s=h.getImageData(0,0,o,n).data;for(let t=1;t<s.length;t+=4)d.data[t]=256*e(s[t]/256)}h.putImageData(d,0,0);let c=(e||t).clone();return c.source=new s.Source(l),c.colorSpace=s.NoColorSpace,c.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),c}async decompressTextureAsync(e,t=1/0){if(null===this.textureUtils)throw Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,a,r){let o,n=this.json;switch(!n.bufferViews&&(n.bufferViews=[]),t){case 5120:case 5121:o=1;break;case 5122:case 5123:o=2;break;default:o=4}let l=e.itemSize*o;34962===r&&(l=4*Math.ceil(l/4));let h=y(a*l),d=new DataView(new ArrayBuffer(h)),c=0;for(let r=i;r<i+a;r++){for(let i=0;i<e.itemSize;i++){let a;e.itemSize>4?a=e.array[r*e.itemSize+i]:(0===i?a=e.getX(r):1===i?a=e.getY(r):2===i?a=e.getZ(r):3===i&&(a=e.getW(r)),!0===e.normalized&&(a=s.MathUtils.normalize(a,e.array))),5126===t?d.setFloat32(c,a,!0):5124===t?d.setInt32(c,a,!0):5125===t?d.setUint32(c,a,!0):5122===t?d.setInt16(c,a,!0):5123===t?d.setUint16(c,a,!0):5120===t?d.setInt8(c,a):5121===t&&d.setUint8(c,a),c+=o}c%l!=0&&(c+=l-c%l)}let u={buffer:this.processBuffer(d.buffer),byteOffset:this.byteOffset,byteLength:h};return void 0!==r&&(u.target=r),34962===r&&(u.byteStride=l),this.byteOffset+=h,n.bufferViews.push(u),{id:n.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){let a=new FileReader;a.readAsArrayBuffer(e),a.onloadend=function(){let e=w(a.result),r={buffer:t.processBuffer(e),byteOffset:t.byteOffset,byteLength:e.byteLength};t.byteOffset+=e.byteLength,s(i.bufferViews.push(r)-1)}})}processAccessor(e,t,i,a){let r,o,n=this.json;if(e.array.constructor===Float32Array)r=5126;else if(e.array.constructor===Int32Array)r=5124;else if(e.array.constructor===Uint32Array)r=5125;else if(e.array.constructor===Int16Array)r=5122;else if(e.array.constructor===Uint16Array)r=5123;else if(e.array.constructor===Int8Array)r=5120;else if(e.array.constructor===Uint8Array)r=5121;else throw Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(void 0===i&&(i=0),(void 0===a||a===1/0)&&(a=e.count),0===a)return null;let l=function(e,t,i){let a={min:Array(e.itemSize).fill(1/0),max:Array(e.itemSize).fill(-1/0)};for(let r=t;r<t+i;r++)for(let t=0;t<e.itemSize;t++){let i;e.itemSize>4?i=e.array[r*e.itemSize+t]:(0===t?i=e.getX(r):1===t?i=e.getY(r):2===t?i=e.getZ(r):3===t&&(i=e.getW(r)),!0===e.normalized&&(i=s.MathUtils.normalize(i,e.array))),a.min[t]=Math.min(a.min[t],i),a.max[t]=Math.max(a.max[t],i)}return a}(e,i,a);void 0!==t&&(o=e===t.index?34963:34962);let h=this.processBufferView(e,r,i,a,o),d={bufferView:h.id,byteOffset:h.byteOffset,componentType:r,count:a,max:l.max,min:l.min,type:{1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"}[e.itemSize]};return!0===e.normalized&&(d.normalized=!0),n.accessors||(n.accessors=[]),n.accessors.push(d)-1}processImage(e,t,i,a="image/png"){if(null!==e){let r=this,o=r.cache,n=r.json,l=r.options,h=r.pending;o.images.has(e)||o.images.set(e,{});let d=o.images.get(e),c=a+":flipY/"+i.toString();if(void 0!==d[c])return d[c];n.images||(n.images=[]);let u={mimeType:a},p=M();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let f=p.getContext("2d",{willReadFrequently:!0});if(!0===i&&(f.translate(0,p.height),f.scale(1,-1)),void 0!==e.data){t!==s.RGBAFormat&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let i=new Uint8ClampedArray(e.height*e.width*4);for(let t=0;t<i.length;t+=4)i[t+0]=e.data[t+0],i[t+1]=e.data[t+1],i[t+2]=e.data[t+2],i[t+3]=e.data[t+3];f.putImageData(new ImageData(i,e.width,e.height),0,0)}else if("u">typeof HTMLImageElement&&e instanceof HTMLImageElement||"u">typeof HTMLCanvasElement&&e instanceof HTMLCanvasElement||"u">typeof ImageBitmap&&e instanceof ImageBitmap||"u">typeof OffscreenCanvas&&e instanceof OffscreenCanvas)f.drawImage(e,0,0,p.width,p.height);else throw Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");!0===l.binary?h.push(x(p,a).then(e=>r.processBufferViewImage(e)).then(e=>{u.bufferView=e})):void 0!==p.toDataURL?u.uri=p.toDataURL(a):h.push(x(p,a).then(e=>new FileReader().readAsDataURL(e)).then(e=>{u.uri=e}));let m=n.images.push(u)-1;return d[c]=m,m}throw Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let i={magFilter:m[e.magFilter],minFilter:m[e.minFilter],wrapS:m[e.wrapS],wrapT:m[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){let t=this.options,i=this.cache,a=this.json;if(i.textures.has(e))return i.textures.get(e);a.textures||(a.textures=[]),e instanceof s.CompressedTexture&&(e=await this.decompressTextureAsync(e,t.maxTextureSize));let r=e.userData.mimeType;"image/webp"===r&&(r="image/png");let o={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,r)};e.name&&(o.name=e.name),await this._invokeAllAsync(async function(t){t.writeTexture&&await t.writeTexture(e,o)});let n=a.textures.push(o)-1;return i.textures.set(e,n),n}async processMaterialAsync(e){let t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let a={pbrMetallicRoughness:{}};!0!==e.isMeshStandardMaterial&&!0!==e.isMeshBasicMaterial&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(_(r,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let t=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),i={index:await this.processTextureAsync(t),texCoord:t.channel};this.applyTextureTransform(i,t),a.pbrMetallicRoughness.metallicRoughnessTexture=i}if(e.map){let t={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(t,e.map),a.pbrMetallicRoughness.baseColorTexture=t}if(e.emissive){let t=e.emissive;if(Math.max(t.r,t.g,t.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let t={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(t,e.emissiveMap),a.emissiveTexture=t}}if(e.normalMap){let t={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&1!==e.normalScale.x&&(t.scale=e.normalScale.x),this.applyTextureTransform(t,e.normalMap),a.normalTexture=t}if(e.aoMap){let t={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};1!==e.aoMapIntensity&&(t.strength=e.aoMapIntensity),this.applyTextureTransform(t,e.aoMap),a.occlusionTexture=t}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===s.DoubleSide&&(a.doubleSided=!0),""!==e.name&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(t){t.writeMaterialAsync&&await t.writeMaterialAsync(e,a)});let o=i.materials.push(a)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t,i=this.cache,a=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let t=0,i=e.material.length;t<i;t++)r.push(e.material[t].uuid);else r.push(e.material.uuid);let o=r.join(":");if(i.meshes.has(o))return i.meshes.get(o);let n=e.geometry;t=e.isLineSegments?1:e.isLineLoop?2:e.isLine?3:e.isPoints?0:e.material.wireframe?1:4;let l={},h={},d=[],c=[],u={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=n.getAttribute("normal");void 0===f||this.isNormalizedNormalAttribute(f)||(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),n.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let m=null;for(let e in n.attributes){if("morph"===e.slice(0,5))continue;let t=n.attributes[e];if(e=u[e]||e.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(e)||(e="_"+e),i.attributes.has(this.getUID(t))){h[e]=i.attributes.get(this.getUID(t));continue}m=null;let a=t.array;"JOINTS_0"!==e||a instanceof Uint16Array||a instanceof Uint8Array?(a instanceof Uint32Array||a instanceof Int32Array)&&!e.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${e}" converted to type FLOAT.`),m=p.Utils.toFloat32BufferAttribute(t)):(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),m=new s.BufferAttribute(new Uint16Array(a),t.itemSize,t.normalized));let r=this.processAccessor(m||t,n);null!==r&&(e.startsWith("_")||this.detectMeshQuantization(e,t),h[e]=r,i.attributes.set(this.getUID(t),r))}if(void 0!==f&&n.setAttribute("normal",f),0===Object.keys(h).length)return null;if(void 0!==e.morphTargetInfluences&&e.morphTargetInfluences.length>0){let t=[],s=[],a={};if(void 0!==e.morphTargetDictionary)for(let t in e.morphTargetDictionary)a[e.morphTargetDictionary[t]]=t;for(let r=0;r<e.morphTargetInfluences.length;++r){let o={},l=!1;for(let e in n.morphAttributes){if("position"!==e&&"normal"!==e){l||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),l=!0);continue}let t=n.morphAttributes[e][r],s=e.toUpperCase(),a=n.attributes[e];if(i.attributes.has(this.getUID(t,!0))){o[s]=i.attributes.get(this.getUID(t,!0));continue}let h=t.clone();if(!n.morphTargetsRelative)for(let e=0,i=t.count;e<i;e++)for(let i=0;i<t.itemSize;i++)0===i&&h.setX(e,t.getX(e)-a.getX(e)),1===i&&h.setY(e,t.getY(e)-a.getY(e)),2===i&&h.setZ(e,t.getZ(e)-a.getZ(e)),3===i&&h.setW(e,t.getW(e)-a.getW(e));o[s]=this.processAccessor(h,n),i.attributes.set(this.getUID(a,!0),o[s])}c.push(o),t.push(e.morphTargetInfluences[r]),void 0!==e.morphTargetDictionary&&s.push(a[r])}l.weights=t,s.length>0&&(l.extras={},l.extras.targetNames=s)}let g=Array.isArray(e.material);if(g&&0===n.groups.length)return null;let v=!1;if(g&&null===n.index){let e=[];for(let t=0,i=n.attributes.position.count;t<i;t++)e[t]=t;n.setIndex(e),v=!0}let _=g?e.material:[e.material],y=g?n.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let e=0,s=y.length;e<s;e++){let s={mode:t,attributes:h};if(this.serializeUserData(n,s),c.length>0&&(s.targets=c),null!==n.index){let t=this.getUID(n.index);(void 0!==y[e].start||void 0!==y[e].count)&&(t+=":"+y[e].start+":"+y[e].count),i.attributes.has(t)?s.indices=i.attributes.get(t):(s.indices=this.processAccessor(n.index,n,y[e].start,y[e].count),i.attributes.set(t,s.indices)),null===s.indices&&delete s.indices}let a=await this.processMaterialAsync(_[y[e].materialIndex]);null!==a&&(s.material=a),d.push(s)}!0===v&&n.setIndex(null),l.primitives=d,a.meshes||(a.meshes=[]),await this._invokeAllAsync(function(t){t.writeMesh&&t.writeMesh(e,l)});let w=a.meshes.push(l)-1;return i.meshes.set(o,w),w}detectMeshQuantization(e,t){let i;if(this.extensionsUsed[f])return;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");let s=e.split("_",1)[0];u[s]&&u[s].includes(i)&&(this.extensionsUsed[f]=!0,this.extensionsRequired[f]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let i=e.isOrthographicCamera,a={type:i?"orthographic":"perspective"};return i?a.orthographic={xmag:2*e.right,ymag:2*e.top,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:a.perspective={aspectRatio:e.aspect,yfov:s.MathUtils.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},""!==e.name&&(a.name=e.type),t.cameras.push(a)-1}processAnimation(e,t){let i=this.json,a=this.nodeMap;i.animations||(i.animations=[]);let r=(e=p.Utils.mergeMorphTargetTracks(e.clone(),t)).tracks,o=[],n=[];for(let e=0;e<r.length;++e){let i,l=r[e],h=s.PropertyBinding.parseTrackName(l.name),d=s.PropertyBinding.findNode(t,h.nodeName),c=g[h.propertyName];if("bones"===h.objectName&&(d=!0===d.isSkinnedMesh?d.skeleton.getBoneByName(h.objectIndex):void 0),!d||!c){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',l.name);continue}let u=l.values.length/l.times.length;c===g.morphTargetInfluences&&(u/=d.morphTargetInfluences.length),!0===l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline?(i="CUBICSPLINE",u/=3):i=l.getInterpolation()===s.InterpolateDiscrete?"STEP":"LINEAR",n.push({input:this.processAccessor(new s.BufferAttribute(l.times,1)),output:this.processAccessor(new s.BufferAttribute(l.values,u)),interpolation:i}),o.push({sampler:n.length-1,target:{node:a.get(d),path:c}})}return i.animations.push({name:e.name||"clip_"+i.animations.length,samplers:n,channels:o}),i.animations.length-1}processSkin(e){let t=this.json,i=this.nodeMap,a=t.nodes[i.get(e)],r=e.skeleton;if(void 0===r)return null;let o=e.skeleton.bones[0];if(void 0===o)return null;let n=[],l=new Float32Array(16*r.bones.length),h=new s.Matrix4;for(let t=0;t<r.bones.length;++t)n.push(i.get(r.bones[t])),h.copy(r.boneInverses[t]),h.multiply(e.bindMatrix).toArray(l,16*t);return void 0===t.skins&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new s.BufferAttribute(l,16)),joints:n,skeleton:i.get(o)}),a.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let a={};if(i.trs){let t=e.quaternion.toArray(),i=e.position.toArray(),s=e.scale.toArray();_(t,[0,0,0,1])||(a.rotation=t),_(i,[0,0,0])||(a.translation=i),_(s,[1,1,1])||(a.scale=s)}else e.matrixAutoUpdate&&e.updateMatrix(),!1===_(e.matrix.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])&&(a.matrix=e.matrix.elements);if(""!==e.name&&(a.name=String(e.name)),this.serializeUserData(e,a),e.isMesh||e.isLine||e.isPoints){let t=await this.processMeshAsync(e);null!==t&&(a.mesh=t)}else e.isCamera&&(a.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){let t=[];for(let s=0,a=e.children.length;s<a;s++){let a=e.children[s];if(a.visible||!1===i.onlyVisible){let e=await this.processNodeAsync(a);null!==e&&t.push(e)}}t.length>0&&(a.children=t)}await this._invokeAllAsync(function(t){t.writeNode&&t.writeNode(e,a)});let r=t.nodes.push(a)-1;return s.set(e,r),r}async processSceneAsync(e){let t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};""!==e.name&&(s.name=e.name),t.scenes.push(s);let a=[];for(let t=0,s=e.children.length;t<s;t++){let s=e.children[t];if(s.visible||!1===i.onlyVisible){let e=await this.processNodeAsync(s);null!==e&&a.push(e)}}a.length>0&&(s.nodes=a),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new s.Scene;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(t){t.beforeParse&&t.beforeParse(e)});let i=[];for(let t=0;t<e.length;t++)e[t]instanceof s.Scene?await this.processSceneAsync(e[t]):i.push(e[t]);i.length>0&&await this.processObjectsAsync(i);for(let e=0;e<this.skins.length;++e)this.processSkin(this.skins[e]);for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);await this._invokeAllAsync(function(t){t.afterParse&&t.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}}class S{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight)return void console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);let i=this.writer,s=i.json,a=i.extensionsUsed,r={};e.name&&(r.name=e.name),r.color=e.color.toArray(),r.intensity=e.intensity,e.isDirectionalLight?r.type="directional":e.isPointLight?(r.type="point",e.distance>0&&(r.range=e.distance)):e.isSpotLight&&(r.type="spot",e.distance>0&&(r.range=e.distance),r.spot={},r.spot.innerConeAngle=(1-e.penumbra)*e.angle,r.spot.outerConeAngle=e.angle),void 0!==e.decay&&2!==e.decay&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||0!==e.target.position.x||0!==e.target.position.y||-1!==e.target.position.z)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),a[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},a[this.name]=!0);let o=s.extensions[this.name].lights;o.push(r),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}}class C{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class E{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0===e.clearcoat)return;let i=this.writer,s=i.extensionsUsed,a={};if(a.clearcoatFactor=e.clearcoat,e.clearcoatMap){let t={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(t,e.clearcoatMap),a.clearcoatTexture=t}if(a.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let t={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(t,e.clearcoatRoughnessMap),a.clearcoatRoughnessTexture=t}if(e.clearcoatNormalMap){let t={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};1!==e.clearcoatNormalScale.x&&(t.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(t,e.clearcoatNormalMap),a.clearcoatNormalTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class T{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0===e.dispersion)return;let i=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class A{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0===e.iridescence)return;let i=this.writer,s=i.extensionsUsed,a={};if(a.iridescenceFactor=e.iridescence,e.iridescenceMap){let t={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(t,e.iridescenceMap),a.iridescenceTexture=t}if(a.iridescenceIor=e.iridescenceIOR,a.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let t={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(t,e.iridescenceThicknessMap),a.iridescenceThicknessTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class D{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0===e.transmission)return;let i=this.writer,s=i.extensionsUsed,a={};if(a.transmissionFactor=e.transmission,e.transmissionMap){let t={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(t,e.transmissionMap),a.transmissionTexture=t}t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class I{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0===e.transmission)return;let i=this.writer,s=i.extensionsUsed,a={};if(a.thicknessFactor=e.thickness,e.thicknessMap){let t={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(t,e.thicknessMap),a.thicknessTexture=t}e.attenuationDistance!==1/0&&(a.attenuationDistance=e.attenuationDistance),a.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class L{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||1.5===e.ior)return;let i=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class P{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||1===e.specularIntensity&&e.specularColor.equals(v)&&!e.specularIntensityMap&&!e.specularColorMap)return;let i=this.writer,s=i.extensionsUsed,a={};if(e.specularIntensityMap){let t={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(t,e.specularIntensityMap),a.specularTexture=t}if(e.specularColorMap){let t={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(t,e.specularColorMap),a.specularColorTexture=t}a.specularFactor=e.specularIntensity,a.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class O{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0==e.sheen)return;let i=this.writer,s=i.extensionsUsed,a={};if(e.sheenRoughnessMap){let t={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(t,e.sheenRoughnessMap),a.sheenRoughnessTexture=t}if(e.sheenColorMap){let t={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(t,e.sheenColorMap),a.sheenColorTexture=t}a.sheenRoughnessFactor=e.sheenRoughness,a.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class R{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||0==e.anisotropy)return;let i=this.writer,s=i.extensionsUsed,a={};if(e.anisotropyMap){let t={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(t,e.anisotropyMap),a.anisotropyTexture=t}a.anisotropyStrength=e.anisotropy,a.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class U{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||1===e.emissiveIntensity)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}}class N{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||1===e.bumpScale&&!e.bumpMap)return;let i=this.writer,s=i.extensionsUsed,a={};if(e.bumpMap){let t={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(t,e.bumpMap),a.bumpTexture=t}a.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=a,s[this.name]=!0}}class H{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let i=this.writer,a=new Float32Array(3*e.count),r=new Float32Array(4*e.count),o=new Float32Array(3*e.count),n=new s.Matrix4,l=new s.Vector3,h=new s.Quaternion,d=new s.Vector3;for(let t=0;t<e.count;t++)e.getMatrixAt(t,n),n.decompose(l,h,d),l.toArray(a,3*t),h.toArray(r,4*t),d.toArray(o,3*t);let c={TRANSLATION:i.processAccessor(new s.BufferAttribute(a,3)),ROTATION:i.processAccessor(new s.BufferAttribute(r,4)),SCALE:i.processAccessor(new s.BufferAttribute(o,3))};e.instanceColor&&(c._COLOR_0=i.processAccessor(e.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:c},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}}p.Utils={insertKeyframe:function(e,t){let i,s=e.getValueSize(),a=new e.TimeBufferType(e.times.length+1),r=new e.ValueBufferType(e.values.length+s),o=e.createInterpolant(new e.ValueBufferType(s));if(0===e.times.length){a[0]=t;for(let e=0;e<s;e++)r[e]=0;i=0}else if(t<e.times[0]){if(.001>Math.abs(e.times[0]-t))return 0;a[0]=t,a.set(e.times,1),r.set(o.evaluate(t),0),r.set(e.values,s),i=0}else if(t>e.times[e.times.length-1]){if(.001>Math.abs(e.times[e.times.length-1]-t))return e.times.length-1;a[a.length-1]=t,a.set(e.times,0),r.set(e.values,0),r.set(o.evaluate(t),e.values.length),i=a.length-1}else for(let n=0;n<e.times.length;n++){if(.001>Math.abs(e.times[n]-t))return n;if(e.times[n]<t&&e.times[n+1]>t){a.set(e.times.slice(0,n+1),0),a[n+1]=t,a.set(e.times.slice(n+1),n+2),r.set(e.values.slice(0,(n+1)*s),0),r.set(o.evaluate(t),(n+1)*s),r.set(e.values.slice((n+1)*s),(n+2)*s),i=n+1;break}}return e.times=a,e.values=r,i},mergeMorphTargetTracks:function(e,t){let i=[],a={},r=e.tracks;for(let e=0;e<r.length;++e){let o,n=r[e],l=s.PropertyBinding.parseTrackName(n.name),h=s.PropertyBinding.findNode(t,l.nodeName);if("morphTargetInfluences"!==l.propertyName||void 0===l.propertyIndex){i.push(n);continue}if(n.createInterpolant!==n.InterpolantFactoryMethodDiscrete&&n.createInterpolant!==n.InterpolantFactoryMethodLinear){if(n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),(n=n.clone()).setInterpolation(s.InterpolateLinear)}let d=h.morphTargetInfluences.length,c=h.morphTargetDictionary[l.propertyIndex];if(void 0===c)throw Error("THREE.GLTFExporter: Morph target name not found: "+l.propertyIndex);if(void 0===a[h.uuid]){let e=new(o=n.clone()).ValueBufferType(d*o.times.length);for(let t=0;t<o.times.length;t++)e[t*d+c]=o.values[t];o.name=(l.nodeName||"")+".morphTargetInfluences",o.values=e,a[h.uuid]=o,i.push(o);continue}let u=n.createInterpolant(new n.ValueBufferType(1));o=a[h.uuid];for(let e=0;e<o.times.length;e++)o.values[e*d+c]=u.evaluate(o.times[e]);for(let e=0;e<n.times.length;e++){let t=this.insertKeyframe(o,n.times[e]);o.values[t*d+c]=n.values[e]}}return e.tracks=i,e},toFloat32BufferAttribute:function(e){let t=new s.BufferAttribute(new Float32Array(e.count*e.itemSize),e.itemSize,!1);if(!e.normalized&&!e.isInterleavedBufferAttribute)return t.array.set(e.array),t;for(let i=0,s=e.count;i<s;i++)for(let s=0;s<e.itemSize;s++)t.setComponent(i,s,e.getComponent(i,s));return t}};let z=c.default.debugnavmesh,F=new p,k=new class{parse(e){let t="",i=0,a=0,r=0,o=new s.Vector3,n=new s.Color,l=new s.Vector3,h=new s.Vector2,d=[];return e.traverse(function(e){!0===e.isMesh&&function(e){let n=0,c=0,u=0,p=e.geometry,f=new s.Matrix3,m=p.getAttribute("position"),g=p.getAttribute("normal"),v=p.getAttribute("uv"),_=p.getIndex();if(t+="o "+e.name+"\n",e.material&&e.material.name&&(t+="usemtl "+e.material.name+"\n"),void 0!==m)for(let i=0,s=m.count;i<s;i++,n++)o.fromBufferAttribute(m,i),o.applyMatrix4(e.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z+"\n";if(void 0!==v)for(let e=0,i=v.count;e<i;e++,u++)h.fromBufferAttribute(v,e),t+="vt "+h.x+" "+h.y+"\n";if(void 0!==g){f.getNormalMatrix(e.matrixWorld);for(let e=0,i=g.count;e<i;e++,c++)l.fromBufferAttribute(g,e),l.applyMatrix3(f).normalize(),t+="vn "+l.x+" "+l.y+" "+l.z+"\n"}if(null!==_)for(let e=0,s=_.count;e<s;e+=3){for(let t=0;t<3;t++){let s=_.getX(e+t)+1;d[t]=i+s+(g||v?"/"+(v?a+s:"")+(g?"/"+(r+s):""):"")}t+="f "+d.join(" ")+"\n"}else for(let e=0,s=m.count;e<s;e+=3){for(let t=0;t<3;t++){let s=e+t+1;d[t]=i+s+(g||v?"/"+(v?a+s:"")+(g?"/"+(r+s):""):"")}t+="f "+d.join(" ")+"\n"}i+=n,a+=u,r+=c}(e),!0===e.isLine&&function(e){let s=0,a=e.geometry,r=e.type,n=a.getAttribute("position");if(t+="o "+e.name+"\n",void 0!==n)for(let i=0,a=n.count;i<a;i++,s++)o.fromBufferAttribute(n,i),o.applyMatrix4(e.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z+"\n";if("Line"===r){t+="l ";for(let e=1,s=n.count;e<=s;e++)t+=i+e+" ";t+="\n"}if("LineSegments"===r)for(let e=1,s=e+1,a=n.count;e<a;e+=2,s=e+1)t+="l "+(i+e)+" "+(i+s)+"\n";i+=s}(e),!0===e.isPoints&&function(e){let a=0,r=e.geometry,l=r.getAttribute("position"),h=r.getAttribute("color");if(t+="o "+e.name+"\n",void 0!==l){for(let i=0,r=l.count;i<r;i++,a++)o.fromBufferAttribute(l,i),o.applyMatrix4(e.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z,void 0!==h&&(n.fromBufferAttribute(h,i),s.ColorManagement.fromWorkingColorSpace(n,s.SRGBColorSpace),t+=" "+n.r+" "+n.g+" "+n.b),t+="\n";t+="p ";for(let e=1,s=l.count;e<=s;e++)t+=i+e+" ";t+="\n"}i+=a}(e)}),t}},V={NAVMESH:"NAVMESH",NAVMESH_NODES:"NAVMESH_NODES",NAVMESH_BV_TREE:"NAVMESH_BV_TREE",POLY_MESH:"POLY_MESH",POLY_MESH_DETAIL:"POLY_MESH_DETAIL",RAW_CONTOURS:"RAW_CONTOURS",CONTOURS:"CONTOURS",HEIGHTFIELD_SOLID:"Solid",HEIGHTFIELD_WALKABLE:"HEIGHTFIELD_WALKABLE",COMPACT_HEIGHTFIELD_SOLID:"COMPACT_HEIGHTFIELD_SOLID",COMPACT_HEIGHTFIELD_REGIONS:"COMPACT_HEIGHTFIELD_REGIONS",COMPACT_HEIGHTFIELD_DISTANCE:"COMPACT_HEIGHTFIELD_DISTANCE"};class B extends l.Group{_component;_curIntermediate;raycaster;helpers;helperParams;showAgent;agentParams;ui;agent;_navQuery;navmesh;intermediates;drawer;constructor(e){super(),this._component=e,this._curIntermediate=null,this._navQuery=null,this._hasEvents=!1,this._enabled=!1,this._sceneVisible=!0,this.updateAgent=()=>{let e=this.showAgent&&this.enabled;this.helpers.crowd.visible=e,e!=(null!=this.agent)&&(e?(this.agent=this.crowd.addAgent(this.helpers.crowd,{...this.agentParams}),this.agent.showDebugPath=!0,this.helpers.targetMesh=function(e,t="sphere"){let i="sphere"===t?new l.SphereGeometry(.1,8,8):new l.CapsuleGeometry(2,2,8,12),s=new l.MeshBasicMaterial({color:"sphere"===t?65535:65280}),a=new l.Mesh(i,s);return a.position.copy(e),a}(this.endPoint,"sphere"),this.add(this.helpers.targetMesh)):this.disposeAgent())},this.startPoint=new l.Vector3,this.endPoint=new l.Vector3,this.mousevec=new l.Vector2,this.onClick=e=>{if(!this.visible||0!==e.raw.button||!e.raw.ctrlKey&&!e.raw.metaKey||null==this.agent)return;this.mousevec.x=e.normalized.x,this.mousevec.y=-e.normalized.y,this.raycaster.setFromCamera(this.mousevec,a.default.current);let t=this.raycaster.intersectObjects(this.collisions);if(0===t.length)return;let i=t[0];e.raw.shiftKey&&e.raw.ctrlKey?this._markConnectedPolys(i.point):e.raw.metaKey&&(e.raw.shiftKey?(this.startPoint.copy(i.point),this.endPoint.copy(i.point),this.agent.teleport(this.endPoint)):(this.endPoint.copy(i.point),this.agent.moveTo(this.endPoint)),this.helpers.targetMesh.position.copy(this.endPoint))},this.visible=!1,this.raycaster=new l.Raycaster,this.helpers={crowd:null,targetMesh:null},this.helperParams={visible:!0,color:"#00ff00",opacity:.5,wireframe:!1},this.showAgent=!1,this.agentParams={radius:.6,height:2,maxAcceleration:20,maxSpeed:8};const t={radius:[.1,1],height:[.1,2],maxAcceleration:[0,100],maxSpeed:[0,20]},i={};for(let e in this.agentParams)i[e]={type:"number",label:e,value:[this,"agentParams",e],min:t[e][0],max:t[e][1],step:.1,onChange:(e,t)=>{null==this.agent||t||this.updateAgentParams()}};this.ui={visible:()=>null!=this.navmesh&&this.enabled,collapsed:!0,type:"folder",label:"Debug",children:{show:{type:"checkbox",label:"Show",value:[this,"visible"]},agent:{visible:()=>null!=this.helpers.crowd,collapsed:!0,type:"folder",label:"Test Agent",children:{showAgent:{type:"checkbox",label:"Test Agent",value:[this,"showAgent"],onChange:this.updateAgent},agentUI:{type:"group",visible:()=>this.showAgent,children:i}}},navmesh:{type:"checkbox",visible:()=>null==this.intermediates,label:"Show Navmesh",value:[this,"intermediate"],format:{format:e=>e===V.NAVMESH,parse:e=>e?V.NAVMESH:null}},intermediates:{type:"select",visible:()=>null!=this.intermediates,label:"Intermediates",nullable:!0,value:[this,"intermediate"],options:Object.keys(V)},showScene:{type:"checkbox",label:"Show Scene",value:[this,"sceneVisible"]},prune:{type:"button",noLabel:!0,label:"Flood fill",onAction:async()=>{this._component._prune(new l.Vector3(0,0,0))}},export:{type:"group",visible:z,children:{exportGlb:{type:"button",noLabel:!0,label:"Export Scene GLB",onAction:async()=>{this.exportColliders("glb")}},exportObj:{type:"button",noLabel:!0,label:"Export Scene OBJ",onAction:async()=>{this.exportColliders("obj")}}}}}},this._component.subscribe(e=>{this._disposeDebug(),this._createDebug(e)})}get crowd(){return this._component.crowd}get scene(){return this._component.container}_createDebug(e){this.navmesh=e,this.intermediates=this._component._intermediates,null!=this.navmesh&&this.enabled&&this.createHelpers()}_disposeDebug(){this.navmesh=null,this.intermediates=null,this.diposeHelpers()}get intermediate(){return this._curIntermediate}set intermediate(e){let t=this.drawer,i=this.navmesh,s=this.intermediates;this._curIntermediate=e,t.clear(),e===V.HEIGHTFIELD_SOLID&&s?.heightfield?t.drawHeightfieldSolid(s.heightfield):e===V.HEIGHTFIELD_WALKABLE&&s?.heightfield?t.drawHeightfieldWalkable(s.heightfield):e===V.COMPACT_HEIGHTFIELD_SOLID&&s?.compactHeightfield?t.drawCompactHeightfieldSolid(s.compactHeightfield):e===V.COMPACT_HEIGHTFIELD_REGIONS&&s?.compactHeightfield?t.drawCompactHeightfieldRegions(s.compactHeightfield):e===V.COMPACT_HEIGHTFIELD_DISTANCE&&s?.compactHeightfield?t.drawCompactHeightfieldDistance(s.compactHeightfield):e===V.RAW_CONTOURS&&s?.contourSet?t.drawRawContours(s.contourSet,.3):e===V.CONTOURS&&s?.contourSet?t.drawContours(s.contourSet,.3):e===V.POLY_MESH&&s?.polyMesh?t.drawPolyMesh(s.polyMesh):e===V.POLY_MESH_DETAIL&&s?.polyMeshDetail?t.drawPolyMeshDetail(s.polyMeshDetail):e===V.NAVMESH&&i||e===V.NAVMESH&&i?t.drawNavMesh(i):e===V.NAVMESH_BV_TREE&&i&&t.drawNavMeshBVTree(i),this._fixDrawerLineMat(t)}get collisions(){return this._component.collisions}_fixDrawerLineMat(e){e.children.forEach(e=>{if(e instanceof l.Mesh&&"LineSegments2"===e.type){let t=e.material,i=new n.LineMaterial2;i.linewidth=t.linewidth,i.color=t.color,e.material=i}})}_hasEvents;addEvents(){this._hasEvents||(this._hasEvents=!0,r.default.on(o.EngineEvents.CLICK,this.onClick))}removeEvents(){this._hasEvents&&(this._hasEvents=!1,r.default.off(o.EngineEvents.CLICK,this.onClick))}_enabled;get enabled(){return this._enabled}set enabled(e){this._enabled!==e&&(this._enabled=e,e?this.createHelpers():this.diposeHelpers())}_sceneVisible;get sceneVisible(){return this._sceneVisible}set sceneVisible(e){this._sceneVisible!==e&&(this._sceneVisible=e,this.scene.forEach(t=>{t.visible=e}))}createHelpers(){null!=this.navmesh&&(this.helpers.crowd=new l.Mesh(new l.CylinderGeometry(1,1,1),new l.MeshLambertMaterial({color:0xff0000,transparent:!0,opacity:.5})),this.helpers.crowd.geometry.translate(0,.5,0),this.helpers.crowd.position.copy(this.startPoint),this.add(this.helpers.crowd),this.updateAgentParams(),this.updateAgent(),this.drawer=new h.DebugDrawer,this.add(this.drawer),this.intermediate=V.NAVMESH,this.addEvents())}updateAgent;updateAgentParams(){let e=this.agentParams;this.agent?.updateParameters(e),this.helpers.crowd.scale.set(e.radius,e.height,e.radius)}disposeAgent(){null!=this.agent&&(this.crowd?.removeAgent(this.agent),this.agent=null,this.remove(this.helpers.targetMesh),(0,d.disposeObject3D)(this.helpers.targetMesh),this.helpers.targetMesh=null)}diposeHelpers(){this.disposeAgent(),this.drawer&&(this.drawer.clear(),this.remove(this.drawer)),this._markpolyDrawer?.clear(),this.remove(this.helpers.crowd),(0,d.disposeObject3D)(this.helpers.crowd),this.helpers.crowd=null}startPoint;endPoint;mousevec;onClick;_markpolyDrawer;_adjPolysDrawer;_wall;_markConnectedPolys(e){let t=this.crowd._recastCrowd.navMeshQuery.findNearestPoly(e);if(!t.success)return void console.error("failed to find nearest poly");this._markPoly(t.nearestRef,32);let{tile:s,poly:a}=this.navmesh.getTileAndPolyByRefUnsafe(t.nearestRef);for(let e=a.firstLink();e!==i.Detour.DT_NULL_LINK;e=s.links(e).next()){let t=s.links(e).ref();t&&this._markPoly(t,64)}null==this._markpolyDrawer&&(this._markpolyDrawer=new h.DebugDrawer,this.add(this._markpolyDrawer)),null==this._adjPolysDrawer&&(this._adjPolysDrawer=new h.DebugDrawer,this.add(this._adjPolysDrawer)),null==this._wall&&(this._wall=new l.Mesh(new l.CylinderGeometry(.1,.1,1),new l.MeshBasicMaterial({color:255,transparent:!0,opacity:.3})),this._wall.geometry.translate(0,.5,0),this.add(this._wall)),this._wall.position.copy(t.nearestPoint);let r=s.header().walkableClimb();this._wall.scale.y=r,this._markpolyDrawer.clear(),this._adjPolysDrawer.clear(),this._markpolyDrawer.drawNavMeshPolysWithFlags(this.navmesh,32,0xff0000),this._adjPolysDrawer.drawNavMeshPolysWithFlags(this.navmesh,64,65280)}_markPoly(e,t){let i=this.navmesh.getPolyFlags(e);i.flags&t?this.navmesh.setPolyFlags(e,i.flags&~t):this.navmesh.setPolyFlags(e,i.flags|t)}dispose(){this._sceneVisible=!0,this.diposeHelpers()}async exportColliders(e){let t=this.collisions,i=new l.Group,s=t.map(e=>e.parent??e),a=new WeakMap;s.forEach(e=>{a.set(e,e.parent)}),i.add(...s),"obj"===e?await this._exportObj(i):await this._exportGLTF(i),i.remove(...s),s.forEach(e=>{a.get(e)?.add(e)})}async _exportObj(e){let t=k.parse(e),i=document.createElement("a");return i.download="scene.obj",i.href=URL.createObjectURL(new Blob([t],{type:"application/octet-stream"})),i.click(),t}_exportGLTF(e){return new Promise((t,i)=>{F.parse(e,e=>{let i;i=e instanceof ArrayBuffer?new Blob([e],{type:"application/octet-stream"}):new Blob([JSON.stringify(e)],{type:"application/json"});let s=document.createElement("a");s.download="scene.glb",s.href=URL.createObjectURL(i),s.click(),t(null)},e=>{console.error(e),i(e)},{binary:!0})})}}var G=e.i(53284);new s.Vector3(0,1,0),new s.Vector3(0,-1,0),new s.Vector3(-1,0,0),new s.Vector3(1,0,0),new s.Vector3,new s.Vector3;let W=new s.Vector3,j=new s.Vector3;new WeakMap;let Y={radius:.5,height:1.5,maxAcceleration:20,maxSpeed:8},X={maxAgentRadius:2,maxAgents:1e3};class q extends G.default{component;_autoUpdate;_recastCrowd;params;constructor(e,t={}){super(),this.component=e,this._autoUpdate=!1,this._agents=[],this._handleUpdate=e=>{null!=this._recastCrowd&&this.autoUpdate&&this.update(e)},this.params=Object.assign({},X,t),this.autoUpdate=!0,e.subscribe(()=>{this._disposeCrowd(),this._createCrowd(),this.emit("crowd",this._recastCrowd)})}_createCrowd(){null!=this.component._navMesh&&(this._recastCrowd=new i.Crowd(this.component._navMesh,X),this._addEvents())}_disposeCrowd(){this._removeEvents(),this._recastCrowd?.destroy(),this._recastCrowd=null}_subscribe(e){return null!=this._recastCrowd&&e(this._recastCrowd),this.on("crowd",e)}get space(){return this.component?.space}update(e,t,i){if(null==this._recastCrowd)return void console.error("Crowd was destroyed");this._recastCrowd.update(e,t,i);for(let t=0;t<this._agents.length;t++)this._agents[t]._handleUpdate(e);this.emit("update",e)}_agents;addAgent(e,t={}){let i=new ei({crowd:this,target:e,params:t});return this._agents.push(i),i}removeAgent(e){let t=this._agents.indexOf(e);if(-1===t)return!1;this._agents.splice(t,1),e._disposeAgent()}findClosestPoint(e,t=new s.Vector3){if(null==this._recastCrowd)return null;let i=this._recastCrowd.navMeshQuery.findClosestPoint(e);return i.success?Z(t,i.point):null}findRandomPoint(...e){let t,i;return null==this._recastCrowd?null:(e[0]instanceof s.Vector3&&"number"==typeof e[1]?(i=e[2]??new s.Vector3,t=this._recastCrowd.navMeshQuery.findRandomPointAroundCircle(e[0],e[1])):(i=e[0]??new s.Vector3,t=this._recastCrowd.navMeshQuery.findRandomPoint()),t.success)?Z(i,t.randomPoint):null}getPoly(e){if(null==this._recastCrowd)return null;let t=this._recastCrowd.navMeshQuery.findNearestPoly(e);return t.success?t:null}computePath(e,t,i=!1){if(null==this._recastCrowd)return null;let a=this.getPoly(e);if(null==a)return null;let r=this.getPoly(t);if(null==r)return null;let o={polys:[],points:[],nearStart:Z(new s.Vector3,a.nearestPoint),nearEnd:Z(new s.Vector3,r.nearestPoint),direct:!1};if(i){let e=this._recastCrowd.navMeshQuery.findPath(a.nearestRef,r.nearestRef,a.nearestPoint,r.nearestPoint);if(!e.success)return null;for(let t=0;t<e.polys.size;t++)o.polys.push(e.polys.get(t))}let n=this._recastCrowd.navMeshQuery.computePath(e,t);return n.success?(o.points=n.path.map(e=>Z(new s.Vector3,e)),o):null}get agents(){return this._agents}_handleUpdate;_addEvents(){r.default.on(o.EngineEvents.UPDATE,this._handleUpdate)}_removeEvents(){r.default.off(o.EngineEvents.UPDATE,this._handleUpdate)}onUpdate(e){return this.on("update",e)}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){this._autoUpdate!==e&&(this._autoUpdate=e,e?this._addEvents():this._removeEvents())}dispose(){this.removeAllListeners(),this._disposeCrowd(),this.component=null}}let K={Invalid:0,Walking:1,OffMesh:2},Q=new s.Raycaster;function Z(e,t){return e.copy(t)}function $(e,t){return e==t||null!=e&&null!=t&&e.equals(t)}let J=2*Math.PI,ee=new s.Vector3,et=new s.Vector3;class ei extends G.default{_recastAgent;host;_rotYOffset=0;STATES=K;_state="Idle";_moveCallback;_startPos=new s.Vector3;_currentPos=new s.Vector3;_targetPos=new s.Vector3;_isVecReq=!1;_prevPos=new s.Vector3;_isMoving=!1;_curRotY=0;_stopDistSq=0;_stopSpeedSq=1e-4;_debug=!1;_crowd;_params;constructor(e){super();const{crowd:i,target:a,params:r}=e;this._crowd=i,this.host=a instanceof s.Object3D?a:null,this._rotYOffset=this.host instanceof t.Component3D&&"avatar"===this.host.componentType?Math.PI:0;let o=null!==this.host?this.host.position:a;if(this._startPos.copy(o),null!=this.host&&(null==r.radius||null==r.height)){let e=function(e){if(e instanceof t.Component3D)return e.getDimensions();{let t=new s.Box3;return t.setFromObject(e),t.getSize(new s.Vector3)}}(this.host);r.radius??=Math.max(e.x/2,e.z/2,.3),r.height??=Math.max(e.y,1.5)}let n={...Y,...r};n.radius=Math.min(n.radius,this._crowd.params.maxAgentRadius),n.collisionQueryRange=12*n.radius,n.pathOptimizationRange=30*n.radius,n.updateFlags=31,n.obstacleAvoidanceType=3,n.separationWeight=2,this._params=n,this._crowd._subscribe(()=>{this._disposeAgent(),this._createAgent()})}_calcStopDist(){let e=this.radius;this._stopDistSq=Math.max(e*e/8,.01)}_createAgent(){if(this._crowd?._recastCrowd==null)return;let e=this.findClosestPoint(this._startPos);null!=e?this._startPos.copy(e):console.error("Failed to find closest point"),this._recastAgent=this._crowd._recastCrowd.addAgent(this._startPos,this._params),this._calcStopDist()}_disposeAgent(){null==this._recastAgent||this._crowd?._recastCrowd!=null&&(this._crowd._recastCrowd.removeAgent(this._recastAgent),this._recastAgent=null)}_pathMesh;_updatePathMesh(){if(!1==this._debug||"Moving"!==this.state||!this._path?.length)return;this._disposePathMesh();let e=this._path.slice();e.forEach(e=>{e.y+=.05});let t=new s.BufferGeometry().setFromPoints(e),i=new s.LineBasicMaterial({color:0xff0000,linewidth:2});this._pathMesh=new s.Line(t,i),this.space.add(this._pathMesh),this._polys.length&&this._drawPolys(this._polys,0xff0000)}_disposePathMesh(){null!=this._pathMesh&&(this._pathMesh.removeFromParent(),(0,d.disposeObject3D)(this._pathMesh),null!=this._polyDrawer&&this._polyDrawer.clear(),this._curPolys.forEach(e=>{this._crowd.component._navMesh.setPolyFlags(e,1)}),this._curPolys=[])}_polyDrawer;_curPolys=[];async _drawPolys(t,i){if(null==this._polyDrawer){let{DebugDrawer:t}=await e.A(36708);this._polyDrawer=new t,this._crowd.component.debugHelper.add(this._polyDrawer)}this._curPolys.forEach(e=>{this._crowd.component._navMesh.setPolyFlags(e,1)}),t.forEach(e=>{this._crowd.component._navMesh.setPolyFlags(e,512)}),this._curPolys=t,this._polyDrawer.clear(),this._polyDrawer.drawNavMeshPolysWithFlags(this._crowd.component._navMesh,512,i)}_invokeMoveCallback(e){if(null==this._moveCallback)return;let t=this._moveCallback;this._moveCallback=null;try{t(e)}catch(e){console.error(e)}}_setState(e,t,i,s,a){e===this._state&&$(t,this._currentPos)&&$(i,this._targetPos)&&s===this._isVecReq||("Moving"===e&&null!=this._moveCallback&&this._invokeMoveCallback(!1),this._state=e,"Moving"===this._state&&(this._moveCallback=a),this._startPos.copy(t),this._prevPos.copy(t),this._currentPos.copy(t),this._targetPos=this._targetPos.copy(i),this._isVecReq=s,this.emit("state",e,i),this._updatePathMesh())}_v3Dir=new s.Vector3;_handleUpdate(e){if(this._recastAgent.state()===K.Walking){if(this._prevPos.copy(this._currentPos),Z(this._currentPos,this._recastAgent.position()),"Moving"===this._state){let e=this._currentPos.distanceToSquared(this._targetPos)<this._stopDistSq;if(!e&&this._isVecReq){let t=ee.subVectors(this.target,this._startPos).setY(0),i=et.subVectors(this._currentPos,this._startPos).setY(0);i.projectOnVector(t),e=i.lengthSq()>t.lengthSq()}if(e)this._invokeMoveCallback(!0),this.teleport(this._currentPos),this.emit("targetReached",this._currentPos);else{let e=Z(this._velocity,this._recastAgent.velocity());this._v3Dir.copy(e).setY(0).normalize(),this._curRotY=Math.atan2(this._v3Dir.x,this._v3Dir.z)+this._rotYOffset}}}else this._setState("Invalid",this._currentPos,null,!1);this._updateHost(e),this.emit("update",e)}_projectPoint(e){let t=this._crowd.component.collisions;Q.ray.origin.copy(e),Q.ray.origin.y+=1,Q.ray.direction.set(0,-1,0);let i=Q.intersectObjects(t,!0);return i.length>0?i[0]:null}_updateHost(e){if(null!=this.host&&(this.host.position.copy(this.position),"Moving"===this.state)){var t,i;let a,r,o=this._projectPoint(this._currentPos);null!=o&&(this.host.position.y=o.point.y);let n=1-Math.pow(.001,e);this.host.rotation.y=(t=this.host.rotation.y,i=this.yRotation,(r=i-t)<-Math.PI?(i+=J,(a=s.MathUtils.lerp(t,i,n))>=J&&(a-=J)):r>Math.PI?(i-=J,(a=s.MathUtils.lerp(t,i,n))<0&&(a+=J)):a=s.MathUtils.lerp(t,i,n),a)}}onUpdate(e){return this.on("update",e)}onTargetReached(e){return this.on("targetReached",e)}get space(){return this._crowd.space}get debug(){return this._debug}set debug(e){this._debug!==e&&(this._debug=e,e||(this._pathMesh&&(this._pathMesh.removeFromParent(),(0,d.disposeObject3D)(this._pathMesh)),this._debugTarget&&(this._debugTarget.removeFromParent(),(0,d.disposeObject3D)(this._debugTarget)),this._polyDrawer?.clear()))}get state(){return this._state}get position(){return this._currentPos}get target(){return this._targetPos}get yRotation(){return this._curRotY}get isMoving(){return"Moving"===this.state}_nextTarget=new s.Vector3;get nextTargetInPath(){let e=this._isVecReq?this._targetPos:this._recastAgent.nextTargetInPath();return Z(this._nextTarget,e)}_velocity=new s.Vector3;get velocity(){return this._velocity}computePath(e,t=!1){return this._crowd.computePath(this.position,e,t)}dispose(){this.removeAllListeners(),this._crowd?.removeAgent(this),this._disposePathMesh()}findClosestPoint(e){return this._crowd.findClosestPoint(e)}findRandomPoint(e,t){return this._crowd.findRandomPoint(this.position,e,t)}get parameters(){let e=this._recastAgent.parameters();return{radius:e.radius,height:e.height,maxAcceleration:e.maxAcceleration,maxSpeed:e.maxSpeed}}set parameters(e){this._recastAgent.setParameters({...Y,...e})}updateParameters(e){this._recastAgent.updateParameters(e)}get radius(){return this._recastAgent.radius}set radius(e){this._recastAgent.radius=e,this._calcStopDist()}get height(){return this._recastAgent.height}set height(e){this._recastAgent.height=e}get maxSpeed(){return this._recastAgent.maxSpeed}set maxSpeed(e){this._recastAgent.maxSpeed=e}get maxAcceleration(){return this._recastAgent.maxAcceleration}set maxAcceleration(e){this._recastAgent.maxAcceleration=e}teleport(e){this._path=[],this._recastAgent.teleport(e),this._setState("Idle",e,e,!1)}_path=[];_polys=[];moveTo(e,t={}){this._debug&&this._getDebugTarget().position.copy(e);let i=this._crowd._recastCrowd.navMeshQuery.findNearestPoly(e,{halfExtents:this._queryHalfExts});if(!i.success||0==i.nearestRef||!i.success||0==i.nearestRef)return console.error("Failed to find nearest poly"),!1;this._debug&&this._drawPolys([i.nearestRef],0xff0000);let a=this._recastAgent.requestMoveTarget(i.nearestPoint);if(a){let e=Z(new s.Vector3,i.nearestPoint);this._setState("Moving",this._currentPos,e,!1,t.callback)}return a}_debugTarget;_queryHalfExts=new s.Vector3(2,2,2);_getDebugTarget(){return null==this._debugTarget&&(this._debugTarget=new s.Mesh(new s.SphereGeometry(.1),new s.MeshBasicMaterial({color:0xff0000,wireframe:!0,depthTest:!1})),this._debugTarget.renderOrder=1e3,this._crowd.component.space.add(this._debugTarget)),this._debugTarget}moveToTarget(e,t={}){let i=function(e,t,i={}){e.updateWorldMatrix(!0,!0);let a=e.getBBox(),r=e.getWorldPosition(new s.Vector3),o=e.getCollisionMesh()||a,n=i.offset??Math.min(Math.max(function(e,t){var i,a;let r,o;if(e instanceof s.Mesh){let t=e.geometry;null==t.boundingBox&&t.computeBoundingBox(),t.boundingBox.getSize(W),e.getWorldScale(j)}else W.copy(e.getSize(W)),j.set(1,1,1);return i=t,a=Math.max(W.x*j.x,W.y*j.y,W.z*j.z)/2,o=2*Math.atan(Math.tan(.5*(r=i.getEffectiveFOV()*s.MathUtils.DEG2RAD))*i.aspect),a/Math.sin(.5*(1<i.aspect?r:o))}(o,t),4),10),l=e.getWorldDirection(new s.Vector3);return r.clone().add(l.multiplyScalar(n))}(e,a.default.current,t),r=this._projectPoint(i);null!=r&&r.distance<20?i.y=r.point.y:i.y-=this._queryHalfExts.y,this.moveTo(i,{callback:t.callback})}reset(){this._path=[],this._recastAgent.resetMoveTarget(),this._setState("Idle",this._currentPos,this._currentPos,!1)}}e.i(97275);var es=e.i(17127);e.i(28413);var ea=e.i(48944);let er={walkableHeight:{default:2,label:"Agent Height",min:.1,max:5,step:.1,group:""},walkableRadius:{default:.6,label:"Agent Radius",min:0,max:5,step:.1,group:""},walkableClimb:{default:.5,label:"Max Climb",min:.1,max:5,step:.1,group:""},walkableSlopeAngle:{default:45,label:"Max Slope Angle",min:0,max:90,step:1,group:""},tileSize:{default:32,label:"Tile Size",min:0,max:1024,step:1,group:""},cs:{default:.2,label:"Cell Size",min:.1,max:1,step:.01,group:"Voxel precision"},ch:{default:.2,label:"Cell Height",min:.1,max:1,step:.01,group:"Voxel precision"},minRegionArea:{default:8,label:"Min Cells Per Region",min:0,max:150,step:1,group:"Region"},mergeRegionArea:{default:20,label:"Merge Region Below This Size",min:0,max:150,step:1,group:"Region"},maxEdgeLen:{default:20,label:"Max Edge Length",min:0,max:100,step:1,group:"Polygonization"},maxSimplificationError:{default:1.3,label:"Max Simplification Error",min:.1,max:3,step:.1,group:"Polygonization"},maxVertsPerPoly:{default:6,label:"Max Verts Per Poly",min:3,max:6,step:1,group:"Polygonization"},detailSampleDist:{default:6,label:"Detail Sample Dist",min:0,max:10,step:.1,group:"Detail Mesh"},detailSampleMaxError:{default:1,label:"Detail Sample Max Error",min:0,max:10,step:.1,group:"Detail Mesh"}};function eo(){let e={};for(let t in er)e[t]=er[t].default;return e}e.s(["getDefaultParams",()=>eo],92281),e.i(34493);var en=e.i(26515);let el=new s.MeshLambertMaterial({color:0xcccccc}),eh="NEW_NAVMESH";class ed extends t.Component3D{_worker=null;_navMesh=null;_intermediates=null;collisions=[];debugHelper=new B(this);_defCrowd=new q(this);_isGenerating=!1;async init(){"web"===(this.space.options?.runtime??"web")&&(this._worker=new Worker(e.r(35839))),this.space.add(this.debugHelper),c.default.debugnm?(this.debugHelper.enabled=!0,this.debugHelper.visible=!0):this.debugHelper.enabled=!1,await (0,i.init)(),globalThis.$navmesh=this,this.data.url?await this._fetchNavmesh(this.data.url):this.container.addLoadTask(this.container.loaded.then(()=>this.generateNavmesh()))}_navmeshUrl=null;async _fetchNavmesh(e){if(!e||this._navmeshUrl==e)return;this._navmeshUrl=e;let t=await en.AssetResolver.fetch(this._navmeshUrl,{type:"other"}).then(e=>e.arrayBuffer());if(this._navmeshUrl!=e)return;let i=new Uint8Array(t);this._importNavmesh({raw:i,tiled:!1}),this.container.loaded.then(()=>{this.collisions=this._getColliderMehses()})}_importNavmesh(e){try{if(this._disposeNavmesh(),"error"in e);else if("navmesh"in e)this._navMesh=e.navmesh,this._intermediates=e.intermediates;else if(e.tiled){let{navMesh:t}=(0,i.importNavMesh)(e.raw);this._navMesh=t}else{let{navMesh:t}=(0,i.importNavMesh)(e.raw);this._navMesh=t}}finally{this.emit(eh,this._navMesh)}}subscribe(e){return this._navMesh&&e(this._navMesh),this.on(eh,e)}_rawMesh=null;_boxHelper=new s.Box3Helper(new s.Box3,new s.Color(0xff0000));async _genNavmeshOffThread([e,t],i){return new Promise((a,r)=>{let o=this.position,n=this.scale,l=new s.Box3,h=new s.Vector3().copy(n).divideScalar(2);l.min.copy(o).sub(h),l.max.copy(o).add(h),this._boxHelper.box.copy(l);let d=new s.BufferGeometry;if(d.attributes.position=new s.Float32BufferAttribute(e,3),d.setIndex(new s.Uint32BufferAttribute(t,1)),i={...i,bounds:[l.min.toArray(),l.max.toArray()]},z){let s=(0,es.generateSoloNavMesh)(e,t,i,!0);!0!==s.success&&a({error:s.error}),a({navmesh:s.navMesh,intermediates:s.intermediates})}else this._worker.postMessage({positions:e,indices:t,config:i}),this._worker.onmessage=e=>{a(e.data)}})}_getColliderMehses(){let e=[];return this.container.forEach(t=>{if(!t.data.collider?.enabled||t.data?.collider.rigidbodyType?.toUpperCase()!==ea.RIGIDBODY_TYPES.FIXED)return;let i=t.getCollisionMesh();if(null==i)return;let a=i.geometry.clone(),r=new s.Mesh(a,el);r.matrixAutoUpdate=!1,t.updateWorldMatrix(!0,!1),r.matrix.copy(i.matrix).multiply(t.matrixWorld),r.matrixWorld.copy(r.matrix),e.push(r)}),e}_drawer=null;async _prune(t){let s=this._navMesh,a=this.crowd._recastCrowd.navMeshQuery.findNearestPoly(t);if(!a.success)return void console.error("failed to find nearest poly");let r=new Set;r.add(a.nearestRef);let o=[];for(o.push(a.nearestRef);o.length>0;){let e=o.pop(),{poly:t,tile:a}=s.getTileAndPolyByRefUnsafe(e);for(let e=t.firstLink();e!==i.Detour.DT_NULL_LINK;e=a.links(e).next()){let t=a.links(e).ref();!t||r.has(t)||(r.add(t),o.push(t))}}for(let e=0;e<s.getMaxTiles();e++){let t=s.getTile(e);if(!t||!t.header())continue;let i=t.header(),a=s.getPolyRefBase(t);for(let e=0;e<i.polyCount();e++){let t=a|e;r.has(t)||s.setPolyFlags(t,128)}}let{DebugDrawer:n}=await e.A(36708);this._drawer??=new n,this.space.add(this._drawer),this._drawer.clear(),this._drawer.drawNavMeshPolysWithFlags(s,128,255)}async generateNavmesh(){if(!this._isGenerating)try{this._isGenerating=!0;let t=this._getColliderMehses(),{getPositionsAndIndices:i}=await e.A(36708),s=i(t),a=((e={})=>{let t={...eo(),...e};return t.walkableHeight=Math.ceil(t.walkableHeight/t.ch),t.walkableClimb=Math.floor(t.walkableClimb/t.ch),t.walkableRadius=Math.ceil(t.walkableRadius/t.cs),t.maxEdgeLen=Math.floor(t.maxEdgeLen/t.cs),t})(this.data.params),r=await this._genNavmeshOffThread(s,a);if("error"in r)throw Error("failed to generate navMesh "+r.error);return this._importNavmesh(r),this.collisions=t,r}finally{this._isGenerating=!1}}_disposeNavmesh(){this._navMesh?.destroy(),this._navMesh=null}dispose(){this._disposeNavmesh(),this.emit(eh,null),this._defCrowd.dispose(),this.debugHelper.dispose()}get crowd(){return this._defCrowd}findClosestPoint(e){return null==this._navMesh?null:this._defCrowd.findClosestPoint(e)}createCrowd(e){return new q(this,{maxAgents:e?.maxAgents??100,maxAgentRadius:e?.maxAgentRadius??1})}createAgent(e,t){if(null==this._defCrowd)throw Error("Navmesh not initialized");return this._defCrowd.addAgent(e,t)}removeAgent(e){e.dispose()}}e.s(["NavmeshComponent",()=>ed],15059)},15764,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(31587),a=e.i(12110);class r extends t.Component3D{object=null;async init(){this.data.object&&(this.object=this.data.object,this.add(this.object)),this.update3D()}onDataChange(e){this.update3D()}update3D(){}_collisionMesh=null;getCollisionMesh(){return null==this._collisionMesh&&(this._collisionMesh=this.data.collisionMesh??this._buildCollisionMesh()),this._collisionMesh}_buildCollisionMesh(){if(null==this.object)return;let e=new i.Matrix4;this.object.parent&&e.copy(this.object.parent.matrixWorld).invert();let t=[];if(this.object.updateMatrixWorld(!0),this.object.traverse(s=>{if(s instanceof i.Mesh){s.updateMatrixWorld();let i=s.geometry.clone();i.applyMatrix4(s.matrixWorld),i.applyMatrix4(e),t.push(i)}}),0==t.length)return;let a=(0,s.mergeBufferGeometries)(t,!1,{forceList:["position"],ignoreMorphTargets:!0}),r=new i.Mesh(a,new i.MeshBasicMaterial({color:0xff00ff,wireframe:!0}));return this._collisionMesh=r,r}dispose(){this.object&&((0,a.disposeThreeResources)(this.object),this.remove(this.object),this.object=null),this._collisionMesh&&((0,a.disposeThreeResources)(this._collisionMesh),this._collisionMesh=null)}}e.s(["ObjectComponent",()=>r])},2644,e=>{"use strict";var t=e.i(5814);let i={grid:{id:"grid",name:"Grid",image:t.Assets.terrain.gridImg,path:t.Assets.terrain.grid,format:".jpg"},wooden:{id:"wooden",name:"Wood",image:t.Assets.terrain.woodenImg,path:t.Assets.terrain.wooden,format:".jpg"},rock:{id:"rock",name:"Rock",image:t.Assets.terrain.rockImg,path:t.Assets.terrain.rock,format:".jpg"},grass:{id:"grass",name:"Grass",image:t.Assets.terrain.grassImg,path:t.Assets.terrain.grass,format:".jpg"},sand:{id:"sand",name:"Sand",image:t.Assets.terrain.sandImg,path:t.Assets.terrain.sand,format:".jpg"},snow:{id:"snow",name:"Snow",image:t.Assets.terrain.snowImg,path:t.Assets.terrain.snow,format:".jpg"},rust:{id:"rust",name:"Rust",image:t.Assets.terrain.rustImg,path:t.Assets.terrain.rust,format:".jpg"},marble:{id:"marble",name:"Marble",image:t.Assets.terrain.marbleImg,path:t.Assets.terrain.marble,format:".jpg"},brick:{id:"brick",name:"Brick",image:t.Assets.terrain.brickImg,path:t.Assets.terrain.brick,format:".jpg"}};Object.values(i),e.s(["MODES",0,{texture:"texture",color:"color",shader:"shader"},"SHADERS",0,{grid:"grid",biplanar:"biplanar"},"TERRAIN_SHAPES",0,{plane:"plane",circle:"circle"},"presetImages",0,i])}]);