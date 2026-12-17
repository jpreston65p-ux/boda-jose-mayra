import{a as f,b as p,c as P,e as T,f as y}from"./chunk-WVAHRDJL.js";var U=`
attribute vec2 position;
attribute vec2 uv;
attribute vec3 offset;
attribute vec4 rnd;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uScroll;
uniform vec2 uArea;
varying vec2 vUv;
varying float vLuz;
varying float vAlfa;

mat3 giro(vec3 a, float g){
  float s = sin(g), c = cos(g), oc = 1.0 - c;
  return mat3(oc*a.x*a.x+c, oc*a.x*a.y+a.z*s, oc*a.z*a.x-a.y*s,
              oc*a.x*a.y-a.z*s, oc*a.y*a.y+c, oc*a.y*a.z+a.x*s,
              oc*a.z*a.x+a.y*s, oc*a.y*a.z-a.x*s, oc*a.z*a.z+c);
}

void main(){
  vec3 p = offset;
  float prof = (p.z + 7.0) / 10.0;                 // 0 lejos .. 1 cerca
  float caida = uTime * (0.10 + rnd.y * 0.14) + uScroll * (0.0006 + prof * 0.0016);
  p.y = mod(p.y - caida + uArea.y * 0.5, uArea.y) - uArea.y * 0.5;
  p.x += sin(uTime * (0.25 + rnd.z * 0.3) + rnd.w * 6.2831) * (0.35 + rnd.x * 0.4);

  vec3 eje = normalize(vec3(rnd.x - 0.5, rnd.y - 0.5, 0.6));
  mat3 R = giro(eje, uTime * (0.35 + rnd.z * 0.45) + rnd.w * 6.2831);
  float t = 0.75 + rnd.z * 0.55;
  vec3 local = R * vec3(position.x * 0.085 * t, position.y * 0.13 * t, 0.0);
  vec3 n = R * vec3(0.0, 0.0, 1.0);
  vec3 L = normalize(vec3(0.35, 0.8, 0.6));
  float dif = abs(dot(n, L));
  float bri = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  vLuz = 0.95 + dif * 0.05 + bri * 0.22;
  vUv = uv;

  vec4 mv = modelViewMatrix * vec4(p + local, 1.0);
  vAlfa = smoothstep(-19.0, -10.0, mv.z) * (1.0 - smoothstep(-4.5, -3.0, mv.z));
  gl_Position = projectionMatrix * mv;
}`,j=`
precision highp float;
varying vec2 vUv;
varying float vLuz;
varying float vAlfa;
void main(){
  vec2 q = vUv * 2.0 - 1.0;
  // p\xE9talo: gota redondeada, m\xE1s ancha arriba
  float w = 1.0 - 0.35 * (q.y * 0.5 + 0.5);
  float d = length(vec2(q.x / (0.62 + 0.38 * (1.0 - w)), q.y));
  float borde = smoothstep(1.0, 0.86, d);
  if (borde < 0.01) discard;
  vec3 perla = vec3(1.0, 0.992, 0.976);
  vec3 champan = vec3(0.937, 0.894, 0.812);
  vec3 oro = vec3(0.86, 0.76, 0.56);
  vec3 col = mix(champan, perla, smoothstep(1.0, 0.35, d));
  col = mix(col, oro, smoothstep(0.55, 1.0, -q.y) * 0.28);   // base dorada
  float vena = (1.0 - smoothstep(0.0, 0.05, abs(q.x))) * smoothstep(0.9, -0.6, q.y) * 0.12;
  col = min((col - vena) * vLuz, vec3(1.0));
  float a = borde * vAlfa * 0.9;
  gl_FragColor = vec4(col * a, a);
}`,E=`
attribute vec3 position;
attribute vec4 rnd;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uScroll;
uniform float uBrillo;
uniform float uDpr;
uniform vec2 uArea;
varying float vA;
void main(){
  vec3 p = position;
  float prof = (p.z + 7.0) / 10.0;
  p.y = mod(p.y + uTime * (0.02 + rnd.x * 0.05) - uScroll * (0.0004 + prof * 0.0012) + uArea.y * 0.5, uArea.y) - uArea.y * 0.5;
  p.x += sin(uTime * 0.2 + rnd.y * 6.2831) * 0.15;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.8 + rnd.z * 2.2) + rnd.w * 6.2831), 3.0);
  vA = tw * (0.55 + uBrillo) * smoothstep(-19.0, -8.0, mv.z);
  gl_PointSize = (1.4 + rnd.z * 2.6) * (1.0 + uBrillo * 0.8) * uDpr * (9.0 / -mv.z);
}`,N=`
precision highp float;
varying float vA;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  if (r > 1.0) discard;
  float nucleo = exp(-r * 5.0);
  vec3 col = mix(vec3(0.72, 0.57, 0.31), vec3(0.97, 0.92, 0.80), nucleo);
  float a = clamp(vA * (nucleo * 0.9 + 0.15), 0.0, 1.0);
  gl_FragColor = vec4(col * a, a);
}`;function V(_){let l=navigator.deviceMemory&&navigator.deviceMemory<=3||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4,h=window.innerWidth>=900,s=l?18:h?38:26,v=l?70:h?170:110,g=Math.min(window.devicePixelRatio||1,l?1.25:1.6),t;try{t=new P({canvas:_,dpr:g,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"})}catch{return null}let e=t.gl;if(!e)return null;e.clearColor(0,0,0,0);let n=new T(e,{fov:35,near:.1,far:40});n.position.z=10;let o=[16,11],r=(a,R)=>a+Math.random()*(R-a),w=new Float32Array(s*3),z=new Float32Array(s*4);for(let a=0;a<s;a++)w.set([r(-o[0]/2,o[0]/2),r(-o[1]/2,o[1]/2),r(-7,2.5)],a*3),z.set([Math.random(),Math.random(),Math.random(),Math.random()],a*4);let q=new f(e,{position:{size:2,data:new Float32Array([-1,-1,1,-1,1,1,-1,1])},uv:{size:2,data:new Float32Array([0,0,1,0,1,1,0,1])},index:{data:new Uint16Array([0,1,2,0,2,3])},offset:{instanced:1,size:3,data:w},rnd:{instanced:1,size:4,data:z}}),i={uTime:{value:0},uScroll:{value:0},uArea:{value:o},uBrillo:{value:0},uDpr:{value:g}},x=new p(e,{vertex:U,fragment:j,uniforms:i,transparent:!0,cullFace:null,depthTest:!1,depthWrite:!1});x.setBlendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let S=new y(e,{geometry:q,program:x}),A=new Float32Array(v*3),M=new Float32Array(v*4);for(let a=0;a<v;a++)A.set([r(-o[0]/2,o[0]/2),r(-o[1]/2,o[1]/2),r(-8,3)],a*3),M.set([Math.random(),Math.random(),Math.random(),Math.random()],a*4);let L=new f(e,{position:{size:3,data:A},rnd:{size:4,data:M}}),b=new p(e,{vertex:E,fragment:N,uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1});b.setBlendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let C=new y(e,{geometry:L,program:b,mode:e.POINTS});function F(){t.setSize(window.innerWidth,window.innerHeight),n.perspective({aspect:e.canvas.width/e.canvas.height});let a=2*Math.tan(35*Math.PI/180/2)*10;o[0]=Math.max(10,a*n.aspect*1.6),o[1]=a*1.5}F(),window.addEventListener("resize",F,{passive:!0});let B=performance.now(),d=!0,m=0,c=0;function u(a){if(!d){c=0;return}i.uTime.value=(a-B)/1e3,i.uScroll.value=window.scrollY,m*=.965,i.uBrillo.value=m,e.clear(e.COLOR_BUFFER_BIT),t.render({scene:C,camera:n,clear:!1}),t.render({scene:S,camera:n,clear:!1}),c=requestAnimationFrame(u)}return c=requestAnimationFrame(u),document.addEventListener("visibilitychange",()=>{d=!document.hidden,d&&!c&&(c=requestAnimationFrame(u))}),{destello(){m=1.4}}}export{V as iniciarCielo};
