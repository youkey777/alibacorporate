(()=>{var Je=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function le(t,n){let e=t.getContext("webgl2",Object.assign({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"},n));if(!e)return null;let o=e.getExtension("EXT_color_buffer_float"),i=e.getExtension("EXT_color_buffer_half_float");if(!o&&!i)return null;e.bindVertexArray(e.createVertexArray()),e.disable(e.BLEND);let s=(v,r)=>{let x=G(e,4,4,v,r,e.NEAREST),m=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return fe(e,x),m},a=s(e.RGBA32F,e.FLOAT)?[e.RGBA32F,e.FLOAT]:[e.RGBA16F,e.HALF_FLOAT];return s(...a)?{gl:e,deep:a,soft:[e.RGBA16F,e.HALF_FLOAT]}:null}function G(t,n,e,o,i,s){let a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,o,n,e,0,t.RGBA,i,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let v=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,v),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0),t.viewport(0,0,n,e),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),{tex:a,fb:v,w:n,h:e}}function fe(t,n){t.deleteTexture(n.tex),t.deleteFramebuffer(n.fb)}function Q(t,n,e,o,i,s){let a={a:G(t,n,e,o,i,s),b:G(t,n,e,o,i,s)};return a.swap=()=>{let v=a.a;a.a=a.b,a.b=v},a}function q(t,n){let e=(r,x)=>{let m=t.createShader(r);return t.shaderSource(m,x),t.compileShader(m),m},o=t.createProgram(),i=e(t.VERTEX_SHADER,Je),s=e(t.FRAGMENT_SHADER,`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
layout(location = 0) out vec4 o;
`+n);if(t.attachShader(o,i),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error("描画の式が通らない: "+t.getShaderInfoLog(s));let a={},v=r=>r in a?a[r]:a[r]=t.getUniformLocation(o,r);return(r,x,m,h)=>{t.useProgram(o);let b=0;for(let l in x){let p=x[l],u=v(l);u!==null&&(p&&p.tex?(t.activeTexture(t.TEXTURE0+b),t.bindTexture(t.TEXTURE_2D,p.tex),t.uniform1i(u,b++)):typeof p=="number"?t.uniform1f(u,p):p.length===2?t.uniform2f(u,p[0],p[1]):p.length===3?t.uniform3f(u,p[0],p[1],p[2]):p.length===4?t.uniform4f(u,p[0],p[1],p[2],p[3]):p.length===9&&t.uniformMatrix3fv(u,!1,p))}t.bindFramebuffer(t.FRAMEBUFFER,r?r.fb:null),t.viewport(0,0,r?r.w:m,r?r.h:h),t.drawArrays(t.TRIANGLES,0,3)}}var Fe=t=>t<700?3:4,Ze=[[4,6],[4,6],[5,8]],ne=[.1,2.7,1.75,.02,.23,3.1,.92,.3,2.1],et=`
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
}`,tt=`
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
}`,ot=`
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
}`,nt=`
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
}`,it=`
uniform sampler2D S;
vec3 at(ivec2 p){ return texelFetch(S, clamp(p, ivec2(0), textureSize(S, 0) - 1), 0).rgb; }
void main(){
  vec2 p = uv * vec2(textureSize(S, 0)) - 0.5;
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  o = vec4(mix(mix(at(i), at(i + ivec2(1, 0)), f.x), mix(at(i + ivec2(0, 1)), at(i + ivec2(1, 1)), f.x), f.y), 0.0);
}`,at=`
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
}`,rt=`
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
}`,st=`
uniform sampler2D C, G, L;
uniform mat3 A;
uniform vec2 px, sun;
uniform float cell, logo, slope;
// 焼き物の白（#FFFDF8）
const vec3 PAPER = vec3(1.0, 0.9922, 0.9725);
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
    o = vec4(PAPER, 1.0);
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
  vec3 paper = PAPER * fall;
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
}`;function Ae(t){let n=le(t);if(!n)return null;let{gl:e,deep:o,soft:i}=n,s={press:q(e,et),flux:q(e,tt),step:q(e,ot),grow:q(e,nt),move:q(e,it),soften:q(e,at),smooth:q(e,rt),show:q(e,st)},a,v,r,x,m,h,b,l,p,u,y,g,d={gravity:[0,-.16],flat:.012,tension:.019,edge:.3,blend:.03,keep:1,steps:10,sun:[.78,-.62],pours:[],logo:1};function L(E,T){let F=G(e,E,T,...i,e.LINEAR),S=G(e,E,T,...i,e.LINEAR);return e.bindFramebuffer(e.FRAMEBUFFER,F.fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,S.tex,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),{a:F,b:S}}function f(E,T){let F=e.createTexture();return e.bindTexture(e.TEXTURE_2D,F),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,E),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,T),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,T),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{tex:F}}let w=1;d.art=E=>{let T=E(l,p,y,g,w);x&&e.deleteTexture(x.tex),m&&e.deleteTexture(m.tex),x=f(T.wall,e.NEAREST),m=f(T.logo,e.LINEAR)};let M=1;return d.level=0,d.size=(E,T,F,S)=>{let _=S&&a?a.a:null;if(a)for(let z of[a.a,a.b,v,r,h.a,h.b,b.a,b.b])z!==_&&fe(e,z);w=F,l=E,p=T,u=Ze[Math.min(d.level,2)][E<700?0:1],M=u/Fe(E),y=Math.round(E/u),g=Math.round(T/u),t.width=Math.round(E*F),t.height=Math.round(T*F),a=Q(e,y,g,...o,e.NEAREST),v=G(e,y,g,...o,e.NEAREST),r=G(e,y,g,...o,e.NEAREST),h=Q(e,y,g,...o,e.NEAREST),b=L(y*2,g*2),d.nx=y,d.ny=g,_&&(s.move(a.a,{S:_}),fe(e,_))},d.clear=()=>{for(let E of[a.a,a.b])e.bindFramebuffer(e.FRAMEBUFFER,E.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},d.tick=()=>{let E=[0,0,1,0],T=Math.max(3,Math.round(d.steps/M)),F=d.flat/M,S=d.tension/M**3,_=d.blend*d.steps/T/M**2,z=[],U=[];for(let V=0;V<4;V++){let D=d.pours[V];z.push(D?[D.x/l*y,(1-D.y/p)*g,D.r/u,D.rate*d.steps/T]:E),U.push(D?D.c:[0,0,0])}for(let V=0;V<T;V++)s.press(v,{S:a.a,W:x,flat_:F,ten:S}),s.flux(r,{P:v,W:x,g:d.gravity,hc:d.edge}),s.step(a.b,{S:a.a,F:r,W:x,mix_:_,keep:d.keep,s0:z[0],s1:z[1],s2:z[2],s3:z[3],c0:U[0],c1:U[1],c2:U[2],c3:U[3]}),a.swap()},d.show=()=>{s.grow(h.a,{S:a.a,W:x});for(let E=0;E<2;E++)s.grow(h.b,{S:h.a,W:x}),h.swap();for(let E=0;E<(M>1.5?1:2);E++)s.soften(h.b,{S:h.a}),h.swap();s.smooth(b.a,{S:h.a}),s.show(null,{C:b.a,G:b.b,L:m,A:ne,px:[1/l,1/p],sun:d.sun,cell:Fe(l),slope:1/M,logo:d.logo},t.width,t.height)},d}var ct={so:[[29,"M20 24 Q24 34 30 46"],[31,"M80 20 Q79 66 34 85"]],gi:[[23,"M13 40 L67 33"],[25,"M11 70 L84 61"],[26,"M39 15 Q45 54 52 88"],[15,"M80 12 L85 22"],[15,"M98 6 L103 16"]],ka:[[26,"M15 37 L80 37 Q82 72 73 82 Q69 86 60 83"],[28,"M46 15 Q48 64 20 86"]]},ze=["so","so","gi","ka"];function Pe(t,n,e,o,i){t.save(),t.translate(e,o),t.scale(i/100,i/100),t.lineCap="round",t.lineJoin="round";for(let[s,a]of ct[n])t.lineWidth=s,t.stroke(new Path2D(a));t.restore()}function ie(t,n,e,o){t.save(),t.shadowColor=e,t.shadowBlur=n*2,t.shadowOffsetX=8e3,t.fillStyle=e,t.strokeStyle=e;let s=t.getTransform();t.setTransform(s.a,s.b,s.c,s.d,s.e-8e3,s.f),o(),t.restore()}function ye(t,n,e,o,i,s,a){let v=document.createElement("canvas");v.width=e,v.height=o;let r=v.getContext("2d",{willReadFrequently:!0});r.scale(e/t,o/n),r.fillStyle="#f00",r.strokeStyle="#f00",s(r);let x=r.getImageData(0,0,e,o),m=x.data;for(let l=0;l<o;l++)for(let p=0;p<e;p++){let u=(l*e+p)*4,y=.5+.25*Math.sin(p*.21+2*Math.sin(l*.031))+.25*Math.sin(p*.083+l*.037+1.7);m[u]=m[u+3]>127?255:0,m[u+1]=y*255,m[u+2]=Math.max(0,Math.min(1,a?a((p+.5)/e*t,(l+.5)/o*n):0))*255,m[u+3]=255}r.putImageData(x,0,0);let h=document.createElement("canvas"),b=Math.min(i,1.5);return h.width=Math.round(t*b),h.height=Math.round(n*b),r=h.getContext("2d"),r.fillStyle="#000",r.fillRect(0,0,h.width,h.height),r.globalCompositeOperation="lighter",r.scale(b,b),ie(r,1.6*b,"#f00",()=>s(r)),ie(r,6.5*b,"#0f0",()=>s(r)),ie(r,9*b,"#00f",()=>s(r)),{wall:v,logo:h}}var K=128,J=224,lt=`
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
}`,ft=`
uniform sampler2D V;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(V, 0) - 1;
  float r = p.x < z.x ? texelFetch(V, p + ivec2(1, 0), 0).x : 0.0;
  float l = p.x > 0 ? texelFetch(V, p - ivec2(1, 0), 0).x : 0.0;
  float t = p.y < z.y ? texelFetch(V, p + ivec2(0, 1), 0).y : 0.0;
  float b = p.y > 0 ? texelFetch(V, p - ivec2(0, 1), 0).y : 0.0;
  o = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`,pt=`
