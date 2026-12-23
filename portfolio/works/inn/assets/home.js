(()=>{var c0=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
uniform vec3 uO, uU, uV, uCam;
uniform vec4 uLens;   // 横の焦点, 縦の焦点, 左右の向き, 上下の向き
out vec3 vW;
out vec2 vP;
out float vZ;
uniform vec2 uShift;
vec4 see(vec3 w){
  vec3 q = w - uCam;
  float c = cos(uLens.z), s = sin(uLens.z);
  q = vec3(q.x*c - q.z*s, q.y, q.x*s + q.z*c);
  float d = cos(uLens.w), e = sin(uLens.w);
  q = vec3(q.x, q.y*d - q.z*e, q.y*e + q.z*d);
  return vec4(q.x*uLens.x + uShift.x*2.0*q.z, q.y*uLens.y + uShift.y*2.0*q.z, q.z - 0.1, q.z);
}
void main(){
  vW = uO + aP.x*uU + aP.y*uV;
  vP = aP;
  gl_Position = see(vW);
  vZ = gl_Position.w;
}`,t0=`
uniform vec2 uRes;
uniform float uTime;
float rnd(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0 - 2.0*f);
  return mix(mix(rnd(i), rnd(i + vec2(1,0)), f.x), mix(rnd(i + vec2(0,1)), rnd(i + vec2(1,1)), f.x), f.y);
}
vec3 tone(vec3 c, vec3 gain){
  c = c*c*gain;
  vec3 over = max(c - 0.55, 0.0);
  c = min(c, 0.55) + over/(1.0 + over*1.4);
  c = sqrt(c);
  vec2 q = gl_FragCoord.xy/uRes - 0.5;
  c *= 1.0 - dot(q, q)*0.45;
  return c + (rnd(gl_FragCoord.xy + fract(uTime)*61.0) - 0.5)*0.022;
}`,_0=`#version 300 es
precision highp float;
in vec3 vW;
in vec2 vP;
in float vZ;
out vec4 o;
uniform sampler2D uTex, uTex2;
uniform vec4 uShot;    // 写真の消失点 u,v と 焦点 横,縦
uniform vec3 uFrom;    // 写真を撮った位置
uniform vec4 uCrop;    // 写真の使う範囲
uniform vec2 uEdge;    // 折り返す位置（0なら点ごとに決める）と、折り返す幅
uniform vec4 uHole;    // 開口の 左,下,右,上（無いときは幅0）
uniform vec4 uMode;    // x: 0=面 1=平らに貼る 2=枠の厚み  y: 奥の壁の位置  z: 水の揺れ  w: 2枚目の混ぜ
uniform vec3 uGain;
uniform vec4 uFocus;   // ピントの距離, ぼけの強さ, 透け, 端のやわらかさ
uniform vec4 uLamp;    // 灯りの 横,縦,広がり,強さ
${t0}
vec2 shot(vec3 w){
  vec3 q = w - uFrom;
  if (uMode.x > 1.5) { q.z = uMode.y - uFrom.z; q.x += 0.035*sign(q.x); q.y += 0.02*sign(q.y); }
  // 写っていない手前は、写っている端で折り返して続きにする
  float ex = q.x < 0.0 ? -q.x*uShot.z/(uShot.x - uCrop.x) : q.x*uShot.z/(uCrop.z - uShot.x);
  float ey = q.y > 0.0 ? q.y*uShot.w/(uShot.y - uCrop.y) : -q.y*uShot.w/(uCrop.w - uShot.y);
  float e = uEdge.x > 0.0 ? uEdge.x : max(ex, ey)*1.012;
  if (q.z < e && uCrop.x > -0.5) {
    float r = mod(e - q.z, uEdge.y*2.0);
    q.z = e + min(r, uEdge.y*2.0 - r);
  }
  return vec2(uShot.x + uShot.z*q.x/q.z, uShot.y - uShot.w*q.y/q.z);
}
void main(){
  vec2 uv = uMode.x > 0.5 && uMode.x < 1.5 ? vec2(vP.x, 1.0 - vP.y) : shot(vW);
  float coc = uFocus.y*max(1.0/max(vZ, 0.05) - 1.0/uFocus.x, 0.0) + uFocus.y*0.12*max(1.0/uFocus.x - 1.0/vZ, 0.0);
  coc = min(coc, uFocus.y*2.2);
  if (uMode.z > 0.0) {
    float k = uMode.z;
    vec2 g = vec2(vW.x*1.3, vW.z*0.7);
    float a = vn(g*2.2 + uTime*vec2(0.10, 0.35)) + 0.5*vn(g*5.0 - uTime*vec2(0.22, 0.5));
    float b = vn(g*2.2 + 9.0 - uTime*vec2(0.12, 0.30)) + 0.5*vn(g*5.0 + 4.0 + uTime*vec2(0.3, 0.42));
    float near = clamp(2.0/vZ, 0.15, 1.0);
    uv += (vec2(a, b) - 0.75)*k*near;
    // 雨の輪
    for (int i = 0; i < 3; i++) {
      vec2 c = g*1.6 + float(i)*7.3;
      vec2 id = floor(c);
      float r = rnd(id + float(i)*3.1);
      float t = fract(uTime*0.45 + r*7.0);
      vec2 q = fract(c) - 0.5 - (vec2(rnd(id + 1.7), rnd(id + 5.2)) - 0.5)*0.5;
      float w = length(q) - t*0.42;
      float ring = exp(-w*w*1800.0)*(1.0 - t)*step(0.35, r);
      uv += normalize(q + 1e-4)*ring*k*1.4*near;
    }
  }
  // 庭の写真より上は、いちばん上の色をぼかして空へ続ける
  float haze = 0.0;
  if (uCrop.x < -0.5 && uv.y < 0.10) { haze = min((0.10 - uv.y)*6.0, 1.0); haze *= haze; uv.y = max(uv.y, 0.03); }
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  float lim = 0.02;
  dx *= min(1.0, lim/max(length(dx), 1e-6));
  dy *= min(1.0, lim/max(length(dy), 1e-6));
  vec3 c = vec3(0.0);
  vec4 t = vec4(0.0);
  if (haze > 0.0) {
    dx = vec2(1.0/1536.0, 0.0)*(1.0 + haze*90.0);
    dy = dx.yx;
    coc = max(coc, haze*2.0);
  }
  if (coc < 0.8) {
    t = textureGrad(uTex, uv, dx, dy);
    if (uMode.w > 0.002) t = mix(t, textureGrad(uTex2, uv, dx, dy), uMode.w);
  } else {
    float s = max(1.0, coc*0.55), n = 0.0;
    float a0 = rnd(gl_FragCoord.xy)*6.283;
    for (int i = 0; i < 12; i++) {
      float a = a0 + float(i)*2.39996, r = sqrt((float(i) + 0.5)/12.0)*coc;
      vec2 u = uv + dx*cos(a)*r + dy*sin(a)*r;
      vec4 h = textureGrad(uTex, u, dx*s, dy*s);
      if (uMode.w > 0.002) h = mix(h, textureGrad(uTex2, u, dx*s, dy*s), uMode.w);
      t += h;
    }
    t /= 12.0;
  }
  float al = 1.0;
  if (uHole.z > uHole.x) {
    vec2 m = 0.5*(uHole.xy + uHole.zw), h = 0.5*(uHole.zw - uHole.xy);
    vec2 q = abs(vW.xy - m) - h;
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float w = fwidth(vW.x)*max(0.8, coc);
    al = smoothstep(-w, w, sd);
  }
  if (uFocus.w > 0.0) {
    // 枠の外側もぼかす（障子や軒のふち）
    vec2 q = min(vP, 1.0 - vP)/max(fwidth(vP), 1e-5);
    float w = max(0.8, coc)*uFocus.w;
    al *= smoothstep(-0.2, w, q.x)*smoothstep(-0.2, w, q.y);
  }
  vec3 g = uGain;
  if (uLamp.w > 0.0) {
    float d = length((vW.xy - uLamp.xy)/uLamp.z);
    g *= 1.0 + uLamp.w*exp(-d*d);
  }
  al *= uFocus.z;
  if (al < 0.003) discard;
  o = vec4(tone(t.rgb, g)*al, al);
}`,R0=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
uniform vec3 uCam;
uniform vec4 uLens;
uniform vec4 uBar;     // 左端, 竿の高さ, 奥行きの位置, 丈
uniform vec4 uStrip;   // 何枚目か, 1枚の幅, めくれ, 時間
out vec2 vP;
out vec2 vC;
out vec3 vN;
out float vZ;
out float vF;
uniform vec2 uShift;
vec4 see(vec3 w){
  vec3 q = w - uCam;
  float c = cos(uLens.z), s = sin(uLens.z);
  q = vec3(q.x*c - q.z*s, q.y, q.x*s + q.z*c);
  float d = cos(uLens.w), e = sin(uLens.w);
  q = vec3(q.x, q.y*d - q.z*e, q.y*e + q.z*d);
  return vec4(q.x*uLens.x + uShift.x*2.0*q.z, q.y*uLens.y + uShift.y*2.0*q.z, q.z - 0.1, q.z);
}
vec3 at(vec2 p){
  float n = uStrip.x, lift = uStrip.z, t = uStrip.w;
  float y = 0.0, z = 0.0, L = uBar.w/16.0;
  for (int i = 0; i < 16; i++) {
    float v = (float(i) + 0.5)/16.0;
    float part = clamp(p.y*16.0 - float(i), 0.0, 1.0);
    if (part <= 0.0) break;
    float a = lift*(0.35 + 1.75*v*v) + (0.05 + 0.10*lift)*sin(t*1.5 + n*1.7 - v*3.6)*v;
    y -= cos(a)*L*part;
    z += sin(a)*L*part;
  }
  // 布のひだ。上は竿に沿い、下ほど深く、1枚ごとに違う
  float k = 0.22 + 0.78*smoothstep(0.0, 0.8, p.y);
  float w = p.x*6.283;
  float fold = (sin(w*1.0 + n*2.3 + p.y*0.9 + t*0.40)*0.044 + sin(w*2.1 + n*4.1 - p.y*1.7 - t*0.27)*0.024)*k;
  float slip = (n - 2.0)*0.035*lift*p.y + sin(t*0.7 + n*1.9)*0.006*p.y;
  float half_ = mix(0.502, 0.482 - 0.012*sin(n*3.0), p.y);
  return vec3(uBar.x + (n + 0.5 + (p.x - 0.5)*2.0*half_)*uStrip.y + slip, uBar.y + y, uBar.z + z + fold + (mod(n, 2.0) - 0.5)*0.012);
}
void main(){
  vec3 a = at(aP), b = at(aP + vec2(0.03, 0.0)), c = at(aP + vec2(0.0, 0.07));
  vN = normalize(cross(b - a, c - a));
  vP = aP;
  vC = vec2((uStrip.x + aP.x)/5.0, aP.y);
  float w = aP.x*6.283, n = uStrip.x, t = uStrip.w;
  // ひだの谷は暗く、山は明るく
  vF = -(sin(w + n*2.3 + aP.y*0.9 + t*0.40)*0.65 + sin(w*2.1 + n*4.1 - aP.y*1.7 - t*0.27)*0.35)*(0.25 + 0.75*smoothstep(0.0, 0.8, aP.y));
  gl_Position = see(a);
  vZ = gl_Position.w;
}`,k0=`#version 300 es
precision highp float;
in vec2 vP;
in vec2 vC;
in vec3 vN;
in float vZ;
in float vF;
out vec4 o;
uniform vec4 uCloth;   // 幅, 丈, 明るさ, 後ろの灯り
uniform vec4 uFocus;
${t0}
float box(vec2 p, float r, float w){ vec2 q = abs(p) - r; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); return abs(d) - w; }
void main(){
  vec2 m = vec2(vC.x*uCloth.x, vC.y*uCloth.y);
  float coc = min(uFocus.y*max(1.0/max(vZ, 0.05) - 1.0/uFocus.x, 0.0), uFocus.y*2.0);
  float px = fwidth(m.x)*max(0.8, coc);
  float th = mix(0.5, vn(m*vec2(620.0, 22.0))*0.5 + vn(m*vec2(26.0, 660.0))*0.5, 0.6*(1.0 - smoothstep(2.0, 12.0, coc)));
  float slub = vn(m*vec2(5.0, 90.0))*0.6 + vn(m*vec2(70.0, 4.0))*0.4;
  // 柿渋と弁柄で染めた麻。厚みのむらを残す
  vec3 dye = mix(vec3(0.235, 0.028, 0.012), vec3(0.360, 0.056, 0.020), slub);
  dye *= 0.72 + 0.50*th;
  // 入れ子の印を白く染め抜く
  vec2 q = m - vec2(uCloth.x*0.5, uCloth.y*0.50);
  float d = min(min(box(q, 0.300, 0.0125), box(q, 0.190, 0.0125)), box(q, 0.080, 0.0125));
  float ink = (1.0 - smoothstep(-px, px, d))*(0.80 + 0.2*th);
  dye = mix(dye, vec3(0.62, 0.55, 0.44)*(0.80 + 0.3*th), ink);
  vec3 n = normalize(vN);
  if (n.z > 0.0) n = -n;
  float key = max(dot(n, normalize(vec3(0.75, 0.25, -0.62))), 0.0);
  float front = 0.10 + 1.05*key*key;
  // 奥の灯りが布を透かす。左の行灯に近い所と、布の薄い所ほど明るい
  vec2 g = vec2(q.x + 0.55, q.y - 0.42);
  float back = uCloth.w*(0.22 + 1.5*exp(-dot(g, g)*2.4))*(0.55 + 0.75*th);
  float ridge = 0.45 + 0.75*smoothstep(0.55, 1.0, -n.z);
  vec3 c = dye*(front*vec3(1.0, 0.95, 0.88) + back*ridge*vec3(3.2, 1.9, 0.9));
  float hem = smoothstep(0.0, 0.006, abs(vP.y - 0.965) - 0.004);
  c *= 0.70 + 0.30*hem;
  c *= 0.94 + 0.44*vF;
  // 竿に近い所は軒の影
  c *= 0.45 + 0.55*smoothstep(0.0, 0.22, vP.y);
  vec2 e = min(vP, 1.0 - vP)/max(fwidth(vP), 1e-5);
  float w = max(1.0, coc*1.1);
  float al = smoothstep(0.0, w, e.x)*smoothstep(0.0, w, e.y);
  al *= uFocus.z;
  if (al < 0.003) discard;
  o = vec4(tone(sqrt(c), vec3(uCloth.z))*al, al);
}`,C0=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
layout(location=1) in vec4 aS;
uniform vec3 uCam, uLo, uHi;
uniform vec4 uLens;
uniform vec4 uRain;   // 時間, 筋の長さ, 太さ, 濃さ
uniform vec2 uRes;
out vec2 vP;
out float vA;
uniform vec2 uShift;
vec4 see(vec3 w){
  vec3 q = w - uCam;
  float c = cos(uLens.z), s = sin(uLens.z);
  q = vec3(q.x*c - q.z*s, q.y, q.x*s + q.z*c);
  float d = cos(uLens.w), e = sin(uLens.w);
  q = vec3(q.x, q.y*d - q.z*e, q.y*e + q.z*d);
  return vec4(q.x*uLens.x + uShift.x*2.0*q.z, q.y*uLens.y + uShift.y*2.0*q.z, q.z - 0.1, q.z);
}
void main(){
  vec3 s = uHi - uLo;
  float sp = 5.2 + aS.w*2.2;
  float y = uHi.y - mod(aS.y*s.y + uRain.x*sp, s.y);
  vec3 a = vec3(uLo.x + aS.x*s.x, y, uLo.z + aS.z*s.z);
  vec4 p = see(a), q = see(a + vec3(0.012, uRain.y, 0.0));
  float px = max(1.15, uRain.z*uLens.x*uRes.x*0.5/max(p.w, 0.2));
  vec4 r = mix(p, q, aP.y);
  r.x += (aP.x - 0.5)*px*2.0/uRes.x*r.w;
  gl_Position = p.w < 0.35 ? vec4(2.0, 2.0, 2.0, 1.0) : r;
  vP = aP;
  vA = uRain.w*(0.45 + 0.55*aS.w)*clamp((p.w - 0.35)*0.8, 0.0, 1.0)/(1.0 + max(0.0, px - 1.2)*0.35);
}`,W0=`#version 300 es
precision highp float;
in vec2 vP;
in float vA;
out vec4 o;
uniform vec3 uTint;
void main(){
  float a = vA*smoothstep(0.0, 0.35, vP.y)*(1.0 - smoothstep(0.7, 1.0, vP.y))*(1.0 - abs(vP.x*2.0 - 1.0)*0.5);
  o = vec4(uTint*a, a*0.55);
}`,H0=`#version 300 es
precision highp float;
in vec3 vW;
in vec2 vP;
in float vZ;
out vec4 o;
uniform vec4 uMist;   // 時間, 濃さ, 細かさ, 上がる速さ
uniform vec3 uTint;
${t0}
void main(){
  vec2 p = vec2(vW.x, vW.y)*uMist.z;
  float t = uMist.x;
  p.y -= t*uMist.w;
  float w = vn(p*0.7 + t*0.05);
  float n = vn(p + w*1.6)*0.55 + vn(p*2.1 + w*2.2 - t*0.07)*0.3 + vn(p*4.3 + 3.0)*0.15;
  vec2 e = smoothstep(vec2(0.0), vec2(0.28, 0.30), vP)*smoothstep(vec2(0.0), vec2(0.28, 0.55), 1.0 - vP);
  float a = smoothstep(0.42, 0.86, n)*e.x*e.y*uMist.y*clamp((vZ - 0.25)*1.2, 0.0, 1.0);
  o = vec4(uTint*a, a);
}`,I0=`#version 300 es
precision highp float;
in vec3 vW;
in vec2 vP;
in float vZ;
out vec4 o;
uniform vec3 uCam;
uniform sampler2D uTex, uTex2, uWall;
uniform vec4 uShot;   // 庭の写真
uniform vec3 uFrom;
uniform vec4 uShotW;  // 湯の写真
uniform vec3 uFromW;
uniform vec4 uHole;
uniform vec4 uBox;    // 湯の部屋の 左,右,天井,奥の壁
uniform vec4 uSea;    // 庭の奥の位置, 夜の混ぜ, 部屋の中か, 波の強さ
uniform vec3 uGain, uGainW, uDeep;
uniform vec2 uCalm;   // 雨の輪の強さ, 端のやわらかさ
${t0}
vec2 at(vec3 w, vec4 s, vec3 f){
  vec3 q = w - f;
  return vec2(s.x + s.z*q.x/q.z, s.y - s.w*q.y/q.z);
}
vec2 wave(vec2 p){
  float t = uTime;
  vec2 a = vec2(vn(p*1.7 + vec2(t*0.22, t*0.31)), vn(p*1.7 + vec2(7.0 - t*0.19, t*0.27)));
  vec2 b = vec2(vn(p*5.1 - vec2(t*0.5, t*0.42)), vn(p*5.1 + vec2(3.0 + t*0.46, -t*0.5)));
  vec2 g = (a - 0.5)*0.65 + (b - 0.5)*0.35;
  for (int i = 0; i < 3; i++) {
    vec2 c = p*1.35 + float(i)*7.3;
    vec2 id = floor(c);
    float r = rnd(id + float(i)*3.1);
    float k = fract(t*0.42 + r*7.0);
    vec2 q = fract(c) - 0.5 - (vec2(rnd(id + 1.7), rnd(id + 5.2)) - 0.5)*0.4;
    float w = length(q) - k*0.40;
    g += normalize(q + 1e-4)*sin(w*70.0)*exp(-w*w*700.0)*(1.0 - k)*(1.0 - k)*step(0.4, r)*uCalm.x;
  }
  return g;
}
void main(){
  vec3 v = normalize(vW - uCam);
  vec2 g = wave(vW.xz)*uSea.w*min(1.0, 2.6/vZ + 0.12);
  float cosv = max(-v.y, 0.02);
  vec3 sum = vec3(0.0);
  float jit = rnd(gl_FragCoord.xy + fract(uTime*0.37)*17.0);
  for (int i = 0; i < 5; i++) {
    // 縦に少しずつずらして、映った灯りを長く引く
    float k = ((float(i) + jit)/5.0 - 0.5);
    vec3 r = vec3(v.x + g.x*0.45, max(-v.y + g.y + k*uSea.w*0.9, 0.008), v.z);
    bool in_ = uSea.z > 0.5;
    vec3 col;
    bool gardenHit = true;
    if (in_) {
      float tz = (uBox.w - vW.z)/max(r.z, 0.02);
      float tx = r.x > 0.0 ? (uBox.y - vW.x)/r.x : (uBox.x - vW.x)/min(r.x, -1e-4);
      float ty = (uBox.z - vW.y)/r.y;
      float t = min(tz, min(tx, ty));
      vec3 h = vW + r*t;
      vec2 e = smoothstep(vec2(-0.03), vec2(0.03), h.xy - uHole.xy)*smoothstep(vec2(-0.03), vec2(0.03), uHole.zw - h.xy);
      float inside = t == tz ? e.x*e.y : 0.0;
      if (inside < 0.5) {
        gardenHit = false;
        vec3 q = h - uFromW;
        if (q.z < 2.4) h.z = uFromW.z + 4.8 - q.z;
        vec3 c = textureLod(uWall, at(h, uShotW, uFromW), 2.0).rgb;
        col = c*c*uGainW;
      }
    }
    if (gardenHit) {
      float t = (uSea.x - vW.z)/max(r.z, 0.02);
      vec3 h = vW + r*t;
      vec2 uv = at(h, uShot, uFrom);
      float lod = 1.0 + 4.0*uSea.w;
      vec3 c = mix(textureLod(uTex, uv, lod).rgb, textureLod(uTex2, uv, lod).rgb, uSea.y);
      col = c*c*uGain;
    }
    sum += col;
  }
  sum /= 5.0;
  float fr = 0.30 + 0.62*pow(1.0 - cosv, 2.6);
  vec3 c = sum*fr + uDeep*(1.0 - fr)*0.6;
  // 雨と波の細い光
  c += max(g.y, 0.0)*0.05*uGain*(1.0 - uSea.y*0.8);
  o = vec4(tone(sqrt(c), vec3(1.0)), 1.0);
}`;function p0(n,o,s){let e=n.createShader(o);if(n.shaderSource(e,s),n.compileShader(e),!n.getShaderParameter(e,n.COMPILE_STATUS))throw new Error(n.getShaderInfoLog(e));return e}function $(n,o,s){let e=n.createProgram();if(n.attachShader(e,p0(n,n.VERTEX_SHADER,o)),n.attachShader(e,p0(n,n.FRAGMENT_SHADER,s)),n.linkProgram(e),!n.getProgramParameter(e,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(e));let r={},u=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(let p=0;p<u;p++){let c=n.getActiveUniform(e,p);r[c.name]=n.getUniformLocation(e,c.name)}return{p:e,u:r}}function y0(n){let o=n.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!o)return null;let s={photo:$(o,c0,_0),cloth:$(o,R0,k0),rain:$(o,C0,W0),mist:$(o,c0,H0),water:$(o,c0,I0)},e=(m,x=o.ARRAY_BUFFER)=>{let S=o.createBuffer();return o.bindBuffer(x,S),o.bufferData(x,m,o.STATIC_DRAW),S},r=o.createVertexArray();o.bindVertexArray(r);let u=e(new Float32Array([0,0,1,0,0,1,1,1]));o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);let p=10,c=40,_=[],L=[];for(let m=0;m<=c;m++)for(let x=0;x<=p;x++)_.push(x/p,m/c);for(let m=0;m<c;m++)for(let x=0;x<p;x++){let S=m*(p+1)+x;L.push(S,S+1,S+p+1,S+1,S+p+2,S+p+1)}let H=o.createVertexArray();o.bindVertexArray(H),e(new Float32Array(_)),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),e(new Uint16Array(L),o.ELEMENT_ARRAY_BUFFER);let T=900,v=new Float32Array(T*4),R=7;for(let m=0;m<T*4;m++)R=R*16807%2147483647,v[m]=R/2147483647;let U=o.createVertexArray();o.bindVertexArray(U),o.bindBuffer(o.ARRAY_BUFFER,u),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),e(v),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,0,0),o.vertexAttribDivisor(1,1),o.bindVertexArray(null),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let k=o.getExtension("EXT_texture_filter_anisotropic");function y(m){let x=o.createTexture();return o.bindTexture(o.TEXTURE_2D,x),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,m),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.MIRRORED_REPEAT),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.MIRRORED_REPEAT),k&&o.texParameterf(o.TEXTURE_2D,k.TEXTURE_MAX_ANISOTROPY_EXT,4),x}return{gl:o,P:s,quad:r,cloth:H,rain:U,clothN:L.length,rainN:T,texture:y}}var N0=[{key:"mon",size:[1536,1024],vp:[771,575],ppm:169,wall:[0,0,1536,805],hole:[527,433,1014,805],len:0,out:!0,eave:[386,322,1]},{key:"roji",size:[1536,1024],vp:[763,524],ppm:145,wall:[378,0,1160,697],hole:[609,401,921,691],len:6.6,out:!0,eave:[388,296,.9],crop:[.128,.105,.88,1],lamp:[1078,450]},{key:"doma",size:[1536,1024],vp:[768,512],ppm:184,wall:[285,240,1250,697],hole:[591,328,944,697],len:5.7,step:[1.74,.205],crop:[.105,0,.898,.99],lamp:[345,590]},{key:"roka",size:[1536,1024],vp:[762,505],ppm:268,wall:[290,170,1243,758],hole:[424,209,1114,746],len:4.2,neck:[-1.215,1.24,.307],floorVp:575,lamp:null},{key:"heya",size:[1536,1024],vp:[769,594],ppm:206,wall:[170,252,1365,763],hole:[441,347,1093,761],len:4.9,crop:[.022,0,.98,.943],lamp:[1270,645]},{key:"yu",size:[1536,1024],vp:[769,590],ppm:210,wall:[280,235,1262,714],hole:[347,266,1152,664],len:5,water:!0,drop:.16,tub:[-2.86,2.68,0],lamp:[1318,570]}],U0={size:[1536,1024],vp:[880,512],shore:598,shoreZ:9.5,stand:1};function w0(){let n=0,o=0,s={};N0.forEach((c,_)=>{let[L,H]=c.size,T=S=>S/c.ppm,v=.8*L/c.ppm,R=_===0?0:n+c.len;c.drop&&(o-=c.drop),c.step&&(o+=c.step[1]);let U=o+T(c.wall[3]-c.vp[1]),k=S=>T(S-c.vp[0]),y=S=>U+T(c.vp[1]-S),m=[k(c.hole[0]),y(c.hole[3]),k(c.hole[2]),y(c.hole[1])],x=-(m[0]+m[2])/2;m[0]+=x,m[2]+=x,s[c.key]={...c,i:_,z0:_===0?-14:n,zFar:R,floor:o,D:v,off:x,from:[x,U,R-v],shot:[c.vp[0]/L,c.vp[1]/H,.8,.8*L/H],left:k(c.wall[0])+x,right:k(c.wall[2])+x,top:y(c.wall[1]),hole:m,floorShot:c.floorVp&&[c.vp[0]/L,c.floorVp/H,.8,.8*L/H],floorFrom:c.floorVp&&[x,o+T(c.wall[3]-c.floorVp),R-v],crop:c.crop||[0,0,1,1],eave:c.eave&&{y0:y(c.eave[0]),y1:y(c.eave[1]),out:c.eave[2]},lampAt:c.lamp&&[k(c.lamp[0])+x,y(c.lamp[1])]},n=R,o=m[1]});let e=U0,[r,u]=e.size,p=(e.shore-e.vp[1])/u*e.shoreZ/(.8*r/u);return s.niwa={...e,key:"niwa",crop:[-1,0,1,1],z0:n,floor:o-.25,zFar:n+e.shoreZ-e.stand,from:[0,o-.25+p,n-e.stand],shot:[e.vp[0]/r,e.vp[1]/u,.8,.8*r/u]},s}var G=(n,o,s,e,r,u,p)=>({mon:n,roji:o,doma:s,roka:e,heya:r,yu:u,niwa:p}),X=n=>({x:0,pitch:0,night:0,wide:1,sx:0,sy:0,...n});function u0(n,o,s,e=0,r=1){let u=(c,_)=>c+(_-c)*e,p=n.niwa.from[0]+(1040-n.niwa.vp[0])/1536/.8*(n.niwa.zFar-n.niwa.from[2]);return[X({z:o?-6.6:-6,y:n.mon.from[1],focus:6,sy:o?-.05:0,gain:G(1.25,.95,.6,.5,.5,.5,.5)}),X({z:n.roji.zFar-(o?4.4:u(3.5,6.26*r)),y:n.roji.from[1]+.05,focus:u(4,9),sx:o?0:u(-.25,-.24),sy:o?-.1+.18*s:u(-.03,.02),gain:G(1.1,1.35,.9,.7,.7,.7,.7)}),X({z:n.roji.zFar+(o?.05:.75),x:o?-.12:0,y:n.doma.from[1]+.05,focus:4.8,sx:o?-.1:-.06,gain:G(1.3,1.2,1.45,1,.9,.9,1)}),X({wide:u(1,Math.pow(r,1.05)),z:n.doma.zFar-(o?.9:.45),y:n.roka.from[1]+.05,focus:5,gain:G(1.3,1.2,1.2,1.5,1.2,1.1,1.3)}),X({z:n.roka.zFar+(o?.1:.45),y:n.heya.from[1],focus:6,sx:o?-.12:-.05,gain:G(1,1,1,1.1,1.35,1.3,1.25)}),X({z:n.heya.zFar+(o?.05:.35),y:n.yu.from[1]-.1,focus:7,night:.12,sx:o?-.13:-.04,gain:G(1,1,1,1,1,1.25,1.2)}),X({z:n.yu.zFar+(o?.7:1.4),x:o?p*.55:0,y:n.niwa.from[1],focus:9,night:1,wide:u(1,Math.pow(r,.7)),sx:o?0:u(0,-.12),sy:o?.02:0,gain:G(1,1,1,1,1,1,1.35)})]}var K=(n,o,s)=>n+(o-n)*s,a0=(n,o=0,s=1)=>Math.min(s,Math.max(o,n)),n0=(n,o,s)=>{let e=a0((s-n)/(o-n));return e*e*(3-2*e)};function g0(n,o){let s=y0(n);if(!s)return null;let{gl:e,P:r}=s,u=w0(),p=u0(u,!1,0),c=!1,_=0,L=0,H=1,T={},v={s:o.reduced?0:-1,want:0,mx:0,my:0,tx:0,ty:0,W:0,H:0,scale:1,on:!0,t:0,cam:null,rain:!0,drawn:0};function R(t){let i=a0(t+1,0,p.length-1),h=Math.min(p.length-2,Math.floor(i)),l=i-h;h>0&&(l=l*l*(3-2*l));let a=p[h],z=p[h+1],f={};for(let d of["z","x","y","pitch","focus","night","wide","sx","sy"])f[d]=K(a[d],z[d],l);f.gain={};for(let d in a.gain)f.gain[d]=Math.exp(K(Math.log(a.gain[d]),Math.log(z.gain[d]),l));return f}function U(){let t=n.getBoundingClientRect(),i=Math.min(devicePixelRatio||1,2,Math.sqrt(24e5/Math.max(1,t.width*t.height)))*v.scale,h=Math.max(2,Math.round(t.width*i)),l=Math.max(2,Math.round(t.height*i));(h!==n.width||l!==n.height)&&(n.width=h,n.height=l),v.W=h,v.H=l;let a=h<l*.95,z=Math.min(1,Math.max(0,(844-t.height)/204)),f=h/l,d=a?0:a0((f-1.82)/.13),w=h0(f);(a!==c||z!==_||d!==L||d&&w!==H)&&(c=a,_=z,L=d,H=w,p=u0(u,a,z,d,w))}let k,y,m,x;function S(t){e.useProgram(t.p);let i=t.u;return i.uCam&&e.uniform3fv(i.uCam,y),i.uLens&&e.uniform4fv(i.uLens,k),i.uShift&&e.uniform2f(i.uShift,m.sx,m.sy),i.uRes&&e.uniform2f(i.uRes,v.W,v.H),i.uTime&&e.uniform1f(i.uTime,x),i}let A0=[0,0,0,0];function E(t,i,h,l,a={}){if(Math.max(i[2],i[2]+h[2],i[2]+l[2])<y[2]+.1)return;let z=T[a.tex||t.key];if(!z)return;let f=S(r.photo);e.uniform3fv(f.uO,i),e.uniform3fv(f.uU,h),e.uniform3fv(f.uV,l),e.uniform4fv(f.uShot,a.shot||t.shot),e.uniform3fv(f.uFrom,a.from||t.from),e.uniform4fv(f.uCrop,t.crop),e.uniform2f(f.uEdge,a.edge||0,a.fold||1.6),e.uniform4fv(f.uHole,a.hole||A0),e.uniform4f(f.uMode,a.mode||0,t.zFar,a.water||0,a.two?a.mixv:0);let d=(a.gain||1)*m.gain[t.key],w=a.tint||[1,1,1];e.uniform3f(f.uGain,d*w[0],d*w[1],d*w[2]),e.uniform4f(f.uFocus,m.focus,(a.blur===void 0?1:a.blur)*v.H*.02,a.alpha===void 0?1:a.alpha,a.soft||0);let g=t.lampAt,b=g?.1*(Math.sin(x*2.1+t.i)*.5+Math.sin(x*5.3+t.i*2)*.3):0;e.uniform4f(f.uLamp,g?g[0]:0,g?g[1]:0,1.1,g&&!a.nolamp?.12+b:0),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,z),e.uniform1i(f.uTex,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,a.two&&T[a.two]||z),e.uniform1i(f.uTex2,1),e.bindVertexArray(s.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4),v.drawn++}function j(t){let i=Math.max(t.z0,y[2]-.5),h=t.zFar,l=h-i;if(l<.12||!T[t.key])return;let a=t.hole,z=12,f=(t.out,t.left),d=t.right-t.left,w=t.out?t.floor+z:t.top,g=.14,b={mode:2,gain:.42,nolamp:!0};E(t,[a[0],a[1],h],[0,0,g],[0,a[3]-a[1],0],b),E(t,[a[2],a[1],h],[0,0,g],[0,a[3]-a[1],0],b),E(t,[a[0],a[3],h],[a[2]-a[0],0,0],[0,0,g],{...b,gain:.3});let P=[f-(t.out?6:0),d+(t.out?12:0)];if(t.eave){let F=t.eave,A=h-F.out;E(t,[P[0],t.floor,h],[P[1],0,0],[0,F.y0-t.floor,0],{hole:a}),E(t,[P[0],F.y0,h],[P[1],0,0],[0,F.y1-F.y0,-F.out]),E(t,[P[0],F.y1,A],[P[1],0,0],[0,z,0])}else E(t,[P[0],t.floor,h],[P[1],0,0],[0,w-t.floor,0],{hole:a});if(t.out||E(t,[f,t.top,i],[d,0,0],[0,0,l],{edge:t.edge||0}),t.neck){let[F,A,Z]=t.neck,W=h-Z*t.D,N=Math.max(0,W-i);if(E(t,[f,t.top,i],[d,0,0],[0,0,l],{edge:3.12}),E(t,[f,t.floor,i],[d,0,0],[0,0,l],{edge:1.98,fold:.03,shot:t.floorShot,from:t.floorFrom}),E(t,[f,t.floor,W],[0,0,h-W],[0,w-t.floor,0],{gain:.35}),E(t,[t.right,t.floor,W],[0,0,h-W],[0,w-t.floor,0],{gain:.35}),N>0){let o0=t.top-t.floor+.02;E(t,[F,t.floor,i],[0,0,N],[0,o0,0],{edge:2.02,fold:1.1}),E(t,[A,t.floor,i],[0,0,N],[0,o0,0],{edge:2.02,fold:1.1})}return}let q={edge:t.edge||0},C=t.floor-(t.step?t.step[1]:0);if(E(t,[f,C,i],[0,0,l],[0,w-C,0],q),E(t,[t.right,C,i],[0,0,l],[0,w-C,0],q),t.step){let F=h-t.step[0],A=t.floor-t.step[1];E(t,[f,t.floor,Math.max(i,F)],[d,0,0],[0,0,h-Math.max(i,F)]),E(t,[f,A,F],[d,0,0],[0,t.step[1],0]),i<F&&E(t,[f,A,i],[d,0,0],[0,0,F-i],{fold:.45});return}if(t.water){E(t,[f,t.floor,i],[d,0,0],[0,0,l]);let F=t.tub,A=Math.max(i,t.z0+F[2]);v0([F[0],t.floor+.004,A],[F[1]-F[0],0,0],[0,0,h-A],!0);return}E(t,[f,t.floor,i],[d,0,0],[0,0,l],{water:t.out?.0012:0,edge:t.edge||0})}function v0(t,i,h,l){if(t[2]+h[2]<y[2]+.1||!T.niwa||!T.yu)return;let a=S(r.water),z=u.niwa,f=u.yu;e.uniform3fv(a.uO,t),e.uniform3fv(a.uU,i),e.uniform3fv(a.uV,h),e.uniform4fv(a.uShot,z.shot),e.uniform3fv(a.uFrom,z.from),e.uniform4fv(a.uShotW,f.shot),e.uniform3fv(a.uFromW,f.from),e.uniform4fv(a.uHole,f.hole),e.uniform4f(a.uBox,f.left,f.right,f.top,f.zFar),e.uniform4f(a.uSea,z.zFar,T.yoru?m.night:0,l?1:0,l?.055:K(.085,.05,m.night));let d=m.gain.niwa,w=m.gain.yu;e.uniform3f(a.uGain,d,d,d),e.uniform3f(a.uGainW,w,w,w),e.uniform3f(a.uDeep,l?.02:.01,l?.036:.02,l?.03:.02),e.uniform2f(a.uCalm,l?.25:1.4*(1-m.night)+.1,0),[T.niwa,T.yoru||T.niwa,T.yu].forEach((g,b)=>{e.activeTexture(e.TEXTURE0+b),e.bindTexture(e.TEXTURE_2D,g)}),e.uniform1i(a.uTex,0),e.uniform1i(a.uTex2,1),e.uniform1i(a.uWall,2),e.bindVertexArray(s.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4)}function r0(t,i,h,l){if(i[2]<y[2])return;let a=S(r.rain);e.uniform3fv(a.uLo,t),e.uniform3fv(a.uHi,i),e.uniform4f(a.uRain,x,.36,.0035,l),e.uniform3f(a.uTint,.66,.8,.8),e.bindVertexArray(s.rain),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Math.min(s.rainN,Math.round(h*v.scale)))}function b0(t,i,h,l,a){if(t[2]<y[2]+.2)return;let z=S(r.mist);e.uniform3fv(z.uO,t),e.uniform3fv(z.uU,i),e.uniform3fv(z.uV,h),e.uniform4f(z.uMist,x,l[0],l[1],l[2]),e.uniform3fv(z.uTint,a),e.bindVertexArray(s.quad),e.drawArrays(e.TRIANGLE_STRIP,0,4)}function m0(){v.drawn=0,m=R(v.s);let t=v.W/v.H,i=2*h0(t)/m.wide,h=i*t,l=o.reduced?0:1,a=m.x+v.mx*.16+l*Math.sin(x*.45)*.022,z=l*Math.sin(m.z*4.6)*.01;y=[a,m.y+z-v.my*.05+l*Math.sin(x*.31)*.008,m.z],k=[i,h,(a-m.x)*.1,m.pitch+v.my*.006],v.cam=y,e.viewport(0,0,v.W,v.H),e.clearColor(.02,.025,.02,1),e.clear(e.COLOR_BUFFER_BIT);let f=u.niwa;if(T.niwa){let P={two:"yoru",mixv:T.yoru?m.night:0,blur:.5},q=f.zFar;E(f,[-16,f.floor,q],[32,0,0],[0,16,0],P),v0([-16,f.floor,f.z0],[32,0,0],[0,0,q-f.z0],!1),r0([-4,f.floor,Math.max(f.z0+.3,y[2]+.3)],[4,f.floor+5,q],420,.3*(1-m.night))}if(j(u.yu),y[2]<u.yu.zFar){let P=u.yu;for(let q=0;q<4;q++){let C=P.zFar-.5-q*.9;b0([P.left,P.floor-.05,C],[P.right-P.left,0,0],[0,1.5,0],[.2,1.3+q*.25,.16+q*.03],[.72,.8,.8])}}j(u.heya);let d=u.roka,w=d.hole;if(T.shoji&&y[2]<d.zFar){let P=o.shoji?o.shoji(y[2],d):n0(d.z0+.55,d.z0+2.6,y[2]),q=(w[2]-w[0])/4,C=w[3]-w[1],A=K(.045,q*2+.05,P),Z=K(0,q+.05,n0(.45,1,P)),W={tex:"shoji",mode:1,soft:.8,nolamp:!0,gain:1,tint:[1,.93,.84]};for(let N of[-1,1]){let o0=N<0?w[0]-Z:w[2]-q+Z,L0=N<0?w[0]+q-A:w[2]-2*q+A;E(d,[o0,w[1],d.zFar+.09],[q,0,0],[0,C,0],{...W,gain:.8}),E(d,[L0,w[1],d.zFar+.05],[q,0,0],[0,C,0],W)}}j(u.roka),j(u.doma);let g=u.roji,b=g.hole;if(y[2]<g.zFar+1.4){let P=Math.max(n0(g.zFar-2.5,g.zFar-.75,y[2])*1,v.peek||0),q=S(r.cloth),C=5,F=b[2]-b[0]-.05,A=(b[3]-b[1])*.6;e.uniform4f(q.uBar,b[0]+.025,b[3]-.05,g.zFar-.04,A),e.uniform4f(q.uCloth,F,A,1.15*m.gain.roji,.62),e.uniform4f(q.uFocus,m.focus,v.H*.02,1-n0(g.zFar-.42,g.zFar-.1,y[2]),0),e.bindVertexArray(s.cloth);let Z=[0,4,1,3,2];for(let W of Z){let N=[.1,.03,0,.05,.12][W];e.uniform4f(q.uStrip,W,F/C,a0((P-N)/(1-N))*1.35,l?x:0),e.drawElements(e.TRIANGLES,s.clothN,e.UNSIGNED_SHORT,0)}}j(u.roji),y[2]<g.zFar-.8&&r0([g.left,g.floor,Math.max(g.z0,y[2])],[g.right,g.floor+5,g.zFar-.9],300,.42),j(u.mon),y[2]<-1&&r0([-3.5,0,y[2]],[3.5,5,-1.1],520,.46)}function h0(t){let i=(t>1,.8),h=.92/t;return t>1.2?Math.max(i,1*t/1.78):Math.max(1.05,h)}let V=0,O=[],e0=0,M0=0,d0=0;function x0(t){if(e0=0,!v.on){V=0;return}let i=V?Math.min(.05,(t-V)/1e3):.016;if(V&&(d0||(d0=t))+900<t&&O.push(t-V),V=t,o.reduced||(v.t+=i),x=v.t+20,o.tick(v,i),v.mx+=(v.tx-v.mx)*Math.min(1,i*3),v.my+=(v.ty-v.my)*Math.min(1,i*3),U(),m0(),O.length>=30||O.length>=8&&O.reduce((h,l)=>h+l,0)>700){let h=O.reduce((l,a)=>l+a,0)/O.length;if(O=[],h>22){if(v.scale>.45)v.scale*=h>45?.6:.8;else if(++M0>4&&o.give){o.give(),v.on=!1;return}}}e0=requestAnimationFrame(x0)}return{S:v,R:u,pose:R,put(t,i){T[t]=s.texture(i)},has:t=>!!T[t],play(){v.on=!0,e0||(V=0,O=[],e0=requestAnimationFrame(x0))},pause(){v.on=!1},once(){x=v.t+20,U(),m0()}}}var Y=n=>document.querySelector(n),B=(n,o=0,s=1)=>Math.min(s,Math.max(o,n)),I=matchMedia("(prefers-reduced-motion: reduce)").matches,Q=Y("[data-walk]"),O0=Y(".walk canvas"),D0=[...document.querySelectorAll("[data-say]")],T0=[...document.querySelectorAll("[data-stop]")],J=5,E0=3,M=null,D=I?1:0,s0=!1,z0=!1,F0=()=>B((scrollY-Q.offsetTop)/(innerHeight*E0))*J,q0=-1;function S0(n){let o=Math.round(n),s=n>-.35&&Math.abs(n-o)<.3?B(o,0,J):-1;s!==q0&&(q0=s,D0.forEach(r=>r.classList.toggle("is-on",+r.dataset.say===s))),Q.classList.toggle("is-last",s===J);let e=B(Math.round(n),0,J);T0.forEach(r=>{+r.dataset.stop===e?r.setAttribute("aria-current","true"):r.removeAttribute("aria-current")})}function V0(n,o){let s=F0();if(!s0){n.s=-1;return}if(s>.02&&(z0=!0),D<1){D=Math.min(1,D+o/(z0?.9:4.2));let e=D<.5?2*D*D:1-Math.pow(-2*D+2,2)/2;n.s=-1+e*(1+s)}else{let e=I?Math.round(s):s;n.s+=(e-n.s)*(I?1:Math.min(1,o*7.5))}S0(D<1?Math.max(s,0):n.s)}var G0={1:"d1",2:"d2",3:"heya",4:"yu",5:"yoru"};function P0(){Q.classList.remove("is-live");let n=Y(".walk__poster"),o=[...document.querySelectorAll(".walk picture source")],s=n.src,e=0,r=()=>{let u=F0(),p=Math.round(u);S0(u),p!==e&&(e=p,o.forEach(c=>c.remove()),n.src=p?s.replace(/poster[^/]*$/,G0[p]+".webp"):s)};addEventListener("scroll",r,{passive:!0}),r()}try{M=g0(O0,{reduced:I,tick:V0,give:P0})}catch{M=null}if(M){let n=[...document.scripts].find(r=>/home\.js/.test(r.src)).src.replace(/home\.js.*$/,""),o={},s=["mon","roji","doma"];window.IREKO_GOT=()=>{for(let r in window.IREKO_TEX){if(o[r])continue;o[r]=1;let u=new Image;u.onload=()=>{let p=()=>{M.put(r,u),window.IREKO_TEX[r]=null,!s0&&s.every(c=>M.has(c))&&(s0=!0,I&&(M.S.s=0),requestAnimationFrame(()=>requestAnimationFrame(()=>Q.classList.add("is-live"))))};(window.requestIdleCallback||setTimeout)(p,{timeout:400})},u.src=window.IREKO_TEX[r]}};let e=r=>{if(r>3)return;let u=document.createElement("script");u.src=`${n}michi${r}.js`,u.onload=()=>e(r+1),document.head.append(u)};if(e(1),new IntersectionObserver(r=>r.forEach(u=>u.isIntersecting?M.play():M.pause())).observe(Y(".walk__in")),document.addEventListener("visibilitychange",()=>{document.hidden?M.pause():Y(".walk__in").getBoundingClientRect().bottom>0&&M.play()}),!I&&(addEventListener("pointermove",r=>{r.pointerType!=="touch"&&(M.S.tx=r.clientX/innerWidth*2-1,M.S.ty=r.clientY/innerHeight*2-1)},{passive:!0}),window.DeviceOrientationEvent&&!DeviceOrientationEvent.requestPermission)){let r=null;addEventListener("deviceorientation",u=>{u.gamma!==null&&(r===null&&(r=u.gamma),r+=(u.gamma-r)*.01,M.S.tx=B((u.gamma-r)/14,-1,1))})}window.__walk=M}else P0();T0.forEach(n=>n.addEventListener("click",()=>{scrollTo({top:Q.offsetTop+ +n.dataset.stop/J*innerHeight*E0,behavior:I?"auto":"smooth"})}));var i0=Y("[data-asa]"),f0=!1;function l0(){f0=!1;let n=i0.getBoundingClientRect(),o=B(-n.top/(n.height-innerHeight));if(n.top>innerHeight||n.bottom<0)return;let s=B((o-.12)/.5),e=B((o-.52)/.3),r=1-(1-e)*(1-e);i0.style.setProperty("--day",I?1:(s*s*(3-2*s)).toFixed(3)),i0.style.setProperty("--say",I||e>0?1:0),i0.style.setProperty("--c",I?"0%":((1-r)*50).toFixed(2)+"%")}addEventListener("scroll",()=>{f0||(f0=!0,requestAnimationFrame(l0))},{passive:!0});addEventListener("resize",l0);l0();})();
