import{e as Y,O as Qe,B as Ee,x as Pe,y,U as ee,V as M,z as Z,J as $,N as ke,K as We,C as A,w as d,Q as De,k as je,X as qe,Y as Ke,Z as Xe,_ as Ye,$ as Ze,a0 as $e,A as Be,a1 as Je,a2 as et,a3 as tt,W as st,a as it,a4 as at,b as rt,R as ot,c as nt,a5 as lt,a6 as ce,a7 as ut,a8 as Ae,v as fe,T as ht,m as ze,j as ct,G as Fe,S as ft,a9 as dt,t as mt}from"./RoomEnvironment-DJttmSJU.js";const J={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class E{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pt=new Qe(-1,1,1,-1,0,1);class vt extends Ee{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}}const gt=new vt;class de{constructor(e){this._mesh=new Y(gt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ue extends E{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof y?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ee.clone(e.uniforms),this.material=new y({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new de(this.material)}render(e,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Re extends E{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,a){const n=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let r,f;this.inverse?(r=0,f=1):(r=1,f=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),t.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),t.buffers.stencil.setClear(f),t.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(n.EQUAL,1,4294967295),t.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),t.buffers.stencil.setLocked(!0)}}class xt extends E{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Mt{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const a=e.getSize(new M);this._width=a.width,this._height=a.height,i=new Z(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ue(J),this.copyPass.material.blending=ke,this.timer=new We}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let n=0,t=this.passes.length;n<t;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),r.needsSwap){if(a){const f=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}Re!==void 0&&(r instanceof Re?a=!0:r instanceof xt&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new M);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const a=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(a,n),this.renderTarget2.setSize(a,n);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(a,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bt extends E{constructor(e,i,a=null,n=null,t=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=a,this.clearColor=n,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new A}render(e,i,a){const n=e.autoClear;e.autoClear=!1;let t,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=n}}const Tt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new A(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class R extends E{constructor(e,i=1,a,n){super(),this.strength=i,this.radius=a,this.threshold=n,this.resolution=e!==void 0?new M(e.x,e.y):new M(256,256),this.clearColor=new A(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let t=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Z(t,r,{type:$,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const D=new Z(t,r,{type:$,depthBuffer:!1});D.texture.name="UnrealBloomPass.h"+h,D.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(D);const m=new Z(t,r,{type:$,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),t=Math.round(t/2),r=Math.round(r/2)}const f=Tt;this.highPassUniforms=ee.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new y({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];t=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new M(1/t,1/r),t=Math.round(t/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const C=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=C,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ee.clone(J.uniforms),this.blendMaterial=new y({uniforms:this.copyUniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader,premultipliedAlpha:!0,blending:De,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new A,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new de(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let a=Math.round(e/2),n=Math.round(i/2);this.renderTargetBright.setSize(a,n);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(a,n),this.renderTargetsVertical[t].setSize(a,n),this.separableBlurMaterials[t].uniforms.invSize.value=new M(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2)}render(e,i,a,n,t){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),t&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let f=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[l].uniforms.direction.value=R.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=R.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),f=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,t&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const i=[],a=e/3;for(let r=0;r<e;r++)i.push(.39894*Math.exp(-.5*r*r/(a*a))/a);const n=[],t=[];for(let r=1;r<e;r+=2){const f=i[r],l=r+1<e?i[r+1]:0,C=f+l;n.push((r*f+(r+1)*l)/C),t.push(C)}return new y({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new M(.5,.5)},direction:{value:new M(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:n},gaussianWeights:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new y({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}R.BlurDirectionX=new M(1,0);R.BlurDirectionY=new M(0,1);const X={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wt extends E{constructor(){super(),this.isOutputPass=!0,this.uniforms=ee.clone(X.uniforms),this.material=new qe({name:X.name,uniforms:this.uniforms,vertexShader:X.vertexShader,fragmentShader:X.fragmentShader}),this._fsQuad=new de(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ye?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ze?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$e?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Be?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Je?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===et?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _t=`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;function Ct(g,{projects:e,reduce:i=!1,mobile:a=!1,onHover:n,onOpen:t,onActive:r,onReady:f}){const l=new st({canvas:g,antialias:!1,powerPreference:"high-performance"}),C=Math.min(window.devicePixelRatio||1,a?1.5:1.75);l.setPixelRatio(C),l.toneMapping=Be,l.toneMappingExposure=.82;const h=new it;h.background=new A("#050409"),h.fog=new at("#06040c",.034);const D=new rt(l);h.environment=D.fromScene(new ot,.06).texture,h.environmentIntensity=.6;const m=new nt(42,1,.1,200);m.position.set(0,0,10);const H=9,B=-10,S=B-e.length*H-26,te=new lt([new d(0,.2,11),new d(0,0,4),new d(.3,.2,B+4),...e.map((s,o)=>new d(o%2?1.1:-1.1,Math.sin(o*1.3)*.5,B-o*H)),new d(0,.3,S+20),new d(0,0,S+11)]),U=a?32e3:9e4,me=new Float32Array(U*3),pe=new Float32Array(U*3),ve=new Float32Array(U),N=["#B04CFF","#FF4FA3","#7A5CFF","#36E0FF","#FF7A45","#E7A6FF","#5BFFB0"].map(s=>new A(s)),I=[];for(let s=8;s>S-6;s-=5.2){for(const o of[-1,1])I.push({c:new d(o*(6.5+Math.random()*5),(Math.random()-.5)*6,s+(Math.random()-.5)*4),r:1.8+Math.random()*2.4,hue:Math.random()*N.length|0});Math.random()<.35&&I.push({c:new d((Math.random()-.5)*4,6+Math.random()*3,s),r:1.5+Math.random()*2,hue:Math.random()*N.length|0})}I.push({c:new d(0,0,S),r:4.2,hue:1,ring:!0});const O=()=>{let s=0,o=0;for(;!s;)s=Math.random();for(;!o;)o=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*o)};for(let s=0;s<U;s++){const o=s<U*.08?null:I[Math.random()*I.length|0];let u,v,c;if(!o)u=(Math.random()-.5)*40,v=(Math.random()-.5)*24,c=10-Math.random()*(10-S+10);else if(o.ring){const T=Math.random()*Math.PI*2,w=o.r+O()*.35;u=o.c.x+Math.cos(T)*w,v=o.c.y+Math.sin(T)*w,c=o.c.z+O()*.4}else u=o.c.x+O()*o.r*.55,v=o.c.y+O()*o.r*.55,c=o.c.z+O()*o.r*.55;me.set([u,v,c],s*3);const p=N[o?(o.hue+(Math.random()<.25?1:0))%N.length:Math.random()*N.length|0].clone().offsetHSL((Math.random()-.5)*.06,0,(Math.random()-.5)*.2);pe.set([p.r,p.g,p.b],s*3),ve[s]=Math.random()}const Q=new Ee;Q.setAttribute("position",new ce(me,3)),Q.setAttribute("color",new ce(pe,3)),Q.setAttribute("rnd",new ce(ve,1));const k=new y({transparent:!0,depthWrite:!1,blending:De,vertexColors:!0,uniforms:{uTime:{value:0},uPixel:{value:C},uMouse:{value:new d(0,0,-100)},uBurst:{value:0}},vertexShader:`${_t}
      uniform float uTime; uniform float uPixel; uniform vec3 uMouse; uniform float uBurst;
      attribute float rnd; varying vec3 vColor; varying float vAlpha;
      void main(){
        vec3 p = position;
        float t = uTime * 0.12;
        p += vec3(snoise(p * 0.18 + t), snoise(p * 0.18 + 11.0 + t), snoise(p * 0.18 + 23.0 - t)) * (0.55 + rnd * 0.5);
        vec3 d = p - uMouse; float dist = length(d);
        p += normalize(d + 0.0001) * smoothstep(3.2, 0.0, dist) * (1.4 + uBurst * 3.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float size = (0.6 + rnd * 1.6) * (1.0 + step(0.985, rnd) * 2.5);
        gl_PointSize = size * uPixel * (34.0 / -mv.z);
        vColor = color * (0.65 + 0.6 * sin(uTime * (0.6 + rnd) + rnd * 40.0) * 0.5 + 0.35);
        vAlpha = smoothstep(60.0, 8.0, -mv.z) * smoothstep(0.2, 2.0, -mv.z);
      }`,fragmentShader:`varying vec3 vColor; varying float vAlpha;
      void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); float a = smoothstep(0.5, 0.0, d); a *= a;
        gl_FragColor = vec4(vColor * (0.8 + 0.6 * smoothstep(0.18, 0.0, d)), a * vAlpha * 0.75); }`});h.add(new ut(Q,k));const Ne=new Ae({color:"#8f86c9",metalness:1,roughness:.22,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessRange:[180,900],clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.55}),ge=(s,o)=>{const u=new Fe,v=new ze(1.5,.42,.9,6,.18);for(let c=0;c<s;c++){const x=new Y(v,Ne),p=c/s;x.position.set(Math.sin(p*Math.PI*2)*.35,(p-.5)*s*.52,Math.cos(p*Math.PI*2)*.2),x.rotation.set(Math.sin(c*.7)*.25,p*Math.PI*2.4,Math.cos(c*.5)*.2),x.scale.setScalar(.85+Math.sin(c*.9)*.18),u.add(x)}return u.scale.setScalar(o),u},W=ge(a?16:22,.9);W.position.set(a?2.4:4.4,0,-2.5),h.add(W);const j=ge(a?14:18,.8);j.position.set(0,0,S),h.add(j);const se=new fe("#ff6cc8",12,30);se.position.set(-4,3,2),h.add(se);const xe=new fe("#5ad8ff",9,30);xe.position.set(5,-2,-4),h.add(xe);const Me=new fe("#b46bff",12,40);Me.position.set(0,2,S+5),h.add(Me);const Ie=new ht,Oe=new ze(6.4,4.2,.22,6,.32),Le=new Ae({color:"#16121f",metalness:.2,roughness:.25,iridescence:.8,iridescenceThicknessRange:[200,700],clearcoat:1,transparent:!0,opacity:.92}),Ge=new ct(6,3.8,1,1),ie=[];e.forEach((s,o)=>{const u=new Fe,v=o%2?1:-1;u.position.set(v*4.9,Math.sin(o*1.3)*.5+.2,B-o*H-3),u.scale.setScalar(.82),u.rotation.y=-v*.5,u.add(new Y(Oe,Le));const c=Ie.load(s.image);c.colorSpace=ft,c.anisotropy=4;const x=new y({uniforms:{uMap:{value:c},uTime:{value:0},uHover:{value:0},uTint:{value:new A(s.accent)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D uMap; uniform float uTime; uniform float uHover; uniform vec3 uTint; varying vec2 vUv;
        float h(float n){ return fract(sin(n) * 43758.5453); }
        void main(){
          vec2 uv = vUv;
          float band = step(0.82, h(floor(uv.y * 26.0) + floor(uTime * 12.0)));
          uv.x += (h(floor(uv.y * 60.0) + floor(uTime * 20.0)) - 0.5) * 0.06 * band * uHover;
          float s = 0.004 + 0.012 * uHover;
          vec3 c = vec3(texture2D(uMap, uv + vec2(s, 0.0)).r, texture2D(uMap, uv).g, texture2D(uMap, uv - vec2(s, 0.0)).b);
          c *= 0.82 + 0.18 * sin(uv.y * 900.0 + uTime * 6.0) * uHover + 0.18;
          c = mix(c, c * uTint * 1.6, 0.12 * uHover);
          float edge = smoothstep(0.0, 0.04, uv.x) * smoothstep(1.0, 0.96, uv.x) * smoothstep(0.0, 0.05, uv.y) * smoothstep(1.0, 0.95, uv.y);
          gl_FragColor = vec4(c * (0.5 + 0.35 * uHover) * edge, 1.0);
        }`}),p=new Y(Ge,x);p.position.z=.125,p.userData={index:o},u.add(p),u.userData={base:u.position.clone(),rotY:u.rotation.y,mat:x,hover:0,index:o},h.add(u),ie.push(u)});const z=new Mt(l);z.addPass(new bt(h,m));const be=new R(new M(1,1),a?.38:.45,.5,.86);z.addPass(be);const ae=new Ue({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmount:{value:.0016},uVel:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uAmount; uniform float uVel; varying vec2 vUv;
      float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 d = vUv - 0.5; float r = dot(d, d);
        float a = uAmount + abs(uVel) * 0.004;
        vec3 c = vec3(texture2D(tDiffuse, vUv + d * a * (1.0 + r * 8.0)).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d * a * (1.0 + r * 8.0)).b);
        c += (rand(vUv * 900.0 + uTime) - 0.5) * 0.06;
        c *= smoothstep(0.95, 0.25, r * 1.8);
        gl_FragColor = vec4(c, 1.0);
      }`});z.addPass(ae),z.addPass(new wt);const Te=()=>{const s=window.innerWidth,o=window.innerHeight;l.setSize(s,o,!1),z.setSize(s,o),be.setSize(s*.5,o*.5),m.aspect=s/o,m.fov=s<760?58:42,m.updateProjectionMatrix()};Te(),window.addEventListener("resize",Te);const L=new M(0,0),b=new M(0,0),re=new mt;let F=-1,q=0;window.addEventListener("pointermove",s=>{L.x=s.clientX/window.innerWidth*2-1,L.y=-(s.clientY/window.innerHeight)*2+1},{passive:!0}),g.addEventListener("click",()=>{q=1,F>-1&&t&&t(F)});const Ve=ie.map(s=>s.children[1]);let P=0,oe=0,we=0,ne=!0,G=0;const V=new d,K=new d,_e=new dt,ye=new d,He=performance.now();function le(){if(G=0,!ne)return;const s=(performance.now()-He)/1e3,o=P;P+=(oe-P)*(i?1:.06),we=(P-o)*60;const u=Math.min(.999,P);te.getPointAt(u,V),te.getPointAt(Math.min(1,u+.02),K),b.x+=(L.x-b.x)*.05,b.y+=(L.y-b.y)*.05,m.position.set(V.x+b.x*.6,V.y+b.y*.4,V.z),m.lookAt(K.x+b.x*1.6,K.y+b.y*1,K.z),m.rotation.z+=-b.x*.03,k.uniforms.uTime.value=i?0:s,_e.setFromNormalAndCoplanarPoint(m.getWorldDirection(V).negate(),m.position.clone().add(m.getWorldDirection(new d).multiplyScalar(7))),re.setFromCamera(L,m),re.ray.intersectPlane(_e,ye)&&k.uniforms.uMouse.value.copy(ye),q*=.92,k.uniforms.uBurst.value=q,W.rotation.y=s*.25,W.position.y=Math.sin(s*.6)*.2,j.rotation.y=-s*.2,j.rotation.z=Math.sin(s*.3)*.2;const v=re.intersectObjects(Ve,!1),c=v.length?v[0].object.userData.index:-1;c!==F&&(F=c,n&&n(F));let x=0,p=1/0;ie.forEach((T,w)=>{const _=T.userData;_.hover+=((w===F?1:0)-_.hover)*.1,T.position.y=_.base.y+Math.sin(s*.7+w)*.18,T.rotation.y=_.rotY+Math.sin(s*.4+w)*.04+b.x*.08,T.rotation.x=Math.sin(s*.5+w*2)*.03-b.y*.05,T.scale.setScalar(.82*(1+_.hover*.04)),_.mat.uniforms.uTime.value=s,_.mat.uniforms.uHover.value=_.hover;const Se=Math.abs(T.position.z-m.position.z+6);Se<p&&(p=Se,x=w)}),r&&r(x,P),ae.uniforms.uTime.value=s,ae.uniforms.uVel.value=we,se.position.x=-4+Math.sin(s*.5)*2,z.render(),(!i||Math.abs(oe-P)>5e-4)&&(G=requestAnimationFrame(le))}let ue=!1;g.style.opacity="0",g.style.transition="opacity 1.1s ease";const Ce=()=>{ue||(ue=!0,G=requestAnimationFrame(le),requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.opacity="1",f&&f()})))};(l.compileAsync?l.compileAsync(h,m):Promise.resolve()).then(Ce,Ce);const he=()=>{ue&&!G&&(G=requestAnimationFrame(le))};return document.addEventListener("visibilitychange",()=>{ne=!document.hidden,ne&&he()}),{setProgress(s){oe=Math.max(0,Math.min(1,s)),he()},projectAt(s){const o=B-s*H-3+7;let u=0,v=1/0;for(let c=0;c<=200;c++){const x=te.getPointAt(c/200).z,p=Math.abs(x-o);p<v&&(v=p,u=c/200)}return u},burst(){q=1,he()}}}export{Ct as createWorld};
