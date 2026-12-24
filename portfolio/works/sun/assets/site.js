(() => {
"use strict";
const M_sun = (() => {
// 太陽の高さと、床に光が届く長さ（北緯35度・真南・正午）。式は前の版と同じ
const D = Math.PI / 180;
const LAT = 35;
const DECL = { summer: 23.44, equinox: 0, winter: -23.44 };
const WINTER = 90 - LAT + DECL.winter;
const EQUI = 90 - LAT;
const SUMMER = 90 - LAT + DECL.summer;
// H＝太陽が真南から何度ずれたか（1時間で15度・午後がプラス）、face＝窓が南から東へ何度向くか
function sunAt(decl, H, face = 0) {
  const p = LAT * D;
  const d = decl * D;
  const h = H * D;
  const s = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h);
  const alt = Math.asin(s);
  const az = Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(p) - Math.tan(d) * Math.cos(p));
  const a = az + face * D;
  return { alt: alt / D, az: az / D, rel: a / D, dir: [-Math.sin(a) * Math.cos(alt), -Math.cos(a) * Math.cos(alt), s] };
}
// 窓の外側の面から、部屋の奥へ垂直に測った長さ（m）。当たらなければ0
function reach(decl, H, face, eave, top = 2.2) {
  const s = sunAt(decl, H, face);
  if (s.alt <= 0 || s.dir[1] >= 0) return 0;
  return Math.max(0, (top * -s.dir[1]) / s.dir[2] - eave);
}
// 日の出・日の入りの、真南からのずれ（時間）
const halfDay = (decl) => Math.acos(-Math.tan(LAT * D) * Math.tan(decl * D)) / D / 15;

// 床（幅4.5m・奥行き5.4m、窓は幅3.6m・高さ2.2m）に落ちる日なたの形
const clip = (P, f) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; const u = f(a); const v = f(b); if (u >= 0) o.push(a); if ((u >= 0) !== (v >= 0)) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };
function patch(decl, H, face, eave) {
  const { dir: d } = sunAt(decl, H, face);
  if (d[2] <= 0.02 || d[1] >= 0) return [];
  const far = (2.2 * -d[1]) / d[2] - eave;
  if (far <= 0.004) return [];
  const k = d[0] / d[1];
  const at = (y) => [[0.45 + k * y, y], [4.05 + k * y, y]];
  const [a, b] = at(0);
  const [c, e] = at(far);
  return [(p) => p[0], (p) => 4.5 - p[0], (p) => p[1], (p) => 5.4 - p[1]].reduce(clip, [a, b, e, c]);
}

return { LAT, DECL, WINTER, EQUI, SUMMER, sunAt, reach, halfDay, patch };
})();
const M_heya = (() => {
// 写真の部屋を立体にして、日の光を1画素ずつ計算する。外の部品は使わない（WebGL2）
// 向き: x＝窓の内側の面から部屋の奥へ（m） y＝床からの高さ z＝写真を撮った所から奥へ
const F0 = 800, U0 = 800, V0 = 478, EX = 1.63, EY = 1.009; // 写真（横1500の目盛り）から割り出した、撮った所と画角
const ZB = 5.85, W = 4.09, CEIL = 2.56, SL = 0.166;         // 奥の壁・部屋の幅・天井の高さと傾き
const CUT = 2.75;                                    // 断面の位置
const roof = (x) => CEIL + SL * x;
const VS = `#version 300 es
in vec3 p; in vec3 n; in vec2 m; uniform vec3 cam; uniform vec4 proj; uniform vec2 half_; uniform float clip,eave;
out vec3 P; flat out vec3 N; flat out int M;
void main(){ P=p; if(p.y>2.19&&p.y<2.25&&p.x<-.55&&p.x>-.65) P.x=-eave-.004; if(m.y>.5) P.z=clip+(m.y-1.); N=n; M=int(m.x+.5); vec3 d=P-cam; float w=d.z;
 vec2 s=vec2(d.x*proj.x+proj.y*w, d.y*proj.x+proj.z*w);
 gl_Position=vec4(s/half_, w*1.004-.1, w); }`;
const FS = `#version 300 es
precision highp float; precision highp int;
in vec3 P; flat in vec3 N; flat in int M; out vec4 o;
uniform sampler2D tIn,tExt,tWin,tKo,tKf,tKn;
uniform float clip,alt,summer,time,wedge,amp; uniform vec3 page;
uniform float eave;
#define EAVE eave
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}
vec3 srgb(vec3 c){c=max(c,0.);c=mix(c,1.-(1.-.82)*exp(-(c-.82)/(1.-.82)),step(.82,c));return max(1.055*pow(c,vec3(.41667))-.055,0.);}
float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 uvOf(vec3 q){return vec2(${U0}.+(q.x-${EX})*${F0}./q.z, ${V0}.-(q.y-${EY})*${F0}./q.z);}
vec2 ori(vec2 t){ t.x=abs(t.x); return vec2(t.x>1500.?3000.-t.x:t.x,t.y); } // 写真の端の外は、折り返して続ける
vec3 photo(vec2 t){ vec2 a=vec2(t.x/1500.,t.y/1000.); vec2 dx=dFdx(a),dy=dFdy(a);
 vec3 e=textureGrad(tExt,vec2(a.x,(t.y+600.)/2250.),dx*vec2(1,.4444),dy*vec2(1,.4444)).rgb;
 vec3 c=textureGrad(tIn,a,dx,dy).rgb; float k=smoothstep(0.,26.,t.y)*smoothstep(1000.,965.,t.y); return lin(mix(e,c,k)); }
// 箱が光をさえぎる量。w＝半影の幅
float hit(vec3 q,vec3 s,vec3 a,vec3 b,float w){ vec3 i=1./(s+vec3(1e-5)); vec3 u=(a-q)*i,v=(b-q)*i; vec3 l=min(u,v),g=max(u,v);
 float n=max(max(l.x,l.y),l.z),f=min(min(g.x,g.y),g.z); return f<.012?0.:smoothstep(-w,w,f-max(n,0.)-w*.4); }
float branch(vec2 q,float lod){ float sw=(.12+q.y*q.y)*.062*amp; q.x+=sin(time*1.6+q.y*1.7)*sw+sin(time*2.7+q.x*5.)*sw*.35;
 vec2 t=vec2(q.x,1.-q.y); if(t.x<0.||t.x>1.||t.y<0.||t.y>1.) return 0.; return textureLod(tKf,t,lod).a; }
// 太陽から見えるか。真南・正午なので、光は窓に真っすぐ入る
float sunAt(vec3 q,bool wall){ float c=cos(alt),s=sin(alt),t=s/c; vec3 S=vec3(-c,s,0.);
 if(q.x<=0.) return q.x<-EAVE&&q.y>2.2?1.: 1.-smoothstep(-.012,.012, q.y+(q.x+EAVE)*t-2.2);
 float d=q.x/c,w=.010+.0075*d; float yw=q.y+q.x*t; float ye=q.y+(q.x+EAVE)*t;
 float v=smoothstep(.055-w,.055+w,yw)*(1.-smoothstep(2.2-w,2.2+w,ye))*(1.-smoothstep(2.14-w,2.14+w,yw));
 if(v<=0.) return 0.;
 if(!wall){ float z=q.z; // 窓の縦の桟
  float g=1.; float b[4]=float[4](1.85,2.78,3.70,4.70); for(int i=0;i<4;i++) g*=smoothstep(.050-w,.050+w,abs(z-b[i])); v*=g*(1.-smoothstep(5.74-w,5.74+w,z)); }
 v*=1.-hit(q,S,vec3(.575,.150,2.86),vec3(1.118,.216,3.50),w);
 v*=1.-hit(q,S,vec3(.66,.216,2.95),vec3(1.06,.300,3.42),w);
 v*=1.-hit(q,S,vec3(.655,0.,2.86),vec3(.735,.15,2.95),w); v*=1.-hit(q,S,vec3(.985,0.,2.86),vec3(1.065,.15,2.95),w);
 v*=1.-hit(q,S,vec3(.655,0.,3.40),vec3(.735,.15,3.49),w); v*=1.-hit(q,S,vec3(1.03,0.,3.40),vec3(1.10,.15,3.49),w);
 // 庭の木の枝の影
 float br=wall? branch(vec2((q.x+.55)/2.5,(yw-.1)/1.75),1.9) : branch(vec2((5.9-q.z)/2.1,(yw+.55*t*1.6)/3.0),1.7);
 v*=1.-min(1.,br*1.35)*mix(1.,.5,summer)*(1.-summer);
 return v; }
void main(){
 if(M<15 && P.z<clip-.0005) discard;
 vec3 B,amb=vec3(1),add=vec3(0); float a=1.,v=0.; vec2 t=ori(uvOf(P)); float wn=1.-summer;
 if(M==3){ // 窓の面。葉は、かたまりごとに芽ぶく
  B=photo(t); vec3 f=lin(texture(tWin,vec2(t.x/600.,t.y/1000.)).rgb); vec3 e=B*vec3(.86,.97,1.12);
  f=mix(e,f,smoothstep(0.,26.,t.y)*smoothstep(1000.,965.,t.y));
  float g=ns(t/17.)*.55+ns(t/52.)*.45; float gr=clamp((B.g-max(B.r,B.b))*9.,0.,1.);
  float k=mix(summer,smoothstep(g*.72,g*.72+.28,summer),gr); o=vec4(srgb(mix(f,B,k)),1); return; }
 if(M<6){ B=photo(t);
  if(M==0){ amb=mix(vec3(1),vec3(.72,.785,.91),wn); v=sunAt(P,false); add=vec3(1.02,1.04,1.0); }
  else if(M==1){ bool cab=P.y<.412; amb=mix(vec3(1),cab?vec3(.84,.96,1.12):vec3(.93,.86,.85),wn); v=sunAt(P,true);
   float gz=cos(alt)/.852; add=cab?vec3(.52,.56,.56):mix(vec3(.52,.40,.24),vec3(.40,.30,.17),smoothstep(0.,3.,P.x)); add*=gz; }
  else if(M==2) amb=mix(vec3(1),vec3(.93,.86,.84),wn);
  else amb=mix(vec3(1),vec3(.86,.96,1.10),wn); 
  float bounce=smoothstep(3.2,0.,distance(P,vec3(1.6,0.,3.8)))*(1.-summer)*.05; if(M!=0) amb+=vec3(1.,.8,.55)*bounce*max(0.,1.-P.y*.2);
 } else if(M==6){ vec4 c=texture(tKo,vec2((t.x-480.)/230.,(t.y-640.)/140.)); a=c.a; if(a<.02) discard; B=lin(c.rgb/max(1.,1.));
  amb=mix(vec3(1),vec3(.74,.80,.92),wn); v=sunAt(P+N*.004+vec3(-.004,.002,0),false); float l=N.y>.5?1.:(N.x<-.5?1.25:0.); add=vec3(1.0,1.0,.97)*l; }
 else if(M==14||M==16){ vec2 q=vec2((P.x+2.72)/1.72,(P.y+.42)/2.42); q.x+=sin(time*1.6+q.y*1.7)*q.y*q.y*.012*amp; vec2 uv=vec2(q.x,1.-q.y);
  vec4 f=texture(tKf,uv),s=texture(tKn,uv); float g=ns(P.xy*9.); vec4 c=mix(f,s,smoothstep(g*.7,g*.7+.3,summer)); a=c.a; a=min(1.,a*1.7); if(a<.03) discard; B=lin(c.rgb)*mix(.62,.86,summer); }
 else if(M==15){ // 庇の先をかすめて入る光のすじ
  float t2=tan(alt); float x0=P.x+P.y/t2; float xm=2.2/t2-EAVE; float e=.012; float up=length(vec2(P.x+EAVE*.5,max(P.y-1.6,0.)));
  float i=smoothstep(xm+e,xm-e,x0)*smoothstep(-2.0,-.55,x0)*step(-.08,P.y); float lim=P.x>0.?0.:-.08; if(P.y<lim) i=0.; if(P.x>.0&&P.y+P.x*t2<.04) i=0.;
  i*=1.-smoothstep(.7,3.0,up); i*=smoothstep(-2.9,-1.7,P.x)*mix(1.,.62,smoothstep(-.02,.05,P.x)); o=vec4(vec3(1.,.80,.33),i*.40*wedge); return; }
 else { // 断面の切り口と外まわり
  float g=ns(vec2(P.x*3.+P.y*22.,P.y*60.+P.x*2.))*.6+ns(P.xy*vec2(9.,130.))*.4;
  if(M==21){ B=vec3(.50,.315,.165)*(.84+.28*g); }               // 木の切り口
  else if(M==22){ B=vec3(.54,.55,.54)*(.96+.07*ns(P.xy*70.)); } // コンクリート
  else if(M==23){ float k=ns(P.xy*24.)*.5+ns(P.xy*70.)*.5; B=vec3(.27,.215,.165)*(.86+.3*k); } // 土
  else if(M==24){ B=vec3(.66,.64,.60); }                        // 白い壁の切り口
  else if(M==11){ B=vec3(.52,.525,.515); v=sunAt(P+N*.004,false); amb=vec3(.82,.86,.92); add=vec3(.62,.58,.5); } // 縁側
  else if(M==12){ float k=ns(P.xz*vec2(7.,16.))*.6+ns(P.xz*31.)*.4; B=mix(vec3(.40,.32,.20),vec3(.155,.215,.075),smoothstep(k*.6,k*.6+.4,summer))*(.72+.5*k); v=P.x<-1.15?1.:0.; amb=vec3(.8,.84,.9); add=vec3(.5,.47,.4); }
  else { B=vec3(.52,.36,.21); amb=vec3(.62,.66,.72); }
 }
 vec3 c=B*(amb+add*v); 
 if(M==23||M==12){ float s=smoothstep(-2.95,-2.35,P.x)*smoothstep(4.62,4.3,P.x); a=s; }
 o=vec4(srgb(c),a);
}`;
// ---- 形
function mesh() {
  const d = [];
  const q = (m, cl, n, a, b, c, e) => { for (const v of [a, b, c, a, c, e]) d.push(...v, ...n, m, cl); };
  const zn = 0.35;
  const box = (m, x0, x1, y0, y1, z0, z1, cl = 0) => {
    q(m, cl, [0, 0, -1], [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]);
    q(m, cl, [0, 1, 0], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]);
    q(m, cl, [0, -1, 0], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
    q(m, cl, [-1, 0, 0], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]);
    q(m, cl, [1, 0, 0], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]);
  };
  // 部屋
  q(0, 0, [0, 1, 0], [0, 0, zn], [W, 0, zn], [W, 0, ZB], [0, 0, ZB]);
  q(1, 0, [0, 0, -1], [0, 0, ZB], [W, 0, ZB], [W, roof(W), ZB], [0, roof(0), ZB]);
  q(2, 0, [-1, 0, 0], [W, 0, zn], [W, 0, ZB], [W, roof(W), ZB], [W, roof(W), zn]);
  q(3, 0, [1, 0, 0], [0, 0, zn], [0, 0, ZB], [0, roof(0), ZB], [0, roof(0), zn]);
  q(4, 0, [0, -1, 0], [0, roof(0), zn], [W, roof(W), zn], [W, roof(W), ZB], [0, roof(0), ZB]);
  // 梁
  for (const z of [0.68, 1.42, 2.15, 2.87, 3.67, 4.42, 5.13]) {
    const h = 0.17, a = [0, roof(0)], b = [W, roof(W)];
    q(5, 0, [0, 0, -1], [a[0], a[1] - h, z], [b[0], b[1] - h, z], [...b, z], [...a, z]);
    q(5, 0, [0, -1, 0], [a[0], a[1] - h, z], [b[0], b[1] - h, z], [b[0], b[1] - h, z + 0.11], [a[0], a[1] - h, z + 0.11]);
  }
  // 腰掛け
  box(6, 0.575, 1.125, 0.150, 0.216, 2.86, 3.5); box(6, 0.655, 0.742, 0, 0.15, 2.861, 2.95); box(6, 0.978, 1.068, 0, 0.15, 2.861, 2.95); box(6, 1.02, 1.12, 0, 0.15, 3.40, 3.5);
  q(6, 0, [0, 1, 0], [0.60, 0.29, 2.98], [1.12, 0.29, 2.98], [1.12, 0.29, 3.5], [0.60, 0.29, 3.5]); q(6, 0, [0, 0, -1], [0.60, 0.21, 2.98], [1.12, 0.21, 2.98], [1.12, 0.29, 2.98], [0.60, 0.29, 2.98]);
  // ここから断面（clip の所に付いて動く。20番台は切り口）
  const c = (m, pts, k = 1) => { for (let i = 1; i < pts.length - 1; i++) for (const v of [pts[0], pts[i], pts[i + 1]]) d.push(...v, 0, 0, 0, -1, m, k - 0.003); };
  const r = (m, x0, x1, y0, y1, k) => c(m, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], k);
  const ZE = 6.6;
  q(12, 0, [0, 1, 0], [-3, -0.42, 0.5], [0, -0.42, 0.5], [0, -0.42, ZE], [-3, -0.42, ZE]);
  q(11, 0, [0, 1, 0], [-1.15, -0.08, 0.5], [0, -0.08, 0.5], [0, -0.08, ZE - 0.5], [-1.15, -0.08, ZE - 0.5]);
  q(13, 0, [0, -1, 0], [-0.6, 2.24, 0.5], [0, 2.24, 0.5], [0, 2.24, 5.9], [-0.6, 2.24, 5.9]);
  q(13, 0, [0, -1, 0], [-0.42, roof(-0.42), 0.5], [0, roof(0), 0.5], [0, roof(0), 5.9], [-0.42, roof(-0.42), 5.9]);
  q(24, 0, [0, 0, -1], [-0.14, 2.3, 5.88], [0, 2.3, 5.88], [0, roof(0), 5.88], [-0.14, roof(0), 5.88]);
  r(23, -3, 4.65, -0.66, -0.42); // 土
  r(22, -1.15, -0.03, -0.18, -0.08); r(22, -1.15, -1.03, -0.5, -0.18); // 縁側
  r(22, -0.16, 0.04, -0.56, -0.2); r(22, W - 0.02, W + 0.18, -0.56, -0.2); r(22, 1.9, 2.05, -0.56, -0.2);
  r(21, -0.16, W + 0.18, -0.2, 0.008); // 床
  r(24, W - 0.012, W + 0.16, 0, roof(W)); // 右の壁
  c(21, [[-0.42, roof(-0.42) - 0.025], [W + 0.3, roof(W + 0.3) - 0.025], [W + 0.3, roof(W + 0.3) + 0.26], [-0.42, roof(-0.42) + 0.26]]); // 屋根
  r(21, -0.14, 0.012, 2.2, roof(0) - 0.01); // 窓の上
  r(21, -0.62, 0, 2.2, 2.245); // 庇
  r(21, -0.10, -0.02, 0, 0.05);
  const solid = d.length / 8;
  r(15, -2.95, W, -0.08, 4.4, 0.99); // 光のすじ
  const tree = d.length / 8;
  r(14, -2.72, -1.0, -0.42, 2.0, 1.55); // 木
  return { d: new Float32Array(d), solid, tree, all: d.length / 8 };
}
// 写真は js に包んである（手元のファイルとして開いても立体に貼れるように）
const load = (u) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
function make(canvas, base) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  ['p', 'n', 'm'].forEach((k, i) => gl.bindAttribLocation(pr, i, k)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
  const U = {}; for (const k of ['cam', 'proj', 'half_', 'clip', 'alt', 'summer', 'time', 'amp', 'eave', 'wedge', 'page', 'tIn', 'tExt', 'tWin', 'tKo', 'tKf', 'tKn']) U[k] = gl.getUniformLocation(pr, k);
  const G = mesh(); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, G.d, gl.STATIC_DRAW);
  [[3, 0], [3, 12], [2, 24]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); });
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  const big = Math.max(innerWidth, innerHeight * 1.5) * Math.min(devicePixelRatio, 1.5) > 1900;
  const list = [['tIn', big ? 'heya-l' : 'heya-s'], ['tExt', 'heya-t'], ['tWin', 'mado-f'], ['tKo', 'koshi'], ['tKf', 'ki-f'], ['tKn', 'ki-n']];
  const ready = Promise.all([load(`${base}e-k.js`), load(`${base}e-${big ? 'l' : 's'}.js`)]).then(() => Promise.all(list.map(async ([u, f], i) => {
    const im = new Image(); im.src = `data:image/webp;base64,${window.__sun[f]}`; await im.decode(); delete window.__sun[f];
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.uniform1i(U[u], i);
  })));
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(247 / 255, 248 / 255, 246 / 255, 1);
  // c: {x,y,z＝目の位置, F＝画角(px), ox,oy＝消失点の画面での位置(px・左上から), clip, alt(度), summer, wedge}
  // box: 描く範囲 [上, 高さ]（px）
  function draw(c, vw, vh, dpr, time, amp, box) {
    const [y0, hh, x0 = 0, ww = vw] = box || [0, vh];
    if (hh < 1) return;
    gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.round(x0 * dpr), Math.round((vh - y0 - hh) * dpr), Math.ceil(ww * dpr), Math.round(hh * dpr));
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(U.cam, c.x, c.y, c.z); gl.uniform4f(U.proj, c.F, c.ox - vw / 2, vh / 2 - c.oy, 0); gl.uniform2f(U.half_, vw / 2, vh / 2);
    gl.uniform1f(U.clip, c.clip); gl.uniform1f(U.alt, c.alt * Math.PI / 180); gl.uniform1f(U.summer, c.summer); gl.uniform1f(U.time, time); gl.uniform1f(U.amp, amp); gl.uniform1f(U.wedge, c.wedge); gl.uniform1f(U.eave, c.eave ?? 0.6);
    const cut = c.clip > 0.36;
    gl.depthMask(true); gl.drawArrays(gl.TRIANGLES, 0, G.solid);
    if (cut) { gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, G.solid, G.all - G.solid); gl.depthMask(true); }
  }
  return { gl, draw, ready };
}

