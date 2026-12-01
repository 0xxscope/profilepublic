import{M as X,O as Ge,B as ze,F as Ce,S,U as J,V as x,W as Y,H as Z,N as Ve,T as He,C as z,a as f,A as Re,b as Qe,R as ke,c as We,d as je,L as qe,e as Ke,f as Xe,g as Fe,h as Ye,i as Ze,j as $e,k as Je,l as et,m as tt,P as st,n as it,o as rt,p as at,q as ue,r as ot,s as ye,t as he,u as nt,v as Se,w as lt,G as Pe,x as ut,y as ht,z as ct}from"./RoomEnvironment-DnqKfhx5.js";const $={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class D{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ft=new Ge(-1,1,1,-1,0,1);class dt extends ze{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}}const mt=new dt;class ce{constructor(e){this._mesh=new X(mt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ft)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ee extends D{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof S?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=J.clone(e.uniforms),this.material=new S({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ce(this.material)}render(e,i,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ae extends D{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,r){const n=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let a,u;this.inverse?(a=0,u=1):(a=1,u=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),t.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),t.buffers.stencil.setClear(u),t.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(n.EQUAL,1,4294967295),t.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),t.buffers.stencil.setLocked(!0)}}class pt extends D{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class vt{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const r=e.getSize(new x);this._width=r.width,this._height=r.height,i=new Y(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Z}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ee($),this.copyPass.material.blending=Ve,this.timer=new He}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let r=!1;for(let n=0,t=this.passes.length;n<t;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),a.needsSwap){if(r){const u=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}Ae!==void 0&&(a instanceof Ae?r=!0:a instanceof pt&&(r=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new x);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const r=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(r,n),this.renderTarget2.setSize(r,n);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(r,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gt extends D{constructor(e,i,r=null,n=null,t=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=r,this.clearColor=n,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,i,r){const n=e.autoClear;e.autoClear=!1;let t,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const xt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class E extends D{constructor(e,i=1,r,n){super(),this.strength=i,this.radius=r,this.threshold=n,this.resolution=e!==void 0?new x(e.x,e.y):new x(256,256),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let t=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Y(t,a,{type:Z,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let b=0;b<this.nMips;b++){const p=new Y(t,a,{type:Z,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+b,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const _=new Y(t,a,{type:Z,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+b,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),t=Math.round(t/2),a=Math.round(a/2)}const u=xt;this.highPassUniforms=J.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new S({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];t=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let b=0;b<this.nMips;b++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[b])),this.separableBlurMaterials[b].uniforms.invSize.value=new x(1/t,1/a),t=Math.round(t/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new f(1,1,1),new f(1,1,1),new f(1,1,1),new f(1,1,1),new f(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=J.clone($.uniforms),this.blendMaterial=new S({uniforms:this.copyUniforms,vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,premultipliedAlpha:!0,blending:Re,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new ce(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let r=Math.round(e/2),n=Math.round(i/2);this.renderTargetBright.setSize(r,n);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(r,n),this.renderTargetsVertical[t].setSize(r,n),this.separableBlurMaterials[t].uniforms.invSize.value=new x(1/r,1/n),r=Math.round(r/2),n=Math.round(n/2)}render(e,i,r,n,t){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),t&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let u=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[c].uniforms.direction.value=E.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=E.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),u=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,t&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const i=[],r=e/3;for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(r*r))/r);const n=[],t=[];for(let a=1;a<e;a+=2){const u=i[a],c=a+1<e?i[a+1]:0,m=u+c;n.push((a*u+(a+1)*c)/m),t.push(m)}return new S({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new x(.5,.5)},direction:{value:new x(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:n},gaussianWeights:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new S({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}E.BlurDirectionX=new x(1,0);E.BlurDirectionY=new x(0,1);const K={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Mt extends D{constructor(){super(),this.isOutputPass=!0,this.uniforms=J.clone(K.uniforms),this.material=new ke({name:K.name,uniforms:this.uniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this._fsQuad=new ce(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qe?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ke?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ye?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ze?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$e&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const bt=`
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
return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;function wt(M,{projects:e,reduce:i=!1,mobile:r=!1,onHover:n,onOpen:t,onActive:a}){const u=new Je({canvas:M,antialias:!1,powerPreference:"high-performance"}),c=Math.min(window.devicePixelRatio||1,r?1.5:1.75);u.setPixelRatio(c),u.toneMapping=Fe,u.toneMappingExposure=.82;const m=new et;m.background=new z("#050409"),m.fog=new tt("#06040c",.034);const b=new st(u);m.environment=b.fromScene(new it,.06).texture,m.environmentIntensity=.6;const p=new rt(42,1,.1,200);p.position.set(0,0,10);const _=9,B=-10,P=B-e.length*_-26,ee=new at([new f(0,.2,11),new f(0,0,4),new f(.3,.2,B+4),...e.map((s,o)=>new f(o%2?1.1:-1.1,Math.sin(o*1.3)*.5,B-o*_)),new f(0,.3,P+20),new f(0,0,P+11)]),U=r?32e3:9e4,fe=new Float32Array(U*3),de=new Float32Array(U*3),me=new Float32Array(U),N=["#B04CFF","#FF4FA3","#7A5CFF","#36E0FF","#FF7A45","#E7A6FF","#5BFFB0"].map(s=>new z(s)),I=[];for(let s=8;s>P-6;s-=5.2){for(const o of[-1,1])I.push({c:new f(o*(6.5+Math.random()*5),(Math.random()-.5)*6,s+(Math.random()-.5)*4),r:1.8+Math.random()*2.4,hue:Math.random()*N.length|0});Math.random()<.35&&I.push({c:new f((Math.random()-.5)*4,6+Math.random()*3,s),r:1.5+Math.random()*2,hue:Math.random()*N.length|0})}I.push({c:new f(0,0,P),r:4.2,hue:1,ring:!0});const L=()=>{let s=0,o=0;for(;!s;)s=Math.random();for(;!o;)o=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*o)};for(let s=0;s<U;s++){const o=s<U*.08?null:I[Math.random()*I.length|0];let l,v,h;if(!o)l=(Math.random()-.5)*40,v=(Math.random()-.5)*24,h=10-Math.random()*(10-P+10);else if(o.ring){const w=Math.random()*Math.PI*2,C=o.r+L()*.35;l=o.c.x+Math.cos(w)*C,v=o.c.y+Math.sin(w)*C,h=o.c.z+L()*.4}else l=o.c.x+L()*o.r*.55,v=o.c.y+L()*o.r*.55,h=o.c.z+L()*o.r*.55;fe.set([l,v,h],s*3);const d=N[o?(o.hue+(Math.random()<.25?1:0))%N.length:Math.random()*N.length|0].clone().offsetHSL((Math.random()-.5)*.06,0,(Math.random()-.5)*.2);de.set([d.r,d.g,d.b],s*3),me[s]=Math.random()}const H=new ze;H.setAttribute("position",new ue(fe,3)),H.setAttribute("color",new ue(de,3)),H.setAttribute("rnd",new ue(me,1));const Q=new S({transparent:!0,depthWrite:!1,blending:Re,vertexColors:!0,uniforms:{uTime:{value:0},uPixel:{value:c},uMouse:{value:new f(0,0,-100)},uBurst:{value:0}},vertexShader:`${bt}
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
        gl_FragColor = vec4(vColor * (0.8 + 0.6 * smoothstep(0.18, 0.0, d)), a * vAlpha * 0.75); }`});m.add(new ot(H,Q));const De=new ye({color:"#8f86c9",metalness:1,roughness:.22,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessRange:[180,900],clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.55}),pe=(s,o)=>{const l=new Pe,v=new Se(1.5,.42,.9,6,.18);for(let h=0;h<s;h++){const g=new X(v,De),d=h/s;g.position.set(Math.sin(d*Math.PI*2)*.35,(d-.5)*s*.52,Math.cos(d*Math.PI*2)*.2),g.rotation.set(Math.sin(h*.7)*.25,d*Math.PI*2.4,Math.cos(h*.5)*.2),g.scale.setScalar(.85+Math.sin(h*.9)*.18),l.add(g)}return l.scale.setScalar(o),l},k=pe(r?16:22,.9);k.position.set(r?2.4:4.4,0,-2.5),m.add(k);const W=pe(r?14:18,.8);W.position.set(0,0,P),m.add(W);const te=new he("#ff6cc8",12,30);te.position.set(-4,3,2),m.add(te);const ve=new he("#5ad8ff",9,30);ve.position.set(5,-2,-4),m.add(ve);const ge=new he("#b46bff",12,40);ge.position.set(0,2,P+5),m.add(ge);const Be=new nt,Ue=new Se(6.4,4.2,.22,6,.32),Ne=new ye({color:"#16121f",metalness:.2,roughness:.25,iridescence:.8,iridescenceThicknessRange:[200,700],clearcoat:1,transparent:!0,opacity:.92}),Ie=new lt(6,3.8,1,1),se=[];e.forEach((s,o)=>{const l=new Pe,v=o%2?1:-1;l.position.set(v*4.9,Math.sin(o*1.3)*.5+.2,B-o*_-3),l.scale.setScalar(.82),l.rotation.y=-v*.5,l.add(new X(Ue,Ne));const h=Be.load(s.image);h.colorSpace=ut,h.anisotropy=4;const g=new S({uniforms:{uMap:{value:h},uTime:{value:0},uHover:{value:0},uTint:{value:new z(s.accent)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D uMap; uniform float uTime; uniform float uHover; uniform vec3 uTint; varying vec2 vUv;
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
        }`}),d=new X(Ie,g);d.position.z=.125,d.userData={index:o},l.add(d),l.userData={base:l.position.clone(),rotY:l.rotation.y,mat:g,hover:0,index:o},m.add(l),se.push(l)});const R=new vt(u);R.addPass(new gt(m,p));const xe=new E(new x(1,1),r?.38:.45,.5,.86);R.addPass(xe);const ie=new Ee({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmount:{value:.0016},uVel:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uAmount; uniform float uVel; varying vec2 vUv;
      float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 d = vUv - 0.5; float r = dot(d, d);
        float a = uAmount + abs(uVel) * 0.004;
        vec3 c = vec3(texture2D(tDiffuse, vUv + d * a * (1.0 + r * 8.0)).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d * a * (1.0 + r * 8.0)).b);
        c += (rand(vUv * 900.0 + uTime) - 0.5) * 0.06;
        c *= smoothstep(0.95, 0.25, r * 1.8);
        gl_FragColor = vec4(c, 1.0);
      }`});R.addPass(ie),R.addPass(new Mt);const Me=()=>{const s=window.innerWidth,o=window.innerHeight;u.setSize(s,o,!1),R.setSize(s,o),xe.setSize(s*.5,o*.5),p.aspect=s/o,p.fov=s<760?58:42,p.updateProjectionMatrix()};Me(),window.addEventListener("resize",Me);const O=new x(0,0),T=new x(0,0),re=new ct;let F=-1,j=0;window.addEventListener("pointermove",s=>{O.x=s.clientX/window.innerWidth*2-1,O.y=-(s.clientY/window.innerHeight)*2+1},{passive:!0}),M.addEventListener("click",()=>{j=1,F>-1&&t&&t(F)});const Le=se.map(s=>s.children[1]);let A=0,ae=0,be=0,oe=!0,G=0;const V=new f,q=new f,Te=new ht,we=new f,Oe=performance.now();function ne(){if(G=0,!oe)return;const s=(performance.now()-Oe)/1e3,o=A;A+=(ae-A)*(i?1:.06),be=(A-o)*60;const l=Math.min(.999,A);ee.getPointAt(l,V),ee.getPointAt(Math.min(1,l+.02),q),T.x+=(O.x-T.x)*.05,T.y+=(O.y-T.y)*.05,p.position.set(V.x+T.x*.6,V.y+T.y*.4,V.z),p.lookAt(q.x+T.x*1.6,q.y+T.y*1,q.z),p.rotation.z+=-T.x*.03,Q.uniforms.uTime.value=i?0:s,Te.setFromNormalAndCoplanarPoint(p.getWorldDirection(V).negate(),p.position.clone().add(p.getWorldDirection(new f).multiplyScalar(7))),re.setFromCamera(O,p),re.ray.intersectPlane(Te,we)&&Q.uniforms.uMouse.value.copy(we),j*=.92,Q.uniforms.uBurst.value=j,k.rotation.y=s*.25,k.position.y=Math.sin(s*.6)*.2,W.rotation.y=-s*.2,W.rotation.z=Math.sin(s*.3)*.2;const v=re.intersectObjects(Le,!1),h=v.length?v[0].object.userData.index:-1;h!==F&&(F=h,n&&n(F));let g=0,d=1/0;se.forEach((w,C)=>{const y=w.userData;y.hover+=((C===F?1:0)-y.hover)*.1,w.position.y=y.base.y+Math.sin(s*.7+C)*.18,w.rotation.y=y.rotY+Math.sin(s*.4+C)*.04+T.x*.08,w.rotation.x=Math.sin(s*.5+C*2)*.03-T.y*.05,w.scale.setScalar(.82*(1+y.hover*.04)),y.mat.uniforms.uTime.value=s,y.mat.uniforms.uHover.value=y.hover;const _e=Math.abs(w.position.z-p.position.z+6);_e<d&&(d=_e,g=C)}),a&&a(g,A),ie.uniforms.uTime.value=s,ie.uniforms.uVel.value=be,te.position.x=-4+Math.sin(s*.5)*2,R.render(),(!i||Math.abs(ae-A)>5e-4)&&(G=requestAnimationFrame(ne))}G=requestAnimationFrame(ne);const le=()=>{G||(G=requestAnimationFrame(ne))};return document.addEventListener("visibilitychange",()=>{oe=!document.hidden,oe&&le()}),{setProgress(s){ae=Math.max(0,Math.min(1,s)),le()},projectAt(s){const o=B-s*_-3+7;let l=0,v=1/0;for(let h=0;h<=200;h++){const g=ee.getPointAt(h/200).z,d=Math.abs(g-o);d<v&&(v=d,l=h/200)}return l},burst(){j=1,le()}}}export{wt as createWorld};
