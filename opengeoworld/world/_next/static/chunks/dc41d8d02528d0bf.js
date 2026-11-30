(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,3056,e=>{"use strict";e.i(67217);var t=e.i(47465),i=e.i(24114);class s{constructor(){this.promiseList={},this._isLoading={}}get_url_extension(e){let t=e.split("."),i=t.pop();return"undefined"===i&&(i=t.pop()),i}loadTextures(e){return new Promise((t,i)=>{var s=[];let a=0;for(;a<e.length;){let t=e[a],i=t.alternateUrl?[t.url,t.alternateUrl]:[t.url],r=this.get_url_extension(i[0]).toLowerCase(),n="jpg"==r||"png"==r||"jpeg"==r;null==this[t.name]&&!0==n&&s.push(this.loadOnce(t)),a++}Promise.all(s).then(i=>{t(i);let s=0;for(;s<e.length;)this.unlock(e[s].name),s++})})}async loadTexture(e){return new Promise((s,a)=>{e.url,t.Subsystems.textures.loadTexture(e.url).then(t=>{this.set(e.name,t),s(t)}).catch(t=>{console.error(t);let a=new i.Texture;this.set(e.name,a),s(a)})})}async loadOnce(e){return null==this._isLoading[e.name]?(this._isLoading[e.name]=!0,this.loadTexture(e)):null==this[e.name]?new Promise(t=>{null==this.promiseList[e.name]&&(this.promiseList[e.name]=[]),this.promiseList[e.name].push(t)}):Promise.resolve(this[e.name])}isLock(e){return null!=this._isLoading[e]}unlock(e){if(null!=this.promiseList[e]){let t=0;for(;t<this.promiseList[e].length;)this.promiseList[e][t](this[e]),t++;this.promiseList[e]=null}}set(e,t){null==this[e]?this[e]=t:console.warn("texture already set")}remove(e){delete this[e],delete this._isLoading[e],delete this.promiseList[e]}getInstance(){return new s}}let a=new s;e.s(["default",0,a])},55003,e=>{"use strict";var t=e.i(24114);class i extends t.BufferGeometry{constructor(){super();const e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]);this.setAttribute("position",new t.BufferAttribute(e,3))}}let s=new i;e.s(["default",0,s])},81462,e=>{"use strict";var t=e.i(24114),i=e.i(59207),s=e.i(67217),a=e.i(3056),r=e.i(55003);let n=`

float when_fgt(float x, float y) {

	return max(sign(x - y), 0.0);
}

uniform float aspect;

// varying vec2 vPosition;

varying vec2 vUv;

void main() {

   vUv = vec2(0.5)+(position.xy)*0.5;

  //  vUv2 = mix(
  //  	    vec2(

  //  	      vUv.x,
  //  	      vUv.y * 1.0 / aspect + .5 * ( 1. - 1.0 / aspect )
	 //    ),
	 //    vec2(

	 //      vUv.x * aspect / 1.0 + .5 * ( 1. - aspect / 1.0),
	 //      vUv.y
	 //    )

 	// ,when_fgt(1.0, aspect));

 	// vPosition = position.xy;

   gl_Position = vec4( position.xy, 0.0,  1.0 );

}`,o=`
varying vec2 vUv; 

uniform sampler2D tInput;

uniform sampler2D tInput2;

uniform float intensity;

uniform vec3 bloomColor;

void main() { 

    // vec4 base       = lookup(saturate(texture2D(tInput, vUv)), lut);


    vec4 base       = min( vec4( 1.0) ,(texture2D(tInput, vUv))) ;
    
    vec4 blend      = min( vec4(1.0), texture2D( tInput2, vUv ) * vec4(bloomColor, 1.0) * intensity * 5.0);

    vec4 temp       = (1.0 - ((1.0 - base) * (1.0 - blend)));

    // float lumi   = czm_luminance(temp.rgb);

    // temp.rgb       +=  ((1.0 - lumi) * 0.08);

    // gl_FragColor = addblend( base, blend, 1.0);
    gl_FragColor = min( vec4(1.0), temp);

    #include <colorspace_fragment>

    // gl_FragColor = blend;


     // gl_FragColor = LinearTosRGB( gl_FragColor );

}
`,l=`
varying vec2 vUv;

void main() {

    vUv = vec2(0.5)+(position.xy)*0.5;

   gl_Position = vec4( position.xy, 0.0,  1.0 );

}`,h=`
varying vec2 vUv; 

uniform sampler2D tInput;

uniform sampler2D lutTexture;

#define INV_512         0.001953125
#define INV_512_HALF    0.0009765625
#define INV_8           0.125

#define LUT_FLIP_Y 1.0

vec4 lookup(in vec4 textureColor, in sampler2D lookupTable) {
    #ifndef LUT_NO_CLAMP
        textureColor = clamp(textureColor, 0.0, 1.0);
    #endif

    mediump float blueColor = textureColor.b * 63.0;

    mediump vec2 quad1;
    quad1.y = floor(floor(blueColor) * INV_8);
    quad1.x = floor(blueColor) - (quad1.y * 8.0);

    mediump vec2 quad2;
    quad2.y = floor(ceil(blueColor) * INV_8);
    quad2.x = ceil(blueColor) - (quad2.y * 8.0);

    highp vec2 texPos1;
    texPos1.x = (quad1.x * 0.125) + INV_512_HALF + ((0.125 - INV_512) * textureColor.r);
    texPos1.y = (quad1.y * 0.125) + INV_512_HALF + ((0.125 - INV_512) * textureColor.g);

    #ifdef LUT_FLIP_Y
        texPos1.y = 1.0-texPos1.y;
    #endif

    highp vec2 texPos2;
    texPos2.x = (quad2.x * 0.125) + INV_512_HALF + ((0.125 - INV_512) * textureColor.r);
    texPos2.y = (quad2.y * 0.125) + INV_512_HALF + ((0.125 - INV_512) * textureColor.g);

    #ifdef LUT_FLIP_Y
        texPos2.y = 1.0-texPos2.y;
    #endif

    lowp vec4 newColor1 = texture2D(lookupTable, texPos1);
    lowp vec4 newColor2 = texture2D(lookupTable, texPos2);

    lowp vec4 newColor = mix(newColor1, newColor2, fract(blueColor));

    newColor.a = textureColor.a;
    return newColor;
}


#define saturate(a) clamp( a, vec4(0.0), vec4(1.0) )


void main() { 

    vec4 base       = lookup(saturate(texture2D(tInput, vUv)), lutTexture);
    
    gl_FragColor = base;


    // #include <colorspace_fragment>


}
`,d=`
float when_fgt(float x, float y) {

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
		,when_fgt(baseratio, asp)
	);
}

varying vec2 vUv;

varying vec2 vUv2;

uniform float aspect;

void main() {

   vUv = vec2(0.5)+(position.xy)*0.5;

   vUv2 = correctRatio(vUv, 1.0, aspect);

   gl_Position = vec4( position.xy, 0.0,  1.0 );

}`,u=`
varying vec2 vUv; 

uniform sampler2D tInput;

varying vec2 vUv2;

uniform float dattime;

uniform float vignetteStrength;

uniform float vignetteFallOff;

uniform float amount;

uniform float speed;

uniform float strength;

uniform float glitchRatio;


const float scale = 1200.0;
const float amt = 0.025;// intensity of effect
const float spd = 2.0;//speed of scrolling rows transposed per second

float luma(vec3 color) {
  return dot(color, vec3(0.299, 0.587, 0.114));
}

float luma(vec4 color) {
  return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}


vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x*34.0)+1.0)*x);
}

float snoise(vec2 v)
  {
  const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                      0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                     -0.577350269189626,  // -1.0 + 2.0 * C.x
                      0.024390243902439); // 1.0 / 41.0
// First corner
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);

// Other corners
  vec2 i1;
  //i1.x = step( x0.y, x0.x ); // x0.x > x0.y ? 1.0 : 0.0
  //i1.y = 1.0 - i1.x;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  // x0 = x0 - 0.0 + 0.0 * C.xx ;
  // x1 = x0 - i1 + 1.0 * C.xx ;
  // x2 = x0 - 1.0 + 2.0 * C.xx ;
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

// Permutations
  i = mod289(i); // Avoid truncation effects in permutation
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));

  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;

// Gradients: 41 points uniformly over a line, mapped onto a diamond.
// The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

// Normalise gradients implicitly by scaling m
// Approximation of: m *= inversesqrt( a0*a0 + h*h );
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );

// Compute final noise value at P
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// float rand(vec2 co)
// {
//    return fract(sin(dot(co.xy,vec2(12.9898,78.233))) * 43758.5453);
// }

float rand(vec2 o)
{
  vec2 p = o * 256.0;
  vec3 p3  = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}


float when_eq(float x, float y) {
  return 1.0 - abs(sign(x - y));
}



vec4 getGlitch(sampler2D inTex, float noise, float xpos, float timer ){

    vec4 final = texture2D(inTex, vec2(xpos, vUv.y));

    final.rgb = mix(final.rgb, vec3(rand(vec2(vUv.y * timer))), noise * 0.3).rgb;
    
        // Apply a line pattern every 4 pixels
    final.rgb *= mix(1.0 - (0.15 * noise), 1.0, when_eq(floor(mod(vUv.y * 0.5, 1.0)), 0.0) );
    
    // Shift green/blue channels (using the red channel)
    final.g = mix(final.g, texture2D(inTex, vec2(xpos + noise * 0.05 * strength, vUv.y)).g, 1.0);
    final.b = mix(final.b, texture2D(inTex, vec2(xpos - noise * 0.05 * strength, vUv.y)).b, 1.0);

    return mix(final,  texture2D(inTex, vUv + vec2(-noise * 0.1, 0.0)), 0.2);
}


vec3 scanline(vec2 coord, vec3 screen, float timer){
  
    screen.rgb += sin((coord.y * scale - (timer * spd * 6.28))) * amt;
    return screen;
}

void main() { 

    float t = dattime * speed;

        // Create large, incidental noise waves
    float noise = max(0.0, snoise(vec2(t, vUv.y * 0.3)) - 0.3) * (1.42857);
    
    // Offset by smaller, constant noise waves
    noise = noise + (snoise(vec2(t*10.0, vUv.y * 2.4)) - 0.5) * 0.15;
        
    vec4 base = vec4(1.0);

    vec4 original = texture2D(tInput, vUv);
   
    float xpos = vUv.x - (noise * noise * 0.25) * strength ;

    float randX = rand( vec2(t) );

    base = original;

    if(randX < glitchRatio ){

      base = getGlitch(tInput, noise, xpos, t);
    }

    vec4 final        = base;

    vec4 storeFinal   = final;

    float dist        = distance(vUv2, vec2(0.5));

    final.rgb        *= smoothstep(0.8, vignetteFallOff * 0.799, dist * (vignetteStrength + vignetteFallOff));

    final.rgb = scanline(vUv, final.rgb, t);

    gl_FragColor      = mix(original,  final, amount);

    #include <colorspace_fragment>
}
`,c=`

varying vec2 vUv;

void main() {

   vUv = vec2(0.5)+(position.xy)*0.5;

   gl_Position = vec4( position.xy, 0.0,  1.0 );

}`,p=`
uniform float opacity;

uniform sampler2D tInput;

uniform float timer; 

uniform float speed;

varying vec2 vUv;

vec3 hue_shift(vec3 color, float dhue) {
	float s = sin(dhue);
	float c = cos(dhue);
	return (color * c) + (color * s) * mat3(
		vec3(0.167444, 0.329213, -0.496657),
		vec3(-0.327948, 0.035669, 0.292279),
		vec3(1.250268, -1.047561, -0.202707)
	) + dot(vec3(0.299, 0.587, 0.114), color) * (1.0 - c);
}

void main() {

	vec4 texel = texture2D( tInput, vUv );
	texel.rgb = hue_shift(texel.rgb, timer * 4.0 * speed + vUv.y * 3.0 );

  // texel.rgb * 1.2;
  
	gl_FragColor = texel;

	#include <colorspace_fragment>


}`;var m=e.i(32845),f=e.i(5814);({hudson:{id:"hudson",name:"hudson",image:f.Assets.lutmaps.hudsonImg,path:f.Assets.lutmaps.hudson},kodak:{id:"kodak",name:"kodak",image:f.Assets.lutmaps.kodakImg,path:f.Assets.lutmaps.kodak},sunset:{id:"sunset",name:"sunset",image:f.Assets.lutmaps.sunsetImg,path:f.Assets.lutmaps.sunset},custom:{id:"custom",name:"custom"}}).hudson;var v=t;class g{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let _=new v.OrthographicCamera(-1,1,1,-1,0,1);class y extends v.BufferGeometry{constructor(){super(),this.setAttribute("position",new v.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new v.Float32BufferAttribute([0,2,0,0,2,0],2))}}let x=new y;class A{constructor(e){this._mesh=new v.Mesh(x,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}let b={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},S={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new t.Color(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class M extends g{constructor(e,i,s,a){super(),this.strength=void 0!==i?i:1,this.radius=s,this.threshold=a,this.resolution=void 0!==e?new t.Vector2(e.x,e.y):new t.Vector2(256,256),this.clearColor=new t.Color(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new t.WebGLRenderTarget(r,n,{type:t.HalfFloatType}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){const i=new t.WebGLRenderTarget(r,n,{type:t.HalfFloatType});i.texture.name="UnrealBloomPass.h"+e,i.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(i);const s=new t.WebGLRenderTarget(r,n,{type:t.HalfFloatType});s.texture.name="UnrealBloomPass.v"+e,s.texture.generateMipmaps=!1,this.renderTargetsVertical.push(s),r=Math.round(r/2),n=Math.round(n/2)}this.highPassUniforms=t.UniformsUtils.clone(S.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new t.ShaderMaterial({uniforms:this.highPassUniforms,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader}),this.separableBlurMaterials=[];const o=[3,5,7,9,11];r=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(o[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new t.Vector2(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new t.Vector3(1,1,1),new t.Vector3(1,1,1),new t.Vector3(1,1,1),new t.Vector3(1,1,1),new t.Vector3(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=t.UniformsUtils.clone(b.uniforms),this.blendMaterial=new t.ShaderMaterial({uniforms:this.copyUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,blending:t.AdditiveBlending,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new t.Color,this.oldClearAlpha=1,this.basic=new t.MeshBasicMaterial,this.fsQuad=new A(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),a=Math.round(i/2);this.renderTargetBright.setSize(s,a);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(s,a),this.renderTargetsVertical[e].setSize(s,a),this.separableBlurMaterials[e].uniforms.invSize.value=new t.Vector2(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(e,t,i,s,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let t=0;t<this.nMips;t++)this.fsQuad.material=this.separableBlurMaterials[t],this.separableBlurMaterials[t].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[t]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[t].uniforms.colorTexture.value=this.renderTargetsHorizontal[t].texture,this.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[t]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[t];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?e.setRenderTarget(null):e.setRenderTarget(i),this.fsQuad.render(e),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let i=[];for(let t=0;t<e;t++)i.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new t.ShaderMaterial({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new t.Vector2(.5,.5)},direction:{value:new t.Vector2(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new t.ShaderMaterial({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}M.BlurDirectionX=new t.Vector2(1,0),M.BlurDirectionY=new t.Vector2(0,1);class w{constructor(){this.kernels=new t.Scene,this.kernels.matrixWorldAutoUpdate=!1,this.kernels.matrixAutoUpdate=!1,this.camera=new t.OrthographicCamera(-1,1,1,-1,0,1),this.settings={minFilter:t.LinearFilter,magFilter:t.LinearFilter,stencilBuffer:!1,colorSpace:t.SRGBColorSpace,depthBuffer:!1,generateMipmaps:!1},this.width=1,this.height=1,this.initPasses()}render(e,s,r,n){let o=r.type,l=r.value;if("Bloom"==o)this.bloomPass.threshold=l.threshold,this.bloomPass.highPassUniforms.smoothWidth.value=l.smoothing,this.blendKernel.material.uniforms.intensity.value=l.intensity,this.bloomPass.radius=l.radius,this.blendKernel.material.uniforms.tInput2.value=this.updateBloom(i.default,e,!0),this.blendKernel.material.uniforms.bloomColor.value.set(l.color).convertSRGBToLinear(),this.compute(this.blendKernel,{input:e,output:n||null,toScreen:!n});else if("custom"==o){if(null==this.customKernel&&(this.customKernel=this.initCustomKernel(r)),!0==r.value.useBloom){this.bloomPass.radius=l.radius;let t=null==l.useLuminancePass||l.useLuminancePass;this.customKernel.material.uniforms.tInput2.value=this.updateBloom(i.default,e,t)}this.compute(this.customKernel,{input:e,output:n||null,toScreen:!n})}else if("LookUpTable"==o){let i=l.image.path;if(this.lutKernel.currentLut!=i)try{if(a.default[i]){let e=a.default[i];e.minFilter=t.NearestFilter,e.magFilter=t.LinearFilter,e.generateMipmaps=!1,e.needsUpdate=!0,this.lutKernel.material.uniforms.lutTexture.value=a.default[i]}else a.default.loadTexture({name:i,url:i}).then(()=>{if(this.lutKernel.currentLut==i){let e=a.default[i];null!=e&&(e.minFilter=t.NearestFilter,e.magFilter=t.LinearFilter,e.generateMipmaps=!1,e.needsUpdate=!0,this.lutKernel.material.uniforms.lutTexture.value=e)}});this.lutKernel.currentLut=i}catch(e){}this.compute(this.lutKernel,{input:e,output:n||null,toScreen:!n})}else"Trippy"==o?(this.trippyKernel.material.uniforms.speed.value=l.speed,this.compute(this.trippyKernel,{input:e,output:n||null,toScreen:!n})):"TV"==o&&(this.tvKernel.material.uniforms.vignetteFallOff.value=l.vignetteFallOff,this.tvKernel.material.uniforms.vignetteStrength.value=l.vignetteStrength,this.tvKernel.material.uniforms.glitchRatio.value=l.glitchRatio,this.tvKernel.material.uniforms.amount.value=l.amount,this.tvKernel.material.uniforms.strength.value=l.strength,this.tvKernel.material.uniforms.speed.value=l.speed,this.compute(this.tvKernel,{input:e,output:n||null,toScreen:!n}))}compute(e,t={}){e.mesh.frustumCulled=!1,e.mesh.matrixAutoUpdate=!1,this.kernels.add(e.mesh),t.input&&(e.mesh.material.uniforms.tInput.value=t.input.texture),!0==t.toScreen?(null!=i.default.getRenderTarget()&&i.default.setRenderTarget(null),!1==i.default.autoClear&&i.default.clear(!0,!0,!1)):null==t.output?i.default.setRenderTarget(e.output):i.default.setRenderTarget(t.output),i.default.render(this.kernels,this.camera),this.kernels.remove(e.mesh)}initPasses(){this.bloomPass=new M(new t.Vector2(256,256),1,.7,.23),this._clearColor=new t.Color,this.blendKernel={material:new t.ShaderMaterial({uniforms:{tInput:{value:null},tInput2:{value:null},intensity:{value:5},bloomColor:{value:new t.Color(0xffffff)}},vertexShader:n,fragmentShader:o,depthTest:!1,depthWrite:!1,transparent:!1,side:0})},this.blendKernel.mesh=new t.Mesh(r.default,this.blendKernel.material),this.tvKernel={material:new t.ShaderMaterial({uniforms:{vignetteFallOff:{value:.5},vignetteStrength:{value:.5},dattime:m.default.timer,glitchRatio:{value:.5},speed:{value:1},amount:{value:1},strength:{value:1},aspect:m.default.aspect,tInput:{value:null}},vertexShader:d,fragmentShader:u,depthTest:!1,depthWrite:!1,transparent:!1,side:0})},this.tvKernel.mesh=new t.Mesh(r.default,this.tvKernel.material);let e=new Image;e.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAIAAAB7GkOtAAAGIklEQVR4Ae3dAWZEQRCE4Rq67/H2/pcMAINFhFXZ7xNAlvLg12Amybz92/f/8Omfn4z99ttvv/2/+vkEgK8jAAACAIAAACAAAAgAAAIAgAAAIAAACAAABQHYAOACAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAADwKDwALgAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAIBqAgCAAADgUXgAXAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAgACcJ93G/o9a399++10AAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAMAfEoANAC4AAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAADwKDwALgAABABAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAACqAwCAAAAgAAAIAAAehQfABQCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAACMB5pdvYb7/9tex3AQAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAA3AHYAOACAEAAABAAAAQAAAEAQAAAqA4AAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgEfhAXABACAAAAgAAAIAgAAAIAAACAAAAgAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAADgUXgAXAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAgACcJ93Gfvvtr2W/CwAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEA4A7ABgAXAAACAIAAACAAAAgAAAIAQHUAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAADwKD4ALAAABAEAAABAAAAQAAAEAQAAAEAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAj8ID4AIAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAAATgvNJt7Lff/lr2uwAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAO4AbABwAQAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgEfhAXABACAAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAADgUXgAXAAACAAAAgCAAAAIAAACAIAAACAAAAgAAAIAQHUAzpNuY7/99tey3wUAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAAHAHYAOACwAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAADwKD4ALAAABABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAj8ID4AIAQAAAEAAABABAAAAQAAAEAAABAEAAABAAAKoDcJ50G/vt/+L96/vb7wIA4J8FAAABAEAAABAAAAQAAAEAQAAAEAAABABAADYAuAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAMCj8AC4AAAQAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAA8Cg8AC4AAAQAAAEAQAAABAAAAQBAAAAQAAAEAAABAKA6AOeVbmO//fbXst8FAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAABwB2ADgAsAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAA8Cg+ACwAAAQAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAI/CA+ACAEAAABAAAIoDAIAAACAAAAgAAAIAgAAAIAAA/AAO+RnEmKwFvAAAAABJRU5ErkJggg==";let i=new t.Texture(e);i.minFilter=t.NearestFilter,i.magFilter=t.LinearFilter,i.generateMipmaps=!1,i.needsUpdate=!0,this.lutKernel={material:new t.ShaderMaterial({uniforms:{tInput:{value:null},lutTexture:{value:i}},vertexShader:l,fragmentShader:h,depthTest:!1,depthWrite:!1,transparent:!0,side:0}),currentLut:null},this.lutKernel.mesh=new t.Mesh(r.default,this.lutKernel.material),this.trippyKernel={material:new t.ShaderMaterial({uniforms:{tInput:{value:null},timer:m.default.timer,speed:{value:.1}},vertexShader:c,fragmentShader:p,depthTest:!1,depthWrite:!1,transparent:!1,side:0})},this.trippyKernel.mesh=new t.Mesh(r.default,this.trippyKernel.material)}initCustomKernel(e){let i=e.value.kernel;return{material:i,mesh:new t.Mesh(r.default,i)}}updateBloom(e,t,i=!0){let s,a=this.bloomPass;e.getClearColor(this._clearColor);let r=e.getClearAlpha(),n=e.autoClear;e.autoClear=!1,e.setClearColor(0,0),i?(a.highPassUniforms.tDiffuse.value=t.texture,a.highPassUniforms.luminosityThreshold.value=a.threshold,a.fsQuad.material=a.materialHighPassFilter,e.setRenderTarget(a.renderTargetBright),e.clear(),a.fsQuad.render(e),s=a.renderTargetBright):s=t;for(let t=0;t<a.nMips;t++)a.fsQuad.material=a.separableBlurMaterials[t],a.separableBlurMaterials[t].uniforms.colorTexture.value=s.texture,a.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionX,e.setRenderTarget(a.renderTargetsHorizontal[t]),e.clear(),a.fsQuad.render(e),a.separableBlurMaterials[t].uniforms.colorTexture.value=a.renderTargetsHorizontal[t].texture,a.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionY,e.setRenderTarget(a.renderTargetsVertical[t]),e.clear(),a.fsQuad.render(e),s=a.renderTargetsVertical[t];return a.fsQuad.material=a.compositeMaterial,a.compositeMaterial.uniforms.bloomStrength.value=a.strength,a.compositeMaterial.uniforms.bloomRadius.value=a.radius,e.setRenderTarget(a.renderTargetsHorizontal[0]),e.clear(),a.fsQuad.render(e),e.setClearColor(this._clearColor,r),e.autoClear=n,a.renderTargetsHorizontal[0].texture}resize(e,t,i){this.width=e,this.height=t,this.bloomPass&&this.bloomPass.setSize(e*i,t*i)}getFBO(){return new t.WebGLRenderTarget(1,1,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter})}}var E=e.i(19972),T=e.i(25206),D=e.i(90587),C=e.i(46309);let P=new t.Color,O=new class{constructor(){this.settings={minFilter:t.LinearFilter,magFilter:t.LinearFilter,type:t.HalfFloatType,stencilBuffer:!1,colorSpace:t.SRGBColorSpace,generateMipmaps:!1},this.target=new t.WebGLRenderTarget(1,1,this.settings),this.occlusion=new t.WebGLRenderTarget(1,1,this.settings),s.FBO_DEBUG&&(D.default.attach(this.target,"color"),D.default.attach(this.occlusion,"occlusion")),this.quad=new w,this.addEvents(),this.oldClearColor=new t.Color,this.resize(window.innerWidth,window.innerHeight),this.previousLightingRenderSetting=null,this.options={enabled:!1,type:null},globalThis.setupLights=!0}render(e,t,s){null!=i.default.info.render.manualFrame&&i.default.info.render.manualFrame++,(0,C.incrementFrame)(),E.default.emit(T.EngineEvents.BEFORE_SCENE_RENDER,e,t);let a=i.default.getRenderTarget();if(!0==this.options.enabled&&(null==this.options.value.amount||this.options.value.amount>0)){m.default.isDynamicRendering.value=0;let r=this.options.type,n=i.default.autoClear;i.default.getClearColor(P),i.default.autoClear=!1,i.default.setRenderTarget(this.target),i.default.clear(!0,!0,!1),i.default.render(e,t),"custom"==r&&this.options?.value?.useOcclusion==!0&&this.renderOcclusionTarget(e,t),i.default.sortObjects=!1,this.quad.render(this.target,this.occlusion,this.options,s),i.default.sortObjects=!0,a!=i.default.getRenderTarget()&&i.default.setRenderTarget(a),i.default.autoClear=n}else null!=s&&i.default.setRenderTarget(s),i.default.render(e,t),null!=s&&i.default.setRenderTarget(a)}renderOcclusionTarget(e,t){i.default.getClearColor(this.oldClearColor),i.default.setClearColor(0,1),i.default.setRenderTarget(this.occlusion),i.default.clear(!0,!0,!1),E.default.emit(T.EngineEvents.OCCLUSION,!0);let s=e.matrixWorldAutoUpdate,a=t.matrixWorldAutoUpdate;e.matrixWorldAutoUpdate=!1,t.matrixWorldAutoUpdate=!1;let r={x:m.default.resolution.value.x,y:m.default.resolution.value.y};m.default.resize(.5*r.x,.5*r.y),i.default.render(e,t),e.matrixWorldAutoUpdate=s,t.matrixWorldAutoUpdate=a,E.default.emit(T.EngineEvents.OCCLUSION,!1),i.default.setClearColor(this.oldClearColor,1),m.default.resize(r.x,r.y)}resize(e,t,i=null){this.width=e,this.height=t;let a=null==i?s.DPI:i;this.target.setSize(Math.floor(e*a),Math.floor(t*a)),this.occlusion.setSize(Math.floor(e*a*.5),Math.floor(t*a*.5)),this.quad.resize(.5*e,.5*t,a)}addEvents(){E.default.on(T.EngineEvents.RESIZE,this.resize.bind(this))}};e.s(["default",0,O],81462)},94301,e=>{"use strict";e.s(["SpaceEvents",0,{START:"start",STOP:"stop",FRAME:"frame",UPDATE:"update",FIXED_UPDATE:"fixedUpdate",LATE_UPDATE:"lateUpdate",BEFORE_RENDER:"beforeRender",DISPOSE:"dispose"}])},39627,e=>{"use strict";var t=e.i(25206),i=e.i(19972),s=e.i(48866),a=e.i(40838),r=e.i(24114),n=e.i(81462),o=e.i(59207),l=e.i(67217),h=e.i(90587),d=e.i(65334);let u={width:1024,height:1024},c=new class{_isPerspective(e){return e instanceof r.PerspectiveCamera}async captureFrame(e){let{width:t,height:i,space:a}=e=Object.assign({},u,e),n=new r.WebGLRenderTarget(t,i,{colorSpace:r.SRGBColorSpace}),o=s.default.current;if(!this._isPerspective(o))throw Error("Camera is not a PerspectiveCamera");let l=o.aspect;try{o.aspect=t/i,o.updateProjectionMatrix(),a.updateMatrixWorld(!0);let s=this.renderFrame(n,e),r=document.createElement("canvas");r.width=t,r.height=i,r.getContext("2d").putImageData(s,0,0);let l=r.toDataURL("image/jpeg");return r=null,l}finally{o.aspect=l,o.updateProjectionMatrix()}}renderFrame(e,t){let{space:i}=t;return i.lighting?._lighting?.active==!0?(0,d.SET_LIGHTING_STATE)(!0):(0,d.SET_LIGHTING_STATE)(!1),n.default.render(i,s.default.current,e),l.FBO_DEBUG&&h.default.attach(e,"2D screenshot "),this.getRenderTargetImage(e)}getRenderTargetImage(e,t=0){let i=e.width,s=e.height,a=new Uint8Array(i*s*4);o.default.readRenderTargetPixels(e,0,0,i,s,a,t),o.default.setRenderTarget(null);let r=new Uint8Array(a.length),n=4*i;for(let e=0;e<s;e++)r.set(a.subarray(e*n,(e+1)*n),(s-1-e)*n);return new ImageData(Uint8ClampedArray.from(r),i,s)}};var p=e.i(46965),m=e.i(4567),f=e.i(94301);class v{_space;_disposed=!1;_nextId=1;_tasks=new Map;constructor(e){this._space=e,this._space.on(f.SpaceEvents.UPDATE,this._onUpdate),this._space.on(f.SpaceEvents.DISPOSE,this._onDispose)}schedule(e,t){if(this._disposed)throw Error("Cannot schedule work on a disposed space.");if(!Number.isFinite(e)||e<0)throw Error("space.schedule(delay, callback) requires a non-negative finite delay.");if("function"!=typeof t)throw Error("space.schedule(delay, callback) requires a callback function.");let i={id:this._nextId++,active:!0,remaining:e,callback:t};return this._tasks.set(i.id,i),{cancel:()=>{i.active&&(i.active=!1,this._tasks.delete(i.id))},get active(){return i.active}}}dispose(){if(!this._disposed){for(let e of(this._disposed=!0,this._tasks.values()))e.active=!1;this._tasks.clear(),this._space.off(f.SpaceEvents.UPDATE,this._onUpdate),this._space.off(f.SpaceEvents.DISPOSE,this._onDispose)}}_onUpdate=e=>{if(this._disposed||0===this._tasks.size)return;let t=[];for(let i of this._tasks.values())i.active&&(i.remaining-=e,i.remaining<=1e-9&&(i.active=!1,this._tasks.delete(i.id),t.push(i)));for(let e of t)try{e.callback()}catch(e){this._space._emitError(e,{scope:"script"})}};_onDispose=()=>{this.dispose()}}class g extends p.default{components=null;registry=null;physics=null;options;_lifecycle=null;_isReady=!1;_readyDeferred=(0,m.deferred)();_wasDisposed=!1;_scheduler;constructor(e){super(),this.options=e,this.matrixAutoUpdate=!1,globalThis.$space=this,this._scheduler=new v(this),i.default.once(t.EngineEvents.GAME_POST_READY,()=>{this._wasDisposed||(this._isReady=!0,this._readyDeferred.resolve(),this.options?.loadOpts?.autoStart==="auto"&&setTimeout(()=>{this.start()},0))})}get isReady(){return this._isReady}get ready(){return this._readyDeferred.promise}get camera(){return s.default.current}set camera(e){s.default.current=e}get scene(){return a.default}get background(){return this.components?.background}get fog(){return this.components?.fog}get lighting(){return this.components?.lighting}get envMap(){return this.components?.envMap}start(e){i.default.emit(t.EngineEvents.GAME_START,e)}stop(e){i.default.emit(t.EngineEvents.GAME_STOP,e)}schedule(e,t){return this._scheduler.schedule(e,t)}captureFrame(e={}){return c.captureFrame({space:this,...e})}_onEngineEvent(e,t){return i.default.on(e,t),()=>{i.default.off(e,t)}}dispose(){this._wasDisposed||(this._wasDisposed=!0,this._scheduler.dispose(),this.components=null,this.physics=null,this.options=null)}use(e){let t=[];if(e.onStart){let i=e.onStart;this.on(f.SpaceEvents.START,i),t.push(()=>this.off(f.SpaceEvents.START,i))}if(e.onStop){let i=e.onStop;this.on(f.SpaceEvents.STOP,i),t.push(()=>this.off(f.SpaceEvents.STOP,i))}if(e.onFrame){let i=e.onFrame;this.on(f.SpaceEvents.FRAME,i),t.push(()=>this.off(f.SpaceEvents.FRAME,i))}if(e.onUpdate){let i=e.onUpdate;this.on(f.SpaceEvents.UPDATE,i),t.push(()=>this.off(f.SpaceEvents.UPDATE,i))}if(e.onFixedUpdate){let i=e.onFixedUpdate;this.on(f.SpaceEvents.FIXED_UPDATE,i),t.push(()=>this.off(f.SpaceEvents.FIXED_UPDATE,i))}if(e.onLateUpdate){let i=e.onLateUpdate;this.on(f.SpaceEvents.LATE_UPDATE,i),t.push(()=>this.off(f.SpaceEvents.LATE_UPDATE,i))}if(e.onBeforeRender){let i=e.onBeforeRender;this.on(f.SpaceEvents.BEFORE_RENDER,i),t.push(()=>this.off(f.SpaceEvents.BEFORE_RENDER,i))}if(e.onDispose){let i=e.onDispose;this.once(f.SpaceEvents.DISPOSE,i),t.push(()=>this.off(f.SpaceEvents.DISPOSE,i))}return()=>t.forEach(e=>e())}destroy(){this._wasDisposed||(this._wasDisposed=!0,this._lifecycle?.dispose(),this._lifecycle=null,i.default.emit(t.EngineEvents.SPACE_DESTROY_REQUESTED,this))}}e.s(["Space",()=>g],39627)},39399,e=>{"use strict";var t=e.i(93483),i=e.i(54465),s=e.i(25206),a=e.i(19972),r=e.i(54973),n=e.i(20632),o=e.i(46965),l=e.i(4567),h=e.i(67217);let d={muted:!1,volume:1,volumeBG:1};class u{_container;_sources;_sourcesById;_active;_interacted;_disposers;_settingNeedsUpdate;constructor(e){this._container=e,this._sources=[],this._sourcesById={},this._active=!1,this._interacted=!1,this._disposers=[],this._settingNeedsUpdate=!1,this._onUpdate=()=>{let e=this._sources;if(0!==e.length)for(let t=0;t<e.length;t++){let i=e[t],s=i.select();this._updateMuted(i,d,s),i.audioSource.muted||this._updateVolume(i,d,s)}},this._addEvents(),h.USER_INTERACTED.then(()=>{this._interacted=!0})}_addEvents(){this._active||(this._active=!0,a.default.on(s.EngineEvents.LATE_UPDATE,this._onUpdate))}_removeEvents(){this._active&&(this._active=!1,a.default.off(s.EngineEvents.LATE_UPDATE,this._onUpdate))}_onUpdate;_updateMuted(e,t,i){let s=!this._interacted||i.muted||t.muted;e.audioSource.muted!==s&&(e.audioSource.muted=s)}_updateVolume(e,t,i){let s="ambient"===i.audioType?t.volumeBG:t.volume,a=i.volume*s;e.audioSource.volume!==a&&(e.audioSource.volume=a)}addAudioSource(e,t,i=()=>e.data){if(null==t)throw Error("audioSource is null");this._sources.push({component:e,audioSource:t,select:i}),this._sourcesById[e.componentId]=this._sources[this._sources.length-1],e.on(e.EVENTS.DISPOSED,()=>{this.removeAudioSource(e)})}removeAudioSource(e){this._sources=this._sources.filter(t=>t.component!==e),delete this._sourcesById[e.componentId]}dispose(){this._removeEvents(),this._disposers.forEach(e=>e()),this._disposers=[],this._sources=[]}}class c extends o.default{_opts;_registry;_dataDict;_isLoading;_data;_components;_postLoadTasks;_componentsById;_componentsByScriptId;_componentsByScriptTag;_componentsByType;wasDisposed;_spaceLoaded;_audioManager;constructor(e){super(),this._opts=e,this._registry=null,this._isLoading=!1,this._components=[],this._postLoadTasks=[],this._componentsById={},this._componentsByScriptId={},this._componentsByScriptTag={},this._componentsByType={},this._spaceLoaded=(0,l.deferred)(),this._audioManager=new u(this),this._hasEvents=!1,this._onGameStart=()=>{this.space.physics.active=!0},this._onGameStop=()=>{this.space.physics.active=!1},this._nodesPromises={},this._upgrades={added:{},updated:{},removed:{}},this.matrixAutoUpdate=!1,this._registry=e.space.registry,e.space.add(this),this._dataDict=e.data,this._data=Object.values(e.data),this._components=[],this._componentsById={},globalThis.ckit=this,this._addEvents()}_hasEvents;_addEvents(){this._hasEvents||(this._hasEvents=!0,a.default.on(s.EngineEvents.GAME_START,this._onGameStart),a.default.on(s.EngineEvents.GAME_STOP,this._onGameStop))}_removeEvents(){this._hasEvents&&(this._hasEvents=!1,a.default.off(s.EngineEvents.GAME_START,this._onGameStart),a.default.off(s.EngineEvents.GAME_STOP,this._onGameStop))}_onGameStart;_onGameStop;get space(){return this._opts.space}_nodesPromises;_getPriority(e){let t=this._registry.factoryClasses[e.type];return null==t?(console.error("factory is null for "+e.type),null):t.info.priority??n.COMPONENT_PRIORITY.MEDIUM}get components(){return this._components}async _build(){try{this._isLoading=!0;let e=[];Object.values(this._dataDict).forEach(t=>{let i=this._getPriority(t);null!=i&&(null==e[i]&&(e[i]=[]),e[i].push(t))}),await this._buildGroup(e[0],0);for(let t=1;t<e.length;t++)await this._buildGroup(e[t],t);return this.emit(s.EngineEvents.GAME_SPACE_LOADED),a.default.emit(s.EngineEvents.GAME_SPACE_LOADED,{space:this._opts.space}),this._spaceLoaded.resolve(),new Promise(e=>{setTimeout(()=>{Promise.all(this._postLoadTasks).then(e)},0)})}finally{this._isLoading=!1}}addLoadTask(e){this._postLoadTasks.push(e.catch(e=>{console.error("Error in post load task",e)}))}async _buildGroup(e,t,i=!1){null!=e&&0!==e.length&&(await Promise.all(e.map(e=>{if(e.__skipBuild)return;let t=this._getNode(e);return(this._opts.loadOpts?.looseMode||h.IS_EDIT_MODE)&&(t=t.catch(t=>{console.error("Error building component "+e.id,t)})),t})),await this._resolve(t))}_upgrades;_upagrade_add(e){null==this._upgrades&&console.error("Too late to push upgrade"),this._upgrades.added[e.id]=e}_upgrade_remove(e){null==this._upgrades&&console.error("Too late to push upgrade"),this._upgrades.removed[e]=!0}_upgrade_update(e){null==this._upgrades&&console.error("Too late to push upgrade"),this._upgrades.updated[e.id]=e}_flushUpgrades(){let e=this._upgrades;return this._upgrades=null,e}async _buildNode(e){if(e.parentId&&null==this._componentsById[e.parentId]){let t=this._dataDict[e.parentId],i=!1;try{null==t&&(console.error("Can't find parent ",e.parentId,"Trying to fix"),this._dataDict[e.parentId]=t={id:e.parentId,type:"group"},i=!0);let s=this._getPriority(e),a=this._getPriority(t);if(s<a)return void console.error(`Can't parent ${e.id} to ${t.id} with a lower priority`);if(await this._getNode(t),i){let e=this._componentsById[t.id].data;this._upagrade_add(e)}}catch(e){console.error(e.message)}}return this._createInternal(e,{persistent:!0})}_updateComponentTag(e,t,i){if(i!==t){if(i){let t=(this._componentsByScriptTag[i]||[]).indexOf(e);t>-1&&this._componentsByScriptTag[i].splice(t,1)}t&&(this._componentsByScriptTag[t]??=[],this._componentsByScriptTag[t].push(e))}}_updateComponentScriptId(e,t,i){i!==t&&(i&&delete this._componentsByScriptId[i],t&&(this._componentsByScriptId[t]=e))}async _getNode(e){if(null!=this._nodesPromises[e.id])return this._nodesPromises[e.id];let t=this._buildNode(e);return this._nodesPromises[e.id]=t,t}async _resolve(e){let t=Object.values(this._registry.componentTypes).filter(t=>t.info.priority===e);await Promise.all(t.map(e=>e.onResolve()))}_byDataId(e){return this._componentsById[e]}byInternalId(e){return this._componentsById[e]}get loaded(){return this._spaceLoaded.promise}get background(){return this.byType("background")?.[0]}get fog(){return this.byType("fog")?.[0]}get lighting(){return this.byType("lighting")?.[0]}get envMap(){return this.byType("envmap")?.[0]}byId(e){return this._componentsByScriptId[e]??this._componentsById[e]}byTag(e){return this._componentsByScriptTag[e]||[]}byType(e){return this._componentsByType?.[e]||[]}byName(e){return this._components.filter(t=>t.data.name===e)}filter(e){return this._components.filter(e)}find(e){return this._components.find(e)}forEach(e){return this._components.forEach((t,i)=>e(t,i))}create(e,t={}){return this._createInternal(e,{...t,persistent:!1})}_timeout(e,t,i){return new Promise((s,a)=>{let r=!1,n=setTimeout(()=>{a(Error(i)),r=!0},t);e.then(e=>{r||(r=!0,clearTimeout(n),s(e))},e=>{r||(r=!0,clearTimeout(n),a(e))})})}async _createInternal(e,i={}){let r={...e},n=Object.values(r.children??{});delete r.children;let o=await this._registry.getOrCreateFactory(r.type,{...this._opts,container:this});if(i?.abort?.aborted)return null;if(null==o)return console.warn("Factory is null for ",r.type),null;if(null==(i={...i}).parent)if(r.parentId){if(i.parent=this.byInternalId(r.parentId),null==i.parent)throw Error("Can't find parent "+r.parentId)}else i.parent=this;else i.parent instanceof t.Component3D&&(r.parentId=i.parent.data.id);let l=await this._timeout(o.onAddInstance(r,i),12e4,"Timeout creating component "+r.type+" "+r.url);if(i?.abort?.aborted)return o.onRemoveInstance(l),null;l[t.OPTS].persistent=!!i.persistent,l.childComponents.forEach(e=>{e[t.OPTS].createdOnInit=!0}),this._components.push(l),this._componentsById[r.id]=l,this._updateComponentScriptId(l,r.script?.identifier,null),this._updateComponentTag(l,r.script?.tag,null);let h=r?.type;if(h&&(this._componentsByType[h]??=[],this._componentsByType[h].push(l)),l.userData.opts=i,l.isPersistent&&a.default.emit(s.EngineEvents.COMPONENT_ADDED,l),n?.length){let e=await Promise.all(n.map(e=>this._createInternal(e,{...i,parent:l})));l.emit(l.EVENTS.CHILDREN_LOADED,e)}return!0!=i.duplicating&&(l._isLoading=!1),l}destroy(e){if(e._isLoading=!0,e.wasDisposed)return!1;if(null==this._componentsById[e.data.id])return console.error("Can't find component "+e.data.id),!1;if(e.childComponents.forEach(e=>{e instanceof t.Component3D&&this.destroy(e)}),(0,i.removeItem)(this._components,e),delete this._componentsById[e.data.id],e.data?.script?.identifier&&delete this._componentsByScriptId[e.data.script.identifier],e.data?.script?.tag){let t=(this._componentsByScriptTag[e.data.script.tag]||[]).indexOf(e);t>-1&&this._componentsByScriptTag[e.data.script.tag].splice(t,1)}if(e.data?.type&&"string"==typeof e.data.type){let t=(this._componentsByType[e.data.type]||[]).indexOf(e);t>-1&&this._componentsByType[e.data.type].splice(t,1)}let r=this._registry.componentTypes[e.data.type];return e.isPersistent&&a.default.emit(s.EngineEvents.COMPONENT_REMOVED,e),r.onRemoveInstance(e),e._isLoading=!1,!0}async duplicate(e,t){return(await this._duplicateInternal([e],{...t,persistent:!1}))[0]}async _duplicateInternal(e,t={}){return await this._duplicateInternalRecursive(e,t,{})}async _duplicateInternalRecursive(e,i={},s={}){return await Promise.all(e.map(async e=>{if(e.info.singleton)throw Error("Can't duplicate singleton component "+e.data.id);var a=structuredClone(e.data);a.script?.identifier&&delete a.script.identifier;let n=(0,r.nanoid)(),o=a.id;a.id=`${a.type}_${n}`,i?.overrideOpts!=null&&(a={...a,...i.overrideOpts}),i?.parent&&(a.parentId=i.parent.data?.id);let l=await this._createInternal(a,{...i,duplicating:!0,persistent:i.persistent});s[o]=l.componentId;let h=e.childComponents.filter(e=>e[t.OPTS].persistent),d=await this._duplicateInternalRecursive(h,{...i,parent:l},s);return l.emit(l.EVENTS.CHILDREN_LOADED,d),l}))}onSpaceLoaded(e){return this.once(s.EngineEvents.GAME_SPACE_LOADED,e),()=>{this.off(s.EngineEvents.GAME_SPACE_LOADED,e)}}dispose(){this.wasDisposed||(this.wasDisposed=!0,this._removeEvents(),this._components.slice().forEach(e=>{this.destroy(e)}),this._components=null,this._opts=null,this._dataDict=null)}}e.s(["ComponentManager",()=>c],39399)},14860,e=>{"use strict";var t=e.i(24114),i=e.i(19972),s=e.i(25206);let a=null;async function r(){return null==a&&(a=await e.A(89267)),a}var n=e.i(48944),o=e.i(40838);class l{_physics;me;other;frame;constructor(e,t,i,s){this._physics=e,this.me=t,this.other=i,this.frame=s,this._contactPoints=null}_contactPoints;get contactPoints(){if(null!==this._contactPoints)return this._contactPoints;if(this._physics.frame!==this.frame)throw Error("The frame number of the collision event does not match the current frame number of the physics world.");let e=[],i=this.me.collider.raw,s=this.other.collider.raw;return this._physics.world.contactPair(i,s,(i,s)=>{try{let a=i.numContacts(),r=new t.Vector3().copy(i.normal());for(let n=0;n<a;n++){let a=new t.Vector3().copy(i.localContactPoint1(n)),o=s?this.other:this.me;a.applyQuaternion(o.quaternion).add(o.position),e.push({position:a,normal:r,depth:i.contactDist(n)})}}catch(e){}}),this._contactPoints=e,e}forEachManifold(e){let t=this.me.collider.raw,i=this.other.collider.raw;this._physics.world.contactPair(t,i,e)}}class h{me;other;frame;constructor(e,t,i){this.me=e,this.other=t,this.frame=i}}let d={Idle:0,Enter:1,Stay:2,Exit:3};class u{STATES=d;_state={type:d.Idle,collision:null};currentCollision=null;get state(){return this._state}update(e){let t=this.currentCollision;switch(this.currentCollision=null,t&&(t.frame=e),this._state.type){case d.Idle:null!=t&&(this._state.type=d.Enter,this._state.collision=t);break;case d.Enter:case d.Stay:null!=t?(this._state.type=d.Stay,this._state.collision=t):this._state.type=d.Exit;break;case d.Exit:null!=t?(this._state.type=d.Enter,this._state.collision=t):(this._state.type=d.Idle,this._state.collision=null)}return this._state}}class c{engine;_parent;static _rawCollidersMap=new WeakMap;static getFromRaw(e){return this._rawCollidersMap.get(e)}_rawColliderDesc;_rawCollider;_options;_enabled;constructor(e,t,i){this.engine=e,this._parent=i,this._enabled=!0,this._wasDisposed=!1,this._activeEvents={collision:!1,sensor:!1,any:!1},this._fsms=new Map,this._options=structuredClone(t),this._createCollider()}_createCollider(){let e,t=this._options;switch(t.type){case n.COLLIDER_TYPES.MESH:e=this.engine.RAPIER.ColliderDesc.trimesh(t.vertices,t.indices);break;case n.COLLIDER_TYPES.CUBE:e=this.engine.RAPIER.ColliderDesc.cuboid(.5*t.width,.5*t.height,.5*t.depth);break;case n.COLLIDER_TYPES.SPHERE:e=this.engine.RAPIER.ColliderDesc.ball(t.radius);break;case n.COLLIDER_TYPES.CAPSULE:e=this.engine.RAPIER.ColliderDesc.capsule(.5*t.height,t.radius);break;case n.COLLIDER_TYPES.CYLINDER:e=this.engine.RAPIER.ColliderDesc.cylinder(.5*t.height,t.radius);break;default:throw Error(`Unsupported collider type: ${t.type}`)}if(t.position){let{x:i,y:s,z:a}=t.position;e.setTranslation(i,s,a)}null!=t.isSensor&&(this.isSensor=t.isSensor,e.setSensor(t.isSensor)),null!=t.restitution&&e.setRestitution(t.restitution),null!=t.friction&&e.setFriction(t.friction),null!=t.mass&&e.setMass(t.mass),t.groups&&e.setCollisionGroups(t.groups),t.groups=t.groups,this._rawColliderDesc=e,this._rawCollider=this.engine.world.createCollider(e,this._parent.raw),c._rawCollidersMap.set(this._rawCollider,this)}setScale(e){if(!this._wasDisposed)switch(this._options.type){case n.COLLIDER_TYPES.CAPSULE:let t={height:e.y-.5*e.x*2,radius:.5*e.x};this._rawCollider.setHalfHeight(.5*t.height),this._rawCollider.setRadius(t.radius),this._rawCollider.setTranslationWrtParent({x:0,y:.5*t.height+t.radius,z:0});break;case n.COLLIDER_TYPES.CUBE:this._rawCollider.setHalfExtents({x:.5*e.x,y:.5*e.y,z:.5*e.z}),this._rawCollider.setTranslationWrtParent({x:0,y:.5*e.y,z:0})}}_validateGroups(e){if(e.some(e=>e<0||e>15||!Number.isInteger(e)))throw Error("Group numbers must be integers between 0 and 15")}setGroups(e,t){if(this._wasDisposed)return;this._validateGroups(e),this._validateGroups(t);let i=e.reduce((e,t)=>e|1<<t,0),s=t.reduce((e,t)=>e|1<<t,0);this._rawCollider.setCollisionGroups(i<<16|s)}get parent(){return this._parent}get component(){return this._parent?.component}get enabled(){return this._enabled}set enabled(e){this._wasDisposed||(this._enabled=e,this._rawCollider.setEnabled(e))}get raw(){return this._rawCollider}get options(){return this._options}get mass(){return this._options.mass}set mass(e){this._wasDisposed||(this._options.mass=e,this._rawCollider?.setMass(e))}get friction(){return this._options.friction}set friction(e){this._wasDisposed||(this._options.friction=e,this._rawCollider?.setFriction(e))}get restitution(){return this._options.restitution}set restitution(e){this._wasDisposed||(this._options.restitution=e,this._rawCollider?.setRestitution(e))}get isSensor(){return this._options.isSensor}set isSensor(e){this._wasDisposed||(this._options.isSensor=e,this._rawCollider?.setSensor(e))}_wasDisposed;dispose(e=!0){!this._wasDisposed&&(this._wasDisposed=!0,this._rawCollider&&(c._rawCollidersMap.delete(this._rawCollider),this.engine.world.removeCollider(this._rawCollider,e)))}_activeEvents;__updateActiveEvents(){if(this._wasDisposed)return;this._activeEvents.collision=this._hasCollisionEvents(),this._activeEvents.sensor=this._hasSensorEvents(),this._activeEvents.any=this._activeEvents.collision||this._activeEvents.sensor;let e=this._activeEvents.any?this.engine.RAPIER.ActiveEvents.COLLISION_EVENTS:0;this.raw.setActiveEvents(e)}_hasCollisionEvents(){return this.component.hasListeners(this.component.EVENTS.COLLISION_ENTER)||this.component.hasListeners(this.component.EVENTS.COLLISION_STAY)||this.component.hasListeners(this.component.EVENTS.COLLISION_EXIT)}_hasSensorEvents(){return this.component.hasListeners(this.component.EVENTS.SENSOR_ENTER)||this.component.hasListeners(this.component.EVENTS.SENSOR_STAY)||this.component.hasListeners(this.component.EVENTS.SENSOR_EXIT)}_fsms;_onCollisionChange(e,t){if(this._wasDisposed)return;let i=this._fsms.get(e);i||(i=new u,this._fsms.set(e,i)),i.currentCollision=t}_onEmitCollision(e){this._wasDisposed||this._activeEvents.any&&this._fsms.forEach((t,i)=>{let s=this.isSensor||i.isSensor,a=t.state.type===t.STATES.Stay||t.state.type===t.STATES.Enter;s&&a&&!this.parent.isKinematic&&!i.parent.isKinematic&&(this.engine.world.intersectionPair(this._collider,i._collider)?t.currentCollision=t.state.collision:t.currentCollision=null);let r=t.update(e);if(r.type===t.STATES.Enter)s?this._onSensorEnterEvent(r.collision):this._onCollisionEnterEvent(r.collision);else if(r.type===t.STATES.Exit){let t={me:r.collision.me,other:r.collision.other,frame:e};s?this._onSensorExitEvent(t):this._onCollisionExitEvent(t)}else r.type===t.STATES.Stay?s?this._onSensorStayEvent(r.collision):this._onCollisionStayEvent(r.collision):r.type===t.STATES.Idle&&this._fsms.delete(i)})}_onCollisionEnterEvent(e){this.component.hasListeners(this.component.EVENTS.COLLISION_ENTER)&&this.component.emit(this.component.EVENTS.COLLISION_ENTER,e)}_onCollisionExitEvent(e){this.component.hasListeners(this.component.EVENTS.COLLISION_EXIT)&&this.component.emit(this.component.EVENTS.COLLISION_EXIT,e)}_onCollisionStayEvent(e){this.component.hasListeners(this.component.EVENTS.COLLISION_STAY)&&this.component.emit(this.component.EVENTS.COLLISION_STAY,e)}_onSensorEnterEvent(e){this.component.hasListeners(this.component.EVENTS.SENSOR_ENTER)&&this.component.emit(this.component.EVENTS.SENSOR_ENTER,e)}_onSensorExitEvent(e){this.component.hasListeners(this.component.EVENTS.SENSOR_EXIT)&&this.component.emit(this.component.EVENTS.SENSOR_EXIT,e)}_onSensorStayEvent(e){this.component.hasListeners(this.component.EVENTS.SENSOR_STAY)&&this.component.emit(this.component.EVENTS.SENSOR_STAY,e)}get _collider(){return this.raw}get colliderType(){return this.options?.type}get rigidbodyType(){return this.parent?.options?.type}get colliderDesc(){return this._rawColliderDesc}get rigidBody(){return this.parent?.raw}set enabledTranslation(e){this._wasDisposed||(this.parent.rotationLock=e?.map(e=>!e))}get enabledTranslation(){return this.parent?.translationLock?.map(e=>!e)}set enabledRotation(e){this._wasDisposed||(this.parent.rotationLock=e?.map(e=>!e))}get enabledRotation(){return this.parent?.rotationLock?.map(e=>!e)}}let p=new t.Vector3,m=new t.Quaternion;class f{engine;_component;_raw;_colliders;_options;_enabled;_initPos;_initQuat;_autoSyncTransform;_interpolate;_prevRbPosition;_currentRbPosition;_rbPosition;_prevRbQuaternion;_currentRbQuaternion;_rbQuaternion;_linearVelocity;_angularVelocity;constructor(e,i,s){this.engine=e,this._component=i,this._colliders=[],this._enabled=!0,this._initPos=new t.Vector3,this._initQuat=new t.Quaternion,this._autoSyncTransform=!0,this._interpolate=!1,this._prevRbPosition=new t.Vector3,this._currentRbPosition=new t.Vector3,this._rbPosition=new t.Vector3,this._prevRbQuaternion=new t.Quaternion,this._currentRbQuaternion=new t.Quaternion,this._rbQuaternion=new t.Quaternion,this._linearVelocity=new t.Vector3,this._angularVelocity=new t.Vector3,this._wasDisposed=!1,this._options=structuredClone(s),this._createRigidBody(),this._initPos.copy(this._rbPosition),this._initQuat.copy(this._rbQuaternion)}_resetPosition(e){this._rbPosition.copy(e),this._currentRbPosition.copy(e)}_resetQuaternion(e){this._rbQuaternion.copy(e),this._currentRbQuaternion.copy(e)}_createRigidBody(){let e,t=this._options;switch(t.type){case"KINEMATIC":case"PLAYER":(e=this.engine.RAPIER.RigidBodyDesc.kinematicPositionBased()).setCcdEnabled(!0),this._interpolate="PLAYER"===t.type;break;case"DYNAMIC":(e=this.engine.RAPIER.RigidBodyDesc.dynamic()).setCanSleep(!0),e.setSleeping(!1),e.setCcdEnabled(!0);break;case"FIXED":e=this.engine.RAPIER.RigidBodyDesc.fixed();break;default:throw Error(`Unknown RigidBody type: ${t.type}`)}e.setTranslation(t.position.x,t.position.y,t.position.z),e.setRotation(t.quaternion),null!=t.linearDamping&&e.setLinearDamping(t.linearDamping),null!=t.angularDamping&&e.setAngularDamping(t.angularDamping),this._resetPosition(t.position),this._resetQuaternion(t.quaternion),this._raw=this.engine.world.createRigidBody(e),t.translationLock&&(this.translationLock=t.translationLock),t.rotationLock&&(this.rotationLock=t.rotationLock),this._createColliders(),this._raw.userData={name:this.component.name,id:this.component.data.id,rigidbodyType:this.options.type,colliderType:this.options.colliders[0]?.type,mesh:this.component,parent:this}}addColliderFromOptions(e){if(this._wasDisposed)return;let t=new c(this.engine,e,this);this.addCollider(t)}_createColliders(){let e=this._options.colliders;for(let t=0;t<e.length;t++){let i=e[t],s=new c(this.engine,i,this);this.addCollider(s)}}_syncFromPhysics(){if(this._wasDisposed)return;let e=p.copy(this.raw.translation()),t=m.copy(this.raw.rotation()),i=!1;e.equals(this._currentRbPosition)||(i=!0,this._currentRbPosition.copy(e),this._rbPosition.copy(e)),t.equals(this._rbQuaternion)||(this._currentRbQuaternion.copy(t),this._rbQuaternion.copy(t),i=!0),i&&this._component._setWorldPosAndQuat(e,t)}_syncFromTransform(){if(this._wasDisposed)return;let e=this.component.positionWorld,t=this.component.quaternionWorld;e.equals(this._rbPosition)||this._setRBPosition(e),t.equals(this._rbQuaternion)||this._setRBQuaternion(t)}_preInterpolate(){this._wasDisposed||(this._prevRbPosition.copy(this._currentRbPosition),this._prevRbQuaternion.copy(this._currentRbQuaternion))}_interpolatePose(e){this._wasDisposed||(this._rbPosition.x,this._rbPosition.lerpVectors(this._prevRbPosition,this._currentRbPosition,e),this._rbQuaternion.slerpQuaternions(this._prevRbQuaternion,this._currentRbQuaternion,e),this._component._setWorldPosAndQuat(this._rbPosition,this._currentRbQuaternion))}_setRBPosition(e){this.isKinematic?(this._currentRbPosition.copy(e),this._rbPosition.copy(e),this.raw.setNextKinematicTranslation(e)):(this._resetPosition(e),this.raw.setTranslation(e,!0))}_setRBQuaternion(e){this.isKinematic?(this._currentRbQuaternion.copy(e),this._rbQuaternion.copy(e),this.raw.setNextKinematicRotation(e)):(this._resetQuaternion(e),this.raw.setRotation(e,!0))}_wasDisposed;dispose(){this._wasDisposed||(this._wasDisposed=!0,this.colliders.forEach(e=>e.dispose()),this.engine.world.removeRigidBody(this._raw),this._raw=null,this._colliders=[])}__updateActiveEvents(){if(!this._wasDisposed)for(let e=0;e<this.colliders.length;e++)this.colliders[e].__updateActiveEvents()}addCollider(e){this._wasDisposed||this._colliders.includes(e)||this._colliders.push(e)}removeCollider(e){if(this._wasDisposed)return;let t=this._colliders.indexOf(e);-1!==t&&this._colliders.splice(t,1)}get colliders(){return this._colliders}get component(){return this._component}get raw(){return this._raw}get options(){return this._options}get isFixed(){return"FIXED"===this._options.type}get isDynamic(){return"DYNAMIC"===this._options.type}get isKinematic(){return"KINEMATIC"===this._options.type||"PLAYER"===this._options.type}get enabled(){return this._enabled}set enabled(e){this._enabled=e,this._raw.setEnabled(e)}get position(){return this._rbPosition}get quaternion(){return this._rbQuaternion}get linearVelocity(){let e=this._raw.linvel();return this._linearVelocity.set(e.x,e.y,e.z)}get angularVelocity(){let e=this._raw.angvel();return this._angularVelocity.set(e.x,e.y,e.z)}set position(e){this._wasDisposed||(this._setRBPosition(e),this.component._setWorldPosition(e))}set quaternion(e){this._wasDisposed||(this._setRBQuaternion(e),this.component._setWorldQuaternion(e))}teleport(e,t){!this._wasDisposed&&(e&&(this._resetPosition(e),this.raw.setTranslation(e,!0),this.component._setWorldPosition(e),this.isDynamic&&(this.resetVelocities(),this.resetForces())),t&&(this._resetQuaternion(t),this.raw.setRotation(t,!0),this.component._setWorldQuaternion(t)))}get translationLock(){return this._options.translationLock}set translationLock(e){this._wasDisposed||(this._options.translationLock=e.slice(),this._raw.lockTranslations(!0,!0),this._raw.setEnabledTranslations(!e[0],!e[1],!e[2],!0))}get rotationLock(){return this._options.rotationLock}set rotationLock(e){this._wasDisposed||(this._options.rotationLock=e.slice(),this._raw?.lockRotations(!0,!0),this._raw?.setEnabledRotations(!e[0],!e[1],!e[2],!0))}reset(){this._wasDisposed||(this.teleport(this._initPos,this._initQuat),this.resetForces(),this.resetTorques())}addForce(e,t){this._wasDisposed||(p.set(e.x??0,e.y??0,e.z??0),t?this.raw.addForceAtPoint(p,t,!0):this.raw.addForce(p,!0))}resetForces(){this._wasDisposed||this.raw.resetForces(!0)}resetVelocities(){this._wasDisposed||(this.raw.setLinvel({x:0,y:0,z:0},!0),this.raw.setAngvel({x:0,y:0,z:0},!0))}setLinearDamping(e){this._wasDisposed||(this._options.linearDamping=e,this.raw.setLinearDamping(e))}setAngularDamping(e){this._wasDisposed||(this._options.angularDamping=e,this.raw.setAngularDamping(e))}addTorque(e){this._wasDisposed||this.raw.addTorque(e,!0)}resetTorques(){this._wasDisposed||this.raw.resetTorques(!0)}applyImpulse(e,t){this._wasDisposed||(p.set(e.x??0,e.y??0,e.z??0),t?this.raw.applyImpulseAtPoint(p,t,!0):this.raw.applyImpulse(p,!0))}}let v=new t.Vector3;class g{flipped;me;other;characterCollision;frame;constructor(e,t,i,s,a){this.flipped=e,this.me=t,this.other=i,this.characterCollision=s,this.frame=a}get contactPoints(){if(null==this.characterCollision)return[];let e=new t.Vector3().copy(this.characterCollision.witness1),i=v.copy(this.characterCollision.translationRemaining).dot(this.characterCollision.normal1),s=new t.Vector3().copy(this.characterCollision.normal1);return this.flipped&&s.negate(),[{position:e,normal:s,depth:i}]}}var _=e.i(1425);class y{_rapierController=null;_engine;_opts=structuredClone(_.DEFAULT_CHARACTER_CONTROLLER_OPTIONS);constructor(e,t={}){this._engine=e,Object.assign(this._opts,t),this._opts.autoStep=Object.assign(_.DEFAULT_CHARACTER_CONTROLLER_OPTIONS.autoStep,t.autoStep),this._rapierController=this._engine.world.createCharacterController(this._opts.offset),this._rapierController.setApplyImpulsesToDynamicBodies(this._opts.applyImpulsesToDynamicBodies),this._rapierController.setCharacterMass(this._opts.characterMass),this._rapierController.setSlideEnabled(this._opts.slideEnabled),this._rapierController.enableSnapToGround(this._opts.snapToGround),this._rapierController.enableAutostep(this._opts.autoStep.maxHeight,this._opts.autoStep.minWidth,!1)}update(e,t,i){let s=e.rigidBody.colliders[0].raw;this._rapierController.computeColliderMovement(s,t,null,null,e=>{if(e.isSensor())return!1;let t=c.getFromRaw(e);return null==t||!t.parent.component?.data?._IS_PLAYER});let a=e.rigidBody.raw.translation(),r=s.translation(),n=this._rapierController.computedMovement();e.rigidBody.translationLock[0]||(a.x+=n.x,r.x+=n.x),e.rigidBody.translationLock[1]||(a.y+=n.y,r.y+=n.y),e.rigidBody.translationLock[2]||(a.z+=n.z,r.z+=n.z),e.rigidBody.position=a,e.rigidBody.quaternion=e.quaternion;let o={onFloor:this._rapierController.computedGrounded(),collidesWith:[]},l=this._castSensors(e.rigidBody.raw,r,s),h=this._rapierController.numComputedCollisions(),d=Date.now();for(let t=0;t<h;t++){let s=this._rapierController.computedCollision(t),a=s?.collider;o.collidesWith.push(s),this._castCallback(a,d,s,i,e.collider),this._updateCollisionState(a,e.collider,s)}let u=0;for(;u<l.length;){let t=l[u];this._castCallback(t,d,null,i,e.collider),this._updateIntersectionState(t,e.collider),u++}return o}_castCallback(e,t,i=null,s,a){let r=e?._parent?.userData?.mesh,n=r?.onCollisionCallback;n&&e._lastCollided!=t&&(e._lastCollided=t,n(this,i,s,a,e))}_castSensors(e,t,i){let s=[];return this._engine.world.intersectionsWithShape(t,e.rotation(),i.shape,e=>(s.push(e),!0),null,null,null,null,e=>e.isSensor()),s}_updateCollisionState(e,t,i){let s=c.getFromRaw(e);t._activeEvents.collision&&t._onCollisionChange(s,new g(!1,t.component,s.component,i,0)),s._activeEvents.collision&&s._onCollisionChange(t,new g(!0,s.component,t.component,i,0))}_updateIntersectionState(e,t){let i=c.getFromRaw(e);t._activeEvents.sensor&&t._onCollisionChange(i,new h(t.component,i.component,0)),i._activeEvents.sensor&&i._onCollisionChange(t,new h(i.component,t.component,0))}}let x={x:0,y:-9.81,z:0};class A{opts=null;RAPIER=null;ray=null;world=null;eventQueue=null;_init=!1;_fixedTimeStep=1/60;debugLines=null;clock=new t.Clock;_active=!1;_rigidBodies=[];constructor(e=null){this.active=!1,this.opts=e,e.debug&&this.initDebug()}initDebug(){let e=new t.LineBasicMaterial({color:65280,vertexColors:!0}),i=new t.BufferGeometry;this.debugLines=new t.LineSegments(i,e),this.debugLines.frustumCulled=!1,o.default.add(this.debugLines)}updateDebug=()=>{let e=this.world.debugRender();this.debugLines.geometry.setAttribute("position",new t.BufferAttribute(e.vertices,3)),this.debugLines.geometry.setAttribute("color",new t.BufferAttribute(e.colors,4))};async init(){if(this._init)return console.warn("RapierPhysicsEngine already initialized");this.RAPIER=await r(),this.ray=new this.RAPIER.Ray(new this.RAPIER.Vector3(0,0,0),new this.RAPIER.Vector3(0,-1,0)),this.world=new this.RAPIER.World(x),this.eventQueue=new this.RAPIER.EventQueue(!0),this._init=!0}createRigidBody(e){let t=new f(this,e.component,e.rigitBodyOpts);return this._rigidBodies=this._rigidBodies.concat(t),t}removeRigidBody(e){e.dispose(),this._rigidBodies=this._rigidBodies.filter(t=>t!==e)}createCharacterController(e){return new y(this,e)}__frame=0;get frame(){return this.__frame}_syncFromTransform(e){o.default.updateMatrixWorld();for(let t=0,i=e.length;t<i;t++){let i=e[t];!i._wasDisposed&&i._autoSyncTransform&&i._syncFromTransform()}}_syncToTransform(e){for(let t=0,i=e.length;t<i;t++){let i=e[t];i._wasDisposed||i.options.type===n.RIGIDBODY_TYPES.DYNAMIC&&i._syncFromPhysics()}}_preInterpolate(e){for(let t=0,i=e.length;t<i;t++){let i=e[t];!i._wasDisposed&&i._interpolate&&i._preInterpolate()}}_interpolate(e,t){for(let i=0,s=t.length;i<s;i++){let s=t[i];!s._wasDisposed&&s._interpolate&&s._interpolatePose(e)}}processCollisionEvent(e,t,i){let s=c.getFromRaw(e),a=c.getFromRaw(t);if(s&&a){if(e.isSensor()||t.isSensor()){if(!i)return;s._onCollisionChange(a,new h(s.component,a.component,this.__frame)),a._onCollisionChange(s,new h(a.component,s.component,this.__frame));return}s._onCollisionChange(a,i?new l(this,s.component,a.component,this.__frame):null),a._onCollisionChange(s,i?new l(this,a.component,s.component,this.__frame):null)}}updateFixed=(e,t)=>{if(e>.1&&(e=.1),this.active){this.__frame++,this.world.timestep=e,this._syncFromTransform(t),this.world.step(this.eventQueue),this._syncToTransform(t),this.eventQueue.drainCollisionEvents((e,t,i)=>{let s=this.world.getCollider(e),a=this.world.getCollider(t);this.processCollisionEvent(s,a,i)});for(let e=0,i=t.length;e<i;e++){let i=t[e];if(!i._wasDisposed)for(let e=0,t=i.colliders.length;e<t;e++){let t=i.colliders[e];!t._wasDisposed&&t._activeEvents.any&&t._onEmitCollision(this.__frame)}}}};_accumulatedTime=0;update=(e,t)=>{if(!this.world||!this.active)return;e=Math.min(e,.1),this._accumulatedTime+=e;let a=this._rigidBodies,r=Math.floor(this._accumulatedTime/this._fixedTimeStep);r>0&&i.default.emit(s.EngineEvents.BEFORE_FIXED_UPDATES,r);let n=t,o=0;for(;this._accumulatedTime>=this._fixedTimeStep;)this._preInterpolate(a),i.default.emit(s.EngineEvents.FIXED_UPDATE,this._fixedTimeStep,n,o,r),this.updateFixed(this._fixedTimeStep,a),i.default.emit(s.EngineEvents.AFTER_FIXED_UPDATE,this._fixedTimeStep,n),this._accumulatedTime-=this._fixedTimeStep,n+=this._fixedTimeStep,o++;let l=this._accumulatedTime/this._fixedTimeStep;this._interpolate(l,a),i.default.emit(s.EngineEvents.FIXED_INTERPOLATE,l),this.opts.debug&&this.updateDebug()};physicsRaycast=e=>{this.ray.origin.x=e.origin.x,this.ray.origin.y=e.origin.y,this.ray.origin.z=e.origin.z,this.ray.dir.x=e.direction.x,this.ray.dir.y=e.direction.y,this.ray.dir.z=e.direction.z;let t=e.maxDistance||50,i=e.solid??!0,s=this.world.castRay(this.ray,t,i,e.filterFlags||null,null,null,e.ignoreRigidbody?.raw||null,t=>{if(e.shouldRaycast){let i=c.getFromRaw(t);return!i||e.shouldRaycast(i)}return!0});if(s){let e=this.ray.pointAt(s.toi);return{point:{x:e.x,y:e.y,z:e.z},distance:s.toi,colliderName:s.collider?.name,component:s.collider?.parent().userData?.mesh,raw:s}}return null};set active(e){this._active=e,e?this.addEvents():this.removeEvents()}get active(){return this._active}addEvents(){i.default.on(s.EngineEvents.PHYSICS_UPDATE,this.update)}removeEvents(){i.default.off(s.EngineEvents.PHYSICS_UPDATE,this.update)}dispose(){this.removeEvents(),this._init=!1,this.RAPIER=null,this.ray=null,null!=this.world&&this.world.free(),this.world=null,this.opts.debug&&(o.default.remove(this.debugLines),this.debugLines.geometry.dispose())}}let b=new class{get(e){return new A(e)}};e.i(28413);let S=new class{rapier=null;get(e){return this.rapier||(this.rapier=b.get(e)),this.rapier}dispose(){null!=this.rapier&&(this.rapier.dispose(),this.rapier=null)}};e.s(["Physics",0,S],14860)},73775,e=>{"use strict";var t=e.i(39627),i=e.i(39399),s=e.i(14860),a=e.i(67217),r=e.i(53284),n=e.i(25206),o=e.i(19972);let l={main:!0};class h extends r.default{opts;space;_factoryClasses;factoryPromises;componentTypes;constructor(e){for(const t of(super(),this.opts=e,this._factoryClasses={},this.factoryPromises={},this.componentTypes={},this._wasDisposed=!1,this.space=e.space,e.components)){const e=t.info;this._factoryClasses[e.type]=t}o.default.emit(n.EngineEvents.COMPONENT_FACTORY_INIT,{factoryClasses:this._factoryClasses})}get factoryClasses(){return this._factoryClasses}getFactoryClass(e){return this._factoryClasses[e]}addFactory(e,t){if(this._factoryClasses[e])throw Error(`Factory for type ${e} already registered`);if(l[e])throw Error(`Type ${e} is reserved`);this._factoryClasses[e]=t,o.default.emit(n.EngineEvents.COMPONENT_FACTORY_ADDED,{type:e,factoryClass:t})}deleteFactory(e){let t=this._factoryClasses[e];if(null==t)throw Error("Factory for type "+e+" does not exists");if(delete this._factoryClasses[e],this.opts.space.components.byType(e).length>0)throw Error("Can't delete factory "+e+" with instances");delete this.componentTypes[e],delete this.factoryPromises[e],o.default.emit(n.EngineEvents.COMPONENT_FACTORY_REMOVED,{type:e,factoryClass:t})}getExistingFactory(e){return this.componentTypes[e]}getFactory(e){return this.factoryPromises[e]}async getOrCreateFactory(e,t){return null==this.factoryClasses[e]?null:(null==this.factoryPromises[e]&&(this.factoryPromises[e]=this.getFactoryType(e,t)),this.factoryPromises[e])}async getFactoryType(e,t){if(null!=this.componentTypes[e])return this.componentTypes[e];let i=new this.factoryClasses[e];return this.componentTypes[e]=i,await i.onInit(t),i}_wasDisposed;dispose(){if(!this._wasDisposed){for(let e in this._wasDisposed=!0,this.componentTypes)this.componentTypes[e].onDispose();this.componentTypes={},this.factoryPromises={},this._factoryClasses={}}}}var d=e.i(48866),u=e.i(94301);class c{_space;_isRunning=!1;_isReady=!1;_subs=[];constructor(e){this._space=e}get isRunning(){return this._isRunning}get isReady(){return this._isReady}init(){this._subscribe(n.EngineEvents.UPDATE,this._onUpdate),this._subscribe(n.EngineEvents.LATE_UPDATE,this._onLateUpdate),this._subscribe(n.EngineEvents.FIXED_UPDATE,this._onFixedUpdate),this._subscribe(n.EngineEvents.PRE_RENDER,this._onPreRender),this._subscribe(n.EngineEvents.GAME_START,this._onStart),this._subscribe(n.EngineEvents.GAME_STOP,this._onStop),this._subscribe(n.EngineEvents.GAME_POST_READY,this._onReady)}_subscribe(e,t){o.default.on(e,t),this._subs.push(()=>o.default.off(e,t))}_onReady=()=>{this._isReady=!0};_onStart=()=>{this._isRunning=!0,this._space.emit(u.SpaceEvents.START)};_onStop=()=>{this._isRunning=!1,this._space.emit(u.SpaceEvents.STOP)};_onUpdate=(e,t)=>{this._isReady&&(this._space.emit(u.SpaceEvents.FRAME,e,t),this._isRunning&&this._space.emit(u.SpaceEvents.UPDATE,e,t))};_onLateUpdate=(e,t)=>{this._isReady&&this._isRunning&&this._space.emit(u.SpaceEvents.LATE_UPDATE,e,t)};_onFixedUpdate=(e,t)=>{this._isReady&&this._isRunning&&this._space.emit(u.SpaceEvents.FIXED_UPDATE,e,t)};_onPreRender=()=>{this._isReady&&this._space.emit(u.SpaceEvents.BEFORE_RENDER)};dispose(){this._space.emit(u.SpaceEvents.DISPOSE),this._subs.forEach(e=>e()),this._subs=[],this._isRunning=!1,this._isReady=!1}}let p=new class{current;hot;physics;async get(r){if(this.current)throw Error("Space already exists (dispose it first)");let n=r.game.components,o=this._buildTree(n),l=new t.Space(r);l.name="SPACE",this.current=l,l._lifecycle=new c(l);let{components:d}="headless"===r.runtime?await e.A(34172):await e.A(95079);l.registry=new h({space:l,components:d});let u=s.Physics.get({type:"rapier",debug:a.DEBUG_PHYSICS});if(await u.init(),l.physics=u,l.components=new i.ComponentManager({...r,data:o,space:l,loadOpts:r.loadOpts}),await l.components._build(),l._lifecycle.init(),"headless"!==r.runtime){let{Hot:t}=await e.A(24034);this.hot=new t(l,r.game),this.hot.init()}return l}disposables=[];dispose(e){for(let e of(o.default.emit(n.EngineEvents.GAME_DISPOSE),this.disposables))e.dispose();this.disposables=[],this.hot?.dispose(),e?._lifecycle?.dispose(),e&&(e._lifecycle=null),e?.components?.dispose(),s.Physics.dispose(),e?.physics?.dispose(),e?.registry?.dispose(),e?.dispose(),d.default.reset(),this.current=null}_buildTree(e){let t={};Object.values(e).forEach(e=>{t[e.id]={...e}});let i={};return Object.values(t).forEach(e=>{let s=e.parentId?t[e.parentId]:null;s?(s.children??={},s.children[e.id]=e):(e.parentId&&(console.error(`Invalid parent id: ${e.parentId} (loading ${e.id} at the top level)`),delete e.parentId),i[e.id]=e)}),i}};e.s(["default",0,p],73775)},56542,e=>{"use strict";e.s([])},32569,80565,e=>{"use strict";var t=e.i(24114);let i=new t.AudioListener;e.s(["default",0,i],32569);var s=e.i(67217),a=e.i(62221);class r{get({height:e,radius:i,wireframe:r=!1}){let n=new t.CylinderGeometry(i,i,e,42,42),o=new t.MeshBasicMaterial({color:0xeaff6c,side:t.DoubleSide,depthWrite:!1,transparent:!0,opacity:.1,wireframe:r||s.DEBUG_AUDIO}),l=new a.default(n,o);return l.userData.radius=i,l.userData.height=e,l}refPosition=new t.Vector3;getPosAudioRange({posAudio:e,height:t,refObject:i}){let s=e.volumeRange,a=this.get({radius:s,height:t}),r=a.updateMatrixWorld;return a.updateMatrixWorld=t=>{a.visible&&(i.getWorldPosition(this.refPosition),a.position.x=this.refPosition.x,a.position.z=this.refPosition.z,a.scale.set(e.volumeRange,1,e.volumeRange),r.call(a,t))},a}}let n=new r;e.s(["default",0,n],80565)},83756,e=>{"use strict";var t=e.i(24114),i=e.i(40838),s=e.i(19972),a=e.i(25206),r=e.i(32569),n=e.i(80565),o=e.i(67217),l=e.i(12110),h=e.i(48866);let d="spatial",u=new t.Vector3,c=new t.Quaternion,p=new t.Vector3,m=new t.Vector3,f=new t.Vector3;class v extends t.PositionalAudio{_wasDisposed=!1;_audioType;_volumeRange=0;_muted=!1;_spatialGain;_mediaElem;_isOutsideRange=null;_rangeDebug;_forceRangeDebug=!1;edgeFade=!1;constructor(){super(r.default),this._spatialGain=this.context.createGain(),this.setFilter(this._spatialGain),this._addEvents()}_getRangeDebug(){return null==this._rangeDebug&&(this._rangeDebug=n.default.get({height:9,radius:1}),i.default.add(this._rangeDebug),this._rangeDebug.visible=o.DEBUG_AUDIO),this._rangeDebug}_removeRangeDebug(){null!=this._rangeDebug&&(this._rangeDebug.removeFromParent(),(0,l.disposeObject3D)(this._rangeDebug),this._rangeDebug=null)}_active=!1;_addEvents(){this._active||(this._active=!0,s.default.on(a.EngineEvents.LATE_UPDATE,this.onUpdate))}_removeEvents(){this._active&&(this._active=!1,s.default.off(a.EngineEvents.LATE_UPDATE,this.onUpdate))}setSource(e){null!=this._mediaElem&&(t.Audio.prototype.disconnect.call(this),this._mediaElem=null),this._mediaElem=e,null!=this._mediaElem&&this.setMediaElementSource(this._mediaElem)}setAudioType(e,t){e!==this._audioType&&(e===d?this._setSpatialAudio(t):"ambient"===e&&this._setAmbient(),this._audioType=e)}_setSpatialAudio(e=3){this.setVolumeRange(e),this.setDistanceModel("linear"),this.setRefDistance(1),this.setMaxDistance(1e7),this._spatialGain.gain.setValueAtTime(0,0),this._getRangeDebug()}_setAmbient(){this.setVolumeRange(1),this.setDistanceModel("linear"),this.setRefDistance(1),this.setMaxDistance(1e7),this._spatialGain.gain.cancelScheduledValues(0),this._spatialGain.gain.setTargetAtTime(1,0,.25),this.setVolume(1),this._removeRangeDebug()}setVolumeRange(e){this._volumeRange!==e&&(this._volumeRange=e,this.setRefDistance(e))}get volumeRange(){return this._volumeRange}get muted(){return this._muted}set muted(e){this._muted!==e&&(this._muted=e,this.setVolumeRange(+!e))}get isOutsideRange(){return this._isOutsideRange}toggleRangeDebug(e){this._forceRangeDebug=e}updateMatrixWorld(e){t.Object3D.prototype.updateMatrixWorld.call(this,e)}onUpdate=()=>{let e;if((e=h.default.current)&&r.default.parent!==e&&e.add(r.default),!r.default.parent||this._muted||"running"!=this.context.state||(this.parent.matrixWorld.decompose(u,c,p),m.set(0,0,1).applyQuaternion(c),this._updatePanner(u,c,p,m),this._audioType!==d))return;let t=this._volumeRange;null!=this._rangeDebug&&(this._rangeDebug.visible=o.DEBUG_AUDIO||this._forceRangeDebug,this._rangeDebug.visible&&(this._rangeDebug.position.copy(u),this._rangeDebug.scale.set(t,1,t)));let i=u.distanceTo(r.default.getWorldPosition(f))-t;if(i<0){this._isOutsideRange=!1,this._rangeDebug.material.color.set(65280);let e=this.edgeFade?Math.min(1,-i/(.4*t)):Math.min(1,1/(.05*t*t));this._spatialGain.gain.setTargetAtTime(e,this.context.currentTime,.25)}else this._isOutsideRange=!0,this._rangeDebug.material.color.set(0xff0000),this._spatialGain.gain.setTargetAtTime(0,this.context.currentTime,.25)};_updatePanner(e,t,i,s){s.set(0,0,1).applyQuaternion(t);let a=this.panner;if(a.positionX){let t=this.context.currentTime+this.listener.timeDelta;a.positionX.linearRampToValueAtTime(e.x,t),a.positionY.linearRampToValueAtTime(e.y,t),a.positionZ.linearRampToValueAtTime(e.z,t),a.orientationX.linearRampToValueAtTime(s.x,t),a.orientationY.linearRampToValueAtTime(s.y,t),a.orientationZ.linearRampToValueAtTime(s.z,t)}else a.setPosition(e.x,e.y,e.z),a.setOrientation(s.x,s.y,s.z)}dispose(){this._wasDisposed||(this._wasDisposed=!0,this._removeEvents(),null!=this.source&&(t.Audio.prototype.disconnect.call(this),this.stop()),this._removeRangeDebug(),this._mediaElem=null,this.parent?.remove(this),null!=this._spatialGain&&(this._spatialGain.disconnect(),this._spatialGain=null))}}e.s(["PositionalAudio",()=>v])},69337,e=>{"use strict";var t=e.i(93483),i=e.i(67217),s=e.i(83756);class a extends t.Component3D{_audio;_posAudio;_loader=null;_isPlaying=!1;_disposers=[];async init(){this._audio=await this._loader.loadAudio(this.data.url),this._posAudio=new s.PositionalAudio,this.add(this._posAudio),this._posAudio.setSource(this._audio),this._audio.addEventListener("ended",e=>{this._isPlaying=!1}),this.data.autoPlay&&this.play(),this.container._audioManager.addAudioSource(this,this._audio),i.USER_INTERACTED.then(()=>{this._updateAudio({})})}_updateAutoPlay(e){e?this.play():this.pause()}_updateAudio(e){this.data.autoPlay!==e.autoPlay&&this._updateAutoPlay(this.data.autoPlay),this.data.loop!==e.loop&&(this._audio.loop=this.data.loop,this._audio.loop&&this.data.autoPlay&&!this.isPlaying&&this.play()),this.data.playbackRate!==e.playbackRate&&(this._audio.playbackRate=this.data.playbackRate),this._posAudio.setAudioType(this.data.audioType),"spatial"===this.data.audioType&&this._posAudio.setVolumeRange(this.data.audioRange)}onDataChange(e){let{prev:t}=e;this._updateAudio(t)}dispose(){this.stop(),this._disposers.forEach(e=>{e()})}play(){this._isPlaying=!0,i.USER_INTERACTED.then(()=>{this.isPlaying&&this._audio.play()})}pause(){this._isPlaying=!1,this._audio.pause()}stop(){this._isPlaying=!1,this._audio.currentTime=0,this._audio.pause()}get isPlaying(){return this._isPlaying}get ambient(){return"ambient"===this.data.audioType}set ambient(e){this.setData({audioType:e?"ambient":"spatial"})}get audio(){return this._audio}}e.s(["AudioComponent",()=>a])},19352,39206,e=>{"use strict";var t=e.i(53284);let i={name:"IDLE",loop:!0},s={name:"RUN",loop:!0},a={name:"WALK",timeScale:1,loop:!0},r={name:"JUMP",timeScale:.5,loop:!0,resetOnFloor:!0,fadeRatio:.8},n={name:"FLY",loop:!0},o={name:"SITTING",timeScale:1,loop:!0,sync:!1};e.s(["FLY",()=>n,"IDLE",()=>i,"JUMP",()=>r,"RUN",()=>s,"SITTING",()=>o,"WALK",()=>a],39206);var l=e.i(5814);e.i(67217),e.i(34493);var h=e.i(26515);let d={idle:i,walk:a,jump:r,run:s,fly:n,sitting:o};class u extends t.default{constructor(){super(),this._anims=null,this._animMap={},this._version=0,globalThis.$vrmjson=this}setAnimationJSON(e){this._animMap=e,this._anims=Object.values(e),this._version++,this.emit("setAnimationJSON",this._anims)}get hasAnimations(){return null!=this._anims}get version(){return this._version}get animations(){if(null==this._anims)throw Error("VRMAnimation: JSON not set");return this._anims}_jsonCache={};invalidateJSONCache(e=null){if(null==e){this._jsonCache={};return}Array.isArray(e)||(e=[e]);for(let t=0;t<e.length;t++)delete this._jsonCache[e[t]]}_getJSON(e){let t=this._jsonCache[e];return null==t&&(t=h.AssetResolver.fetch(e,{type:"animation"}).then(e=>e.json()),this._jsonCache[e]=t),t}loadDefault(){return this.loadPacked(l.Assets.jsons.defaultAnims,d)}async loadPacked(e,t){let i=await this._getJSON(e),s={};return Object.keys(i).forEach(e=>{if(t[e]){let a=this.getAction(i[e],t[e]);s[a.name]=a}else{let t=i[e];t.clip&&t.emote&&(s[e]=t)}}),{json:i,anims:s}}async loadUnpacked(e){let t={},i=[];return Object.keys(e).forEach(s=>{let a=e[s],r=a.url;null!=r&&i.push(this._getJSON(r).then(e=>{a.name??=s;let i=this.getAction(e,a);t[i.name]=i}).catch(e=>{console.error(`Error loading animation ${r}:`,e)}))}),await Promise.all(i),{anims:t}}getAction(e,t){e.name=t.name;let i=t.name.toUpperCase();return{name:i,clip:e,emote:{name:i,loop:t.loop,timeScale:t.timeScale}}}getByName(e){return this._animMap[e?.toUpperCase?.()]}}let c=new u;e.s(["default",0,c],19352)},41671,e=>{"use strict";var t=e.i(24114),i=e.i(48866),s=e.i(59207);let a=[,,,,],r=new ArrayBuffer(5120),n=0;for(let e=0;e<5;e++)a[e]=new Uint32Array(r,n,256),n+=1024;let o=e=>e,l=new t.Vector3,h=[0,150,250],d=new t.Quaternion,u=new t.Vector3,c=new t.Vector3(1,1,1),p=new t.Vector3,m=new t.Vector3(1,1,1);new t.Sphere;let f=new t.Quaternion,v=new t.Vector3(0,1,0);function g(e){if(e.isInterleavedBufferAttribute){let{array:i,itemSize:s,normalized:a}=e.clone();return new t.BufferAttribute(i,s,a)}return new t.BufferAttribute(e.array,e.itemSize,e.normalized)}class _ extends t.InstancedBufferGeometry{constructor(e,i={}){super(),this.opts=i,this.projMatrix=new t.Matrix4,this.isLOD=void 0!=e.lod,!0==this.isLOD&&(this._lods=[]),this.isStatic=null!=i.isStatic&&i.isStatic,null==i.boundingSphere&&e.computeBoundingSphere(),i.name&&(this.name=i.name),i.vrmName&&(this.vrmName=i.vrmName),this.sphere=i.boundingSphere?i.boundingSphere:e.boundingSphere,this.transparencySorting=!0==i.transparencySorting,this.useUniqueFrustumTestFunction=null,this.tempCenter=this.sphere.center,this.tempRadius=this.sphere.radius,this.useNormal=!!i.useNormal&&i.useNormal,this.useGeometryColor=!!i.useGeometryColor&&i.useGeometryColor,this.useInstancedColor=null!=i.color&&i.color,this.useFrustumCulling=null==i.useFrustumCulling||i.useFrustumCulling,this.useSorting=null==i.useSorting||i.useSorting,this.useSkin=!!i.useSkin&&i.useSkin,this.vrmScale=!!i.vrmScale&&i.vrmScale,this.sorter=i.sorter?i.sorter:null,this.max=i.max??1,this.previousMax=this.max,this.tempSphere=new t.Sphere,this.INSTANCED=!0,this.copyBuffer=null!=i.copyBuffer?i.copyBuffer:null,this.scaleRatio=null!=i.scaleRatio?i.scaleRatio:1,this.initializeBaseGeometry(e),this.opts=i,this._closestDistance=1e6,this._closestPosition=new t.Vector3,this.baseGeometry=e,this.computeBoundingSphere(),this.originalSphere=new t.Sphere().copy(this.boundingSphere),this._closestInstance=new t.Vector3,this._closestRotation=new t.Quaternion,this._closestScale=new t.Vector3,this._latestCamera=null,this._wMatrix=new t.Matrix4,this._worldSphereCache=new WeakMap,this._worldSphereCacheState=new WeakMap}oldLength=0;setUniqueFrustumTest(e){null!=e&&(this.useFrustumCulling=!0),this.useUniqueFrustumTestFunction=e}getWrapperScale(e,t){if(!0==this.vrmScale){let i=t.vrmScale??1;return e.set(i,i,i)}return e.set(t.scale.x*this.scaleRatio,t.scale.y,t.scale.z)}getWrapperQuaternion(e,t){return!0==this.opts.rotation&&null!=t.rotation?e.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]):!0==this.opts.rotationY&&null!=t.rotationY?e.setFromAxisAngle(v,t.rotationY):e.set(0,0,0,1)}computeWrapperWorldSphere(e,t){return this.getWrapperScale(m,t),this.getWrapperQuaternion(f,t),e.center.copy(this.originalSphere.center),e.center.x*=m.x,e.center.y*=m.y,e.center.z*=m.z,e.center.applyQuaternion(f),e.center.add(t.position),e.radius=this.tempRadius*Math.max(Math.abs(m.x),Math.abs(m.y),Math.abs(m.z)),e}isWrapperWorldSphereCacheDirty(e){let t=this._worldSphereCache.get(e),i=this._worldSphereCacheState.get(e);if(null==t||null==i)return!0;let s=e.position;if(i.positionX!==s.x||i.positionY!==s.y||i.positionZ!==s.z)return!0;if(!0==this.opts.rotation){let t=e.rotation,s=null!=t?t[0]:0,a=null!=t?t[1]:0,r=null!=t?t[2]:0,n=null!=t?t[3]:1;if(i.rotationX!==s||i.rotationY!==a||i.rotationZ!==r||i.rotationW!==n)return!0}else if(!0==this.opts.rotationY&&i.rotationY!==(e.rotationY??0))return!0;if(!0==this.vrmScale){if(i.vrmScale!==(e.vrmScale??1))return!0}else{let t=e.scale,s=null!=t?t.x:1,a=null!=t?t.y:1,r=null!=t?t.z:1;if(i.scaleX!==s||i.scaleY!==a||i.scaleZ!==r)return!0}return!1}updateWrapperWorldSphereCache(e){let i=this._worldSphereCache.get(e);null==i&&(i=new t.Sphere,this._worldSphereCache.set(e,i)),this.computeWrapperWorldSphere(i,e);let s=this._worldSphereCacheState.get(e);null==s&&(s={},this._worldSphereCacheState.set(e,s));let a=e.position;if(s.positionX=a.x,s.positionY=a.y,s.positionZ=a.z,!0==this.opts.rotation){let t=e.rotation;s.rotationX=null!=t?t[0]:0,s.rotationY=null!=t?t[1]:0,s.rotationZ=null!=t?t[2]:0,s.rotationW=null!=t?t[3]:1}else!0==this.opts.rotationY&&(s.rotationY=e.rotationY??0);if(!0==this.vrmScale)s.vrmScale=e.vrmScale??1;else{let t=e.scale;s.scaleX=null!=t?t.x:1,s.scaleY=null!=t?t.y:1,s.scaleZ=null!=t?t.z:1}return i}getWrapperWorldSphere(e,t){let i=this._worldSphereCache.get(t);return(null==i||!0!=this.isStatic&&this.isWrapperWorldSphereCacheDirty(t))&&(i=this.updateWrapperWorldSphereCache(t)),e.copy(i)}sort(e,t=null,r=!1){this.grow(e.length),this.oldLength=e.length;let n=1e6;this.visibleWrappers=[];let u=t&&t.frustum?t.frustum:i.default._frustum,m=t?t.position:i.default.current.position;if(null!=this.sorter)return void this.sorter.sort(this,e,u,m);this._maxInstanceCount=0,this.isLOD&&this._lods.forEach(e=>e._maxInstanceCount=0),!0==this.vrmScale&&d.identity();let f=!1;null!=this.useUniqueFrustumTestFunction&&(f=this.useUniqueFrustumTestFunction(u)),this.radixminZ=1/0,this.radixmaxZ=-1/0;let v=0;for(;v<e.length;){let t=!1,i=e[v];null!=i.updateFromSource&&i.updateFromSource();let a=this.getWrapperWorldSphere(this.tempSphere,i);if(l.copy(a.center),!1==this.useFrustumCulling||!0==f)t=!0;else if(!1==i.visible||0==i.opacity){v++;continue}if(s.default.shadowMap.autoUpdate||r||!1==this.useFrustumCulling?t=!0:null!=i.customFrustumTest?t=i.customFrustumTest(u):(i.dynamicShadow&&(a.radius*=2),t=u.intersectsSphere(a)),t)if(i._distance=l.distanceTo(m),i._distance<n&&(this.boundingSphere.center.copy(l),this.boundingSphere.radius=this.tempSphere.radius,p.copy(i.position),this.getWrapperQuaternion(d,i),this.getWrapperScale(c,i)),n=Math.min(n,i._distance),this.visibleWrappers.push(i),!0==this.transparencySorting)this.prepareForRadixSorting(i,!0);else{var g,_,y=this;this.isLOD&&!1==s.default.shadowMap.autoUpdate&&(y=this._lods[Math.min(this._lods.length-1,this.findInterval(i._distance,h))]),this.updateAttribute(y,i,y._maxInstanceCount),y._maxInstanceCount++}v++}if(this.transparencySorting&&this.visibleWrappers.length>0){if(this.visibleWrappers.length>1){let e,t,i,s,r,n,l,h,d,u;(null==this._radixOptions||this.previousMax!=this.max)&&(this._radixOptions={get:e=>e.z,aux:Array(this.max),reversed:!0}),this.previousMax=this.max,this.computeRadix(this.visibleWrappers),g=this.visibleWrappers,_=this._radixOptions,s=g.length,n=(r=_||{}).aux||new g.constructor(s),l=r.get||o,h=[g,n],r.reversed?(e=(e,t)=>e<t,t=e=>{for(let t=254;t>=0;t--)e[t]+=e[t+1]},i=(e,t,i)=>{let s=0;for(let a=255;a>=0;a--){let r=e[a],n=r-s;0!=n&&(n>32?u(t+1,i+s,n):d(t+1,i+s,n),s=r)}}):(e=(e,t)=>e>t,t=e=>{for(let t=1;t<256;t++)e[t]+=e[t-1]},i=(e,t,i)=>{let s=0;for(let a=0;a<256;a++){let r=e[a],n=r-s;0!=n&&(n>32?u(t+1,i+s,n):d(t+1,i+s,n),s=r)}}),d=(t,i,s)=>{let a=h[1&t],r=h[t+1&1];for(let t=i+1;t<i+s;t++){let s=a[t],r=l(s)>>>0,n=t;for(;n>i;)if(e(l(a[n-1])>>>0,r))a[n]=a[--n];else break;a[n]=s}if((1&t)==1)for(let e=i;e<i+s;e++)r[e]=a[e]},(u=(e,s,r)=>{let n=h[1&e],o=h[e+1&1],d=3-e<<3,u=s+r,c=a[e],p=a[e+1];p.fill(0);for(let e=s;e<u;e++)p[l(n[e])>>>d&255]++;t(p),c.set(p);for(let e=u-1;e>=s;e--)o[s+--p[l(n[e])>>>d&255]]=n[e];3!=e&&i(c,e,s)})(0,0,s)}for(var x=0;x<this.visibleWrappers.length;){let e=this.visibleWrappers[x];var y=this;this.isLOD&&!1==s.default.shadowMap.autoUpdate&&(y=this._lods[Math.min(this._lods.length-1,this.findInterval(e._distance,h))]),this.updateAttribute(y,e,y._maxInstanceCount),y._maxInstanceCount++,x++}}let A=0,b=this.isLOD?this._lods.length:1;for(;A<b;){let e=this.isLOD?this._lods[A]:this;if(e._maxInstanceCount>0){let t=e._maxInstanceCount*e.attributes.offset.itemSize;for(let i in e.attributes.offset.clearUpdateRanges(),e.attributes.offset.addUpdateRange(0,t),e.attributes.offset.needsUpdate=!0,this.items){let t=e._maxInstanceCount*e.attributes[i].itemSize;e.attributes[i].clearUpdateRanges(),e.attributes[i].addUpdateRange(0,t),e.attributes[i].needsUpdate=!0}}A++}null==this.copyBuffer&&(null!=t.projScreenMatrix?this.projMatrix.copy(t.projScreenMatrix):this.projMatrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._wMatrix.compose(p,d,c))}updateNonSorted(e){this.updateAttribute(this,e,e.id)}rangeNonSorted(e){if(this._maxInstanceCount=e.length,this._maxInstanceCount>0){let e=this._maxInstanceCount*this.attributes.offset.itemSize;for(let t in this.attributes.offset.clearUpdateRanges(),this.attributes.offset.addUpdateRange(0,e),this.attributes.offset.needsUpdate=!0,this.items){let e=this._maxInstanceCount*this.attributes[t].itemSize;this.attributes[t].clearUpdateRanges(),this.attributes[t].addUpdateRange(0,e),this.attributes[t].needsUpdate=!0}}}updateAttribute(e,t,i){let s=3*i,a=4*i;if(e.attributes.offset.array[s]=t.position.x,e.attributes.offset.array[s+1]=t.position.y,e.attributes.offset.array[s+2]=t.position.z,!0==this.vrmScale){let i=t.vrmScale;e.attributes.scale.array[s]=i,e.attributes.scale.array[s+1]=i,e.attributes.scale.array[s+2]=i}else e.attributes.scale.array[s]=t.scale.x*this.scaleRatio,e.attributes.scale.array[s+1]=t.scale.y,e.attributes.scale.array[s+2]=t.scale.z;if(!0==this.opts.rotationY&&(e.attributes.rotationY.array[i]=t.rotationY),!0==this.opts.rotation&&(e.attributes.rotation.array[a]=t.rotation[0],e.attributes.rotation.array[a+1]=t.rotation[1],e.attributes.rotation.array[a+2]=t.rotation[2],e.attributes.rotation.array[a+3]=t.rotation[3]),this.useInstancedColor&&(e.attributes.icolor.array[s]=t.color.r,e.attributes.icolor.array[s+1]=t.color.g,e.attributes.icolor.array[s+2]=t.color.b),this.opts.atlas&&(e.attributes.atlas.array[a]=t.atlas.x,e.attributes.atlas.array[a+1]=t.atlas.y,e.attributes.atlas.array[a+2]=t.atlas.z,e.attributes.atlas.array[a+3]=t.atlas.w),this.opts.animations&&(e.attributes.animations.array[a]=t.animations[0],e.attributes.animations.array[a+1]=t.animations[1],e.attributes.animations.array[a+2]=t.animations[2],e.attributes.animations.array[a+3]=t.animations[3]),this.opts.randomID&&(e.attributes.randomID.array[i]=t.randomID),this.opts.opacity&&(e.attributes.aOpacity.array[i]=t.opacity),this.opts.plugins&&this.opts.plugins.length>0){let s=0;for(;s<this.opts.plugins.length;){let a=this.opts.plugins[s];if(a.attributes){var r=Object.keys(a.attributes);let s=0;for(;s<r.length;){let n=r[s],o=a.attributes[n];if(1==o.length)e.attributes[n].array[i]=t[n];else{let s=0;for(;s<o.length;)e.attributes[n].array[i*o.length+s]=t[n][s],s++}s++}}s++}}}computeClosestDistance(e){u.copy(this.originalSphere.center),u.applyMatrix4(this._wMatrix),u.applyMatrix4(this.projMatrix),this._closestDistance=u.z}closestMultiple(e){return e+(25-e%25)}updateCopyBuffers(){if(null!=this.copyBuffer&&this.bufferVersion!=this.copyBuffer.bufferVersion){for(let e in this.attributes.offset=this.copyBuffer.attributes.offset,this.items)this.attributes[e]=this.copyBuffer.attributes[e];this.bufferVersion=this.copyBuffer.bufferVersion}}grow(e){if(null!=this.copyBuffer);else if(e>this.max){this.max=this.closestMultiple(e);let s=0,a=this.isLOD?this._lods.length:1;for(;s<a;){let e=this.isLOD?this._lods[s]:this;for(let s in e.attributes){var i=e.attributes[s];if(i instanceof t.InstancedBufferAttribute){let a=new i.array.constructor(this.max*i.itemSize);a.set(i.array);let r=new t.InstancedBufferAttribute(a,i.itemSize,i.normalized);r.setUsage(t.DynamicDrawUsage),e.attributes[s]=r,e.attributes[s].needsUpdate=!0,i=null}}s++}null==this.bufferVersion&&(this.bufferVersion=0),this.bufferVersion++}}assemble(e){let t=e.length;if(t>this.max){this.grow(t);let i=0;for(;i<t;){let t=e[i];this.updateAttribute(this,t,t.id),i++}}}initializeBaseGeometry(e){null==this.opts.boundingSphere&&e.computeBoundingSphere(),this.sphere=this.opts.boundingSphere?this.opts.boundingSphere:e.boundingSphere,this.tempRadius=this.sphere.radius;let i=0,s=this.isLOD?e.lod.length+1:1;for(;i<s;){let s=this.isLOD?0==i?this:new t.InstancedBufferGeometry:this,r=this.isLOD?0==i?e:e.lod[i-1]:e;for(let i of(r.index&&s.setIndex(new t.BufferAttribute(r.index.array,1)),r.attributes.position&&s.setAttribute("position",g(r.attributes.position)),e.attributes.color&&this.useGeometryColor&&s.setAttribute("color",g(e.attributes.color)),r.attributes.normal&&this.useNormal&&s.setAttribute("normal",g(r.attributes.normal)),["uv","uv1","uv2","uv3"])){let e=r.attributes[i];e&&s.setAttribute(i,g(e))}if(r.customAttributes&&r.customAttributes.length>0&&r.customAttributes.forEach(e=>{s.setAttribute(e.name,new t.BufferAttribute(e.content.array,e.content.itemSize))}),r.attributes.skinWeight&&!0==this.useSkin&&(s.attributes.skinWeight=r.attributes.skinWeight),r.attributes.skinIndex&&!0==this.useSkin&&(s.attributes.skinIndex=r.attributes.skinIndex),s.items={},this.useInstancedColor&&(s.items.icolor={name:"icolor",array:[],length:3}),this.opts.plugins&&this.opts.plugins.length>0)for(let e of this.opts.plugins)for(let t in e.attributes)s.items[t]=e.attributes[t],s.items[t].array=[];if(this.opts.scale&&(s.items.scale={name:"scale",array:[],length:3}),!0==this.opts.rotation&&(s.items.rotation={name:"rotation",array:[],length:4}),!0==this.opts.rotationY&&(s.items.rotationY={name:"rotationY",array:[],length:1}),this.opts.atlas&&(s.items.atlas={name:"atlas",length:4},s.textureID=this.opts.textureID),!0==this.opts.opacity&&(s.items.aOpacity={name:"aOpacity",length:1}),this.opts.animations&&(s.items.animations={name:"animations",length:4}),this.opts.randomID&&(s.items.randomID={name:"randomID",length:1}),null!=s.copyBuffer)for(let e in s.attributes.offset=s.copyBuffer.attributes.offset,s.items)s.attributes[e]=s.copyBuffer.attributes[e];else for(let e in s.setAttribute("offset",new t.InstancedBufferAttribute(new Float32Array(Array(3*this.max)),3,!1,1)),s.attributes.offset.setUsage(t.DynamicDrawUsage),s.items){var a=s.items[e].type;null==a&&(a=Float32Array),s.setAttribute(e,new t.InstancedBufferAttribute(new a(Array(s.items[e].length*this.max)),s.items[e].length,!1,1)),s.attributes[e].setUsage(t.DynamicDrawUsage)}this.isLOD&&this._lods.push(s),i++}}radixmaxZ=-1/0;radixminZ=1/0;prepareForRadixSorting(e){let t=e._distance;t>this.radixmaxZ&&(this.radixmaxZ=t),t<this.radixminZ&&(this.radixminZ=t)}computeRadix(e){let t=(0x100000000-1)/(this.radixmaxZ-this.radixminZ),i=0;for(;i<e.length;){let s=e[i];s.z=s._distance,s.z-=this.radixminZ,s.z*=t,i++}}findInterval(e,t){for(let i=1;i<t.length;i++)if(e<t[i])return i-1;return t.length-1}getLODGeometries(){return this._lods||[this]}}e.s(["default",()=>_],41671)},99990,e=>{"use strict";let t=`
attribute float aOpacity;

varying float vOpacity;
`,i=`
vOpacity = aOpacity;`,s=`
varying float vOpacity;`;class a{static get name(){return"InstanceOpacityPlugin"}constructor(){this.name="InstanceOpacityPlugin",this.vertexShaderHooks={prefix:t,suffix:i},this.fragmentShaderHooks={prefix:s},this.replacers={fragment:[{source:"vec4 diffuseColor = vec4( diffuse, opacity );",replace:"vec4 diffuseColor = vec4( diffuse, opacity * vOpacity );"}]}}}e.s(["default",()=>a],99990)},44,e=>{"use strict";let t=`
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

#if defined(ROTATING) || defined(UV_SHIFT_X) || defined(UV_SHIFT_Y)

    uniform float timer;

#endif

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

vec3 getPositionWithOptions( vec3 p, vec3 s, vec4 r, vec3 o){

    #ifndef INSTANCE

       return p;

    #endif

    return applyQuat ( r, ( p * s )) + o;

}

vec3 getPositionWithOptions( vec3 p, vec3 s, vec4 r, vec3 o, float y ){

    #ifndef INSTANCE

       return p;

    #endif

    vec4 quat = r;

    vec3 pos = p;

    pos = rotateY(y)  * pos;

    return applyQuat ( quat, ( pos * s )) + o;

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


vec3 getNormalWithOptions(vec3 p, vec3 s, vec4 r, vec3 o ){

    #ifndef INSTANCE

       return normal;

    #endif

    vec4 quat = r;

    vec3 pos = p;

    #ifdef ROTATING

        pos = rotateY(timer)  * pos;

    #endif

    return applyQuat ( quat, ( pos ));

}
`;e.s(["default",0,t])},91170,e=>{"use strict";let t=`
#ifdef UV_SHIFT

    uniform vec2 uvShiftDirection;

    uniform float timer;

    vec2 uvShift(  vec2 inuv ){

        vec2 res = inuv;

        res.x = mod( res.x + uvShiftDirection.x * timer , 1.0);

        res.y = mod( res.y + uvShiftDirection.y * timer , 1.0);

        return res;
    }

#endif
`;e.s(["default",0,t])},68312,e=>{"use strict";var t=e.i(38520);let i=`
`,s=`
`,a=`
#if defined(USE_MAP) && ( defined(UV_SHIFT_X) || defined(UV_SHIFT_Y) )
    vMapUv = uvShift( vMapUv );
#endif`,r=`
`,n=`
`,o=`
`;class l extends t.MeshBasicMaterial{constructor(e={}){let t={};t.defines={},t.vertexShaderHooks={prefix:i,main:s,suffix:a},t.fragmentShaderHooks={prefix:r,main:n,suffix:o},super(t=function e(t,i){return t&&"object"==typeof t&&i&&"object"==typeof i?(Object.keys(i).forEach(s=>{let a=t[s],r=i[s];if(Array.isArray(a)&&Array.isArray(r))t[s]=a.concat(r);else a&&"object"==typeof a&&r&&"object"==typeof r?t[s]=e(Object.assign({},a),r):t[s]=r}),t):i}(t,e))}}e.s(["default",()=>l],68312)},34413,735,85678,89775,48745,e=>{"use strict";var t=e.i(38520);let i=`
`,s=`
`,a=`
`,r=`
`,n=`
`,o=`
`;class l extends t.MeshLambertMaterial{constructor(e={}){null==e.defines&&(e.defines={}),e.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:i,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:s,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:a},e.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:r,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:n,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:o},e.plugins&&e.plugins.length&&(e.plugins=e.plugins),super(e)}}e.s(["default",()=>l],34413);var h=t;let d=`
`,u=`
`,c=`
`,p=`
`,m=`
`,f=`
`;class v extends h.MeshToonMaterial{constructor(e={}){null==e.defines&&(e.defines={}),e.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:d,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:u,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:c},e.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:p,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:m,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:f},e.plugins&&e.plugins.length&&(e.plugins=e.plugins),super(e)}}e.s(["default",()=>v],735);var g=e.i(24114);let _=`
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
uniform float opacity;
uniform float outlineThickness;
vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {
	float thickness = outlineThickness;
	const float ratio = 1.0; // TODO: support outline thickness ratio for each vert
	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );
// NOTE: subtract pos2 from pos because BackSide objectNormal is negati
	vec4 norm = normalize( pos - pos2 );

	vec4 final = pos + norm * thickness * pos.w * ratio;
	final.z += 0.01; 

	return final; 
}
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	vec3 outlineNormal = - objectNormal; // the outline material is always rendered with BackSi
	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <fog_vertex>
}
`,y=`

#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform vec3 outlineColor;
uniform float outlineAlpha;
uniform float opacity;

void main() {

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>

	float opa = outlineAlpha * opacity;
	if( opa < 0.001 ){
		discard;
	}

	gl_FragColor = vec4( outlineColor, opa);

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}`;var x=t;let A={outlineThickness:{value:.0025},outlineColor:{value:new g.Color(0,0,0)},outlineAlpha:{value:1},opacity:{value:1}};class b extends x.ShaderMaterial{constructor(e={}){null==e.defines&&(e.defines={}),null==e.uniforms?e.uniforms=A:e.uniforms=Object.assign(A,e.uniforms),e.uniforms=Object.assign(e.uniforms,g.UniformsLib.fog),e.uniforms=Object.assign(e.uniforms,g.UniformsLib.displacementmap),e.vertexShader=_,e.fragmentShader=y,e.plugins&&e.plugins.length&&(e.plugins=e.plugins),e.transparent=!0,e.side=1,e.fog=!0,super(e),Object.defineProperty(this,"opacity",{get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}})}}e.s(["default",()=>b],85678);var S=t,M=e.i(44);let w=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${M.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif


varying 	float vScanSize;

varying 	float nShiftPower;

#define rgb_shift_power 6.0

float rand(float n){return fract(sin(n) * 43758.5453123);}

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

#define max_flat 8.0

varying vec2 vPosUv;

varying float vWorldPosition;

uniform float timer;

varying vec2 vUv;`,E=`
`,T=`
vec3 tempPosition  	=   (modelMatrix * vec4(transformed, 1.0)).xyz;

vPosUv 				= 	vec2( tempPosition.x + tempPosition.z, tempPosition.y );

vWorldPosition  	= 	distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);


float midZ 			=  -(modelViewMatrix * vec4(0.0,0.0,0.0, 1.0)).z;


vScanSize 			= 	smoothstep( max_flat, max_flat - 0.001, midZ);

float mdlMidZ   	=    modelMatrix[3].z;

nShiftPower 		= 	mix( rgb_shift_power, 0.0, when_gt(0.95, rand( floor( mdlMidZ + timer * 10.0)) ));

vWorldPosition  = distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);

vUv = uv;`;var D=e.i(91170);let C=`
${D.default}


uniform float 		timer;

varying float 		nShiftPower;

varying float 		vScanSize;

uniform float 		texture_ratio;

varying vec2 vUv;

varying vec2 vPosUv;


#define GRID_SIZE 50.0

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

vec3 rgbShift(vec2 uv, sampler2D datMap){


	float timer = timer;

	float d1 = nShiftPower * 0.001;
	float d2 = nShiftPower * 0.002;

	vec2 q   = uv * texture_ratio;

	lowp vec3 col;	

	float x =  nShiftPower * sin(0.3*timer+q.y*21.0)*sin(0.7*timer+q.y*29.0)*sin(0.3+0.33*timer+q.y*31.0)*0.0017;

	col.r = texture2D(datMap,vec2(x + uv.x+ d1 ,uv.y+ d1)).x+0.05;
	col.g = texture2D(datMap,vec2(x + uv.x  ,uv.y- d2)).y+0.05;
	col.b = texture2D(datMap,vec2(x + uv.x- d2 ,uv.y    )).z+0.05;

	float nshiftQuater = nShiftPower * 0.75;
	
	col.r += 0.08*texture2D(datMap,nshiftQuater*vec2(x+0.025, -0.027)+ nShiftPower * vec2(uv.x+0.001,uv.y+0.001)).x;
	col.g += 0.05*texture2D(datMap,nshiftQuater*vec2(x-0.022, -0.02) + nShiftPower * vec2(uv.x+0.000,uv.y-0.002)).y;
	col.b += 0.08*texture2D(datMap,nshiftQuater*vec2(x-0.02, -0.018) + nShiftPower * vec2(uv.x-0.002,uv.y+0.000)).z;

		
	return col;
}

float scan(vec2 uv){

	vec2 q = uv * texture_ratio;

	float tt = 0.35+0.35*sin(3.5 * timer * 5.0 + vPosUv.y * GRID_SIZE );

	return  max(when_gt(tt, 0.1), 0.6);
}

vec3 grid(vec2 uv){

	float scanSize = vScanSize * GRID_SIZE;

	return when_gt(

		1.0-0.65*vec3(clamp((mod(vPosUv.x * scanSize , 2.0)-1.0)*2.0,0.0,1.0))

	, vec3(0.5));
	
}
`,P=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,O=`

#ifdef USE_MAP

    if(nShiftPower > 0.0){

        gl_FragColor = vec4(rgbShift(vUv, map), 1.0);

    }

#endif


gl_FragColor.rgb 	   *= scan(vUv);

// #ifndef OCCLUSION

    #ifndef MIRROR 

        #ifndef NO_GRID

            gl_FragColor.rgb 		*= grid(vUv * texture_ratio);

        #endif

    #endif`;var R=e.i(32845);class I extends S.MeshBasicMaterial{constructor(e={}){null==e.defines&&(e.defines={}),null==e.uniforms&&(e.uniforms={}),e.uniforms.timer=R.default.timer,e.uniforms.texture_ratio=1,e.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:w,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:E,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:T},e.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:C,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:P,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:O},e.plugins&&e.plugins.length&&(e.plugins=e.plugins),super(e)}}class k extends S.MeshLambertMaterial{constructor(e={}){null==e.defines&&(e.defines={}),null==e.uniforms&&(e.uniforms={}),e.uniforms.timer=R.default.timer,e.uniforms.texture_ratio=1,e.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:w,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:E,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:T},e.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:C,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:P,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:O},e.plugins&&e.plugins.length&&(e.plugins=e.plugins),super(e)}}e.s(["GlitchBasic",()=>I,"GlitchLambert",()=>k],89775);let z=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${M.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif

varying vec3 ghostvEye;
varying vec3 ghostVnormal;

 `,L=`
`,U=`
ghostvEye = ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz;

ghostVnormal = normalize( normalMatrix * normal );`,N=`
${D.default}

varying vec3 ghostVnormal;
varying vec3 ghostvEye;

uniform float rimPower;

uniform float minAlpha;`,B=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,F=`
// gl_FragColor.rgb = mix(gl_FragColor.rgb , vec3(1.0), 0.5);

float rimPower = 1.0;

float f = rimPower * abs( dot( ghostVnormal, normalize( ghostvEye ) ) );
f =  ( 1. - smoothstep( 0.0, 1., f ) );

gl_FragColor.rgb += vec3( f * gl_FragColor.rgb);

gl_FragColor.a = max(f, minAlpha) * opacity;


      `;var V=e.i(68312);class H extends V.default{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms=Object.assign({rimPower:{value:1},minAlpha:{value:.05}},t.uniforms),t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:z,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:L,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:U},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:N,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:B,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:F},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}class W extends l{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms=Object.assign({rimPower:{value:1},minAlpha:{value:.05}},t.uniforms),t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:z,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:L,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:U},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:N,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:B,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:F},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}e.s(["GhostBasic",()=>H,"GhostLambert",()=>W],48745)},18176,e=>{"use strict";var t=e.i(38520),i=e.i(44);let s=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${i.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif`,a=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition       =  position;

    vec3 position              =  getPosition();

    vec3 normal  	            = getNormal();

#endif `,r=`
`;var n=e.i(91170);let o=`
${n.default}`,l=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,h=`
`;class d extends t.MeshBasicMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:s,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:a,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:r},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:o,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:l,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:h},e.plugins&&e.plugins.length&&(t.plugins=e.plugins),super(t)}}e.s(["default",()=>d],18176)},23276,e=>{"use strict";var t=e.i(38520),i=e.i(44);let s=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${i.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif`,a=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition      =  position;

    vec3 position              =  getPosition();

    vec3 normal  	           = getNormal();


#endif `,r=`
`;var n=e.i(91170);let o=`
${n.default}`,l=`
#if defined(USE_MAP) && ( defined(UV_SHIFT))
    vec2 vMapUv = uvShift( vMapUv );
#endif`,h=`
`;class d extends t.MeshStandardMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:s,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:a,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:r},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:o,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:l,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:h},e.plugins&&e.plugins.length&&(t.plugins=e.plugins),super(t)}}e.s(["default",()=>d],23276)},62057,e=>{"use strict";var t=e.i(38520),i=e.i(44);let s=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${i.default}
`,a=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 position       =  getPosition();

#endif `,r=`
`,n=`
`,o=`
`,l=`
`;class h extends t.MeshShadowMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),t.defines.INSTANCE="",t.defines.SHADOW="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:s,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:a,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:r},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:n,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:o,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:l},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),super(t)}}e.s(["default",()=>h],62057)},12161,90242,e=>{"use strict";var t=e.i(38520),i=e.i(44);let s=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${i.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif

#ifdef USE_ATTRIBUTE_OPACITY

    attribute float aOpacity;

    varying float vOpacity;

#endif`,a=`


#ifdef USE_ATTRIBUTE_OPACITY

    vOpacity = aOpacity;

#endif

vec3 position       =  getPosition();

vec3 normal  	     = getNormal();
`,r=`
`;var n=e.i(91170);let o=`
${n.default}

#ifdef USE_ATTRIBUTE_OPACITY

    varying float vOpacity;

#endif`,l=`
#if defined(USE_MAP) && ( defined(UV_SHIFT_X) || defined(UV_SHIFT_Y) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,h=`
`;class d extends t.MeshLambertMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:s,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:a,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:r},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:o,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:l,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:h},e.plugins&&e.plugins.length&&(t.plugins=e.plugins),super(t)}}e.s(["default",()=>d],12161);var u=t;let c=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

#define INSTANCE

${i.default}

void main() {

    vec3 position       =  getPosition();

    vec3 normal  	     = getNormal();

	vec4 mvPosition     = modelViewMatrix * vec4( position , 1.0 );

	gl_Position         = projectionMatrix * mvPosition;

}`,p=`
void main() { 

    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
`;class m extends u.ShaderMaterial{constructor(e={}){let t=Object.assign({},e);for(const i in t.defines={},t.defines.INSTANCE="",e.defines)t.defines[i]=e.defines[i];t.vertexShader=c,t.fragmentShader=p,t.plugins=e.plugins,super(t)}}e.s(["default",()=>m],90242)},55815,528,e=>{"use strict";e.s(["default",()=>d],55815);var t=e.i(19972),i=e.i(25206);e.s(["default",()=>n],528);var s=e.i(24114);let a=new s.Quaternion,r=new s.Mesh;class n{constructor(e,t,i,a={}){if(this.mesh=e,this.id=i,this.geometry=t,this.opts=a,this.opts.debug,this.randomID=Math.random(),this._dynamicShadow=this.opts?.enableRealTimeShadow!=null&&!0==this.opts.enableRealTimeShadow,this.scale=new s.Vector3(1,1,1),a.customFrustumTest&&(this.customFrustumTest=a.customFrustumTest),null!=this.opts.scale&&(null!=this.opts.scale.x?this.setScale(this.opts.scale.x,this.opts.scale.y,this.opts.scale.z):this.setScale(this.opts.scale[0],this.opts.scale[1],this.opts.scale[2])),this.opts.boundingBox&&(this.boundingBox=this.opts.boundingBox),this.color=new s.Color,null!=a.color&&this.setColor(this.opts.color),this.position=new s.Vector3,this.opts.position?null!=this.opts.position[0]?this.setPosition({x:this.opts.position[0],y:this.opts.position[1],z:this.opts.position[2]}):this.setPosition({x:this.opts.position.x,y:this.opts.position.y,z:this.opts.position.z}):this.setPosition({x:0,y:0,z:0}),this.rotation=[0,0,0,1],this.eulerRotation={x:0,y:0,z:0},null!=this.opts.rotation&&(null!=this.opts.rotation.x&&(this.opts.rotation=[this.opts.rotation.x,this.opts.rotation.y,this.opts.rotation.z]),this.setRotation(this.opts.rotation)),this.rotationY=0,null!=this.opts.rotationY&&this.setRotationY(this.opts.rotationY),null!=this.opts.border&&this.setBorder(this.opts.border),this._atlas={x:1,y:1,z:0,w:0},null!=this.opts.atlas&&(this._atlas={x:this.opts.atlas.x,y:this.opts.atlas.y,z:this.opts.atlas.z,w:this.opts.atlas.w}),this._opacity=1,null!=this.opts.opacity&&(this._opacity=this.opts.opacity),this.opts.plugins&&this.opts.plugins.length>0)for(let e=0;e<this.opts.plugins.length;e++){const t=this.opts.plugins[e];for(let e in t.attributes)null==this[e]&&(this["_"+e]=t.attributes[e].defaultValue,Object.defineProperty(this,e,{get:function(){return this["_"+e]},set:function(t){this["_"+e]=t}}),null!=this.opts[e]?this[e]=this.opts[e]:this[e]=t.attributes[e].defaultValue)}this._visible=!0,this.__objectSource=null}set atlas(e){this._atlas=e}get atlas(){return this._atlas}set opacity(e){this._opacity=e}get opacity(){return this._opacity}setBorder(e){this.border=e}setPosition(e){this.position=e}setRotationY(e){this.rotationY=e}setRotation(e){this.eulerRotation={x:e[0],y:e[1],z:e[2]},r.rotation.x=e[0],r.rotation.y=e[1],r.rotation.z=e[2],a.setFromEuler(r.rotation),this.rotation=[a.x,a.y,a.z,a.w]}setQuaternion(e){this.rotation=[e.x,e.y,e.z,e.w]}attachTo(e,t=null){this.__objectSource=e,this.__objectCallback=t}updateFromSource(e=null){if(null==(e??=this.__objectSource))return;let t=e.positionWorld??e.position,i=e.quaternionWorld??e.quaternion,s=e.scaleWorld??e.scale;t&&!e.ignorePosition&&(this.position.x=t.x,this.position.y=t.y,this.position.z=t.z),i&&!e.ignoreRotation&&(this.rotation[0]=i.x,this.rotation[1]=i.y,this.rotation[2]=i.z,this.rotation[3]=i.w),s&&!e.ignoreScale&&(this.scale.x=s.x,this.scale.y=s.y,this.scale.z=s.z),this.visible=e.visible,this.__objectCallback&&this.__objectCallback(),this._updateCollisionMesh()}setColor(e){"number"==typeof e[0]?(this.color.r=e[0],this.color.g=e[1],this.color.b=e[2]):this.color.set(e)}setScale(e,t,i){this.scale.set(e,t,i)}set visible(e){this._visible=e}get visible(){return this._visible}set dynamicShadow(e){this._dynamicShadow=!1,"dynamic"==e&&(this._dynamicShadow=!0)}get dynamicShadow(){return this._dynamicShadow}getBBox(){null==this.mesh.geometry.boundingBox&&this.mesh.geometry.computeBoundingBox();let e=this.mesh.geometry.boundingBox.clone(),t=new s.Quaternion;this.rotation?t.set(this.rotation[0],this.rotation[1],this.rotation[2],this.rotation[3]):null!=this.rotationY&&t.setFromAxisAngle(new s.Vector3(0,1,0),this.rotationY);let i=new s.Matrix4().compose(this.position,t,this.scale);return e.applyMatrix4(i),e}_getBBoxImp(e){null==this.mesh.geometry.boundingBox&&this.mesh.geometry.computeBoundingBox();let t=e.copy(this.mesh.geometry.boundingBox),i=new s.Quaternion;this.rotation?i.set(this.rotation[0],this.rotation[1],this.rotation[2],this.rotation[3]):null!=this.rotationY&&i.setFromAxisAngle(new s.Vector3(0,1,0),this.rotationY);let a=new s.Matrix4().compose(this.position,i,this.scale);return t.applyMatrix4(a),t}set sorter(e){this.geometry.sorter=e}get sorter(){return this.geometry.sorter}buildCollisionMesh(){let e=new s.BufferGeometry;e.setAttribute("position",this.geometry.getAttribute("position")),e.setAttribute("uv",this.geometry.getAttribute("uv")),e.setIndex(this.geometry.getIndex());let t=new o(e,new s.MeshBasicMaterial({color:0xffffff,wireframe:!0,side:s.DoubleSide}),this);return t.scale.x=this.geometry.scaleRatio||1,t.visible=!1,t}_collisionMesh=null;getCollisionMesh(){return null==this._collisionMesh&&(this._collisionMesh=this.buildCollisionMesh(),this._updateCollisionMesh(),this._collisionMesh),this._collisionMesh}_updateCollisionMesh(){null!=this._collisionMesh&&(this._collisionMesh.position.copy(this.position),this._collisionMesh.quaternion.fromArray(this.rotation),this._collisionMesh.scale.copy(this.scale),this._collisionMesh.scale.x*=this.geometry.scaleRatio||1)}remove(){this.mesh?.remove(this)}}class o extends s.Mesh{constructor(e,t,i){super(e,t),this.wrapper=i}updateWorldMatrix(e,t){e?this.wrapper.updateFromSource():this.wrapper._updateCollisionMesh(),super.updateWorldMatrix(e,t)}}var l=e.i(62221),h=e.i(48866);class d extends l.default{constructor(e,t,i){super(e,t,i),this.baseGeometry=e,null!=i.type&&(this.instanceType=i.type),this.matrixAutoUpdate=!1,this.matrixWorldAutoUpdate=!1,this.frustumCulled=!1,this.count=-1,this.instances=[],this.instancesCount=0,this._isLODChild=i._isLODChild||!1,this.usedIndexes=new u(100),this.nonUsedIndexes=new u(100),this.wrapperFlagUpdates=[],this._isLODChild||this.addEvents()}setScaleRatio(e){this._scaleRatio=e}sort(e,t=!1){if(0==this.instances.length){this.geometry._maxInstanceCount=0,this.visible=!1;return}if(null!=this.geometry.useUniqueFrustumTestFunction){let t=e&&e.frustum?e.frustum:h.default._frustum;if(!1==this.geometry.useUniqueFrustumTestFunction(t)){this.geometry._maxInstanceCount=0,this.visible=!1;return}}if(this.geometry.copyBuffer?(this.geometry.bufferVersion!=this.geometry.copyBuffer.bufferVersion&&this.geometry.updateCopyBuffers(this.geometry.copyBuffer),this.geometry._maxInstanceCount=this.geometry.copyBuffer._maxInstanceCount,this.geometry.projMatrix=this.geometry.copyBuffer.projMatrix,this.geometry._wMatrix=this.geometry.copyBuffer._wMatrix,this.geometry.computeClosestDistance(e)):!0==this.geometry.useSorting?(this.geometry.sort(this.instances,e),this.geometry.computeClosestDistance(e)):this.instancesCount!=this.instances.length&&(this.geometry.assemble(this.instances),this.instancesCount=this.instances.length),!1==this.geometry.useSorting){let e=0;for(;e<this.wrapperFlagUpdates.length;)this.geometry.updateNonSorted(this.wrapperFlagUpdates[e]),e++;this.wrapperFlagUpdates=[],this.geometry.rangeNonSorted(this.instances)}0==this.geometry._maxInstanceCount?this.visible=!1:(this.visible=!0,this._closestDistance=this.geometry._closestDistance)}add(e){if(null==this.geometry)return;this.count++,null!=this._scaleRatio&&(e.scaleRatio=this._scaleRatio);let t=this.count;!1==this.geometry.useSorting&&(this.nonUsedIndexes.length>0&&(t=this.nonUsedIndexes.shift()),this.usedIndexes.push(t));let i=new n(this,this.geometry,t,e);return this.instances.push(i),!1==this.geometry.useSorting&&this.wrapperFlagUpdates.push(i),i}wrapperUpdate(e){this.wrapperFlagUpdates.push(e)}remove(e){if(null==this.geometry)return;if(!1==this.geometry.useSorting){let t=this.usedIndexes.indexOf(e.id);this.usedIndexes.splice(t,1),this.nonUsedIndexes.push(e.id)}let t=this.instances.indexOf(e);-1!=t&&this.instances.splice(t,1)}_update(e,t,i=!1){let s=this;for(;null!==s.parent;)s=s.parent;null!=s&&s==e&&this.sort(t,i)}addEvents(){null==this.updateEvent&&(this.updateEvent=this._update.bind(this),t.default.on(i.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent))}dispose(){this.removeEvents(),super.dispose()}removeEvents(){null!=this.updateEvent&&(t.default.off(i.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent),this.updateEvent=null)}reset(){this.dispose()}}class u{growCapacity=100;constructor(e=100){return this.buffer=new Int32Array(e),this.length=0,new Proxy(this,{get(e,t){if("string"==typeof t){let i=parseInt(t,10);if("number"==typeof i&&i>=0&&i<e.length)return e.buffer[i]}return e[t]},set(e,t,i){if("string"==typeof t){let s=parseInt(t,10);if("number"==typeof s&&s>=0)return s>=e.buffer.length&&e.resize(s+1),e.buffer[s]=i,e.length=Math.max(e.length,s+1),!0}return e[t]=i,!0}})}resize(e){if(e>this.buffer.length){let t=new Int32Array(Math.ceil(e/this.growCapacity)*this.growCapacity);t.set(this.buffer),this.buffer=t}}push(...e){let t=this.length+e.length;return this.resize(t),this.buffer.set(e,this.length),this.length=t,this.length}toArray(){return this.buffer.slice(0,this.length)}splice(e,t,...i){e=Math.max(0,e<0?this.length+e:e),t=Math.min(Math.max(0,t),this.length-e);let s=this.buffer.slice(e,e+t),a=this.length-t+i.length;return i.length>t&&(this.resize(a),this.buffer.copyWithin(e+i.length,e+t,this.length)),this.buffer.set(i,e),t>i.length&&this.buffer.copyWithin(e+i.length,e+t,this.length),this.length=a,s}shift(){if(0===this.length)return;let e=this.buffer[0];return this.splice(0,1),e}indexOf(e,t=0){t=Math.max(0,t<0?this.length+t:t);for(let i=t;i<this.length;i++)if(this.buffer[i]===e)return i;return -1}getCapacity(){return this.buffer.length}}},21045,e=>{"use strict";var t=e.i(24114);function i(e){if(!e)return!1;if(null!=e.emissiveMap)return!0;let t=e.emissive;return null!=t&&t.r+t.g+t.b>0&&(e.emissiveIntensity??1)>0}let s=`
#include <map_pars_fragment>
#ifdef UNLIT_EMISSIVE
	uniform vec3 emissive;
	#include <emissivemap_pars_fragment>
#endif
`,a=`
#ifdef UNLIT_EMISSIVE
	vec3 totalEmissiveRadiance = emissive;
	#include <emissivemap_fragment>
	outgoingLight += totalEmissiveRadiance;
#endif
#include <opaque_fragment>
`;function r(e,r){let n=i(r)?{defines:{UNLIT_EMISSIVE:""},uniforms:{emissive:{value:new t.Color(0)},emissiveMap:{value:null},emissiveMapTransform:{value:new t.Matrix3}},chunks:{fragment:{map_pars_fragment:s,opaque_fragment:a}}}:{};return n.defines?{...e,defines:{...n.defines,...e.defines??{}},uniforms:{...n.uniforms,...e.uniforms??{}},chunks:{...e.chunks??{},fragment:{...n.chunks.fragment,...e.chunks?.fragment??{}}}}:e}function n(e,s){i(s)&&(e.emissive=s.emissive?s.emissive.clone():new t.Color(0xffffff),e.emissiveIntensity=s.emissiveIntensity??1,e.emissiveMap=s.emissiveMap??null)}e.s(["applyUnlitEmissive",()=>n,"withUnlitEmissive",()=>r])},6204,e=>{"use strict";let t=`
#ifdef FADEANDFAKELIGHT

    #define level 0.016

    float dist = -FADEANDFAKELIGHTvEye.z;


    vec3 fades = vec3( 1.0 ) - fade( vec3(level), -FADEANDFAKELIGHTvEye.xyz, smoothstep(1.5, 2.0, dist) );

    if ( min(fades.x * fades.y * fades.z, opacity) < 0.01) discard;

    vec3 direction = vec3(0.5,0.5,0.5);


    vec3 diffuse = diffuse * max(
        dot(finalNormal, direction)
        , 0.5);

#endif`,i=`
#ifndef FADEANDFAKELIGHT

    #define FADEANDFAKELIGHT

     varying vec4 FADEANDFAKELIGHTvEye;
    
     vec3 fade(vec3 level, vec3 pos, float dist) {

        vec3 halfLevel = level * 0.5;

        return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));

    }

    #ifdef USE_NORMAL

        varying vec3 finalNormal;

    #endif
    
#endif`,s=`
#ifndef FADEANDFAKELIGHT

    #define FADEANDFAKELIGHT

    varying vec4 FADEANDFAKELIGHTvEye;

     #ifdef USE_NORMAL

        varying vec3 finalNormal;

    #endif
   
#endif`,a=`
#ifdef FADEANDFAKELIGHT

    FADEANDFAKELIGHTvEye = modelViewMatrix * vec4(transformed, 1.0);

    #ifdef USE_NORMAL

        // finalNormal =  normalMatrix * transformedNormal;
        finalNormal = inverseTransformDirection( transformedNormal, viewMatrix );

    #endif

#endif 
`;class r{static get name(){return"FadeAndFakeLight"}constructor(){this.name="FadeAndFakeLight",this.vertexShaderHooks={prefix:s,suffix:a},this.fragmentShaderHooks={prefix:i,main:t},this.defines={USE_NORMAL:""}}}let n=`
#ifdef FADE

    #define level 0.016

    float dist = -FADEvEye.z;

    vec3 fades = vec3( 1.0 ) - fade( vec3(level), -FADEvEye.xyz, smoothstep(1.5, 2.0, dist) );

    if ( min(fades.x * fades.y * fades.z, opacity) < 0.01) discard;


#endif`,o=`
#ifndef FADE

    #define FADE

     varying vec4 FADEvEye;
    
     vec3 fade(vec3 level, vec3 pos, float dist) {

        vec3 halfLevel = level * 0.5;

        return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));
    }
    
#endif`,l=`
#ifndef FADE

    #define FADE

    varying vec4 FADEvEye;
   
#endif`,h=`
#ifdef FADE

    FADEvEye = modelViewMatrix * vec4(transformed, 1.0);

#endif 
`;var d=e.i(99990),u=e.i(38520),c=e.i(34413),p=e.i(735),m=e.i(85678),f=e.i(89775),v=e.i(48745),g=e.i(67217);let _=function(e){let t=e.image.source.data.data;var i="";i+="vec4 META_DATA_ARRAY["+t.length/4+`];
`;let s=0,a=0;for(;s<t.length;){var r=t[s],n=t[s+1],o=t[s+2],l=t[s+3];Number.isInteger(r)&&(r+=".0"),Number.isInteger(n)&&(n+=".0"),Number.isInteger(o)&&(o+=".0"),Number.isInteger(l)&&(l+=".0"),i+="META_DATA_ARRAY["+a+"] = vec4("+r+","+n+","+o+","+l+`);
`,s+=4,a++}return i},y=function(e){let t=e.image.source.data.data;var i="";i+="vec4 ADDITIONAL_META_DATA_ARRAY["+t.length/4+`];
`;let s=0,a=0;for(;s<t.length;){var r=t[s],n=t[s+1],o=t[s+2],l=t[s+3];Number.isInteger(r)&&(r+=".0"),Number.isInteger(n)&&(n+=".0"),Number.isInteger(o)&&(o+=".0"),Number.isInteger(l)&&(l+=".0"),i+="ADDITIONAL_META_DATA_ARRAY["+a+"] = vec4("+r+","+n+","+o+","+l+`);
`,s+=4,a++}return i};var x=e.i(32845),A=e.i(18176);let b=`
uniform sampler2D boneTexture;

uniform highp float timer;

attribute vec3 offset;

// varying vec2  vUv;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute vec4 rotation;

attribute vec3 scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;

varying vec4 localmvPosition;

#ifdef USE_NORMAL

	varying vec3 finalNormal;

#endif


#ifdef USE_ATLAS

	attribute vec4 atlas;

#endif


mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}

vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
}


mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
    // hehe
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	// y is timeScale 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer * additionalMetaData.y ) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( (timerStart  * additionalMetaData.y )/ FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

`,S=`
vec3 originalPosition = position;

mat3 rotateMatrix = rotateY(rotationY);

highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

float timerStartDifference = ((timer) - animations.z);

vec4 skinVertex = vec4( position, 1.0 );

mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

vec3 position = positionB;

#ifdef USE_NORMAL

    finalNormal = normal;

    finalNormal = vec4( skinMatrixB * vec4( finalNormal, 0.0 ) ).xyz;

#endif

if( timeMix < 1.0 ){

    mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

    vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

    position = mix( positionA, position, timeMix );

    finalNormal  = mix( vec4( skinMatrixA * vec4( finalNormal, 0.0 ) ).xyz, finalNormal, timeMix );
}

position = getPosition( rotateMatrix, position );

#ifdef USE_NORMAL

    finalNormal =  getNormal( rotateMatrix, finalNormal );

    vec3 normal = finalNormal;

#endif

localmvPosition = modelViewMatrix * vec4(position, 1.0);

`,M=`
#ifdef USE_ATLAS

    vMapUv.y = 1.0 - vMapUv.y;

    vMapUv = ( vMapUv * atlas.xy) + atlas.zw;

#endif`,w=`
varying vec4 localmvPosition;

vec3 fade(vec3 level, vec3 pos, float dist) {

    vec3 halfLevel = level * 0.5;

    return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));

}

#ifdef USE_NORMAL

    varying vec3 finalNormal;

#endif`,E=`
#define level 0.016

float dist = -localmvPosition.z;

vec3 fades = vec3( 1.0 ) - fade( vec3(level), -localmvPosition.xyz, smoothstep(1.5, 2.0, dist) );

if ( min(fades.x * fades.y * fades.z, opacity) < 0.01) discard;


#ifdef BASIC_LIGHTING

    vec3 direction = vec3(0.5,0.5,0.5);

    vec3 diffuse = diffuse * max(
        dot(finalNormal, direction)
        , 0.5);
        
#endif


`,T=`
//  gl_FragColor= vec4(vNormal, 1.0);

// gl_FragColor.rgb = vec3(vNormal.x, 0.0, 0.0);`;class D extends A.default{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let r={uniforms:{baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,fog:!0,shadowSide:2};for(var n in e.atlas&&(r.defines.USE_ATLAS="1.0"),r.defines)0===r.defines[n]&&(r.defines[n]+="0.0"),1===r.defines[n]&&(r.defines[n]+="0.0");r.defines.USE_NORMAL="",r.defines.BASIC_LIGHTING="",r.vertexShaderHooks={prefix:b,main:t+"\n"+i+"\n"+S,suffix:M},r.fragmentShaderHooks={prefix:w,main:E,suffix:T},r.plugins=e.plugins,super(r),this.opts=r}clone(){return new A.default(this.opts)}}var C=e.i(24114);let P=`
#define OUTLINE_VRM	

uniform sampler2D boneTexture;

uniform highp float timer;

attribute vec3 offset;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute float scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;

uniform float opacity;

uniform float outlineThickness;

varying vec4 localmvPosition;


#include <fog_pars_vertex>

vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {
	float thickness = outlineThickness;
	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );
// NOTE: subtract pos2 from pos because BackSide objectNormal is negati
	vec4 norm = normalize( pos - pos2 );
	vec4 final = pos + norm * thickness * pos.w;

    final.z += 0.01; // anti-artifact magic

    return final;
}

mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}


vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
}

mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
    // yala
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	// y is timeScale 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer * additionalMetaData.y ) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( (timerStart  * additionalMetaData.y )/ FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


void main() {

	vec3 originalPosition = position;

	// animations : [ \xa0]

	// [previousAnimationIndex, new animation index, current animation timer , new animation timer start ] 

	mat3 rotateMatrix = rotateY(rotationY);

	highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

	float timerStartDifference = ((timer) - animations.z);

	vec4 skinVertex = vec4( position, 1.0 );

	mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

	vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

	// #ifdef USE_NORMAL

		vec3 finalNormal = normal;

		finalNormal = vec4( skinMatrixB * vec4( finalNormal, 0.0 ) ).xyz;

	// #endif


	vec3 transformed = positionB;

	if( timeMix < 1.0 ){

		mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

		vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

		transformed = mix( positionA, transformed, timeMix );

	}

	transformed = getPosition( rotateMatrix, transformed );

	// #ifdef USE_NORMAL

		vec3 objectNormal = getNormal( rotateMatrix, finalNormal );

		finalNormal = normalMatrix * objectNormal;

		// vec3 normal = finalNormal;

	// #endif
	
	gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);

    vec3 outlineNormal = - objectNormal; // the outline material is always rendered with BackSi
	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );

	localmvPosition = modelViewMatrix * vec4(transformed, 1.0);

	vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
	

	#include <worldpos_vertex>
	
	#include <fog_vertex>

}    `,O=`

#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec4 localmvPosition;

vec3 fade(vec3 level, vec3 pos, float dist) {

    vec3 halfLevel = level * 0.5;

    return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));

}
void main() {

	#define level 0.016

	float dist = -localmvPosition.z;

	vec3 fades = vec3( 1.0 ) - fade( vec3(level), -localmvPosition.xyz, smoothstep(1.5, 2.0, dist) );
	
	if ( fades.x * fades.y * fades.z * vOpacity < 0.01) discard;

	gl_FragColor = vec4( 0.0, 0.0, 0.0, vOpacity );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;var R=u;class I extends R.ShaderMaterial{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;var r=P;r=(r=r.replace("void main() {","void main() {\n"+t)).replace("void main() {","void main() {\n"+i),e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let n={vertexShader:r,fragmentShader:O,uniforms:{outlineThickness:{value:.0025},baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer,resolution:x.default.resolution},defines:{DEPTH_PACKING:C.RGBADepthPacking,FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,side:e.base.material.side};for(var o in n.defines)0===n.defines[o]&&(n.defines[o]+="0.0"),1===n.defines[o]&&(n.defines[o]+="0.0");n.uniforms=Object.assign(n.uniforms,C.UniformsLib.fog),n.uniforms=Object.assign(n.uniforms,C.UniformsLib.displacementmap),n.fog=!0,n.plugins=e.plugins,super(n),this.side=1,this.opts=n}clone(){return new R.ShaderMaterial(this.opts)}}var k=e.i(12161);class z extends k.default{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let r={uniforms:{baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,shadowSide:2,fog:!0};for(var n in e.atlas&&(r.defines.USE_ATLAS="1.0"),r.defines)0===r.defines[n]&&(r.defines[n]+="0.0"),1===r.defines[n]&&(r.defines[n]+="0.0");r.defines.USE_NORMAL="",r.defines.IS_VRM="",r.vertexShaderHooks={prefix:b,main:t+"\n"+i+"\n"+S,suffix:M},r.fragmentShaderHooks={prefix:w,main:E,suffix:T},r.plugins=e.plugins,super(r),this.opts=r,this.roughness=1,this.metalness=0}clone(){return new A.default(this.opts)}}var L=u,U=e.i(44);let N=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${U.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif`,B=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition       =  position;

    vec3 position              =  getPosition();

    vec3 normal  	            = getNormal();

#endif `,F=`
`;var V=e.i(91170);let H=`
${V.default}`,W=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,G=`
`;class Y extends L.MeshToonMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:N,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:B,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:F},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:H,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:W,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:G},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.fog=!0,super(t),this.isMeshToonMaterial=!0}}class X extends Y{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let r={uniforms:{baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,shadowSide:2,fog:!0};for(var n in e.atlas&&(r.defines.USE_ATLAS="1.0"),r.defines)0===r.defines[n]&&(r.defines[n]+="0.0"),1===r.defines[n]&&(r.defines[n]+="0.0");r.defines.USE_NORMAL="",r.defines.IS_VRM="",r.vertexShaderHooks={prefix:b,main:t+"\n"+i+"\n"+S,suffix:M},r.fragmentShaderHooks={prefix:w,main:E,suffix:T},r.plugins=e.plugins,super(r),this.opts=r}clone(){return new X(this.opts)}}var j=C;let q=`
uniform sampler2D boneTexture;

uniform highp float timer;

attribute vec3 offset;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute float scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;

varying vec2 vHighPrecisionZW;


#include <common>

mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}

vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
    // return pos + offset;
}


mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
	// fuck
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( timerStart / FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


void main() {

	// animations : [ \xa0]

	// [previousAnimationIndex, new animation index, current animation timer , new animation timer start ] 

	mat3 rotateMatrix = rotateY(rotationY);

	highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

	float timerStartDifference = ((timer) - animations.z);

	vec4 skinVertex = vec4( position, 1.0 );

	mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

	vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

	vec3 transformed = positionB;

	if( timeMix < 1.0 ){

		mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

		vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

		transformed = mix( positionA, transformed, timeMix );

	}

	transformed = getPosition( rotateMatrix, transformed );
	
	gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);

    vHighPrecisionZW = gl_Position.zw;
}    `,Q=`
#include <common>
#include <packing>

varying vec2 vHighPrecisionZW;

void main() {

    float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

    #if (DEPTH_PACKING == 3200)

    	gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), 1.0 );

    #elif DEPTH_PACKING == 3201

    	gl_FragColor = packDepthToRGBA( fragCoordZ );

    #endif
}
`;class J extends j.ShaderMaterial{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;var r=q;r=(r=r.replace("void main() {","void main() {\n"+t)).replace("void main() {","void main() {\n"+i),e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let n={vertexShader:r,fragmentShader:Q,uniforms:{baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{DEPTH_PACKING:j.RGBADepthPacking,FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},shadowSide:2,transparent:!1,side:e.base.material.side};for(var o in n.defines)0===n.defines[o]&&(n.defines[o]+="0.0"),1===n.defines[o]&&(n.defines[o]+="0.0");super(n),this.opts=n}clone(){return new j.ShaderMaterial(this.opts)}}var Z=u;let K=`
uniform sampler2D boneTexture;

uniform highp float timer;

attribute vec3 offset;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute float scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;


mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}


vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
}

mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
    // yala
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( timerStart / FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


void main() {

	vec3 originalPosition = position;

	// animations : [ \xa0]

	// [previousAnimationIndex, new animation index, current animation timer , new animation timer start ] 

	mat3 rotateMatrix = rotateY(rotationY);

	highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

	float timerStartDifference = ((timer) - animations.z);

	vec4 skinVertex = vec4( position, 1.0 );

	mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

	vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

	#ifdef USE_NORMAL

		vec3 finalNormal = normal;

		finalNormal = vec4( skinMatrixB * vec4( finalNormal, 0.0 ) ).xyz;

	#endif


	vec3 transformed = positionB;

	if( timeMix < 1.0 ){

		mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

		vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

		transformed = mix( positionA, transformed, timeMix );

	}

	transformed = getPosition( rotateMatrix, transformed );

	#ifdef USE_NORMAL

		finalNormal = normalMatrix * getNormal( rotateMatrix, finalNormal );

		vec3 normal = finalNormal;

	#endif
	
	gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);

}    `,$=`
void main() {

    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
`;class ee extends Z.ShaderMaterial{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;var r=K;r=(r=r.replace("void main() {","void main() {\n"+t)).replace("void main() {","void main() {\n"+i),e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let n={vertexShader:r,fragmentShader:$,uniforms:{baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!1,side:e.base.material.side};for(var o in n.defines.INSTANCE="",n.defines)0===n.defines[o]&&(n.defines[o]+="0.0"),1===n.defines[o]&&(n.defines[o]+="0.0");n.plugins=e.plugins,super(n),this.opts=n}clone(){return new Z.ShaderMaterial(this.opts)}}var et=A;let ei=`
uniform sampler2D boneTexture;

uniform highp float timer;

uniform highp float glitchTimer;

attribute vec3 offset;

// varying vec2  vUv;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute vec4 rotation;

attribute float opacity;

attribute vec3 scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;

varying vec4 localmvPosition;



varying 	vec2 vUv;

varying 	float vWorldPosition;

varying 	float vScanSize;

varying 	float nShiftPower;

#define rgb_shift_power 6.0

float rand(float n){return fract(sin(n) * 43758.5453123);}

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

#define max_flat 8.0

varying vec2 vPosUv;


#ifdef USE_NORMAL

	varying vec3 finalNormal;

#endif


#ifdef USE_ATLAS

	attribute vec4 atlas;

#endif


mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}

vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
}


mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
    // hehe
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	// y is timeScale 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer * additionalMetaData.y ) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( (timerStart  * additionalMetaData.y )/ FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

`,es=`
vec3 originalPosition = position;

mat3 rotateMatrix = rotateY(rotationY);

// vOpacity = opacity;

highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

float timerStartDifference = ((timer) - animations.z);

vec4 skinVertex = vec4( position, 1.0 );

mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

vec3 position = positionB;

#ifdef USE_NORMAL

    finalNormal = normal;

    finalNormal = vec4( skinMatrixB * vec4( finalNormal, 0.0 ) ).xyz;

#endif

if( timeMix < 1.0 ){

    mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

    vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

    position = mix( positionA, position, timeMix );

    finalNormal  = mix( vec4( skinMatrixA * vec4( finalNormal, 0.0 ) ).xyz, finalNormal, timeMix );
}

position = getPosition( rotateMatrix, position );

#ifdef USE_NORMAL

    finalNormal =  getNormal( rotateMatrix, finalNormal );

    vec3 normal = finalNormal;

#endif

localmvPosition = modelViewMatrix * vec4(position, 1.0);
`,ea=`
#ifdef USE_ATLAS

    vMapUv.y = 1.0 - vMapUv.y;

    vMapUv = ( vMapUv * atlas.xy) + atlas.zw;

#endif

vec3 tempPosition  	=   (modelMatrix * vec4(transformed, 1.0)).xyz;

vPosUv 				= 	vec2( tempPosition.x + tempPosition.z, tempPosition.y );

vWorldPosition  	= 	distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);


float midZ 			=  -(modelViewMatrix * vec4(offset.xyz, 1.0)).z;


vScanSize 			= 	smoothstep( max_flat, max_flat - 0.001, midZ);

float mdlMidZ   	=   (modelMatrix * vec4(offset.xyz, 1.0)).z;

nShiftPower 		= 	mix( rgb_shift_power, 0.0, when_gt(0.935, rand( floor( mdlMidZ + timer * 10.0)) ));

vWorldPosition  = distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);

vUv = uv;`,er=`
varying vec4 localmvPosition;

vec3 fade(vec3 level, vec3 pos, float dist) {

    vec3 halfLevel = level * 0.5;

    return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));

}

#ifdef USE_NORMAL

    varying vec3 finalNormal;

#endif


uniform float 		glitchTimer;

varying float 		nShiftPower;

varying float 		vScanSize;

uniform float 		texture_ratio;

varying vec2 vUv;

varying vec2 vPosUv;


#define GRID_SIZE 50.0

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

vec3 rgbShift(vec2 uv, sampler2D datMap){


	float timer = glitchTimer;

	float d1 = nShiftPower * 0.002;
	float d2 = nShiftPower * 0.004;

	vec2 q   = uv * texture_ratio;

	lowp vec3 col;	

	float x =  nShiftPower * sin(0.3*timer+q.y*21.0)*sin(0.7*timer+q.y*29.0)*sin(0.3+0.33*timer+q.y*31.0)*0.0017;

	col.r = texture2D(datMap,vec2(x + uv.x+ d1 ,uv.y+ d1)).x+0.05;
	col.g = texture2D(datMap,vec2(x + uv.x  ,uv.y- d2)).y+0.05;
	col.b = texture2D(datMap,vec2(x + uv.x- d2 ,uv.y    )).z+0.05;

	float nshiftQuater = nShiftPower * 0.75;
	
	col.r += 0.08*texture2D(datMap,nshiftQuater*vec2(x+0.025, -0.027)+ nShiftPower * vec2(uv.x+0.001,uv.y+0.001)).x;
	col.g += 0.05*texture2D(datMap,nshiftQuater*vec2(x-0.022, -0.02) + nShiftPower * vec2(uv.x+0.000,uv.y-0.002)).y;
	col.b += 0.08*texture2D(datMap,nshiftQuater*vec2(x-0.02, -0.018) + nShiftPower * vec2(uv.x-0.002,uv.y+0.000)).z;

		
	return col;
}

float scan(vec2 uv){

	vec2 q = uv * texture_ratio;

	float tt = 0.35+0.35*sin(3.5 * glitchTimer * 5.0 + vPosUv.y * GRID_SIZE );

	return  max(when_gt(tt, 0.1), 0.6);
}

vec3 grid(vec2 uv){

	float scanSize = vScanSize * GRID_SIZE;

	return when_gt(

		1.0-0.65*vec3(clamp((mod(vPosUv.x * scanSize , 2.0)-1.0)*2.0,0.0,1.0))

	, vec3(0.5));
	
}
`,en=`
#define level 0.016

float dist = -localmvPosition.z;

vec3 fades = vec3( 1.0 ) - fade( vec3(level), -localmvPosition.xyz, smoothstep(1.5, 2.0, dist) );

if ( min(fades.x * fades.y * fades.z, opacity * vOpacity) < 0.01) discard;

#ifdef BASIC_LIGHTING

    vec3 direction = vec3(0.5,0.5,0.5);

    vec3 diffuse = diffuse * max(
        dot(finalNormal, direction)
        , 0.5);
        
#endif

`,eo=`
#ifdef USE_MAP

    if(nShiftPower > 0.0){

        gl_FragColor = vec4(rgbShift(vUv, map), 1.0);

    }
#endif

gl_FragColor.rgb 	   *= scan(vUv);

#ifndef MIRROR 

    #ifndef NO_GRID

        gl_FragColor.rgb 		*= grid(vUv * texture_ratio);

    #endif

#endif

`;class el extends et.default{constructor(e){var t=_(e.metadata),i=y(e.additionalMetas);const s=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,a=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let r={uniforms:{glitchTimer:x.default.timer,baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:a+".0",PX_WIDTH:1/s,PX_HEIGHT:1/a,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,shadowSide:2,fog:!0};for(var n in e.atlas&&(r.defines.USE_ATLAS="1.0"),r.defines)0===r.defines[n]&&(r.defines[n]+="0.0"),1===r.defines[n]&&(r.defines[n]+="0.0");r.defines.USE_NORMAL="",r.defines.IS_VRM="",r.vertexShaderHooks={prefix:ei,main:t+"\n"+i+"\n"+es,suffix:ea},r.fragmentShaderHooks={prefix:er,main:en,suffix:eo},r.plugins=e.plugins,super(r),this.opts=r}clone(){return new et.default(this.opts)}}var eh=A;let ed=`
uniform sampler2D boneTexture;

uniform highp float timer;

uniform highp float glitchTimer;

attribute vec3 offset;

// varying vec2  vUv;

uniform mat4 bindMatrix;

uniform mat4 bindMatrixInverse;

attribute vec4 skinIndex;

attribute vec4 skinWeight;

attribute vec4 rotation;

attribute float opacity;

attribute vec3 scale;

attribute vec4 animations;

attribute float rotationY;

uniform vec3 baseScale;

varying vec4 localmvPosition;


varying vec3 ghostvEye;
varying vec3 ghostVnormal;


#ifdef USE_NORMAL

	varying vec3 finalNormal;

#endif


#ifdef USE_ATLAS

	attribute vec4 atlas;

#endif


mat3 rotateY( float rad ) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}

vec3 getPosition( mat3 rotatemat, vec3 pos ){

    return rotatemat * ( pos * baseScale * scale) + offset;
    // return pos + offset;
}

vec3 getNormal(mat3 rotatemat, vec3 norm ){

    return rotatemat * norm;
}


mat4 getBoneMatrix( const in float i, float frame, vec4 atlas) {

	float x =  i * 4.0 ;
    // hehe
	float y = PX_HEIGHT * ( frame + 0.5 ) + atlas.y;

	vec4 v1 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 0.5 ) + atlas.x , y ) );
	vec4 v2 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 1.5 ) + atlas.x , y ) );
	vec4 v3 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 2.5 ) + atlas.x , y ) );
	vec4 v4 = texture2D( boneTexture, vec2( PX_WIDTH * ( x + 3.5 ) + atlas.x , y ) );

	mat4 bone = mat4( v1, v2, v3, v4 );

	return bone;
}

vec4 getMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( META_DATA_UV_OFFSET_X, META_DATA_UV_OFFSET_Y, META_DATA_UV_SCALE_X, META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}

vec4 getAdditionalMetaDataTex( float animation ){

	vec4 metaDataAtlas = vec4( ADDITIONAL_META_DATA_UV_OFFSET_X, ADDITIONAL_META_DATA_UV_OFFSET_Y, ADDITIONAL_META_DATA_UV_SCALE_X, ADDITIONAL_META_DATA_UV_SCALE_Y);

	return texture2D( boneTexture, vec2(ADDITIONAL_META_DATA_UV_OFFSET_X + (PX_WIDTH * 0.5) + (PX_WIDTH * animation), ADDITIONAL_META_DATA_UV_OFFSET_Y + PX_HEIGHT * 0.5) );

}


mat4 getBonesMatrices( float frameA, vec4 atlasA ){

	mat4 boneMatXA = getBoneMatrix( skinIndex.x, frameA, atlasA );
	mat4 boneMatYA = getBoneMatrix( skinIndex.y, frameA, atlasA );
	mat4 boneMatZA = getBoneMatrix( skinIndex.z, frameA, atlasA );
	mat4 boneMatWA = getBoneMatrix( skinIndex.w, frameA, atlasA );

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatXA;
	skinMatrix += skinWeight.y * boneMatYA;
	skinMatrix += skinWeight.z * boneMatZA;
	skinMatrix += skinWeight.w * boneMatWA;
	skinMatrix  = bindMatrixInverse * skinMatrix;
	// skinMatrix  = bindMatrixInverse;
	
	return skinMatrix;
}

mat4 getAnimationPosition( vec4 metaData, vec4 additionalMetaData, float timerStart ) {

	vec4 animationAtlasA = metaData;
	// framesCount
	float frameCountA = (animationAtlasA.a * TEXTURE_HEIGHT);

	float currentFrame = 0.0;

	// x is loop state 
	// y is timeScale 
	if( additionalMetaData.x > 0.5 ) {

		currentFrame = mod( floor( (timer * additionalMetaData.y ) / FPS), max(frameCountA - 1.0, 1.0) ); 
	}
	else {

		currentFrame = min( floor( (timerStart  * additionalMetaData.y )/ FPS),  max(frameCountA - 1.0, 1.0));

	}

	return getBonesMatrices( currentFrame,  animationAtlasA );
	
}

vec4 getMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}


vec4 getAdditionalMetaData(float id, vec4 data[META_DATA_LENGTH]) {

	return data[int(id)];
}

`,eu=`
vec3 originalPosition = position;

mat3 rotateMatrix = rotateY(rotationY);

// vOpacity = opacity;

highp float timeMix = smoothstep( 0.0, animations.w, ((timer) - animations.z)  );

float timerStartDifference = ((timer) - animations.z);

vec4 skinVertex = vec4( position, 1.0 );

mat4 skinMatrixB = getAnimationPosition( getMetaData(animations.y, META_DATA_ARRAY), getAdditionalMetaData(animations.y, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

vec3 positionB = ( skinMatrixB *  skinVertex).xyz;

vec3 position = positionB;

#ifdef USE_NORMAL

    finalNormal = normal;

    finalNormal = vec4( skinMatrixB * vec4( finalNormal, 0.0 ) ).xyz;

#endif

if( timeMix < 1.0 ){

    mat4 skinMatrixA =  getAnimationPosition( getMetaData(animations.x, META_DATA_ARRAY), getAdditionalMetaData(animations.x, ADDITIONAL_META_DATA_ARRAY), timerStartDifference );

    vec3 positionA = ( skinMatrixA *  skinVertex).xyz;

    position = mix( positionA, position, timeMix );

    finalNormal  = mix( vec4( skinMatrixA * vec4( finalNormal, 0.0 ) ).xyz, finalNormal, timeMix );
}

position = getPosition( rotateMatrix, position );

#ifdef USE_NORMAL

    finalNormal =  getNormal( rotateMatrix, finalNormal );

    vec3 normal = finalNormal;

#endif

localmvPosition = modelViewMatrix * vec4(position, 1.0);
`,ec=`
#ifdef USE_ATLAS

    vMapUv.y = 1.0 - vMapUv.y;

    vMapUv = ( vMapUv * atlas.xy) + atlas.zw;

#endif
ghostvEye = ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz;

ghostVnormal = normalize( normalMatrix * normal );`,ep=`
varying vec4 localmvPosition;

vec3 fade(vec3 level, vec3 pos, float dist) {

    vec3 halfLevel = level * 0.5;

    return step(dist * 1.01, (abs(mod(pos, level) - halfLevel) / halfLevel));

}

#ifdef USE_NORMAL

    varying vec3 finalNormal;

#endif


varying vec3 ghostVnormal;
varying vec3 ghostvEye;

uniform float rimPower;

uniform float minAlpha;`,em=`
#define level 0.016

float dist = -localmvPosition.z;

vec3 fades = vec3( 1.0 ) - fade( vec3(level), -localmvPosition.xyz, smoothstep(1.5, 2.0, dist) );

if ( min(fades.x * fades.y * fades.z, opacity) < 0.01) discard;


#ifdef BASIC_LIGHTING

    vec3 direction = vec3(0.5,0.5,0.5);

    vec3 diffuse = diffuse * max(
        dot(finalNormal, direction)
        , 0.5);
        
#endif

`,ef=`
float rimPower = 1.0;

float f = rimPower * abs( dot( ghostVnormal, normalize( ghostvEye ) ) );
f =  ( 1. - smoothstep( 0.0, 1., f ) );

gl_FragColor.rgb += vec3( f * gl_FragColor.rgb);

gl_FragColor.a = max(f, minAlpha) * vOpacity;`;class ev extends eh.default{constructor(e,t){var i=_(e.metadata),s=y(e.additionalMetas);const a=e.animationTexture.source?e.animationTexture.source.data.width:e.animationTexture.width,r=e.animationTexture.source?e.animationTexture.source.data.height:e.animationTexture.height;e.base.updateWorldMatrix(!0,!0),e.base.bind(e.base.skeleton);let n={uniforms:{rimPower:{value:t?.uniforms?.rimPower?.value??1},minAlpha:{value:t?.uniforms?.minAlpha?.value??.05},baseScale:{value:e.scale},bindMatrix:{value:e.base.bindMatrix},bindMatrixInverse:{value:e.base.bindMatrixInverse},boneTexture:{value:e.animationTexture.texture?e.animationTexture.texture:e.animationTexture},timer:x.default.animationTimer},defines:{FPS:1/g.FPS_BAKING,TEXTURE_HEIGHT:r+".0",PX_WIDTH:1/a,PX_HEIGHT:1/r,META_DATA_UV_OFFSET_X:e.metadata.uvPos.x,META_DATA_UV_OFFSET_Y:e.metadata.uvPos.y,META_DATA_UV_SCALE_X:e.metadata.uvScale.x,META_DATA_UV_SCALE_Y:e.metadata.uvScale.y,META_DATA_LENGTH:e.metadata.image.source.data.data.length/4,ADDITIONAL_META_DATA_UV_OFFSET_X:e.additionalMetas.uvPos.x,ADDITIONAL_META_DATA_UV_OFFSET_Y:e.additionalMetas.uvPos.y,ADDITIONAL_META_DATA_UV_SCALE_X:e.additionalMetas.uvScale.x,ADDITIONAL_META_DATA_UV_SCALE_Y:e.additionalMetas.uvScale.y,ADDITIONAL_META_DATA_LENGTH:e.additionalMetas.image.source.data.data.length/4},transparent:!0,shadowSide:2,fog:!0};for(var o in e.atlas&&(n.defines.USE_ATLAS="1.0"),n.defines)0===n.defines[o]&&(n.defines[o]+="0.0"),1===n.defines[o]&&(n.defines[o]+="0.0");n.defines.USE_NORMAL="",n.defines.IS_VRM="",n.vertexShaderHooks={prefix:ed,main:i+"\n"+s+"\n"+eu,suffix:ec},n.fragmentShaderHooks={prefix:ep,main:em,suffix:ef},n.plugins=e.plugins,super(n),this.opts=n}clone(){return new eh.default(this.opts)}}var eg=e.i(62221),e_=C,ey=e.i(19972),ex=e.i(25206),eA=e.i(65334),eb=e.i(51710),eS=e.i(53284);let eM=new e_.MeshBasicMaterial({color:0xff0000}),ew=new e_.MeshBasicMaterial({color:65280});new e_.MeshLambertMaterial({color:255});let eE=Object.assign({},eb.DEFAULT_STATE);class eT extends e_.SkinnedMesh{constructor(e,t,i={}){let s=Object.assign({},eb.DEFAULT_PIPELINE_OPTIONS);s=Object.assign(s,i),super(e,t),this.isPipeLineMesh=!0,this.useLighting=!1,this._material=t,this.pipeLineSwitch=!1,this.pipelineOptions=s,this.emitter=new eS.default({scope:"engine"});var a=this.pipelineOptions.occlusionMaterial||t.occlusionMaterial;a?a!=t&&(null==a.defines&&(a.defines={}),null!=t.defines&&(a.defines=JSON.parse(JSON.stringify(a.defines)),a.defines=Object.assign(a.defines,t.defines)),a.defines.OCCLUSION=""):a=t;var r=this.pipelineOptions.mirrorMaterial||t.mirrorMaterial;r?r!=t&&(r.defines=Object.assign({},t.defines),r.defines.MIRROR=""):r=t,this.diffuseMaterials={material:t,occlusionMaterial:a,mirrorMaterial:r};const n=this.pipelineOptions.lightingMaterial||t;if(n!=t){this.useLighting=!0;var o=this.pipelineOptions.lightingOcclusionMaterial||n.occlusionMaterial||this.pipelineOptions.occlusionMaterial;o?o!=n&&(null==o.defines&&(o.defines={}),null!=n.defines&&(o.defines=JSON.parse(JSON.stringify(o.defines)),o.defines=Object.assign(o.defines,n.defines)),o.defines.OCCLUSION=""):o=n;var l=this.pipelineOptions.lightingMirrorMaterial||n.mirrorMaterial;l?l!=n&&(l.defines=Object.assign({},n.defines),l.defines.MIRROR=""):l=n,this.lightingMaterials={material:n,occlusionMaterial:o,mirrorMaterial:l}}this._addEvents(),this.material=t,this._mirrorPreviousVisibility=null,this._diffusePreviousVisibility=null,this._occlusionPreviousVisibility=null,this.currentMode=this.diffuseMaterials,this.useLighting&&!0===eA.CURRENT_LIGHTING_STATE&&this._onLighting(!0)}overrideOcclusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e,this.lightingMaterials&&(this.lightingMaterials.occlusionMaterial=e)}set material(e){this._material=e,!1==this.pipeLineSwitch&&this.currentMode&&(this.currentMode.material=e)}get material(){return this._material}set diffuseMaterial(e){this.diffuseMaterials.material=e,this.material=e}get diffuseMaterial(){return this.diffuseMaterials.material}set mirrorMaterial(e){this.diffuseMaterials.mirrorMaterial=e}get mirrorMaterial(){return this.diffuseMaterials.mirrorMaterial}set occlusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e}get occlusionMaterial(){return this.diffuseMaterials.occlusionMaterial}clone(){return this}_onOcclusion(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnOcclusion&&(!0==e?(this._occlusionPreviousVisibility=this.visible,this.visible=!1):this.visible=this._occlusionPreviousVisibility||this.visible),!1==this.pipelineOptions.visibleOnDiffuse&&(!0==e?(this._diffusePreviousVisibility=this.visible,this.visible=!0==this._diffusePreviousVisibility||this.visible):(this._diffusePreviousVisibility=this.visible,this.visible=!1)),this.material=e?this.currentMode.occlusionMaterial?this.currentMode.occlusionMaterial:eM:this.currentMode.material,!0==e&&null!=this.pipelineOptions.overrideOcclusionMaterial&&(this.material=this.pipelineOptions.overrideOcclusionMaterial),eE.occlusion=e)}_onMirror(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!1):this.visible=this._mirrorPreviousVisibility),!0==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!0):(this.visible=null!=this._mirrorPreviousVisibility?this._mirrorPreviousVisibility:this.visible,this._mirrorPreviousVisibility=null)),this.material=e?this.currentMode.mirrorMaterial?this.currentMode.mirrorMaterial:ew:this.currentMode.material,eE.mirror=e)}_onLighting(e){this.currentMode=e?this.lightingMaterials:this.diffuseMaterials,eE.lighting=e,this._onMirror(eE.mirror),this._onOcclusion(eE.occlusion),eE.mirror||eE.occlusion||(this._material=this.currentMode.material)}_addEvents(){null==this.occlusionEvent&&(this.occlusionEvent=this._onOcclusion.bind(this),ey.default.on(ex.EngineEvents.OCCLUSION,this.occlusionEvent)),null==this.mirrorEvent&&(this.mirrorEvent=this._onMirror.bind(this),ey.default.on(ex.EngineEvents.MIRROR,this.mirrorEvent)),this.useLighting&&null==this.lightingEvent&&(this.lightingEvent=this._onLighting.bind(this),ey.default.on(ex.EngineEvents.LIGHTING,this.lightingEvent))}_removeEvents(){this.occlusionEvent&&ey.default.off(ex.EngineEvents.OCCLUSION,this.occlusionEvent),this.occlusionEvent&&ey.default.off(ex.EngineEvents.MIRROR,this.mirrorEvent),this.lightingEvent&&ey.default.off(ex.EngineEvents.LIGHTING,this.lightingEvent)}destroy(){this.emitter.removeAllListeners(),this._removeEvents()}dispose(){this.destroy()}}let eD=new class{static get name(){return"Fade"}constructor(){this.name="Fade",this.vertexShaderHooks={prefix:l,suffix:h},this.fragmentShaderHooks={prefix:o,main:n}}},eC=new d.default,eP=new class{get(e,t,i,s){return s.instance?this.assignVRMInstance(e,t,i,s):this.assignVRMDefault(e,t,i,s)}assignVRMInstance(e,t,i,s){var a=s.plugins;s.plugins=[...s.plugins||[]],!1==s.plugins.includes(eC)&&s.plugins.push(eC);var r=e;i.transparent=!0,1==i.side&&(i.side=0),i.depthTest=!0,i.depthWrite=!0;var n=new D(s);n.copy(i),n.transparent=!0;var o=new ee(s);switch(s.renderMode){case eb.RENDER_MODES.GHOST:case eb.RENDER_MODES.ERROR:t.transparencySorting=!0;let l={uniforms:{rimPower:{value:s.renderMode==eb.RENDER_MODES.ERROR?.5:1},minAlpha:{value:s.renderMode==eb.RENDER_MODES.ERROR?.2:.05}}};(n=new ev(s,l)).copy(i),(h=new ev(s,l)).copy(i),s.renderMode==eb.RENDER_MODES.ERROR&&(n.color.setHex(0xff0000),h.color.setHex(0xff0000)),n.transparent=!0,h.transparent=!0,n.side=0,h.side=0;break;case eb.RENDER_MODES.GLITCH:(n=new el(s)).copy(i),(h=new el(s)).copy(i),n.transparent=!0,h.transparent=!0,(o=new el(s)).copy(i),o.transparent=!0;break;case eb.RENDER_MODES.TOON:var h=new X(s);h.copy(i),h.transparent=!0;var d=new I(s);d.transparent=!0,n=[h,d],h=[h,d];break;default:var h=new z(s);h.copy(i),h.envMapIntensity=0,h.roughness=1,h.metalness=0}var u=eg.default;r instanceof u||(r=new u(t,n,{visibleOnDiffuse:s.pipelineOptions.visibleOnDiffuse,visibleOnOcclusion:s.pipelineOptions.visibleOnOcclusion,visibleOnMirror:s.pipelineOptions.visibleOnMirror,occlusionMaterial:o,lightingMaterial:h,lightingOcclusionMaterial:o}));let c=r.geometry;return s.renderMode===eb.RENDER_MODES.TOON?r.geometry.groups=[{start:0,count:c.index.count,materialIndex:0},{start:0,count:c.index.count,materialIndex:1}]:r.geometry.groups=[],r.customDepthMaterial=new J(s),r.receiveShadow=!0,r.castShadow=!0,r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,r.layers.disableAll(),r.layers.set(g.CAMERA_LAYERS.DYNAMIC),r.frustumCulled=!1,r.renderOrder=-.01,r.matrixWorldAutoUpdate=!1,s.plugins=a,r}assignVRMDefault(e,t,i,s){i.transparent=!0;var a=e;1==i.side&&(i.side=0),i.depthTest=!0,i.depthWrite=!0;var n=new u.MeshBasicMaterial({shadowSide:2,plugins:[...s.plugins,new r]});switch(n.copy(i),n.copy(i),s.renderMode){case eb.RENDER_MODES.GLITCH:(n=new f.GlitchBasic).copy(i),(d=new f.GlitchLambert).copy(i);break;case eb.RENDER_MODES.GHOST:case eb.RENDER_MODES.ERROR:let o={uniforms:{rimPower:{value:s.renderMode==eb.RENDER_MODES.ERROR?.5:1},minAlpha:{value:s.renderMode==eb.RENDER_MODES.ERROR?.2:.05}}};(n=new v.GhostBasic(o)).copy(i),(d=new v.GhostLambert(o)).copy(i),s.renderMode==eb.RENDER_MODES.ERROR&&(n.color.setHex(0xff0000),d.color.setHex(0xff0000)),n.transparent=!0,d.transparent=!0,n.side=0,d.side=0;break;case eb.RENDER_MODES.TOON:var l=new p.default({shadowSide:2,plugins:[...s.plugins,eD]});l.copy(i),l.depthTest=!0,l.depthWrite=!0,l.fog=!0;var h=new m.default({plugins:[...s.plugins,eD]});l.transparent=!0,h.transparent=!0,n=[l,h],d=[l,h];break;default:var d=new c.default({shadowSide:2,plugins:[...s.plugins,eD]});d.fog=!0,d.copy(i),d.depthTest=!0,d.depthWrite=!0}var g=!0==s.skinning?eT:eg.default;if(!(a instanceof g)){let e=new u.MeshBasicMaterial({color:0});a=new g(t,n,{visibleOnDiffuse:s.pipelineOptions.visibleOnDiffuse,visibleOnOcclusion:s.pipelineOptions.visibleOnOcclusion,visibleOnMirror:s.pipelineOptions.visibleOnMirror,occlusionMaterial:e,lightingMaterial:d,lightingOcclusionMaterial:e})}let _=a.geometry;return s.renderMode===eb.RENDER_MODES.TOON?a.geometry.groups=[{start:0,count:_.index.count,materialIndex:0},{start:0,count:_.index.count,materialIndex:1}]:a.geometry.groups=[],a}};var eO=e.i(23276),eR=e.i(62057);e.i(90242);let eI=`
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
uniform float opacity;
uniform float outlineThickness;

attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${U.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif


vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {
	float thickness = outlineThickness;
	const float ratio = 1.0; // TODO: support outline thickness ratio for each vert
	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );
// NOTE: subtract pos2 from pos because BackSide objectNormal is negati
	vec4 norm = normalize( pos - pos2 );

	vec4 final = pos + norm * thickness * pos.w * ratio;
	final.z += 0.01; 

	return final; 
}



void main() {

    vec3 position       =  getPosition();

    vec3 normal  	     = getNormal();

	vec4 mvPosition     = modelViewMatrix * vec4( position , 1.0 );

	gl_Position         = projectionMatrix * mvPosition;

    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  
	vec3 outlineNormal = - normal; // the outline material is always rendered with BackSi
	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( position, 1.0 ) );
	#include <fog_vertex>
}
`,ek=`

#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform vec3 outlineColor;
uniform float outlineAlpha;
uniform float opacity;

void main() {

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	
	// vec4 diffuseColor = outlineColor;
	// THERE SAM

	vec3 diffuse = outlineColor;

	vec4 diffuseColor = vec4( diffuse, opacity );

	gl_FragColor = diffuseColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}`;var ez=u;class eL extends ez.ShaderMaterial{constructor(e={}){null==e.defines&&(e.defines={}),e.defines.INSTANCE="";const t=e.uniforms={outlineThickness:{value:.0025},outlineColor:{value:new C.Color(0,0,0)},outlineAlpha:{value:1},opacity:{value:1}};e.uniforms=Object.assign(t,e.uniforms),e.uniforms=Object.assign(e.uniforms,C.UniformsLib.fog),e.uniforms=Object.assign(e.uniforms,C.UniformsLib.displacementmap),e.vertexShader=eI,e.fragmentShader=ek,e.plugins&&e.plugins.length&&(e.plugins=e.plugins),e.side=1,e.transparent=!0,super(e)}}let eU=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${U.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif


varying 	float vScanSize;

varying 	float nShiftPower;

#define rgb_shift_power 6.0

float rand(float n){return fract(sin(n) * 43758.5453123);}

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

#define max_flat 8.0

varying vec2 vPosUv;

varying float vWorldPosition;

uniform float timer;

varying vec2 vUv;`,eN=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition       =  position;

    vec3 position              =  getPosition();

    vec3 normal  	            = getNormal();

#endif 


`,eB=`
vec3 tempPosition  	=   (modelMatrix * vec4(transformed, 1.0)).xyz;

vPosUv 				= 	vec2( tempPosition.x + tempPosition.z, tempPosition.y );

vWorldPosition  	= 	distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);


float midZ 			=  -(modelViewMatrix * vec4(offset.xyz, 1.0)).z;


vScanSize 			= 	smoothstep( max_flat, max_flat - 0.001, midZ);

float mdlMidZ   	=   (modelMatrix * vec4(offset.xyz, 1.0)).z;

nShiftPower 		= 	mix( rgb_shift_power, 0.0, when_gt(0.95, rand( floor( mdlMidZ + timer * 10.0)) ));

vWorldPosition  = distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);

vUv = uv;`,eF=`
${V.default}


uniform float 		timer;

varying float 		nShiftPower;

varying float 		vScanSize;

uniform float 		texture_ratio;

varying vec2 vUv;

varying vec2 vPosUv;


#define GRID_SIZE 50.0

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

vec3 rgbShift(vec2 uv, sampler2D datMap){


	float timer = timer;

	float d1 = nShiftPower * 0.001;
	float d2 = nShiftPower * 0.002;

	vec2 q   = uv * texture_ratio;

	lowp vec3 col;	

	float x =  nShiftPower * sin(0.3*timer+q.y*21.0)*sin(0.7*timer+q.y*29.0)*sin(0.3+0.33*timer+q.y*31.0)*0.0017;

	col.r = texture2D(datMap,vec2(x + uv.x+ d1 ,uv.y+ d1)).x+0.05;
	col.g = texture2D(datMap,vec2(x + uv.x  ,uv.y- d2)).y+0.05;
	col.b = texture2D(datMap,vec2(x + uv.x- d2 ,uv.y    )).z+0.05;

	float nshiftQuater = nShiftPower * 0.75;
	
	col.r += 0.08*texture2D(datMap,nshiftQuater*vec2(x+0.025, -0.027)+ nShiftPower * vec2(uv.x+0.001,uv.y+0.001)).x;
	col.g += 0.05*texture2D(datMap,nshiftQuater*vec2(x-0.022, -0.02) + nShiftPower * vec2(uv.x+0.000,uv.y-0.002)).y;
	col.b += 0.08*texture2D(datMap,nshiftQuater*vec2(x-0.02, -0.018) + nShiftPower * vec2(uv.x-0.002,uv.y+0.000)).z;

		
	return col;
}

float scan(vec2 uv){

	vec2 q = uv * texture_ratio;

	float tt = 0.35+0.35*sin(3.5 * timer * 5.0 + vPosUv.y * GRID_SIZE );

	return  max(when_gt(tt, 0.1), 0.6);
}

vec3 grid(vec2 uv){

	float scanSize = vScanSize * GRID_SIZE;

	return when_gt(

		1.0-0.65*vec3(clamp((mod(vPosUv.x * scanSize , 2.0)-1.0)*2.0,0.0,1.0))

	, vec3(0.5));
	
}
`,eV=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,eH=`
if(nShiftPower > 0.0){

    gl_FragColor = vec4(rgbShift(vUv, map), 1.0);
}

gl_FragColor.rgb 	   *= scan(vUv);

#ifndef MIRROR 

    #ifndef NO_GRID

        gl_FragColor.rgb 		*= grid(vUv * texture_ratio);

    #endif

#endif


float a = min(gl_FragColor.r + gl_FragColor.g + gl_FragColor.b, 1.0);

if( a < 0.1 ) {
    discard;
}

`;var eW=e.i(68312),eG=c;class eY extends eW.default{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms.timer=x.default.timer,t.uniforms.texture_ratio=1,t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:eU,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:eN,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:eB},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:eF,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:eV,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:eH},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}class eX extends eG.default{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms.timer=x.default.timer,t.uniforms.texture_ratio=1,t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:eU,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:eN,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:eB},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:eF,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:eV,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:eH},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}let ej=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${U.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif

varying vec3 ghostvEye;
varying vec3 ghostVnormal;

 `,eq=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition       =  position;

    vec3 position              =  getPosition();

    vec3 normal  	            = getNormal();

#endif `,eQ=`
ghostvEye = ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz;

ghostVnormal = normalize( normalMatrix * normal );`,eJ=`
${V.default}

varying vec3 ghostVnormal;
varying vec3 ghostvEye;

uniform float rimPower;

uniform float minAlpha;`,eZ=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,eK=`
// gl_FragColor.rgb = mix(gl_FragColor.rgb , vec3(1.0), 0.5);

float rimPower = 1.0;

float f = rimPower * abs( dot( ghostVnormal, normalize( ghostvEye ) ) );
f =  ( 1. - smoothstep( 0.0, 1., f ) );

gl_FragColor.rgb += vec3( f * gl_FragColor.rgb);

gl_FragColor.a = max(f, minAlpha) * vOpacity;

// gl_FragColor.a = 0.15;


// varying vec3 ghostVnormal;
// varying vec3 ghostvEye;

      `;var e$=eW,e0=c;class e1 extends e$.default{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms=Object.assign({rimPower:{value:1},minAlpha:{value:.05}},t.uniforms),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:ej,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:eq,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:eQ},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:eJ,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:eZ,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:eK},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}class e2 extends e0.default{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),null==t.uniforms&&(t.uniforms={}),t.uniforms=Object.assign({rimPower:{value:1},minAlpha:{value:.05}},t.uniforms),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:ej,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:eq,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:eQ},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:eJ,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:eZ,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:eK},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),t.transparent=!0,t.shadowSide=2,t.side=2,t.fog=!0,super(t)}}var e3=e.i(55815),e4=e.i(21045);let e5=new d.default,e6=new class{get(e,t,i,s){return s.instance?this.assingModelInstance(e,t,i,s):this.assignModelDefault(e,t,i,s)}assingModelInstance(e,t,i,s){s.plugins=[...s.plugins||[]];let a=s.useTransparency;(!0==s.useTransparency||s.renderMode==eb.RENDER_MODES.ERROR||s.renderMode==eb.RENDER_MODES.GHOST)&&(a=!0),t.transparencySorting=a;var r,n=e;!0==a&&!1==s.plugins.includes(e5)&&s.plugins.push(e5);var o=s.useStandard?new eO.default({plugins:s.plugins}):new A.default((0,e4.withUnlitEmissive)({plugins:s.plugins},i));switch(o.copy(i),!s.useStandard&&(0,e4.applyUnlitEmissive)(o,i),s.renderMode){case eb.RENDER_MODES.SELECT:(r="MeshLambertMaterial"==i.type?new k.default({plugins:s.plugins}):new eO.default({plugins:s.plugins})).copy(i);var l=new eL(s);l.uniforms.outlineColor.value.setHex(65280),o=[r,l],r=[r,l];break;case eb.RENDER_MODES.TOON:(r=new Y(s)).copy(i),r.depthTest=!0,r.depthWrite=!0;var l=new eL(s);l.transparent=a,o=[r,l],r=[r,l];break;case eb.RENDER_MODES.GLITCH:(o=new eY(s)).copy(i),(r=new eX(s)).copy(i),o.transparent=a,r.transparent=a;break;case eb.RENDER_MODES.GHOST:case eb.RENDER_MODES.ERROR:let h={uniforms:{rimPower:{value:s.renderMode==eb.RENDER_MODES.ERROR?.5:1},minAlpha:{value:s.renderMode==eb.RENDER_MODES.ERROR?.2:.05}},plugins:s.plugins};(o=new e1(h)).copy(i),(r=new e2(h)).copy(i),s.renderMode==eb.RENDER_MODES.ERROR&&(o.color.setHex(0xff0000),r.color.setHex(0xff0000)),o.transparent=a,r.transparent=a,o.side=0,r.side=0;break;default:(r="MeshLambertMaterial"==i.type?new k.default({plugins:s.plugins}):new eO.default({plugins:s.plugins})).copy(i),s.envmapIntensity&&(r.envMapIntensity=s.envmapIntensity)}n instanceof e3.default?n.updateMaterials(o,{visibleOnDiffuse:s.pipelineOptions.visibleOnDiffuse,visibleOnOcclusion:s.pipelineOptions.visibleOnOcclusion,visibleOnMirror:s.pipelineOptions.visibleOnMirror,lightingMaterial:r,occlusionMaterial:o,lightingOcclusionMaterial:r}):(globalThis.ll=r,n=new e3.default(t,o,{type:"",visibleOnDiffuse:s.pipelineOptions.visibleOnDiffuse,visibleOnOcclusion:s.pipelineOptions.visibleOnOcclusion,visibleOnMirror:s.pipelineOptions.visibleOnMirror,lightingMaterial:r,occlusionMaterial:o,lightingOcclusionMaterial:r}));let d=n.geometry;switch(n.geometry.groups=[],s.renderMode){case eb.RENDER_MODES.TOON:case eb.RENDER_MODES.SELECT:n.geometry.groups=[{start:0,count:d.index.count,materialIndex:0},{start:0,count:d.index.count,materialIndex:1}]}return n.customDepthMaterial=new eR.default,n.customDepthMaterial.map=i.map,n.customDepthMaterial.alphaTest=i.alphaTest,n.castShadow=!0,n.receiveShadow=!0,!0==s.enableRealTimeShadow&&(n.layers.disableAll(),n.layers.set(g.CAMERA_LAYERS.DYNAMIC)),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n}assignModelDefault(e,t,i,s){var a,r=e,n=i;switch(!0==s.useTransparency&&(i.transparent=!0),s.renderMode){case eb.RENDER_MODES.GLITCH:(n=new f.GlitchBasic).copy(i),(a=new f.GlitchLambert).copy(i);break;case eb.RENDER_MODES.TOON:(a=new p.default(s)).copy(i),a.depthTest=!0,a.depthWrite=!0;var o=new m.default(s);n=[a,o],a=[a,o];break;case eb.RENDER_MODES.GHOST:case eb.RENDER_MODES.ERROR:let l={uniforms:{rimPower:{value:s.renderMode==eb.RENDER_MODES.ERROR?.5:1},minAlpha:{value:s.renderMode==eb.RENDER_MODES.ERROR?.2:.05}}};(n=new v.GhostBasic(l)).copy(i),(a=new v.GhostLambert(l)).copy(i),s.renderMode==eb.RENDER_MODES.ERROR&&(n.color.setHex(0xff0000),a.color.setHex(0xff0000)),n.transparent=!0,a.transparent=!0,n.side=0,a.side=0;break;default:a=i,s.envmapIntensity&&(a.envMapIntensity=s.envmapIntensity)}let h=new C.MeshBasicMaterial({side:2,color:0}),d=(r=new(r instanceof C.SkinnedMesh?eT:eg.default)(t,n,{type:"",visibleOnDiffuse:s.pipelineOptions.visibleOnDiffuse,visibleOnOcclusion:s.pipelineOptions.visibleOnOcclusion,visibleOnMirror:s.pipelineOptions.visibleOnMirror,occlusionMaterial:h,lightingMaterial:a,lightingOcclusionMaterial:h})).geometry;return r.geometry.groups=[],s.renderMode===eb.RENDER_MODES.TOON&&(r.geometry.groups=[{start:0,count:d.index.count,materialIndex:0},{start:0,count:d.index.count,materialIndex:1}]),r.castShadow=!0,r.receiveShadow=!0,!0==s.enableRealTimeShadow&&(r.layers.disableAll(),r.layers.set(g.CAMERA_LAYERS.DYNAMIC)),r}},e9={instance:!1,isVRM:!1,renderMode:"default",enableRealTimeShadow:!1,skinning:!1,plugins:[],pipelineOptions:{visibleOnOcclusion:!0,visibleOnMirror:!0,visibleOnDiffuse:!0},envmapIntensity:1,useTransparency:!0},e8=new class{getUniqueString(e={}){var t=Object.assign({},e9,e),i="";for(var s in t)i+=s+t[s];return i}get(e,t,i,s={}){var a,r=Object.assign({},e9,s);return(a=r.isVRM?eP.get(e,t,i,r):e6.get(e,t,i,r)).userData.pipelineOptions=r,a.userData.originalMaterial=i,a}update(e,t={}){var i=Object.assign({},e.userData.pipelineOptions,t);i.isVRM?eP.update(e,i):e6.update(e,i),newMesh.userData.pipelineOptions=i}};e.s(["default",0,e8],6204)},91267,e=>{"use strict";var t=e.i(67217),i=e.i(19972),s=e.i(25206);class a{constructor(e,t=12,i=!1,s=null){this.jobs=[],this.workerFactory=e,this.opts=s,this.size=t,this.jobID=0,this.activeJobs=0,this.pool=[],this.availableResolves=[],this.workerLength=0,this.debug=!1,i&&setTimeout(()=>{this.addDebug()},2e3)}createWorker(){let e=this.workerFactory();return null!=this.opts&&(null!=this.opts.wasmBinary||null!=this.opts.animation)&&e.postMessage({init:!0,animation:this.opts.animation,wasmBinary:this.opts.wasmBinary,fps:this.opts.fps}),e.busy=!1,e.activated=0,this.pool.push(e),e}addDebug(){var e=document.createElement("div");e.style.cssText=`
            width: 300px;
            opacity: 0.9;
            cursor: pointer;
            position: absolute;
            right: 0px;
            bottom: 0px;
            z-index: 1000;
            background: black;
            color: wheat;
            overflow: scroll;
            transform: scale(0.75, 0.75);
            transform-origin: 0% 100%;
        `,e.style.position="absolute",e.style.left="0px",e.style.bottom="0px",e.style.zIndex="1000",this.domElement=e,document.body.appendChild(this.domElement),this.postUpdate=this.updatedebug.bind(this),i.default.on(s.EngineEvents.POST_RENDER,this.postUpdate)}async queueJob(e,t,i,s,a,r){var n={msg:t,cb:i,ctx:s,end:!1,id:this.jobID++,abortcontroller:a};null!=n.abortcontroller&&(n.abortFunc=()=>{null!=n.abortcontroller&&(n.abortcontroller.removeEventListener("abort",n.abortFunc),n.abortFuncEvent=null),n.end=!0,n.cancelled=!0,null!=n.worker?n==n.worker.job&&(o.postMessage({abort:!0}),this.triggerNext(n.worker)):n.cb.call(n.ctx,{data:{error:!0,cancel:!0}})},n.abortcontroller.addEventListener("abort",n.abortFunc)),this.activeJobs++,this.jobs.push(n);var o=await this.waitForAnAvailableWorker();if(!0==n.end){this.activeJobs--,o.busy=!1,this.triggerNext(o);return}this.nextJob(n,o,r)}nextJob(e,t,i){var s=this;!async function(){t.activated++,t.datUrl=e.msg.url;var a=function(i){e.done=!0,e.cb&&(e.cb.call(e.ctx,i),s.triggerNext(t))};t.job=e,e.worker=t,t.func=a,t.addEventListener("message",a,!1);try{t.postMessage(e.msg,i)}catch(e){t.removeEventListener("message",a),s.triggerNext(t)}}()}triggerNext(e){e.func&&e.removeEventListener("message",e.func),setTimeout(()=>{e.job&&(this.activeJobs--,e.job.cb=null,e.job.end=!0,e.job=null),e.datUrl=null,e.busy=!1;var t=this.availableResolves.shift();t&&t(e)},t.WEBWORK_DELAY?t.WEBWORK_DELAY:16)}async newlyAvailableWorker(){return new Promise(e=>{this.availableResolves.push(e)})}async waitForAnAvailableWorker(){return new Promise(async(e,t)=>{let i=0;for(var s=null;i<this.pool.length;){let e=this.pool[i];!1==e.busy&&(s=e,i=this.pool.length),i++}null!=s?s.busy=!0:(s=this.pool.length<this.size?this.createWorker():await this.newlyAvailableWorker()).busy=!0,e(s)})}updatedebug(){let e=0,i="";for(i+="jobs "+this.activeJobs+" </br>",t.WEBWORK_DELAY&&(i+="delay "+t.WEBWORK_DELAY+" </br>");e<this.pool.length;){let t=this.pool[e];i+=e+" : busy "+t.busy+" </br>"+("url : "+t.datUrl)+" </br>",e++}this.domElement.innerHTML=i}}e.s(["default",()=>a])},21698,e=>{e.v("/opengeoworld/world/_next/static/media/baker.worker.ea9f815c.js")},24152,e=>{e.v(e.b(["static/chunks/9ccc52cdeb1aff99.js","static/chunks/259a2d99a353238c.js","static/chunks/a3d7e03190ee2299.js","static/chunks/fbc1d820f61a617c.js","static/chunks/120a67741312f78a.js","static/chunks/7b53e4edd657dd37.js","static/chunks/turbopack-46cd49c53bd5fd62.js"]))},13391,e=>{"use strict";var t=e.i(47465),i=e.i(12110);class s{getInstance(){return new s}constructor(){this.promiseList={},this.rawLoadings={},this._isLoading={}}loadObject(e){return new Promise((t,i)=>{let s=e.url;this.get_url_extension(s).toLowerCase(),e.force||s.startsWith("blob:"),null!=this[e.name]?t(this[e.name]):null==this[e.name]?this.loadOnce(e).then(e=>{t(e)},i):(console.error("Invalid gltf type ",e),i("Invalid gltf type "+s))})}async load(e){var i=await t.Subsystems.gltf.loadGLTF(e.url);return this.set(e.name,i),i}async loadOnce(e){if(null==this._isLoading[e.name]){this._isLoading[e.name]=!0;let t=await this.load(e);return delete this._isLoading[e.name],t}return null==this[e.name]?new Promise(t=>{null==this.promiseList[e.name]&&(this.promiseList[e.name]=[]),this.promiseList[e.name].push(t)}):Promise.resolve(this[e.name])}async getSingleInstance(e){var i;return null!=this.rawLoadings[e]&&await this.rawLoadings[e],null!=this["raw"+e]&&null!=this["raw"+e].rawBuffer?i=await t.Subsystems.gltf.parseGLTF(this["raw"+e].rawBuffer):null==this.rawLoadings[e]&&(this.rawLoadings[e]=new Promise(async(s,a)=>{s(i=await t.Subsystems.gltf.loadGLTF(e))}),await this.rawLoadings[e],this["raw"+e]=i),i.userData.vrmExpressionManager=null,i.userData.vrm.expressionManager=null,i}set(e,t){null==this[e]?this[e]=t:console.warn("gltf already set")}isLock(e){return null!=this._isLoading[e]}getLock(e){if(this.promiseList[e])return this.promiseList[e][0]}unlock(e){if(null!=this.promiseList[e]){let t=0;for(;t<this.promiseList[e].length;)this.promiseList[e][t](this[e]),t++;this.promiseList[e]=null,delete this.promiseList[e]}}isValid(e){let t=this.get_url_extension(e).toLowerCase();return"glb"==t||"vrm"==t}get_url_extension(e){let t=e.split("."),i=t.pop();return"undefined"===i&&(i=t.pop()),i}get(e){if(null!=this[e])return this[e];console.error(e,"does not exists")}freeRessource(e){null!=this[e]&&((0,i.disposeThreeResources)(this[e].scene),this[e].scene.traverse(function(e){e.isMesh&&null!=e.dispose&&e.dispose()}),this[e]=null)}freeAllRessources(){for(let e in this)if(Object.hasOwnProperty.call(this,e)){let t=this[e];null!=t&&null!=t.scene&&((0,i.disposeThreeResources)(t.scene),t.scene.traverse(function(e){e.isMesh&&null!=e.dispose&&e.dispose()}))}}}let a=new s;e.s(["default",0,a])},30808,69988,89824,e=>{"use strict";var t=e.i(19972),i=e.i(25206),s=e.i(93483),a=e.i(67217),r=e.i(24114),n=e.i(19352),o=e.i(41671),l=e.i(90587),h=e.i(70584),d=e.i(58532),u=e.i(67537);let c=new r.ObjectLoader().parse(u.default),p=function(e,t,i,s=!1){let a=r.AnimationClip.parse(i),n=[],o=new r.Quaternion,l=new r.Quaternion,h=new r.Quaternion,u=new r.Vector3,p=c.getObjectByName("mixamorigHips").getWorldPosition(u).y,m=Math.abs(t.humanoid?.getNormalizedBoneNode("hips").getWorldPosition(u).y-t.scene.getWorldPosition(u).y)/p;return a.tracks.forEach(e=>{let i=e.name.split("."),a=i[0],u=d.default[a],c=t.humanoid?.getNormalizedBoneNode(u)?.name;if(null!=c){let a=i[1];if(e instanceof r.QuaternionKeyframeTrack){if(s)for(let t=0;t<e.values.length;t+=4){let i=e.values.slice(t,t+4);h.fromArray(i),h.premultiply(l).multiply(o),h.toArray(i),i.forEach((i,s)=>{e.values[s+t]=i})}n.push(new r.QuaternionKeyframeTrack(`${c}.${a}`,e.times,e.values.map((e,i)=>t.meta?.metaVersion==="0"&&i%2==0?-e:e)))}else if(e instanceof r.VectorKeyframeTrack){let i=e.values.map((e,i)=>(t.meta?.metaVersion==="0"&&i%3!=1?-e:e)*m);n.push(new r.VectorKeyframeTrack(`${c}.${a}`,e.times,i))}}}),new r.AnimationClip("vrmAnimation",a.duration,n)};var m=new r.Vector3,f=new r.Euler,v=new r.Vector3;class g{constructor(){this.packer=new h.default(4096,2048),this.packer.init(4096,2048)}setAnimationJson(e){this.jsonAnimation=e}prepare(e){let t=this.prepareAnimations(e),{mergedSkeleton:i,boneMap:s}=this.updateSkeleton(e.scene);return e.springBoneManager=null,e.update(0),e.scene.position.copy(e.scene.position),this.bakeAll(e,t,i,s)}updateSkeleton(e,t=null){let i=[],s=[];e.traverse(e=>{"SkinnedMesh"==e.type&&(i.push(e.skeleton),s.push(e))});let{skeleton:a,boneMap:r}=this.mergeSkeletons(i);return s.forEach(e=>{this.updateSkinIndices(e.geometry,e.skeleton,null!=t?t:r)}),{mergedSkeleton:a,boneMap:r}}prepareAnimations(e){let t=!1;m.copy(e.scene.position),f.copy(e.scene.rotation),v.copy(e.scene.scale),e.scene.position.set(0,0,0),e.scene.rotation.set(0,0,0),e.scene.scale.set(1,1,1),e.scene.traverse(e=>{"SkinnedMesh"==e.type&&(t=!0)});var i=[];if(t)for(let t=0;t<this.jsonAnimation.length;t++){let s=this.jsonAnimation[t],a=p(e.scene,e,s.clip);a.name=s.name,a.loop=!0==s.emote.loop,a.emote=s.emote,i.push(a)}return e.scene.position.copy(m),e.scene.rotation.copy(f),e.scene.scale.copy(v),i}mergeSkeletons(e){let t=[],i=new Map,s=[];return e.forEach(e=>{let a=0;for(;a<e.bones.length;){let r=e.bones[a];i.has(r.name)||(i.set(r.name,t.length),s[t.length]=e.boneInverses[a].clone(),t.push(r)),a++}}),{skeleton:new r.Skeleton(t,s),boneMap:i}}updateSkinIndices(e,t,i){let s=e.attributes.skinIndex.array;for(let e=0;e<s.length;e++){let a=t.bones[s[e]]?.name;null!=a&&(s[e]=i.get(a))}}}var _=e.i(6204),y=e.i(91267);let x=new class{prepare(t,i){if(null==this.wPool){let t=n.default.animations;this.wPool=new y.default(()=>new Worker(e.r(24152)),a.IS_MOBILE?4:8,!1,{animation:t,fps:a.FPS_BAKING})}return new Promise((e,s)=>{this.wPool.queueJob("./baker.worker.js",{url:t,rawBuffer:i.rawBuffer,animation:n.default.animations},a=>{!0==a.data.error&&s("not found "+t);let n=a.data.data;i.rawBuffer=a.data.rawBuffer,n.texture=new r.DataTexture(n.texture.source.data.data,n.texture.source.data.width,n.texture.source.data.height,r.RGBAFormat,r.HalfFloatType),n.texture.needsUpdate=!0,e(n)},this,null,[i.rawBuffer])})}};var A=e.i(35884);let b=new class{async build(e,t){if(e.userData?.vrm,this.setLocalScale(e),a.WEB_WORKER_SUPPORT){null==this.webworkerBaker&&(this.webworkerBaker=x);let i=await this.webworkerBaker.prepare(t,e);e.userData.vrm.globalMeta=i,null==this.bakerAbstract&&(this.bakerAbstract=new g),this.bakerAbstract.updateSkeleton(e.scene,i.boneMap)}return e.userData.name=t,e}setLocalScale(e){let{baseScaleRatio:t,vrmBBox:i}=(0,A.computeVrmBBox)(e.scene);e.userData.vrm.baseScaleRatio=t,e.userData.vrm.vbbox=i}},S=new r.Vector3,M=[2,10,50,200,a.MAX_INSTANCES+3],w=new class{setGLTFManager(e){this.gltfManager=e}setVRMFactory(e){this.vrmfactory=e}async get(e,t,i={}){var s;let h=await b.build(e,t),d=h.userData.name;try{s=h.userData.vrm}catch(e){}let u=i?.plugins??[],c=i?.renderMode??"default",p=new r.Object3D;p.name=d+i.pluginString;let m=0,f=null,v=h.userData.vrm.globalMeta,g=this.computeBoundingSphere(s.scene);a.FBO_DEBUG&&l.default.attach(v.texture,"global meta"+Math.random()),s.scene.traverse(e=>{if("SkinnedMesh"==e.type){var t;let i=e.scale.clone();if(e.getWorldScale(i),e.getWorldPosition(S),e.name.toLowerCase().includes("_pfp")||e.material.name.toLowerCase().includes("_pfp"))f=t={geometry:e.geometry,materialOptions:{atlas:!0,base:e,animationTexture:v.texture,metadata:v.metadata,scale:i,additionalMetas:v.additionalMeta,plugins:u,isVRM:!0,renderMode:c,isPFP:!0,instance:!0},vrmName:d,boundingSphere:g};else{let s={boundingSphere:g,base:e,animationTexture:v.texture,metadata:v.metadata,scale:i,additionalMetas:v.additionalMeta,plugins:u,instance:!0,isVRM:!0,renderMode:c};(t=_.default.get(e,new o.default(e.geometry,{transparencySorting:!0,boundingSphere:g,vrmName:d,vrmScale:!0,rotationY:!0,useSkin:!0,animations:!0,max:M[0],sorting:!1,useNormal:!0,opacity:!0,copyBuffer:m>0?p.children[0].geometry:null,scale:!0}),e.material,s)).position.copy(S),p.add(t)}t.name=e.name,t.gltf=h,t.bakeMeta=v,m++}}),null!=f&&(p.pfpOptions=f);let y=0,x=[];for(;y<p.children.length;)x.push(p.children[y].bakeMeta.ids),y++;return p.metaIds=x,p.animationsVersion=n.default.version,p}getVRMAtlasMesh(e,t,i){let s=new o.default(e.geometry,{boundingSphere:e.boundingSphere,transparencySorting:!0,vrmScale:!0,useNormal:!0,animations:!0,scale:!0,textureID:i,atlas:!0,useSkin:!0,vrmName:e.vrmName,rotationY:!0,max:16,sorting:!1,opacity:!0});var a=e.materialOptions.base.material;null==a.map&&((a=a.clone()).map=t);let r=_.default.get(e.materialOptions.base,s,a,e.materialOptions);return r.isPFP=!0,r.name=e.vrmName,r.matrixWorldAutoUpdate=!1,r}getHigh(e,t={}){let i=e.userData.vrm;this.replaceMeshes(i.scene,t),i.scene.isHighQuality=!0,i.scene.name=e.userData.VRM,i.scene.vrm=i;let s=this.computeBoundingSphere(i.scene);i.scene.boundingSphere=s;let a=new r.AnimationMixer(i.scene);return i.scene.mixer=a,this.setupPossibleActions(i,a),e}setupPossibleActions(e,t){if(null!=e.scene.possibleClips){t.stopAllAction();let a=0;for(;a<e.scene.possibleClips.length;)t.uncacheClip(e.scene.possibleClips[a]),a++;for(var i in e.scene.possibleActions){var s=e.scene.possibleActions[i];s.stop(),s.reset(),t.uncacheAction(s)}e.update(0)}let a=new g;a.setAnimationJson(n.default.animations);let o=a.prepareAnimations(e);e.scene.possibleClips=o;let l={},h=0;for(;h<o.length;)l[o[h].name]=t.clipAction(o[h]),!1==o[h].loop&&(l[o[h].name].setLoop(r.LoopOnce),l[o[h].name].clampWhenFinished=!0),h++;e.scene.possibleActions=l,e.scene.animationsVersion=n.default.version}async setupGPUPossibleActions(e,t){let i=e.originalURL,s=e.name,a=await this.gltfManager.load({url:i,name:s}),r=await this.get(a,i,t);for(;e.children.length>0;)e.remove(e.children[e.children.length-1]);for(;r.children.length>0;)e.add(r.children[0]);e.metaIds=r.metaIds,e.animationsVersion=n.default.version}replaceMeshes(e,t){let i=t.plugins??[],s=t.renderMode??"default",r=[];var n={},o=[];e.traverse(e=>{e.isMesh&&o.push(e)});let l=0;for(;l<o.length;){var h=o[l];if(h.isMesh){if(void 0!==h.skeleton){var d,u=_.default.get(h,h.geometry.clone(),h.material,{skinning:!0,isVRM:!0,renderMode:s,plugins:i,instance:!1,pipelineOptions:{visibleOnOcclusion:!0,visibleOnMirror:!0}});null!=n[h.skeleton.uuid]?d=n[h.skeleton.uuid]:(d=h.skeleton.clone(),n[h.skeleton.uuid]=d),u.skeleton=d,u.bindMatrix.copy(h.bindMatrix),u.bindMatrixInverse.copy(h.bindMatrixInverse)}else var u=_.default.get(h,h.geometry.clone(),h.material,{skinning:!1,isVRM:!0,renderMode:s,plugins:i,instance:!1,pipelineOptions:{visibleOnOcclusion:!0,visibleOnMirror:!0}});for(u.position.copy(h.position),u.rotation.copy(h.rotation),u.scale.copy(h.scale),u.name=h.name,u.receiveShadow=!0,u.castShadow=!0,u.layers.disableAll(),u.layers.enable(a.CAMERA_LAYERS.DYNAMIC),r.push({new:u,old:h});h.children.length>0;)u.add(h.children[0]);h.parent.add(u),h.parent.remove(h)}l++}}computeBoundingSphere(e){let t=new r.Sphere;return e.traverse(e=>{e.geometry&&(e.geometry.computeBoundingSphere(),t.union(e.geometry.boundingSphere))}),t}};e.i(43076);var E=e.i(32845),T=r;class D{}let C=new T.Vector3,P=new T.Vector3;class O extends D{get type(){return"capsule"}constructor(e){var t,i,s;super(),this.offset=null!=(t=null==e?void 0:e.offset)?t:new T.Vector3(0,0,0),this.tail=null!=(i=null==e?void 0:e.tail)?i:new T.Vector3(0,0,0),this.radius=null!=(s=null==e?void 0:e.radius)?s:0}calculateCollision(e,t,i,s){C.copy(this.offset).applyMatrix4(e),P.copy(this.tail).applyMatrix4(e),P.sub(C);let a=P.lengthSq();s.copy(t).sub(C);let r=P.dot(s);r<=0||(a<=r||P.multiplyScalar(r/a),s.sub(P));let n=i+this.radius,o=s.length()-n;return s.normalize(),o}}class R extends D{get type(){return"sphere"}constructor(e){var t,i;super(),this.offset=null!=(t=null==e?void 0:e.offset)?t:new T.Vector3(0,0,0),this.radius=null!=(i=null==e?void 0:e.radius)?i:0}calculateCollision(e,t,i,s){s.copy(this.offset).applyMatrix4(e),s.negate().add(t);let a=i+this.radius,r=s.length()-a;return s.normalize(),r}}let I=new T.Vector3;class k extends T.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T.Vector3,this._currentTail=new T.Vector3,this._shape=e,this._attrPos=new T.BufferAttribute(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new T.BufferAttribute(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0);let i=I.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(i)>1e-10&&(this._currentTail.copy(i),e=!0),e&&this._buildPosition()}_buildPosition(){I.copy(this._currentTail).sub(this._currentOffset);let e=I.length()/this._currentRadius;for(let t=0;t<=16;t++){let i=t/16*Math.PI;this._attrPos.setXYZ(t,-Math.sin(i),-Math.cos(i),0),this._attrPos.setXYZ(17+t,e+Math.sin(i),Math.cos(i),0),this._attrPos.setXYZ(34+t,-Math.sin(i),0,-Math.cos(i)),this._attrPos.setXYZ(51+t,e+Math.sin(i),0,Math.cos(i))}for(let t=0;t<32;t++){let i=t/16*Math.PI;this._attrPos.setXYZ(68+t,0,Math.sin(i),Math.cos(i)),this._attrPos.setXYZ(100+t,e,Math.sin(i),Math.cos(i))}let t=Math.atan2(I.y,Math.sqrt(I.x*I.x+I.z*I.z)),i=-Math.atan2(I.z,I.x);this.rotateZ(t),this.rotateY(i),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<34;e++){let t=(e+1)%34;this._attrIndex.setXY(2*e,e,t),this._attrIndex.setXY(68+2*e,34+e,34+t)}for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(136+2*e,68+e,68+t),this._attrIndex.setXY(200+2*e,100+e,100+t)}this._attrIndex.needsUpdate=!0}}class z extends T.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new T.Vector3,this._shape=e,this._attrPos=new T.BufferAttribute(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new T.BufferAttribute(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(2*e,e,t),this._attrIndex.setXY(64+2*e,32+e,32+t),this._attrIndex.setXY(128+2*e,64+e,64+t)}this._attrIndex.needsUpdate=!0}}let L=new T.Vector3;class U extends T.Group{constructor(e){if(super(),this.matrixAutoUpdate=!1,this.collider=e,this.collider.shape instanceof R)this._geometry=new z(this.collider.shape);else if(this.collider.shape instanceof O)this._geometry=new k(this.collider.shape);else throw Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");const t=new T.LineBasicMaterial({color:0xff00ff,depthTest:!1,depthWrite:!1});this._line=new T.LineSegments(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=L.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}}class N extends T.BufferGeometry{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new T.Vector3,this._springBone=e,this._attrPos=new T.BufferAttribute(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new T.BufferAttribute(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(2*e,e,t),this._attrIndex.setXY(64+2*e,32+e,32+t),this._attrIndex.setXY(128+2*e,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}}let B=new T.Vector3;class F extends T.Group{constructor(e){super(),this.matrixAutoUpdate=!1,this.springBone=e,this._geometry=new N(this.springBone);const t=new T.LineBasicMaterial({color:0xffff00,depthTest:!1,depthWrite:!1});this._line=new T.LineSegments(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=B.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}}class V extends T.Object3D{constructor(e){super(),this.shape=e}}let H=new T.Matrix4;function W(e){return e.invert?e.invert():e.getInverse(H.copy(e)),e}class G{get inverse(){return this._shouldUpdateInverse&&(this._inverseCache.copy(this.matrix),W(this._inverseCache),this._shouldUpdateInverse=!1),this._inverseCache}constructor(e){this._inverseCache=new T.Matrix4,this._shouldUpdateInverse=!0,this.matrix=e,this._originalElements=e.elements,e.elements=new Proxy(e.elements,{set:(e,t,i)=>(this._shouldUpdateInverse=!0,e[t]=i,!0)})}revert(){this.matrix.elements=this._originalElements}}let Y=new T.Matrix4,X=new T.Vector3,j=new T.Vector3,q=new T.Vector3,Q=new T.Vector3,J=new T.Vector3,Z=new T.Vector3,K=new T.Quaternion,$=new T.Matrix4,ee=new T.Matrix4;class et{get center(){return this._center}set center(e){var t;(null==(t=this._center)?void 0:t.userData.inverseCacheProxy)&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=e,this._center&&!this._center.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy=new G(this._center.matrixWorld))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:Y}constructor(e,t,i={},s=[]){var a,r,n,o,l,h;this._currentTail=new T.Vector3,this._prevTail=new T.Vector3,this._boneAxis=new T.Vector3,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new T.Matrix4,this._initialLocalRotation=new T.Quaternion,this._initialLocalChildPosition=new T.Vector3,this.bone=e,this.bone.matrixAutoUpdate=!1,this.child=t,this.settings={hitRadius:null!=(a=i.hitRadius)?a:0,stiffness:null!=(r=i.stiffness)?r:1,gravityPower:null!=(n=i.gravityPower)?n:0,gravityDir:null!=(l=null==(o=i.gravityDir)?void 0:o.clone())?l:new T.Vector3(0,-1,0),dragForce:null!=(h=i.dragForce)?h:.4},this.colliderGroups=s}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let e=this._getMatrixWorldToCenter($);this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let e=this._getMatrixWorldToCenter($);this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail)}update(e){if(e<=0)return;this._calcWorldSpaceBoneLength(),Q.setFromMatrixPosition(this.bone.matrixWorld);let t=this._getMatrixWorldToCenter($);J.copy(Q).applyMatrix4(t);let i=K.setFromRotationMatrix(t),s=ee.copy(t).multiply(this._parentMatrixWorld),a=j.copy(this._boneAxis).applyMatrix4(this._initialLocalMatrix).applyMatrix4(s).sub(J).normalize(),r=q.copy(this.settings.gravityDir).applyQuaternion(i).normalize(),n=this._getMatrixCenterToWorld($);Z.copy(this._currentTail).add(X.copy(this._currentTail).sub(this._prevTail).multiplyScalar(1-this.settings.dragForce)).add(X.copy(a).multiplyScalar(this.settings.stiffness*e)).add(X.copy(r).multiplyScalar(this.settings.gravityPower*e)).applyMatrix4(n),Z.sub(Q).normalize().multiplyScalar(this._worldSpaceBoneLength).add(Q),this._collision(Z),t=this._getMatrixWorldToCenter($),this._prevTail.copy(this._currentTail),this._currentTail.copy(X.copy(Z).applyMatrix4(t));let o=W($.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix)),l=K.setFromUnitVectors(this._boneAxis,X.copy(Z).applyMatrix4(o).normalize());this.bone.quaternion.copy(this._initialLocalRotation).multiply(l),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(e){this.colliderGroups.forEach(t=>{t.colliders.forEach(t=>{let i=t.shape.calculateCollision(t.matrixWorld,e,this.settings.hitRadius,X);i<0&&(e.add(X.multiplyScalar(-i)),e.sub(Q).normalize().multiplyScalar(this._worldSpaceBoneLength).add(Q))})})}_calcWorldSpaceBoneLength(){X.setFromMatrixPosition(this.bone.matrixWorld),this.child?j.setFromMatrixPosition(this.child.matrixWorld):(j.copy(this._initialLocalChildPosition),j.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=X.sub(j).length()}_getMatrixCenterToWorld(e){return this._center?e.copy(this._center.matrixWorld):e.identity(),e}_getMatrixWorldToCenter(e){return this._center?e.copy(this._center.userData.inverseCacheProxy.inverse):e.identity(),e}}function ei(e,t,i,s){return new(i||(i=Promise))(function(a,r){function n(e){try{l(s.next(e))}catch(e){r(e)}}function o(e){try{l(s.throw(e))}catch(e){r(e)}}function l(e){var t;e.done?a(e.value):((t=e.value)instanceof i?t:new i(function(e){e(t)})).then(n,o)}l((s=s.apply(e,t||[])).next())})}"function"==typeof SuppressedError&&SuppressedError;class es{constructor(){this._joints=new Set,this._objectSpringBonesMap=new Map}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let e=new Set;return this._joints.forEach(t=>{t.colliderGroups.forEach(t=>{e.add(t)})}),Array.from(e)}get colliders(){let e=new Set;return this.colliderGroups.forEach(t=>{t.colliders.forEach(t=>{e.add(t)})}),Array.from(e)}addJoint(e){this._joints.add(e);let t=this._objectSpringBonesMap.get(e.bone);null==t&&(t=new Set,this._objectSpringBonesMap.set(e.bone,t)),t.add(e)}addSpringBone(e){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(e)}deleteJoint(e){this._joints.delete(e),this._objectSpringBonesMap.get(e.bone).delete(e)}deleteSpringBone(e){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(e)}setInitState(){let e=new Set,t=new Set,i=new Set;for(let s of this._joints)this._processSpringBone(s,e,t,i,e=>e.setInitState())}reset(){let e=new Set,t=new Set,i=new Set;for(let s of this._joints)this._processSpringBone(s,e,t,i,e=>e.reset())}update(e){let t=new Set,i=new Set,s=new Set;for(let a of this._joints)this._processSpringBone(a,t,i,s,t=>t.update(e)),function e(t,i){t.children.forEach(t=>{i(t)||e(t,i)})}(a.bone,e=>{var t,i;return(null!=(i=null==(t=this._objectSpringBonesMap.get(e))?void 0:t.size)?i:0)>0||(e.updateWorldMatrix(!1,!1),!1)})}_processSpringBone(e,t,i,s,a){if(!i.has(e)){if(t.has(e))throw Error("VRMSpringBoneManager: Circular dependency detected while updating springbones");for(let r of(t.add(e),this._getDependencies(e)))!function(e,t){let i=[],s=e;for(;null!==s;)i.unshift(s),s=s.parent;i.forEach(e=>{t(e)})}(r,e=>{let r=this._objectSpringBonesMap.get(e);if(r)for(let e of r)this._processSpringBone(e,t,i,s,a);else s.has(e)||(e.updateWorldMatrix(!1,!1),s.add(e))});e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),a(e),s.add(e.bone),i.add(e)}}_getDependencies(e){let t=new Set,i=e.bone.parent;return i&&t.add(i),e.colliderGroups.forEach(e=>{e.colliders.forEach(e=>{t.add(e)})}),t}}let ea=new Set(["1.0","1.0-beta"]);class er{get name(){return er.EXTENSION_NAME}constructor(e,t){this.parser=e,this.jointHelperRoot=null==t?void 0:t.jointHelperRoot,this.colliderHelperRoot=null==t?void 0:t.colliderHelperRoot}afterRoot(e){return ei(this,void 0,void 0,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return ei(this,void 0,void 0,function*(){let t=yield this._v1Import(e);if(null!=t)return t;let i=yield this._v0Import(e);return null!=i?i:null})}_v1Import(e){var t,i,s,a,r;return ei(this,void 0,void 0,function*(){let n=e.parser.json;if((null==(t=n.extensionsUsed)?void 0:t.indexOf(er.EXTENSION_NAME))===-1)return null;let o=new es,l=yield e.parser.getDependencies("node"),h=null==(i=n.extensions)?void 0:i[er.EXTENSION_NAME];if(!h)return null;let d=h.specVersion;if(!ea.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${er.EXTENSION_NAME} specVersion "${d}"`),null;let u=null==(s=h.colliders)?void 0:s.map((e,t)=>{var i,s,a,r,n;let o=l[e.node],h=e.shape;if(h.sphere)return this._importSphereCollider(o,{offset:new T.Vector3().fromArray(null!=(i=h.sphere.offset)?i:[0,0,0]),radius:null!=(s=h.sphere.radius)?s:0});if(h.capsule)return this._importCapsuleCollider(o,{offset:new T.Vector3().fromArray(null!=(a=h.capsule.offset)?a:[0,0,0]),radius:null!=(r=h.capsule.radius)?r:0,tail:new T.Vector3().fromArray(null!=(n=h.capsule.tail)?n:[0,0,0])});throw Error(`VRMSpringBoneLoaderPlugin: The collider #${t} has no valid shape`)}),c=null==(a=h.colliderGroups)?void 0:a.map((e,t)=>{var i;return{colliders:(null!=(i=e.colliders)?i:[]).map(e=>{let i=null==u?void 0:u[e];if(null==i)throw Error(`VRMSpringBoneLoaderPlugin: The colliderGroup #${t} attempted to use a collider #${e} but not found`);return i}),name:e.name}});return null==(r=h.springs)||r.forEach((e,t)=>{var i;let s,a=e.joints,r=null==(i=e.colliderGroups)?void 0:i.map(e=>{let i=null==c?void 0:c[e];if(null==i)throw Error(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to use a colliderGroup ${e} but not found`);return i}),n=null!=e.center?l[e.center]:void 0;a.forEach(e=>{if(s){let t=l[s.node],i=l[e.node],a={hitRadius:s.hitRadius,dragForce:s.dragForce,gravityPower:s.gravityPower,stiffness:s.stiffness,gravityDir:null!=s.gravityDir?new T.Vector3().fromArray(s.gravityDir):void 0},h=this._importJoint(t,i,a,r);n&&(h.center=n),o.addJoint(h)}s=e})}),o.setInitState(),o})}_v0Import(e){var t,i,s;return ei(this,void 0,void 0,function*(){let a=e.parser.json;if((null==(t=a.extensionsUsed)?void 0:t.indexOf("VRM"))===-1)return null;let r=null==(i=a.extensions)?void 0:i.VRM,n=null==r?void 0:r.secondaryAnimation;if(!n)return null;let o=null==n?void 0:n.boneGroups;if(!o)return null;let l=new es,h=yield e.parser.getDependencies("node"),d=null==(s=n.colliderGroups)?void 0:s.map(e=>{var t;let i=h[e.node];return{colliders:(null!=(t=e.colliders)?t:[]).map((e,t)=>{var s,a,r;let n=new T.Vector3(0,0,0);return e.offset&&n.set(null!=(s=e.offset.x)?s:0,null!=(a=e.offset.y)?a:0,e.offset.z?-e.offset.z:0),this._importSphereCollider(i,{offset:n,radius:null!=(r=e.radius)?r:0})})}});return null==o||o.forEach((e,t)=>{let i=e.bones;i&&i.forEach(i=>{var s,a,r,n;let o=h[i],u=new T.Vector3;e.gravityDir?u.set(null!=(s=e.gravityDir.x)?s:0,null!=(a=e.gravityDir.y)?a:0,null!=(r=e.gravityDir.z)?r:0):u.set(0,-1,0);let c=null!=e.center?h[e.center]:void 0,p={hitRadius:e.hitRadius,dragForce:e.dragForce,gravityPower:e.gravityPower,stiffness:e.stiffiness,gravityDir:u},m=null==(n=e.colliderGroups)?void 0:n.map(e=>{let i=null==d?void 0:d[e];if(null==i)throw Error(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to use a colliderGroup ${e} but not found`);return i});o.traverse(e=>{var t;let i=null!=(t=e.children[0])?t:null,s=this._importJoint(e,i,p,m);c&&(s.center=c),l.addJoint(s)})})}),e.scene.updateMatrixWorld(),l.setInitState(),l})}_importJoint(e,t,i,s){let a=new et(e,t,i,s);if(this.jointHelperRoot){let e=new F(a);this.jointHelperRoot.add(e),e.renderOrder=this.jointHelperRoot.renderOrder}return a}_importSphereCollider(e,t){let{offset:i,radius:s}=t,a=new V(new R({offset:i,radius:s}));if(e.add(a),this.colliderHelperRoot){let e=new U(a);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return a}_importCapsuleCollider(e,t){let{offset:i,radius:s,tail:a}=t,r=new V(new O({offset:i,radius:s,tail:a}));if(e.add(r),this.colliderHelperRoot){let e=new U(r);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return r}}er.EXTENSION_NAME="VRMC_springBone";let en=new r.Vector3,eo=new r.Vector3,el=new r.Vector3,eh=new r.Box3;class ed{constructor(e,t={}){this.data=t.data,this.factory=t.factory,this.isLOD=!1,this.plugins=t.pluginString,this.main=!0==this.data.main,this.ignoreLOD=!0==this.data.ignoreLOD||this.main,this.main&&(globalThis.mainWrapper=this),this.textureIndex=-1,this.runThresholdCount=0,this.runThresholdCountMax=.5,this.picture=t.picture,this._url=null,this.url=this.picture?.url,this._atlas={x:1,y:1,z:0,w:0},this.usePFPs=null,this.headPosition=new r.Vector3,this.originalHeadPosition=new r.Vector3,this.originalHipPosition=new r.Vector3,this.originalSpinePosition=new r.Vector3,this.hipPosition=new r.Vector3,this.legPosition=new r.Vector3,this.spinePosition=new r.Vector3,this.isCpuAnimation=!0==e.isCpuAnimation,this.highQualityMeshes=null,this.firstFrame=!0,this.actionConfirmation=0,this._position=new r.Vector3,this._opacity=1,this._rotation=0,this._color=null,this._visible=!0,this.floorVelocity=0,this.lastFloorVelocityPosition=new r.Vector3,this.smoothedFloorVelocity=0,this.currentAnimationIndex=0,this.currentAction=null,this.lastAction=null,this.onFloor=!0,this.isJumping=!1,this.currentEmote=null,this.emoteResolve=null,this.isSitting=!1,this.outOfFloorAttempt=-1,this.now=Date.now(),this._animations=[0,0,0,0],this._scale=new r.Vector3(1,1,1),this.baseScaleRatio=1,this.updateVRM(e,!0),this.prevScaleVal=null,this.data.animation&&this.setAnimation(this.data.animation),this.data.scale&&this.setScale(this.data.scale.x),this.data.position&&(this.position=this.data.position),this.activeAnimations={}}updateVRM(e,t=!1){this.isCpuAnimation&&this.vrm&&(this.vrm.visible=!1,this.highQualityMeshes&&this.highQualityMeshes.mixer&&this.highQualityMeshes.mixer.stopAllAction());try{this.vrmName=e.name}catch(e){}if(this.gltf=e,this.usePFPs=e.pfpOptions,this.isCpuAnimation=!0==e.isCpuAnimation,this.highQualityMeshes=null,this.isCpuAnimation){if(this.vrm=e.scene,this.highQualityMeshes=e.scene,this.vrm.visible=this.visible,null!=this.currentAction){let e=this.currentAction;this.currentAction=null,this.setCurrentAction(e,!0)}this.isVersion0="0"==e.userData.vrm.meta.metaVersion,this.baseScaleRatio=this.gltf.userData.vrm.baseScaleRatio,this.vrmBBox=this.gltf.userData.vrm.vbbox,this.vrmSize=this.gltf.userData.vrm.vbbox.getSize(new r.Vector3),e.userData.vrm.humanoid?.getNormalizedBoneNode("hips").getWorldPosition(eo),e.userData.vrm.humanoid?.getNormalizedBoneNode("spine").getWorldPosition(el),this.hipPosition.copy(eo),this.spinePosition.copy(el),eh.setFromObject(this.gltf.scene)}else{this.vrm=[],this.metaIds=[],null==e.animationsVersion&&(e.animationsVersion=n.default.version);let t=0;for(;t<e.children.length;){let i=e.children[t];this.vrm.push(i.gltf.userData),this.metaIds.push(i.bakeMeta.ids),this.hipPosition.copy(i.bakeMeta.extras.SITTING.hipsPosition),this.spinePosition.copy(i.bakeMeta.extras.SITTING.spinePosition),t++}this.isVersion0="0"==this.vrm[0].vrmMeta.metaVersion,this.baseScaleRatio=this.vrm[0].vrm.baseScaleRatio,this.vrmBBox=this.vrm[0].vrm.vbbox,this.vrmSize=this.vrm[0].vrm.vbbox.getSize(new r.Vector3),eh.setFromObject(e)}this.headPosition.set(1.1,eh.max.y-eh.min.y,1.1),this.originalHeadPosition.copy(this.headPosition),this.originalHipPosition.copy(this.hipPosition),this.originalSpinePosition.copy(this.spinePosition),this.headPosition.y*=this._scale.y*this.baseScaleRatio,!1==this.isLOD&&(this.nonLODVRMSize=this.vrmSize),t?this.setScale(this.baseScaleRatio):null!=this.prevScaleVal&&this.setScale(this.prevScaleVal,!0)}setScale(e,t=!1){if(this.prevScaleVal==e&&!1==t)return;var i=1;!0==this.isLOD?i=this.nonLODVRMSize.y/this.vrmSize.y:this.prevScaleVal=e;let s=e*i*this.baseScaleRatio;if(this._scale.set(s,s,s),this.headPosition.copy(this.originalHeadPosition),this.hipPosition.copy(this.originalHipPosition),this.spinePosition.copy(this.originalSpinePosition),this.vrmScale=this._scale.x,this.absoluteScale=e*i,this.headPosition.y*=this.vrmScale,this.spinePosition.y*=this.vrmScale,this.hipPosition.y*=this.vrmScale,this.isCpuAnimation){let e=this.vrmScale;if(this.hipPosition.copy(this.originalHipPosition),this.spinePosition.copy(this.originalSpinePosition),this.spinePosition.setScalar(.5*e),this.hipPosition.setScalar(.5*e),this.highQualityMeshes.scale.setScalar(e),null!=this.gltf.userData.vrm.springBoneManager){for(let t of this.gltf.userData.vrm.springBoneManager.joints)null==t.settings.originalSiftness&&(t.settings.originalSiftness=t.settings.stiffness,t.settings.originalHitRadius=t.settings.hitRadius),t.settings.stiffness=t.settings.originalSiftness*e,t.settings.hitRadius=t.settings.originalHitRadius*e;for(let t of this.gltf.userData.vrm.springBoneManager.colliders){let i=t.shape,s=t.offset;null==i.originalRadius&&(i.originalRadius=i.radius),i.radius=i.originalRadius*e,null!=s&&(null==t.originalOffset&&(t.originalOffset=s.clone()),t.offset.copy(i.originalOffset),t.offset.multiplyScalar(e)),i instanceof O&&(null==i.originalTail&&(i.originalTail=i.tail.clone()),i.tail.copy(i.originalTail).multiplyScalar(e))}}}}getScale(){return this._scale.x}playEmote=e=>{if(e!=this.currentEmote)return new Promise((t,i)=>{this.emoteResolve&&(this.emoteResolve(),this.emoteResolve=null),(this.onFloor||this.isSitting)&&null==this.emoteResolve?(this.emoteResolve=t,this.currentEmote=e):t()})};stopAllAnimations=({fadeOut:e=.1})=>{Object.keys(this.activeAnimations).forEach(t=>{this.stopAnimation(t,{fadeOut:e})})};playAnimation(e,t={}){let i=e.toUpperCase();if(null==n.default.getByName(i))return void console.error("PLAY Animation not found",e);if(t.reset||!this.activeAnimations[e])if(t.stopAll&&this.stopAllAnimations(t),this.isCpuAnimation){let s=null;null!=t.loop&&("once"==t.loop&&(s=r.LoopOnce),"repeat"==t.loop&&(s=r.LoopRepeat),"pingpong"==t.loop&&(s=r.LoopPingPong));let a=this.vrm.possibleActions[i];null!=t.callback&&(null!=a.__funcListener&&(a._mixer.removeEventListener("loop",a.__funcListener),a._mixer.removeEventListener("finished",a.__funcListener),a.__funcListener=null),a.__funcListener=e=>{e.action==a&&("finished"==e.type&&(a._mixer.removeEventListener("loop",a.__funcListener),a._mixer.removeEventListener("finished",a.__funcListener),a.__funcListener=null),t.callback(e))},a._mixer.addEventListener("loop",a.__funcListener),a._mixer.addEventListener("finished",a.__funcListener)),a.clampWhenFinished=t.clampWhenFinished??!1,null!=t.repetitions&&(a.repetitions=t.repetitions),a.reset().setEffectiveTimeScale(t.timeScale??1).setEffectiveWeight(t.weight??1).fadeIn(t.fadeIn||0).setLoop(s??r.LoopRepeat,t.repetitions??1/0).play(),this.activeAnimations[e]=!0}else console.error("not supported yet on GPU animations")}stopAnimation(e,t={}){let i=e.toUpperCase();if(null==n.default.getByName(i))return void console.error("STOP Animation not found",animName);if(this.isCpuAnimation){let s=this.vrm.possibleActions[i];t.fadeOut?s.fadeOut(t.fadeOut??0):s.stop(),this.activeAnimations[e]=!1,s.__funcListener&&s.__funcListener({type:"finished",action:s})}else console.error("not supported yet on GPU animations")}stopAll=()=>{this.isCpuAnimation&&(this.activeAnimations={},this.mixer?.setTime(0),this.highQualityMeshes.mixer.stopAllAction())};setAnimation(e){let t=n.default.getByName(e);null==t?console.error("Animation not found",e):(this.playEmote(t.emote,!0),this.setCurrentAction(t.emote))}stopEmote=()=>{this.currentEmote=null,this.emoteResolve(),this.emoteResolve=null};setPlayerOnFloor(e){let t=e;!1==e?(!0==this.isJumping&&(t=!1,this.outOfFloorAttempt=-1),!1==this.isJumping&&(this.outOfFloorAttempt++,this.outOfFloorAttempt<15&&(t=!0))):(this.outOfFloorAttempt=-1,t=e),this.onFloor=t}setPlayerIsJumping(e){this.isJumping=e}async setCurrentAction(e,t=!1){let i=e.name;if(this.isCpuAnimation)this.highQualityMeshes?.animationsVersion!==n.default.version&&w.setupPossibleActions(this.gltf.userData.vrm,this.highQualityMeshes.mixer),this.currentAction!=e&&(this.lastAction=this.currentAction,this.currentAction=e,this.lastAction?(this.vrm.possibleActions[this.lastAction.name].fadeOut(.1),null==this.vrm.possibleActions[this.currentAction.name]&&w.setupPossibleActions(this.gltf.userData.vrm,this.highQualityMeshes.mixer),this.vrm.possibleActions[this.currentAction.name].reset().setEffectiveTimeScale(this.currentAction.timeScale||1).setEffectiveWeight(1).fadeIn(.1).play()):(this.vrm.possibleActions[this.currentAction.name].play(),this.vrm.possibleActions[this.currentAction.name].setEffectiveWeight(1)));else{var s;if((-1==(s=this.gltf.metaIds[0].indexOf(i))||this.gltf.animationsVersion!==n.default.version)&&null==this.bakingNewActionsPromise&&(this.bakingNewActionsPromise=w.setupGPUPossibleActions(this.gltf,this.data),await this.bakingNewActionsPromise,this.bakingNewActionsPromise=null,s=this.gltf.metaIds[0].indexOf(i),this.currentAnimationIndex=-1,-1==s&&(s=0)),null!=this.bakingNewActionsPromise&&(s=this.currentAnimationIndex),s!=this.currentAnimationIndex){var a=e.timeScale?.15*e.timeScale:.15;null!=this.currentAction&&null!=this.currentAction.fadeRatio&&(a=.15*this.currentAction.fadeRatio),t?this._animations=[s,s,E.default.animationTimer.value+100,a]:this._animations=[this.currentAnimationIndex,s,E.default.animationTimer.value,a],this.currentAnimationIndex=s,this.lastAction=this.currentAction,this.currentAction=e}}}fadeToAction(e,t,i){e!==t&&e.fadeOut(i),t.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(i).play()}set color(e){this._color=e}get color(){return this._color}set visible(e){this._visible=e,this.highQualityMeshes&&(this.highQualityMeshes.visible=e)}get visible(){return this._visible}set position(e){0==e.x&&0==e.y&&e.z,Date.now()-this.now>20&&(en.set(e.x,0,e.z),this.floorVelocity=en.distanceTo(this.lastFloorVelocityPosition),this.lastFloorVelocityPosition.set(e.x,0,e.z),this.now=Date.now()),!0==this.firstFrame&&(this.floorVelocity=0,this.lastFloorVelocityPosition.copy(e)),this.firstFrame=!1,this._position.copy(e),this.isCpuAnimation&&this.vrm.position.copy(this._position)}set opacity(e){this._opacity=e,this.isCpuAnimation&&this.vrm.traverse(t=>{if(t.isMesh)if(t.material instanceof Array)for(var i=0;i<t.material.length;i++)t.material[i].opacity=e;else t.material.opacity=e})}get opacity(){return this._opacity}set animations(e){this._animations=e}get animations(){return this._animations}set rotation(e){this._rotation=e+(this.isVersion0?0:Math.PI),this.isCpuAnimation&&(this.vrm.rotation.y=this._rotation)}get rotationY(){return this.rotation}set rotationY(e){this.rotation=e}get rotation(){return this._rotation}get position(){return this._position}set atlas(e){this._atlas=e}get atlas(){return this._atlas}set scale(e){this._scale.set(e,e,e)}get scale(){return this._scale}dispose(){this.isCpuAnimation?(this.visible=!1,this.highQualityMeshes.mixer&&this.highQualityMeshes.mixer.stopAllAction(),this.highQualityMeshes.parent&&this.highQualityMeshes.parent.remove(this.highQualityMeshes)):(this.visible=!1,this.factory.dispose(this))}set url(e){this._url=e}get url(){return this.picture?.url}async update(e,t){await this.factory.updateVRM(this,e,t)}save(){this.saved={highQualityMeshes:this.highQualityMeshes,isCpuAnimation:this.isCpuAnimation,usePFPs:this.usePFPs,gltf:this.gltf,scale:this._scale}}restore(){this.highQualityMeshes=this.saved.highQualityMeshes,this.isCpuAnimation=this.saved.isCpuAnimation,this.usePFPs=this.saved.usePFPs,this.gltf=this.saved.gltf,this.saved={}}}var eu=r,ec=e.i(13391);let ep={NEW_TEX:"NEW_TEX",REMOVE_BLOCK:"REMOVE_BLOCK",BLOCK_DATA:"BLOCK_DATA"};e.s(["ATLAS_EVENTS",()=>ep,"TEXTURE_SIZE",()=>1024],69988);var em=e.i(12110);e.i(39206);var ef=e.i(48866);e.i(59207);var ev=e.i(46309);let eg={useCpuAnimation:!1},e_=Symbol("callbacks");var ey=0;class ex extends eu.Group{constructor(e={}){super(),this.frame=-1,this.iid=ey++,this.avatarFactory=e.avatarFactory,this.GLTFManager=ec.default.getInstance(),w.setGLTFManager(this.GLTFManager),this.wrappers=[],this.VRMHighMeshes=[],this.VRMBakedMeshes={},this.VRMPromises={},this.preloaded=!1,this.name="VRM_AVATAR",this._enabled=!0,this.onNewTextureEvent=this.onNewTexture.bind(this),this.onBlockDataEvent=this.onBlockData.bind(this),this.onBlockRemoveEvent=this.onBlockRemove.bind(this),this.highQualityContainer=new eu.Group,this.avatarPFPContainer=new eu.Group,this.bakedQualityContainer=new eu.Group,this.add(this.highQualityContainer),this.add(this.avatarPFPContainer),this.add(this.bakedQualityContainer),this.avatarPFPContainer.name="AVATAR_PFP_CONTAINER",this.highQualityContainer.name="AVATAR_HIGH_CONTAINER",this.bakedQualityContainer.name="AVATAR_BAKED_CONTAINER",this.sortingWrappers={},this.pfpSortingWrappers={},this.addEvents(),globalThis.VRMFactory=this}async preload(){var e=[];return!1==this.preloaded&&(e.push(this.load(a.DEFAULT_AVATAR_VRM,{useCpuAnimation:!1,debug:!1})),e.push(this.load(a.LOD_VRM,{useCpuAnimation:!1,debug:!1})),this.preloaded=Promise.all(e)),this.preloaded}async load(e,t={}){var i=this.getPluginString(t);t.pluginString=i;let s=Object.assign({},eg,t);if(!1==s.useCpuAnimation&&!0==this.GLTFManager.isLock(e+i)&&await this.GLTFManager.loadOnce({url:e,name:e+i}),!0==s.useCpuAnimation){var a=await this.GLTFManager.getSingleInstance(e);a.userData.vrm.lookAt=null,a.isCpuAnimation=!0;var r=w.getHigh(a,t);return this.VRMHighMeshes.push(r),b.setLocalScale(a),r.scene.url=e,this.highQualityContainer.add(r.scene),r}if(null==this.VRMBakedMeshes[e+i]){let s=await this.GLTFManager.loadObject({url:e,name:e+i});return this.VRMBakedMeshes[e+i]=await w.get(s,e,t),this.addPFPMeshes(),this.bakedQualityContainer.add(this.VRMBakedMeshes[e+i]),this.GLTFManager.unlock(e+i),this.VRMBakedMeshes[e+i]}}async get(e,t={},i=null){var s,r=a.DEFAULT_AVATAR_VRM;let n=this.getPluginString(t);if(!0==t.awaitAvatarLoading){r=e;var o=await this.load(r,t);t.useCpuAnimation?s=o:(s=this.VRMBakedMeshes[r+n]).visible=this.enabled}else r=a.DEFAULT_AVATAR_VRM,(s=this.VRMBakedMeshes[r]).visible=this.enabled;s.name=r+n,s.originalURL=r;let l=new ed(s,{name:r,picture:i,data:t,factory:this,pluginString:n});return this.wrappers.push(l),!0!=t.awaitAvatarLoading&&setTimeout(()=>{this.updateVRM(l,e,t)},t.awaitLoaderThrottle),l}updateVRM(e,t,i={}){return new Promise((s,a)=>{null!=e&&this.load(t,i).then(a=>{if(!0==i.useCpuAnimation)e.updateVRM(a);else{let s=t+this.getPluginString(i),a=this.VRMBakedMeshes[s];a&&e.updateVRM(a)}e.isLOD=!1,this.setWrapperQuality(e),s()})})}setAtlas(e){null!=this.atlas&&(this.atlas.off(ep.NEW_TEX,this.onNewTextureEvent),this.atlas.off(ep.BLOCK_DATA,this.onBlockDataEvent),this.atlas.off(ep.REMOVE_BLOCK,this.onBlockRemoveEvent)),this.atlas=e,this.atlas.on(ep.NEW_TEX,this.onNewTextureEvent),this.atlas.on(ep.BLOCK_DATA,this.onBlockDataEvent),this.atlas.on(ep.REMOVE_BLOCK,this.onBlockRemoveEvent)}setWrapperQuality(e){if(e.main||!0==e.ignoreLOD||e.data?.useCpuAnimation==!0)return!0==e.isLOD&&e.saved?.gltf!=null&&(e.isLOD=!1,e.restore(),e.updateVRM(e.gltf)),!0;var t=ef.default.current.position.distanceTo(e.position),i=!0;return!0!=e.ignoreLOD&&!1==(i=t<a.LOD_VRM_VISIBILITY)?i:(t>a.LOD_VRM_DISTANCE&&!e.ignoreLOD?!1==e.isLOD&&(e.isLOD=!0,e.save(),e.updateVRM(this.VRMBakedMeshes[a.LOD_VRM])):!0==e.isLOD&&(e.isLOD=!1,e.restore(),e.updateVRM(e.gltf)),i)}update(e){if(this.sortingWrappers={},this.pfpSortingWrappers={},this.wrappers.length>0){let t=0;for(;t<this.wrappers.length;){let i=this.wrappers[t];if(this.setWrapperQuality(i)&&i.visible)if(this.setAnimations(i,e),i.highQualityMeshes){let t=i.highQualityMeshes;if(t.visible=!0,null==t.firstMesh&&t.traverse(e=>{if(e.isMesh&&e.skeleton&&null==t.firstMesh){t.firstMesh=e;return}}),t.visible){t.position.set(i.position.x,i.position.y,i.position.z);let s=!1;t.firstMesh.onBeforeRender=()=>{this.frame!=(0,ev.getFrame)()&&!1==s&&(t.mixer.time,t.mixer.update(e),t.mixer[e_]?.forEach(e=>e()),i.gltf.userData.vrm.update(e),s=!0)}}else t.firstMesh.onBeforeRender=null}else null==this.sortingWrappers[i.vrmName]&&(this.sortingWrappers[i.vrmName]=[]),this.sortingWrappers[i.vrmName].push(i),i.usePFPs&&(null==this.pfpSortingWrappers[i.vrmName]&&(this.pfpSortingWrappers[i.vrmName]=[]),null==this.pfpSortingWrappers[i.vrmName][i.textureIndex]&&(this.pfpSortingWrappers[i.vrmName][i.textureIndex]=[]),this.pfpSortingWrappers[i.vrmName][i.textureIndex].push(i));t++}}this.frame=(0,ev.getFrame)()}async setAnimations(e,t){}addPFPMeshes(){this.onBlockData(this.atlas.blocks),Object.values(this.VRMBakedMeshes).forEach(e=>{if(e.pfpOptions){let t=0;for(null==e.pfpOptions.megaTextures&&(e.pfpOptions.megaTextures=[],e.pfpOptions.pfpMeshes=[]);t<this.atlas.megaTextures.length;){let i=this.atlas.megaTextures[t];if(null==e.pfpOptions.megaTextures[t]){e.pfpOptions.megaTextures[t]=i;let s=w.getVRMAtlasMesh(e.pfpOptions,i,t);e.pfpOptions.pfpMeshes[t]=s,this.avatarPFPContainer.add(e.pfpOptions.pfpMeshes[t])}t++}}})}preRender(e,t){for(let e of this.wrappers){let t=e.highQualityMeshes;t?.visible&&t.position.copy(e.position)}Object.values(this.VRMBakedMeshes).forEach(e=>{if(null!=this.sortingWrappers[e.name]&&this.sortingWrappers[e.name].length>0){if(e.instanceCount=this.sortingWrappers[e.name].length,e.visible=this.enabled&&e.instanceCount>0,e.visible){let i=0;for(;i<e.children.length;){let s=e.children[i].geometry;s.copyBuffer?(s.bufferVersion!=s.copyBuffer.bufferVersion&&s.updateCopyBuffers(s.copyBuffer),s._maxInstanceCount=s.copyBuffer._maxInstanceCount,s._closestInstance=s.copyBuffer._closestInstance,e.children[i]._closestDistance=s.copyBuffer._closestDistance):(s.sort(this.sortingWrappers[e.name],t),s.computeClosestDistance(t),e.children[i]._closestDistance=s._closestDistance),i++}}}else e.visible=!1});let i=0;for(;i<this.avatarPFPContainer.children.length;){let e=this.avatarPFPContainer.children[i];if(this.pfpSortingWrappers[e.name]&&this.pfpSortingWrappers[e.name][e.geometry.textureID]){let i=this.pfpSortingWrappers[e.name][e.geometry.textureID];i&&(e.visible=!0,e.geometry.sort(i,t))}else e.visible=!1;i++}}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this),t.default.on(i.EngineEvents.LATE_UPDATE,this.updateEvent),this.preRenderEvent=this.preRender.bind(this),t.default.on(i.EngineEvents.BEFORE_SCENE_RENDER,this.preRenderEvent))}removeEvents(){null!=this.updateEvent&&(t.default.off(i.EngineEvents.LATE_UPDATE,this.updateEvent),this.updateEvent=null,t.default.off(i.EngineEvents.BEFORE_SCENE_RENDER,this.preRenderEvent),this.preRenderEvent=null)}onNewTexture(e){this.addPFPMeshes()}onBlockData(e){if(e.blockMap){let t=0;for(;t<this.wrappers.length;)null!=e.blockMap[this.wrappers[t].url]&&(this.wrappers[t].atlas=e.blockMap[this.wrappers[t].url].atlas,this.wrappers[t].textureIndex=e.blockMap[this.wrappers[t].url].textureIndex),t++}}onBlockRemove(e){e.wrapper&&(e.wrapper=null)}set enabled(e){this._enabled=e}get enabled(){return this._enabled}dispose(e){var t=this.wrappers.indexOf(e);this.wrappers.splice(t,1),e=null}disposeAll(){this.removeEvents();let e=0;for(;e<this.wrappers.length;)this.wrappers[e].dispose(),e++;for(this.wrappers=[],e=0;e<this.VRMHighMeshes.length;)(0,em.disposeThreeResources)(this.VRMHighMeshes[e].scene),this.VRMHighMeshes[e].scene.traverse(e=>{e.isMesh&&(e.dispose(),e.geometry&&(e.geometry.dispose(),e.geometry=null))}),this.VRMHighMeshes[e].scene.parent&&this.VRMHighMeshes[e].scene.parent.remove(this.VRMHighMeshes[e].scene),e++;for(let e in this.VRMBakedMeshes){let t=0;for(;t<this.VRMBakedMeshes[e].children.length;){let i=this.VRMBakedMeshes[e].children[t];(0,em.DisposePipelinesMeshes)(i),i.dispose(),t++}this.VRMBakedMeshes[e].parent&&this.VRMBakedMeshes[e].parent.remove(this.VRMBakedMeshes[e])}this.VRMBakedMeshes=[],this.remove(this.highQualityContainer),this.remove(this.avatarPFPContainer),this.remove(this.bakedQualityContainer),this.highQualityContainer=null,this.avatarPFPContainer=null}getPluginString(e){var t="";if(null!=e.plugins){let a=0;for(;a<e.plugins.length;){if(t+=e.plugins[a].name+",",null!=e.plugins[a].uniforms)for(var i in e.plugins[a].uniforms){var s=e.plugins[a].uniforms[i];null!=s&&s!==E.default.timer&&"number"==typeof s.value&&(t+=i+":"+s.value+",")}a++}}return null!=e.renderMode&&"default"!=e.renderMode&&(t+=e.renderMode+","),null!=e.batchID&&Array.isArray(e.batchID)&&(t+=e.batchID.join(",")+","),t}}e.s(["CALLBACKS",0,e_,"VRMFactory",()=>ex],89824);var eA=e.i(5814),eb=e.i(45168);class eS extends s.Component3D{_modeChangeList=[];_updateVRMPromise=null;_avatar=null;_visible=!1;_updateEvent=null;_factory=null;_currentUrl=null;_renderMode=null;_collisionMesh=null;constructor(e){super(e),this.rotation.order="YXZ",this._factory=e.avatarFactory,n.default.on("setAnimationJSON",this._animationListUpdated)}async init(){this._currentUrl=this._getUrl(),this._renderMode=this.data.renderMode;let t=this.space.options?.runtime??"web",i=[];if("web"===t){let{resolvePlugins:t}=await e.A(11563);i=t(this.data.plugins)}this._avatar=await this._factory.get(this._currentUrl,{...this.data,plugins:i}),this.wasDisposed||(this._avatar.attachTo(this),this._avatar.updateFromSource(),this.visible=!0,this._updateSettings())}onDataChange(t){if(t.prev?.plugins!=this.data.plugins){if(this._isSamePluginStructure(t.prev?.plugins,this.data.plugins))return void this._liveUpdatePluginUniforms();if(t.isProgress)return;let i=this.space.options?.runtime??"web";return void(async()=>{let t=[];if("web"===i){let{resolvePlugins:i}=await e.A(11563);t=i(this.data.plugins)}await this._avatar.updateVRM(this._currentUrl,{plugins:t}),this._avatar&&this._updateSettings()})()}t.isProgress||(t.prev.url!==this.data.url&&this._updateVRM(this.data.url),t.prev.renderMode!==this.data.renderMode&&this._updateRenderMode(this.data.renderMode),t.prev?.useCpuAnimation!=this.data.useCpuAnimation&&this._updateAnimationMode(this.data.useCpuAnimation),t.prev?.animation!=this.data.animation&&this._setAnimation(this.data.animation),this._updateSettings())}_isSamePluginStructure(e,t){if(!e||!t||!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]?.id!==t[i]?.id)return!1;return!0}_liveUpdatePluginUniforms(){if(!this._avatar||!this.data.plugins)return;let e={};for(let t of this.data.plugins){let i=eb.VisualPluginRegistry.get(t.id);if(!i)continue;let s=new i(t);if(s.uniforms)for(let[t,i]of Object.entries(s.uniforms))e[t]=i.value}let t=this._avatar?.vrm;if(!t)return;let i=[];t.gltf?.traverse&&i.push(t.gltf),t.isCpuAnimation&&t.vrm?.traverse&&i.push(t.vrm);let s=t=>{if(t.isMesh&&t.material?.uniforms)for(let[i,s]of Object.entries(e)){let e=t.material.uniforms[i];e&&(s instanceof r.Color&&e.value instanceof r.Color?e.value.copy(s):e.value=s)}};for(let e of i)e.traverse(s)}getRawBBox(e=new r.Box3){return e.copy(this._avatar.vrm.vrmBBox),e.applyMatrix4(this.matrixWorld),e.min.divide(this._avatar.vrm.scale),e.max.divide(this._avatar.vrm.scale),e}dispose(){this._removeEvents(),n.default.off("setAnimationJSON",this._animationListUpdated);try{if(null==this._avatar)return;this._avatar.dispose(),this._avatar=null}catch(e){console.error(e)}}_getUrl(){return(a.COMPRESSED_SUPPORT&&this.data.urlCompressed?this.data.urlCompressed:this.data.url)||eA.Assets.vrms.sunshine}_updateSettings(){if(this._avatar){if(this._avatar.text=this.data.text,this._avatar.vrm.ignoreLOD=this.data.ignoreLOD,null!=this._collisionMesh){let e=this.getDimensions();e.divide(this.scale),this._collisionMesh.scale.copy(e)}this._avatar.vrm.opacity=this.data.opacity,this._avatar.setTextPosition()}}_setAnimation(e){null===e&&(e="idle"),this._avatar?.vrm.setAnimation(e)}_onUpdate(){let e=this._avatar.vrm.vrmScale;if(this._avatar.updateFromSource(),null!=this.rigidBody&&this._avatar.vrm.vrmScale!=e){let e=this.getDimensions();this.rigidBody.colliders.forEach(t=>t.setScale(e))}}_addEvents(){null==this._updateEvent&&(this._updateEvent=this._onUpdate.bind(this),t.default.on(i.EngineEvents.LATE_UPDATE,this._updateEvent))}_removeEvents(){null!=this._updateEvent&&(t.default.off(i.EngineEvents.LATE_UPDATE,this._updateEvent),this._updateEvent=null)}_getBBoxImp(e){return e.copy(this._avatar.vrm.vrmBBox),e.min.add(this.positionWorld),e.max.add(this.positionWorld),e}_onCreateCollisionMesh(){let e=new r.BoxGeometry(1,1,1);e.translate(0,.5,0);let t=new r.Mesh(e,new r.MeshBasicMaterial({wireframe:!0})),i=this.getDimensions();return i.divide(this.scale),t.scale.copy(i),t.name="PLAYER",t.visible=!1,this.add(t),this._collisionMesh=t,t}async _updateVRM(e,t={}){t.urlCompressed&&(e=this._getUrl()),(this._currentUrl!==e||null!=t.renderMode&&t.renderMode!=this._renderMode)&&(null==t.renderMode&&this._currentUrl!=e?(this._currentUrl=e,await this._avatar.updateVRM(e,t)):t.renderMode!=this._renderMode&&await this._updateRenderMode(t.renderMode))}async _updateRenderMode(e){await this._avatar.updateVRM(this._currentUrl,{renderMode:e}),this._renderMode=e,this._updateSettings()}async _updateAnimationMode(e){if(null!=this._updateVRMPromise)return void this._modeChangeList.push(e);let t=this.data.animation;if(this._updateVRMPromise=this._avatar.updateVRM(this._currentUrl,{useCpuAnimation:e}),await this._updateVRMPromise,this._updateVRMPromise=null,this._modeChangeList.length>0){let e=this._modeChangeList.pop();this._modeChangeList=[],await this._avatar.updateVRM(this._currentUrl,{useCpuAnimation:e})}this._setAnimation(t),this._updateSettings()}_animationListUpdated=e=>{let t=0,i=this.data.animation;if(null==i)return;let s=!1;for(;t<e.length;){if(e[t].name.toLowerCase()===i.toLowerCase()){s=!0;break}t++}!1==s?this.setData({animation:"idle"}):this._avatar?.vrm&&this._setAnimation(i)};_fetchAddedComponents(e,t){e.traverse(e=>{if(null!=e.skeleton)for(let i=0;i<e.skeleton.bones.length;i++){let s=e.skeleton.bones[i],a=0;for(;a<s.children.length;){let e=s.children[a];!0!=e.isBone&&(null==t[s.name]&&(t[s.name]=[]),t[s.name].push(e)),a++}}})}_retrieveAddedComponents(e,t){let i=Object.keys(t);if(i.length>0){let s=0;for(;s<i.length;){let a=t[i[s]];e.traverse(e=>{if(e.name===i[s]){let t=0;for(;t<a.length;)e.add(a[t]),t++}}),s++}}}set avatarScale(e){this.scale.set(e,e,e),this._updateSettings()}get avatarScale(){return this.scale.x}set visible(e){this._visible=e,this._avatar&&(this._avatar.visible=e,!0==e?this._addEvents():this._removeEvents())}get visible(){return this._visible}setModelVisible(e){this._avatar&&(this._avatar.visible=e)}get vrmUrl(){return this._currentUrl}getDimensions(){let e=this._avatar.vrm.vrmSize,t=e.y*this._avatar.vrm.absoluteScale,i=e.x*this._avatar.vrm.absoluteScale*.5;return new r.Vector3(i,t,i)}getAnimatedBBox(e=new r.Box3,t=.1){if(!this.data.useCpuAnimation||!this._avatar?.vrm?.gltf?.userData?.vrmHumanoid)return this.getBBox(e);let i=this._avatar.vrm.gltf.userData.vrmHumanoid,s=new r.Vector3;for(let t of(e.makeEmpty(),["hips","spine","chest","upperChest","neck","head","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"])){let a=i.getNormalizedBoneNode(t);a&&(a.getWorldPosition(s),e.expandByPoint(s))}return e.expandByScalar(t*this._avatar.vrm.vrmScale),e}getAnimatedDimensions(e=new r.Vector3,t=.1){this.getAnimatedBBox(new r.Box3,t).getSize(e);let i=e.y,s=Math.max(e.x,e.z);return e.set(s,i,s)}play(e,t){!1==this.data.useCpuAnimation?console.error("not supported with gpu animations"):(this._avatar?.vrm.playAnimation(e,t),t?.persist&&this.setData({animation:e}))}stop(e,t){!1==this.data.useCpuAnimation?console.error("not supported with gpu animations"):(this._avatar?.vrm.stopAnimation(e,t),t?.persist&&this.data.animation==e&&this.setData({animation:"idle"}))}get activeAnimations(){return this._avatar?.vrm.activeAnimations}stopAll(){!1==this.data.useCpuAnimation?console.error("not supported with gpu animations"):this._avatar?.vrm.stopAll()}getBone(e){if(!this.data.useCpuAnimation)throw Error("Cannot use bones with GPU avatars, disable the GPU option or enable useCpuAnimation");return this._avatar?.vrm?.gltf?.userData?.vrmHumanoid?.getNormalizedBoneNode?.(e)}onMixerUpdate(e){if(!this.data.useCpuAnimation)throw Error("useCpuAnimation is disabled, enable it or disable the GPU option");let t=this._avatar.vrm.gltf.scene.mixer;return t[e_]??=[],t[e_].push(e),()=>t[e_].splice(t[e_].indexOf(e),1)}}e.s(["AvatarComponent",()=>eS],30808)},35259,e=>{"use strict";function t(e){if(void 0===e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function i(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var s,a,r,n,o,l,h,d,u,c,p,m,f,v,g,_,y,x,A,b,S,M,w,E,T,D,C,P,O={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},R={duration:.5,overwrite:!1,delay:0},I=2*Math.PI,k=I/4,z=0,L=Math.sqrt,U=Math.cos,N=Math.sin,B=function(e){return"string"==typeof e},F=function(e){return"function"==typeof e},V=function(e){return"number"==typeof e},H=function(e){return void 0===e},W=function(e){return"object"==typeof e},G=function(e){return!1!==e},Y=function(){return"u">typeof window},X=function(e){return F(e)||B(e)},j="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},q=Array.isArray,Q=/random\([^)]+\)/g,J=/,\s*/g,Z=/(?:-?\.?\d|\.)+/gi,K=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,$=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ee=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,et=/[+-]=-?[.\d]+/,ei=/[^,'"\[\]\s]+/gi,es=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ea={},er={},en=function(e){return(er=eL(e,ea))&&iP},eo=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},el=function(e,t){return!t&&console.warn(e)},eh=function(e,t){return e&&(ea[e]=t)&&er&&(er[e]=t)||ea},ed=function(){return 0},eu={suppressEvents:!0,isStart:!0,kill:!1},ec={suppressEvents:!0,kill:!1},ep={suppressEvents:!0},em={},ef=[],ev={},eg={},e_={},ey=30,ex=[],eA="",eb=function(e){var t,i,s=e[0];if(W(s)||F(s)||(e=[e]),!(t=(s._gsap||{}).harness)){for(i=ex.length;i--&&!ex[i].targetTest(s););t=ex[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new tG(e[i],t)))||e.splice(i,1);return e},eS=function(e){return e._gsap||eb(tn(e))[0]._gsap},eM=function(e,t,i){return(i=e[t])&&F(i)?e[t]():H(i)&&e.getAttribute&&e.getAttribute(t)||i},ew=function(e,t){return(e=e.split(",")).forEach(t)||e},eE=function(e){return Math.round(1e5*e)/1e5||0},eT=function(e){return Math.round(1e7*e)/1e7||0},eD=function(e,t){var i=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),"+"===i?e+s:"-"===i?e-s:"*"===i?e*s:e/s},eC=function(e,t){for(var i=t.length,s=0;0>e.indexOf(t[s])&&++s<i;);return s<i},eP=function(){var e,t,i=ef.length,s=ef.slice(0);for(e=0,ev={},ef.length=0;e<i;e++)(t=s[e])&&t._lazy&&(t.render(t._lazy[0],t._lazy[1],!0)._lazy=0)},eO=function(e){return!!(e._initted||e._startAt||e.add)},eR=function(e,t,i,s){ef.length&&!A&&eP(),e.render(t,i,s||!!(A&&t<0&&eO(e))),ef.length&&!A&&eP()},eI=function(e){var t=parseFloat(e);return(t||0===t)&&(e+"").match(ei).length<2?t:B(e)?e.trim():e},ek=function(e){return e},ez=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},eL=function(e,t){for(var i in t)e[i]=t[i];return e},eU=function e(t,i){for(var s in i)"__proto__"!==s&&"constructor"!==s&&"prototype"!==s&&(t[s]=W(i[s])?e(t[s]||(t[s]={}),i[s]):i[s]);return t},eN=function(e,t){var i,s={};for(i in e)i in t||(s[i]=e[i]);return s},eB=function(e){var t,i=e.parent||S,s=e.keyframes?(t=q(e.keyframes),function(e,i){for(var s in i)s in e||"duration"===s&&t||"ease"===s||(e[s]=i[s])}):ez;if(G(e.inherit))for(;i;)s(e,i.vars.defaults),i=i.parent||i._dp;return e},eF=function(e,t){for(var i=e.length,s=i===t.length;s&&i--&&e[i]===t[i];);return i<0},eV=function(e,t,i,s,a){void 0===i&&(i="_first"),void 0===s&&(s="_last");var r,n=e[s];if(a)for(r=t[a];n&&n[a]>r;)n=n._prev;return n?(t._next=n._next,n._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[s]=t,t._prev=n,t.parent=t._dp=e,t},eH=function(e,t,i,s){void 0===i&&(i="_first"),void 0===s&&(s="_last");var a=t._prev,r=t._next;a?a._next=r:e[i]===t&&(e[i]=r),r?r._prev=a:e[s]===t&&(e[s]=a),t._next=t._prev=t.parent=null},eW=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},eG=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},eY=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},eX=function(e,t,i,s){return e._startAt&&(A?e._startAt.revert(ec):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},ej=function(e){return e._repeat?eq(e._tTime,e=e.duration()+e._rDelay)*e:0},eq=function(e,t){var i=Math.floor(e=eT(e/t));return e&&i===e?i-1:i},eQ=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},eJ=function(e){return e._end=eT(e._start+(e._tDur/Math.abs(e._ts||e._rts||1e-8)||0))},eZ=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=eT(i._time-(e._ts>0?t/e._ts:-(((e._dirty?e.totalDuration():e._tDur)-t)/e._ts))),eJ(e),i._dirty||eG(i,e)),e},eK=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=eQ(e.rawTime(),t),(!t._dur||ti(0,t.totalDuration(),i)-t._tTime>1e-8)&&t.render(i,!0)),eG(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-1e-8}},e$=function(e,t,i,s){return t.parent&&eW(t),t._start=eT((V(i)?i:i||e!==S?e7(e,i,t):e._time)+t._delay),t._end=eT(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),eV(e,t,"_first","_last",e._sort?"_start":0),e3(t)||(e._recent=t),s||eK(e,t),e._ts<0&&eZ(e,e._tTime),e},e0=function(e,t){return(ea.ScrollTrigger||eo("scrollTrigger",t))&&ea.ScrollTrigger.create(t,e)},e1=function(e,t,i,s,a){return(t3(e,t,a),e._initted)?!i&&e._pt&&!A&&(e._dur&&!1!==e.vars.lazy||!e._dur&&e.vars.lazy)&&D!==tC.frame?(ef.push(e),e._lazy=[a,s],1):void 0:1},e2=function e(t){var i=t.parent;return i&&i._ts&&i._initted&&!i._lock&&(0>i.rawTime()||e(i))},e3=function(e){var t=e.data;return"isFromStart"===t||"isStart"===t},e4=function(e,t,i,s){var a,r,n,o=e.ratio,l=t<0||!t&&(!e._start&&e2(e)&&!(!e._initted&&e3(e))||(e._ts<0||e._dp._ts<0)&&!e3(e))?0:1,h=e._rDelay,d=0;if(h&&e._repeat&&(r=eq(d=ti(0,e._tDur,t),h),e._yoyo&&1&r&&(l=1-l),r!==eq(e._tTime,h)&&(o=1-l,e.vars.repeatRefresh&&e._initted&&e.invalidate())),l!==o||A||s||1e-8===e._zTime||!t&&e._zTime){if(!e._initted&&e1(e,t,s,i,d))return;for(n=e._zTime,e._zTime=t||1e-8*!!i,i||(i=t&&!n),e.ratio=l,e._from&&(l=1-l),e._time=0,e._tTime=d,a=e._pt;a;)a.r(l,a.d),a=a._next;t<0&&eX(e,t,i,!0),e._onUpdate&&!i&&tg(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&tg(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===l&&(l&&eW(e,1),i||A||(tg(e,l?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},e5=function(e,t,i){var s;if(i>t)for(s=e._first;s&&s._start<=i;){if("isPause"===s.data&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=i;){if("isPause"===s.data&&s._start<t)return s;s=s._prev}},e6=function(e,t,i,s){var a=e._repeat,r=eT(t)||0,n=e._tTime/e._tDur;return n&&!s&&(e._time*=r/e._dur),e._dur=r,e._tDur=a?a<0?1e10:eT(r*(a+1)+e._rDelay*a):r,n>0&&!s&&eZ(e,e._tTime=e._tDur*n),e.parent&&eJ(e),i||eG(e.parent,e),e},e9=function(e){return e instanceof tX?eG(e):e6(e,e._dur)},e8={_start:0,endTime:ed,totalDuration:ed},e7=function e(t,i,s){var a,r,n,o=t.labels,l=t._recent||e8,h=t.duration()>=1e8?l.endTime(!1):t._dur;return B(i)&&(isNaN(i)||i in o)?(r=i.charAt(0),n="%"===i.substr(-1),a=i.indexOf("="),"<"===r||">"===r)?(a>=0&&(i=i.replace(/=/,"")),("<"===r?l._start:l.endTime(l._repeat>=0))+(parseFloat(i.substr(1))||0)*(n?(a<0?l:s).totalDuration()/100:1)):a<0?(i in o||(o[i]=h),o[i]):(r=parseFloat(i.charAt(a-1)+i.substr(a+1)),n&&s&&(r=r/100*(q(s)?s[0]:s).totalDuration()),a>1?e(t,i.substr(0,a-1),s)+r:h+r):null==i?h:+i},te=function(e,t,i){var s,a,r=V(t[1]),n=(r?2:1)+(e<2?0:1),o=t[n];if(r&&(o.duration=t[1]),o.parent=i,e){for(s=o,a=i;a&&!("immediateRender"in s);)s=a.vars.defaults||{},a=G(a.vars.inherit)&&a.parent;o.immediateRender=G(s.immediateRender),e<2?o.runBackwards=1:o.startAt=t[n-1]}return new ie(t[0],o,t[n+1])},tt=function(e,t){return e||0===e?t(e):t},ti=function(e,t,i){return i<e?e:i>t?t:i},ts=function(e,t){return B(e)&&(t=es.exec(e))?t[1]:""},ta=[].slice,tr=function(e,t){return e&&W(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&W(e[0]))&&!e.nodeType&&e!==M},tn=function(e,t,i){var s;return b&&!t&&b.selector?b.selector(e):B(e)&&!i&&(w||!tP())?ta.call((t||E).querySelectorAll(e),0):q(e)?(void 0===s&&(s=[]),e.forEach(function(e){var t;return B(e)&&!i||tr(e,1)?(t=s).push.apply(t,tn(e)):s.push(e)})||s):tr(e)?ta.call(e,0):e?[e]:[]},to=function(e){return e=tn(e)[0]||el("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return tn(t,i.querySelectorAll?i:i===e?el("Invalid scope")||E.createElement("div"):e)}},tl=function(e){return e.sort(function(){return .5-Math.random()})},th=function(e){if(F(e))return e;var t=W(e)?e:{each:e},i=tB(t.ease),s=t.from||0,a=parseFloat(t.base)||0,r={},n=s>0&&s<1,o=isNaN(s)||n,l=t.axis,h=s,d=s;return B(s)?h=d=({center:.5,edges:.5,end:1})[s]||0:!n&&o&&(h=s[0],d=s[1]),function(e,n,u){var c,p,m,f,v,g,_,y,x,A=(u||t).length,b=r[A];if(!b){if(!(x="auto"===t.grid?0:(t.grid||[1,1e8])[1])){for(_=-1e8;_<(_=u[x++].getBoundingClientRect().left)&&x<A;);x<A&&x--}for(g=0,b=r[A]=[],c=o?Math.min(x,A)*h-.5:s%x,p=1e8===x?0:o?A*d/x-.5:s/x|0,_=0,y=1e8;g<A;g++)m=g%x-c,f=p-(g/x|0),b[g]=v=l?Math.abs("y"===l?f:m):L(m*m+f*f),v>_&&(_=v),v<y&&(y=v);"random"===s&&tl(b),b.max=_-y,b.min=y,b.v=A=(parseFloat(t.amount)||parseFloat(t.each)*(x>A?A-1:l?"y"===l?A/x:x:Math.max(x,A/x))||0)*("edges"===s?-1:1),b.b=A<0?a-A:a,b.u=ts(t.amount||t.each)||0,i=i&&A<0?tU(i):i}return A=(b[e]-b.min)/b.max||0,eT(b.b+(i?i(A):A)*b.v)+b.u}},td=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=eT(Math.round(parseFloat(i)/e)*e*t);return(s-s%1)/t+(V(i)?0:ts(i))}},tu=function(e,t){var i,s,a=q(e);return!a&&W(e)&&(i=a=e.radius||1e8,e.values?(s=!V((e=tn(e.values))[0]))&&(i*=i):e=td(e.increment)),tt(t,a?F(e)?function(t){return Math.abs((s=e(t))-t)<=i?s:t}:function(t){for(var a,r,n=parseFloat(s?t.x:t),o=parseFloat(s?t.y:0),l=1e8,h=0,d=e.length;d--;)(a=s?(a=e[d].x-n)*a+(r=e[d].y-o)*r:Math.abs(e[d]-n))<l&&(l=a,h=d);return h=!i||l<=i?e[h]:t,s||h===t||V(t)?h:h+ts(t)}:td(e))},tc=function(e,t,i,s){return tt(q(e)?!t:!0===i?(i=0,!1):!s,function(){return q(e)?e[~~(Math.random()*e.length)]:(s=(i=i||1e-5)<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+.99*i))/i)*i*s)/s})},tp=function(e,t,i){return tt(i,function(i){return e[~~t(i)]})},tm=function(e){return e.replace(Q,function(e){var t=e.indexOf("[")+1,i=e.substring(t||7,t?e.indexOf("]"):e.length-1).split(J);return tc(t?i:+i[0],t?0:+i[1],+i[2]||1e-5)})},tf=function(e,t,i,s,a){var r=t-e,n=s-i;return tt(a,function(t){return i+((t-e)/r*n||0)})},tv=function(e,t,i){var s,a,r,n=e.labels,o=1e8;for(s in n)(a=n[s]-t)<0==!!i&&a&&o>(a=Math.abs(a))&&(r=s,o=a);return r},tg=function(e,t,i){var s,a,r,n=e.vars,o=n[t],l=b,h=e._ctx;if(o)return s=n[t+"Params"],a=n.callbackScope||e,i&&ef.length&&eP(),h&&(b=h),r=s?o.apply(a,s):o.call(a),b=l,r},t_=function(e){return eW(e),e.scrollTrigger&&e.scrollTrigger.kill(!!A),1>e.progress()&&tg(e,"onInterrupt"),e},ty=[],tx=function(e){if(e)if(e=!e.name&&e.default||e,Y()||e.headless){var t=e.name,i=F(e),s=t&&!i&&e.init?function(){this._props=[]}:e,a={init:ed,render:id,add:t0,kill:ic,modifier:iu,rawVars:0},r={targetTest:0,get:0,getSetter:ir,aliases:{},register:0};if(tP(),e!==s){if(eg[t])return;ez(s,ez(eN(e,a),r)),eL(s.prototype,eL(a,eN(e,r))),eg[s.prop=t]=s,e.targetTest&&(ex.push(s),em[t]=1),t=("css"===t?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}eh(t,s),e.register&&e.register(iP,s,iv)}else ty.push(e)},tA={aqua:[0,255,255],lime:[0,255,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,255],navy:[0,0,128],white:[255,255,255],olive:[128,128,0],yellow:[255,255,0],orange:[255,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[255,0,0],pink:[255,192,203],cyan:[0,255,255],transparent:[255,255,255,0]},tb=function(e,t,i){return(6*(e+=e<0?1:e>1?-1:0)<1?t+(i-t)*e*6:e<.5?i:3*e<2?t+(i-t)*(2/3-e)*6:t)*255+.5|0},tS=function(e,t,i){var s,a,r,n,o,l,h,d,u,c,p=e?V(e)?[e>>16,e>>8&255,255&e]:0:tA.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),tA[e])p=tA[e];else if("#"===e.charAt(0)){if(e.length<6&&(s=e.charAt(1),e="#"+s+s+(a=e.charAt(2))+a+(r=e.charAt(3))+r+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&255,255&p,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&255,255&e]}else if("hsl"===e.substr(0,3))if(p=c=e.match(Z),t){if(~e.indexOf("="))return p=e.match(K),i&&p.length<4&&(p[3]=1),p}else n=p[0]%360/360,o=p[1]/100,a=(l=p[2]/100)<=.5?l*(o+1):l+o-l*o,s=2*l-a,p.length>3&&(p[3]*=1),p[0]=tb(n+1/3,s,a),p[1]=tb(n,s,a),p[2]=tb(n-1/3,s,a);else p=e.match(Z)||tA.transparent;p=p.map(Number)}return t&&!c&&(s=p[0]/255,l=((h=Math.max(s,a=p[1]/255,r=p[2]/255))+(d=Math.min(s,a,r)))/2,h===d?n=o=0:(u=h-d,o=l>.5?u/(2-h-d):u/(h+d),n=(h===s?(a-r)/u+6*(a<r):h===a?(r-s)/u+2:(s-a)/u+4)*60),p[0]=~~(n+.5),p[1]=~~(100*o+.5),p[2]=~~(100*l+.5)),i&&p.length<4&&(p[3]=1),p},tM=function(e){var t=[],i=[],s=-1;return e.split(tE).forEach(function(e){var a=e.match($)||[];t.push.apply(t,a),i.push(s+=a.length+1)}),t.c=i,t},tw=function(e,t,i){var s,a,r,n,o="",l=(e+o).match(tE),h=t?"hsla(":"rgba(",d=0;if(!l)return e;if(l=l.map(function(e){return(e=tS(e,t,1))&&h+(t?e[0]+","+e[1]+"%,"+e[2]+"%,"+e[3]:e.join(","))+")"}),i&&(r=tM(e),(s=i.c).join(o)!==r.c.join(o)))for(n=(a=e.replace(tE,"1").split($)).length-1;d<n;d++)o+=a[d]+(~s.indexOf(d)?l.shift()||h+"0,0,0,0)":(r.length?r:l.length?l:i).shift());if(!a)for(n=(a=e.split(tE)).length-1;d<n;d++)o+=a[d]+l[d];return o+a[n]},tE=function(){var e,t="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(e in tA)t+="|"+e+"\\b";return RegExp(t+")","gi")}(),tT=/hsl[a]?\(/,tD=function(e){var t,i=e.join(" ");if(tE.lastIndex=0,tE.test(i))return t=tT.test(i),e[1]=tw(e[1],t),e[0]=tw(e[0],t,tM(e[1])),!0},tC=(u=Date.now,c=500,p=33,f=m=u(),v=1e3/240,g=1e3/240,_=[],y=function e(t){var i,s,a,o,y=u()-f,x=!0===t;if((y>c||y<0)&&(m+=y-p),f+=y,((i=(a=f-m)-g)>0||x)&&(o=++l.frame,h=a-1e3*l.time,l.time=a/=1e3,g+=i+(i>=v?4:v-i),s=1),x||(r=n(e)),s)for(d=0;d<_.length;d++)_[d](a,h,o,t)},l={time:0,frame:0,tick:function(){y(!0)},deltaRatio:function(e){return h/(1e3/(e||60))},wake:function(){T&&(!w&&Y()&&(E=(M=w=window).document||{},ea.gsap=iP,(M.gsapVersions||(M.gsapVersions=[])).push(iP.version),en(er||M.GreenSockGlobals||!M.gsap&&M||{}),ty.forEach(tx)),o="u">typeof requestAnimationFrame&&requestAnimationFrame,r&&l.sleep(),n=o||function(e){return setTimeout(e,g-1e3*l.time+1|0)},P=1,y(2))},sleep:function(){(o?cancelAnimationFrame:clearTimeout)(r),P=0,n=ed},lagSmoothing:function(e,t){p=Math.min(t||33,c=e||1/0)},fps:function(e){v=1e3/(e||240),g=1e3*l.time+v},add:function(e,t,i){var s=t?function(t,i,a,r){e(t,i,a,r),l.remove(s)}:e;return l.remove(e),_[i?"unshift":"push"](s),tP(),s},remove:function(e,t){~(t=_.indexOf(e))&&_.splice(t,1)&&d>=t&&d--},_listeners:_}),tP=function(){return!P&&tC.wake()},tO={},tR=/^[\d.\-M][\d.\-,\s]/,tI=/["']/g,tk=function(e){for(var t,i,s,a={},r=e.substr(1,e.length-3).split(":"),n=r[0],o=1,l=r.length;o<l;o++)i=r[o],t=o!==l-1?i.lastIndexOf(","):i.length,s=i.substr(0,t),a[n]=isNaN(s)?s.replace(tI,"").trim():+s,n=i.substr(t+1).trim();return a},tz=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<i?e.indexOf(")",i+1):i)},tL=function(e){var t=(e+"").split("("),i=tO[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[tk(t[1])]:tz(e).split(",").map(eI)):tO._CE&&tR.test(e)?tO._CE("",e):i},tU=function(e){return function(t){return 1-e(1-t)}},tN=function e(t,i){for(var s,a=t._first;a;)a instanceof tX?e(a,i):!a.vars.yoyoEase||a._yoyo&&a._repeat||a._yoyo===i||(a.timeline?e(a.timeline,i):(s=a._ease,a._ease=a._yEase,a._yEase=s,a._yoyo=i)),a=a._next},tB=function(e,t){return e&&(F(e)?e:tO[e]||tL(e))||t},tF=function(e,t,i,s){void 0===i&&(i=function(e){return 1-t(1-e)}),void 0===s&&(s=function(e){return e<.5?t(2*e)/2:1-t((1-e)*2)/2});var a,r={easeIn:t,easeOut:i,easeInOut:s};return ew(e,function(e){for(var t in tO[e]=ea[e]=r,tO[a=e.toLowerCase()]=i,r)tO[a+("easeIn"===t?".in":"easeOut"===t?".out":".inOut")]=tO[e+"."+t]=r[t]}),r},tV=function(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e((t-.5)*2)/2}},tH=function e(t,i,s){var a=i>=1?i:1,r=(s||(t?.3:.45))/(i<1?i:1),n=r/I*(Math.asin(1/a)||0),o=function(e){return 1===e?1:a*Math.pow(2,-10*e)*N((e-n)*r)+1},l="out"===t?o:"in"===t?function(e){return 1-o(1-e)}:tV(o);return r=I/r,l.config=function(i,s){return e(t,i,s)},l},tW=function e(t,i){void 0===i&&(i=1.70158);var s=function(e){return e?--e*e*((i+1)*e+i)+1:0},a="out"===t?s:"in"===t?function(e){return 1-s(1-e)}:tV(s);return a.config=function(i){return e(t,i)},a};ew("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var i=t<5?t+1:t;tF(e+",Power"+(i-1),t?function(e){return Math.pow(e,i)}:function(e){return e},function(e){return 1-Math.pow(1-e,i)},function(e){return e<.5?Math.pow(2*e,i)/2:1-Math.pow((1-e)*2,i)/2})}),tO.Linear.easeNone=tO.none=tO.Linear.easeIn,tF("Elastic",tH("in"),tH("out"),tH()),tq=2*(tj=1/2.75),tQ=2.5*tj,tF("Bounce",function(e){return 1-tJ(1-e)},tJ=function(e){return e<tj?7.5625*e*e:e<tq?7.5625*Math.pow(e-1.5/2.75,2)+.75:e<tQ?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*Math.pow(e-2.625/2.75,2)+.984375}),tF("Expo",function(e){return Math.pow(2,10*(e-1))*e+e*e*e*e*e*e*(1-e)}),tF("Circ",function(e){return-(L(1-e*e)-1)}),tF("Sine",function(e){return 1===e?1:-U(e*k)+1}),tF("Back",tW("in"),tW("out"),tW()),tO.SteppedEase=tO.steps=ea.SteppedEase={config:function(e,t){void 0===e&&(e=1);var i=1/e,s=e+ +!t,a=+!!t,r=.99999999;return function(e){return((s*ti(0,r,e)|0)+a)*i}}},R.ease=tO["quad.out"],ew("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return eA+=e+","+e+"Params,"});var tG=function(e,t){this.id=z++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:eM,this.set=t?t.getSetter:ir},tY=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,e6(this,+e.duration,1,1),this.data=e.data,b&&(this._ctx=b,b.data.push(this)),P||tC.wake()}var t=e.prototype;return t.delay=function(e){return e||0===e?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,e6(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(tP(),!arguments.length)return this._tTime;var i=this._dp;if(i&&i.smoothChildTiming&&this._ts){for(eZ(this,e),!i._dp||i.parent||eK(i,this);i&&i.parent;)i.parent._time!==i._start+(i._ts>=0?i._tTime/i._ts:-((i.totalDuration()-i._tTime)/i._ts))&&i.totalTime(i._tTime,!0),i=i.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&e$(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&1e-8===Math.abs(this._zTime)||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),eR(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+ej(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(1&this.iteration())?1-e:e)+ej(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var i=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*i,t):this._repeat?eq(this._tTime,i)+1:1},t.timeScale=function(e,t){if(!arguments.length)return -1e-8===this._rts?0:this._rts;if(this._rts===e)return this;var i=this.parent&&this._ts?eQ(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||-1e-8===e?0:this._rts,this.totalTime(ti(-Math.abs(this._delay),this.totalDuration(),i),!1!==t),eJ(this),eY(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(tP(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&1e-8!==Math.abs(this._zTime)&&(this._tTime-=1e-8)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=eT(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&e$(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(G(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&1>this.totalProgress())?this._tTime%(this._dur+this._rDelay):this._ts?eQ(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){void 0===e&&(e=ep);var t=A;return A=e,eO(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),"nested"!==this.data&&!1!==e.kill&&this.kill(),A=t,this},t.globalTime=function(e){for(var t=this,i=arguments.length?e:t.rawTime();t;)i=t._start+i/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):i},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,e9(this)):-2===this._repeat?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,e9(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(e7(this,e),G(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,G(t)),this._dur||(this._zTime=-1e-8),this},t.play=function(e,t){return null!=e&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return null!=e&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return null!=e&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-1e-8:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},t.isActive=function(){var e,t=this.parent||this._dp,i=this._start;return!!(!t||this._ts&&this._initted&&t.isActive()&&(e=t.rawTime(!0))>=i&&e<this.endTime(!0)-1e-8)},t.eventCallback=function(e,t,i){var s=this.vars;return arguments.length>1?(t?(s[e]=t,i&&(s[e+"Params"]=i),"onUpdate"===e&&(this._onUpdate=t)):delete s[e],this):s[e]},t.then=function(e){var t=this,i=t._prom;return new Promise(function(s){var a=F(e)?e:ek,r=function(){var e=t.then;t.then=null,i&&i(),F(a)&&(a=a(t))&&(a.then||a===t)&&(t.then=e),s(a),t.then=e};t._initted&&1===t.totalProgress()&&t._ts>=0||!t._tTime&&t._ts<0?r():t._prom=r})},t.kill=function(){t_(this)},e}();ez(tY.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var tX=function(e){function s(i,s){var a;return void 0===i&&(i={}),(a=e.call(this,i)||this).labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=G(i.sortChildren),S&&e$(i.parent||S,t(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&e0(t(a),i.scrollTrigger),a}i(s,e);var a=s.prototype;return a.to=function(e,t,i){return te(0,arguments,this),this},a.from=function(e,t,i){return te(1,arguments,this),this},a.fromTo=function(e,t,i,s){return te(2,arguments,this),this},a.set=function(e,t,i){return t.duration=0,t.parent=this,eB(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new ie(e,t,e7(this,i),1),this},a.call=function(e,t,i){return e$(this,ie.delayedCall(0,e,t),i)},a.staggerTo=function(e,t,i,s,a,r,n){return i.duration=t,i.stagger=i.stagger||s,i.onComplete=r,i.onCompleteParams=n,i.parent=this,new ie(e,i,e7(this,a)),this},a.staggerFrom=function(e,t,i,s,a,r,n){return i.runBackwards=1,eB(i).immediateRender=G(i.immediateRender),this.staggerTo(e,t,i,s,a,r,n)},a.staggerFromTo=function(e,t,i,s,a,r,n,o){return s.startAt=i,eB(s).immediateRender=G(s.immediateRender),this.staggerTo(e,t,s,a,r,n,o)},a.render=function(e,t,i){var s,a,r,n,o,l,h,d,u,c,p,m,f=this._time,v=this._dirty?this.totalDuration():this._tDur,g=this._dur,_=e<=0?0:eT(e),y=this._zTime<0!=e<0&&(this._initted||!g);if(this!==S&&_>v&&e>=0&&(_=v),_!==this._tTime||i||y){if(f!==this._time&&g&&(_+=this._time-f,e+=this._time-f),s=_,u=this._start,l=!(d=this._ts),y&&(g||(f=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(p=this._yoyo,o=g+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(100*o+e,t,i);if(s=eT(_%o),_===v?(n=this._repeat,s=g):((n=~~(c=eT(_/o)))&&n===c&&(s=g,n--),s>g&&(s=g)),c=eq(this._tTime,o),!f&&this._tTime&&c!==n&&this._tTime-c*o-this._dur<=0&&(c=n),p&&1&n&&(s=g-s,m=1),n!==c&&!this._lock){var x=p&&1&c,b=x===(p&&1&n);if(n<c&&(x=!x),f=x?0:_%g?g:_,this._lock=1,this.render(f||(m?0:eT(n*o)),t,!g)._lock=0,this._tTime=_,!t&&this.parent&&tg(this,"onRepeat"),this.vars.repeatRefresh&&!m&&(this.invalidate()._lock=1,c=n),f&&f!==this._time||!this._ts!==l||this.vars.onRepeat&&!this.parent&&!this._act||(g=this._dur,v=this._tDur,b&&(this._lock=2,f=x?g:-1e-4,this.render(f,!0),this.vars.repeatRefresh&&!m&&this.invalidate()),this._lock=0,!this._ts&&!l))return this;tN(this,m)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=e5(this,eT(f),eT(s)))&&(_-=s-(s=h._start)),this._tTime=_,this._time=s,this._act=!d,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,f=0),!f&&_&&g&&!t&&!c&&(tg(this,"onStart"),this._tTime!==_))return this;if(s>=f&&e>=0)for(a=this._first;a;){if(r=a._next,(a._act||s>=a._start)&&a._ts&&h!==a){if(a.parent!==this)return this.render(e,t,i);if(a.render(a._ts>0?(s-a._start)*a._ts:(a._dirty?a.totalDuration():a._tDur)+(s-a._start)*a._ts,t,i),s!==this._time||!this._ts&&!l){h=0,r&&(_+=this._zTime=-1e-8);break}}a=r}else{a=this._last;for(var M=e<0?e:s;a;){if(r=a._prev,(a._act||M<=a._end)&&a._ts&&h!==a){if(a.parent!==this)return this.render(e,t,i);if(a.render(a._ts>0?(M-a._start)*a._ts:(a._dirty?a.totalDuration():a._tDur)+(M-a._start)*a._ts,t,i||A&&eO(a)),s!==this._time||!this._ts&&!l){h=0,r&&(_+=this._zTime=M?-1e-8:1e-8);break}}a=r}}if(h&&!t&&(this.pause(),h.render(s>=f?0:-1e-8)._zTime=s>=f?1:-1,this._ts))return this._start=u,eJ(this),this.render(e,t,i);this._onUpdate&&!t&&tg(this,"onUpdate",!0),(_===v&&this._tTime>=this.totalDuration()||!_&&f)&&(u===this._start||Math.abs(d)!==Math.abs(this._ts))&&!this._lock&&((e||!g)&&(_===v&&this._ts>0||!_&&this._ts<0)&&eW(this,1),t||e<0&&!f||!_&&!f&&v||(tg(this,_===v&&e>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(_<v&&this.timeScale()>0)&&this._prom()))}return this},a.add=function(e,t){var i=this;if(V(t)||(t=e7(this,t,e)),!(e instanceof tY)){if(q(e))return e.forEach(function(e){return i.add(e,t)}),this;if(B(e))return this.addLabel(e,t);if(!F(e))return this;e=ie.delayedCall(0,e)}return this!==e?e$(this,e,t):this},a.getChildren=function(e,t,i,s){void 0===e&&(e=!0),void 0===t&&(t=!0),void 0===i&&(i=!0),void 0===s&&(s=-1e8);for(var a=[],r=this._first;r;)r._start>=s&&(r instanceof ie?t&&a.push(r):(i&&a.push(r),e&&a.push.apply(a,r.getChildren(!0,t,i)))),r=r._next;return a},a.getById=function(e){for(var t=this.getChildren(1,1,1),i=t.length;i--;)if(t[i].vars.id===e)return t[i]},a.remove=function(e){return B(e)?this.removeLabel(e):F(e)?this.killTweensOf(e):(e.parent===this&&eH(this,e),e===this._recent&&(this._recent=this._last),eG(this))},a.totalTime=function(t,i){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=eT(tC.time-(this._ts>0?t/this._ts:-((this.totalDuration()-t)/this._ts)))),e.prototype.totalTime.call(this,t,i),this._forcing=0,this):this._tTime},a.addLabel=function(e,t){return this.labels[e]=e7(this,t),this},a.removeLabel=function(e){return delete this.labels[e],this},a.addPause=function(e,t,i){var s=ie.delayedCall(0,t||ed,i);return s.data="isPause",this._hasPause=1,e$(this,s,e7(this,e))},a.removePause=function(e){var t=this._first;for(e=e7(this,e);t;)t._start===e&&"isPause"===t.data&&eW(t),t=t._next},a.killTweensOf=function(e,t,i){for(var s=this.getTweensOf(e,i),a=s.length;a--;)tZ!==s[a]&&s[a].kill(e,t);return this},a.getTweensOf=function(e,t){for(var i,s=[],a=tn(e),r=this._first,n=V(t);r;)r instanceof ie?eC(r._targets,a)&&(n?(!tZ||r._initted&&r._ts)&&r.globalTime(0)<=t&&r.globalTime(r.totalDuration())>t:!t||r.isActive())&&s.push(r):(i=r.getTweensOf(a,t)).length&&s.push.apply(s,i),r=r._next;return s},a.tweenTo=function(e,t){t=t||{};var i,s=this,a=e7(s,e),r=t,n=r.startAt,o=r.onStart,l=r.onStartParams,h=r.immediateRender,d=ie.to(s,ez({ease:t.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:t.duration||Math.abs((a-(n&&"time"in n?n.time:s._time))/s.timeScale())||1e-8,onStart:function(){if(s.pause(),!i){var e=t.duration||Math.abs((a-(n&&"time"in n?n.time:s._time))/s.timeScale());d._dur!==e&&e6(d,e,0,1).render(d._time,!0,!0),i=1}o&&o.apply(d,l||[])}},t));return h?d.render(0):d},a.tweenFromTo=function(e,t,i){return this.tweenTo(t,ez({startAt:{time:e7(this,e)}},i))},a.recent=function(){return this._recent},a.nextLabel=function(e){return void 0===e&&(e=this._time),tv(this,e7(this,e))},a.previousLabel=function(e){return void 0===e&&(e=this._time),tv(this,e7(this,e),1)},a.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+1e-8)},a.shiftChildren=function(e,t,i){void 0===i&&(i=0);var s,a=this._first,r=this.labels;for(e=eT(e);a;)a._start>=i&&(a._start+=e,a._end+=e),a=a._next;if(t)for(s in r)r[s]>=i&&(r[s]+=e);return eG(this)},a.invalidate=function(t){var i=this._first;for(this._lock=0;i;)i.invalidate(t),i=i._next;return e.prototype.invalidate.call(this,t)},a.clear=function(e){void 0===e&&(e=!0);for(var t,i=this._first;i;)t=i._next,this.remove(i),i=t;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),eG(this)},a.totalDuration=function(e){var t,i,s,a=0,r=this._last,n=1e8;if(arguments.length)return this.timeScale((this._repeat<0?this.duration():this.totalDuration())/(this.reversed()?-e:e));if(this._dirty){for(s=this.parent;r;)t=r._prev,r._dirty&&r.totalDuration(),(i=r._start)>n&&this._sort&&r._ts&&!this._lock?(this._lock=1,e$(this,r,i-r._delay,1)._lock=0):n=i,i<0&&r._ts&&(a-=i,(!s&&!this._dp||s&&s.smoothChildTiming)&&(this._start+=eT(i/this._ts),this._time-=i,this._tTime-=i),this.shiftChildren(-i,!1,-Infinity),n=0),r._end>a&&r._ts&&(a=r._end),r=t;e6(this,this===S&&this._time>a?this._time:a,1,1),this._dirty=0}return this._tDur},s.updateRoot=function(e){if(S._ts&&(eR(S,eQ(e,S)),D=tC.frame),tC.frame>=ey){ey+=O.autoSleep||120;var t=S._first;if((!t||!t._ts)&&O.autoSleep&&tC._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||tC.sleep()}}},s}(tY);ez(tX.prototype,{_lock:0,_hasPause:0,_forcing:0});var tj,tq,tQ,tJ,tZ,tK,t$=function(e,t,i,s,a,r,n){var o,l,h,d,u,c,p,m,f=new iv(this._pt,e,t,0,1,ih,null,a),v=0,g=0;for(f.b=i,f.e=s,i+="",s+="",(p=~s.indexOf("random("))&&(s=tm(s)),r&&(r(m=[i,s],e,t),i=m[0],s=m[1]),l=i.match(ee)||[];o=ee.exec(s);)d=o[0],u=s.substring(v,o.index),h?h=(h+1)%5:"rgba("===u.substr(-5)&&(h=1),d!==l[g++]&&(c=parseFloat(l[g-1])||0,f._pt={_next:f._pt,p:u||1===g?u:",",s:c,c:"="===d.charAt(1)?eD(c,d)-c:parseFloat(d)-c,m:h&&h<4?Math.round:0},v=ee.lastIndex);return f.c=v<s.length?s.substring(v,s.length):"",f.fp=n,(et.test(s)||p)&&(f.e=0),this._pt=f,f},t0=function(e,t,i,s,a,r,n,o,l,h){F(s)&&(s=s(a||0,e,r));var d,u=e[t],c="get"!==i?i:F(u)?l?e[t.indexOf("set")||!F(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():u,p=F(u)?l?is:ii:it;if(B(s)&&(~s.indexOf("random(")&&(s=tm(s)),"="===s.charAt(1)&&((d=eD(c,s)+(ts(c)||0))||0===d)&&(s=d)),!h||c!==s||tK)return isNaN(c*s)||""===s?(u||t in e||eo(t,s),t$.call(this,e,t,c,s,p,o||O.stringFilter,l)):(d=new iv(this._pt,e,t,+c||0,s-(c||0),"boolean"==typeof u?il:io,0,p),l&&(d.fp=l),n&&d.modifier(n,this,e),this._pt=d)},t1=function(e,t,i,s,a){if(F(e)&&(e=t9(e,a,t,i,s)),!W(e)||e.style&&e.nodeType||q(e)||j(e))return B(e)?t9(e,a,t,i,s):e;var r,n={};for(r in e)n[r]=t9(e[r],a,t,i,s);return n},t2=function(e,t,i,s,a,r){var n,o,l,h;if(eg[e]&&!1!==(n=new eg[e]).init(a,n.rawVars?t[e]:t1(t[e],s,a,r,i),i,s,r)&&(i._pt=o=new iv(i._pt,a,e,0,1,n.render,n,0,n.priority),i!==C))for(l=i._ptLookup[i._targets.indexOf(a)],h=n._props.length;h--;)l[n._props[h]]=o;return n},t3=function e(t,i,s){var a,r,n,o,l,h,d,u,c,p,m,f,v,g=t.vars,_=g.ease,y=g.startAt,b=g.immediateRender,M=g.lazy,w=g.onUpdate,E=g.runBackwards,T=g.yoyoEase,D=g.keyframes,C=g.autoRevert,P=t._dur,O=t._startAt,I=t._targets,k=t.parent,z=k&&"nested"===k.data?k.vars.targets:I,L="auto"===t._overwrite&&!x,U=t.timeline;if(!U||D&&_||(_="none"),t._ease=tB(_,R.ease),t._yEase=T?tU(tB(!0===T?_:T,R.ease)):0,T&&t._yoyo&&!t._repeat&&(T=t._yEase,t._yEase=t._ease,t._ease=T),t._from=!U&&!!g.runBackwards,!U||D&&!g.stagger){if(f=(u=I[0]?eS(I[0]).harness:0)&&g[u.prop],a=eN(g,em),O&&(O._zTime<0&&O.progress(1),i<0&&E&&b&&!C?O.render(-1,!0):O.revert(E&&P?ec:eu),O._lazy=0),y){if(eW(t._startAt=ie.set(I,ez({data:"isStart",overwrite:!1,parent:k,immediateRender:!0,lazy:!O&&G(M),startAt:null,delay:0,onUpdate:w&&function(){return tg(t,"onUpdate")},stagger:0},y))),t._startAt._dp=0,t._startAt._sat=t,i<0&&(A||!b&&!C)&&t._startAt.revert(ec),b&&P&&i<=0&&s<=0){i&&(t._zTime=i);return}}else if(E&&P&&!O)if(i&&(b=!1),n=ez({overwrite:!1,data:"isFromStart",lazy:b&&!O&&G(M),immediateRender:b,stagger:0,parent:k},a),f&&(n[u.prop]=f),eW(t._startAt=ie.set(I,n)),t._startAt._dp=0,t._startAt._sat=t,i<0&&(A?t._startAt.revert(ec):t._startAt.render(-1,!0)),t._zTime=i,b){if(!i)return}else e(t._startAt,1e-8,1e-8);for(r=0,t._pt=t._ptCache=0,M=P&&G(M)||M&&!P;r<I.length;r++){if(d=(l=I[r])._gsap||eb(I)[r]._gsap,t._ptLookup[r]=p={},ev[d.id]&&ef.length&&eP(),m=z===I?r:z.indexOf(l),u&&!1!==(c=new u).init(l,f||a,t,m,z)&&(t._pt=o=new iv(t._pt,l,c.name,0,1,c.render,c,0,c.priority),c._props.forEach(function(e){p[e]=o}),c.priority&&(h=1)),!u||f)for(n in a)eg[n]&&(c=t2(n,a,t,m,l,z))?c.priority&&(h=1):p[n]=o=t0.call(t,l,n,"get",a[n],m,z,0,g.stringFilter);t._op&&t._op[r]&&t.kill(l,t._op[r]),L&&t._pt&&(tZ=t,S.killTweensOf(l,p,t.globalTime(i)),v=!t.parent,tZ=0),t._pt&&M&&(ev[d.id]=1)}h&&im(t),t._onInit&&t._onInit(t)}t._onUpdate=w,t._initted=(!t._op||t._pt)&&!v,D&&i<=0&&U.render(1e8,!0,!0)},t4=function(e,t,i,s,a,r,n,o){var l,h,d,u,c=(e._pt&&e._ptCache||(e._ptCache={}))[t];if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,u=e._targets.length;u--;){if((l=d[u][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return tK=1,e.vars[t]="+=0",t3(e,n),tK=0,o?el(t+" not eligible for reset"):1;c.push(l)}for(u=c.length;u--;)(l=(h=c[u])._pt||h).s=(s||0===s)&&!a?s:l.s+(s||0)+r*l.c,l.c=i-l.s,h.e&&(h.e=eE(i)+ts(h.e)),h.b&&(h.b=l.s+ts(h.b))},t5=function(e,t){var i,s,a,r,n=e[0]?eS(e[0]).harness:0,o=n&&n.aliases;if(!o)return t;for(s in i=eL({},t),o)if(s in i)for(a=(r=o[s].split(",")).length;a--;)i[r[a]]=i[s];return i},t6=function(e,t,i,s){var a,r,n=t.ease||s||"power1.inOut";if(q(t))r=i[e]||(i[e]=[]),t.forEach(function(e,i){return r.push({t:i/(t.length-1)*100,v:e,e:n})});else for(a in t)r=i[a]||(i[a]=[]),"ease"===a||r.push({t:parseFloat(e),v:t[a],e:n})},t9=function(e,t,i,s,a){return F(e)?e.call(t,i,s,a):B(e)&&~e.indexOf("random(")?tm(e):e},t8=eA+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",t7={};ew(t8+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return t7[e]=1});var ie=function(e){function s(i,s,a,r){"number"==typeof s&&(a.duration=s,s=a,a=null);var n,o,l,h,d,u,c,p,m=e.call(this,r?s:eB(s))||this,f=m.vars,v=f.duration,g=f.delay,_=f.immediateRender,y=f.stagger,A=f.overwrite,b=f.keyframes,M=f.defaults,w=f.scrollTrigger,E=f.yoyoEase,T=s.parent||S,D=(q(i)||j(i)?V(i[0]):"length"in s)?[i]:tn(i);if(m._targets=D.length?eb(D):el("GSAP target "+i+" not found. https://gsap.com",!O.nullTargetWarn)||[],m._ptLookup=[],m._overwrite=A,b||y||X(v)||X(g)){if(s=m.vars,(n=m.timeline=new tX({data:"nested",defaults:M||{},targets:T&&"nested"===T.data?T.vars.targets:D})).kill(),n.parent=n._dp=t(m),n._start=0,y||X(v)||X(g)){if(h=D.length,c=y&&th(y),W(y))for(d in y)~t8.indexOf(d)&&(p||(p={}),p[d]=y[d]);for(o=0;o<h;o++)(l=eN(s,t7)).stagger=0,E&&(l.yoyoEase=E),p&&eL(l,p),u=D[o],l.duration=+t9(v,t(m),o,u,D),l.delay=(+t9(g,t(m),o,u,D)||0)-m._delay,!y&&1===h&&l.delay&&(m._delay=g=l.delay,m._start+=g,l.delay=0),n.to(u,l,c?c(o,u,D):0),n._ease=tO.none;n.duration()?v=g=0:m.timeline=0}else if(b){eB(ez(n.vars.defaults,{ease:"none"})),n._ease=tB(b.ease||s.ease||"none");var C,P,R,I=0;if(q(b))b.forEach(function(e){return n.to(D,e,">")}),n.duration();else{for(d in l={},b)"ease"===d||"easeEach"===d||t6(d,b[d],l,b.easeEach);for(d in l)for(o=0,C=l[d].sort(function(e,t){return e.t-t.t}),I=0;o<C.length;o++)(R={ease:(P=C[o]).e,duration:(P.t-(o?C[o-1].t:0))/100*v})[d]=P.v,n.to(D,R,I),I+=R.duration;n.duration()<v&&n.to({},{duration:v-n.duration()})}}v||m.duration(v=n.duration())}else m.timeline=0;return!0!==A||x||(tZ=t(m),S.killTweensOf(D),tZ=0),e$(T,t(m),a),s.reversed&&m.reverse(),s.paused&&m.paused(!0),(_||!v&&!b&&m._start===eT(T._time)&&G(_)&&function e(t){return!t||t._ts&&e(t.parent)}(t(m))&&"nested"!==T.data)&&(m._tTime=-1e-8,m.render(Math.max(0,-g)||0)),w&&e0(t(m),w),m}i(s,e);var a=s.prototype;return a.render=function(e,t,i){var s,a,r,n,o,l,h,d,u,c=this._time,p=this._tDur,m=this._dur,f=e<0,v=e>p-1e-8&&!f?p:e<1e-8?0:e;if(m){if(v!==this._tTime||!e||i||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==f||this._lazy){if(s=v,d=this.timeline,this._repeat){if(n=m+this._rDelay,this._repeat<-1&&f)return this.totalTime(100*n+e,t,i);if(s=eT(v%n),v===p?(r=this._repeat,s=m):(r=~~(o=eT(v/n)))&&r===o?(s=m,r--):s>m&&(s=m),(l=this._yoyo&&1&r)&&(u=this._yEase,s=m-s),o=eq(this._tTime,n),s===c&&!i&&this._initted&&r===o)return this._tTime=v,this;r!==o&&(d&&this._yEase&&tN(d,l),this.vars.repeatRefresh&&!l&&!this._lock&&s!==n&&this._initted&&(this._lock=i=1,this.render(eT(n*r),!0).invalidate()._lock=0))}if(!this._initted){if(e1(this,f?e:s,i,t,v))return this._tTime=0,this;if(c!==this._time&&!(i&&this.vars.repeatRefresh&&r!==o))return this;if(m!==this._dur)return this.render(e,t,i)}if(this._tTime=v,this._time=s,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=h=(u||this._ease)(s/m),this._from&&(this.ratio=h=1-h),!c&&v&&!t&&!o&&(tg(this,"onStart"),this._tTime!==v))return this;for(a=this._pt;a;)a.r(h,a.d),a=a._next;d&&d.render(e<0?e:d._dur*d._ease(s/this._dur),t,i)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(f&&eX(this,e,t,i),tg(this,"onUpdate")),this._repeat&&r!==o&&this.vars.onRepeat&&!t&&this.parent&&tg(this,"onRepeat"),(v===this._tDur||!v)&&this._tTime===v&&(f&&!this._onUpdate&&eX(this,e,!0,!0),(e||!m)&&(v===this._tDur&&this._ts>0||!v&&this._ts<0)&&eW(this,1),!t&&!(f&&!c)&&(v||c||l)&&(tg(this,v===p?"onComplete":"onReverseComplete",!0),this._prom&&!(v<p&&this.timeScale()>0)&&this._prom()))}}else e4(this,e,t,i);return this},a.targets=function(){return this._targets},a.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},a.resetTo=function(e,t,i,s,a){P||tC.wake(),this._ts||this.play();var r=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return(this._initted||t3(this,r),t4(this,e,t,i,s,this._ease(r/this._dur),r,a))?this.resetTo(e,t,i,s,1):(eZ(this,0),this.parent||eV(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},a.kill=function(e,t){if(void 0===t&&(t="all"),!e&&(!t||"all"===t))return this._lazy=this._pt=0,this.parent?t_(this):this.scrollTrigger&&this.scrollTrigger.kill(!!A),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,tZ&&!0!==tZ.vars.overwrite)._first||t_(this),this.parent&&i!==this.timeline.totalDuration()&&e6(this,this._dur*this.timeline._tDur/i,0,1),this}var s,a,r,n,o,l,h,d=this._targets,u=e?tn(e):d,c=this._ptLookup,p=this._pt;if((!t||"all"===t)&&eF(d,u))return"all"===t&&(this._pt=0),t_(this);for(s=this._op=this._op||[],"all"!==t&&(B(t)&&(o={},ew(t,function(e){return o[e]=1}),t=o),t=t5(d,t)),h=d.length;h--;)if(~u.indexOf(d[h]))for(o in a=c[h],"all"===t?(s[h]=t,n=a,r={}):(r=s[h]=s[h]||{},n=t),n)(l=a&&a[o])&&("kill"in l.d&&!0!==l.d.kill(o)||eH(this,l,"_pt"),delete a[o]),"all"!==r&&(r[o]=1);return this._initted&&!this._pt&&p&&t_(this),this},s.to=function(e,t){return new s(e,t,arguments[2])},s.from=function(e,t){return te(1,arguments)},s.delayedCall=function(e,t,i,a){return new s(t,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:t,onReverseComplete:t,onCompleteParams:i,onReverseCompleteParams:i,callbackScope:a})},s.fromTo=function(e,t,i){return te(2,arguments)},s.set=function(e,t){return t.duration=0,t.repeatDelay||(t.repeat=0),new s(e,t)},s.killTweensOf=function(e,t,i){return S.killTweensOf(e,t,i)},s}(tY);ez(ie.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ew("staggerTo,staggerFrom,staggerFromTo",function(e){ie[e]=function(){var t=new tX,i=ta.call(arguments,0);return i.splice("staggerFromTo"===e?5:4,0,0),t[e].apply(t,i)}});var it=function(e,t,i){return e[t]=i},ii=function(e,t,i){return e[t](i)},is=function(e,t,i,s){return e[t](s.fp,i)},ia=function(e,t,i){return e.setAttribute(t,i)},ir=function(e,t){return F(e[t])?ii:H(e[t])&&e.setAttribute?ia:it},io=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},il=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ih=function(e,t){var i=t._pt,s="";if(!e&&t.b)s=t.b;else if(1===e&&t.e)s=t.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=t.c}t.set(t.t,t.p,s,t)},id=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},iu=function(e,t,i,s){for(var a,r=this._pt;r;)a=r._next,r.p===s&&r.modifier(e,t,i),r=a},ic=function(e){for(var t,i,s=this._pt;s;)i=s._next,(s.p!==e||s.op)&&s.op!==e?s.dep||(t=1):eH(this,s,"_pt"),s=i;return!t},ip=function(e,t,i,s){s.mSet(e,t,s.m.call(s.tween,i,s.mt),s)},im=function(e){for(var t,i,s,a,r=e._pt;r;){for(t=r._next,i=s;i&&i.pr>r.pr;)i=i._next;(r._prev=i?i._prev:a)?r._prev._next=r:s=r,(r._next=i)?i._prev=r:a=r,r=t}e._pt=s},iv=function(){function e(e,t,i,s,a,r,n,o,l){this.t=t,this.s=s,this.c=a,this.p=i,this.r=r||io,this.d=n||this,this.set=o||it,this.pr=l||0,this._next=e,e&&(e._prev=this)}return e.prototype.modifier=function(e,t,i){this.mSet=this.mSet||this.set,this.set=ip,this.m=e,this.mt=i,this.tween=t},e}();ew(eA+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(e){return em[e]=1}),ea.TweenMax=ea.TweenLite=ie,ea.TimelineLite=ea.TimelineMax=tX,S=new tX({sortChildren:!1,defaults:R,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),O.stringFilter=tD;var ig=[],i_={},iy=[],ix=0,iA=0,ib=function(e){return(i_[e]||iy).map(function(e){return e()})},iS=function(){var e=Date.now(),t=[];e-ix>2&&(ib("matchMediaInit"),ig.forEach(function(e){var i,s,a,r,n=e.queries,o=e.conditions;for(s in n)(i=M.matchMedia(n[s]).matches)&&(a=1),i!==o[s]&&(o[s]=i,r=1);r&&(e.revert(),a&&t.push(e))}),ib("matchMediaRevert"),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),ix=e,ib("matchMedia"))},iM=function(){function e(e,t){this.selector=t&&to(t),this.data=[],this._r=[],this.isReverted=!1,this.id=iA++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,i){F(e)&&(i=t,t=e,e=F);var s=this,a=function(){var e,a=b,r=s.selector;return a&&a!==s&&a.data.push(s),i&&(s.selector=to(i)),b=s,e=t.apply(s,arguments),F(e)&&s._r.push(e),b=a,s.selector=r,s.isReverted=!1,e};return s.last=a,e===F?a(s,function(e){return s.add(null,e)}):e?s[e]=a:a},t.ignore=function(e){var t=b;b=null,e(this),b=t},t.getTweens=function(){var t=[];return this.data.forEach(function(i){return i instanceof e?t.push.apply(t,i.getTweens()):i instanceof ie&&!(i.parent&&"nested"===i.parent.data)&&t.push(i)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var i=this;if(e){for(var s,a=i.getTweens(),r=i.data.length;r--;)"isFlip"===(s=i.data[r]).data&&(s.revert(),s.getChildren(!0,!0,!1).forEach(function(e){return a.splice(a.indexOf(e),1)}));for(a.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=i.data.length;r--;)(s=i.data[r])instanceof tX?"nested"!==s.data&&(s.scrollTrigger&&s.scrollTrigger.revert(),s.kill()):s instanceof ie||!s.revert||s.revert(e);i._r.forEach(function(t){return t(e,i)}),i.isReverted=!0}else this.data.forEach(function(e){return e.kill&&e.kill()});if(this.clear(),t)for(var n=ig.length;n--;)ig[n].id===this.id&&ig.splice(n,1)},t.revert=function(e){this.kill(e||{})},e}(),iw=function(){function e(e){this.contexts=[],this.scope=e,b&&b.data.push(this)}var t=e.prototype;return t.add=function(e,t,i){W(e)||(e={matches:e});var s,a,r,n=new iM(0,i||this.scope),o=n.conditions={};for(a in b&&!n.selector&&(n.selector=b.selector),this.contexts.push(n),t=n.add("onMatch",t),n.queries=e,e)"all"===a?r=1:(s=M.matchMedia(e[a]))&&(0>ig.indexOf(n)&&ig.push(n),(o[a]=s.matches)&&(r=1),s.addListener?s.addListener(iS):s.addEventListener("change",iS));return r&&t(n,function(e){return n.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),iE={registerPlugin:function(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(e){return tx(e)})},timeline:function(e){return new tX(e)},getTweensOf:function(e,t){return S.getTweensOf(e,t)},getProperty:function(e,t,i,s){B(e)&&(e=tn(e)[0]);var a=eS(e||{}).get,r=i?ek:eI;return"native"===i&&(i=""),e?t?r((eg[t]&&eg[t].get||a)(e,t,i,s)):function(t,i,s){return r((eg[t]&&eg[t].get||a)(e,t,i,s))}:e},quickSetter:function(e,t,i){if((e=tn(e)).length>1){var s=e.map(function(e){return iP.quickSetter(e,t,i)}),a=s.length;return function(e){for(var t=a;t--;)s[t](e)}}e=e[0]||{};var r=eg[t],n=eS(e),o=n.harness&&(n.harness.aliases||{})[t]||t,l=r?function(t){var s=new r;C._pt=0,s.init(e,i?t+i:t,C,0,[e]),s.render(1,s),C._pt&&id(1,C)}:n.set(e,o);return r?l:function(t){return l(e,o,i?t+i:t,n,1)}},quickTo:function(e,t,i){var s,a=iP.to(e,ez(((s={})[t]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),r=function(e,i,s){return a.resetTo(t,e,i,s)};return r.tween=a,r},isTweening:function(e){return S.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=tB(e.ease,R.ease)),eU(R,e||{})},config:function(e){return eU(O,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,s=e.plugins,a=e.defaults,r=e.extendTimeline;(s||"").split(",").forEach(function(e){return e&&!eg[e]&&!ea[e]&&el(t+" effect requires "+e+" plugin.")}),e_[t]=function(e,t,s){return i(tn(e),ez(t||{},a),s)},r&&(tX.prototype[t]=function(e,i,s){return this.add(e_[t](e,W(i)?i:(s=i)&&{},this),s)})},registerEase:function(e,t){tO[e]=tB(t)},parseEase:function(e,t){return arguments.length?tB(e,t):tO},getById:function(e){return S.getById(e)},exportRoot:function(e,t){void 0===e&&(e={});var i,s,a=new tX(e);for(a.smoothChildTiming=G(e.smoothChildTiming),S.remove(a),a._dp=0,a._time=a._tTime=S._time,i=S._first;i;)s=i._next,(t||!(!i._dur&&i instanceof ie&&i.vars.onComplete===i._targets[0]))&&e$(a,i,i._start-i._delay),i=s;return e$(S,a,0),a},context:function(e,t){return e?new iM(e,t):b},matchMedia:function(e){return new iw(e)},matchMediaRefresh:function(){return ig.forEach(function(e){var t,i,s=e.conditions;for(i in s)s[i]&&(s[i]=!1,t=1);t&&e.revert()})||iS()},addEventListener:function(e,t){var i=i_[e]||(i_[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=i_[e],s=i&&i.indexOf(t);s>=0&&i.splice(s,1)},utils:{wrap:function e(t,i,s){var a=i-t;return q(t)?tp(t,e(0,t.length),i):tt(s,function(e){return(a+(e-t)%a)%a+t})},wrapYoyo:function e(t,i,s){var a=i-t,r=2*a;return q(t)?tp(t,e(0,t.length-1),i):tt(s,function(e){return e=(r+(e-t)%r)%r||0,t+(e>a?r-e:e)})},distribute:th,random:tc,snap:tu,normalize:function(e,t,i){return tf(e,t,0,1,i)},getUnit:ts,clamp:function(e,t,i){return tt(i,function(i){return ti(e,t,i)})},splitColor:tS,toArray:tn,selector:to,mapRange:tf,pipe:function(){for(var e=arguments.length,t=Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(e){return t.reduce(function(e,t){return t(e)},e)}},unitize:function(e,t){return function(i){return e(parseFloat(i))+(t||ts(i))}},interpolate:function e(t,i,s,a){var r=isNaN(t+i)?0:function(e){return(1-e)*t+e*i};if(!r){var n,o,l,h,d,u=B(t),c={};if(!0===s&&(a=1)&&(s=null),u)t={p:t},i={p:i};else if(q(t)&&!q(i)){for(o=1,l=[],d=(h=t.length)-2;o<h;o++)l.push(e(t[o-1],t[o]));h--,r=function(e){var t=Math.min(d,~~(e*=h));return l[t](e-t)},s=i}else a||(t=eL(q(t)?[]:{},t));if(!l){for(n in i)t0.call(c,t,n,"get",i[n]);r=function(e){return id(e,c)||(u?t.p:t)}}}return tt(s,r)},shuffle:tl},install:en,effects:e_,ticker:tC,updateRoot:tX.updateRoot,plugins:eg,globalTimeline:S,core:{PropTween:iv,globals:eh,Tween:ie,Timeline:tX,Animation:tY,getCache:eS,_removeLinkedListItem:eH,reverting:function(){return A},context:function(e){return e&&b&&(b.data.push(e),e._ctx=b),b},suppressOverwrites:function(e){return x=e}}};ew("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return iE[e]=ie[e]}),tC.add(tX.updateRoot),C=iE.to({},{duration:0});var iT=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},iD=function(e,t){var i,s,a,r=e._targets;for(i in t)for(s=r.length;s--;)(a=e._ptLookup[s][i])&&(a=a.d)&&(a._pt&&(a=iT(a,i)),a&&a.modifier&&a.modifier(t[i],e,r[s],i))},iC=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,i,s){s._onInit=function(e){var s,a;if(B(i)&&(s={},ew(i,function(e){return s[e]=1}),i=s),t){for(a in s={},i)s[a]=t(i[a]);i=s}iD(e,i)}}}},iP=iE.registerPlugin({name:"attr",init:function(e,t,i,s,a){var r,n,o;for(r in this.tween=i,t)o=e.getAttribute(r)||"",(n=this.add(e,"setAttribute",(o||0)+"",t[r],s,a,0,0,r)).op=r,n.b=o,this._props.push(r)},render:function(e,t){for(var i=t._pt;i;)A?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},iC("roundProps",td),iC("modifiers"),iC("snap",tu))||iE;ie.version=tX.version=iP.version="3.14.2",T=1,Y()&&tP(),tO.Power0,tO.Power1,tO.Power2,tO.Power3,tO.Power4,tO.Linear,tO.Quad,tO.Cubic,tO.Quart,tO.Quint,tO.Strong,tO.Elastic,tO.Back,tO.SteppedEase,tO.Bounce,tO.Sine,tO.Expo,tO.Circ;var iO,iR,iI,ik,iz,iL,iU,iN={},iB=180/Math.PI,iF=Math.PI/180,iV=Math.atan2,iH=/([A-Z])/g,iW=/(left|right|width|margin|padding|x)/i,iG=/[\s,\(]\S/,iY={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},iX=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ij=function(e,t){return t.set(t.t,t.p,1===e?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},iq=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},iQ=function(e,t){return t.set(t.t,t.p,1===e?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},iJ=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},iZ=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},iK=function(e,t){return t.set(t.t,t.p,1!==e?t.b:t.e,t)},i$=function(e,t,i){return e.style[t]=i},i0=function(e,t,i){return e.style.setProperty(t,i)},i1=function(e,t,i){return e._gsap[t]=i},i2=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},i3=function(e,t,i,s,a){var r=e._gsap;r.scaleX=r.scaleY=i,r.renderTransform(a,r)},i4=function(e,t,i,s,a){var r=e._gsap;r[t]=i,r.renderTransform(a,r)},i5="transform",i6=i5+"Origin",i9=function e(t,i){var s=this,a=this.target,r=a.style,n=a._gsap;if(t in iN&&r){if(this.tfm=this.tfm||{},"transform"===t)return iY.transform.split(",").forEach(function(t){return e.call(s,t,i)});if(~(t=iY[t]||t).indexOf(",")?t.split(",").forEach(function(e){return s.tfm[e]=sf(a,e)}):this.tfm[t]=n.x?n[t]:sf(a,t),t===i6&&(this.tfm.zOrigin=n.zOrigin),this.props.indexOf(i5)>=0)return;n.svg&&(this.svgo=a.getAttribute("data-svg-origin"),this.props.push(i6,i,"")),t=i5}(r||i)&&this.props.push(t,i,r[t])},i8=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},i7=function(){var e,t,i=this.props,s=this.target,a=s.style,r=s._gsap;for(e=0;e<i.length;e+=3)i[e+1]?2===i[e+1]?s[i[e]](i[e+2]):s[i[e]]=i[e+2]:i[e+2]?a[i[e]]=i[e+2]:a.removeProperty("--"===i[e].substr(0,2)?i[e]:i[e].replace(iH,"-$1").toLowerCase());if(this.tfm){for(t in this.tfm)r[t]=this.tfm[t];r.svg&&(r.renderTransform(),s.setAttribute("data-svg-origin",this.svgo||"")),(e=iL())&&e.isStart||a[i5]||(i8(a),r.zOrigin&&a[i6]&&(a[i6]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},se=function(e,t){var i={target:e,props:[],revert:i7,save:i9};return e._gsap||iP.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(e){return i.save(e)}),i},st=function(e,t){var i=iO.createElementNS?iO.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):iO.createElement(e);return i&&i.style?i:iO.createElement(e)},si=function e(t,i,s){var a=getComputedStyle(t);return a[i]||a.getPropertyValue(i.replace(iH,"-$1").toLowerCase())||a.getPropertyValue(i)||!s&&e(t,sa(i)||i,1)||""},ss="O,Moz,ms,Ms,Webkit".split(","),sa=function(e,t,i){var s=(t||ik).style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(ss[a]+e in s););return a<0?null:(3===a?"ms":a>=0?ss[a]:"")+e},sr=function(){"u">typeof window&&window.document&&(iR=(iO=window.document).documentElement,ik=st("div")||{style:{}},st("div"),i6=(i5=sa(i5))+"Origin",ik.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",iU=!!sa("perspective"),iL=iP.core.reverting,iI=1)},sn=function(e){var t,i=e.ownerSVGElement,s=st("svg",i&&i.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),a=e.cloneNode(!0);a.style.display="block",s.appendChild(a),iR.appendChild(s);try{t=a.getBBox()}catch(e){}return s.removeChild(a),iR.removeChild(s),t},so=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},sl=function(e){var t,i;try{t=e.getBBox()}catch(s){t=sn(e),i=1}return t&&(t.width||t.height)||i||(t=sn(e)),!t||t.width||t.x||t.y?t:{x:+so(e,["x","cx","x1"])||0,y:+so(e,["y","cy","y1"])||0,width:0,height:0}},sh=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&sl(e))},sd=function(e,t){if(t){var i,s=e.style;t in iN&&t!==i6&&(t=i5),s.removeProperty?(("ms"===(i=t.substr(0,2))||"webkit"===t.substr(0,6))&&(t="-"+t),s.removeProperty("--"===i?t:t.replace(iH,"-$1").toLowerCase())):s.removeAttribute(t)}},su=function(e,t,i,s,a,r){var n=new iv(e._pt,t,i,0,1,r?iK:iZ);return e._pt=n,n.b=s,n.e=a,e._props.push(i),n},sc={deg:1,rad:1,turn:1},sp={grid:1,flex:1},sm=function e(t,i,s,a){var r,n,o,l,h=parseFloat(s)||0,d=(s+"").trim().substr((h+"").length)||"px",u=ik.style,c=iW.test(i),p="svg"===t.tagName.toLowerCase(),m=(p?"client":"offset")+(c?"Width":"Height"),f="px"===a,v="%"===a;if(a===d||!h||sc[a]||sc[d])return h;if("px"===d||f||(h=e(t,i,s,"px")),l=t.getCTM&&sh(t),(v||"%"===d)&&(iN[i]||~i.indexOf("adius")))return r=l?t.getBBox()[c?"width":"height"]:t[m],eE(v?h/r*100:h/100*r);if(u[c?"width":"height"]=100+(f?d:a),n="rem"!==a&&~i.indexOf("adius")||"em"===a&&t.appendChild&&!p?t:t.parentNode,l&&(n=(t.ownerSVGElement||{}).parentNode),n&&n!==iO&&n.appendChild||(n=iO.body),(o=n._gsap)&&v&&o.width&&c&&o.time===tC.time&&!o.uncache)return eE(h/o.width*100);if(v&&("height"===i||"width"===i)){var g=t.style[i];t.style[i]=100+a,r=t[m],g?t.style[i]=g:sd(t,i)}else(v||"%"===d)&&!sp[si(n,"display")]&&(u.position=si(t,"position")),n===t&&(u.position="static"),n.appendChild(ik),r=ik[m],n.removeChild(ik),u.position="absolute";return c&&v&&((o=eS(n)).time=tC.time,o.width=n[m]),eE(f?r*h/100:r&&h?100/r*h:0)},sf=function(e,t,i,s){var a;return iI||sr(),t in iY&&"transform"!==t&&~(t=iY[t]).indexOf(",")&&(t=t.split(",")[0]),iN[t]&&"transform"!==t?(a=sT(e,s),a="transformOrigin"!==t?a[t]:a.svg?a.origin:sD(si(e,i6))+" "+a.zOrigin+"px"):(!(a=e.style[t])||"auto"===a||s||~(a+"").indexOf("calc("))&&(a=sx[t]&&sx[t](e,t,i)||si(e,t)||eM(e,t)||+("opacity"===t)),i&&!~(a+"").trim().indexOf(" ")?sm(e,t,a,i)+i:a},sv=function(e,t,i,s){if(!i||"none"===i){var a=sa(t,e,1),r=a&&si(e,a,1);r&&r!==i?(t=a,i=r):"borderColor"===t&&(i=si(e,"borderTopColor"))}var n,o,l,h,d,u,c,p,m,f,v,g=new iv(this._pt,e.style,t,0,1,ih),_=0,y=0;if(g.b=i,g.e=s,i+="","var(--"===(s+="").substring(0,6)&&(s=si(e,s.substring(4,s.indexOf(")")))),"auto"===s&&(u=e.style[t],e.style[t]=s,s=si(e,t)||s,u?e.style[t]=u:sd(e,t)),tD(n=[i,s]),i=n[0],s=n[1],l=i.match($)||[],(s.match($)||[]).length){for(;o=$.exec(s);)c=o[0],m=s.substring(_,o.index),d?d=(d+1)%5:("rgba("===m.substr(-5)||"hsla("===m.substr(-5))&&(d=1),c!==(u=l[y++]||"")&&(h=parseFloat(u)||0,v=u.substr((h+"").length),"="===c.charAt(1)&&(c=eD(h,c)+v),p=parseFloat(c),f=c.substr((p+"").length),_=$.lastIndex-f.length,f||(f=f||O.units[t]||v,_===s.length&&(s+=f,g.e+=f)),v!==f&&(h=sm(e,t,u,f)||0),g._pt={_next:g._pt,p:m||1===y?m:",",s:h,c:p-h,m:d&&d<4||"zIndex"===t?Math.round:0});g.c=_<s.length?s.substring(_,s.length):""}else g.r="display"===t&&"none"===s?iK:iZ;return et.test(s)&&(g.e=0),this._pt=g,g},sg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},s_=function(e){var t=e.split(" "),i=t[0],s=t[1]||"50%";return("top"===i||"bottom"===i||"left"===s||"right"===s)&&(e=i,i=s,s=e),t[0]=sg[i]||i,t[1]=sg[s]||s,t.join(" ")},sy=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i,s,a,r=t.t,n=r.style,o=t.u,l=r._gsap;if("all"===o||!0===o)n.cssText="",s=1;else for(a=(o=o.split(",")).length;--a>-1;)iN[i=o[a]]&&(s=1,i="transformOrigin"===i?i6:i5),sd(r,i);s&&(sd(r,i5),l&&(l.svg&&r.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",sT(r,1),l.uncache=1,i8(n)))}},sx={clearProps:function(e,t,i,s,a){if("isFromStart"!==a.data){var r=e._pt=new iv(e._pt,t,i,0,0,sy);return r.u=s,r.pr=-10,r.tween=a,e._props.push(i),1}}},sA=[1,0,0,1,0,0],sb={},sS=function(e){return"matrix(1, 0, 0, 1, 0, 0)"===e||"none"===e||!e},sM=function(e){var t=si(e,i5);return sS(t)?sA:t.substr(7).match(K).map(eE)},sw=function(e,t){var i,s,a,r,n=e._gsap||eS(e),o=e.style,l=sM(e);return n.svg&&e.getAttribute("transform")?"1,0,0,1,0,0"===(l=[(a=e.transform.baseVal.consolidate().matrix).a,a.b,a.c,a.d,a.e,a.f]).join(",")?sA:l:(l!==sA||e.offsetParent||e===iR||n.svg||(a=o.display,o.display="block",(i=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(r=1,s=e.nextElementSibling,iR.appendChild(e)),l=sM(e),a?o.display=a:sd(e,"display"),r&&(s?i.insertBefore(e,s):i?i.appendChild(e):iR.removeChild(e))),t&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},sE=function(e,t,i,s,a,r){var n,o,l,h,d=e._gsap,u=a||sw(e,!0),c=d.xOrigin||0,p=d.yOrigin||0,m=d.xOffset||0,f=d.yOffset||0,v=u[0],g=u[1],_=u[2],y=u[3],x=u[4],A=u[5],b=t.split(" "),S=parseFloat(b[0])||0,M=parseFloat(b[1])||0;i?u!==sA&&(o=v*y-g*_)&&(l=y/o*S+-_/o*M+(_*A-y*x)/o,h=-g/o*S+v/o*M-(v*A-g*x)/o,S=l,M=h):(S=(n=sl(e)).x+(~b[0].indexOf("%")?S/100*n.width:S),M=n.y+(~(b[1]||b[0]).indexOf("%")?M/100*n.height:M)),s||!1!==s&&d.smooth?(d.xOffset=m+((x=S-c)*v+(A=M-p)*_)-x,d.yOffset=f+(x*g+A*y)-A):d.xOffset=d.yOffset=0,d.xOrigin=S,d.yOrigin=M,d.smooth=!!s,d.origin=t,d.originIsAbsolute=!!i,e.style[i6]="0px 0px",r&&(su(r,d,"xOrigin",c,S),su(r,d,"yOrigin",p,M),su(r,d,"xOffset",m,d.xOffset),su(r,d,"yOffset",f,d.yOffset)),e.setAttribute("data-svg-origin",S+" "+M)},sT=function(e,t){var i=e._gsap||new tG(e);if("x"in i&&!t&&!i.uncache)return i;var s,a,r,n,o,l,h,d,u,c,p,m,f,v,g,_,y,x,A,b,S,M,w,E,T,D,C,P,R,I,k,z,L=e.style,U=i.scaleX<0,N=getComputedStyle(e),B=si(e,i6)||"0";return s=a=r=l=h=d=u=c=p=0,n=o=1,i.svg=!!(e.getCTM&&sh(e)),N.translate&&(("none"!==N.translate||"none"!==N.scale||"none"!==N.rotate)&&(L[i5]=("none"!==N.translate?"translate3d("+(N.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==N.rotate?"rotate("+N.rotate+") ":"")+("none"!==N.scale?"scale("+N.scale.split(" ").join(",")+") ":"")+("none"!==N[i5]?N[i5]:"")),L.scale=L.rotate=L.translate="none"),v=sw(e,i.svg),i.svg&&(i.uncache?(T=e.getBBox(),B=i.xOrigin-T.x+"px "+(i.yOrigin-T.y)+"px",E=""):E=!t&&e.getAttribute("data-svg-origin"),sE(e,E||B,!!E||i.originIsAbsolute,!1!==i.smooth,v)),m=i.xOrigin||0,f=i.yOrigin||0,v!==sA&&(x=v[0],A=v[1],b=v[2],S=v[3],s=M=v[4],a=w=v[5],6===v.length?(n=Math.sqrt(x*x+A*A),o=Math.sqrt(S*S+b*b),l=x||A?iV(A,x)*iB:0,(u=b||S?iV(b,S)*iB+l:0)&&(o*=Math.abs(Math.cos(u*iF))),i.svg&&(s-=m-(m*x+f*b),a-=f-(m*A+f*S))):(z=v[6],I=v[7],C=v[8],P=v[9],R=v[10],k=v[11],s=v[12],a=v[13],r=v[14],h=(g=iV(z,R))*iB,g&&(E=M*(_=Math.cos(-g))+C*(y=Math.sin(-g)),T=w*_+P*y,D=z*_+R*y,C=-(M*y)+C*_,P=-(w*y)+P*_,R=-(z*y)+R*_,k=-(I*y)+k*_,M=E,w=T,z=D),d=(g=iV(-b,R))*iB,g&&(E=x*(_=Math.cos(-g))-C*(y=Math.sin(-g)),T=A*_-P*y,D=b*_-R*y,k=S*y+k*_,x=E,A=T,b=D),l=(g=iV(A,x))*iB,g&&(E=x*(_=Math.cos(g))+A*(y=Math.sin(g)),T=M*_+w*y,A=A*_-x*y,w=w*_-M*y,x=E,M=T),h&&Math.abs(h)+Math.abs(l)>359.9&&(h=l=0,d=180-d),n=eE(Math.sqrt(x*x+A*A+b*b)),o=eE(Math.sqrt(w*w+z*z)),u=Math.abs(g=iV(M,w))>2e-4?g*iB:0,p=k?1/(k<0?-k:k):0),i.svg&&(E=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!sS(si(e,i5)),E&&e.setAttribute("transform",E))),Math.abs(u)>90&&270>Math.abs(u)&&(U?(n*=-1,u+=l<=0?180:-180,l+=l<=0?180:-180):(o*=-1,u+=u<=0?180:-180)),t=t||i.uncache,i.x=s-((i.xPercent=s&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+"px",i.y=a-((i.yPercent=a&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-a)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+"px",i.z=r+"px",i.scaleX=eE(n),i.scaleY=eE(o),i.rotation=eE(l)+"deg",i.rotationX=eE(h)+"deg",i.rotationY=eE(d)+"deg",i.skewX=u+"deg",i.skewY=c+"deg",i.transformPerspective=p+"px",(i.zOrigin=parseFloat(B.split(" ")[2])||!t&&i.zOrigin||0)&&(L[i6]=sD(B)),i.xOffset=i.yOffset=0,i.force3D=O.force3D,i.renderTransform=i.svg?sI:iU?sR:sP,i.uncache=0,i},sD=function(e){return(e=e.split(" "))[0]+" "+e[1]},sC=function(e,t,i){var s=ts(t);return eE(parseFloat(t)+parseFloat(sm(e,"x",i+"px",s)))+s},sP=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,sR(e,t)},sO="0deg",sR=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,r=i.x,n=i.y,o=i.z,l=i.rotation,h=i.rotationY,d=i.rotationX,u=i.skewX,c=i.skewY,p=i.scaleX,m=i.scaleY,f=i.transformPerspective,v=i.force3D,g=i.target,_=i.zOrigin,y="",x="auto"===v&&e&&1!==e||!0===v;if(_&&(d!==sO||h!==sO)){var A,b=parseFloat(h)*iF,S=Math.sin(b),M=Math.cos(b);r=sC(g,r,-(S*(A=Math.cos(b=parseFloat(d)*iF))*_)),n=sC(g,n,-(-Math.sin(b)*_)),o=sC(g,o,-(M*A*_)+_)}"0px"!==f&&(y+="perspective("+f+") "),(s||a)&&(y+="translate("+s+"%, "+a+"%) "),(x||"0px"!==r||"0px"!==n||"0px"!==o)&&(y+="0px"!==o||x?"translate3d("+r+", "+n+", "+o+") ":"translate("+r+", "+n+") "),l!==sO&&(y+="rotate("+l+") "),h!==sO&&(y+="rotateY("+h+") "),d!==sO&&(y+="rotateX("+d+") "),(u!==sO||c!==sO)&&(y+="skew("+u+", "+c+") "),(1!==p||1!==m)&&(y+="scale("+p+", "+m+") "),g.style[i5]=y||"translate(0, 0)"},sI=function(e,t){var i,s,a,r,n,o=t||this,l=o.xPercent,h=o.yPercent,d=o.x,u=o.y,c=o.rotation,p=o.skewX,m=o.skewY,f=o.scaleX,v=o.scaleY,g=o.target,_=o.xOrigin,y=o.yOrigin,x=o.xOffset,A=o.yOffset,b=o.forceCSS,S=parseFloat(d),M=parseFloat(u);c=parseFloat(c),p=parseFloat(p),(m=parseFloat(m))&&(p+=m=parseFloat(m),c+=m),c||p?(c*=iF,p*=iF,i=Math.cos(c)*f,s=Math.sin(c)*f,a=-(Math.sin(c-p)*v),r=Math.cos(c-p)*v,p&&(m*=iF,a*=n=Math.sqrt(1+(n=Math.tan(p-m))*n),r*=n,m&&(i*=n=Math.sqrt(1+(n=Math.tan(m))*n),s*=n)),i=eE(i),s=eE(s),a=eE(a),r=eE(r)):(i=f,r=v,s=a=0),(S&&!~(d+"").indexOf("px")||M&&!~(u+"").indexOf("px"))&&(S=sm(g,"x",d,"px"),M=sm(g,"y",u,"px")),(_||y||x||A)&&(S=eE(S+_-(_*i+y*a)+x),M=eE(M+y-(_*s+y*r)+A)),(l||h)&&(S=eE(S+l/100*(n=g.getBBox()).width),M=eE(M+h/100*n.height)),n="matrix("+i+","+s+","+a+","+r+","+S+","+M+")",g.setAttribute("transform",n),b&&(g.style[i5]=n)},sk=function(e,t,i,s,a){var r,n,o=B(a),l=parseFloat(a)*(o&&~a.indexOf("rad")?iB:1)-s,h=s+l+"deg";return o&&("short"===(r=a.split("_")[1])&&(l%=360)!=l%180&&(l+=l<0?360:-360),"cw"===r&&l<0?l=(l+36e9)%360-360*~~(l/360):"ccw"===r&&l>0&&(l=(l-36e9)%360-360*~~(l/360))),e._pt=n=new iv(e._pt,t,i,s,l,ij),n.e=h,n.u="deg",e._props.push(i),n},sz=function(e,t){for(var i in t)e[i]=t[i];return e},sL=function(e,t,i){var s,a,r,n,o,l,h,d=sz({},i._gsap),u=i.style;for(a in d.svg?(r=i.getAttribute("transform"),i.setAttribute("transform",""),u[i5]=t,s=sT(i,1),sd(i,i5),i.setAttribute("transform",r)):(r=getComputedStyle(i)[i5],u[i5]=t,s=sT(i,1),u[i5]=r),iN)(r=d[a])!==(n=s[a])&&0>"perspective,force3D,transformOrigin,svgOrigin".indexOf(a)&&(o=ts(r)!==(h=ts(n))?sm(i,a,r,h):parseFloat(r),l=parseFloat(n),e._pt=new iv(e._pt,s,a,o,l-o,iX),e._pt.u=h||0,e._props.push(a));sz(s,d)};ew("padding,margin,Width,Radius",function(e,t){var i="Right",s="Bottom",a="Left",r=(t<3?["Top",i,s,a]:["Top"+a,"Top"+i,s+i,s+a]).map(function(i){return t<2?e+i:"border"+i+e});sx[t>1?"border"+e:e]=function(e,t,i,s,a){var n,o;if(arguments.length<4)return 5===(o=(n=r.map(function(t){return sf(e,t,i)})).join(" ")).split(n[0]).length?n[0]:o;n=(s+"").split(" "),o={},r.forEach(function(e,t){return o[e]=n[t]=n[t]||n[(t-1)/2|0]}),e.init(t,o,a)}});var sU={name:"css",register:sr,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,s,a){var r,n,o,l,h,d,u,c,p,m,f,v,g,_,y,x,A,b=this._props,S=e.style,M=i.vars.startAt;for(u in iI||sr(),this.styles=this.styles||se(e),x=this.styles.props,this.tween=i,t)if("autoRound"!==u&&(n=t[u],!(eg[u]&&t2(u,t,i,s,e,a)))){if(h=typeof n,d=sx[u],"function"===h&&(h=typeof(n=n.call(i,s,e,a))),"string"===h&&~n.indexOf("random(")&&(n=tm(n)),d)d(this,e,u,n,i)&&(y=1);else if("--"===u.substr(0,2))r=(getComputedStyle(e).getPropertyValue(u)+"").trim(),n+="",tE.lastIndex=0,!tE.test(r)&&(c=ts(r),(p=ts(n))?c!==p&&(r=sm(e,u,r,p)+p):c&&(n+=c)),this.add(S,"setProperty",r,n,s,a,0,0,u),b.push(u),x.push(u,0,S[u]);else if("undefined"!==h){if(M&&u in M?(B(r="function"==typeof M[u]?M[u].call(i,s,e,a):M[u])&&~r.indexOf("random(")&&(r=tm(r)),ts(r+"")||"auto"===r||(r+=O.units[u]||ts(sf(e,u))||""),"="===(r+"").charAt(1)&&(r=sf(e,u))):r=sf(e,u),l=parseFloat(r),(m="string"===h&&"="===n.charAt(1)&&n.substr(0,2))&&(n=n.substr(2)),o=parseFloat(n),u in iY&&("autoAlpha"===u&&(1===l&&"hidden"===sf(e,"visibility")&&o&&(l=0),x.push("visibility",0,S.visibility),su(this,S,"visibility",l?"inherit":"hidden",o?"inherit":"hidden",!o)),"scale"!==u&&"transform"!==u&&~(u=iY[u]).indexOf(",")&&(u=u.split(",")[0])),f=u in iN){if(this.styles.save(u),A=n,"string"===h&&"var(--"===n.substring(0,6)){if("calc("===(n=si(e,n.substring(4,n.indexOf(")")))).substring(0,5)){var w=e.style.perspective;e.style.perspective=n,n=si(e,"perspective"),w?e.style.perspective=w:sd(e,"perspective")}o=parseFloat(n)}if(v||((g=e._gsap).renderTransform&&!t.parseTransform||sT(e,t.parseTransform),_=!1!==t.smoothOrigin&&g.smooth,(v=this._pt=new iv(this._pt,S,i5,0,1,g.renderTransform,g,0,-1)).dep=1),"scale"===u)this._pt=new iv(this._pt,g,"scaleY",g.scaleY,(m?eD(g.scaleY,m+o):o)-g.scaleY||0,iX),this._pt.u=0,b.push("scaleY",u),u+="X";else if("transformOrigin"===u){x.push(i6,0,S[i6]),n=s_(n),g.svg?sE(e,n,0,_,0,this):((p=parseFloat(n.split(" ")[2])||0)!==g.zOrigin&&su(this,g,"zOrigin",g.zOrigin,p),su(this,S,u,sD(r),sD(n)));continue}else if("svgOrigin"===u){sE(e,n,1,_,0,this);continue}else if(u in sb){sk(this,g,u,l,m?eD(l,m+n):n);continue}else if("smoothOrigin"===u){su(this,g,"smooth",g.smooth,n);continue}else if("force3D"===u){g[u]=n;continue}else if("transform"===u){sL(this,n,e);continue}}else u in S||(u=sa(u)||u);if(f||(o||0===o)&&(l||0===l)&&!iG.test(n)&&u in S)c=(r+"").substr((l+"").length),o||(o=0),p=ts(n)||(u in O.units?O.units[u]:c),c!==p&&(l=sm(e,u,r,p)),this._pt=new iv(this._pt,f?g:S,u,l,(m?eD(l,m+o):o)-l,!f&&("px"===p||"zIndex"===u)&&!1!==t.autoRound?iJ:iX),this._pt.u=p||0,f&&A!==n?(this._pt.b=r,this._pt.e=A,this._pt.r=iQ):c!==p&&"%"!==p&&(this._pt.b=r,this._pt.r=iq);else if(u in S)sv.call(this,e,u,r,m?m+n:n);else if(u in e)this.add(e,u,r||e[u],m?m+n:n,s,a);else if("parseTransform"!==u){eo(u,n);continue}f||(u in S?x.push(u,0,S[u]):"function"==typeof e[u]?x.push(u,2,e[u]()):x.push(u,1,r||e[u])),b.push(u)}}y&&im(this)},render:function(e,t){if(t.tween._time||!iL())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:sf,aliases:iY,getSetter:function(e,t,i){var s=iY[t];return s&&0>s.indexOf(",")&&(t=s),t in iN&&t!==i6&&(e._gsap.x||sf(e,"x"))?i&&iz===i?"scale"===t?i2:i1:(iz=i||{},"scale"===t?i3:i4):e.style&&!H(e.style[t])?i$:~t.indexOf("-")?i0:ir(e,t)},core:{_removeProperty:sd,_getMatrix:sw}};iP.utils.checkPrefix=sa,iP.core.getStyleSaver=se,a=ew("x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+(s="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(e){iN[e]=1}),ew(s,function(e){O.units[e]="deg",sb[e]=1}),iY[a[13]]="x,y,z,scale,scaleX,scaleY,xPercent,yPercent,"+s,ew("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(e){var t=e.split(":");iY[t[1]]=a[t[0]]}),ew("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){O.units[e]="px"}),iP.registerPlugin(sU);var sN=iP.registerPlugin(sU)||iP;sN.core.Tween,e.s(["default",()=>sN],35259)},29,e=>{"use strict";var t=e.i(24114),i=t;class s extends i.Mesh{constructor(){const e=s.SkyShader,t=new i.ShaderMaterial({name:"SkyShader",fragmentShader:e.fragmentShader,vertexShader:e.vertexShader,uniforms:i.UniformsUtils.clone(e.uniforms),side:i.BackSide,depthWrite:!1});super(new i.BoxGeometry(1,1,1),t),this.isSky=!0}}s.SkyShader={uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new i.Vector3},up:{value:new i.Vector3(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		const vec3 cameraPos = vec3( 0.0, 0.0, 0.0 );

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPos );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			// float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			// L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>


		}`};let a={default:{turbidity:10,rayleigh:3,mieCoefficient:.005,mieDirectionalG:.7,elevation:2,azimuth:180},bluesky:{turbidity:7,rayleigh:.116,mieCoefficient:.005,mieDirectionalG:.779,elevation:90,azimuth:180},greysky:{turbidity:4.8,rayleigh:4,mieCoefficient:0,mieDirectionalG:.324,elevation:24.7,azimuth:-50.1,toneMapping:"ACESFilmicToneMapping"}},r=new class{getOptions(e,t=null){var i=a[e]||a.default;return t&&(i=t),i}get(e,i=null){let a,r;(a=new s).scale.setScalar(45e4),r=new t.Vector3;let n=this.getOptions(e,i),o=a.material.uniforms;o.turbidity.value=n.turbidity,o.rayleigh.value=n.rayleigh,o.mieCoefficient.value=n.mieCoefficient,o.mieDirectionalG.value=n.mieDirectionalG;let l=t.MathUtils.degToRad(90-n.elevation),h=t.MathUtils.degToRad(n.azimuth);return r.setFromSphericalCoords(1,l,h),o.sunPosition.value.copy(r),null!=n.toneMapping&&(a.material.defines[n.toneMapping]="1.0"),a}dispose(e){e.geometry.dispose(),e.material.dispose(),e=null}};var n=t;let o=`
varying vec2 vUv;

void main() {

	vUv = uv;

	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

	gl_Position.z = gl_Position.w; // set z to camera.far

}`,l=`
uniform sampler2D map;

varying vec2 vUv;

void main() {

    gl_FragColor = texture2D(map, vUv);

    #include <colorspace_fragment>
}
`;class h extends n.ShaderMaterial{constructor(e){super({uniforms:{map:{value:e.map}},vertexShader:o,fragmentShader:l,fog:!1,transparent:!1,depthWrite:!1,side:1})}}var d=e.i(62221),u=e.i(47465),c=d,p=e.i(55003),m=t;let f=`
void main() {

   gl_Position = vec4( position.xy, 0.0,  1.0 );

   gl_Position.z = gl_Position.w;

}
`,v=`
uniform vec3 color;

void main() {


    gl_FragColor = vec4(color, 1.0);

    #include <colorspace_fragment>
}
`;class g extends m.ShaderMaterial{constructor(){super({uniforms:{color:{value:new m.Color}},vertexShader:f,fragmentShader:v,fog:!1,transparent:!0,depthWrite:!1,side:0})}setColor(e){this.uniforms.color.value.set(e)}}class _ extends c.default{constructor(e){super(p.default,new g,e.pipeLineOpts),this.isColor=!0,this.material.setColor(e.color??"#000")}updateOpts(e){this.material.setColor(e.color)}}e.i(68312);var y=t;let x=`
varying vec2 vUv;
varying vec2 ssp;


vec3 vPosModu( vec3 pos ){

	vec3 temp = vec4(modelMatrix * vec4( pos, 1.0 )).xyz;

	temp.x *= 1.1;

	return temp;
}

void main() {

  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);


  ssp = vec3(( gl_Position.xyz / gl_Position.w ) * 0.5 + 0.5).xy;

  gl_Position.z = gl_Position.w;

}`,A=`
varying vec2 vUv;
uniform vec3 floor;
uniform vec3 wall;
uniform vec3 top;
uniform vec3 horizon;
uniform float timer;
uniform float DPI;


#define MAX_PIXEL_MIX 0.01

float nrand( vec2 n )
{
	return fract(sin(dot(n.xy, vec2(12.9898, 78.233)))* 43758.5453);
}

float n4rand( vec2 n )
{
	float t = fract( timer );
	float nrnd0 = nrand( n + 0.07*t );
	float nrnd1 = nrand( n + 0.11*t );	
	float nrnd2 = nrand( n + 0.13*t );
	float nrnd3 = nrand( n + 0.17*t );
	return (nrnd0+nrnd1+nrnd2+nrnd3) / 4.0;
}
	
float getnoise(vec2 uv){
	return n4rand( uv );
}


uniform float step1;

uniform float step2;

uniform float step3;

uniform float step4;



varying vec2 ssp;
	



vec4 getColor(float y, float sstep, float sstep2){

	vec3 color = mix(top,   wall   , smoothstep(step1, sstep , y));
		 color = mix(color, horizon, smoothstep(sstep, sstep2, y));
	return vec4( mix(color, floor, smoothstep(sstep2, step4, y)), 1.0);

}

#define GRAD 4

vec3 gradientmap(vec4 c[GRAD], float l){

  vec3 r;
  for(int i = 0; i <= GRAD; i++) {
      if (i == GRAD) { 
          r = c[i-1].rgb; 
          break;
      } else if (l < c[i].a) { 
          if (i == 0) { 
              r = c[i].rgb; 
              break;
          } else { 
              
              r = mix( c[i-1].rgb, c[i].rgb, (l - c[i-1].a)/(c[i].a - c[i-1].a));
              break;
          }
      }
  }

  return r;

}



void main()

{	

	vec2 screenCoords = (gl_FragCoord.xy / gl_FragCoord.w) * 0.5 + 0.5;


	float rnd = getnoise(screenCoords);

	float perturbedFragCoordY = vUv.y + rnd * MAX_PIXEL_MIX * DPI;
	
	// vec4 diffuse    = getColor(perturbedFragCoordY, step2, step3);

	  vec4 c[4];// Array length isn't 0 inclusive :(
        c[0] = vec4(floor, step1);
        c[1] = vec4(horizon, step2);
        c[2] = vec4(wall, step3);
        c[3] = vec4(top, step4);
		vec3 diffuse = gradientmap(c,  perturbedFragCoordY);

	gl_FragColor = vec4(diffuse, 1.0);

	//gl_FragColor.rgb += rnd * MAX_PIXEL_MIX * DPI * 3.0;

     #include <colorspace_fragment>
	
}
`;var b=e.i(32845),S=e.i(35259);let M={floor:0xceb7e7,horizon:0xceb7e7,wall:8266947,top:8266947,step1:0,step2:.2,step3:.6,step4:1},w=new y.Color,E=new y.Color,T=new y.Color,D=new y.Color;class C extends y.ShaderMaterial{constructor(e){var t=Object.assign({},M,e.options);super({side:2,vertexShader:x,fragmentShader:A,transparent:!0,fog:!1,uniforms:{floor:{value:new y.Color(t.floor)},wall:{value:new y.Color(t.wall)},horizon:{value:new y.Color(t.horizon)},top:{value:new y.Color(t.top)},step1:{value:t.step1},step2:{value:t.step2},step3:{value:t.step3},step4:{value:t.step4},DPI:b.default.dpi,timer:b.default.timer}})}setColors(e){var t=Object.assign({},M,e);this.uniforms.floor.value.setHex(t.floor),this.uniforms.wall.value.setHex(t.wall),this.uniforms.horizon.value.setHex(t.horizon),this.uniforms.top.value.setHex(t.top),this.uniforms.step1.value=t.step1,this.uniforms.step2.value=t.step2,this.uniforms.step3.value=t.step3,this.uniforms.step4.value=t.step4}setColorsWithTransition(e,t=1){return new Promise((i,s)=>{var a=[];Object.assign({},M,e),w.setHex(e.floor),E.setHex(e.wall),T.setHex(e.horizon),D.setHex(e.top),a.push(this.transitionFromTo(this.uniforms.floor.value,w,t)),a.push(this.transitionFromTo(this.uniforms.wall.value,E,t)),a.push(this.transitionFromTo(this.uniforms.horizon.value,T,t)),a.push(this.transitionFromTo(this.uniforms.top.value,D,t)),Promise.all(a).then(()=>{i()})})}transitionFromTo(e,t,i){return new Promise((s,a)=>{e.tween&&(e.tween.kill(),e.tween=null),e.tween=S.default.to(e,{r:t.r,g:t.g,b:t.b,duration:i,onComplete:s})})}}let P=new class{constructor(){this.isInit=!1,this._init=!1,this._instances=[]}async get(e={}){let i=new C(e),s=new d.default(new t.SphereGeometry(50,32,32),i,{lightingMaterial:i,occlusionMaterial:new t.MeshBasicMaterial({color:0})});return s.onBeforeRender=function(e,t,i,s,a,r){this.matrixWorld.copyPosition(i.matrixWorld)},s.name="BACKGROUND",s.name="backdrop",this._instances.push(s),s}disposeAll(){let e=0;for(;e<this._instances.length;)this._instances[e].parent&&this._instances[e].parent.remove(this._instances[e]),this._instances[e].dispose(),this._instances[e].geometry.dispose(),this._instances[e]=null,e++;this._instances=[]}},O={visibleOnOcclusion:!1,visibleOnMirror:!0},R=new class{async get(e){let i,s;return null==e&&(e={type:"color"}),"color"===e.type?i=new _({color:s=new t.Color(e?.color||"#000"),pipeLineOpts:O}):"sky"===e.type?(s=await this.loadSky(e),i=this.getTextureMesh(s)):"image"===e.type?(s=await u.Subsystems.envmap.loadCubeImage(e.options),i=this.getTextureMesh(s)):"backdrop"===e.type&&(i=await P.get(e),s=await this.loadBackDrop(i,e)),i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.renderOrder=-1/0,i.name="BACKGROUND",i.frustumCulled=!1,i.backgroundType=e.type,i.getRaw=function(){return s},i}getTextureMesh(e){let i;return e.sharp?(i=new d.default(new t.SphereGeometry(2,32,32),new h({map:e.sharp}),O),e.sharp.minFilter=t.LinearFilter,e.sharp.magFilter=t.LinearFilter,e.sharp.generateMipmaps=!1,e.sharp.needsUpdate=!0,i.geometry.deleteAttribute("normal"),i.scale.z=-1,i.onBeforeRender=function(e,t,i){this.matrixWorld.copyPosition(i.matrixWorld)},i.updateMatrixWorld()):((i=new d.default(new t.BoxGeometry(1,1,1),new t.ShaderMaterial({name:"BackgroundCubeMaterial",transparent:!1,uniforms:t.UniformsUtils.clone(t.ShaderLib.backgroundCube.uniforms),vertexShader:t.ShaderLib.backgroundCube.vertexShader,fragmentShader:t.ShaderLib.backgroundCube.fragmentShader,side:t.BackSide,depthWrite:!1,fog:!1}),O)).geometry.deleteAttribute("normal"),i.geometry.deleteAttribute("uv"),i.onBeforeRender=function(e,t,i){this.matrixWorld.copyPosition(i.matrixWorld)},Object.defineProperty(i.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=1),i}async loadBackDrop(e,t){return(await u.Subsystems.envmap.loadCubeMapFromScene(e,!1)).texture}async loadSky(e){let t=r.get(e.enableSky,e.options);t.rotation.order="ZYX",t.rotation.z=Math.PI/2,t.rotation.x=Math.PI/2,t.updateMatrixWorld(!0);let i=await u.Subsystems.envmap.loadCubeMapFromScene(t,!1);return i.sky=!0,r.dispose(t),i.texture}};var I=e.i(93483),k=e.i(5814);let z={day2:{id:"day2",name:"Day2",image:k.Assets.background.day2,path:k.Assets.background.day2,format:".jpg"},day:{id:"day",name:"Day",image:k.Assets.background.day,path:k.Assets.background.day,format:".jpg"},orbit:{id:"orbit",name:"Orbit",image:k.Assets.background.orbit,path:k.Assets.background.orbit,format:".jpg"},orbit2:{id:"orbit2",name:"Orbit2",image:k.Assets.background.orbit2,path:k.Assets.background.orbit2,format:".jpg"},space:{id:"space",name:"Space",image:k.Assets.background.space,path:k.Assets.background.space,format:".jpg"},moutains:{id:"mountains",name:"Mountains",image:k.Assets.background.mountains,path:k.Assets.background.mountains,format:".jpg"},night:{id:"night",name:"Night",image:k.Assets.background.night,path:k.Assets.background.night,format:".jpg"},mud_road:{id:"mud_road",name:"Mud Road",image:k.Assets.background.mud_road,path:k.Assets.background.mud_road,format:".jpg"},custom:{id:"custom",name:"Custom"}};var L=e.i(12110);class U extends I.Component3D{_background;async init(){this.matrixAutoUpdate=!1,this.matrixWorldAutoUpdate=!1;let e=this.#e(this.data);await this.load(e),this.#t()}#i=0;async load(e){let t=this._background,i=++this.#i,s=await R.get(e);i===this.#i&&(this._background=s,t&&(this.space.remove(t),t.dispose?.()),null!=this._background&&this.space.add(this._background))}#e(e){let t=e.options;switch(t.type){case"color":return{type:"color",color:t.color};case"sky":return{type:"sky",options:structuredClone(t.skyOpts)};case"image":{let e=k.Assets.background[t.imageId]??t.imagePath??z.day2.path;return{type:"image",options:{image:e,path:e,format:t.imageFormat??z[t.imageId]?.format??".jpg"}}}case"backdrop":return{type:"backdrop",options:t.backdropOpts}}}async update(e){this._background.backgroundType==e.type&&this._background.updateOpts?this._background.updateOpts(e):await this.load(e),this.#t()}#t(){let e=this.container.byType("fog")?.[0];e?._update3D()}onDataChange(e){let t=this.#e(this.data);e.isProgress&&(t.type!=this._background.backgroundType||"color"!==t.type&&"sky"!==t.type)||this.update(t)}dispose(){this.#i=-1,(0,L.DisposePipelinesMeshes)(this._background);let e=this._background?.getRaw();e&&(e.renderTarget?.dispose?e.renderTarget?.dispose():e?.sharp?.dispose?e?.sharp?.dispose():e?.dispose&&e?.dispose()),this._background?.dispose?.(),this._background=null}setAsColor(e){this.update({type:"color",color:e})}setAsSky(e){this.update({type:"sky",options:e})}setAsImage(e,t){if(e=z[e]?.path||e,!t){let i="."+e.split(".").pop();N.includes(i)&&(t=i)}t=t||".jpg",this.update({type:"image",options:{image:e,format:t,path:e}})}}let N=[".jpg",".jpeg",".png",".hdr"];e.s(["BackgroundComponent",()=>U],29)},54512,e=>{"use strict";var t=e.i(59207),i=e.i(24114),s=e.i(41671),a=e.i(18176),r=e.i(38520),n=e.i(44);let o=`
attribute   vec3 offset;

attribute   float rotationY;

attribute   vec4 rotation;

attribute   vec3 scale;

${n.default}

#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif`,l=`
#ifndef OVERRIDE_PLUGIN_VERTEX 

    vec3 originalPosition       =  position;

    vec3 position              =  getPosition();

    vec3 normal  	            = getNormal();

#endif `,h=`
`;var d=e.i(91170);let u=`
${d.default}`,c=`
#if defined(USE_MAP) && ( defined(UV_SHIFT) )
    vec2 vMapUv = uvShift( vMapUv );
#endif`,p=`
`;class m extends r.LineBasicMaterial{constructor(e={}){let t=Object.assign({},e);null==t.defines&&(t.defines={}),t.defines.INSTANCE="",t.vertexShaderHooks={prefix:e?.vertexShaderHooks?.prefix?e.vertexShaderHooks?.prefix:o,main:e?.vertexShaderHooks?.main?e.vertexShaderHooks?.main:l,suffix:e?.vertexShaderHooks?.suffix?e.vertexShaderHooks?.suffix:h},t.fragmentShaderHooks={prefix:e?.fragmentShaderHooks?.prefix?e.fragmentShaderHooks?.prefix:u,main:e?.fragmentShaderHooks?.main?e.fragmentShaderHooks?.main:c,suffix:e?.fragmentShaderHooks?.suffix?e.fragmentShaderHooks?.suffix:p},e.plugins&&e.plugins.length>0&&(t.plugins=e.plugins),super(t)}}var f=e.i(40838),v=e.i(55815),g=e.i(19972),_=e.i(25206),y=e.i(528),x=e.i(53284),A=e.i(65334),b=e.i(51710),S=i;let M=new S.LineBasicMaterial({color:0}),w=new S.LineBasicMaterial({color:65280});new S.LineBasicMaterial({color:255});let E=Object.assign({},b.DEFAULT_STATE);class T extends S.LineSegments{constructor(e,t,i={}){let s=Object.assign({},b.DEFAULT_PIPELINE_OPTIONS);s=Object.assign(s,i),super(e,t),this.isPipeLineMesh=!0,this.useLighting=!1,this._material=t,this.pipeLineSwitch=!1,this.pipelineOptions=s,this.emitter=new x.default({scope:"engine"});var a=this.pipelineOptions.occlusionMaterial||t.occlusionMaterial;a?a!=t&&(null==a.defines&&(a.defines={}),null!=t.defines&&(a.defines=JSON.parse(JSON.stringify(a.defines)),a.defines=Object.assign(a.defines,t.defines)),a.defines.OCCLUSION=""):a=t;var r=this.pipelineOptions.mirrorMaterial||t.mirrorMaterial;r?r!=t&&(r.defines=Object.assign({},t.defines),r.defines.MIRROR=""):r=t,this.diffuseMaterials={material:t,occlusionMaterial:a,mirrorMaterial:r};const n=this.pipelineOptions.lightingMaterial||t;if(n!=t){this.useLighting=!0;var o=this.pipelineOptions.lightingOcclusionMaterial||n.occlusionMaterial||this.pipelineOptions.occlusionMaterial;o?o!=n&&(null==o.defines&&(o.defines={}),null!=n.defines&&(o.defines=JSON.parse(JSON.stringify(o.defines)),o.defines=Object.assign(o.defines,n.defines)),o.defines.OCCLUSION=""):o=n;var l=this.pipelineOptions.lightingMirrorMaterial||n.mirrorMaterial;l?l!=n&&(l.defines=Object.assign({},n.defines),l.defines.MIRROR=""):l=n,this.lightingMaterials={material:n,occlusionMaterial:o,mirrorMaterial:l}}this._addEvents(),this.material=t,this._mirrorPreviousVisibility=null,this._diffusePreviousVisibility=null,this._occlusionPreviousVisibility=null,this.currentMode=this.diffuseMaterials,this.useLighting&&!0===A.CURRENT_LIGHTING_STATE&&this._onLighting(!0)}overrideOcclusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e,this.lightingMaterials&&(this.lightingMaterials.occlusionMaterial=e)}set material(e){this._material=e,!1==this.pipeLineSwitch&&this.currentMode&&(this.currentMode.material=e)}get material(){return this._material}set diffuseMaterial(e){this.diffuseMaterials.material=e,this.material=e}get diffuseMaterial(){return this.diffuseMaterials.material}set mirrorMaterial(e){this.diffuseMaterials.mirrorMaterial=e}get mirrorMaterial(){return this.diffuseMaterials.mirrorMaterial}set occlusionMaterial(e){this.diffuseMaterials.occlusionMaterial=e}get occlusionMaterial(){return this.diffuseMaterials.occlusionMaterial}clone(){return this}_onOcclusion(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnOcclusion&&(!0==e?(this._occlusionPreviousVisibility=this.visible,this.visible=!1):this.visible=this._occlusionPreviousVisibility||this.visible),!1==this.pipelineOptions.visibleOnDiffuse&&(!0==e?(this._diffusePreviousVisibility=this.visible,this.visible=!0==this._diffusePreviousVisibility||this.visible):(this._diffusePreviousVisibility=this.visible,this.visible=!1)),this.material=e?this.currentMode.occlusionMaterial?this.currentMode.occlusionMaterial:M:this.currentMode.material,!0==e&&null!=this.pipelineOptions.overrideOcclusionMaterial&&(this.material=this.pipelineOptions.overrideOcclusionMaterial),E.occlusion=e)}_onMirror(e){this.pipeLineSwitch=e,(!0!=this.geometry.isInstancedBufferGeometry||0!=this.geometry._maxInstanceCount)&&(!1==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!1):this.visible=this._mirrorPreviousVisibility),!0==this.pipelineOptions.visibleOnMirror&&(!0==e?(this._mirrorPreviousVisibility=this.visible,this.visible=!0):(this.visible=null!=this._mirrorPreviousVisibility?this._mirrorPreviousVisibility:this.visible,this._mirrorPreviousVisibility=null)),this.material=e?this.currentMode.mirrorMaterial?this.currentMode.mirrorMaterial:w:this.currentMode.material,E.mirror=e)}_onLighting(e){this.currentMode=e?this.lightingMaterials:this.diffuseMaterials,E.lighting=e,this._onMirror(E.mirror),this._onOcclusion(E.occlusion),E.mirror||E.occlusion||(this._material=this.currentMode.material)}_addEvents(){null==this.occlusionEvent&&(this.occlusionEvent=this._onOcclusion.bind(this),g.default.on(_.EngineEvents.OCCLUSION,this.occlusionEvent)),null==this.mirrorEvent&&(this.mirrorEvent=this._onMirror.bind(this),g.default.on(_.EngineEvents.MIRROR,this.mirrorEvent)),this.useLighting&&null==this.lightingEvent&&(this.lightingEvent=this._onLighting.bind(this),g.default.on(_.EngineEvents.LIGHTING,this.lightingEvent))}_removeEvents(){this.occlusionEvent&&g.default.off(_.EngineEvents.OCCLUSION,this.occlusionEvent),this.occlusionEvent&&g.default.off(_.EngineEvents.MIRROR,this.mirrorEvent),this.lightingEvent&&g.default.off(_.EngineEvents.LIGHTING,this.lightingEvent)}destroy(){this.emitter.removeAllListeners(),this._removeEvents()}dispose(){this.destroy()}raycast(e,t){let i=this.material.linewidth;this.material.linewidth=Math.max(this.pipelineOptions.raycastLineWidth,i),super.raycast(e,t),this.material.linewidth=i}}class D extends T{constructor(e,t,i){super(e,t,i),this.baseGeometry=e,null!=i.type&&(this.instanceType=i.type),this.matrixAutoUpdate=!1,this.matrixWorldAutoUpdate=!1,this.frustumCulled=!1,this.count=-1,this.instances=[],this._isLODChild=i._isLODChild||!1,this._isLODChild||this.addEvents()}setScaleRatio(e){this._scaleRatio=e}sort(e,t=!1){if(0==this.instances.length){this.geometry._maxInstanceCount=0,this.visible=!1;return}this.geometry.copyBuffer?(this.geometry.bufferVersion!=this.geometry.copyBuffer.bufferVersion&&this.geometry.updateCopyBuffers(this.geometry.copyBuffer),this.geometry._maxInstanceCount=this.geometry.copyBuffer._maxInstanceCount,this.geometry.projMatrix=this.geometry.copyBuffer.projMatrix,this.geometry._wMatrix=this.geometry.copyBuffer._wMatrix):this.geometry.sort(this.instances,e),this.geometry.computeClosestDistance(e),0==this.geometry._maxInstanceCount?this.visible=!1:(this.visible=!0,this._closestDistance=this.geometry._closestDistance)}add(e){this.count++,null!=this._scaleRatio&&(e.scaleRatio=this._scaleRatio);let t=new y.default(this,this.geometry,this.count,e);return this.instances.push(t),t}remove(e){let t=this.instances.indexOf(e);-1!=t&&this.instances.splice(t,1)}_update(e,t,i=!1){let s=this;for(;null!==s.parent;)s=s.parent;null!=s&&s==e&&this.sort(t,i)}addEvents(){null==this.updateEvent&&(this.updateEvent=this._update.bind(this),g.default.on(_.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent))}dispose(){this.removeEvents(),super.dispose()}removeEvents(){null!=this.updateEvent&&(g.default.off(_.EngineEvents.BEFORE_SCENE_RENDER,this.updateEvent),this.updateEvent=null)}reset(){this.dispose()}}let C=[new i.Color(0xffffff),new i.Color(0xffffff),new i.Color(21247),new i.Color(4420664),new i.Color(0xffff00),new i.Color(0xffffff)],P=null,O=new i.Vector3,R=new i.Vector3,I=-1;class k{constructor(e,t=0,i=null){this.boundary=e,this.children=[],this.objects=[],this.depth=t,this.currentFrustum=null,this.parent=i,this.id=I++}split(){let e=this.boundary.min.x,t=this.boundary.min.y,s=this.boundary.min.z,a=this.boundary.max.x,r=this.boundary.max.y,n=this.boundary.max.z,o=(e+a)/2,l=(t+r)/2,h=(s+n)/2,d=this.depth+1;this.children.push(new k(new i.Box3(new i.Vector3(e,t,s),new i.Vector3(o,l,h)),d,this),new k(new i.Box3(new i.Vector3(o,t,s),new i.Vector3(a,l,h)),d,this),new k(new i.Box3(new i.Vector3(e,l,s),new i.Vector3(o,r,h)),d,this),new k(new i.Box3(new i.Vector3(o,l,s),new i.Vector3(a,r,h)),d,this),new k(new i.Box3(new i.Vector3(e,t,h),new i.Vector3(o,l,n)),d,this),new k(new i.Box3(new i.Vector3(o,t,h),new i.Vector3(a,l,n)),d,this),new k(new i.Box3(new i.Vector3(e,l,h),new i.Vector3(o,r,n)),d,this),new k(new i.Box3(new i.Vector3(o,l,h),new i.Vector3(a,r,n)),d,this))}}class z{constructor(e,t=30,s=5){const a=.5*e,r=new i.Vector3(-a,-a,-a),n=new i.Vector3(a,a,a);this.root=new k(new i.Box3(r,n)),this.root.isRoot=!0,this.capacity=t,this.maxDepth=s}insert(e,t){if(t._id=I++,!this.root.boundary.intersectsBox(e))for(;!this.root.boundary.containsBox(e);)this.expand();this._insertRecursive(this.root,{box:e,data:t})}_insertRecursive(e,t){if(e.children.length>0){for(let i of e.children)if(i.boundary.intersectsBox(t.box))return void this._insertRecursive(i,t)}if(e.objects.push(t),e.objects.length>=this.capacity&&e.depth<this.maxDepth){e.split();let t=[...e.objects];for(let i of(e.objects=[],t))this._insertRecursive(e,i)}}getBoxVertices(e){let t=e.min,s=e.max;return null==P?P=[new i.Vector3(t.x,t.y,t.z),new i.Vector3(t.x,t.y,s.z),new i.Vector3(t.x,s.y,t.z),new i.Vector3(t.x,s.y,s.z),new i.Vector3(s.x,t.y,t.z),new i.Vector3(s.x,t.y,s.z),new i.Vector3(s.x,s.y,t.z),new i.Vector3(s.x,s.y,s.z)]:(P[0].set(t.x,t.y,t.z),P[1].set(t.x,t.y,s.z),P[2].set(t.x,s.y,t.z),P[3].set(t.x,s.y,s.z),P[4].set(s.x,t.y,t.z),P[5].set(s.x,t.y,s.z),P[6].set(s.x,s.y,t.z),P[7].set(s.x,s.y,s.z)),P}query(e,t={tolerance:.05,distance:!1,position:null,transparent:!1}){return(this.nbQuery=0,this.queryOpts=t,this.currentQueryResults&&(this.currentQueryResults.same=!1),null!=this.currentFrustum&&this.areFrustumsAlmostTheSame(this.currentFrustum,e,this.queryOpts.tolerance))?this.currentQueryResults.same=!0:(null==e.containsBox&&(e.containsBox=t=>{this.nbQuery++;let i=e.planes,s=this.getBoxVertices(t);for(let e=0;e<6;e++){let t=i[e];for(let e of s)if(0>t.distanceToPoint(e))return!1}return!0}),null==this.currentFrustum?this.currentFrustum=e.clone():this.currentFrustum.copy(e),this.currentQueryResults=this._queryRecursive(this.root,e),!0==this.queryOpts.distance&&!1==this.queryOpts.transparent&&this.currentQueryResults.boxes.sort((e,t)=>e.distance-t.distance)),this.currentQueryResults}_queryRecursive(e,t,i=0){let s=[],a=[];if(e.children.length>2&&t.containsBox(e.boundary)){let t=this._collectAllData(e);s.push(...t.results),a.push(...t.boxes)}else if(this.nbQuery++,t.intersectsBox(e.boundary)){for(let t of(e.objects.length>0&&(!0==this.queryOpts.distance&&(e.boundary.getCenter(O),e.distance=this.getDistance(e.boundary,this.queryOpts.position)),a.push(e)),e.objects))s.push(t.data);for(let r of e.children){let e=this._queryRecursive(r,t,i+1);s.push(...e.results),a.push(...e.boxes)}}return{results:s,boxes:a}}_collectAllData(e){let t=[],i=[];for(let i of e.objects)t.push(i.data);for(let s of(e.objects.length>0&&(!0==this.queryOpts.distance&&(e.distance=this.getDistance(e.boundary,this.queryOpts.position)),i.push(e)),e.children)){let e=this._collectAllData(s);t.push(...e.results),i.push(...e.boxes)}return{results:t,boxes:i}}expand(){let e=new i.Box3(this.root.boundary.min.clone().multiplyScalar(2),this.root.boundary.max.clone().multiplyScalar(2)),t=this.root;t.isRoot=!1,this.root=new k(e),this.root.isRoot=!0,this.root.children.push(t),t.parent=this.root,this.updateDepths(this.root)}getDistance(e,t){if(null==e.sphere){let t=new i.Sphere;e.getBoundingSphere(t),e.sphere=t}return Math.max(0,e.sphere.center.distanceTo(t)-e.sphere.radius)}updateDepths(e,t=-1){for(let i of(e.depth=t+1,e.children))this.updateDepths(i,e.depth)}shrink(){for(this._shrinkRecursive(this.root);1===this.root.children.length&&0===this.root.objects.length;){let e=this.root.children[0];if(e)this.root=e;else break}}_shrinkRecursive(e){return e.children=e.children.filter(e=>(this._shrinkRecursive(e),e.objects.length>0||e.children.length>0)),e.children.length>0||e.objects.length>0}getBoxesWithObjects(){return this._getBoxesWithObjectsRecursive(this.root)}_getBoxesWithObjectsRecursive(e){let t=[];for(let i of e.children)t.push(...this._getBoxesWithObjectsRecursive(i));return e.objects.length>0&&t.push(e),t}buildVisualRepresentation(){this.helper&&(f.default.remove(this.helper),this.helper=null),this.helper=new i.Object3D,f.default.add(this.helper);let e=new i.BoxGeometry(1,1,1);e.computeBoundingSphere(),e.computeBoundingBox(),this.instancedBasicMaterial=new a.default({color:0xffffff,wireframe:!1,transparent:!0,opacity:.1,side:0,depthTest:!1,depthWrite:!1}),this.instancedBasicLineMaterial=new m({color:0,transparent:!0,opacity:.8,depthTest:!0,depthWrite:!1}),this.helperMesh=new v.default(new s.default(new i.BoxGeometry(1,1,1),{scale:!0,transparencySorting:!0,rotation:!0,boundingSphere:e.boundingSphere,name:"debug_boxes"}),this.instancedBasicMaterial,{visibleOnOcclusion:!1,type:"DEBUG_BOXES"}),this.helper.add(this.helperMesh);let t=new i.BufferGeometry,r=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]);return t.setIndex(new i.BufferAttribute(r,1)),t.setAttribute("position",new i.Float32BufferAttribute([.5,.5,.5,-.5,.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,-.5,-.5,.5,-.5,-.5,-.5,-.5,.5,-.5,-.5],3)),this.helperLines=new D(new s.default(t,{scale:!0,transparencySorting:!0,rotation:!0,boundingSphere:e.boundingSphere,name:"debug_boxes_lines",copyBuffer:this.helperMesh.geometry}),this.instancedBasicLineMaterial,{visibleOnOcclusion:!1,type:"DEBUG_BOXES_LINES"}),this.helper.add(this.helperLines),this.helperMesh.renderOrder=1e4,this.helperLines.renderOrder=1e4,globalThis.mmm=this.helperMesh,this._buildVisualRecursive(this.root),this.helper.setOpacity=e=>{null!=this.instancedBasicMaterial&&(null==this.instancedBasicMaterial.originalOpacity&&(this.instancedBasicMaterial.originalOpacity=this.instancedBasicMaterial.opacity),this.instancedBasicMaterial.opacity=this.instancedBasicMaterial.originalOpacity*e),null!=this.instancedBasicLineMaterial&&(null==this.instancedBasicLineMaterial.originalOpacity&&(this.instancedBasicLineMaterial.originalOpacity=this.instancedBasicLineMaterial.opacity),this.instancedBasicLineMaterial.opacity=this.instancedBasicLineMaterial.originalOpacity*e),0==e?(this.helperMesh.visible=!1,this.helperLines.visible=!1,this.helper.visible=!1):(this.helperLines.visible=!0,this.helperMesh.visible=!0,this.helper.visible=!0)},this.helper}_buildVisualRecursive(e,t=0){for(let s of(e.objects.length>0&&t>0&&(C[t]||new i.Color(0),e.boundary.getSize(O),e.boundary.getCenter(R),this.helperMesh.add({position:R,scale:O}),this.helperLines.add({position:R,scale:O})),e.children))this._buildVisualRecursive(s,t+1)}areVectorsAlmostTheSame(e,t,i){let s=e.x-t.x,a=e.y-t.y,r=e.z-t.z;return s*s+a*a+r*r<=i*i}areScalarsAlmostTheSame(e,t,i){return Math.abs(e-t)<=i}areFrustumsAlmostTheSame(e,t,i=.01){for(let s=0;s<6;s++){let a=e.planes[s],r=t.planes[s];if(!this.areVectorsAlmostTheSame(a.normal,r.normal,i)||!this.areScalarsAlmostTheSame(a.constant,r.constant,i))return!1}return!0}dispose(){this.helper&&f.default.remove(this.helper)}validateChildInParentRecursively(){return this._validateChildInParentRecursively(this.root)}_validateChildInParentRecursively(e){if(0===e.children.length)return!0;for(let t of e.children){if(!e.boundary.containsBox(t.boundary))return console.error("Child is not contained within parent!",{parent:e,child:t}),!1;if(!this._validateChildInParentRecursively(t))return!1}return!0}validateContainment(){let e=[];return this._validateContainmentRecursive(this.root,e),e}_validateContainmentRecursive(e,t){for(let i of e.objects)e.boundary.containsBox(i.box)||(i.invalid=!0,t.push(i));for(let i of e.children)this._validateContainmentRecursive(i,t)}expandOrShrinkRootAndAllDescendants(){this.expandOrShrinkNodeToContainAllDescendants(this.root)}expandOrShrinkNodeToContainAllDescendants(e){if(!e)return new i.Box3;let t=e=>{let s=new i.Box3;for(let t of(0===e.children.length&&0===e.objects.length&&s.copy(e.boundary),e.objects))s.union(t.box);for(let i of e.children){let e=t(i);s.union(e)}return s},s=t(e);for(let t of(e.boundary.copy(s),s.min.x,e.children))this.expandOrShrinkNodeToContainAllDescendants(t)}}let L=[0,150,250];class U{constructor(e={}){this.needsBuild=!1,this.options=e,this.debugMesh=null,this.builtPromise=new Promise((e,t)=>{this.builtResolve=e})}async getHelper(){return await this.builtPromise,null==this.debugMesh&&(this.debugMesh=this.octree.buildVisualRepresentation()),this.debugMesh}build(e,t){if(null==this.octree&&t.length>0){this.octree=new z(100);let a=0;for(;a<t.length;)t[a].updateFromSource(),!0==t[a].visible&&(t[a].boundingBox=t[a].getBBox(),this.octree.insert(t[a].boundingBox,t[a])),a++;this.octree.shrink(),this.octree.expandOrShrinkRootAndAllDescendants(),this.boxes=this.octree.getBoxesWithObjects(),this.octree.validateChildInParentRecursively();let r=0;for(;r<this.boxes.length;)this.boxes[r].objects.length,r++;this.octree.validateContainment();for(let t of this.boxes){let a=t.objects,r={offset:new Float32Array(Array(3*a.length))};for(let t in e.items){var i=e.items[t].type;null==i&&(i=Float32Array),r[t]=new i(Array(e.items[t].length*a.length))}var s=0;for(let e in t.objects){let i=t.objects[e].data;r.offset[3*s]=i.position.x,r.offset[3*s+1]=i.position.y,r.offset[3*s+2]=i.position.z,r.rotation[4*s]=i.rotation[0],r.rotation[4*s+1]=i.rotation[1],r.rotation[4*s+2]=i.rotation[2],r.rotation[4*s+3]=i.rotation[3],r.scale[3*s]=i.scale.x,r.scale[3*s+1]=i.scale.y,r.scale[3*s+2]=i.scale.z,r.aOpacity&&(r.aOpacity[s]=i.opacity),s++}t.bakedBuffers=r,r.offset.length}this.needsBuild=!1,this.builtResolve&&this.builtResolve()}}sort(e,i,s,a){if(this.needsBuild&&this.build(e,i),this.octree){var r;if(!0==(r=!1==t.default.shadowMap.autoUpdate?this.octree.query(s,{distance:!0,position:a,transparent:!1}):{boxes:this.boxes}).same)return;if(r.boxes,e.isLOD){let t=0;for(;t<e._lods.length;)e._lods[t].currentOpacityIndex=0,e._lods[t].currentOffsetIndex=0,e._lods[t].currentRotationIndex=0,e._lods[t].currentScaleIndex=0,e._lods[t].currentColorDebugIndex=0,e._lods[t]._maxInstanceCount=0,t++}else e.currentOpacityIndex=0,e.currentOffsetIndex=0,e.currentRotationIndex=0,e.currentScaleIndex=0,e.currentColorDebugIndex=0,e._maxInstanceCount=0;let i=0;for(;i<r.boxes.length;){let s=r.boxes[i].bakedBuffers;var n=e;e.isLOD&&null!=r.boxes[i].distance&&!1==t.default.shadowMap.autoUpdate&&(n=e._lods[this.findInterval(r.boxes[i].distance,L)]),n._maxInstanceCount+=s.offset.length/3,n.attributes.offset.array.set(s.offset,n.currentOffsetIndex),n.currentOffsetIndex+=s.offset.length,n.attributes.rotation.array.set(s.rotation,n.currentRotationIndex),n.currentRotationIndex+=s.rotation.length,n.attributes.scale.array.set(s.scale,n.currentScaleIndex),n.currentScaleIndex+=s.scale.length,n.attributes.aOpacity&&(n.attributes.aOpacity.array.set(s.aOpacity,n.currentOpacityIndex),n.currentOpacityIndex+=s.aOpacity.length),i++}let o=0,l=e.isLOD?e._lods.length:1;for(;o<l;){let t=e.isLOD?e._lods[o]:e;if(t._maxInstanceCount>0){let e=t._maxInstanceCount*t.attributes.offset.itemSize;for(let i in t.attributes.offset.clearUpdateRanges(),t.attributes.offset.addUpdateRange(0,e),t.attributes.offset.needsUpdate=!0,t.items){let e=t._maxInstanceCount*t.attributes[i].itemSize;t.attributes[i].clearUpdateRanges(),t.attributes[i].addUpdateRange(0,e),t.attributes[i].needsUpdate=!0}}o++}}}findInterval(e,t){for(let i=1;i<t.length;i++)if(e<t[i])return i-1;return t.length-1}}e.s(["default",()=>U],54512)},54420,e=>{"use strict";var t=e.i(24114),i=e.i(93483),s=e.i(67217),a=e.i(54512),r=e.i(54465);class n extends i.Component3D{grassLost=[];_factory=null;_baseComponent=null;_baseInstancedWrapper=null;octreeHelper=null;_wrappers=[];_instances=[];_colliderOpts=[];async init(){await this.setPreset(this.data.preset),!s.IS_EDIT_MODE&&null!=this._baseInstancedWrapper&&this.data.useOctreeSorting?((this.parent||!this.data.parentId)&&this._initInstanced(this._baseInstancedWrapper),this.once(this.EVENTS.ATTACHED,()=>this._initInstanced(this._baseInstancedWrapper))):await this._syncInstances()}async _initInstanced(e){if(this.updateWorldMatrix(!0,!1),!0==this.data.useOctreeSorting&&null==e.sorter){let t=new a.default;e.sorter=t,t.needsBuild=!0,this.data.debug&&(this.octreeHelper=await t.getHelper())}let t=this.data.positions.length/3;for(let i=0;i<t;i++){let t=this._computeWorldTransforms(i);if(this.data.preset.collider?.enabled==!0){let e={...this.data.preset.collider};null!=this.getCollisionMesh()&&(e.colliderMesh=this.getCollisionMesh().clone(),e.colliderMesh.position.copy(t.position),e.colliderMesh.rotation.copy(t.rotation),e.colliderMesh.scale.copy(t.scale)),this._colliderOpts.push(e)}let{position:s,rotation:a,scale:r}=t,n=e.mesh.add({position:[s.x,s.y,s.z],rotation:[a.x,a.y,a.z],scale:[r.x,r.y,r.z]});this._wrappers.push(n)}(0,s.SET_SHADOW_NEEDS_UPDATE)(!0)}_computeWorldTransforms(e){return this._dataToTransform(this.data,e,o,l,d),h.setFromEuler(l),u.compose(o,h,d),u.premultiply(this.matrixWorld),u.decompose(o,h,d),l.setFromQuaternion(h),{position:o,quaternion:h,rotation:l,scale:d}}async onDataChange(e){if(!e.isProgress)return e.prev.preset!=this.data.preset&&(this.dispose(),await this.setPreset(this.data.preset)),this._syncInstances()}async setPreset(e){null!=e&&(e.collider?.enabled==!0&&(e.collider.rigidbodyType="FIXED",this.data.collider=e.collider),this._baseComponent=await this.space.components.create(e,{transient:!0}),this._baseComponent.visible=!1,this._baseInstancedWrapper=this._baseComponent.getInstanceWrapper?.())}_getCollisionInfo(e){return this._colliderOpts}async _addItem(e={}){if(null==this._baseComponent)return;let t=await this._baseComponent.duplicate({transient:!0,overrideOpts:{position:(0,r.cloneXYZ)(e.position),rotation:(0,r.cloneXYZ)(e.rotation),scale:(0,r.cloneXYZ)(e.scale),debug:e.debug}});return this.add(t),this._instances.push(t),t}async _removeItem(e){e.destroy(),this._instances=this._instances.filter(t=>t!=e)}async _syncInstances(){if(null==this._baseComponent)return;let e=this.data.positions.length/3,t=this._instances.length;t>e&&this._instances.splice(e).forEach(e=>{e.destroy()});for(let e=0;e<t;e++){let t=this._instances[e];this._dataToTransform(this.data,e,t.position,t.rotation,t.scale)}for(let i=t;i<e;i++)this._dataToTransform(this.data,i,o,l,d),await this._addItem({position:o,rotation:l,scale:d});(0,s.SET_SHADOW_NEEDS_UPDATE)(!0)}_dataToTransform(e,t,i,s,a){let r=3*t;i.set(e.positions[r],e.positions[r+1],e.positions[r+2]),s.set(e.rotations[r],e.rotations[r+1],e.rotations[r+2]),a.set(e.scales[r],e.scales[r+1],e.scales[r+2])}_collision=null;getCollisionMesh(){return null==this._baseComponent?null:(null==this._collision&&(this._collision=this._baseComponent.getCollisionMesh()),this._collision)}dispose(){this._instances.forEach(e=>{e.destroy()}),this._wrappers.forEach(e=>{e.remove()}),this._instances=[],this._wrappers=[],this._baseComponent?.destroy(),this._baseComponent=null,(0,s.SET_SHADOW_NEEDS_UPDATE)(!0)}}let o=new t.Vector3,l=new t.Euler,h=new t.Quaternion,d=new t.Vector3,u=new t.Matrix4;e.s(["BatchComponent",()=>n])},70966,e=>{"use strict";var t=e.i(24114),i=e.i(93483);new t.Vector3;class s extends i.Component3D{_factory=null;_bird=null;constructor(e){super(e),this._factory=e.birdFactory}async init(){let{position:e,rotation:t,scale:i,opacity:s,...a}=this.data;this._bird=await this._factory.get(this.opts.space,a),this._bird.attachTo(this),this._update3D()}_update3D(){let{scale:e,opacity:t}=this.data;this._bird.opacity=t,this._bird.scale.set(e.x,e.y,e.z)}onDataChange(e){this._update3D()}_onCreateCollisionMesh(){return null}dispose(){this._bird.mesh.remove(this._bird)}}e.s(["BirdComponent",()=>s])},74640,e=>{"use strict";var t=e.i(93483),i=e.i(35259),s=e.i(24114);let a=new s.Matrix4;class r extends t.Component3D{_factory=null;_camera=null;_currentTimer=0;updateEvent=null;_splineTween=null;_splineProgress=0;_currentPosition=new s.Vector3;_currentLookAt=new s.Vector3;_previousProgress=null;_currentPositionSpline=null;_currentLookAtSpline=null;constructor(e){super(e),this._factory=e.cameraFactory}async init(){this._camera=await this._factory.get(this.opts.space,this.data),this.add(this._camera)}async _onReady(){this.update3D()}onDataChange(e){this.update3D()}update3D=()=>{let{position:e,rotation:t,scale:i,...s}=this.data;this._camera.previewSize=this.data.previewSize,this._camera.ratio=this.data.previewRatio,this.fov=this.data.fov,this._camera.updateHelper(),this._splineProgress=this.data.splineProgression,"splines"===this.data.behavior?this.setSplineCameraProgression(this._splineProgress):(this.position.copy(e),this.rotation.set(t.x,t.y,t.z))};_getSplinesComponents(){if("splines"!==this.data.behavior||!this.data.positionSpline||!this.data.lookatSpline)return null;let e=this.container.byInternalId(this.data.positionSpline),t=this.container.byInternalId(this.data.lookatSpline);return(this._currentPositionSpline!=e&&(this._currentPositionSpline?.off("data",this.update3D),this._currentPositionSpline=e,this._currentPositionSpline?.on("data",this.update3D)),this._currentLookAtSpline!=t&&(this._currentLookAtSpline?.off("data",this.update3D),this._currentLookAtSpline=t,this._currentLookAtSpline?.on("data",this.update3D)),e&&t)?{positionSpline:e,lookatSpline:t}:null}setSplineCameraProgression(e){let t=this._getSplinesComponents();if(null==t)return this._camera.rotation.set(0,0,0),this.position.copy(this.data.position),this.rotation.set(this.data.rotation.x,this.data.rotation.y,this.data.rotation.z),{position:this.position,rotation:this.rotation};if(this._previousProgress!=e){let i=t.positionSpline.getPointAt(e),s=t.positionSpline.getUtoTmapping(e),a=t.lookatSpline.getPoint(s);this.position.copy(i),this.rotation.set(0,0,0),this._camera.lookAt(a),this._currentPosition.copy(i),this._currentLookAt.copy(a)}return{position:this._currentPosition,rotation:this._camera.rotation,target:this._currentLookAt}}_lookAt(e,t,i){a.lookAt(i,t,e.up),e.quaternion.setFromRotationMatrix(a)}setSplineCameraProgressionAtIndex(e){let t=this._getSplinesComponents();if(null==t)return this._camera.rotation.set(0,0,0),this.position.copy(this.data.position),this.rotation.set(this.data.rotation.x,this.data.rotation.y,this.data.rotation.z),{position:this.position,rotation:this.rotation};var i=t.positionSpline.getPointAtIndex(e),s=t.lookatSpline.getPointAtIndex(e);return this.position.copy(i),this.rotation.set(0,0,0),this._camera.lookAt(s),{position:this.position,rotation:this._camera.rotation,target:s}}playSpline({from:e=0,to:t=1,duration:s=this.data.splineDuration}={}){if(this.stopSpline(),!this._getSplinesComponents())return void console.error("No spline components to play");let a={progress:e};this._splineTween=i.default.to(a,{progress:t,duration:s,ease:"none",onUpdate:()=>{this.setSplineCameraProgression(a.progress)}})}getSplineIndexCount(){let e=this._getSplinesComponents();return null==e?0:e.positionSpline.getPoints().length}stopSpline(){this._splineTween?.kill()}set previewRatio(e){this._camera.ratio=e}get previewRatio(){return this._camera.ratio}set previewSize(e){this._camera.previewSize=e}get previewSize(){return this._camera.previewSize}set fov(e){this._camera.fov=e,this._camera.updateProjectionMatrix()}get fov(){return this._camera.fov}_toggleHelper(e){this._camera.toggleHelper(e)}_togglePreview=!1;get togglePreview(){return this._togglePreview}set togglePreview(e){this._togglePreview=e,this._camera.togglePreview(e)}set lockMode(e){this._camera.lockMode=e}get lockMode(){return this._camera.lockMode}onSelectedChanged(e){!0==e||this.stopSpline()}getData=()=>({position:this._currentPosition,rotation:this._camera.rotation,target:this._currentLookAt,fov:this._camera.fov});dispose(){this._camera.dispose()}}e.s(["CameraComponent",()=>r])},20321,e=>{"use strict";var t=e.i(24114),i=e.i(93483);new t.Vector3;class s extends i.Component3D{_factory=null;_cloud=null;constructor(e){super(e),this._factory=e.cloudFactory}async init(){let{position:e,rotation:t,scale:i,...s}=this.data;this._cloud=await this._factory.get(this.opts.space,s),this._cloud.attachTo(this),this._update3D()}_update3D(){this._cloud.opacity=this.data.opacity,this._factory.setAtlas(this._cloud,this.data)}onDataChange(e){this._update3D()}getInstanceWrapper(){return this._cloud}collision=null;dispose(){this._cloud.mesh.remove(this._cloud)}}e.s(["CloudComponent",()=>s])},96099,e=>{"use strict";var t=e.i(24114),i=e.i(93483);new t.Vector3;class s extends i.Component3D{_factory=null;_dialog=null;constructor(e){super(e),this._factory=e.dialogFactory}async init(){let{position:e,rotation:t,scale:i,...s}=this.data;this.data.parent=this,this._dialog=await this._factory.get(this.opts.space,this.data),this.position.copy(e),this.scale.copy(i),this.add(this._dialog),this.data.billboard?this.onBeforeRender=()=>{this.rotation.set(0,0,0),this._dialog.rotation.set(0,0,0)}:this.rotation.set(t.x,t.y,t.z)}showScript(e){return this._dialog.showScript(e)}_getBBoxImp(e){let t=this._dialog.text.size;return e.min.set(t.x.min,t.y.min,0),e.max.set(t.x.max,t.y.max,0),e}getDimensions(){let e=new t.Vector3,i=this._dialog.text.size;return e.set(i.width,i.height,0),e}dispose(){this._dialog.dispose()}}e.s(["DialogComponent",()=>s])},12679,e=>{"use strict";var t=e.i(24114),i=t;let s=`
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
}`,a=`
varying vec2 vUv;

uniform sampler2D tInput;

varying vec3 vEye;


#define FADE_DISTANCE_MIN  30.0
#define FADE_DISTANCE_MAX  100.0

#include <fog_pars_fragment>


void main(){

    gl_FragColor = texture2D( tInput, vUv );

    if( gl_FragColor.a < 0.01 ) {
        discard;
    }

    #include <fog_fragment>

    #include <colorspace_fragment>
}`;var r=e.i(32845);class n extends i.ShaderMaterial{constructor(e={}){var t={};t.vertexShader=s,t.fragmentShader=a,t.uniforms={tInput:{value:e.texture},timer:r.default.timer},t.uniforms=Object.assign(t.uniforms,i.UniformsLib.fog),t.transparent=!0,t.side=2,t.fog=!0,super(t)}}var o=e.i(55815),l=e.i(41671),h=e.i(3056),d=e.i(19972),u=e.i(25206),c=e.i(35259);let p={spawnDistance:2,decaySpeed:1.5,randomXZ:.9,spawnSource:{x:0,y:0,z:0},scale:1,condition:null},m=[{x:.5,y:.5,z:0,w:0},{x:.5,y:.5,z:0,w:.5},{x:.5,y:.5,z:.5,w:.5},{x:.5,y:.5,z:.5,w:0}],f=0,v=new t.Vector3,g=new t.Vector3,_=new t.Vector3;class y{constructor(e,t={}){this.mesh=e,this.data=Object.assign(p,t),this.target=this.data.target,this.lastPos={x:this.target.position.x,y:this.target.position.y,z:this.target.position.z},this.activeWrappers=[],this.addEvents()}update(){if(null!=this.data.condition&&!1==this.data.condition())return;let e=this.calculateDistance(this.lastPos,this.target.position);if(v.copy(this.target.position),e>this.data.spawnDistance){var t=(.5*Math.random()+.3)*this.data.scale;_.subVectors(v,g).normalize();let e=this.mesh.add({position:{x:this.target.position.x+(Math.random()-Math.random())*this.data.randomXZ+this.data.spawnSource.x,y:this.target.position.y+this.data.spawnSource.y,z:this.target.position.z+(Math.random()-Math.random())*this.data.randomXZ+this.data.spawnSource.z},rotationY:2*Math.PI*Math.random(),scale:{x:t,y:t,z:t},atlas:m[f++%3]});this.decay(e,{direction:_}),this.lastPos={x:this.target.position.x,y:this.target.position.y,z:this.target.position.z}}g.copy(this.target.position)}decay(e,t){let i={scale:e.scale.x,finalScale:0,posX:e.position.x,posY:e.position.y,posZ:e.position.z};e.tween=c.default.to(i,{posX:i.posX+.5*t.direction.x,posY:i.posY+.5*t.direction.y+1,posZ:i.posZ+.5*t.direction.z,scale:i.finalScale,duration:this.data.decaySpeed,ease:"power4.easeOut",onUpdate:()=>{e.scale.set(i.scale,i.scale,i.scale),e.setPosition({x:i.posX,y:i.posY,z:i.posZ})},onComplete:()=>{this.activeWrappers.splice(this.activeWrappers.indexOf(e),1),e.tween=null,this.mesh.remove(e)}}),this.activeWrappers.push(e)}addEvents(){null==this.updateEvent&&(this.updateEvent=this.update.bind(this),d.default.on(u.EngineEvents.PRE_RENDER,this.updateEvent))}removeEvents(){null!=this.updateEvent&&(d.default.off(u.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null)}dispose(){this.removeEvents();let e=0;for(;e<this.activeWrappers.length;){let t=this.activeWrappers[e];null!=t.tween&&(t.tween.kill(),this.mesh.remove(t),t.tween=null),e++}this.activeWrappers=[]}calculateDistance(e,t){var i=t.x-e.x,s=t.y-e.y,a=t.z-e.z;return Math.sqrt(i*i+s*s+a*a)}}var x=e.i(5814),A=e.i(12110);let b=new class{constructor(){this.isInit=!1,this._init=!1,this._instances=[],this.mesh=null}async preload(e){let i={name:"DUST_TEXTURE",url:e||x.Assets.textures.dust3};await h.default.loadTextures([i]),this.texture=h.default.DUST_TEXTURE,this.texture.colorSpace=t.SRGBColorSpace,this.texture.needsUpdate=!0}async get(e={}){if(e.target,this._isInit&&await this.initialisation,!1==this._init&&(this._init=!0,this._isInit=!0,this.initialisation=this.preload(e.texture),await this.initialisation),null==this.mesh){let e=new t.PlaneGeometry(2,2);this.mesh=new o.default(new l.default(e,{scale:!0,boundingSphere:e.boundingSphere,transparencySorting:!0,name:"dust_geometry",rotationY:!0,atlas:!0}),new n({texture:this.texture}),{visibleOnOcclusion:!1,type:"DUST"})}let i=new y(this.mesh,e);return this._instances.push(i),i}disposeAll(){let e=0;for(;e<this._instances.length;)this._instances[e].dispose(),e++;this.instances=[],this.mesh&&((0,A.DisposePipelinesMeshes)(this.mesh,!0),this.mesh.dispose(),this.mesh=null)}};var S=e.i(93483);class M extends S.Component3D{#s=null;async init(){this.#s=await b.get(this.data),null==b.mesh.parent&&this.container.add(b.mesh)}dispose(){this.#s.dispose()}}e.s(["DustComponent",()=>M],12679)},33513,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(47465),a=e.i(19972),r=e.i(25206),n=e.i(5814);let o={studio:{id:"studio",name:"Studio",image:n.Assets.envmap.studioImg,path:n.Assets.envmap.studio,format:".hdr"},vig:{id:"vig",name:"Village",format:"hdr",image:n.Assets.envmap.vigImg,path:n.Assets.envmap.vig},fields:{id:"fields",name:"Fields",image:n.Assets.envmap.fieldsImg,path:n.Assets.envmap.fields,format:".hdr"}};o.studio.image,o.fields.image,o.vig.image;let l=new i.PerspectiveCamera,h=new class{async get(e,t){return await this.getPBREnvMap(e,t)}async getPBREnvMap(e,t){let i;if("image"===e.type){let t=o[e.imageId],a=n.Assets.envmap[e.imageId]??e.imagePath??t?.path,r=e.imageFormat??t?.format,l=t?.image??e.imagePath;i=await s.Subsystems.envmap.loadCubeImage({path:a,format:r,image:l})}else t.updateMatrixWorld(!0),a.default.emit(r.EngineEvents.BEFORE_SCENE_RENDER,t,l,!0),i=(await s.Subsystems.envmap.loadCubeMapFromScene(t,!1,e)).texture,t.position.set(0,0,0);return i}};var d=e.i(67217),u=e.i(90587),c=e.i(35259);class p extends t.Component3D{_envMap=null;async init(){await this._update3D()}_abort=null;async _update3D(){this._abort?.abort();let e=this._abort=new AbortController;await c.default.delayedCall(0,()=>{});let t=await h.get(this.data.options,this.space);!e.signal.aborted&&(this._disposeEnvMap(),this._envMap=t,this.space.scene.environment=this._envMap,d.FBO_DEBUG&&u.default.attach(t,"envMap"))}onDataChange(e){e.isProgress||this._update3D()}_disposeEnvMap(){this._envMap?.dispose(),this._envMap?.renderTarget&&this._envMap?.renderTarget.dispose(),d.FBO_DEBUG&&(u.default.hideAll(),u.default.detach(this._envMap,"envMap"))}dispose(){this._disposeEnvMap(),this.space.scene.environment=null}}e.s(["EnvmapComponent",()=>p],33513)},47367,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(32845);class a extends i.Fog{constructor(e,t){e?.isColor?super(e.getHex(),t?.near,t?.far):super(0xffffff,t?.near,t?.far),this.fogFadeColor=new i.Color(t?.fadeColor??347507),this.fogTexture=e?.isColor?null:e??null,s.default.fogFadeColor.value.copy(this.fogFadeColor),s.default.fogTexture.value=this.fogTexture;const a=function(e){let t=function(e){if(null==e)return null;if("number"==typeof e?.image?.height)return e.image.height;if(Array.isArray(e?.image)&&null!=e.image[0]){let t=e.image[0];if("number"==typeof t?.height)return t.height}return"number"==typeof e?.image?.image?.height?e.image.image.height:"number"==typeof e?.source?.data?.height?e.source.data.height:null}(e);if(null==t||t<=0)return null;let i=Math.log2(t)-2;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:1/t,maxMip:i}}(this.fogTexture);null!=a?(s.default.fogTextureEnabled.value=1,s.default.fogTextureCubeUVSize.value.set(a.texelWidth,a.texelHeight,a.maxMip)):(s.default.fogTextureEnabled.value=0,s.default.fogTextureCubeUVSize.value.set(0,0,0))}}let r=new class{get(e,t,i=0){let s=structuredClone(t);null==e&&console.error("FogFactory: background is required");let r=null;return null!=i&&i>1400&&(null==s.fog||s?.fog?.enabled==!1||s?.fog?.enabled==!0&&s?.fog.far>1400)&&(s.fog={enabled:!0,near:800,far:1400,fadeColor:s?.fog.color},s.near=.5),s?.enabled==!0&&(r=new a(e,s)),r}};class n extends t.Component3D{_fog;async init(){this._update3D()}onDataChange(e){e.prev.enabled!==this.data.enabled?this._update3D():null!=this._fog&&(this._fog.near=this.data.near,this._fog.far=this.data.far,e.prev.fadeColor!==this.data.fadeColor&&(this._fog.fogFadeColor.set(this.data.fadeColor),s.default.fogFadeColor.value.copy(this._fog.fogFadeColor)))}_update3D(){this._fog=r.get(this.container.background._background?.getRaw(),this.data,0),this.space.scene.fog=this._fog}dispose(){this._fog=null,this.space.scene.fog=null}}e.s(["FogComponent",()=>n],47367)},20002,e=>{"use strict";var t=e.i(93483);class i extends t.Component3D{_factory=null;_godray=null;constructor(e){super(e),this._factory=e.godrayFactory}async init(){let{position:e,rotation:t,scale:i,...s}=this.data;this._godray=await this._factory.get(this.opts.space,s),this._godray.attachTo(this),this._update3D()}_update3D(){this._godray.opacity=this.data.opacity,this._godray.color.set(this.data.color)}onDataChange(e){this._update3D()}_onCreateCollisionMesh(){let e=this._godray.buildCollisionMesh();return e.visible=!1,this.add(e),e}dispose(){this._godray.remove()}}e.s(["GodrayComponent",()=>i])},47021,e=>{"use strict";var t=e.i(24114),i=e.i(93483);new t.Vector3;class s extends i.Component3D{_factory=null;_grass=null;constructor(e){super(e),this._factory=e.grassFactory}async init(){let{position:e,rotation:t,scale:i,...s}=this.data;this._grass=this._factory.get(this.data),this._grass.wrapper.attachTo(this),this.update3D()}update3D(){let{position:e,rotation:t,scale:i}=this.data;this.position.set(e.x,e.y,e.z),this.rotation.set(t.x,t.y,t.z),this.scale.set(i.x,i.y,i.z),this._factory.update(this._grass,this.data)}getInstanceWrapper(){return this._grass.wrapper}updateFromSource(){this._grass.updateFromSource()}collision=null;getCollisionMesh(){return null==this.collision&&(this.collision=this._grass.buildCollisionMesh(),this.collision.visible=!1,this.add(this.collision)),this.collision}onDataChange(e){this.update3D()}updateColors(){this._factory.update(this._grass,this.data)}dispose(){this._grass.destroy()}}e.s(["GrassComponent",()=>s])},76005,e=>{"use strict";var t=e.i(24114),i=e.i(48866);let s=new t.Vector3,a=new t.Quaternion,r=new t.Vector3,n=new t.Vector3;class o extends t.Object3D{constructor(e=document.createElement("div")){super(),this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="all",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&null!==e.element.parentNode&&e.element.parentNode.removeChild(e.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}}o.prototype.isCSS3DObject=!0,(class extends o{constructor(e){super(e),this.rotation2D=0}copy(e,t){return super.copy(e,t),this.rotation2D=e.rotation2D,this}}).prototype.isCSS3DSprite=!0;let l=new t.Matrix4,h=new t.Matrix4;class d{constructor(e={}){let t,o,d,u;const c=this,p={camera:{fov:0,style:""},objects:new WeakMap},m=void 0!==e.element?e.element:document.createElement("div");m.style.overflow="hidden",this.domElement=m;const f=document.createElement("div");function v(e){return 1e-10>Math.abs(e)?0:e}function g(e){let t=e.elements;return"matrix3d("+v(t[0])+","+v(-t[1])+","+v(t[2])+","+v(t[3])+","+v(t[4])+","+v(-t[5])+","+v(t[6])+","+v(t[7])+","+v(t[8])+","+v(-t[9])+","+v(t[10])+","+v(t[11])+","+v(t[12])+","+v(-t[13])+","+v(t[14])+","+v(t[15])+")"}function _(e){let t=e.elements;return"translate(-50%,-50%)"+("matrix3d("+v(t[0])+","+v(t[1])+","+v(t[2])+","+v(t[3])+","+v(-t[4])+","+v(-t[5])+","+v(-t[6])+","+v(-t[7])+","+v(t[8])+","+v(t[9])+","+v(t[10])+","+v(t[11])+","+v(t[12])+","+v(t[13])+","+v(t[14])+","+v(t[15]))+")"}f.style.transformStyle="preserve-3d",f.style.pointerEvents="all",m.appendChild(f),this.getSize=function(){return{width:t,height:o}},this.render=function(e,t,o){let y,x,A=t.projectionMatrix.elements[5]*u;!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),null===t.parent&&t.updateMatrixWorld(),t.isOrthographicCamera&&(y=-(t.right+t.left)/2,x=(t.top+t.bottom)/2);let b=t.isOrthographicCamera?"scale("+A+")translate("+v(y)+"px,"+v(x)+"px)"+g(t.matrixWorldInverse):"translateZ("+A+"px)"+g(t.matrixWorldInverse);var S={render:0};if(function e(t,o,d,u,m,v){if(t.isCSS3DObject){var g,y,x,A=1;null!=o.fog&&(n.setFromMatrixPosition(t.matrixWorld),g=o.fog.near*m,y=o.fog.far*m,A=(x=Math.max(0,Math.min(1,(d.position.distanceTo(n)-g)/(y-g))))*x*(3-2*x));let e=!0===t.visible&&!0===t.layers.test(d.layers)&&i.default.isInFrustum(t.glPlane);if(null!=o.fog?(t.glCache.visible=e,t.glCache.material.opacity=A):(t.glPlane.visible=e,t.glCache.visible=!1),!0===e){let e;v.render++,t.element.style.visibility="visible",t.onBeforeRender(c,o,d),t.isCSS3DSprite?(l.copy(d.matrixWorldInverse),l.transpose(),0!==t.rotation2D&&l.multiply(h.makeRotationZ(t.rotation2D)),t.matrixWorld.decompose(s,a,r),l.setPosition(s),l.scale(r),l.elements[3]=0,l.elements[7]=0,l.elements[11]=0,l.elements[15]=1,e=_(l)):e=_(t.matrixWorld);let i=t.element,n=p.objects.get(t);if(void 0===n||n.style!==e){i.style.transform=e;let s={style:e};p.objects.set(t,s)}i.parentNode!==f&&f.appendChild(i),t.onAfterRender(c,o,d)}else t.element.parentNode!==f&&f.appendChild(t.element),t.element.style.visibility="hidden"}for(let i=0,s=t.children.length;i<s;i++)e(t.children[i],o,d,u,m,v)}(e,e,t,b,o,S),S.render>0){m.style.visibility="visible";let e=(t.isPerspectiveCamera?"perspective("+A+"px) ":"")+b+"translate("+d+"px,"+u+"px)";p.camera.style!==e&&(f.style.transform=e,p.camera.style=e)}else m.style.visibility="hidden"},this.setSize=function(e,i,s=!0){t=e,o=i,d=t/2,u=o/2,s&&(m.style.width=e+"px",m.style.height=i+"px"),f.style.width=e+"px",f.style.height=i+"px"}}}e.s(["CSS3DObject",()=>o,"CSS3DRenderer",()=>d])},36182,e=>{"use strict";var t=e.i(24114),i=e.i(48866),s=e.i(25206),a=e.i(19972),r=e.i(67217),n=e.i(76005);let o=new class{constructor(){this.renderer=new n.CSS3DRenderer,this.renderer.domElement.id="CSS",this.renderer.domElement.style.position="absolute",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.top="0",this.renderer.domElement.style.backgroundColor="black",this.renderer.domElement.style.zIndex="0",this.scene=new t.Scene,this.camera=null,this.cssFactor=r.CSS_FACTOR}updateCSSCameraNearFar(e){this.camera.far=e.far*this.cssFactor,this.camera.near=e.near*this.cssFactor,this.camera.updateProjectionMatrix()}update(e,t,s){this.active&&this.scene.children.length>0&&(null==this.camera&&(this.camera=t.clone(),this.resize(),this.updateCSSCameraNearFar(t)),r.CSS_FACTOR!==this.cssFactor&&(this.cssFactor=r.CSS_FACTOR,this.updateCSSCameraNearFar(t)),this.camera.position.copy(i.default.current.position).multiplyScalar(this.cssFactor),this.camera.quaternion.copy(i.default.current.quaternion),this.scene.fog=e.fog,this.renderer.render(this.scene,this.camera,this.cssFactor))}set active(e){e!==this._active&&(this._active=e,r.CANVAS.parentElement&&(e?((0,r.SET_CSS_CANVAS)(this.renderer.domElement),r.CANVAS.parentElement.insertBefore(this.renderer.domElement,r.CANVAS),this.addEvents(),this.resize()):this.renderer.domElement.parentElement&&((0,r.SET_CSS_CANVAS)(null),this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.removeEvents())))}get active(){return this._active}resize(){this.renderer.setSize(r.REAL_VIEW.w,r.REAL_VIEW.h,!1),this.camera&&(this.camera.aspect=r.REAL_VIEW.w/r.REAL_VIEW.h,this.camera.updateProjectionMatrix())}addEvents(){null==this.resizeEvent&&(this.resizeEvent=this.resize.bind(this),a.default.on(s.EngineEvents.RESIZE,this.resizeEvent),this.resize())}removeEvents(){this.resizeEvent&&(a.default.off(s.EngineEvents.RESIZE,this.resizeEvent),this.resizeEvent=null)}add(e){this.scene.add(e)}remove(e){this.scene.remove(e)}};e.s(["default",0,o])},16571,e=>{"use strict";function t(e){if(!e)return null;for(let t of(e=e.trim(),Object.values({standard:/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([^?&\/\n\r]{11})/,short:/youtu\.be\/([^?&\/\n\r]{11})/,embed:/youtube\.com\/embed\/([^?&\/\n\r]{11})/,mobile:/m\.youtube\.com\/watch\?v=([^?&\/\n\r]{11})/,shorts:/youtube\.com\/shorts\/([^?&\/\n\r]{11})/}))){let i=e.match(t);if(i&&i[1]&&11===i[1].length)return i[1]}return null}e.s(["extractYTVideoId",()=>t])},44792,e=>{"use strict";var t=e.i(19972),i=e.i(25206),s=e.i(40838),a=e.i(32569),r=e.i(67217),n=e.i(46965),o=e.i(24114),l=e.i(80565),h=e.i(12110);let d=new o.Vector3;class u extends n.default{gain;currentDistance;refDistance;player;_audioType;_volumeRange;_volumeScale=1;_wasDisposed=!1;_baseVolume=1;_gainValue=1;_isOutsideRange=null;_rangeDebug;constructor(e){super(),this.gain=a.default.context.createGain(),this.gain.connect(a.default.getInput()),this.currentDistance=0,this.refDistance=0,this.player=e.player,this._rangeDebug=l.default.get({height:9,radius:1}),this._rangeDebug.visible=!1,s.default.add(this._rangeDebug),this._addEvents()}get muted(){return this.player.muted}set muted(e){this.player.muted=e}get volume(){return this._baseVolume}set volume(e){this._baseVolume=e,this._updateVolume()}_updateVolume(){this.player.volume=this._baseVolume*this._gainValue}_active=!1;_addEvents(){this._active||(this._active=!0,t.default.on(i.EngineEvents.LATE_UPDATE,this.onUpdate))}_removeEvents(){this._active&&(this._active=!1,t.default.off(i.EngineEvents.LATE_UPDATE,this.onUpdate))}get isOutsideRange(){return this._isOutsideRange}setAudioType(e){e!==this._audioType&&("spatial"===e?this.setSpatialAudio():"ambient"===e&&this.setConstantAudio(),this._audioType=e)}setVolumeRange(e){this._volumeRange!==e&&(this._volumeRange=e)}setSpatialAudio(){this.setVolumeRange(2),this._gainValue=0,this._updateVolume(),this.gain.gain.setValueAtTime(0,0),this._rangeDebug.visible=r.IS_EDIT_MODE||r.DEBUG_AUDIO}setConstantAudio(){this._gainValue=.5,this.gain.gain.setValueAtTime(1,0),this._rangeDebug.visible=!1,this._updateVolume()}onUpdate=()=>{if(this.player&&!this.player.paused&&!this.player.muted&&a.default.parent&&"spatial"===this._audioType&&this.parent){if(this.getWorldPosition(d),this.refDistance=this._volumeRange*this._volumeScale,this._rangeDebug.position.copy(d),this._rangeDebug.scale.set(this.refDistance,1,this.refDistance),this.currentDistance=d.distanceTo(a.default.parent.position),this.currentDistance-this.refDistance<0){this._isOutsideRange=!1;let e=this.currentDistance/this._volumeScale,t=Math.min(1,1/(.05*e*e));this.gain.gain.setTargetAtTime(t,a.default.context.currentTime,.25)}else this._isOutsideRange=!0,this.gain.gain.setTargetAtTime(0,a.default.context.currentTime,.25);this._gainValue=this.gain.gain.value,this._updateVolume()}};dispose(){this._wasDisposed||(this._wasDisposed=!0,this._removeEvents(),this.gain.disconnect(),this._rangeDebug.removeFromParent(),(0,h.disposeObject3D)(this._rangeDebug))}}class c{constructor(e){this.player=e.YTPlayer,this._playerReady=!1,this._audioReady=!1,this._muted=!1,this._paused=r.IS_EDIT_MODE||!e.autoPlay,this._volume=1,this.waitYTPlayer()}waitYTPlayer(){this.player.addEventListener("onReady",()=>{this._playerReady=!0,this.syncPlayback(),r.USER_INTERACTED.then(()=>{this.player.unMute(),this._audioReady=!0,this.syncAudio()})})}onPlayerStateChange=e=>{2!==e.data||this._paused?1===e.data&&this._paused&&(this._paused=!1):this._paused=!0};get paused(){return this._paused}get muted(){return this._muted}set muted(e){this._muted!==e&&(this._muted=e,this.syncAudio())}get currentTime(){return this.player.getCurrentTime()}set currentTime(e){this._playerReady&&this.player.seekTo(e,!0)}get volume(){return this._volume}set volume(e){this._volume!==e&&(this._volume=e,this.syncAudio())}get src(){return this.player.getVideoUrl()}set src(e){null===e?this.player.stopVideo():this.player.cueVideoByUrl(e)}async play(){this._paused&&(this._paused=!1,this.syncPlayback())}pause(){this._paused||(this._paused=!0,this.syncPlayback())}syncPlayback(){this._playerReady&&(this._paused?this.player.pauseVideo():this.player.playVideo())}syncAudio(){if(!this._audioReady)return;let e=Math.floor(100*this._volume);this._muted?this.player.mute():this.player.unMute(),this.player.setVolume(e)}}class p{component;youtubePlayer;iframe;posAudio;inputVolume;constructor(e){this.component=e,this.inputVolume=1}onGenerateIframe(){let e=this.component.urlData;if("YOUTUBE"!==e.type)return;let t=e.videoId;this.iframe=document.createElement("iframe");let i=`https://www.youtube.com/embed/${t}?autoplay=0&mute=1&playsinline=1&enablejsapi=1&rel=0&playlist=${t}&loop=1&fs=0&modestbranding=1"`;return this._setAttrs({style:"width: 100%; height: 100%",src:i,title:"YouTube video player",frameborder:"0",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"}),this.iframe.onload=async()=>{if(this.component.wasDisposed||(await p.initYoutubeAPI(),this.component.wasDisposed))return;let e=new YT.Player(this.iframe);this.youtubePlayer=new c({YTPlayer:e,autoPlay:!!this.component.data.youtubeOpts.autoPlay}),this.posAudio=new u({player:this.youtubePlayer}),this.component.add(this.posAudio),this.component.container._audioManager.addAudioSource(this.component,this.posAudio,()=>this.component.data.youtubeOpts),this._updateAudioType(),this.component.data.youtubeOpts.autoPlay&&this.youtubePlayer.play()},this.iframe}_setAttrs(e){for(let t in e)this.iframe.setAttribute(t,e[t])}static _apiReady=null;static initYoutubeAPI(){return null==this._apiReady&&(this._apiReady=new Promise(e=>{let t=document.createElement("script");t.id="iframe-youtube",t.src="https://www.youtube.com/iframe_api";let i=document.getElementsByTagName("script")[0];i.parentNode.insertBefore(t,i),window.onYouTubeIframeAPIReady=function(){e(null)}})),this._apiReady}onUpdate(){this._updateAudioType()}_updateAudioType(){null!=this.posAudio&&(this.posAudio.setAudioType(this.component.data.youtubeOpts.audioType),"spatial"===this.component.data.youtubeOpts.audioType&&this.posAudio.setVolumeRange(this.component.data.youtubeOpts.audioRange))}onDispose(){this.component.container._audioManager.removeAudioSource(this.component),this.posAudio.dispose()}}e.s(["YoutubeIframeHandler",()=>p],44792)},43795,e=>{"use strict";let t=`
#ifndef DISSOLVE

    #define DISSOLVE

    varying vec3 effectOrigin;

    varying vec3 DissolveWorldPosition;

    uniform float dissolveTimer;

    #ifdef INSTANCE

        varying float vDissolveDistance;

    #else  

        uniform float dissolveDistance;    

    #endif


    float mod289(float x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
    vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
    vec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}

    float dissolveNoise(vec3 p){
        vec3 a = floor(p);
        vec3 d = p - a;
        d = d * d * (3.0 - 2.0 * d);

        vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
        vec4 k1 = perm(b.xyxy);
        vec4 k2 = perm(k1.xyxy + b.zzww);

        vec4 c = k2 + a.zzzz;
        vec4 k3 = perm(c);
        vec4 k4 = perm(c + 1.0);

        vec4 o1 = fract(k3 * (1.0 / 41.0));
        vec4 o2 = fract(k4 * (1.0 / 41.0));

        vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
        vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

        return o4.y * d.y + o4.x * (1.0 - d.y);
    }

#endif`,i=`
#ifdef DISSOLVE 

    #ifdef INSTANCE

        float _dissolveDistance = vDissolveDistance;
    #else

        float _dissolveDistance = dissolveDistance;

    #endif

    float noise = dissolveNoise( DissolveWorldPosition + vec3(0.0, 0.0, dissolveTimer));
    float distancefromEffectOrigin = distance(DissolveWorldPosition, effectOrigin) * 8.0;
    float falloff     = step(_dissolveDistance, distancefromEffectOrigin - noise);
    float glowFalloff = step(_dissolveDistance + 0.15, distancefromEffectOrigin - noise);

    vec3 glowColor = vec3(0.2667, 0.8745, 0.6);
    #ifdef OCCLUSION
        glowColor *= 2.0;
    #endif
        
        // gl_FragColor.rgb = mix(  vec3(1.0, 0.0, 0.0),gl_FragColor.rgb, falloff );

    gl_FragColor.rgb = mix(glowColor.rgb, gl_FragColor.rgb, glowFalloff);
    // #else

    gl_FragColor.a = falloff;

    if( falloff < 0.1){

        discard;
    }

#endif

`,s=`
#ifndef DISSOLVE

    #define DISSOLVE

    varying vec3  effectOrigin;
    varying vec3  DissolveWorldPosition;
    uniform float dissolveTimer;

    #ifdef INSTANCE

        attribute float dissolveDistance;

        varying float vDissolveDistance;

    #endif

#endif

`,a=`
#ifdef DISSOLVE

    effectOrigin = vec3(0.0, 0.0, 0.0);

    #ifdef INSTANCE

        DissolveWorldPosition= (vec4( originalPosition, 1.0 )).xyz;

    #else  

        DissolveWorldPosition= (vec4( position, 1.0 )).xyz;

    #endif

    #ifdef OCCLUSION

    #endif

    #ifdef INSTANCE   

        vDissolveDistance =  dissolveDistance;

    #endif

#endif

`;var r=e.i(32845);class n{static get name(){return"DissolvePlugin"}constructor(){this.name="DissolvePlugin",this.uniforms={dissolveTimer:r.default.timer,dissolveDistance:{value:10}},this.attributes={dissolveDistance:{name:"dissolveDistance",array:[],length:1,defaultValue:10}},this.vertexShaderHooks={prefix:s,suffix:a},this.fragmentShaderHooks={prefix:t,suffix:i},this.transparent=!0}}e.s(["default",()=>n],43795)},15207,e=>{"use strict";let t=`
#ifndef ROTATE_AND_DISSOLVE

    #define ROTATE_AND_DISSOLVE

    varying vec3 vEye;
    varying vec3 rotateAndDissolveNormal;
    
    uniform float rotateAndDissolveSpeed;
    uniform float rotateAndDissolveTimer;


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
#ifdef ROTATE_AND_DISSOLVE

    #ifndef SHADOW 

        #ifdef OCCLUSION

            float rimPower = 1.0;

            float f = rimPower * abs( dot( rotateAndDissolveNormal, normalize( vEye ) ) );
            f = ( 1. - smoothstep( 0.0, 1., f ) );

            // f *= (sin(rotateAndDissolveSpeed * rotateAndDissolveTimer * 3.0) + 1.0) * 0.5;

            gl_FragColor = vec4(f, f, f, 1.0);

        #endif

        gl_FragColor.rgb = hue_shift(gl_FragColor.rgb, rotateAndDissolveTimer * rotateAndDissolveSpeed );

    #endif

#endif`,s=`
#ifndef ROTATE_AND_DISSOLVE

    #define ROTATE_AND_DISSOLVE

    varying vec3 vEye;
    varying vec3 rotateAndDissolveNormal;
    uniform float rotateAndDissolveTimer;
   

#endif

#ifndef INSTANCE 

    uniform float rotateAndDissolveAmount;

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

#else

    #define OVERRIDE_PLUGIN_VERTEX 1

    attribute float rotateAndDissolveAmount;

#endif

`,a=`

#ifdef OVERRIDE_PLUGIN_VERTEX

    vec3 originalPosition       =  position;

    vec3 position               =  getPositionWithOptions( position, scale * rotateAndDissolveAmount, rotation, offset, rotateAndDissolveTimer + rotateAndDissolveAmount * 5.0 );

    #ifndef SHADOW

        vec3 normal  	            =  getPositionWithOptions( normal, vec3(1.0), rotation, vec3(0.0), rotateAndDissolveTimer );

    #endif

#endif

`,r=`
#ifdef RAINBOW

    #ifdef OCCLUSION

        vEye = ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz;

        rotateAndDissolveNormal = rotateY(rotateAndDissolveTimer) * normal;

    #endif

#endif
`;var n=e.i(32845);class o{static get name(){return"RotateAndDissolvePlugin"}constructor(){this.name="RotateAndDissolvePlugin",this.uniforms={rotateAndDissolveSpeed:{value:4},rotateAndDissolveTimer:n.default.timer,rotateAndDissolveAmount:{value:.5}},this.attributes={rotateAndDissolveAmount:{name:"rotateAndDissolveAmount",array:[],length:1,defaultValue:1}},this.vertexShaderHooks={prefix:s,main:a,suffix:r},this.fragmentShaderHooks={prefix:t,suffix:i},this.defines={USE_NORMAL:""}}}e.s(["default",()=>o],15207)},21463,e=>{"use strict";let t=`
#ifndef SHRINK

    #define SHRINK

    varying vec3 vEye;
    varying vec3 shrinkNormal;
    
    uniform float shrinkSpeed;
    uniform float shrinkTimer;


    vec3 hue_shift(vec3 color, float dhue) {
	float s = sin(dhue);
	float c = cos(dhue);
        return (color * c) + (color * s) * mat3(
            vec3(0.167444, 0.329213, -0.496657),
            vec3(-0.327948, 0.035669, 0.292279),
            vec3(1.250268, -1.047561, -0.202707)
        ) + dot(vec3(0.299, 0.587, 0.114), color) * (1.0 - c);
    }

    #ifdef INSTANCE

       varying float vShrinkAmount;

    #endif


#endif`,i=`
#ifdef SHRINK

    #ifndef SHADOW 

        #ifdef INSTANCE 

             gl_FragColor.rgb = mix( vec3(1.0, 0.0, 0.0), gl_FragColor.rgb, vShrinkAmount);

        #endif
    #endif
#endif`,s=`
#ifndef SHRINK

    #define SHRINK

    varying vec3 vEye;
    varying vec3 shrinkNormal;
    uniform float shrinkTimer;

    #ifdef INSTANCE
        attribute float shrinkAmount;
        varying float vShrinkAmount;
    #endif

#endif


`,a=`
#ifdef INSTANCE

    vShrinkAmount = shrinkAmount;

#endif`;var r=e.i(32845);class n{static get name(){return"ShrinkPlugin"}constructor(){this.name="ShrinkPlugin",this.uniforms={shrinkSpeed:{value:4},shrinkTimer:r.default.timer,shrinkAmount:{value:.5}},this.attributes={shrinkAmount:{name:"shrinkAmount",array:[],length:1,defaultValue:1}},this.vertexShaderHooks={prefix:s,suffix:a},this.fragmentShaderHooks={prefix:t,suffix:i},this.defines={USE_NORMAL:""}}}e.s(["default",()=>n],21463)},96095,e=>{"use strict";let t=`
uniform     float grassSpeed;

// attribute   vec3 offset;

// attribute   float rotationY;

// attribute   vec4 rotation;

// attribute   vec3 scale;

float rando(vec2 n) { 
	return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}


float noise(vec2 p){
	vec2 ip = floor(p);
	vec2 u = fract(p);
	u = u*u*(3.0-2.0*u);
	
	float res = mix(
		mix(rando(ip),rando(ip+vec2(1.0,0.0)),u.x),
		mix(rando(ip+vec2(0.0,1.0)),rando(ip+vec2(1.0,1.0)),u.x),u.y);
	return res*res;
}



#ifdef USE_INSTANCE_COLOR

    #define USE_COLOR 

    attribute vec3 icolor;

#endif

#define OVERRIDE_PLUGIN_VERTEX`,i=`
#ifdef OVERRIDE_PLUGIN_VERTEX

    vec3 originalPosition       =  position;

    vec3 position               =  getPosition();

    position.x -= ( noise(position.xy * 0.02 + grassSpeed * 2.0 ) - 0.5) *  smoothstep(0.0, 1.0, uv.y) * 2.0;

    vec3 normal  	            = getNormal();

#endif
`,s=`
#ifndef SHADOW

    vColor = vColor * mix(0.2, 1.0, uv.y);

#endif
`;var a=e.i(32845);class r{static get name(){return"GrassPlugin"}constructor(){this.name="GrassPlugin",this.uniforms={grassSpeed:a.default.timer},this.defines={USE_COLOR:1},this.vertexShaderHooks={main:i,prefix:t,suffix:s},this.side=2}}e.s(["default",()=>r],96095)},83153,e=>e.a(async(t,i)=>{try{var s=e.i(24902),a=e.i(73815),r=e.i(24416),n=t([s,a,r]);[s,a,r]=n.then?(await n)():n;class o{constructor(e,t={x:1,y:0,z:0}){this.world=e,this.axis=t}add(e){if(null==e.collider.dimensions)return;e.collider.rigidBody.setAngularDamping(0),e.collider.rigidBody.translation(),e.collider.dimensions.center;let t=s.RigidBodyDesc.fixed(),i=this.world.createRigidBody(t);i.setRotation(e.collider.rigidBody.rotation(),!0),i.setTranslation(e.collider.rigidBody.translation(),!0);let n=new r.Vector3(0,0,0),o=a.JointData.revolute(n,n,this.axis);this.world.createImpulseJoint(o,e.collider.rigidBody,i,!0).configureMotorPosition(0,6,3),e.collider.rigidBody.lockTranslations(!1)}}e.s(["default",()=>o]),i()}catch(e){i(e)}},!1),30526,e=>{"use strict";var t=e.i(24114),i=e.i(44);let s=`
attribute   vec3 offset;

attribute   vec3 scale;

#ifndef ROTATING

    uniform     float timer;

#endif

attribute   vec4 rotation;

#ifndef OCCLUSION

    varying vec2 vUv;

    varying float height;

    varying float   vWorldPosition;

#endif

${i.default}

#include <fog_pars_vertex>


void main() {


    vec3 transformed              =  getPosition();

    #ifndef OCCLUSION

        vUv = uv;

        vWorldPosition  = transformed.y;

    #endif

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

    #include <worldpos_vertex>

    #include <fog_vertex>

	gl_Position = projectionMatrix * mvPosition;
}
`,a=`
#ifdef USE_MAP
	
	uniform sampler2D map;

#endif

uniform vec3 color;

#ifndef OCCLUSION

    varying vec2 vUv;
    
    varying float height;

    varying float   vWorldPosition;

#endif

#ifdef ALPHA_TEST

    uniform float alphaTest;

#endif

#include <fog_pars_fragment>
 
void main() {

	gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);

    #ifdef OCCLUSION

    #else

        gl_FragColor = vec4(color, 1.0);

        #ifdef USE_MAP

            gl_FragColor = texture2D(map, vUv);

            #ifdef ALPHA_TEST

                if(gl_FragColor.a < alphaTest ) {

                    discard;
                }

            #endif

            #ifndef PREVIEW

                gl_FragColor.rgb    *= 0.3 * smoothstep(0.0, 3.0, vWorldPosition);

            #endif


        #else 

            gl_FragColor = vec4(color, 1.0);

        #endif

        #include <fog_fragment>

    #endif

   #include <colorspace_fragment>

   
   #ifdef OCCLUSION

        // gl_FragColor.rgb = vec3(0.0, 1.0, 0.0);

        // #ifdef USE_FOG

        //     gl_FragColor.rgb *= (1.0 - fogFactor);

        // #endif

   #endif



}
`,r=`
attribute   vec3 offset;

attribute   vec3 scale;

#ifndef ROTATING

    uniform     float timer;

#endif
attribute   vec4 rotation;

varying 	vec2 vUv;

varying 	float vWorldPosition;

varying 	float vScanSize;

varying 	float nShiftPower;

#define rgb_shift_power 6.0

float rand(float n){return fract(sin(n) * 43758.5453123);}

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

#define max_flat 8.0

varying vec2 vPosUv;


${i.default}


#include <fog_pars_vertex>


void main() {

	vUv = uv;


	vec3 transformed    =  getPosition();

	vec3 tempPosition  	=   (modelMatrix * vec4(transformed, 1.0)).xyz;

	vPosUv 				= 	vec2( tempPosition.x + tempPosition.z, tempPosition.y );

	vWorldPosition  	= 	distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);


	float midZ 			=  -(modelViewMatrix * vec4(offset.xyz, 1.0)).z;


	vScanSize 			= 	smoothstep( max_flat, max_flat - 0.001, midZ);

	float mdlMidZ   	=   (modelMatrix * vec4(offset.xyz, 1.0)).z;


	nShiftPower 		= 	mix( rgb_shift_power, 0.0, when_gt(0.965, rand( floor( mdlMidZ + timer * 10.0)) ));

    #ifndef INSTANCE

        nShiftPower = 0.0;

    #endif

    vec4 mvPosition = modelViewMatrix * vec4( transformed , 1.0 );

    #include <worldpos_vertex>

    #include <fog_vertex>

	gl_Position = projectionMatrix * mvPosition;

	vWorldPosition  = distance( (modelMatrix * vec4(position, 1.0)).xz, cameraPosition.xz);
}
`,n=`
uniform sampler2D 	map;

uniform float 		timer;

varying float 		nShiftPower;

varying float 		vScanSize;

uniform float 		texture_ratio;

varying vec2 vUv;

varying vec2 vPosUv;


#define GRID_SIZE 50.0

vec3 when_gt(vec3 x, vec3 y) {
  return max(sign(x - y), 0.0);
}

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

vec3 rgbShift(vec2 uv){


	float timer = timer;

	float d1 = nShiftPower * 0.001;
	float d2 = nShiftPower * 0.002;

	vec2 q   = uv * texture_ratio;

	lowp vec3 col;	

	float x =  nShiftPower * sin(0.3*timer+q.y*21.0)*sin(0.7*timer+q.y*29.0)*sin(0.3+0.33*timer+q.y*31.0)*0.0017;

	col.r = texture2D(map,vec2(x + uv.x+ d1 ,uv.y+ d1)).x+0.05;
	col.g = texture2D(map,vec2(x + uv.x  ,uv.y- d2)).y+0.05;
	col.b = texture2D(map,vec2(x + uv.x- d2 ,uv.y    )).z+0.05;

	float nshiftQuater = nShiftPower * 0.75;
	
	col.r += 0.08*texture2D(map,nshiftQuater*vec2(x+0.025, -0.027)+ nShiftPower * vec2(uv.x+0.001,uv.y+0.001)).x;
	col.g += 0.05*texture2D(map,nshiftQuater*vec2(x-0.022, -0.02) + nShiftPower * vec2(uv.x+0.000,uv.y-0.002)).y;
	col.b += 0.08*texture2D(map,nshiftQuater*vec2(x-0.02, -0.018) + nShiftPower * vec2(uv.x-0.002,uv.y+0.000)).z;

		
	return col;
}

float scan(vec2 uv){

	vec2 q = uv * texture_ratio;

	float tt = 0.35+0.35*sin(3.5 * timer * 5.0 + vPosUv.y * GRID_SIZE );

	return  max(when_gt(tt, 0.1), 0.6);
}

vec3 grid(vec2 uv){

	float scanSize = vScanSize * GRID_SIZE;

	return when_gt(

		1.0-0.65*vec3(clamp((mod(vPosUv.x * scanSize , 2.0)-1.0)*2.0,0.0,1.0))

	, vec3(0.5));
	
}

#include <fog_pars_fragment>

void main() {


	lowp vec4 final;

	if(nShiftPower > 0.0){

		final = vec4(rgbShift(vUv), 1.0);

	}

	else {
		
		final = texture2D(map, vUv);
	}

	gl_FragColor = final;

	gl_FragColor.rgb 	   *= scan(vUv);

	// #ifndef OCCLUSION

		#ifndef MIRROR 

			#ifndef NO_GRID

				gl_FragColor.rgb 		*= grid(vUv * texture_ratio);

			#endif

		#endif

	// #endif

	#ifndef D3


	#endif

	gl_FragColor.a 		*=  min(gl_FragColor.r + gl_FragColor.g + gl_FragColor.b, 1.0);

	if( gl_FragColor.a < 0.1 ) {

		discard;
	}
	
	// final.rgb 	= mix( vec3(1.0), final.rgb , fogg);


  	#ifdef USE_FOG

  		#ifdef FOG_EXP2

  			float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

  		#else

  			float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

  		#endif

  		#ifndef OCCLUSION

	  		#ifdef USE_FOG_TEXTURE

	  			vec3 p = normalize(cameraPosition.xyz - vFogPosition.xyz);
	  		
	  			vec3 fogColor = fogTextureCubeUV( fogTexture, -p, 0.0 ).rgb;

	  			fogColor = linearToOutputTexel( vec4(fogColor, 1.0) ).rgb;

	  		#endif

  		#endif

  		gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );


  	#endif


  	#ifdef USE_FOG

  		#ifndef INSTANCE

  			fogFactor = 1.0;

  		#endif

  	#else 

  		float fogFactor = 1.0;

  	#endif


	// vec4 occlusion 	= final;

	#ifdef OCCLUSION 


		gl_FragColor.rgb 	= mix( gl_FragColor.rgb,  gl_FragColor.rgb * vec3(vUv, 1.0), 0.9 ) * max( 1.0 - fogFactor, 0.6) ;


	#else

		#ifdef MIRROR 

			gl_FragColor.rgb 	= mix( gl_FragColor.rgb,  gl_FragColor.rgb * vec3(vUv, 1.0), 0.9 ) * max( 1.0 - fogFactor, 0.6) * 1.2;

		#endif

	#endif


	#include <colorspace_fragment>



}
`;var o=e.i(32845);class l extends t.ShaderMaterial{constructor(e,i){const l=e.name;let h={vertexShader:s,fragmentShader:a,uniforms:{},transparent:!1,side:2,fog:!0,defines:[]};h.uniforms=Object.assign(h.uniforms,t.UniformsLib.fog);const d=l.toLowerCase();if(null!=e.material.map&&(h.uniforms.map={value:e.material.map},h.uniforms.map.value.needsUpdate=!0,h.uniforms.map.value.generateMipmaps=!0,h.uniforms.map.value.colorSpace=t.SRGBColorSpace,h.defines.USE_MAP=""),d.includes("screen")){h.vertexShader=r,h.fragmentShader=n,h.transparent=!0,h.defines.SCREEN="";var u=1;h.uniforms.map.value.source.data&&(u=h.uniforms.map.value.source.data.width/h.uniforms.map.value.source.data.height),h.uniforms.texture_ratio={value:u},h.uniforms.timer=o.default.timer_d2}e.material.alphaTest<1&&(h.defines.ALPHA_TEST="",h.uniforms.alphaTest={value:e.material.alphaTest}),d.includes("rotate")&&(h.defines.ROTATING=""),h.defines.INSTANCE="",super(h),this.occlusionMaterial=new t.ShaderMaterial(h),this.mirrorMaterial=new t.ShaderMaterial(h)}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}}e.s(["default",()=>l],30526)},20230,e=>{"use strict";var t=e.i(24114);let i={colors:[[.5,.2135,.039],[.0375,.243,.0355],[.0355,.261,.0335],[.0725,.2725,.0155]]},s=new class{get(e={}){this.opts=Object.assign({},i,e);let s=this.generateBlades(60,.39);return s.computeBoundingBox(),s.lod=[this.generateBlades(25,.78),this.generateBlades(15,1.3),this.generateBlades(5,1.82)],new t.Mesh(s,new t.MeshBasicMaterial({color:13056}))}generateBlades(e=180,i=.13){this.rdn=function(e){let t=Array(16),i=0;for(let e=0;e<16;e++)t[e]=439+e>>>0;return function(){let e=t[i],s=t[i+13&15],a=e^s^e<<16^s<<15,r=e<<8^a>>>13^0xfffffff&e,n=t[i+9&15]^0xfffffff&a,o=n^n<<4,l=t[i]=r^r<<18^o>>>11^0xfffffdff&o^0xfffffff&r^r<<8&0xffffff00^o<<7&0xfffff8^r>>>14^o>>>11&0xffe00000^r>>>18;return i=i+15&15,(l>>>0)/0x100000000}}(0);let s=[],a=[],r=[],n=[];for(let t=0;t<e;t++){var o=this.getRandomPointInsideCircle(2.5);let e=this.generateBlade(o,3*t,i);e.verts.forEach(e=>{s.push(...e.pos),r.push(...e.color),n.push(...e.uv)}),e.indices.forEach(e=>a.push(e))}let l=new t.BufferGeometry;return l.setAttribute("position",new t.BufferAttribute(new Float32Array(s),3)),l.setAttribute("color",new t.BufferAttribute(new Float32Array(r),3)),l.setAttribute("uv",new t.BufferAttribute(new Float32Array(n),2)),l.setIndex(a),l.computeVertexNormals(),l}getRandomPointInsideCircle(e){let i=2*Math.PI*this.rdn(),s=e*Math.sqrt(this.rdn()),a=s*Math.cos(i),r=s*Math.sin(i);return new t.Vector3(a,0,r)}generateBlade(e,i,s){let a=.5*s+(this.rdn()-.5)*.25,r=1+.6*this.rdn(),n=new t.Vector3().copy(e).normalize(),o=Math.atan2(n.x,n.z),l=new t.Vector3(Math.sin(o),0,-Math.cos(o)),h=this.rdn()*Math.PI*2,d=new t.Vector3(Math.sin(h),0,-Math.cos(h)),u=new t.Vector3().addVectors(e,new t.Vector3().copy(l).multiplyScalar(a/2*1)),c=new t.Vector3().addVectors(e,new t.Vector3().copy(l).multiplyScalar(-(a/2*1))),p=new t.Vector3().addVectors(e,new t.Vector3().copy(d).multiplyScalar(.3));return p.y+=r,{verts:[{pos:u.toArray(),color:this.opts.colors[Math.floor(this.rdn()*this.opts.colors.length)],uv:[0,0]},{pos:c.toArray(),color:this.opts.colors[Math.floor(this.rdn()*this.opts.colors.length)],uv:[1,0]},{pos:p.toArray(),color:this.opts.colors[Math.floor(this.rdn()*this.opts.colors.length)],uv:[.5,1]}],indices:[i,i+1,i+2]}}};e.s(["default",0,s])},58790,e=>{"use strict";var t=e.i(24114),i=e.i(13391),s=e.i(5814);let a=new class{async get(e={}){let a=await i.default.load({url:s.Assets.models.grassLODs,name:"grassLODs"}),r=a.scene.getObjectByName("GrassLOD00").geometry;return r.computeBoundingBox(),r.translate(0,-r.boundingBox.min.y,0),r.computeBoundingBox(),r.lod=[a.scene.getObjectByName("GrassLOD01").geometry,a.scene.getObjectByName("GrassLOD02").geometry],r.lod[0].computeBoundingBox(),r.lod[0].translate(0,-r.lod[0].boundingBox.min.y,0),r.lod[0].computeBoundingBox(),r.lod[1].computeBoundingBox(),r.lod[1].translate(0,-r.lod[1].boundingBox.min.y,0),r.lod[1].computeBoundingBox(),new t.Mesh(r,new t.MeshBasicMaterial({color:13056}))}};e.s(["default",0,a])},3702,e=>e.a(async(t,i)=>{try{var s=e.i(43795),a=e.i(88970),r=e.i(15207),n=e.i(99990),o=e.i(21463),l=e.i(53868),h=e.i(96095),d=e.i(83153),u=e.i(30526),c=e.i(20230),p=e.i(58790),m=e.i(54512),f=t([d]);[d]=f.then?(await f)():f;let v={VISUALS:{DissolvePlugin:s.default,RainbowPlugin:a.default,RotateAndDissolvePlugin:r.default,ShrinkPlugin:o.default,DamagePlugin:l.default,GrassPlugin:h.default,InstanceOpacityPlugin:n.default},PHYSICS:{BalancerPhysics:d.default},MATERIALS:{ScreenMaterial:u.default},GENERATIVE:{BladeFactory:c.default,QuadFactory:p.default},SORTERS:{OctreeSorter:m.default}};e.s(["Plugins",0,v]),i()}catch(e){i(e)}},!1),14758,e=>{"use strict";function t(){return{name:"BorderPlugin",transparent:!0,attributes:{borderSize:{name:"borderSize",array:[],length:1,defaultValue:1}},fragmentShaderHooks:{prefix:`
        #define USE_COLOR
    `},vertexShaderHooks:{prefix:`
        varying float front;
        attribute float borderSize;
       

        #define USE_INSTANCE_COLOR 1.0


        attribute vec3 color;

        vec3 rgb2hsb( in vec3 c ){
            vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
            vec4 p = mix(vec4(c.bg, K.wz),
                        vec4(c.gb, K.xy),
                        step(c.b, c.g));
            vec4 q = mix(vec4(p.xyw, c.r),
                        vec4(c.r, p.yzx),
                        step(p.x, c.r));
            float d = q.x - min(q.w, q.y);
            float e = 1.0e-10;
            return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)),
                        d / (q.x + e),
                        q.x);
        }

        vec3 hsb2rgb( in vec3 c ){
            vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),
                                    6.0)-3.0)-1.0,
                            0.0,
                            1.0 );
            rgb = rgb*rgb*(3.0-2.0*rgb);
            return c.z * mix(vec3(1.0), rgb, c.y);
        }
        `,main:`

        #ifdef USE_INSTANCE_COLOR

            vColor = icolor;

        #endif

        front = step(0.1, normal.z);

        float back = 1.0 - step(-0.1, normal.z);

        float side = 1.0 - min(1.0, front + back);
    `,suffix:`
      

        vec3 hsb = rgb2hsb(icolor);

        if(hsb.z < 0.05) {

            hsb.z = hsb.z + (1.0 - side) * 0.05;
        }
        else {

            hsb.z = hsb.z - hsb.z * side * 0.1;
        }

        vColor = hsb2rgb(hsb);

       vOpacity = aOpacity * (1.0 - (step(borderSize, 0.0) * front));   
    `}}}e.s(["BorderPlugin",()=>t])},37176,e=>e.a(async(t,i)=>{try{var s=e.i(3702),a=e.i(14758),r=e.i(24114),n=e.i(55815),o=e.i(18176),l=e.i(23276),h=e.i(62057),d=e.i(41671),u=e.i(12110),c=t([s]);[s]=c.then?(await c)():c;let p=new r.Vector3,m=new r.Vector3,f=new r.Quaternion,v=new class{mesh=null;get(e){if(null===this.mesh){let t=new r.BoxGeometry(1,1,1);t.computeBoundingSphere();let i=(0,a.BorderPlugin)(),u={transparent:!0,color:0xffffff,plugins:[new s.Plugins.VISUALS.InstanceOpacityPlugin,i],alphaTest:.1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8},c=new o.default(u),p=new l.default(u);this.mesh=new n.default(new d.default(t,{scale:!0,useNormal:!0,opacity:!0,color:!0,rotation:!0,boundingSphere:t.boundingSphere,name:"border_geometry",plugins:[i]}),c,{visibleOnOcclusion:!0,type:"BORDER",lightingMaterial:p}),this.mesh.customDepthMaterial=new h.default,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,e.component.space.add(this.mesh)}let t=this.mesh.add();return t.borderOpts=e.borderOpts,t.attachTo(e.component,()=>{let e=!!t.borderOpts.hasBorder,i=t.borderOpts.scaleRatio||1,s=t.borderOpts.borderDepth||.1,a=t.borderOpts.borderSize||0;if(e){let e=m.set(i*(1+a),1+a*i,1);t.scale.x*=e.x,t.scale.y*=e.y,t.scale.z=s,f.fromArray(t.rotation),p.set(0,0,-s/2).applyQuaternion(f).add(t.position),t.position.x=p.x,t.position.y=p.y,t.position.z=p.z}else t.visible=!1,t.scale.x*=i,t.scale.z=.01}),this.updateBorder(t,e.borderOpts),t}updateBorder(e,t){e.borderOpts=t,e.setColor(t.borderColor||0),e.opacity=t.borderOpacity||1,e.borderSize=t.borderSize||0}dispose(e){this.mesh.remove(e)}disposeAll(){this.mesh.dispose(),this.mesh.removeFromParent(),(0,u.disposeObject3D)(this.mesh)}};e.s(["default",0,v]),i()}catch(e){i(e)}},!1),16290,e=>e.a(async(t,i)=>{try{var s=e.i(93483),a=e.i(24114),r=e.i(67217),n=e.i(76005),o=e.i(36182),l=e.i(16571),h=e.i(44792),d=e.i(37176),u=t([d]);[d]=u.then?(await u)():u;let c=new a.Vector3,p=new a.Vector3;class m extends s.Component3D{constructor(e){super(e)}_urlData=null;_ytHandler;cssObject;glCache;glPlane;_border;iframe;camera=null;physics=null;canvas=null;frustumChecker=null;get urlData(){return this._urlData}init=async()=>{globalThis.$iframe=this,this.canvas=document.getElementById("game-canvas"),this._urlData=this._getUrlData(this.data.url),this.generateIframe(),this.generatePlanes(),this._border=d.default.get({component:this,borderOpts:{borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderColor:this.data.borderColor,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:1}}),this.space.add(this._border.getCollisionMesh()),this._update3D(!1),this.camera=this.opts.space.camera,this.physics=this.opts.space.physics,this._addEvents()};_hasEvents=!1;_addEvents=()=>{r.IS_EDIT_MODE||this._hasEvents||(this._hasEvents=!0,r.IS_MOBILE?(window.addEventListener("touchend",this.onTouchEnd),window.addEventListener("touchstart",this.onTouchStart),window.addEventListener("touchmove",this.onTouchMove)):window.addEventListener("mousemove",this.onMouseMove))};_removeEvents=()=>{this._hasEvents&&(this._hasEvents=!1,r.IS_MOBILE?(window.removeEventListener("touchend",this.onTouchEnd),window.removeEventListener("touchstart",this.onTouchEnd),window.removeEventListener("touchmove",this.onTouchEnd)):window.removeEventListener("mousemove",this.onMouseMove))};isDragging=!1;onTouchStart=e=>{this.isDragging=!1};onTouchMove=e=>{this.isDragging=!0};onTouchEnd=e=>{if(this.isDragging){this.isDragging=!1;return}e.clientX=e.changedTouches[0].clientX,e.clientY=e.changedTouches[0].clientY,this.handleActivation(e)};onMouseMove=e=>{this.handleActivation(e)};handleActivation=e=>{if(!r.IS_MOBILE&&document.pointerLockElement===this.canvas)return;let t=this.raycast(e);t?.componentType==="iframe"?this.canvas.style.pointerEvents="none":this.canvas.style.pointerEvents="all"};mousevec=new a.Vector2;raycast=e=>{if(!this.camera||!this.physics)return;let t=this.canvas.getBoundingClientRect(),i={x:(e.clientX-t.left)/t.width*2-1,y:(e.clientY-t.top)/t.height*2-1};this.mousevec.set(i.x,-i.y),p.setFromMatrixPosition(this.camera.matrixWorld),c.set(this.mousevec.x,this.mousevec.y,.5).unproject(this.camera).sub(p).normalize();let s=this.physics.physicsRaycast({origin:p,direction:c,maxDistance:1e3});return s?s.component:null};_getUrlData(e){e=e.trim(),/^(http|https):\/\//.test(this.data.url)||(e=`https://${e}`);let t=(0,l.extractYTVideoId)(e);return t?{type:"YOUTUBE",videoId:t,url:`https://www.youtube.com/embed/${t}`}:{type:"GENERIC",url:e}}_display=!0;_setDisplay(e){r.IS_EDIT_MODE||this._display!==e&&(this._display=e,this.cssObject&&(this.cssObject.visible=e),this._display?this._addEvents():this._removeEvents())}generateIframe(){this.cssObject&&(o.default.remove(this.cssObject),this.cssObject=null,"YOUTUBE"===this._urlData.type&&(this._ytHandler?.onDispose(),this._ytHandler=null)),this.iframe&&(this.iframe.remove(),this.iframe=null),this._urlData=this._getUrlData(this.data.url),"YOUTUBE"===this._urlData.type?(this._ytHandler=new h.YoutubeIframeHandler(this),this.iframe=this._ytHandler.onGenerateIframe()):(this.iframe=document.createElement("iframe"),this.iframe.style.backgroundColor="#fff",this.iframe.src=this._urlData.url),this.iframe.style.pointerEvents="all",this.cssObject=new n.CSS3DObject(this.iframe),o.default.add(this.cssObject)}generatePlanes(){let e=new a.PlaneGeometry(1,1),t=new a.MeshBasicMaterial({color:new a.Color("black"),fog:!1,blending:a.NoBlending,opacity:0,side:a.DoubleSide});this.glPlane=new a.Mesh(e,t),this.glCache=new a.Mesh(e,new a.MeshBasicMaterial({color:new a.Color("black"),fog:!0,blending:a.NoBlending})),this.glCache.visible=!0,this.cssObject.glCache=this.glCache,this.cssObject.glPlane=this.glPlane,this.add(this.glPlane),this.add(this.glCache)}onDataChange(e){e.prev.url!==this.data.url&&(this._disposeIframe(),this.generateIframe(),this.generatePlanes()),this._update3D(e.isProgress)}_update3D(e){this.iframe.style.width=`${this.data.scale.x*r.CSS_FACTOR+0}px`,this.iframe.style.height=`${this.data.scale.y*r.CSS_FACTOR+0}px`,this.position.set(this.data.position.x,this.data.position.y,this.data.position.z),this.rotation.set(this.data.rotation.x,this.data.rotation.y,this.data.rotation.z),this.scale.set(this.data.scale.x,this.data.scale.y,this.data.scale.z),this.cssObject.position.set(this.data.position.x,this.data.position.y,this.data.position.z),this.cssObject.rotation.set(this.data.rotation.x,this.data.rotation.y,this.data.rotation.z),this.cssObject.position.multiplyScalar(r.CSS_FACTOR),this._setDisplay(this.data.display),this._ytHandler?.onUpdate(),d.default.updateBorder(this._border,{borderColor:this.data.borderColor,borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:1})}_onCreateCollisionMesh(){return this.glPlane}getCollisionMesh(){return this._border.getCollisionMesh()}_disposeIframe(){this.glPlane&&(this.glPlane.parent.remove(this.glPlane),this.glPlane.geometry.dispose(),this.glPlane.material.dispose(),this.glPlane=null),this.glCache&&(this.glCache.parent.remove(this.glCache),this.glCache.geometry.dispose(),this.glCache.material.dispose(),this.glCache=null),this.cssObject&&(o.default.remove(this.cssObject),this.cssObject=null),this.iframe&&(this.iframe.remove(),this.iframe=null),r.IS_EDIT_MODE||this._removeEvents()}dispose(){this._border.getCollisionMesh().removeFromParent(),d.default.dispose(this._border),this._disposeIframe()}}e.s(["IframeComponent",()=>m]),i()}catch(e){i(e)}},!1),51521,e=>{"use strict";var t=e.i(25206),i=e.i(19972),s=e.i(67217),a=e.i(35259),r=e.i(24114);let n=new r.Vector3,o=new r.Vector3,l=new class{_lastPlaying;_isPlaying;now;absTimer;w;h;lastW;lastH;fullFrameX;fullFrameY;timeStampTap;mousemoveRef;mousedownRef;mouseupRef;updateEvent;mouseWheelRef;keydownRef;keyupRef;pointerLockRef;dblClickRef;canvasBoundingRect;isDragging;firstTouch;endTouch;touches;multitouch;mouseMovedStorage;mouseUpStorage;mouseDownStorage;mouseClickStorage;mouseDblClickStorage;wheelStorage;mousemovePackets;keyDownBuffer;keyUpBuffer;lastMouseDown;_requestPointerLockOnClick=!1;constructor(){this._lastPlaying=!1,this._isPlaying=!1,this.now=Date.now(),this.absTimer=0,this.w=0,this.h=0,this.lastW=0,this.lastH=0,this.fullFrameX=0,this.fullFrameY=0,this.timeStampTap=null,this.mousemoveRef=this.mousemove.bind(this),this.mousedownRef=this.mousedown.bind(this),this.mouseupRef=this.mouseup.bind(this),this.updateEvent=()=>this.update(),this.mouseWheelRef=this.mouseWheel.bind(this),this.keydownRef=this.keydown.bind(this),this.keyupRef=this.keyup.bind(this),this.pointerLockRef=this.pointerLock.bind(this),this.dblClickRef=this.dblClick.bind(this),this.canvasBoundingRect={left:0,top:0,width:0,height:0},this.isDragging=!1,this.firstTouch={},this.endTouch={normalized:{x:0,y:0},raw:{x:0,y:0}},this.touches={},this.multitouch=!1,this.mouseMovedStorage=null,this.mouseUpStorage=null,this.mouseDownStorage=null,this.mouseClickStorage=null,this.mouseDblClickStorage=null,this.wheelStorage=null,this.mousemovePackets=[],this.keyDownBuffer=[],this.keyUpBuffer=[],this.lastMouseDown={normalized:{x:0,y:0},raw:{x:0,y:0}},globalThis.$mediator=this}play=()=>{this._isPlaying||(this.addEvents(),this.now=Date.now(),null!=s.FPS&&a.default.ticker.fps(s.FPS),a.default.ticker.add(this.updateEvent),this._isPlaying=!0,i.default.emit(t.EngineEvents.PLAY,null))};pause=()=>{!1!=this._isPlaying&&(this.removeEvents(),this._isPlaying=!1,i.default.emit(t.EngineEvents.PAUSE,null))};update(e=!1){let s=Date.now(),a=(s-this.now)/1e3;!0==e&&(a=0),this.now=s,this.absTimer+=a,this.processInput(),i.default.emit(t.EngineEvents.INPUT_PROCESS,a,this.absTimer),i.default.emit(t.EngineEvents.PHYSICS_UPDATE,a,this.absTimer),i.default.emit(t.EngineEvents.AFTER_PHYSICS_UPDATE,a,this.absTimer),i.default.emit(t.EngineEvents.UPDATE,a,this.absTimer),i.default.emit(t.EngineEvents.LATE_UPDATE,a,this.absTimer),i.default.emit(t.EngineEvents.PRE_RENDER,a,this.absTimer),i.default.emit(t.EngineEvents.RENDER,a,this.absTimer),i.default.emit(t.EngineEvents.POST_RENDER,a,this.absTimer)}processInput(){for(let e of this.keyDownBuffer)i.default.emit(t.EngineEvents.KEY_DOWN,e);for(let e of(this.keyDownBuffer=[],this.keyUpBuffer))i.default.emit(t.EngineEvents.KEY_UP,e);this.keyUpBuffer=[],null!=this.mouseDownStorage&&(i.default.emit(t.EngineEvents.MOUSE_DOWN,this.mouseDownStorage),this.mouseDownStorage=null),null!=this.mouseMovedStorage&&(this.mouseMovedStorage.mousemovePackets=this.mousemovePackets,i.default.emit(t.EngineEvents.MOUSE_MOVE,this.mouseMovedStorage),this.mouseMovedStorage=null,this.mousemovePackets=[]),null!=this.mouseUpStorage&&(i.default.emit(t.EngineEvents.MOUSE_UP,this.mouseUpStorage),this.mouseUpStorage=null),null!=this.mouseClickStorage&&(i.default.emit(t.EngineEvents.CLICK,this.mouseClickStorage),this.mouseClickStorage=null),null!=this.mouseDblClickStorage&&(i.default.emit(t.EngineEvents.DBL_CLICK,this.mouseDblClickStorage),this.mouseDblClickStorage=null),null!=this.wheelStorage&&(i.default.emit(t.EngineEvents.WHEEL,this.wheelStorage),this.wheelStorage=null)}addEvents(){s.IS_TOUCH?(s.CANVAS.addEventListener("touchmove",this.mousemoveRef),s.CANVAS.addEventListener("touchstart",this.mousedownRef),s.CANVAS.addEventListener("touchend",this.mouseupRef),s.CANVAS.addEventListener("touchcancel",this.mouseupRef)):(window.addEventListener("mouseleave",this.mouseLeave.bind(this)),s.CANVAS.addEventListener(t.EngineEvents.MOUSE_MOVE,this.mousemoveRef),s.CANVAS.addEventListener(t.EngineEvents.MOUSE_DOWN,this.mousedownRef),s.CANVAS.addEventListener(t.EngineEvents.MOUSE_UP,this.mouseupRef),window.addEventListener(t.EngineEvents.KEY_DOWN,this.keydownRef),window.addEventListener(t.EngineEvents.KEY_UP,this.keyupRef),s.CANVAS.addEventListener(t.EngineEvents.DBL_CLICK,this.dblClickRef),s.CANVAS.addEventListener(t.EngineEvents.WHEEL,this.mouseWheelRef,!1),document.addEventListener(t.EngineEvents.POINTER_LOCK,this.pointerLockRef))}removeEvents(){s.IS_TOUCH?(s.CANVAS.removeEventListener(t.EngineEvents.TOUCH_MOVE,this.mousemoveRef),s.CANVAS.removeEventListener(t.EngineEvents.TOUCH_START,this.mousedownRef),s.CANVAS.removeEventListener(t.EngineEvents.TOUCH_END,this.mouseupRef)):(s.CANVAS.removeEventListener(t.EngineEvents.DBL_CLICK,this.dblClickRef),s.CANVAS.removeEventListener(t.EngineEvents.MOUSE_MOVE,this.mousemoveRef),s.CANVAS.removeEventListener(t.EngineEvents.MOUSE_DOWN,this.mousedownRef),s.CANVAS.removeEventListener(t.EngineEvents.MOUSE_UP,this.mouseupRef),window.removeEventListener(t.EngineEvents.KEY_DOWN,this.keydownRef),window.removeEventListener(t.EngineEvents.KEY_UP,this.keyupRef),s.CANVAS.removeEventListener(t.EngineEvents.WHEEL,this.mouseWheelRef),document.removeEventListener(t.EngineEvents.POINTER_LOCK,this.pointerLockRef))}mousedown=e=>{if(this.isDragging=!0,!this._requestPointerLockOnClick||s.IS_TOUCH||(0,s.IS_POINTER_LOCK)()||s.CANVAS?.requestPointerLock?.(),"changedTouches"in e&&e.changedTouches){e.preventDefault();for(let t=0;t<e.changedTouches.length;t++){let i=e.changedTouches[t];this.touches[i.identifier]={startX:i.clientX,startY:i.clientY,clientX:i.clientX,clientY:i.clientY,dx:0,dy:0}}}this.timeStampTap=Date.now(),this.mouseDownStorage=this.getMouseData(e),this.lastMouseDown=this.getMouseData(e)};mouseLeave(e){!0==this.isDragging&&this.mouseup(e),i.default.emit(t.EngineEvents.MOUSE_LEAVE,e)}mouseup(e){let t;if(this.isDragging=!1,"changedTouches"in e&&e.changedTouches){e.preventDefault();for(let t=0;t<e.changedTouches.length;t++){let i=e.changedTouches[t];delete this.touches[i.identifier]}e.targetTouches.length<2&&(this.multitouch=!1)}if(this.multitouch)return;if(this.mouseUpStorage=this.getMouseData(e),e.isVR){let e=this.mouseUpStorage,t=this.lastMouseDown;n.setFromMatrixPosition(e.controller.matrixWorld),o.setFromMatrixPosition(t.controller.matrixWorld),.1>n.distanceToSquared(o)&&(this.mouseClickStorage=this.mouseUpStorage)}else{let e=this.mouseUpStorage,i=this.lastMouseDown,s=e.raw.x-i.raw.x,a=e.raw.y-i.raw.y;t=Math.sqrt(s*s+a*a)}let i=Date.now()-(this.timeStampTap??0);void 0!==t&&t<10&&i<1e3&&(this.mouseClickStorage=this.getMouseData(e))}click(e){this.mouseClickStorage=this.getMouseData(e)}mousemove(e){if("changedTouches"in e&&e.changedTouches){for(let t=0;t<e.changedTouches.length;t++){let i=e.changedTouches[t],s=this.touches[i.identifier];s&&(s.dx=i.clientX-s.clientX,s.dy=i.clientY-s.clientY,s.clientX=i.clientX,s.clientY=i.clientY)}if(this.multitouch)return}let t=this.getMouseData(e);if(!e.isVR){let e=this.lastMouseDown;t.origin={normalized:e.normalized,raw:e.raw}}this.mousemovePackets.push(t),this.mouseMovedStorage=t}pointerLock(e){i.default.emit(t.EngineEvents.POINTER_LOCK,(0,s.IS_POINTER_LOCK)())}canHandleKeyEvent(e){return e.target===s.CANVAS||e.target===s.CANVAS.parentElement||e.target===document.body||e.target!==document.activeElement}keydown(e){this.canHandleKeyEvent(e)&&this.keyDownBuffer.push(e)}keyup(e){this.canHandleKeyEvent(e)&&this.keyUpBuffer.push(e)}getMouseData(e){if(e.isVR)return{isVR:!0,isDragging:this.isDragging,controller:e.controller,index:e.index};let t=0,i=0,s=!1,a=e;if("changedTouches"in e&&e.changedTouches&&e.changedTouches[0]){e.changedTouches.length>1&&(s=!0),a=e.changedTouches[0];let r=this.touches[a.identifier];null!=r&&(t=r.dx,i=r.dy)}else t=e.movementX??0,i=e.movementY??0;let r=this.canvasBoundingRect;return{rawEvent:a,multitouch:s,isDragging:this.isDragging,time:Date.now(),normalized:{x:(a.clientX-r.left)/r.width*2-1,y:(a.clientY-r.top)/r.height*2-1},raw:{x:a.clientX,y:a.clientY,dx:t,dy:i,screenX:a.screenX,screenY:a.screenY,ctrlKey:e.ctrlKey??!1,shiftKey:e.shiftKey??!1,metaKey:e.metaKey??!1,button:a.button??0}}}dblClick(e){e.preventDefault(),this.mouseDblClickStorage=this.getMouseData(e)}mouseWheel(e){this.wheelStorage=e}resize(e){if(null!=e&&(e.w||e.h)||(e={w:this.lastW,h:this.lastH,...e}),this.w=e.w,this.h=e.h,this.fullFrameX=e.w,this.fullFrameY=e.h,null==e.force||!1==e.force){this.lastW=e.w,this.lastH=e.h;let{width:t,height:i}=function(e,t){let i=0,a=0,r=1;s.QUALITY===s.QUALITIES.MEDIUM?r=.8:s.QUALITY===s.QUALITIES.LOW&&(r=.6),(i=e*r)*(a=t*r)>63e5&&(i=3500,a=1800);let n=Math.sqrt(i*a),o=n*n,l=e,h=t;if(e*t>o){let e=h/l,t=Math.sqrt(o/((l=n)*(h=Math.floor(n*e))));l=Math.floor(l*t),h=Math.floor(h*t)}return{width:l,height:h}}(this.fullFrameX*s.DPI,this.fullFrameY*s.DPI);this.w=Math.round(t/s.DPI),this.h=Math.round(i/s.DPI)}setTimeout(()=>{this.updateCanvasBounds()}),(0,s.SET_VIEW)(this.w,this.h),(0,s.SET_REAL_VIEW)(this.fullFrameX,this.fullFrameY),(0,s.SET_ORIENTATION)(window.matchMedia("(orientation: landscape)").matches?s.LANDSCAPE:s.PORTRAIT),i.default.emit(t.EngineEvents.RESIZE,this.w,this.h),null!=s.CANVAS&&(s.CANVAS.style.width=`${this.fullFrameX}px`,s.CANVAS.style.height=`${this.fullFrameY}px`),(0,s.SET_REAL_DPI)(parseFloat((this.w/this.fullFrameX*s.DPI).toFixed(3))),!1==this._isPlaying&&this.update(!0)}updateCanvasBounds(){let e=s.CANVAS.getBoundingClientRect();this.canvasBoundingRect.left=e.left,this.canvasBoundingRect.top=e.top,this.canvasBoundingRect.width=e.width,this.canvasBoundingRect.height=e.height}set requestPointerLockOnClick(e){this._requestPointerLockOnClick=e}get requestPointerLockOnClick(){return this._requestPointerLockOnClick}};e.s(["default",0,l],51521)},46845,e=>{"use strict";var t=e.i(67217);class i{_container=null;_layers=new Map;_ensureContainer(){if(this._container)return;let e=document.getElementById("oo-ui-root");if(e){this._container=e;return}this._container=document.createElement("div"),this._container.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:100;";let i=t.CANVAS?.parentElement??document.body;i.style.position=i.style.position||"relative",i.appendChild(this._container)}createLayer(e){this._ensureContainer();let t=this._layers.get(e);return t||((t=document.createElement("div")).dataset.overlay=e,t.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;",this._container.appendChild(t),this._layers.set(e,t)),t}setContent(e,t){this.createLayer(e).innerHTML=t}removeLayer(e){let t=this._layers.get(e);t&&(t.remove(),this._layers.delete(e))}hideLayer(e){let t=this._layers.get(e);t&&(t.style.display="none")}showLayer(e){let t=this._layers.get(e);t&&(t.style.display="")}dispose(){this._layers.forEach(e=>e.remove()),this._layers.clear(),this._container?.remove(),this._container=null}}let s=new i;e.s(["default",0,s])},26349,e=>{"use strict";function t(e,t){if(1!==t&&e.data.meta?._legacyWidth){let i=e.data.scale;e.scale.set(i.x/t,i.y/t,i.z),e.userData.LEGACY_SCALE=!0}}e.s(["LEGACY_fixScale",()=>t])},38386,e=>e.a(async(t,i)=>{try{var s=e.i(93483),a=e.i(24114),r=e.i(35259),n=e.i(37176),o=e.i(48866),l=e.i(40838),h=e.i(51521),d=e.i(46845),u=e.i(67217),c=e.i(26349),p=t([n]);[n]=p.then?(await p)():p;let m="INTERACT",f="INTERACT_ENTER",v="INTERACT_EXIT",g="FULLSCREEN_OPEN",_="FULLSCREEN_CLOSE",y=new a.Vector3,x=new a.Quaternion,A=new a.Vector3,b=new a.Vector3,S=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]);class M extends s.Component3D{_imageFactory=null;_image=null;_border=null;_interaction=null;_cleanup=null;_isShowing=!1;_animating=!1;_tempMesh=null;_overlayFog=null;_starField=null;_starTrails=null;_starFieldVelocities=null;_starFieldPrevPositions=null;_keyHandler=null;_inputBlocker=null;_mouseBlocker=null;_inRange=!1;_infoVisible=!1;constructor(e){super(e),this._imageFactory=e.imageFactory}async init(){this._image=await this._imageFactory.get(this.opts.space,{...this.data});let e=this._image.mesh.baseGeometry.opts.scaleRatio;this._border=n.default.get({component:this,borderOpts:{borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderColor:this.data.borderColor,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:e}}),(0,c.LEGACY_fixScale)(this,e),this.space.add(this._border.getCollisionMesh()),this._image.attachTo(this),this.data.actionKey&&!u.IS_EDIT_MODE&&(await this._createInteraction(),this._setupKeyHandler(),this._cleanup=this.space.use({onFrame:()=>{this._updateStarField(),this._updateInfoCard()}}))}async _createInteraction(){let e={E:"KeyE",F:"KeyF",G:"KeyG",I:"KeyI"}[this.data.actionKey]||"KeyE";this._interaction=await this.space.components.create({type:"interaction",position:this.data.position,distance:this.data.focusDistance??9,atlas:`keyboard_${this.data.actionKey.toLowerCase()}`,key:e,billboard:!0}),this._interaction.scale&&this._interaction.scale.set(0,0,0),this._interaction.onInteraction?.(()=>{this._isLookedAt()&&(this.emit(m),this._animating||this._isShowing?this._isShowing&&!this._animating&&this._closeFullscreen():this._openFullscreen())}),this._interaction.onInteractEnter?.(()=>{this._inRange=!0,this.emit(f)}),this._interaction.onInteractExit?.(()=>{this._inRange=!1,this.emit(v),this._infoVisible&&(this._hideInfoCard(),this._infoVisible=!1)})}_setupKeyHandler(){this._keyHandler=e=>{"Escape"===e.code&&this._isShowing&&!this._animating&&this._closeFullscreen()},document.addEventListener("keydown",this._keyHandler)}_isLookedAt(){return o.default.current.getWorldPosition(y),o.default.current.getWorldDirection(A),b.copy(this._image.position).sub(y).normalize(),A.dot(b)>.98}get _overlayId(){return`image-${this.data.id??this.uuid}`}_showInfoCard(){let e=this.data,t=e.infoBgColor??"#091117",i=e.infoTextColor??"#ffffff",s=e.infoOpacity??75;d.default.setContent(this._overlayId,`
			<div style="position:fixed;right:15px;bottom:69px;padding:11px 22px 11px 11px;background:${t}${s>99?"":s<10?"0"+s:""+s};color:${i};border-radius:12px;display:flex;align-items:center;gap:18px;pointer-events:auto;">
				${e.actionKey?`<div style="font-size:22pt;font-weight:900;border:2px solid currentcolor;border-radius:9px;width:50px;aspect-ratio:1/1;display:flex;justify-content:center;align-items:center;">${e.actionKey}</div>`:""}
				<div style="display:flex;flex-direction:column;gap:6px;min-width:118px;">
					${e.title?`<h2 style="margin:0;font-size:14pt;">${e.title}</h2>`:""}
					${e.artist?`<span style="font-size:11pt;opacity:0.7;">${e.artist}</span>`:""}
					${e.description?`<span style="font-size:11pt;">${e.description}</span>`:""}
				</div>
			</div>
		`)}_hideInfoCard(){d.default.removeLayer(this._overlayId)}_updateInfoCard(){if(this._isShowing)return;let e=this._inRange&&this._isLookedAt();e&&!this._infoVisible?(this._showInfoCard(),this._infoVisible=!0):!e&&this._infoVisible&&(this._hideInfoCard(),this._infoVisible=!1)}_disableControls(){document.exitPointerLock(),h.default.requestPointerLockOnClick=!1,this._inputBlocker=e=>{S.has(e.code)&&(e.stopImmediatePropagation(),e.preventDefault())},document.addEventListener("keydown",this._inputBlocker,!0),document.addEventListener("keyup",this._inputBlocker,!0),this._mouseBlocker=e=>{e.stopImmediatePropagation()},u.CANVAS?.addEventListener("mousemove",this._mouseBlocker,!0),u.CANVAS?.addEventListener("mousedown",this._mouseBlocker,!0)}_enableControls(){this._inputBlocker&&(document.removeEventListener("keydown",this._inputBlocker,!0),document.removeEventListener("keyup",this._inputBlocker,!0),this._inputBlocker=null),this._mouseBlocker&&(u.CANVAS?.removeEventListener("mousemove",this._mouseBlocker,!0),u.CANVAS?.removeEventListener("mousedown",this._mouseBlocker,!0),this._mouseBlocker=null),h.default.requestPointerLockOnClick=!0,setTimeout(()=>{u.CANVAS?.requestPointerLock?.()},100)}get _fullscreenId(){return`image-fs-${this.data.id??this.uuid}`}_showFullscreenUI(){let e=this.data;d.default.setContent(this._fullscreenId,`
			<div style="position:fixed;top:0;left:0;width:100%;height:100%;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;">
				<div style="display:flex;justify-content:flex-end;padding:56px 276px;pointer-events:auto;">
					<button id="image-fs-close-${this.uuid}" style="color:white;font-size:20pt;font-weight:600;background:none;border:none;cursor:pointer;">✕</button>
				</div>
				<div style="display:flex;flex-direction:column;align-items:center;padding-bottom:6.9vh;text-shadow:0px 1px 1px rgba(0,0,0,0.09),1px 2px 2px rgba(0,0,0,0.09),2px 4px 4px rgba(0,0,0,0.09),4px 8px 8px rgba(0,0,0,0.09);">
					${e.title?`<h2 style="color:white;font-size:18pt;margin:0 0 4px 0;">${e.title}</h2>`:""}
					${e.artist?`<span style="color:white;font-size:13pt;opacity:0.7;margin-bottom:4px;">${e.artist}</span>`:""}
					${e.description?`<p style="color:white;font-size:13pt;margin:0 0 12px 0;max-width:40vw;text-align:center;">${e.description}</p>`:""}
				</div>
			</div>
		`),setTimeout(()=>{document.getElementById(`image-fs-close-${this.uuid}`)?.addEventListener("click",()=>{!this._animating&&this._isShowing&&this._closeFullscreen()})},50)}_hideFullscreenUI(){d.default.removeLayer(this._fullscreenId)}_openFullscreen(){this._animating=!0,this._isShowing=!0,this._disableControls(),this._hideInfoCard(),this.emit(g);let e=this._image.mesh.material?.map??this._image.mesh.baseMaterial?.map,t=this._image.mesh.baseGeometry?.opts?.scaleRatio??1,i=new a.Vector3().copy(this._image.position),s=new a.Quaternion(this._image.rotation[0],this._image.rotation[1],this._image.rotation[2],this._image.rotation[3]),n=this._image.scale.clone();this._image.visible=!1;let h=new a.PlaneGeometry(t,1),d=new a.MeshBasicMaterial({map:e,transparent:!0,side:a.DoubleSide,depthWrite:!1,depthTest:!1});this._tempMesh=new a.Mesh(h,d),this._tempMesh.renderOrder=102,this._tempMesh.position.copy(i),this._tempMesh.quaternion.copy(s),this._tempMesh.scale.copy(n),l.default.add(this._tempMesh);let u=new a.SphereGeometry(50,32,32),c=new a.MeshBasicMaterial({color:0,transparent:!0,opacity:.01,side:a.BackSide,depthWrite:!1,depthTest:!1});this._overlayFog=new a.Mesh(u,c),o.default.current.getWorldPosition(y),this._overlayFog.position.copy(y),this._overlayFog.renderOrder=100,l.default.add(this._overlayFog),o.default.current.getWorldPosition(y),o.default.current.getWorldQuaternion(x);let p=n.y,m=t*n.x,f=this.data.focusDistance??9,v=o.default.current;if(v instanceof a.PerspectiveCamera){let e=a.MathUtils.degToRad(v.fov),t=Math.tan(e/2),i=m/(1.8*t*v.aspect);f=Math.max(p/(1.2*t),i)}let _=new a.Vector3(0,0,-f).applyQuaternion(x).add(y),A=new a.Object3D;A.position.copy(_),A.lookAt(y);let b=new a.Quaternion().setFromEuler(A.rotation);0>this._tempMesh.quaternion.dot(b)&&(b.x*=-1,b.y*=-1,b.z*=-1,b.w*=-1),this._addStarField(_),r.default.to(this._tempMesh.position,{x:_.x,y:_.y,z:_.z,duration:1,ease:"power2.inOut"}),r.default.to(this._tempMesh.quaternion,{x:b.x,y:b.y,z:b.z,w:b.w,duration:1,ease:"power2.inOut"}),r.default.to(this._overlayFog.material,{opacity:.69,duration:1,ease:"power2.inOut",onUpdate:()=>{this._overlayFog.material.needsUpdate=!0},onComplete:()=>{this._animating=!1,this._showFullscreenUI()}})}_closeFullscreen(){this._animating=!0,this._hideFullscreenUI();let e=new a.Vector3().copy(this._image.position),t=new a.Quaternion(this._image.rotation[0],this._image.rotation[1],this._image.rotation[2],this._image.rotation[3]);r.default.to(this._tempMesh.position,{x:e.x,y:e.y,z:e.z,duration:1,ease:"power2.inOut"}),r.default.to(this._tempMesh.quaternion,{x:t.x,y:t.y,z:t.z,w:t.w,duration:1,ease:"power2.inOut"}),r.default.to(this._overlayFog.material,{opacity:0,duration:1,ease:"power2.inOut",onUpdate:()=>{this._overlayFog.material.needsUpdate=!0},onComplete:()=>{this._removeStarField(),this._removeOverlayFog(),this._removeTempMesh(),this._image.visible=!0,this._isShowing=!1,this._animating=!1,this._enableControls(),this.emit(_)}})}_removeTempMesh(){this._tempMesh&&(l.default.remove(this._tempMesh),this._tempMesh.geometry.dispose(),this._tempMesh.material.dispose(),this._tempMesh=null)}_addStarField(e){let t=new a.BufferGeometry,i=new Float32Array(600),s=[];for(let t=0;t<600;t+=3){let r=20*Math.random(),n=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1);i[t]=e.x+r*Math.sin(o)*Math.cos(n),i[t+1]=e.y+r*Math.sin(o)*Math.sin(n),i[t+2]=e.z+r*Math.cos(o);let l=.005+.01*Math.random(),h=new a.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();s.push({x:h.x*l,y:h.y*l,z:h.z*l,centerX:e.x,centerY:e.y,centerZ:e.z,bounds:20})}t.setAttribute("position",new a.BufferAttribute(i,3)),this._starField=new a.Points(t,new a.PointsMaterial({color:0xffffff,size:.02,transparent:!0,opacity:.6,depthWrite:!1,depthTest:!1})),this._starField.renderOrder=101,this._starFieldVelocities=s,this._starFieldPrevPositions=new Float32Array(i),l.default.add(this._starField);let r=new a.BufferGeometry;r.setAttribute("position",new a.BufferAttribute(new Float32Array(1200),3)),this._starTrails=new a.LineSegments(r,new a.LineBasicMaterial({color:0xffffff,transparent:!0,opacity:.15,depthWrite:!1,depthTest:!1})),this._starTrails.renderOrder=101,l.default.add(this._starTrails)}_updateStarField(){if(!this._starField)return;let e=this._starField.geometry.attributes.position.array,t=this._starTrails.geometry.attributes.position.array;for(let i=0;i<e.length;i+=3){let s=this._starFieldVelocities[i/3];t[2*i]=this._starFieldPrevPositions[i],t[2*i+1]=this._starFieldPrevPositions[i+1],t[2*i+2]=this._starFieldPrevPositions[i+2],e[i]+=s.x,e[i+1]+=s.y,e[i+2]+=s.z,t[2*i+3]=e[i],t[2*i+4]=e[i+1],t[2*i+5]=e[i+2],this._starFieldPrevPositions[i]=e[i],this._starFieldPrevPositions[i+1]=e[i+1],this._starFieldPrevPositions[i+2]=e[i+2];let a=e[i]-s.centerX,r=e[i+1]-s.centerY,n=e[i+2]-s.centerZ;if(Math.sqrt(a*a+r*r+n*n)>s.bounds){let t=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),r=Math.random()*s.bounds;e[i]=s.centerX+r*Math.sin(a)*Math.cos(t),e[i+1]=s.centerY+r*Math.sin(a)*Math.sin(t),e[i+2]=s.centerZ+r*Math.cos(a),this._starFieldPrevPositions[i]=e[i],this._starFieldPrevPositions[i+1]=e[i+1],this._starFieldPrevPositions[i+2]=e[i+2]}}this._starField.geometry.attributes.position.needsUpdate=!0,this._starTrails.geometry.attributes.position.needsUpdate=!0}_removeStarField(){this._starField&&(l.default.remove(this._starField),this._starField.geometry.dispose(),this._starField.material.dispose(),this._starField=null,this._starFieldVelocities=null,this._starFieldPrevPositions=null),this._starTrails&&(l.default.remove(this._starTrails),this._starTrails.geometry.dispose(),this._starTrails.material.dispose(),this._starTrails=null)}_removeOverlayFog(){this._overlayFog&&(l.default.remove(this._overlayFog),this._overlayFog.geometry.dispose(),this._overlayFog.material.dispose(),this._overlayFog=null)}onInteraction(e){return this.on(m,e)}onInteractEnter(e){return this.on(f,e)}onInteractExit(e){return this.on(v,e)}onFullscreenOpen(e){return this.on(g,e)}onFullscreenClose(e){return this.on(_,e)}async onDataChange(e){(e.prev?.useMipMap!=this.data.useMipMap||e.prev?.minFilter!=this.data.minFilter||e.prev?.magFilter!=this.data.magFilter)&&(this._imageFactory.dispose(this._image),this._image=await this._imageFactory.get(this.opts.space,{...this.data}),this._image.attachTo(this)),this._image.opacity=this.data.opacity,n.default.updateBorder(this._border,{borderColor:this.data.borderColor,borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:this._image.mesh.baseGeometry.opts.scaleRatio}),u.IS_EDIT_MODE&&e?.isProgress!=!0&&(0,u.SET_SHADOW_NEEDS_UPDATE)(!0)}getCollisionMesh(){return this._border.getCollisionMesh()}_getBBoxImp(e){return e.setFromObject(this.getCollisionMesh())}dispose(){this._imageFactory.dispose(this._image),n.default.dispose(this._border),this._border.getCollisionMesh().removeFromParent(),this._keyHandler&&(document.removeEventListener("keydown",this._keyHandler),this._keyHandler=null),this._enableControls(),this._cleanup&&(this._cleanup(),this._cleanup=null),this._interaction&&(this._interaction.destroy?.(),this._interaction=null),this._removeStarField(),this._removeOverlayFog(),this._removeTempMesh(),this._hideInfoCard(),this._hideFullscreenUI(),this._image=null,this._border=null}}e.s(["ImageComponent",()=>M]),i()}catch(e){i(e)}},!1),33427,e=>{"use strict";var t=e.i(93483);class i extends t.Component3D{_factory=null;_impact=null;constructor(e){super(e),this._factory=e.impactFactory}async init(){return this._impact=await this._factory.get(this.data),this._factory.mesh.parent,this.add(this._factory.mesh),this.container.add(this),this._impact}impact(e){this._impact.impact(e)}dispose(){this._impact.dispose()}}e.s(["ImpactComponent",()=>i])},31664,e=>{"use strict";var t=e.i(93483),i=e.i(12110);class s extends t.Component3D{_instancedMesh=null;_factory=null;constructor(e){super(e),this._factory=e.instancedMeshFactory}async init(){this._instancedMesh=await this._factory.get(this.opts.space,this.data),await this.update3D()}collision=null;onCollisionCallback=(e,t)=>{};spawn(e){return this._instancedMesh.add(e)}wrapperUpdate(e){this._instancedMesh.wrapperUpdate(e)}killWrapper(e){this._instancedMesh.remove(e)}async update3D(){}getCollisionMesh(){return this.collision,this.collision}dispose(){(0,i.DisposePipelinesMeshes)(this._instancedMesh,!0),this._instancedMesh&&(this._instancedMesh.parent&&this._instancedMesh.parent.remove(this._instancedMesh),this._instancedMesh?.geometry?.dispose(),this._instancedMesh?.dispose(),this._instancedMesh=null),this._instancedMesh=null,this._factory=null}}e.s(["InstancedMeshComponent",()=>s])},81819,e=>{"use strict";var t=e.i(93483);let i=["key_command","key_command_outline","key_tab","key_tab_icon","key_tab_icon_outline","key_tab_outline","keyboard_0","keyboard_0_outline","keyboard_1","keyboard_1_outline","keyboard_2","keyboard_2_outline","keyboard_3","keyboard_3_outline","keyboard_4","keyboard_4_outline","keyboard_5","keyboard_5_outline","keyboard_6","keyboard_6_outline","keyboard_7","keyboard_7_outline","keyboard_8","keyboard_8_outline","keyboard_9","keyboard_9_outline","keyboard_a","keyboard_a_outline","keyboard_alt","keyboard_alt_outline","keyboard_any","keyboard_any_outline","keyboard_apostrophe","keyboard_apostrophe_outline","keyboard_arrow_down","keyboard_arrow_down_outline","keyboard_arrow_left","keyboard_arrow_left_outline","keyboard_arrow_right","keyboard_arrow_right_outline","keyboard_arrow_up","keyboard_arrow_up_outline","keyboard_arrows","keyboard_arrows_all","keyboard_arrows_down","keyboard_arrows_down_outline","keyboard_arrows_horizontal","keyboard_arrows_horizontal_outline","keyboard_arrows_left","keyboard_arrows_left_outline","keyboard_arrows_none","keyboard_arrows_right","keyboard_arrows_right_outline","keyboard_arrows_up","keyboard_arrows_up_outline","keyboard_arrows_vertical","keyboard_arrows_vertical_outline","keyboard_asterisk","keyboard_asterisk_outline","keyboard_b","keyboard_b_outline","keyboard_backspace","keyboard_backspace_icon","keyboard_backspace_icon_outline","keyboard_backspace_outline","keyboard_bracket_close","keyboard_bracket_close_outline","keyboard_bracket_greater","keyboard_bracket_greater_outline","keyboard_bracket_less","keyboard_bracket_less_outline","keyboard_bracket_open","keyboard_bracket_open_outline","keyboard_c","keyboard_c_outline","keyboard_capslock","keyboard_capslock_icon","keyboard_capslock_icon_outline","keyboard_capslock_outline","keyboard_caret","keyboard_caret_outline","keyboard_colon","keyboard_colon_outline","keyboard_comma","keyboard_comma_outline","keyboard_ctrl","keyboard_ctrl_outline","keyboard_d","keyboard_d_outline","keyboard_delete","keyboard_delete_outline","keyboard_e","keyboard_e_outline","keyboard_end","keyboard_end_outline","keyboard_enter","keyboard_enter_outline","keyboard_escape","keyboard_escape_outline","keyboard_exclamation","keyboard_exclamation_outline","keyboard_f","keyboard_f1","keyboard_f1_outline","keyboard_f2","keyboard_f2_outline","keyboard_f3","keyboard_f3_outline","keyboard_f4","keyboard_f4_outline","keyboard_f5","keyboard_f5_outline","keyboard_f6","keyboard_f6_outline","keyboard_f7","keyboard_f7_outline","keyboard_f8","keyboard_f8_outline","keyboard_f9","keyboard_f9_outline","keyboard_f10","keyboard_f10_outline","keyboard_f11","keyboard_f11_outline","keyboard_f12","keyboard_f12_outline","keyboard_f_outline","keyboard_function","keyboard_function_outline","keyboard_g","keyboard_g_outline","keyboard_h","keyboard_h_outline","keyboard_home","keyboard_home_outline","keyboard_i","keyboard_i_outline","keyboard_insert","keyboard_insert_outline","keyboard_j","keyboard_j_outline","keyboard_k","keyboard_k_outline","keyboard_l","keyboard_l_outline","keyboard_m","keyboard_m_outline","keyboard_minus","keyboard_minus_outline","keyboard_n","keyboard_n_outline","keyboard_numlock","keyboard_numlock_outline","keyboard_numpad_enter","keyboard_numpad_enter_outline","keyboard_numpad_plus","keyboard_numpad_plus_outline","keyboard_o","keyboard_o_outline","keyboard_option","keyboard_option_outline","keyboard_p","keyboard_p_outline","keyboard_page_down","keyboard_page_down_outline","keyboard_page_up","keyboard_page_up_outline","keyboard_period","keyboard_period_outline","keyboard_plus","keyboard_plus_outline","keyboard_printscreen","keyboard_printscreen_outline","keyboard_q","keyboard_q_outline","keyboard_question","keyboard_question_outline","keyboard_quote","keyboard_quote_outline","keyboard_r","keyboard_r_outline","keyboard_return","keyboard_return_outline","keyboard_s","keyboard_s_outline","keyboard_semicolon","keyboard_semicolon_outline","keyboard_shift","keyboard_shift_icon","keyboard_shift_icon_outline","keyboard_shift_outline","keyboard_slash_back","keyboard_slash_back_outline","keyboard_slash_forward","keyboard_slash_forward_outline","keyboard_space","keyboard_space_outline","keyboard_t","keyboard_t_outline","keyboard_tilde","keyboard_tilde_outline","keyboard_u","keyboard_u_outline","keyboard_v","keyboard_v_outline","keyboard_w","keyboard_w_outline","keyboard_win","keyboard_win_outline","keyboard_x","keyboard_x_outline","keyboard_y","keyboard_y_outline","keyboard_z","keyboard_z_outline","mouse","mouse_horizontal","mouse_left","mouse_left_outline","mouse_move","mouse_outline","mouse_right","mouse_right_outline","mouse_scroll","mouse_scroll_down","mouse_scroll_down_outline","mouse_scroll_outline","mouse_scroll_up","mouse_scroll_up_outline","mouse_scroll_vertical","mouse_scroll_vertical_outline","mouse_small","mouse_vertical"],s="INTERACT",a="INTERACT_ENTER",r="INTERACT_EXIT";class n extends t.Component3D{_factory=null;_interaction=null;_isInteractionComponent=!1;atlasInputs=i;constructor(e){super(e),this._factory=e.interactionFactory}async init(){this._interaction=await this._factory.get(this.opts.space,this.data),this._interaction.callback=()=>{this.emit(s)},this._interaction.enterCallback=()=>{this.emit(a)},this._interaction.exitCallback=()=>{this.emit(r)},this._interaction.attachTo(this),this._isInteractionComponent=!0,this.update3D()}update3D(){let{position:e,scale:t,rotation:i,...s}=this.data;this.position.copy(e),this.scale.copy(t),!1==this.data.billboard&&this.rotation.set(i.x,i.y,i.z)}collision=null;getCollisionMesh(){return null==this.collision&&this._factory?.buildCollisionMesh&&(this.collision=this._factory?.buildCollisionMesh(),this.collision.visible=!1,this.add(this.collision)),this.collision}dispose(){this._interaction.dispose()}set distanceTarget(e){this._interaction.distanceTarget=e}get distanceTarget(){return this._interaction.distanceTarget}set opacity(e){this._interaction.opacity=e}get opacity(){return this._interaction.opacity}set atlas(e){this._interaction.atlas=e}get atlas(){return this._interaction.atlas}set key(e){this._interaction.key=e}get key(){return this._interaction.key}set active(e){this._interaction.active=e}get active(){return this._interaction.active}set color(e){this._interaction.color=e}get color(){return this._interaction.color}onInteraction(e){return this.on(s,e)}onInteractEnter(e){return this.on(a,e)}onInteractExit(e){return this.on(r,e)}}e.s(["InteractionComponent",()=>n],81819)},40865,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(67217),a=e.i(90587),r=e.i(19972),n=e.i(25206),o=e.i(59207),l=e.i(48866);e.i(40838);let h=new i.Vector3;class d extends i.Object3D{constructor(e={},t){super(),this.name="LIGHTING",this.meshCounts=0,this.parentScene=t,this.active=!1,this.opts=e,this.debugMapAttached=!1,this.debugMapAttachedRealtime=!1,this.showHelper=!!this.opts.helper,this.realTimeTarget=null,this.opts=e,this.ambientLight=new i.AmbientLight(0xffffff,1),this.ambientLight.intensity=Math.PI,this.add(this.ambientLight),this.needsRender=!1,this.initiated=!1,this._attachedObject=null,this.addEvents()}attachObject(e){this._attachedObject=e}init(){if(!0==this.initiated)return;this.initiated=!0,this.directionalLight=new i.DirectionalLight(0xffffff,.25),this.directionalLight.position.set(0,10,0),this.directionalLight.castShadow=!0,this.directionalLight.shadow.mapSize.x=2048,this.directionalLight.shadow.mapSize.y=2048,this.directionalLight.position.copy(this.opts.lightPosition),this.directionalLight.shadow.bias=this.opts.bias,this.directionalLight.intensity=this.opts.intensity*Math.PI,this.directionalLight.shadow.camera.userData._IS_SHADOW_CAMERA=!0,this.directionalLight.shadow.camera.layers.enableAll(),this.directionalLight.shadow.camera.layers.disable(s.CAMERA_LAYERS.DYNAMIC),this.directionalLight.shadow.autoUpdate=!1,!0!=s.IS_EDIT_MODE&&(this.directionalLight.matrixAutoUpdate=!1),this.directionalLightRealTime=new i.DirectionalLight(0xffffff,1),this.directionalLightRealTime.castShadow=!0,this.directionalLightRealTime.shadow.mapSize.x=2048,this.directionalLightRealTime.shadow.mapSize.y=2048,this.directionalLightRealTime.shadow.bias=-.001,this.directionalLightRealTime.intensity=+Math.PI,this.directionalLightRealTime.shadow.autoUpdate=!0,this.directionalLightRealTime.shadow.camera.userData._IS_SHADOW_CAMERA=!0,this.directionalLightRealTime.shadow.camera.layers.disableAll(),this.directionalLightRealTime.shadow.camera.layers.enable(s.CAMERA_LAYERS.DYNAMIC),this.directionalLightRealTime.name="this.directionalLightRealTime";let e=this.directionalLightRealTime.shadow.camera;e.left=-150,e.right=150,e.top=150,e.bottom=-150,e.near=.01,e.far=450,e.updateProjectionMatrix(),this.directionalLightRealTime.layers.disableAll(),this.directionalLightRealTime.layers.enable(s.CAMERA_LAYERS.DYNAMIC)}activate(){!1==this.active&&(this.init(),o.default.shadowMap.enabled=!0,o.default.shadowMap.autoUpdate=!0,o.default.shadowMap.type=i.PCFSoftShadowMap,this.ambientLight.intensity=.5*Math.PI,this.active=!0,this.add(this.directionalLight),this.add(this.directionalLight.target),this.directionalLight.updateMatrix(),this.directionalLight.target.updateMatrix(),this.add(this.directionalLightRealTime),this.add(this.directionalLightRealTime.target),this.updateShadowCamera(),this.needsRender=!0,this.addEvents())}desactivate(e=!1){if(this.active){if(this.ambientLight.intensity=Math.PI,this.active=!1,this.remove(this.directionalLight),this.remove(this.directionalLight.target),o.default.shadowMap.enabled=!1,o.default.shadowMap.autoUpdate=!1,!1!=e&&this.directionalLight&&this.directionalLight.shadow.map){let e=o.default.getRenderTarget();o.default.setRenderTarget(this.directionalLight.shadow.map),o.default.clear(!0,!0,!1),o.default.setRenderTarget(e)}this.toggleHelpers(!1),this.directionalLightRealTime.parent&&this.directionalLightRealTime.parent.remove(this.directionalLightRealTime),this.directionalLightRealTime.target.parent&&this.directionalLightRealTime.target.parent.remove(this.directionalLightRealTime.target)}}attachLighting(e){let t=this.calculateFrustumCentroid(l.default.current);h.copy(this.opts.lightDirection).multiplyScalar(300),e.position.copy(t).sub(h),e.target.position.copy(t),e.target.position.add(this.opts.lightDirection),e.updateMatrixWorld(!0),e.target.updateMatrixWorld(!0),e.shadow.camera.updateMatrixWorld(!0)}render(e){this.opts.enabled?(this.activate(),this.toggleHelpers(),s.FBO_DEBUG&&!1==this.debugMapAttached&&this.directionalLight.shadow.map&&(a.default.attach(this.directionalLight.shadow.map,"shadowmap"),this.debugMapAttached=!0),s.FBO_DEBUG&&!1==this.debugMapAttachedRealtime&&this.directionalLightRealTime.shadow.map&&(a.default.attach(this.directionalLightRealTime.shadow.map,"real time shadowmap"),this.debugMapAttachedRealtime=!0),this.directionalLight.position.copy(this.opts.lightPosition),this._attachedObject&&(this.directionalLight.position.y+=this._attachedObject.position.y),this.directionalLight.intensity=this.opts.intensity*Math.PI,this.directionalLight.target.position.copy(this.directionalLight.position),this.directionalLight.target.position.add(this.opts.lightDirection),this.attachLighting(this.directionalLightRealTime),this.helper&&this.showHelper&&(this.updateShadowCamera(),this.helper.update(),this.cameraHelper.update(),this.cameraHelper.position.copy(this.directionalLight.position)),(this.needsRender||!0==e||!0==s.SHADOW_NEEDS_UPDATE)&&((0,s.SET_SHADOW_NEEDS_UPDATE)(!1),this.updateShadowCamera(),this.directionalLight.shadow.needsUpdate=!0,this.needsRender=!1,null!=this.promiseOff&&(this.promiseOff.kill(),this.promiseOff=null))):this.desactivate()}detectSceneChange(){let e=0;this.parentScene.traverse(t=>{t.material&&t.castShadow&&e++});let t=this.meshCounts!=e;this.meshCounts=e,t&&(this.needsRender=!0)}onOcclusion(e){e?this.helper&&this.showHelper&&(this.helper.visible=!1,this.cameraHelper.visible=!1):this.helper&&this.showHelper&&(this.helper.visible=!0,this.cameraHelper.visible=!0)}toggleHelpers(){let e=this.showHelper;null==this.helper&&!0==e&&(this.helper=new i.DirectionalLightHelper(this.directionalLight,5),this.cameraHelper=new i.CameraHelper(this.directionalLight.shadow.camera)),this.helper&&(e&&this.opts.enabled?(this.add(this.helper),this.add(this.cameraHelper)):(this.remove(this.helper),this.remove(this.cameraHelper)))}addEvents(){null==this.updateEvent&&(this.updateEvent=this.render.bind(this),r.default.on(n.EngineEvents.PRE_RENDER,this.updateEvent),this.occlusionEvent=this.onOcclusion.bind(this),r.default.on(n.EngineEvents.OCCLUSION,this.occlusionEvent),this.mirrorEvent=this.onOcclusion.bind(this),r.default.on(n.EngineEvents.MIRROR,this.mirrorEvent),this.needsRender=!0)}removeEvents(){null!=this.updateEvent&&(r.default.off(n.EngineEvents.PRE_RENDER,this.updateEvent),this.updateEvent=null,r.default.off(n.EngineEvents.OCCLUSION,this.occlusionEvent),this.occlusionEvent=null,r.default.off(n.EngineEvents.MIRROR,this.mirrorEvent),this.mirrorEvent=null)}updateShadowCamera(){let e=this.opts.size,t=this.directionalLight.shadow.camera;t.left=-(e/2),t.right=e/2,t.top=e/2,t.bottom=-(e/2),t.near=this.opts.near,t.far=this.opts.far,t.updateProjectionMatrix()}dispose(){this.removeEvents(),this.desactivate(!0),this.directionalLight&&(this.remove(this.directionalLight),this.directionalLight.shadow.dispose(),this.directionalLight.dispose(),this.directionalLight=null),this.directionalLightRealTime&&(this.remove(this.directionalLightRealTime),this.directionalLightRealTime.shadow.dispose(),this.directionalLightRealTime.dispose(),this.directionalLightRealTime=null),this.remove(this.ambientLight),this.ambientLight.dispose(),this.ambientLight=null,this.helper&&(this.helper.dispose(),this.helper=null,this.cameraHelper.dispose(),this.cameraHelper=null)}calculateFrustumCentroid(e){let t=e.far;e.far=300,e.updateProjectionMatrix();let s=new i.Frustum,a=new i.Matrix4;e.updateMatrixWorld(),e.matrixWorldInverse.copy(e.matrixWorld).invert(),a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(a);let r=new i.Vector3(0,0,0),n=[new i.Vector3(-1,-1,-1),new i.Vector3(1,-1,-1),new i.Vector3(-1,1,-1),new i.Vector3(1,1,-1),new i.Vector3(-1,-1,1),new i.Vector3(1,-1,1),new i.Vector3(-1,1,1),new i.Vector3(1,1,1)];for(let t=0;t<n.length;t++)n[t].unproject(e),r.add(n[t]);return r.divideScalar(n.length),e.far=t,e.updateProjectionMatrix(),r}positionShadowCamera(e,t,s){let a=new i.Vector3;for(let e of t)a.add(e);a.divideScalar(t.length),e.target||(e.target=new i.Object3D),e.target.position.copy(a),e.add(e.target),e.position.copy(a).add(s.clone().normalize().multiplyScalar(-200)),e.target.updateMatrixWorld(),e.updateMatrixWorld()}adjustShadowCameraFrustum(e,t,s){let a,r,n,o,l,h;a=n=l=1/0,r=o=h=-1/0;let d=new i.Matrix4,u=new i.Vector3;s.target.getWorldPosition(u),d.lookAt(s.position,u,new i.Vector3(0,1,0));let c=new i.Matrix4().copy(d).invert();t.forEach(e=>{let t=e.clone().applyMatrix4(c);a=Math.min(a,t.x),r=Math.max(r,t.x),n=Math.min(n,t.y),o=Math.max(o,t.y),l=Math.min(l,t.z),h=Math.max(h,t.z)}),e.left=a,e.right=r,e.top=o,e.bottom=n,e.near=-h,e.far=-l,e.updateProjectionMatrix()}}let u=new class{get(e,t){return new d(e,t)}};class c extends t.Component3D{_lighting;async init(){let e=this._lighting;this._lighting=u.get(this.data,this.space),e&&(this.space.remove(e),e.dispose?.()),null!=this._lighting&&this.space.add(this._lighting),this._update3D()}tmpDir=new i.Vector3;getTransformData(){return{lightPosition:this.data.lightPosition,lightDirection:this.data.lightDirection}}syncWithTransform(e=!1){this.getWorldDirection(this.tmpDir);let t={x:this.position.x,y:this.position.y,z:this.position.z},i={x:this.tmpDir.x,y:this.tmpDir.y,z:this.tmpDir.z};this.setData({lightPosition:t,lightDirection:i})}onDataChange(e){this._update3D()}_update3D(e=!1){this.position.copy(this.data.lightPosition),this.tmpDir.copy(this.data.lightDirection).normalize(),this.lookAt(this.tmpDir.add(this.position)),this._lighting.opts=this.data,e||(0,s.SET_SHADOW_NEEDS_UPDATE)(!0)}get needsRender(){return this._lighting.needsRender}set needsRender(e){this._lighting.needsRender=e}dispose(){this._lighting=null}}e.s(["LightingComponent",()=>c],40865)},88060,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(62221),a=e.i(12110);function r(e){return"string"==typeof e?e:e?.url}var n=e.i(67217),o=e.i(38520),l=e.i(735),h=e.i(85678),d=e.i(89775),u=e.i(48745),c=e.i(47465),p=e.i(66116),m=e.i(45168);class f extends t.Component3D{mesh=null;_resolvedPlugins=[];async init(){if("web"===(this.space.options?.runtime??"web")&&this.data.plugins?.length){let{resolvePlugins:t}=await e.A(11563);this._resolvedPlugins=t(this.data.plugins)}else this._resolvedPlugins=[];this.mesh=new s.default(new i.BoxGeometry,new o.MeshBasicMaterial({side:2}),{occlusionMaterial:new o.MeshBasicMaterial({color:0,side:2})}),this.mesh.visible=this.data.display,this.add(this.mesh),this._updateGeometry(),this._createPipelineMaterials(),this._applyMaterialProps(),this._updateImage();let t=this.data.castShadow??!0,a=this.data.receiveShadow??!0;this.mesh.castShadow=t,this.mesh.receiveShadow=a,n.IS_EDIT_MODE?this.mesh.visible=this.data.displayInEditor:this.mesh.visible=this.data.display}_updateGeometry(){return this.mesh.geometry?.dispose(),this.mesh.geometry=(0,p.createMeshGeometry)(this.data.geometry),this.mesh.geometry}_createPipelineMaterials(){let e,t,i=this._resolvedPlugins,s=this.data.renderMode??"default",r=this.data.wireframe??!1;switch(this.mesh.material&&(0,a.disposeMaterial)(this.mesh.material),s){case"toon":{let s=new l.default({plugins:i}),a=new h.default({plugins:i});e=[s,a],t=[s,a];let r=this.mesh.geometry,n=r.index?.count??r.attributes.position?.count??0;r.groups=[{start:0,count:n,materialIndex:0},{start:0,count:n,materialIndex:1}];break}case"glitch":e=new d.GlitchBasic({plugins:i}),t=new d.GlitchLambert({plugins:i}),this.mesh.geometry.groups=[];break;case"ghost":case"error":{let a={uniforms:{rimPower:{value:"error"===s?.5:1},minAlpha:{value:"error"===s?.2:.05}},plugins:i};e=new u.GhostBasic(a),t=new u.GhostLambert(a),e.transparent=!0,t.transparent=!0,e.side=0,t.side=0,"error"===s&&(e.color.setHex(0xff0000),t.color.setHex(0xff0000)),this.mesh.geometry.groups=[];break}default:e=new o.MeshBasicMaterial({side:2,plugins:i}),t=new o.MeshLambertMaterial({side:2,plugins:i}),this.mesh.geometry.groups=[]}r&&(Array.isArray(e)?e.forEach(e=>e.wireframe=!0):e.wireframe=!0,Array.isArray(t)?t.forEach(e=>e.wireframe=!0):t.wireframe=!0);let n=new o.MeshBasicMaterial({color:0,side:2});this.mesh.updateMaterials(e,{occlusionMaterial:n,lightingMaterial:t})}_applyMaterialProps(){let e=this.data.renderMode??"default";if("ghost"===e||"error"===e)return;let t=e=>{if(!e||!e.color)return;e.color.set(this.data.color),e.opacity=this.data.opacity;let t=this.data.opacity<1;t!==e.transparent&&(e.transparent=t,e.needsUpdate=!0)},i=this.mesh.material;Array.isArray(i)?i.forEach(t):t(i);let s=this.mesh.lightingMaterials;if(s&&s.material!==i){let e=s.material;Array.isArray(e)?e.forEach(t):t(e)}}async _updateImage(){let e=this.mesh.material,t=r(this.data.image),i=Array.isArray(e)?e[0]:e;if(i?.map?.userData?.url!==t){if(i?.map&&i.map.dispose(),!t){let t=e=>{e&&(e.map=null,e.needsUpdate=!0)};Array.isArray(e)?e.forEach(t):t(e);return}try{let e=await c.Subsystems.textures.loadTexture(t);if(t!==r(this.data.image))return;e.userData.url=t;let i=t=>{t&&(t.map=e,t.needsUpdate=!0)},s=this.mesh.material;Array.isArray(s)?s.forEach(i):i(s);let a=this.mesh.lightingMaterials;if(a&&a.material!==s){let e=a.material;Array.isArray(e)?e.forEach(i):i(e)}}catch(e){console.error(e)}}}_isSamePluginStructure(e,t){if(!e||!t||!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]?.id!==t[i]?.id)return!1;return!0}_liveUpdatePluginUniforms(){if(!this.data.plugins)return;let e={};for(let t of this.data.plugins){let i=m.VisualPluginRegistry.get(t.id);if(!i)continue;let s=new i(t);if(s.uniforms)for(let[t,i]of Object.entries(s.uniforms))e[t]=i.value}let t=t=>{if(t?.uniforms)for(let[s,a]of Object.entries(e)){let e=t.uniforms[s];e&&(a instanceof i.Color&&e.value instanceof i.Color?e.value.copy(a):e.value=a)}},s=this.mesh.material;Array.isArray(s)?s.forEach(t):t(s);let a=this.mesh.lightingMaterials;if(a&&a.material!==s){let e=a.material;Array.isArray(e)?e.forEach(t):t(e)}}getCollisionMesh(){return this.mesh}_getCollisionInfo(e){let t=e.colliderType??(0,p.getMeshColliderType)(this.data.geometry,this.mesh.geometry);return super._getCollisionInfo({...e,colliderType:t})}async onDataChange(t){t?.prev?.geometry!==this.data.geometry&&this._updateGeometry();let i=t.prev?.renderMode!=this.data.renderMode,s=t.prev?.wireframe!=this.data.wireframe,a=t.prev?.plugins!==this.data.plugins;if(i||s||a)if(a&&!i&&!s&&this._isSamePluginStructure(t.prev?.plugins,this.data.plugins))this._liveUpdatePluginUniforms();else{if(a)if("web"===(this.space.options?.runtime??"web")&&this.data.plugins?.length){let{resolvePlugins:t}=await e.A(11563);this._resolvedPlugins=t(this.data.plugins)}else this._resolvedPlugins=[];this._createPipelineMaterials(),this._applyMaterialProps(),this._updateImage()}i||s||a||((t.prev?.color!=this.data.color||t.prev?.opacity!=this.data.opacity)&&this._applyMaterialProps(),r(t.prev?.image)!=r(this.data.image)&&this._updateImage());let o=this.data.castShadow??!0,l=this.data.receiveShadow??!0;(o!==this.mesh.castShadow||l!==this.mesh.receiveShadow)&&(this.mesh.castShadow=o,this.mesh.receiveShadow=l,(0,n.SET_SHADOW_NEEDS_UPDATE)(!0)),n.IS_EDIT_MODE?this.mesh.visible=this.data.displayInEditor:this.mesh.visible=this.data.display}dispose(){(0,a.disposeThreeResources)(this.mesh)}}e.s(["MeshComponent",()=>f],88060)},59815,e=>{"use strict";var t=e.i(93483),i=e.i(67217),s=e.i(24114),a=e.i(45168);class r extends t.Component3D{_modelFactory=null;_model=null;constructor(e){super(e),this._modelFactory=e.modelFactory}async init(){let t=structuredClone(this.data);if("web"===(this.space.options?.runtime??"web")){let{resolvePlugins:i}=await e.A(11563);t.plugins=i(t.plugins)}else t.plugins=[];t.type="cyber/model",this.data.optimized?.high?t.url=this.data.optimized.high:t.url=this.data.url,this._model=await this._modelFactory.get(this.opts.space,t),null==this.data.useTransparency&&this.setData({useTransparency:this._model.useTransparency},!1),this._model.isClassic?(this._model.position.set(0,0,0),this._model.quaternion.set(0,0,0,1),this._model.scale.set(1,1,1),this.add(this._model)):this._model.attachTo(this),this._update3D()}updateFromSource(){!0!=this._model.isClassic&&this._model.updateFromSource()}get mixer(){return this._model.mixer}getInstanceWrapper(){return!0!=this._model.isClassic?this._model:null}_collision=null;getCollisionMesh(){if(null==this._collision){if(!this._model)return null;this._collision=this._model.buildCollisionMesh(),this._collision.visible=!1,this.add(this._collision)}return this._collision}_getBBoxImp(e){let t=this.getCollisionMesh();return e.setFromObject(t),e}_update3D(){if(this._model.isClassic){let e={...this.data.animations};!0!=this.data.enableAnimation&&(e={});let t=0;for(;t<this._model.animations.length;){let i=this._model.animations[t].name;e[i]?this._model.play(i):this._model.activeAnimations[i]&&this._model.stop(i),t++}}this._model.opacity=!0==this.data.useTransparency?this.data.opacity:1}async onDataChange(e){if(e.prev?.renderMode!=this.data.renderMode||e.prev?.enableRealTimeShadow!=this.data.enableRealTimeShadow||e.prev?.useTransparency!=this.data.useTransparency||e.prev?.fixedTransform!=this.data.fixedTransform||e.prev?.plugins!==this.data.plugins){if(e.prev?.plugins!==this.data.plugins&&e.prev?.renderMode==this.data.renderMode&&e.prev?.enableRealTimeShadow==this.data.enableRealTimeShadow&&e.prev?.useTransparency==this.data.useTransparency&&e.prev?.fixedTransform==this.data.fixedTransform&&this._isSamePluginStructure(e.prev?.plugins,this.data.plugins))return void this._liveUpdatePluginUniforms();if(e.isProgress)return;this.stop(),this.dispose(),await this.init(),(0,i.SET_SHADOW_NEEDS_UPDATE)(!0)}else(e.prev?.opacity!=this.data.opacity||e.prev?.animations!=this.data.animations)&&this._update3D();i.IS_EDIT_MODE&&e?.isProgress!=!0&&!0!=this.data.enableRealTimeShadow&&(0,i.SET_SHADOW_NEEDS_UPDATE)(!0)}_isSamePluginStructure(e,t){if(!e||!t||!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]?.id!==t[i]?.id)return!1;return!0}_liveUpdatePluginUniforms(){if(!this._model||!this.data.plugins)return;let e={};for(let t of this.data.plugins){let i=a.VisualPluginRegistry.get(t.id);if(!i)continue;let s=new i(t);if(s.uniforms)for(let[t,i]of Object.entries(s.uniforms))e[t]=i.value}let t=null;if(this._model.isClassic)t=this;else{let e=this._model.__cacheKey;e&&(t=this._modelFactory.instances[e])}t&&t.traverse(t=>{if(t.isMesh&&t.material?.uniforms)for(let[i,a]of Object.entries(e)){let e=t.material.uniforms[i];e&&(a instanceof s.Color&&e.value instanceof s.Color?e.value.copy(a):e.value=a)}})}async updateRenderMode(e){e!=this.data.renderMode&&(this.setData({renderMode:e}),this.stop(),this.dispose(),await this.init())}dispose(){this._modelFactory.removeInstance(this._model),this._model=null,this._collision=null,!1==this.data.enableRealTimeShadow&&(0,i.SET_SHADOW_NEEDS_UPDATE)(!0)}play(e,t){this._model.isClassic&&this._model.play?.(e,t)}stop(e,t){this._model.isClassic&&this._model.stop?.(e,t)}stopAll(){this._model.isClassic&&this._model.stopAll?.()}get activeAnimations(){return this._model.activeAnimations||{}}setAnimationAtTime(e,t){if(this._model.isClassic)return this._model.setAnimationAtTime?.(e,t)}getAnimationData(){if(this._model.isClassic)return this._model.getAnimationData?.(name)}}e.s(["ModelComponent",()=>r])},95592,40057,26657,e=>{"use strict";var t=e.i(93483),i=e.i(18176),s=e.i(23276);let a=new Map,r={register(e){a.set(e.behaviorName,e)},get:e=>a.get(e),list:()=>Array.from(a.values()),has:e=>a.has(e)};e.s(["ParticleBehaviorRegistry",0,r],40057);var n=e.i(24114);let o=`

    #ifndef SHADOW 

        vec3 objectPosition = (modelMatrix * vec4(particlePosition, 1.0)).xyz;

        // Calculate view direction
        vec3 viewDir = normalize(objectPosition - cameraPosition);

        // Create billboard basis
        vec3 up = vec3(0.0, 1.0, 0.0);
        vec3 right = normalize(cross(up, viewDir));
        up = cross(viewDir, right);

        // Apply rotation
        vec2 rotatedPosition = originalPosition.xy ;

        #ifdef USE_TRIANGLE 

            rotatedPosition *= 0.5;

        #endif

        #ifndef POINT
            float rr = pluginTimer * rotationSpeed + rotationY;
            rotatedPosition.x = cos(rr) * originalPosition.x - sin(rr) * originalPosition.y;
            rotatedPosition.y = sin(rr) * originalPosition.x + cos(rr) * originalPosition.y;
        #endif

        // Transform the rotated quad vertices
        vec3 billboardPos = right * rotatedPosition.x * -vScale.x + up * rotatedPosition.y * vScale.y;

        // Apply the billboard offset
        vec3 worldPos = objectPosition + billboardPos;

        // Calculate view-space position
        vec4 mvPosition = viewMatrix * vec4(worldPos, 1.0);

        gl_Position = projectionMatrix * mvPosition;

    #else 

        vec4 mvPosition = modelViewMatrix * vec4( particlePosition, 1.0 );

        vec2 alignedPosition = ( originalPosition.xy ) * vScale.xy;

        #ifdef USE_TRIANGLE 

            alignedPosition = ( originalPosition.xy * 0.5 ) * vScale.xy;
            
        #endif

        vec2 rotatedPosition = alignedPosition;

        #ifndef POINT

            float rr = pluginTimer * rotationSpeed;
            rotatedPosition.x = cos( rr ) * alignedPosition.x - sin( rr ) * alignedPosition.y;
            rotatedPosition.y = sin( rr ) * alignedPosition.x + cos( rr ) * alignedPosition.y;
        #endif

        mvPosition.xy += rotatedPosition;

        gl_Position = projectionMatrix * mvPosition;

    #endif


`,l=`
void FAST32_hash_3D( 	vec3 gridcell,
                        vec3 v1_mask,		//	user definable v1 and v2.  ( 0's and 1's )
                        vec3 v2_mask,
                        out vec4 hash_0,
                        out vec4 hash_1,
                        out vec4 hash_2	)		//	generates 3 random numbers for each of the 4 3D cell corners.  cell corners:  v0=0,0,0  v3=1,1,1  the other two are user definable
{
    //    gridcell is assumed to be an integer coordinate

    //	TODO: 	these constants need tweaked to find the best possible noise.
    //			probably requires some kind of brute force computational searching or something....
    const vec2 OFFSET = vec2( 50.0, 161.0 );
    const float DOMAIN = 69.0;
    const vec3 SOMELARGEFLOATS = vec3( 635.298681, 682.357502, 668.926525 );
    const vec3 ZINC = vec3( 48.500388, 65.294118, 63.934599 );

    //	truncate the domain
    gridcell.xyz = gridcell.xyz - floor(gridcell.xyz * ( 1.0 / DOMAIN )) * DOMAIN;
    vec3 gridcell_inc1 = step( gridcell, vec3( DOMAIN - 1.5 ) ) * ( gridcell + 1.0 );

    //	compute x*x*y*y for the 4 corners
    vec4 P = vec4( gridcell.xy, gridcell_inc1.xy ) + OFFSET.xyxy;
    P *= P;
    vec4 V1xy_V2xy = mix( P.xyxy, P.zwzw, vec4( v1_mask.xy, v2_mask.xy ) );		//	apply mask for v1 and v2
    P = vec4( P.x, V1xy_V2xy.xz, P.z ) * vec4( P.y, V1xy_V2xy.yw, P.w );

    //	get the lowz and highz mods
    vec3 lowz_mods = vec3( 1.0 / ( SOMELARGEFLOATS.xyz + gridcell.zzz * ZINC.xyz ) );
    vec3 highz_mods = vec3( 1.0 / ( SOMELARGEFLOATS.xyz + gridcell_inc1.zzz * ZINC.xyz ) );

    //	apply mask for v1 and v2 mod values
    v1_mask = ( v1_mask.z < 0.5 ) ? lowz_mods : highz_mods;
    v2_mask = ( v2_mask.z < 0.5 ) ? lowz_mods : highz_mods;

    //	compute the final hash
    hash_0 = fract( P * vec4( lowz_mods.x, v1_mask.x, v2_mask.x, highz_mods.x ) );
    hash_1 = fract( P * vec4( lowz_mods.y, v1_mask.y, v2_mask.y, highz_mods.y ) );
    hash_2 = fract( P * vec4( lowz_mods.z, v1_mask.z, v2_mask.z, highz_mods.z ) );
}
void Simplex3D_GetCornerVectors( 	vec3 P,					//	input point
                                    out vec3 Pi,			//	integer grid index for the origin
                                    out vec3 Pi_1,			//	offsets for the 2nd and 3rd corners.  ( the 4th = Pi + 1.0 )
                                    out vec3 Pi_2,
                                    out vec4 v1234_x,		//	vectors from the 4 corners to the intput point
                                    out vec4 v1234_y,
                                    out vec4 v1234_z )
{
    //
    //	Simplex math from Stefan Gustavson's and Ian McEwan's work at...
    //	http://github.com/ashima/webgl-noise
    //

    //	simplex math constants
    const float SKEWFACTOR = 1.0/3.0;
    const float UNSKEWFACTOR = 1.0/6.0;
    const float SIMPLEX_CORNER_POS = 0.5;
    const float SIMPLEX_PYRAMID_HEIGHT = 0.70710678118654752440084436210485;	// sqrt( 0.5 )	height of simplex pyramid.

    P *= SIMPLEX_PYRAMID_HEIGHT;		// scale space so we can have an approx feature size of 1.0  ( optional )

    //	Find the vectors to the corners of our simplex pyramid
    Pi = floor( P + dot( P, vec3( SKEWFACTOR) ) );
    vec3 x0 = P - Pi + dot(Pi, vec3( UNSKEWFACTOR ) );
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    Pi_1 = min( g.xyz, l.zxy );
    Pi_2 = max( g.xyz, l.zxy );
    vec3 x1 = x0 - Pi_1 + UNSKEWFACTOR;
    vec3 x2 = x0 - Pi_2 + SKEWFACTOR;
    vec3 x3 = x0 - SIMPLEX_CORNER_POS;

    //	pack them into a parallel-friendly arrangement
    v1234_x = vec4( x0.x, x1.x, x2.x, x3.x );
    v1234_y = vec4( x0.y, x1.y, x2.y, x3.y );
    v1234_z = vec4( x0.z, x1.z, x2.z, x3.z );
}


vec3 SimplexPerlin3D_Deriv(vec3 P)
{
    //	calculate the simplex vector and index math
    vec3 Pi;
    vec3 Pi_1;
    vec3 Pi_2;
    vec4 v1234_x;
    vec4 v1234_y;
    vec4 v1234_z;
    Simplex3D_GetCornerVectors( P, Pi, Pi_1, Pi_2, v1234_x, v1234_y, v1234_z );

    //	generate the random vectors
    //	( various hashing methods listed in order of speed )
    vec4 hash_0;
    vec4 hash_1;
    vec4 hash_2;
    FAST32_hash_3D( Pi, Pi_1, Pi_2, hash_0, hash_1, hash_2 );
    //SGPP_hash_3D( Pi, Pi_1, Pi_2, hash_0, hash_1, hash_2 );
    hash_0 -= 0.49999;
    hash_1 -= 0.49999;
    hash_2 -= 0.49999;

    //	normalize random gradient vectors
    vec4 norm = inversesqrt( hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2 );
    hash_0 *= norm;
    hash_1 *= norm;
    hash_2 *= norm;

    //	evaluate gradients
    vec4 grad_results = hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z;

    //	evaluate the surflet f(x)=(0.5-x*x)^3
    vec4 m = v1234_x * v1234_x + v1234_y * v1234_y + v1234_z * v1234_z;
    m = max(0.5 - m, 0.0);		//	The 0.5 here is SIMPLEX_PYRAMID_HEIGHT^2
    vec4 m2 = m*m;
    vec4 m3 = m*m2;

    //	calc the deriv
    vec4 temp = -6.0 * m2 * grad_results;
    float xderiv = dot( temp, v1234_x ) + dot( m3, hash_0 );
    float yderiv = dot( temp, v1234_y ) + dot( m3, hash_1 );
    float zderiv = dot( temp, v1234_z ) + dot( m3, hash_2 );

    const float FINAL_NORMALIZATION = 37.837227241611314102871574478976;	//	scales the final result to a strict 1.0->-1.0 range

    //	sum with the surflet and return
   //return vec4( dot( m3, grad_results ), xderiv, yderiv, zderiv ) * FINAL_NORMALIZATION;
    return vec3( xderiv, yderiv, zderiv ) * FINAL_NORMALIZATION;
}
`,h=`

float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = sphereCalc;
	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`,d=`

    #ifdef USE_ALPHATEST   

        #ifdef SHADOW 

            if ( diffuseColor.a < alphaTestShadow ) discard;

        #else 

            if ( diffuseColor.a < alphaTest ) discard;

        #endif
    #endif
`;e.s(["alphatest_fragment_shadow",0,d,"billboardShader",0,o,"curl_noise",0,l,"normalParticleShader",0,h],26657);var u=e.i(19972),c=e.i(25206),p=e.i(32845);let m=new n.Vector3,f="cube",v="sphere",g=new n.Quaternion,_=new n.Vector3(1,1,1);new n.Vector3(0,0,0);class y extends t.Component3D{_maximumSpawn=20;mesh=null;instancedMesh=null;timeAccumulator=0;instances=[];prePlugin=null;plugins=[];frame=-1;_behaviors=[];constructor(e){super(e)}async init(){}async _onReady(){await this._update3D({isProgress:!1,prev:{}})}async onDataChange(e){this._update3D(e)}async _update3D(e){let t=this.data.primitive!=e.prev.primitive||this.data.billboard!=e.prev.billboard||this.data.lifeSpan!=e.prev.lifeSpan||this.data.autoSpawnRate!=e.prev.autoSpawnRate||this.data.attachToSource!=e.prev.attachToSource||this.data.useSourceRotation!=e.prev.useSourceRotation||this.data.useSourceScale!=e.prev.useSourceScale||this.data.perpetualLife!=e.prev.perpetualLife||this.data.instantSpawn!=e.prev.instantSpawn,i=!1,s=e.prev.behaviors??[],a=this.data.behaviors??[];if(!t){if(s.length!==a.length)t=!0;else for(let e=0;e<a.length;e++)if(a[e].type!==s[e]?.type){t=!0;break}}if(!t)for(let e=0;e<a.length;e++){let r=this._behaviors[e];if(r&&s[e]&&a[e]){let n=r.onConfigChange?.(a[e].options,s[e].options);if("rebuild"===n){t=!0;break}"material"===n&&(i=!0)}}if(t)this.timeAccumulator=0,this.dispose(),await this.create();else if(i)for(let e of this._behaviors)await e.setupMaterial?.(this.instancedMesh?._instancedMesh);!0!=this.data.perpetualLife?this._maximumSpawn=Math.ceil(this.data.autoSpawnRate*this.data.lifeSpan):this._maximumSpawn=this.data.maximumSpawn,this.instancedMesh?._instancedMesh&&(this.instancedMesh._instancedMesh.castShadow=this.data.shadowCast,this.instancedMesh._instancedMesh.receiveShadow=this.data.receiveShadow),this.processInstantSpawn()}async create(){null!=this.instancedMesh&&this.dispose(),this.instances=[],this._syncBehaviors(),this.plugins=this.getPlugin(),this.data.primitive;let e={diffuseMaterial:i.default,lightingMaterial:s.default,occlusionMaterial:i.default,lightingOcclusionMaterial:s.default};for(let t of this._behaviors){let i=t.getMaterialConstructors?.();i&&(e={...e,...i})}var t={fragment:{},vertex:{}};this.data.primitive==v&&this.setData({billboard:!1}),this.data.primitive==f&&this.setData({billboard:!1}),(this.data.billboard||this.data.primitive==v)&&(t.vertex.project_vertex=o),this.data.primitive==v&&(t.fragment.normal_fragment_begin=h),t.fragment.alphatest_fragment=d;var a=!1==this.data.billboard;this.data.primitive==v&&(a=!0);let r={type:"instancedmesh",baseMesh:new n.Mesh(this.getPrimitive(),new n.MeshStandardMaterial),enableRealTimeShadow:!0,plugins:this.plugins,useFrustumCulling:!1,useSorting:!1,rotation:a,rotationY:!a,atlas:!1,randomID:!0,chunks:t},l={};for(let t of(r.plugins&&(l.plugins=r.plugins),r.chunks&&(l.chunks=r.chunks),e.diffuseMaterial=new e.diffuseMaterial(l),e.lightingMaterial=new e.lightingMaterial(l),e.occlusionMaterial=new e.occlusionMaterial(l),e.lightingOcclusionMaterial=new e.lightingOcclusionMaterial(l),r.material=e,this._behaviors)){let e=t.getGeometryOptions?.();e&&(r=Object.assign(r,e))}for(let e of(this.instancedMesh=await this.container.create(r),this.data.attachToSource&&(this.instancedMesh._instancedMesh.onBeforeRender=()=>{let e=this.data.source?this.data.source:this;this.data.useSourceRotation&&this.data.useSourceScale?this.instancedMesh._instancedMesh.matrixWorld.copy(e.matrixWorld):this.data.useSourceRotation?this.instancedMesh._instancedMesh.matrixWorld.compose(e.positionWorld,e.rotationWorld,_):this.data.useSourceScale?this.instancedMesh._instancedMesh.matrixWorld.compose(e.positionWorld,g,e.scaleWorld):this.instancedMesh._instancedMesh.matrixWorld.copyPosition(e.matrixWorld)}),!0!=this.data.perpetualLife?this._maximumSpawn=Math.ceil(this.data.autoSpawnRate*this.data.lifeSpan):this._maximumSpawn=this.data.maximumSpawn,this.instancedMesh._instancedMesh.castShadow=this.data.shadowCast,this.instancedMesh._instancedMesh.receiveShadow=this.data.receiveShadow,this.add(this.instancedMesh),this._behaviors))await e.setupMaterial?.(this.instancedMesh?._instancedMesh);this.processInstantSpawn(),this.addEvents()}onFrame(e){if(this.data.autoSpawn&&this.instancedMesh){let t=1/this.data.autoSpawnRate;for(this.timeAccumulator=Math.min(this.timeAccumulator+e,5);this.timeAccumulator>=t;)this.spawn(),this.timeAccumulator-=t}for(let t of this._behaviors)t.onFrame?.(e);this.frame++}spawn(e={}){if((!0!=this.data.perpetualLife||(this.limitInstances(),!(this.instances.length>=this._maximumSpawn)))&&this.instancedMesh){let i=this;if(null!=this.data.source&&(i=this.data.source),null==i||null==i.matrixWorld)return;let s={primitive:this.data.primitive,position:{x:e?.position?.x??0,y:e?.position?.y??0,z:e?.position?.z??0},rotation:{x:e?.rotation?.x??0,y:e?.rotation?.y??0,z:e?.rotation?.z??0},opacity:e?.opacity??1,scale:{x:e?.scale?.x??1,y:e?.scale?.y??1,z:e?.scale?.z??1},plugins:this.plugins,billboard:this.data.billboard,randomID:Math.random(),source:this.data.source,frame:this.frame};this.data.billboard&&this.data.primitive!=f&&(s.rotation.x=0,s.rotation.y=0,s.rotation.z=0),!1==this.data.attachToSource&&(m.setFromMatrixPosition(i.matrixWorld),s.position.x+=m.x,s.position.y+=m.y,s.position.z+=m.z);let a={source:this.data.source,billboard:this.data.billboard,frame:this.frame};for(let e of this._behaviors)e.applySpawnData?.(s,a);s.spawnTimer=p.default.timer.value,s.lifeSpanTimer=p.default.timer.value+this.data.lifeSpan;var t=this.instancedMesh.spawn(s);null!=t&&(this.instances.push(t),!0!=this.data.perpetualLife&&this.limitInstances())}}processInstantSpawn(){if(!0==this.data.perpetualLife&&!0==this.data.instantSpawn){let e=this.instances.length;for(;e<this._maximumSpawn;)this.spawn(),e++}}limitInstances(){for(;this.instances.length>this._maximumSpawn;)this.instancedMesh.killWrapper(this.instances[0]),this.instances.shift()}reset(){this.create()}async onChildrenLoaded(){await this.create()}getPlugin(){var e={name:"particlePrePlugin",uniforms:{pluginTimer:p.default.timer,aspect:p.default.aspect},attributes:{spawnTimer:{name:"spawnTimer",array:[],length:1,defaultValue:5},lifeSpanTimer:{name:"lifeSpanTimer",array:[],length:1,defaultValue:1}},vertexShaderHooks:{prefix:`
                    float nrand( vec2 n )
                    {
                        return fract(sin(dot(n.xy, vec2(12.9898, 78.233)))* 43758.5453);
                    }

                    #ifndef OVERRIDE_PLUGIN_VERTEX
                        #define OVERRIDE_PLUGIN_VERTEX
                    #endif

                    uniform float aspect;
                    uniform float pluginTimer;
                    attribute float spawnTimer;
                    attribute float lifeSpanTimer;
                    attribute float randomID;
                    varying float vTimerDiff;
                    varying float vLife;
                    varying vec3 vvNormal;
                    varying vec2 particleUV;
                    varying vec2 vvPosition;
                    varying vec4 umvPosition;
                    varying vec3 vScale;


                    #ifdef POINT
                        varying mat3 vRotationMatrix;
                    #endif

                    mat3 quatToMat3(vec4 q) {
                        float qx = q.x, qy = q.y, qz = q.z, qw = q.w;
                        float qx2 = qx + qx, qy2 = qy + qy, qz2 = qz + qz;
                        float xx = qx * qx2, xy = qx * qy2, xz = qx * qz2;
                        float yy = qy * qy2, yz = qy * qz2, zz = qz * qz2;
                        float wx = qw * qx2, wy = qw * qy2, wz = qw * qz2;

                        return mat3(
                            1.0 - (yy + zz), xy - wz, xz + wy,
                            xy + wz, 1.0 - (xx + zz), yz - wx,
                            xz - wy, yz + wx, 1.0 - (xx + yy)
                        );
                    }

                    mat4 rotation3d(vec3 axis, float angle) {
                        axis = normalize(axis);
                        float s = sin(angle);
                        float c = cos(angle);
                        float oc = 1.0 - c;

                        return mat4(
                            oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
                            oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,  0.0,
                            oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,           0.0,
                            0.0,                                0.0,                                0.0,                                1.0
                        );
                    }
                    mat3 mat3rotation3D(vec3 axis, float angle) {
                        axis = normalize(axis);
                        float s = sin(angle);
                        float c = cos(angle);
                        float oc = 1.0 - c;

                        return mat3(
                            oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,
                            oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,
                            oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c
                        );
                    }
                `,main:`

                    particleUV = uv;

                    #ifdef POINT

                        #ifdef USE_TRIANGLE

                            particleUV = position.xy * 0.5 + 0.5;

                        #endif
                    #endif
                    float diff = spawnTimer;
                    vTimerDiff = (pluginTimer - spawnTimer);

                    float life = 1.0 - max(lifeSpanTimer - pluginTimer, 0.0) / (lifeSpanTimer - spawnTimer);

                    vLife = life;

                    vec3 originalPosition  =  position;
                    vec3 particlePosition  =  offset;

                    vec3 particleScale     = scale;

                    vec3 rotationAxis  = vec3(0.0);

                    float rotationSpeed  = 0.0;
                `,suffix:`


                    umvPosition = mvPosition;
                `},fragmentShaderHooks:{prefix:`

                    float transitionValue(float x, float midpoint, float smoothness) {
                        float t1 = smoothstep(0.0, midpoint, x);
                        float t2 = smoothstep(1.0, midpoint, x);
                        return mix(t1, 1.0 - t2, step(midpoint, x));
                    }

                    uniform float pluginTimer;
                    uniform mat3 normalMatrix;
                    varying vec2 particleUV;
                    varying float vTimerDiff;
                    varying vec3 vvNormal;
                    varying float vLife;

                    uniform mat4 projectionMatrix;

                    varying vec4 umvPosition;


                    float cubicOut(float t) {
                        float f = t - 1.0;
                        return f * f * f + 1.0;
                    }

                    float cubicIn(float t) {
                        return t * t * t;
                    }

                    varying vec3 vScale;

                    vec2 calculateSphericalUV(vec3 normal) {
                        float u = 0.5 + atan(normal.z, normal.x) / (2.0 * 3.14159265359);
                        float v = 0.5 - asin(normal.y) / 3.14159265359;
                        return vec2(u, v);
                    }

                    vec3 rotateVector(vec4 q, vec3 v) {
                        return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
                    }


                    #ifdef POINT

                        varying mat3 vRotationMatrix;

                    #endif

                `,main:`

                    #ifndef OPAQUE
                        float opacity = opacity;
                    #endif

                    #ifdef POINT

                        vec2 texCoords = particleUV * 2.0 - 1.0;
                        float r2 = dot(texCoords, texCoords);


                        if (r2 > 1.0) {
                            discard;
                        }

                        float z = sqrt(1.0 - r2);

                        vec3 sphereCalc = normalize(vec3(texCoords, z));
                        vec3 spherePosition = sphereCalc * vScale.y;

                        #ifndef SHADOW

                            vec3 rotatedNormal = vRotationMatrix * sphereCalc;

                            vec2 calcUV = calculateSphericalUV(rotatedNormal);

                            vec2 vNormalMapUv = calcUV;

                            vec2 vMapUv = calcUV;

                            vec4 modifiedUMVPosition = -umvPosition;

                            modifiedUMVPosition.xyz -= spherePosition;

                            vec3 vViewPosition = modifiedUMVPosition.xyz;

                            vec4 rr = projectionMatrix * modifiedUMVPosition;

                            float zzz = 0.5 * rr.z / rr.w + 0.5;

                            gl_FragDepth = zzz;

                        #else


                            vec4 modifiedUMVPosition = umvPosition;

                            modifiedUMVPosition.xyz -= spherePosition;

                            vec4 rr = projectionMatrix * modifiedUMVPosition;

                            // Adjust fragCoordZ to account for the spherical depth
                            float zzz = 0.5 * rr.z / rr.w + 0.5;

                             #if DEPTH_PACKING == 3200
                                gl_FragColor = vec4( vec3( 1.0 - zzz ), opacity );
                            #elif DEPTH_PACKING == 3201
                                gl_FragColor = packDepthToRGBA( zzz );
                            #endif

                            return;

                        #endif

                    #endif
                `,suffix:`

                 `},defines:[]};!0==this.data.billboard&&this.data.primitive!=f&&(e.defines.BILLBOARD=""),!0==this.data.perpetualLife&&(e.defines.PERPETUAL_LIFE=""),this.data.primitive==v&&(e.defines.POINT="",e.replacers={fragment:[{source:"varying vec3 vViewPosition;",replace:""}]});var t={name:"particlePostPlugin",vertexShaderHooks:{prefix:`

                `,main:`

                      vScale = particleScale;

                      #ifdef OVERRIDE_PLUGIN_VERTEX

                        #ifndef POINT

                            #ifndef BILLBOARD

                                mat4 rotationMatrix = rotation3d( rotationAxis, rotationSpeed * vTimerDiff );

                                vec3 position = vec4( rotationMatrix  * vec4(position * vScale, 1.0) ).xyz;

                                position     =  getPositionWithOptions( position, vec3(1.0), rotation, particlePosition);

                                #ifndef SHADOW
                                    vec3 normal = vec4( rotationMatrix * vec4(normal , 1.0) ).xyz;

                                    normal = getNormalWithOptions( normal, vec3(1.0), rotation, vec3(0.0) );
                                #endif

                            #else

                                // billboard here
                                vec3 position = position * vScale + particlePosition;

                                vec3 normal = normalize( vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) );

                            #endif

                        #else

                            vec3 position = position * vScale + particlePosition;

                             // Convert quaternion to rotation matrix
                            mat3 quatRotation = quatToMat3(rotation);

                            // Calculate time-based rotation matrix
                            mat3 timeRotation = mat3rotation3D(rotationAxis, rotationSpeed * vTimerDiff);

                            // Combine rotations (quaternion rotation first, then time-based rotation)
                            vRotationMatrix = timeRotation * quatRotation;

                        #endif

                        vvNormal = normal;

                    #endif
                `,suffix:`
                `},fragmentShaderHooks:{suffix:`


                    `}};let i=[e];for(let e of this._behaviors){let t=e.getPlugin?.();null!=t&&i.push(t)}return this.prePlugin=e,i.push(t),i}getMesh(){if(this.instancedMesh)return this.instancedMesh._instancedMesh}getPrimitive(){var e;if("plane"==this.data.primitive||this.data.primitive==v)e=new n.PlaneGeometry(1,1);else if(this.data.primitive==v){e=new n.BufferGeometry;let t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]);e.setAttribute("position",new n.BufferAttribute(t,3));let i=new Float32Array([0,0,1,0,0,1,0,0,1]);e.setAttribute("normal",new n.BufferAttribute(i,3));let s=new Float32Array([0,0,2,0,0,2]);e.setAttribute("uv",new n.BufferAttribute(s,2))}else this.data.primitive==f&&(e=new n.BoxGeometry(1,1));return e}_onCreateCollisionMesh(){return null==this.mesh&&(this.mesh=new n.Mesh(new n.BoxGeometry(1,1,1),new n.MeshStandardMaterial({color:"red"})),this.add(this.mesh),this.mesh.visible=!1),this.mesh}getCollisionMesh(){return null==this.mesh&&(this.mesh=new n.Mesh(new n.BoxGeometry(1,1,1),new n.MeshStandardMaterial({color:"red"}))),this.add(this.mesh),this.mesh.visible=!1,null==this.data.source?this.mesh:null}updateEvent=null;onChildrenLoadedEvent=null;addEvents(){null==this.updateEvent&&(this.updateEvent=this.onFrame.bind(this),u.default.on(c.EngineEvents.LATE_UPDATE,this.updateEvent),this.onChildrenLoadedEvent=this.onChildrenLoaded.bind(this),this.on(this.EVENTS.CHILDREN_LOADED,this.onChildrenLoadedEvent))}removeEvents(){null!=this.updateEvent&&(u.default.off(c.EngineEvents.LATE_UPDATE,this.updateEvent),this.updateEvent=null,this.off(this.EVENTS.CHILDREN_LOADED,this.onChildrenLoadedEvent),this.onChildrenLoadedEvent=null)}dispose(){for(let e of this._behaviors)e.dispose?.();this._behaviors=[],this.instancedMesh&&(this.instancedMesh.parent&&this.instancedMesh.parent.remove(this.instancedMesh),this.instancedMesh.dispose(),this.instancedMesh=null),this.mesh&&(this.mesh.parent.remove(this.mesh),this.mesh=null),this.removeEvents()}_syncBehaviors(){let e=this.data.behaviors??[];for(let e of this._behaviors)e.dispose?.();for(let t of(this._behaviors=[],e)){let e=r.get(t.type);if(e){let i=new e(this,t.options??{});i.init?.(),this._behaviors.push(i)}}}}e.s(["ParticlesComponent",()=>y],95592)},82214,5694,e=>{"use strict";var t=e.i(93483),i=e.i(5814);let s={BLOOM:"Bloom",LOOK_UP_TABLE:"LookUpTable",TRIPPY:"Trippy",TV:"TV"},a={hudson:{id:"hudson",name:"hudson",image:i.Assets.lutmaps.hudsonImg,path:i.Assets.lutmaps.hudson},kodak:{id:"kodak",name:"kodak",image:i.Assets.lutmaps.kodakImg,path:i.Assets.lutmaps.kodak},sunset:{id:"sunset",name:"sunset",image:i.Assets.lutmaps.sunsetImg,path:i.Assets.lutmaps.sunset}},r={Bloom:{name:s.BLOOM,opts:{threshold:.75,smoothing:.29,intensity:.6,radius:.7,color:"#ffffff"}},LookUpTable:{name:s.LOOK_UP_TABLE,opts:{image:a.hudson}},Trippy:{name:s.TRIPPY,opts:{speed:.1}},TV:{name:s.TV,opts:{amount:1,strength:1,glitchRatio:.2,speed:1,vignetteFallOff:0,vignetteStrength:1}}};e.s(["LUTMAPS",0,a,"POST_PROCESSINGS",0,r,"POST_TYPES",0,s],5694);var n=e.i(81462),o=e.i(67217);class l extends t.Component3D{async init(){this.matrixAutoUpdate=!1,this.matrixWorldAutoUpdate=!1,this._update3D()}_update3D(){let e=n.default.options;if(e.enabled=this.data.enabled,e.type=this.data.postProType,this.data.postProType===s.BLOOM)e.value={color:this.data.bloomOpts.color,intensity:this.data.bloomOpts.intensity,radius:this.data.bloomOpts.radius,smoothing:this.data.bloomOpts.smoothing,threshold:this.data.bloomOpts.threshold};else if(this.data.postProType===s.LOOK_UP_TABLE)e.value={image:{...this.data.lutOpts.image,path:this.data.customUpload?.path||this.data.lutOpts?.image?.path||this.data.lutOpts?.image?.url||i.Assets.lutmaps[this.data.lutOpts?.image?.id]||a.hudson.path}};else if(this.data.postProType===s.TRIPPY)e.value={speed:this.data.trippyOpts.speed};else if(this.data.postProType===s.TV)e.value={amount:this.data.tvOpts.amount,glitchRatio:this.data.tvOpts.glitchRatio,speed:this.data.tvOpts.speed,strength:this.data.tvOpts.strength,vignetteFallOff:this.data.tvOpts.vignetteFallOff,vignetteStrength:this.data.tvOpts.vignetteStrength};else if("custom"===this.data.postProType){let t=this.data.customOpts.kernel;e.value=structuredClone(this.data.customOpts),e.value.kernel=t}}onDataChange(e){this._update3D(),this.data.enabled!=e.prev?.enabled&&o.IS_EDIT_MODE&&(0,o.SET_SHADOW_NEEDS_UPDATE)(!0)}dispose(){n.default.options.enabled=!1}}e.s(["PostProcessingComponent",()=>l],82214)},10155,16808,e=>{"use strict";var t,i,s,a,r,n,o=e.i(93483),l=e.i(24114),h=l;function d(e,t,i){return Math.max(t,Math.min(i,e))}let u=function(e,t,i){return(1-i)*e+i*t};class c{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,n){let o=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=a[r+0],c=a[r+1],p=a[r+2],m=a[r+3];if(0===n){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(1===n){e[t+0]=u,e[t+1]=c,e[t+2]=p,e[t+3]=m;return}if(d!==m||o!==u||l!==c||h!==p){let e=1-n,t=o*u+l*c+h*p+d*m,i=t>=0?1:-1,s=1-t*t;if(s>Number.EPSILON){let a=Math.sqrt(s),r=Math.atan2(a,t*i);e=Math.sin(e*r)/a,n=Math.sin(n*r)/a}let a=n*i;if(o=o*e+u*a,l=l*e+c*a,h=h*e+p*a,d=d*e+m*a,e===1-n){let e=1/Math.sqrt(o*o+l*l+h*h+d*d);o*=e,l*=e,h*=e,d*=e}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let n=i[s],o=i[s+1],l=i[s+2],h=i[s+3],d=a[r],u=a[r+1],c=a[r+2],p=a[r+3];return e[t]=n*p+h*d+o*c-l*u,e[t+1]=o*p+h*u+l*d-n*c,e[t+2]=l*p+h*c+n*u-o*d,e[t+3]=h*p-n*d-o*u-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new c(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(s/2),d=n(a/2),u=o(i/2),c=o(s/2),p=o(a/2);switch(r){case"XYZ":this._x=u*h*d+l*c*p,this._y=l*c*d-u*h*p,this._z=l*h*p+u*c*d,this._w=l*h*d-u*c*p;break;case"YXZ":this._x=u*h*d+l*c*p,this._y=l*c*d-u*h*p,this._z=l*h*p-u*c*d,this._w=l*h*d+u*c*p;break;case"ZXY":this._x=u*h*d-l*c*p,this._y=l*c*d+u*h*p,this._z=l*h*p+u*c*d,this._w=l*h*d-u*c*p;break;case"ZYX":this._x=u*h*d-l*c*p,this._y=l*c*d+u*h*p,this._z=l*h*p-u*c*d,this._w=l*h*d+u*c*p;break;case"YZX":this._x=u*h*d+l*c*p,this._y=l*c*d+u*h*p,this._z=l*h*p-u*c*d,this._w=l*h*d-u*c*p;break;case"XZY":this._x=u*h*d-l*c*p,this._y=l*c*d-u*h*p,this._z=l*h*p+u*c*d,this._w=l*h*d+u*c*p;break;default:console.warn("../math.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return!0===t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],n=t[5],o=t[9],l=t[2],h=t[6],d=t[10],u=i+n+d;if(u>0){let e=.5/Math.sqrt(u+1);this._w=.25/e,this._x=(h-o)*e,this._y=(a-l)*e,this._z=(r-s)*e}else if(i>n&&i>d){let e=2*Math.sqrt(1+i-n-d);this._w=(h-o)/e,this._x=.25*e,this._y=(s+r)/e,this._z=(a+l)/e}else if(n>d){let e=2*Math.sqrt(1+n-i-d);this._w=(a-l)/e,this._x=(s+r)/e,this._y=.25*e,this._z=(o+h)/e}else{let e=2*Math.sqrt(1+d-i-n);this._w=(r-s)/e,this._x=(a+l)/e,this._y=(o+h)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=i,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(d(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(0===i)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return 0===e?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+r*n+s*l-a*o,this._y=s*h+r*o+a*n-i*l,this._z=a*h+r*l+i*o-s*n,this._w=r*h-i*n-s*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(0===t)return this;if(1===t)return this.copy(e);let i=this._x,s=this._y,a=this._z,r=this._w,n=r*e._w+i*e._x+s*e._y+a*e._z;if(n<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,n=-n):this.copy(e),n>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let o=1-n*n;if(o<=Number.EPSILON){let e=1-t;return this._w=e*r+t*this._w,this._x=e*i+t*this._x,this._y=e*s+t*this._y,this._z=e*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,n),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class p{constructor(e=0,t=0,i=0){this.isVector3=!0,p.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return void 0===i&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new p(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,n=e.z,o=e.w,l=2*(r*s-n*i),h=2*(n*t-a*s),d=2*(a*i-r*t);return this.x=t+o*l+r*d-n*h,this.y=i+o*h+n*l-a*d,this.z=s+o*d+a*h-r*l,this}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,n=t.y,o=t.z;return this.x=s*o-a*n,this.y=a*r-i*o,this.z=i*n-s*r,this}projectOnVector(e){let t=e.lengthSq();if(0===t)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return m.copy(this).projectOnVector(e),this.sub(m)}reflect(e){return this.sub(m.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return 0===t?Math.PI/2:Math.acos(d(this.dot(e)/t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}abs(){return this.x=Math.abs(this.x),this.y=Math.abs(this.y),this.z=Math.abs(this.z),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}let m=new p,f=new c;class v{constructor(e,t,i,s,a,r,n,o,l,h,d,u,c,p,m,f){this.isMatrix4=!0,v.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==e&&this.set(e,t,i,s,a,r,n,o,l,h,d,u,c,p,m,f)}extractPosition(e){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(e)}multiplyToArray(e,t,i){return console.error("THREE.Matrix4: .multiplyToArray() has been removed."),this}setRotationFromQuaternion(e){return this.makeRotationFromQuaternion(e)}set(e,t,i,s,a,r,n,o,l,h,d,u,c,p,m,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=a,v[5]=r,v[9]=n,v[13]=o,v[2]=l,v[6]=h,v[10]=d,v[14]=u,v[3]=c,v[7]=p,v[11]=m,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new v().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/g.setFromMatrixColumn(e,0).length(),a=1/g.setFromMatrixColumn(e,1).length(),r=1/g.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),n=Math.sin(i),o=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if("XYZ"===e.order){let e=r*h,i=r*d,s=n*h,a=n*d;t[0]=o*h,t[4]=-o*d,t[8]=l,t[1]=i+s*l,t[5]=e-a*l,t[9]=-n*o,t[2]=a-e*l,t[6]=s+i*l,t[10]=r*o}else if("YXZ"===e.order){let e=o*h,i=o*d,s=l*h,a=l*d;t[0]=e+a*n,t[4]=s*n-i,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-n,t[2]=i*n-s,t[6]=a+e*n,t[10]=r*o}else if("ZXY"===e.order){let e=o*h,i=o*d,s=l*h,a=l*d;t[0]=e-a*n,t[4]=-r*d,t[8]=s+i*n,t[1]=i+s*n,t[5]=r*h,t[9]=a-e*n,t[2]=-r*l,t[6]=n,t[10]=r*o}else if("ZYX"===e.order){let e=r*h,i=r*d,s=n*h,a=n*d;t[0]=o*h,t[4]=s*l-i,t[8]=e*l+a,t[1]=o*d,t[5]=a*l+e,t[9]=i*l-s,t[2]=-l,t[6]=n*o,t[10]=r*o}else if("YZX"===e.order){let e=r*o,i=r*l,s=n*o,a=n*l;t[0]=o*h,t[4]=a-e*d,t[8]=s*d+i,t[1]=d,t[5]=r*h,t[9]=-n*h,t[2]=-l*h,t[6]=i*d+s,t[10]=e-a*d}else if("XZY"===e.order){let e=r*o,i=r*l,s=n*o,a=n*l;t[0]=o*h,t[4]=-d,t[8]=l*h,t[1]=e*d+a,t[5]=r*h,t[9]=i*d-s,t[2]=s*d-i,t[6]=n*h,t[10]=a*d+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y,e,x)}lookAt(e,t,i){let s=this.elements;return S.subVectors(e,t),0===S.lengthSq()&&(S.z=1),S.normalize(),A.crossVectors(i,S),0===A.lengthSq()&&(1===Math.abs(i.z)?S.x+=1e-4:S.z+=1e-4,S.normalize(),A.crossVectors(i,S)),A.normalize(),b.crossVectors(S,A),s[0]=A.x,s[4]=b.x,s[8]=S.x,s[1]=A.y,s[5]=b.y,s[9]=S.y,s[2]=A.z,s[6]=b.z,s[10]=S.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],n=i[4],o=i[8],l=i[12],h=i[1],d=i[5],u=i[9],c=i[13],p=i[2],m=i[6],f=i[10],v=i[14],g=i[3],_=i[7],y=i[11],x=i[15],A=s[0],b=s[4],S=s[8],M=s[12],w=s[1],E=s[5],T=s[9],D=s[13],C=s[2],P=s[6],O=s[10],R=s[14],I=s[3],k=s[7],z=s[11],L=s[15];return a[0]=r*A+n*w+o*C+l*I,a[4]=r*b+n*E+o*P+l*k,a[8]=r*S+n*T+o*O+l*z,a[12]=r*M+n*D+o*R+l*L,a[1]=h*A+d*w+u*C+c*I,a[5]=h*b+d*E+u*P+c*k,a[9]=h*S+d*T+u*O+c*z,a[13]=h*M+d*D+u*R+c*L,a[2]=p*A+m*w+f*C+v*I,a[6]=p*b+m*E+f*P+v*k,a[10]=p*S+m*T+f*O+v*z,a[14]=p*M+m*D+f*R+v*L,a[3]=g*A+_*w+y*C+x*I,a[7]=g*b+_*E+y*P+x*k,a[11]=g*S+_*T+y*O+x*z,a[15]=g*M+_*D+y*R+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],n=e[5],o=e[9],l=e[13],h=e[2],d=e[6],u=e[10],c=e[14];return e[3]*(a*o*d-s*l*d-a*n*u+i*l*u+s*n*c-i*o*c)+e[7]*(t*o*c-t*l*u+a*r*u-s*r*c+s*l*h-a*o*h)+e[11]*(t*l*d-t*n*c-a*r*d+i*r*c+a*n*h-i*l*h)+e[15]*(-s*n*h-t*o*d+t*n*u+s*r*d-i*r*u+i*o*h)}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],n=e[5],o=e[6],l=e[7],h=e[8],d=e[9],u=e[10],c=e[11],p=e[12],m=e[13],f=e[14],v=e[15],g=d*f*l-m*u*l+m*o*c-n*f*c-d*o*v+n*u*v,_=p*u*l-h*f*l-p*o*c+r*f*c+h*o*v-r*u*v,y=h*m*l-p*d*l+p*n*c-r*m*c-h*n*v+r*d*v,x=p*d*o-h*m*o-p*n*u+r*m*u+h*n*f-r*d*f,A=t*g+i*_+s*y+a*x;if(0===A)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=g*b,e[1]=(m*u*a-d*f*a-m*s*c+i*f*c+d*s*v-i*u*v)*b,e[2]=(n*f*a-m*o*a+m*s*l-i*f*l-n*s*v+i*o*v)*b,e[3]=(d*o*a-n*u*a-d*s*l+i*u*l+n*s*c-i*o*c)*b,e[4]=_*b,e[5]=(h*f*a-p*u*a+p*s*c-t*f*c-h*s*v+t*u*v)*b,e[6]=(p*o*a-r*f*a-p*s*l+t*f*l+r*s*v-t*o*v)*b,e[7]=(r*u*a-h*o*a+h*s*l-t*u*l-r*s*c+t*o*c)*b,e[8]=y*b,e[9]=(p*d*a-h*m*a-p*i*c+t*m*c+h*i*v-t*d*v)*b,e[10]=(r*m*a-p*n*a+p*i*l-t*m*l-r*i*v+t*n*v)*b,e[11]=(h*n*a-r*d*a-h*i*l+t*d*l+r*i*c-t*n*c)*b,e[12]=x*b,e[13]=(h*m*s-p*d*s+p*i*u-t*m*u-h*i*f+t*d*f)*b,e[14]=(p*n*s-r*m*s-p*i*o+t*m*o+r*i*f-t*n*f)*b,e[15]=(r*d*s-h*n*s+h*i*o-t*d*o-r*i*u+t*n*u)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements;return Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,n=e.y,o=e.z,l=a*r,h=a*n;return this.set(l*r+i,l*n-s*o,l*o+s*n,0,l*n+s*o,h*n+i,h*o-s*r,0,l*o-s*n,h*o+s*r,a*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,n=t._z,o=t._w,l=a+a,h=r+r,d=n+n,u=a*l,c=a*h,p=a*d,m=r*h,f=r*d,v=n*d,g=o*l,_=o*h,y=o*d,x=i.x,A=i.y,b=i.z;return s[0]=(1-(m+v))*x,s[1]=(c+y)*x,s[2]=(p-_)*x,s[3]=0,s[4]=(c-y)*A,s[5]=(1-(u+v))*A,s[6]=(f+g)*A,s[7]=0,s[8]=(p+_)*b,s[9]=(f-g)*b,s[10]=(1-(u+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,a=g.set(s[0],s[1],s[2]).length(),r=g.set(s[4],s[5],s[6]).length(),n=g.set(s[8],s[9],s[10]).length();0>this.determinant()&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],_.copy(this);let o=1/a,l=1/r,h=1/n;return _.elements[0]*=o,_.elements[1]*=o,_.elements[2]*=o,_.elements[4]*=l,_.elements[5]*=l,_.elements[6]*=l,_.elements[8]*=h,_.elements[9]*=h,_.elements[10]*=h,t.setFromRotationMatrix(_),i.x=a,i.y=r,i.z=n,this}makePerspective(e,t,i,s,a,r,n=2e3){let o,l,h=this.elements;if(2e3===n)o=-(r+a)/(r-a),l=-2*r*a/(r-a);else if(2001===n)o=-r/(r-a),l=-r*a/(r-a);else throw Error("Matrix4.makePerspective(): Invalid coordinate system: "+n);return h[0]=2*a/(t-e),h[4]=0,h[8]=(t+e)/(t-e),h[12]=0,h[1]=0,h[5]=2*a/(i-s),h[9]=(i+s)/(i-s),h[13]=0,h[2]=0,h[6]=0,h[10]=o,h[14]=l,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,a,r,n=2e3){let o,l,h=this.elements,d=1/(t-e),u=1/(i-s),c=1/(r-a);if(2e3===n)o=(r+a)*c,l=-2*c;else if(2001===n)o=a*c,l=-1*c;else throw Error("../math.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return h[0]=2*d,h[4]=0,h[8]=0,h[12]=-((t+e)*d),h[1]=0,h[5]=2*u,h[9]=0,h[13]=-((i+s)*u),h[2]=0,h[6]=0,h[10]=l,h[14]=-o,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let e=0;e<16;e++)if(t[e]!==i[e])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}let g=new p,_=new v,y=new p(0,0,0),x=new p(1,1,1),A=new p,b=new p,S=new p,M=new v,w=new c;class E{constructor(e=0,t=0,i=0,s=E.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new E(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],n=s[8],o=s[1],l=s[5],h=s[9],u=s[2],c=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(d(n,-1,1)),.9999999>Math.abs(n)?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-d(h,-1,1)),.9999999>Math.abs(h)?(this._y=Math.atan2(n,p),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(d(c,-1,1)),.9999999>Math.abs(c)?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-d(u,-1,1)),.9999999>Math.abs(u)?(this._x=Math.atan2(c,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(d(o,-1,1)),.9999999>Math.abs(o)?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(n,p));break;case"XZY":this._z=Math.asin(-d(r,-1,1)),.9999999>Math.abs(r)?(this._x=Math.atan2(c,l),this._y=Math.atan2(n,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("../math.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,!0===i&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return M.makeRotationFromQuaternion(e),this.setFromRotationMatrix(M,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w.setFromEuler(this),this.setFromQuaternion(w,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],void 0!==e[3]&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(e){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}E.DEFAULT_ORDER="XYZ";class T{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new T(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());return 0===t?Math.PI/2:Math.acos(d(this.dot(e)/t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}T.isVector2=!0;class D{constructor(e=0,t=0,i=0,s=1){D.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new D(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,r=e.elements,n=r[0],o=r[4],l=r[8],h=r[1],d=r[5],u=r[9],c=r[2],p=r[6],m=r[10];if(.01>Math.abs(o-h)&&.01>Math.abs(l-c)&&.01>Math.abs(u-p)){if(.1>Math.abs(o+h)&&.1>Math.abs(l+c)&&.1>Math.abs(u+p)&&.1>Math.abs(n+d+m-3))return this.set(1,0,0,0),this;t=Math.PI;let e=(n+1)/2,r=(d+1)/2,f=(m+1)/2,v=(o+h)/4,g=(l+c)/4,_=(u+p)/4;return e>r&&e>f?e<.01?(i=0,s=.707106781,a=.707106781):(s=v/(i=Math.sqrt(e)),a=g/i):r>f?r<.01?(i=.707106781,s=0,a=.707106781):(i=v/(s=Math.sqrt(r)),a=_/s):f<.01?(i=.707106781,s=.707106781,a=0):(i=g/(a=Math.sqrt(f)),s=_/a),this.set(i,s,a,t),this}let f=Math.sqrt((p-u)*(p-u)+(l-c)*(l-c)+(h-o)*(h-o));return .001>Math.abs(f)&&(f=1),this.x=(p-u)/f,this.y=(l-c)/f,this.z=(h-o)/f,this.w=Math.acos((n+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class C{constructor(e,t,i,s,a,r,n,o,l){C.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==e&&this.set(e,t,i,s,a,r,n,o,l)}set(e,t,i,s,a,r,n,o,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=n,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],n=i[3],o=i[6],l=i[1],h=i[4],d=i[7],u=i[2],c=i[5],p=i[8],m=s[0],f=s[3],v=s[6],g=s[1],_=s[4],y=s[7],x=s[2],A=s[5],b=s[8];return a[0]=r*m+n*g+o*x,a[3]=r*f+n*_+o*A,a[6]=r*v+n*y+o*b,a[1]=l*m+h*g+d*x,a[4]=l*f+h*_+d*A,a[7]=l*v+h*y+d*b,a[2]=u*m+c*g+p*x,a[5]=u*f+c*_+p*A,a[8]=u*v+c*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],n=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*n*l-i*a*h+i*n*o+s*a*l-s*r*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],n=e[5],o=e[6],l=e[7],h=e[8],d=h*r-n*l,u=n*o-h*a,c=l*a-r*o,p=t*d+i*u+s*c;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(s*l-h*i)*m,e[2]=(n*i-s*r)*m,e[3]=u*m,e[4]=(h*t-s*o)*m,e[5]=(s*a-n*t)*m,e[6]=c*m,e[7]=(i*o-l*t)*m,e[8]=(r*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,n){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*r+l*n)+r+e,-s*l,s*o,-s*(-l*r+o*n)+n+t,0,0,1),this}scale(e,t){return this.premultiply(P.makeScale(e,t)),this}rotate(e){return this.premultiply(P.makeRotation(-e)),this}translate(e,t){return this.premultiply(P.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let e=0;e<9;e++)if(t[e]!==i[e])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new C().fromArray(this.elements)}}let P=new C;function O(e,t,i,s){let r;switch(a.Random===e?t=Math.random():a.Burst===e&&s.isBursting&&(t=s.burstParticleIndex/s.burstParticleCount),r=i>0?Math.floor(t/i)*i:t,e){case a.Loop:r%=1;break;case a.PingPong:r=Math.abs(r%2-1)}return r}(t=a||(a={}))[t.Random=0]="Random",t[t.Loop=1]="Loop",t[t.PingPong=2]="PingPong",t[t.Burst=3]="Burst";class R{constructor(e,t,i,s){this.p=[e,t,i,s]}genValue(e){let t=1-e,i=t*t;return this.p[0]*(i*t)+this.p[1]*i*e*3+this.p[2]*t*(e*e)*3+this.p[3]*(e*e*e)}derivativeCoefficients(e){let t=[];for(let i=e,s=i.length-1;s>0;s--){let e=[];for(let t=0;t<s;t++){let a=s*(i[t+1]-i[t]);e.push(a)}t.push(e),i=e}return t}getSlope(e){let t=this.derivativeCoefficients(this.p)[0],i=1-e;return i*i*t[0]+i*e*2*t[1]+e*e*t[2]}controlCurve(e,t){this.p[1]=e/3+this.p[0],this.p[2]=this.p[3]-t/3}hull(e){let t=this.p,i=[],s,a=0,r=0,n=0,o=[];for(o[a++]=t[0],o[a++]=t[1],o[a++]=t[2],o[a++]=t[3];t.length>1;){for(r=0,i=[],n=t.length-1;r<n;r++)s=e*t[r]+(1-e)*t[r+1],o[a++]=s,i.push(s);t=i}return o}split(e){let t=this.hull(e);return{left:new R(t[0],t[4],t[7],t[9]),right:new R(t[9],t[8],t[6],t[3]),span:t}}clone(){return new R(this.p[0],this.p[1],this.p[2],this.p[3])}toJSON(){return{p0:this.p[0],p1:this.p[1],p2:this.p[2],p3:this.p[3]}}static fromJSON(e){return new R(e.p0,e.p1,e.p2,e.p3)}}let I=e=>({r:e.x,g:e.y,b:e.z,a:e.w}),k=e=>new D(e.r,e.g,e.b,e.a);class z{constructor(e,t){this.a=e,this.b=t,this.type="value"}startGen(e){}genColor(e,t){let i=Math.random();return t.copy(this.a).lerp(this.b,i)}toJSON(){return{type:"RandomColor",a:I(this.a),b:I(this.b)}}static fromJSON(e){return new z(k(e.a),k(e.b))}clone(){return new z(this.a.clone(),this.b.clone())}}class L{constructor(e,t){this.a=e,this.b=t,this.indexCount=-1,this.type="value"}startGen(e){this.indexCount=e.length,e.push(Math.random())}genColor(e,t){return -1===this.indexCount&&this.startGen(e),t.copy(this.a).lerp(this.b,e[this.indexCount])}toJSON(){return{type:"ColorRange",a:I(this.a),b:I(this.b)}}static fromJSON(e){return new L(k(e.a),k(e.b))}clone(){return new L(this.a.clone(),this.b.clone())}}class U{constructor(e,t){this.subType=t,this.type="function",this.keys=e}findKey(e){let t=0,i=0,s=this.keys.length-1;for(;i+1<s;)if(t=Math.floor((i+s)/2),e<this.getStartX(t))s=t-1;else{if(!(e>this.getEndX(t)))return t;i=t+1}for(let t=i;t<=s;t++)if(e>=this.getStartX(t)&&e<=this.getEndX(t))return t;return -1}getStartX(e){return this.keys[e][1]}getEndX(e){return e+1<this.keys.length?this.keys[e+1][1]:1}genValue(e,t){let i=this.findKey(t);return"Number"===this.subType?-1===i?this.keys[0][0]:i+1>=this.keys.length?this.keys[this.keys.length-1][0]:(this.keys[i+1][0]-this.keys[i][0])*((t-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))+this.keys[i][0]:-1===i?e.copy(this.keys[0][0]):i+1>=this.keys.length?e.copy(this.keys[this.keys.length-1][0]):e.copy(this.keys[i][0]).lerp(this.keys[i+1][0],(t-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toJSON(){return this.keys[0][0].constructor.name,{type:"CLinearFunction",subType:this.subType,keys:this.keys.map(([e,t])=>({value:((e,t)=>{switch(t){case"Vector3":return{x:e.x,y:e.y,z:e.z};case"Vector4":return{x:e.x,y:e.y,z:e.z,w:e.w};case"Color":return{r:e.x,g:e.y,b:e.z};default:return e}})(e,this.subType),pos:t}))}}static fromJSON(e){return new U(e.keys.map(t=>[((e,t)=>{switch(t){case"Vector3":return new p(e.x,e.y,e.z);case"Vector4":return new D(e.x,e.y,e.z,e.w);case"Color":return new p(e.r,e.g,e.b);default:return e}})(t.value,e.subType),t.pos]),e.subType)}clone(){return"Number"===this.subType?new U(this.keys.map(([e,t])=>[e,t]),this.subType):new U(this.keys.map(([e,t])=>[e.clone(),t]),this.subType)}}let N=new p;class B{constructor(e=[[new p(0,0,0),0],[new p(1,1,1),0]],t=[[1,0],[1,1]]){this.type="function",this.color=new U(e,"Color"),this.alpha=new U(t,"Number")}genColor(e,t,i){return this.color.genValue(N,i),t.set(N.x,N.y,N.z,this.alpha.genValue(1,i))}toJSON(){return{type:"Gradient",color:this.color.toJSON(),alpha:this.alpha.toJSON()}}static fromJSON(e){if(e.functions){let t=e.functions.map(e=>[L.fromJSON(e.function).a,e.start]);return e.functions.length>0&&t.push([L.fromJSON(e.functions[e.functions.length-1].function).b,1]),new B(t.map(e=>[new p(e[0].x,e[0].y,e[0].z),e[1]]),t.map(e=>[e[0].w,e[1]]))}{let t=new B;return t.alpha=U.fromJSON(e.alpha),t.color=U.fromJSON(e.color),t}}clone(){let e=new B;return e.alpha=this.alpha.clone(),e.color=this.color.clone(),e}startGen(e){}}let F=new D;class V{constructor(e,t){this.indexCount=0,this.type="function",this.gradient1=e,this.gradient2=t}startGen(e){this.indexCount=e.length,e.push(Math.random())}genColor(e,t,i){return this.gradient1.genColor(e,t,i),this.gradient2.genColor(e,F,i),e&&void 0!==e[this.indexCount]?t.lerp(F,e[this.indexCount]):t.lerp(F,Math.random()),t}toJSON(){return{type:"RandomColorBetweenGradient",gradient1:this.gradient1.toJSON(),gradient2:this.gradient2.toJSON()}}static fromJSON(e){return new V(B.fromJSON(e.gradient1),B.fromJSON(e.gradient2))}clone(){return new V(this.gradient1.clone(),this.gradient2.clone())}}class H{constructor(e){this.color=e,this.type="value"}startGen(e){}genColor(e,t){return t.copy(this.color)}toJSON(){return{type:"ConstantColor",color:I(this.color)}}static fromJSON(e){return new H(k(e.color))}clone(){return new H(this.color.clone())}}function W(e){switch(e.type){case"ConstantColor":return H.fromJSON(e);case"ColorRange":return L.fromJSON(e);case"RandomColor":return z.fromJSON(e);case"Gradient":return B.fromJSON(e);case"RandomColorBetweenGradient":return V.fromJSON(e);default:return new H(new D(1,1,1,1))}}class G{constructor(e){this.value=e,this.type="value"}startGen(e){}genValue(e){return this.value}toJSON(){return{type:"ConstantValue",value:this.value}}static fromJSON(e){return new G(e.value)}clone(){return new G(this.value)}}class Y{constructor(e,t){this.a=e,this.b=t,this.indexCount=-1,this.type="value"}startGen(e){this.indexCount=e.length,e.push(Math.random())}genValue(e){return -1===this.indexCount&&this.startGen(e),u(this.a,this.b,e[this.indexCount])}toJSON(){return{type:"IntervalValue",a:this.a,b:this.b}}static fromJSON(e){return new Y(e.a,e.b)}clone(){return new Y(this.a,this.b)}}class X{constructor(){this.functions=[]}findFunction(e){let t=0,i=0,s=this.functions.length-1;for(;i+1<s;)if(t=Math.floor((i+s)/2),e<this.getStartX(t))s=t-1;else{if(!(e>this.getEndX(t)))return t;i=t+1}for(let t=i;t<=s;t++)if(e>=this.functions[t][1]&&e<=this.getEndX(t))return t;return -1}getStartX(e){return this.functions[e][1]}setStartX(e,t){e>0&&(this.functions[e][1]=t)}getEndX(e){return e+1<this.functions.length?this.functions[e+1][1]:1}setEndX(e,t){e+1<this.functions.length&&(this.functions[e+1][1]=t)}insertFunction(e,t){let i=this.findFunction(e);this.functions.splice(i+1,0,[t,e])}removeFunction(e){return this.functions.splice(e,1)[0][0]}getFunction(e){return this.functions[e][0]}setFunction(e,t){this.functions[e][0]=t}get numOfFunctions(){return this.functions.length}}class j extends X{constructor(e=[[new R(0,1/3,1/3*2,1),0]]){super(),this.type="function",this.functions=e}genValue(e,t=0){let i=this.findFunction(t);return -1===i?0:this.functions[i][0].genValue((t-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toSVG(e,t){if(t<1)return"";let i=["M 0",this.functions[0][0].p[0]].join(" ");for(let s=1/t;s<=1;s+=1/t)i=[i,"L",s*e,this.genValue(void 0,s)].join(" ");return i}toJSON(){return{type:"PiecewiseBezier",functions:this.functions.map(([e,t])=>({function:e.toJSON(),start:t}))}}static fromJSON(e){return new j(e.functions.map(e=>[R.fromJSON(e.function),e.start]))}clone(){return new j(this.functions.map(([e,t])=>[e.clone(),t]))}startGen(e){}}function q(e){switch(e.type){case"ConstantValue":return G.fromJSON(e);case"IntervalValue":return Y.fromJSON(e);case"PiecewiseBezier":return j.fromJSON(e);default:return new G(0)}}class Q{constructor(){this.indexCount=0,this.type="rotation"}startGen(e){let t,i,s,a,r,n;this.indexCount=e.length,e.push(new c);do s=(t=2*Math.random()-1)*t+(i=2*Math.random()-1)*i;while(s>1)do n=(a=2*Math.random()-1)*a+(r=2*Math.random()-1)*r;while(n>1)let o=Math.sqrt((1-s)/n);e[this.indexCount].set(t,i,o*a,o*r)}genValue(e,t,i,s){return -1===this.indexCount&&this.startGen(e),t.copy(e[this.indexCount]),t}toJSON(){return{type:"RandomQuat"}}static fromJSON(e){return new Q}clone(){return new Q}}class J{constructor(e,t){this.axis=e,this.angle=t,this.type="rotation"}startGen(e){this.angle.startGen(e)}genValue(e,t,i,s){return t.setFromAxisAngle(this.axis,this.angle.genValue(e,s)*i)}toJSON(){return{type:"AxisAngle",axis:{x:this.axis.x,y:this.axis.y,z:this.axis.z},angle:this.angle.toJSON()}}static fromJSON(e){return new J(new p(e.axis.x,e.axis.y,e.axis.z),q(e.angle))}clone(){return new J(this.axis.clone(),this.angle.clone())}}class Z{constructor(e,t,i,s){this.angleX=e,this.angleY=t,this.angleZ=i,this.type="rotation",this.eular=new E(0,0,0,s)}startGen(e){this.angleX.startGen(e),this.angleY.startGen(e),this.angleZ.startGen(e)}genValue(e,t,i,s){return this.eular.set(this.angleX.genValue(e,s)*i,this.angleY.genValue(e,s)*i,this.angleZ.genValue(e,s)*i),t.setFromEuler(this.eular)}toJSON(){return{type:"Euler",angleX:this.angleX.toJSON(),angleY:this.angleY.toJSON(),angleZ:this.angleZ.toJSON(),eulerOrder:this.eular.order}}static fromJSON(e){return new Z(q(e.angleX),q(e.angleY),q(e.angleZ),e.eulerOrder)}clone(){return new Z(this.angleX,this.angleY,this.angleZ,this.eular.order)}}function K(e){switch(e.type){case"AxisAngle":return J.fromJSON(e);case"Euler":return Z.fromJSON(e);case"RandomQuat":return Q.fromJSON(e);default:return new Q}}class ${constructor(e,t,i){this.x=e,this.y=t,this.z=i,this.type="vec3function"}startGen(e){this.x.startGen(e),this.y.startGen(e),this.z.startGen(e)}genValue(e,t,i){return t.set(this.x.genValue(e,i),this.y.genValue(e,i),this.z.genValue(e,i))}toJSON(){return{type:"Vector3Function",x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(e){return new $(q(e.x),q(e.y),q(e.z))}clone(){return new $(this.x,this.y,this.z)}}function ee(e){switch(e.type){case"ConstantValue":case"IntervalValue":case"PiecewiseBezier":return q(e);case"AxisAngle":case"RandomQuat":case"Euler":return K(e);case"Vector3Function":return"Vector3Function"===e.type?$.fromJSON(e):new $(new G(0),new G(0),new G(0));default:return new G(0)}}class et{constructor(e={}){var t,i,s,r,n,o,l;this.type="cone",this.currentValue=0,this.radius=null!=(t=e.radius)?t:10,this.arc=null!=(i=e.arc)?i:2*Math.PI,this.thickness=null!=(s=e.thickness)?s:1,this.angle=null!=(r=e.angle)?r:Math.PI/6,this.mode=null!=(n=e.mode)?n:a.Random,this.spread=null!=(o=e.spread)?o:0,this.speed=null!=(l=e.speed)?l:new G(1),this.memory=[]}update(e,t){a.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,e.emissionState.time/e.duration)*t)}initialize(e,t){let i=O(this.mode,this.currentValue,this.spread,t),s=u(1-this.thickness,1,Math.random()),a=i*this.arc,r=Math.sqrt(s),n=Math.sin(a),o=Math.cos(a);e.position.x=r*o,e.position.y=r*n,e.position.z=0;let l=this.angle*r;e.velocity.set(0,0,Math.cos(l)).addScaledVector(e.position,Math.sin(l)).multiplyScalar(e.startSpeed),e.position.multiplyScalar(this.radius)}toJSON(){return{type:"cone",radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(e){return new et({radius:e.radius,arc:e.arc,thickness:e.thickness,angle:e.angle,mode:e.mode,speed:e.speed?q(e.speed):void 0,spread:e.spread})}clone(){return new et({radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class ei{constructor(e={}){var t,i,s,r,n,o;this.type="circle",this.currentValue=0,this.radius=null!=(t=e.radius)?t:10,this.arc=null!=(i=e.arc)?i:2*Math.PI,this.thickness=null!=(s=e.thickness)?s:1,this.mode=null!=(r=e.mode)?r:a.Random,this.spread=null!=(n=e.spread)?n:0,this.speed=null!=(o=e.speed)?o:new G(1),this.memory=[]}update(e,t){this.currentValue+=this.speed.genValue(this.memory,e.emissionState.time/e.duration)*t}initialize(e,t){let i=O(this.mode,this.currentValue,this.spread,t),s=u(1-this.thickness,1,Math.random()),a=i*this.arc;e.position.x=Math.cos(a),e.position.y=Math.sin(a),e.position.z=0,e.velocity.copy(e.position).multiplyScalar(e.startSpeed),e.position.multiplyScalar(this.radius*s)}toJSON(){return{type:"circle",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(e){return new ei({radius:e.radius,arc:e.arc,thickness:e.thickness,mode:e.mode,speed:e.speed?q(e.speed):void 0,spread:e.spread})}clone(){return new ei({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}function es(e,t){return Math.floor(Math.random()*(t-e))+e}let ea=new p(0,1,0),er=new p(0,0,0),en=new p(1,1,1),eo=new p(0,0,1);class el{constructor(e={}){var t,i,s,r,n,o,l;this.type="donut",this.currentValue=0,this.radius=null!=(t=e.radius)?t:10,this.arc=null!=(i=e.arc)?i:2*Math.PI,this.thickness=null!=(s=e.thickness)?s:1,this.donutRadius=null!=(r=e.donutRadius)?r:.2*this.radius,this.mode=null!=(n=e.mode)?n:a.Random,this.spread=null!=(o=e.spread)?o:0,this.speed=null!=(l=e.speed)?l:new G(1),this.memory=[],this._m1=new v}update(e,t){a.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,e.emissionState.time/e.duration)*t)}initialize(e,t){let i=O(this.mode,this.currentValue,this.spread,t),s=Math.random(),a=u(1-this.thickness,1,Math.random()),r=i*this.arc,n=s*Math.PI*2,o=Math.sin(r),l=Math.cos(r);e.position.x=this.radius*l,e.position.y=this.radius*o,e.position.z=0,e.velocity.z=this.donutRadius*a*Math.sin(n),e.velocity.x=this.donutRadius*a*Math.cos(n)*l,e.velocity.y=this.donutRadius*a*Math.cos(n)*o,e.position.add(e.velocity),e.velocity.normalize().multiplyScalar(e.startSpeed),e.rotation instanceof c&&(this._m1.lookAt(er,e.velocity,ea),e.rotation.setFromRotationMatrix(this._m1))}toJSON(){return{type:"donut",radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(e){return new el({radius:e.radius,arc:e.arc,thickness:e.thickness,donutRadius:e.donutRadius,mode:e.mode,speed:e.speed?q(e.speed):void 0,spread:e.spread})}clone(){return new el({radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class eh{constructor(){this.type="point",this._m1=new v}update(e,t){}initialize(e){let t=Math.random()*Math.PI*2,i=Math.acos(2*Math.random()-1),s=Math.cbrt(Math.random()),a=Math.sin(t),r=Math.cos(t),n=Math.sin(i),o=Math.cos(i);e.velocity.x=s*n*r,e.velocity.y=s*n*a,e.velocity.z=s*o,e.velocity.multiplyScalar(e.startSpeed),e.position.setScalar(0),e.rotation instanceof c&&(this._m1.lookAt(er,e.position,ea),e.rotation.setFromRotationMatrix(this._m1))}toJSON(){return{type:"point"}}static fromJSON(e){return new eh}clone(){return new eh}}class ed{constructor(e={}){var t,i,s,r,n,o;this.type="sphere",this.currentValue=0,this.radius=null!=(t=e.radius)?t:10,this.arc=null!=(i=e.arc)?i:2*Math.PI,this.thickness=null!=(s=e.thickness)?s:1,this.mode=null!=(r=e.mode)?r:a.Random,this.spread=null!=(n=e.spread)?n:0,this.speed=null!=(o=e.speed)?o:new G(1),this.memory=[],this._m1=new v}update(e,t){a.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,e.emissionState.time/e.duration)*t)}initialize(e,t){let i=O(this.mode,this.currentValue,this.spread,t),s=Math.random(),a=u(1-this.thickness,1,Math.random()),r=i*this.arc,n=Math.acos(2*s-1),o=Math.sin(r),l=Math.cos(r),h=Math.sin(n),d=Math.cos(n);e.position.x=h*l,e.position.y=h*o,e.position.z=d,e.velocity.copy(e.position).multiplyScalar(e.startSpeed),e.position.multiplyScalar(this.radius*a),e.rotation instanceof c&&(this._m1.lookAt(er,e.position,ea),e.rotation.setFromRotationMatrix(this._m1))}toJSON(){return{type:"sphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(e){return new ed({radius:e.radius,arc:e.arc,thickness:e.thickness,mode:e.mode,speed:e.speed?q(e.speed):void 0,spread:e.spread})}clone(){return new ed({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class eu{constructor(e={}){var t,i,s,r,n,o;this.type="sphere",this.currentValue=0,this.radius=null!=(t=e.radius)?t:10,this.arc=null!=(i=e.arc)?i:2*Math.PI,this.thickness=null!=(s=e.thickness)?s:1,this.mode=null!=(r=e.mode)?r:a.Random,this.spread=null!=(n=e.spread)?n:0,this.speed=null!=(o=e.speed)?o:new G(1),this.memory=[],this._m1=new v}update(e,t){a.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,e.emissionState.time/e.duration)*t)}initialize(e,t){let i=O(this.mode,this.currentValue,this.spread,t),s=Math.random(),a=u(1-this.thickness,1,Math.random()),r=i*this.arc,n=Math.acos(s),o=Math.sin(r),l=Math.cos(r),h=Math.sin(n),d=Math.cos(n);e.position.x=h*l,e.position.y=h*o,e.position.z=d,e.velocity.copy(e.position).multiplyScalar(e.startSpeed),e.position.multiplyScalar(this.radius*a),e.rotation instanceof c&&(this._m1.lookAt(er,e.position,ea),e.rotation.setFromRotationMatrix(this._m1))}toJSON(){return{type:"hemisphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(e){return new eu({radius:e.radius,arc:e.arc,thickness:e.thickness,mode:e.mode,speed:e.speed?q(e.speed):void 0,spread:e.spread})}clone(){return new eu({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class ec{constructor(e={}){var t,i,s,a;this.type="grid",this.width=null!=(t=e.width)?t:1,this.height=null!=(i=e.height)?i:1,this.column=null!=(s=e.column)?s:10,this.row=null!=(a=e.row)?a:10}initialize(e){let t=Math.floor(Math.random()*this.row),i=Math.floor(Math.random()*this.column);e.position.x=i*this.width/this.column-this.width/2,e.position.y=t*this.height/this.row-this.height/2,e.position.z=0,e.velocity.set(0,0,e.startSpeed)}toJSON(){return{type:"grid",width:this.width,height:this.height,column:this.column,row:this.row}}static fromJSON(e){return new ec(e)}clone(){return new ec({width:this.width,height:this.height,column:this.column,row:this.row})}update(e,t){}}let ep={circle:{type:"circle",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:ei,loadJSON:ei.fromJSON},cone:{type:"cone",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:et,loadJSON:et.fromJSON},donut:{type:"donut",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["donutRadius",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:el,loadJSON:el.fromJSON},point:{type:"point",params:[],constructor:eh,loadJSON:eh.fromJSON},sphere:{type:"sphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:ed,loadJSON:ed.fromJSON},hemisphere:{type:"hemisphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:eu,loadJSON:eu.fromJSON},grid:{type:"grid",params:[["width",["number"]],["height",["number"]],["rows",["number"]],["column",["number"]]],constructor:ec,loadJSON:ec.fromJSON}};class em{constructor(e){this.color=e,this.type="ColorOverLife"}initialize(e){this.color.startGen(e.memory)}update(e,t){this.color.genColor(e.memory,e.color,e.age/e.life),e.color.x*=e.startColor.x,e.color.y*=e.startColor.y,e.color.z*=e.startColor.z,e.color.w*=e.startColor.w}frameUpdate(e){}toJSON(){return{type:this.type,color:this.color.toJSON()}}static fromJSON(e){return new em(W(e.color))}clone(){return new em(this.color.clone())}reset(){}}class ef{constructor(e){this.angularVelocity=e,this.type="RotationOverLife"}initialize(e){"number"==typeof e.rotation&&this.angularVelocity.startGen(e.memory)}update(e,t){"number"==typeof e.rotation&&(e.rotation+=t*this.angularVelocity.genValue(e.memory,e.age/e.life))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(e){return new ef(q(e.angularVelocity))}frameUpdate(e){}clone(){return new ef(this.angularVelocity.clone())}reset(){}}class ev{constructor(e){this.angularVelocity=e,this.type="Rotation3DOverLife",this.tempQuat=new c,this.tempQuat2=new c}initialize(e){e.rotation instanceof c&&(e.angularVelocity=new c,this.angularVelocity.startGen(e.memory))}update(e,t){e.rotation instanceof c&&(this.angularVelocity.genValue(e.memory,this.tempQuat,t,e.age/e.life),e.rotation.multiply(this.tempQuat))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(e){return new ev(K(e.angularVelocity))}frameUpdate(e){}clone(){return new ev(this.angularVelocity.clone())}reset(){}}class eg{initialize(e,t){this.ps=t,this.x.startGen(e.memory),this.y.startGen(e.memory),this.z.startGen(e.memory)}constructor(e,t,i){this.x=e,this.y=t,this.z=i,this.type="ForceOverLife",this._temp=new p,this._tempScale=new p,this._tempQ=new c}update(e,t){this._temp.set(this.x.genValue(e.memory,e.age/e.life),this.y.genValue(e.memory,e.age/e.life),this.z.genValue(e.memory,e.age/e.life)),this.ps.worldSpace||this._temp.multiply(this._tempScale).applyQuaternion(this._tempQ),e.velocity.addScaledVector(this._temp,t)}toJSON(){return{type:this.type,x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(e){return new eg(q(e.x),q(e.y),q(e.z))}frameUpdate(e){if(this.ps&&!this.ps.worldSpace){let e=this._temp,t=this._tempQ,i=this._tempScale;this.ps.emitter.matrixWorld.decompose(e,t,i),t.invert(),i.set(1/i.x,1/i.y,1/i.z)}}clone(){return new eg(this.x.clone(),this.y.clone(),this.z.clone())}reset(){}}class e_{initialize(e){this.size.startGen(e.memory)}constructor(e){this.size=e,this.type="SizeOverLife"}update(e){this.size instanceof $?this.size.genValue(e.memory,e.size,e.age/e.life).multiply(e.startSize):e.size.copy(e.startSize).multiplyScalar(this.size.genValue(e.memory,e.age/e.life))}toJSON(){return{type:this.type,size:this.size.toJSON()}}static fromJSON(e){return new e_(ee(e.size))}frameUpdate(e){}clone(){return new e_(this.size.clone())}reset(){}}class ey{initialize(e){this.speed.startGen(e.memory)}constructor(e){this.speed=e,this.type="SpeedOverLife"}update(e){e.speedModifier=this.speed.genValue(e.memory,e.age/e.life)}toJSON(){return{type:this.type,speed:this.speed.toJSON()}}static fromJSON(e){return new ey(q(e.speed))}frameUpdate(e){}clone(){return new ey(this.speed.clone())}reset(){}}class ex{constructor(e){this.frame=e,this.type="FrameOverLife"}initialize(e){this.frame.startGen(e.memory)}update(e,t){this.frame instanceof j&&(e.uvTile=this.frame.genValue(e.memory,e.age/e.life))}frameUpdate(e){}toJSON(){return{type:this.type,frame:this.frame.toJSON()}}static fromJSON(e){return new ex(q(e.frame))}clone(){return new ex(this.frame.clone())}reset(){}}class eA{constructor(e,t=new p(0,1,0)){this.orbitSpeed=e,this.axis=t,this.type="OrbitOverLife",this.temp=new p,this.rotation=new c}initialize(e){this.orbitSpeed.startGen(e.memory)}update(e,t){this.temp.copy(e.position).projectOnVector(this.axis),this.rotation.setFromAxisAngle(this.axis,this.orbitSpeed.genValue(e.memory,e.age/e.life)*t),e.position.sub(this.temp),e.position.applyQuaternion(this.rotation),e.position.add(this.temp)}frameUpdate(e){}toJSON(){return{type:this.type,orbitSpeed:this.orbitSpeed.toJSON(),axis:[this.axis.x,this.axis.y,this.axis.z]}}static fromJSON(e){return new eA(q(e.orbitSpeed),e.axis?new p(e.axis[0],e.axis[1],e.axis[2]):void 0)}clone(){return new eA(this.orbitSpeed.clone())}reset(){}}class eb{constructor(e){this.data=e,this.next=null,this.prev=null}hasPrev(){return null!==this.prev}hasNext(){return null!==this.next}}class eS{constructor(){this.length=0,this.head=this.tail=null}isEmpty(){return null===this.head}clear(){this.length=0,this.head=this.tail=null}front(){return null===this.head?null:this.head.data}back(){return null===this.tail?null:this.tail.data}dequeue(){if(this.head){let e=this.head.data;return this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,e}}pop(){if(this.tail){let e=this.tail.data;return this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,e}}queue(e){let t=new eb(e);this.tail||(this.tail=t),this.head&&(this.head.prev=t,t.next=this.head),this.head=t,this.length++}push(e){let t=new eb(e);this.head||(this.head=t),this.tail&&(this.tail.next=t,t.prev=this.tail),this.tail=t,this.length++}insertBefore(e,t){let i=new eb(t);i.next=e,i.prev=e.prev,null!==i.prev&&(i.prev.next=i),i.next.prev=i,e==this.head&&(this.head=i),this.length++}remove(e){if(null===this.head||null===this.tail)return;let t=this.head;for(e===this.head.data&&(this.head=this.head.next),e===this.tail.data&&(this.tail=this.tail.prev);null!==t.next&&t.data!==e;)t=t.next;t.data===e&&(null!==t.prev&&(t.prev.next=t.next),null!==t.next&&(t.next.prev=t.prev),this.length--)}*values(){let e=this.head;for(;null!==e;)yield e.data,e=e.next}}class eM{constructor(){this.startSpeed=0,this.startColor=new D,this.startSize=new p(1,1,1),this.position=new p,this.velocity=new p,this.age=0,this.life=1,this.size=new p(1,1,1),this.speedModifier=1,this.rotation=0,this.color=new D,this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0}}class ew{constructor(e,t,i){this.position=e,this.size=t,this.color=i}}class eE{constructor(){this.startSpeed=0,this.startColor=new D,this.startSize=new p(1,1,1),this.position=new p,this.velocity=new p,this.age=0,this.life=1,this.size=new p(1,1,1),this.length=100,this.speedModifier=1,this.color=new D,this.previous=new eS,this.uvTile=0,this.memory=[]}update(){for(this.age<=this.life?this.previous.push(new ew(this.position.clone(),this.size.x,this.color.clone())):this.previous.length>0&&this.previous.dequeue();this.previous.length>this.length;)this.previous.dequeue()}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.previous.clear()}}class eT{initialize(e){this.width.startGen(e.memory)}constructor(e){this.width=e,this.type="WidthOverLength"}update(e){if(e instanceof eE){let t=e.previous.values();for(let i=0;i<e.previous.length;i++)t.next().value.size=this.width.genValue(e.memory,(e.previous.length-i)/e.length)}}frameUpdate(e){}toJSON(){return{type:this.type,width:this.width.toJSON()}}static fromJSON(e){return new eT(q(e.width))}clone(){return new eT(this.width.clone())}reset(){}}class eD{constructor(e,t){this.direction=e,this.magnitude=t,this.type="ApplyForce",this.memory={data:[],dataCount:0},this.magnitudeValue=this.magnitude.genValue(this.memory)}initialize(e){}update(e,t){e.velocity.addScaledVector(this.direction,this.magnitudeValue*t)}frameUpdate(e){this.magnitudeValue=this.magnitude.genValue(this.memory)}toJSON(){return{type:this.type,direction:[this.direction.x,this.direction.y,this.direction.z],magnitude:this.magnitude.toJSON()}}static fromJSON(e){var t;return new eD(new p(e.direction[0],e.direction[1],e.direction[2]),q(null!=(t=e.magnitude)?t:e.force))}clone(){return new eD(this.direction.clone(),this.magnitude.clone())}reset(){}}class eC{constructor(e,t){this.center=e,this.magnitude=t,this.type="GravityForce",this.temp=new p}initialize(e){}update(e,t){this.temp.copy(this.center).sub(e.position).normalize(),e.velocity.addScaledVector(this.temp,this.magnitude/e.position.distanceToSquared(this.center)*t)}frameUpdate(e){}toJSON(){return{type:this.type,center:[this.center.x,this.center.y,this.center.z],magnitude:this.magnitude}}static fromJSON(e){return new eC(new p(e.center[0],e.center[1],e.center[2]),e.magnitude)}clone(){return new eC(this.center.clone(),this.magnitude)}reset(){}}class eP{constructor(e){this.angle=e,this.type="ChangeEmitDirection",this._temp=new p,this._q=new c,this.memory={data:[],dataCount:0}}initialize(e){let t=e.velocity.length();0!=t&&(e.velocity.normalize(),0===e.velocity.x&&0===e.velocity.y?this._temp.set(0,e.velocity.z,0):this._temp.set(-e.velocity.y,e.velocity.x,0),this.angle.startGen(this.memory),this._q.setFromAxisAngle(this._temp.normalize(),this.angle.genValue(this.memory)),this._temp.copy(e.velocity),e.velocity.applyQuaternion(this._q),this._q.setFromAxisAngle(this._temp,Math.random()*Math.PI*2),e.velocity.applyQuaternion(this._q),e.velocity.setLength(t))}update(e,t){}frameUpdate(e){}toJSON(){return{type:this.type,angle:this.angle.toJSON()}}static fromJSON(e){return new eP(q(e.angle))}clone(){return new eP(this.angle)}reset(){}}(i=r||(r={}))[i.Death=0]="Death",i[i.Birth=1]="Birth",i[i.Frame=2]="Frame";class eO{constructor(e,t,i,s=r.Frame,a=1){this.particleSystem=e,this.useVelocityAsBasis=t,this.subParticleSystem=i,this.mode=s,this.emitProbability=a,this.type="EmitSubParticleSystem",this.q_=new c,this.v_=new p,this.v2_=new p,this.subEmissions=[],this.subParticleSystem&&this.subParticleSystem.system&&(this.subParticleSystem.system.onlyUsedByOther=!0)}initialize(e){}update(e,t){this.mode===r.Frame||this.mode===r.Birth&&0===e.age?this.emit(e,t):this.mode===r.Death&&e.age+t>=e.life&&this.emit(e,t)}emit(e,t){if(!this.subParticleSystem||Math.random()>this.emitProbability)return;let i=new v;this.setMatrixFromParticle(i,e),this.subEmissions.push({burstParticleCount:0,burstParticleIndex:0,isBursting:!1,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,matrix:i,travelDistance:0,particle:e})}frameUpdate(e){if(this.subParticleSystem)for(let t=0;t<this.subEmissions.length;t++)if(this.subEmissions[t].time>=this.subParticleSystem.system.duration)this.subEmissions[t]=this.subEmissions[this.subEmissions.length-1],this.subEmissions.length=this.subEmissions.length-1,t--;else{let i=this.subEmissions[t];i.particle&&i.particle.age<i.particle.life?this.setMatrixFromParticle(i.matrix,i.particle):i.particle=void 0,this.subParticleSystem.system.emit(e,i,i.matrix)}}toJSON(){return{type:this.type,subParticleSystem:this.subParticleSystem?this.subParticleSystem.uuid:"",useVelocityAsBasis:this.useVelocityAsBasis,mode:this.mode,emitProbability:this.emitProbability}}static fromJSON(e,t){return new eO(t,e.useVelocityAsBasis,e.subParticleSystem,e.mode,e.emitProbability)}clone(){return new eO(this.particleSystem,this.useVelocityAsBasis,this.subParticleSystem,this.mode,this.emitProbability)}reset(){}setMatrixFromParticle(e,t){let i;if(void 0===t.rotation||this.useVelocityAsBasis)if(0===t.velocity.x&&0===t.velocity.y&&(1===t.velocity.z||0===t.velocity.z))e.set(1,0,0,t.position.x,0,1,0,t.position.y,0,0,1,t.position.z,0,0,0,1);else{this.v_.copy(eo).cross(t.velocity),this.v2_.copy(t.velocity).cross(this.v_);let i=this.v_.length(),s=this.v2_.length();e.set(this.v_.x/i,this.v2_.x/s,t.velocity.x,t.position.x,this.v_.y/i,this.v2_.y/s,t.velocity.y,t.position.y,this.v_.z/i,this.v2_.z/s,t.velocity.z,t.position.z,0,0,0,1)}else t.rotation instanceof c?i=t.rotation:(this.q_.setFromAxisAngle(eo,t.rotation),i=this.q_),e.compose(t.position,i,en);this.particleSystem.worldSpace||e.multiplyMatrices(this.particleSystem.emitter.matrixWorld,e)}}let eR=.5*(Math.sqrt(3)-1),eI=(3-Math.sqrt(3))/6,ek=1/3,ez=1/6,eL=(Math.sqrt(5)-1)/4,eU=(5-Math.sqrt(5))/20,eN=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),eB=new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]);class eF{constructor(e=Math.random){const t="function"==typeof e?e:function(e){let t,i=0,s=0,a=0,r=1,n=(t=0xefc8249d,function(e){e=e.toString();for(let i=0;i<e.length;i++){let s=.02519603282416938*(t+=e.charCodeAt(i));t=s>>>0,s-=t,s*=t,t=s>>>0,s-=t,t+=0x100000000*s}return(t>>>0)*23283064365386963e-26});return i=n(" "),s=n(" "),a=n(" "),(i-=n(e))<0&&(i+=1),(s-=n(e))<0&&(s+=1),(a-=n(e))<0&&(a+=1),function(){let e=2091639*i+23283064365386963e-26*r;return i=s,s=a,a=e-(r=0|e)}}(e);this.p=function(e){let t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let i=0;i<255;i++){let s=i+~~(e()*(256-i)),a=t[i];t[i]=t[s],t[s]=a}return t}(t),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let e=0;e<512;e++)this.perm[e]=this.p[255&e],this.permMod12[e]=this.perm[e]%12}noise2D(e,t){let i,s,a=this.permMod12,r=this.perm,n=0,o=0,l=0,h=(e+t)*eR,d=Math.floor(e+h),u=Math.floor(t+h),c=(d+u)*eI,p=e-(d-c),m=t-(u-c);p>m?(i=1,s=0):(i=0,s=1);let f=p-i+eI,v=m-s+eI,g=p-1+2*eI,_=m-1+2*eI,y=255&d,x=255&u,A=.5-p*p-m*m;if(A>=0){let e=3*a[y+r[x]];A*=A,n=A*A*(eN[e]*p+eN[e+1]*m)}let b=.5-f*f-v*v;if(b>=0){let e=3*a[y+i+r[x+s]];b*=b,o=b*b*(eN[e]*f+eN[e+1]*v)}let S=.5-g*g-_*_;if(S>=0){let e=3*a[y+1+r[x+1]];S*=S,l=S*S*(eN[e]*g+eN[e+1]*_)}return 70*(n+o+l)}noise3D(e,t,i){let s,a,r,n,o,l,h,d,u,c,p=this.permMod12,m=this.perm,f=(e+t+i)*ek,v=Math.floor(e+f),g=Math.floor(t+f),_=Math.floor(i+f),y=(v+g+_)*ez,x=e-(v-y),A=t-(g-y),b=i-(_-y);x>=A?A>=b?(o=1,l=0,h=0,d=1,u=1,c=0):(x>=b?(o=1,l=0,h=0):(o=0,l=0,h=1),d=1,u=0,c=1):A<b?(o=0,l=0,h=1,d=0,u=1,c=1):x<b?(o=0,l=1,h=0,d=0,u=1,c=1):(o=0,l=1,h=0,d=1,u=1,c=0);let S=x-o+ez,M=A-l+ez,w=b-h+ez,E=x-d+2*ez,T=A-u+2*ez,D=b-c+2*ez,C=x-1+3*ez,P=A-1+3*ez,O=b-1+3*ez,R=255&v,I=255&g,k=255&_,z=.6-x*x-A*A-b*b;if(z<0)s=0;else{let e=3*p[R+m[I+m[k]]];z*=z,s=z*z*(eN[e]*x+eN[e+1]*A+eN[e+2]*b)}let L=.6-S*S-M*M-w*w;if(L<0)a=0;else{let e=3*p[R+o+m[I+l+m[k+h]]];L*=L,a=L*L*(eN[e]*S+eN[e+1]*M+eN[e+2]*w)}let U=.6-E*E-T*T-D*D;if(U<0)r=0;else{let e=3*p[R+d+m[I+u+m[k+c]]];U*=U,r=U*U*(eN[e]*E+eN[e+1]*T+eN[e+2]*D)}let N=.6-C*C-P*P-O*O;if(N<0)n=0;else{let e=3*p[R+1+m[I+1+m[k+1]]];N*=N,n=N*N*(eN[e]*C+eN[e+1]*P+eN[e+2]*O)}return 32*(s+a+r+n)}noise4D(e,t,i,s){let a,r,n,o,l,h=this.perm,d=(e+t+i+s)*eL,u=Math.floor(e+d),c=Math.floor(t+d),p=Math.floor(i+d),m=Math.floor(s+d),f=(u+c+p+m)*eU,v=e-(u-f),g=t-(c-f),_=i-(p-f),y=s-(m-f),x=0,A=0,b=0,S=0;v>g?x++:A++,v>_?x++:b++,v>y?x++:S++,g>_?A++:b++,g>y?A++:S++,_>y?b++:S++;let M=+(x>=3),w=+(A>=3),E=+(b>=3),T=+(S>=3),D=+(x>=2),C=+(A>=2),P=+(b>=2),O=+(S>=2),R=+(x>=1),I=+(A>=1),k=+(b>=1),z=+(S>=1),L=v-M+eU,U=g-w+eU,N=_-E+eU,B=y-T+eU,F=v-D+2*eU,V=g-C+2*eU,H=_-P+2*eU,W=y-O+2*eU,G=v-R+3*eU,Y=g-I+3*eU,X=_-k+3*eU,j=y-z+3*eU,q=v-1+4*eU,Q=g-1+4*eU,J=_-1+4*eU,Z=y-1+4*eU,K=255&u,$=255&c,ee=255&p,et=255&m,ei=.6-v*v-g*g-_*_-y*y;if(ei<0)a=0;else{let e=h[K+h[$+h[ee+h[et]]]]%32*4;ei*=ei,a=ei*ei*(eB[e]*v+eB[e+1]*g+eB[e+2]*_+eB[e+3]*y)}let es=.6-L*L-U*U-N*N-B*B;if(es<0)r=0;else{let e=h[K+M+h[$+w+h[ee+E+h[et+T]]]]%32*4;es*=es,r=es*es*(eB[e]*L+eB[e+1]*U+eB[e+2]*N+eB[e+3]*B)}let ea=.6-F*F-V*V-H*H-W*W;if(ea<0)n=0;else{let e=h[K+D+h[$+C+h[ee+P+h[et+O]]]]%32*4;ea*=ea,n=ea*ea*(eB[e]*F+eB[e+1]*V+eB[e+2]*H+eB[e+3]*W)}let er=.6-G*G-Y*Y-X*X-j*j;if(er<0)o=0;else{let e=h[K+R+h[$+I+h[ee+k+h[et+z]]]]%32*4;er*=er,o=er*er*(eB[e]*G+eB[e+1]*Y+eB[e+2]*X+eB[e+3]*j)}let en=.6-q*q-Q*Q-J*J-Z*Z;if(en<0)l=0;else{let e=h[K+1+h[$+1+h[ee+1+h[et+1]]]]%32*4;en*=en,l=en*en*(eB[e]*q+eB[e+1]*Q+eB[e+2]*J+eB[e+3]*Z)}return 27*(a+r+n+o+l)}}class eV{constructor(e,t,i,s){this.scale=e,this.octaves=t,this.velocityMultiplier=i,this.timeScale=s,this.type="TurbulenceField",this.generator=new eF,this.timeOffset=new p,this.temp=new p,this.temp2=new p,this.timeOffset.x=Math.random()/this.scale.x*this.timeScale.x,this.timeOffset.y=Math.random()/this.scale.y*this.timeScale.y,this.timeOffset.z=Math.random()/this.scale.z*this.timeScale.z}initialize(e){}update(e,t){let i=e.position.x/this.scale.x,s=e.position.y/this.scale.y,a=e.position.z/this.scale.z;this.temp.set(0,0,0);let r=1;for(let e=0;e<this.octaves;e++)this.temp2.set(this.generator.noise4D(i*r,s*r,a*r,this.timeOffset.x*r)/r,this.generator.noise4D(i*r,s*r,a*r,this.timeOffset.y*r)/r,this.generator.noise4D(i*r,s*r,a*r,this.timeOffset.z*r)/r),this.temp.add(this.temp2),r*=2;this.temp.multiply(this.velocityMultiplier),e.velocity.addScaledVector(this.temp,t)}toJSON(){return{type:this.type,scale:[this.scale.x,this.scale.y,this.scale.z],octaves:this.octaves,velocityMultiplier:[this.velocityMultiplier.x,this.velocityMultiplier.y,this.velocityMultiplier.z],timeScale:[this.timeScale.x,this.timeScale.y,this.timeScale.z]}}frameUpdate(e){this.timeOffset.x+=e*this.timeScale.x,this.timeOffset.y+=e*this.timeScale.y,this.timeOffset.z+=e*this.timeScale.z}static fromJSON(e){return new eV(new p(e.scale[0],e.scale[1],e.scale[2]),e.octaves,new p(e.velocityMultiplier[0],e.velocityMultiplier[1],e.velocityMultiplier[2]),new p(e.timeScale[0],e.timeScale[1],e.timeScale[2]))}clone(){return new eV(this.scale.clone(),this.octaves,this.velocityMultiplier.clone(),this.timeScale.clone())}reset(){}}let eH=[],eW=new p,eG=new c;class eY{constructor(e,t,i=new G(1),s=new G(0)){if(this.frequency=e,this.power=t,this.positionAmount=i,this.rotationAmount=s,this.type="Noise",this.duration=0,0===eH.length)for(let e=0;e<100;e++)eH.push(new eF)}initialize(e){e.lastPosNoise=new p,"number"==typeof e.rotation?e.lastRotNoise=0:e.lastRotNoise=new c,e.generatorIndex=[es(0,100),es(0,100),es(0,100),es(0,100)],this.positionAmount.startGen(e.memory),this.rotationAmount.startGen(e.memory),this.frequency.startGen(e.memory),this.power.startGen(e.memory)}update(e,t){let i=this.frequency.genValue(e.memory,e.age/e.life),s=this.power.genValue(e.memory,e.age/e.life),a=this.positionAmount.genValue(e.memory,e.age/e.life),r=this.rotationAmount.genValue(e.memory,e.age/e.life);a>0&&void 0!==e.lastPosNoise&&(e.position.sub(e.lastPosNoise),eW.set(eH[e.generatorIndex[0]].noise2D(0,e.age*i)*s*a,eH[e.generatorIndex[1]].noise2D(0,e.age*i)*s*a,eH[e.generatorIndex[2]].noise2D(0,e.age*i)*s*a),e.position.add(eW),e.lastPosNoise.copy(eW)),r>0&&void 0!==e.lastRotNoise&&("number"==typeof e.rotation?(e.rotation-=e.lastRotNoise,e.rotation+=eH[e.generatorIndex[3]].noise2D(0,e.age*i)*Math.PI*s*r):(e.lastRotNoise.invert(),e.rotation.multiply(e.lastRotNoise),eG.set(eH[e.generatorIndex[0]].noise2D(0,e.age*i)*s*r,eH[e.generatorIndex[1]].noise2D(0,e.age*i)*s*r,eH[e.generatorIndex[2]].noise2D(0,e.age*i)*s*r,eH[e.generatorIndex[3]].noise2D(0,e.age*i)*s*r).normalize(),e.rotation.multiply(eG),e.lastRotNoise.copy(eG)))}toJSON(){return{type:this.type,frequency:this.frequency.toJSON(),power:this.power.toJSON(),positionAmount:this.positionAmount.toJSON(),rotationAmount:this.rotationAmount.toJSON()}}frameUpdate(e){this.duration+=e}static fromJSON(e){return new eY(q(e.frequency),q(e.power),q(e.positionAmount),q(e.rotationAmount))}clone(){return new eY(this.frequency.clone(),this.power.clone(),this.positionAmount.clone(),this.rotationAmount.clone())}reset(){}}class eX{constructor(e=0,t=0,i=new p){this.scaleX=e,this.scaleY=t,this.position=i,this.locations=[]}transform(e,t){e.x=this.locations[t%this.locations.length].x*this.scaleX+this.position.x,e.y=this.locations[t%this.locations.length].y*this.scaleY+this.position.y,e.z=this.position.z}static fromJSON(e){let t=new eX(e.scaleX,e.scaleY,new p(e.position[0],e.position[1],e.position[2]));return t.locations=e.locations.map(e=>new T(e.x,e.y)),t}clone(){let e=new eX(this.scaleX,this.scaleY,this.position.clone());return e.locations=this.locations.map(e=>e.clone()),e}toJSON(){return{scaleX:this.scaleX,scaleY:this.scaleY,position:this.position,locations:this.locations.map(e=>({x:e.x,y:e.y}))}}fromImage(e,t){let i=document.createElement("canvas");i.width=e.width,i.height=e.height;let s=i.getContext("2d");if(!s)return;s.drawImage(e,0,0);let a=s.getImageData(0,0,i.width,i.height,{colorSpace:"srgb"});i.remove(),this.locations.length=0;for(let e=0;e<a.height;e++)for(let i=0;i<a.width;i++)a.data[(e*a.width+i)*4+3]>t&&this.locations.push(new T(i,a.height-e))}}class ej{constructor(e){this.type="ApplySequences",this.sequencers=[],this.time=0,this.index=0,this.pCount=0,this.tempV=new p,this.delay=e}initialize(e){e.id=this.pCount,e.dst=new p,e.begin=new p,e.inMotion=!1,this.pCount++}reset(){this.time=0,this.index=0,this.pCount=0}update(e,t){let i=this.sequencers[this.index],s=e.id*this.delay;this.time>=i[0].a+s&&this.time<=i[0].b+s?(e.inMotion||(e.inMotion=!0,e.begin.copy(e.position),i[1].transform(e.dst,e.id)),e.position.lerpVectors(e.begin,e.dst,ej.BEZIER.genValue((this.time-i[0].a-s)/(i[0].b-i[0].a)))):this.time>i[0].b+s&&(e.inMotion=!1)}frameUpdate(e){for(;this.index+1<this.sequencers.length&&this.time>=this.sequencers[this.index+1][0].a;)this.index++;this.time+=e}appendSequencer(e,t){this.sequencers.push([e,t])}toJSON(){return{type:this.type,delay:this.delay,sequencers:this.sequencers.map(([e,t])=>({range:e.toJSON(),sequencer:t.toJSON()}))}}static fromJSON(e){let t=new ej(e.delay);return e.sequencers.forEach(e=>{var i;t.sequencers.push([q(e.range),"TextureSequencer"===(i=e.sequencer).type?eX.fromJSON(i):new eX])}),t}clone(){let e=new ej(this.delay);return e.sequencers=this.sequencers.map(e=>[e[0].clone(),e[1].clone()]),e}}ej.BEZIER=new R(0,0,1,1);class eq{constructor(e,t){this.color=e,this.speedRange=t,this.type="ColorBySpeed"}initialize(e){this.color.startGen(e.memory)}update(e,t){let i=(e.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.color.genColor(e.memory,e.color,i),e.color.x*=e.startColor.x,e.color.y*=e.startColor.y,e.color.z*=e.startColor.z,e.color.w*=e.startColor.w}frameUpdate(e){}toJSON(){return{type:this.type,color:this.color.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(e){return new eq(W(e.color),Y.fromJSON(e.speedRange))}clone(){return new eq(this.color.clone(),this.speedRange.clone())}reset(){}}class eQ{initialize(e){this.size.startGen(e.memory)}constructor(e,t){this.size=e,this.speedRange=t,this.type="SizeBySpeed"}update(e){let t=(e.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.size instanceof $?this.size.genValue(e.memory,e.size,t).multiply(e.startSize):e.size.copy(e.startSize).multiplyScalar(this.size.genValue(e.memory,t))}toJSON(){return{type:this.type,size:this.size.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(e){return new eQ(ee(e.size),Y.fromJSON(e.speedRange))}frameUpdate(e){}clone(){return new eQ(this.size.clone(),this.speedRange.clone())}reset(){}}class eJ{constructor(e,t){this.angularVelocity=e,this.speedRange=t,this.type="RotationBySpeed",this.tempQuat=new c}initialize(e){"number"==typeof e.rotation&&this.angularVelocity.startGen(e.memory)}update(e,t){if("number"==typeof e.rotation){let i=(e.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);e.rotation+=t*this.angularVelocity.genValue(e.memory,i)}}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(e){return new eJ(q(e.angularVelocity),Y.fromJSON(e.speedRange))}frameUpdate(e){}clone(){return new eJ(this.angularVelocity.clone(),this.speedRange.clone())}reset(){}}class eZ{initialize(e){this.speed.startGen(e.memory)}constructor(e,t){this.speed=e,this.dampen=t,this.type="LimitSpeedOverLife"}update(e,t){let i=e.velocity.length(),s=this.speed.genValue(e.memory,e.age/e.life);i>s&&e.velocity.multiplyScalar(1-(i-s)/i*this.dampen*t*20)}toJSON(){return{type:this.type,speed:this.speed.toJSON(),dampen:this.dampen}}static fromJSON(e){return new eZ(q(e.speed),e.dampen)}frameUpdate(e){}clone(){return new eZ(this.speed.clone(),this.dampen)}reset(){}}let eK={ApplyForce:{type:"ApplyForce",constructor:eD,params:[["direction",["vec3"]],["magnitude",["value"]]],loadJSON:eD.fromJSON},Noise:{type:"Noise",constructor:eY,params:[["frequency",["value"]],["power",["value"]],["positionAmount",["value"]],["rotationAmount",["value"]]],loadJSON:eY.fromJSON},TurbulenceField:{type:"TurbulenceField",constructor:eV,params:[["scale",["vec3"]],["octaves",["number"]],["velocityMultiplier",["vec3"]],["timeScale",["vec3"]]],loadJSON:eV.fromJSON},GravityForce:{type:"GravityForce",constructor:eC,params:[["center",["vec3"]],["magnitude",["number"]]],loadJSON:eC.fromJSON},ColorOverLife:{type:"ColorOverLife",constructor:em,params:[["color",["colorFunc"]]],loadJSON:em.fromJSON},RotationOverLife:{type:"RotationOverLife",constructor:ef,params:[["angularVelocity",["value","valueFunc"]]],loadJSON:ef.fromJSON},Rotation3DOverLife:{type:"Rotation3DOverLife",constructor:ev,params:[["angularVelocity",["rotationFunc"]]],loadJSON:ev.fromJSON},SizeOverLife:{type:"SizeOverLife",constructor:e_,params:[["size",["value","valueFunc","vec3Func"]]],loadJSON:e_.fromJSON},ColorBySpeed:{type:"ColorBySpeed",constructor:eq,params:[["color",["colorFunc"]],["speedRange",["range"]]],loadJSON:eq.fromJSON},RotationBySpeed:{type:"RotationBySpeed",constructor:eJ,params:[["angularVelocity",["value","valueFunc"]],["speedRange",["range"]]],loadJSON:eJ.fromJSON},SizeBySpeed:{type:"SizeBySpeed",constructor:eQ,params:[["size",["value","valueFunc","vec3Func"]],["speedRange",["range"]]],loadJSON:eQ.fromJSON},SpeedOverLife:{type:"SpeedOverLife",constructor:ey,params:[["speed",["value","valueFunc"]]],loadJSON:ey.fromJSON},FrameOverLife:{type:"FrameOverLife",constructor:ex,params:[["frame",["value","valueFunc"]]],loadJSON:ex.fromJSON},ForceOverLife:{type:"ForceOverLife",constructor:eg,params:[["x",["value","valueFunc"]],["y",["value","valueFunc"]],["z",["value","valueFunc"]]],loadJSON:eg.fromJSON},OrbitOverLife:{type:"OrbitOverLife",constructor:eA,params:[["orbitSpeed",["value","valueFunc"]],["axis",["vec3"]]],loadJSON:eA.fromJSON},WidthOverLength:{type:"WidthOverLength",constructor:eT,params:[["width",["value","valueFunc"]]],loadJSON:eT.fromJSON},ChangeEmitDirection:{type:"ChangeEmitDirection",constructor:eP,params:[["angle",["value"]]],loadJSON:eP.fromJSON},EmitSubParticleSystem:{type:"EmitSubParticleSystem",constructor:eO,params:[["particleSystem",["self"]],["useVelocityAsBasis",["boolean"]],["subParticleSystem",["particleSystem"]],["mode",["number"]],["emitProbability",["number"]]],loadJSON:eO.fromJSON},LimitSpeedOverLife:{type:"LimitSpeedOverLife",constructor:eZ,params:[["speed",["value","valueFunc"]],["dampen",["number"]]],loadJSON:eZ.fromJSON}};var e$=`
#ifdef SOFT_PARTICLES

    /* #ifdef LOGDEPTH
    float distSample = linearize_depth_log(sampleDepth, near, far);
    #else
    float distSample = ortho ? linearize_depth_ortho(sampleDepth, near, far) : linearize_depth(sampleDepth, near, far);
    #endif */

    vec2 p2 = projPosition.xy / projPosition.w;
    
    p2 = 0.5 * p2 + 0.5;

    float readDepth = texture2D(depthTexture, p2.xy).r;
    float viewDepth = linearize_depth(readDepth);

    float softParticlesFade = saturate(SOFT_INV_FADE_DISTANCE * ((viewDepth - SOFT_NEAR_FADE) - linearDepth));
    
    gl_FragColor *= softParticlesFade;

    //gl_FragColor = vec4(softParticlesFade , 0, 0, 1);
#endif
`,e0=`
#ifdef SOFT_PARTICLES

    uniform sampler2D depthTexture;
    uniform vec4 projParams;
    uniform vec2 softParams;

    varying vec4 projPosition;
    varying float linearDepth;

    #define SOFT_NEAR_FADE softParams.x
    #define SOFT_INV_FADE_DISTANCE softParams.y

    #define zNear projParams.x
    #define zFar projParams.y

    float linearize_depth(float d)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }

#endif
`,e1=`
#ifdef SOFT_PARTICLES
    varying vec4 projPosition;
    varying float linearDepth;
#endif
`,e2=`
#ifdef SOFT_PARTICLES
    projPosition = gl_Position;
    linearDepth = -mvPosition.z;
#endif
`,e3=`
#ifdef USE_MAP
    vec4 texelColor = texture2D( map, vUv);
    #ifdef TILE_BLEND
        texelColor = mix( texelColor, texture2D( map, vUvNext ), vUvBlend );
    #endif
    diffuseColor *= texelColor;
#endif
`,e4=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`,e5=`
#ifdef UV_TILE
    attribute float uvTile;
    uniform vec2 tileCount;
    
    mat3 makeTileTransform(float uvTile) {
        float col = mod(uvTile, tileCount.x);
        float row = (tileCount.y - floor(uvTile / tileCount.x) - 1.0);
        
        return mat3(
          1.0 / tileCount.x, 0.0, 0.0,
          0.0, 1.0 / tileCount.y, 0.0, 
          col / tileCount.x, row / tileCount.y, 1.0);
    }
#else
    mat3 makeTileTransform(float uvTile) {
        return mat3(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
    }
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`,e6=`
#ifdef UV_TILE
    mat3 tileTransform = makeTileTransform(floor(uvTile));
    #ifdef TILE_BLEND
        mat3 nextTileTransform = makeTileTransform(ceil(uvTile));
        vUvBlend = fract(uvTile);
    #endif
#else
    mat3 tileTransform = makeTileTransform(0.0);
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

vUv = (tileTransform *vec3( uv, 1 )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vUvNext = (nextTileTransform *vec3( uv, 1 )).xy;
#endif

#endif
#ifdef USE_MAP

vMapUv = ( tileTransform * (mapTransform * vec3( MAP_UV, 1 ) )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vMapUvNext = (nextTileTransform * (mapTransform * vec3( MAP_UV, 1 ))).xy;
#endif

#endif
#ifdef USE_ALPHAMAP

vAlphaMapUv = ( tileTransform * (alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) )).xy;
    
#endif
#ifdef USE_LIGHTMAP

vLightMapUv = ( tileTransform * (lightMapTransform * vec3( LIGHTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_AOMAP

vAoMapUv = ( tileTransform * (aoMapTransform * vec3( AOMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_BUMPMAP

vBumpMapUv = ( tileTransform * (bumpMapTransform * vec3( BUMPMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_NORMALMAP

vNormalMapUv = ( tileTransform * (normalMapTransform * vec3( NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

vDisplacementMapUv = ( tileTransform * (displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_EMISSIVEMAP

vEmissiveMapUv = ( tileTransform * (emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_METALNESSMAP

vMetalnessMapUv = ( tileTransform * (metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ROUGHNESSMAP

vRoughnessMapUv = ( tileTransform * (roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ANISOTROPYMAP

vAnisotropyMapUv = ( tileTransform * (anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOATMAP

vClearcoatMapUv = ( tileTransform * (clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

vClearcoatNormalMapUv = ( tileTransform * (clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

vClearcoatRoughnessMapUv = ( tileTransform * (clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

vIridescenceMapUv = ( tileTransform * (iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

vIridescenceThicknessMapUv = ( tileTransform * (iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

vSheenColorMapUv = ( tileTransform * (sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

vSheenRoughnessMapUv = ( tileTransform * (sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULARMAP

vSpecularMapUv = ( tileTransform * (specularMapTransform * vec3( SPECULARMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

vSpecularColorMapUv = ( tileTransform * (specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

vSpecularIntensityMapUv = ( tileTransform * (specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

vTransmissionMapUv = ( tileTransform * transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_THICKNESSMAP

vThicknessMapUv = ( tileTransform * thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) )).xy;

#endif

`;let e9=h.ShaderChunk;class e8 extends h.Object3D{constructor(e){super(),this.type="ParticleEmitter",this.system=e}clone(){let e=this.system.clone();return e.emitter.copy(this,!0),e.emitter}dispose(){}extractFromCache(e){let t=[];for(let i in e){let s=e[i];delete s.metadata,t.push(s)}return t}toJSON(e,t={}){let i=this.children;this.children=this.children.filter(e=>"ParticleSystemPreview"!==e.type);let s=super.toJSON(e);return this.children=i,null!==this.system&&(s.object.ps=this.system.toJSON(e,t)),s}}(s=n||(n={}))[s.BillBoard=0]="BillBoard",s[s.StretchedBillBoard=1]="StretchedBillBoard",s[s.Mesh=2]="Mesh",s[s.Trail=3]="Trail",s[s.HorizontalBillBoard=4]="HorizontalBillBoard",s[s.VerticalBillBoard=5]="VerticalBillBoard";class e7 extends h.Mesh{constructor(e){super(),this.type="VFXBatch",this.maxParticles=1e3,this.systems=new Set;const t=new h.Layers;t.mask=e.layers.mask;const i=e.material.clone();i.defines={},Object.assign(i.defines,e.material.defines),this.settings={instancingGeometry:e.instancingGeometry,renderMode:e.renderMode,renderOrder:e.renderOrder,material:i,uTileCount:e.uTileCount,vTileCount:e.vTileCount,blendTiles:e.blendTiles,softParticles:e.softParticles,softNearFade:e.softNearFade,softFarFade:e.softFarFade,layers:t},this.frustumCulled=!1,this.renderOrder=this.settings.renderOrder}addSystem(e){this.systems.add(e)}removeSystem(e){this.systems.delete(e)}applyDepthTexture(e){let t=this.material.uniforms.depthTexture;t&&t.value!==e&&(t.value=e,this.material.needsUpdate=!0)}}let te=new p(0,0,1),tt=new c,ti=new p,ts=new p;new p;let ta=new h.PlaneGeometry(1,1,1,1);class tr{set time(e){this.emissionState.time=e}get time(){return this.emissionState.time}get layers(){return this.rendererSettings.layers}get texture(){return this.rendererSettings.material.map}set texture(e){this.rendererSettings.material.map=e,this.neededToUpdateRender=!0}get material(){return this.rendererSettings.material}set material(e){this.rendererSettings.material=e,this.neededToUpdateRender=!0}get uTileCount(){return this.rendererSettings.uTileCount}set uTileCount(e){this.rendererSettings.uTileCount=e,this.neededToUpdateRender=!0}get vTileCount(){return this.rendererSettings.vTileCount}set vTileCount(e){this.rendererSettings.vTileCount=e,this.neededToUpdateRender=!0}get blendTiles(){return this.rendererSettings.blendTiles}set blendTiles(e){this.rendererSettings.blendTiles=e,this.neededToUpdateRender=!0}get softParticles(){return this.rendererSettings.softParticles}set softParticles(e){this.rendererSettings.softParticles=e,this.neededToUpdateRender=!0}get softNearFade(){return this.rendererSettings.softNearFade}set softNearFade(e){this.rendererSettings.softNearFade=e,this.neededToUpdateRender=!0}get softFarFade(){return this.rendererSettings.softFarFade}set softFarFade(e){this.rendererSettings.softFarFade=e,this.neededToUpdateRender=!0}get instancingGeometry(){return this.rendererSettings.instancingGeometry}set instancingGeometry(e){this.restart(),this.particles.length=0,this.rendererSettings.instancingGeometry=e,this.neededToUpdateRender=!0}get renderMode(){return this.rendererSettings.renderMode}set renderMode(e){if(this.rendererSettings.renderMode!==e){let t=!1;switch(this.rendererSettings.renderMode===n.Trail&&(t=!0),this.rendererSettings.renderMode===n.Mesh&&(this.startRotation=new G(0)),e){case n.Trail:this.rendererEmitterSettings={startLength:new G(30),followLocalOrigin:!1},t=!0;break;case n.Mesh:this.rendererEmitterSettings={geometry:new h.PlaneGeometry(1,1)},this.startRotation=new J(new p(0,1,0),new G(0));break;case n.StretchedBillBoard:this.rendererEmitterSettings={speedFactor:0,lengthFactor:2};break;case n.BillBoard:case n.VerticalBillBoard:case n.HorizontalBillBoard:this.rendererEmitterSettings={}}this.rendererSettings.renderMode=e,t&&(this.restart(),this.particles.length=0),this.neededToUpdateRender=!0}}get renderOrder(){return this.rendererSettings.renderOrder}set renderOrder(e){this.rendererSettings.renderOrder=e,this.neededToUpdateRender=!0}get blending(){return this.rendererSettings.material.blending}set blending(e){this.rendererSettings.material.blending=e,this.neededToUpdateRender=!0}constructor(e){var t,i,s,a,r,o,l,d,u,c,m,f,v,g,_,y,x,A,b,S,M,w,E,T,P,O;if(this.temp=new p,this.travelDistance=0,this.normalMatrix=new C,this.memory=[],this.listeners={},this.firstTimeUpdate=!0,this.autoDestroy=void 0!==e.autoDestroy&&e.autoDestroy,this.duration=null!=(t=e.duration)?t:1,this.looping=void 0===e.looping||e.looping,this.prewarm=void 0!==e.prewarm&&e.prewarm,this.startLife=null!=(i=e.startLife)?i:new G(5),this.startSpeed=null!=(s=e.startSpeed)?s:new G(0),this.startRotation=null!=(a=e.startRotation)?a:new G(0),this.startSize=null!=(r=e.startSize)?r:new G(1),this.startColor=null!=(o=e.startColor)?o:new H(new D(1,1,1,1)),this.emissionOverTime=null!=(l=e.emissionOverTime)?l:new G(10),this.emissionOverDistance=null!=(d=e.emissionOverDistance)?d:new G(0),this.emissionBursts=null!=(u=e.emissionBursts)?u:[],this.onlyUsedByOther=null!=(c=e.onlyUsedByOther)&&c,this.emitterShape=null!=(m=e.shape)?m:new ed,this.behaviors=null!=(f=e.behaviors)?f:[],this.worldSpace=null!=(v=e.worldSpace)&&v,this.rendererEmitterSettings=null!=(g=e.rendererEmitterSettings)?g:{},e.renderMode===n.StretchedBillBoard){const t=this.rendererEmitterSettings;void 0!==e.speedFactor&&(t.speedFactor=e.speedFactor),t.speedFactor=null!=(_=t.speedFactor)?_:0,t.lengthFactor=null!=(y=t.lengthFactor)?y:0}this.rendererSettings={instancingGeometry:null!=(x=e.instancingGeometry)?x:ta,renderMode:null!=(A=e.renderMode)?A:n.BillBoard,renderOrder:null!=(b=e.renderOrder)?b:0,material:e.material,uTileCount:null!=(S=e.uTileCount)?S:1,vTileCount:null!=(M=e.vTileCount)?M:1,blendTiles:null!=(w=e.blendTiles)&&w,softParticles:null!=(E=e.softParticles)&&E,softNearFade:null!=(T=e.softNearFade)?T:0,softFarFade:null!=(P=e.softFarFade)?P:0,layers:null!=(O=e.layers)?O:new h.Layers},this.neededToUpdateRender=!0,this.particles=[],this.startTileIndex=e.startTileIndex||new G(0),this.emitter=new e8(this),this.paused=!1,this.particleNum=0,this.emissionState={isBursting:!1,burstParticleIndex:0,burstParticleCount:0,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,travelDistance:0},this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1}pause(){this.paused=!0}play(){this.paused=!1}stop(){this.restart(),this.pause()}spawn(e,t,i){tt.setFromRotationMatrix(i),i.decompose(ti,tt,ts);for(let s=0;s<e;s++){for(t.burstParticleIndex=s,this.particleNum++;this.particles.length<this.particleNum;)this.rendererSettings.renderMode===n.Trail?this.particles.push(new eE):this.particles.push(new eM);let e=this.particles[this.particleNum-1];if(e.reset(),e.speedModifier=1,this.startColor.startGen(e.memory),this.startColor.genColor(e.memory,e.startColor,this.emissionState.time),e.color.copy(e.startColor),this.startSpeed.startGen(e.memory),e.startSpeed=this.startSpeed.genValue(e.memory,t.time/this.duration),this.startLife.startGen(e.memory),e.life=this.startLife.genValue(e.memory,t.time/this.duration),e.age=0,this.startSize.startGen(e.memory),"vec3function"===this.startSize.type)this.startSize.genValue(e.memory,e.startSize,t.time/this.duration);else{let i=this.startSize.genValue(e.memory,t.time/this.duration);e.startSize.set(i,i,i)}this.startTileIndex.startGen(e.memory),e.uvTile=this.startTileIndex.genValue(e.memory),e.size.copy(e.startSize),this.rendererSettings.renderMode===n.Mesh||this.rendererSettings.renderMode===n.BillBoard||this.rendererSettings.renderMode===n.VerticalBillBoard||this.rendererSettings.renderMode===n.HorizontalBillBoard||this.rendererSettings.renderMode===n.StretchedBillBoard?(this.startRotation.startGen(e.memory),this.rendererSettings.renderMode===n.Mesh?(e.rotation instanceof c||(e.rotation=new c),"rotation"===this.startRotation.type?this.startRotation.genValue(e.memory,e.rotation,1,t.time/this.duration):e.rotation.setFromAxisAngle(te,this.startRotation.genValue(e.memory,t.time/this.duration))):"rotation"===this.startRotation.type?e.rotation=0:e.rotation=this.startRotation.genValue(e.memory,t.time/this.duration)):this.rendererSettings.renderMode===n.Trail&&(this.rendererEmitterSettings.startLength.startGen(e.memory),e.length=this.rendererEmitterSettings.startLength.genValue(e.memory,t.time/this.duration)),this.emitterShape.initialize(e,t),this.rendererSettings.renderMode===n.Trail&&this.rendererEmitterSettings.followLocalOrigin&&(e.localPosition=new p().copy(e.position)),this.worldSpace?(e.position.applyMatrix4(i),e.startSize.multiply(ts).abs(),e.size.copy(e.startSize),e.velocity.multiply(ts).applyMatrix3(this.normalMatrix),e.rotation&&e.rotation instanceof c&&e.rotation.multiplyQuaternions(tt,e.rotation)):this.onlyUsedByOther&&(e.parentMatrix=i);for(let t=0;t<this.behaviors.length;t++)this.behaviors[t].initialize(e,this)}}endEmit(){this.emitEnded=!0,this.autoDestroy&&(this.markForDestroy=!0),this.fire({type:"emitEnd",particleSystem:this})}dispose(){this._renderer&&this._renderer.deleteSystem(this),this.emitter.dispose(),this.emitter.parent&&this.emitter.parent.remove(this.emitter),this.fire({type:"destroy",particleSystem:this})}restart(){this.memory.length=0,this.paused=!1,this.particleNum=0,this.emissionState.isBursting=!1,this.emissionState.burstIndex=0,this.emissionState.burstWaveIndex=0,this.emissionState.time=0,this.emissionState.waitEmiting=0,this.behaviors.forEach(e=>{e.reset()}),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1,this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory)}update(e){if(this.paused)return;let t=this.emitter;for(;t.parent;)t=t.parent;if("Scene"!==t.type)return void this.dispose();if(this.firstTimeUpdate&&(this.firstTimeUpdate=!1,this.emitter.updateWorldMatrix(!0,!1)),this.emitEnded&&0===this.particleNum){this.markForDestroy&&this.emitter.parent&&this.dispose();return}if(this.looping&&this.prewarm&&!this.prewarmed){this.prewarmed=!0;for(let e=0;e<60*this.duration;e++)this.update(.016666666666666666)}e>.1&&(e=.1),this.neededToUpdateRender&&(this._renderer&&this._renderer.updateSystem(this),this.neededToUpdateRender=!1),this.onlyUsedByOther||this.emit(e,this.emissionState,this.emitter.matrixWorld),this.emitterShape.update(this,e);for(let t=0;t<this.behaviors.length;t++){this.behaviors[t].frameUpdate(e);for(let i=0;i<this.particleNum;i++)this.particles[i].died||this.behaviors[t].update(this.particles[i],e)}for(let t=0;t<this.particleNum;t++)this.rendererEmitterSettings.followLocalOrigin&&this.particles[t].localPosition?(this.particles[t].position.copy(this.particles[t].localPosition),this.particles[t].parentMatrix?this.particles[t].position.applyMatrix4(this.particles[t].parentMatrix):this.particles[t].position.applyMatrix4(this.emitter.matrixWorld)):this.particles[t].position.addScaledVector(this.particles[t].velocity,e*this.particles[t].speedModifier),this.particles[t].age+=e;if(this.rendererSettings.renderMode===n.Trail)for(let e=0;e<this.particleNum;e++)this.particles[e].update();for(let e=0;e<this.particleNum;e++){let t=this.particles[e];!t.died||t instanceof eE&&0!==t.previous.length||(this.particles[e]=this.particles[this.particleNum-1],this.particles[this.particleNum-1]=t,this.particleNum--,e--,this.fire({type:"particleDied",particleSystem:this,particle:t}))}}emit(e,t,i){t.time>this.duration&&(this.looping?(t.time-=this.duration,t.burstIndex=0,this.behaviors.forEach(e=>{e.reset()})):this.emitEnded||this.onlyUsedByOther||this.endEmit()),this.normalMatrix.getNormalMatrix(i);let s=Math.ceil(t.waitEmiting);for(this.spawn(s,t,i),t.waitEmiting-=s;t.burstIndex<this.emissionBursts.length&&this.emissionBursts[t.burstIndex].time<=t.time;){if(Math.random()<this.emissionBursts[t.burstIndex].probability){let e=this.emissionBursts[t.burstIndex].count.genValue(this.memory,this.time);t.isBursting=!0,t.burstParticleCount=e,this.spawn(e,t,i),t.isBursting=!1}t.burstIndex++}if(!this.emitEnded&&(t.waitEmiting+=e*this.emissionOverTime.genValue(this.memory,t.time/this.duration),void 0!=t.previousWorldPos)){this.temp.set(i.elements[12],i.elements[13],i.elements[14]),t.travelDistance+=t.previousWorldPos.distanceTo(this.temp);let e=this.emissionOverDistance.genValue(this.memory,t.time/this.duration);if(t.travelDistance*e>0){let i=Math.floor(t.travelDistance*e);t.travelDistance-=i/e,t.waitEmiting+=i}}void 0===t.previousWorldPos&&(t.previousWorldPos=new p),t.previousWorldPos.set(i.elements[12],i.elements[13],i.elements[14]),t.time+=e}toJSON(e,t={}){var i;let s;if((void 0===e||"string"==typeof e)&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}}),e.materials[this.rendererSettings.material.uuid]=this.rendererSettings.material.toJSON(e),t.useUrlForImage&&(null==(i=this.texture)?void 0:i.source)!==void 0){let t=this.texture.source;e.images[t.uuid]={uuid:t.uuid,url:this.texture.image.url}}s=this.renderMode===n.Trail?{startLength:this.rendererEmitterSettings.startLength.toJSON(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===n.Mesh?{}:this.renderMode===n.StretchedBillBoard?{speedFactor:this.rendererEmitterSettings.speedFactor,lengthFactor:this.rendererEmitterSettings.lengthFactor}:{};let a=this.rendererSettings.instancingGeometry;return e.geometries&&!e.geometries[a.uuid]&&(e.geometries[a.uuid]=a.toJSON()),{version:"3.0",autoDestroy:this.autoDestroy,looping:this.looping,prewarm:this.prewarm,duration:this.duration,shape:this.emitterShape.toJSON(),startLife:this.startLife.toJSON(),startSpeed:this.startSpeed.toJSON(),startRotation:this.startRotation.toJSON(),startSize:this.startSize.toJSON(),startColor:this.startColor.toJSON(),emissionOverTime:this.emissionOverTime.toJSON(),emissionOverDistance:this.emissionOverDistance.toJSON(),emissionBursts:this.emissionBursts.map(e=>({time:e.time,count:e.count.toJSON(),probability:e.probability,interval:e.interval,cycle:e.cycle})),onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry.uuid,renderOrder:this.renderOrder,renderMode:this.renderMode,rendererEmitterSettings:s,material:this.rendererSettings.material.uuid,layers:this.layers.mask,startTileIndex:this.startTileIndex.toJSON(),uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.rendererSettings.softParticles,softFarFade:this.rendererSettings.softFarFade,softNearFade:this.rendererSettings.softNearFade,behaviors:this.behaviors.map(e=>e.toJSON()),worldSpace:this.worldSpace}}static fromJSON(e,t,i){var s,a,r;let o,l=(r=e.shape,ep[r.type].loadJSON(r,t));if(e.renderMode===n.Trail){let t=e.rendererEmitterSettings;o={startLength:void 0!=t.startLength?q(t.startLength):new G(30),followLocalOrigin:t.followLocalOrigin}}else e.renderMode===n.Mesh?o={}:e.renderMode===n.StretchedBillBoard?(o=e.rendererEmitterSettings,void 0!=e.speedFactor&&(o.speedFactor=e.speedFactor)):o={};let d=new h.Layers;e.layers&&(d.mask=e.layers);let u=new tr({autoDestroy:e.autoDestroy,looping:e.looping,prewarm:e.prewarm,duration:e.duration,shape:l,startLife:q(e.startLife),startSpeed:q(e.startSpeed),startRotation:ee(e.startRotation),startSize:ee(e.startSize),startColor:W(e.startColor),emissionOverTime:q(e.emissionOverTime),emissionOverDistance:q(e.emissionOverDistance),emissionBursts:null==(s=e.emissionBursts)?void 0:s.map(e=>{var t,i,s;return{time:e.time,count:"number"==typeof e.count?new G(e.count):q(e.count),probability:null!=(t=e.probability)?t:1,interval:null!=(i=e.interval)?i:.1,cycle:null!=(s=e.cycle)?s:1}}),onlyUsedByOther:e.onlyUsedByOther,instancingGeometry:t.geometries[e.instancingGeometry],renderMode:e.renderMode,rendererEmitterSettings:o,renderOrder:e.renderOrder,layers:d,material:e.material?t.materials[e.material]:new h.MeshBasicMaterial(e.texture?{map:t.textures[e.texture],transparent:null==(a=e.transparent)||a,blending:e.blending,side:h.DoubleSide}:{color:0xffffff,transparent:!0,blending:h.AdditiveBlending,side:h.DoubleSide}),startTileIndex:"number"==typeof e.startTileIndex?new G(e.startTileIndex):q(e.startTileIndex),uTileCount:e.uTileCount,vTileCount:e.vTileCount,blendTiles:e.blendTiles,softParticles:e.softParticles,softFarFade:e.softFarFade,softNearFade:e.softNearFade,behaviors:[],worldSpace:e.worldSpace});return u.behaviors=e.behaviors.map(e=>{let t=eK[e.type]?eK[e.type].loadJSON(e,u):null;return t&&"EmitSubParticleSystem"===t.type&&(i[e.subParticleSystem]=t),t}).filter(e=>null!==e),u}addBehavior(e){this.behaviors.push(e)}getRendererSettings(){return this.rendererSettings}addEventListener(e,t){this.listeners[e]||(this.listeners[e]=[]),this.listeners[e].push(t)}removeAllEventListeners(e){this.listeners[e]&&(this.listeners[e]=[])}removeEventListener(e,t){if(this.listeners[e]){let i=this.listeners[e].indexOf(t);-1!==i&&this.listeners[e].splice(i,1)}}fire(e){this.listeners[e.type]&&this.listeners[e.type].forEach(t=>t(e))}clone(){let e,t=[];for(let e of this.emissionBursts){let i={};Object.assign(i,e),t.push(i)}let i=[];for(let e of this.behaviors)i.push(e.clone());e=this.renderMode===n.Trail?{startLength:this.rendererEmitterSettings.startLength.clone(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===n.StretchedBillBoard?{lengthFactor:this.rendererEmitterSettings.lengthFactor,speedFactor:this.rendererEmitterSettings.speedFactor}:{};let s=new h.Layers;return s.mask=this.layers.mask,new tr({autoDestroy:this.autoDestroy,looping:this.looping,duration:this.duration,shape:this.emitterShape.clone(),startLife:this.startLife.clone(),startSpeed:this.startSpeed.clone(),startRotation:this.startRotation.clone(),startSize:this.startSize.clone(),startColor:this.startColor.clone(),emissionOverTime:this.emissionOverTime.clone(),emissionOverDistance:this.emissionOverDistance.clone(),emissionBursts:t,onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry,renderMode:this.renderMode,renderOrder:this.renderOrder,rendererEmitterSettings:e,material:this.rendererSettings.material,startTileIndex:this.startTileIndex,uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.softParticles,softFarFade:this.softFarFade,softNearFade:this.softNearFade,behaviors:i,worldSpace:this.worldSpace,layers:s})}}var tn=`

#include <common>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <alphatest_pars_fragment>

#include <tile_pars_fragment>
#include <soft_pars_fragment>

void main() {

    #include <clipping_planes_fragment>
    
    vec3 outgoingLight = vec3( 0.0 );
    vec4 diffuseColor = vColor;
    
    #include <logdepthbuf_fragment>
    
    #include <tile_fragment>
    #include <alphatest_fragment>

    outgoingLight = diffuseColor.rgb;
    
    #ifdef USE_COLOR_AS_ALPHA
    gl_FragColor = vec4( outgoingLight, diffuseColor.r );
    #else
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    #endif
    
    #include <soft_fragment>
    #include <tonemapping_fragment>
}
`,to=`
#define STANDARD

#ifdef PHYSICAL
#define IOR
#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
uniform float ior;
#endif

#ifdef USE_SPECULAR
uniform float specularIntensity;
uniform vec3 specularColor;

#ifdef USE_SPECULAR_COLORMAP
uniform sampler2D specularColorMap;
#endif

#ifdef USE_SPECULAR_INTENSITYMAP
uniform sampler2D specularIntensityMap;
#endif
#endif

#ifdef USE_CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif

#ifdef USE_DISPERSION
uniform float dispersion;
#endif

#ifdef USE_IRIDESCENCE
uniform float iridescence;
uniform float iridescenceIOR;
uniform float iridescenceThicknessMinimum;
uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
uniform vec3 sheenColor;
uniform float sheenRoughness;

#ifdef USE_SHEEN_COLORMAP
uniform sampler2D sheenColorMap;
#endif

#ifdef USE_SHEEN_ROUGHNESSMAP
uniform sampler2D sheenRoughnessMap;
#endif
#endif

#ifdef USE_ANISOTROPY
uniform vec2 anisotropyVector;

#ifdef USE_ANISOTROPYMAP
uniform sampler2D anisotropyMap;
#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

vec4 diffuseColor = vec4( diffuse, opacity );
#include <clipping_planes_fragment>

ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
vec3 totalEmissiveRadiance = emissive;

#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>

// accumulation
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>

// modulation
#include <aomap_fragment>

vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

#include <transmission_fragment>

vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

#ifdef USE_SHEEN

// Sheen energy compensation approximation calculation can be found at the end of
// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

#endif

#ifdef USE_CLEARCOAT

float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

#endif

#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}`,tl=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;

void main() {
	
    vec2 alignedPosition = position.xy * size.xy;
    
    vec2 rotatedPosition;
    rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
    rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
#ifdef HORIZONTAL
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.x += rotatedPosition.x;
    mvPosition.z -= rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
#elif defined(VERTICAL)
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.y += rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
    mvPosition.x += rotatedPosition.x;
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    mvPosition.xy += rotatedPosition;
#endif

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>

	#include <clipping_planes_vertex>

	#include <tile_vertex>
	#include <soft_vertex>
}
`,th=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
// attribute vec4 color;

void main() {

    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;
    
    mat4 matrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);
    
    vec4 mvPosition = modelViewMatrix * (matrix * vec4( position, 1.0 ));

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
    #include <tile_vertex>
    #include <soft_vertex>
}
`,td=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
#include <tile_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

    #include <tile_vertex>
    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;

    mat4 particleMatrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);

#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>

#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>

	// replace defaultnormal_vertex
	vec3 transformedNormal = objectNormal;
    mat3 m = mat3( particleMatrix );
    transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
    transformedNormal = m * transformedNormal;
    transformedNormal = normalMatrix * transformedNormal;
    #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
    #endif
    #ifdef USE_TANGENT
        vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
        #ifdef FLIP_SIDED
        transformedTangent = - transformedTangent;
        #endif
    #endif

	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>

	// replace include <project_vertex>
  vec4 mvPosition = vec4( transformed, 1.0 );
  mvPosition = modelViewMatrix * (particleMatrix * mvPosition);
	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
	vViewPosition = - mvPosition.xyz;
	
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
    vWorldPosition = worldPosition.xyz;
#endif
}
`,tu=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;
attribute vec4 velocity;

uniform float speedFactor;

void main() {
    float lengthFactor = velocity.w;
    float avgSize = (size.x + size.y) * 0.5;
#ifdef USE_SKEW
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;

    vec3 scaledPos = vec3(position.xy * size.xy, position.z);
    float vlength = length(viewVelocity);
    vec3 projVelocity =  dot(scaledPos, viewVelocity) * viewVelocity / vlength;
    mvPosition.xyz += scaledPos + projVelocity * (speedFactor / avgSize + lengthFactor / vlength);
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;
    float vlength = length(viewVelocity); 
    mvPosition.xyz += position.y * normalize(cross(mvPosition.xyz, viewVelocity)) * avgSize; // switch the cross to  match unity implementation
    mvPosition.xyz -= (position.x + 0.5) * viewVelocity * (1.0 + lengthFactor / vlength) * avgSize; // minus position.x to match unity implementation
#endif
	vColor = color;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <tile_vertex>
	#include <soft_vertex>
}
`;function tc(e){return 0===e?"uv":`uv${e}`}class tp extends h.MeshStandardMaterial{constructor(e){super(e)}onBeforeCompile(e,t){super.onBeforeCompile(e,t),e.vertexShader=td,e.fragmentShader=to}}class tm extends h.MeshPhysicalMaterial{constructor(e){super(e)}onBeforeCompile(e,t){super.onBeforeCompile(e,t),e.vertexShader=td,e.fragmentShader=to}}class tf extends e7{constructor(e){super(e),this.vector_=new p,this.vector2_=new p,this.vector3_=new p,this.quaternion_=new c,this.quaternion2_=new c,this.quaternion3_=new c,this.rotationMat_=new C,this.rotationMat2_=new C,this.maxParticles=1e3,this.setupBuffers(),this.rebuildMaterial()}buildExpandableBuffers(){this.offsetBuffer=new h.InstancedBufferAttribute(new Float32Array(3*this.maxParticles),3),this.offsetBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("offset",this.offsetBuffer),this.colorBuffer=new h.InstancedBufferAttribute(new Float32Array(4*this.maxParticles),4),this.colorBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("color",this.colorBuffer),this.settings.renderMode===n.Mesh?(this.rotationBuffer=new h.InstancedBufferAttribute(new Float32Array(4*this.maxParticles),4),this.rotationBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("rotation",this.rotationBuffer)):(this.settings.renderMode===n.BillBoard||this.settings.renderMode===n.HorizontalBillBoard||this.settings.renderMode===n.VerticalBillBoard||this.settings.renderMode===n.StretchedBillBoard)&&(this.rotationBuffer=new h.InstancedBufferAttribute(new Float32Array(this.maxParticles),1),this.rotationBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("rotation",this.rotationBuffer)),this.sizeBuffer=new h.InstancedBufferAttribute(new Float32Array(3*this.maxParticles),3),this.sizeBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("size",this.sizeBuffer),this.uvTileBuffer=new h.InstancedBufferAttribute(new Float32Array(this.maxParticles),1),this.uvTileBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("uvTile",this.uvTileBuffer),this.settings.renderMode===n.StretchedBillBoard&&(this.velocityBuffer=new h.InstancedBufferAttribute(new Float32Array(4*this.maxParticles),4),this.velocityBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("velocity",this.velocityBuffer))}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new h.InstancedBufferGeometry,this.geometry.setIndex(this.settings.instancingGeometry.getIndex()),this.settings.instancingGeometry.hasAttribute("normal")&&this.geometry.setAttribute("normal",this.settings.instancingGeometry.getAttribute("normal")),this.geometry.setAttribute("position",this.settings.instancingGeometry.getAttribute("position")),this.geometry.setAttribute("uv",this.settings.instancingGeometry.getAttribute("uv")),this.buildExpandableBuffers()}expandBuffers(e){for(;e>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}rebuildMaterial(){let e;this.layers.mask=this.settings.layers.mask;let t={},i={};"MeshStandardMaterial"!==this.settings.material.type&&"MeshPhysicalMaterial"!==this.settings.material.type&&(t.map=new h.Uniform(this.settings.material.map)),this.settings.material.alphaTest&&(i.USE_ALPHATEST="",t.alphaTest=new h.Uniform(this.settings.material.alphaTest)),i.USE_UV="";let s=this.settings.uTileCount,a=this.settings.vTileCount;if((s>1||a>1)&&(i.UV_TILE="",t.tileCount=new h.Uniform(new T(s,a))),this.settings.material.defines&&void 0!==this.settings.material.defines.USE_COLOR_AS_ALPHA&&(i.USE_COLOR_AS_ALPHA=""),this.settings.material.normalMap&&(i.USE_NORMALMAP="",i.NORMALMAP_UV=tc(this.settings.material.normalMap.channel),t.normalMapTransform=new h.Uniform(new C().copy(this.settings.material.normalMap.matrix))),this.settings.material.map&&(i.USE_MAP="",this.settings.blendTiles&&(i.TILE_BLEND=""),i.MAP_UV=tc(this.settings.material.map.channel),t.mapTransform=new h.Uniform(new C().copy(this.settings.material.map.matrix))),i.USE_COLOR_ALPHA="",this.settings.softParticles){i.SOFT_PARTICLES="";let s=this.settings.softNearFade,a=1/(this.settings.softFarFade-this.settings.softNearFade);t.softParams=new h.Uniform(new T(s,a)),t.depthTexture=new h.Uniform(null);let r=t.projParams=new h.Uniform(new D);e=(e,t,i)=>{r.value.set(i.near,i.far,0,0)}}let r=!1;if(this.settings.renderMode===n.BillBoard||this.settings.renderMode===n.VerticalBillBoard||this.settings.renderMode===n.HorizontalBillBoard||this.settings.renderMode===n.Mesh){let e,s;this.settings.renderMode===n.Mesh?"MeshStandardMaterial"===this.settings.material.type||"MeshPhysicalMaterial"===this.settings.material.type?(i.USE_COLOR="",e=td,s=to,r=!0):(e=th,s=tn):(e=tl,s=tn),this.settings.renderMode===n.VerticalBillBoard?i.VERTICAL="":this.settings.renderMode===n.HorizontalBillBoard&&(i.HORIZONTAL="");let a=!1;this.settings.renderMode===n.Mesh&&("MeshStandardMaterial"===this.settings.material.type?(this.material=new tp({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=i,a=!0):"MeshPhysicalMaterial"===this.settings.material.type&&(this.material=new tm({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=i,a=!0)),a||(this.material=new h.ShaderMaterial({uniforms:t,defines:i,vertexShader:e,fragmentShader:s,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest,lights:r}))}else if(this.settings.renderMode===n.StretchedBillBoard)t.speedFactor=new h.Uniform(1),this.material=new h.ShaderMaterial({uniforms:t,defines:i,vertexShader:tu,fragmentShader:tn,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest});else throw Error("render mode unavailable");this.material&&e&&(this.material.onBeforeRender=e)}update(){let e=0,t=0;this.systems.forEach(e=>{t+=e.particleNum}),t>this.maxParticles&&this.expandBuffers(t),this.systems.forEach(t=>{t.emitter.updateMatrixWorld&&(t.emitter.updateWorldMatrix(!0,!1),t.emitter.updateMatrixWorld(!0));let i=t.particles,s=t.particleNum,a=this.quaternion2_,r=this.vector2_,o=this.vector3_;t.emitter.matrixWorld.decompose(r,a,o),this.rotationMat_.setFromMatrix4(t.emitter.matrixWorld);for(let r=0;r<s;r++,e++){let s,l=i[r];if(this.settings.renderMode===n.Mesh){let i;if(t.worldSpace)i=l.rotation;else{let e;e=l.parentMatrix?this.quaternion3_.setFromRotationMatrix(l.parentMatrix):a,(i=this.quaternion_).copy(e).multiply(l.rotation)}this.rotationBuffer.setXYZW(e,i.x,i.y,i.z,i.w)}else(this.settings.renderMode===n.StretchedBillBoard||this.settings.renderMode===n.VerticalBillBoard||this.settings.renderMode===n.HorizontalBillBoard||this.settings.renderMode===n.BillBoard)&&this.rotationBuffer.setX(e,l.rotation);if(t.worldSpace?s=l.position:(s=this.vector_,l.parentMatrix?s.copy(l.position).applyMatrix4(l.parentMatrix):s.copy(l.position).applyMatrix4(t.emitter.matrixWorld)),this.offsetBuffer.setXYZ(e,s.x,s.y,s.z),this.colorBuffer.setXYZW(e,l.color.x,l.color.y,l.color.z,l.color.w),t.worldSpace||l.parentMatrix?this.sizeBuffer.setXYZ(e,l.size.x,l.size.y,l.size.z):this.sizeBuffer.setXYZ(e,l.size.x*Math.abs(o.x),l.size.y*Math.abs(o.y),l.size.z*Math.abs(o.z)),this.uvTileBuffer.setX(e,l.uvTile),this.settings.renderMode===n.StretchedBillBoard&&this.velocityBuffer){let i,s=t.rendererEmitterSettings.speedFactor;0===s&&(s=.001);let a=t.rendererEmitterSettings.lengthFactor;t.worldSpace?i=l.velocity:(i=this.vector_,l.parentMatrix?(this.rotationMat2_.setFromMatrix4(l.parentMatrix),i.copy(l.velocity).applyMatrix3(this.rotationMat2_)):i.copy(l.velocity).applyMatrix3(this.rotationMat_)),this.velocityBuffer.setXYZW(e,i.x*s,i.y*s,i.z*s,a)}}}),this.geometry.instanceCount=e,e>0&&(this.offsetBuffer.clearUpdateRanges(),this.offsetBuffer.addUpdateRange(0,3*e),this.offsetBuffer.needsUpdate=!0,this.sizeBuffer.clearUpdateRanges(),this.sizeBuffer.addUpdateRange(0,3*e),this.sizeBuffer.needsUpdate=!0,this.colorBuffer.clearUpdateRanges(),this.colorBuffer.addUpdateRange(0,4*e),this.colorBuffer.needsUpdate=!0,this.uvTileBuffer.clearUpdateRanges(),this.uvTileBuffer.addUpdateRange(0,e),this.uvTileBuffer.needsUpdate=!0,this.settings.renderMode===n.StretchedBillBoard&&this.velocityBuffer&&(this.velocityBuffer.clearUpdateRanges(),this.velocityBuffer.addUpdateRange(0,4*e),this.velocityBuffer.needsUpdate=!0),this.settings.renderMode===n.Mesh?(this.rotationBuffer.clearUpdateRanges(),this.rotationBuffer.addUpdateRange(0,4*e),this.rotationBuffer.needsUpdate=!0):(this.settings.renderMode===n.StretchedBillBoard||this.settings.renderMode===n.HorizontalBillBoard||this.settings.renderMode===n.VerticalBillBoard||this.settings.renderMode===n.BillBoard)&&(this.rotationBuffer.clearUpdateRanges(),this.rotationBuffer.addUpdateRange(0,e),this.rotationBuffer.needsUpdate=!0))}dispose(){this.geometry.dispose()}}var tv=`

#include <common>
#include <tile_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform sampler2D alphaMap;
uniform float useAlphaMap;
uniform float visibility;
uniform float alphaTest;

varying vec4 vColor;
    
void main() {
    #include <clipping_planes_fragment>
    #include <logdepthbuf_fragment>

    vec4 diffuseColor = vColor;
    
    #ifdef USE_MAP
    #include <tile_fragment>
    #ifndef USE_COLOR_AS_ALPHA
    #endif
    #endif
    if( useAlphaMap == 1. ) diffuseColor.a *= texture2D( alphaMap, vUv).a;
    if( diffuseColor.a < alphaTest ) discard;
    gl_FragColor = diffuseColor;

    #include <fog_fragment>
    #include <tonemapping_fragment>
}`,tg=`
#include <common>
#include <tile_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <fog_pars_vertex>

attribute vec3 previous;
attribute vec3 next;
attribute float side;
attribute float width;

uniform vec2 resolution;
uniform float lineWidth;
uniform float sizeAttenuation;
    
vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
}
    
void main() {

    #include <tile_vertex>
    
    float aspect = resolution.x / resolution.y;

    vColor = color;

    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4( position, 1.0 );
    vec4 prevPos = m * vec4( previous, 1.0 );
    vec4 nextPos = m * vec4( next, 1.0 );

    vec2 currentP = fix( finalPosition, aspect );
    vec2 prevP = fix( prevPos, aspect );
    vec2 nextP = fix( nextPos, aspect );

    float w = lineWidth * width;

    vec2 dir;
    if( nextP == currentP ) dir = normalize( currentP - prevP );
    else if( prevP == currentP ) dir = normalize( nextP - currentP );
    else {
        vec2 dir1 = normalize( currentP - prevP );
        vec2 dir2 = normalize( nextP - currentP );
        dir = normalize( dir1 + dir2 );

        vec2 perp = vec2( -dir1.y, dir1.x );
        vec2 miter = vec2( -dir.y, dir.x );
        //w = clamp( w / dot( miter, perp ), 0., 4., * lineWidth * width );

    }

    //vec2 normal = ( cross( vec3( dir, 0. ) vec3( 0., 0., 1. ) ) ).xy;
    vec4 normal = vec4( -dir.y, dir.x, 0., 1. );
    normal.xy *= .5 * w;
    normal *= projectionMatrix;
    if( sizeAttenuation == 0. ) {
        normal.xy *= finalPosition.w;
        normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    }

    finalPosition.xy += normal.xy * side;

    gl_Position = finalPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
    
	#include <fog_vertex>
}`;class t_ extends e7{constructor(e){super(e),this.vector_=new p,this.vector2_=new p,this.vector3_=new p,this.quaternion_=new c,this.maxParticles=1e4,this.setupBuffers(),this.rebuildMaterial()}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new h.BufferGeometry,this.indexBuffer=new h.BufferAttribute(new Uint32Array(6*this.maxParticles),1),this.indexBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setIndex(this.indexBuffer),this.positionBuffer=new h.BufferAttribute(new Float32Array(6*this.maxParticles),3),this.positionBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("position",this.positionBuffer),this.previousBuffer=new h.BufferAttribute(new Float32Array(6*this.maxParticles),3),this.previousBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("previous",this.previousBuffer),this.nextBuffer=new h.BufferAttribute(new Float32Array(6*this.maxParticles),3),this.nextBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("next",this.nextBuffer),this.widthBuffer=new h.BufferAttribute(new Float32Array(2*this.maxParticles),1),this.widthBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("width",this.widthBuffer),this.sideBuffer=new h.BufferAttribute(new Float32Array(2*this.maxParticles),1),this.sideBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("side",this.sideBuffer),this.uvBuffer=new h.BufferAttribute(new Float32Array(4*this.maxParticles),2),this.uvBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("uv",this.uvBuffer),this.colorBuffer=new h.BufferAttribute(new Float32Array(8*this.maxParticles),4),this.colorBuffer.setUsage(h.DynamicDrawUsage),this.geometry.setAttribute("color",this.colorBuffer)}expandBuffers(e){for(;e>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;let e={lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},resolution:{value:new T(1,1)},sizeAttenuation:{value:1},visibility:{value:1},alphaTest:{value:0}},t={};if(t.USE_UV="",t.USE_COLOR_ALPHA="",this.settings.material.map&&(t.USE_MAP="",t.MAP_UV=tc(this.settings.material.map.channel),e.map=new h.Uniform(this.settings.material.map),e.mapTransform=new h.Uniform(new C().copy(this.settings.material.map.matrix))),this.settings.material.defines&&void 0!==this.settings.material.defines.USE_COLOR_AS_ALPHA&&(t.USE_COLOR_AS_ALPHA=""),this.settings.renderMode===n.Trail)this.material=new h.ShaderMaterial({uniforms:e,defines:t,vertexShader:tg,fragmentShader:tv,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,side:this.settings.material.side,blending:this.settings.material.blending||h.AdditiveBlending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha});else throw Error("render mode unavailable")}update(){let e=0,t=0,i=0;this.systems.forEach(e=>{for(let t=0;t<e.particleNum;t++)i+=2*e.particles[t].previous.length}),i>this.maxParticles&&this.expandBuffers(i),this.systems.forEach(i=>{i.emitter.updateMatrixWorld&&(i.emitter.updateWorldMatrix(!0,!1),i.emitter.updateMatrixWorld(!0));let s=this.quaternion_,a=this.vector2_,r=this.vector3_;i.emitter.matrixWorld.decompose(a,s,r);let n=i.particles,o=i.particleNum,l=this.settings.uTileCount,h=this.settings.vTileCount,d=1/l,u=1/h;for(let s=0;s<o;s++){let a,o=n[s],l=o.uvTile%h,c=Math.floor(o.uvTile/h+.001),p=o.previous.values(),m=p.next(),f=m.value,v=f;m.done||(m=p.next()),a=void 0!==m.value?m.value:v;for(let s=0;s<o.previous.length;s++,e+=2){if(this.positionBuffer.setXYZ(e,v.position.x,v.position.y,v.position.z),this.positionBuffer.setXYZ(e+1,v.position.x,v.position.y,v.position.z),i.worldSpace?(this.positionBuffer.setXYZ(e,v.position.x,v.position.y,v.position.z),this.positionBuffer.setXYZ(e+1,v.position.x,v.position.y,v.position.z)):(o.parentMatrix?this.vector_.copy(v.position).applyMatrix4(o.parentMatrix):this.vector_.copy(v.position).applyMatrix4(i.emitter.matrixWorld),this.positionBuffer.setXYZ(e,this.vector_.x,this.vector_.y,this.vector_.z),this.positionBuffer.setXYZ(e+1,this.vector_.x,this.vector_.y,this.vector_.z)),i.worldSpace?(this.previousBuffer.setXYZ(e,f.position.x,f.position.y,f.position.z),this.previousBuffer.setXYZ(e+1,f.position.x,f.position.y,f.position.z)):(o.parentMatrix?this.vector_.copy(f.position).applyMatrix4(o.parentMatrix):this.vector_.copy(f.position).applyMatrix4(i.emitter.matrixWorld),this.previousBuffer.setXYZ(e,this.vector_.x,this.vector_.y,this.vector_.z),this.previousBuffer.setXYZ(e+1,this.vector_.x,this.vector_.y,this.vector_.z)),i.worldSpace?(this.nextBuffer.setXYZ(e,a.position.x,a.position.y,a.position.z),this.nextBuffer.setXYZ(e+1,a.position.x,a.position.y,a.position.z)):(o.parentMatrix?this.vector_.copy(a.position).applyMatrix4(o.parentMatrix):this.vector_.copy(a.position).applyMatrix4(i.emitter.matrixWorld),this.nextBuffer.setXYZ(e,this.vector_.x,this.vector_.y,this.vector_.z),this.nextBuffer.setXYZ(e+1,this.vector_.x,this.vector_.y,this.vector_.z)),this.sideBuffer.setX(e,1),this.sideBuffer.setX(e+1,-1),i.worldSpace)this.widthBuffer.setX(e,v.size),this.widthBuffer.setX(e+1,v.size);else if(o.parentMatrix)this.widthBuffer.setX(e,v.size),this.widthBuffer.setX(e+1,v.size);else{let t=(Math.abs(r.x)+Math.abs(r.y)+Math.abs(r.z))/3;this.widthBuffer.setX(e,v.size*t),this.widthBuffer.setX(e+1,v.size*t)}this.uvBuffer.setXY(e,(s/o.previous.length+l)*d,(h-c-1)*u),this.uvBuffer.setXY(e+1,(s/o.previous.length+l)*d,(h-c)*u),this.colorBuffer.setXYZW(e,v.color.x,v.color.y,v.color.z,v.color.w),this.colorBuffer.setXYZW(e+1,v.color.x,v.color.y,v.color.z,v.color.w),s+1<o.previous.length&&(this.indexBuffer.setX(3*t,e),this.indexBuffer.setX(3*t+1,e+1),this.indexBuffer.setX(3*t+2,e+2),t++,this.indexBuffer.setX(3*t,e+2),this.indexBuffer.setX(3*t+1,e+1),this.indexBuffer.setX(3*t+2,e+3),t++),f=v,v=a,m.done||void 0!==(m=p.next()).value&&(a=m.value)}}}),this.positionBuffer.clearUpdateRanges(),this.positionBuffer.addUpdateRange(0,3*e),this.positionBuffer.needsUpdate=!0,this.previousBuffer.clearUpdateRanges(),this.previousBuffer.addUpdateRange(0,3*e),this.previousBuffer.needsUpdate=!0,this.nextBuffer.clearUpdateRanges(),this.nextBuffer.addUpdateRange(0,3*e),this.nextBuffer.needsUpdate=!0,this.sideBuffer.clearUpdateRanges(),this.sideBuffer.addUpdateRange(0,e),this.sideBuffer.needsUpdate=!0,this.widthBuffer.clearUpdateRanges(),this.widthBuffer.addUpdateRange(0,e),this.widthBuffer.needsUpdate=!0,this.uvBuffer.clearUpdateRanges(),this.uvBuffer.addUpdateRange(0,2*e),this.uvBuffer.needsUpdate=!0,this.colorBuffer.clearUpdateRanges(),this.colorBuffer.addUpdateRange(0,4*e),this.colorBuffer.needsUpdate=!0,this.indexBuffer.clearUpdateRanges(),this.indexBuffer.addUpdateRange(0,3*t),this.indexBuffer.needsUpdate=!0,this.geometry.setDrawRange(0,3*t)}dispose(){this.geometry.dispose()}}class ty{get geometry(){return this._geometry}set geometry(e){if(this._geometry=e,void 0===e||"string"==typeof e)return;let t=new h.Triangle;this._triangleIndexToArea.length=0;let i=0;if(!e.getIndex())return;let s=e.getIndex().array,a=s.length/3;this._triangleIndexToArea.push(0);for(let r=0;r<a;r++)t.setFromAttributeAndIndices(e.getAttribute("position"),s[3*r],s[3*r+1],s[3*r+2]),i+=t.getArea(),this._triangleIndexToArea.push(i);e.userData.triangleIndexToArea=this._triangleIndexToArea}constructor(e){if(this.type="mesh_surface",this._triangleIndexToArea=[],this._tempA=new h.Vector3,this._tempB=new h.Vector3,this._tempC=new h.Vector3,!e)return;this.geometry=e}initialize(e){let t=this._geometry;if(!t||null===t.getIndex()){e.position.set(0,0,0),e.velocity.set(0,0,1).multiplyScalar(e.startSpeed);return}let i=this._triangleIndexToArea.length-1,s=0,a=i,r=Math.random()*this._triangleIndexToArea[i];for(;s+1<a;){let e=Math.floor((s+a)/2);r<this._triangleIndexToArea[e]?a=e:s=e}let n=Math.random(),o=Math.random();n+o>1&&(n=1-n,o=1-o);let l=t.getIndex().array[3*s],h=t.getIndex().array[3*s+1],d=t.getIndex().array[3*s+2],u=t.getAttribute("position");this._tempA.fromBufferAttribute(u,l),this._tempB.fromBufferAttribute(u,h),this._tempC.fromBufferAttribute(u,d),this._tempB.sub(this._tempA),this._tempC.sub(this._tempA),this._tempA.addScaledVector(this._tempB,n).addScaledVector(this._tempC,o),e.position.copy(this._tempA),this._tempA.copy(this._tempB).cross(this._tempC).normalize(),e.velocity.copy(this._tempA).normalize().multiplyScalar(e.startSpeed)}toJSON(){return{type:"mesh_surface",mesh:this._geometry?this._geometry.uuid:""}}static fromJSON(e,t){return new ty(t.geometries[e.geometry])}clone(){return new ty(this._geometry)}update(e,t){}}var tx={id:"three.quarks",initialize:()=>{},emitterShapes:[{type:"mesh_surface",params:[["geometry",["geometry"]]],constructor:ty,loadJSON:ty.fromJSON}],behaviors:[]};if(![].find(e=>e.id===tx.id)){for(let e of(tx.initialize(),tx.emitterShapes))ep[e.type]||(ep[e.type]=e);for(let e of tx.behaviors)eK[e.type]||(eK[e.type]=e)}class tA extends h.Object3D{constructor(){super(),this.batches=[],this.systemToBatchIndex=new Map,this.type="BatchedRenderer",this.depthTexture=null}static equals(e,t){return e.material.side===t.material.side&&e.material.blending===t.material.blending&&e.material.blendSrc===t.material.blendSrc&&e.material.blendDst===t.material.blendDst&&e.material.blendEquation===t.material.blendEquation&&e.material.premultipliedAlpha===t.material.premultipliedAlpha&&e.material.transparent===t.material.transparent&&e.material.depthTest===t.material.depthTest&&e.material.type===t.material.type&&e.material.alphaTest===t.material.alphaTest&&e.material.map===t.material.map&&e.renderMode===t.renderMode&&e.blendTiles===t.blendTiles&&e.softParticles===t.softParticles&&e.softFarFade===t.softFarFade&&e.softNearFade===t.softNearFade&&e.uTileCount===t.uTileCount&&e.vTileCount===t.vTileCount&&e.instancingGeometry===t.instancingGeometry&&e.renderOrder===t.renderOrder&&e.layers.mask===t.layers.mask}addSystem(e){let t;e._renderer=this;let i=e.getRendererSettings();for(let t=0;t<this.batches.length;t++)if(tA.equals(this.batches[t].settings,i)){this.batches[t].addSystem(e),this.systemToBatchIndex.set(e,t);return}switch(i.renderMode){case n.Trail:t=new t_(i);break;case n.Mesh:case n.BillBoard:case n.VerticalBillBoard:case n.HorizontalBillBoard:case n.StretchedBillBoard:t=new tf(i)}this.depthTexture&&t.applyDepthTexture(this.depthTexture),t.addSystem(e),this.batches.push(t),this.systemToBatchIndex.set(e,this.batches.length-1),this.add(t)}deleteSystem(e){let t=this.systemToBatchIndex.get(e);void 0!=t&&(this.batches[t].removeSystem(e),this.systemToBatchIndex.delete(e))}setDepthTexture(e){for(let t of(this.depthTexture=e,this.batches))t.applyDepthTexture(e)}updateSystem(e){this.deleteSystem(e),this.addSystem(e)}update(e){this.systemToBatchIndex.forEach((t,i)=>{i.update(e)});for(let e=0;e<this.batches.length;e++)this.batches[e].update()}}class tb extends h.ObjectLoader{constructor(e){super(e)}linkReference(e){let t={};e.traverse(function(e){t[e.uuid]=e}),e.traverse(function(e){if("ParticleEmitter"===e.type){let i=e.system;i.emitterShape;for(let e=0;e<i.behaviors.length;e++)i.behaviors[e]instanceof eO&&(i.behaviors[e].subParticleSystem=t[i.behaviors[e].subParticleSystem])}})}parse(e,t){let i=super.parse(e,t);return this.linkReference(i),i}parseObject(e,t,i,s,a){let r,n,o;function l(e){return void 0===t[e]&&console.warn("THREE.ObjectLoader: Undefined geometry",e),t[e]}function d(e){if(void 0!==e){if(Array.isArray(e)){let t=[];for(let s=0,a=e.length;s<a;s++){let a=e[s];void 0===i[a]&&console.warn("THREE.ObjectLoader: Undefined material",a),t.push(i[a])}return t}return void 0===i[e]&&console.warn("THREE.ObjectLoader: Undefined material",e),i[e]}}function u(e){return void 0===s[e]&&console.warn("THREE.ObjectLoader: Undefined texture",e),s[e]}switch(e.type){case"ParticleEmitter":r=tr.fromJSON(e.ps,{textures:s,geometries:t,materials:i},{}).emitter;break;case"Scene":r=new h.Scene,void 0!==e.background&&(Number.isInteger(e.background)?r.background=new h.Color(e.background):r.background=u(e.background)),void 0!==e.environment&&(r.environment=u(e.environment)),void 0!==e.fog&&("Fog"===e.fog.type?r.fog=new h.Fog(e.fog.color,e.fog.near,e.fog.far):"FogExp2"===e.fog.type&&(r.fog=new h.FogExp2(e.fog.color,e.fog.density)),""!==e.fog.name&&(r.fog.name=e.fog.name)),void 0!==e.backgroundBlurriness&&(r.backgroundBlurriness=e.backgroundBlurriness),void 0!==e.backgroundIntensity&&(r.backgroundIntensity=e.backgroundIntensity),void 0!==e.backgroundRotation&&r.backgroundRotation.fromArray(e.backgroundRotation),void 0!==e.environmentIntensity&&(r.environmentIntensity=e.environmentIntensity),void 0!==e.environmentRotation&&r.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":r=new h.PerspectiveCamera(e.fov,e.aspect,e.near,e.far),void 0!==e.focus&&(r.focus=e.focus),void 0!==e.zoom&&(r.zoom=e.zoom),void 0!==e.filmGauge&&(r.filmGauge=e.filmGauge),void 0!==e.filmOffset&&(r.filmOffset=e.filmOffset),void 0!==e.view&&(r.view=Object.assign({},e.view));break;case"OrthographicCamera":r=new h.OrthographicCamera(e.left,e.right,e.top,e.bottom,e.near,e.far),void 0!==e.zoom&&(r.zoom=e.zoom),void 0!==e.view&&(r.view=Object.assign({},e.view));break;case"AmbientLight":r=new h.AmbientLight(e.color,e.intensity);break;case"DirectionalLight":r=new h.DirectionalLight(e.color,e.intensity);break;case"PointLight":r=new h.PointLight(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":r=new h.RectAreaLight(e.color,e.intensity,e.width,e.height);break;case"SpotLight":r=new h.SpotLight(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":r=new h.HemisphereLight(e.color,e.groundColor,e.intensity);break;case"LightProbe":r=new h.LightProbe().fromJSON(e);break;case"SkinnedMesh":n=l(e.geometry),o=d(e.material),r=new h.SkinnedMesh(n,o),void 0!==e.bindMode&&(r.bindMode=e.bindMode),void 0!==e.bindMatrix&&r.bindMatrix.fromArray(e.bindMatrix),void 0!==e.skeleton&&(r.skeleton=e.skeleton);break;case"Mesh":n=l(e.geometry),o=d(e.material),r=new h.Mesh(n,o);break;case"InstancedMesh":{n=l(e.geometry),o=d(e.material);let t=e.count,i=e.instanceMatrix,s=e.instanceColor;(r=new h.InstancedMesh(n,o,t)).instanceMatrix=new h.InstancedBufferAttribute(new Float32Array(i.array),16),void 0!==s&&(r.instanceColor=new h.InstancedBufferAttribute(new Float32Array(s.array),s.itemSize));break}case"BatchedMesh":n=l(e.geometry),o=d(e.material),(r=new h.BatchedMesh(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,o)).geometry=n,r.perObjectFrustumCulled=e.perObjectFrustumCulled,r.sortObjects=e.sortObjects,r._drawRanges=e.drawRanges,r._reservedRanges=e.reservedRanges,r._visibility=e.visibility,r._active=e.active,r._bounds=e.bounds.map(e=>{let t=new h.Box3;t.min.fromArray(e.boxMin),t.max.fromArray(e.boxMax);let i=new h.Sphere;return i.radius=e.sphereRadius,i.center.fromArray(e.sphereCenter),{boxInitialized:e.boxInitialized,box:t,sphereInitialized:e.sphereInitialized,sphere:i}}),r._maxGeometryCount=e.maxGeometryCount,r._maxVertexCount=e.maxVertexCount,r._maxIndexCount=e.maxIndexCount,r._geometryInitialized=e.geometryInitialized,r._geometryCount=e.geometryCount,r._matricesTexture=u(e.matricesTexture.uuid);break;case"LOD":r=new h.LOD;break;case"Line":r=new h.Line(l(e.geometry),d(e.material));break;case"LineLoop":r=new h.LineLoop(l(e.geometry),d(e.material));break;case"LineSegments":r=new h.LineSegments(l(e.geometry),d(e.material));break;case"PointCloud":case"Points":r=new h.Points(l(e.geometry),d(e.material));break;case"Sprite":r=new h.Sprite(d(e.material));break;case"Group":r=new h.Group;break;case"Bone":r=new h.Bone;break;default:r=new h.Object3D}if(r.uuid=e.uuid,void 0!==e.name&&(r.name=e.name),void 0!==e.matrix?(r.matrix.fromArray(e.matrix),void 0!==e.matrixAutoUpdate&&(r.matrixAutoUpdate=e.matrixAutoUpdate),r.matrixAutoUpdate&&(r.matrix.decompose(r.position,r.quaternion,r.scale),isNaN(r.quaternion.x)&&r.quaternion.set(0,0,0,1))):(void 0!==e.position&&r.position.fromArray(e.position),void 0!==e.rotation&&r.rotation.fromArray(e.rotation),void 0!==e.quaternion&&r.quaternion.fromArray(e.quaternion),void 0!==e.scale&&r.scale.fromArray(e.scale)),void 0!==e.up&&r.up.fromArray(e.up),void 0!==e.castShadow&&(r.castShadow=e.castShadow),void 0!==e.receiveShadow&&(r.receiveShadow=e.receiveShadow),e.shadow&&(void 0!==e.shadow.bias&&(r.shadow.bias=e.shadow.bias),void 0!==e.shadow.normalBias&&(r.normalBias=e.shadow.normalBias),void 0!==e.shadow.radius&&(r.radius=e.shadow.radius),void 0!==e.shadow.mapSize&&r.mapSize.fromArray(e.shadow.mapSize),void 0!==e.shadow.camera&&(r.camera=this.parseObject(e.shadow.camera))),void 0!==e.visible&&(r.visible=e.visible),void 0!==e.frustumCulled&&(r.frustumCulled=e.frustumCulled),void 0!==e.renderOrder&&(r.renderOrder=e.renderOrder),void 0!==e.userData&&(r.userData=e.userData),void 0!==e.layers&&(r.layers.mask=e.layers),void 0!==e.children){let n=e.children;for(let e=0;e<n.length;e++)r.add(this.parseObject(n[e],t,i,s,a))}if(void 0!==e.animations){let t=e.animations;for(let e=0;e<t.length;e++){let i=t[e];r.animations.push(a[i])}}if("LOD"===e.type){void 0!==e.autoUpdate&&(r.autoUpdate=e.autoUpdate);let t=e.levels;for(let e=0;e<t.length;e++){let i=t[e],s=r.getObjectByProperty("uuid",i.object);void 0!==s&&r.addLevel(s,i.distance)}}return r}}class tS{static runOnAllParticleEmitters(e,t){e.traverse(e=>{"ParticleEmitter"===e.type&&t(e)}),"ParticleEmitter"===e.type&&t(e)}static addToBatchRenderer(e,t){tS.runOnAllParticleEmitters(e,e=>{t.addSystem(e.system)})}static play(e){tS.runOnAllParticleEmitters(e,e=>{e.system.play()})}static stop(e){tS.runOnAllParticleEmitters(e,e=>{e.system.stop()})}static setAutoDestroy(e,t){tS.runOnAllParticleEmitters(e,e=>{e.system.autoDestroy=t})}static endEmit(e){tS.runOnAllParticleEmitters(e,e=>{e.system.endEmit()})}static restart(e){tS.runOnAllParticleEmitters(e,e=>{e.system.restart()})}static pause(e){tS.runOnAllParticleEmitters(e,e=>{e.system.pause()})}}e9.tile_pars_vertex=e5,e9.tile_vertex=e6,e9.tile_pars_fragment=e4,e9.tile_fragment=e3,e9.soft_pars_vertex=e1,e9.soft_vertex=e2,e9.soft_pars_fragment=e0,e9.soft_fragment=e$,console.log("%c Particle system powered by three.quarks. https://quarks.art/","font-size: 14px; font-weight: bold;"),e.s(["BatchedRenderer",()=>tA,"ParticleEmitter",()=>e8,"QuarksLoader",()=>tb,"QuarksUtil",()=>tS],16808);var tM=e.i(19972),tw=e.i(25206);e.i(34493);var tE=e.i(26515);class tT extends o.Component3D{_batchedRenderer=null;_effectRoot=null;_loadVersion=0;_registered=!1;_registrationEvent=null;mesh=null;constructor(e){super(e),this._batchedRenderer=e.batchedRenderer}async init(){this.data.url&&await this._loadEffect(this.data.url)}_isInScene(){let e=this;for(;e.parent;)e=e.parent;return"Scene"===e.type}_registerWithBatchRenderer(){if(!this._registered&&this._effectRoot&&this._batchedRenderer){if(this._isInScene())return void this._doRegister();tS.pause(this._effectRoot),this._registrationEvent=e=>{this.wasDisposed||!this._effectRoot?this._clearRegistrationEvent():this._isInScene()&&(this._doRegister(),this._clearRegistrationEvent())},tM.default.on(tw.EngineEvents.LATE_UPDATE,this._registrationEvent)}}_doRegister(){!this._registered&&this._effectRoot&&this._batchedRenderer&&(this._registered=!0,tS.addToBatchRenderer(this._effectRoot,this._batchedRenderer),!1!==this.data.autoPlay&&tS.play(this._effectRoot))}_clearRegistrationEvent(){this._registrationEvent&&(tM.default.off(tw.EngineEvents.LATE_UPDATE,this._registrationEvent),this._registrationEvent=null)}async _loadEffect(e){let t=++this._loadVersion;return new Promise(i=>{let s=new tb;s.setCrossOrigin("");let a=tE.AssetResolver.resolve(e,{type:"other"}),r=l.LoaderUtils.extractUrlBase(a);s.setResourcePath(r),s.load(a,e=>{if(t!==this._loadVersion||this.wasDisposed){this._disposeObject3D(e),i();return}this._effectRoot=e,this._registered=!1,this.add(this._effectRoot),this._applyLooping(this.data.looping??!0),this._applySpeed(this.data.speed??1),!1===this.data.autoPlay&&tS.pause(this._effectRoot),this._registerWithBatchRenderer(),i()},void 0,s=>{t!==this._loadVersion||this.wasDisposed||console.error(`[QuarksComponent] Failed to load effect: ${e}`,s),i()})})}_disposeEffect(){this._clearRegistrationEvent(),this._effectRoot&&(this._registered&&this._removeSystems(this._effectRoot),this.remove(this._effectRoot),this._disposeObject3D(this._effectRoot),this._effectRoot=null,this._registered=!1)}_removeSystems(e){e.traverse(e=>{e instanceof e8&&e.system&&this._batchedRenderer?.deleteSystem(e.system)})}_disposeObject3D(e){e.traverse(e=>{e instanceof e8&&e.system&&e.system.dispose(),e.geometry?.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}_forEachSystem(e){this._effectRoot&&tS.runOnAllParticleEmitters(this._effectRoot,t=>{t.system&&e(t.system)})}_applySpeed(e){this._forEachSystem(t=>{t.speedFactor=e})}_applyLooping(e){this._forEachSystem(t=>{t.looping=e})}play(){this._effectRoot&&tS.play(this._effectRoot)}pause(){this._effectRoot&&tS.pause(this._effectRoot)}restart(){this._effectRoot&&tS.restart(this._effectRoot)}get isPlaying(){let e=!1;return this._forEachSystem(t=>{t.paused||(e=!0)}),e}async onDataChange(e){let t=e.prev;if(t.url!==this.data.url){this._disposeEffect(),this.data.url&&await this._loadEffect(this.data.url);return}t.speed!==this.data.speed&&this._applySpeed(this.data.speed??1),t.looping!==this.data.looping&&this._applyLooping(this.data.looping??!0),t.autoPlay!==this.data.autoPlay&&(!1===this.data.autoPlay?this.pause():this.play())}_onCreateCollisionMesh(){return null==this.mesh&&(this.mesh=new l.Mesh(new l.BoxGeometry(1,1,1),new l.MeshStandardMaterial({color:"red"})),this.add(this.mesh),this.mesh.visible=!1),this.mesh}getCollisionMesh(){return null==this.mesh&&(this.mesh=new l.Mesh(new l.BoxGeometry(1,1,1),new l.MeshStandardMaterial({color:"red"}))),this.add(this.mesh),this.mesh.visible=!1,this.mesh}dispose(){this._disposeEffect(),this._batchedRenderer=null,this.mesh&&(this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh=null)}}e.s(["QuarksComponent",()=>tT],10155)},79304,e=>{"use strict";var t=e.i(24114);class i extends t.InstancedBufferGeometry{constructor(){super(),this.maxInstancedCount=400;let e=new t.PlaneGeometry(.01,2.5,1,1);e.needsUpdate=!0,e.index&&this.setIndex(new t.BufferAttribute(e.index.array,1)),e.attributes.position&&this.setAttribute("position",new t.BufferAttribute(e.attributes.position.array,3)),e.attributes.uv&&this.setAttribute("uv",new t.BufferAttribute(e.attributes.uv.array,2));let i=0,s=[];for(;i<400;)s.push(Math.random(),30*Math.random(),Math.random()),i++;this.setAttribute("offset",new t.InstancedBufferAttribute(new Float32Array(s),3,!1,1))}}var s=t;let a=`
uniform float timer;
uniform float invaspect;
uniform vec2  invresolution;

varying vec2  vUv;

#define LOOP_RANGE_Y  50.0
#define LOOP_RANGE_XZ 50.0

float loopY(float y){
	return mod( y - timer * 20.0, LOOP_RANGE_Y ) - 2.5;
}

vec2 loopXZ(vec2 xz){

	vec2 res 	   =  xz * LOOP_RANGE_XZ;

	vec2 currentZ  =  cameraPosition.xz - res;

	return res + floor( currentZ / LOOP_RANGE_XZ ) * LOOP_RANGE_XZ + LOOP_RANGE_XZ * 0.5;

	return res;
}

attribute vec3 offset;

#define linewidth 1.0

varying float fogg;

#include <fog_pars_vertex>


#ifdef USE_FOG
	
	uniform float fogNear;

	uniform float fogFar;

#endif

void main() {

	vUv = 1.0 - uv;

	vec3 datOffset   	= vec3(offset);

	datOffset.y  	 	= loopY(datOffset.y) + cameraPosition.y;

	datOffset.xz     	= loopXZ(datOffset.xz);

	vec3 pp 			= vec3(0.0, position.y, 0.0);

	vec3 instanceStart  = datOffset + pp;

	float vWorldPosition      = distance( (modelMatrix * vec4(instanceStart, 1.0)).xz, cameraPosition.xz);

	vec3 instanceEnd    = instanceStart + vec3(0.0, 1.0, 0.0);

	vec4 start 	= modelViewMatrix * vec4( instanceStart, 1.0 );
	
	vec4 end 	= modelViewMatrix * vec4( instanceEnd, 1.0 );

	// clip space
	vec4 clipStart = projectionMatrix * start;
	vec4 clipEnd = projectionMatrix * end;

	// ndc space
	vec2 ndcStart = clipStart.xy / clipStart.w;
	vec2 ndcEnd = clipEnd.xy / clipEnd.w;

	// direction
	vec2 dir = ndcEnd - ndcStart;

	// account for clip-space aspect ratio
	dir.x /= invaspect;
	dir = normalize( dir );

	// perpendicular to dir
	vec2 offset = vec2( dir.y, dir.x );

	// undo invaspect ratio adjustment
	dir.x *= invaspect;
	offset.x *= invaspect;

	offset *= sign( position.x );

	#ifdef USE_FOG

		fogg = smoothstep( fogNear, fogFar, vWorldPosition );

	#else

		fogg = 1.0;

	#endif


	// fogg   = 0.5;
	
	offset *=  max( 0.25, linewidth * fogg);

	offset *= invresolution.y;

	// vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;
	vec4 clip = clipStart;

	offset *= clip.w;

	clip.xy += offset;

	gl_Position = clip;
	  
}   `,r=`

varying float fogg;

varying vec2  vUv;

uniform float intensity;

void main() {

	gl_FragColor 	= vec4(1.0, 1.0, 1.0, 0.2 * vUv.y * fogg * intensity);

	#include <colorspace_fragment>
 
}`;var n=e.i(32845);class o extends s.ShaderMaterial{constructor(e){let t={vertexShader:a,fragmentShader:r,uniforms:{timer:n.default.timer,invaspect:n.default.invaspect,invresolution:n.default.invresolution,intensity:{value:e.intensity}},blending:s.AdditiveBlending,depthWrite:!1,defines:{},fog:!1,transparent:!0,side:s.FrontSide};t.uniforms=Object.assign(t.uniforms,s.UniformsLib.fog),super(t)}}var l=e.i(62221);class h extends l.default{constructor(e){super(new i,new o(e),{visibleOnMirror:!1}),this.frustumCulled=!1}get intensity(){return this.material.uniforms.intensity.value}set intensity(e){this.material.uniforms.intensity.value=e}}let d=new class{get(e){return new h(e)}};var u=e.i(93483),c=e.i(12110);class p extends u.Component3D{#a=null;async init(){this.#a=d.get(this.data),this.add(this.#a)}onDataChange(){this.#a.intensity=this.data.intensity}dispose(){(0,c.DisposePipelinesMeshes)(this.#a),this.#a.dispose(),this.#a=null}}e.s(["RainComponent",()=>p],79304)},19427,e=>{"use strict";var t=e.i(93483),i=e.i(24114);let s=`
uniform mat4 textureMatrix;
varying vec4 vUv;

#include <common>

#include <fog_pars_vertex>

uniform float tiles;

varying vec2 vPosition;

void main() {

	vPosition = (modelMatrix * vec4( position, 1.0)).xz * ( tiles );

	vUv = textureMatrix * vec4( position, 1.0 );

	vec3 transformed = position;

	vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

	#include <worldpos_vertex>

	#include <fog_vertex>

	gl_Position = projectionMatrix * mvPosition;
}`,a=`
uniform vec3 color;
uniform sampler2D tDiffuse;
uniform float opacity;
uniform float useNormalMap;
uniform float normalStrength;
varying vec4 vUv;

varying vec2 vPosition;

uniform sampler2D normalMap;

float blendOverlay( float base, float blend ) {

	return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

}

vec3 blendOverlay( vec3 base, vec3 blend ) {

	return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );
}

#include <fog_pars_fragment>

#include <common>

void main() {

	vec3 coord = vUv.xyz / vUv.w;

	vec2 normal_uv = vec2(coord.xy);

	float needsNormal = useNormalMap * normalStrength;

	if ( needsNormal > 0.0 ) {

		vec2 nmUv 		= mod( vPosition, vec2(1.0) );

		vec3 nn 		= texture2D(normalMap, nmUv).xyz;

		vec3 my_normal = normalize( vec3( nn.r * 2.0 - 1.0, nn.b,  nn.g * 2.0 - 1.0 ) );

		normal_uv = coord.xy + coord.z * my_normal.xz * normalStrength * 0.2;

	}

	gl_FragColor        = texture2D( tDiffuse, normal_uv );

	gl_FragColor = vec4( blendOverlay( gl_FragColor.rgb, color ), opacity );

	#include <colorspace_fragment>

	#include <fog_fragment>

}`;var r=e.i(47465),n=i;class o extends n.BufferGeometry{constructor(){super(),this.setIndex([2,1,0]),this.setAttribute("position",new n.Float32BufferAttribute([-1,-1,0,-1,4,0,4,-1,0],3)),this.needsUpdate=!0}}let l=new o,h=`


#ifdef USE_VARYING

    uniform vec2 direction;
    
    varying vec2 v_uv[9];

#else

    varying vec2 vUv;

#endif


void main() {

    vec2 uv = position.xy * 0.5 + 0.5;

    #ifdef USE_VARYING

        v_uv[0] = uv;
        vec2 delta = direction;
        v_uv[1] = uv - delta;
        v_uv[2] = uv + delta;
        delta += direction;
        v_uv[3] = uv - delta;
        v_uv[4] = uv + delta;
        delta += direction;
        v_uv[5] = uv - delta;
        v_uv[6] = uv + delta;
        delta += direction;
        v_uv[7] = uv - delta;
        v_uv[8] = uv + delta;

    #else

        vUv = uv;

    #endif
 
    gl_Position = vec4( position, 1.0 );
}
`,d=`
uniform sampler2D tInput;

#ifdef USE_VARYING

    varying vec2 v_uv[9];

#else

    uniform vec2 direction;

    varying vec2 vUv;

#endif
void main() {


    #ifdef USE_VARYING

        #ifdef USE_RGBA
            vec4 color = texture2D( tInput, v_uv[0] ) * 0.1633;
            color += texture2D( tInput, v_uv[1] ) * 0.1531;
            color += texture2D( tInput, v_uv[2] ) * 0.1531;
            color += texture2D( tInput, v_uv[3] ) * 0.12245;
            color += texture2D( tInput, v_uv[4] ) * 0.12245;
            color += texture2D( tInput, v_uv[5] ) * 0.0918;
            color += texture2D( tInput, v_uv[6] ) * 0.0918;
            color += texture2D( tInput, v_uv[7] ) * 0.051;
            color += texture2D( tInput, v_uv[8] ) * 0.051;
            gl_FragColor = color;
        #else
            vec4 center = texture2D( tInput, v_uv[0] );
            vec3 color = center.rgb * 0.1633;
            color += texture2D( tInput, v_uv[1] ).rgb * 0.1531;
            color += texture2D( tInput, v_uv[2] ).rgb * 0.1531;
            color += texture2D( tInput, v_uv[3] ).rgb * 0.12245;
            color += texture2D( tInput, v_uv[4] ).rgb * 0.12245;
            color += texture2D( tInput, v_uv[5] ).rgb * 0.0918;
            color += texture2D( tInput, v_uv[6] ).rgb * 0.0918;
            color += texture2D( tInput, v_uv[7] ).rgb * 0.051;
            color += texture2D( tInput, v_uv[8] ).rgb * 0.051;
            gl_FragColor = vec4(color, center.a);
        #endif

    #else

        vec2 uv = vUv;

        vec2 v_uv_0 = uv;
        vec2 delta = direction;
        vec2 v_uv_1 = uv - delta;
        vec2 v_uv_2 = uv + delta;
        delta += direction;
        vec2 v_uv_3 = uv - delta;
        vec2 v_uv_4 = uv + delta;
        delta += direction;
        vec2 v_uv_5 = uv - delta;
        vec2 v_uv_6 = uv + delta;
        delta += direction;
        vec2 v_uv_7 = uv - delta;
        vec2 v_uv_8 = uv + delta;

        #ifdef USE_RGBA
            vec4 color = texture2D( tInput, v_uv_0 ) * 0.1633;
            color += texture2D( tInput, v_uv_1 ) * 0.1531;
            color += texture2D( tInput, v_uv_2 ) * 0.1531;
            color += texture2D( tInput, v_uv_3 ) * 0.12245;
            color += texture2D( tInput, v_uv_4 ) * 0.12245;
            color += texture2D( tInput, v_uv_5 ) * 0.0918;
            color += texture2D( tInput, v_uv_6 ) * 0.0918;
            color += texture2D( tInput, v_uv_7 ) * 0.051;
            color += texture2D( tInput, v_uv_8 ) * 0.051;
            gl_FragColor = color;
        #else
            vec4 center = texture2D( tInput, v_uv_0 );
            vec3 color = center.rgb * 0.1633;
            color += texture2D( tInput, v_uv_1 ).rgb * 0.1531;
            color += texture2D( tInput, v_uv_2 ).rgb * 0.1531;
            color += texture2D( tInput, v_uv_3 ).rgb * 0.12245;
            color += texture2D( tInput, v_uv_4 ).rgb * 0.12245;
            color += texture2D( tInput, v_uv_5 ).rgb * 0.0918;
            color += texture2D( tInput, v_uv_6 ).rgb * 0.0918;
            color += texture2D( tInput, v_uv_7 ).rgb * 0.051;
            color += texture2D( tInput, v_uv_8 ).rgb * 0.051;
            gl_FragColor = vec4(color, center.a);
        #endif

    #endif


}
`,u=new class{constructor(){this.material=new i.ShaderMaterial({vertexShader:h,fragmentShader:d,uniforms:{tInput:{value:null},direction:{value:new i.Vector2(0,0)}},depthTest:!1,depthWrite:!1}),this.mesh=new i.Mesh(l,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.scene=new i.Scene,this.scene.matrixWorldAutoUpdate=!1,this.scene.add(this.mesh)}blur(e,t,i,s,a=8){var r=e.autoClear;e.autoClear=!1;var n=e.getRenderTarget(),o=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,this.material.uniforms.direction.value.set(1/i.width,0),this.material.uniforms.tInput.value=i.texture,e.setRenderTarget(s),e.render(this.scene,t),this.material.uniforms.direction.value.set(0,1/i.height),this.material.uniforms.tInput.value=s.texture,e.setRenderTarget(i),e.render(this.scene,t),e.setRenderTarget(n),e.autoClear=r,e.shadowMap.autoUpdate=o}};var c=e.i(19972),p=e.i(25206),m=e.i(62221);class f extends m.default{constructor(e,t){const s=t.shader||f.ReflectorShader;var a=new i.ShaderMaterial({name:"reflector_material",uniforms:i.UniformsUtils.clone(s.uniforms),fragmentShader:s.fragmentShader,vertexShader:s.vertexShader,transparent:!0,fog:!0,side:0});t.customShaders&&t.customShaders.diffuseMaterial&&(t.customShaders.diffuseMaterial.vertexShader&&(a.vertexShader=t.customShaders.diffuseMaterial.vertexShader),t.customShaders.diffuseMaterial.fragmentShader&&(a.fragmentShader=t.customShaders.diffuseMaterial.fragmentShader)),super(e,a,{visibleOnOcclusion:!1}),this.isReflector=!0,this.renderOrder=-1/0,this.type="Reflector",this.camera=new i.PerspectiveCamera,this.camera.layers.enableAll(),this.lastURL=null,this.isBlur=!1;const r=this,n=new i.Color(void 0!==t.color?t.color:7829367),o=t.textureWidth||1024,l=t.textureHeight||1024,h=t.clipBias||0,d=void 0!==t.multisample?t.multisample:0,m=new i.Plane,v=new i.Vector3,g=new i.Vector3,_=new i.Vector3,y=new i.Matrix4,x=new i.Vector3(0,0,-1),A=new i.Vector4,b=new i.Vector3,S=new i.Vector3,M=new i.Vector4,w=new i.Matrix4,E=this.camera;var T=new i.WebGLRenderTarget(o,l,{samples:d,type:i.HalfFloatType}),D=new i.WebGLRenderTarget(o,l,{samples:d,type:i.HalfFloatType});a.uniforms=Object.assign(a.uniforms,i.UniformsLib.fog),a.uniforms.tDiffuse.value=T.texture,a.uniforms.color.value=n,a.uniforms.textureMatrix.value=w,a.uniforms.useNormalMap.value=0,this.material=a,this.onBeforeRender=function(e,t,s){if(g.setFromMatrixPosition(r.matrixWorld),_.setFromMatrixPosition(s.matrixWorld),y.extractRotation(r.matrixWorld),v.set(0,0,1),v.applyMatrix4(y),b.subVectors(g,_),b.dot(v)>0)return;b.reflect(v).negate(),b.add(g),y.extractRotation(s.matrixWorld),x.set(0,0,-1),x.applyMatrix4(y),x.add(_),S.subVectors(g,x),S.reflect(v).negate(),S.add(g),E.position.copy(b),E.up.set(0,1,0),E.up.applyMatrix4(y),E.up.reflect(v),E.lookAt(S),E.far=s.far,E.updateMatrixWorld(),E.projectionMatrix.copy(s.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(E.projectionMatrix),w.multiply(E.matrixWorldInverse),w.multiply(r.matrixWorld),m.setFromNormalAndCoplanarPoint(v,g),m.applyMatrix4(E.matrixWorldInverse),A.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let a=E.projectionMatrix;M.x=(Math.sign(A.x)+a.elements[8])/a.elements[0],M.y=(Math.sign(A.y)+a.elements[9])/a.elements[5],M.z=-1,M.w=(1+a.elements[10])/a.elements[14],A.multiplyScalar(2/A.dot(M)),a.elements[2]=A.x,a.elements[6]=A.y,a.elements[10]=A.z+1-h,a.elements[14]=A.w,r.visible=!1;let n=e.getRenderTarget(),o=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),d=e.xr.enabled,f=e.shadowMap.autoUpdate,C=e.outputColorSpace,P=e.toneMapping,O=s.matrixWorldAutoUpdate,R=t.matrixWorldAutoUpdate;t.matrixWorldAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.outputColorSpace=i.LinearSRGBColorSpace,e.toneMapping=i.NoToneMapping,e.setRenderTarget(T),e.state.buffers.depth.setMask(!0),!1===e.autoClear&&e.clear(),c.default.emit(p.EngineEvents.MIRROR,!0),r.visible=!1,e.render(t,E),c.default.emit(p.EngineEvents.MIRROR,!1),t.matrixWorldAutoUpdate=R,s.matrixWorldAutoUpdate=O,e.xr.enabled=d,e.shadowMap.autoUpdate=f,e.outputColorSpace=C,e.toneMapping=P,r.isBlur&&(u.blur(e,s,T,D),u.blur(e,s,T,D)),n?._index?e.setRenderTarget(n,o,l):e.setRenderTarget(n);let I=s.viewport;void 0!==I&&e.state.viewport(I),r.visible=!0},this.getRenderTarget=function(){return T};const C=this.destroy;this.destroy=function(){T.dispose(),r.material.dispose(),"function"==typeof C&&C.call(this)}}set blur(e){this.isBlur=e}get blur(){return this.isBlur}set opacity(e){this.material.uniforms.opacity.value=e}get opacity(){return this.material.uniforms.opacity.value}set color(e){this.material.uniforms.color.value.set(e)}get color(){return this.material.uniforms.color.value}set useNormalMap(e){this.material.uniforms.useNormalMap.value=e}get useNormal(){return this.material.uniforms.useNormalMap.value}set normalMap(e){this.lastURL!=e&&(null!=e?r.Subsystems.textures.loadTexture(e).then(t=>{t.needsUpdate=!0,this.lastURL==e&&(this.material.uniforms.normalMap.value=t)}):this.material.uniforms.normalMap.value=null,this.lastURL=e)}get normalMap(){return this.material.uniforms.normalMap.value}set normalStrength(e){this.material.uniforms.normalStrength.value=e}get normalStrength(){return this.material.uniforms.normalStrength.value}set tiles(e){this.material.uniforms.tiles.value=e}get tiles(){return this.material.uniforms.tiles.value}}f.ReflectorShader={uniforms:{tiles:{value:1},normalStrength:{value:.05},useNormalMap:{value:0},normalMap:{value:null},opacity:{value:.075},color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:s,fragmentShader:a},new i.Vector3,new i.Quaternion,new i.Vector3;let v=new i.Vector3,g=new i.Matrix4,_=new class{get(e){let t=new i.Box3;t.setFromObject(e);let s=new i.Vector3,a=new i.Vector3;s.x=t.max.x-t.min.x,s.y=(t.max.y-t.min.y)*2,s.z=t.max.z-t.min.z,a.x=(t.max.x+t.min.x)*.5,a.y=0,a.z=(t.max.z+t.min.z)*.5;let r=new f(new i.PlaneGeometry(s.x,s.z,10,10),{textureWidth:1024,textureHeight:1024,clipBias:0});return r.rotation.x=-(.5*Math.PI),r.position.copy(a),r}getRaw(e={}){let t=new f(new i.PlaneGeometry(1,1,10,10),e);return t.rotation.x=-(.5*Math.PI),t.position.copy(e.position),t.scale.x=e.scale.x,t.scale.y=e.scale.z,t.opacity=e.opacity,t.color=e.color,t.useNormalMap=e.normalmap.enabled,t.normalStrength=e.normalmap.strength,t.tiles=e.normalmap.tiles,t.blur=e.blur,e.normalmap.enabled&&(t.normalMap=e.normalmap.images.path),t.renderOrder=-1e4,t}getFromObject(e){var t=[];e.traverse(e=>{if(e.geometry){e.updateMatrixWorld();var i=e.geometry.toNonIndexed();let s=0;for(g.extractRotation(e.matrixWorld);s<i.attributes.position.array.length;)i.attributes.position.array[s]+=.1*i.attributes.normal.array[s],i.attributes.position.array[s+1]+=.1*i.attributes.normal.array[s+1],i.attributes.position.array[s+2]+=.1*i.attributes.normal.array[s+2],v.set(i.attributes.normal.array[s],i.attributes.normal.array[s+1],i.attributes.normal.array[s+2]),v.applyMatrix4(g),s+=3;i.applyMatrix4(e.matrixWorld),t.push(...i.attributes.position.array)}});let s=new i.BufferGeometry;s.setAttribute("position",new i.BufferAttribute(new Float32Array(t),3));let a=new f(s,{textureWidth:1024,textureHeight:1024,clipBias:0});return a.tNormal=v,v.x*=-1,v.y*=-1,v.z*=-1,a}};var y=e.i(5814);class x extends t.Component3D{_reflector=null;async init(){this._reflector=_.getRaw(this.data),this.add(this._reflector),this._update3D()}onDataChange(e){this._update3D()}syncWithTransform(e=!1){this._assignXYZ("position",this.position),this._assignXYZ("rotation",this.rotation)}_update3D(e){if(this._updateTransform(e,{position:!0,rotation:!0}),this._reflector.scale.x=this.data.scale.x,this._reflector.scale.y=this.data.scale.z,this._reflector.opacity=this.data.opacity,this._reflector.color=this.data.color,this._reflector.blur=this.data.blur,this._reflector.useNormalMap=this.data.normalmap.enabled,this._reflector.normalStrength=this.data.normalmap.strength,this._reflector.tiles=this.data.normalmap.tiles,this.data.normalmap.enabled){let e=this.data.normalmap.images,t=y.Assets.normalMaps[e.id]||e.path;this._reflector.normalMap=t}}_onCreateCollisionMesh(){return this._reflector}dispose(){this._reflector?.dispose()}}e.s(["ReflectorComponent",()=>x],19427)},6154,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(67217),a=e.i(19972),r=e.i(25206);let n=new i.Matrix4;class o extends t.Component3D{_splineFactory=null;_spline=null;_lastPoints=null;constructor(e){super(e),this._splineFactory=e.splineFactory}async init(){this._spline=this._splineFactory.get(this.opts.space,{...this.data}),this._spline.visible=s.IS_EDIT_MODE||!0==this.data.display,this._lastPoints=this.data.points,await this.setPreset(this.data.preset),await this._update3D(),this.add(this._spline)}addPoint(e){this._spline.addPoint(e)}addPointAtIndex(e){this._spline.addPointAtIndex(e)}deletePoint(e){this._spline.deletePoint(e)}deletePointAtIndex(e){this._spline.deletePointAtIndex(e)}getSectors(){return this._spline.getSectors()}async onDataChange(e){return e.prev.preset!=this.data.preset&&await this.setPreset(this.data.preset),await this._update3D()}_baseFollower=null;_followers=[];async setPreset(e){if(this.destroyFollowers(),null!=e){let{parentId:t,...i}=e;this._baseFollower=await this.space.components.create(i,{transient:!0}),this._followers.push(this._baseFollower),this._baseFollower._followOptions={progressionBase:Math.random(),followerSpeed:this.data.followerSpeed+Math.random()*this.data.followerSpeedVariation,followerOffsetVariation:{x:Math.random()*this.data.followerOffsetVariation.x,y:Math.random()*this.data.followerOffsetVariation.y,z:Math.random()*this.data.followerOffsetVariation.z}}}}destroyFollowers(){let e=0;for(;e<this._followers.length;)this._followers[e].destroy(),e++;this._followers=[],null!=this._baseFollower&&(this._baseFollower?.destroy(),this._baseFollower=null)}getPointAtIndex(e){return this._spline.getPointAtIndex(e)}getPointAt(e){return this._spline.getPointAt(e)}getBakedPointAt(e){return this._spline.getBakedPointAt(e)}getUtoTmapping(e){return this._spline.getUtoTmapping(e)}getPoint(e){return this._spline.getPoint(e)}async _update3D(){if(this._spline.lineWidth=this.data.lineWidth,this._spline.opacity=this.data.opacity,this._spline.color=this.data.color,this._spline.smoothness=this.data.smoothness,this._spline.closed=this.data.closed||!1,this._spline.visible=s.IS_EDIT_MODE||!0==this.data.display,this._lastPoints!=this.data.points&&(this._spline.syncPoints(this.data.points),this._lastPoints=this.data.points),null!=this._baseFollower){let e=0;for(;e<this.data.followerCount;){let t=this._followers[e];null==t&&(t=await this._baseFollower.duplicate({transient:!0}),this._followers.push(t)),t._followOptions={progressionBase:Math.random(),followerSpeed:this.data.followerSpeed+Math.random()*this.data.followerSpeedVariation,followerOffsetVariation:{x:Math.random()*this.data.followerOffsetVariation.x,y:Math.random()*this.data.followerOffsetVariation.y,z:Math.random()*this.data.followerOffsetVariation.z}},e++}for(;e<this._followers.length;){let t=this._followers.length-1;null!=this._followers[t]&&this._followers[t].destroy(),this._followers.splice(t,1),e++}this._followers.length>0?this.addFollowerEvents():this.removeFollowerEvents()}}getPoints(){return this._spline.getPoints()}setWorldPointAtIndex(e,t){let i=t.clone();this.worldToLocal(i),this._spline.setPointAtIndex(e,i)}setPointAtIndex(e,t){this._spline.setPointAtIndex(e,t)}followerUpdate=null;addFollowerEvents(){null==this.followerUpdate&&(this.followerUpdate=e=>{let t=0;for(;t<this._followers.length;){let i=this._followers[t];i._followOptions.progressionBase+=.1*e*i._followOptions.followerSpeed;let s=i._followOptions.progressionBase%1,a=this._spline.getBakedPointAt(s);a.x+=i._followOptions.followerOffsetVariation.x,a.y+=i._followOptions.followerOffsetVariation.y,a.z+=i._followOptions.followerOffsetVariation.z;let r=(i._followOptions.progressionBase+.05)%1,n=this._spline.getBakedPointAt(r);n.x+=i._followOptions.followerOffsetVariation.x,n.y+=i._followOptions.followerOffsetVariation.y,n.z+=i._followOptions.followerOffsetVariation.z,i.position.copy(a),this._lookAt(i,a,n);let o=this.data.followerRotation??0;o&&i.rotateY(o*Math.PI/180),t++}},a.default.on(r.EngineEvents.LATE_UPDATE,this.followerUpdate))}_lookAt(e,t,i){n.lookAt(i,t,e.up),e.quaternion.setFromRotationMatrix(n)}removeFollowerEvents(){null!=this.followerUpdate&&(a.default.off(r.EngineEvents.LATE_UPDATE,this.followerUpdate),this.followerUpdate=null)}_collisionMesh=null;getCollisionMesh(){return null==this._collisionMesh&&(this._collisionMesh=this._spline.meshLine),this._collisionMesh}dispose(){this.destroyFollowers(),this._splineFactory.disposeAll(),this._spline=null}set opacity(e){this._spline.opacity=e}get opacity(){return this._spline.opacity}}e.s(["SplineComponent",()=>o])},26422,e=>{e.v("/opengeoworld/world/_next/static/media/floor.worker.9f95aa1f.js")},81009,e=>{e.v(e.b(["static/chunks/85051a177d3fdb79.js","static/chunks/8b0a520f18a93ec7.js","static/chunks/turbopack-c67faf2f9a1b03e1.js"]))},92838,e=>{"use strict";var t=e.i(24114),i=e.i(65334),s=e.i(62221),a=e.i(93483),r=e.i(2644),n=e.i(12110),o=e.i(47465);let l=`
varying vec2 vvUv;`,h=`
vvUv = ((uv.xy) - 0.5);
// vvUv = uv;

// vec3 ssscale;
// ssscale.x = length(modelMatrix[0].xyz);
// // ssscale.y = length(modelMatrix[1].xyz);
// ssscale.z = length(modelMatrix[2].xyz);

// vvUv.xy /= vec2(ssscale.x, ssscale.z);`,d=`
 `,u=`
varying vec2 vvUv;

uniform float div;
uniform float size;
uniform float lineWidth;
uniform vec3 gridColor;`,c=`
float x,y;
x=fract(vvUv.x * div);
y=fract(vvUv.y * div);

vec2 coord = vec2(x, y);

// Compute anti-aliased world-space grid lines
vec2 grid = (abs(fract(coord - 0.5) - 0.5)) / fwidth(coord) * lineWidth;
float line = min(1.0, max( 0.0, min(grid.x, grid.y) ));

vec3 diffuse = mix( diffuse, gridColor, line );
 `;var p=e.i(38520);class m extends p.MeshBasicMaterial{constructor(e){let i={vertexShaderHooks:{prefix:l,main:h,suffix:d},fragmentShaderHooks:{prefix:u,main:c},uniforms:{lineWidth:{value:e.lineWidth},gridColor:{value:new t.Color(e.gridColor)},div:{value:e.griddiv},size:{value:e.gridsize}},shadowSide:2,side:2,fog:!0,derivatives:!0};super(i),this.color.set(e.color),this.name="grid_shader_diffuse",this.uniforms=i.uniforms,this.customProgramCacheKey=function(){return"grid_shader_diffuse"}}setRatio(){}}var f=p;class v extends f.MeshStandardMaterial{constructor(e){let i={vertexShaderHooks:{prefix:l,main:h,suffix:d},fragmentShaderHooks:{prefix:u,main:c},uniforms:{lineWidth:{value:e.lineWidth},gridColor:{value:new t.Color(e.gridColor)},div:{value:e.griddiv},size:{value:e.gridsize}},shadowSide:2,side:2,fog:!0,derivatives:!0};super(i),this.color.set(e.color),this.name="grid_shader_lighting",this.needsEnvMap=!1,this.uniforms=i.uniforms,this.customProgramCacheKey=function(){return"grid_shader_lighting"}}setRatio(){}}var g=t;let _=`
#ifdef USE_MAP
	
	vec4 sampledDiffuseColor = vec4(1.0);


	vec3 wn = datNormal;

	// float fd = gl_FrontFacing ? 1.0 : - 1.0;
	// #ifdef DOUBLE_SIDED
	//     wn *= fd;
	// #endif


	// if( useTriplannar ) {


		// "p" point apply texture to
		// "n" normal at "p"
		// "k" controls the sharpness of the blending in the
		//     transitions areas.
		// "s" texture sampler
		// vec4 triplanar( in sampler2D s, in vec3 p, in vec3 n, in float k )

		// sampledDiffuseColor = triplanar( map, positionDomain * datWorldPosition, originalNormal,  edgeTransition);
		sampledDiffuseColor = biplanar(   datWorldPosition, wn, edgeTransition, vMapUv, wn );
		// sampledDiffuseColor = vec4( textureNoTile( map,   vMapUv, noTileDisplacement), 1.0);
		// sampledDiffuseColor = vec4(1.0, 1.0, 0.0, 1.0);
		// sampledDiffuseColor = vec4(wn.y, wn.y, wn.y, 1.0);

		// sampledDiffuseColor = vec4(vWorldPosition + 0.5, 1.0);
	// }
	// else {

	// 	sampledDiffuseColor = texture2D( map, vMapUv );
	// }
	
	// vec4 sampledDiffuseColor = vec4(1.0, 0.0, 0.0, 1.0);
	#ifdef DECODE_VIDEO_TEXTURE
		// inline sRGB decode (TODO: Remove this code when https://crbug.com/1256340 is solved)
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif
`,y=`
#ifdef USE_MAP

	uniform sampler2D map;

	uniform float edgeTransition;
  uniform float noTileDisplacement;
  uniform sampler2D noiseMap;
  uniform sampler2D sideMap;

  uniform float smoothAngle;

  varying vec3 datNormal;

	varying vec3 datWorldPosition;

#endif

varying vec3 originalNormal;

vec4 triplanar( sampler2D s, vec3 p, vec3 n, float k )
{
    // project+fetch
	vec4 x = texture2D( s, p.yz );
	vec4 y = texture2D( s, p.zx );
	vec4 z = texture2D( s, p.xy );
    
    // and blend
    vec3 m = pow( abs(n), vec3(k) );
	return (x*m.x + y*m.y + z*m.z) / (m.x + m.y + m.z);
}

#define HASHSCALE1 443.8975
float rand2(vec2 p) {
  vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
  p3 += dot(p3, p3.yzx + 19.19);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p){
  vec2 ip = floor(p);
  vec2 u = fract(p);
  u = u*u*(3.0-2.0*u);
  
  float res = mix(
    mix(rand2(ip),rand2(ip+vec2(1.0,0.0)),u.x),
    mix(rand2(ip+vec2(0.0,1.0)),rand2(ip+vec2(1.0,1.0)),u.x),u.y);
  //return res*res;
    return res;
}

#define USE_HASH

float sum( vec3 v ) { 
  return v.x+v.y+v.z;
}

float sum( vec4 v ) { 
  return v.x+v.y+v.z;
}



vec3 textureNoTile( sampler2D tex, vec2 x, float force  )
{
    #ifndef USE_HASH
      float k = texture( noiseMap, 0.005*x ).x; // cheap (cache friendly) lookup
    #else
      float k = noise(x);
    #endif

    vec2 duvdx = dFdx( x );
    vec2 duvdy = dFdy( x );
    
    float l = k*8.0;
    float i = floor( l );
    float f = fract( l );
    
    vec2 offa = sin(vec2(3.0,7.0)*(i+0.0)); // can replace with any other hash
    vec2 offb = sin(vec2(3.0,7.0)*(i+1.0)); // can replace with any other hash

    vec3 cola = texture( tex, vec2(x.xy + offa) ).xyz;
    vec3 colb = texture( tex, vec2(x.xy + offb) ).xyz;
    
    return mix( cola, colb, smoothstep(0.2,0.8,f-0.1*
    sum(cola-colb) ));
}
 // ( mapTransform * vec3( MAP_UV, 1 ) ).xy

vec4 sampleBip( sampler2D m, vec3 p, vec3 dpdx, vec3 dpdy, ivec3 ma, ivec3 me, vec3 n, float k, vec2 offa, vec2 offb, float f){

  // project+fetch
  vec4 x1 = texture2D( m, vec2(   p[ma.y],   p[ma.z]) + offa );
  vec4 x2 = texture2D( m, vec2(   p[ma.y],   p[ma.z]) + offb );

  vec4 y1 = texture2D( m, vec2(   p[me.y],   p[me.z]) + offa );
  vec4 y2 = texture2D( m, vec2(   p[me.y],   p[me.z]) + offb );
  
  vec4 x = mix( x1, x2, smoothstep(0.2,0.8,f-0.1*
      sum(x1-x2) ));

  vec4 y = mix( y1, y2, smoothstep(0.2,0.8,f-0.1*
      sum(x1-x2) ));
  // return x;
  
  // blend factors
  vec2 w = vec2(n[ma.x],n[me.x]);
  // make local support
  // w = clamp( (w-0.5773)/(1.0-0.5773), 0.0, 1.0 );
  // shape transition
  w = pow( w, vec2(k/8.0) );
  // blend and return
  return (x*w.x + y*w.y) / (w.x + w.y);
}

vec4 biplanar( vec3 p, vec3 n, float k, vec2 texcoord, vec3 wn )
{ 
    // vec3 wn = n;
    // grab coord derivatives for texturing
    vec3 dpdx = dFdx(p);
    vec3 dpdy = dFdy(p);
    n = abs(n);

    // determine major axis (in x; yz are following axis)
    ivec3 ma = (n.x>n.y && n.x>n.z) ? ivec3(0,1,2) :
               (n.y>n.z)            ? ivec3(1,2,0) :
                                      ivec3(2,0,1) ;
    // determine minor axis (in x; yz are following axis)
    ivec3 mi = (n.x<n.y && n.x<n.z) ? ivec3(0,1,2) :
               (n.y<n.z)            ? ivec3(1,2,0) :
                                      ivec3(2,0,1) ;
    // determine median axis (in x;  yz are following axis)
    ivec3 me = ivec3(3) - mi - ma;

    vec2 tt = texcoord;

    #ifndef USE_HASH
      float k2 = texture( noiseMap,tt * 0.005 ).x; // cheap (cache friendly) lookup
    #else
      float k2 = noise(tt);
    #endif
    
    float l = k2*8.0;
    float i = floor( l );
    float f = fract( l );


    float ia = floor(l+0.5); // suslik's method (see comments)
    float ib = floor(l);
    f = min(f, 1.0-f)*2.0;

    vec2 offa = noTileDisplacement * sin(vec2(3.0,7.0)*ia); // can replace with any other hash
    vec2 offb = noTileDisplacement * sin(vec2(3.0,7.0)*ib); // can replace with any other hash
    
   // vec2 offa =  noTileDisplacement * sin(vec2(3.0,7.0)*(i+0.0)); // can replace with any other hash
   // vec2 offb =  noTileDisplacement * sin(vec2(3.0,7.0)*(i+1.0)); // can replace with any other hash

   // vec2 offs =mix( offa, offb, smoothstep(0.2,0.8,f-0.1));

    vec4 sampleA = sampleBip( map, p, dpdx, dpdy, ma, me, n, k, offa, offb, f);

    float smoothCalc = smoothstep(smoothAngle, smoothAngle + 0.5, wn.y );


    vec4 sampleB = sampleBip( sideMap, p, dpdx, dpdy, ma, me, n, k, offa, offb, f);

    return mix(sampleB, sampleA,  smoothCalc );

   

    // return sampleA;

   

}`;var x=e.i(67217),A=e.i(5814),b=e.i(32845);let S=new g.Texture;{let e=x.FRONT_END?new Image:{};e.src=A.Assets.textures.noiseDiffuse,S.image=e,S.wrapS=g.RepeatWrapping,S.wrapT=g.RepeatWrapping,S.generateMipmaps=!1,S.minFilter=g.LinearFilter,S.magFilter=g.LinearFilter,S.needsUpdate=!0}class M extends g.MeshBasicMaterial{constructor(e){super({shadowSide:2,side:2,fog:!0}),this.uniforms={edgeTransition:{value:e.edgeTransition},noTileDisplacement:{value:e.noTileDisplacement},noiseMap:{value:S},sideMap:{value:null},smoothAngle:{value:e.smoothAngle}},this.color.set(e.color),this.name="diffuse_shader",this.onBeforeCompile=e=>{e.uniforms.fogFadeColor=b.default.fogFadeColor,e.uniforms.fogTexture=b.default.fogTexture,e.uniforms.fogTextureEnabled=b.default.fogTextureEnabled,e.uniforms.fogTextureCubeUVSize=b.default.fogTextureCubeUVSize,e.uniforms=Object.assign(e.uniforms,this.uniforms),this.uniforms=e.uniforms,e.vertexShader=e.vertexShader.replace("#include <clipping_planes_pars_vertex>","#include <clipping_planes_pars_vertex>\nvarying vec3 datWorldPosition;\nvarying vec3 originalNormal;\nvarying vec3 datNormal;\n"),e.vertexShader=e.vertexShader.replace("void main() {","void main() {\noriginalNormal = normalize(vec3(modelMatrix * vec4(normal, 0.0)).xyz);\ndatNormal = (mat3(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz) * normal);"),e.vertexShader=e.vertexShader.replace("#include <fog_vertex>","#include <fog_vertex>\ndatWorldPosition = ((mapTransform[0][0]) / 500.0) * (modelMatrix * vec4( transformed, 1.0 )).xyz;"),e.fragmentShader=e.fragmentShader.replace("#include <map_pars_fragment>",y),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",_)}}set edgeTransition(e){this.uniforms.edgeTransition.value=e}get edgeTransition(){return this.uniforms.edgeTransition.value}set noTileDisplacement(e){this.uniforms.noTileDisplacement.value=e}get noTileDisplacement(){return this.uniforms.noTileDisplacement.value}set smoothAngle(e){this.uniforms.smoothAngle.value=e}get smoothAngle(){return this.uniforms.smoothAngle.value}set sideMap(e){this.uniforms.sideMap.value=e}get sideMap(){return this.uniforms.sideMap.value}setRatio(){}}var w=t;let E=new w.Texture;{let e=new Image;e.src=A.Assets.textures.noiseLighting,E.image=e,E.wrapS=w.RepeatWrapping,E.wrapT=w.RepeatWrapping,E.generateMipmaps=!1,E.minFilter=w.LinearFilter,E.magFilter=w.LinearFilter,E.needsUpdate=!0}class T extends w.MeshStandardMaterial{constructor(e){super({shadowSide:2,side:2,fog:!0}),this.uniforms={edgeTransition:{value:e.edgeTransition},noTileDisplacement:{value:e.noTileDisplacement},noiseMap:{value:E},sideMap:{value:null},smoothAngle:{value:e.smoothAngle}},this.color.set(e.color),this.name="diffuse_shader",this.onBeforeCompile=e=>{e.uniforms.fogFadeColor=b.default.fogFadeColor,e.uniforms.fogTexture=b.default.fogTexture,e.uniforms.fogTextureEnabled=b.default.fogTextureEnabled,e.uniforms.fogTextureCubeUVSize=b.default.fogTextureCubeUVSize,e.uniforms=Object.assign(e.uniforms,this.uniforms),this.uniforms=e.uniforms,e.vertexShader=e.vertexShader.replace("#include <clipping_planes_pars_vertex>","#include <clipping_planes_pars_vertex>\nvarying vec3 datWorldPosition;\nvarying vec3 originalNormal;\nvarying vec3 datNormal;\n"),e.vertexShader=e.vertexShader.replace("void main() {","void main() {\noriginalNormal = normalize(vec3(modelMatrix * vec4(normal, 0.0)).xyz);\ndatNormal = normal;"),e.vertexShader=e.vertexShader.replace("#include <fog_vertex>","#include <fog_vertex>\ndatWorldPosition = ((mapTransform[0][0]) / 500.0) * (modelMatrix * vec4( transformed, 1.0 )).xyz;"),e.fragmentShader=e.fragmentShader.replace("#include <map_pars_fragment>",y),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",_)}}set edgeTransition(e){this.uniforms.edgeTransition.value=e}get edgeTransition(){return this.uniforms.edgeTransition.value}set smoothAngle(e){this.uniforms.smoothAngle.value=e}get smoothAngle(){return this.uniforms.smoothAngle.value}set noTileDisplacement(e){this.uniforms.noTileDisplacement.value=e}get noTileDisplacement(){return this.uniforms.noTileDisplacement.value}set sideMap(e){this.uniforms.sideMap.value=e}get sideMap(){return this.uniforms.sideMap.value}setRatio(){}}var D=e.i(63508);let C={grid:{diffuse:m,lighting:v},biplanar:{diffuse:M,lighting:T}},P={scale:!0,noiseEnabled:!0,definition:!0,smoothCenter:!0,smoothLength:!0,islandSmooth:!0,islandLength:!0,seed:!0,noiseDomain:!0,shape:!0,innerRadius:!0,visibleOnOcclusion:!0},O={scale:!0,mode:!0,shader:!0,tiles:!0,textureOpts:!0,textureSideOpts:!0,griddiv:!0,gridColor:!0,edgeTransition:!0,smoothAngle:!0,noTileDisplacement:!0,textureOptsCustom:!0,textureSideOptsCustom:!0,lineWidth:!0,color:!0},R={};class I extends a.Component3D{#r;materials=null;mesh=null;async init(){x.WEB_WORKER_SUPPORT&&(this.#r=new Worker(e.r(81009)));let i=new t.PlaneGeometry(1,1,10,10),a=new t.MeshBasicMaterial({color:0,side:2,fog:!1});this.materials={diffuse:new t.MeshBasicMaterial({color:0xff0000,fog:!0}),lighting:new t.MeshStandardMaterial({fog:!0})},this.materials.lighting.envMapIntensity=0,this.mesh=new s.default(i,this.materials.diffuse,{visibleOnOcclusion:this.data.visibleOnOcclusion,occlusionMaterial:a,lightingOcclusionMaterial:a,lightingMaterial:this.materials.lighting,mirrorMaterial:this.materials.diffuse}),this.mesh.castShadow=this.data.castShadow??!0,this.mesh.receiveShadow=this.data.receiveShadow??!0,this.mesh.name="floor collision",this.add(this.mesh),this.geometryNeedsUpdate=!0,this.textureNeedsUpdate=!0,await this._update3D()}_onCreateCollisionMesh(){return this.mesh}_getBBoxImp(e){return e.setFromObject(this.mesh),e.min.addScalar(-Number.EPSILON),e.max.addScalar(Number.EPSILON),e}onDataChange(e){for(let t in P)e.prev[t]!==this.data[t]&&(this.geometryNeedsUpdate=!0);for(let t in O)e.prev[t]!==this.data[t]&&(this.textureNeedsUpdate=!0);this.mesh.castShadow=this.data.castShadow??!0,this.mesh.receiveShadow=this.data.receiveShadow??!0,this._update3D(e.isProgress)}async _update3D(e=!1){let{position:t,rotation:i,scale:s}=this.data;if(this.position.set(t.x,t.y,t.z),this.rotation.set(i.x,i.y,i.z),this.data.noiseEnabled?this.scale.set(1,1,1):this.scale.set(s.x,s.y,s.z),this.mesh.material.color.set(this.data.color),this.mesh.lightingMaterials.material&&this.mesh.lightingMaterials.material.color.set(this.data.color),this.mesh.diffuseMaterials?.material?.uniforms?.gridColor!=null&&(this.mesh.diffuseMaterials.material.uniforms.gridColor.value.set(this.data.gridColor),this.mesh.lightingMaterials.material.uniforms.gridColor.value.set(this.data.gridColor)),!e){let e=[];this.geometryNeedsUpdate&&(this.geometryNeedsUpdate=!1,e.push(this.computeGeometry())),this.textureNeedsUpdate&&(this.textureNeedsUpdate=!1,e.push(this.updateTexturing())),await Promise.all(e),(0,x.SET_SHADOW_NEEDS_UPDATE)(!0)}}syncWithTransform(e=!1){this._assignXYZ("position",this.position),this._assignXYZ("rotation",this.rotation)}geometryNeedsUpdate=!1;textureNeedsUpdate=!1;texAbort=null;textureMap=null;textureMapRatio=null;textureSideMap=null;textureSideMapRatio=null;geoAbort=null;async updateTexturing(){this.texAbort?.abort(),this.texAbort=new AbortController;let e=this.texAbort.signal;if(this.data.mode==r.MODES.texture?(this.mesh.diffuseMaterials.material=this.materials.diffuse,this.mesh.lightingMaterials.material=this.materials.lighting,this.mesh.diffuseMaterials.material.color.set(this.data.color),this.mesh.lightingMaterials.material&&this.mesh.lightingMaterials.material.color.set(this.data.color)):this.data.mode==r.MODES.color?(this.mesh.diffuseMaterials.material=this.materials.diffuse,this.mesh.lightingMaterials.material=this.materials.lighting,this.textureMap=null,this.mesh.diffuseMaterials.material.map=this.mesh.lightingMaterials.material.map=null,this.mesh.diffuseMaterials.material.needsUpdate=this.mesh.lightingMaterials.material.needsUpdate=!0,this.mesh.diffuseMaterials.material.color.set(this.data.color),this.mesh.lightingMaterials.material&&this.mesh.lightingMaterials.material.color.set(this.data.color)):this.data.mode==r.MODES.shader&&(null==this.materials[this.data.shader]&&(this.materials[this.data.shader]={diffuse:new C[this.data.shader].diffuse(this.data),lighting:new C[this.data.shader].lighting(this.data)}),this.mesh.diffuseMaterials.material=this.materials[this.data.shader].diffuse,this.mesh.lightingMaterials.material=this.materials[this.data.shader].lighting,this.materials[this.data.shader].diffuse.color.set(this.data.color),this.materials[this.data.shader].lighting.color.set(this.data.color),this.mesh.diffuseMaterials.material.uniforms.div&&(this.mesh.diffuseMaterials.material.uniforms.div.value=this.mesh.lightingMaterials.material.uniforms.div.value=this.data.griddiv),null!=this.mesh.diffuseMaterials.material.uniforms.lineWidth&&(this.mesh.diffuseMaterials.material.uniforms.lineWidth.value=this.data.lineWidth,this.mesh.lightingMaterials.material.uniforms.lineWidth.value=this.data.lineWidth),null!=this.mesh.diffuseMaterials.material.edgeTransition&&(this.mesh.diffuseMaterials.material.edgeTransition=this.data.edgeTransition,this.mesh.lightingMaterials.material.edgeTransition=this.data.edgeTransition),null!=this.mesh.diffuseMaterials.material.noTileDisplacement&&(this.mesh.diffuseMaterials.material.noTileDisplacement=this.data.noTileDisplacement,this.mesh.lightingMaterials.material.noTileDisplacement=this.data.noTileDisplacement),null!=this.mesh.diffuseMaterials.material.smoothAngle&&(this.mesh.diffuseMaterials.material.smoothAngle=this.data.smoothAngle,this.mesh.lightingMaterials.material.smoothAngle=this.data.smoothAngle),this.mesh.diffuseMaterials.material.needsUpdate=!0,this.mesh.lightingMaterials.material.needsUpdate=!0),this.data.mode===r.MODES.texture||this.data.mode==r.MODES.shader&&this.data.shader==r.SHADERS.biplanar){var s;let i=this.data.textureOpts,a=A.Assets.terrain[i.id]||i.path||i.image;if(a){if(null==R[a]&&(R[a]={url:a,content:await o.Subsystems.textures.loadSharedTexture(a),used:0},R[a].content.__url=a),this.textureMap=R[a].content,R[a].used++,e.aborted)return;this.textureMapRatio=this.textureMap.source.data.width/this.textureMap.source.data.height,this.textureMap.colorSpace=t.SRGBColorSpace,this.textureMap.minFilter=t.LinearMipmapLinearFilter,this.textureMap.magFilter=t.LinearFilter,this.textureMap.generateMipmaps=!0,this.textureMap.wrapS=t.RepeatWrapping,this.textureMap.wrapT=t.RepeatWrapping,this.textureMap.needsUpdate=!0,this.data.scale.x<this.data.scale.z?(s=this.data.scale.x/this.data.scale.z,this.textureMap.repeat.set(+s,this.textureMapRatio)):(s=this.data.scale.z/this.data.scale.x,this.textureMap.repeat.set(1,this.textureMapRatio*s)),this.textureMap.repeat.x*=this.data.tiles,this.textureMap.repeat.y*=this.data.tiles,this.mesh.diffuseMaterials.material.map=this.mesh.lightingMaterials.material.map=this.textureMap,this.mesh.diffuseMaterials.material.needsUpdate=this.mesh.lightingMaterials.material.needsUpdate=!0}let r=this.data.textureSideOpts,n=A.Assets.terrain[r.id]||r.path||r.image;if(n){if(null==R[n]&&(R[n]={content:await o.Subsystems.textures.loadSharedTexture(n),used:0}),this.textureSideMap=R[n].content,R[n].used++,e.aborted)return;this.textureSideMapRatio=this.textureSideMap.source.data.width/this.textureSideMap.source.data.height,this.textureSideMap.colorSpace=t.SRGBColorSpace,this.textureSideMap.minFilter=t.LinearMipmapLinearFilter,this.textureSideMap.magFilter=t.LinearFilter,this.textureSideMap.generateMipmaps=!0,this.textureSideMap.wrapS=t.RepeatWrapping,this.textureSideMap.wrapT=t.RepeatWrapping,this.textureSideMap.needsUpdate=!0,this.data.scale.x<this.data.scale.z?(s=this.data.scale.x/this.data.scale.z,this.textureSideMap.repeat.set(+s,this.textureSideMapRatio)):(s=this.data.scale.z/this.data.scale.x,this.textureSideMap.repeat.set(1,this.textureSideMapRatio*s)),this.textureSideMap.repeat.x*=this.data.tiles,this.textureSideMap.repeat.y*=this.data.tiles,this.mesh.diffuseMaterials.material.sideMap=this.mesh.lightingMaterials.material.sideMap=this.textureSideMap,this.mesh.diffuseMaterials.material.needsUpdate=this.mesh.lightingMaterials.material.needsUpdate=!0}}this.mesh.diffuseMaterials.mirrorMaterial&&(this.mesh.diffuseMaterials.mirrorMaterial=this.mesh.diffuseMaterials.material,this.mesh.lightingMaterials.mirrorMaterial=this.mesh.lightingMaterials.material),this.mesh._onLighting(i.CURRENT_LIGHTING_STATE)}async computeGeometry(){this.data.noiseEnabled?(this.#r?this.mesh.geometry=await this.computeNoiseGeometryInWorker():this.mesh.geometry=(0,D.generateTerrainGeometry)(this.data),this.mesh.rotation.x=0):("plane"==this.data.shape?this.mesh.geometry=new t.PlaneGeometry(1,1,25,25):"circle"==this.data.shape&&(this.mesh.geometry=new t.RingGeometry(0,.5,25,25)),this.mesh.geometry.rotateX(-(.5*Math.PI))),this.mesh.geometry.needsUpdate=!0,this.geometryNeedsUpdate=!1}computeNoiseGeometryInWorker(){return new Promise(e=>{this.geoAbort?.abort(),this.geoAbort=new AbortController;let i=this.geoAbort.signal;this.#r.postMessage(this.data),this.#r.onmessage=s=>{if(i.aborted)return;let a=new t.BufferGeometry;a.setAttribute("position",new t.BufferAttribute(s.data.position,3)),a.setAttribute("normal",new t.BufferAttribute(s.data.normal,3)),a.setAttribute("uv",new t.BufferAttribute(s.data.uv,2)),a.setIndex(new t.BufferAttribute(s.data.index,1)),this.#r.onmessage=null,(0,x.SET_SHADOW_NEEDS_UPDATE)(!0),e(a)}})}dispose(){if(this.#r?.terminate(),(0,n.DisposePipelinesMeshes)(this.mesh,!0),this.mesh.dispose(),this.mesh=null,R[this.textureMap?.__url]){let e=R[this.textureMap.__url];e.used--,e.used<=0&&(this.textureMap.dispose(),delete R[this.textureMap.__url])}else this.textureMap&&this.textureMap.dispose();if(R[this.textureSideMap?.__url]){let e=R[this.textureSideMap.__url];e.used--,e.used<=0&&(this.textureSideMap.dispose(),delete R[this.textureSideMap.__url])}else this.textureSideMap&&this.textureSideMap.dispose()}}e.s(["TerrainComponent",()=>I],92838)},11366,e=>{"use strict";function t(e){var t=new Float32Array(4*e.length*1),i=0;return e.forEach(function(e){var s=e.data.page||0;t[i++]=s,t[i++]=s,t[i++]=s,t[i++]=s}),t}function i(e,t,i,s){var a=new Float32Array(4*e.length*2),r=0;return e.forEach(function(e){var n=e.data,o=n.x+n.width,l=n.y+n.height,h=n.x/t,d=n.y/i,u=o/t,c=l/i;s&&(d=(i-n.y)/i,c=(i-l)/i),a[r++]=h,a[r++]=d,a[r++]=h,a[r++]=c,a[r++]=u,a[r++]=c,a[r++]=u,a[r++]=d}),a}function s(e,t,i,s){var a=[];return e.forEach(function(e){var s=[],r=e.data;s[0]=r.x/t,s[1]=r.y/i,s[2]=r.width/t,s[3]=r.height/i,a.push(s)}),a}function a(e){var t=new Float32Array(4*e.length*2),i=0;return e.forEach(function(e){var s=e.data,a=e.position[0]+s.xoffset,r=e.position[1]+s.yoffset,n=s.width,o=s.height;t[i++]=a,t[i++]=r,t[i++]=a,t[i++]=r+o,t[i++]=a+n,t[i++]=r+o,t[i++]=a+n,t[i++]=r}),t}function r(e,t,i="center",s=!1){var a=[],n=1/0,o=-1/0,l=1/0,h=-1/0;if(e.forEach(function(e){var i=e.data,s=e.position[0]+i.xoffset,r=e.position[1]+i.yoffset,d={offset:{x:(s+s+i.width)*.5*t,y:-((r+r+i.height)*.5*t)},size:{x:t*i.width*.5,y:t*i.height*.5}};n=Math.min(n,d.offset.x-d.size.x),o=Math.max(o,d.offset.x+d.size.x),l=Math.min(l,d.offset.y-d.size.y),h=Math.max(h,d.offset.y+d.size.y),a.push(d)}),"center"==i||!0==s){let e=0;for(;e<a.length;)a[e].offset.x-=(o+n)*.5,!0==s&&(a[e].offset.y-=(h+l)*.5),e++}return a}e.s(["pages",()=>t,"positions",()=>a,"separateuvs",()=>s,"sizes",()=>r,"uvs",()=>i])},36828,e=>{"use strict";var t=/\n/,i=/\s/;function s(e,t){return module.exports.lines(e,t).map(function(t){return e.substring(t.start,t.end)}).join("\n")}function a(e){return i.test(e)}function r(e,t,i,s){var a=Math.min(s,i-t);return{start:t,end:t+a}}s.lines=function(e,i){if(0===(i=i||{}).width&&"nowrap"!==i.mode)return[];e=e||"";var s="number"==typeof i.width?i.width:Number.MAX_VALUE,n=Math.max(0,i.start||0),o="number"==typeof i.end?i.end:e.length,l=i.mode,h=i.measure||r;return"pre"===l?function(e,i,s,a,r){for(var n=[],o=s,l=s;l<a&&l<i.length;l++){var h=i.charAt(l),d=t.test(h);if(d||l===a-1){var u=e(i,o,d?l:l+1,r);n.push(u),o=l+1}}return n}(h,e,n,o,s):function(e,t,i,s,r,n){var o=[],l=r;for("nowrap"===n&&(l=Number.MAX_VALUE);i<s&&i<t.length;){for(var h=function(e,t,i,s){var a=e.indexOf("\n",i);return -1===a||a>s?s:a}(t,0,i,s);i<h&&a(t.charAt(i));)i++;var d=e(t,i,h,l),u=i+(d.end-d.start),c=u+1;if(u<h){for(;u>i&&!a(t.charAt(u));)u--;if(u===i)c>i+1&&c--,u=c;else for(c=u;u>i&&a(t.charAt(u-1));)u--}if(u>=i){var p=e(t,i,u,l);o.push(p)}i=c}return o}(h,e,n,o,s,l)};var n=Object.prototype.hasOwnProperty;function o(){for(var e={},t=0;t<arguments.length;t++){var i=arguments[t];for(var s in i)n.call(i,s)&&(e[s]=i[s])}return e}function l(e,t){return"number"==typeof e?e:"number"==typeof t?t:0}var h=["x","e","a","o","n","s","r","c","u","m","v","w","z"],d=["m","w"],u=["H","I","N","E","F","K","L","T","U","V","W","X","Y","Z"];function c(e){this.glyphs=[],this._measure=this.computeMetrics.bind(this),this.update(e)}function p(e,t){if(!e.chars||0===e.chars.length)return null;var i=f(e.chars,t);return i>=0?e.chars[i]:null}function m(e,t,i){if(!e.kernings||0===e.kernings.length)return 0;for(var s=e.kernings,a=0;a<s.length;a++){var r=s[a];if(r.first===t&&r.second===i)return r.amount}return 0}function f(e,t,i){i=i||0;for(var s=i;s<e.length;s++)if(e[s].id===t)return s;return -1}c.prototype.update=function(e){if(e=o({measure:this._measure},e),this._opt=e,this._opt.tabSize=l(this._opt.tabSize,4),!e.font)throw Error("must provide a valid bitmap font");var t,i=this.glyphs,a=e.text||"",r=e.font;this._setupSpaceGlyphs(r);var n=s.lines(a,e),d=e.width||0;i.length=0;var c=n.reduce(function(e,t){return Math.max(e,t.width,d)},0),p=0,v=0,g=l(e.lineHeight,r.common.lineHeight),_=r.common.base,y=g-_,x=e.letterSpacing||0,A=g*n.length-y,b="center"===(t=this._opt.align)?1:2*("right"===t);v-=A,this._width=c,this._height=A,this._descender=g-_,this._baseline=_,this._xHeight=function(e){for(var t=0;t<h.length;t++){var i=h[t].charCodeAt(0),s=f(e.chars,i);if(s>=0)return e.chars[s].height}return 0}(r),this._capHeight=function(e){for(var t=0;t<u.length;t++){var i=u[t].charCodeAt(0),s=f(e.chars,i);if(s>=0)return e.chars[s].height}return 0}(r),this._lineHeight=g,this._ascender=g-y-this._xHeight;var S=this;n.forEach(function(e,t){for(var s,n=e.start,o=e.end,l=e.width,h=n;h<o;h++){var d=a.charCodeAt(h),u=S.getGlyph(r,d);if(u){s&&(p+=m(r,s.id,u.id));var f=p;1===b?f+=(c-l)/2:2===b&&(f+=c-l),i.push({position:[f,v],data:u,index:h,line:t}),p+=u.xadvance+x,s=u}}v+=g,p=0}),this._linesTotal=n.length},c.prototype._setupSpaceGlyphs=function(e){if(this._fallbackSpaceGlyph=null,this._fallbackTabGlyph=null,e.chars&&0!==e.chars.length){var t=p(e,32)||function(e){for(var t=0;t<d.length;t++){var i=d[t].charCodeAt(0),s=f(e.chars,i);if(s>=0)return e.chars[s]}return 0}(e)||e.chars[0],i=this._opt.tabSize*t.xadvance;this._fallbackSpaceGlyph=t,this._fallbackTabGlyph=o(t,{x:0,y:0,xadvance:i,id:9,xoffset:0,yoffset:0,width:0,height:0})}},c.prototype.getGlyph=function(e,t){var i=p(e,t);return i?i:9===t?this._fallbackTabGlyph:32===t?this._fallbackSpaceGlyph:null},c.prototype.computeMetrics=function(e,t,i,s){var a,r,n=this._opt.letterSpacing||0,o=this._opt.font,l=0,h=0,d=0;if(!o.chars||0===o.chars.length)return{start:t,end:t,width:0};i=Math.min(e.length,i);for(var u=t;u<i;u++){var c=e.charCodeAt(u),a=this.getGlyph(o,c);if(a){a.xoffset;var p=(l+=r?m(o,r.id,a.id):0)+a.xadvance+n,f=l+a.width;if(f>=s||p>=s)break;l=p,h=f,r=a}d++}return r&&(h+=r.xoffset),{start:t,end:t+d,width:h}},["width","height","descender","ascender","xHeight","baseline","capHeight","lineHeight"].forEach(function(e){Object.defineProperty(c.prototype,e,{get:function(){return this["_"+e]},configurable:!0})});var v=e.i(24114);function g(e,t,i,s){return new v.BufferAttribute(t,i)}let _=function(e,t,i,s,a){if("number"!=typeof s&&(s=3),"string"!=typeof a&&(a="float32"),Array.isArray(i)&&Array.isArray(i[0])&&i[0].length!==s)throw Error(`Nested vertex array has unexpected size; expected ${s} but found ${i[0].length}`);let r=g(e.getAttribute(t),i,s,a);r||e.deleAttribute(t),e.setAttribute(t,r)},y=function(e,t,i,s){"number"!=typeof i&&(i=1),"string"!=typeof s&&(s="uint16");let a=!e.index&&"function"!=typeof e.setIndex,r=g(a?e.getAttribute("index"):e.index,t,i,s);r&&(a?e.setAttribute("index",r):e.index=r)};var x=v,A=e.r(11366);class b extends x.BufferGeometry{constructor(e){super(),"string"==typeof e&&(e={text:e}),this._opt=Object.assign({},e),e&&this.update(e)}update(e){if("string"==typeof e&&(e={text:e}),!(e=Object.assign({},this._opt,e)).font)throw TypeError("must specify a { font } in options");this.layout=new c(e);var t=!0!==e.flipY,i=e.font,s=i.common.scaleW,a=i.common.scaleH,r=this.layout.glyphs.filter(function(e){var t=e.data;return t.width*t.height>0});this.visibleGlyphs=r;for(var n=A.positions(r),o=A.uvs(r,s,a,t),l=function(e){for(var t=0,i=2,s=3,a=6*e,r=new Uint16Array(a),n=0,o=0;n<a;n+=6,o+=4){var l=n+0;r[l+0]=o+0,r[l+1]=o+1,r[l+2]=o+2,r[l+3]=o+t,r[l+4]=o+i,r[l+5]=o+s}return r}(r.length),h=[],d=[],u=0;u<.5*n.length;)h.push(e.global_text_scale*n[2*u]),h.push(-(e.global_text_scale*n[2*u+1])),h.push(0),d.push(e.color[0],e.color[1],e.color[2]),u++;(y(this,l,1,"uint16"),_(this,"position",new Float32Array(h),3),_(this,"color",new Float32Array(d),3),_(this,"uv",new Float32Array(o),2),!e.multipage&&"page"in this.attributes)?this.removeAttribute("page"):e.multipage&&_(this,"page",A.pages(r),1)}}var S=v,M=e.i(67217),w=e.i(40838),E=e.i(35259),T=v;let D=`
void main() {

	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,C=`
uniform vec3 color;

uniform float opacity;

void main() {

	vec4 final     =  vec4(color, opacity);

	gl_FragColor = final;
}`;class P extends T.ShaderMaterial{constructor(e=0xffffff,t=1){super({vertexShader:D,fragmentShader:C,uniforms:{color:{value:new T.Color(e)},opacity:{value:t}},transparent:!0,side:0})}}let O=new v.Vector3,R=new v.MeshBasicMaterial({wireframe:!0}),I=new class{constructor(){this.material=new P}getBox(e){let t=e;e.attributes&&(t=new v.Mesh(e));let i=new v.BoxHelper(t,0xffff00),s=i.material;return i.material=this.material,i.transparent=!0,i.renderOrder=1e5,s.dispose(),s=null,i}getBoxFromArray(e){let t=1/0,i=1/0,s=1/0,a=-1/0,r=-1/0,n=-1/0,o=0;for(;o<e.length;){let l=e[o];l.computeBoundingBox();let h=l.boundingBox;t=Math.min(t,h.min.x),i=Math.min(i,h.min.y),s=Math.min(s,h.min.z),a=Math.max(a,h.max.x),r=Math.max(r,h.max.y),n=Math.max(n,h.max.z),o++}var l=new v.Vector3(t,i,s),h=new v.Vector3(a,r,n),d=new v.Box3(l,h);d.getSize(O);let{x:u,y:c,z:p}=O,m=new v.BoxGeometry(u,c,p),f=new v.Matrix4().setPosition(O.addVectors(d.min,d.max).multiplyScalar(.5));return m.applyMatrix4(f),m}getMesh(e){let t=e;e.attributes&&(t=new v.Mesh(e));var i=new v.BoxHelper(t);i.geometry.computeBoundingBox();let s=i.geometry.boundingBox;s.getSize(O);let{x:a,y:r,z:n}=O,o=new v.BoxGeometry(a,r,n),l=new v.Matrix4().setPosition(O.addVectors(s.min,s.max).multiplyScalar(.5));return o.applyMatrix4(l),new v.Mesh(o,R)}getMeshFromObjects(e){let t=new v.Box3;t.expandByObject(e),t.getSize(O);let{x:i,y:s,z:a}=O,r=new v.BoxGeometry(i,s,a);O.set(0,(t.min.y+t.max.y)*.5,0);let n=new v.Matrix4().setPosition(O);return r.applyMatrix4(n),new v.Mesh(r,R)}destroy(e){e.parent&&e.parent.remove(e),e.geometry.dispose(),e=null}};var k=e.i(62221);let z="LEFT",L="RIGHT",U="BOTTOM";class N extends S.Object3D{constructor(e,t,i,s){super(),this.options=s,this.originalScale=this.options.scale,this.geometry=e,this.mesh=new k.default(this.geometry,t,{occlusionMaterial:t.occlusionMaterial}),this._alpha=this.mesh.userData._alpha=1,this.mesh.userData.rendermodes={CENTER:!0,LEFT:!1,TOP:!1,BOTTOM:!1,BILLBOARD:!1,FIXED_SIZE:!1,FONT_SIZE:10,STICK_UNDER:!1},this.add(this.mesh),this.text=i,M.DEBUG_BOX&&(this.box=I.getBox(this.mesh),w.default.add(this.box)),this.update(),this.mesh.onBeforeRender=()=>{let e=!0;this.mesh.material.uniforms.alpha.value!=this._alpha&&(this.mesh.material.uniforms.alpha.value=this._alpha,e=!0),this.mesh.material.uniformsNeedUpdate=e}}setAnchor(e,t=!0){null==this.mesh.userData.rendermodes[e]&&console.warn("null font render mode ? "),this.mesh.userData.rendermodes[e]=t,this.update()}setWidth(e){this.geometry._opt.width=e}setFontSize(e){this.mesh.userData.rendermodes.FONT_SIZE=e}updateStyle(e={}){e.color&&!this.arrayIsEqual(this.color,e.color)&&(this.color=e.color),e.scale&&this.geometry._opt.scale!=e.scale&&(this.geometry._opt.scale=e.scale,this.options.scale=e.scale),e.width&&this.geometry.layout.width!=e.width&&(this.options.width=e.width,this.geometry._opt.width=e.width),e.align&&this.geometry._opt.align!=e.align&&(this.options.align=e.align,this.geometry._opt.align=e.align),e.lineHeight&&this.geometry._opt.lineHeight!=e.lineHeight&&(this.options.lineHeight=e.lineHeight,this.geometry._opt.lineHeight=e.lineHeight),this.update(this.text)}update(e={}){var t=e.text;if(null==this.mesh)return;null==t&&(t=this.text);let i=""!=t,s=this.getTransformedText(t,e.textTransform);if(this.mesh.geometry.update(i?s:"Add text..."),this.mesh.userData._alpha=i?this.alpha:.5,this.mesh.userData.rendermodes.CENTER&&this.mesh.geometry.center(),this.mesh.userData.rendermodes.LEFT&&this.stickto(z),("top"==e.verticalalign||!0==this.mesh.userData.rendermodes.TOP)&&this.stickto("TOP"),this.mesh.userData.rendermodes.RIGHT&&this.stickto(L),("bottom"==e.verticalalign||this.mesh.userData.rendermodes.BOTTOM)&&this.stickto(U),!1!=this.mesh.userData.rendermodes.STICK_UNDER){let e=this.mesh.userData.rendermodes.STICK_UNDER;e.geometry.computeBoundingBox(),e.geometry.boundingBox;let t=e.geometry.boundingBox.max.y-e.geometry.boundingBox.min.y;this.position.y=e.position.y-t}this.text=t,this.updateDebug()}resize(){}stickto(e="TOP"){this.mesh.geometry.computeBoundingBox(),"TOP"==e&&this.mesh.geometry.translate(0,this.mesh.geometry.boundingBox.min.y,0),e==U&&this.mesh.geometry.translate(0,-this.mesh.geometry.boundingBox.min.y,0),e==z&&this.mesh.geometry.translate(-this.mesh.geometry.boundingBox.min.x,0,0),e==L&&this.mesh.geometry.translate(this.mesh.geometry.boundingBox.min.x,0,0)}updateDebug(){M.DEBUG_BOX&&this.box.update()}show(){return new Promise((e,t)=>{e()})}hide(){return new Promise((e,t)=>{e()})}getLastCharacter(){let e=this.getWhitespace(),t=this.isLastSpace(this.text)?e:0,i=this.getLastLetterBounds();return{x:i.max.x+t,y:i.min.y+(i.max.y-i.min.y)*.5}}dispose=()=>new Promise((e,t)=>{try{M.DEBUG_BOX&&I.destroy(this.box),this.mesh.destroy?.(),this.mesh.geometry.dispose(),this.mesh.geometry=null,this.mesh=null}catch(e){}e()});get lineHeight(){return this.options.lineHeight}set lineHeight(e){}get truescale(){return this.options.scale*M.GLOBAL_TEXT_SCALE}set truescale(e){}get color(){return this.geometry._opt.color}set color(e){this.geometry._opt.color=e}set alpha(e){this._alpha=e}get alpha(){return this._alpha}glitch(e=null){null!=e&&(this.text=e),this._upGlitch=!0,this._originGlitchText=this.text,this._glitchCountLimit=this.text.length,this._whiteSpaceIndexes=this.getWhiteSpaceIndexes(this.text),this._glitchCount=0,this._backThrottle=0,this.renderGlitch()}renderGlitch(){if(this._upGlitch){let e=Math.min(this._glitchCount,this._originGlitchText.length),t=this.randomString(e);this.update(this.replaceWhiteSpaceIndexes(this._whiteSpaceIndexes,t)),this._glitchCount++,this._glitchCount>e+2&&(this._glitchCount=0,this._upGlitch=!1),this.glitchTimer=E.default.delayedCall(.015,this.renderGlitch.bind(this))}else if(this._glitchCount<this._originGlitchText.length+1){let e=this._glitchCount,t=this.randomString(this._originGlitchText.length),i=this._originGlitchText.slice(0,e);i+=t.slice(e,t.length),this.update(this.replaceWhiteSpaceIndexes(this._whiteSpaceIndexes,i)),this.glitchTimer=E.default.delayedCall(.015,this.renderGlitch.bind(this)),this._glitchCount++}else this.update(this._originGlitchText)}replaceWhiteSpaceIndexes(e,t){let i=t,s=0,a=-1;for(;s<e.length;)(a=e[s])<i.length&&(i=function(e,t,i){var s=e.split("");return s[t]=" ",s.join("")}(i,a,0)),s++;return i}replaceStringAt(e,t,i){return e.substring(0,t)+i+e.substring(t+1)}getWhiteSpaceIndexes(e){let t=0,i=[];for(;(t=e.indexOf(" ",t+1))>0;)i.push(t);return i}randomString(e){let t="",i=0,s=Math.ceil(Math.max(e,1)/13);for(;i<s;)t+=Math.random().toString(36).slice(2,15),i++;return t.slice(0,e).toUpperCase()}arrayIsEqual=(e,t)=>{for(var i=e.length;i--;)if(e[i]!==t[i])return!1;return!0};getTransformedText(e,t){return e?"uppercase"===t?e.toUpperCase():"lowercase"===t?e.toLowerCase():"capitalize"===t?e.replace(/\b\w/g,e=>e.toUpperCase()):"togglecase"===t?e.split("").map(e=>e.toUpperCase()==e?e.toLowerCase():e.toUpperCase()).join(""):e:e}}var B=v;let F=`


varying vec2 vUv;

varying vec3 vColor;

#ifdef INSTANCED

	attribute vec3 icolor;

	attribute vec3 offset;

	attribute vec3 scale;

	attribute vec4 font_uv;
	attribute vec3 char_offset;
	attribute vec3 char_scale;

	attribute vec4 rotation;
	
	attribute float aOpacity;

	varying float vOpacity;

#else

	attribute vec3 color;

#endif

vec3 applyQuat( vec4 q, vec3 v ){

    return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
}

vec3 getPositionWithOptions( vec3 p, vec3 s, vec4 r, vec3 o){

    #ifndef INSTANCE

       return p;

    #endif

    vec4 quat = r;

    vec3 pos = p;


    return applyQuat ( quat, ( pos * s )) + o;

}




#include <fog_pars_vertex>

vec3 billboard(vec3 v, mat4 view, vec3 center, float size, vec3 off) {

    
    vec3 lookat = cameraPosition + (vec3(view[0][2], view[1][2], view[2][2])) * 1500.0;

    vec3 look = normalize(lookat - center);
    // vec3 look = normalize(cameraPosition - center);
    vec3 cameraUp = vec3(view[0][1], view[1][1], view[2][1]);
    vec3 billboardRight = cross(cameraUp, look);
    vec3 billboardUp = cross(look, billboardRight);
    vec3 pos = off + billboardRight * v.x * size + billboardUp * v.y * size;
    return pos;
}


// void main() {

//     vOpacity = opacity;

//     vUv = ( uv * atlas.xy) + atlas.zw;

//     vec3 finalP = billboard( vec3(  position.xy, 0.0) , viewMatrix, offset.xyz , 0.75, offset.xyz);

//     close = smoothstep(2.0, 5.5, distance( cameraPosition.xyz , ( modelMatrix * vec4(finalP, 1.0) ).xyz  ));

// 	gl_Position = projectionMatrix * modelViewMatrix * vec4( finalP , 1.0 );
// }


#ifdef DEPTH

	varying vec2 vHighPrecisionZW;

#endif

void main() {

	vUv = uv;



	vec3 transformed = position.xyz;

	#ifdef INSTANCED 

		vColor = icolor;
	
		vOpacity = aOpacity;	

		#ifdef BILLBOARD

	    	transformed = billboard( vec3(  position.xy  * char_scale.xy + char_offset.xy , 0.0) , viewMatrix, offset.xyz , scale.x, offset.xyz);

		#else

			transformed =  applyQuat ( rotation, ( (position.xyz * char_scale * scale.x + char_offset * scale.x ))) + offset ;

		#endif
		// transformed =   applyQuat ( rotation, ( (position.xyz  * char_scale + char_offset ))) + offset;

		vUv.y = 1.0 - vUv.y;

		vUv   = font_uv.xy + font_uv.zw * vUv;

		vUv.y = 1.0 - vUv.y;

	#else

		vColor = color;

	#endif

    vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

   

	#ifndef DEPTH

	 	#include <worldpos_vertex>

		#include <fog_vertex>

	#endif

	gl_Position = projectionMatrix * mvPosition;

	#ifdef DEPTH
	
		vHighPrecisionZW = gl_Position.zw;

	#endif

}`,V=`
#include <common>
#include <packing>

uniform float alpha;

uniform sampler2D map;

varying vec2 vUv;

varying vec3 vColor;

varying float vOpacity;




#ifdef DEPTH

	varying vec2 vHighPrecisionZW;

#else

	#include <fog_pars_fragment>

#endif

const vec2 msdfunit = vec2( msdfUnit_X, msdfUnit_Y );


float screenPxRange() {
    vec2 unitRange = msdfunit;
    vec2 screenTexSize = vec2(1.0)/fwidth(vUv);
    return max(0.5*dot(unitRange, screenTexSize), 1.0);
}
	
float median(float r, float g, float b) {
    return max(min(r, g), min(max(r, g), b));
}

void main() {


	//gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
	//return;
	vec3 map = texture2D(map, vUv).rgb;

    float sd = median(map.r, map.g, map.b);

	float screenPxDistance = screenPxRange()*(sd - 0.5);
    float fAlpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);

	

	// #else

	// 	float fAlpha = clamp(sigDist/fwidth(sigDist) + 0.5, 0.0, 1.0);

	// #endif

	if (fAlpha < alphaTest) discard;

	#ifdef INSTANCED 

		fAlpha *= vOpacity;


	#else	

		fAlpha *= alpha;


	#endif

	vec4 final     =  vec4(vColor, fAlpha);

	gl_FragColor = final;

	// deal with floating point artefact on render targets with float type

	gl_FragColor.rgb = min(vec3(1.0), gl_FragColor.rgb);

	#ifdef OCCLUSION 

		gl_FragColor.rgb = vec3(0.0);
		
	#else

		#ifdef DEPTH

		   float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

			gl_FragColor = packDepthToRGBA( fragCoordZ );

		#else

			#include <colorspace_fragment>

			#include <fog_fragment>

		#endif

		

	#endif
	

}


// #include <common>
// #include <packing>

// varying vec2 vHighPrecisionZW;

// void main() {

//     float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

//     #if (DEPTH_PACKING == 3200)

//     	gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), 1.0 );

//     #elif DEPTH_PACKING == 3201

//     	gl_FragColor = packDepthToRGBA( fragCoordZ );

//     #endif
// }
`,H={alpha:1};class W extends B.ShaderMaterial{constructor(e={}){let t=Object.assign({},H),i={name:"MSDFMaterial",uniforms:{alpha:{value:(t=Object.assign(t,e)).alpha},map:{value:t.map}},vertexShader:F,fragmentShader:V,side:B.DoubleSide,extensions:{derivatives:!0},defines:{msdfUnit_X:6/t.map.image.width,msdfUnit_Y:6/t.map.image.height,alphaTest:.001,GLOBAL_TEXT_SCALE:M.GLOBAL_TEXT_SCALE},transparent:!0,fog:!0};1==M.DPI&&(i.defines.DPI_1=1),!0==e.instanced&&(i.defines.INSTANCED=""),e.billboard&&(i.defines.BILLBOARD=""),i.uniforms=Object.assign(i.uniforms,B.UniformsLib.fog),super(i),this.opts=i,this.occlusionMaterial=new B.ShaderMaterial(i)}set alpha(e){this.uniforms.alpha.value=e}get alpha(){return this.uniforms.alpha.value}}var G=e.i(47465);let Y=structuredClone(e.i(5814).Assets.fonts);var X=e.i(55815),j=e.i(41671);let q={attributes:{font_uv:{name:"font_uv",array:[],length:4,defaultValue:[0,0,0,0]},char_offset:{name:"char_offset",array:[],length:3,defaultValue:[0,0,0]},char_scale:{name:"char_scale",array:[],length:3,defaultValue:[1,1,1]}}};class Q extends X.default{constructor(e){var t=new v.PlaneGeometry(2,2);t.translate(0,0,0),t.scale(1,1,1),t.deleteAttribute("normal"),super(new j.default(t,{scale:!0,opacity:!0,color:!0,rotation:!e.instanceBillBoard,boundingSphere:t.boundingSphere,transparencySorting:!0,name:"font_instance_geometry",plugins:[q]}),e.material,{visibleOnOcclusion:!1,visibleOnMirror:!1,type:"FONT_INSTANCED"})}}var J=e.r(11366);class Z{constructor(e){"string"==typeof e&&(e={text:e}),this.uvs=[],this.sizes=[],this._opt=Object.assign({},e),e&&this.update(e)}update(e){if("string"==typeof e&&(e={text:e}),!(e=Object.assign({},this._opt,e)).font)throw TypeError("must specify a { font } in options");let t=e.align;this.layout=new c(e),e.align=t;var i=!0!==e.flipY,s=e.font,a=s.common.scaleW,r=s.common.scaleH,n=this.layout.glyphs.filter(function(e){var t=e.data;return t.width*t.height>0});this.visibleGlyphs=n,this.sizes=J.sizes(n,e.global_text_scale,e.align,!0),this.uvs=J.separateuvs(n,a,r,i)}}var K=e.i(46309);class ${constructor(e,t){this.sphere=new v.Sphere,this.args=t,this.mesh=e,this.name="instance_font_wrapper",this.wrappers=[],this._opacity=1,this._position=new v.Vector3,this._visible=!0,this._scale=1,this._size={center:new v.Vector3,x:{min:0,max:0},y:{min:0,max:0}},this.frame=(0,K.getFrame)(),this.frustumTested=!1,this.update(t)}update(e){if(null==(e="string"==typeof e?Object.assign({},this.args,{text:e}):Object.assign({},this.args)).text)return;let t=new Z(e);this.data=t,this.dispose();let i=0,s=1/0,a=-1/0,r=1/0,n=-1/0;for(;i<this.data.sizes.length;){let t=this.data.sizes[i],o=this.data.uvs[i],l=this.mesh.add({customFrustumTest:this.customFrustumTest.bind(this)});l.font_uv=o,l.char_offset=[t.offset.x,t.offset.y,0],l.char_scale=[t.size.x,t.size.y,0],l.color=e.color,l.scale=e.scale,this.wrappers.push(l),s=Math.min(s,t.offset.x-t.size.x),a=Math.max(a,t.offset.x+t.size.x),r=Math.min(r,t.offset.y-t.size.y),n=Math.max(n,t.offset.y+t.size.y),i++}let o=new v.Vector3((s+a)/2,(r+n)/2,0);this.size={center:o,x:{min:s,max:a},y:{min:r,max:n},width:a-s,height:n-r}}customFrustumTest(e){if(this.frame!=(0,K.getFrame)())try{this.source?(this.sphere.radius=Math.max(this.size.width,this.size.height)*Math.max(this.source.scale.x,this.source.scale.y,this.source.scale.z),this.sphere.center.copy(this.source.position)):(this.sphere.radius=Math.max(this.size.width,this.size.height),this.sphere.center.copy(this.position)),this.frustumTested=e.intersectsSphere(this.sphere),this.frame=(0,K.getFrame)()}catch(e){}return this.frustumTested}updateStyle(e={}){}set position(e){this._position.copy(e);let t=0;for(;t<this.wrappers.length;)this.wrappers[t].position=e,t++}get position(){return this._position}attachTo(e){this.source=e;let t=0;for(;t<this.wrappers.length;)this.wrappers[t].attachTo(e),t++}set opacity(e){this._opacity=e;let t=0;for(;t<this.wrappers.length;)this.wrappers[t].opacity=e,t++}get opacity(){return this._opacity}set alpha(e){this.opacity=e}get alpha(){return this.opacity}set scale(e){this._scale=e;let t=0;for(;t<this.wrappers.length;)this.wrappers[t].scale=e,t++}get scale(){return this._scale}set color(e){let t=0;for(;t<this.wrappers.length;)this.wrappers[t].color.r=e[0],this.wrappers[t].color.g=e[1],this.wrappers[t].color.b=e[2],t++}set visible(e){this._visible=e;let t=0;for(;t<this.wrappers.length;)this.wrappers[t].visible=e,t++}get visible(){return this._visible}dispose(){let e=0;for(;e<this.wrappers.length;)this.mesh.remove(this.wrappers[e]),e++;this.wrappers=[]}get size(){return this._size}set size(e){this._size=e}}var ee={text:"DEFAULT",color:[1,1,1],align:"center",verticalalign:"center",font:"aeonik-bold",scale:{x:1,y:1,z:1},light:!1,width:500,screenSized:!1,instanced:!1,instancedBillBoard:!0,global_text_scale:M.GLOBAL_TEXT_SCALE};let et="_instanced",ei="_billboard",es=new Map,ea=new Map,er=new class{constructor(){this.instancedFontContainer=new v.Object3D,this.instancedFontContainer.matrixWorldAutoUpdate=!1,this.instances=[],this.instancedFonts=[],this.promises={},this.instancedMeshes=[],w.default.add(this.instancedFontContainer)}async loadFont(e,t=!1,i=!1){var s=e;if(!0==t&&(s+=et,i&&(s+=ei)),null!=this.promises[s])return this.promises[s];let a=new Promise(a=>{let r=Y[e];var n=[];n.push(G.Subsystems.textures.loadTexture(r.tex)),n.push((0,G.loadJson)(r.json)),Promise.all(n).then(e=>{let r=e[0];r.generateMipmaps=!1,r.magFilter=r.minFilter=v.LinearFilter,r.needsUpdate=!0;let n=e[1];(0,M.SET_FONT_DISTANCE_RANGE_FIELD)(n.distanceField.distanceRange),es.set(s,{material:new W({map:r,instanced:t,billboard:i}),font:n}),a()})});return this.promises[s]=a,a}async get(e){var t=Object.assign(Object.assign({},ee),e);let i=Object.assign({},t);if(!0==i.instanced){var s=i.font+et;i.instancedBillBoard&&(s+=ei),null==es.get(s)&&await this.loadFont(i.font,i.instanced,i.instancedBillBoard);var a=es.get(s);if(i.font=a.font,null==ea.get(s)){let e=new Q(a);ea.set(s,e),this.instancedFontContainer.add(e),this.instancedMeshes.push(e)}let e=new $(ea.get(s),i);return this.instances.push(e),e}{null==es.get(i.font)&&await this.loadFont(i.font,i.instanced),i.font=es.get(i.font).font;let s=new b(i),a=t.font,r=es.get(a).material;r.uniforms=es.get(a).material.uniforms;let n=new N(s,r,this.getTransformedText(e.text,e.textTransform),t);return this.instances.push(n),n}}createMultiText(e){var t=Object.assign({},e);let i=Object.assign({},t);null==datas.get(i.font)&&this.loadFont(i.font),i.font=datas.get(i.font).font;let s=t.font,a=datas.get(s).material;return a.uniforms=datas.get(s).material.uniforms,new MultiTextWrapper(a,i)}getTransformedText(e,t){return e?"uppercase"===t?e.toUpperCase():"lowercase"===t?e.toLowerCase():"capitalize"===t?e.replace(/\b\w/g,e=>e.toUpperCase()):"togglecase"===t?e.split("").map(e=>e.toUpperCase()==e?e.toLowerCase():e.toUpperCase()).join(""):e:e}disposeAll(){let e=0;for(;e<this.instances.length;)this.dispose(this.instances[e]),this.instances[e].parent&&this.instances[e].parent.remove(this.instances[e]),e++;this.instances=[]}dispose(){let e=0;for(;e<this.instancedMeshes.length;)this.instancedMeshes[e].dispose(),this.instancedMeshes[e].geometry.dispose(),this.instancedMeshes[e].geometry=null,this.instancedFontContainer.remove(this.instancedMeshes[e]),e++;this.instancedMeshes=[],ea=new Map}};e.s(["default",0,er],36828)},91175,e=>{"use strict";var t=e.i(93483),i=e.i(36828);let s=new(e.i(24114)).Color;function a(e){return s.set(e),[s.r,s.g,s.b]}class r extends t.Component3D{_font=null;_regenerate=!1;_isInstanced(e){return this.data.instanced}async init(){if(this.data.instanced){let e=this._getFontParams();this._font=await i.default.get(e),this._isInstanced(this._font)?this._font.attachTo(this):(this.add(this._font),this._font.name="fontmesh"),this._update3D()}else this._regenerate=!0,await this._update3D()}async _createFont(){let e=this._getFontParams(),t=await i.default.get(e);this._font&&this._disposeFont(),this._font=t,this._isInstanced(this._font)?this._font.attachTo(this):(this.add(this._font),this._font.name="fontmesh")}_disposeFont(){this._font&&(this._isInstanced(this._font)||this.remove(this._font),this._font.dispose(),this._font=null)}update(e={}){this._font.update(e)}_getFontParams(){return{opacity:this.data.opacity?this.data.opacity:1,font:this.data.font,text:this.data.text,width:this.data.width,align:this.data.align,lineHeight:this.data.lineHeight,textTransform:this.data.textTransform,scale:{x:1,y:1,z:1},color:a(this.data.textColor),instanced:!!this.data.instanced}}onDataChange(e){e.prev.font!==this.data.font&&(this._regenerate=!0),this._update3D(e)}_isUpdating=!1;async _update3D(e){let t=e?.isProgress;if(this._isInstanced(this._font))this._font.opacity=this.data.opacity,this._font.color=a(this.data.textColor);else{if(this._isUpdating)return;this._regenerate&&!t&&(this._isUpdating=!0,this._regenerate=!1,await this._createFont(),this._isUpdating=!1),e?.prev.opacity!==this.data.opacity&&(this._font.alpha=this.data.opacity),e?.prev.textColor!==this.data.textColor&&(this._font.color=a(this.data.textColor)),(e?.prev.width!==this.data.width||e?.prev.align!==this.data.align||e?.prev.lineHeight!==this.data.lineHeight)&&this._font.updateStyle({width:this.data.width,align:this.data.align,lineHeight:this.data.lineHeight}),(e?.prev.textTransform!==this.data.textTransform||e?.prev.text!==this.data.text)&&this.update({text:this.data.text,textTransform:this.data.textTransform})}}getCollisionMesh(){return this._font.mesh}dispose(){this._disposeFont(),super.dispose()}}e.s(["TextComponent",()=>r])},39374,e=>e.a(async(t,i)=>{try{var s=e.i(93483),a=e.i(67217),r=e.i(24114),n=e.i(35259),o=e.i(48866),l=e.i(83756),h=e.i(26349),d=e.i(37176),u=e.i(46845),c=e.i(51521),p=e.i(40838),m=t([d]);[d]=m.then?(await m)():m;let f=new r.Vector3,v=new r.Quaternion,g=new r.Vector3,_=new r.Vector3,y=new r.Vector3,x="INTERACT",A="INTERACT_ENTER",b="INTERACT_EXIT",S="FULLSCREEN_OPEN",M="FULLSCREEN_CLOSE",w=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]);class E extends s.Component3D{#n=null;_video=null;_border=null;_posAudio=null;_videoLoaded=!1;_videoLoading=!1;_videoLoadPromise=null;_cleanup=null;_interaction=null;_isShowing=!1;_animating=!1;_tempMesh=null;_overlayFog=null;_starField=null;_starTrails=null;_starFieldVelocities=null;_starFieldPrevPositions=null;_keyHandler=null;_inputBlocker=null;_mouseBlocker=null;_inRange=!1;_infoVisible=!1;_wasPlaying=!1;constructor(e){super(e),this.#n=e.videoFactory}async init(){await this._initPreview(),a.IS_EDIT_MODE&&await this._loadVideoLazy(),this.data.actionKey&&(await this._createInteraction(),this._setupKeyHandler()),a.IS_EDIT_MODE||(this._cleanup=this.space.use({onFrame:()=>{this.data.actionKey&&(this._updateStarField(),this._updateInfoCard()),this._onFrame()}}))}_prevData={url:null,preview:null};async _initPreview(){this._disposeVideo(),this._prevData.url=this.data.url,this._prevData.preview=this.data.preview,this._video=await this.#n.getPreviewOnly(this,this.data);let e=this._video.scaleRatio;this._border=d.default.get({component:this,borderOpts:{borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderColor:this.data.borderColor,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:e}}),this.space.add(this._border.getCollisionMesh()),(0,h.LEGACY_fixScale)(this,e),this.add(this._video),this._updateBorder(),this._video.opacity=this.data.opacity}async _loadVideoLazy(){if(!this._videoLoaded)return this._videoLoadPromise||(this._videoLoading=!0,this._videoLoadPromise=(async()=>{try{let e=await this.#n.loadVideo(this._video,this.data.url);if(!e){this._videoLoading=!1;return}this._videoLoaded=!0,this.container._audioManager.addAudioSource(this,e),a.USER_INTERACTED.then(()=>{null!=this._videoEl&&(this._posAudio=new l.PositionalAudio,this.add(this._posAudio),this._posAudio.setSource(this._videoEl),this._updateAudioType())}),this._update3D()}catch(e){console.error("Failed to lazy-load video:",e)}finally{this._videoLoading=!1,this._videoLoadPromise=null}})()),this._videoLoadPromise}_onFrame(){if(!this._video||this._isShowing)return;o.default.current.getWorldPosition(f),this.getWorldPosition(y);let e=f.distanceTo(y),t=this.data.loadDistance??20;if(e<=t)if(this._videoLoaded||this._videoLoading){if(this._videoLoaded){o.default.current.getWorldDirection(g),_.copy(y).sub(f).normalize();let e=g.dot(_);e>.85&&!this.isPlaying?this._video.play():e<=.85&&this.isPlaying&&!this._isShowing&&this._video.pause()}}else this._loadVideoLazy();else this._videoLoaded&&this.isPlaying&&!this._isShowing&&this._video.pause()}async _createInteraction(){let e={E:"KeyE",F:"KeyF",G:"KeyG",I:"KeyI"}[this.data.actionKey]||"KeyE";this._interaction=await this.space.components.create({type:"interaction",position:this.data.position,distance:this.data.focusDistance??9,atlas:`keyboard_${this.data.actionKey.toLowerCase()}`,key:e,billboard:!0}),this._interaction.scale&&this._interaction.scale.set(0,0,0),this._interaction.onInteraction?.(()=>{this._isLookedAt()&&(this.emit(x),this._animating||this._isShowing?this._isShowing&&!this._animating&&this._closeFullscreen():this._openFullscreen())}),this._interaction.onInteractEnter?.(()=>{this._inRange=!0,this.emit(A)}),this._interaction.onInteractExit?.(()=>{this._inRange=!1,this.emit(b),this._infoVisible&&(this._hideInfoCard(),this._infoVisible=!1)})}_setupKeyHandler(){this._keyHandler=e=>{"Escape"===e.code&&this._isShowing&&!this._animating&&this._closeFullscreen()},document.addEventListener("keydown",this._keyHandler)}_isLookedAt(){return o.default.current.getWorldPosition(f),o.default.current.getWorldDirection(g),this._video.getWorldPosition(_),_.sub(f).normalize(),g.dot(_)>.98}get _overlayId(){return`video-${this.data.id??this.uuid}`}_showInfoCard(){let e=this.data,t=e.infoBgColor??"#091117",i=e.infoTextColor??"#ffffff",s=e.infoOpacity??75;u.default.setContent(this._overlayId,`
			<div style="position:fixed;right:15px;bottom:69px;padding:11px 22px 11px 11px;background:${t}${s>99?"":s<10?"0"+s:""+s};color:${i};border-radius:12px;display:flex;align-items:center;gap:18px;pointer-events:auto;">
				${e.actionKey?`<div style="font-size:22pt;font-weight:900;border:2px solid currentcolor;border-radius:9px;width:50px;aspect-ratio:1/1;display:flex;justify-content:center;align-items:center;">${e.actionKey}</div>`:""}
				<div style="display:flex;flex-direction:column;gap:6px;min-width:118px;">
					${e.title?`<h2 style="margin:0;font-size:14pt;">${e.title}</h2>`:""}
					${e.artist?`<span style="font-size:11pt;opacity:0.7;">${e.artist}</span>`:""}
					${e.description?`<span style="font-size:11pt;">${e.description}</span>`:""}
				</div>
			</div>
		`)}_hideInfoCard(){u.default.removeLayer(this._overlayId)}_updateInfoCard(){if(this._isShowing)return;let e=this._inRange&&this._isLookedAt();e&&!this._infoVisible?(this._showInfoCard(),this._infoVisible=!0):!e&&this._infoVisible&&(this._hideInfoCard(),this._infoVisible=!1)}_disableControls(){document.exitPointerLock(),c.default.requestPointerLockOnClick=!1,this._inputBlocker=e=>{w.has(e.code)&&(e.stopImmediatePropagation(),e.preventDefault())},document.addEventListener("keydown",this._inputBlocker,!0),document.addEventListener("keyup",this._inputBlocker,!0),this._mouseBlocker=e=>{e.stopImmediatePropagation()},a.CANVAS?.addEventListener("mousemove",this._mouseBlocker,!0),a.CANVAS?.addEventListener("mousedown",this._mouseBlocker,!0)}_enableControls(){this._inputBlocker&&(document.removeEventListener("keydown",this._inputBlocker,!0),document.removeEventListener("keyup",this._inputBlocker,!0),this._inputBlocker=null),this._mouseBlocker&&(a.CANVAS?.removeEventListener("mousemove",this._mouseBlocker,!0),a.CANVAS?.removeEventListener("mousedown",this._mouseBlocker,!0),this._mouseBlocker=null),c.default.requestPointerLockOnClick=!0,setTimeout(()=>{a.CANVAS?.requestPointerLock?.()},100)}async _openFullscreen(){if(this._animating=!0,this._isShowing=!0,this._disableControls(),this._hideInfoCard(),this.emit(S),this._videoLoaded||await this._loadVideoLazy(),!this._videoLoaded){this._animating=!1,this._isShowing=!1,this._enableControls();return}this.isPlaying||this._video.play();let e=this._video.mesh.diffuseMaterials?.material?.map??this._video.mesh.material?.map;this._video.scaleRatio;let t=new r.Vector3;this._video.getWorldPosition(t);let i=new r.Quaternion;this._video.getWorldQuaternion(i);let s=new r.Vector3;this._video.getWorldScale(s),this._video.visible=!1;let a=new r.PlaneGeometry(1,1),l=new r.MeshBasicMaterial({map:e,transparent:!0,side:r.DoubleSide,depthWrite:!1,depthTest:!1});this._tempMesh=new r.Mesh(a,l),this._tempMesh.renderOrder=102,this._tempMesh.position.copy(t),this._tempMesh.quaternion.copy(i),this._tempMesh.scale.copy(s),p.default.add(this._tempMesh);let h=new r.SphereGeometry(50,32,32),d=new r.MeshBasicMaterial({color:0,transparent:!0,opacity:.01,side:r.BackSide,depthWrite:!1,depthTest:!1});this._overlayFog=new r.Mesh(h,d),o.default.current.getWorldPosition(f),this._overlayFog.position.copy(f),this._overlayFog.renderOrder=100,p.default.add(this._overlayFog),o.default.current.getWorldPosition(f),o.default.current.getWorldQuaternion(v);let u=s.y,c=s.x,m=this.data.focusDistance??9,g=o.default.current;if(g instanceof r.PerspectiveCamera){let e=r.MathUtils.degToRad(g.fov),t=Math.tan(e/2),i=c/(1.8*t*g.aspect);m=Math.max(u/(1.2*t),i)}let _=new r.Vector3(0,0,-m).applyQuaternion(v).add(f),y=new r.Object3D;y.position.copy(_),y.lookAt(f);let x=new r.Quaternion().setFromEuler(y.rotation);0>this._tempMesh.quaternion.dot(x)&&(x.x*=-1,x.y*=-1,x.z*=-1,x.w*=-1),this._addStarField(_),n.default.to(this._tempMesh.position,{x:_.x,y:_.y,z:_.z,duration:1,ease:"power2.inOut"}),n.default.to(this._tempMesh.quaternion,{x:x.x,y:x.y,z:x.z,w:x.w,duration:1,ease:"power2.inOut"}),n.default.to(this._overlayFog.material,{opacity:.69,duration:1,ease:"power2.inOut",onUpdate:()=>{this._overlayFog.material.needsUpdate=!0},onComplete:()=>{this._animating=!1,this._showFullscreenUI()}})}_closeFullscreen(){this._animating=!0,this._hideFullscreenUI();let e=new r.Vector3;this._video.getWorldPosition(e);let t=new r.Quaternion;this._video.getWorldQuaternion(t),n.default.to(this._tempMesh.position,{x:e.x,y:e.y,z:e.z,duration:1,ease:"power2.inOut"}),n.default.to(this._tempMesh.quaternion,{x:t.x,y:t.y,z:t.z,w:t.w,duration:1,ease:"power2.inOut"}),n.default.to(this._overlayFog.material,{opacity:0,duration:1,ease:"power2.inOut",onUpdate:()=>{this._overlayFog.material.needsUpdate=!0},onComplete:()=>{this._removeStarField(),this._removeOverlayFog(),this._removeTempMesh(),this._video.visible=!0,this._isShowing=!1,this._animating=!1,this._enableControls(),this.emit(M)}})}_removeTempMesh(){this._tempMesh&&(p.default.remove(this._tempMesh),this._tempMesh.geometry.dispose(),this._tempMesh.material.dispose(),this._tempMesh=null)}_addStarField(e){let t=new r.BufferGeometry,i=new Float32Array(600),s=[];for(let t=0;t<600;t+=3){let a=20*Math.random(),n=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1);i[t]=e.x+a*Math.sin(o)*Math.cos(n),i[t+1]=e.y+a*Math.sin(o)*Math.sin(n),i[t+2]=e.z+a*Math.cos(o);let l=.005+.01*Math.random(),h=new r.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();s.push({x:h.x*l,y:h.y*l,z:h.z*l,centerX:e.x,centerY:e.y,centerZ:e.z,bounds:20})}t.setAttribute("position",new r.BufferAttribute(i,3)),this._starField=new r.Points(t,new r.PointsMaterial({color:0xffffff,size:.02,transparent:!0,opacity:.6,depthWrite:!1,depthTest:!1})),this._starField.renderOrder=101,this._starFieldVelocities=s,this._starFieldPrevPositions=new Float32Array(i),p.default.add(this._starField);let a=new r.BufferGeometry;a.setAttribute("position",new r.BufferAttribute(new Float32Array(1200),3)),this._starTrails=new r.LineSegments(a,new r.LineBasicMaterial({color:0xffffff,transparent:!0,opacity:.15,depthWrite:!1,depthTest:!1})),this._starTrails.renderOrder=101,p.default.add(this._starTrails)}_updateStarField(){if(!this._starField)return;let e=this._starField.geometry.attributes.position.array,t=this._starTrails.geometry.attributes.position.array;for(let i=0;i<e.length;i+=3){let s=this._starFieldVelocities[i/3];t[2*i]=this._starFieldPrevPositions[i],t[2*i+1]=this._starFieldPrevPositions[i+1],t[2*i+2]=this._starFieldPrevPositions[i+2],e[i]+=s.x,e[i+1]+=s.y,e[i+2]+=s.z,t[2*i+3]=e[i],t[2*i+4]=e[i+1],t[2*i+5]=e[i+2],this._starFieldPrevPositions[i]=e[i],this._starFieldPrevPositions[i+1]=e[i+1],this._starFieldPrevPositions[i+2]=e[i+2];let a=e[i]-s.centerX,r=e[i+1]-s.centerY,n=e[i+2]-s.centerZ;if(Math.sqrt(a*a+r*r+n*n)>s.bounds){let t=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1),r=Math.random()*s.bounds;e[i]=s.centerX+r*Math.sin(a)*Math.cos(t),e[i+1]=s.centerY+r*Math.sin(a)*Math.sin(t),e[i+2]=s.centerZ+r*Math.cos(a),this._starFieldPrevPositions[i]=e[i],this._starFieldPrevPositions[i+1]=e[i+1],this._starFieldPrevPositions[i+2]=e[i+2]}}this._starField.geometry.attributes.position.needsUpdate=!0,this._starTrails.geometry.attributes.position.needsUpdate=!0}_removeStarField(){this._starField&&(p.default.remove(this._starField),this._starField.geometry.dispose(),this._starField.material.dispose(),this._starField=null,this._starFieldVelocities=null,this._starFieldPrevPositions=null),this._starTrails&&(p.default.remove(this._starTrails),this._starTrails.geometry.dispose(),this._starTrails.material.dispose(),this._starTrails=null)}_removeOverlayFog(){this._overlayFog&&(p.default.remove(this._overlayFog),this._overlayFog.geometry.dispose(),this._overlayFog.material.dispose(),this._overlayFog=null)}get _fullscreenId(){return`video-fs-${this.data.id??this.uuid}`}get _popupId(){return`video-popup-${this.data.id??this.uuid}`}_showFullscreenUI(){let e=this.data,t=(e.buttons||[]).filter(e=>e.text&&e.link),i=t.map((e,t)=>`<button data-btn-idx="${t}" style="background:linear-gradient(1deg,#5d5d5d,#919191,#939393);width:168px;height:46px;border-radius:23px;box-shadow:0 8px 32px rgba(0,0,0,0.5);border:1px solid #333;font-size:12pt;font-weight:600;cursor:pointer;pointer-events:auto;transition:transform .2s;"
				onmouseover="this.style.transform='scale(1.08)'" onmouseout="this.style.transform='scale(1)'">${e.text}</button>`).join("");u.default.setContent(this._fullscreenId,`
			<div style="position:fixed;top:0;left:0;width:100%;height:100%;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;">
				<div style="display:flex;justify-content:flex-end;padding:56px 276px;pointer-events:auto;">
					<button id="video-fs-close-${this.uuid}" style="color:white;font-size:20pt;font-weight:600;background:none;border:none;cursor:pointer;">✕</button>
				</div>
				<div style="display:flex;flex-direction:column;align-items:center;padding-bottom:6.9vh;text-shadow:0px 1px 1px rgba(0,0,0,0.09),1px 2px 2px rgba(0,0,0,0.09),2px 4px 4px rgba(0,0,0,0.09),4px 8px 8px rgba(0,0,0,0.09);">
					${e.title?`<h2 style="color:white;font-size:18pt;margin:0 0 4px 0;">${e.title}</h2>`:""}
					${e.artist?`<span style="color:white;font-size:13pt;opacity:0.7;margin-bottom:4px;">${e.artist}</span>`:""}
					${e.description?`<p style="color:white;font-size:13pt;margin:0 0 12px 0;max-width:40vw;text-align:center;">${e.description}</p>`:""}
					${t.length>0?`<div style="display:flex;gap:16px;margin-top:8px;">${i}</div>`:""}
				</div>
			</div>
		`),setTimeout(()=>{let e=document.getElementById(`video-fs-close-${this.uuid}`);e?.addEventListener("click",()=>this._closeFullscreen()),t.forEach((e,t)=>{let i=document.querySelector(`[data-btn-idx="${t}"]`);i?.addEventListener("click",()=>{"redirect"===e.action?window.open(e.link,"_blank"):"popup"===e.action&&this._showPopup(e.link,e.text)})})},50)}_hideFullscreenUI(){u.default.removeLayer(this._fullscreenId),u.default.removeLayer(this._popupId)}_showPopup(e,t){u.default.setContent(this._popupId,`
			<div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:90vw;max-width:1200px;height:80vh;display:flex;flex-direction:column;background:white;border-radius:4px;overflow:hidden;pointer-events:auto;z-index:200;">
				<div style="display:flex;justify-content:space-between;width:100%;padding:.375em;align-items:center;border-bottom:1px dotted #000;">
					<h2 style="margin:0;padding:0 8px;font-size:14pt;">${t}</h2>
					<button id="video-popup-close-${this.uuid}" style="font-weight:1000;border-radius:3px;padding:.125em .375em;border:1px solid black;cursor:pointer;">X</button>
				</div>
				<iframe src="${e}" style="width:100%;height:100%;border:none;"></iframe>
			</div>
		`),setTimeout(()=>{document.getElementById(`video-popup-close-${this.uuid}`)?.addEventListener("click",()=>u.default.removeLayer(this._popupId))},50)}async _initVideo(){this._videoLoaded=!1,this._videoLoading=!1,this._videoLoadPromise=null,await this._initPreview(),a.IS_EDIT_MODE&&await this._loadVideoLazy()}_disposeVideo(){null!=this._video&&(this.container._audioManager.removeAudioSource(this),this._video?.dispose(),this.remove(this._video),this._video=null,this._videoLoaded=!1,this._videoLoading=!1,this._videoLoadPromise=null,this._posAudio?.dispose())}_updateVideo(){if(this.data.url!==this._prevData.url||this.data.preview!==this._prevData.preview)return this._initVideo()}get _videoEl(){return this._video?.videoData?.video}_updateAudioType(){null!=this._posAudio&&(this._posAudio.setAudioType(this.data.audioType),"spatial"===this.data.audioType&&this._posAudio.setVolumeRange(this.data.audioRange))}onDataChange(e){let t=this._updateVideo();return this._update3D(),(e.prev?.displayMode!=this.data.displayMode||e.prev?.curvedAngle!=this.data.curvedAngle)&&this._video?.updateDisplayMode(this.data),t}_updateBorder(){this._border&&this._video&&d.default.updateBorder(this._border,{borderColor:this.data.borderColor,borderSize:this.data.borderSize,borderDepth:this.data.borderDepth,borderOpacity:this.data.borderOpacity,hasBorder:this.data.hasBorder,scaleRatio:this._video.scale.x})}_update3D(){null!=this._video&&(this._videoLoaded&&this._videoEl&&(this.data.autoPlay&&!this.isPlaying?this._video.play():!this.data.autoPlay&&this.isPlaying&&this._video.pause(),this._updateAudioType()),this._video.opacity=this.data.opacity,this._updateBorder())}getCollisionMesh(){return this._border.getCollisionMesh()}_getBBoxImp(e){return e.setFromObject(this.getCollisionMesh())}dispose(){this._cleanup&&(this._cleanup(),this._cleanup=null),this._keyHandler&&(document.removeEventListener("keydown",this._keyHandler),this._keyHandler=null),this._enableControls(),this._interaction&&(this._interaction.destroy?.(),this._interaction=null),this._removeStarField(),this._removeOverlayFog(),this._removeTempMesh(),this._hideInfoCard(),this._hideFullscreenUI(),this._disposeVideo(),this._border?.getCollisionMesh().removeFromParent(),d.default.dispose(this._border)}play(){return this._video?.play()}pause(){return this._wasPlaying=!1,this._video?.pause()}onInteraction(e){return this.on(x,e)}onInteractEnter(e){return this.on(A,e)}onInteractExit(e){return this.on(b,e)}onFullscreenOpen(e){return this.on(S,e)}onFullscreenClose(e){return this.on(M,e)}get isPlaying(){return this._video?._isPlaying}get isVideoLoaded(){return this._videoLoaded}}e.s(["VideoComponent",()=>E]),i()}catch(e){i(e)}},!1),59563,e=>{"use strict";var t=e.i(93483),i=e.i(19352);class s extends t.Component3D{_json;_fullAnims;async init(){this.matrixAutoUpdate=!1,this.matrixWorldAutoUpdate=!1,this.frustumCulled=!1,await this._computeAnimlist()}async _computeAnimlist(){let e=this.data.url,t=this.data.anims??{},s=[e],a=Object.values(t);for(let e=0;e<a.length;e++){let t=a[e];t?.url&&s.push(t.url)}i.default.invalidateJSONCache(s.filter(Boolean));let[r,n,o]=await Promise.all([i.default.loadDefault(),e?i.default.loadPacked(e,t):null,i.default.loadUnpacked(t)]);this._json=n?.json??null;let l={...r.anims,...n?.anims??{},...o.anims??{}};this._fullAnims=l,i.default.setAnimationJSON(l)}async onDataChange(e){e.prev.anims!==this.data.anims&&await this._computeAnimlist()}getAnimInfo(e){return this._fullAnims[e.toUpperCase()]}dispose(){}}e.s(["VRMAnimsComponent",()=>s])},96646,e=>{"use strict";var t=e.i(93483),i=e.i(24114),s=e.i(67217),a=e.i(19972),r=e.i(25206),n=e.i(32845),o=e.i(90587),l=e.i(62221),h=e.i(12110);class d extends l.default{constructor(e,t={}){const l=void 0!==t.textureWidth?t.textureWidth:512,h=void 0!==t.textureHeight?t.textureHeight:512,d=void 0!==t.clipBias?t.clipBias:0,u=void 0!==t.alpha?t.alpha:1,c=void 0!==t.time?t.time:0,p=void 0!==t.waterNormals?t.waterNormals:null,m=void 0!==t.sunDirection?t.sunDirection:new i.Vector3(.70707,.70707,0),f=new i.Color(void 0!==t.sunColor?t.sunColor:0xffffff),v=new i.Color(void 0!==t.waterColor?t.waterColor:8355711),g=void 0!==t.eye?t.eye:new i.Vector3(0,0,0),_=void 0!==t.distortionScale?t.distortionScale:20,y=void 0!==t.side?t.side:i.FrontSide,x=void 0!==t.fog&&t.fog,A=new i.Plane,b=new i.Vector3,S=new i.Vector3,M=new i.Vector3,w=new i.Matrix4,E=new i.Vector3(0,0,-1),T=new i.Vector4,D=new i.Vector3,C=new i.Vector3,P=new i.Vector4,O=new i.Matrix4,R=new i.PerspectiveCamera;R.layers.enableAll(),R.isMirrorCamera=!0;const I=new i.WebGLRenderTarget(l,h,{stencilBuffer:!1});s.FBO_DEBUG&&o.default.attach(I,"water target");const k={uniforms:i.UniformsUtils.merge([i.UniformsLib.fog,i.UniformsLib.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new i.Matrix4},sunColor:{value:new i.Color(8355711)},sunDirection:{value:new i.Vector3(.70707,.70707,0)},eye:{value:new i.Vector3},waterColor:{value:new i.Color(5592405)}}]),vertexShader:`
			uniform mat4 textureMatrix;
			uniform float time;

			varying vec4 mirrorCoord;
			varying vec4 worldPosition;

			#include <common>
			#include <fog_pars_vertex>
			#include <shadowmap_pars_vertex>
			#include <logdepthbuf_pars_vertex>

			void main() {
				mirrorCoord = modelMatrix * vec4( position, 1.0 );
				worldPosition = mirrorCoord.xyzw;
				mirrorCoord = textureMatrix * mirrorCoord;
				vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
				gl_Position = projectionMatrix * mvPosition;

			#include <beginnormal_vertex>
			#include <defaultnormal_vertex>
      #include <begin_vertex>
			#include <logdepthbuf_vertex>
			#include <fog_vertex>
			#include <shadowmap_vertex>
		}`,fragmentShader:`
			uniform sampler2D mirrorSampler;
			uniform float alpha;
			uniform float time;
			uniform float size;
			uniform float distortionScale;
			uniform sampler2D normalSampler;
			uniform vec3 sunColor;
			uniform vec3 sunDirection;
			uniform vec3 eye;
			uniform vec3 waterColor;

			uniform float isScreenShotRendering;
			uniform float isDynamicRendering;

			varying vec4 mirrorCoord;
			varying vec4 worldPosition;

			vec4 when_lt(vec4 x, vec4 y) {
			  return max(sign(y - x), 0.0);
			}

			vec4 SRGBToLinear(vec4 sRGB)
			{
			    vec4 cutoff = when_lt(sRGB, vec4(0.04045));
			    vec4 higher = pow((sRGB + vec4(0.055))/vec4(1.055), vec4(2.4));
			    vec4 lower = sRGB/vec4(12.92);

			    return mix(higher, lower, cutoff);

			}

			vec4 getNoise( vec2 uv ) {
				vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
				vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
				vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
				vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
				vec4 noise = texture2D( normalSampler, uv0 ) +
					texture2D( normalSampler, uv1 ) +
					texture2D( normalSampler, uv2 ) +
					texture2D( normalSampler, uv3 );
				return noise * 0.5 - 1.0;
			}

			void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
				vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
				float direction = max( 0.0, dot( eyeDirection, reflection ) );
				specularColor += pow( direction, shiny ) * sunColor * spec;
				diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
			}

			#include <common>
			#include <packing>
			#include <bsdfs>
			#include <fog_pars_fragment>
			#include <logdepthbuf_pars_fragment>
			#include <lights_pars_begin>
			#include <shadowmap_pars_fragment>
			#include <shadowmask_pars_fragment>

			void main() {

				#include <logdepthbuf_fragment>
				vec4 noise = getNoise( worldPosition.xz * size );
				vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

				vec3 diffuseLight = vec3(0.0);
				vec3 specularLight = vec3(0.0);

				vec3 worldToEye = eye-worldPosition.xyz;
				vec3 eyeDirection = normalize( worldToEye );
				sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

				float distance = length(worldToEye);

				vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
				vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

				float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
				float rf0 = 0.3;
				float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
				vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
				float shadowMask = getShadowMask();
				vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * shadowMask, ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
				vec3 outgoingLight = albedo;
				gl_FragColor = vec4( outgoingLight * mix(0.5, 1.0, shadowMask), alpha );

				#include <tonemapping_fragment>
				


				if( max(isScreenShotRendering, isDynamicRendering) == 1.0 ){

					gl_FragColor = SRGBToLinear(gl_FragColor);
				}

				#include <fog_fragment>

				

				
			}`},z=new i.ShaderMaterial({name:"water_material",fragmentShader:k.fragmentShader,vertexShader:k.vertexShader,uniforms:i.UniformsUtils.clone(k.uniforms),lights:!0,side:y,fog:x,transparent:!0});z.uniforms.isScreenShotRendering=n.default.isScreenShotRendering,z.uniforms.isDynamicRendering=n.default.isDynamicRendering,z.uniforms.mirrorSampler.value=I.texture,z.uniforms.textureMatrix.value=O,z.uniforms.alpha.value=u,z.uniforms.time.value=c,z.uniforms.normalSampler.value=p,z.uniforms.sunColor.value=f,z.uniforms.waterColor.value=v,z.uniforms.sunDirection.value=m,z.uniforms.distortionScale.value=_,z.uniforms.eye.value=g,super(e,z,{visibleOnOcclusion:!1,visibleOnMirror:!1}),this.renderOrder=-0x3b9ac9ff;const L=this;L.material=z,this.renderTarget=I,L.onBeforeRender=function(e,t,i){let s=e.shadowMap.autoUpdate;if(S.setFromMatrixPosition(L.matrixWorld),M.setFromMatrixPosition(i.matrixWorld),w.extractRotation(L.matrixWorld),b.set(0,0,1),b.applyMatrix4(w),D.subVectors(S,M),D.dot(b)>0)return;D.reflect(b).negate(),D.add(S),w.extractRotation(i.matrixWorld),E.set(0,0,-1),E.applyMatrix4(w),E.add(M),C.subVectors(S,E),C.reflect(b).negate(),C.add(S),R.position.copy(D),R.up.set(0,1,0),R.up.applyMatrix4(w),R.up.reflect(b),R.lookAt(C),R.far=i.far,R.updateMatrixWorld(),R.projectionMatrix.copy(i.projectionMatrix),O.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),O.multiply(R.projectionMatrix),O.multiply(R.matrixWorldInverse),A.setFromNormalAndCoplanarPoint(b,S),A.applyMatrix4(R.matrixWorldInverse),T.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let n=R.projectionMatrix;P.x=(Math.sign(T.x)+n.elements[8])/n.elements[0],P.y=(Math.sign(T.y)+n.elements[9])/n.elements[5],P.z=-1,P.w=(1+n.elements[10])/n.elements[14],T.multiplyScalar(2/T.dot(P)),n.elements[2]=T.x,n.elements[6]=T.y,n.elements[10]=T.z+1-d,n.elements[14]=T.w,g.setFromMatrixPosition(i.matrixWorld);let o=e.getRenderTarget(),l=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),u=e.xr.enabled,c=t.matrixWorldAutoUpdate,p=i.matrixWorldAutoUpdate;i.matrixWorldAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,L.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(I),e.state.buffers.depth.setMask(!0),!1===e.autoClear&&e.clear(),a.default.emit(r.EngineEvents.MIRROR,!0),L.visible=!1,e.render(t,R),a.default.emit(r.EngineEvents.MIRROR,!1),L.visible=!0,i.matrixWorldAutoUpdate=p,t.matrixWorldAutoUpdate=c,e.xr.enabled=u,e.shadowMap.autoUpdate=s,o?._index?e.setRenderTarget(o,l,h):e.setRenderTarget(o);let m=i.viewport;void 0!==m&&e.state.viewport(m)}}extraDispose(){}dispose(){super.dispose(),s.FBO_DEBUG&&o.default.detach(this.renderTarget),this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null),(0,h.DisposePipelinesMeshes)(this)}}var u=e.i(5814);class c extends d{constructor(){super(new i.PlaneGeometry(1,1,10,10),{textureWidth:512,textureHeight:512,waterNormals:new i.TextureLoader().load(u.Assets.textures.waterNormals,function(e){e.wrapS=e.wrapT=i.RepeatWrapping}),sunDirection:new i.Vector3,sunColor:0xffffff,waterColor:7695,distortionScale:3.7,fog:!0}),this.receiveShadow=!0,this.isWaterObject=!0;const e=new i.Vector3,t=i.MathUtils.degToRad(88),s=i.MathUtils.degToRad(180);e.setFromSphericalCoords(1,t,s),this.material.uniforms.sunDirection.value.copy(e).normalize(),this.material.uniforms.time=n.default.timer_d2,this.active=!0}set opacity(e){this.material.uniforms.alpha.value=e}get opacity(){return this.material.uniforms.alpha.value}set color(e){this.material.uniforms.waterColor.value.set(e)}get color(){return this.material.uniforms.waterColor.value}}let p=new class{get(e={}){let t=new c;return t.rotation.x=-Math.PI/2,e&&(t.position.copy(e?.position),t.scale.x=e?.scale.x,t.scale.y=e?.scale.z,t.color=e?.color,t.opacity=e?.opacity),t.name="WATER",t}};class m extends t.Component3D{_water=null;async init(){this._water=p.get({...this.data,position:{x:0,y:0,z:0}}),this.add(this._water),this._update3D()}syncWithTransform(e=!1){this._assignXYZ("position",this.position),this._assignXYZ("rotation",this.rotation)}onDataChange(e){this._update3D()}_update3D(){this.position.copy(this.data.position),this._water.scale.x=this.data.scale.x,this._water.scale.y=this.data.scale.z,this._water.opacity=this.data.opacity,this._water.color=this.data.color}getCollisionMesh(){return this._water}dispose(){this.remove(this._water),this._water.dispose()}}e.s(["WaterComponent",()=>m],96646)},95502,e=>{"use strict";var t=e.i(93483);class i extends t.Component3D{_factory=null;_wave=null;_regenerate=!1;constructor(e){super(e),this._factory=e.waveFactory}async init(){this._regenerate=!0,this.update3D()}onDataChange(e){(e.prev.lines!=this.data.lines||e.prev.divisions!=this.data.divisions)&&(this._regenerate=!0),this.update3D(e.isProgress)}update3D(e=!1){let{position:t,rotation:i,...s}=this.data;this._regenerate&&!e&&(this.disposeWaveMesh(),this._regenerate=!1,this._wave=this._factory.get(s),this.add(this._wave)),this.position.copy(this.data.position),this.rotation.set(i.x,i.y,i.z),this.color=s.color,this.radius=s.radius,this.lineWidth=s.linewidth,this.direction=s.direction}get radius(){return this._wave.radius}set radius(e){this._wave.radius=e}get lineWidth(){return this._wave.lineWidth}set lineWidth(e){this._wave.lineWidth=e}get color(){return this._wave.color}set color(e){this._wave.color=e}get direction(){return this._wave.direction}set direction(e){this._wave.direction=e}disposeWaveMesh(){null!=this._wave&&(this.remove(this._wave),this._wave?.dispose(),this._wave=null)}dispose(){this.disposeWaveMesh(),super.dispose()}}e.s(["WaveComponent",()=>i])},68920,e=>e.a(async(t,i)=>{try{e.i(39627),e.i(39399),e.i(56542),e.i(94301),e.i(93483),e.i(45168),e.i(69337),e.i(30808),e.i(29),e.i(54420),e.i(70966),e.i(74640),e.i(20321),e.i(84403),e.i(96099),e.i(12679),e.i(33513),e.i(47367),e.i(20002),e.i(47021),e.i(39758);var s=e.i(16290),a=e.i(38386);e.i(33427),e.i(31664),e.i(81819),e.i(40865),e.i(88060),e.i(59815),e.i(15059),e.i(15764),e.i(95592),e.i(82214),e.i(10155),e.i(79304),e.i(19427),e.i(6154),e.i(92838),e.i(91175);var r=e.i(39374);e.i(59563),e.i(96646),e.i(95502),e.i(73775);var n=t([s,a,r]);[s,a,r]=n.then?(await n)():n,e.s([]),i()}catch(e){i(e)}},!1)]);