return { CUT, make };
})();
const M_michi = (() => {
// 進み p（0〜1）から、目の位置・太陽の高さ・切り口の位置を出す。どこからでも、どちら向きでも描ける
const { WINTER, EQUI, SUMMER } = M_sun;
const CUT = 2.75;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// 節目で止まらない、行き過ぎない補間
function curve(ks, get) {
  const x = ks.map((k) => k.p), y = ks.map(get), n = x.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  m[0] = 0; m[n - 1] = 0;
  for (let i = 1; i < n - 1; i++) { const a = x[i] - x[i - 1], b = x[i + 1] - x[i]; m[i] = d[i - 1] * d[i] <= 0 ? 0 : (3 * (a + b)) / ((2 * b + a) / d[i - 1] + (b + 2 * a) / d[i]); }
  return (p) => {
    if (p <= x[0]) return y[0];
    if (p >= x[n - 1]) return y[n - 1];
    let i = 0; while (p > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (p - x[i]) / h, u = t * t, v = u * t;
    return (2 * v - 3 * u + 1) * y[i] + (v - 2 * u + t) * h * m[i] + (3 * u - 2 * v) * y[i + 1] + (v - u) * h * m[i + 1];
  };
}
// 写真の目盛り（u,v を画面のまん中に、k倍で）→ 断面の位置での見え方
const ph = (p, k, u, v, cam = [1.63, 1.009, 0]) => ({ p, S: (800 * k) / CUT, X: 1.63 + ((u - 800) * CUT) / 800, Y: 1.009 - ((v - 478) * CUT) / 800, c: cam });
function plan(vw, vh) {
  const tate = vw / vh < 1;
  let ks, end;
  if (tate) {
    const z = Math.max(vw / 390, vh * 0.9 / 844);
    const top = vh * 0.38; // 白い所の高さ
    ks = [ph(0, 0.433 * z, 690, -90 + 170 * clamp((vw / vh - 0.475) / 0.09) + (vh / 2 - top) / (0.433 * z)), ph(0.13, 0.425 * z, 672, 448), ph(0.25, 0.72 * z, 660, 760), ph(0.40, 1.0 * z, 500, 640), ph(0.50, 1.08 * z, 440, 540),
      { p: 0.64, S: 205 * z, X: 0.42, Y: 1.12, c: [1.35, 1.35, -1.9] }, { p: 0.75, S: 138 * z, X: 0.22, Y: 1.3, c: [1.1, 1.8, -4.6] }, { p: 0.90, S: vw / 7.35, X: 0.86, Y: 1.42, c: [1.0, 1.9, -5.2] }];
    end = Math.min(vw / 7.35, vh / 2 / 4.9);
  } else {
    const k1 = Math.max(vh / 960, vw / 1500), k0 = Math.max(vh / 960, (vw * 0.70) / 1400), sh = (vw * 0.15) / k0;
    ks = [ph(0, k0, 700 - sh, 500), ph(0.13, k1, 750, 500), ph(0.25, k1 * 1.28, 690, 640), ph(0.40, k1 * 1.42, 560, 560), ph(0.50, k1 * 1.5, 500, 510),
      { p: 0.64, S: Math.max(vh * 0.29, vw * 0.18), X: 0.75, Y: 1.2, c: [1.35, 1.35, -1.9] }, { p: 0.75, S: Math.max(vh * 0.232, vw * 0.145), X: 0.9, Y: 1.38, c: [1.1, 1.8, -4.6] }, { p: 0.90, S: vh / 2 / 5.0, X: 0.86, Y: 1.42, c: [1.0, 1.9, -5.2] }];
    end = Math.min(vw / 7.35, vh / 2 / 5.0);
  }
  ks[ks.length - 1].S = end;
  const S = curve(ks, (k) => Math.log(k.S)), X = curve(ks, (k) => k.X), Y = curve(ks, (k) => k.Y), C = [0, 1, 2].map((i) => curve(ks, (k) => k.c[i]));
  const A = curve([{ p: 0.03, a: WINTER }, { p: 0.25, a: EQUI }, { p: 0.48, a: SUMMER }], (k) => k.a);
  const at = (p, cy) => { const s = Math.exp(S(p)), x = C[0](p), y = C[1](p), z = C[2](p); return { x, y, z, F: s * (CUT - z), ox: vw / 2 - (X(p) - x) * s, oy: cy + (Y(p) - y) * s }; };
  return (p) => {
    const alt = A(p), wedge = smooth(0.63, 0.74, p);
    // 切り口は、まだ画面の外にあるうちに、見えないぎりぎりの所まで進めておく（写真の外側が見えないように）
    const c0 = at(p, vh / 2), far = (d, room) => (room > 1 ? c0.z + (d * c0.F) / room : 9);
    const soto = p < 0.3 ? 0 : 0.985 * Math.min(far(c0.x, c0.ox), far(c0.y, vh - c0.oy), far(2.5 - c0.y, c0.oy), far(4.09 - c0.x, vw - c0.ox));
    const clip = Math.min(CUT, Math.max(0.36 + (CUT - 0.36) * smooth(0.445, 0.6, p), soto));
    const D = (smooth(0.79, 0.965, p) * vh) / 2; // 上から冬が入ってくる境目
    const out = [{ ...at(p, vh / 2 + D / 2), alt, summer: smooth(50, 77, alt), clip, wedge, box: [D, vh - D] }];
    if (D > 0.5) out.push({ ...at(p, D - vh / 4), alt: WINTER, summer: 0, clip, wedge, box: [0, D] });
    return out;
  };
}

return { plan };
})();
const M_michi_top = (() => {
// トップ: 送る指に合わせて、冬の部屋 → 夏 → 断面 → 冬と夏が並ぶまでを一続きに動かす
const { make } = M_heya;
const { plan } = M_michi;
const root = document.documentElement;
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function start() {
  const box = document.querySelector('.michi');
  if (!box || !root.classList.contains('ugoku')) return;
  const cv = box.querySelector('canvas'), into = box.querySelector('.michi__in'), shiro = box.querySelector('.shiro'), osu = box.querySelector('.kao__osu'), fuyu = box.querySelector('.kisetsu--f'), natsu = box.querySelector('.kisetsu--n');
  const quit = () => { root.classList.remove('ugoku', 'mieta'); }; // 動かせない時は、止め絵の版へ
  let K; try { K = make(cv, 'assets/'); } catch (e) { K = null; }
  if (!K) return quit();
  let w0 = innerWidth, h0 = innerHeight;
  let vw = 0, vh = 0, dpr = 1, cap = 1.25, at, tate, P = -1, want = 0, raf = 0, on = false, t0 = 0, last = 0, moved = 0, slow = 0, hold = null;
  const goal = () => { const r = box.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (box.offsetHeight - vh))); };
  const size = () => {
    const w = into.clientWidth, h = into.clientHeight;
    if (w === vw && h === vh) return;
    vw = w; vh = h; tate = vw < vh; at = plan(vw, vh);
    dpr = Math.min(cap, Math.sqrt(3.6e6 / (vw * vh)));
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); P = -1;
  };
  const words = (p, c) => { // 白い所は、部屋の手前の障子が引かれるように退く
    let q = sm(0.025, 0.125, p);
    if (!tate && p < 0.3) q = Math.min(q, 1 - (c.ox - c.F + 1) / (vw * 0.3)); // 横長は、写真の左端より先に退かない
    const gone = tate ? q > 0.55 : q > 0.97;
    shiro.style.transform = tate ? `translateY(${-101 * q}%)` : `translateX(${-101 * q}%)`;
    osu.style.opacity = 1 - sm(0.02, 0.07, p); osu.style.transform = tate ? '' : `translateX(${-34 * q}vw)`;
    shiro.classList.toggle('kieta', gone); osu.classList.toggle('kieta', q > 0.2);
    const l = sm(0.945, 0.99, p); fuyu.style.opacity = l; natsu.style.opacity = l;
    if (l > 0) { // 冬・夏の1字。縦長は地面の下、横長は地面の左
      const v = at(1), k = v[0].F / (2.75 - v[0].z), x = v[0].ox + (-2.95 - v[0].x) * k;
      [[natsu, v[0]], [fuyu, v[1]]].forEach(([el, c]) => { const y = c.oy + (0.66 + c.y) * k; el.style.transform = tate ? `translate(${Math.max(32, x + 18)}px,${y + 14}px)` : `translate(${x - vw * 0.055}px,${y - 1.25 * k}px)`; });
    }
  };
  const paint = (p, t, amp) => { const v = at(p); for (const c of v) K.draw(c, vw, vh, dpr, t, amp, c.box); words(p, v[0]); };
  const step = (now) => {
    raf = 0; if (!on || document.hidden || innerWidth !== w0) return; // 向きが変わった直後は、進みを直してから描く
    const dt = Math.min(100, now - last); last = now;
    if (dt > 34 && dt < 100 && P !== want) { if (++slow > 9 && cap > 0.8) { cap = cap > 1 ? 1 : 0.8; slow = 0; vw = 0; size(); } } else if (slow > 0) slow -= 0.25;
    want = hold ?? goal();
    // 追いつくまで約0.1秒。大きく送った時は、その場所をすぐ描く
    const d = want - P; P = P < 0 || Math.abs(d) > 0.14 || Math.abs(d) < 0.0002 ? want : P + d * (1 - Math.exp(-dt / 38));
    if (want > 0.002 && !moved) moved = now;
    const t = (now - t0) / 1000, e = Math.max(0, Math.sin(Math.min(1, t / 4.4) * Math.PI)), amp = e * (moved ? Math.max(0, 1 - (now - moved) / 260) : 1);
    paint(P, t, amp);
    if (P !== want || amp > 0.001 || (t < 4.4 && !moved)) raf = requestAnimationFrame(step);
  };
  const kick = () => { if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(step); } };
  K.ready.then(() => {
    size(); on = true; t0 = performance.now(); P = -1; paint(goal(), 0, 0); root.classList.add('mieta'); kick();
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 130) return; const keep = P; w0 = innerWidth; h0 = innerHeight; size(); const r = box.getBoundingClientRect(); if (keep > 0 && keep < 1) scrollTo({ top: scrollY + r.top + keep * (box.offsetHeight - vh), behavior: 'instant' }); kick(); });
    new IntersectionObserver((e) => { on = e.at(-1).isIntersecting; kick(); }).observe(box);
    document.addEventListener('visibilitychange', kick);
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); on = false; quit(); });
    // キーボードで入口の文へ戻った時は、見える所まで送る
    into.addEventListener('focusin', (e) => { if (e.target.closest('.shiro,.kao__osu') && goal() > 0.02) scrollTo({ top: scrollY + box.getBoundingClientRect().top, behavior: 'instant' }); });
    window.__p = (v) => { hold = v; on = true; P = -1; paint(v, 0, 0); };
  }).catch(quit);
}

