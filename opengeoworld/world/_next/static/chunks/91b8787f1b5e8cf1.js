(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,41621,e=>{"use strict";var l=e.i(45168),r=e.i(88970),o=e.i(53868);let i=`
#ifndef FRESNEL_GLOW

    #define FRESNEL_GLOW

    varying vec3 vFresnelWorldNormal;
    varying vec3 vFresnelWorldPosition;

#endif
`,s=`
#ifdef FRESNEL_GLOW

    vFresnelWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vFresnelWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;

#endif
`,n=`
#ifndef FRESNEL_GLOW

    #define FRESNEL_GLOW

    varying vec3 vFresnelWorldNormal;
    varying vec3 vFresnelWorldPosition;

    uniform float fresnelPower;
    uniform float fresnelIntensity;
    uniform vec3 fresnelColor;
    uniform float fresnelTimer;
    uniform float fresnelSpeed;
    uniform float fresnelPulseAmount;

#endif
`,t=`
#ifdef FRESNEL_GLOW

    vec3 fresnelViewDir = normalize(cameraPosition - vFresnelWorldPosition);
    float fresnelDot = abs(dot(fresnelViewDir, normalize(vFresnelWorldNormal)));
    float fresnelFactor = pow(1.0 - fresnelDot, fresnelPower);
    float fresnelPulse = mix(1.0, 0.8 + 0.2 * sin(fresnelTimer * fresnelSpeed), fresnelPulseAmount);
    gl_FragColor.rgb += fresnelColor * fresnelFactor * fresnelIntensity * fresnelPulse;

#endif
`;var a=e.i(32845),f=e.i(24114);let d=`
#ifndef PULSE_EFFECT

    #define PULSE_EFFECT

    uniform float pulseSpeed;
    uniform float pulseTimer;
    uniform float pulseIntensity;
    uniform vec3 pulseColor;

#endif
`,u=`
#ifdef PULSE_EFFECT

    float pulseFactor = 0.5 + 0.5 * sin(pulseTimer * pulseSpeed);
    gl_FragColor.rgb += pulseColor * pulseFactor * pulseIntensity;

#endif
`,g=`
#ifndef DISSOLVE_EDGE

    #define DISSOLVE_EDGE

    varying vec3 vDissolveWorldPos;

#endif
`,m=`
#ifdef DISSOLVE_EDGE

    vDissolveWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;

#endif
`,c=`
#ifndef DISSOLVE_EDGE

    #define DISSOLVE_EDGE

    varying vec3 vDissolveWorldPos;

    uniform float dissolveThreshold;
    uniform float dissolveEdgeWidth;
    uniform vec3 dissolveEdgeColor;

#endif
`,v=`
#ifdef DISSOLVE_EDGE

    float dissolveY = vDissolveWorldPos.y;

    if (dissolveY < dissolveThreshold) discard;

    #ifndef SHADOW
        float edgeDist = dissolveY - dissolveThreshold;
        float edgeGlow = 1.0 - smoothstep(0.0, dissolveEdgeWidth, edgeDist);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, dissolveEdgeColor, edgeGlow);
        gl_FragColor.rgb += dissolveEdgeColor * edgeGlow * 1.5;
    #endif

#endif
`,p=`
#ifndef HOLOGRAM_EFFECT

    #define HOLOGRAM_EFFECT

    varying vec3 vHologramWorldPos;

#endif
`,h=`
#ifdef HOLOGRAM_EFFECT

    vHologramWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;

#endif
`,E=`
#ifndef HOLOGRAM_EFFECT

    #define HOLOGRAM_EFFECT

    varying vec3 vHologramWorldPos;

    uniform vec3 hologramColor;
    uniform float hologramScanDensity;
    uniform float hologramScanSpeed;
    uniform float hologramFlickerStrength;
    uniform float hologramTimer;

#endif
`,S=`
#ifdef HOLOGRAM_EFFECT

    float scanline = sin(vHologramWorldPos.y * hologramScanDensity + hologramTimer * hologramScanSpeed) * 0.5 + 0.5;
    float flicker = 1.0 - hologramFlickerStrength + hologramFlickerStrength * sin(hologramTimer * 30.0);
    gl_FragColor.rgb = hologramColor * (0.5 + 0.5 * scanline) * flicker;
    gl_FragColor.a = (0.3 + 0.4 * scanline) * flicker;

#endif
`;function y(e){return e&&e.length?e.map(e=>{let r=l.VisualPluginRegistry.get(e.id);return r?new r(e):(console.warn("Unknown plugin: "+e.id),null)}).filter(Boolean):[]}l.VisualPluginRegistry.register(r.default),l.VisualPluginRegistry.register(o.default),l.VisualPluginRegistry.register(class{static pluginName="FresnelGlowPlugin";static label="Fresnel Glow";static defaults={power:2,intensity:1.5,speed:2,pulse:1,color:"#00ccff"};static get name(){return"FresnelGlowPlugin"}constructor(e={}){this.name="FresnelGlowPlugin",this.uniforms={fresnelPower:{value:e.power??2},fresnelIntensity:{value:e.intensity??1.5},fresnelSpeed:{value:e.speed??2},fresnelColor:{value:new f.Color(e.color??"#00ccff")},fresnelPulseAmount:{value:e.pulse??1},fresnelTimer:a.default.timer},this.vertexShaderHooks={prefix:i,suffix:s},this.fragmentShaderHooks={prefix:n,suffix:t},this.defines={USE_NORMAL:""}}static getGUI(e){return{type:"folder",label:"Fresnel Glow",children:{power:{type:"number",label:"Power",value:[...e,"power"],min:.1,max:10,step:.1},intensity:{type:"number",label:"Intensity",value:[...e,"intensity"],min:0,max:5,step:.1},speed:{type:"number",label:"Speed",value:[...e,"speed"],min:0,max:20,step:.1},pulse:{type:"number",label:"Pulse",value:[...e,"pulse"],min:0,max:1,step:.01},color:{type:"color",label:"Color",value:[...e,"color"]}}}}}),l.VisualPluginRegistry.register(class{static pluginName="PulsePlugin";static label="Pulse";static defaults={speed:2,intensity:.5,color:"#ffffff"};static get name(){return"PulsePlugin"}constructor(e={}){this.name="PulsePlugin",this.uniforms={pulseSpeed:{value:e.speed??2},pulseIntensity:{value:e.intensity??.5},pulseColor:{value:new f.Color(e.color??"#ffffff")},pulseTimer:a.default.timer},this.vertexShaderHooks={},this.fragmentShaderHooks={prefix:d,suffix:u},this.defines={}}static getGUI(e){return{type:"folder",label:"Pulse",children:{speed:{type:"number",label:"Speed",value:[...e,"speed"],min:0,max:20,step:.1},intensity:{type:"number",label:"Intensity",value:[...e,"intensity"],min:0,max:5,step:.1},color:{type:"color",label:"Color",value:[...e,"color"]}}}}}),l.VisualPluginRegistry.register(class{static pluginName="DissolveEdgePlugin";static label="Dissolve Edge";static defaults={threshold:-5,edgeWidth:.15,edgeColor:"#ff6600"};static get name(){return"DissolveEdgePlugin"}constructor(e={}){this.name="DissolveEdgePlugin",this.uniforms={dissolveThreshold:{value:e.threshold??-5},dissolveEdgeWidth:{value:e.edgeWidth??.15},dissolveEdgeColor:{value:new f.Color(e.edgeColor??"#ff6600")}},this.vertexShaderHooks={prefix:g,suffix:m},this.fragmentShaderHooks={prefix:c,suffix:v},this.defines={}}static getGUI(e){return{type:"folder",label:"Dissolve Edge",children:{threshold:{type:"number",label:"Threshold",value:[...e,"threshold"],min:-10,max:10,step:.05},edgeWidth:{type:"number",label:"Edge Width",value:[...e,"edgeWidth"],min:.01,max:1,step:.01},edgeColor:{type:"color",label:"Edge Color",value:[...e,"edgeColor"]}}}}}),l.VisualPluginRegistry.register(class{static pluginName="HologramPlugin";static label="Hologram";static defaults={color:"#00ffcc",scanDensity:40,scanSpeed:3,flickerStrength:.05};static get name(){return"HologramPlugin"}constructor(e={}){this.name="HologramPlugin",this.uniforms={hologramColor:{value:new f.Color(e.color??"#00ffcc")},hologramScanDensity:{value:e.scanDensity??40},hologramScanSpeed:{value:e.scanSpeed??3},hologramFlickerStrength:{value:e.flickerStrength??.05},hologramTimer:a.default.timer},this.vertexShaderHooks={prefix:p,suffix:h},this.fragmentShaderHooks={prefix:E,suffix:S},this.defines={USE_NORMAL:""},this.transparent=!0}static getGUI(e){return{type:"folder",label:"Hologram",children:{color:{type:"color",label:"Color",value:[...e,"color"]},scanDensity:{type:"number",label:"Scan Density",value:[...e,"scanDensity"],min:1,max:100,step:1},scanSpeed:{type:"number",label:"Scan Speed",value:[...e,"scanSpeed"],min:0,max:20,step:.1},flickerStrength:{type:"number",label:"Flicker Strength",value:[...e,"flickerStrength"],min:0,max:1,step:.01}}}}}),e.s(["resolvePlugins",()=>y],41621)}]);