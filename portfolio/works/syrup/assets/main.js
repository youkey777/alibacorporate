(()=>{var $e=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function te(t,n){let e=t.getContext("webgl2",Object.assign({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"},n));if(!e)return null;let o=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float");if(!o&&!r)return null;e.bindVertexArray(e.createVertexArray()),e.disable(e.BLEND);let s=(l,i)=>{let v=O(e,4,4,l,i,e.NEAREST),m=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return oe(e,v),m},c=s(e.RGBA32F,e.FLOAT)?[e.RGBA32F,e.FLOAT]:[e.RGBA16F,e.HALF_FLOAT];return s(...c)?{gl:e,deep:c,soft:[e.RGBA16F,e.HALF_FLOAT]}:null}function O(t,n,e,o,r,s){let c=t.createTexture();t.bindTexture(t.TEXTURE_2D,c),t.texImage2D(t.TEXTURE_2D,0,o,n,e,0,t.RGBA,r,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let l=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,c,0),t.viewport(0,0,n,e),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),{tex:c,fb:l,w:n,h:e}}function oe(t,n){t.deleteTexture(n.tex),t.deleteFramebuffer(n.fb)}function N(t,n,e,o,r,s){let c={a:O(t,n,e,o,r,s),b:O(t,n,e,o,r,s)};return c.swap=()=>{let l=c.a;c.a=c.b,c.b=l},c}function I(t,n){let e=(i,v)=>{let m=t.createShader(i);return t.shaderSource(m,v),t.compileShader(m),m},o=t.createProgram(),r=e(t.VERTEX_SHADER,$e),s=e(t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
layout(location = 0) out vec4 o;
`+n);if(t.attachShader(o,r),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error("描画の式が通らない: "+t.getShaderInfoLog(s));let c={},l=i=>i in c?c[i]:c[i]=t.getUniformLocation(o,i);return(i,v,m,h)=>{t.useProgram(o);let u=0;for(let a in v){let d=v[a],x=l(a);x!==null&&(d&&d.tex?(t.activeTexture(t.TEXTURE0+u),t.bindTexture(t.TEXTURE_2D,d.tex),t.uniform1i(x,u++)):typeof d=="number"?t.uniform1f(x,d):d.length===2?t.uniform2f(x,d[0],d[1]):d.length===3?t.uniform3f(x,d[0],d[1],d[2]):d.length===4?t.uniform4f(x,d[0],d[1],d[2],d[3]):d.length===9&&t.uniformMatrix3fv(x,!1,d))}t.bindFramebuffer(t.FRAMEBUFFER,i?i.fb:null),t.viewport(0,0,i?i.w:m,i?i.h:h),t.drawArrays(t.TRIANGLES,0,3)}}var ge=t=>t<700?3:4,Pe=[[4,6],[4,6],[5,8]],Q=[.1,2.7,1.75,.02,.23,3.1,.92,.3,2.1],De=`
uniform sampler2D S, W;
uniform float flat_, ten;
float hh(ivec2 p, float c){
  ivec2 z = textureSize(S, 0);
  p = clamp(p, ivec2(0), z - 1);
  if (texelFetch(W, p, 0).r > 0.5) return c;
  vec3 m = texelFetch(S, p, 0).rgb;
  return m.r + m.g + m.b;
}
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 m = texelFetch(S, p, 0).rgb;
  float c = m.r + m.g + m.b;
  float e = hh(p + ivec2(1, 0), c) + hh(p - ivec2(1, 0), c) + hh(p + ivec2(0, 1), c) + hh(p - ivec2(0, 1), c);
  float d = hh(p + ivec2(1, 1), c) + hh(p + ivec2(-1, 1), c) + hh(p + ivec2(1, -1), c) + hh(p + ivec2(-1, -1), c);
  float lap = (4.0 * e + d - 20.0 * c) / 6.0;
  o = vec4(flat_ * c - ten * lap, c, 0.0, 0.0);
}`,Be=`
uniform sampler2D P, W;
uniform vec2 g;
uniform float hc;
float face(ivec2 a, ivec2 b, float gg){
  ivec2 z = textureSize(P, 0);
  if (b.x >= z.x || b.y >= z.y) return 0.0;
  vec4 wa = texelFetch(W, a, 0);
  vec4 wb = texelFetch(W, b, 0);
  if (wa.r > 0.5 || wb.r > 0.5) return 0.0;
  vec2 A = texelFetch(P, a, 0).rg;
  vec2 B = texelFetch(P, b, 0).rg;
  float drive = gg - (B.x - A.x);
  float up = drive > 0.0 ? A.y : B.y;
  float dn = drive > 0.0 ? B.y : A.y;
  // 乾いた面へは、縁が十分に盛り上がってから進む（表面の張りで縁が立つ）
  float rough = 0.5 * (wa.g + wb.g);
  float dry = 0.5 * (wa.b + wb.b);
  if (dry > 0.55 && dn < 0.012) return 0.0;
  if (dn < 0.012 && up < hc * (0.9 + 0.25 * rough) * (1.0 + 11.0 * dry)) return 0.0;
  float u3 = up * up * up;
  float mob = u3 / (0.30 + u3);
  float f = mob * drive * (0.8 + 0.4 * rough) * max(1.0 - 1.7 * dry, 0.03);
  float lim = 0.21 * up;
  return clamp(f, -lim, lim);
}
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = vec4(face(p, p + ivec2(1, 0), g.x), face(p, p + ivec2(0, 1), g.y), 0.0, 0.0);
}`,Ie=`
uniform sampler2D S, F, W;
uniform float mix_, keep;
uniform vec4 s0, s1, s2, s3;
uniform vec3 c0, c1, c2, c3;
vec3 fr(vec3 m){ return m / max(m.r + m.g + m.b, 1e-5); }
vec3 at(ivec2 p){
  ivec2 z = textureSize(S, 0);
  if (p.x < 0 || p.y < 0 || p.x >= z.x || p.y >= z.y) return vec3(0.0);
  return texelFetch(S, p, 0).rgb;
}
vec3 pass(ivec2 a, ivec2 b, float f){
  vec3 A = at(a);
  vec3 B = at(b);
  vec3 q = f > 0.0 ? fr(A) * f : fr(B) * f;
  float ha = A.r + A.g + A.b;
  float hb = B.r + B.g + B.b;
  float w = min(ha, hb);
  if (w > 0.02 && texelFetch(W, a, 0).r < 0.5) q += mix_ * w * (fr(A) - fr(B));
  return q;
}
vec3 pour(vec4 s, vec3 c, vec2 p){
  float d = length(p - s.xy) / max(s.z, 0.01);
  return c * s.w * exp(-d * d * 2.2);
}
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 X = ivec2(1, 0);
  ivec2 Y = ivec2(0, 1);
  vec3 m = texelFetch(S, p, 0).rgb;
  float r = texelFetch(F, p, 0).r;
  float t = texelFetch(F, p, 0).g;
  float l = p.x > 0 ? texelFetch(F, p - X, 0).r : 0.0;
  float b = p.y > 0 ? texelFetch(F, p - Y, 0).g : 0.0;
  ivec2 z = textureSize(S, 0);
  m -= p.x < z.x - 1 ? pass(p, p + X, r) : vec3(0.0);
  m -= p.y < z.y - 1 ? pass(p, p + Y, t) : vec3(0.0);
  m += p.x > 0 ? pass(p - X, p, l) : vec3(0.0);
  m += p.y > 0 ? pass(p - Y, p, b) : vec3(0.0);
  vec2 q = gl_FragCoord.xy;
  if (texelFetch(W, p, 0).r < 0.5) {
    m += pour(s0, c0, q) + pour(s1, c1, q) + pour(s2, c2, q) + pour(s3, c3, q);
  } else {
    m = vec3(0.0);
  }
  // 下の端まで来た液は、画面の外へ落とす
  if (p.y < 3) m *= 0.90;
  o = vec4(max(m, vec3(0.0)) * keep, 0.0);
}`,Oe=`
uniform sampler2D S, W;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(S, p, 0);
  if (texelFetch(W, p, 0).r < 0.5 || c.r + c.g + c.b > 0.0) {
    o = c;
    return;
  }
  ivec2 z = textureSize(S, 0);
  vec3 a = vec3(0.0);
  float n = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 q = clamp(p + ivec2(x, y), ivec2(0), z - 1);
    vec3 m = texelFetch(S, q, 0).rgb;
    if (m.r + m.g + m.b > 0.0) {
      a += m;
      n += 1.0;
    }
  }
  o = vec4(n > 0.0 ? a / n : vec3(0.0), 0.0);
}`,qe=`
uniform sampler2D S;
vec3 at(ivec2 p){ return texelFetch(S, clamp(p, ivec2(0), textureSize(S, 0) - 1), 0).rgb; }
void main(){
  vec2 p = uv * vec2(textureSize(S, 0)) - 0.5;
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  o = vec4(mix(mix(at(i), at(i + ivec2(1, 0)), f.x), mix(at(i + ivec2(0, 1)), at(i + ivec2(1, 1)), f.x), f.y), 0.0);
}`,Ue=`
uniform sampler2D S;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 z = textureSize(S, 0);
  vec3 a = vec3(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    float w = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0) / 16.0;
    a += w * texelFetch(S, clamp(p + ivec2(x, y), ivec2(0), z - 1), 0).rgb;
  }
  o = vec4(a, 0.0);
}`,Ne=`
uniform sampler2D S;
uniform float e0;
vec4 bs(float t){
  float a = 1.0 - t;
  return vec4(a * a * a, 3.0 * t * t * t - 6.0 * t * t + 4.0, 3.0 * a * a * a - 6.0 * a * a + 4.0, t * t * t) / 6.0;
}
vec4 bd(float t){
  float a = 1.0 - t;
  return vec4(-a * a, 3.0 * t * t - 4.0 * t, -3.0 * a * a + 4.0 * a, t * t) * 0.5;
}
layout(location = 1) out vec4 o1;
void main(){
  vec2 z = vec2(textureSize(S, 0));
  vec2 p = uv * z - 0.5;
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  vec4 wx = bs(f.x), wy = bs(f.y), dx = bd(f.x), dy = bd(f.y);
  vec3 m = vec3(0.0);
  vec2 g = vec2(0.0);
  for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
    vec3 c = texelFetch(S, clamp(i + ivec2(x - 1, y - 1), ivec2(0), ivec2(z) - 1), 0).rgb;
    float h = c.r + c.g + c.b;
    m += c * wx[x] * wy[y];
    g += h * vec2(dx[x] * wy[y], wx[x] * dy[y]);
  }
  o = vec4(m, 1.0);
  o1 = vec4(g, m.r + m.g + m.b, 1.0);
}`,Xe=`
uniform sampler2D C, G, L;
uniform mat3 A;
uniform vec2 px, sun;
uniform float cell, logo, slope;
float body(float t){ return max(t - 0.07, 0.0); }
vec3 dye(vec3 m){
  // 深い所でも黒くつぶさず、濃い果汁の色で止める
  float t = m.r + m.g + m.b;
  float d = 1.52 * (1.0 - exp(-t * 0.98));
  return exp(-(A * m) * d / max(t, 1e-4));
}
// 左上の窓。四角い光が2枚。液の丸い縁だけが拾う
float win(vec2 r, vec2 c, vec2 s, float b){
  vec2 d = abs(r - c) - s;
  return smoothstep(b, -b, d.x) * smoothstep(b, -b, d.y);
}
void main(){
  vec2 z = 1.0 / px;
  vec3 m = texture(C, uv).rgb;
  vec4 G0 = texture(G, uv);
  float t = G0.b;
  // 液も影も字も無い白い所は、ここで終える
  if (t < 0.004 && texture(G, uv - sun * cell * px * 3.2).b < 0.02 && texture(L, uv).g < 0.01 && texture(L, uv - sun * cell * px * 2.4).g < 0.01) {
    o = vec4(1.0);
    return;
  }
  float edge = smoothstep(0.075, 0.075 + max(fwidth(t) * 1.4, 0.004), t);
  // 薄い縁ほど立ち上がりが急になるよう、厚みを丸い断面へ直す
  float b = body(t);
  float lift = 0.62 / sqrt(b * 1.6 + 0.05);
  vec2 n = -G0.rg * slope * lift * 6.4;
  // 字のきわで液が少しせり上がる
  vec2 e = px * cell;
  vec2 lift2 = vec2(texture(L, uv + vec2(e.x, 0.0)).b - texture(L, uv - vec2(e.x, 0.0)).b,
                    texture(L, uv + vec2(0.0, e.y)).b - texture(L, uv - vec2(0.0, e.y)).b);
  n -= lift2 * 3.6 * logo * smoothstep(0.1, 0.5, t);
  // 広い面のごくゆるいうねり。平らな所にも窓が映る
  vec2 w0 = uv * z / 300.0;
  n += 0.10 * smoothstep(0.3, 0.9, t) * vec2(sin(w0.x * 2.3 + 1.6 * sin(w0.y * 1.9)), cos(w0.y * 2.9 + 1.4 * sin(w0.x * 1.7)));
  float nl = length(n);
  n *= 1.0 / (1.0 + 0.62 * nl);
  vec3 N = normalize(vec3(n, 1.0));
  // 紙に落ちる影。液を通った光なので色がつく
  vec2 q = uv - sun * cell * px * (1.6 + 3.4 * min(b, 1.6));
  vec2 q1 = uv - sun * cell * px * 3.2;
  float ts = texture(G, q1).b;
  vec3 ms = texture(C, q1).rgb;
  float sh = smoothstep(0.02, 0.30, ts);
  vec3 fall = mix(vec3(1.0), dye(ms * 0.62) * 0.93, sh * 0.80);
  // 紙に集まる光。丸い縁を抜けた光は、影の先の内側に明るくたまる
  float lens = texture(G, q1 + sun * cell * px * 1.8).b - texture(G, q1 - sun * cell * px * 1.8).b;
  fall *= 1.0 + 0.30 * sh * clamp(lens * 1.2, -0.6, 1.0);
  vec3 paper = vec3(1.0) * fall;
  // 液の中。光の来る側は濃く、抜ける側は明るい
  float through = dot(N.xy, sun);
  float path = 1.0 + 0.55 * clamp(-through, 0.0, 1.0) - 0.42 * clamp(through, 0.0, 1.0);
  // 液の底でゆらぐ光の筋。明るい所は液が薄く見える
  vec2 k0 = uv * z / 150.0 + n * 0.5;
  k0 += 0.7 * vec2(sin(k0.y * 1.3 + 0.6), sin(k0.x * 1.1 + 2.0));
  float net = 1.0 - abs(sin(k0.x * 1.7 + 1.3 * sin(k0.y * 1.2)) * 0.5 + sin(k0.y * 2.1 + 1.1 * sin(k0.x * 0.9)) * 0.5);
  net = pow(net, 5.0) * smoothstep(0.25, 0.9, t);
  vec3 wet = dye(m) ;
  wet = pow(wet, vec3(path * (1.06 - 0.38 * net)));
  float glow = clamp(through, 0.0, 1.0);
  wet *= 1.0 + 0.24 * glow;
  wet = mix(wet, wet * vec3(0.90), clamp(nl * 0.10, 0.0, 0.5));
  // 映り込み
  vec2 R = N.xy * 2.0 * N.z;
  float w1 = win(R, vec2(-0.86, 0.69), vec2(0.17, 0.12), 0.11);
  float w2 = win(R, vec2(0.62, -0.70), vec2(0.34, 0.07), 0.06);
  float w3 = win(R, vec2(-0.12, 0.14), vec2(0.07, 0.05), 0.09);
  float rim = pow(1.0 - N.z, 3.0);
  vec3 lit = wet + vec3(1.0) * (w1 * 0.80 + w2 * 0.34 + w3 * 0.10 + rim * 0.16);
  vec3 col = mix(paper, lit, edge);
  // 題字。白い焼き物の字が、液の中に島として残る
  vec4 l = texture(L, uv);
  if (logo > 0.0) {
    float f = max(fwidth(l.r), 0.004);
    float in_ = smoothstep(0.5 - f, 0.5 + f, l.r);
    float cs = texture(L, uv - sun * cell * px * 2.4).g;
    col *= 1.0 - 0.30 * smoothstep(0.30, 0.85, cs) * (1.0 - in_) * mix(vec3(0.75, 0.80, 0.86), vec3(1.0), edge);
    vec2 lg = vec2(texture(L, uv + vec2(px.x * cell, 0.0)).g - texture(L, uv - vec2(px.x * cell, 0.0)).g,
                   texture(L, uv + vec2(0.0, px.y * cell)).g - texture(L, uv - vec2(0.0, px.y * cell)).g);
    float shade = dot(-lg, sun);
    vec3 near = dye(texture(C, uv).rgb * 0.5);
    float skirt = 1.0 - smoothstep(0.5, 0.86, l.g);
    vec3 top = vec3(1.0) - vec3(0.17, 0.155, 0.14) * clamp(shade * 1.5, 0.0, 1.0);
    top *= mix(vec3(1.0), near, skirt * 0.55 * smoothstep(0.05, 0.3, t));
    col = mix(col, top, in_);
  }
  o = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;function be(t){let n=te(t);if(!n)return null;let{gl:e,deep:o,soft:r}=n,s={press:I(e,De),flux:I(e,Be),step:I(e,Ie),grow:I(e,Oe),move:I(e,qe),soften:I(e,Ue),smooth:I(e,Ne),show:I(e,Xe)},c,l,i,v,m,h,u,a,d,x,y,b,p={gravity:[0,-.16],flat:.012,tension:.019,edge:.3,blend:.03,keep:1,steps:10,sun:[.78,-.62],pours:[],logo:1};function w(E,M){let S=O(e,E,M,...r,e.LINEAR),C=O(e,E,M,...r,e.LINEAR);return e.bindFramebuffer(e.FRAMEBUFFER,S.fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,C.tex,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),{a:S,b:C}}function g(E,M){let S=e.createTexture();return e.bindTexture(e.TEXTURE_2D,S),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,E),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,M),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,M),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{tex:S}}let L=1;p.art=E=>{let M=E(a,d,y,b,L);v&&e.deleteTexture(v.tex),m&&e.deleteTexture(m.tex),v=g(M.wall,e.NEAREST),m=g(M.logo,e.LINEAR)};let _=1;return p.level=0,p.size=(E,M,S,C)=>{let F=C&&c?c.a:null;if(c)for(let T of[c.a,c.b,l,i,h.a,h.b,u.a,u.b])T!==F&&oe(e,T);L=S,a=E,d=M,x=Pe[Math.min(p.level,2)][E<700?0:1],_=x/ge(E),y=Math.round(E/x),b=Math.round(M/x),t.width=Math.round(E*S),t.height=Math.round(M*S),c=N(e,y,b,...o,e.NEAREST),l=O(e,y,b,...o,e.NEAREST),i=O(e,y,b,...o,e.NEAREST),h=N(e,y,b,...o,e.NEAREST),u=w(y*2,b*2),p.nx=y,p.ny=b,F&&(s.move(c.a,{S:F}),oe(e,F))},p.clear=()=>{for(let E of[c.a,c.b])e.bindFramebuffer(e.FRAMEBUFFER,E.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},p.tick=()=>{let E=[0,0,1,0],M=Math.max(3,Math.round(p.steps/_)),S=p.flat/_,C=p.tension/_**3,F=p.blend*p.steps/M/_**2,T=[],$=[];for(let P=0;P<4;P++){let D=p.pours[P];T.push(D?[D.x/a*y,(1-D.y/d)*b,D.r/x,D.rate*p.steps/M]:E),$.push(D?D.c:[0,0,0])}for(let P=0;P<M;P++)s.press(l,{S:c.a,W:v,flat_:S,ten:C}),s.flux(i,{P:l,W:v,g:p.gravity,hc:p.edge}),s.step(c.b,{S:c.a,F:i,W:v,mix_:F,keep:p.keep,s0:T[0],s1:T[1],s2:T[2],s3:T[3],c0:$[0],c1:$[1],c2:$[2],c3:$[3]}),c.swap()},p.show=()=>{s.grow(h.a,{S:c.a,W:v});for(let E=0;E<2;E++)s.grow(h.b,{S:h.a,W:v}),h.swap();for(let E=0;E<(_>1.5?1:2);E++)s.soften(h.b,{S:h.a}),h.swap();s.smooth(u.a,{S:h.a}),s.show(null,{C:u.a,G:u.b,L:m,A:Q,px:[1/a,1/d],sun:p.sun,cell:ge(a),slope:1/_,logo:p.logo},t.width,t.height)},p}var Ge={so:[[29,"M20 24 Q24 34 30 46"],[31,"M80 20 Q79 66 34 85"]],gi:[[23,"M13 40 L67 33"],[25,"M11 70 L84 61"],[26,"M39 15 Q45 54 52 88"],[15,"M80 12 L85 22"],[15,"M98 6 L103 16"]],ka:[[26,"M15 37 L80 37 Q82 72 73 82 Q69 86 60 83"],[28,"M46 15 Q48 64 20 86"]]},ye=["so","so","gi","ka"];function Ee(t,n,e,o,r){t.save(),t.translate(e,o),t.scale(r/100,r/100),t.lineCap="round",t.lineJoin="round";for(let[s,c]of Ge[n])t.lineWidth=s,t.stroke(new Path2D(c));t.restore()}function K(t,n,e,o){t.save(),t.shadowColor=e,t.shadowBlur=n*2,t.shadowOffsetX=8e3,t.fillStyle=e,t.strokeStyle=e;let s=t.getTransform();t.setTransform(s.a,s.b,s.c,s.d,s.e-8e3,s.f),o(),t.restore()}function se(t,n,e,o,r,s,c){let l=document.createElement("canvas");l.width=e,l.height=o;let i=l.getContext("2d",{willReadFrequently:!0});i.scale(e/t,o/n),i.fillStyle="#f00",i.strokeStyle="#f00",s(i);let v=i.getImageData(0,0,e,o),m=v.data;for(let a=0;a<o;a++)for(let d=0;d<e;d++){let x=(a*e+d)*4,y=.5+.25*Math.sin(d*.21+2*Math.sin(a*.031))+.25*Math.sin(d*.083+a*.037+1.7);m[x]=m[x+3]>127?255:0,m[x+1]=y*255,m[x+2]=Math.max(0,Math.min(1,c?c((d+.5)/e*t,(a+.5)/o*n):0))*255,m[x+3]=255}i.putImageData(v,0,0);let h=document.createElement("canvas"),u=Math.min(r,1.5);return h.width=Math.round(t*u),h.height=Math.round(n*u),i=h.getContext("2d"),i.fillStyle="#000",i.fillRect(0,0,h.width,h.height),i.globalCompositeOperation="lighter",i.scale(u,u),K(i,1.6*u,"#f00",()=>s(i)),K(i,6.5*u,"#0f0",()=>s(i)),K(i,9*u,"#00f",()=>s(i)),{wall:l,logo:h}}var W=128,j=224,We=`
uniform sampler2D V, D;
uniform float level, weight, calm;
uniform vec4 jet, spin, hand;
void main(){
  vec2 px = 1.0 / vec2(textureSize(V, 0));
  vec2 v = texture(V, uv).rg;
  v = texture(V, uv - v * px).rg * calm;
  vec3 c = texture(D, uv).rgb;
  v.y -= weight * (c.r + c.g + c.b);
  vec2 p = gl_FragCoord.xy;
  // 注ぎ口の真下へ押す力
  vec2 j = (p - jet.xy) / vec2(jet.z, jet.z * 2.6);
  v.y -= jet.w * exp(-dot(j, j));
  // かき混ぜる匙。左右へ動きながら渦を作る
  vec2 s = p - spin.xy;
  v += spin.w * vec2(-s.y, s.x) / spin.z * exp(-dot(s, s) / (spin.z * spin.z));
  // 指でなでた向き
  vec2 h = p - hand.xy;
  v += hand.zw * exp(-dot(h, h) / 160.0);
  vec2 z = vec2(textureSize(V, 0));
  if (p.x < 1.0 || p.x > z.x - 1.0) v.x = 0.0;
  if (p.y < 1.0 || p.y > level * z.y - 1.0) v.y = 0.0;
  if (p.y > level * z.y) v = vec2(0.0);
  o = vec4(clamp(v, -5.0, 5.0), 0.0, 1.0);
}`,je=`
uniform sampler2D V;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(V, 0) - 1;
  float r = p.x < z.x ? texelFetch(V, p + ivec2(1, 0), 0).x : 0.0;
  float l = p.x > 0 ? texelFetch(V, p - ivec2(1, 0), 0).x : 0.0;
  float t = p.y < z.y ? texelFetch(V, p + ivec2(0, 1), 0).y : 0.0;
  float b = p.y > 0 ? texelFetch(V, p - ivec2(0, 1), 0).y : 0.0;
  o = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`,Ve=`
uniform sampler2D P, Q;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(P, 0) - 1;
  float s = texelFetch(P, min(p + ivec2(1, 0), z), 0).x + texelFetch(P, max(p - ivec2(1, 0), ivec2(0)), 0).x
          + texelFetch(P, min(p + ivec2(0, 1), z), 0).x + texelFetch(P, max(p - ivec2(0, 1), ivec2(0)), 0).x;
  o = vec4(0.25 * (s - texelFetch(Q, p, 0).x), 0.0, 0.0, 1.0);
}`,He=`
uniform sampler2D V, P;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(P, 0) - 1;
  vec2 g = 0.5 * vec2(
    texelFetch(P, min(p + ivec2(1, 0), z), 0).x - texelFetch(P, max(p - ivec2(1, 0), ivec2(0)), 0).x,
    texelFetch(P, min(p + ivec2(0, 1), z), 0).x - texelFetch(P, max(p - ivec2(0, 1), ivec2(0)), 0).x);
  o = vec4(texelFetch(V, p, 0).rg - g, 0.0, 1.0);
}`,Ye=`
uniform sampler2D V, D;
uniform float from, level, even, wipe;
uniform vec3 fill, mean;
uniform vec4 jet;
void main(){
  vec2 px = 1.0 / vec2(textureSize(D, 0));
  vec2 v = texture(V, uv).rg;
  vec3 c = texture(D, uv - v * px).rgb;
  // 新しく満ちた高さは、いま注いでいる物の色から始まる
  if (uv.y >= from) c = fill;
  if (jet.w > 0.0) {
    vec2 j = (gl_FragCoord.xy - jet.xy) / vec2(jet.z, jet.z * 2.0);
    c = mix(c, fill, 0.16 * exp(-dot(j, j)));
  }
  c = mix(c, mean, even * step(uv.y, level));
  o = vec4(c * wipe, 1.0);
}`,Qe=`
uniform vec3 low, high, mean;
uniform float part, mixed;
void main(){
  float y = uv.y + 0.012 * sin(uv.x * 7.0 + 0.6);
  vec3 c = mix(low, high, smoothstep(part * 0.30, part * 0.80, y));
  float a = 1.0 - smoothstep(part * 0.62, part * 1.75, y);
  c = c * a + mean * 0.35 * (1.0 - a) * (1.0 - smoothstep(part, 1.0, y));
  o = vec4(mix(c, mean, mixed), 1.0);
}`,Ke=`
uniform sampler2D D, I;
uniform mat3 A;
uniform float level, time, fizz, flow, flowx;
uniform vec3 mean, stream;
vec3 dye(vec3 c, float k){ return exp(-(A * c) * k); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 4375.5); }
void main(){
  vec2 p = vec2(uv.x * 1024.0, (1.0 - uv.y) * 1536.0);
  float u = (p.x - 510.0) / 283.0;
  float arc = sqrt(max(1.0 - u * u, 0.0));
  float in_ = smoothstep(1.0, 0.985, abs(u));
  float top = mix(1240.0, 248.0, level) + 13.0 * arc;
  float bot = 1218.0 + 50.0 * arc;
  float wet = in_ * smoothstep(top - 1.5, top + 1.5, p.y) * smoothstep(bot + 2.0, bot - 2.0, p.y) * step(0.004, level);
  vec3 col = vec3(1.0);
  vec4 ic = texture(I, vec2(uv.x, uv.y));
  vec2 bend = vec2(texture(I, uv + vec2(0.012, 0.0)).r - texture(I, uv - vec2(0.012, 0.0)).r,
                   texture(I, uv + vec2(0.0, 0.008)).r - texture(I, uv - vec2(0.0, 0.008)).r);
  vec2 g = vec2(0.5 + 0.5 * asin(clamp(u, -1.0, 1.0)) / 1.5708, (1255.0 - p.y) / 1005.0) + bend * vec2(0.10, 0.07);
  vec3 c = texture(D, clamp(g, vec2(0.004), vec2(0.996, max(level - 0.006, 0.004)))).rgb;
  float k = 3.7 * (0.42 + 0.58 * arc) * (1.0 - 0.58 * ic.r);
  vec3 T = dye(c, k);
  // 縁の近くは厚いガラスごしで少し沈む
  T *= 1.0 - 0.10 * smoothstep(0.90, 1.0, abs(u));
  if (fizz > 0.0) {
    for (int i = 0; i < 3; i++) {
      float s = 15.0 + 7.0 * float(i);
      vec2 q = p / s;
      q.y += time * (3.6 + float(i));
      vec2 id = floor(q);
      float h = hash(id + float(i) * 17.0);
      if (h > 0.90) {
        vec2 f = fract(q) - 0.5 - 0.22 * vec2(sin(time * 3.0 + h * 40.0), 0.0);
        float d = length(f) * s;
        float r = 1.8 + 2.4 * fract(h * 57.0);
        float ring = smoothstep(1.3, 0.0, abs(d - r));
        T = mix(T, vec3(1.0), 0.75 * smoothstep(r, r - 1.2, d) * fizz);
        T *= 1.0 - 0.34 * ring * fizz;
      }
    }
  }
  col = mix(col, T, wet);
  // 液面の輪
  if (level > 0.004 && level < 0.985) {
    float yb = mix(1240.0, 248.0, level);
    float e = abs(length(vec2(u, (p.y - yb) / 13.0)) - 1.0);
    vec3 cs = texture(D, vec2(0.5, max(level - 0.02, 0.0))).rgb;
    float disc = smoothstep(1.0, 0.94, length(vec2(u, (p.y - yb) / 13.0)));
    col *= mix(vec3(1.0), dye(cs, 1.6), disc * (1.0 - wet));
    col *= 1.0 - 0.42 * smoothstep(0.13, 0.0, e) * in_;
  }
  // 落ちてくる筋
  if (flow > 0.0) {
    float sx = (p.x - flowx - 1.6 * sin(p.y * 0.03 - time * 9.0)) / (11.0 - 4.0 * smoothstep(0.0, 900.0, p.y));
    float s = smoothstep(1.0, 0.8, abs(sx)) * step(p.y, top + 4.0) * flow;
    vec3 st = dye(stream, 1.5 * sqrt(max(1.0 - sx * sx, 0.0)));
    st *= 1.0 - 0.38 * smoothstep(0.45, 0.95, abs(sx));
    col = mix(col, st, s);
  }
  // 厚い底のガラスと、床へ落ちる影にも色が移る
  vec3 low = texture(D, vec2(0.5 + u * 0.4, 0.03)).rgb * step(0.02, level);
  float base = in_ * smoothstep(bot - 2.0, bot + 4.0, p.y) * smoothstep(1392.0 + 46.0 * arc, 1384.0 + 46.0 * arc, p.y);
  float band = 0.55 + 0.45 * sin(p.y * 0.075 + u * 2.0);
  col *= mix(vec3(1.0), dye(low, 2.0), base * (0.35 + 0.55 * band));
  float up = 1337.0 + (p.x - 792.0) * 0.235;
  float lo = 1415.0 + (p.x - 330.0) * 0.17;
  float sh = smoothstep(up - 4.0, up + 22.0, p.y) * smoothstep(lo + 14.0, lo - 10.0, p.y) * smoothstep(760.0, 800.0, p.x);
  float under = smoothstep(1388.0 + 46.0 * arc, 1396.0 + 46.0 * arc, p.y) * smoothstep(lo + 14.0, lo - 10.0, p.y) * smoothstep(300.0, 420.0, p.x) * smoothstep(800.0, 780.0, p.x);
  float away = 1.0 - smoothstep(840.0, 1000.0, p.x);
  col *= mix(vec3(1.0), dye(mean * smoothstep(0.0, 0.5, level), 2.6), max(sh * away, under * 0.8));
  o = vec4(col, 1.0);
}`,Je=[[515,170,750,232,772,275,708,455,535,410,470,300],[236,318,322,296,510,356,520,402,470,580,440,602,248,556,232,515],[540,480,762,524,774,540,735,732,698,768,480,698,452,676,490,560],[240,698,388,634,415,650,535,796,528,820,312,922,286,908,242,800],[362,934,598,828,632,842,726,1038,708,1060,492,1142,458,1128,358,960]];function we(t){let n=te(t);if(!n)return null;let{gl:e,soft:o}=n,r={};for(let[b,p]of Object.entries({move:We,div:je,push:Ve,free:He,tint:Ye,layer:Qe,show:Ke}))r[b]=I(e,p);let s=N(e,W,j,...o,e.LINEAR),c=N(e,W,j,...o,e.LINEAR),l=N(e,W,j,...o,e.NEAREST),i=O(e,W,j,...o,e.NEAREST),v=document.createElement("canvas");v.width=256,v.height=384;let m=v.getContext("2d");m.fillStyle="#000",m.fillRect(0,0,256,384),K(m,2.5,"#fff",()=>{for(let b of Je){m.beginPath();for(let p=0;p<b.length;p+=2)m.lineTo(b[p]/4,b[p+1]/4);m.fill()}});let h={tex:e.createTexture()};e.bindTexture(e.TEXTURE_2D,h.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,v),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);let u=[0,0,1,0],a={level:0,time:0,plan:[],mean:[0,0,0],fizz:0,spin:0,even:0,hand:u,busy:!1},d=0,x=0,y=0;return a.pour=(b,p,w)=>{a.mean=[0,1,2].map(_=>b.reduce((E,M)=>E+M[_],0)/b.length*p),a.fizz=w?1:0,a.even=0,y=0;let g=p/b.length;a.plan=[{s:a.level>.01?.45:.01,to:0,drain:!0}];let L=0;b.forEach(_=>{L+=g,a.plan.push({s:.75,to:L,c:_,w:.1})}),a.plan.push({s:.25,to:L,rest:!0}),a.plan.push({s:1.9,to:1,c:[0,0,0],w:.27}),d=0,x=a.level,a.busy=!0},a.settle=(b,p,w,g)=>{a.plan=[],a.level=1,a.flow=0,a.busy=!1,a.fizz=w?1:0,a.even=g?.03:0,a.mean=[0,1,2].map(L=>b.reduce((_,E)=>_+E[L],0)/b.length*p),r.layer(c.a,{low:b[0],high:b[b.length-1],part:p,mixed:g?1:0,mean:a.mean}),a.show()},a.stir=()=>{y=1.9},a.tick=b=>{a.time+=b;let p=2,w=[0,0,0],g=u,L=1;a.flow=0;let _=a.plan[0];if(_){d+=b;let M=Math.min(1,d/_.s),S=a.level;a.level=x+(_.to-x)*(_.drain?M*M:M),_.c&&(p=S-.004,w=_.c,a.flow=Math.min(1,d*12)*(M<.97?1:0),a.stream=_.c,g=[W*.4,Math.max(a.level*j-9,3),7,_.w*(1-.35*M)]),M>=1&&(_.drain&&(L=0),x=_.to,d=0,a.plan.shift(),a.plan.length||(a.busy=!1))}let E=u;if(y>0){y-=b;let M=(1.9-y)*5.2;E=[W*(.5+.26*Math.sin(M)),j*(.16+.42*(1.9-y)/1.9),34,.6*Math.min(1,y*3)*(Math.sin(M*.5)>0?1:-1)],a.even=y<.9?.05:.004,y<=0&&(a.even=.03)}r.move(s.b,{V:s.a,D:c.a,level:a.level,weight:.045,calm:.985,jet:g,spin:E,hand:a.hand}),s.swap(),a.hand=u,r.div(i,{V:s.a});for(let M=0;M<(a.light?16:30);M++)r.push(l.b,{P:l.a,Q:i}),l.swap();r.free(s.b,{V:s.a,P:l.a}),s.swap(),r.tint(c.b,{V:s.a,D:c.a,from:p,level:a.level,even:a.even,wipe:L,fill:w,mean:a.mean,jet:g}),c.swap()},a.size=(b,p)=>{t.width=b,t.height=p},a.show=()=>{r.show(null,{D:c.a,I:h,A:Q,level:a.level,time:a.time%100,fizz:a.fizz*Math.max(0,Math.min(1,(a.level-.4)*3)),flow:a.flow||0,flowx:455,mean:a.mean,stream:a.stream||[0,0,0]},t.width,t.height)},a}function Te(t,n){let e=t.getContext("2d"),o=n.map(h=>{let u=new Image;return u.src=h,u}),r=[[.1,0,1,-7],[.245,0,.92,5],[.17,.8,.94,11],[.76,0,1,4],[.905,0,.94,-9],[.835,.82,.9,14]],s=[[.17,0,1,-7],[.5,0,.96,5],[.83,0,1,-4],[.32,.82,.94,12],[.68,.8,.96,-9],[.52,1.6,.9,6]],c=s.map(()=>({y:null,v:0,a:0,hit:0})),l=0,i=0,v=1,m={level:1,color:"#f76",deep:"#c30",moving:!0};return m.size=(h,u,a)=>{l=h,i=u,v=a,t.width=h*a,t.height=u*a},m.draw=(h,u)=>{let a=l<760,d=a?s:r,x=a?l*.31:Math.min(l*.145,i*.27),y=i-(a?10:14),b=i+30-m.level*(i+110);e.setTransform(v,0,0,v,0,0),e.globalCompositeOperation="source-over",e.fillStyle="#fff",e.fillRect(0,0,l,i);let p=w=>b+Math.sin(w*.006+h*1.3)*7+Math.sin(w*.013-h*1.9)*4;if(m.moving=m.level>.001,d.forEach((w,g)=>{let L=o[g%o.length];if(!L.complete||!L.naturalWidth)return;let _=x*w[2],E=_*L.naturalHeight/L.naturalWidth,M=w[0]*l,S=y-w[1]*x*.86-E/2,C=p(M)+E*(.22+.16*g%.5)+g*9,F=Math.min(S,C),T=c[g];(T.y===null||u)&&(T.y=F);let $=T.y;T.v=T.v*.74+(F-T.y)*.14,T.y+=T.v,T.y>S&&(T.v>1.2&&(T.hit=Math.min(1,T.v/14)),T.y=S,T.v*=-.32),T.hit*=.9,(Math.abs(T.y-$)>.05||T.hit>.01)&&(m.moving=!0);let P=Math.min(1,Math.max(0,(S-T.y)/160)),D=w[3]*(1-P)+(Math.sin(h*.9+g*1.7)*7+w[3]*-1.4)*P+Math.sin(h*46)*T.hit*5;e.save(),e.globalCompositeOperation="multiply",e.translate(M,T.y),e.rotate(D*Math.PI/180),e.drawImage(L,-_/2,-E/2,_,E),e.restore()}),b<i){let w=e.createLinearGradient(0,b,0,i);w.addColorStop(0,m.color),w.addColorStop(1,m.deep),e.globalCompositeOperation="multiply",e.fillStyle=w,e.beginPath(),e.moveTo(0,i);for(let g=0;g<=l+12;g+=12)e.lineTo(g,p(g));e.lineTo(l,i),e.fill(),e.globalCompositeOperation="source-over",e.save(),e.clip();for(let g=0;g<3;g++){let L=l*(.02+g*.36)+Math.sin(h*.35+g*2.1)*l*.02,_=l*(.16+.05*(g*7%3)),E=i*.34;for(let M=0;M<9;M++){let S=M/9*.5,C=e.createLinearGradient(0,b,0,i);C.addColorStop(0,"rgba(255,255,255,.050)"),C.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=C,e.beginPath(),e.moveTo(L+_*S,b-12),e.lineTo(L+_*(1-S),b-12),e.lineTo(L+_*(1.7-S*1.7)+E,i),e.lineTo(L+_*S*1.7+E,i),e.fill()}}for(let g=0;g<(a?12:26);g++){let L=g*.6180339%1,_=(h*(.05+.05*(g*.37%1))+g*.271)%1,E=i+20-_*(i-b+20),M=1.5+3.4*(g*.733%1);e.lineWidth=1.4,e.strokeStyle="rgba(255,255,255,.72)",e.beginPath(),e.arc(L*l+Math.sin(h*1.4+g)*6,E,M,0,7),e.stroke(),e.fillStyle="rgba(255,255,255,.28)",e.fill()}e.restore(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.75)",e.beginPath();for(let g=0;g<=l+12;g+=12)e.lineTo(g,p(g)+3);e.stroke(),e.lineWidth=1.5,e.strokeStyle=m.line,e.beginPath();for(let g=0;g<=l+12;g+=12)e.lineTo(g,p(g));e.stroke()}},m}var R=t=>document.querySelector(t),z=t=>[...document.querySelectorAll(t)],U=matchMedia("(prefers-reduced-motion: reduce)").matches,pe=()=>Math.min(devicePixelRatio||1,2),k=[{name:"ざくろ",c:[1,0,0],css:"var(--red)"},{name:"ゆず",c:[0,1,0],css:"var(--yellow)"},{name:"キウイ",c:[0,0,1],css:"var(--green)"}],_e={"01":["夕焼けの色","ゆうやけ","甘ずっぱさのあとに、ゆずの皮の香りが抜けます。はじめての人に、いちばんすすめている組み合わせです。"],12:["若葉の色","わかば","キウイのとろみに、ゆずの香り。炭酸水で割ると、後味が軽くなります。"],"02":["紅茶の色","こうちゃ","ざくろの渋みとキウイの甘みで、色も飲み口も紅茶に近づきます。水で濃いめに割るのがおすすめです。"],0:["ざくろの色","ざくろ","1つだけで飲むなら、濃いめがおすすめ。氷が溶けても渋みが残ります。"],1:["ゆずの色","ゆず","1つだけで飲むなら、うすめでも香りが立ちます。寒い日はお湯で割っても。"],2:["キウイの色","キウイ","1つだけで飲むなら、炭酸水で。種の粒が泡にのって上がります。"]},Me={1:1480,2:2760,3:3960},f={pick:[0,1],one:0,ratio:5,soda:0,set:2,qty:1},J=t=>t.toLocaleString("ja-JP")+"円",q=(t="と")=>f.pick.map(n=>k[n].name).join(t),le=()=>[...f.pick].sort().join("");function V(t,n){let e=[0,0,0];return f.pick.forEach(o=>e[o]+=t/f.pick.length),[0,1,2].map(o=>Math.exp(-n*e.reduce((r,s,c)=>r+s*Q[c*3+o],0)))}var H=t=>`rgb(${t.map(n=>Math.round(n*255)).join(" ")})`,fe=t=>t.map(n=>n<=.03928?n/12.92:((n+.055)/1.055)**2.4).reduce((n,e,o)=>n+e*[.2126,.7152,.0722][o],0),Ze=fe([42/255,16/255,20/255]);function Le(){let t=1/(1+f.ratio),n=3.7,e=V(t,n);for(;(fe(e)+.05)/(Ze+.05)<4.6&&n>.6;)n-=.1,e=V(t,n);let o=3.7,r=e;for(;1.05/(fe(r)+.05)<4.6&&o<60;)o+=.8,r=V(t,o).map(c=>c*Math.max(.42,1-(o-3.7)*.03));let s=document.documentElement.style;s.setProperty("--mix",H(e)),s.setProperty("--mix-deep",H(r)),s.setProperty("--mix-pale",H(e.map(c=>1-(1-c)*.17))),f.mix=e}var A=(t,n)=>z(t).forEach(e=>e.textContent=n),et={3:["大さじ3","大さじ1と小さじ1と1/2"],5:["大さじ2","大さじ1"],8:["大さじ1と小さじ1","小さじ2"]};function Y(){let t=f.pick.length===2,n=180/(1+f.ratio),e=180-n,o=f.soda?"炭酸水":"水",r=_e[le()];R("#blend-h").innerHTML=t?`<span>${q()}</span>を混ぜると、<br><span data-color-name>${r[0]}</span>。`:`<span>${q()}</span>だけなら、<br><span data-color-name>${r[0]}</span>。`,A("[data-pair-text]",r[2]),A("[data-ml-water]",e),A("[data-ml-syrup]",n),A("[data-water-name]",o);let[s,c]=et[f.ratio];A("[data-recipe]",t?`氷を入れたグラスに、${k[f.pick[0]].name}と${k[f.pick[1]].name}を${c}ずつ（合わせて${n}mL）。上から${o}を${e}mL注いで、底から混ぜます。`:`氷を入れたグラスに、${q()}を${s}（${n}mL）。上から${o}を${e}mL注いで、底から混ぜます。`),R("#tumbler").style.setProperty("--syrup",(1002/1536*100/(1+f.ratio)).toFixed(2)+"%"),z(".fruit").forEach(l=>{let i=f.pick.includes(+l.dataset.fruit);l.classList.toggle("on",i);let v=l.querySelector(".add"),m=i&&f.pick.length===1;v.setAttribute("aria-pressed",i),v.disabled=m,v.firstElementChild.textContent=i?"選んでいます":"これを混ぜる";let h=k[+l.dataset.fruit].name;v.setAttribute("aria-label",m?`${h}を選んでいます`:`${h}を${i?"外す":"混ぜる"}`)}),z("[data-dots]").forEach(l=>l.innerHTML=[...new Set(ue())].map(i=>`<i style="--c:${k[i].css}"></i>`).join("")),ot()}function ue(){return f.set===3?[0,1,2]:f.set===1?[f.one]:f.pick.length===2?f.pick:[f.pick[0],f.pick[0]]}function tt(){let t=ue(),n=[...new Set(t)].map(e=>`${k[e].name}${t.filter(o=>o===e).length*f.qty}本`).join("・");return f.set>1&&f.qty>1?`${n}（${f.set}本組を${f.qty}組）`:n}function ot(){let t=Me[f.set]*f.qty,n=t>=5500?0:660,e=ue(),o=[...new Set(e)],r=180/(1+f.ratio),s=Math.floor(200*f.set*f.qty/r),c={3:"濃いめ",5:"ふつう",8:"うすめ"}[f.ratio],l=f.pick.length===1;f.total=t+n,f.ship=n,A("[data-set-1]",`${k[f.one].name}（下で選べます）`),A("[data-set-2]",l?`${q()}を2本`:f.pick.map(u=>k[u].name).join("・")),A("[data-sum-item]",J(t)),A("[data-sum-ship]",n?J(n):"0円"),A("[data-sum-all]",J(f.total)),A("[data-cups]",`「${c}」の濃さ（1杯に${r}mL）で約${s}杯。商品だけなら1杯あたり約${Math.round(t/s)}円です。`),A("[data-price-pair]",f.set===3?"3つの味":f.set===1?`${k[f.one].name}1本`:l?`${q()}2本`:q());let i=`${q()}を「${c}」で割った色`,v=f.set===2||f.set===1&&l&&f.pick[0]===f.one;A("[data-price-lead]",v?`上で選んだ味と濃さを、そのまま持ってきました。ここの色は、${i}です。`:`いま選んでいるのは、${f.set===3?"3つの味を1本ずつ":k[f.one].name+"1本"}です。ここの色は、上で試した${i}です。`),A("[data-head-buy]",`${f.set}本 ${J(Me[f.set])}`),A("[data-end-buy]",f.set===3?"3本ぜんぶを買う":f.set===1?`${k[f.one].name}1本を買う`:l?`${q()}2本を買う`:`${q()}を買う`),R("#qty").textContent=f.qty,R(".ones").hidden=f.set!==1,R(`input[name=one][value="${f.one}"]`).checked=!0;let m=R("#shelf"),h=R('[data-bottle="twin"]');if(m.dataset.n=e.length,z(".bottle").forEach(u=>u.classList.toggle("off",!o.includes(+u.dataset.bottle))),h.classList.toggle("off",o.length===e.length),o.length<e.length){let u=R(`[data-bottle="${e[0]}"]`);h.querySelector("img").src=u.querySelector("img").src,h.querySelector("b").textContent=k[e[0]].name}R(`input[name=set][value="${f.set}"]`).checked=!0}var Se=[];function re(t,n,e="80px"){let o={el:t,step:n,seen:!1,last:0};return Se.push(o),new IntersectionObserver(r=>{o.seen=r[r.length-1].isIntersecting,o.seen&&B()},{rootMargin:e}).observe(t),o}var ae=!1;function B(){ae||(ae=!0,requestAnimationFrame(Fe))}var ne=0;function Fe(t){let n=ne?Math.min((t-ne)/1e3,.1):.016666666666666666;ne=t;let e=!1;for(let o of Se)o.seen&&o.step(n,t/1e3)&&(e=!0);ae=e&&!document.hidden,ae?requestAnimationFrame(Fe):ne=0}document.addEventListener("visibilitychange",B);function me(t){let n=[],e=12;return o=>{if(e-- >0||(n.push(o*1e3),n.length<30))return;let r=n.reduce((c,l)=>c+l)/30,s=Math.sqrt(n.reduce((c,l)=>c+(l-r)**2,0)/30);n=[],r>22&&t(r>30&&r<36&&s<3)}}function ke(t,n){let e=null;try{e=be(t)}catch{e=null}if(!e)return null;let o=0,r=0,s=0,c=0,l=0,i=null,v=pe(),m=0,h=0,u=!1,a={f:e};a.fit=()=>{let p=t.getBoundingClientRect();return Math.abs(p.width-o)<2&&Math.abs(p.height-r)<90&&o?!1:(o=p.width,r=p.height,e.size(o,r,v),e.art((...w)=>n.art(...w)),!0)},a.restart=()=>{e.clear(),s=0,l=0,c=0,B()},a.redraw=()=>{e.art((...p)=>n.art(...p)),a.restart()},a.clear=()=>{e.clear(),s=99,l=0,c=0,B()};let d=()=>{s+=1/60;let p=n.script(s,o,r);e.pours=p.pours,e.gravity=p.g,e.flat=p.flat,h=i?2.2:Math.max(0,h-1/60),e.edge=h>0?.3:p.edge,h>0&&p.lean&&(e.gravity=[0,Math.min(p.g[1],p.lean)]),i&&(i.t+=1/60,e.pours=e.pours.concat({x:i.x,y:i.y,r:n.r(o),rate:.02+Math.min(i.t,1)*.012,c:i.c}),l+=1),e.keep=l>420?.99992:1,e.tick(),c=e.pours.length?0:c+1/60};a.lower=p=>{e.level=p,v=Math.min(v,p?1:v),e.size(o,r,v,!0),e.art((...w)=>n.art(...w)),e.show()};let x=me(p=>{if(e.level>=2){if(p)return;u=!0,n.still();return}a.lower(v>1?e.level+1:2)});a.step=p=>{if(u)return!1;m=Math.min(m+p*60,2);let w=0;for(;m>=.98;)d(),m=Math.max(0,m-1),w++;return w&&e.show(),x(p),!u&&c<4.5},a.drip=(p,w)=>{let g={x:p*o,y:2,t:0,c:w};i=g,setTimeout(()=>{i===g&&(i=null)},900),B()};let y=p=>{let w=t.getBoundingClientRect();return[p.clientX-w.left,p.clientY-w.top]};t.addEventListener("pointerdown",p=>{if(p.button)return;let[w,g]=y(p);i={x:w,y:g,t:0,c:n.color(w,o)},p.pointerType==="mouse"&&t.setPointerCapture(p.pointerId),B()}),t.addEventListener("pointermove",p=>{i&&([i.x,i.y]=y(p))});let b=()=>{if(!i)return;let p=i,w=Math.max(0,.28-i.t)*1e3;setTimeout(()=>{i===p&&(i=null)},w)};for(let p of["pointerup","pointercancel","pointerleave"])t.addEventListener(p,b);return a}var Z=t=>{let n=Math.max(0,Math.min(1,t));return n*n*(3-2*n)},ie=0;function nt(){let t=R("#film"),n=R(".hero"),e=()=>{Ae(t,at(n),"hero-film still"),n.classList.add("fixed")};if(U){e();return}let o=ke(t,{still:e,r:r=>r<700?34:52,color:()=>k[ie].c,art:(r,s,c,l,i)=>{let v=n.clientHeight,m=r<v*1.05,h=R(".hero-copy").getBoundingClientRect(),u=t.getBoundingClientRect(),a=v*(m?.075:.105),d=h.top-u.top-a-(m?26:Math.min(74,v*.085)),x=m?Math.min(r*.445,d/2.02):Math.min(r*.232,d),y=m?1.05:1.02,b=m?2:4,p=(r-x*y*b)/2-x*.02,w=h.left-u.left-(m?10:30),g=h.right-u.left+(m?10:20),L=h.top-u.top-(m?24:40),_=F=>Math.max(0,Math.min(1,F)),E=R(".pick").getBoundingClientRect(),M=[E.left-u.left-22,E.right-u.left+22,E.top-u.top-18-((parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--k"))||1)-1)*90,E.bottom-u.top+12],S=(F,T,$,P,D,ve,G)=>{let de=Math.max($+G-F,F-P+G,0),xe=Math.max(D+G-T,T-ve+G,0);return F>$&&F<P&&T>D&&T<ve&&de*de+xe*xe<G*G?1:0},C=(F,T)=>S(F,T,...M,34)+S(F,T,w,g,L,s+99,m?26:46);return se(r,s,c,l,i,F=>{ye.forEach((T,$)=>Ee(F,T,p+$%b*x*y,a+Math.floor($/b)*x*1.05,x))},(F,T)=>_((T-L+105)/95)*.5*_((F-w)/8)*_((g-F)/8)+C(F,T)+_((T-s+70)/60))},script:(r,s)=>{let c=[],l=Math.max(.5,Math.min(1,n.clientHeight/(s<700?720:790))),i=Math.sin,v=[1,0,0],m=[0,1,0],h=s<700?1.12:1;r<2.4&&c.push({x:s*(.1+.06*i(r*2.6)),y:0,r:s*.1*h,rate:.03,c:v}),r>.25&&r<2.8&&c.push({x:s*(.36+.07*i(r*2.1)),y:0,r:s*.09*h,rate:.029,c:v}),r>.8&&r<3.4&&c.push({x:s*(.9+.06*i(r*2.4)),y:0,r:s*.1*h,rate:.03,c:m}),r>1.1&&r<3.6&&c.push({x:s*(.64+.06*i(r*2)),y:0,r:s*.09*h,rate:.03,c:m}),c.forEach(a=>a.rate*=l);let u=Z((r-2.9)/1.6);return{pours:c,g:[0,-.13+.12*u],flat:.012+.052*u,edge:.3+.9*Z((r-4)/1.2),lean:-.05}}});if(!o){e();return}o.fit(),re(t,o.step),window.__hero=o,addEventListener("resize",()=>{o.fit()&&o.restart()}),z("input[name=pour]").forEach(r=>r.addEventListener("change",()=>{ie=+r.value,o.drip([.22,.9,.55][ie],k[ie].c)})),R("#wipe").addEventListener("click",o.clear)}var it=[["hero_sp",1.15,!0],["hero_tab",.727,!0],["hero_sp_low",.688,!0],["hero_pc",.37,!1],["hero_pc_mid",.273,!1],["hero_pc_low",.19,!1]];function at(t){let n=innerWidth,e=n<t.clientHeight*1.05,o=R(".hero-copy").getBoundingClientRect().top-t.getBoundingClientRect().top,r=it.filter(c=>c[2]===e);return`assets/${(r.find(c=>c[1]*n<=o*1.02)||r[r.length-1])[0]}.webp`}function Ae(t,n,e){let o=new Image;return o.alt=t.getAttribute("aria-label")||"",o.className=e,o.onload=()=>{if(U||!t.width||e.indexOf("hero")<0){t.replaceWith(o);return}o.style.animation="rise .7s both",t.after(o),setTimeout(()=>t.remove(),750)},o.src=n,o}var ee=null;function rt(){let t=R("#blend"),n=null,e=()=>`assets/blend_${le()}_${innerWidth<700?"sp":"pc"}.webp`,o=()=>{n=Ae(t,e(),"blend-film still"),ee={again:()=>n.src=e()}};if(U){o();return}let r=ke(t,{still:o,r:l=>l<700?30:46,color:(l,i)=>k[f.pick[l<i/2?0:f.pick.length-1]].c,art:(l,i,v,m,h)=>{let u=_e[le()][1],a=Math.min(i*.6,l*.88/u.length);return se(l,i,v,m,h,d=>{d.font=`900 ${a}px Round, sans-serif`,d.textAlign="center",d.textBaseline="alphabetic",d.lineJoin="round",d.lineWidth=a*.045,d.strokeText(u,l/2,i*.5+a*.36),d.fillText(u,l/2,i*.5+a*.36)},(d,x)=>{let y=d/l*9,b=i*(.455+.03*Math.sin(y*2.1+(x>i/2?1.4:0))-.012*Math.sin(y*4.7));return Math.abs(x-i/2)>b?1:0})},script:(l,i,v)=>{let m=[],h=k[f.pick[0]].c,u=k[f.pick[f.pick.length-1]].c,a=Math.max(v*.13,i*.034),d=1-(1-Math.min(1,l/3.2))**1.35;if(l<3.6){let x=.27*Math.sin(l*5.2),y=.56*d;m.push({x:i*y,y:v*(.5+x),r:a,rate:.033,c:h}),m.push({x:i*(1-y),y:v*(.5-x),r:a,rate:.033,c:u}),m.push({x:i*Math.max(0,y-.1),y:v*(.5-x),r:a,rate:.028,c:h}),m.push({x:i*Math.min(1,1.1-y),y:v*(.5+x),r:a,rate:.028,c:u})}return{pours:m,g:[0,0],flat:.055,edge:.3+1.2*Z((l-3.7)/.5)}}});if(!r){o();return}ee=r,r.f.blend=.055;let s=!1,c=()=>{s||(s=!0,document.fonts.load("900 80px Round","ゆうやけわかばこうちゃざくろキウイ").finally(()=>{r.fit(),re(t,r.step,"-20% 0px")}))};new IntersectionObserver((l,i)=>{l.some(v=>v.isIntersecting)&&(i.disconnect(),c())},{rootMargin:"400px"}).observe(t),addEventListener("resize",()=>{s&&r.fit()&&r.restart()}),r.again=()=>{s&&r.redraw()}}var X=null;function ct(){let t=R("#glass"),n=R("#tumbler"),e=U,o=null;try{o=we(t)}catch{o=null}let r=()=>f.pick.map(u=>k[u].c);if(!o){n.classList.add("full");let u=document.createElement("div");u.style.cssText="position:absolute;left:22.3%;right:22.7%;top:16.6%;bottom:17.6%;background:var(--mix);mix-blend-mode:multiply;border-radius:0 0 40% 40%/0 0 6% 6%",t.replaceWith(u),R("#wari").classList.add("fixed"),A("[data-glass-note]","シロップは水より重いので、先に注ぐと底にたまります。飲む前に、底からよく混ぜてください。グラスは混ぜた後の色です。");return}let s=()=>{let u=n.getBoundingClientRect(),a=Math.min(c?1:pe(),1100/u.height);o.size(Math.round(u.width*a),Math.round(u.height*a))},c=0;s(),o.show();let l=!1,i=0;X={pour:()=>{if(l){if(i=0,e){o.settle(r(),1/(1+f.ratio),f.soda,!1),n.classList.add("full");return}o.pour(r(),1/(1+f.ratio),f.soda),n.classList.remove("full"),B()}},stir:()=>{if(i=0,e){o.settle(r(),1/(1+f.ratio),f.soda,!0);return}o.stir(),B()},g:o};let v=0,m=me(u=>{c+=1,c===1?s():c===2?o.light=!0:u||(e=!0,o.settle(r(),1/(1+f.ratio),f.soda,o.even>0),n.classList.add("full"))});re(n,u=>{if(!l||e)return!1;v=Math.min(v+u*60,2);let a=0;for(;v>=.98;)o.tick(1/60),v=Math.max(0,v-1),a++;return m(u),e?!1:(a&&o.show(),n.classList.toggle("full",o.level>.985),i+=u,i<(o.fizz?20:9))}),new IntersectionObserver((u,a)=>{u.some(d=>d.isIntersecting)&&(a.disconnect(),l=!0,X.pour())},{threshold:.45}).observe(n);let h=null;n.addEventListener("pointermove",u=>{let a=n.getBoundingClientRect(),d=(u.clientX-a.left)/a.width*1024,x=(u.clientY-a.top)/a.height*1536;if(h&&l&&!e&&d>200&&d<820&&x>230&&x<1290){let y=Math.max(-1.6,Math.min(1.6,(d-h[0])/26)),b=Math.max(-1.6,Math.min(1.6,(h[1]-x)/26));o.hand=[(d-228)/564*128,(1255-x)/1005*224,y,b],i=0,B()}h=[d,x]}),n.addEventListener("pointerleave",()=>h=null),addEventListener("resize",()=>{s(),o.show()}),R("#stir").addEventListener("click",X.stir),R("#again").addEventListener("click",X.pour)}var Re=[[70,26,.55],[205,17,.28],[330,34,.95],[520,20,.4],[690,28,.66],[905,18,.3],[1060,38,.84],[1250,22,.48],[1385,26,.68]];function st(){let t=R(".price-drip"),n=R("#drip"),e=()=>{let o=innerWidth<700,r=innerWidth,s=t.getBoundingClientRect().height;t.setAttribute("viewBox",`0 0 ${r} ${s}`);let c=t.getBoundingClientRect().top,l=U?1:Z((innerHeight-c)/(innerHeight*.75)),i=o?Re.filter((h,u)=>u%2===0):Re,v="M0 0",m=0;i.forEach(([h,u,a],d)=>{let x=h/1440*r,y=o?u*.62:u,b=6+(s-20-y)*a*(.12+.88*Math.min(1,l*(1.1+d%3*.25))),p=Math.min(y*1.9,b),w=Math.min(y*1.12,b),g=1-.14*Math.max(0,Math.min(1,(b-y)/(y*2)));v+=` L${Math.max(m,x-p-y)} 0 C${x-y*1.1} 0 ${x-y*g} ${p*.5} ${x-y*g} ${Math.min(p,b)}`,v+=` L${x-y} ${b} A${y} ${w} 0 0 0 ${x+y} ${b} L${x+y*g} ${Math.min(p,b)}`,v+=` C${x+y*g} ${p*.5} ${x+y*1.1} 0 ${x+p+y} 0`,m=x+p+y}),n.setAttribute("d",v+` L${r} 0 Z`)};return e(),e}function lt(){let t=R("#last"),n=R("#end"),e=R(".end-text"),o=Te(t,[0,1,2,3,4,5].map(l=>`assets/ice${l}.webp`)),r=!1,s=()=>o.size(t.clientWidth,t.clientHeight,r?1:Math.min(pe(),1.5)),c=me(()=>{r||(r=!0,s())});s(),addEventListener("resize",()=>{s(),B()}),re(n,(l,i)=>{U||c(l);let v=n.getBoundingClientRect(),m=Math.max(1,v.height-innerHeight),h=U?1:Math.max(0,Math.min(1,(innerHeight*.3-v.top)/(m+innerHeight*.3)));return o.level=1-Z(h/.8),o.color=H(V(1/6,2.1)),o.deep=H(V(1/6,5.2)),o.line=H(V(1/6,7)),o.draw(i,U),e.classList.toggle("on",o.level<.42),o.moving})}function he(t){Le(),Y(),t==="pick"&&ee&&ee.again(),t!=="money"&&X&&X.pour(),B()}z(".add").forEach(t=>t.addEventListener("click",()=>{let n=+t.dataset.add;if(f.pick.includes(n)){if(f.pick.length===1)return;f.pick=f.pick.filter(e=>e!==n),f.set===2&&(f.set=1)}else f.pick.push(n),f.pick.length>2&&f.pick.shift(),f.set===1&&f.pick.length===2&&(f.set=2);f.pick.includes(f.one)||(f.one=f.pick[0]),he("pick")}));z("input[name=ratio]").forEach(t=>t.addEventListener("change",()=>{f.ratio=+t.value,he("glass")}));z("input[name=soda]").forEach(t=>t.addEventListener("change",()=>{f.soda=+t.value,he("glass")}));z("input[name=set]").forEach(t=>t.addEventListener("change",()=>{f.set=+t.value,Y()}));z("input[name=one]").forEach(t=>t.addEventListener("change",()=>{f.one=+t.value,Y()}));z("[data-want]").forEach(t=>t.addEventListener("click",()=>{f.set=+t.dataset.want,Y()}));z("[data-q]").forEach(t=>t.addEventListener("click",()=>{f.qty=Math.max(1,Math.min(12,f.qty+ +t.dataset.q)),Y()}));z("[data-open]").forEach(t=>t.addEventListener("click",()=>R("#"+t.dataset.open).showModal()));z("[data-close]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close()));z("dialog").forEach(t=>t.addEventListener("click",n=>{if(n.target===t){let e=t.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&t.close()}}));var ce=t=>{z("#buy [data-step]").forEach(e=>e.hidden=+e.dataset.step!==t);let n=R(`#buy [data-step="${t}"] h2`);t>1&&n.focus(),R("#buy").scrollTop=0},ze=()=>`${tt()}
合計 ${J(f.total)}（${f.ship?"送料込み":"送料0円"}）`;R("#order").addEventListener("submit",t=>{t.preventDefault(),A("[data-buy-now]",ze()),ce(1),R("#buy").showModal()});R("#send").addEventListener("submit",t=>{t.preventDefault();let n=t.target,e=[],o={name:"お名前",mail:"メール",zip:"郵便番号",addr:"住所"};for(let c in o){let l=n.elements[c].value.trim(),i=c==="mail"?!n.elements[c].validity.typeMismatch&&/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(l):c==="zip"?/^\d{3}-?\d{4}$/.test(l.normalize("NFKC")):l.length>0;n.elements[c].setAttribute("aria-invalid",!i),i||e.push(c)}if(e.length){R("[data-err]").textContent=`${e.map(c=>o[c]).join("・")}を確かめてください。`,n.elements[e[0]].focus();return}R("[data-err]").textContent="";let r=R("[data-check]");r.textContent="";let s=[["ご注文",ze()],...Object.keys(o).map(c=>[o[c],n.elements[c].value.trim()])];for(let[c,l]of s){let i=document.createElement("div");i.append(Object.assign(document.createElement("dt"),{textContent:c}),Object.assign(document.createElement("dd"),{textContent:l})),r.append(i)}ce(2)});R("#send").addEventListener("input",t=>{t.target.removeAttribute("aria-invalid"),R('#send [aria-invalid="true"]')||(R("[data-err]").textContent="")});R("[data-back]").addEventListener("click",()=>ce(1));R("[data-done]").addEventListener("click",()=>{R("#send").reset(),ce(3)});Le();Y();nt();rt();ct();window.__cup=X;window.__band=ee;var Ce=st();lt();addEventListener("scroll",()=>{Ce(),B()},{passive:!0});addEventListener("resize",Ce);})();
