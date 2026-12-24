// 一枚の薄紙。どこで折り返すか（場所・向き・丸み）を渡すと、その瞬間の形・透け・影を計算して描く。
// 長さの単位は菓子の幅＝1。x は右、y は手前（画面の下）、h は台からの高さ。
const Kami = (() => {
  const COMMON = `#version 300 es
precision highp float;
uniform vec4 uCam;      // 中心x,y, 画面の幅・高さ（菓子いくつ分か）
uniform vec4 uF;        // 折り返しの中心 x,y と、めくる向き
uniform vec4 uG;        // 丸みの半径, 端の浮き, 幅の半分, 始まりの端
uniform vec4 uA;        // 紙の置き始め x,y と、長い向き
uniform vec2 uB[3];
uniform vec4 uM;        // 長さ, 揺れ, 止まり具合, -
const float K=.60, PI=3.14159265;
vec2 toUV(vec2 q){ vec2 d=q-uA.xy; return vec2(dot(d,uA.zw), dot(d,vec2(-uA.w,uA.z))); }
// 紙が菓子の上に乗って、ゆるく持ち上がる高さ
float oku(vec2 p){ float h=.03; for(int i=0;i<3;i++){ vec2 d=p-uB[i]-vec2(0.,.17); float r=length(d*vec2(1.,1.12)); h=max(h,0.)+.50/(1.+pow(r/.50,3.2))*(1.-smoothstep(1.1,1.5,r)); } return min(h,.58); }
`;
  const VS = COMMON + `
in vec2 aQ; uniform float uSin;
out vec2 vQ; out vec3 vP; out vec3 vN; out float vA;
vec3 put(vec2 q, out float a){
  a=dot(q-uF.xy,uF.zw); vec2 uv=toUV(q); float R=uG.x; vec2 p=q; float up=0.;
  float tri=abs(fract(uv.x/1.24+.18)*2.-1.);
  if(a<0.){ float d=-a, f=d/R, al;
    if(f<PI){ al=-R*sin(f); up=R*(1.-cos(f)); }
    else { float s=d-PI*R; al=s; up=2.*R*mix(1.,.42,smoothstep(0.,1.5,s)); up+=smoothstep(.0,.5,s)*(.035+tri*.055); }
    p=q+uF.zw*(d+al);
    float e=max(uv.x-uG.w,0.); up+=uG.y*exp(-e*e/.10)*smoothstep(PI*.9,PI*1.6,f);
  }
  float h=oku(p)*mix(1.,.86,smoothstep(0.,1.,-a)) + tri*.03;
  return vec3(p,h+up);
}
void main(){
  float t=aQ.x, R=uG.x, S=uM.x, A; // S: 画面を覆う長さ
  if(t<1.) A=-PI*R-(1.-t)*(1.-t)*S*1.0-(1.-t)*.6; else if(t<2.) A=(t-2.)*PI*R; else A=(t-2.)*S;
  vec2 q=uF.xy+uF.zw*A+vec2(-uF.w,uF.z)*(aQ.y*S+uM.y); float a,b; vec3 P=put(q,a);
  const float e=.014; vec3 X=put(q+vec2(e,0.),b)-P, Y=put(q+vec2(0.,e),b)-P;
  vN=normalize(cross(X,Y)); vQ=q; vP=P; vA=a;
  vec2 s=(vec2(P.x,P.y-P.z*K)-uCam.xy)/uCam.zw*2.; gl_Position=vec4(s.x,-s.y,0.,1.);
}`;
  const SCENE = `
uniform sampler2D uS0,uS1,uS2,uS3,uW,uC; uniform float uKiri, uPx;
const vec3 L=normalize(vec3(-.66,-.34,.60));
const vec3 DAI=vec3(.842,.868,.890);
vec4 kashi(sampler2D t, vec2 p, vec2 b, float lod){ vec2 u=(p-b)*.76+.5; vec4 c=textureLod(t,u,lod); vec2 k=smoothstep(vec2(0.),vec2(.02),u)*smoothstep(vec2(1.),vec2(.98),u); return c*k.x*k.y; }
float sheetEdge(vec2 uv){ return min(uv.x-uG.w, uG.z-abs(uv.y)); }
// 折り返して重なった紙が、その場所に落とす影（0〜1）
float kage(vec2 p, float h){
  float R=uG.x, H=max(R*1.5-h,.05); vec2 q=p+L.xy/L.z*H*.8; float n=dot(q-uF.xy,uF.zw), d=n+PI*R;
  vec2 s=q-uF.zw*(n+d); float w=.04+H*.55;
  return smoothstep(-R-w*.35,-R+w,n)*smoothstep(-w,w,sheetEdge(toUV(s)));
}
float kage0(vec2 p){ // まだ伏せてある紙の影
  vec2 q=p+L.xy/L.z*.16; float n=dot(q-uF.xy,uF.zw); return smoothstep(-.05,.22,n)*smoothstep(-.13,.13,sheetEdge(toUV(q)));
}
vec3 dai(vec2 p){ vec2 g=(p-uCam.xy)/uCam.zw; float v=dot(g,normalize(L.xy)); return DAI*(1.02+v*.10); }
vec3 scene(vec2 p, float lod){
  vec3 c=dai(p); float l=max(lod,0.)+uPx; vec4 k;
  k=kashi(uS0,p,uB[0],l); c=c*(1.-k.a)+k.rgb;
  k=kashi(uS1,p,uB[1],l); c=c*(1.-k.a)+k.rgb;
  k=mix(kashi(uS2,p,uB[2],l),kashi(uS3,p,uB[2],l),uKiri); c=c*(1.-k.a)+k.rgb;
  return c;
}
`;
  const FS_DAI = COMMON + SCENE + `
in vec2 vS; out vec4 o;
void main(){ vec2 p=uCam.xy+vS*uCam.zw*.5*vec2(1.,-1.); vec3 c=scene(p,0.);
  float s=max(kage(p,.0)*.9,kage0(p)*.8); float n=dot(p-uF.xy,uF.zw);
  // 折り返しのすぐ内側は、紙に近いほど暗い
  float R=uG.x; float ao=exp(-max(-n-R*.8,0.)/(R*.75))*smoothstep(-.1,.25,sheetEdge(toUV(p)));
  c*=mix(vec3(1.),vec3(.66,.69,.75),clamp(max(s,ao*.62),0.,1.));
  o=vec4(c,1.); }`;
  const FS = COMMON + SCENE + `
in vec2 vQ; in vec3 vP; in vec3 vN; in float vA; uniform float uPass; uniform vec3 uKami; out vec4 o;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
uniform vec4 uY; // 最後に、紙がそのまま次の章の地になる
vec3 yuka(vec3 c, float y){ float k=uY.w*smoothstep(uY.x,uY.y,(y-uCam.y)/uCam.w+.5); return mix(c,vec3(.969,.969,.961),k); }
void main(){
  float R=uG.x, half_=-PI*.5*R;
  if(uPass<.5 ? vA<half_ : vA>=half_) discard;
  vec2 uv=toUV(vQ); float T=texture(uW,vQ*.62).r, T2=texture(uW,vQ.yx*1.9+.37).r;
  // ちぎった端: 繊維だけが少し長く残る
  float ed=sheetEdge(uv)+(T2-.45)*.030+(texture(uC,vQ*.9).r-.5)*.05;
  float al=smoothstep(-.004,.016,ed); al=max(al,smoothstep(-.055,.0,ed)*smoothstep(.50,.72,max(T,T2))*.75);
  if(al<.01) discard;
  // 目に見える起伏: 面のしわ・繊維の盛り上がり・蛇腹の折り目
  vec2 g=(texture(uC,vQ*.23).rg-.5)*.34+(texture(uC,vQ.yx*.61+.2).rg-.5)*.17; float ex=.004;
  vec2 f=vec2(texture(uW,(vQ+vec2(ex,0.))*.62).r-T,texture(uW,(vQ+vec2(0.,ex))*.62).r-T);
  float cx=uv.x/.62+.36, near=(fract(cx+.5)-.5)*.62, sg=mod(floor(cx+.5),2.)*2.-1.;
  near+=(T2-.45)*.006; float ori=exp(-abs(near)/.16)*sign(near)*sg*.145;
  float cy=uv.y+.22, or2=exp(-abs(cy)/.10)*sign(cy)*.10;
  vec2 along=uA.zw, side=vec2(-uA.w,uA.z);
  vec3 N=normalize(vN); vec3 V=normalize(vec3(0.,K,1.)); 
  vec2 t=g-f*.34+along*ori+side*or2; bool ura=vA<half_; if(ura){ t-=uF.zw*2.*dot(t,uF.zw); }
  if(dot(N,V)<0.) N=-N; N=normalize(N+vec3(t,0.)*(ura?-1.:1.));
  float nv=clamp(dot(N,V),.10,1.), nl=dot(N,L);
  // 障子ごしのような、やわらかい横からの光。裏から当たった分も紙を通って出てくる
  float lit=smoothstep(-.42,1.02,nl); lit=max(lit,.42*smoothstep(.1,-.9,nl));
  float line=exp(-abs(near)/.0045)*.8+exp(-abs(cy)/.004)*.4;
  float sh=uPass<.5? kage(vP.xy,vP.z)*smoothstep(-.4*R,.5*R,vA+R*.6):0.;
  float ao=uPass<.5? exp(-max(vA+R*.6,0.)/(R*.9))*.55 : 0.;
  float d=lit*(1.-.52*sh)*(1.-ao*.5); d-=line*.05;
  vec3 col=mix(vec3(.745,.785,.835),uKami,clamp(d*1.12,0.,1.));
  col+=(T-.47)*.050;
  // 透け: 斜めから見るほど、繊維が重なるほど、向こうが見えない
  float a=clamp(.56+.62*(T-.36)+line*.10,.30,.97); a=1.-pow(1.-a,1./max(nv,.22));
  if(uPass<.5){
    vec2 sp=vec2(vP.x,vP.y-vP.z*K); float gap=smoothstep(.05,.42,vP.z-.12);
    float near_=0.; for(int i=0;i<3;i++) near_=max(near_,1.-smoothstep(.30,.95,length(sp-uB[i])));
    vec3 b=scene(sp,mix(5.2,3.6,near_)); b*=mix(vec3(.90,.92,.95),vec3(.72,.73,.76),sh);
    b=mix(b,b*b*1.06,.25);
    col=mix(b,col,a); col=yuka(col,vP.y-vP.z*K); o=vec4(col+(ign(gl_FragCoord.xy)-.5)/255.,1.)*al;
  } else { a=min(a+.10,.985); a=mix(a,1.,uY.w*smoothstep(uY.x,uY.y,(vP.y-vP.z*K-uCam.y)/uCam.w+.5));
    col=yuka(col,vP.y-vP.z*K); o=vec4(col+(ign(gl_FragCoord.xy)-.5)/255.,1.)*(a*al); }
}`;
  const VS_Q = `#version 300 es
in vec2 aQ; out vec2 vS; void main(){ vS=aQ; gl_Position=vec4(aQ,0.,1.); }`;
  const load = (src) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = src; });
  function make(cv, src) {
    const gl = cv.getContext('webgl2', { alpha: false, antialias: true, premultipliedAlpha: true, powerPreference: 'default' });
    if (!gl) return null;
    const prog = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }); gl.bindAttribLocation(p, 0, 'aQ'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); } return { p, u }; };
    const A = prog(VS_Q, FS_DAI), B = prog(VS, FS);
    // 紙の網目
    const rows = []; for (let i = 0; i < 70; i++) rows.push(i / 70); for (let i = 0; i < 34; i++) rows.push(1 + i / 34); for (let i = 0; i <= 64; i++) rows.push(2 + i / 64);
    const nx = rows.length - 1, ny = 96, pts = new Float32Array((nx + 1) * (ny + 1) * 2), idx = new Uint16Array(nx * ny * 6);
    for (let i = 0, k = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { pts[k++] = rows[i]; pts[k++] = (2 * j) / ny - 1; }
    for (let i = 0, k = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = i * (ny + 1) + j, b = a + ny + 1; idx.set([a, b, a + 1, a + 1, b, b + 1], k); k += 6; }
    const vb = (d) => { const va = gl.createVertexArray(); gl.bindVertexArray(va); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return va; };
    const vq = vb(new Float32Array([-1, -1, 3, -1, -1, 3])), vk = vb(pts); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    const tex = (n, im, rep) => { gl.activeTexture(gl.TEXTURE0 + n); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !rep); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const an = rep && gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); };
    const ready = Promise.all(src.map(load)).then((im) => { im.forEach((x, i) => tex(i, x, i > 3)); });
    function draw(s, W, H) { // s: cam{x,y,s} fold{x,y,a,r,l} sheet{x,y,a,w,u0} b[6] kiri
      gl.viewport(0, 0, cv.width, cv.height);
      for (const P of [A, B]) {
        gl.useProgram(P.p); const u = P.u;
        gl.uniform4f(u.uCam, s.cx, s.cy, W / s.s, H / s.s); gl.uniform4f(u.uF, s.fx, s.fy, Math.cos(s.fa), Math.sin(s.fa));
        gl.uniform4f(u.uG, s.r, s.lift, s.w, s.u0); gl.uniform4f(u.uA, s.ax, s.ay, Math.cos(s.aa), Math.sin(s.aa)); gl.uniform2fv(u.uB, s.b);
        ['uS0', 'uS1', 'uS2', 'uS3', 'uW', 'uC'].forEach((n, i) => u[n] !== undefined && gl.uniform1i(u[n], i));
        { const w = W / s.s, h = H / s.s, dx = s.cx - s.fx, dy = s.cy + .15 - s.fy, c = Math.cos(s.fa), n = Math.sin(s.fa); gl.uniform4f(u.uM, Math.hypot(w, h) / 2 + .7 + Math.abs(dx * c + dy * n) * .8, -dx * n + dy * c, 0, 0); }
        gl.uniform1f(u.uKiri, s.kiri); gl.uniform1f(u.uPx, Math.max(0, Math.log2((820 * .76) / (s.s * cv.width / W))));
        if (P === A) { gl.disable(gl.BLEND); gl.bindVertexArray(vq); gl.drawArrays(gl.TRIANGLES, 0, 3); }
        else { gl.uniform3f(u.uKami, 1, .994, .980); gl.uniform4f(u.uY, s.y0, s.y1, 0, s.yk); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(vk); for (const k of [0, 1]) { gl.uniform1f(u.uPass, k); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); } }
      }
    }
    return { gl, ready, draw };
  }
  return { make };
})();
// 進み p（0〜1）から、見る場所・大きさ・折り返しの場所と向きを出す。どこからでも、戻る向きでも同じ絵になる
const Michi = (() => {
  // 節目で止まらず、行き過ぎない補間
  const curve = (x, y) => { const n = x.length, d = [], m = Array(n).fill(0); for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i])); for (let i = 1; i < n - 1; i++) { const a = x[i] - x[i - 1], b = x[i + 1] - x[i]; m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (a + b) / ((2 * b + a) / d[i - 1] + (b + 2 * a) / d[i]); } return (p) => { if (p <= x[0]) return y[0]; if (p >= x[n - 1]) return y[n - 1]; let i = 0; while (p > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (p - x[i]) / h, u = t * t, v = u * t; return (2 * v - 3 * u + 1) * y[i] + (v - 2 * u + t) * h * m[i] + (3 * u - 2 * v) * y[i + 1] + (v - u) * h * m[i + 1]; }; };
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const D = Math.PI / 180;
  function plan(W, H) {
    const tate = W / H < 1;
    //      進み  中心x  中心y  大きさ   折りx  折りy  向き  丸み  浮き
    let b, sheet, T;
    if (tate) {
      const z = Math.min(W / 390, H / 700), e = Math.min(W / 2.02, H / 3.5);
      b = [0, 0, .80, .92, -.02, 1.80]; sheet = { ax: 0, ay: 0, aa: 62 * D, w: 2.3, u0: -1.46 };
      T = [[0, .06, -.10, 304 * z, .36, .46, 57, .150, .10], [.13, .08, .02, 310 * z, .60, .66, 51, .20, .16], [.25, .08, .10, 308 * z, .92, .84, 41, .21, .10], [.37, .50, .52, 306 * z, 1.16, 1.12, 52, .22, .08], [.50, .70, .80, 306 * z, .94, 1.72, 92, .20, .08], [.62, .38, 1.30, 304 * z, .52, 2.02, 116, .20, .08], [.75, .05, 1.66, 304 * z, .06, 2.52, 120, .19, .06], [.835, .08, 1.62, 290 * z, .10, 1.36, 98, .24, .06], [.94, .34, 1.14, e * 1.08, .10, 2.72, 90, .22, .05], [1, .39, 1.12, e, .10, 3.02, 90, .20, .05]];
    } else {
      const z = Math.min(H / 900, W / 1200), e = Math.min(H / 2.42, W / 3.9);
      b = [-1.1, -.40, .95, -.40, -.05, .62]; sheet = { ax: -1.1, ay: -.4, aa: 14 * D, w: 2.6, u0: -1.32 };
      T = [[0, -1.02, -.34, 590 * z, -.78, -.22, 27, .15, .10], [.13, -.96, -.32, 610 * z, -.46, -.1, 18, .20, .14], [.25, -.80, -.30, 620 * z, -.10, 0, 10, .21, .1], [.37, .14, -.30, 590 * z, .62, -.2, 48, .22, .08], [.50, .72, -.22, 600 * z, .95, .42, 88, .21, .08], [.62, .40, .16, 590 * z, .5, .72, 108, .2, .08], [.75, .10, .48, 600 * z, .06, 1.22, 114, .19, .06], [.835, .08, .46, 550 * z, 0, .16, 96, .24, .06], [.94, -.05, .20, e * 1.06, 0, 1.40, 90, .22, .05], [1, -.07, .17, e, 0, 1.62, 90, .2, .05]];
    }
    const x = T.map((r) => r[0]), C = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => curve(x, T.map((r) => (i === 3 ? Math.log(r[i]) : i === 6 ? r[i] * D : r[i]))));
    const at = (p) => { const [cx, cy, ls, fx, fy, fa, r, lift] = C.map((f) => f(p)); return { cx, cy, s: Math.exp(ls), fx, fy, fa, r, lift, ...sheet, b: new Float32Array(b), kiri: sm(.815, .855, p), y0: tate ? .80 : .86, y1: .97, yk: sm(.88, .99, p) }; };
    return { at, b, tate };
  }
  return { plan, sm };
})();
// 入口。送る指に合わせて、薄紙が斜めにほどける
(() => {
  const root = document.documentElement, box = document.querySelector('.michi');
  if (!box || !root.classList.contains('ugoku')) return;
  const cv = box.querySelector('canvas'), into = box.querySelector('.michi__in'), kao = box.querySelector('.kao'), saki = box.querySelector('.saki'), mk = [...box.querySelectorAll('.mittsu a')];
  const quit = () => root.classList.remove('ugoku', 'mieta'); // 動かせない時は、止め絵の版へ
  const { sm } = Michi;
  let G = null, w0 = innerWidth, h0 = innerHeight, vw = 0, vh = 0, dpr = 1, cap = 1.25, M, P = -1, want = 0, raf = 0, on = false, t0 = 0, last = 0, moved = 0, slow = 0, hold = null, warm = 0;
  const goal = () => Math.min(1, Math.max(0, -box.getBoundingClientRect().top / (box.offsetHeight - vh)));
  const size = () => { const w = into.clientWidth, h = into.clientHeight; if (w === vw && h === vh) return; vw = w; vh = h; M = Michi.plan(vw, vh); dpr = Math.min(cap, Math.sqrt(2.6e6 / (vw * vh))); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); P = -1; };
  const oku = (el, s, x, y) => { el.style.setProperty('--d', s.s.toFixed(1) + 'px'); el.style.transform = `translate(${(vw / 2 + (x - s.cx) * s.s).toFixed(1)}px,${(vh / 2 + (y - s.cy) * s.s).toFixed(1)}px)`; };
  const words = (p, s) => {
    const a = 1 - sm(.03, .085, p); kao.style.opacity = a; kao.classList.toggle('kieta', a < .35);
    const L = [Math.max(sm(.17, .23, p) - sm(.30, .37, p), sm(.93, .975, p)), Math.max(sm(.43, .49, p) - sm(.525, .565, p), sm(.94, .98, p)), Math.max(sm(.705, .745, p) - sm(.775, .80, p), sm(.95, .985, p))];
    mk.forEach((el, i) => { oku(el, s, M.b[i * 2], M.b[i * 2 + 1]); el.style.setProperty('--a', L[i].toFixed(3)); el.classList.toggle('kieta', p < .97); });
  };
  const paint = (p, amp) => { const s = M.at(p); s.r *= 1 + amp * .16; s.lift += amp * .13; s.fx += amp * .035; s.fy += amp * .035; G.draw(s, vw, vh); words(p, s); };
  const step = (now) => {
    raf = 0; if (!on || document.hidden || innerWidth !== w0) return;
    const dt = Math.min(100, now - last); last = now;
    if (++warm > 12 && dt > 34 && dt < 100 && P !== want) { if (++slow > 7 && cap > .8) { cap = cap > 1 ? 1 : .8; slow = 0; vw = 0; size(); } } else if (slow > 0) slow -= .25;
    want = hold ?? goal();
    // 追いつくまで約0.1秒。大きく送った時は、その場所をすぐ描く
    const d = want - P; P = P < 0 || Math.abs(d) > .14 || Math.abs(d) < .0002 ? want : P + d * (1 - Math.exp(-dt / 38));
    if (want > .002 && !moved) moved = now;
    // 触らない間は、紙の先が一度だけ息をするように浮いて戻る
    const t = (now - t0) / 1000, e = Math.sin(Math.min(1, t / 4.2) * Math.PI) ** 2, amp = e * (moved ? Math.max(0, 1 - (now - moved) / 260) : 1);
    paint(P, amp); if (P !== want || amp > .001 || (t < 4.2 && !moved)) raf = requestAnimationFrame(step);
  };
  const kick = () => { if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const yomu = (n) => new Promise((ok, ng) => { const s = document.createElement('script'); s.src = `assets/m/${n}.js`; s.onload = ok; s.onerror = ng; document.head.append(s); });
  size(); oku(saki, M.at(0), 0 + M.b[0], M.b[1]); words(goal(), M.at(goal()));
  const m = window.YUKI.tsuki;
  Promise.all([yomu(m), yomu('w')]).then(() => { G = Kami.make(cv, [...window['E' + m], ...window.EW]); if (!G) throw 0; return G.ready; }).then(() => {
    window['E' + m] = window.EW = null; on = true; t0 = performance.now(); P = -1; paint(goal(), 0); root.classList.add('mieta'); kick();
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 130) return; const keep = P; w0 = innerWidth; h0 = innerHeight; size(); const r = box.getBoundingClientRect(); if (keep > 0 && keep < 1) scrollTo({ top: scrollY + r.top + keep * (box.offsetHeight - vh), behavior: 'instant' }); kick(); });
    new IntersectionObserver((e) => { on = e.at(-1).isIntersecting; kick(); }).observe(box);
    document.addEventListener('visibilitychange', kick);
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); on = false; quit(); });
    window.__p = (v) => { hold = v; on = true; P = -1; paint(v, 0); };
  }).catch((e) => { console.warn('紙の動きを止め絵にしました', e); quit(); });
  const ue = () => scrollY + box.getBoundingClientRect().top;
  // 「今月の三つを見る」は、三つがそろった所へまっすぐ
  box.querySelector('.osu').addEventListener('click', (e) => { if (!root.classList.contains('ugoku')) return; e.preventDefault(); scrollTo({ top: ue() + box.offsetHeight - vh, behavior: 'instant' }); mk[0].focus({ preventScroll: true }); });
  // キーボードで隠れた言葉へ移った時は、見える所まで送る
  kao.addEventListener('focusin', () => { if (goal() > .03) scrollTo({ top: ue(), behavior: 'instant' }); });
  mk.forEach((a) => a.addEventListener('focus', () => { if (goal() < .97) scrollTo({ top: ue() + box.offsetHeight - vh, behavior: 'instant' }); }));
})();
