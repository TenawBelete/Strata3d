(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,54465,e=>{"use strict";let t=Object.hasOwn??function(e,t){return Object.prototype.hasOwnProperty.call(e,t)};function i(e){return e&&"object"==typeof e&&!Array.isArray(e)}function r(e){return e!==Object(e)}function s(e,t){let i=e.indexOf(t);return i>=0&&e.splice(i,1),i}function a(e){return{x:e.x,y:e.y,z:e.z}}function n(e,t){return Promise.race([e,new Promise((e,i)=>{setTimeout(()=>{i("Timeout")},t)})])}e.s(["LOAD_TIMEOUT",0,6e4,"cloneXYZ",()=>a,"deepEqual",()=>function e(t,i){if(t===i||null==t&&null==i)return!0;if(r(t)&&r(i))return t===i;if(Array.isArray(t)&&Array.isArray(i))return t.length===i.length&&t.every((t,r)=>e(t,i[r]));if(null==t||null==i||Object.keys(t).length!==Object.keys(i).length)return!1;for(let r of Object.keys(t))if(!(r in i)||!e(t[r],i[r]))return!1;return!0},"removeItem",()=>s,"upgradeData",()=>function e(r,s){return Object.isExtensible(r)||(r={...r}),Object.keys(s).forEach(a=>{let n=s[a];if(!t(r,a)){r[a]=n;return}let o=r[a];if(i(o)&&i(n)){let t=e(o,n);t!==o&&(r[a]=t)}}),r},"withTimeout",()=>n])},68156,e=>{"use strict";e.s(["default",0,function(e,t,i){return e===t?i<=e?0:1:Math.max(0,Math.min(1,(i-e)/(t-e)))}])},84236,e=>{"use strict";var t=e.i(79659),i=e.i(3360);class r extends t.BufferGeometry{constructor(e=1,t=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:s};const a=e/2,n=t/2,o=Math.floor(r),l=Math.floor(s),d=o+1,h=l+1,u=e/o,c=t/l,f=[],p=[],m=[],v=[];for(let e=0;e<h;e++){const t=e*c-n;for(let i=0;i<d;i++){const r=i*u-a;p.push(r,-t,0),m.push(0,0,1),v.push(i/o),v.push(1-e/l)}}for(let e=0;e<l;e++)for(let t=0;t<o;t++){const i=t+d*e,r=t+d*(e+1),s=t+1+d*(e+1),a=t+1+d*e;f.push(i,r,a),f.push(r,s,a)}this.setIndex(f),this.setAttribute("position",new i.Float32BufferAttribute(p,3)),this.setAttribute("normal",new i.Float32BufferAttribute(m,3)),this.setAttribute("uv",new i.Float32BufferAttribute(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}}e.s(["PlaneGeometry",()=>r])},2417,(e,t,i)=>{!function(){"use strict";var r=.5*(Math.sqrt(3)-1),s=(3-Math.sqrt(3))/6,a=1/3,n=1/6,o=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;function d(e){var t;t="function"==typeof e?e:e?function(){var e,t=0,i=0,r=0,s=1,a=(e=0xefc8249d,function(t){t=t.toString();for(var i=0;i<t.length;i++){var r=.02519603282416938*(e+=t.charCodeAt(i));e=r>>>0,r-=e,r*=e,e=r>>>0,r-=e,e+=0x100000000*r}return(e>>>0)*23283064365386963e-26});t=a(" "),i=a(" "),r=a(" ");for(var n=0;n<arguments.length;n++)t-=a(arguments[n]),t<0&&(t+=1),i-=a(arguments[n]),i<0&&(i+=1),r-=a(arguments[n]),r<0&&(r+=1);return a=null,function(){var e=2091639*t+23283064365386963e-26*s;return t=i,i=r,r=e-(s=0|e)}}(e):Math.random,this.p=h(t),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(var i=0;i<512;i++)this.perm[i]=this.p[255&i],this.permMod12[i]=this.perm[i]%12}function h(e){var t,i=new Uint8Array(256);for(t=0;t<256;t++)i[t]=t;for(t=0;t<255;t++){var r=t+~~(e()*(256-t)),s=i[t];i[t]=i[r],i[r]=s}return i}d.prototype={grad3:new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),grad4:new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),noise2D:function(e,t){var i,a,n=this.permMod12,o=this.perm,l=this.grad3,d=0,h=0,u=0,c=(e+t)*r,f=Math.floor(e+c),p=Math.floor(t+c),m=(f+p)*s,v=e-(f-m),w=t-(p-m);v>w?(i=1,a=0):(i=0,a=1);var g=v-i+s,y=w-a+s,b=v-1+2*s,M=w-1+2*s,x=255&f,S=255&p,A=.5-v*v-w*w;if(A>=0){var U=3*n[x+o[S]];A*=A,d=A*A*(l[U]*v+l[U+1]*w)}var D=.5-g*g-y*y;if(D>=0){var B=3*n[x+i+o[S+a]];D*=D,h=D*D*(l[B]*g+l[B+1]*y)}var P=.5-b*b-M*M;if(P>=0){var E=3*n[x+1+o[S+1]];P*=P,u=P*P*(l[E]*b+l[E+1]*M)}return 70*(d+h+u)},noise3D:function(e,t,i){var r,s,o,l,d,h,u,c,f,p,m=this.permMod12,v=this.perm,w=this.grad3,g=(e+t+i)*a,y=Math.floor(e+g),b=Math.floor(t+g),M=Math.floor(i+g),x=(y+b+M)*n,S=e-(y-x),A=t-(b-x),U=i-(M-x);S>=A?A>=U?(d=1,h=0,u=0,c=1,f=1,p=0):(S>=U?(d=1,h=0,u=0):(d=0,h=0,u=1),c=1,f=0,p=1):A<U?(d=0,h=0,u=1,c=0,f=1,p=1):S<U?(d=0,h=1,u=0,c=0,f=1,p=1):(d=0,h=1,u=0,c=1,f=1,p=0);var D=S-d+n,B=A-h+n,P=U-u+n,E=S-c+2*n,z=A-f+2*n,_=U-p+2*n,C=S-1+3*n,L=A-1+3*n,T=U-1+3*n,O=255&y,I=255&b,G=255&M,N=.6-S*S-A*A-U*U;if(N<0)r=0;else{var V=3*m[O+v[I+v[G]]];N*=N,r=N*N*(w[V]*S+w[V+1]*A+w[V+2]*U)}var R=.6-D*D-B*B-P*P;if(R<0)s=0;else{var F=3*m[O+d+v[I+h+v[G+u]]];R*=R,s=R*R*(w[F]*D+w[F+1]*B+w[F+2]*P)}var H=.6-E*E-z*z-_*_;if(H<0)o=0;else{var j=3*m[O+c+v[I+f+v[G+p]]];H*=H,o=H*H*(w[j]*E+w[j+1]*z+w[j+2]*_)}var W=.6-C*C-L*L-T*T;if(W<0)l=0;else{var k=3*m[O+1+v[I+1+v[G+1]]];W*=W,l=W*W*(w[k]*C+w[k+1]*L+w[k+2]*T)}return 32*(r+s+o+l)},noise4D:function(e,t,i,r){var s,a,n,d,h,u,c,f,p,m,v,w,g,y,b,M,x,S=this.perm,A=this.grad4,U=(e+t+i+r)*o,D=Math.floor(e+U),B=Math.floor(t+U),P=Math.floor(i+U),E=Math.floor(r+U),z=(D+B+P+E)*l,_=e-(D-z),C=t-(B-z),L=i-(P-z),T=r-(E-z),O=0,I=0,G=0,N=0;_>C?O++:I++,_>L?O++:G++,_>T?O++:N++,C>L?I++:G++,C>T?I++:N++,L>T?G++:N++;var V=_-(u=+(O>=3))+l,R=C-(c=+(I>=3))+l,F=L-(f=+(G>=3))+l,H=T-(p=+(N>=3))+l,j=_-(m=+(O>=2))+2*l,W=C-(v=+(I>=2))+2*l,k=L-(w=+(G>=2))+2*l,q=T-(g=+(N>=2))+2*l,J=_-(y=+(O>=1))+3*l,X=C-(b=+(I>=1))+3*l,K=L-(M=+(G>=1))+3*l,Q=T-(x=+(N>=1))+3*l,Z=_-1+4*l,Y=C-1+4*l,$=L-1+4*l,ee=T-1+4*l,et=255&D,ei=255&B,er=255&P,es=255&E,ea=.6-_*_-C*C-L*L-T*T;if(ea<0)s=0;else{var en=S[et+S[ei+S[er+S[es]]]]%32*4;ea*=ea,s=ea*ea*(A[en]*_+A[en+1]*C+A[en+2]*L+A[en+3]*T)}var eo=.6-V*V-R*R-F*F-H*H;if(eo<0)a=0;else{var el=S[et+u+S[ei+c+S[er+f+S[es+p]]]]%32*4;eo*=eo,a=eo*eo*(A[el]*V+A[el+1]*R+A[el+2]*F+A[el+3]*H)}var ed=.6-j*j-W*W-k*k-q*q;if(ed<0)n=0;else{var eh=S[et+m+S[ei+v+S[er+w+S[es+g]]]]%32*4;ed*=ed,n=ed*ed*(A[eh]*j+A[eh+1]*W+A[eh+2]*k+A[eh+3]*q)}var eu=.6-J*J-X*X-K*K-Q*Q;if(eu<0)d=0;else{var ec=S[et+y+S[ei+b+S[er+M+S[es+x]]]]%32*4;eu*=eu,d=eu*eu*(A[ec]*J+A[ec+1]*X+A[ec+2]*K+A[ec+3]*Q)}var ef=.6-Z*Z-Y*Y-$*$-ee*ee;if(ef<0)h=0;else{var ep=S[et+1+S[ei+1+S[er+1+S[es+1]]]]%32*4;ef*=ef,h=ef*ef*(A[ep]*Z+A[ep+1]*Y+A[ep+2]*$+A[ep+3]*ee)}return 27*(s+a+n+d+h)}},d._buildPermutationTable=h,"u">typeof define&&define.amd&&(e.r,void 0!==d&&e.v(d)),i.SimplexNoise=d,t.exports=d}()},63508,e=>{"use strict";var t=e.i(84236),i=e.i(79659),r=e.i(3360),s=e.i(90821),a=e.i(77007);class n extends i.BufferGeometry{constructor(e=.5,t=1,i=32,n=1,o=0,l=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:o,thetaLength:l},i=Math.max(3,i);const d=[],h=[],u=[],c=[];let f=e;const p=(t-e)/(n=Math.max(1,n)),m=new a.Vector3,v=new s.Vector2;for(let e=0;e<=n;e++){for(let e=0;e<=i;e++){const r=o+e/i*l;m.x=f*Math.cos(r),m.y=f*Math.sin(r),h.push(m.x,m.y,m.z),u.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,c.push(v.x,v.y)}f+=p}for(let e=0;e<n;e++){const t=e*(i+1);for(let e=0;e<i;e++){const r=e+t,s=r+i+1,a=r+i+2,n=r+1;d.push(r,s,n),d.push(s,a,n)}}this.setIndex(d),this.setAttribute("position",new r.Float32BufferAttribute(h,3)),this.setAttribute("normal",new r.Float32BufferAttribute(u,3)),this.setAttribute("uv",new r.Float32BufferAttribute(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}var o=e.i(2417),l=e.i(68156);function d(e){"plane"==e.shape?i=new t.PlaneGeometry(1,1,e.definition,e.definition):"circle"==e.shape&&(i=new n(e.innerRadius,.5,e.definition,e.definition)),i.rotateX(-(.5*Math.PI));var i,r=new o.default(e.seed);let s=i.attributes.position.array,a=0,d=.5*Math.sqrt(2);for(;a<s.length/3;){let t=s[3*a],i=s[3*a+2],n=function(e,t,i,r){var s=e-0,a=t-0;return Math.sqrt(s*s+a*a)}(t,i,0,0);var h=(0,l.default)(e.smoothCenter*d-e.smoothLength,d+e.smoothLength,n),u=1;n>e.islandSmooth&&(u=1-(0,l.default)(e.islandSmooth,e.islandSmooth+e.islandLength,n));let o=t*e.noiseDomain,c=i*e.noiseDomain;if(e.scale.x<e.scale.z){let t=e.scale.x/e.scale.z;s[3*a+1]=r.noise3D(o*t,0,c)}else{let t=e.scale.z/e.scale.x;s[3*a+1]=r.noise3D(o,0,c*t)+1}s[3*a+0]*=e.scale.x,s[3*a+1]*=h*e.scale.y,s[3*a+2]*=e.scale.z,s[3*a+1]*=u,a++}return i.computeVertexNormals(),i}e.s(["generateTerrainGeometry",()=>d],63508)},95137,19396,87918,e=>{"use strict";let t,i;var r=e.i(24114);r.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new r.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},r.ShaderLib.line={uniforms:r.UniformsUtils.merge([r.UniformsLib.common,r.UniformsLib.fog,r.UniformsLib.line]),vertexShader:`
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

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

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

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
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
		`};class s extends r.ShaderMaterial{static get type(){return"LineMaterial"}constructor(e){super({uniforms:r.UniformsUtils.clone(r.ShaderLib.line.uniforms),vertexShader:r.ShaderLib.line.vertexShader,fragmentShader:r.ShaderLib.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){!0===e!==this.dashed&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(!0===e!==this.alphaToCoverage&&(this.needsUpdate=!0),!0===e?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}e.s(["LineMaterial",()=>s],95137);var a=r,n=r;let o=new n.Box3,l=new n.Vector3;class d extends n.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new n.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new n.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new n.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new n.InterleavedBufferAttribute(i,3,0)),this.setAttribute("instanceEnd",new n.InterleavedBufferAttribute(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new n.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceColorStart",new n.InterleavedBufferAttribute(i,3,0)),this.setAttribute("instanceColorEnd",new n.InterleavedBufferAttribute(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new n.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new n.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),o.setFromBufferAttribute(t),this.boundingBox.union(o))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new n.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)l.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(l)),l.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(l));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}e.s(["LineSegmentsGeometry",()=>d],19396);let h=new a.Vector4,u=new a.Vector3,c=new a.Vector3,f=new a.Vector4,p=new a.Vector4,m=new a.Vector4,v=new a.Vector3,w=new a.Matrix4,g=new a.Line3,y=new a.Vector3,b=new a.Box3,M=new a.Sphere,x=new a.Vector4;function S(e,t,r){return x.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),x.multiplyScalar(1/x.w),x.x=i/r.width,x.y=i/r.height,x.applyMatrix4(e.projectionMatrixInverse),x.multiplyScalar(1/x.w),Math.abs(Math.max(x.x,x.y))}class A extends a.Mesh{constructor(e=new d,t=new s({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,s=0,a=t.count;e<a;e++,s+=2)u.fromBufferAttribute(t,e),c.fromBufferAttribute(i,e),r[s]=0===s?0:r[s-1],r[s+1]=r[s]+u.distanceTo(c);let s=new a.InstancedInterleavedBuffer(r,2,1);return e.setAttribute("instanceDistanceStart",new a.InterleavedBufferAttribute(s,1,0)),e.setAttribute("instanceDistanceEnd",new a.InterleavedBufferAttribute(s,1,1)),this}raycast(e,r){let s,n,o=this.material.worldUnits,l=e.camera;null!==l||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let d=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let h=this.matrixWorld,u=this.geometry,c=this.material;if(i=c.linewidth+d,null===u.boundingSphere&&u.computeBoundingSphere(),M.copy(u.boundingSphere).applyMatrix4(h),o)s=.5*i;else{let e=Math.max(l.near,M.distanceToPoint(t.origin));s=S(l,e,c.resolution)}if(M.radius+=s,!1!==t.intersectsSphere(M)){if(null===u.boundingBox&&u.computeBoundingBox(),b.copy(u.boundingBox).applyMatrix4(h),o)n=.5*i;else{let e=Math.max(l.near,b.distanceToPoint(t.origin));n=S(l,e,c.resolution)}b.expandByScalar(n),!1!==t.intersectsBox(b)&&(o?function(e,r){let s=e.matrixWorld,n=e.geometry,o=n.attributes.instanceStart,l=n.attributes.instanceEnd,d=Math.min(n.instanceCount,o.count);for(let n=0;n<d;n++){g.start.fromBufferAttribute(o,n),g.end.fromBufferAttribute(l,n),g.applyMatrix4(s);let d=new a.Vector3,h=new a.Vector3;t.distanceSqToSegment(g.start,g.end,h,d),h.distanceTo(d)<.5*i&&r.push({point:h,pointOnLine:d,distance:t.origin.distanceTo(h),object:e,face:null,faceIndex:n,uv:null,uv1:null})}}(this,r):function(e,r,s){let n=r.projectionMatrix,o=e.material.resolution,l=e.matrixWorld,d=e.geometry,h=d.attributes.instanceStart,u=d.attributes.instanceEnd,c=Math.min(d.instanceCount,h.count),b=-r.near;t.at(1,m),m.w=1,m.applyMatrix4(r.matrixWorldInverse),m.applyMatrix4(n),m.multiplyScalar(1/m.w),m.x*=o.x/2,m.y*=o.y/2,m.z=0,v.copy(m),w.multiplyMatrices(r.matrixWorldInverse,l);for(let r=0;r<c;r++){if(f.fromBufferAttribute(h,r),p.fromBufferAttribute(u,r),f.w=1,p.w=1,f.applyMatrix4(w),p.applyMatrix4(w),f.z>b&&p.z>b)continue;if(f.z>b){let e=f.z-p.z,t=(f.z-b)/e;f.lerp(p,t)}else if(p.z>b){let e=p.z-f.z,t=(p.z-b)/e;p.lerp(f,t)}f.applyMatrix4(n),p.applyMatrix4(n),f.multiplyScalar(1/f.w),p.multiplyScalar(1/p.w),f.x*=o.x/2,f.y*=o.y/2,p.x*=o.x/2,p.y*=o.y/2,g.start.copy(f),g.start.z=0,g.end.copy(p),g.end.z=0;let d=g.closestPointToPointParameter(v,!0);g.at(d,y);let c=a.MathUtils.lerp(f.z,p.z,d),m=c>=-1&&c<=1,M=v.distanceTo(y)<.5*i;if(m&&M){g.start.fromBufferAttribute(h,r),g.end.fromBufferAttribute(u,r),g.start.applyMatrix4(l),g.end.applyMatrix4(l);let i=new a.Vector3,n=new a.Vector3;t.distanceSqToSegment(g.start,g.end,n,i),s.push({point:n,pointOnLine:i,distance:t.origin.distanceTo(n),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}}(this,l,r))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(h),this.material.uniforms.resolution.value.set(h.z,h.w))}}e.s(["LineSegments2",()=>A],87918)},39633,e=>{"use strict";var t=e.i(96162),i=e.i(24114),r=e.i(95137),s=e.i(87918),a=e.i(19396),n=e.i(17127);let o=new i.Color;class l extends i.Group{pointGeometry=new i.SphereGeometry(.02,32,32);constructor({triMaterial:e,pointMaterial:s,lineMaterial:a}={}){super(),this.debugDrawerUtils=new t.DebugDrawerUtils,this.triMaterial=e??new i.MeshBasicMaterial({vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1}),this.pointMaterial=s??new i.MeshBasicMaterial,this.lineMaterial=a??new r.LineMaterial({color:0xffffff,linewidth:2,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})}drawPrimitives(e){for(let t of e)switch(t.type){case"points":this.drawPoints(t);break;case"lines":this.drawLines(t);break;case"tris":this.drawTris(t);break;case"quads":this.drawQuads(t)}}drawHeightfieldSolid(e){let t=this.debugDrawerUtils.drawHeightfieldSolid(e);this.drawPrimitives(t)}drawHeightfieldWalkable(e){let t=this.debugDrawerUtils.drawHeightfieldWalkable(e);this.drawPrimitives(t)}drawCompactHeightfieldSolid(e){let t=this.debugDrawerUtils.drawCompactHeightfieldSolid(e);this.drawPrimitives(t)}drawCompactHeightfieldRegions(e){let t=this.debugDrawerUtils.drawCompactHeightfieldRegions(e);this.drawPrimitives(t)}drawCompactHeightfieldDistance(e){let t=this.debugDrawerUtils.drawCompactHeightfieldDistance(e);this.drawPrimitives(t)}drawHeightfieldLayer(e,t){let i=this.debugDrawerUtils.drawHeightfieldLayer(e,t);this.drawPrimitives(i)}drawHeightfieldLayers(e){let t=this.debugDrawerUtils.drawHeightfieldLayers(e);this.drawPrimitives(t)}drawRegionConnections(e,t=1){let i=this.debugDrawerUtils.drawRegionConnections(e,t);this.drawPrimitives(i)}drawRawContours(e,t=1){let i=this.debugDrawerUtils.drawRawContours(e,t);this.drawPrimitives(i)}drawContours(e,t=1){let i=this.debugDrawerUtils.drawContours(e,t);this.drawPrimitives(i)}drawPolyMesh(e){let t=this.debugDrawerUtils.drawPolyMesh(e);this.drawPrimitives(t)}drawPolyMeshDetail(e){let t=this.debugDrawerUtils.drawPolyMeshDetail(e);this.drawPrimitives(t)}drawNavMesh(e,t=0){let i=this.debugDrawerUtils.drawNavMesh(e,t);this.drawPrimitives(i)}drawNavMeshWithClosedList(e,t,i=0){let r=this.debugDrawerUtils.drawNavMeshWithClosedList(e,t,i);this.drawPrimitives(r)}drawNavMeshNodes(e){let t=this.debugDrawerUtils.drawNavMeshNodes(e);this.drawPrimitives(t)}drawNavMeshBVTree(e){let t=this.debugDrawerUtils.drawNavMeshBVTree(e);this.drawPrimitives(t)}drawNavMeshPortals(e){let t=this.debugDrawerUtils.drawNavMeshPortals(e);this.drawPrimitives(t)}drawNavMeshPolysWithFlags(e,t,i){let r=this.debugDrawerUtils.drawNavMeshPolysWithFlags(e,t,i);this.drawPrimitives(r)}drawNavMeshPoly(e,t,i){let r=this.debugDrawerUtils.drawNavMeshPoly(e,t,i);this.drawPrimitives(r)}reset(){for(let e of this.children)(e instanceof i.Mesh||e instanceof s.LineSegments2)&&e.geometry.dispose();this.clear()}dispose(){this.debugDrawerUtils.dispose(),this.reset(),this.pointGeometry.dispose(),this.triMaterial.dispose(),this.pointMaterial.dispose(),this.lineMaterial.dispose()}drawPoints(e){let t=this.pointGeometry,r=new i.InstancedMesh(t,this.pointMaterial,e.vertices.length/3);for(let t=0;t<e.vertices.length/7;t++){let[s,a,n,l,d,h]=e.vertices[t];r.setMatrixAt(t,new i.Matrix4().setPosition(s,a,n)),r.setColorAt(t,o.setRGB(l,d,h))}r.instanceMatrix.needsUpdate=!0,this.add(r)}drawLines(e){let t=new a.LineSegmentsGeometry,i=[],r=[];for(let t=0;t<e.vertices.length;t+=2){let[s,a,n,o,l,d]=e.vertices[t],[h,u,c,f,p,m]=e.vertices[t+1];i.push(s,a,n),i.push(h,u,c),r.push(o,l,d),r.push(f,p,m)}t.setPositions(i),t.setColors(r);let n=new s.LineSegments2(t,this.lineMaterial);this.add(n)}drawTris(e){let t=new i.BufferGeometry,r=new Float32Array(3*e.vertices.length),s=new Float32Array(3*e.vertices.length);for(let t=0;t<e.vertices.length;t++){let[i,a,n,o,l,d]=e.vertices[t];r[3*t+0]=i,r[3*t+1]=a,r[3*t+2]=n,s[3*t+0]=o,s[3*t+1]=l,s[3*t+2]=d}t.setAttribute("position",new i.BufferAttribute(r,3)),t.setAttribute("color",new i.BufferAttribute(s,3));let a=this.triMaterial,n=new i.Mesh(t,a);this.add(n)}drawQuads(e){let t=[],r=[];for(let i=0;i<e.vertices.length;i+=4)for(let[s,a,n,o,l,d]of[e.vertices[i],e.vertices[i+1],e.vertices[i+2],e.vertices[i],e.vertices[i+2],e.vertices[i+3]])t.push(s,a,n),r.push(o,l,d);let s=new i.BufferGeometry;s.setAttribute("position",new i.BufferAttribute(new Float32Array(t),3)),s.setAttribute("color",new i.BufferAttribute(new Float32Array(r),3));let a=this.triMaterial,n=new i.Mesh(s,a);this.add(n)}}class d extends i.Object3D{agentMeshes=new Map;constructor(e,t){super(),this.recastCrowd=e,this.agentMaterial=t?.agentMaterial??new i.MeshBasicMaterial({color:"red"}),this.update()}update(){let e=this.recastCrowd.getAgents(),t=new Set(this.agentMeshes.keys());for(let r of e){t.delete(r.agentIndex);let e=r.position(),s=r.velocity(),a=this.agentMeshes.get(r.agentIndex);void 0===a?(a=this.createAgentMesh(r),this.add(a),this.agentMeshes.set(r.agentIndex,a)):this.updateAgentGeometry(a,r),a.position.set(e.x,e.y+r.height/2,e.z),a.lookAt(new i.Vector3().copy(a.position).add(s))}for(let e of t){let t=this.agentMeshes.get(e);t&&(this.remove(t),this.agentMeshes.delete(e))}}createAgentMesh(e){let t=new i.Mesh;return t.material=this.agentMaterial,this.updateAgentGeometry(t,e),t.userData={radius:e.radius,height:e.height},t}updateAgentGeometry(e,t){if(e.userData.radius!==t.radius||e.userData.height!==t.height){let r=new i.CylinderGeometry(t.radius,t.radius,t.height);e.geometry.dispose(),e.geometry=r,e.userData.radius=t.radius,e.userData.height=t.height}}}class h extends i.Object3D{constructor(e,t){super(),this.navMesh=e,this.navMeshGeometry=new i.BufferGeometry,this.navMeshMaterial=t?.navMeshMaterial?t.navMeshMaterial:new i.MeshBasicMaterial({color:"orange",transparent:!0,opacity:.7,depthWrite:!1}),this.update(),this.mesh=new i.Mesh(this.navMeshGeometry,this.navMeshMaterial),this.add(this.mesh)}update(){let[e,t]=this.navMesh.getDebugNavMesh();this.navMeshGeometry.setAttribute("position",new i.BufferAttribute(Float32Array.from(e),3)),this.navMeshGeometry.setIndex(new i.BufferAttribute(Uint32Array.from(t),1)),this.navMeshGeometry.computeVertexNormals()}}class u extends i.Object3D{constructor(e,t){super(),this.offMeshConnections=e??[],this.entryCircleMaterial=t?.entryCircleMaterial??new i.MeshBasicMaterial({color:"green"}),this.exitCircleMaterial=t?.exitCircleMaterial??new i.MeshBasicMaterial({color:"blue"}),this.lineMaterial=t?.lineMaterial??new i.LineBasicMaterial({color:"red"}),this.update()}update(){for(let e of(this.clear(),this.offMeshConnections)){let t=new i.CircleGeometry(e.radius,16),r=new i.Mesh(t,this.entryCircleMaterial);r.position.copy(e.startPosition),r.position.y+=.001,r.rotation.x=-Math.PI/2,this.add(r);let s=new i.Mesh(t,e.bidirectional?this.entryCircleMaterial:this.exitCircleMaterial);s.position.copy(e.endPosition),s.position.y+=.001,s.rotation.x=-Math.PI/2,this.add(s);let a=new i.Vector3().copy(e.startPosition),n=new i.Vector3().copy(e.endPosition),o=new i.Vector3().addVectors(a,n).multiplyScalar(.5);o.y*=1.2;let l=new i.CatmullRomCurve3([a,o,n]).getPoints(50),d=new i.BufferGeometry().setFromPoints(l),h=new i.Line(d,this.lineMaterial);this.add(h)}}}class c extends i.Object3D{obstacleMeshes=new Map;constructor(e,t){super(),this.tileCache=e,this.obstacleMaterial=t?.obstacleMaterial?t.obstacleMaterial:new i.MeshBasicMaterial({color:"red",wireframe:!0,wireframeLinewidth:2}),this.update()}update(){let e=new Set(this.obstacleMeshes.keys());for(let[,t]of this.tileCache.obstacles){let r=this.obstacleMeshes.get(t);if(e.delete(t),!r){let{position:e}=t,r=new i.Mesh(void 0,this.obstacleMaterial);if(r.position.copy(e),"box"===t.type){let{halfExtents:e,angle:s}=t;r.geometry=new i.BoxGeometry(2*e.x,2*e.y,2*e.z),r.rotation.y=s}else if("cylinder"===t.type){let{radius:e,height:s}=t;r.geometry=new i.CylinderGeometry(e,e,s,16),r.position.y+=s/2}else throw Error(`Unknown obstacle type: ${t}`);this.add(r),this.obstacleMeshes.set(t,r)}}for(let t of e){let e=this.obstacleMeshes.get(t);e&&(this.remove(e),this.obstacleMeshes.delete(t))}}}let f=new i.Vector3,p=e=>{let t=[];for(let i of e){let e=i.geometry.attributes.position;if(!e||3!==e.itemSize)continue;i.updateMatrixWorld();let r=new Float32Array(e.array);for(let e=0;e<r.length;e+=3){let t=f.set(r[e],r[e+1],r[e+2]);i.localToWorld(t),r[e]=t.x,r[e+1]=t.y,r[e+2]=t.z}let s=i.geometry.getIndex()?.array;if(void 0===s){let t=[];for(let i=0;i<e.count;i++)t.push(i);s=t}t.push({positions:r,indices:s})}return(0,n.mergePositionsAndIndices)(t)},m=(e,t={},i=!1)=>{let[r,s]=p(e);return(0,n.generateSoloNavMesh)(r,s,t,i)},v=(e,t={},i=!1)=>{let[r,s]=p(e);return(0,n.generateTiledNavMesh)(r,s,t,i)},w=(e,t={},i=!1)=>{let[r,s]=p(e);return(0,n.generateTileCache)(r,s,t,i)};e.s(["CrowdHelper",()=>d,"DebugDrawer",()=>l,"NavMeshHelper",()=>h,"OffMeshConnectionsHelper",()=>u,"TileCacheHelper",()=>c,"getPositionsAndIndices",()=>p,"threeToSoloNavMesh",()=>m,"threeToTileCache",()=>w,"threeToTiledNavMesh",()=>v])},33474,97275,e=>{"use strict";e.i(96162),e.s([],33474),e.i(17127),e.s([],97275)},32845,e=>{"use strict";var t=e.i(19972),i=e.i(25206),r=e.i(24114),s=e.i(67217);let a=Math.floor(1666697916.565)%500,n=new class{constructor(){this.timer={value:0},this.timer_d2={value:0},this.timer_x2={value:0},this.scanTimer={value:0},this.aspect={value:0},this.invaspect={value:0},this.animationTimer={value:a},this.dpi={value:1},this.resolution={value:new r.Vector2(1,1)},this.invresolution={value:new r.Vector2(1,1)},this.record_size={value:new r.Vector2(1,1)},this.fog={value:new r.Vector2(0,49)},this.fogFadeColor={value:new r.Color(347507)},this.fogTexture={value:null},this.fogTextureEnabled={value:0},this.fogTextureCubeUVSize={value:new r.Vector3(0,0,0)},this.isDynamicRendering={value:0},this.isScreenShotRendering={value:0},this.shadowOnlyLightIndex={value:1},s.DEBUG&&(globalThis.shared=this),this.addEvents()}update(e){this.animationTimer.value+=e,this.timer.value+=e,this.timer_d2.value+=.5*e,this.timer_x2.value+=2*e,this.scanTimer.value+=e,this.dpi.value=s.DPI}resize(e,t){this.aspect.value=e/t,this.invaspect.value=1/(e/t),this.resolution.value.set(e,t),this.invresolution.value.set(1/e,1/t)}addEvents(){t.default.on(i.EngineEvents.PRE_RENDER,this.update.bind(this)),t.default.on(i.EngineEvents.RESIZE,this.resize.bind(this))}};e.s(["default",0,n])}]);