uniform sampler2D P, Q;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(P, 0) - 1;
  float s = texelFetch(P, min(p + ivec2(1, 0), z), 0).x + texelFetch(P, max(p - ivec2(1, 0), ivec2(0)), 0).x
          + texelFetch(P, min(p + ivec2(0, 1), z), 0).x + texelFetch(P, max(p - ivec2(0, 1), ivec2(0)), 0).x;
  o = vec4(0.25 * (s - texelFetch(Q, p, 0).x), 0.0, 0.0, 1.0);
}`,ut=`
uniform sampler2D V, P;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy), z = textureSize(P, 0) - 1;
  vec2 g = 0.5 * vec2(
    texelFetch(P, min(p + ivec2(1, 0), z), 0).x - texelFetch(P, max(p - ivec2(1, 0), ivec2(0)), 0).x,
    texelFetch(P, min(p + ivec2(0, 1), z), 0).x - texelFetch(P, max(p - ivec2(0, 1), ivec2(0)), 0).x);
  o = vec4(texelFetch(V, p, 0).rg - g, 0.0, 1.0);
}`,mt=`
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
}`,ht=`
uniform vec3 low, high, mean;
uniform float part, mixed;
void main(){
  float y = uv.y + 0.012 * sin(uv.x * 7.0 + 0.6);
  vec3 c = mix(low, high, smoothstep(part * 0.30, part * 0.80, y));
  float a = 1.0 - smoothstep(part * 0.62, part * 1.75, y);
  c = c * a + mean * 0.35 * (1.0 - a) * (1.0 - smoothstep(part, 1.0, y));
  o = vec4(mix(c, mean, mixed), 1.0);
}`,dt=`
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
}`,vt=[[515,170,750,232,772,275,708,455,535,410,470,300],[236,318,322,296,510,356,520,402,470,580,440,602,248,556,232,515],[540,480,762,524,774,540,735,732,698,768,480,698,452,676,490,560],[240,698,388,634,415,650,535,796,528,820,312,922,286,908,242,800],[362,934,598,828,632,842,726,1038,708,1060,492,1142,458,1128,358,960]];function Ce(t){let n=le(t);if(!n)return null;let{gl:e,soft:o}=n,i={};for(let[g,d]of Object.entries({move:lt,div:ft,push:pt,free:ut,tint:mt,layer:ht,show:dt}))i[g]=q(e,d);let s=Q(e,K,J,...o,e.LINEAR),a=Q(e,K,J,...o,e.LINEAR),v=Q(e,K,J,...o,e.NEAREST),r=G(e,K,J,...o,e.NEAREST),x=document.createElement("canvas");x.width=256,x.height=384;let m=x.getContext("2d");m.fillStyle="#000",m.fillRect(0,0,256,384),ie(m,2.5,"#fff",()=>{for(let g of vt){m.beginPath();for(let d=0;d<g.length;d+=2)m.lineTo(g[d]/4,g[d+1]/4);m.fill()}});let h={tex:e.createTexture()};e.bindTexture(e.TEXTURE_2D,h.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,x),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);let b=[0,0,1,0],l={level:0,time:0,plan:[],mean:[0,0,0],fizz:0,spin:0,even:0,hand:b,busy:!1},p=0,u=0,y=0;return l.pour=(g,d,L)=>{l.mean=[0,1,2].map(M=>g.reduce((E,T)=>E+T[M],0)/g.length*d),l.fizz=L?1:0,l.even=0,y=0;let f=d/g.length;l.plan=[{s:l.level>.01?.45:.01,to:0,drain:!0}];let w=0;g.forEach(M=>{w+=f,l.plan.push({s:.75,to:w,c:M,w:.1})}),l.plan.push({s:.25,to:w,rest:!0}),l.plan.push({s:1.9,to:1,c:[0,0,0],w:.27}),p=0,u=l.level,l.busy=!0},l.settle=(g,d,L,f)=>{l.plan=[],l.level=1,l.flow=0,l.busy=!1,l.fizz=L?1:0,l.even=f?.03:0,l.mean=[0,1,2].map(w=>g.reduce((M,E)=>M+E[w],0)/g.length*d),i.layer(a.a,{low:g[0],high:g[g.length-1],part:d,mixed:f?1:0,mean:l.mean}),l.show()},l.stir=()=>{y=1.9},l.tick=g=>{l.time+=g;let d=2,L=[0,0,0],f=b,w=1;l.flow=0;let M=l.plan[0];if(M){p+=g;let T=Math.min(1,p/M.s),F=l.level;l.level=u+(M.to-u)*(M.drain?T*T:T),M.c&&(d=F-.004,L=M.c,l.flow=Math.min(1,p*12)*(T<.97?1:0),l.stream=M.c,f=[K*.4,Math.max(l.level*J-9,3),7,M.w*(1-.35*T)]),T>=1&&(M.drain&&(w=0),u=M.to,p=0,l.plan.shift(),l.plan.length||(l.busy=!1))}let E=b;if(y>0){y-=g;let T=(1.9-y)*5.2;E=[K*(.5+.26*Math.sin(T)),J*(.16+.42*(1.9-y)/1.9),34,.6*Math.min(1,y*3)*(Math.sin(T*.5)>0?1:-1)],l.even=y<.9?.05:.004,y<=0&&(l.even=.03)}i.move(s.b,{V:s.a,D:a.a,level:l.level,weight:.045,calm:.985,jet:f,spin:E,hand:l.hand}),s.swap(),l.hand=b,i.div(r,{V:s.a});for(let T=0;T<(l.light?16:30);T++)i.push(v.b,{P:v.a,Q:r}),v.swap();i.free(s.b,{V:s.a,P:v.a}),s.swap(),i.tint(a.b,{V:s.a,D:a.a,from:d,level:l.level,even:l.even,wipe:w,fill:L,mean:l.mean,jet:f}),a.swap()},l.size=(g,d)=>{t.width=g,t.height=d},l.show=()=>{i.show(null,{D:a.a,I:h,A:ne,level:l.level,time:l.time%100,fizz:l.fizz*Math.max(0,Math.min(1,(l.level-.4)*3)),flow:l.flow||0,flowx:455,mean:l.mean,stream:l.stream||[0,0,0]},t.width,t.height)},l}function $e(t,n,e){let o=t.getContext("2d"),i=n.map(y=>{let g=new Image;return g.src=y,g}),s=[[.1,0,1,-7],[.245,0,.92,5],[.17,.8,.94,11],[.76,0,1,4],[.905,0,.94,-9],[.835,.82,.9,14]],a=[[.17,0,1,-7],[.5,0,.96,5],[.83,0,1,-4],[.32,.82,.94,12],[.68,.8,.96,-9],[.52,1.6,.9,6]],v=new Image;v.src=e;let r=[0,110,520,630],x=[0,80,1090,1400],m=(y,g,d,L,f)=>{let w=[y,y+110*f,y+d-110*f,y+d],M=[g,g+80*f,g+L-310*f,g+L];for(let E=0;E<3;E++)for(let T=0;T<3;T++)o.drawImage(v,r[T],x[E],r[T+1]-r[T],x[E+1]-x[E],w[T],M[E],w[T+1]-w[T]+.6,M[E+1]-M[E]+.6)},h=a.map(()=>({y:null,v:0,a:0,hit:0})),b=0,l=0,p=1,u={ready:v,level:1,color:"#f76",deep:"#c30",moving:!0};return u.size=(y,g,d)=>{b=y,l=g,p=d,t.width=y*d,t.height=g*d},u.draw=(y,g)=>{let d=b<760,L=d?a:s,f=d?b/780:Math.min(b/1500,l/900)*.86,w=Math.min(b*(d?.94:.86),l*2.1),M=(b-w)/2,E=d?8:18,T=l-E-6,F=M+26*f,S=M+w-26*f,_=E+T-196*f,z=S-F,U=d?z*.31:Math.min(z*.155,l*.26),V=_+16*f,D=_+40*f-u.level*(_+40*f-E-40*f);o.setTransform(p,0,0,p,0,0),o.globalCompositeOperation="source-over",o.fillStyle="#fffdf8",o.fillRect(0,0,b,l);let ce=I=>D+Math.sin(I*.006+y*1.3)*7+Math.sin(I*.013-y*1.9)*4;u.moving=u.level>.001,o.globalCompositeOperation="multiply",v.complete&&v.naturalWidth&&m(M,E,w,T,f);let Ye=()=>{o.beginPath(),o.moveTo(F,E),o.lineTo(S,E),o.lineTo(S,_-4*f),o.ellipse((F+S)/2,_-4*f,z/2,40*f,0,0,Math.PI),o.closePath()};if(L.forEach((I,k)=>{let O=i[k%i.length];if(!O.complete||!O.naturalWidth)return;let N=U*I[2],W=N*O.naturalHeight/O.naturalWidth,H=F+I[0]*z,X=V-I[1]*U*.86-W/2,oe=ce(H)+W*(.22+.16*k%.5)+k*9,Se=Math.min(X,oe),P=h[k];(P.y===null||g)&&(P.y=Se);let Qe=P.y;P.v=P.v*.74+(Se-P.y)*.14,P.y+=P.v,P.y>X&&(P.v>1.2&&(P.hit=Math.min(1,P.v/14)),P.y=X,P.v*=-.32),P.hit*=.9,(Math.abs(P.y-Qe)>.05||P.hit>.01)&&(u.moving=!0);let _e=Math.min(1,Math.max(0,(X-P.y)/160)),Ke=I[3]*(1-_e)+(Math.sin(y*.9+k*1.7)*7+I[3]*-1.4)*_e+Math.sin(y*46)*P.hit*5;o.save(),o.globalCompositeOperation="multiply",o.translate(H,P.y),o.rotate(Ke*Math.PI/180),o.drawImage(O,-N/2,-W/2,N,W),o.restore()}),u.level>.001){o.save(),Ye(),o.clip();let I=o.createLinearGradient(0,D,0,_+40*f);I.addColorStop(0,u.color),I.addColorStop(1,u.deep),o.globalCompositeOperation="multiply",o.fillStyle=I,o.beginPath(),o.moveTo(0,l);for(let k=0;k<=b+12;k+=12)o.lineTo(k,ce(k));o.lineTo(b,l),o.fill(),o.globalCompositeOperation="source-over",o.save(),o.clip();for(let k=0;k<3;k++){let O=b*(.02+k*.36)+Math.sin(y*.35+k*2.1)*b*.02,N=b*(.16+.05*(k*7%3)),W=l*.34;for(let H=0;H<9;H++){let X=H/9*.5,oe=o.createLinearGradient(0,D,0,_+40*X);oe.addColorStop(0,"rgba(255,255,255,.050)"),oe.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=oe,o.beginPath(),o.moveTo(O+N*X,D-12),o.lineTo(O+N*(1-X),D-12),o.lineTo(O+N*(1.7-X*1.7)+W,l),o.lineTo(O+N*X*1.7+W,l),o.fill()}}for(let k=0;k<(d?12:26);k++){let O=k*.6180339%1,N=(y*(.05+.05*(k*.37%1))+k*.271)%1,W=l+20-N*(l-D+20),H=1.5+3.4*(k*.733%1);o.lineWidth=1.4,o.strokeStyle="rgba(255,255,255,.72)",o.beginPath(),o.arc(O*b+Math.sin(y*1.4+k)*6,W,H,0,7),o.stroke(),o.fillStyle="rgba(255,255,255,.28)",o.fill()}o.restore(),o.lineWidth=3,o.strokeStyle="rgba(255,255,255,.75)",o.beginPath();for(let k=0;k<=b+12;k+=12)o.lineTo(k,ce(k)+3);o.stroke(),o.lineWidth=1.5,o.strokeStyle=u.line,o.beginPath();for(let k=0;k<=b+12;k+=12)o.lineTo(k,ce(k));o.stroke(),o.restore()}},u}var R=t=>document.querySelector(t),C=t=>[...document.querySelectorAll(t)],j=matchMedia("(prefers-reduced-motion: reduce)").matches,we=()=>Math.min(devicePixelRatio||1,2),A=[{name:"ざくろ",c:[1,0,0],css:"var(--red)"},{name:"ゆず",c:[0,1,0],css:"var(--yellow)"},{name:"キウイ",c:[0,0,1],css:"var(--green)"}],Te={"01":["ゆうやけ","甘ずっぱさのあとに、ゆずの皮の香りがふわっと抜けるよ。はじめてなら、まずこれを飲んでみて。"],12:["わかば","キウイのとろみに、ゆずの香り。炭酸水で割ると、あと味が軽くなるよ。"],"02":["こうちゃ","ざくろの渋みとキウイの甘みで、色も飲み口も紅茶に近づくよ。水で濃いめに割るのがおすすめ。"],0:["ざくろ","1つだけで飲むなら、濃いめがおすすめ。氷が溶けても渋みが残るよ。"],1:["ゆず","1つだけなら、うすめでも香りが立つよ。寒い日はお湯で割っても。"],2:["キウイ","1つだけなら、炭酸水で。種の粒が泡にのって上がってくるよ。"]},De={1:1480,2:2760,3:3960},c={pick:[0,1],one:0,ratio:5,soda:0,set:2,qty:1,stirred:!1},ue=t=>t.toLocaleString("ja-JP")+"円",Z=(t="と")=>c.pick.map(n=>A[n].name).join(t),ae=()=>[...c.pick].sort().join("");function ee(t,n){let e=[0,0,0];return c.pick.forEach(o=>e[o]+=t/c.pick.length),[0,1,2].map(o=>Math.exp(-n*e.reduce((i,s,a)=>i+s*ne[a*3+o],0)))}var te=t=>`rgb(${t.map(n=>Math.round(n*255)).join(" ")})`,be=t=>t.map(n=>n<=.03928?n/12.92:((n+.055)/1.055)**2.4).reduce((n,e,o)=>n+e*[.2126,.7152,.0722][o],0),xt=be([42/255,16/255,20/255]);function qe(){let t=1/(1+c.ratio),n=3.7,e=ee(t,n);for(;(be(e)+.05)/(xt+.05)<4.6&&n>.6;)n-=.1,e=ee(t,n);let o=3.7,i=e;for(;1.05/(be(i)+.05)<4.6&&o<60;)o+=.8,i=ee(t,o).map(a=>a*Math.max(.42,1-(o-3.7)*.03));let s=document.documentElement.style;s.setProperty("--mix",te(e)),s.setProperty("--mix-deep",te(i)),s.setProperty("--mix-pale",te(e.map(a=>1-(1-a)*.17))),c.mix=e}var $=(t,n)=>C(t).forEach(e=>e.textContent=n),gt={3:["大さじ3","大さじ1と小さじ1と1/2"],5:["大さじ2","大さじ1"],8:["大さじ1と小さじ1","小さじ2"]};function se(){let t=c.pick.length===2,n=180/(1+c.ratio),e=180-n,o=c.soda?"炭酸水":"水",i=Te[ae()];R("#spill-h").textContent=t?"混ざると、こんな色":"ひとつなら、こんな色",$("[data-pair-text]",i[1]),$("[data-ml-water]",e);let[s,a]=gt[c.ratio];$("[data-recipe]",t?`氷のグラスに、${A[c.pick[0]].name}と${A[c.pick[1]].name}を${a}ずつ（合わせて${n}mL）。上から${o}を${e}mL注いで、底から混ぜます。`:`氷のグラスに、${Z()}を${s}（${n}mL）。上から${o}を${e}mL注いで、底から混ぜます。`),me();let v=[1,0,2].filter(r=>!c.pick.includes(r));$("[data-third]",t?`${A[v[0]].name}を押すと、${A[c.pick[0]].name}と入れ替わるよ`:"グラスに入れるシロップは？"),C("[data-add]").forEach(r=>{let x=+r.dataset.add,m=c.pick.includes(x),h=m&&c.pick.length===1;r.setAttribute("aria-pressed",m),r.disabled=h,r.querySelector("[data-state]").textContent=m?"入ってるよ":"入れてみる？",r.setAttribute("aria-label",h?`${A[x].name}が入っています`:`${A[x].name}を${m?"外す":"入れる"}`)}),C("[data-dots]").forEach(r=>r.innerHTML=[...new Set(Re())].map(x=>`<i style="--c:${A[x].css}"></i>`).join("")),bt(),Lt(),Me()}var Be="";function me(){let t=c.pick.length===2,n=c.pick[0]===1?"ざくろ":"ゆず",e=c.stirred?`はい、できた<br>${Te[ae()][0]}色の一杯`:t?"沈んだシロップを<br>くるっと混ぜてみて":`${n}もひとさじ、<br>入れてみる？`;e!==Be&&(R("#wari-h").innerHTML=Be=e)}function Me(){let t=R("#lead"),n=R("#tumbler").getBoundingClientRect();if(!n.width)return;t.setAttribute("viewBox",`0 0 ${n.width} ${n.height}`);let e=p=>p/1024*n.width,o=p=>p/1536*n.height,i=p=>o(1250-1002*p),s="";C("[data-tick]").forEach(p=>{let u=+p.dataset.tick,y=u===c.ratio,g=p.getBoundingClientRect(),d=i(1/(1+u)),L=g.top-n.top+g.height/2,f=g.left-n.left-6,w=e(y?640:728);s+=`<path class="${y?"on":""}" d="M${w} ${d} H${e(792)} L${Math.max(e(792)+6,f-14)} ${L} H${f}"/>`});let a=R(".g-water .ml").getBoundingClientRect(),v=o(250),r=i(1/(1+c.ratio)),x=a.left>n.left+n.width/2,m=e(x?818:206),h=x?-1:1,b=Math.max(v+12,Math.min(r-12,a.top-n.top+a.height/2)),l=x?a.left-n.left-6:a.right-n.left+8;s+=`<path class="on" d="M${m+8*h} ${v} H${m} V${x?Math.min(r,b+26):r} H${m+8*h} M${m} ${b} H${l}"/>`,t.innerHTML=s}function Re(){return c.set===3?[0,1,2]:c.set===1?[c.one]:c.pick.length===2?c.pick:[c.pick[0],c.pick[0]]}function yt(){let t=Re(),n=[...new Set(t)].map(e=>`${A[e].name}${t.filter(o=>o===e).length*c.qty}本`).join("・");return c.set>1&&c.qty>1?`${n}（${c.set}本組を${c.qty}組）`:n}function bt(){let t=De[c.set]*c.qty,n=t>=5500?0:660,e=Re(),o=[...new Set(e)],i=180/(1+c.ratio),s=Math.floor(200*c.set*c.qty/i),a={3:"濃いめ",5:"ふつう",8:"うすめ"}[c.ratio],v=c.pick.length===1;c.total=t+n,c.ship=n,$("[data-set-1]",A[c.one].name),$("[data-set-2]",v?`${Z()}を2本`:c.pick.map(h=>A[h].name).join("・")),$("[data-sum-item]",ue(t)),$("[data-sum-ship]",n?ue(n):"0円"),$("[data-sum-all]",ue(c.total)),$("[data-cups]",`「${a}」の濃さ（1杯に${i}mL）で約${s}杯。商品だけなら1杯あたり約${Math.round(t/s)}円です。`),$("[data-pack-h]",`${c.set===3?"3つの味":c.set===1?`${A[c.one].name}1本`:v?`${Z()}2本`:Z()}、箱に入れておくね`),$("#qty-l",c.set===1?"何本？":"何組？");let r=c.set===2||c.set===1&&v&&c.pick[0]===c.one;$("[data-price-lead]",r?`さっき「${a}」で割った味と色を、そのまま持ってきたよ。`:`瓶の横のグラスは、さっき試した${Z()}の色。詰めるのは${c.set===3?"3つの味を1本ずつ":A[c.one].name+"1本"}だよ。`),$("[data-tag-name]",c.set===3?"3つの味":c.set===1?A[c.one].name:Z()),$("[data-tag-n]",c.set),$("[data-tag-yen]",De[c.set].toLocaleString("ja-JP")),R("#qty").textContent=c.qty,R(".ones").hidden=c.set!==1,R(`input[name=one][value="${c.one}"]`).checked=!0;let x=R("#shelf"),m=R('[data-bottle="twin"]');if(x.dataset.n=e.length,C(".sb").forEach(h=>h.classList.toggle("first",+h.dataset.bottle===e[0])),C(".sb").forEach(h=>h.classList.toggle("off",!o.includes(+h.dataset.bottle))),m.classList.toggle("off",o.length===e.length),o.length<e.length){let h=R(`[data-bottle="${e[0]}"]`);m.querySelector("img").src=h.querySelector("img").src,m.querySelector("b").textContent=A[e[0]].name}R(`input[name=set][value="${c.set}"]`).checked=!0}var Ue=[];function xe(t,n,e="80px"){let o={el:t,step:n,seen:!1,last:0};return Ue.push(o),new IntersectionObserver(i=>{o.seen=i[i.length-1].isIntersecting,o.seen&&B()},{rootMargin:e}).observe(t),o}var he=!1;function B(){he||(he=!0,requestAnimationFrame(Ne))}var pe=0;function Ne(t){let n=pe?Math.min((t-pe)/1e3,.1):.016666666666666666;pe=t;let e=!1;for(let o of Ue)o.seen&&o.step(n,t/1e3)&&(e=!0);he=e&&!document.hidden,he?requestAnimationFrame(Ne):pe=0}document.addEventListener("visibilitychange",B);function ke(t){let n=[],e=12;return o=>{if(e-- >0||(n.push(o*1e3),n.length<30))return;let i=n.reduce((a,v)=>a+v)/30,s=Math.sqrt(n.reduce((a,v)=>a+(v-i)**2,0)/30);n=[],i>22&&t(i>30&&i<36&&s<3)}}function Xe(t,n){let e=null;try{e=Ae(t)}catch{e=null}if(!e)return null;let o=0,i=0,s=0,a=0,v=0,r=null,x=we(),m=0,h=0,b=!1,l=0,p=null,u={f:e,art:(...f)=>n.art(...f)};u.fit=()=>{let f=t.getBoundingClientRect();return Math.abs(f.width-o)<2&&Math.abs(f.height-i)<90&&o?!1:(o=f.width,i=f.height,e.size(o,i,x),e.art((...w)=>n.art(...w)),!0)},u.restart=()=>{e.clear(),s=0,v=0,a=0,B()},u.redraw=()=>{e.art((...f)=>n.art(...f)),u.restart()},u.clear=()=>{e.clear(),s=99,v=0,a=0,B()},u.redo=f=>{l=.5,p=f,a=0,B()};let y=()=>{if(l>0){l-=1/60,e.pours=[],e.gravity=[0,-.16],e.flat=.012,e.edge=.03,e.keep=.988,e.tick(),l<=0&&(p&&p(),u.restart());return}s+=1/60;let f=n.script(s,o,i);e.pours=f.pours,e.gravity=f.g,e.flat=f.flat,h=r?2.2:Math.max(0,h-1/60),e.edge=h>0?.3:f.edge,h>0&&f.lean&&(e.gravity=[0,Math.min(f.g[1],f.lean)]),r&&(r.t+=1/60,e.pours=e.pours.concat({x:r.x,y:r.y,r:n.r(o),rate:.02+Math.min(r.t,1)*.012,c:r.c}),v+=1),e.keep=v>420?.99992:1,e.tick(),a=e.pours.length?0:a+1/60};u.lower=f=>{e.level=f,x=Math.min(x,f?1:x),e.size(o,i,x,!0),e.art((...w)=>n.art(...w)),e.show()};let g=ke(f=>{if(e.level>=2){if(f)return;b=!0,n.still();return}u.lower(x>1?e.level+1:2)});u.step=f=>{if(b)return!1;m=Math.min(m+f*60,2);let w=0;for(;m>=.98;)y(),m=Math.max(0,m-1),w++;return w&&e.show(),g(f),!b&&a<4.5},u.fast=f=>{for(let w=0;w<f;w++)y();e.show()},u.drip=(f,w)=>{let M={x:f*o,y:2,t:0,c:w};r=M,setTimeout(()=>{r===M&&(r=null)},900),B()};let d=f=>{let w=t.getBoundingClientRect();return[f.clientX-w.left,f.clientY-w.top]};t.addEventListener("pointerdown",f=>{if(f.button)return;let[w,M]=d(f);r={x:w,y:M,t:0,c:n.color(w,o)},f.pointerType==="mouse"&&t.setPointerCapture(f.pointerId),B()}),t.addEventListener("pointermove",f=>{r&&([r.x,r.y]=d(f))});let L=()=>{if(!r)return;let f=r,w=Math.max(0,.28-r.t)*1e3;setTimeout(()=>{r===f&&(r=null)},w)};for(let f of["pointerup","pointercancel","pointerleave"])t.addEventListener(f,L);return u}var de=t=>{let n=Math.max(0,Math.min(1,t));return n*n*(3-2*n)},ve=null,Ge=(t,n,e)=>C(n).map(o=>{let i=t.getBoundingClientRect(),s=o.getBoundingClientRect();return[s.left-i.left-e,s.right-i.left+e,s.top-i.top-e,s.bottom-i.top+e]}),We=(t,n,e,o,i,s,a)=>{let v=Math.max(e+a-t,t-o+a,0),r=Math.max(i+a-n,n-s+a,0);return t>e&&t<o&&n>i&&n<s&&v*v+r*r<a*a?1:0};function je(t){let n=R(".tag-hang");n.style.setProperty("--string",`${Math.max(40,n.offsetTop+R(".hero-foot").offsetTop+26-t)}px`)}function Et(){let t=R("#film"),n=R(".hero"),e=()=>{n.classList.add("fixed");let i=Ve(t,Ie(n),"hero-film still");ve={redo:()=>i.src=Ie(n)}};if(j){e();return}let o=Xe(t,{still:e,r:i=>i<700?34:52,color:(i,s)=>A[c.pick[i<s/2?0:c.pick.length-1]].c,art:(i,s,a,v,r)=>{let x=n.clientHeight,m=i<x*1.05,h=R(".ask").getBoundingClientRect(),b=t.getBoundingClientRect(),l=x*(m?.062:.118),p=h.top-b.top-l-(m?26:Math.min(74,x*.085)),u=m?Math.min(i*.445,p/2.02):Math.min(i*.232,p),y=m?1.05:1.02,g=m?2:4,d=(i-u*y*g)/2-u*.02;m||je(l+u*.93);let L=m?12:34,f=h.left-b.left-L,w=h.right-b.left+L,M=h.top-b.top-(m?20:30),E=S=>Math.max(0,Math.min(1,S)),T=Ge(t,".hero [data-dry]",L);T[0]&&(T[0][3]=s+99);let F=(S,_)=>T.reduce((z,U)=>Math.max(z,We(S,_,...U,m?22:40)),0);return ye(i,s,a,v,r,S=>{ze.forEach((_,z)=>Pe(S,_,d+z%g*u*y,l+Math.floor(z/g)*u*1.05,u))},(S,_)=>E((_-M+90)/90)*.5*E((S-f)/8)*E((w-S)/8)+F(S,_)+E((_-s+70)/60))},script:(i,s)=>{let a=[],v=Math.max(.5,Math.min(1,n.clientHeight/(s<700?720:790))),r=Math.sin,x=A[c.pick[0]].c,m=A[c.pick[c.pick.length-1]].c,h=s<700?1.12:1;i<2.4&&a.push({x:s*(.1+.06*r(i*2.6)),y:0,r:s*.1*h,rate:.03,c:x}),i>.25&&i<2.8&&a.push({x:s*(.36+.07*r(i*2.1)),y:0,r:s*.09*h,rate:.029,c:x}),i>.8&&i<3.4&&a.push({x:s*(.9+.06*r(i*2.4)),y:0,r:s*.1*h,rate:.03,c:m}),i>1.1&&i<3.6&&a.push({x:s*(.64+.06*r(i*2)),y:0,r:s*.09*h,rate:.03,c:m}),a.forEach(l=>l.rate*=v);let b=de((i-2.9)/1.6);return{pours:a,g:[0,-.13+.12*b],flat:.012+.052*b,edge:.3+.9*de((i-4)/1.2),lean:-.05}}});if(!o){e();return}o.fit(),xe(t,o.step),window.__hero=o,addEventListener("resize",()=>{o.fit()&&o.restart()}),ve=o,R("#wipe").addEventListener("click",o.clear)}var wt=[["sp",1.185,!0],["tab",.797,!0],["splow",.767,!0],["pc",.43,!1,.291],["pcmid",.335,!1,.27],["pclow",.255,!1,.2]];function Ie(t){let n=innerWidth,e=n<t.clientHeight*1.05,o=R(".ask").getBoundingClientRect().top-t.getBoundingClientRect().top,i=wt.filter(a=>a[2]===e),s=i.find(a=>a[1]*n<=o*1.02)||i[i.length-1];return s[3]&&je(s[3]*n),`assets/p/${s[0]}_${ae()}.webp`}function Ve(t,n,e){let o=new Image;return o.alt=t.getAttribute("aria-label")||"",o.className=e,o.onload=()=>{if(j||!t.width||e.indexOf("hero")<0){t.replaceWith(o);return}o.style.animation="rise .7s both",t.after(o),setTimeout(()=>t.remove(),750)},o.src=n,o}var re=null,Ee=(t,n)=>t<700?[t*.5,n*.36,t*.41,n*.3]:t<1180?[t*.45,n*.35,t*.38,n*.3]:[t*.4,n*.44,Math.min(t*.325,n),n*.39],Oe=(t,n)=>{let[e,o,i,s]=Ee(t,n);return t<700?[[e-i*.84,o-s*1.02,13],[e+i*.88,o-s*.94,10]]:[[e-i*1.06,o+s*.7,s*.085],[e+i*1,o-s*.82,s*.115]]};function Tt(){let t=R("#blend"),n=null,e=()=>`assets/p/spill${innerWidth<700?"sp":"pc"}_${ae()}.webp`,o=()=>{n=Ve(t,e(),"spill-film still"),re={again:()=>n.src=e()}};if(j){o();return}let i=Xe(t,{still:o,r:r=>r<700?30:46,color:(r,x)=>A[c.pick[r<x/2?0:c.pick.length-1]].c,art:(r,x,m,h,b)=>{let l=Te[ae()][0],[p,u,y,g]=Ee(r,x),d=Math.min(g*1.12,y*(r<700?1.68:1.52)/l.length),L=Ge(t,"[data-dry-b]",r<700?8:40);return ye(r,x,m,h,b,f=>{f.font=`800 ${d}px Round, sans-serif`,f.textAlign="center",f.textBaseline="alphabetic",f.lineJoin="round",f.lineWidth=d*.075,f.strokeText(l,p,u+d*.36),f.fillText(l,p,u+d*.36)},(f,w)=>{if(L.some(S=>We(f,w,...S,30)))return 1;let M=(f-p)/y,E=(w-u)/g,T=Math.atan2(E,M),F=1+.055*Math.sin(3*T+.8)+.04*Math.sin(5*T+2.4)+.022*Math.sin(9*T);if(M*M+E*E<F*F)return 0;for(let[S,_,z]of Oe(r,x))if(Math.hypot(f-S,w-_)<z)return 0;return 1})},script:(r,x,m)=>{let h=[],b=A[c.pick[0]].c,l=A[c.pick[c.pick.length-1]].c,[p,u,y,g]=Ee(x,m),d=Math.max(g*.27,y*.095),L=1-(1-Math.min(1,r/3.2))**1.35;if(r<3.6){let f=.5*Math.sin(r*5.2*Math.max(1,Math.min(1.7,y/g/2))),w=.8-.92*L,M=Math.min(1,1.15-Math.abs(w)*.35);h.push({x:p-y*w,y:u+g*f*M,r:d,rate:.031,c:b}),h.push({x:p+y*w,y:u-g*f*M,r:d,rate:.031,c:l}),h.push({x:p-y*Math.min(.84,w+.2),y:u-g*f*M,r:d,rate:.026,c:b}),h.push({x:p+y*Math.min(.84,w+.2),y:u+g*f*M,r:d,rate:.026,c:l})}else r<3.9&&Oe(x,m).forEach(([f,w,M],E)=>h.push({x:f,y:w,r:M*.6,rate:.07,c:E?l:b}));return{pours:h,g:[0,0],flat:.055,edge:.3+1.2*de((r-4)/.5)}}});if(!i){o();return}re=i,i.f.blend=.055;let s=i.art,a=!1,v=()=>{a||(a=!0,document.fonts.load("800 80px Round","ゆうやけわかばこうちゃざくろずキウイ").finally(()=>{i.fit(),xe(t,i.step,"-20% 0px")}))};new IntersectionObserver((r,x)=>{r.some(m=>m.isIntersecting)&&(x.disconnect(),v())},{rootMargin:"400px"}).observe(t),addEventListener("resize",()=>{a&&i.fit()&&i.restart()}),i.again=()=>{a&&i.redo(()=>i.f.art(s))}}var Y=null;function Mt(){let t=R("#glass"),n=R("#tumbler"),e=j,o=null;try{o=Ce(t)}catch{o=null}let i=()=>c.pick.map(p=>A[p].c);if(!o){n.classList.add("full");let p=document.createElement("div");p.style.cssText="position:absolute;left:22.3%;right:22.7%;top:16.6%;bottom:17.6%;background:var(--mix);mix-blend-mode:multiply;border-radius:0 0 40% 40%/0 0 6% 6%",t.replaceWith(p),R("#wari").classList.add("fixed"),c.stirred=!0,me();return}let s=()=>{let p=n.getBoundingClientRect(),u=Math.min(a?1:we(),1100/p.height);o.size(Math.round(p.width*u),Math.round(p.height*u))},a=0;s(),o.show();let v=!1,r=0,x=0,m=!1;Y={pour:()=>{if(v){if(r=0,clearTimeout(x),m=!1,c.stirred=!1,me(),e){o.settle(i(),1/(1+c.ratio),c.soda,!1),n.classList.add("full");return}o.pour(i(),1/(1+c.ratio),c.soda),n.classList.remove("full"),B()}},stir:()=>{if(r=0,!e&&(o.busy||!v)){m=!0;return}if(clearTimeout(x),x=setTimeout(()=>{c.stirred=!0,me()},e?0:1500),e){o.settle(i(),1/(1+c.ratio),c.soda,!0);return}o.stir(),B()},g:o};let h=0,b=ke(p=>{a+=1,a===1?s():a===2?o.light=!0:p||(e=!0,o.settle(i(),1/(1+c.ratio),c.soda,o.even>0),n.classList.add("full"))});xe(n,p=>{if(!v||e)return!1;h=Math.min(h+p*60,2);let u=0;for(;h>=.98;)o.tick(1/60),h=Math.max(0,h-1),u++;return b(p),m&&(e||!o.busy)&&(m=!1,Y.stir()),e?!1:(u&&o.show(),n.classList.toggle("full",o.level>.985),r+=p,r<(o.fizz?20:9))}),new IntersectionObserver((p,u)=>{if(p.some(y=>y.isIntersecting)){u.disconnect(),v=!0;let y=m;Y.pour(),m=y}},{threshold:.45}).observe(n);let l=null;n.addEventListener("pointermove",p=>{let u=n.getBoundingClientRect(),y=(p.clientX-u.left)/u.width*1024,g=(p.clientY-u.top)/u.height*1536;if(l&&v&&!e&&y>200&&y<820&&g>230&&g<1290){let d=Math.max(-1.6,Math.min(1.6,(y-l[0])/26)),L=Math.max(-1.6,Math.min(1.6,(l[1]-g)/26));o.hand=[(y-228)/564*128,(1255-g)/1005*224,d,L],r=0,B()}l=[y,g]}),n.addEventListener("pointerleave",()=>l=null),addEventListener("resize",()=>{s(),o.show()}),R("#stir").addEventListener("click",Y.stir),R("#again").addEventListener("click",Y.pour)}function Rt(){let t=R("#last"),n=R("#end"),e=R(".end-text"),o=$e(t,[0,1,2,3,4,5].map(v=>`assets/ice${v}.webp`),"assets/big.webp"),i=!1,s=()=>o.size(t.clientWidth,t.clientHeight,i?1:Math.min(we(),1.5)),a=ke(()=>{i||(i=!0,s())});s(),o.ready.addEventListener("load",B),addEventListener("resize",()=>{s(),B()}),xe(n,(v,r)=>{j||a(v);let x=n.getBoundingClientRect(),m=Math.max(1,x.height-innerHeight),h=j?1:Math.max(0,Math.min(1,(innerHeight*.3-x.top)/(m+innerHeight*.3)));return o.level=.9*(1-de(h/.8)),o.color=te(ee(1/6,2.1)),o.deep=te(ee(1/6,5.2)),o.line=te(ee(1/6,7)),o.draw(r,j),e.classList.toggle("on",o.level<.42),o.moving})}function Le(t){qe(),se(),t==="pick"&&ve&&ve.redo(),t==="pick"&&re&&re.again(),Y&&Y.pour(),B()}C("[data-add]").forEach(t=>t.addEventListener("click",()=>{let n=+t.dataset.add;if(c.pick.includes(n)){if(c.pick.length===1)return;c.pick=c.pick.filter(e=>e!==n),c.set===2&&(c.set=1)}else c.pick.push(n),c.pick.length>2&&c.pick.shift(),c.set===1&&c.pick.length===2&&(c.set=2);c.pick.includes(c.one)||(c.one=c.pick[0]),Le("pick")}));C("input[name=ratio]").forEach(t=>t.addEventListener("change",()=>{c.ratio=+t.value,Le("glass")}));C("input[name=soda]").forEach(t=>t.addEventListener("change",()=>{c.soda=+t.value,Le("glass")}));C("input[name=set]").forEach(t=>t.addEventListener("change",()=>{c.set=+t.value,se()}));C("input[name=one]").forEach(t=>t.addEventListener("change",()=>{c.one=+t.value,se()}));C("[data-q]").forEach(t=>t.addEventListener("click",()=>{c.qty=Math.max(1,Math.min(12,c.qty+ +t.dataset.q)),se()}));C("[data-open]").forEach(t=>t.addEventListener("click",()=>R("#"+t.dataset.open).showModal()));C("[data-close]").forEach(t=>t.addEventListener("click",()=>t.closest("dialog").close()));C("dialog").forEach(t=>t.addEventListener("click",n=>{if(n.target===t){let e=t.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&t.close()}}));var ge=t=>{C("#buy [data-step]").forEach(e=>e.hidden=+e.dataset.step!==t);let n=R(`#buy [data-step="${t}"] h2`);t>1&&n.focus(),R("#buy").scrollTop=0},He=()=>`${yt()}
合計 ${ue(c.total)}（${c.ship?"送料込み":"送料0円"}）`;R("#order").addEventListener("submit",t=>{t.preventDefault(),$("[data-buy-now]",He()),ge(1),R("#buy").showModal()});R("#send").addEventListener("submit",t=>{t.preventDefault();let n=t.target,e=[],o={name:"お名前",mail:"メール",zip:"郵便番号",addr:"住所"};for(let a in o){let v=n.elements[a].value.trim(),r=a==="mail"?!n.elements[a].validity.typeMismatch&&/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v):a==="zip"?/^\d{3}-?\d{4}$/.test(v.normalize("NFKC")):v.length>0;n.elements[a].setAttribute("aria-invalid",!r),r||e.push(a)}if(e.length){R("[data-err]").textContent=`${e.map(a=>o[a]).join("・")}を確かめてください。`,n.elements[e[0]].focus();return}R("[data-err]").textContent="";let i=R("[data-check]");i.textContent="";let s=[["ご注文",He()],...Object.keys(o).map(a=>[o[a],n.elements[a].value.trim()])];for(let[a,v]of s){let r=document.createElement("div");r.append(Object.assign(document.createElement("dt"),{textContent:a}),Object.assign(document.createElement("dd"),{textContent:v})),i.append(r)}ge(2)});R("#send").addEventListener("input",t=>{t.target.removeAttribute("aria-invalid"),R('#send [aria-invalid="true"]')||(R("[data-err]").textContent="")});R("[data-back-step]").addEventListener("click",()=>ge(1));R("[data-done]").addEventListener("click",()=>{R("#send").reset(),ge(3)});function kt(){let t=C(".back"),n=(e,o)=>{e.classList.toggle("face-on",!o),e.querySelector(".turn").setAttribute("aria-label",`${e.querySelector(".front b").textContent}の瓶を${o?"表":"裏"}に向ける`)};t.forEach((e,o)=>{n(e,j),e.querySelector(".turn").addEventListener("click",()=>n(e,e.classList.contains("face-on"))),!j&&new IntersectionObserver((i,s)=>{i.some(a=>a.isIntersecting)&&(s.disconnect(),setTimeout(()=>n(e,!0),500+o*160))},{threshold:.4}).observe(e.querySelector(".lab"))}),C("[data-see]").forEach(e=>e.addEventListener("click",()=>{t.forEach(o=>o.classList.toggle("on",o.dataset.back===e.dataset.see)),C("[data-see]").forEach(o=>o.setAttribute("aria-pressed",o===e))}))}function Lt(){let t=R("#mini"),n=c.pick.map(e=>A[e].css);t.style.setProperty("--a",n[0]),t.style.setProperty("--b2",n[n.length-1]),t.style.setProperty("--up",(100/(1+c.ratio)).toFixed(1)+"%")}new IntersectionObserver(t=>R("#mini").classList.toggle("on",t[t.length-1].isIntersecting),{threshold:.5}).observe(R("#mini"));qe();se();Et();Tt();Mt();window.__cup=Y;window.__band=re;window.__now=c;Rt();kt();addEventListener("scroll",B,{passive:!0});addEventListener("resize",Me);document.fonts.ready.then(Me);})();
