import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,I as s,K as c,L as l,M as u,N as d,O as f,P as p,R as m,S as h,T as g,U as _,V as v,W as y,_ as b,a as x,b as S,c as C,d as w,f as T,g as E,h as D,i as O,j as k,k as A,l as j,m as M,p as N,s as P,t as F,u as I,v as L,w as R,x as z,y as B,z as V}from"./three-vendor-BhW7WiW_.js";var H={waterLevel:1,seed:2718,rocks:72,waveStrength:.65,speed:1,waveSets:{period:27,mainCenter:.3,mainWidth:.16,secondCenter:.68,secondWidth:.12,secondStrength:.65},surf:{interval:14,separation:3.6,speed:3.4,height:.48,width:1.45,direction:[.28,.96]},absorption:[.055,.012,.008],deepColor:[.18,.36,.38],sssColor:[.34,.58,.44],quality:{auto:{dpr:2,pixels:35e5,refraction:.85,segments:128},high:{dpr:2,pixels:7e6,refraction:1,segments:160},low:{dpr:1,pixels:8e5,refraction:.6,segments:64}},dynamicScale:{enabled:!0,min:.5,max:1,targetMs:16.6,sampleCount:45,cooldownMs:1800}};function U(e){let t=e.attributes.position,n=e=>Math.abs(e)<=16?e:Math.sign(e)*(16+((Math.abs(e)-16)/4)**2*130);for(let e=0;e<t.count;e++)t.setX(e,n(t.getX(e))),t.setZ(e,n(t.getZ(e)))}function W(e,t=16777215){let n=e.index?e.toNonIndexed():e.clone();n.attributes.normal||n.computeVertexNormals();let r=n.attributes.position.count;if(!n.attributes.color){let e=new w(t),i=new Float32Array(r*3);for(let t=0;t<r;t++)i[t*3]=e.r,i[t*3+1]=e.g,i[t*3+2]=e.b;n.setAttribute(`color`,new P(i,3))}return n}function G(e,t=16777215){let n=e.map(e=>W(e,t)),r=0;for(let e of n)r+=e.attributes.position.count;let i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*3),s=0;for(let e of n)i.set(e.attributes.position.array,s*3),a.set(e.attributes.normal.array,s*3),o.set(e.attributes.color.array,s*3),s+=e.attributes.position.count,e.dispose();let c=new C;return c.setAttribute(`position`,new P(i,3)),c.setAttribute(`normal`,new P(a,3)),c.setAttribute(`color`,new P(o,3)),c}function K(e,t){let n=new C;return n.setAttribute(`position`,new b(e.flat(),3)),n.computeVertexNormals(),W(n,t)}function q(e,t){return-.18-.42*Math.exp(-(e*e+t*t)/38)+.16*Math.sin(e*.35)*Math.sin(t*.3)+.1*Math.sin(e*1.1+1.7)*Math.sin(t*.9+.6)}function ee(e){let t=e;return function(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}}function te(e){let{timeU:t,surfFrontU:n,waveEnvelopeU:r,gains:i}=e;function a(){let{interval:e,separation:r,speed:i}=H.surf,a=t.value+5,o=t=>(t%e+e)%e*i-e*i*.5;n.value.set(o(a),o(a-r))}function o(e){let t=H.waveSets,n=(e%t.period+t.period)%t.period/t.period,r=Math.exp(-(((n-t.mainCenter)/t.mainWidth)**2)),i=t.secondStrength*Math.exp(-(((n-t.secondCenter)/t.secondWidth)**2));return Math.min(1,Math.max(r,i))}function s(){let e=o(t.value);r.value=e,i.chop=.42+1.73*e,i.swell=.75+.6*e}return{updateSurf:a,updateWaveEnvelope:s}}function ne(e){let{sunDir:n,horizonColor:i,nightU:a,scene:o}=e,s=new V({side:1,depthWrite:!1,uniforms:{uSunDir:{value:n},uHorizonColor:{value:i},uNight:a},vertexShader:`
    varying vec3 vDir;
    void main() {
      vDir = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform vec3 uSunDir;
    uniform vec3 uHorizonColor;
    uniform float uNight;
    varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir);
      float t = clamp(d.y, 0.0, 1.0);
      vec3 skyTop = mix(vec3(0.22, 0.52, 0.76), vec3(0.025, 0.075, 0.13), uNight);
      vec3 col = mix(uHorizonColor, skyTop, pow(t, 0.7)) * mix(1.15, .88, uNight);
      // A restrained warm band gives the water the late-day atmosphere of the
      // reference scenes without replacing Out of Office's cool palette.
      float horizonGlow = pow(1.0 - t, 7.0) * 0.14;
      col += vec3(1.0, 0.55, 0.30) * horizonGlow * (1.0 - uNight);
      col += vec3(1.0, 0.96, 0.88) * pow(max(dot(d, uSunDir), 0.0), 380.0) * mix(1.2, .12, uNight);
      col += vec3(1.0, 0.90, 0.78) * pow(max(dot(d, uSunDir), 0.0), 12.0) * mix(.18, .03, uNight);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `}),c=new r(new t(180,32,16),s);c.renderOrder=-1,c.layers.enable(1),o.add(c)}function J(e){let t=window.AudioContext||window.webkitAudioContext;if(!t)throw Error(`Ocean sound is not supported by this browser.`);let n=new t({latencyHint:`playback`});try{let t=22050,r=H.surf.interval,i=Math.round(t*r),a=n.createBuffer(2,i,t);for(let e=0;e<2;e++){let n=a.getChannelData(e),r=1406+e*7919,o=0,s=0,c=(e,t,n)=>{let r=g.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},l=(e,t)=>c(t-2.25,t-.05,e)*Math.exp(-Math.max(0,e-t)*.52);for(let i=0;i<n.length;i++){r=Math.imul(r,1664525)+1013904223>>>0;let a=r/2147483648-1,c=i/t;o+=.018*(a-o),s+=.14*(a-s);let u=a-s,d=Math.min(1,l(c,2)+.88*l(c,2+H.surf.separation)),f=.72+.18*Math.sin(c*2.17+e*.7)+.1*Math.sin(c*3.91+e*1.3),p=o*(.12+.28*d),m=(s-o*.22)*(.045+.3*d),h=u*(.012+.19*d)*f,g=p+m+h;n[i]=Math.tanh(g*1.8)/1.8}let u=1985;for(let e=0;e<u;e++){let t=e/u,r=i-u+e;n[r]=n[r]*(1-t)+n[e]*t}}let o=n.createBufferSource();o.buffer=a,o.loop=!0;let s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.value=220,s.Q.value=.5;let c=n.createBiquadFilter();c.type=`peaking`,c.frequency.value=175,c.Q.value=.8,c.gain.value=2;let l=n.createGain();l.gain.value=.12;let u=n.createBiquadFilter();u.type=`highpass`,u.frequency.value=280,u.Q.value=.5;let d=n.createBiquadFilter();d.type=`lowpass`,d.frequency.value=1100,d.Q.value=.5;let f=n.createBiquadFilter();f.type=`peaking`,f.frequency.value=1800,f.Q.value=.75,f.gain.value=2;let p=n.createGain();p.gain.value=.025;let m=n.createGain();m.gain.value=0;let h=n.createDynamicsCompressor();return h.threshold.value=-12,h.knee.value=20,h.ratio.value=8,o.connect(s).connect(c).connect(l).connect(m),o.connect(u).connect(d).connect(f).connect(p).connect(m),m.connect(h).connect(n.destination),o.playbackRate.value=H.speed,o.start(0,e.value%r),{context:n,source:o,buffer:a,bodyFilter:s,bodyFormant:c,bodyGain:l,washHighpass:u,washFilter:d,washFormant:f,washGain:p,master:m,limiter:h}}catch(e){try{n.close()}catch{}throw e}}function re(e){let{onStatus:t,camera:n,waveEnvelopeU:r,surfFrontU:i,timeU:a}=e,o=null,s=0,c=0,l=-1/0;function u(){return e.soundEnabled&&e.running&&!e.disposed}function d(){if(!e.disposed&&(e.soundEnabled=!1,t({kind:`sound-failed`,message:`The ocean sound could not start in this browser.`}),o)){o.master.gain.setValueAtTime(0,o.context.currentTime);try{o.context.suspend()}catch{}}}function f(e=!1){if(!o||!u()||o.context.state!==`running`)return;let{context:t,bodyGain:a,bodyFilter:s,bodyFormant:c,washGain:d,washFilter:f,washFormant:p}=o,m=t.currentTime;if(!e&&m-l<.05)return;l=m;let[h,g]=H.surf.direction,_=Math.hypot(h,g),v=(n.position.x*h+n.position.z*g)/_,y=e=>Math.exp(-((e/(e<0?3.8:7.5))**2)),b=r.value,x=y(i.value.x-v)+.78*y(i.value.y-v),S=Math.min(1,x*(.55+.7*b)+b*.3);a.gain.setTargetAtTime(.1+S*.2,m,.18),s.frequency.setTargetAtTime(180+S*100,m,.2),c.frequency.setTargetAtTime(135+S*70,m,.2),c.gain.setTargetAtTime(1.5+S*1.5,m,.2),d.gain.setTargetAtTime(.02+S*.42,m,.12),f.frequency.setTargetAtTime(1200+S*2e3,m,.2),p.frequency.setTargetAtTime(1300+S*1300,m,.2),p.gain.setTargetAtTime(1+S*2,m,.18)}function p(){if(!o||o.context.state===`closed`)return;let t=++s;clearTimeout(c);let{context:n,master:r}=o;u()?n.resume().then(()=>{t!==s||!u()||(f(!0),r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(.4*.7*(e.mode===`explore`?1:.8),n.currentTime,.09))}).catch(()=>{t===s&&d()}):(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.04),c=setTimeout(()=>{if(t===s&&!u()&&n.state!==`closed`)try{n.suspend()}catch{}},240))}function m(){if(++s,clearTimeout(c),!o)return;let{context:e,source:t}=o;try{t.stop()}catch{}for(let e of Object.values(o))if(e&&e.disconnect)try{e.disconnect()}catch{}try{e.close()}catch{}o=null}function h(){if(!(!e.soundEnabled||e.disposed))try{o||(o=J(a)),p()}catch{d()}}return{updateOceanAudio:f,syncOceanAudio:p,disposeOceanAudio:m,armAudio:h}}function ie(e){let{timeU:t,waterLevelU:i,scene:a}=e,o=document.createElement(`canvas`);o.width=o.height=1024;let c=o.getContext(`2d`);c.fillStyle=`#fff`,c.fillRect(0,0,1024,1024);let l=new j(o);l.flipY=!1;function u(){let e=new Uint8Array(16384*4),t=(e,t,n)=>{let r=Math.imul(e%n+37,374761393)^Math.imul(t%n+91,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967295};function r(e,n,r){let i=e/128*r,a=n/128*r,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=t(o,s,r)*(1-c)+t(o+1,s,r)*c,d=t(o,s+1,r)*(1-c)+t(o+1,s+1,r)*c;return u*(1-l)+d*l}for(let t=0;t<128;t++)for(let n=0;n<128;n++){let i=(t*128+n)*4;e[i]=Math.round(r(n,t,16)*255),e[i+1]=Math.round(r(n,t,64)*255),e[i+2]=Math.round(r(n,t,32)*255),e[i+3]=255}let i=new N(e,128,128);return i.wrapS=i.wrapT=s,i.magFilter=n,i.minFilter=R,i.generateMipmaps=!0,i.needsUpdate=!0,i}let f=u();function p(e,n=!1){e.customProgramCacheKey=()=>n?`bed-caustics-v10`:`rock-caustics-v10`,e.onBeforeCompile=e=>{e.uniforms.uTime=t,e.uniforms.uWaterLevel=i,n&&(e.uniforms.tBedShade={value:l}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCausticPos;`).replace(`#include <project_vertex>`,`
        vec4 causticPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          causticPosition = instanceMatrix * causticPosition;
        #endif
        vCausticPos = (modelMatrix * causticPosition).xyz;
        #include <project_vertex>`);let r=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform float uWaterLevel;
varying vec3 vCausticPos;
`+(n?`uniform sampler2D tBedShade;
`:``)).replace(`#include <color_fragment>`,`#include <color_fragment>
      {
        float under = 1.0 - smoothstep(uWaterLevel - 0.05, uWaterLevel + 0.05, vCausticPos.y);
        vec2 cp = vCausticPos.xz * 2.0;
        float t = uTime * .65;
        float w1 = sin(cp.x * 1.3 + sin(cp.y * 1.6 + t) + t);
        float w2 = sin(cp.y * 1.5 + sin(cp.x * 1.2 - t * .8) - t);
        float c = pow(1.0 - abs(w1 * w2), 22.0);
        float depthBelow = max(uWaterLevel - vCausticPos.y, 0.0);
        diffuseColor.rgb += c * under * exp(-depthBelow * .18) * vec3(0.34, 0.40, 0.30);
        ${n?`diffuseColor.rgb *= texture2D(tBedShade, vCausticPos.xz / 40.0 + .5).r; float sandWave=sin(vCausticPos.z*17.0+sin(vCausticPos.x*.8)*1.9); float grain=fract(sin(dot(vCausticPos.xz,vec2(127.1,311.7)))*43758.5453); diffuseColor.rgb *= .96+.04*sandWave+.02*grain;`:`
        float wetBand = 1.0 - smoothstep(uWaterLevel + .02, uWaterLevel + .28, vCausticPos.y);
        diffuseColor.rgb *= mix(1.0, .72, wetBand);
        `}
      }`);n||(r=r.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      {
        float wetBand = 1.0 - smoothstep(uWaterLevel + .02, uWaterLevel + .28, vCausticPos.y);
        roughnessFactor *= mix(1.0, .78, wetBand);
      }`)),e.fragmentShader=r}}let m=new d(40,40,96,96);m.rotateX(-Math.PI/2),U(m);{let e=m.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,q(e.getX(t),e.getZ(t)));m.computeVertexNormals()}let h=new A({color:15917244,roughness:.94});return h.toneMapped=!1,p(h,!0),a.add(new r(m,h)),{bedShade:l,shadeContext:c,foamNoise:f,addCaustics:p}}function ae(n){let{addCaustics:r,random:i,shadeContext:a,scene:o,bedShade:s}=n;function c(e){let n=new t(e,32,20),r=n.attributes.position,i=new y;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let t=.87+.1*Math.sin(i.x*3.1)*Math.sin(i.z*4.2+i.y*2.7)+.045*Math.cos(i.x*7.2+i.z*5.3)*Math.sin(i.y*6.8);i.multiplyScalar(t),r.setXYZ(e,i.x,i.y*.7,i.z)}return n.computeVertexNormals(),n}let l=[11576468,11050380,12562844,9804434,13088928],u=new A({roughness:.78,flatShading:!1});u.toneMapped=!1,r(u);let d=new h(c(1),u,H.rocks+3);d.name=`Stones`;let f=new e,p=new w,m=0,g=[];function _(e,t,n){let r=n*1.2+.22;g.push({x:e,z:t,radius:r,radius2:r*r}),f.position.set(e,q(e,t)+n*.28,t),f.rotation.set(i()*.6,i()*Math.PI*2,i()*.5),f.scale.set(n*(.85+i()*.3),n,n*(.8+i()*.4)),f.updateMatrix(),d.setMatrixAt(m,f.matrix),d.setColorAt(m++,p.setHex(l[Math.floor(i()*l.length)]));let o=(e/40+.5)*1024,s=(t/40+.5)*1024,c=n*1.35/40*1024,u=a.createRadialGradient(o,s,c*.15,o,s,c);u.addColorStop(0,`rgba(0, 0, 0, .24)`),u.addColorStop(.45,`rgba(0, 0, 0, .12)`),u.addColorStop(1,`rgba(0, 0, 0, 0)`),a.fillStyle=u,a.fillRect(o-c,s-c,c*2,c*2)}for(let e=0;e<H.rocks;e++){let e=i()*Math.PI*2,t=4.6+i()*7;_(Math.cos(e)*t,Math.sin(e)*t,.1+i()**2*.75)}return _(-4.8,.4,1.55),_(4.6,-2.8,1.6),_(-1.8,-5,1.45),d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.computeBoundingSphere(),o.add(d),s.needsUpdate=!0,{rockObstacles:g,rocks:d}}function oe(n){let{random:r,timeU:i,scene:a}=n,o=[];{let e=new t(1,20,14);e.scale(.31,.1,.085);let n=e.attributes.position,r=[];for(let e=0;e<n.count;e++){let t=g.smoothstep(n.getY(e),-.06,.07),i=new w(15660252).lerp(new w(6990767),t),a=Math.exp(-((n.getY(e)/.02)**2));i.lerp(new w(15782036),a*.55),r.push(i.r,i.g,i.b)}e.setAttribute(`color`,new b(r,3)),o.push(e)}o.push(K([[-.23,0,0],[-.47,.145,.012],[-.39,0,0],[-.23,0,0],[-.39,0,0],[-.47,-.145,-.012]],10735814)),o.push(K([[.08,.065,0],[-.13,.2,0],[-.23,.055,0]],11589828));for(let e of[-1,1]){o.push(K([[.11,-.02,e*.055],[-.07,-.035,e*.23],[-.12,-.055,e*.05]],14082746));let n=new t(.023,10,8);n.translate(.223,.033,e*.064),o.push(W(n,925474));let r=new t(.009,8,6);r.translate(.229,.04,e*.08),o.push(W(r,16773320))}let s=G(o),c=new Float32Array(30);for(let e=0;e<30;e++)c[e]=r()*Math.PI*2;s.setAttribute(`aPhase`,new z(c,1));let l=new A({vertexColors:!0,roughness:.42,metalness:.05,side:2});l.toneMapped=!1,l.onBeforeCompile=e=>{e.uniforms.uFishTime=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uFishTime;
attribute float aPhase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float tail=1.0-smoothstep(-.46,.1,position.x);
      transformed.z+=sin(uFishTime*7.5+aPhase-position.x*9.0)*.07*tail*tail;`)},l.customProgramCacheKey=()=>`cove-fish-dimensional`;let u=new h(s,l,30);u.name=`Three schools of reef fish`,u.frustumCulled=!1,u.instanceMatrix.setUsage(E),a.add(u);let p=document.createElement(`canvas`);p.width=p.height=64;let m=p.getContext(`2d`),_=m.createRadialGradient(32,32,3,32,32,32);_.addColorStop(0,`rgba(11,36,30,.38)`),_.addColorStop(.45,`rgba(11,36,30,.20)`),_.addColorStop(1,`rgba(11,36,30,0)`),m.fillStyle=_,m.fillRect(0,0,64,64);let v=new j(p),x=new f({map:v,transparent:!0,opacity:.34,depthWrite:!1});x.toneMapped=!1;let S=new d(1.15,.42);S.rotateX(-Math.PI/2);let C=new h(S,x,30);C.frustumCulled=!1,a.add(C);let T=[],D=new e;for(let e=0;e<30;e++){let t=Math.floor(e/3);T.push({school:e%3,phase:r()*.035,trail:Math.floor(t/3)*.72,spread:(t%3-1)*.48+(r()-.5)*.1,scale:.85+r()*.35,boid:r()<.72,anchor:new y,position:new y,velocity:new y,force:new y,initialized:!1}),u.setColorAt(e,new w(e%9==0?16045466:16777215))}return u.instanceColor.needsUpdate=!0,{fish:u,fishShadows:C,fishState:T,fishCount:30,fishDummy:D,shadowMat:x,shadowTexture:v}}function se(e){let{touchU:t,rockObstacles:n,waveEnvelopeU:r,timeU:i,fishCount:a,fishState:o,fishDummy:s,fish:c,fishShadows:l}=e,u=new y,d=new y,f=new y,p=new y,m=new y,h=new y,_=-1;function v(e,i,a){let o=i*(.1+e.school*.018)+e.school*2.1+e.phase,s=2.1+e.school*.38+e.spread;a.set(Math.cos(o)*s+Math.sin(o)*e.trail+.15*Math.sin(i*.21+e.school),0,Math.sin(o)*s*.72-Math.cos(o)*e.trail*.72+.6);let c=i-t.value.z,l=a.x-t.value.x,u=a.z-t.value.y,d=Math.hypot(l,u);if(c>=0&&c<4&&d<3){let e=(1-Math.exp(-c*4))*Math.exp(-c*.7)*(3-d)*.7;a.x+=l/Math.max(d,.1)*e,a.z+=u/Math.max(d,.1)*e}for(let e=0;e<n.length;e++){let t=n[e],r=a.x-t.x,i=a.z-t.z,o=r*r+i*i;if(o<t.radius2){let e=Math.sqrt(o)||.001;a.x=t.x+r/e*t.radius,a.z=t.z+i/e*t.radius}}let f=r.value;return a.y=q(a.x,a.z)+.55+.05*Math.sin(o*3+e.phase)+f*.1,a}function b(e,n,r){let i=.1+e.school*.018,a=n*i+e.school*2.1+e.phase,o=2.1+e.school*.38+e.spread;r.set(-Math.sin(a)*i*o+Math.cos(a)*i*e.trail+.0315*Math.cos(n*.21+e.school),0,Math.cos(a)*i*o*.72-Math.sin(a)*i*e.trail*.72);let s=n-t.value.z;if(s>=0&&s<4){let e=u,n=e.x-t.value.x,i=e.z-t.value.y,a=Math.hypot(n,i);if(a<3){let e=(1-a/3)*Math.exp(-s*.7)*1.4;r.x+=n/Math.max(a,.1)*e,r.z+=i/Math.max(a,.1)*e}}return r}function x(){let e=_<0?.016:g.clamp(i.value-_,.008,.04);_=i.value;for(let e=0;e<a;e++){let t=o[e];v(t,i.value,t.anchor),t.initialized||(t.position.copy(t.anchor),t.velocity.set(.08,0,.02),t.initialized=!0)}for(let t=0;t<a;t++){let n=o[t];if(u.copy(n.anchor),n.boid){let r=1.05,s=2.1,c=0;p.set(0,0,0),m.set(0,0,0),h.set(0,0,0),n.force.subVectors(n.anchor,n.position).multiplyScalar(1.65);for(let e=0;e<a;e++){if(t===e||o[e].school!==n.school)continue;let i=o[e];f.subVectors(n.position,i.position);let a=f.lengthSq();a<1e-4||a>s*s||(c++,p.add(i.position),m.add(i.velocity),a<r*r&&h.addScaledVector(f,1/a))}c>0&&(p.multiplyScalar(1/c).sub(n.position).multiplyScalar(.18),m.multiplyScalar(1/c).sub(n.velocity).multiplyScalar(.12),n.force.add(p).add(m).addScaledVector(h,.08)),f.set(Math.sin(i.value*1.7+n.phase*31),Math.sin(i.value*2.3+n.phase*17)*.35,Math.cos(i.value*1.9+n.phase*23)).multiplyScalar(.045),n.force.add(f),n.velocity.addScaledVector(n.force,e).multiplyScalar(.992).clampLength(.055,.52),n.position.addScaledVector(n.velocity,e),u.copy(n.position)}else n.position.copy(n.anchor);b(n,i.value,d),d.x+=n.boid?n.velocity.x*.4:0,d.z+=n.boid?n.velocity.z*.4:0,s.position.copy(u),s.rotation.set(0,-Math.atan2(d.z,d.x),0),s.scale.setScalar(n.scale),s.updateMatrix(),c.setMatrixAt(t,s.matrix),s.position.x-=.13,s.position.z-=.08,s.position.y-=.5,s.rotation.set(0,0,0),s.updateMatrix(),l.setMatrixAt(t,s.matrix)}c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0}return{updateFish:x}}var ce=12597547,Y=11105866,le=15988214;function X(e,t,n,r){e.push(t[0],t[1],t[2],n[0],n[1],n[2],r[0],r[1],r[2])}function Z(e){let t=new C;return t.setAttribute(`position`,new b(e,3)),t}function ue(e,t,n,r,i){let a=n[0]-t[0],o=n[1]-t[1],s=n[2]-t[2],c=r[0]-t[0],l=r[1]-t[1],u=r[2]-t[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=(t[0]+n[0]+r[0])/3-i[0],h=(t[1]+n[1]+r[1])/3-i[1],g=(t[2]+n[2]+r[2])/3-i[2];d*m+f*h+p*g<0?X(e,t,r,n):X(e,t,n,r)}function de(e,t,n,r,i,a){ue(e,t,n,r,a),ue(e,t,r,i,a)}function Q(e,t,n,r){X(e,t,n,r),X(e,t,r,n)}function $(e,t,n,r,i){Q(e,t,n,r),Q(e,t,r,i)}function fe(e,t,n,r){let a=new y(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=new T(n,n,a.length(),r,1,!0),s=new p().setFromUnitVectors(new y(0,1,0),a.clone().normalize()),c=new i().compose(new y((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),s,new y(1,1,1));return o.applyMatrix4(c)}function pe(e,t,n,r){let i=new I(n,r),a=new p().setFromUnitVectors(new y(0,0,1),new y(t[0],t[1],t[2]).normalize());return i.applyQuaternion(a),i.translate(e[0],e[1],e[2]),i}function me(e,t){e=e.toNonIndexed(),e.deleteAttribute(`uv`),e.deleteAttribute(`normal`);let n=new w(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new P(i,3)),e}function he(){let e=[],t=(t,n)=>e.push({g:t,c:n}),n=[-.0993,-.062,-.02,.022,.062,.096],i=[.038,.0445,.0457,.0445,.038,.024],a=[.0465,.043,.0417,.0417,.0435,.0465],o=[.03,.036,.037,.036,.03,.016],s=[.024,.019,.0175,.0175,.02,.026],c=[.014,.008,.006,.006,.009,.018],l=[.1242,.052,0],u=[.108,.03,0],d=n.length,f=[],p=[],m=[],h=[],g=[];for(let e=0;e<d;e++)f.push([n[e],a[e],i[e]]),p.push([n[e],s[e],o[e]]),m.push([n[e],c[e],0]),h.push([n[e],s[e],-o[e]]),g.push([n[e],a[e],-i[e]]);let _=[0,0,0],v=0;for(let e=0;e<d;e++)for(let t of[f[e],p[e],m[e],h[e],g[e]])_[0]+=t[0],_[1]+=t[1],_[2]+=t[2],v++;_[0]+=l[0],_[1]+=l[1],_[2]+=l[2],v++,_[0]+=u[0],_[1]+=u[1],_[2]+=u[2],v++,_[0]/=v,_[1]/=v,_[2]/=v;let y=[],b=(e,t,n)=>ue(y,e,t,n,_),x=(e,t,n,r)=>de(y,e,t,n,r,_);for(let e=0;e<d-1;e++)x(f[e],f[e+1],g[e+1],g[e]),x(f[e],f[e+1],p[e+1],p[e]),x(p[e],p[e+1],m[e+1],m[e]),x(g[e],g[e+1],h[e+1],h[e]),x(h[e],h[e+1],m[e+1],m[e]);b(f[d-1],l,g[d-1]),b(f[d-1],l,p[d-1]),b(p[d-1],l,u),b(p[d-1],u,m[d-1]),b(g[d-1],l,h[d-1]),b(h[d-1],l,u),b(h[d-1],u,m[d-1]),b(m[0],p[0],f[0]),b(m[0],f[0],g[0]),b(m[0],g[0],h[0]),t(Z(y),ce);let S=[];$(S,[-.02,.011,0],[.048,.012,0],[.035,0,0],[-.005,0,0]),t(Z(S),ce);let C=[];Q(C,[-.097,.03,0],[-.097,.012,0],[-.113,.004,0]),t(Z(C),ce);let w=.0338;t(fe([w,.03,0],[w,.3,0],.0045,6),Y),t(pe([w,.3,0],[0,1,0],.0045,6),Y);let T=[.0358,.058,0],E=[-.0715,.076,0];t(fe(T,E,.0032,6),Y),t(pe(E,[E[0]-T[0],E[1]-T[1],0],.0032,6),Y);let D=[w,.294,0],k=[w,.0616,0],j=[w,.22,0],M=[w,.14,0],N=e=>[D[0]+(E[0]-D[0])*e,D[1]+(E[1]-D[1])*e,0],P=N(.318),F=N(.662),I=[(j[0]+P[0])/2,(j[1]+P[1])/2,.018],L=[(M[0]+F[0])/2,(M[1]+F[1])/2,.022],R=[(k[0]+E[0])/2,(k[1]+E[1])/2,.012],z=[];Q(z,D,j,I),Q(z,D,I,P),$(z,j,M,L,I),$(z,I,L,F,P),$(z,M,k,R,L),$(z,L,R,E,F),t(Z(z),le);let V=O(e.map(e=>me(e.g,e.c)));V.computeBoundingBox();let H=V.boundingBox;V.translate(-(H.min.x+H.max.x)/2,-H.min.y,-(H.min.z+H.max.z)/2),V.computeVertexNormals();let U=new r(V,new A({vertexColors:!0,flatShading:!0,roughness:.85,metalness:0,side:2})),W=new B;return W.add(U),W}function ge(e){let{scene:t,shadowMat:n}=e,i=[];{let e=[0,.14,.9],t=[0,.14,-.9],n=[-.43,.21,0],r=[.43,.21,0],a=[0,-.1,0],o=[0,-.035,.63],s=[0,-.035,-.63];i.push(K([e,n,o,n,a,o,n,s,a,n,t,s],15698864)),i.push(K([e,o,r,r,o,a,r,a,s,r,s,t],16366800)),i.push(K([e,[0,.035,0],n,n,[0,.035,0],t,t,[0,.035,0],r,r,[0,.035,0],e],14711712)),i.push(K([[0,.08,.59],[0,.76,-.08],[-.075,.1,-.55]],16769260)),i.push(K([[0,.08,.59],[.045,.09,-.55],[0,.76,-.08]],15771844)),i.push(K([[.008,.64,-.05],[.008,.71,-.071],[.008,.58,.065]],12072030)),i.push(K([[0,.76,-.08],[0,.73,.18],[0,.65,-.06]],13916802))}let a=G(i),o=new A({vertexColors:!0,roughness:.74,side:2,emissive:16369880,emissiveIntensity:.22});o.toneMapped=!1;let s=new r(a,o);s.name=`Pink folded paper boat`,t.add(s);let c=new d(1.5,2.6);c.rotateX(-Math.PI/2);let l=new r(c,n);t.add(l);let u=he();return u.name=`Polyfork low-poly sailboat`,u.scale.setScalar(4.6),u.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1)}),t.add(u),{boat:s,boatShadow:l,polyforkBoat:u}}function _e(t){let{random:n,scene:r}=t;function i(){let e=[],t=[],n=new w;function r(e,t){let n=(t/24-.5)*Math.PI*1.22,r=e/8;return[Math.sin(n)*r*.38,Math.sin(r*Math.PI)*.105+.014*Math.cos(n*22)*r,Math.cos(n)*r*.42]}function i(r,i,a,o){e.push(...r,...i,...a),n.setHex(o);for(let e=0;e<3;e++)t.push(n.r,n.g,n.b)}for(let e=0;e<8;e++)for(let t=0;t<24;t++){let n=r(e,t),a=r(e+1,t),o=r(e+1,t+1),s=r(e,t+1),c=t%4<2?16175276:16772299;i(n,o,a,c),i(n,s,o,c)}let a=new C;return a.setAttribute(`position`,new b(e,3)),a.setAttribute(`color`,new b(t,3)),a.computeVertexNormals(),a}let a=new A({vertexColors:!0,roughness:.72,side:2});a.toneMapped=!1;let o=new h(i(),a,24);o.name=`Ribbed scallop shells`;let s=new e;for(let e=0;e<24;e++){let t=n()*6.283,r=4+n()*4.5,i=Math.cos(t)*r,a=Math.sin(t)*r;s.position.set(i,q(i,a)+.025,a),s.rotation.set(0,n()*6.283,0),s.scale.setScalar(.55+n()*.6),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}r.add(o);let c=[],l=(e,t)=>{let n=e/48*Math.PI*2,r=(.24+.14*Math.cos(n*5))*t;return[Math.cos(n)*r,.085*(1-t)**.6+.018,Math.sin(n)*r]};for(let e=0;e<6;e++)for(let t=0;t<48;t++){let n=l(t,e/6),r=l(t,(e+1)/6),i=l(t+1,(e+1)/6),a=l(t+1,e/6);c.push(...n,...i,...r,...n,...a,...i)}let u=new C;u.setAttribute(`position`,new b(c,3)),u.computeVertexNormals();let d=new A({color:14711368,roughness:.94,side:2});d.toneMapped=!1;let f=new h(u,d,6);return f.name=`Terracotta sea stars`,[[3.5,3.2],[-4.1,2.2],[5,-2],[-2.8,5.6],[1.2,5.1],[-5.5,-3]].forEach(([e,t],r)=>{s.position.set(e,q(e,t)+.04,t),s.rotation.set(0,r*1.7,0),s.scale.setScalar(.8+n()*.5),s.updateMatrix(),f.setMatrixAt(r,s.matrix)}),r.add(f),{shells:o,stars:f}}function ve(e){let{timeU:t,surfDirectionU:n,gains:r,waveStrengthU:a,surfFrontU:o,surfHeightU:s,wakeU:c,boat:l,waterLevelU:u,boatShadow:d,waveEnvelopeU:f,polyforkBoat:p}=e,m=[[1,.3,.8,.085,1.2],[-.7,1,1.3,.065,1.6],[.5,-1,2.2,.042,2.2],[-1,-.4,3.5,.022,2.8]].map(([e,t,n,r,i])=>{let a=Math.hypot(e,t);return{nx:e/a,nz:t/a,f:n,amp:r,speed:i}}),h=[1,.78],_=new y,v=new y,b=new y,x=new i;function S(){let e=t.value,i=.9+Math.sin(e*.075)*1.35,y=.35+Math.cos(e*.075)*1.1,S=n.value,C=S.x,w=S.y,T=-w,E=C,D=0,O=0,k=0,A=r.chop;for(let t=0;t<4;t++){let n=m[t],r=(i*n.nx+y*n.nz)*n.f+e*n.speed,a=Math.sin(r),o=Math.cos(r);D+=n.amp*A*a,O+=n.nx*n.f*n.amp*A*o,k+=n.nz*n.f*n.amp*A*o}let j=a.value;D*=j,O*=j,k*=j;let M=r.swell,N=i*C+y*w,P=i*T+y*E,F=.32*Math.sin(P*.48),I=o.value.x,L=o.value.y,R=H.surf.width*H.surf.width,z=C+T*.1536*Math.cos(P*.48),B=w+E*.1536*Math.cos(P*.48),V=s.value*M;for(let e=0;e<2;e++){let t=e===0?I:L,n=h[e],r=N+F-t,i=r+2,a=Math.exp(-r*r/R),o=Math.exp(-i*i/(3*R));D+=n*(a-.24*o)*V;let s=n*(-2*r/R*a+.16*i/R*o)*V;O+=s*z,k+=s*B}_.set(-O,1,-k).normalize(),v.set(1.35*Math.cos(e*.075),0,-1.1*Math.sin(e*.075)).normalize(),c.value.set(i,y,v.x,v.z),v.addScaledVector(_,-v.dot(_)).normalize(),l.position.set(i,u.value+D+.11,y),b.crossVectors(_,v),x.makeBasis(b,_,v),l.quaternion.setFromRotationMatrix(x),d.position.set(i-.5,q(i-.5,y-.3)+.028,y-.3),d.rotation.y=Math.atan2(v.x,v.z);{let t=e*.065+1.8,n=-2.6+C*Math.sin(t)*1.05+T*Math.cos(t)*.28,i=-1.85+w*Math.sin(t)*1.05+E*Math.cos(t)*.28,c=0,l=0,d=0;for(let t of m){let a=(n*t.nx+i*t.nz)*t.f+e*t.speed,o=Math.sin(a),s=Math.cos(a);c+=t.amp*r.chop*o,l+=t.nx*t.f*t.amp*r.chop*s,d+=t.nz*t.f*t.amp*r.chop*s}let y=a.value*(1-g.smoothstep(Math.hypot(n,i),18,65));c*=y,l*=y,d*=y;let S=1-g.smoothstep(Math.hypot(n,i),3,12),D=.6+1.2*f.value;for(let[t,r,a,o,s]of[[.9,.7,11,.003,5.4],[-.6,.9,16,.002,6.8],[.3,-.95,23,.0012,8.6]]){let u=Math.hypot(t,r),f=t/u,p=r/u,m=(n*f+i*p)*a+e*s;c+=o*D*Math.sin(m)*S;let h=o*D*a*Math.cos(m)*S;l+=f*h,d+=p*h}let O=n*C+i*w,k=n*T+i*E,A=.32*Math.sin(k*.48),j=C+T*.1536*Math.cos(k*.48),M=w+E*.1536*Math.cos(k*.48),N=r.swell,P=H.surf.width**2,F=1-g.smoothstep(Math.abs(O),13,23),I=s.value*N*F;for(let e=0;e<2;e++){let t=h[e],n=O+A-(e?o.value.y:o.value.x),r=n+2,i=Math.exp(-n*n/P),a=Math.exp(-r*r/(3*P));c+=t*(i-.24*a)*I;let s=t*(-2*n/P*i+.16*r/P*a)*I;l+=s*j,d+=s*M}let L=_.set(-l,1,-d).normalize();v.set(C,0,w).addScaledVector(L,-v.dot(L)).normalize(),p.position.set(n,u.value+c+.12,i),b.crossVectors(L,v),x.makeBasis(b,L,v),p.quaternion.setFromRotationMatrix(x)}}return{updateBoat:S}}var ye=`
  uniform float uTime;
  uniform float uWaveStrength;
  uniform float uWaveEnvelope;
  uniform vec2 uSurfFront;
  uniform vec2 uSurfDirection;
  uniform float uSurfHeight;
  uniform float uSurfWidth;
  varying float vCrest;
  varying float vEnvelope;
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  varying vec3 vNormalW;

  void addWave(vec2 dir, float freq, float amp, float speed, vec2 p, float t,
               inout float h, inout vec2 grad) {
    float phase = dot(p, dir) * freq + t * speed;
    h += amp * sin(phase);
    grad += dir * (freq * amp * cos(phase));
  }

  void addSwell(float distance, float weight, vec2 slopeDirection,
                inout float height, inout vec2 gradient, inout float crest) {
    float width2 = uSurfWidth * uSurfWidth;
    float peak = exp(-distance * distance / width2);
    float tailDistance = distance + 2.0;
    float trough = exp(-tailDistance * tailDistance / (width2 * 3.0));
    height += weight * (peak - .24 * trough);
    float slope = weight * (-2.0 * distance / width2 * peak
                 + .16 * tailDistance / width2 * trough);
    gradient += slopeDirection * slope;
    crest = max(crest, peak * weight);
  }

  void main() {
    vec3 pos = position;
    vec2 p = pos.xz;

    // Two gains derived from the envelope:
    //   chop  — the local wind waves. Range 0.42 to 2.15 across a set cycle,
    //           so lulls are nearly glass and sets are genuinely turbulent.
    //   swell — the incoming surf lines. Range 0.75 to 1.35; more moderate so
    //           the swells stay readable even during lulls.
    float chopGain  = 0.42 + 1.73 * uWaveEnvelope;
    float swellGain = 0.75 + 0.60 * uWaveEnvelope;

    float h = 0.0;
    vec2 grad = vec2(0.0);

    // Chop waves — amplitude scaled by chopGain.
    addWave(normalize(vec2( 1.0,  0.3)), 0.8, 0.085 * chopGain, 1.2, p, uTime, h, grad);
    addWave(normalize(vec2(-0.7,  1.0)), 1.3, 0.065 * chopGain, 1.6, p, uTime, h, grad);
    addWave(normalize(vec2( 0.5, -1.0)), 2.2, 0.042 * chopGain, 2.2, p, uTime, h, grad);
    addWave(normalize(vec2(-1.0, -0.4)), 3.5, 0.022 * chopGain, 2.8, p, uTime, h, grad);
    float amplitude = uWaveStrength * (1.0 - smoothstep(18.0, 65.0, length(p)));
    h *= amplitude;
    grad *= amplitude;

    // Capillary ripples — also boosted during sets, so a turbulent surface
    // really does look agitated. Proximity-faded as before.
    float capNear = 1.0 - smoothstep(3.0, 12.0, length(p));
    float capH = 0.0;
    vec2 capGrad = vec2(0.0);
    float capMul = 0.6 + 1.2 * uWaveEnvelope;
    addWave(normalize(vec2( 0.9,  0.7)), 11.0, 0.0030 * capMul, 5.4, p, uTime, capH, capGrad);
    addWave(normalize(vec2(-0.6,  0.9)), 16.0, 0.0020 * capMul, 6.8, p, uTime, capH, capGrad);
    addWave(normalize(vec2( 0.3, -0.95)), 23.0, 0.0012 * capMul, 8.6, p, uTime, capH, capGrad);
    h += capH * capNear;
    grad += capGrad * capNear;

    // Surf swells — height modulated by swellGain.
    vec2 across = vec2(-uSurfDirection.y, uSurfDirection.x);
    float crossPosition = dot(p, across);
    float along = dot(p, uSurfDirection);
    float bend = .32 * sin(crossPosition * .48);
    vec2 slopeDirection = uSurfDirection + across * (.1536 * cos(crossPosition * .48));
    float swell = 0.0;
    vec2 swellGrad = vec2(0.0);
    float crest = 0.0;
    float shoreFade = 1.0 - smoothstep(13.0, 23.0, abs(along));
    float swellH = uSurfHeight * swellGain;
    addSwell(along + bend - uSurfFront.x, 1.0, slopeDirection, swell, swellGrad, crest);
    addSwell(along + bend - uSurfFront.y, .78, slopeDirection, swell, swellGrad, crest);
    h += swell * swellH * shoreFade;
    grad += swellGrad * swellH * shoreFade;
    vCrest = crest * shoreFade;
    vEnvelope = uWaveEnvelope;
    pos.y += h;
    vNormalW = normalize(vec3(-grad.x, 1.0, -grad.y));
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vClipPos = projectionMatrix * viewMatrix * wp;
    gl_Position = vClipPos;
  }
`,be=`
  uniform vec4 uTouch;
  uniform vec4 uWake;
  uniform float uTime;
  uniform float uWaveStrength;
  uniform float uWaveEnvelope;
  uniform float uLowQuality;
  uniform sampler2D tRefraction;
  uniform sampler2D tDepth;
  uniform sampler2D tFoam;
  uniform float uNear;
  uniform float uFar;
  uniform vec3 uSunDir;
  uniform vec3 uAbsorption;
  uniform vec3 uDeepColor;
  uniform vec3 uSssColor;
  uniform vec3 uHorizonColor;
  uniform float uNight;
  uniform vec2 uTexel;
  uniform float uSurfHeight;
  varying float vCrest;
  varying float vEnvelope;
  varying vec3 vWorldPos;
  varying vec4 vClipPos;
  varying vec3 vNormalW;

  float linearizeDepth(float z) {
    return (2.0 * uNear * uFar) / (uFar + uNear - (z * 2.0 - 1.0) * (uFar - uNear));
  }

  vec3 skyColor(vec3 d) {
    float t = clamp(d.y, 0.0, 1.0);
    vec3 skyTop = mix(vec3(0.22, 0.52, 0.76), vec3(0.025, 0.075, 0.13), uNight);
    vec3 col = mix(uHorizonColor, skyTop, pow(t, 0.7)) * mix(1.15, .88, uNight);
    float horizonGlow = pow(1.0 - t, 7.0) * 0.14;
    col += vec3(1.0, 0.55, 0.30) * horizonGlow * (1.0 - uNight);
    col += vec3(1.0, 0.96, 0.88) * pow(max(dot(d, uSunDir), 0.0), 380.0) * mix(1.2, .12, uNight);
    col += vec3(1.0, 0.90, 0.78) * pow(max(dot(d, uSunDir), 0.0), 12.0) * mix(.18, .03, uNight);
    return col;
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float t = uTime;

    // Low mode keeps the same scene composition and boats, but avoids the
    // expensive refraction, foam, and reflection sampling on weak GPUs.
    if (uLowQuality > 0.5) {
      float light = 0.55 + 0.45 * max(dot(normalize(vNormalW), normalize(uSunDir)), 0.0);
      vec3 lowWater = mix(vec3(0.10, 0.34, 0.38), vec3(0.34, 0.62, 0.60), light);
      lowWater = mix(lowWater, vec3(0.025, 0.13, 0.18), uNight * 0.55);
      float glint = pow(max(dot(normalize(vNormalW), normalize(uSunDir)), 0.0), 18.0);
      // Keep the low-cost surface, but retain the scene underneath it so the
      // paper boat, Polyfork boat, fish, rocks, and seabed do not disappear.
      vec2 lowUv = clamp(vClipPos.xy / vClipPos.w * 0.5 + 0.5, uTexel, 1.0 - uTexel);
      vec3 sceneUnder = texture2D(tRefraction, lowUv).rgb;
      vec3 lowCol = mix(sceneUnder, lowWater, 0.42) + vec3(0.72, 0.86, 0.78) * glint * 0.12;
      gl_FragColor = vec4(lowCol, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }

    vec3 foamTex = texture2D(tFoam, p * .12 + vec2(t * .009, -t * .013)).rgb;
    vec3 foamFine = texture2D(tFoam, p * .35 + vec2(-t * .015, t * .011)).rgb;
    float detailFade = 1.0 - smoothstep(6.0, 22.0, length(p));

    // Surface perturbation amplified during sets — the water is visibly
    // choppier when the envelope is high, and glassy when it is low.
    float turbMul = 0.5 + 1.5 * vEnvelope;
    vec2 ripple = vec2(
      sin(p.x * 6.0 + t * 2.0) * 0.022 + sin(p.x * 17.0 - t * 3.2) * 0.010,
      sin(p.y * 7.0 - t * 1.7) * 0.022 + sin((p.x + p.y) * 13.0 + t * 2.5) * 0.010
    ) * turbMul;
    float rippleFade = 1.0 - smoothstep(.05, .45, length(fwidth(p)));
    vec3 N = normalize(vNormalW + vec3(ripple.x, 0.0, ripple.y) * uWaveStrength * rippleFade);

    // Micro-normals also scale with turbulence.
    float microMul = 0.5 + 1.3 * vEnvelope;
    vec2 microN = (vec2(foamFine.r, foamFine.g) - 0.5) * 0.05 * detailFade * microMul;
    N = normalize(N + vec3(microN.x, 0.0, microN.y));

    vec2 touchDelta = p - uTouch.xy;
    float touchAge = uTime - uTouch.z, touchDistance = length(touchDelta);
    float ringWindow = exp(-pow((touchDistance - touchAge * 1.65) / .38, 2.0)) * exp(-touchAge * .55) * step(0.0, touchAge);
    N = normalize(N + vec3(touchDelta.x, 0.0, touchDelta.y) / max(.1, touchDistance) * sin(touchDistance * 19.0 - touchAge * 26.0) * ringWindow * .19);

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec2 screenUV = vClipPos.xy / vClipPos.w * 0.5 + 0.5;

    float rawDepth = texture2D(tDepth, screenUV).x;
    float sceneZ = linearizeDepth(rawDepth);
    float waterZ = linearizeDepth(gl_FragCoord.z);
    if (sceneZ <= waterZ) {
      gl_FragColor = vec4(texture2D(tRefraction, screenUV).rgb, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }
    float rayScale = length(cameraPosition - vWorldPos) / max(waterZ, .001);
    float waterDepth = rawDepth > .9999 ? 12.0 : clamp((sceneZ - waterZ) * rayScale, 0.0, 12.0);

    vec2 viewNormal = (viewMatrix * vec4(N - vec3(0.0, 1.0, 0.0), 0.0)).xy;
    float vnLen = length(viewNormal);
    vec2 vnDir = viewNormal / max(vnLen, 1e-5);
    float tiltGate = smoothstep(0.0, 0.016, vnLen);

    vec2 edge = min(screenUV, 1.0 - screenUV);
    float edgeFade = smoothstep(0.0, .07, min(edge.x, edge.y));

    float eta = 1.0 / 1.333;
    float refrFactor = 1.0 - eta;
    float offsetMag = min(0.012 + waterDepth * 0.015, 0.045) * refrFactor * edgeFade
                    * smoothstep(0.0, 0.10, waterDepth) * tiltGate;
    vec2 offset = vnDir * offsetMag;

    vec2 refrUV = clamp(screenUV + offset, uTexel, 1.0 - uTexel);
    float sampleDepth = texture2D(tDepth, refrUV).x;
    float sampleZ = linearizeDepth(sampleDepth);
    float continuity = 1.0 - smoothstep(.08, .4, abs(sampleZ - sceneZ));
    refrUV = mix(screenUV, refrUV, continuity);
    if (sampleDepth > .9999 || sampleZ <= waterZ + .03) refrUV = screenUV;

    vec2 ca = (refrUV - screenUV) * 0.05 * continuity * edgeFade * tiltGate;
    vec3 refr = vec3(
      texture2D(tRefraction, clamp(refrUV + ca, uTexel, 1.0 - uTexel)).r,
      texture2D(tRefraction, refrUV).g,
      texture2D(tRefraction, clamp(refrUV - ca, uTexel, 1.0 - uTexel)).b
    );

    vec2 refrEdge = min(refrUV, 1.0 - refrUV);
    float refrEdgeFade = smoothstep(0.0, .05, min(refrEdge.x, refrEdge.y));
    if (refrEdgeFade < 1.0) {
      vec3 raw = texture2D(tRefraction, screenUV).rgb;
      refr = mix(raw, refr, refrEdgeFade);
    }

    vec3 absorb = exp(-uAbsorption * waterDepth);
    vec3 scatterCol = vec3(0.05, 0.32, 0.36);
    float scatter = (1.0 - exp(-waterDepth * 0.35)) * max(dot(uSunDir, vec3(0.0, 1.0, 0.0)), 0.0) * 0.03;
    refr = refr * absorb + uDeepColor * (1.0 - absorb) + scatterCol * scatter;

    float deepT = 1.0 - exp(-waterDepth * 0.28);
    refr = mix(refr, refr * vec3(0.96, 0.99, 1.0), deepT * 0.10);

    // Keep the near shore bright and translucent while allowing the deeper
    // pool to hold onto Out of Office's blue-green depth. This is the visual
    // separation that makes the shore-water reference read immediately.
    float shallowT = 1.0 - smoothstep(0.12, 2.8, waterDepth);
    vec3 shallowLift = refr * vec3(0.88, 1.08, 1.04) + vec3(0.012, 0.035, 0.028);
    refr = mix(refr, shallowLift, shallowT * 0.26);

    float NdotV = max(dot(N, V), 0.0);
    float fres = 0.012 + 0.988 * pow(1.0 - NdotV, 5.0);
    vec3 refl = skyColor(reflect(-V, N));

    vec3 col = mix(refr, refl, fres);

    vec3 H = normalize(uSunDir + V);
    float backScatter = pow(NdotV * 0.5 + 0.5, 4.0);
    float forwardScatter = pow(max(dot(V, -uSunDir), 0.0), 3.5);
    float thinness = smoothstep(0.25, 0.95, vCrest);
    float sss = backScatter * forwardScatter * thinness;
    col += uSssColor * sss * 0.5 * (0.6 + 0.8 * vEnvelope);

    float rimGlow = smoothstep(0.55, 1.0, vCrest) * (1.0 - NdotV) * 0.4;
    col += vec3(0.55, 0.72, 0.65) * rimGlow;

    float broad = pow(max(dot(N, H), 0.0), 40.0) * 0.10;
    float sharp = pow(max(dot(N, H), 0.0), 900.0) * 1.6;
    vec3 microNN = normalize(N + vec3((foamFine.r - 0.5) * 0.6, 0.0, (foamFine.g - 0.5) * 0.6) * detailFade * turbMul);
    float sparkle = pow(max(dot(microNN, H), 0.0), 600.0) * smoothstep(0.55, 0.92, foamFine.b) * 2.5;
    col += vec3(1.0, 0.95, 0.82) * (broad * (fres * 3.0 + 0.05)
                                  + sharp * (fres * 4.5 + 0.05)
                                  + sparkle * (fres * 6.0 + 0.10) * detailFade);

    vec2 wakeDelta = p - uWake.xy;
    float behind = -dot(wakeDelta, uWake.zw);
    float sideways = abs(dot(wakeDelta, vec2(-uWake.w, uWake.z)));
    float wake = exp(-pow((sideways - behind * .31) / .055, 2.0)) * exp(-behind * 1.2) * smoothstep(.1, .5, behind);
    col += vec3(.10, .15, .14) * wake;
    float wakeFoam = exp(-pow((sideways - behind * .31) / .13, 2.0))
                   * exp(-behind * .82) * smoothstep(.04, .34, behind);
    col = mix(col, vec3(.88, .95, .90), wakeFoam * (.10 + .13 * vEnvelope));
    col += vec3(.05, .075, .065) * ringWindow;

    // Crest foam appears earlier during sets (looser threshold as the envelope
    // rises) so whitecaps actually form on the turbulent crests.
    float foamThresh = mix(0.85, 0.62, vEnvelope);
    if (vCrest > foamThresh - 0.20) {
      float crestFoam = smoothstep(foamThresh, foamThresh + 0.24, vCrest + (foamTex.r - .5) * .18 + (foamFine.r - .5) * .10);
      float bubbles = .24 + .76 * smoothstep(.22, .7, foamTex.g);
      float foam = crestFoam * bubbles * smoothstep(0.0, .18, waterDepth);
      // Foam opacity higher during sets.
      col = mix(col, vec3(.94, .98, .93), foam * (0.28 + 0.22 * vEnvelope));
    }

    float rimOuter = 1.0 - smoothstep(0.012, 0.10, waterDepth);
    float rimInner = smoothstep(0.002, 0.018, waterDepth);
    float lap = 0.5 + 0.5 * sin(t * 1.4 + dot(p, vec2(1.7, 1.3)));
    float surge = lap + vCrest * .35;
    float shoreFoam = rimOuter * rimInner * smoothstep(0.38, 0.85, foamFine.g * 0.75 + surge * 0.30);
    col = mix(col, vec3(0.92, 0.96, 0.94), shoreFoam * 0.30);

    float mist = smoothstep(40.0, 95.0, length(vWorldPos - cameraPosition));
    vec3 skyAtHorizon = uHorizonColor * 1.15;
    col = mix(col, skyAtHorizon, mist);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function xe(e){let{renderer:t,quality:n,timeU:i,touchU:a,wakeU:o,waveStrengthU:s,waveEnvelopeU:l,lowQualityU:u,surfFrontU:p,surfDirectionU:m,surfHeightU:h,foamNoise:g,camera:v,sunDir:b,horizonColor:x,nightU:S,waterLevelU:C,scene:T,qualitySettings:E,initialQuality:D,onStatus:O,sun:k,hemi:A}=e,j=new c(1,1);j.depthTexture=new M(1,1),j.texture.generateMipmaps=!1,t.capabilities.isWebGL2&&n===`high`&&(j.samples=4);let N=new V({uniforms:{uTime:i,uTouch:a,uWake:o,uWaveStrength:s,uWaveEnvelope:l,uLowQuality:u,uSurfFront:p,uSurfDirection:m,uSurfHeight:h,uSurfWidth:{value:H.surf.width},tRefraction:{value:j.texture},tDepth:{value:j.depthTexture},tFoam:{value:g},uNear:{value:v.near},uFar:{value:v.far},uSunDir:{value:b},uAbsorption:{value:new y(...H.absorption)},uDeepColor:{value:new w(...H.deepColor)},uSssColor:{value:new w(...H.sssColor)},uHorizonColor:{value:x},uNight:S,uTexel:{value:new _(1,1)}},vertexShader:ye,fragmentShader:be});function P(e){let t=new d(40,40,e,e);return t.rotateX(-Math.PI/2),U(t),t}let F=new r(new d(1200,1200),new f({color:new w(.12,.29,.32),toneMapped:!1}));F.name=`Ocean edge fill`,F.rotation.x=-Math.PI/2,F.position.y=C.value-1.2,F.layers.set(1),T.add(F);let I=new r(P(E.segments),N);I.position.y=C.value,I.layers.set(1),T.add(I);let L=new V({uniforms:N.uniforms,vertexShader:ye,fragmentShader:be,side:2}),R=new r(P(28),L);R.name=`Low-poly water surface`,R.position.y=C.value,R.layers.set(1),R.visible=!1,T.add(R);function z(){let e=Number(navigator.deviceMemory||0),n=Number(navigator.hardwareConcurrency||0);return t.capabilities.maxTextureSize<4096||e>0&&e<=2||n>0&&n<=2}e.qualityMode=D===`low`||D===`auto`&&z()?`low`:`rich`;function B(t=e.qualityMode){e.qualityMode=t===`low`?`low`:`rich`,u.value=+(e.qualityMode===`low`),I.visible=e.qualityMode===`rich`,R.visible=e.qualityMode===`low`,O({kind:`quality`,quality:e.qualityMode}),e.onResize(),e.requestRender()}let W=new w(.68,.82,.86),G=new w(.035,.075,.12),K=new w(...H.deepColor),q=new w(.025,.13,.18),ee=new w(...H.sssColor),te=new w(.1,.23,.27);function ne(){let e=document.documentElement.dataset.theme===`dark`;S.value=+!!e,x.copy(e?G:W),T.background=x,T.fog.color.copy(x),N.uniforms.uDeepColor.value.copy(e?q:K),N.uniforms.uSssColor.value.copy(e?te:ee),k.color.set(e?9349584:16772563),k.intensity=e?.62:2.3,A.color.set(e?2308962:12573183),A.groundColor.set(e?1120804:7036751),A.intensity=e?.72:1.15}let J=new MutationObserver(ne);return J.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),ne(),{rt:j,waterMat:N,setQuality:B,themeObserver:J}}function Se(e){let{quality:t,qualitySettings:n,camera:r,viewW:i,viewH:a,renderer:o,rt:s,waterMat:c,controls:l,waveStrengthU:u,surfHeightU:d}=e,f=new _,p=1,m=[],h=0;function g(){return e.mode!==`explore`&&t===`auto`?.65:n.refraction}function v(){if(e.disposed||e.contextLost)return;r.aspect=i()/a(),r.updateProjectionMatrix();let l=e.mode!==`explore`,u=l&&t===`auto`?1.25:n.dpr,d=n.pixels*(l&&t===`auto`?.8:1);o.setPixelRatio(Math.min(devicePixelRatio,u,Math.sqrt(d/(i()*a())))),o.setSize(i(),a()),o.getDrawingBufferSize(f);let m=g()*p,h=o.capabilities.isWebGL2&&t===`high`?4:0;s.samples!==h&&(s.dispose(),s.samples=h),s.setSize(Math.max(1,Math.floor(f.x*m)),Math.max(1,Math.floor(f.y*m))),c.uniforms.uTexel.value.set(1/s.width,1/s.height),e.requestRender()}function y(e){let n=H.dynamicScale;if(!n.enabled||t!==`auto`||e<=0||e>80||(m.push(e),m.length>n.sampleCount&&m.shift(),m.length<n.sampleCount))return;let r=performance.now();if(r-h<n.cooldownMs)return;let i=0;for(let e=0;e<m.length;e++)i+=m[e];let a=i/m.length,o=p;a>n.targetMs*1.35&&p>n.min?o=Math.max(n.min,p-.1):a<n.targetMs*.85&&p<n.max&&(o=Math.min(n.max,p+.05)),o===p?h=r:(p=o,v(),m.length=0,h=r)}function b(){let t=l.enableDamping;l.enableDamping=!1,l.update(),l.target.set(0,.4,0),r.position.set(...e.mode===`explore`?[3.2,9.8,12]:[3,12.5,13.5]),l.update(),l.enableDamping=t,e.requestRender()}function x(t=e.mode){e.mode=t===`explore`?`explore`:`preview`,l.enabled=e.mode===`explore`,o.domElement.tabIndex=e.mode===`explore`?0:-1,o.domElement.setAttribute(`aria-hidden`,String(e.mode!==`explore`)),o.domElement.style.touchAction=e.mode===`explore`?`pan-y`:`auto`,u.value=H.waveStrength*(e.mode===`explore`?1:.55),d.value=H.surf.height*(e.mode===`explore`?1:.75),b(),v(),e.syncAnimation()}return{onResize:v,updateDynamicScale:y,resetCamera:b,setMode:x}}function Ce(e){let{onInteract:t,controls:n,camera:r,renderer:i,rt:a,scene:o,timeU:s}=e,c=0,l=!1;function u(){l||(l=!0,t())}function d(){e.disposed||e.contextLost||(n.enabled&&n.update(),e.updateSurf(),e.updateWaveEnvelope(),e.updateBoat(),e.updateFish(),e.updateOceanAudio(),r.layers.set(0),i.setRenderTarget(a),i.render(o,r),r.layers.set(1),i.setRenderTarget(null),i.render(o,r),r.layers.set(0))}function f(t){let n=c?Math.min((t-c)/1e3,.1):0;c=t,s.value+=n*H.speed,e.updateDynamicScale(n*1e3),d()}function p(){e.disposed||e.contextLost||e.running||e.renderRequest||document.hidden||!e.inView||(e.renderRequest=requestAnimationFrame(()=>{e.renderRequest=0,!document.hidden&&e.inView&&d()}))}function m(){e.disposed||(e.running=!e.paused&&!document.hidden&&e.inView&&!e.contextLost,n.enableDamping=!e.paused,c=0,i.setAnimationLoop(e.running?f:null),e.running&&e.renderRequest&&(cancelAnimationFrame(e.renderRequest),e.renderRequest=0),e.syncOceanAudio(),p())}return{renderFrame:d,requestRender:p,syncAnimation:m,hideIntroOnce:u}}function we(e){var t;let{renderer:n,camera:r,boat:i,onBoatEgg:o,touchU:s,timeU:c,container:l,motionPreference:d,controls:f,onStatus:p,themeObserver:m,scene:h,rocks:b,fish:x,fishShadows:S,shells:C,stars:w,shadowTexture:T,bedShade:E,foamNoise:D,rt:O}=e,k=new AbortController,A=new a,j=new u(new y(0,1,0),-H.waterLevel),M=new y,N=null,P=0,F=0;n.domElement.addEventListener(`pointerdown`,t=>{e.hideIntroOnce(),N={x:t.clientX,y:t.clientY}},{signal:k.signal}),n.domElement.addEventListener(`pointerup`,t=>{if(e.mode!==`explore`||!N||Math.hypot(t.clientX-N.x,t.clientY-N.y)>7){N=null;return}let a=n.domElement.getBoundingClientRect();if(A.setFromCamera(new _((t.clientX-a.left)/a.width*2-1,1-(t.clientY-a.top)/a.height*2),r),A.intersectObject(i,!1).length){let e=performance.now();P=e-F>3e3?1:P+1,F=e,P>=10&&(P=0,o())}A.ray.intersectPlane(j,M)&&(s.value.set(M.x,M.z,c.value,1),e.requestRender()),N=null},{signal:k.signal});function I(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:k.signal})}let L=new ResizeObserver(()=>e.onResize());L.observe(l),I(document,`visibilitychange`,e.syncAnimation),I(d,`change`,()=>{e.paused=d.matches||e.userPaused,e.syncAnimation()}),f.addEventListener(`change`,e.requestRender),I(n.domElement,`keydown`,t=>{if(e.mode!==`explore`||![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(t.key))return;t.preventDefault(),e.hideIntroOnce();let n=r.position.clone().sub(f.target),i=new v().setFromVector3(n);t.key===`ArrowLeft`&&(i.theta-=.08),t.key===`ArrowRight`&&(i.theta+=.08),t.key===`ArrowUp`&&(i.phi-=.08),t.key===`ArrowDown`&&(i.phi+=.08),i.phi=g.clamp(i.phi,f.minPolarAngle,f.maxPolarAngle),r.position.copy(f.target).add(n.setFromSpherical(i)),f.update(),e.requestRender()});let R=new IntersectionObserver(t=>{e.inView=t[0].isIntersecting,e.syncAnimation()});R.observe(n.domElement),I(n.domElement,`webglcontextlost`,t=>{t.preventDefault(),e.contextLost=!0,e.syncAnimation(),p({kind:`context-lost`,message:`The water is taking a moment. It will return when graphics are available.`})}),I(n.domElement,`webglcontextrestored`,()=>{e.contextLost=!1,p({kind:`ready`}),e.onResize(),e.syncAnimation()});function z(){if(!e.disposed){e.disposed=!0,e.disposeOceanAudio(),n.setAnimationLoop(null),cancelAnimationFrame(e.renderRequest),R.disconnect(),L.disconnect(),m.disconnect(),k.abort(),f.removeEventListener(`change`,e.requestRender),f.dispose(),h.traverse(e=>{if(e.isMesh){try{e.geometry.dispose()}catch{}try{e.material&&e.material.dispose()}catch{}}});try{b.dispose()}catch{}try{x.dispose()}catch{}try{S.dispose()}catch{}try{C.dispose()}catch{}try{w.dispose()}catch{}try{T.dispose()}catch{}try{E.dispose()}catch{}try{D.dispose()}catch{}try{O.dispose()}catch{}try{n.dispose()}catch{}}}return I(window,`pagehide`,t=>{t.persisted?(n.setAnimationLoop(null),e.running=!1,e.syncOceanAudio()):z()}),I(window,`pageshow`,t=>{t.persisted&&e.syncAnimation()}),e.setQuality(e.qualityMode),e.setMode(),e.renderFrame(),p({kind:`ready`}),I(window,`pointerdown`,e.armAudio),I(window,`keydown`,e.armAudio),(t=navigator.userActivation)!=null&&t.hasBeenActive&&e.armAudio(),{dispose:z}}function Te(e,{sound:t=!0,initialPaused:n=!1,initialMode:r=`preview`,initialQuality:i=`auto`,onStatus:a=()=>{},onInteract:s=()=>{},onBoatEgg:c=()=>{}}={}){let u=()=>Math.max(1,e.clientWidth),d=()=>Math.max(1,e.clientHeight),f=`auto`,p=H.quality[f],h=matchMedia(`(prefers-reduced-motion: reduce)`),v;try{v=new x({antialias:!0,powerPreference:`high-performance`})}catch(e){throw console.error(`Renderer creation failed`,e),a({kind:`failed`,message:`This browser could not start the water scene.`}),e}v.toneMapping=4,v.toneMappingExposure=1.08,v.outputColorSpace=l,v.setPixelRatio(Math.min(window.devicePixelRatio,p.dpr)),v.setSize(u(),d()),v.domElement.setAttribute(`aria-label`,`A sunlit coastal pool with swimming fish, sea stars, shells and a pink paper boat. Tap for ripples, drag sideways to look around, or use the arrow keys.`),v.domElement.setAttribute(`role`,`img`),v.domElement.tabIndex=0,v.domElement.className=`shallows-canvas`,e.appendChild(v.domElement);let b=new m,C=new w(.68,.82,.86);v.setClearColor(C,1),b.background=C,b.fog=new L(C,30,85);let T=new k(52,u()/d(),.1,300);T.position.set(3.2,9.8,12);let E=new F(T,v.domElement);E.target.set(0,.4,0),E.enableDamping=!0,E.dampingFactor=.08,E.enablePan=!1,E.enableZoom=!1,E.maxPolarAngle=g.degToRad(72),E.minPolarAngle=g.degToRad(8),E.minDistance=2.5,E.maxDistance=20,v.domElement.style.touchAction=`pan-y`,typeof E._onMouseWheel==`function`&&v.domElement.removeEventListener(`wheel`,E._onMouseWheel);let O=new y(.5,.8,.3).normalize(),A=new D(16772563,2.3);A.position.copy(O).multiplyScalar(20),b.add(A);let j=new S(12573183,7036751,1.15);b.add(j);let M={value:0},N={value:0},P={value:0},I={value:H.waterLevel},R={value:H.waveStrength},z={value:0},B={value:new _},V={value:H.surf.height},U={value:new _(...H.surf.direction).normalize()},W={chop:1,swell:1},G={value:new o(0,0,-100,0)},K={value:new o(0,0,1,0)},q=ee(H.seed),J={container:e,viewW:u,viewH:d,onStatus:a,onInteract:s,onBoatEgg:c,initialQuality:i,mode:r===`explore`?`explore`:`preview`,userPaused:n,paused:h.matches||n,disposed:!1,inView:!0,contextLost:!1,running:!1,renderRequest:0,soundEnabled:!!t,quality:f,qualitySettings:p,motionPreference:h,renderer:v,scene:b,camera:T,controls:E,sunDir:O,sun:A,hemi:j,horizonColor:C,timeU:M,nightU:N,lowQualityU:P,waterLevelU:I,waveStrengthU:R,waveEnvelopeU:z,surfFrontU:B,surfHeightU:V,surfDirectionU:U,gains:W,touchU:G,wakeU:K,random:q};return Object.assign(J,te(J)),Object.assign(J,ne(J)),Object.assign(J,re(J)),Object.assign(J,ie(J)),Object.assign(J,ae(J)),Object.assign(J,oe(J)),Object.assign(J,se(J)),Object.assign(J,ge(J)),Object.assign(J,_e(J)),Object.assign(J,ve(J)),Object.assign(J,xe(J)),Object.assign(J,Se(J)),Object.assign(J,Ce(J)),Object.assign(J,we(J)),{setMode:J.setMode,setQuality:J.setQuality,getQuality:()=>J.qualityMode,resetView:J.resetCamera,setPaused(e){J.userPaused=!!e,J.paused=J.motionPreference.matches||J.userPaused,J.syncAnimation()},setSound(e){J.soundEnabled=!!e,J.soundEnabled?J.armAudio():J.syncOceanAudio()},dispose:J.dispose}}export{Te as createShallows};