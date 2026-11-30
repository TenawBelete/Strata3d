(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,19976,t=>{t.v({js:{basis:"/engine-assets/js/basis/",draco:"/engine-assets/js/draco/"},jsons:{defaultAnims:"/engine-assets/jsons/defaultAnims.json"},textures:{butterfly:"/engine-assets/textures/butterfly.png",cameraIcon:"/engine-assets/textures/cameraIcon.png",cloudsalt:"/engine-assets/textures/clouds.png",clouds2:"/engine-assets/textures/clouds2.png",dust3:"/engine-assets/textures/dust3v2.png",impact:"/engine-assets/textures/impact.png",oceanSuperHd:"/engine-assets/textures/oceanSuperHd.png",waterNormals:"/engine-assets/textures/waterNormals.jpg","art-placeholder":"/engine-assets/textures/art-placeholder.png",noiseDiffuse:"/engine-assets/textures/noise-diffuse.jpg",noiseLighting:"/engine-assets/textures/noise-lighting.jpg",tunnelNormal:"/engine-assets/textures/normal.jpg",tunnelStars:"/engine-assets/textures/stars.jpg",smaaSearch:"/engine-assets/textures/smaa-search.png",smaaArea:"/engine-assets/textures/smaa-area.png"},sprites:{uikeys:"/engine-assets/sprites/uikeys.png",uikeysJSON:"/engine-assets/sprites/uikeysJSON.json",mobileuikeys:"/engine-assets/sprites/uimobilekeys.png",mobileuikeysJSON:"/engine-assets/sprites/uimobilekeys.json"},models:{buttletV2:"/engine-assets/models/buttletV2.glb",speedPlatform3:"/engine-assets/models/speedPlatform3.glb",grassLODs:"/engine-assets/models/grassLODs.glb"},images:{mferAvatarPic:"/engine-assets/images/avatar-pic.png"},vrms:{lod:"/engine-assets/vrms/human-lod.vrm",sunshine:"/engine-assets/vrms/human.vrm"},lutmaps:{hudson:"/engine-assets/lutmaps/hudson.png",hudsonImg:"/engine-assets/lutmaps/hudsonImg.png",kodak:"/engine-assets/lutmaps/kodak.png",kodakImg:"/engine-assets/lutmaps/kodakImg.png",sunset:"/engine-assets/lutmaps/sunset.png",sunsetImg:"/engine-assets/lutmaps/sunsetImg.png"},terrain:{grid:"/engine-assets/terrain/grid-v2.png",gridImg:"/engine-assets/terrain/gridImg-v2.png",wooden:"/engine-assets/terrain/wooden.jpeg",woodenImg:"/engine-assets/terrain/woodenImg-v2.png",rock:"/engine-assets/terrain/rock.jpg",rockImg:"/engine-assets/terrain/rockImg-v2.png",grass:"/engine-assets/terrain/grass.jpg",grassImg:"/engine-assets/terrain/grassImg-v2.png",sand:"/engine-assets/terrain/sand.jpg",sandImg:"/engine-assets/terrain/sandImg-v2.png",snow:"/engine-assets/terrain/snow.jpg",snowImg:"/engine-assets/terrain/snowImg-v2.png",rust:"/engine-assets/terrain/rust.jpg",rustImg:"/engine-assets/terrain/rustImg-v2.png",marble:"/engine-assets/terrain/marble.jpg",marbleImg:"/engine-assets/terrain/marbleImg-v2.png",brick:"/engine-assets/terrain/brick.jpg",brickImg:"/engine-assets/terrain/brickImg-v2.png"},normalMaps:{bump:"/engine-assets/normalMaps/bump.jpg",ice:"/engine-assets/normalMaps/ice.jpg",holes:"/engine-assets/normalMaps/holes.png",ancient:"/engine-assets/normalMaps/ancient.jpg",bricks:"/engine-assets/normalMaps/bricks.jpg",metalsheet:"/engine-assets/normalMaps/metalsheet.jpg"},envmap:{studio:"/engine-assets/envmap/studio.hdr",studioImg:"/engine-assets/envmap/studioImg.png",vig:"/engine-assets/envmap/vig.hdr",vigImg:"/engine-assets/envmap/vigImg.png",fields:"/engine-assets/envmap/fields.hdr",fieldsImg:"/engine-assets/envmap/fieldsImg.png"},background:{day:"/engine-assets/background/day.jpg",day2:"/engine-assets/background/day2.jpg",orbit:"/engine-assets/background/orbit.jpg",orbit2:"/engine-assets/background/orbit2.jpg",space:"/engine-assets/background/space.jpg",mountains:"/engine-assets/background/mountains.jpg",night:"/engine-assets/background/night.jpg",mud_road:"/engine-assets/background/mud_road.jpg"},fonts:{"aeonik-bold":{name:"aeonik-bold",json:"/engine-assets/fonts/droid-sans-bold/json.json",tex:"/engine-assets/fonts/droid-sans-bold/tex.png"},"aeonik-medium":{name:"aeonik-medium",json:"/engine-assets/fonts/droid-sans-bold/json.json",tex:"/engine-assets/fonts/droid-sans-bold/tex.png"},"playfair-regular":{name:"playfair-regular",tex:"/engine-assets/fonts/droid-sans-bold/tex.png",json:"/engine-assets/fonts/droid-sans-bold/json.json"},"playfair-italic":{name:"playfair-italic",tex:"/engine-assets/fonts/droid-sans-bold/tex.png",json:"/engine-assets/fonts/droid-sans-bold/json.json"}}})},26515,t=>{"use strict";let e="/engine-assets",i=new class{config={};configure(t){this.config={...t}}getConfig(){return this.config}reset(){this.config={}}resolve(t,e){return t?this.config.customResolver?this.config.customResolver(t,e??{type:"other"}):this.isAbsoluteUrl(t)?t:this.config.baseUrl&&t.startsWith("/")?t.startsWith(this.config.baseUrl)?t:this.config.baseUrl+t:t:t}isAbsoluteUrl(t){return t.startsWith("http://")||t.startsWith("https://")||t.startsWith("blob:")||t.startsWith("data:")}fetch(t,e,i){return fetch(this.resolve(t,e),i)}resolveEngineAsset(t){return t&&this.config.engineAssetsBase&&t.startsWith(e)?t.replace(e,this.config.engineAssetsBase):t}};t.s(["AssetResolver",0,i,"DEFAULT_ENGINE_ASSETS_BASE",0,e])},5814,t=>{"use strict";var e=t.i(19976),i=t.i(26515);let s=new class{constructor(){const t=globalThis.$engineAssetsBase;"string"==typeof t&&t&&i.AssetResolver.configure({...i.AssetResolver.getConfig(),engineAssetsBase:t.replace(/\/+$/,"")});const s=globalThis.$engineAssets||e.default;this._setJSON(s)}_setJSON(t){Object.assign(this,function t(e){if("string"==typeof e)return i.AssetResolver.resolveEngineAsset(e);if(Array.isArray(e))return e.map(t);if(e&&"object"==typeof e){let i={};for(let s of Object.keys(e))i[s]=t(e[s]);return i}return e}(t))}getImageOpt(t,e){return this[t]?.[e?.id]||e}};t.s(["Assets",0,s])},84236,t=>{"use strict";var e=t.i(79659),i=t.i(3360);class s extends e.BufferGeometry{constructor(t=1,e=1,s=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:n};const o=t/2,r=e/2,a=Math.floor(s),c=Math.floor(n),l=a+1,h=c+1,g=t/a,u=e/c,m=[],p=[],d=[],v=[];for(let t=0;t<h;t++){const e=t*u-r;for(let i=0;i<l;i++){const s=i*g-o;p.push(s,-e,0),d.push(0,0,1),v.push(i/a),v.push(1-t/c)}}for(let t=0;t<c;t++)for(let e=0;e<a;e++){const i=e+l*t,s=e+l*(t+1),n=e+1+l*(t+1),o=e+1+l*t;m.push(i,s,o),m.push(s,n,o)}this.setIndex(m),this.setAttribute("position",new i.Float32BufferAttribute(p,3)),this.setAttribute("normal",new i.Float32BufferAttribute(d,3)),this.setAttribute("uv",new i.Float32BufferAttribute(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}}t.s(["PlaneGeometry",()=>s])},68156,t=>{"use strict";t.s(["default",0,function(t,e,i){return t===e?i<=t?0:1:Math.max(0,Math.min(1,(i-t)/(e-t)))}])},5650,4600,t=>{"use strict";let e=`
#define LAMBERT


varying vec3 vViewPosition;
varying vec3 vworldPosition;

varying vec2 vvUv;

uniform vec2 mouse;

varying vec3 vPosition;

varying vec2 initialUV;



#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

vec3 getPosition( vec2 uv ){

	vec2 vUv = uv;

	float angle = (2.0 * PI * vUv.x);

	float x =  RADIUS * cos(angle); // Calculate the X coordinate
	float y  = RADIUS * sin(angle); 

	vec3 pos = vec3(x, y, ( vUv.y ) * LENGTH);

	return  pos + vec3(mouse.x * 30.0, mouse.y * 30.0, 0.0) * smoothstep(LENGTH * 0.5, 0.0,  distance( ((LENGTH ) * ( 0.5)), pos.z  ) );

}

void main() { 

	initialUV = uv;

	vPosition = position;

	vec3 position = getPosition(uv);

	
	

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
	
	vvUv = vNormalMapUv;

	vworldPosition = mvPosition.xyz;


 

}


`;t.s(["default",0,e],5650);let i=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

uniform sampler2D gradMap;

#define LEGACY_LIGHTS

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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>

uniform vec2 mouse;

#define e 0.001

vec3 getPosition( vec3 pos ){

	return  pos + vec3(mouse.x * 12.0, mouse.y * 12.0, 0.0) * smoothstep(LENGTH * 0.3, 0.0,  distance( ((LENGTH ) * ( 0.3)), pos.z  ) );
}

vec3 getPositionFromUv( vec2 uv ){

	vec2 datUv = uv;

	highp float angle = (2.0 * PI * datUv.x);

	highp float x =  RADIUS * cos(angle); // Calculate the X coordinate
	highp float y  = RADIUS * sin(angle); 

	highp vec3 pos = vec3(x, y, ( datUv.y ) );

	return getPosition( pos );

}


uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	#if defined ( LEGACY_LIGHTS )

		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {

			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );

		}

		return 1.0;

	#else

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	#endif

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = getPosition(pointLight.position) - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

	
#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform float desactivated;

uniform float timer;

varying vec2 vvUv;

varying vec3 vPosition;

varying vec2 initialUV;

varying vec3 vworldPosition;


vec3 getAverageNormal(vec2 _uvvv){

  vec3  dx = 

        (  getPositionFromUv( _uvvv + vec2( e, 0.)) ) 
            - 
        (  getPositionFromUv( _uvvv + vec2(-e, 0.)) );

  vec3  dy = 
        (  getPositionFromUv( _uvvv + vec2(0.,  e)) )  
            - 
        (  getPositionFromUv( _uvvv + vec2(0., -e)) );
    
  vec3 norm =  cross(normalize(dx), normalize(dy));

 
  return norm;

}

float czm_luminance(vec3 rgb)
{
    // Algorithm from Chapter 10 of Graphics Shaders.
    const vec3 W = vec3(0.2125, 0.7154, 0.0721);
    return dot(rgb, W);
}

uniform mat3 normalMatrix;

float when_gt(float x, float y) {
  return max(sign(x - y), 0.0);
}

float random (vec2 st) {
    return fract(sin(dot(st.xy,
                         vec2(12.9898,78.233)))*
        43758.5453123);
}

float cubicInOut(float t) {
  return t < 0.5
    ? 4.0 * t * t * t
    : 0.5 * pow(2.0 * t - 2.0, 3.0) + 1.0;
}


// #define SPEED 0.1

void main() {

	
	vec3 mapN2 = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	
	float diff = (smoothstep( 0.0, 0.3, distance(initialUV.y, desactivated ) ) - 0.15 + abs(mapN2.r) * 0.3) * when_gt(desactivated, initialUV.y );


	if( initialUV.y > diff ){

		discard;
	}

	vec2 normalUv = vec2(  vNormalMapUv.x * 4.0, mod( vNormalMapUv.y + timer * SPEED * 1.25 , 1.0 ) );

	vec3 mapN = texture2D( normalMap, normalUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	vec3 vNormal = normalize(  getAverageNormal(initialUV) );

	const float uvYScale = 5.0;

	float rd = random( floor( vec2(initialUV.x * 100.0, mod( initialUV.y, 0.0) )));
	vec2 st = vec2( initialUV.x * 50.0, (initialUV.y + rd + timer * SPEED * 0.5) * uvYScale ); // Scale the coordinate system by 10
    vec2 ipos = floor(st);  // get the integer coords


	float rd2 = random( floor( vec2(initialUV.x * 2.0, mod( initialUV.y, 0.0) )));
	vec2 st2 = vec2( initialUV.x * 2.0, (initialUV.y + rd + timer * SPEED * 0.25) * uvYScale ); // Scale the coordinate system by 10
    vec2 ipos2 = floor(st2);  // get the integer coords


	float xxx =  smoothstep(0.4, 1.0, random( ipos + ipos2 ));


	//  vec4 c[4];
    //         c[0] = vec4(0.0, 0.0, 0.0, 0.0);
    //         c[1] = vec4(0.11,0.318,0.635, 0.33);
    //         c[2] = vec4(0.953,0.98,0.863, 0.66);
    //         c[3] = vec4(.941,0.306,0.753, 1.0);

	

	// if (intensity > 0.95)
	// 	ccc = vec3(1.0,0.5,0.5);
	// else if (intensity > 0.65)
	// 	ccc = vec3(0.6,0.3,0.3);
	// else if (intensity > 0.35)
	// 	ccc = vec3(0.4,0.2,0.2);
	// else
		// ccc = vec3(0.0,0.0,0.0);

	//
	// gl_FragColor.rgb = vec3(xxx,xxx,xxx);

	// float lll = vec3(xxx);
	
	// gl_FragColor.rgb  = vec3(xxx);

	// float intensity = xxx; 

	vec3 cxc = texture2D( gradMap,  vec2( cubicInOut(xxx), 0.5) ).rgb  ;
	// vec3 cxc = vec3( cubicInOut(xxx) );

	vec4 diffuseColor = vec4( cxc, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>

	tbn = getTangentFrame( - vViewPosition, vNormal, vNormalMapUv );

	normal = -normalize( tbn * mapN );
	

	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance ;


	#include <envmap_fragment>
	#include <opaque_fragment>

	float gridForce = smoothstep(0.0, 0.9, czm_luminance(gl_FragColor.rgb)); 
	
	vec2 coord = vec2( mod( vvUv.y + timer * SPEED, 1.0) , vvUv.x) * vec2(LENGTH * 0.1, 4.0) * 0.5;

	vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord) * 0.5;
	float line = min(grid.x, grid.y);
	float gColor =  (1.0 - min(line, 1.0)) * (1.0 - smoothstep(0.0, 50.0, vViewPosition.z ));

	vec3 viewWorldDir = normalize(vworldPosition - cameraPosition);

	float NdotV = max(dot(viewWorldDir, normal), 0.0);

	float fresnelFactor =  1.0 - pow(1.0 - NdotV, 4.0);

	float far = smoothstep(0.0, 50.0, vViewPosition.z );


	float v2mix = min(fresnelFactor, far);


	gl_FragColor.rgb = 
		gl_FragColor.rgb * vec3(1.0 - v2mix) + 
		vec3(gColor * (1.0 -gridForce) * viewWorldDir.r * viewWorldDir.r ) 
			* smoothstep(0.5, 1.0, sin(3.1416 * mod(timer * 0.05 + 2.1, 1.0) ) );




	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}`;t.s(["default",0,i],4600)},73108,t=>{"use strict";var e=t.i(15941),i=t.i(31231);class s extends e.Object3D{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new i.Euler,this.environmentIntensity=1,this.environmentRotation=new i.Euler,this.overrideMaterial=null,"u">typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),1!==this.environmentIntensity&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}t.s(["Scene",()=>s])},13211,88530,t=>{"use strict";var e=t.i(51740),i=t.i(77007),s=t.i(79829),n=t.i(91596);let o=new i.Vector3,r=new i.Vector3,a=new n.Matrix3;class c{constructor(t=new i.Vector3(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=o.subVectors(i,e).cross(r.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(o),s=this.normal.dot(i);if(0===s)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/s;return n<0||n>1?null:e.copy(t.start).addScaledVector(i,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||a.getNormalMatrix(t),s=this.coplanarPoint(o).applyMatrix4(t),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}t.s(["Plane",()=>c],88530);let l=new s.Sphere,h=new i.Vector3;class g{constructor(t=new c,e=new c,i=new c,s=new c,n=new c,o=new c){this.planes=[t,e,i,s,n,o]}set(t,e,i,s,n,o){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(n),r[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,i=e.WebGLCoordinateSystem){let s=this.planes,n=t.elements,o=n[0],r=n[1],a=n[2],c=n[3],l=n[4],h=n[5],g=n[6],u=n[7],m=n[8],p=n[9],d=n[10],v=n[11],f=n[12],x=n[13],b=n[14],y=n[15];if(s[0].setComponents(c-o,u-l,v-m,y-f).normalize(),s[1].setComponents(c+o,u+l,v+m,y+f).normalize(),s[2].setComponents(c+r,u+h,v+p,y+x).normalize(),s[3].setComponents(c-r,u-h,v-p,y-x).normalize(),s[4].setComponents(c-a,u-g,v-d,y-b).normalize(),i===e.WebGLCoordinateSystem)s[5].setComponents(c+a,u+g,v+d,y+b).normalize();else if(i===e.WebGPUCoordinateSystem)s[5].setComponents(a,g,d,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),l.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),l.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(l)}intersectsSprite(t){return l.center.set(0,0,0),l.radius=.7071067811865476,l.applyMatrix4(t.matrixWorld),this.intersectsSphere(l)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let t=0;t<6;t++)if(e[t].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(h.x=s.normal.x>0?t.max.x:t.min.x,h.y=s.normal.y>0?t.max.y:t.min.y,h.z=s.normal.z>0?t.max.z:t.min.z,0>s.distanceToPoint(h))return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(0>e[i].distanceToPoint(t))return!1;return!0}clone(){return new this.constructor().copy(this)}}t.s(["Frustum",()=>g],13211)},99330,t=>{"use strict";var e=t.i(51740),i=t.i(72379),s=t.i(15941);class n extends s.Object3D{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new i.Matrix4,this.projectionMatrix=new i.Matrix4,this.projectionMatrixInverse=new i.Matrix4,this.coordinateSystem=e.WebGLCoordinateSystem}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}t.s(["Camera",()=>n])},91278,t=>{"use strict";var e=t.i(99330),i=t.i(23570),s=t.i(90821);let n=new(t.i(77007)).Vector3,o=new s.Vector2,r=new s.Vector2;class a extends e.Camera{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*i.RAD2DEG*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*i.DEG2RAD*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*i.RAD2DEG*Math.atan(Math.tan(.5*i.DEG2RAD*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(n.x,n.y).multiplyScalar(-t/n.z),n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(n.x,n.y).multiplyScalar(-t/n.z)}getViewSize(t,e){return this.getViewBounds(t,o,r),e.subVectors(r,o)}setViewOffset(t,e,i,s,n,o){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*i.DEG2RAD*this.fov)/this.zoom,s=2*e,n=this.aspect*s,o=-.5*n,r=this.view;if(null!==this.view&&this.view.enabled){let t=r.fullWidth,i=r.fullHeight;o+=r.offsetX*n/t,e-=r.offsetY*s/i,n*=r.width/t,s*=r.height/i}let a=this.filmOffset;0!==a&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,e,e-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}t.s(["PerspectiveCamera",()=>a])},11205,t=>{"use strict";var e=t.i(99330);class i extends e.Camera{constructor(t=-1,e=1,i=1,s=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,n,o){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-t,o=i+t,r=s+e,a=s-e;if(null!==this.view&&this.view.enabled){let t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=t*this.view.offsetX,o=n+t*this.view.width,r-=e*this.view.offsetY,a=r-e*this.view.height}this.projectionMatrix.makeOrthographic(n,o,r,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}t.s(["OrthographicCamera",()=>i])},71062,t=>{"use strict";var e=t.i(15941),i=t.i(32187);class s extends e.Object3D{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new i.Color(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),void 0!==this.target&&(e.object.target=this.target.uuid),e}}t.s(["Light",()=>s])},70860,t=>{"use strict";var e=t.i(72379),i=t.i(90821),s=t.i(77007),n=t.i(65417),o=t.i(13211);let r=new e.Matrix4,a=new s.Vector3,c=new s.Vector3;class l{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i.Vector2(512,512),this.map=null,this.mapPass=null,this.matrix=new e.Matrix4,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new o.Frustum,this._frameExtents=new i.Vector2(1,1),this._viewportCount=1,this._viewports=[new n.Vector4(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;a.setFromMatrixPosition(t.matrixWorld),e.position.copy(a),c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c),e.updateMatrixWorld(),r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(r)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return 1!==this.intensity&&(t.intensity=this.intensity),0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),(512!==this.mapSize.x||512!==this.mapSize.y)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}t.s(["LightShadow",()=>l])},39204,t=>{"use strict";var e=t.i(71062),i=t.i(70860),s=t.i(91278),n=t.i(72379),o=t.i(90821),r=t.i(77007),a=t.i(65417);let c=new n.Matrix4,l=new r.Vector3,h=new r.Vector3;class g extends i.LightShadow{constructor(){super(new s.PerspectiveCamera(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new o.Vector2(4,2),this._viewportCount=6,this._viewports=[new a.Vector4(2,1,1,1),new a.Vector4(0,1,1,1),new a.Vector4(3,1,1,1),new a.Vector4(1,1,1,1),new a.Vector4(3,0,1,1),new a.Vector4(1,0,1,1)],this._cubeDirections=[new r.Vector3(1,0,0),new r.Vector3(-1,0,0),new r.Vector3(0,0,1),new r.Vector3(0,0,-1),new r.Vector3(0,1,0),new r.Vector3(0,-1,0)],this._cubeUps=[new r.Vector3(0,1,0),new r.Vector3(0,1,0),new r.Vector3(0,1,0),new r.Vector3(0,1,0),new r.Vector3(0,0,1),new r.Vector3(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,n=t.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),l.setFromMatrixPosition(t.matrixWorld),i.position.copy(l),h.copy(i.position),h.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(h),i.updateMatrixWorld(),s.makeTranslation(-l.x,-l.y,-l.z),c.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c)}}class u extends e.Light{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new g}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}t.s(["PointLight",()=>u],39204)}]);