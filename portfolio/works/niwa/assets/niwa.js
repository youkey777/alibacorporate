// 入口の庭。工事前の写真の上に、土→小道と芝→草花→木→テラスの順で、場所ごとに現れる。絵の材料は niwa-e.js（src/niwa_e.py が作る）。通信はしない
(() => {
  const D = document.documentElement, sec = document.querySelector('.niwa'); if (!sec || !D.classList.contains('ugoku')) return;
  const cv = sec.querySelector('canvas'), fuda = sec.querySelector('.niwa__fuda'), ima = fuda.querySelector('b'), me = fuda.querySelector('i');
  const tomeru = () => { D.classList.remove('ugoku'); cv.remove(); dispatchEvent(new Event('resize')); };
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); if (!gl) return tomeru();
  const V = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const F = `precision highp float;varying vec2 v;uniform sampler2D M,S,J,K,Z;uniform vec2 C,W;uniform float g,t;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float s(float a,float b,float x){return smoothstep(a,b,x);}
void main(){
  vec2 u=C+(v-.5)*W;vec3 z=texture2D(Z,u).rgb;vec3 c=texture2D(M,u).rgb;
  float low=s(.545,.575,u.y),pe=clamp((u.y-.62)/.38,0.,1.);
  // 土: 草と小石が消え、ならした土になる
  float m=n(u*vec2(9.,15.))*.6+n(u*vec2(37.,60.))*.4,e=clamp((g-.008-.075*m)/.05,0.,1.);
  c=mix(c,texture2D(S,vec2(u.x,u.y*2.-1.)).rgb,s(0.,1.,e)*low);
  // 地面: 板石は上から据わる、芝は刃先から埋まる、草花は株ごとに持ち上がる、板は端から並ぶ
  float T=z.g,isS=step(T,.276),isP=step(.446,T)*step(T,.7),isD=step(.7,T),isL=1.-isS-isP-isD;
  e=clamp((g-T)/(isS*.05+isL*.1+isP*.06+isD*.022),0.,1.);float q=(1.-e)*(1.-e);
  float a=mix(s(0.,.75,e),s(0.,.3,e*1.3-.95*n(vec2(u.x*340.,u.y*95.)/(.4+pe))),isL);
  vec2 ug=vec2(u.x+isP*(n(u*60.+t*.9)-.5)*.0016,(u.y+q*(isS*.016-isP*.014-isD*.008))*2.-1.);
  vec4 j=texture2D(J,ug)*step(.505,u.y);
  // 木もれ日: 芝と板石から影だけを抜き出してあり、木が育つと落ち、風で動く
  float I=max(z.b*2.,.35),ka=s(.6,.82,g);
  vec2 w=vec2(sin(t*.8+u.x*6.)+.6*sin(t*1.7+u.y*13.+u.x*3.),.32*sin(t*1.15+u.x*9.))*.0052*(.3+pe);
  float I1=texture2D(Z,u+w).b+texture2D(Z,u+vec2(-w.y*1.6,w.x*.22)).b;
  j.rgb*=clamp(mix(pow(1./I,.62),I1/I,ka),.5,1.7)*mix(vec3(1.),mix(vec3(1.04,1.05,.8),vec3(1.),e),isL+isP);
  c=c*(1.-a*j.a)+j.rgb*a;
  // 木: 根元から幹、枝、葉の順。椅子と机はいちばん後
  float isu=step(.87,z.r),ta=clamp((.72-u.y)/.72,0.,1.),ha=s(.60,.68,z.r)*(1.-isu);
  vec2 k=u;k.y=mix(.72-(.72-u.y)/mix(.88,1.,s(.55,.83,g)),u.y,max(isu,step(.72,u.y)));
  k.x+=(1.-isu)*(sin(t*.75+u.x*3.)*.6+sin(t*1.35+u.x*8.+u.y*5.)*.4)*.0042*pow(ta,1.4);
  k+=ha*(vec2(n(u*34.+t*1.1),n(u*34.+vec2(9.,-t)))-.5)*.0042;
  float R=texture2D(Z,k).r;e=clamp((g-R)/mix(mix(.016,.055,ha),.03,isu),0.,1.);k.y+=isu*.016*(1.-e)*(1.-e);
  vec4 b=texture2D(K,k);a=mix(mix(s(0.,.6,e),s(0.,.3,e*1.3-n(u*90.)),ha),s(0.,.85,e),isu);
  b.rgb*=mix(mix(vec3(1.05,1.08,.78),vec3(1.),e),vec3(1.),isu);
  c=c*(1.-a*b.a)+b.rgb*a;gl_FragColor=vec4(c,1.);}`;
  const sh = (k, x) => { const o = gl.createShader(k); gl.shaderSource(o, x); gl.compileShader(o); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, V)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(P);
  if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return tomeru();
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const la = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
  const L = n => gl.getUniformLocation(P, n), uC = L('C'), uW = L('W'), ug = L('g'), ut = L('t');
  const DAN = [[.12, '土をならす'], [.275, '板石の小道'], [.455, '芝と石'], [.56, '草花'], [.815, 'アオダモとモミジ'], [.99, '木のテラス'], [9, 'できあがり']];
  let cw = 0, ch = 0, bai = 1, p = -1, mae = 0, miru = false, ugoki = false, ok = false, oso = 0;
  const haba = () => { const k = Math.min(devicePixelRatio || 1, 2) * bai, w = cv.clientWidth, h = cv.clientHeight, f = Math.min(1, 2200 / (w * k)); cw = w; ch = h; cv.width = Math.round(w * k * f); cv.height = Math.round(h * k * f); gl.viewport(0, 0, cv.width, cv.height); };
  const susumi = () => { const r = sec.getBoundingClientRect(), s = sec.firstElementChild.getBoundingClientRect(); return Math.min(1, Math.max(0, (s.top - r.top) / (r.height - s.height))); };
  // 0〜0.2 で工事の前まで戻り、そこから 0.93 までで庭ができる
  const nobi = p => p < .2 ? 1 - (p / .2) * (p / .2) * (3 - 2 * p / .2) : Math.min(1, (p - .2) / .73);
  // 縦長の画面: 左のアオダモ、右のモミジ、真ん中のテラスの順に、育つ所へ目を向ける
  const ME = [[.32, 0], [.56, -.15], [.64, -.15], [.79, .11], [.82, .11], [.95, 0]], yoko = g => { let v = 0; for (let i = 1; i < ME.length; i++) { const [a, b] = ME[i - 1], [c, d] = ME[i]; if (g >= a) { const e = Math.min(1, (g - a) / (c - a)); v = b + (d - b) * e * e * (3 - 2 * e); } } return v; };
  const kaku = now => {
    const g = nobi(p), v = Math.min(ch, Math.max(ch * .45, innerHeight - cv.getBoundingClientRect().top)), A = cw / v, z = 1 - .055 * (1 - g); let w, h, x = .5, y = .5;
    if (A < 1.5) { h = z; w = z * A / 1.5; x = Math.min(1 - w / 2, Math.max(w / 2, .55 + yoko(g) * Math.min(1, 1.5 - A))); } else { w = z; h = z * 1.5 / A; }
    y = Math.min(1 - h / 2, Math.max(h / 2, y)); gl.uniform2f(uC, x, y - h / 2 + h * ch / v / 2); gl.uniform2f(uW, w, h * ch / v); gl.uniform1f(ug, g * 1.03); gl.uniform1f(ut, now / 1000 % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const n = p < .2 ? '工事の前へ戻る' : g < .012 ? '工事の前' : DAN.find(d => g < d[0])[1]; if (ima.textContent !== n) ima.textContent = n; me.style.transform = `scaleX(${g.toFixed(3)})`; fuda.classList.toggle('on', p > .015 && p < .985);
  };
  const mawasu = now => {
    if (!miru || document.hidden) { mae = 0; ugoki = false; return; }
    const dt = mae ? Math.min(80, now - mae) : 16; mae = now; const q = susumi(); p = p < 0 ? q : p + (q - p) * (1 - Math.exp(-dt / 130)); if (Math.abs(q - p) < .0004) p = q;
    if (cv.clientWidth !== cw || cv.clientHeight !== ch) haba();
    kaku(now); if (dt > 30) { if (++oso > 40 && bai > .55) { bai *= .8; oso = 0; haba(); kaku(now); } } else oso = Math.max(0, oso - .5);
    if (!ok) { ok = true; cv.classList.add('on'); }
    requestAnimationFrame(mawasu);
  };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); miru = false; tomeru(); });
  const hajime = () => { if (miru && !ugoki) { ugoki = true; requestAnimationFrame(mawasu); } };
  const s = document.createElement('script'); s.src = sec.dataset.e; s.onerror = tomeru;
  s.onload = () => Promise.all([['mae', 'M'], ['tsuchi', 'S'], ['ji', 'J'], ['ki', 'K'], ['zu', 'Z']].map(([n, u], i) => new Promise((y, x) => {
    const im = new Image(); im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 'ji' || n === 'ki'); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
      gl.uniform1i(L(u), i); y();
    }; im.onerror = x; im.src = NIWA_E[n];
  }))).then(() => { window.NIWA_E = null; new IntersectionObserver(([e]) => { miru = e.isIntersecting; hajime(); }, { rootMargin: '30% 0px' }).observe(sec);
    // 別のタブから戻ったら、画面内にある庭の描画を再開する。
    document.addEventListener('visibilitychange', hajime); }, tomeru);
  document.head.append(s);
})();
