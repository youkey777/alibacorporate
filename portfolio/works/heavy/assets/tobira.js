/* 工場の大きな戸。1画素ごとに視線を飛ばし、戸・枠・敷居・床・奥の写真のどれに当たるかを解く。
   床の日なたは「奥の高い窓からの光が戸の下端をくぐって届く範囲」、床の映り込みは同じ視線を床で折り返して求める。
   すべて進み p だけで決まるので、どこから見ても、戻っても同じ絵になる。 */
(() => {
  const butai = document.querySelector('[data-butai]');
  if (!butai) return;
  const naka = butai.querySelector('.naka'), cv = butai.querySelector('canvas'), ji = butai.querySelector('[data-ji]'), iri = butai.querySelector('.iri'), yuka = butai.querySelector('[data-yuka]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ATSU = .4, AKE = .82;
  /* 縦と横の写真ごとの決め事: 写真の縦横比・目の高さの行・真ん中に置く列・開口の半幅・始めの縮尺・始めと終わりの距離・始めの目線 */
  const KATA = {
    tate: { hi: 1024 / 1806, me: 938 / 1806, cx: .4766, d0: 5.5, e: 2.06, h0: 1.84, v0: .475, h: 2.84, v: .5, s1: 1806 / 1736, ue: 70 / 1736, kage: 70 / 1806, hw: 1.15, ko: 2.8, vx: .0625, sen: -.0284, meji: -.62 },
    yoko: { hi: 1672 / 941, me: .613, cx: .4922, d0: 5.5, e: 1.5, h0: 1.14, v0: .575, h: 2.39, v: .6, s1: 1.045, ue: .032, kage: 0, hw: 3.3, ko: 2, vx: 0, sen: 0, meji: -1.7 },
  };
  const TEN = [0, .25, .5, .75, 1];
  const TO = [0, .30, .72, 1, 1.1];                   /* 戸の上がり具合 */
  const CHIKA = [0, .11, .40, .84, 1];               /* 近づき具合 */
  const ME = [0, .22, .6, .9, 1];                    /* 目線の上がり具合 */
  /* 通る点をなめらかに結ぶ（行き過ぎない3次） */
  const suji = (Y) => {
    const n = Y.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (TEN[i + 1] - TEN[i]));
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] * .6 : i === n - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
    return (p) => {
      let i = 0; while (i < n - 2 && p > TEN[i + 1]) i++;
      const w = TEN[i + 1] - TEN[i], t = (p - TEN[i]) / w, a = t * t, b = a * t;
      return (2 * b - 3 * a + 1) * Y[i] + (b - 2 * a + t) * w * m[i] + (3 * a - 2 * b) * Y[i + 1] + (b - a) * w * m[i + 1];
    };
  };
  const fTo = suji(TO), fChika = suji(CHIKA), fMe = suji(ME);
  let W = 0, H = 0, k = null, bai = window.__g === undefined ? Math.min(devicePixelRatio || 1, 1.25) : devicePixelRatio || 1;
  const jotai = (p, yure) => {
    /* 写真は壁の内側の面に置く。こうすると写真の下端は必ず敷居の奥に、上端は必ず戸の裏に隠れる */
    const c = k.e / (1 - k.me), s1 = Math.max(k.s1, W / H / k.hi, W / H / 2 * c / k.hw * 1.01),   /* 最後は戸の枠が画面の外へ抜ける所まで進む */
       d1 = Math.min(k.d0 - .6, c / s1 - ATSU);
    /* 正方形に近い画面（開いた折りたたみスマホ）では、先輩と機械が両方入る所で止まる。戸は最後まで上がる */
    const pm = k.hw < 2 ? 1 : Math.min(1, Math.max(.5, .5 + (W / H - .95) / .4 * .5)), p2 = p * pm;
    const D = k.d0 + (d1 - k.d0) * fChika(p2), S = s1 * (d1 + ATSU) / (D + ATSU);
    const yo = Math.max(k.ue, 0), v1 = k.me * s1 - yo - (s1 - k.s1) * .5;
    /* 止まっている形（0%）は、先輩の頭から足まで見える高さ k.h・目線 k.v。進み50%までに、なめらかに元の動きへ合流する */
    const g = Math.min(1, p * 2), n = 1 - g * g * (3 - 2 * g);
    const h = Math.min(k.h0 + (5 - k.h0) * fTo(p) + (k.h - k.h0) * n + yure, k.e + (k.me - k.kage) * S * (D + .215));
    const q = Math.min(1, Math.max(0, (p - .06) / .16)), z = 1 - q * q * (3 - 2 * q);   /* 文字が抜けたら元の戸に戻す。25%では0 */
    return { D, h, z, v: k.v0 + (v1 - k.v0) * fMe(p2) + (k.v - k.v0) * n, S, s1, v1 };
  };
  const nozoki = () => {
    const f = butai.getBoundingClientRect(), y = f.height - H;
    return y > 0 ? Math.min(1, Math.max(0, -f.top / y)) : 0;
  };
  /* 文字は戸に書いてある。戸と一緒に上がり、抜ける */
  let j0 = null, kakure = null;
  const moji = (p, s) => {
    const o = Math.min(1, Math.max(0, (.105 - p) / .06)), nai = o <= 0;
    if (nai !== kakure) { kakure = nai; iri.style.visibility = nai ? 'hidden' : ''; }
    if (nai) return;
    const r = j0.D / s.D, ty = (s.v - j0.v * r - (s.h - j0.h) / s.D) * H - ji.offsetTop * (1 - r);
    iri.style.opacity = o; yuka.style.transform = `translate3d(0,${(p * H * .5).toFixed(1)}px,0)`;
    ji.style.transform = p === 0 && s.h === j0.h ? 'none' : `translate3d(${((W / 2 - ji.offsetLeft) * (1 - r)).toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${r.toFixed(4)})`;
  };

  const gl = !/[?&]nogl/.test(location.search) && cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  let U = null, tate = null, eReady = 0;
  const VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FS = `#version 300 es
precision highp float;
uniform vec2 R; uniform float D,v,h,S; uniform vec4 K; uniform vec4 L; uniform float M,E,Z; uniform sampler2D A,B; out vec4 o;
const float T=5.,ATSU=.4,OKU=.14,PI=3.14159;
float sq(float x){return x*x;}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*ns(p)+.27*ns(p*2.3+7.)+.15*ns(p*5.1+3.)+.08*ns(p*11.+1.);}
vec3 oku(vec2 q,float l){return textureLod(A,vec2(K.z+q.x/(S*K.x),K.y-q.y/S),l).rgb;}
float st(float a,float w,float x){return smoothstep(a-w,a+w,x);}
vec3 to(float X,float Y,float mip,float akari){
  X=clamp(X,-K.w,K.w);Y=min(Y,T);float s=max(Y-h,0.); vec3 c;
  float n=clamp((s-.17)/.115,0.,60.),f=fract(n),ny=(f-.45);
  /* 文字のある高さでは、横板の明暗を弱めて面を静かにする。下端へ向かって元の厚みに戻る */
  vec2 uv=vec2(X*.815+.5,1.-n/L.x);float sz=Z*.62*smoothstep(.08,.55,s);
  vec3 t=mix(textureLod(B,uv,mip).rgb,textureLod(B,uv,8.).rgb,sz);ny*=1.-sz;
  float kage=1.-.75*exp(-(T-Y)*2.6), haji=1.-.55*exp(-(K.w-abs(X))*7.);
  vec3 sora=vec3(.60,.72,.92)*(.62+.52*ny+.10*(Y-1.)*.4);
  vec3 hane=vec3(1.,.965,.90)*akari*(.55-1.15*ny)*exp(-s*1.25);
  c=t*(sora*kage+hane*1.5)*haji;
  c*=mix(1.,.93+.14*fb(vec2(X*1.3,Y*.35)),1.);
  if(s<.17){
    float g=s/.17; vec3 bar=vec3(.105,.130,.160)*(sora*.8+hane*1.1);
    bar*=1.+.7*exp(-sq((g-.86)*14.)); bar*=1.-.55*exp(-sq((g-.98)*20.));
    bar=mix(bar,vec3(.012,.014,.017)+hane*.03,1.-st(.26,.03,g));
    c=bar*haji;
  }
  return c;
}
void main(){
  float px=1./R.y;
  vec2 q=vec2((gl_FragCoord.x-.5*R.x)*px,gl_FragCoord.y*px-(1.-v));
  float hw=K.w,X=q.x*D,Y=E+q.y*D,ax=abs(q.x),w=px*.75;
  float ake=min(h,T),akari=clamp(ake/3.2,0.,1.);
  vec3 c=oku(q,0.);
  /* 壁の厚み（横の内側）と、くぐり口の上 */
  float zJ=hw/max(ax,1e-4)-D;
  float mJ=st(hw/(D+ATSU),w,ax);
  if(mJ>0.){float yJ=E+q.y*(D+zJ);vec3 j=vec3(.30,.33,.35)*(.35+.85*smoothstep(0.,ATSU,zJ))*(.75+.25*fb(vec2(zJ*9.,yJ*3.)));j*=.55+.45*smoothstep(0.,.5,yJ);j*=yJ>h?.25:1.;c=mix(c,j,mJ);}
  /* 戸: 裏と下の厚み → 表 */
  float Dd=D+OKU,eM=(h-E)/(Dd+.07),eT=(h-E)/Dd;
  if(h<T+.9){
    float mU=st(min(eM,eT),w,q.y);
    float mF=st(eT,w,q.y);
    vec3 ura=vec3(.018,.021,.025)+vec3(.30,.31,.31)*akari*.35*smoothstep(eT,eM,q.y+1e-5);
    c=mix(c,ura,mU);
    if(mF>0.)c=mix(c,to(q.x*Dd,E+q.y*Dd,log2(max(1.,Dd*px*835.)),akari),mF);
  }
  /* 横の溝レール・外の壁・上の箱 */
  float aX=abs(X);
  if(aX>hw-.02&&Y>-.1){
    float r=(aX-hw)/.17;
    vec3 ra=vec3(.17,.20,.235)*(.55+.55*smoothstep(0.,.16,r)-.35*smoothstep(.80,1.,r));
    ra*=1.+.55*exp(-sq((r-.2)*16.));
    ra+=vec3(1.,.96,.9)*akari*.05*exp(-max(r,0.)*5.)*step(Y,h);
    float rib=fract(aX/.24),re=smoothstep(.0,.16,rib)-smoothstep(.52,.68,rib);
    vec3 ka=vec3(.105,.130,.160)*(.70+.42*re)*(.82+.30*fb(vec2(X*1.1,Y*.5)))*(.8+.09*Y);
    float ko=st(1.05,.012,Y);
    vec3 con=vec3(.150,.165,.180)*(.72+.5*fb(vec2(X*2.,Y*2.)))*(.65+.35*smoothstep(0.,.35,Y));
    ka=mix(con,ka*(1.-.5*exp(-max(Y-1.05,0.)*18.)),ko);
    ka*=1.-.55*exp(-max(aX-hw-.17,0.)*9.);
    c=mix(c,mix(ra,ka,st(1.,.02,r)),st(hw,D*w,aX));
  }
  if(Y>T-.05){
    float b=(Y-T)/.75;vec3 ha=vec3(.115,.140,.170)*(.55+.75*smoothstep(0.,1.,b))*(.9+.2*fb(vec2(X*.8,Y*3.)));
    ha*=1.+.9*exp(-sq((b-.97)*30.));ha*=smoothstep(-.02,.10,b)*.7+.3;
    vec3 ue=vec3(.085,.105,.130)*(.85+.3*fb(vec2(X,Y)));
    c=mix(c,mix(ha,ue,st(1.,.01,b)),st(T,D*w,Y));
  }
  /* 敷居と、手前の床 */
  float yS=-E/(D+ATSU);
  if(q.y<yS+.01){
    float t=E/max(-q.y,1e-4),d=D-t,x=q.x*t;          /* d: 戸から手前へ */
    float a=fb(vec2(x,d)*1.7),b=fb(vec2(x*7.,d*7.)+20.);
    vec3 al=vec3(.215,.225,.235)*(.66+.42*a+.16*b+.20*hs(floor(vec2(x,d)*240.))*exp(-t*.18));
    al*=1.-.5*(1.-smoothstep(.0,.014+t*px*1.5,abs(d-1.45)))-.4*(1.-smoothstep(.0,.012+t*px*1.5,abs(x-L.w)));
    float dd=max(d,0.);
    /* 日なた: 光をさかのぼって戸口の高さと幅を通るか */
    float pw=.02+.11*dd,yc=dd*L.y,xc=x+dd*.16;
    float hi=st(yc,pw,ake)*st(-hw,pw,xc)*(1.-st(hw,pw,xc));
    /* 戸口全体からの柔らかい明かり */
    float so=max(abs(x)-hw,0.);
    float ya=ake/(ake+dd*1.15+.25)/(1.+so*so*2.2+dd*dd*.10);
    /* 映り込み */
    vec2 m=vec2(q.x,-q.y);float yr=-q.y*D-E,ru=.02+.085*dd,cs=-q.y/length(vec3(q,1.));
    float mi=(1.-st(ake,ru+.04,yr))*(1.-st(hw,ru,abs(q.x*D)));
    float lo=clamp(log2(1.+dd*26.),1.2,6.);
    float yo=(b-.5)*.012*min(dd,1.);
    vec3 re=vec3(0.);for(int i=0;i<5;i++){float u=float(i)-2.;re+=oku(m+vec2(yo,u*.012*min(dd*1.4,2.4)),lo);}re*=.2;re=mix(re,vec3(dot(re,vec3(.21,.72,.07))),.72);
    float fr=.16+.70*pow(1.-cs,3.);fr*=.80+.30*a;
    vec3 f=al*(vec3(.50,.62,.82)*.13+vec3(1.,.975,.93)*(hi*(1.95-.30*dd)+ya*.42));
    f=mix(f,re*1.02,fr*mi)+vec3(.03,.04,.055)*fr*(1.-mi);
    /* 朱の線の続き */
    float li=1.-smoothstep(.0045,.0065+t*px*.8,abs(q.x-(L.z*S*K.x-M*q.y))*t);
    f=mix(f,vec3(.36,.045,.03)*(.14+hi*1.2+ya*.4),li*.8*(.6+.4*b));
    /* 敷居の鉄板 */
    if(d<.0){float g=-d/ATSU;f=vec3(.30,.315,.32)*(.45+.65*akari)*(.72+.35*b)*(1.-.75*exp(-sq((g-.36)*22.)));f=mix(f,vec3(dot(re,vec3(.33))),.12);f=mix(f,vec3(.21,.225,.235)*.4,step(hw,abs(x)));}
    c=mix(c,f,1.-st(yS,w,q.y));
  }
  /* 明るい戸口のにじみ */
  vec2 g0=vec2(hw/D,(min(ake,T)-E)/D),gd=vec2(max(ax-g0.x,0.),max(max(q.y-g0.y,yS-q.y),0.));
    c+=vec3(.95,.98,1.)*.055*akari*exp(-length(gd)*11.)*step(1e-4,length(gd));
  c=max(c,0.);
  c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
  c+=(hs(gl_FragCoord.xy)-.5)/255.;
  o=vec4(c,1.);
}`;
  const jika = (src) => location.protocol !== 'file:' ? Promise.resolve(src) : new Promise((ok, ng) => {   /* 手元で直接開いた時だけ */
    const c = document.createElement('script'); c.src = src.replace('.webp', '.js'); c.onerror = ng;
    c.onload = () => ok(window.__e[src.replace(/^.*\/|\.webp$/g, '')]); document.head.append(c);
  });
  const yomu = (src) => jika(src).then((u) => { const i = new Image(); i.src = u; return i.decode().then(() => i); });
  const hari = (n, im, kuri) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
    const wr = kuri ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, kuri ? gl.REPEAT : wr);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  };
  const kumi = () => {
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x);
      if (/[?&]miru/.test(location.search) && !gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
    }
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw 0;
    gl.useProgram(pr); U = {};
    for (const n of ['R', 'D', 'v', 'h', 'S', 'K', 'L', 'M', 'E', 'Z', 'A', 'B']) U[n] = gl.getUniformLocation(pr, n);
    gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
  };
  /* 軽い版（計算の絵が使えない機種）: 写真と戸の2枚を動かすだけ */
  let sha, tob, kage;
  const karui = () => {
    if (!sha) { sha = new Image(); sha.alt = ''; sha.className = 'sha'; tob = document.createElement('div'); tob.className = 'tob'; kage = document.createElement('div'); kage.className = 'kage'; cv.replaceWith(sha, kage, tob); }
    sha.src = k.src; sha.style.cssText = `height:${H}px;width:${H * k.hi}px;left:${W / 2 - k.cx * H * k.hi}px;transform-origin:${k.cx * 100}% 0`;
    naka.classList.add('karui'); eReady = 2; oku();
  };

  let ima = 0, t0 = 0, yB = 0, ugoki = 0, mae = 0, osoi = 0, mieru = true, saku = '';
  const kaku = (p, yure) => {
    const s = jotai(p, yure); moji(p, s);
    if (eReady === 1) {
      const n = [s.D, s.v, s.h, s.S, s.z, cv.width, tate].join(); if (n === saku) return; saku = n;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.D, s.D); gl.uniform1f(U.v, s.v); gl.uniform1f(U.h, s.h); gl.uniform1f(U.S, s.S);
      gl.uniform4f(U.K, k.hi, k.me, k.cx, k.hw); gl.uniform4f(U.L, 14, k.ko, k.vx, k.meji); gl.uniform1f(U.M, k.sen); gl.uniform1f(U.E, k.e); gl.uniform1f(U.Z, s.z);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!cv.classList.contains('deru')) cv.classList.add('deru');
    } else if (eReady === 2 && sha) {
      const e = { S: s.s1, v: s.v1 }, d = Math.min(1, fTo(p) * 1.02);
      sha.style.transform = `translate3d(0,${((e.v - k.me * e.S) * H).toFixed(1)}px,0) scale(${e.S.toFixed(4)})`;
      tob.style.transform = `translate3d(0,${(((j0.v + (k.e - j0.h) / j0.D) * (1 - d) - yure / j0.D - 1 - .04 * d) * H).toFixed(1)}px,0)`;
      tob.style.setProperty('--z', jotai(p, 0).z.toFixed(3)); kage.style.opacity = Math.max(0, 1 - p * 2.6).toFixed(3); kage.style.transform = `translate3d(0,${(p * 60).toFixed(1)}%,0)`;
    }
  };
  const oku = () => { if (!ugoki && mieru) { ugoki = 1; mae = 0; requestAnimationFrame(koma); } };
  const koma = (t) => {
    ugoki = 0; if (!k || !mieru) return;
    const dt = mae ? t - mae : 16; mae = t;
    const m = nozoki(), sa = m - ima;
    ima = Math.abs(sa) < .0004 || Math.abs(sa) > .3 ? m : ima + sa * (1 - Math.exp(-dt / 38));
    /* 開いた時、戸がひとりでに上がる（下から15%ほど → 止まる形。約2.5秒）。途中で送ったら、送った分だけ早く合流する */
    if (!t0 && eReady) t0 = t;
    const g = window.__g ?? (t0 ? Math.min(1, Math.max(0, (t - t0 - 150) / 2500)) : 0), mi = g * g * g * (g * (g * 6 - 15) + 10);
    yB = (AKE - k.h) * (1 - mi) * Math.max(0, 1 - ima / .12);
    kaku(ima, yB);
    if (dt > 33 && dt < 200) { if (++osoi > 12 && bai > 1) { osoi = 0; bai = 1; hakaru(); } } else if (osoi > 0) osoi -= .25;
    if (ima !== m || (eReady && g < 1 && ima < .12)) { ugoki = 1; requestAnimationFrame(koma); }
  };
  let ban = 0;
  const eranda = async () => {
    const n = ++ban, src = k.src;
    try {
      const [a, b] = await Promise.all([yomu(src), yomu(cv.dataset.to)]);
      if (n !== ban) return;
      if (!U) { kumi(); hari(1, b, 1); }
      hari(0, a, 0); saku = ''; eReady = 1; oku();
    } catch (e) { karui(); }
  };
  const hakaru = () => {
    const w = naka.clientWidth, hh = naka.clientHeight; if (!w || !hh) return;
    const t = w / hh < .9; W = w; H = hh;
    k = KATA[t ? 'tate' : 'yoko'];
    j0 = jotai(0, 0);
    cv.width = Math.round(W * bai * (W * H > 1.4e6 ? Math.sqrt(1.4e6 / (W * H)) : 1)); cv.height = Math.round(cv.width * H / W); saku = '';
    if (t !== tate) { tate = t; k.src = cv.dataset[t ? 'tate' : 'yoko']; if (gl && eReady !== 2) eranda(); else karui(); } else if (eReady === 2) karui();
    ima = nozoki(); if (!t0 && window.__g === undefined) yB = (AKE - k.h) * Math.max(0, 1 - ima / .12); if (eReady) kaku(ima, yB); else moji(ima, jotai(ima, yB));
    oku();
  };
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); U = null; cv.classList.remove('deru'); karui(); });
  addEventListener('scroll', oku, { passive: true });
  new ResizeObserver(hakaru).observe(naka);
  new IntersectionObserver((e) => { mieru = e[0].isIntersecting; oku(); }).observe(butai);
  document.addEventListener('visibilitychange', () => { mieru = !document.hidden && butai.getBoundingClientRect().bottom > 0; oku(); });
})();