return { start };
})();
const M_shisan = (() => {
// 費用のページ: 庇の長さを動かすと、同じ家の断面で冬と夏の光が変わる
const { make } = M_heya;
const { WINTER, SUMMER } = M_sun;
function shisan(el, get) {
  const cv = el.querySelector('canvas'); let K; try { K = make(cv, '../assets/'); } catch (e) { K = null; }
  if (!K) { el.classList.add('dame'); return () => {}; }
  let ok = false;
  const draw = () => {
    if (!ok) return;
    const vw = el.clientWidth, vh = el.clientHeight, dpr = Math.min(1.5, Math.max(1, devicePixelRatio)), two = vw > 760;
    if (cv.width !== Math.round(vw * dpr) || cv.height !== Math.round(vh * dpr)) { cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); }
    const w = two ? vw / 2 : vw, h = two ? vh : vh / 2, S = Math.min(w / 7.35, h / 4.5), c = { x: 1.0, y: 1.9, z: -5.2 };
    const one = (cx, cy, alt, summer, box) => K.draw({ ...c, F: S * (2.75 - c.z), ox: cx - (0.86 - c.x) * S, oy: cy + (1.42 - c.y) * S, alt, summer, clip: 2.75, wedge: 1, eave: get() / 100, box }, vw, vh, dpr, 0, 0, box);
    if (two) { one(w / 2, h / 2, WINTER, 0, [0, vh, 0, w]); one(w * 1.5, h / 2, SUMMER, 1, [0, vh, w, w]); } else { one(w / 2, h / 2, WINTER, 0, [0, h]); one(w / 2, h * 1.5, SUMMER, 1, [h, h]); }
  };
  K.ready.then(() => { ok = true; draw(); el.classList.add('mieta'); addEventListener('resize', draw); }).catch(() => el.classList.add('dame'));
  return () => requestAnimationFrame(draw);
}

return { shisan };
})();
const M_pick = (() => {
// 見る人が選んだ条件（庇の出・窓の向き）を、ページをまたいで持ち運ぶ
const read = () => {
  const u = new URLSearchParams(location.search);
  const n = (k, a, b, d) => { const v = u.has(k) ? parseFloat(u.get(k)) : NaN; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
  return { eave: n('eave', 0, 90, 60), face: n('face', -45, 45, 0), touched: u.has('eave') || u.has('face') };
};
let now = read();
const L = [];
const links = () => {
  document.querySelectorAll('a[data-keep]').forEach((a) => {
    const [p, h] = a.getAttribute('href').split('#');
    a.setAttribute('href', `${p.split('?')[0]}?eave=${now.eave}&face=${now.face}${h ? `#${h}` : ''}`);
  });
};
const pick = { get: () => now, set: (o) => { now = { ...now, ...o, touched: true }; links(); L.forEach((f) => f(now)); } };
const onPick = (f) => { L.push(f); f(now); };
const initPick = () => { if (now.touched) links(); };
const faceName = (f) => (f === 0 ? '真南' : `南から${f > 0 ? '東' : '西'}へ${Math.abs(f)}度`);


return { pick, onPick, initPick, faceName };
})();
const M_zu = (() => {
// 日脚図（家を縦に切った断面）と、床を真上から見た図。計算は sun.js（前の版と同じ）
const { reach, patch, DECL } = M_sun;
const K = 100;
const X0 = -6.2;
const Z1 = 4.5;
const X = (x) => +(1000 - (x - X0) * K).toFixed(1); // 居間の写真と同じ向き（窓が左）
const Z = (z) => +((Z1 - z) * K).toFixed(1);
const P = (a) => a.map(([x, z]) => `${X(x)},${Z(z)}`).join(' ');
const WINTER = 31.56;
const SUMMER = 78.44;
// 太陽の高さ alt（度）のとき、庇の先を通る光が作る形
function light(alt, eave, top = 2.2) {
  const t = Math.tan((alt * Math.PI) / 180);
  const far = eave - top / t;
  const xr = 3.8;
  const zt = 4.5;
  const up = (x, z) => { const zx = z + (xr - x) * t; return zx <= zt ? [[xr, zx]] : [[x + (zt - z) / t, zt]]; };
  const a = up(eave, top);
  const b = up(1.5, 0);
  const corner = a[0][1] >= zt && b[0][1] < zt ? [[xr, zt]] : [];
  return { poly: [[far, 0], [eave, top], ...a, ...corner, ...b, [1.5, 0]], far, ray: [[far, 0], a[0]] };
}
// 太陽の丸の位置（庇の先から光の来る方へ）
function disc(alt, eave) {
  const r = (alt * Math.PI) / 180;
  const k = Math.min((3.35 - eave) / Math.cos(r), (4.12 - 2.2) / Math.sin(r));
  return [eave + k * Math.cos(r), 2.2 + k * Math.sin(r)];
}
const chair = (x, s) => `<path class="k" d="M${X(x)} ${Z(0)}V${Z(0.43)}H${X(x + 0.4 * s)}V${Z(0)}M${X(x)} ${Z(0.43)}L${X(x - 0.05 * s)} ${Z(0.8)}"/>`;
function section({ alt = WINTER, eave = 0.6, id = 'd', label = '' } = {}) {
  const L = light(alt, eave);
  const S = disc(alt, eave);
  return `<svg class="dan" data-id="${id}" viewBox="0 0 1000 520" role="img" aria-label="${label}">
<path class="yama" d="M${X(0.2)} ${Z(0.55)}C${X(1.1)} ${Z(1.15)} ${X(1.9)} ${Z(0.7)} ${X(2.6)} ${Z(1.05)}S${X(3.5)} ${Z(0.8)} ${X(3.8)} ${Z(1)}V${Z(-0.45)}H${X(0.2)}Z"/>
<polygon class="uchi" points="${P([[-5.4, 0], [0, 0], [0, 2.72], [-5.4, 3.9]])}"/>
<polygon class="hi" points="${P(L.poly)}"/>
<path class="ki" d="M${X(2.95)} ${Z(-0.45)}C${X(2.9)} ${Z(0.5)} ${X(2.98)} ${Z(0.9)} ${X(2.92)} ${Z(1.45)}M${X(2.94)} ${Z(0.9)}L${X(3.3)} ${Z(1.65)}M${X(2.94)} ${Z(1.05)}L${X(2.55)} ${Z(1.75)}M${X(2.92)} ${Z(1.4)}L${X(3.08)} ${Z(2.05)}M${X(2.92)} ${Z(1.4)}L${X(2.75)} ${Z(2.1)}M${X(3.15)} ${Z(1.33)}L${X(3.5)} ${Z(1.6)}M${X(2.72)} ${Z(1.45)}L${X(2.42)} ${Z(1.5)}"/>
<path class="ha" d="M${X(2.3)} ${Z(1.5)}C${X(2.1)} ${Z(1.95)} ${X(2.5)} ${Z(2.35)} ${X(2.85)} ${Z(2.4)}S${X(3.7)} ${Z(2.2)} ${X(3.68)} ${Z(1.7)}S${X(3.3)} ${Z(1.15)} ${X(2.95)} ${Z(1.2)}S${X(2.4)} ${Z(1.2)} ${X(2.3)} ${Z(1.5)}Z"/>
<path class="jimen" d="M0 ${Z(-0.45)}H1000"/>
<path class="kiso" d="M${X(-5.55)} ${Z(-0.12)}V${Z(-0.45)}M${X(-2.8)} ${Z(-0.12)}V${Z(-0.45)}M${X(-0.08)} ${Z(-0.12)}V${Z(-0.45)}M${X(1.35)} ${Z(-0.1)}V${Z(-0.45)}"/>
<path class="k" d="M${X(-5.4)} ${Z(0.42)}H${X(-4.7)}V${Z(0)}M${X(-3.1)} ${Z(0.7)}H${X(-1.3)}M${X(-2.95)} ${Z(0.7)}V${Z(0)}M${X(-1.45)} ${Z(0.7)}V${Z(0)}M${X(-2.2)} ${Z(3.2)}V${Z(1.72)}M${X(-2.42)} ${Z(1.56)}L${X(-2.2)} ${Z(1.75)}L${X(-1.98)} ${Z(1.56)}Z"/>
<path class="k" d="M${X(-2.75)} ${Z(0.7)}v-9h-9v9M${X(-1.9)} ${Z(0.7)}v-9h-9v9M${X(-2.45)} ${Z(0.7)}c-2 -14 -26 -14 -28 0"/>
${chair(-3.45, 1)}${chair(-0.95, -1)}
<path class="kabe" d="${[[[-6.05, 4.05], [0.42, 2.63], [0.42, 2.81], [-6.05, 4.25]], [[-5.55, 0], [-5.4, 0], [-5.4, 3.92], [-5.55, 3.95]], [[-0.12, 2.2], [0, 2.2], [0, 2.75], [-0.12, 2.77]], [[-5.55, -0.12], [0, -0.12], [0, 0], [-5.55, 0]], [[0.06, -0.1], [1.5, -0.1], [1.5, 0], [0.06, 0]]].map((a) => `M${a.map(([x, z]) => `${X(x)} ${Z(z)}`).join('L')}Z`).join('')}"/>
<path class="garasu" d="M${X(-0.04)} ${Z(0)}V${Z(2.2)}"/>
<rect class="hisashi" x="${X(eave)}" y="${Z(2.26)}" width="${eave * K}" height="7"/>
<path class="sen" d="M${X(L.ray[0][0])} ${Z(L.ray[0][1])}L${X(L.ray[1][0])} ${Z(L.ray[1][1])}"/>
<g class="nobi" ${L.far < -0.004 ? '' : 'visibility="hidden"'}><path class="yuka" d="M${X(Math.min(0, L.far))} ${Z(0) + 2}H${X(0)}"/><path class="sun-hakari" d="M${X(Math.min(0, L.far))} ${Z(-0.24)}H${X(0)}M${X(Math.min(0, L.far))} ${Z(-0.17)}v14M${X(0)} ${Z(-0.17)}v14"/></g>
<circle class="taiyo" cx="${X(S[0])}" cy="${Z(S[1])}" r="26"/>
</svg>`;
}
// 出来ている図の、光だけを描き直す
function redraw(svg, alt, eave) {
  const q = (s) => svg.querySelector(s);
  const L = light(alt, eave);
  const S = disc(alt, eave);
  const f = Math.min(0, L.far);
  q('.hi').setAttribute('points', P(L.poly));
  q('.sen').setAttribute('d', `M${X(L.ray[0][0])} ${Z(0)}L${X(L.ray[1][0])} ${Z(L.ray[1][1])}`);
  q('.taiyo').setAttribute('cx', X(S[0]));
  q('.taiyo').setAttribute('cy', Z(S[1]));
  q('.hisashi').setAttribute('x', X(eave));
  q('.hisashi').setAttribute('width', eave * K);
  q('.nobi').setAttribute('visibility', f < -0.004 ? 'visible' : 'hidden');
  q('.yuka').setAttribute('d', `M${X(f)} ${Z(0) + 2}H${X(0)}`);
  q('.sun-hakari').setAttribute('d', `M${X(f)} ${Z(-0.24)}H${X(0)}M${X(f)} ${Z(-0.17)}v14M${X(0)} ${Z(-0.17)}v14`);
}
// 床を真上から見た図。下が窓（南）、右が東
function plan(name, key, p) {
  const e = p.eave / 100;
  const PX = (x) => +(20 + x * 60).toFixed(1);
  const PY = (y) => +(20 + (5.4 - y) * 60).toFixed(1);
  const pts = (a) => a.map((q) => `${PX(q[0])},${PY(q[1])}`).join(' ');
  const sun = [[-45, 'asa'], [45, 'gogo'], [0, 'hiru']].map(([H, c]) => { const a = patch(DECL[key], H, p.face, e); return a.length < 3 ? '' : `<polygon class="${c}" points="${pts(a)}"/>`; }).join('');
  const r = reach(DECL[key], 0, p.face, e);
  const t = r > 0.004 ? `${r.toFixed(2)}m` : '日陰';
  const boards = Array.from({ length: 14 }, (_, i) => `M${PX(0.3 * (i + 1))} 20V344`).join('');
  return `<figure class="yukazu"><svg viewBox="0 0 310 366" role="img" aria-label="${name}の床の図。正午に日が届く距離は${t}"><rect class="yk" x="20" y="20" width="270" height="324"/><path class="it" d="${boards}"/>${sun}<path class="wl" d="M47 344H16V16H294V344H263"/><path class="gl" d="M47 342H263M47 347H263"/></svg><figcaption>${name}<b>${t}</b></figcaption></figure>`;
}

return { WINTER, SUMMER, light, disc, section, redraw, plan };
})();
const M_site = (() => {
// 全ページ共通の動き
const { reach, DECL } = M_sun;
const { pick, onPick, initPick, faceName } = M_pick;
const { redraw, plan, WINTER, SUMMER } = M_zu;
const { start } = M_michi_top;
const { shisan } = M_shisan;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const m = (v) => (v > 0.004 ? `${v.toFixed(2)}m` : '日陰');
start();
let redrawHeya = () => {};
const sz = $('[data-shisan]');
if (sz) new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); redrawHeya = shisan(sz, () => pick.get().eave); } }, { rootMargin: '500px' }).observe(sz);

