import{a as k,W as C,O as G,T as V,e as B,f as O,R as q,g as N,h as W,V as H,i as $,j as I,b as J,d as K}from"./DDquoJWH.js";import{d as Q,j as Z,r as _,o as ee,k as te,A as ae,c as U,a as j,l as ne,b as M,m as oe,e as z,F as se}from"#entry";const re=`
uniform float time;
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ie=`
uniform sampler2D uDataTexture;
uniform sampler2D uTexture;
uniform vec4 resolution;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec4 offset = texture2D(uDataTexture, vUv);
  gl_FragColor = texture2D(uTexture, uv - 0.02 * offset.rg);
}
`,le=Q({__name:"GridDistortion",props:{grid:{default:15},mouse:{default:.1},strength:{default:.15},relaxation:{default:.9},imageSrc:{},className:{default:""}},setup(T){const o=T,v=Z("containerRef"),y=_(1),E=_(null),P=_(null);let h=()=>{};const D=()=>{const a=v.value;if(!a)return;const w=new k,p=new C({antialias:!0,alpha:!0,powerPreference:"high-performance"});p.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.appendChild(p.domElement);const l=new G(0,0,0,0,-1e3,1e3);l.position.z=2,E.value=l;const d={time:{value:0},resolution:{value:new H},uTexture:{value:null},uDataTexture:{value:null}};new V().load(o.imageSrc,e=>{e.minFilter=B,y.value=e.image.width/e.image.height,d.uTexture.value=e,x()});const t=o.grid,g=new Float32Array(4*t*t);for(let e=0;e<t*t;e++)g[e*4]=Math.random()*255-125,g[e*4+1]=Math.random()*255-125;P.value=new Float32Array(g);const m=new O(g,t,t,q,N);m.needsUpdate=!0,d.uDataTexture.value=m;const R=new W({side:$,uniforms:d,vertexShader:re,fragmentShader:ie}),L=new I(1,1,t-1,t-1),S=new J(L,R);w.add(S);const x=()=>{const e=a.offsetWidth,r=a.offsetHeight,c=e/r,i=y.value;p.setSize(e,r);const n=Math.max(c/i,1);S.scale.set(i*n,n,1);const u=1,f=u*c;l.left=-f/2,l.right=f/2,l.top=u/2,l.bottom=-u/2,l.updateProjectionMatrix(),d.resolution.value.set(e,r,1,1)},s={x:0,y:0,prevX:0,prevY:0,vX:0,vY:0},b=e=>{const r=a.getBoundingClientRect(),c=(e.clientX-r.left)/r.width,i=1-(e.clientY-r.top)/r.height;s.vX=c-s.prevX,s.vY=i-s.prevY,Object.assign(s,{x:c,y:i,prevX:c,prevY:i})},A=()=>{m.needsUpdate=!0,Object.assign(s,{x:0,y:0,prevX:0,prevY:0,vX:0,vY:0})};a.addEventListener("mousemove",b),a.addEventListener("mouseleave",A),window.addEventListener("resize",x),x();const F=()=>{requestAnimationFrame(F),d.time.value+=.05;const e=m.image.data;for(let n=0;n<t*t;n++)e[n*4]*=o.relaxation,e[n*4+1]*=o.relaxation;const r=t*s.x,c=t*s.y,i=t*o.mouse;for(let n=0;n<t;n++)for(let u=0;u<t;u++){const f=Math.pow(r-n,2)+Math.pow(c-u,2);if(f<i*i){const X=4*(n+t*u),Y=Math.min(i/Math.sqrt(f),10);e[X]+=o.strength*100*s.vX*Y,e[X+1]-=o.strength*100*s.vY*Y}}m.needsUpdate=!0,p.render(w,l)};F(),h=()=>{a.removeEventListener("mousemove",b),a.removeEventListener("mouseleave",A),window.removeEventListener("resize",x),p.dispose(),L.dispose(),R.dispose(),m.dispose(),d.uTexture.value&&d.uTexture.value.dispose()}};return ee(()=>{h(),D()}),te(()=>{const a=v.value;a&&(a.innerHTML=""),h()}),ae(()=>o,()=>{h(),v.value&&D()},{immediate:!0}),(a,w)=>(j(),U("div",{ref_key:"containerRef",ref:v,class:ne([o.className,"w-full h-full overflow-hidden"])},null,2))}}),ce=Object.assign(le,{__name:"GridDistortion"}),ue={class:"grid md:grid-cols-2 gap-6 mt-20 md:mt-0 md:h-screen md:overflow-hidden p-6 md:pr-6 md:p-0 auth relative"},de={class:"hidden md:block z-20"},me={class:"h-screen w-full absolute top-0 left-0 -z-10"},he={__name:"auth",setup(T){return(o,v)=>(j(),U(se,null,[M("div",ue,[M("div",de,[z(ce,{imageSrc:"/auth/background.png",grid:40,mouse:.1,strength:.15,relaxation:.9})]),oe(o.$slots,"default")]),M("div",me,[z(K,{"noise-intensity":0,"scanline-intensity":3,speed:2,"scanline-frequency":10,"warp-amount":5,"resolution-scale":1})])],64))}};export{he as default};
