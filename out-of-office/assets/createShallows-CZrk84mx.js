import{A as e,B as t,C as n,D as r,E as i,H as a,I as o,K as s,L as c,M as l,N as u,O as d,P as f,Q as p,R as m,S as h,T as g,U as _,V as v,W as y,X as b,Y as x,Z as S,_ as C,a as w,b as T,c as E,d as D,f as O,g as k,h as A,i as j,j as M,k as N,l as P,m as F,q as I,t as L,u as R,v as z,x as B,z as V}from"./three-vendor-D4nqHSam.js";var H={waterLevel:1,seed:2718,rocks:72,waveStrength:.65,speed:1,waveSets:{period:27,mainCenter:.3,mainWidth:.16,secondCenter:.68,secondWidth:.12,secondStrength:.65},surf:{interval:14,separation:3.6,speed:3.4,height:.48,width:1.45,direction:[.28,.96]},absorption:[.055,.012,.008],deepColor:[.18,.36,.38],sssColor:[.34,.58,.44],quality:{auto:{dpr:2,pixels:35e5,refraction:.85,segments:128},high:{dpr:2,pixels:7e6,refraction:1,segments:160},low:{dpr:1,pixels:8e5,refraction:.6,segments:64}},dynamicScale:{enabled:!0,min:.5,max:1,targetMs:16.6,sampleCount:45,cooldownMs:1800}};function ee(e){let t=e.attributes.position,n=e=>Math.abs(e)<=16?e:Math.sign(e)*(16+((Math.abs(e)-16)/4)**2*130);for(let e=0;e<t.count;e++)t.setX(e,n(t.getX(e))),t.setZ(e,n(t.getZ(e)))}function U(e,t=16777215){let n=e.index?e.toNonIndexed():e.clone();n.attributes.normal||n.computeVertexNormals();let r=n.attributes.position.count;if(!n.attributes.color){let e=new O(t),i=new Float32Array(r*3);for(let t=0;t<r;t++)i[t*3]=e.r,i[t*3+1]=e.g,i[t*3+2]=e.b;n.setAttribute(`color`,new E(i,3))}return n}function W(e,t=16777215){let n=e.map(e=>U(e,t)),r=0;for(let e of n)r+=e.attributes.position.count;let i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*3),s=0;for(let e of n)i.set(e.attributes.position.array,s*3),a.set(e.attributes.normal.array,s*3),o.set(e.attributes.color.array,s*3),s+=e.attributes.position.count,e.dispose();let c=new P;return c.setAttribute(`position`,new E(i,3)),c.setAttribute(`normal`,new E(a,3)),c.setAttribute(`color`,new E(o,3)),c}function G(e,t){let n=new P;return n.setAttribute(`position`,new T(e.flat(),3)),n.computeVertexNormals(),U(n,t)}function K(e,t){return-.18-.42*Math.exp(-(e*e+t*t)/38)+.16*Math.sin(e*.35)*Math.sin(t*.3)+.1*Math.sin(e*1.1+1.7)*Math.sin(t*.9+.6)}function te(e){let t=e;return function(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}}function ne(e){let{timeU:t,surfFrontU:n,waveEnvelopeU:r,gains:i}=e;function a(){let{interval:e,separation:r,speed:i}=H.surf,a=t.value+5,o=t=>(t%e+e)%e*i-e*i*.5;n.value.set(o(a),o(a-r))}function o(e){let t=H.waveSets,n=(e%t.period+t.period)%t.period/t.period,r=Math.exp(-(((n-t.mainCenter)/t.mainWidth)**2)),i=t.secondStrength*Math.exp(-(((n-t.secondCenter)/t.secondWidth)**2));return Math.min(1,Math.max(r,i))}function s(){let e=o(t.value);r.value=e,i.chop=.42+1.73*e,i.swell=.75+.6*e}return{updateSurf:a,updateWaveEnvelope:s}}function re(e){let{sunDir:t,horizonColor:n,nightU:r,scene:i}=e,a=new y({side:1,depthWrite:!1,uniforms:{uSunDir:{value:t},uHorizonColor:{value:n},uNight:r},vertexShader:`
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
  `}),o=new M(new s(180,32,16),a);o.renderOrder=-1,o.layers.enable(1),i.add(o)}function q(e){let t=window.AudioContext||window.webkitAudioContext;if(!t)throw Error(`Ocean sound is not supported by this browser.`);let n=new t({latencyHint:`playback`});try{let t=22050,r=H.surf.interval,i=Math.round(t*r),a=n.createBuffer(2,i,t);for(let e=0;e<2;e++){let n=a.getChannelData(e),r=1406+e*7919,o=0,s=0,c=(e,t,n)=>{let r=N.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},l=(e,t)=>c(t-2.25,t-.05,e)*Math.exp(-Math.max(0,e-t)*.52);for(let i=0;i<n.length;i++){r=Math.imul(r,1664525)+1013904223>>>0;let a=r/2147483648-1,c=i/t;o+=.018*(a-o),s+=.14*(a-s);let u=a-s,d=Math.min(1,l(c,2)+.88*l(c,2+H.surf.separation)),f=.72+.18*Math.sin(c*2.17+e*.7)+.1*Math.sin(c*3.91+e*1.3),p=o*(.12+.28*d),m=(s-o*.22)*(.045+.3*d),h=u*(.012+.19*d)*f,g=p+m+h;n[i]=Math.tanh(g*1.8)/1.8}let u=1985;for(let e=0;e<u;e++){let t=e/u,r=i-u+e;n[r]=n[r]*(1-t)+n[e]*t}}let o=n.createBufferSource();o.buffer=a,o.loop=!0;let s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.value=220,s.Q.value=.5;let c=n.createBiquadFilter();c.type=`peaking`,c.frequency.value=175,c.Q.value=.8,c.gain.value=2;let l=n.createGain();l.gain.value=.12;let u=n.createBiquadFilter();u.type=`highpass`,u.frequency.value=280,u.Q.value=.5;let d=n.createBiquadFilter();d.type=`lowpass`,d.frequency.value=1100,d.Q.value=.5;let f=n.createBiquadFilter();f.type=`peaking`,f.frequency.value=1800,f.Q.value=.75,f.gain.value=2;let p=n.createGain();p.gain.value=.025;let m=n.createGain();m.gain.value=0;let h=n.createDynamicsCompressor();return h.threshold.value=-12,h.knee.value=20,h.ratio.value=8,o.connect(s).connect(c).connect(l).connect(m),o.connect(u).connect(d).connect(f).connect(p).connect(m),m.connect(h).connect(n.destination),o.playbackRate.value=H.speed,o.start(0,e.value%r),{context:n,source:o,buffer:a,bodyFilter:s,bodyFormant:c,bodyGain:l,washHighpass:u,washFilter:d,washFormant:f,washGain:p,master:m,limiter:h}}catch(e){try{n.close()}catch{}throw e}}function ie(e){let{onStatus:t,camera:n,waveEnvelopeU:r,surfFrontU:i,timeU:a}=e,o=null,s=0,c=0,l=-1/0;function u(){return e.soundEnabled&&e.running&&!e.disposed}function d(){if(!e.disposed&&(e.soundEnabled=!1,t({kind:`sound-failed`,message:`The ocean sound could not start in this browser.`}),o)){o.master.gain.setValueAtTime(0,o.context.currentTime);try{o.context.suspend()}catch{}}}function f(e=!1){if(!o||!u()||o.context.state!==`running`)return;let{context:t,bodyGain:a,bodyFilter:s,bodyFormant:c,washGain:d,washFilter:f,washFormant:p}=o,m=t.currentTime;if(!e&&m-l<.05)return;l=m;let[h,g]=H.surf.direction,_=Math.hypot(h,g),v=(n.position.x*h+n.position.z*g)/_,y=e=>Math.exp(-((e/(e<0?3.8:7.5))**2)),b=r.value,x=y(i.value.x-v)+.78*y(i.value.y-v),S=Math.min(1,x*(.55+.7*b)+b*.3);a.gain.setTargetAtTime(.1+S*.2,m,.18),s.frequency.setTargetAtTime(180+S*100,m,.2),c.frequency.setTargetAtTime(135+S*70,m,.2),c.gain.setTargetAtTime(1.5+S*1.5,m,.2),d.gain.setTargetAtTime(.02+S*.42,m,.12),f.frequency.setTargetAtTime(1200+S*2e3,m,.2),p.frequency.setTargetAtTime(1300+S*1300,m,.2),p.gain.setTargetAtTime(1+S*2,m,.18)}function p(){if(!o||o.context.state===`closed`)return;let t=++s;clearTimeout(c);let{context:n,master:r}=o;u()?n.resume().then(()=>{t!==s||!u()||(f(!0),r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(.4*.7*(e.mode===`explore`?1:.8),n.currentTime,.09))}).catch(()=>{t===s&&d()}):(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.04),c=setTimeout(()=>{if(t===s&&!u()&&n.state!==`closed`)try{n.suspend()}catch{}},240))}function m(){if(++s,clearTimeout(c),!o)return;let{context:e,source:t}=o;try{t.stop()}catch{}for(let e of Object.values(o))if(e&&e.disconnect)try{e.disconnect()}catch{}try{e.close()}catch{}o=null}function h(){if(!(!e.soundEnabled||e.disposed))try{o||(o=q(a)),p()}catch{d()}}return{updateOceanAudio:f,syncOceanAudio:p,disposeOceanAudio:m,armAudio:h}}function ae(e){let{timeU:t,waterLevelU:n,scene:i}=e,a=document.createElement(`canvas`);a.width=a.height=1024;let o=a.getContext(`2d`);o.fillStyle=`#fff`,o.fillRect(0,0,1024,1024);let s=new R(a);s.flipY=!1;function c(){let e=new Uint8Array(16384*4),t=(e,t,n)=>{let r=Math.imul(e%n+37,374761393)^Math.imul(t%n+91,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967295};function n(e,n,r){let i=e/128*r,a=n/128*r,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;c=c*c*(3-2*c),l=l*l*(3-2*l);let u=t(o,s,r)*(1-c)+t(o+1,s,r)*c,d=t(o,s+1,r)*(1-c)+t(o+1,s+1,r)*c;return u*(1-l)+d*l}for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=(t*128+r)*4;e[i]=Math.round(n(r,t,16)*255),e[i+1]=Math.round(n(r,t,64)*255),e[i+2]=Math.round(n(r,t,32)*255),e[i+3]=255}let i=new A(e,128,128);return i.wrapS=i.wrapT=v,i.magFilter=r,i.minFilter=d,i.generateMipmaps=!0,i.needsUpdate=!0,i}let l=c();function f(e,r=!1){e.customProgramCacheKey=()=>r?`bed-caustics-v10`:`rock-caustics-v10`,e.onBeforeCompile=e=>{e.uniforms.uTime=t,e.uniforms.uWaterLevel=n,r&&(e.uniforms.tBedShade={value:s}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCausticPos;`).replace(`#include <project_vertex>`,`
        vec4 causticPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          causticPosition = instanceMatrix * causticPosition;
        #endif
        vCausticPos = (modelMatrix * causticPosition).xyz;
        #include <project_vertex>`);let i=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform float uWaterLevel;
varying vec3 vCausticPos;
`+(r?`uniform sampler2D tBedShade;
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
        ${r?`diffuseColor.rgb *= texture2D(tBedShade, vCausticPos.xz / 40.0 + .5).r; float sandWave=sin(vCausticPos.z*17.0+sin(vCausticPos.x*.8)*1.9); float grain=fract(sin(dot(vCausticPos.xz,vec2(127.1,311.7)))*43758.5453); diffuseColor.rgb *= .96+.04*sandWave+.02*grain;`:`
        float wetBand = 1.0 - smoothstep(uWaterLevel + .02, uWaterLevel + .28, vCausticPos.y);
        diffuseColor.rgb *= mix(1.0, .72, wetBand);
        `}
      }`);r||(i=i.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      {
        float wetBand = 1.0 - smoothstep(uWaterLevel + .02, uWaterLevel + .28, vCausticPos.y);
        roughnessFactor *= mix(1.0, .78, wetBand);
      }`)),e.fragmentShader=i}}let p=new m(40,40,96,96);p.rotateX(-Math.PI/2),ee(p);{let e=p.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,K(e.getX(t),e.getZ(t)));p.computeVertexNormals()}let h=new u({color:15917244,roughness:.94});return h.toneMapped=!1,f(h,!0),i.add(new M(p,h)),{bedShade:s,shadeContext:o,foamNoise:l,addCaustics:f}}function oe(e){let{addCaustics:t,random:n,shadeContext:r,scene:a,bedShade:o}=e;function c(e){let t=new s(e,32,20),n=t.attributes.position,r=new b;for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e);let t=.87+.1*Math.sin(r.x*3.1)*Math.sin(r.z*4.2+r.y*2.7)+.045*Math.cos(r.x*7.2+r.z*5.3)*Math.sin(r.y*6.8);r.multiplyScalar(t),n.setXYZ(e,r.x,r.y*.7,r.z)}return t.computeVertexNormals(),t}let l=[11576468,11050380,12562844,9804434,13088928],d=new u({roughness:.78,flatShading:!1});d.toneMapped=!1,t(d);let p=new i(c(1),d,H.rocks+3);p.name=`Stones`;let m=new f,h=new O,g=0,_=[];function v(e,t,i){let a=i*1.2+.22;_.push({x:e,z:t,radius:a,radius2:a*a}),m.position.set(e,K(e,t)+i*.28,t),m.rotation.set(n()*.6,n()*Math.PI*2,n()*.5),m.scale.set(i*(.85+n()*.3),i,i*(.8+n()*.4)),m.updateMatrix(),p.setMatrixAt(g,m.matrix),p.setColorAt(g++,h.setHex(l[Math.floor(n()*l.length)]));let o=(e/40+.5)*1024,s=(t/40+.5)*1024,c=i*1.35/40*1024,u=r.createRadialGradient(o,s,c*.15,o,s,c);u.addColorStop(0,`rgba(0, 0, 0, .24)`),u.addColorStop(.45,`rgba(0, 0, 0, .12)`),u.addColorStop(1,`rgba(0, 0, 0, 0)`),r.fillStyle=u,r.fillRect(o-c,s-c,c*2,c*2)}for(let e=0;e<H.rocks;e++){let e=n()*Math.PI*2,t=4.6+n()*7;v(Math.cos(e)*t,Math.sin(e)*t,.1+n()**2*.75)}return v(-4.8,.4,1.55),v(4.6,-2.8,1.6),v(-1.8,-5,1.45),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.computeBoundingSphere(),a.add(p),o.needsUpdate=!0,{rockObstacles:_,rocks:p}}function se(e){let{random:t,timeU:n,scene:r}=e,a=[];{let e=new s(1,20,14);e.scale(.31,.1,.085);let t=e.attributes.position,n=[];for(let e=0;e<t.count;e++){let r=N.smoothstep(t.getY(e),-.06,.07),i=new O(15660252).lerp(new O(6990767),r),a=Math.exp(-((t.getY(e)/.02)**2));i.lerp(new O(15782036),a*.55),n.push(i.r,i.g,i.b)}e.setAttribute(`color`,new T(n,3)),a.push(e)}a.push(G([[-.23,0,0],[-.47,.145,.012],[-.39,0,0],[-.23,0,0],[-.39,0,0],[-.47,-.145,-.012]],10735814)),a.push(G([[.08,.065,0],[-.13,.2,0],[-.23,.055,0]],11589828));for(let e of[-1,1]){a.push(G([[.11,-.02,e*.055],[-.07,-.035,e*.23],[-.12,-.055,e*.05]],14082746));let t=new s(.023,10,8);t.translate(.223,.033,e*.064),a.push(U(t,925474));let n=new s(.009,8,6);n.translate(.229,.04,e*.08),a.push(U(n,16773320))}let o=W(a),c=new Float32Array(30);for(let e=0;e<30;e++)c[e]=t()*Math.PI*2;o.setAttribute(`aPhase`,new g(c,1));let d=new u({vertexColors:!0,roughness:.42,metalness:.05,side:2});d.toneMapped=!1,d.onBeforeCompile=e=>{e.uniforms.uFishTime=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uFishTime;
attribute float aPhase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float tail=1.0-smoothstep(-.46,.1,position.x);
      transformed.z+=sin(uFishTime*7.5+aPhase-position.x*9.0)*.07*tail*tail;`)},d.customProgramCacheKey=()=>`cove-fish-dimensional`;let p=new i(o,d,30);p.name=`Three schools of reef fish`,p.frustumCulled=!1,p.instanceMatrix.setUsage(z),r.add(p);let h=document.createElement(`canvas`);h.width=h.height=64;let _=h.getContext(`2d`),v=_.createRadialGradient(32,32,3,32,32,32);v.addColorStop(0,`rgba(11,36,30,.38)`),v.addColorStop(.45,`rgba(11,36,30,.20)`),v.addColorStop(1,`rgba(11,36,30,0)`),_.fillStyle=v,_.fillRect(0,0,64,64);let y=new R(h),x=new l({map:y,transparent:!0,opacity:.34,depthWrite:!1});x.toneMapped=!1;let S=new m(1.15,.42);S.rotateX(-Math.PI/2);let C=new i(S,x,30);C.frustumCulled=!1,r.add(C);let w=[],E=new f;for(let e=0;e<30;e++){let n=Math.floor(e/3);w.push({school:e%3,phase:t()*.035,trail:Math.floor(n/3)*.72,spread:(n%3-1)*.48+(t()-.5)*.1,scale:.85+t()*.35,boid:t()<.72,anchor:new b,position:new b,velocity:new b,force:new b,initialized:!1}),p.setColorAt(e,new O(e%9==0?16045466:16777215))}return p.instanceColor.needsUpdate=!0,{fish:p,fishShadows:C,fishState:w,fishCount:30,fishDummy:E,shadowMat:x,shadowTexture:y}}function ce(e){let{touchU:t,rockObstacles:n,waveEnvelopeU:r,timeU:i,fishCount:a,fishState:o,fishDummy:s,fish:c,fishShadows:l}=e,u=new b,d=new b,f=new b,p=new b,m=new b,h=new b,g=-1;function _(e,i,a){let o=i*(.1+e.school*.018)+e.school*2.1+e.phase,s=2.1+e.school*.38+e.spread;a.set(Math.cos(o)*s+Math.sin(o)*e.trail+.15*Math.sin(i*.21+e.school),0,Math.sin(o)*s*.72-Math.cos(o)*e.trail*.72+.6);let c=i-t.value.z,l=a.x-t.value.x,u=a.z-t.value.y,d=Math.hypot(l,u);if(c>=0&&c<4&&d<3){let e=(1-Math.exp(-c*4))*Math.exp(-c*.7)*(3-d)*.7;a.x+=l/Math.max(d,.1)*e,a.z+=u/Math.max(d,.1)*e}for(let e=0;e<n.length;e++){let t=n[e],r=a.x-t.x,i=a.z-t.z,o=r*r+i*i;if(o<t.radius2){let e=Math.sqrt(o)||.001;a.x=t.x+r/e*t.radius,a.z=t.z+i/e*t.radius}}let f=r.value;return a.y=K(a.x,a.z)+.55+.05*Math.sin(o*3+e.phase)+f*.1,a}function v(e,n,r){let i=.1+e.school*.018,a=n*i+e.school*2.1+e.phase,o=2.1+e.school*.38+e.spread;r.set(-Math.sin(a)*i*o+Math.cos(a)*i*e.trail+.0315*Math.cos(n*.21+e.school),0,Math.cos(a)*i*o*.72-Math.sin(a)*i*e.trail*.72);let s=n-t.value.z;if(s>=0&&s<4){let e=u,n=e.x-t.value.x,i=e.z-t.value.y,a=Math.hypot(n,i);if(a<3){let e=(1-a/3)*Math.exp(-s*.7)*1.4;r.x+=n/Math.max(a,.1)*e,r.z+=i/Math.max(a,.1)*e}}return r}function y(){let e=g<0?.016:N.clamp(i.value-g,.008,.04);g=i.value;for(let e=0;e<a;e++){let t=o[e];_(t,i.value,t.anchor),t.initialized||(t.position.copy(t.anchor),t.velocity.set(.08,0,.02),t.initialized=!0)}for(let t=0;t<a;t++){let n=o[t];if(u.copy(n.anchor),n.boid){let r=1.05,s=2.1,c=0;p.set(0,0,0),m.set(0,0,0),h.set(0,0,0),n.force.subVectors(n.anchor,n.position).multiplyScalar(1.65);for(let e=0;e<a;e++){if(t===e||o[e].school!==n.school)continue;let i=o[e];f.subVectors(n.position,i.position);let a=f.lengthSq();a<1e-4||a>s*s||(c++,p.add(i.position),m.add(i.velocity),a<r*r&&h.addScaledVector(f,1/a))}c>0&&(p.multiplyScalar(1/c).sub(n.position).multiplyScalar(.18),m.multiplyScalar(1/c).sub(n.velocity).multiplyScalar(.12),n.force.add(p).add(m).addScaledVector(h,.08)),f.set(Math.sin(i.value*1.7+n.phase*31),Math.sin(i.value*2.3+n.phase*17)*.35,Math.cos(i.value*1.9+n.phase*23)).multiplyScalar(.045),n.force.add(f),n.velocity.addScaledVector(n.force,e).multiplyScalar(.992).clampLength(.055,.52),n.position.addScaledVector(n.velocity,e),u.copy(n.position)}else n.position.copy(n.anchor);v(n,i.value,d),d.x+=n.boid?n.velocity.x*.4:0,d.z+=n.boid?n.velocity.z*.4:0,s.position.copy(u),s.rotation.set(0,-Math.atan2(d.z,d.x),0),s.scale.setScalar(n.scale),s.updateMatrix(),c.setMatrixAt(t,s.matrix),s.position.x-=.13,s.position.z-=.08,s.position.y-=.5,s.rotation.set(0,0,0),s.updateMatrix(),l.setMatrixAt(t,s.matrix)}c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0}return{updateFish:y}}var le=12597547,J=11105866,ue=15988214;function de(e,t,n,r){e.push(t[0],t[1],t[2],n[0],n[1],n[2],r[0],r[1],r[2])}function fe(e){let t=new P;return t.setAttribute(`position`,new T(e,3)),t}function pe(e,t,n,r,i){let a=n[0]-t[0],o=n[1]-t[1],s=n[2]-t[2],c=r[0]-t[0],l=r[1]-t[1],u=r[2]-t[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=(t[0]+n[0]+r[0])/3-i[0],h=(t[1]+n[1]+r[1])/3-i[1],g=(t[2]+n[2]+r[2])/3-i[2];d*m+f*h+p*g<0?de(e,t,r,n):de(e,t,n,r)}function me(e,t,n,r,i,a){pe(e,t,n,r,a),pe(e,t,r,i,a)}function Y(e,t,n,r){de(e,t,n,r),de(e,t,r,n)}function X(e,t,n,r,i){Y(e,t,n,r),Y(e,t,r,i)}function he(t,n,r,i){let a=new b(n[0]-t[0],n[1]-t[1],n[2]-t[2]),o=new F(r,r,a.length(),i,1,!0),s=new V().setFromUnitVectors(new b(0,1,0),a.clone().normalize()),c=new e().compose(new b((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2),s,new b(1,1,1));return o.applyMatrix4(c)}function ge(e,t,n,r){let i=new D(n,r),a=new V().setFromUnitVectors(new b(0,0,1),new b(t[0],t[1],t[2]).normalize());return i.applyQuaternion(a),i.translate(e[0],e[1],e[2]),i}function _e(e,t){e=e.toNonIndexed(),e.deleteAttribute(`uv`),e.deleteAttribute(`normal`);let n=new O(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new E(i,3)),e}function ve(){let e=[],t=(t,n)=>e.push({g:t,c:n}),n=[-.0993,-.062,-.02,.022,.062,.096],r=[.038,.0445,.0457,.0445,.038,.024],i=[.0465,.043,.0417,.0417,.0435,.0465],a=[.03,.036,.037,.036,.03,.016],o=[.024,.019,.0175,.0175,.02,.026],s=[.014,.008,.006,.006,.009,.018],c=[.1242,.052,0],l=[.108,.03,0],d=n.length,f=[],p=[],m=[],g=[],_=[];for(let e=0;e<d;e++)f.push([n[e],i[e],r[e]]),p.push([n[e],o[e],a[e]]),m.push([n[e],s[e],0]),g.push([n[e],o[e],-a[e]]),_.push([n[e],i[e],-r[e]]);let v=[0,0,0],y=0;for(let e=0;e<d;e++)for(let t of[f[e],p[e],m[e],g[e],_[e]])v[0]+=t[0],v[1]+=t[1],v[2]+=t[2],y++;v[0]+=c[0],v[1]+=c[1],v[2]+=c[2],y++,v[0]+=l[0],v[1]+=l[1],v[2]+=l[2],y++,v[0]/=y,v[1]/=y,v[2]/=y;let b=[],x=(e,t,n)=>pe(b,e,t,n,v),S=(e,t,n,r)=>me(b,e,t,n,r,v);for(let e=0;e<d-1;e++)S(f[e],f[e+1],_[e+1],_[e]),S(f[e],f[e+1],p[e+1],p[e]),S(p[e],p[e+1],m[e+1],m[e]),S(_[e],_[e+1],g[e+1],g[e]),S(g[e],g[e+1],m[e+1],m[e]);x(f[d-1],c,_[d-1]),x(f[d-1],c,p[d-1]),x(p[d-1],c,l),x(p[d-1],l,m[d-1]),x(_[d-1],c,g[d-1]),x(g[d-1],c,l),x(g[d-1],l,m[d-1]),x(m[0],p[0],f[0]),x(m[0],f[0],_[0]),x(m[0],_[0],g[0]),t(fe(b),le);let C=[];X(C,[-.02,.011,0],[.048,.012,0],[.035,0,0],[-.005,0,0]),t(fe(C),le);let w=[];Y(w,[-.097,.03,0],[-.097,.012,0],[-.113,.004,0]),t(fe(w),le);let T=.0338;t(he([T,.03,0],[T,.3,0],.0045,6),J),t(ge([T,.3,0],[0,1,0],.0045,6),J);let E=[.0358,.058,0],D=[-.0715,.076,0];t(he(E,D,.0032,6),J),t(ge(D,[D[0]-E[0],D[1]-E[1],0],.0032,6),J);let O=[T,.294,0],k=[T,.0616,0],A=[T,.22,0],N=[T,.14,0],P=e=>[O[0]+(D[0]-O[0])*e,O[1]+(D[1]-O[1])*e,0],F=P(.318),I=P(.662),L=[(A[0]+F[0])/2,(A[1]+F[1])/2,.018],R=[(N[0]+I[0])/2,(N[1]+I[1])/2,.022],z=[(k[0]+D[0])/2,(k[1]+D[1])/2,.012],B=[];Y(B,O,A,L),Y(B,O,L,F),X(B,A,N,R,L),X(B,L,R,I,F),X(B,N,k,z,R),X(B,R,z,D,I),t(fe(B),ue);let V=j(e.map(e=>_e(e.g,e.c)));V.computeBoundingBox();let H=V.boundingBox;V.translate(-(H.min.x+H.max.x)/2,-H.min.y,-(H.min.z+H.max.z)/2),V.computeVertexNormals();let ee=new M(V,new u({vertexColors:!0,flatShading:!0,roughness:.85,metalness:0,side:2})),U=new h;return U.add(ee),U}function ye(e){let{scene:t,shadowMat:n}=e,r=[];{let e=[0,.14,.9],t=[0,.14,-.9],n=[-.43,.21,0],i=[.43,.21,0],a=[0,-.1,0],o=[0,-.035,.63],s=[0,-.035,-.63];r.push(G([e,n,o,n,a,o,n,s,a,n,t,s],15698864)),r.push(G([e,o,i,i,o,a,i,a,s,i,s,t],16366800)),r.push(G([e,[0,.035,0],n,n,[0,.035,0],t,t,[0,.035,0],i,i,[0,.035,0],e],14711712)),r.push(G([[0,.08,.59],[0,.76,-.08],[-.075,.1,-.55]],16769260)),r.push(G([[0,.08,.59],[.045,.09,-.55],[0,.76,-.08]],15771844)),r.push(G([[.008,.64,-.05],[.008,.71,-.071],[.008,.58,.065]],12072030)),r.push(G([[0,.76,-.08],[0,.73,.18],[0,.65,-.06]],13916802))}let i=W(r),a=new u({vertexColors:!0,roughness:.74,side:2,emissive:16369880,emissiveIntensity:.22});a.toneMapped=!1;let o=new M(i,a);o.name=`Pink folded paper boat`,t.add(o);let s=new m(1.5,2.6);s.rotateX(-Math.PI/2);let c=new M(s,n);t.add(c);let l=ve();return l.name=`Polyfork low-poly sailboat`,l.scale.setScalar(4.6),l.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1)}),t.add(l),{boat:o,boatShadow:c,polyforkBoat:l}}function be(e){let{random:t,scene:n}=e;function r(){let e=[],t=[],n=new O;function r(e,t){let n=(t/24-.5)*Math.PI*1.22,r=e/8;return[Math.sin(n)*r*.38,Math.sin(r*Math.PI)*.105+.014*Math.cos(n*22)*r,Math.cos(n)*r*.42]}function i(r,i,a,o){e.push(...r,...i,...a),n.setHex(o);for(let e=0;e<3;e++)t.push(n.r,n.g,n.b)}for(let e=0;e<8;e++)for(let t=0;t<24;t++){let n=r(e,t),a=r(e+1,t),o=r(e+1,t+1),s=r(e,t+1),c=t%4<2?16175276:16772299;i(n,o,a,c),i(n,s,o,c)}let a=new P;return a.setAttribute(`position`,new T(e,3)),a.setAttribute(`color`,new T(t,3)),a.computeVertexNormals(),a}let a=new u({vertexColors:!0,roughness:.72,side:2});a.toneMapped=!1;let o=new i(r(),a,24);o.name=`Ribbed scallop shells`;let s=new f;for(let e=0;e<24;e++){let n=t()*6.283,r=4+t()*4.5,i=Math.cos(n)*r,a=Math.sin(n)*r;s.position.set(i,K(i,a)+.025,a),s.rotation.set(0,t()*6.283,0),s.scale.setScalar(.55+t()*.6),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}n.add(o);let c=[],l=(e,t)=>{let n=e/48*Math.PI*2,r=(.24+.14*Math.cos(n*5))*t;return[Math.cos(n)*r,.085*(1-t)**.6+.018,Math.sin(n)*r]};for(let e=0;e<6;e++)for(let t=0;t<48;t++){let n=l(t,e/6),r=l(t,(e+1)/6),i=l(t+1,(e+1)/6),a=l(t+1,e/6);c.push(...n,...i,...r,...n,...a,...i)}let d=new P;d.setAttribute(`position`,new T(c,3)),d.computeVertexNormals();let p=new u({color:14711368,roughness:.94,side:2});p.toneMapped=!1;let m=new i(d,p,6);return m.name=`Terracotta sea stars`,[[3.5,3.2],[-4.1,2.2],[5,-2],[-2.8,5.6],[1.2,5.1],[-5.5,-3]].forEach(([e,n],r)=>{s.position.set(e,K(e,n)+.04,n),s.rotation.set(0,r*1.7,0),s.scale.setScalar(.8+t()*.5),s.updateMatrix(),m.setMatrixAt(r,s.matrix)}),n.add(m),{shells:o,stars:m}}var xe=2375228,Se=1715756,Ce=15921385,we=[16181176,15921385,16044996,16181176,15719627],Te=[13916802,15251530,2375228,13916802,15251530],Ee=we.length,De=.36,Z=.21,Oe=Ee*De+.12,Q=.022,ke=16;function $(e,t,n,r,i,a,o){let s=new P;s.setAttribute(`position`,new T([t,a,r,t,a,i,n,a,i,t,a,r,n,a,i,n,a,r],3)),e.push({g:s,color:o})}function Ae(){let e=[],t=-Oe/2;for(let n=0;n<ke;n++){let r=t+Oe*n/ke,i=t+Oe*(n+1)/ke;$(e,r,i,-.21,Z,Q,xe);for(let t of[-.21,Z]){let n=new P;n.setAttribute(`position`,new T([r,0,t,r,Q,t,i,Q,t,r,0,t,i,Q,t,i,0,t],3)),e.push({g:n,color:Se})}}for(let n of[t,-t]){let t=new P;t.setAttribute(`position`,new T([n,0,-.21,n,Q,-.21,n,Q,Z,n,0,-.21,n,Q,Z,n,0,Z],3)),e.push({g:t,color:Se})}let n=.027999999999999997;for(let r=0;r<Ee;r++){let i=t+.06+De*(r+.5);$(e,i-.14,i,-.12,.12,n,we[r]),$(e,i,i+.14,-.12,.12,n,we[r]);let a=i+(r%2?.03:-.04),o=r%2?-.02:.03;$(e,a-.045,a+.045,o-.035,o+.035,.032,Te[r]);for(let t=0;t<2;t++){let r=i-.09+t*.18;for(let t of[-.168,.168])$(e,r-.028,r+.028,t-.02,t+.02,n,Ce)}}return W(e.map(({g:e,color:t})=>{e.computeVertexNormals();let n=e.attributes.position.count,r=new O(t),i=new Float32Array(n*3);for(let e=0;e<n;e++)i[e*3]=r.r,i[e*3+1]=r.g,i[e*3+2]=r.b;return e.setAttribute(`color`,new E(i,3)),e}))}var je=`
  uniform float uTime;
  uniform float uWaveStrength;
  uniform float uWaveEnvelope;
  uniform vec2 uSurfFront;
  uniform vec2 uSurfDirection;
  uniform float uSurfHeight;
  uniform float uSurfWidth;
  uniform float uWaterLevel;
  float stripWave(vec2 d, float f, float a, float s, vec2 p) {
    return a * sin(dot(p, normalize(d)) * f + uTime * s);
  }
  float stripSwell(float d, float w) {
    float w2 = uSurfWidth * uSurfWidth, tail = d + 2.0;
    return w * (exp(-d * d / w2) - .24 * exp(-tail * tail / (w2 * 3.0)));
  }
  float stripWaterHeight(vec2 p) {
    float chop = 0.42 + 1.73 * uWaveEnvelope;
    float swellGain = 0.75 + 0.60 * uWaveEnvelope;
    float h = stripWave(vec2( 1.0,  0.3), 0.8, 0.085 * chop, 1.2, p)
            + stripWave(vec2(-0.7,  1.0), 1.3, 0.065 * chop, 1.6, p)
            + stripWave(vec2( 0.5, -1.0), 2.2, 0.042 * chop, 2.2, p)
            + stripWave(vec2(-1.0, -0.4), 3.5, 0.022 * chop, 2.8, p);
    h *= uWaveStrength * (1.0 - smoothstep(18.0, 65.0, length(p)));
    vec2 across = vec2(-uSurfDirection.y, uSurfDirection.x);
    float crossPosition = dot(p, across);
    float along = dot(p, uSurfDirection) + .32 * sin(crossPosition * .48);
    float swell = stripSwell(along - uSurfFront.x, 1.0) + stripSwell(along - uSurfFront.y, .78);
    h += swell * uSurfHeight * swellGain * (1.0 - smoothstep(13.0, 23.0, abs(dot(p, uSurfDirection))));
    return uWaterLevel + h;
  }
`;function Me(e){let{scene:t,timeU:n,waveStrengthU:r,waveEnvelopeU:i,surfFrontU:a,surfDirectionU:o,surfHeightU:s,waterLevelU:c}=e,l=new u({vertexColors:!0,flatShading:!0,roughness:.62,side:2});l.toneMapped=!1,l.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:n,uWaveStrength:r,uWaveEnvelope:i,uSurfFront:a,uSurfDirection:o,uSurfHeight:s,uSurfWidth:{value:H.surf.width},uWaterLevel:c}),e.vertexShader=je+e.vertexShader.replace(`#include <project_vertex>`,`
      vec4 stripWorld = modelMatrix * vec4(transformed, 1.0);
      // Lift: local y (thickness) plus a margin above the water's own surface,
      // which also covers the capillary ripples this height leaves out.
      stripWorld.y = stripWaterHeight(stripWorld.xz) + transformed.y + .06;
      vec4 mvPosition = viewMatrix * stripWorld;
      gl_Position = projectionMatrix * mvPosition;
    `)},l.customProgramCacheKey=()=>`shallows-film-strip`;let d=new M(Ae(),l);d.name=`Film strip drifting on the water`,d.frustumCulled=!1,t.add(d);function f(){let e=n.value;d.position.set(2.5+Math.sin(e*.045)*.45,0,2.75+Math.sin(e*.031+1.2)*.3),d.rotation.y=-.55+Math.sin(e*.05)*.3}return f(),{filmStrip:d,updateFilmStrip:f}}function Ne(t){let{timeU:n,surfDirectionU:r,gains:i,waveStrengthU:a,surfFrontU:o,surfHeightU:s,wakeU:c,boat:l,waterLevelU:u,boatShadow:d,waveEnvelopeU:f,polyforkBoat:p}=t,m=[[1,.3,.8,.085,1.2],[-.7,1,1.3,.065,1.6],[.5,-1,2.2,.042,2.2],[-1,-.4,3.5,.022,2.8]].map(([e,t,n,r,i])=>{let a=Math.hypot(e,t);return{nx:e/a,nz:t/a,f:n,amp:r,speed:i}}),h=[1,.78],g=new b,_=new b,v=new b,y=new e;function x(){let e=n.value,t=.9+Math.sin(e*.075)*1.35,b=.35+Math.cos(e*.075)*1.1,x=r.value,S=x.x,C=x.y,w=-C,T=S,E=0,D=0,O=0,k=i.chop;for(let n=0;n<4;n++){let r=m[n],i=(t*r.nx+b*r.nz)*r.f+e*r.speed,a=Math.sin(i),o=Math.cos(i);E+=r.amp*k*a,D+=r.nx*r.f*r.amp*k*o,O+=r.nz*r.f*r.amp*k*o}let A=a.value;E*=A,D*=A,O*=A;let j=i.swell,M=t*S+b*C,P=t*w+b*T,F=.32*Math.sin(P*.48),I=o.value.x,L=o.value.y,R=H.surf.width*H.surf.width,z=S+w*.1536*Math.cos(P*.48),B=C+T*.1536*Math.cos(P*.48),V=s.value*j;for(let e=0;e<2;e++){let t=e===0?I:L,n=h[e],r=M+F-t,i=r+2,a=Math.exp(-r*r/R),o=Math.exp(-i*i/(3*R));E+=n*(a-.24*o)*V;let s=n*(-2*r/R*a+.16*i/R*o)*V;D+=s*z,O+=s*B}g.set(-D,1,-O).normalize(),_.set(1.35*Math.cos(e*.075),0,-1.1*Math.sin(e*.075)).normalize(),c.value.set(t,b,_.x,_.z),_.addScaledVector(g,-_.dot(g)).normalize(),l.position.set(t,u.value+E+.11,b),v.crossVectors(g,_),y.makeBasis(v,g,_),l.quaternion.setFromRotationMatrix(y),d.position.set(t-.5,K(t-.5,b-.3)+.028,b-.3),d.rotation.y=Math.atan2(_.x,_.z);{let t=e*.065+1.8,n=-2.6+S*Math.sin(t)*1.05+w*Math.cos(t)*.28,r=-1.85+C*Math.sin(t)*1.05+T*Math.cos(t)*.28,c=0,l=0,d=0;for(let t of m){let a=(n*t.nx+r*t.nz)*t.f+e*t.speed,o=Math.sin(a),s=Math.cos(a);c+=t.amp*i.chop*o,l+=t.nx*t.f*t.amp*i.chop*s,d+=t.nz*t.f*t.amp*i.chop*s}let b=a.value*(1-N.smoothstep(Math.hypot(n,r),18,65));c*=b,l*=b,d*=b;let x=1-N.smoothstep(Math.hypot(n,r),3,12),E=.6+1.2*f.value;for(let[t,i,a,o,s]of[[.9,.7,11,.003,5.4],[-.6,.9,16,.002,6.8],[.3,-.95,23,.0012,8.6]]){let u=Math.hypot(t,i),f=t/u,p=i/u,m=(n*f+r*p)*a+e*s;c+=o*E*Math.sin(m)*x;let h=o*E*a*Math.cos(m)*x;l+=f*h,d+=p*h}let D=n*S+r*C,O=n*w+r*T,k=.32*Math.sin(O*.48),A=S+w*.1536*Math.cos(O*.48),j=C+T*.1536*Math.cos(O*.48),M=i.swell,P=H.surf.width**2,F=1-N.smoothstep(Math.abs(D),13,23),I=s.value*M*F;for(let e=0;e<2;e++){let t=h[e],n=D+k-(e?o.value.y:o.value.x),r=n+2,i=Math.exp(-n*n/P),a=Math.exp(-r*r/(3*P));c+=t*(i-.24*a)*I;let s=t*(-2*n/P*i+.16*r/P*a)*I;l+=s*A,d+=s*j}let L=g.set(-l,1,-d).normalize();_.set(S,0,C).addScaledVector(L,-_.dot(L)).normalize(),p.position.set(n,u.value+c+.12,r),v.crossVectors(L,_),y.makeBasis(v,L,_),p.quaternion.setFromRotationMatrix(y)}}return{updateBoat:x}}var Pe=`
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
`,Fe=`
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
    // Far ahead of the boat, behind is large and negative: exp(-behind * k)
    // overflows to infinity and 0 * infinity is NaN, drawn as a black band at
    // the horizon (mediump floats on phones overflow from about e^11, so the band
    // there is wide). The smoothstep is 0 for behind < .04, so clamping at 0
    // changes nothing anywhere the wake is visible.
    float wakeDecay = max(behind, 0.0);
    float wake = exp(-pow((sideways - behind * .31) / .055, 2.0)) * exp(-wakeDecay * 1.2) * smoothstep(.1, .5, behind);
    col += vec3(.10, .15, .14) * wake;
    float wakeFoam = exp(-pow((sideways - behind * .31) / .13, 2.0))
                   * exp(-wakeDecay * .82) * smoothstep(.04, .34, behind);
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
`;function Ie(e){let{renderer:t,quality:n,timeU:r,touchU:i,wakeU:a,waveStrengthU:o,waveEnvelopeU:s,lowQualityU:c,surfFrontU:u,surfDirectionU:d,surfHeightU:f,foamNoise:h,camera:g,sunDir:_,horizonColor:v,nightU:S,waterLevelU:C,scene:w,qualitySettings:T,initialQuality:E,onStatus:D,sun:A,hemi:j}=e,N=new p(1,1);N.depthTexture=new k(1,1),N.texture.generateMipmaps=!1,t.capabilities.isWebGL2&&n===`high`&&(N.samples=4);let P=new y({uniforms:{uTime:r,uTouch:i,uWake:a,uWaveStrength:o,uWaveEnvelope:s,uLowQuality:c,uSurfFront:u,uSurfDirection:d,uSurfHeight:f,uSurfWidth:{value:H.surf.width},tRefraction:{value:N.texture},tDepth:{value:N.depthTexture},tFoam:{value:h},uNear:{value:g.near},uFar:{value:g.far},uSunDir:{value:_},uAbsorption:{value:new b(...H.absorption)},uDeepColor:{value:new O(...H.deepColor)},uSssColor:{value:new O(...H.sssColor)},uHorizonColor:{value:v},uNight:S,uTexel:{value:new x(1,1)}},vertexShader:Pe,fragmentShader:Fe});function F(e){let t=new m(40,40,e,e);return t.rotateX(-Math.PI/2),ee(t),t}let I=new M(new m(1200,1200),new l({color:new O(.12,.29,.32),toneMapped:!1}));I.name=`Ocean edge fill`,I.rotation.x=-Math.PI/2,I.position.y=C.value-1.2,I.layers.set(1),w.add(I);let L=new M(F(T.segments),P);L.position.y=C.value,L.layers.set(1),w.add(L);let R=new y({uniforms:P.uniforms,vertexShader:Pe,fragmentShader:Fe,side:2}),z=new M(F(28),R);z.name=`Low-poly water surface`,z.position.y=C.value,z.layers.set(1),z.visible=!1,w.add(z);function B(){let e=Number(navigator.deviceMemory||0),n=Number(navigator.hardwareConcurrency||0);return t.capabilities.maxTextureSize<4096||e>0&&e<=2||n>0&&n<=2}e.qualityMode=E===`low`||E===`auto`&&B()?`low`:`rich`;function V(t=e.qualityMode){e.qualityMode=t===`low`?`low`:`rich`,c.value=+(e.qualityMode===`low`),L.visible=e.qualityMode===`rich`,z.visible=e.qualityMode===`low`,D({kind:`quality`,quality:e.qualityMode}),e.onResize(),e.requestRender()}let U=new O(.68,.82,.86),W=new O(.035,.075,.12),G=new O(...H.deepColor),K=new O(.025,.13,.18),te=new O(...H.sssColor),ne=new O(.1,.23,.27);function re(){let e=document.documentElement.dataset.theme===`dark`;S.value=+!!e,v.copy(e?W:U),w.background=v,w.fog.color.copy(v),P.uniforms.uDeepColor.value.copy(e?K:G),P.uniforms.uSssColor.value.copy(e?ne:te),A.color.set(e?9349584:16772563),A.intensity=e?.62:2.3,j.color.set(e?2308962:12573183),j.groundColor.set(e?1120804:7036751),j.intensity=e?.72:1.15}let q=new MutationObserver(re);return q.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),re(),{rt:N,waterMat:P,setQuality:V,themeObserver:q}}function Le(e){let{quality:t,qualitySettings:n,camera:r,viewW:i,viewH:a,renderer:o,rt:s,waterMat:c,controls:l,waveStrengthU:u,surfHeightU:d}=e,f=new x,p=1,m=[],h=0;function g(){return e.mode!==`explore`&&t===`auto`?.65:n.refraction}function _(){if(e.disposed||e.contextLost)return;r.aspect=i()/a(),r.updateProjectionMatrix();let l=e.mode!==`explore`,u=l&&t===`auto`?1.25:n.dpr,d=n.pixels*(l&&t===`auto`?.8:1);o.setPixelRatio(Math.min(devicePixelRatio,u,Math.sqrt(d/(i()*a())))),o.setSize(i(),a()),o.getDrawingBufferSize(f);let m=g()*p,h=o.capabilities.isWebGL2&&t===`high`?4:0;s.samples!==h&&(s.dispose(),s.samples=h),s.setSize(Math.max(1,Math.floor(f.x*m)),Math.max(1,Math.floor(f.y*m))),c.uniforms.uTexel.value.set(1/s.width,1/s.height),e.requestRender()}function v(e){let n=H.dynamicScale;if(!n.enabled||t!==`auto`||e<=0||e>80||(m.push(e),m.length>n.sampleCount&&m.shift(),m.length<n.sampleCount))return;let r=performance.now();if(r-h<n.cooldownMs)return;let i=0;for(let e=0;e<m.length;e++)i+=m[e];let a=i/m.length,o=p;a>n.targetMs*1.35&&p>n.min?o=Math.max(n.min,p-.1):a<n.targetMs*.85&&p<n.max&&(o=Math.min(n.max,p+.05)),o===p?h=r:(p=o,_(),m.length=0,h=r)}function y(){let t=l.enableDamping;l.enableDamping=!1,l.update(),l.target.set(0,.4,0),r.position.set(...e.mode===`explore`?[3.2,9.8,12]:[3,12.5,13.5]),l.update(),l.enableDamping=t,e.requestRender()}function b(t=e.mode){e.mode=t===`explore`?`explore`:`preview`,l.enabled=e.mode===`explore`,o.domElement.tabIndex=e.mode===`explore`?0:-1,o.domElement.setAttribute(`aria-hidden`,String(e.mode!==`explore`)),o.domElement.style.touchAction=e.mode===`explore`?`pan-y`:`auto`,u.value=H.waveStrength*(e.mode===`explore`?1:.55),d.value=H.surf.height*(e.mode===`explore`?1:.75),y(),_(),e.syncAnimation()}return{onResize:_,updateDynamicScale:v,resetCamera:y,setMode:b}}function Re(e){let{onInteract:t,controls:n,camera:r,renderer:i,rt:a,scene:o,timeU:s}=e,c=0,l=!1;function u(){l||(l=!0,t())}function d(){e.disposed||e.contextLost||(n.enabled&&n.update(),e.updateSurf(),e.updateWaveEnvelope(),e.updateBoat(),e.updateFilmStrip(),e.updateFish(),e.updateOceanAudio(),r.layers.set(0),i.setRenderTarget(a),i.render(o,r),r.layers.set(1),i.setRenderTarget(null),i.render(o,r),r.layers.set(0))}function f(t){let n=c?Math.min((t-c)/1e3,.1):0;c=t,s.value+=n*H.speed,e.updateDynamicScale(n*1e3),d()}function p(){e.disposed||e.contextLost||e.running||e.renderRequest||document.hidden||!e.inView||(e.renderRequest=requestAnimationFrame(()=>{e.renderRequest=0,!document.hidden&&e.inView&&d()}))}function m(){e.disposed||(e.running=!e.paused&&!document.hidden&&e.inView&&!e.contextLost,n.enableDamping=!e.paused,c=0,i.setAnimationLoop(e.running?f:null),e.running&&e.renderRequest&&(cancelAnimationFrame(e.renderRequest),e.renderRequest=0),e.syncOceanAudio(),p())}return{renderFrame:d,requestRender:p,syncAnimation:m,hideIntroOnce:u}}function ze(e){var n;let{renderer:r,camera:i,boat:a,onBoatEgg:o,touchU:s,timeU:l,container:u,motionPreference:d,controls:f,onStatus:p,themeObserver:m,scene:h,rocks:g,fish:_,fishShadows:v,shells:y,stars:S,shadowTexture:C,bedShade:w,foamNoise:T,rt:E}=e,D=new AbortController,O=new t,k=new c(new b(0,1,0),-H.waterLevel),A=new b,j=null,M=0,P=0;r.domElement.addEventListener(`pointerdown`,t=>{e.hideIntroOnce(),j={x:t.clientX,y:t.clientY}},{signal:D.signal}),r.domElement.addEventListener(`pointerup`,t=>{if(e.mode!==`explore`||!j||Math.hypot(t.clientX-j.x,t.clientY-j.y)>7){j=null;return}let n=r.domElement.getBoundingClientRect();if(O.setFromCamera(new x((t.clientX-n.left)/n.width*2-1,1-(t.clientY-n.top)/n.height*2),i),O.intersectObject(a,!1).length){let e=performance.now();M=e-P>3e3?1:M+1,P=e,M>=10&&(M=0,o())}O.ray.intersectPlane(k,A)&&(s.value.set(A.x,A.z,l.value,1),e.requestRender()),j=null},{signal:D.signal});function F(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:D.signal})}let L=new ResizeObserver(()=>e.onResize());L.observe(u),F(document,`visibilitychange`,e.syncAnimation),F(d,`change`,()=>{e.paused=d.matches||e.userPaused,e.syncAnimation()}),f.addEventListener(`change`,e.requestRender),F(r.domElement,`keydown`,t=>{if(e.mode!==`explore`||![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(t.key))return;t.preventDefault(),e.hideIntroOnce();let n=i.position.clone().sub(f.target),r=new I().setFromVector3(n);t.key===`ArrowLeft`&&(r.theta-=.08),t.key===`ArrowRight`&&(r.theta+=.08),t.key===`ArrowUp`&&(r.phi-=.08),t.key===`ArrowDown`&&(r.phi+=.08),r.phi=N.clamp(r.phi,f.minPolarAngle,f.maxPolarAngle),i.position.copy(f.target).add(n.setFromSpherical(r)),f.update(),e.requestRender()});let R=new IntersectionObserver(t=>{e.inView=t[0].isIntersecting,e.syncAnimation()});R.observe(r.domElement),F(r.domElement,`webglcontextlost`,t=>{t.preventDefault(),e.contextLost=!0,e.syncAnimation(),p({kind:`context-lost`,message:`The water is taking a moment. It will return when graphics are available.`})}),F(r.domElement,`webglcontextrestored`,()=>{e.contextLost=!1,p({kind:`ready`}),e.onResize(),e.syncAnimation()});function z(){if(!e.disposed){e.disposed=!0,e.disposeOceanAudio(),r.setAnimationLoop(null),cancelAnimationFrame(e.renderRequest),R.disconnect(),L.disconnect(),m.disconnect(),D.abort(),f.removeEventListener(`change`,e.requestRender),f.dispose(),h.traverse(e=>{if(e.isMesh){try{e.geometry.dispose()}catch{}try{e.material&&e.material.dispose()}catch{}}});try{g.dispose()}catch{}try{_.dispose()}catch{}try{v.dispose()}catch{}try{y.dispose()}catch{}try{S.dispose()}catch{}try{C.dispose()}catch{}try{w.dispose()}catch{}try{T.dispose()}catch{}try{E.dispose()}catch{}try{r.dispose()}catch{}}}return F(window,`pagehide`,t=>{t.persisted?(r.setAnimationLoop(null),e.running=!1,e.syncOceanAudio()):z()}),F(window,`pageshow`,t=>{t.persisted&&e.syncAnimation()}),e.setQuality(e.qualityMode),e.setMode(),e.renderFrame(),p({kind:`ready`}),F(window,`pointerdown`,e.armAudio),F(window,`keydown`,e.armAudio),(n=navigator.userActivation)!=null&&n.hasBeenActive&&e.armAudio(),{dispose:z}}function Be(e,{sound:t=!0,initialPaused:r=!1,initialMode:i=`preview`,initialQuality:s=`auto`,onStatus:c=()=>{},onInteract:l=()=>{},onBoatEgg:u=()=>{}}={}){let d=()=>Math.max(1,e.clientWidth),f=()=>Math.max(1,e.clientHeight),p=`auto`,m=H.quality[p],h=matchMedia(`(prefers-reduced-motion: reduce)`),g;try{g=new w({antialias:!0,powerPreference:`high-performance`})}catch(e){throw console.error(`Renderer creation failed`,e),c({kind:`failed`,message:`This browser could not start the water scene.`}),e}g.toneMapping=4,g.toneMappingExposure=1.08,g.outputColorSpace=a,g.setPixelRatio(Math.min(window.devicePixelRatio,m.dpr)),g.setSize(d(),f()),g.domElement.setAttribute(`aria-label`,`A sunlit coastal pool with swimming fish, sea stars, shells and a pink paper boat. Tap for ripples, drag sideways to look around, or use the arrow keys.`),g.domElement.setAttribute(`role`,`img`),g.domElement.tabIndex=0,g.domElement.className=`shallows-canvas`,e.appendChild(g.domElement);let v=new _,y=new O(.68,.82,.86);g.setClearColor(y,1),v.background=y,v.fog=new B(y,30,85);let T=new o(52,d()/f(),.1,300);T.position.set(3.2,9.8,12);let E=new L(T,g.domElement);E.target.set(0,.4,0),E.enableDamping=!0,E.dampingFactor=.08,E.enablePan=!1,E.enableZoom=!1,E.maxPolarAngle=N.degToRad(72),E.minPolarAngle=N.degToRad(8),E.minDistance=2.5,E.maxDistance=20,g.domElement.style.touchAction=`pan-y`,typeof E._onMouseWheel==`function`&&g.domElement.removeEventListener(`wheel`,E._onMouseWheel);let D=new b(.5,.8,.3).normalize(),k=new C(16772563,2.3);k.position.copy(D).multiplyScalar(20),v.add(k);let A=new n(12573183,7036751,1.15);v.add(A);let j={value:0},M={value:0},P={value:0},F={value:H.waterLevel},I={value:H.waveStrength},R={value:0},z={value:new x},V={value:H.surf.height},ee={value:new x(...H.surf.direction).normalize()},U={chop:1,swell:1},W={value:new S(0,0,-100,0)},G={value:new S(0,0,1,0)},K=te(H.seed),q={container:e,viewW:d,viewH:f,onStatus:c,onInteract:l,onBoatEgg:u,initialQuality:s,mode:i===`explore`?`explore`:`preview`,userPaused:r,paused:h.matches||r,disposed:!1,inView:!0,contextLost:!1,running:!1,renderRequest:0,soundEnabled:!!t,quality:p,qualitySettings:m,motionPreference:h,renderer:g,scene:v,camera:T,controls:E,sunDir:D,sun:k,hemi:A,horizonColor:y,timeU:j,nightU:M,lowQualityU:P,waterLevelU:F,waveStrengthU:I,waveEnvelopeU:R,surfFrontU:z,surfHeightU:V,surfDirectionU:ee,gains:U,touchU:W,wakeU:G,random:K};return Object.assign(q,ne(q)),Object.assign(q,re(q)),Object.assign(q,ie(q)),Object.assign(q,ae(q)),Object.assign(q,oe(q)),Object.assign(q,se(q)),Object.assign(q,ce(q)),Object.assign(q,ye(q)),Object.assign(q,be(q)),Object.assign(q,Me(q)),Object.assign(q,Ne(q)),Object.assign(q,Ie(q)),Object.assign(q,Le(q)),Object.assign(q,Re(q)),Object.assign(q,ze(q)),{setMode:q.setMode,setQuality:q.setQuality,getQuality:()=>q.qualityMode,resetView:q.resetCamera,setPaused(e){q.userPaused=!!e,q.paused=q.motionPreference.matches||q.userPaused,q.syncAnimation()},setSound(e){q.soundEnabled=!!e,q.soundEnabled?q.armAudio():q.syncOceanAudio()},dispose:q.dispose}}export{Be as createShallows};