// ---- 選んだ庇と窓の向き（ページをまたいで残る）----
onPick((p) => {
  const e = p.eave / 100;
  const r = (k) => m(reach(DECL[k], 0, p.face, e));
  const r0 = (k) => m(reach(DECL[k], 0, 0, e));
  const T = {
    eave: `${p.eave}cm`, face: faceName(p.face), yen: `${Math.round(4.2 * e * 58000).toLocaleString('ja-JP')}円`,
    winter: r('winter'), summer: r('summer'), winter0: r0('winter'), summer0: r0('summer'), joken: `庇${p.eave}cm・${faceName(p.face)}`,
  };
  $$('[data-t]').forEach((n) => { if (n.textContent !== T[n.dataset.t]) n.textContent = T[n.dataset.t]; });
  $$('[data-pick-eave]').forEach((n) => { n.value = p.eave; n.setAttribute('aria-valuetext', T.eave); });
  $$('[data-pick-face]').forEach((n) => { n.value = p.face; n.setAttribute('aria-valuetext', T.face); });
  const d = $$('[data-shisan] .dan');
  if (d[0]) { redraw(d[0], WINTER, e); redraw(d[1], SUMMER, e); }
  redrawHeya();
  const y = $('[data-yuka]');
  if (y) y.innerHTML = plan('夏至', 'summer', p) + plan('春分・秋分', 'equinox', p) + plan('冬至', 'winter', p);
});
$$('[data-pick-eave]').forEach((n) => n.addEventListener('input', () => pick.set({ eave: +n.value })));
$$('[data-pick-face]').forEach((n) => n.addEventListener('input', () => pick.set({ face: +n.value })));
$$('[data-print]').forEach((b) => b.addEventListener('click', () => print()));
initPick();

