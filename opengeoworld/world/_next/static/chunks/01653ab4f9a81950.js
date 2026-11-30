(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,45168,e=>{"use strict";let t=new Map;e.s(["VisualPluginRegistry",0,{register(e){t.set(e.pluginName,e)},unregister(e){t.delete(e)},get:e=>t.get(e),list:()=>Array.from(t.values()),has:e=>t.has(e)}])},88970,e=>{"use strict";let t=`
#ifndef RAINBOW

    #define RAINBOW

    varying vec3 vEye;
    varying vec3 rainbowNormal;

    uniform float rainbowSpeed;
    uniform float rainbowTimer;
    uniform float rainbowAmount;

    vec3 hue_shift(vec3 color, float dhue) {
	float s = sin(dhue);
	float c = cos(dhue);
        return (color * c) + (color * s) * mat3(
            vec3(0.167444, 0.329213, -0.496657),
            vec3(-0.327948, 0.035669, 0.292279),
            vec3(1.250268, -1.047561, -0.202707)
        ) + dot(vec3(0.299, 0.587, 0.114), color) * (1.0 - c);
    }


#endif`,i=`
#ifdef RAINBOW
    #ifdef OCCLUSION

        float rimPower = 1.0;

        float f = rimPower * abs( dot( rainbowNormal, normalize( vEye ) ) );
        f = ( 1. - smoothstep( 0.0, 1., f ) ) * rainbowAmount;

        // f *= (sin(rainbowSpeed * rainbowTimer * 3.0) + 1.0) * 0.5;

        gl_FragColor = vec4(f, f, f, 1.0);

    #endif

    gl_FragColor.rgb = mix( gl_FragColor.rgb, hue_shift(gl_FragColor.rgb, rainbowTimer * rainbowSpeed ),  rainbowAmount );

#endif`,a=`
#ifndef RAINBOW

    #define RAINBOW

    varying vec3 vEye;
    varying vec3 rainbowNormal;
    uniform float rainbowTimer;

#endif

#ifndef INSTANCE 


    mat3 rotateY( float rad ) {
        float c = cos(rad);
        float s = sin(rad);
        return mat3(
            c, 0.0, -s,
            0.0, 1.0, 0.0,
            s, 0.0, c
        );
    }

    vec3 getNormal(mat3 rotatemat, vec3 norm ){

        return rotatemat * norm;
    }

#endif 

`,r=`
#ifdef RAINBOW

    #ifdef OCCLUSION

        vEye = ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz;

        rainbowNormal = rotateY(rainbowTimer) * normal;

    #endif

#endif

`;var s=e.i(32845);class o{static pluginName="RainbowPlugin";static label="Rainbow";static defaults={speed:4,amount:1};static get name(){return"RainbowPlugin"}constructor(e={}){this.name="RainbowPlugin",this.uniforms={rainbowSpeed:{value:e.speed??4},rainbowTimer:s.default.timer,rainbowAmount:{value:e.amount??1}},this.vertexShaderHooks={prefix:a,suffix:r},this.fragmentShaderHooks={prefix:t,suffix:i},this.defines={USE_NORMAL:""}}static getGUI(e){return{type:"folder",label:"Rainbow",children:{speed:{type:"number",label:"Speed",value:[...e,"speed"],min:0,max:20,step:.1},amount:{type:"number",label:"Amount",value:[...e,"amount"],min:0,max:5,step:.1}}}}}e.s(["default",()=>o],88970)},53868,e=>{"use strict";let t=`
#ifndef DAMAGE

    #define DAMAGE

    uniform float DamageSpeed;
    uniform float DamageTimer;
    uniform float DamageAmount;

#endif`,i=`
#ifdef DAMAGE

    vec3 damageColor = mix( vec3(1.0, 0.0, 0.0), gl_FragColor.rgb, (sin(DamageTimer * DamageSpeed) + 1.0) * 0.5);

    gl_FragColor.rgb =  mix( gl_FragColor.rgb, damageColor,  DamageAmount );

#endif`;var a=e.i(32845);class r{static pluginName="DamagePlugin";static label="Damage";static defaults={speed:4,amount:1};static get name(){return"DamagePlugin"}constructor(e={}){this.name="DamagePlugin",this.uniforms={DamageSpeed:{value:e.speed??4},DamageTimer:a.default.timer,DamageAmount:{value:e.amount??1}},this.vertexShaderHooks={},this.fragmentShaderHooks={prefix:t,suffix:i},this.defines={USE_NORMAL:""}}static getGUI(e){return{type:"folder",label:"Damage",children:{speed:{type:"number",label:"Speed",value:[...e,"speed"],min:0,max:20,step:.1},amount:{type:"number",label:"Amount",value:[...e,"amount"],min:0,max:5,step:.1}}}}}e.s(["default",()=>r],53868)},59207,e=>{"use strict";var t=e.i(24114),i=e.i(67217);let a=null;if(null!=i.CANVAS){let e;e=(a=new t.WebGLRenderer({canvas:i.CANVAS,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"})).renderBufferDirect,a.renderBufferDirect=function(t,i,a,r,s,o){(!t.userData._IS_SHADOW_CAMERA||s.layers.test(t.layers))&&e.call(this,t,i,a,r,s,o)},a.renderRealTimeShadow=!1,a.autoClear=!1,a.setPixelRatio(i.DPI),a.outputColorSpace=t.SRGBColorSpace,a.info.autoReset=!1,a.setClearColor(0,1),a.debug.checkShaderErrors=i.DEBUG,a.shadowMap.type=t.PCFSoftShadowMap,a.shadowMap.autoUpdate=!1,a.localClippingEnabled=!1,a.setTransparentSort((e,t)=>(null!=e.object._closestDistance&&(e.z=e.object._closestDistance),null!=t.object._closestDistance&&(t.z=t.object._closestDistance),e.groupOrder!==t.groupOrder)?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id),a.setOpaqueSort((e,t)=>{var i=e.z,a=t.z;return(null!=e.object._closestDistance&&(i=e.object._closestDistance),null!=t.object._closestDistance&&(a=t.object._closestDistance),e.groupOrder!==t.groupOrder)?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:i!==a?i-a:e.id-t.id}),i.DEBUG&&(globalThis.renderer=a),globalThis.renderer=a}let r=a;e.s(["default",0,r])},90587,e=>{"use strict";var t=e.i(24114),i=`
#fboh-fbos-list{
	all: unset;
	position: fixed;
	right: 0;
	bottom: 0;
	z-index: 1000000;
	width: 150px;
}
#fboh-fbos-list, #fboh-fbos-list *, #fboh-hotspot, #fboh-label, #fboh-info{
	box-sizing: border-box;
	font-family: 'Roboto Mono', 'courier new', courier, monospace;
	font-size: 11px;
	line-height: 1.4em;
}
#fboh-fbos-list li{
	cursor: pointer;
	color: white;
	width: 100%;
	padding: 4px 0;
	border-top: 1px solid #888;
	border-bottom: 1px solid black;
	background-color: #444;
	text-align: center;
	text-shadow: 0 -1px black;
}
#fboh-fbos-list li:hover{
	background-color: rgba( 158, 253, 56, .5 );
}
#fboh-fbos-list li.active{
	background-color: rgba( 158, 253, 56, .5 );
	color: white;
	text-shadow: 0 1px black;
}
#fboh-hotspot{
	position: absolute;
	left: 0;
	top: 0;
	background-color: rgba( 158, 253, 56,.5);
	pointer-events: none;
}
#fboh-label{
	position: absolute;
	left: 0;
	bottom: 0;
	transform-origin: bottom left;
	pointer-events: none;
}
#fboh-info{
	display: none;
	position: fixed;
    z-index: 1000001;
	left: 160px;
	top: 10px;
	pointer-events: none;
}
.fboh-card{
	display: block;
	white-space: nowrap;
	color: black;
	padding: 10px;
	background-color: white;
	border: 1px solid black;
}
`;let a={};a[t.AlphaFormat]="THREE.AlphaFormat",a[t.RGBAFormat]="THREE.RGBAFormat",a[t.LuminanceFormat]="THREE.LuminanceFormat",a[t.LuminanceAlphaFormat]="THREE.LuminanceAlphaFormat";let r={};r[t.UnsignedByteType]="THREE.UnsignedByteType",r[t.ByteType]="THREE.ByteType",r[t.ShortType]="THREE.ShortType",r[t.UnsignedShortType]="THREE.UnsignedShortType",r[t.IntType]="THREE.IntType",r[t.UnsignedIntType]="THREE.UnsignedIntType",r[t.FloatType]="THREE.FloatType",r[t.HalfFloatType]="THREE.HalfFloatType",r[t.UnsignedShort4444Type]="THREE.UnsignedShort4444Type",r[t.UnsignedShort5551Type]="THREE.UnsignedShort5551Type";var s=e.i(19972),o=e.i(25206),n=e.i(67217),l=e.i(59207),d=null;if(n.FBO_DEBUG){var d=new class{constructor(e){this.renderer=e,this.autoUpdate=!1,this.fbos=[],this.list=document.createElement("ul"),this.list.setAttribute("id","fboh-fbos-list"),this.scene=new t.Scene,this.camera=new t.OrthographicCamera(-1,1,1,-1,1e-6,1e3),this.raycaster=new t.Raycaster,this.mouse=new t.Vector2,this.grid=document.createElement("div"),this.grid.setAttribute("style","position: fixed; z-index: 10000; left: 50%; top: 50%; border: 1px solid #000000; transform: translate3d(-50%, -50%, 0 ); box-shadow: 0 0 50px black; display: none"),this.grid.setAttribute("id","bfoh-grid"),this.hotspot=document.createElement("div"),this.hotspot.setAttribute("id","fboh-hotspot"),this.label=document.createElement("div"),this.label.setAttribute("id","fboh-label"),this.label.className="fboh-card",this.info=document.createElement("div"),this.info.setAttribute("id","fboh-info"),this.info.className="fboh-card",setTimeout(()=>{document.body.appendChild(this.list),document.body.appendChild(this.grid),this.grid.appendChild(this.hotspot),this.hotspot.appendChild(this.label),document.body.appendChild(this.info)},1e3),this.currentObj=null,this.currentU=0,this.currentV=0,this.fboMap=new Map,this.offsetX=0,this.offsetY=0,this.grid.appendChild(this.hotspot);const a=window.document.head||window.document.getElementsByTagName("head")[0],r=window.document.createElement("style");r.type="text/css",r.styleSheet?r.styleSheet.cssText=i:r.appendChild(document.createTextNode(i)),a.appendChild(r);const s=document.createElement("link");s.type="text/css",s.rel="stylesheet",s.href="https://fonts.googleapis.com/css?family=Roboto+Mono",a.appendChild(s),this.grid.addEventListener("wheel",e=>{var t=e.deltaY<0?1:-1;this.camera.zoom+=t/50,this.camera.updateProjectionMatrix(),this.grid.style.transform=`translate3d(-50%, -50%, 0 ) scale(${this.camera.zoom},${this.camera.zoom}) translate3d(${this.offsetX}px,${this.offsetY}px,0) `,this.label.style.transform=`scale(${1/this.camera.zoom},${1/this.camera.zoom})`,this.hotspot.style.transform=`scale(${1/this.camera.zoom},${1/this.camera.zoom})`,this.hotspot.style.borderWidth=`${1/this.camera.zoom}px`,this.readPixel(this.currentObj,this.currentU,this.currentV)});let o=!1,n={x:0,y:0},l={x:0,y:0};this.grid.addEventListener("mousedown",e=>{o=!0,n.x=e.clientX,n.y=e.clientY,l.x=this.offsetX,l.y=this.offsetY}),this.grid.addEventListener("mouseup",e=>{o=!1}),this.grid.addEventListener("mouseout",e=>{this.label.style.display="none",o=!1}),this.grid.addEventListener("mouseover",e=>{this.label.style.display="block"}),this.grid.addEventListener("mousemove",t=>{if(o)this.offsetX=l.x+(t.clientX-n.x)/this.camera.zoom,this.offsetY=l.y+(t.clientY-n.y)/this.camera.zoom,this.camera.position.x=-this.offsetX,this.camera.position.y=this.offsetY,this.grid.style.transform=`translate3d(-50%, -50%, 0 ) scale(${this.camera.zoom},${this.camera.zoom}) translate3d(${this.offsetX}px,${this.offsetY}px,0)`;else{this.mouse.x=t.clientX/e.domElement.clientWidth*2-1,this.mouse.y=-(2*(t.clientY/e.domElement.clientHeight))+1,this.raycaster.setFromCamera(this.mouse,this.camera);let i=this.raycaster.intersectObject(this.currentObj.quad,!0);i.length>0?(this.readPixel(this.fboMap.get(i[0].object),i[0].uv.x,i[0].uv.y),this.label.style.display="block"):this.label.style.display="none"}}),window.addEventListener("keydown",e=>{27===e.keyCode&&this.hide()}),this.grid.addEventListener("keydown",e=>{27===e.keyCode&&this.hide()})}hide(){this.hideAll(),this.info.style.display="none",this.grid.style.display="none",this.currentObj=null}attach(e,i,s){var o=document.createElement("li");o.textContent=i,e.image&&(e.width=e.image.width,e.height=e.image.height);let n=600*e.height/e.width,l=new t.MeshBasicMaterial({map:null==e.texture?e:e.texture,side:t.DoubleSide}),d=new t.Mesh(new t.PlaneGeometry(1,1),l);d.visible=!1,d.width=600,d.height=n,d.scale.set(600,n,1),this.scene.add(d);var h={width:600,height:n,name:i,fbo:e,flipY:e.flipY,li:o,visible:!1,quad:d,material:l,formatter:s};this.fbos.push(h),this.fboMap.set(d,h),o.addEventListener("click",t=>{d.visible=!d.visible,d.visible?(this.hideAll(),d.visible=!0,o.classList.add("active"),this.info.style.display="block",this.grid.style.display="block",this.grid.style.width=h.width+2+"px",this.grid.style.height=h.height+2+"px",this.currentObj=h,this.info.innerHTML=`Width: ${e.width} Height: ${e.height}<br/>Format: ${a[e.texture?e.texture.format:e.format]} Type: ${r[e.texture?e.texture.type:e.type]}`):(this.info.style.display="none",o.classList.remove("active"),this.grid.style.display="none",this.currentObj=null)}),this.buildList()}detach(e){var t=0;for(var i of this.fbos)i.fbo===e&&this.fbos.splice(t,1),t++;this.buildList()}refreshFBO(e){for(var t of this.fbos)if(t.fbo===e){let i=600*e.height/e.width;t.width=600,t.height=i,t.quad.width=600,t.quad.height=i,t.quad.scale.set(600,i,1)}}hideAll(){this.fbos.forEach(e=>{e.quad.visible=!1,e.li.classList.remove("active")})}buildList(){for(;this.list.firstChild;)this.list.removeChild(this.list.firstChild);for(var e of this.fbos)this.list.appendChild(e.li)}setSize(e,t){this.camera.left=-(e/2),this.camera.right=e/2,this.camera.top=t/2,this.camera.bottom=-(t/2),this.camera.updateProjectionMatrix()}readPixel(e,i,a){if(this.currentU=i,this.currentV=a,null===this.currentObj)return;let r=e.fbo,s=~~(r.width*i),o=~~(r.height*a),n={};n[t.UnsignedByteType]=Uint8Array,n[t.ByteType]=Int8Array,n[t.ShortType]=Int16Array,n[t.UnsignedShortType]=Uint16Array,n[t.IntType]=Int32Array,n[t.UnsignedIntType]=Uint32Array,n[t.FloatType]=Float32Array,n[t.HalfFloatType]=Float32Array,n[t.UnsignedShort4444Type]=Uint16Array,n[t.UnsignedShort5551Type]=Uint16Array;var l=n[r.texture?r.texture.type:r.type];if(null===l)return;let d=new l(4);if(!0==r.isDataTexture){let e=1023==r.format?4:3,t=r.source.data.width;r.source.data.height;let i=t*o+s;d[0]=r.source.data.data[i*e].toFixed(4),d[1]=r.source.data.data[i*e+1].toFixed(4),d[2]=r.source.data.data[i*e+2].toFixed(4),d[3]=r.source.data.data[i*e+3].toFixed(4)}else this.renderer.readRenderTargetPixels(r,s,o,1,1,d);let h=`X : ${s} Y: ${o}`,c=e.formatter?e.formatter({x:s,y:o,u:i,v:a,r:d[0],g:d[1],b:d[2],a:d[3]}):`R: ${d[0]} G: ${d[1]} B: ${d[2]} A: ${d[3]}`;this.label.innerHTML=`${h}<br/>${c}`;let m=~~(i*r.width)*e.quad.width/r.width,u=~~(e.flipY?(1-a)*r.height:a*r.height)*e.quad.height/r.height;this.hotspot.style.width=`${e.quad.width/r.width}px`,this.hotspot.style.height=`${e.quad.height/r.height}px`,this.hotspot.style.transform=`translate3d(${m}px,${u}px,0)`,this.label.style.bottom=e.quad.height/r.height+"px"}update(){let e=this.renderer.autoClear;this.renderer.autoClear=!1,this.renderer.render(this.scene,this.camera),this.renderer.autoClear=e,this.autoUpdate&&this.readPixel(this.currentObj,this.currentU,this.currentV)}}(l.default);d.setSize(window.innerWidth,window.innerHeight),s.default.on(o.EngineEvents.RESIZE,(e,t)=>{d.setSize(e,t)}),s.default.on(o.EngineEvents.POST_RENDER,()=>{let e=l.default.getRenderTarget();d.update(),l.default.setRenderTarget(e)})}else d={attach:()=>{}};let h=d;e.s(["default",0,h],90587)},89267,e=>{e.v(t=>Promise.all(["static/chunks/5abfce983e942f33.js"].map(t=>e.l(t))).then(()=>t(61766)))},95079,e=>{e.v(t=>Promise.all(["static/chunks/8e97948e05a83318.js","static/chunks/5b7e92ba175d878f.js"].map(t=>e.l(t))).then(()=>t(71574)))},34172,e=>{e.v(t=>Promise.all(["static/chunks/ab31c50eeeb76282.js"].map(t=>e.l(t))).then(()=>t(39670)))},24034,e=>{e.v(t=>Promise.all(["static/chunks/3b295e065e3ab20f.js"].map(t=>e.l(t))).then(()=>t(2361)))},9685,e=>{e.v(t=>Promise.all(["static/chunks/b842aae6529ae1d1.js","static/chunks/eb61f5819630e43a.js","static/chunks/4d3d55bf9f79db2b.js","static/chunks/c5570dc79189af5b.js"].map(t=>e.l(t))).then(()=>t(95536)))},11563,e=>{e.v(t=>Promise.all(["static/chunks/91b8787f1b5e8cf1.js"].map(t=>e.l(t))).then(()=>t(41621)))},97623,e=>{e.v(t=>Promise.all(["static/chunks/28505a9fd9465b7c.js"].map(t=>e.l(t))).then(()=>t(56491)))},36708,e=>{e.v(e=>Promise.resolve().then(()=>e(39633)))}]);