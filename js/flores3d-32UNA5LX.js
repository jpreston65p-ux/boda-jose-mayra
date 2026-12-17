import{a as U,b as V,c as W,d as _,e as S,f as B}from"./chunk-WVAHRDJL.js";var J=`
attribute vec3 position;
attribute vec3 normal;
attribute vec3 color;
attribute vec3 centro;
attribute vec2 extra;          // x: material, y: retardo de apertura
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uAbre;
varying vec3 vN;
varying vec3 vPos;
varying vec3 vCol;
varying float vMat;
void main(){
  float k = clamp(uAbre * 1.7 - extra.y, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  vec3 p = centro + (position - centro) * mix(0.001, 1.0, k);
  float m = step(extra.x, 0.5) + step(2.5, extra.x);            // p\xE9talos y perlas se mecen
  p += m * vec3(sin(uTime * 0.7 + centro.y * 3.0), cos(uTime * 0.6 + centro.x * 2.0), 0.0) * 0.006;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vPos = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = color;
  vMat = extra.x;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,K=`
precision highp float;
uniform vec3 cameraPosition;
varying vec3 vN;
varying vec3 vPos;
varying vec3 vCol;
varying float vMat;
void main(){
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vPos);
  vec3 L = normalize(vec3(-0.45, 0.65, 0.85));
  vec3 L2 = normalize(vec3(0.7, -0.25, 0.55));
  float dif = max((dot(N, L) + 0.35) / 1.35, 0.0);
  float spec = max(dot(reflect(-L, N), V), 0.0);
  vec3 col;
  if (vMat < 0.5) {                       // p\xE9talo
    float tras = pow(max(dot(-N, L), 0.0), 2.0) * 0.22;
    col = vCol * (0.7 + 0.36 * dif + 0.08 * max(dot(N, L2), 0.0)) + vCol * tras + vec3(1.0, 0.97, 0.9) * pow(spec, 24.0) * 0.07;
  } else if (vMat < 1.5) {                // oro
    vec3 R = reflect(-V, N);
    float amb = smoothstep(-0.3, 0.9, R.y) * 0.55 + smoothstep(0.55, 1.0, dot(R, L)) * 0.8;
    col = vCol * (0.4 + 0.5 * dif) + vec3(1.0, 0.92, 0.72) * (amb * 0.5 + pow(spec, 40.0) * 0.9);
  } else if (vMat < 2.5) {                // panel de tela satinada
    col = vCol * (0.8 + 0.24 * dif) + vec3(1.0) * pow(spec, 10.0) * 0.05;
  } else {                                // perla
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.0);
    col = vCol * (0.66 + 0.4 * dif) + vec3(1.0) * pow(spec, 60.0) * 0.8 + vec3(0.95, 0.88, 0.74) * fres * 0.3;
  }
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`,Q=e=>()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},F=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],j=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$=(e,t)=>{let n=Math.cos(t),s=Math.sin(t);return[e[0]*n+e[2]*s,e[1],-e[0]*s+e[2]*n]},Y=(e,t)=>{let n=Math.cos(t),s=Math.sin(t);return[e[0],e[1]*n-e[2]*s,e[1]*s+e[2]*n]},tt=(e,t)=>{let n=Math.cos(t),s=Math.sin(t);return[e[0]*n-e[1]*s,e[0]*s+e[1]*n,e[2]]};function et(e){let t=[0,1,0],n=b(t,e),s=Math.hypot(...n),u=e[1];if(s<1e-5)return h=>u>0?h:[h[0],-h[1],-h[2]];let c=[n[0]/s,n[1]/s,n[2]/s];return h=>{let p=b(c,h),o=c[0]*h[0]+c[1]*h[1]+c[2]*h[2];return[0,1,2].map(m=>h[m]*u+p[m]*s+c[m]*o*(1-u))}}var k=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.cen=[],this.ext=[],this.idx=[]}get n(){return this.pos.length/3}superficie(t,n,s,u,c,h,p,o=!1){let m=this.n,r=[];for(let a=0;a<=t;a++){r[a]=[];for(let i=0;i<=n;i++)r[a][i]=s(a/t,i/n)}let v=[];for(let a=0;a<=t;a++){v[a]=[];for(let i=0;i<=n;i++){let l=r[Math.min(a+1,t)][i].p,M=r[Math.max(a-1,0)][i].p,d=o?(i+1)%(n+1):Math.min(i+1,n),g=o?(i-1+n+1)%(n+1):Math.max(i-1,0),w=b(j(l,M),j(r[a][d].p,r[a][g].p));v[a][i]=Math.hypot(w[0],w[1],w[2])>1e-9?F(w):null}}for(let a=0;a<=t;a++)for(let i=0;i<=n;i++){if(v[a][i])continue;let l=v[a+1]&&v[a+1][i]||v[a-1]&&v[a-1][i]||[0,0,1];if(a===0||a===t){let d=(v[a===0?1:t-1]||[]).reduce((g,w)=>w?[g[0]+w[0],g[1]+w[1],g[2]+w[2]]:g,[0,0,0]);v[a][i]=Math.hypot(...d)>1e-6?F(d):l}else v[a][i]=l}for(let a=0;a<=t;a++)for(let i=0;i<=n;i++){let l=v[a][i],M=u(r[a][i].p),d=u([r[a][i].p[0]+l[0],r[a][i].p[1]+l[1],r[a][i].p[2]+l[2]]);this.pos.push(...M),this.nor.push(...F(j(d,M))),this.col.push(...r[a][i].c),this.cen.push(...h||M),this.ext.push(c,p)}for(let a=0;a<t;a++)for(let i=0;i<n;i++){let l=m+a*(n+1)+i,M=l+n+1;this.idx.push(l,M,l+1,M,M+1,l+1)}}geometria(t){let n=this.n>65535?Uint32Array:Uint16Array;return new U(t,{position:{size:3,data:new Float32Array(this.pos)},normal:{size:3,data:new Float32Array(this.nor)},color:{size:3,data:new Float32Array(this.col)},centro:{size:3,data:new Float32Array(this.cen)},extra:{size:2,data:new Float32Array(this.ext)},index:{data:new n(this.idx)}})}},q=[1,.988,.965],H=[.92,.84,.69],R=[.72,.57,.31],nt=[.86,.76,.56],T=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],G=(e,t,n)=>{let s=Math.min(Math.max((n-e)/(t-e),0),1);return s*s*(3-2*s)};function ot(e,t,n,s,u,c,h=1){let p=[{n:3,len:.36,an:.2,fi:-.28,rc:.07,riza:0,ao:.93},{n:5,len:.46,an:.28,fi:-.06,rc:.13,riza:.03,ao:.96},{n:6,len:.54,an:.38,fi:.38*h,rc:.22,riza:.1,ao:.99},{n:8,len:.62,an:.46,fi:.9*h,rc:.34,riza:.24,ao:1}],o=et(F(s)),m=u;p.forEach((r,v)=>{for(let a=0;a<r.n;a++){m+=Math.PI*2/r.n+.37;let i=m,l=(d,g)=>{let w=g*2-1,z=r.an*Math.sqrt(Math.max(.1,1-Math.pow((d-.62)/.66,2))),P=Math.max(-1.5,Math.min(w*z/r.rc,1.5)),y=[r.rc*Math.sin(P),d*r.len*(1-.24*w*w*d),r.rc*Math.cos(P)-r.rc];y=Y(y,r.fi),y=[y[0],y[1],y[2]+r.rc+r.riza*Math.pow(d,3)*r.len],y=$(y,i);let A=T([.97,.92,.82],q,G(0,.5,d)*(.6+.4*v/3));return{p:y,c:A.map(E=>E*r.ao)}},M=d=>{let g=o(d);return[t[0]+g[0]*n,t[1]+g[1]*n,t[2]+g[2]*n]};e.superficie(6,8,l,M,0,t,c+v*.06)}})}function at(e,t,n,s,u,c=.35){let h=(o,m)=>{let r=m*2-1,v=.2*Math.pow(Math.sin(Math.PI*Math.min(o,.999)),.9)*(1-.25*o);return{p:[r*v,o,-Math.abs(r)*v*.55-.22*o*o],c:T(R,nt,.25+.6*o)}},p=o=>{let m=Y(o,c);return m=tt(m,s-Math.PI/2),[t[0]+m[0]*n,t[1]+m[1]*n,t[2]+m[2]*n]};e.superficie(7,4,h,p,1,t,u)}function rt(e,t,n,s){let u=(c,h)=>{let p=c*Math.PI,o=h*Math.PI*2;return{p:[Math.sin(p)*Math.cos(o),Math.cos(p),Math.sin(p)*Math.sin(o)],c:q}};e.superficie(8,10,u,c=>[t[0]+c[0]*n,t[1]+c[1]*n,t[2]+c[2]*n],3,t,s,!0)}function X(e,t,n,s,u,c){let h=(p,o)=>{let m=p*Math.PI*2,r=o*Math.PI*2;return{p:[(t+n*Math.cos(r))*Math.cos(m),(t+n*Math.cos(r))*Math.sin(m),s+n*Math.sin(r)],c:u}};e.superficie(120,10,h,p=>p,c,null,0,!0)}function it(e,t,n){let s=(c,h)=>{let p=h*Math.PI*2,o=c*t;return{p:[o*Math.cos(p),o*Math.sin(p),0],c:T(q,H,G(.6,1,c)*.4)}};e.superficie(10,72,s,c=>c,2,null,0);let u=(c,h)=>{let p=h*Math.PI*2;return{p:[t*Math.cos(p),t*Math.sin(p),-c*n],c:H}};e.superficie(1,72,u,c=>c,2,null,0)}function N(e,t,n,s,u,c){let h=Q(u),p=Math.cos(n),o=Math.sin(n),m=-o,r=p,v=(l,M,d=0)=>[t[0]+(p*l+m*M)*s,t[1]+(o*l+r*M)*s,t[2]+d*s];[[-1.55,.15,Math.PI],[-1.2,-.45,Math.PI+.6],[1.6,.1,0],[1.25,.5,-.5],[-.4,-.95,-Math.PI/2-.2],[.9,-.75,-.9]].forEach(([l,M,d],g)=>at(e,v(l*.5,M*.32,-.25),s*(.8+h()*.3),n+d+(h()-.5)*.3,c+.25+g*.03)),[[-.45,-.35,.36,.8,-.2],[.5,.38,.34,.8,-.2],[0,0,.56,1,0],[-.95,.22,.4,.85,0],[.95,-.16,.4,.85,0],[-1.6,-.1,.24,.5,0],[1.62,.25,.22,.45,0]].forEach(([l,M,d,g,w],z)=>{let P=v(l,M,.15+d*.4+w),y=[(l*p+M*m)*.35+(h()-.5)*.2,(l*o+M*r)*.35+(h()-.5)*.2,1];ot(e,P,d*s,y,h()*6.28,c+z*.08,g)});for(let l=0;l<5;l++){let M=(h()-.5)*2.6,d=(h()-.5)*.9;rt(e,v(M,d,.42),s*(.045+h()*.03),c+.35+l*.03)}}function ct(e,t,n,s){let u=new k,c=n.getBoundingClientRect(),h=s/c.height,p=(o,m)=>[(o-c.left-c.width/2)*h,-(m-c.top-c.height/2)*h,0];if(t==="arco"){let o=n.parentElement.querySelector(".lienzo").getBoundingClientRect(),m=o.width/2,r=o.height*.4,v=o.left+m,a=o.top+r,i=152*Math.PI/180,l=p(v+m*Math.cos(i),a-r*Math.sin(i)),M=Math.atan2(r*Math.cos(i),m*Math.sin(i));N(u,l,M,o.width*.18*h,7,0);let d=p(o.right+o.width*.02,o.top+o.height*.68);N(u,d,Math.PI/2+.15,o.width*.15*h,21,.25)}else{let o=c.width*.42*h;it(u,o,o*.05),X(u,o,o*.024,o*.005,R,1),X(u,o*.93,o*.0065,o*.004,R,1);let m=r=>[o*Math.cos(r*Math.PI/180),o*Math.sin(r*Math.PI/180),o*.04];N(u,m(218),308*Math.PI/180,o*.3,3,.1),N(u,m(42),132*Math.PI/180,o*.23,11,.35)}return u.geometria(e)}function ht(e){if(!e.length)return null;let t=navigator.deviceMemory&&navigator.deviceMemory<=3||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4,n=Math.min(window.devicePixelRatio||1,t?1.5:2),s=document.createElement("canvas");s.className="lienzo3d",s.setAttribute("aria-hidden","true");let u;try{u=new W({canvas:s,dpr:n,alpha:!0,antialias:!t,premultipliedAlpha:!0,powerPreference:"low-power"})}catch{return null}let c=u.gl;if(!c)return null;c.clearColor(0,0,0,0);let h=22,p=10,o=2*p*Math.tan(h*Math.PI/360),m=new S(c,{fov:h,near:1,far:30});m.position.z=p;let r=new _,v=new V(c,{vertex:J,fragment:K,uniforms:{uTime:{value:0},uAbre:{value:0}},cullFace:null}),a=null,i=new Map(e.map(f=>[f,{abre:0,visto:!1,vis:0}])),l=null,M=0,d=performance.now(),g=matchMedia("(prefers-reduced-motion: reduce)").matches,w=0,z=0,P=0,y=0;function A(f){a&&(r.removeChild(a),a.geometry.remove()),f.appendChild(s);let x=f.getBoundingClientRect();u.setSize(x.width,x.height),m.perspective({aspect:x.width/x.height}),a=new B(c,{geometry:ct(c,f.dataset.escena,f,o),program:v}),a.setParent(r),f.classList.add("con3d")}function E(){let f=null,x=0;i.forEach((I,C)=>{I.vis>x&&(x=I.vis,f=C)}),f&&f!==l&&(l=f,A(l)),f&&!M&&(M=requestAnimationFrame(L))}function L(f){if(M=0,!l||document.hidden||i.get(l).vis<=0)return;let x=i.get(l),I=(f-d)/1e3;x.visto||(x.visto=!0,x.inicio=f),x.abre=g?1:Math.min(1,(f-x.inicio)/2600),v.uniforms.uAbre.value=1-Math.pow(1-x.abre,3),v.uniforms.uTime.value=g?0:I,P+=(w-P)*.06,y+=(z-y)*.06,r.rotation.y=P*.22+(g?0:Math.sin(I*.35)*.05),r.rotation.x=y*.16+(g?0:Math.cos(I*.3)*.03),u.render({scene:r,camera:m}),M=requestAnimationFrame(L)}let Z=new IntersectionObserver(f=>{f.forEach(x=>{i.get(x.target).vis=x.isIntersecting?x.intersectionRatio+.001:0}),E()},{threshold:[0,.15,.35,.6,.85]});e.forEach(f=>Z.observe(f)),addEventListener("pointermove",f=>{w=f.clientX/innerWidth*2-1,z=f.clientY/innerHeight*2-1},{passive:!0}),addEventListener("deviceorientation",f=>{f.gamma!=null&&(w=Math.max(-1,Math.min(1,f.gamma/25)),z=Math.max(-1,Math.min(1,(f.beta-45)/25)))},{passive:!0});let O=0,D=innerWidth;return addEventListener("resize",()=>{innerWidth!==D&&(D=innerWidth,clearTimeout(O),O=setTimeout(()=>{l&&A(l)},200))},{passive:!0}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!M&&(M=requestAnimationFrame(L))}),{renderizarEn(f,x,I){l=f,A(f);let C=i.get(f);return C.visto=!0,C.inicio=performance.now()-5e3,C.vis=1,v.uniforms.uAbre.value=1,u.render({scene:r,camera:m}),s}}}export{ht as montarFlores};