// ---- 相談の入力と確認（送信はしない）----
const f = $('[data-form]');
if (f) {
  const conf = $('[data-confirm]');
  const done = $('[data-done]');
  const show = (s) => { [f, conf, done].forEach((x) => { x.hidden = x !== s; }); [$('[data-kioku]'), $('.atama')].forEach((x) => { x.hidden = s !== f; }); s.focus({ preventScroll: true }); scrollTo({ top: s === f ? f.getBoundingClientRect().top + scrollY - 40 : 0, behavior: 'instant' }); };
  const mail = f.elements.mail;
  const ok = () => { const v = mail.value.trim(); const g = !v || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); mail.setAttribute('aria-invalid', !g); $('#mail-e').textContent = g ? '' : 'メールの形をお確かめください（例 info@example.com）。空欄のままでも進めます。'; return g; };
  mail.addEventListener('blur', ok);
  mail.addEventListener('input', () => { if (mail.getAttribute('aria-invalid') === 'true') ok(); });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!ok()) { mail.focus(); return; }
    const d = new FormData(f);
    const p = pick.get();
    const v = (k) => (d.get(k) || '').trim() || '未記入';
    const rows = [['土地の状況', d.get('land')], ['建てたい地域', v('place')]];
    if (d.get('with')) rows.push(['窓の条件', `庇${p.eave}cm・${faceName(p.face)}\n冬至${m(reach(DECL.winter, 0, p.face, p.eave / 100))}・夏至${m(reach(DECL.summer, 0, p.face, p.eave / 100))}`]);
    rows.push(['お名前', v('name')], ['メール', v('mail')], ['気になっていること', v('note')]);
    $('dl', conf).replaceChildren(...rows.map(([a, b]) => { const w = document.createElement('div'); const t = document.createElement('dt'); const x = document.createElement('dd'); t.textContent = a; x.textContent = b; w.append(t, x); return w; }));
    show(conf);
  });
  $('[data-back]').addEventListener('click', () => show(f));
  $('[data-owari]').addEventListener('click', () => show(done));
  $('[data-mou]').addEventListener('click', () => show(f));
}

return {  };
})();
})();
