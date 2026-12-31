/* 影坂硝子 — 器の立体・屈折・机に落ちる光をその場で計算して描く。
   光の粒を実際にガラスへ通し、机に届いた場所へ足し込んで影の模様を作る。外部の部品は使っていない。 */
(function (root) {
  'use strict';

  /* ---------- 器の形（どのシェーダーでも同じ物を使う） ---------- */
  var SHAPE = `
  precision highp float; precision highp int;
  uniform float uP[7]; uniform float uH, uRot, uRb, uWob, uHot;
  uniform vec4 uFa, uFb; uniform vec4 uFc; // n,外,内,ねじれ / uFc: 鋭さA,交差A,鋭さB,交差B
  uniform vec4 uBody; uniform float uYt; uniform vec2 uRing;
  uniform vec3 uC0, uC1;
  const float PI=3.14159265;
  float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
  float smin(float a,float b,float k){return -smax(-a,-b,k);}
  float flute(float th,float t,float n,float tw,float sh,float cr){
    float x=n*th+tw*t;
    float s1=sin(x*.5); float a1=sqrt(s1*s1+.006);
    float f=mix(cos(x),1.-2.*a1,sh);
    if(cr>.001){ float s2=sin((n*th-tw*t)*.5); float a2=sqrt(s2*s2+.006);
      f=mix(f,1.-2.*smax(1.-a1,1.-a2,.12)-.0+.55,cr); }
    return f;
  }
  float map(vec3 p){
    float t=clamp(p.y/uH,0.,1.), r2=dot(p.xz,p.xz);
    float P=uP[6],D=0.; for(int i=5;i>=0;i--){D=D*t+P;P=P*t+uP[i];}
    P=max(P,2e-5); D/=uH; float R=sqrt(P);
    float b=(r2-P)/(2.*sqrt(.5*r2+.5*P+.25*D*D+1e-5));
    float th=atan(p.z,p.x)+uRot;
    float env=smoothstep(0.,.10,t)*(1.-.55*smoothstep(.86,1.,t));
    float fo=0.,fi=0.;
    if(uFa.y+uFa.z>1e-4){float f=flute(th,t,uFa.x,uFa.w,uFc.x,uFc.y);fo+=f*uFa.y;fi+=f*uFa.z;}
    if(uFb.y+uFb.z>1e-4){float f=flute(th,t,uFb.x,uFb.w,uFc.z,uFc.w);fo+=f*uFb.y;fi+=f*uFb.z;}
    float w=uWob*(cos(2.*th+.6)+.7*cos(3.*th+2.2*t+1.));
    float ring=uRing.y*cos(6.28318*uRing.x*t);
    float o=b-R*(fo*env+w)-ring*smoothstep(0.,.2,t);
    float c=b-R*(fi*env+w)+uBody.x+uBody.y*(1.-t)*(1.-t);
    c=smax(c,uBody.z-p.y,.22); c=smax(c,p.y-uYt,.2);
    o=smax(o,p.y-uH,uBody.w); o=smax(o,-p.y,.05);
    return smax(o,-c,uBody.w);
  }
  vec3 nrm(vec3 p){ const vec2 e=vec2(1.,-1.)*.0016;
    return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx)); }
  vec3 sigma(float y){return mix(uC0,uC1,smoothstep(0.,1.,y/uH));}
  float fres(float c,float ior){float f=(ior-1.)/(ior+1.);f*=f;float m=1.-clamp(c,0.,1.);float m2=m*m;return f+(1.-f)*m2*m2*m;}
  `;

  var LIGHT = `
  uniform vec3 uL; uniform vec2 uA; uniform float uTan, uLamp, uT, uLeaf, uPlain;
  float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
  /* 窓の形に落ちる日ざし。夜は灯りの丸い光 */
  float gobo(vec2 p){
    float a=dot(p,uA), b=dot(p,vec2(-uA.y,uA.x));
    float tn=clamp(uTan,.3,.95);
    vec2 q=vec2(b+.25,a*tn);
    float s=.07+.05*smoothstep(0.,4.,abs(a));
    float wx=smoothstep(4.6+s,4.6-s,abs(q.x));
    float wy=smoothstep(-2.5-s,-2.5+s,q.y)*smoothstep(3.9+s,3.9-s,q.y);
    float bar=smoothstep(.02,.02+s*1.3,abs(abs(q.x)-1.9)-.03);
    float bar2=smoothstep(.02,.02+s*1.3,abs(q.y+1.45)-.03);
    float win=wx*wy*mix(1.,bar*bar2,.8);
    vec2 g=q*1.15+vec2(uT*.05,sin(uT*.23)*.12);
    float lf=vn(g*1.6+vn(g*3.+uT*.07)*.9)*.6+vn(g*3.7-uT*.06)*.4;
    win*=1.-uLeaf*smoothstep(.40,.74,lf)*smoothstep(1.,3.0,length(p-uA*.6));
    float r=length(p-uA*.5); float lamp=1./(1.+.055*r*r*r*.6+.05*r*r);
    return mix(mix(win,lamp,uLamp),1.,uPlain);
  }`;

  var VQ = `#version 300 es
  out vec2 uv; void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;

  /* 1) 光の粒を1つずつガラスへ通し、机に届く場所を求める */
  var F_PHOTON = `#version 300 es
  ${SHAPE}${LIGHT}
  uniform vec4 uRect; uniform float uN, uFrame, uIor, uDisp, uSoft; out vec4 o;
  void main(){
    vec2 id=floor(gl_FragCoord.xy);
    vec2 j=fract(vec2(.7548777,.5698403)*uFrame+.5);
    vec2 g=(id+j)/uN; vec2 ab=mix(uRect.xy,uRect.zw,g);
    vec2 B=vec2(-uA.y,uA.x); vec2 p0=uA*ab.x+B*ab.y;
    float lam=fract(dot(id,vec2(.7548777,.5698403))+uFrame*.618034);
    float an=6.28318*fract(dot(id,vec2(.8191725,.6710436))+uFrame*.7548777);
    float rr=sqrt(fract(dot(id,vec2(.5497004,.2451223))+uFrame*.5698403))*uSoft;
    vec3 X=normalize(cross(uL,vec3(0,1,.01))),Y=cross(X,uL);
    vec3 L=normalize(uL+(X*cos(an)+Y*sin(an))*rr);
    float ior=uIor+uDisp*(lam-.5);
    vec3 d=-L; vec3 p=vec3(p0.x,0.,p0.y)+L*((uH+.12)/L.y);
    bool in_=false,hit=false; vec3 T=vec3(1.); int ev=0;
    for(int i=0;i<96;i++){
      float m=map(p); float s=in_?-m:m;
      if(s<.0014){
        vec3 n=nrm(p); if(in_)n=-n; float c=-dot(n,d);
        if(c<=0.){p+=d*.004;continue;}
        hit=true; vec3 r=refract(d,n,in_?ior:1./ior);
        if(dot(r,r)<.5){d=reflect(d,n);p+=n*.003;}
        else{T*=1.-fres(in_?-dot(n,r):c,ior);d=r;in_=!in_;p-=n*.004;}
        if(++ev>9)break;
      }else{
        float st=max(s*.86,.0016); p+=d*st; if(in_)T*=exp(-sigma(p.y)*st*2.1);
        if(!in_&&(p.y<0.||(p.y>uH+.13&&d.y>0.)||(dot(p.xz,p.xz)>uRb*uRb&&dot(p.xz,d.xz)>0.)))break;
      }
    }
    if(!hit){o=vec4(p0,0.,0.);return;}
    float E=0.; vec2 q=p0;
    if(d.y<-.02||p.y<=0.){ q=p.xz; if(p.y>0.)q+=d.xz*(p.y/-d.y);
      vec3 w=max(vec3(0.),1.-3.*abs(fract(lam-vec3(1.,3.,5.)/6.+.5)-.5)); E=dot(T,w)/max(dot(w,vec3(1.)),.01)*gobo(p0);
      if(ev>9)E*=.3; }
    o=vec4(q,E,1.);
  }`;

  /* 2) 影になる場所を記録する */
  var F_SHADOW = `#version 300 es
  precision highp float; in vec2 uv; uniform sampler2D uPh; uniform vec4 uRect; uniform vec2 uA; uniform float uM,uK; out vec4 o;
  void main(){ vec2 p=(uv*2.-1.)*uM; vec2 ab=vec2(dot(p,uA),dot(p,vec2(-uA.y,uA.x))); vec2 g=(ab-uRect.xy)/(uRect.zw-uRect.xy);
    float s=0.; if(all(greaterThan(g,vec2(0.)))&&all(lessThan(g,vec2(1.)))){ vec2 sz=vec2(textureSize(uPh,0)); vec2 q=g*sz-.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); ivec2 mx=ivec2(sz)-1;
      s=mix(mix(texelFetch(uPh,clamp(i,ivec2(0),mx),0).w,texelFetch(uPh,clamp(i+ivec2(1,0),ivec2(0),mx),0).w,f.x),mix(texelFetch(uPh,clamp(i+ivec2(0,1),ivec2(0),mx),0).w,texelFetch(uPh,clamp(i+ivec2(1,1),ivec2(0),mx),0).w,f.x),f.y);}
    o=vec4(0.,0.,0.,s)*uK; }`;

  /* 3) 届いた光を机の上に足し込む */
  var V_SPLAT = `#version 300 es
  precision highp float; precision highp int; uniform sampler2D uPh; uniform float uN,uFrame,uM,uK,uE,uSize; out vec3 c;
  void main(){ int n=int(uN); ivec2 id=ivec2(gl_VertexID%n,gl_VertexID/n); vec4 q=texelFetch(uPh,id,0);
    float lam=fract(dot(vec2(id),vec2(.7548777,.5698403))+uFrame*.618034);
    vec3 w=3.*max(vec3(0.),1.-3.*abs(fract(lam-vec3(1.,3.,5.)/6.+.5)-.5));
    c=w*q.z*uE*uK; gl_PointSize=uSize; gl_Position=q.w<.5||q.z<=0.?vec4(9.,9.,9.,1.):vec4(q.xy/uM,0.,1.); }`;
  var F_SPLAT = `#version 300 es
  precision highp float; in vec3 c; out vec4 o; void main(){vec2 d=gl_PointCoord*2.-1.;float w=max(0.,1.-dot(d,d));o=vec4(c*w*2.,0.);}`;

  /* 机と部屋の見え方 */
  var ROOM = `
  uniform sampler2D uFloor,uText; uniform float uM; uniform vec3 uSun,uAmb,uInk,uWallC; uniform float uR0,uTextOn; uniform vec3 uTint;
  uniform vec3 uEye,uFw,uRi,uUp; uniform vec4 uCam; // tanf*asp, tanf, shiftx, shifty
  vec3 ray(vec2 uv){vec2 n=(uv*2.-1.-uCam.zw)*uCam.xy;return normalize(uFw+uRi*n.x+uUp*n.y);}
  vec2 proj(vec3 p){vec3 v=p-uEye;float z=dot(v,uFw);return (vec2(dot(v,uRi),dot(v,uUp))/(z*uCam.xy)+uCam.zw)*.5+.5;}
  vec3 table(vec2 p,float dist){
    vec2 m=p/uM*.5+.5; vec2 e=smoothstep(vec2(0.),vec2(.04),m)*smoothstep(vec2(1.),vec2(.96),m);
    vec4 f=texture(uFloor,m)*e.x*e.y;
    float r=length(p);
    float ao=1.-.42*exp(-max(r-uR0,0.)*3.4)-.12*exp(-max(r-uR0,0.)*.9);
    vec3 L=uAmb*ao*mix(vec3(1.),.72+.28*uTint,f.a)+uSun*(gobo(p)*max(vec3(0.),1.-f.a*(1.-.42*uTint))+f.rgb);
    float g=vn(p*34.)*.5+vn(p*91.)*.5, g2=vn(p*vec2(1.3,2.1)+3.);
    vec3 alb=vec3(.985,.985,.98)*(1.-.035*g*exp(-dist*.05)-.03*g2);
    if(uHot>.001)L+=vec3(1.,.34,.07)*uHot*.75/(1.+1.6*r*r);
    return alb*L;
  }
  vec3 far_(vec3 c,vec2 p){return mix(c,uWallC,smoothstep(4.,13.,length(p)));}
  vec3 inked(vec3 c,vec2 uv){ if(uTextOn<.001)return c; if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return c;
    float a=texture(uText,uv).r*uTextOn; return c*mix(vec3(1.),uInk,a); }
  `;

  /* 4) 器そのもの。面ごとに屈折と映り込みを追う */
  var F_GLASS = `#version 300 es
  ${SHAPE}${LIGHT}${ROOM}
  uniform vec2 uRes,uJit; uniform float uIor,uDisp,uK; uniform int uCh; in vec2 uv; out vec4 o;
  vec3 envm(vec3 d){
    float up=d.y; vec3 c=mix(uWallC*.86,vec3(1.03)*uAmb/.46,smoothstep(-.15,.85,up));
    vec2 a=normalize(d.xz+1e-4); float c1=dot(a,-uA); // 光の来る側
    float az=acos(clamp(c1,-1.,1.)); float sd=a.x*uA.y-a.y*uA.x;
    float w=smoothstep(.62,.56,az)*smoothstep(.10,.16,up)*smoothstep(.86,.80,up);
    float bars=smoothstep(.015,.035,abs(az))*smoothstep(.012,.03,abs(up-.46));
    c+=w*bars*(uSun*3.6+uAmb*.8)*(1.-uLamp*.75);
    float w2=smoothstep(.34,.28,abs(az-2.35))*smoothstep(.05,.12,up)*smoothstep(.95,.85,up)*step(0.,sd);
    c+=w2*uAmb*1.1;
    float dk=smoothstep(.5,.15,abs(az-1.45))*smoothstep(.75,.1,abs(up-.12)); c*=1.-.66*dk;
    c+=uSun*pow(max(dot(d,uL),0.),900.)*46.;
    if(uHot>.001)c+=0.;
    return c;
  }
  void main(){
    vec2 st=(gl_FragCoord.xy+uJit)/uRes; vec3 d=ray(st),p=uEye; o=vec4(0.);
    /* 器を囲む円柱に当たらない所は計算しない */
    float A=dot(d.xz,d.xz),B=dot(p.xz,d.xz),C=dot(p.xz,p.xz)-uRb*uRb,D=B*B-A*C; if(D<0.)return;
    D=sqrt(D); float t0=max((-B-D)/A,0.),t1=(-B+D)/A; float ty0=(uH+.02-p.y)/d.y,ty1=(-.01-p.y)/d.y;
    t0=max(t0,min(ty0,ty1)); t1=min(t1,max(ty0,ty1)); if(t0>=t1)return;
    float t=t0; bool ok=false; float mn=1e3;
    for(int i=0;i<90;i++){float m=map(p+d*t); mn=min(mn,m); if(m<.0011){ok=true;break;} t+=max(m*.86,.0012); if(t>t1)break;}
    if(!ok)return;
    p+=d*t; vec3 n=nrm(p); float c0=max(-dot(n,d),0.); float F=fres(c0,uIor);
    vec3 rf=reflect(d,n); vec3 spec;
    if(rf.y<-.02){vec2 q=p.xz+rf.xz*(p.y/-rf.y);spec=far_(table(q,3.),q);}else spec=envm(rf);
    vec3 col=min(spec,vec3(9.))*F;
    vec3 P0=p-n*.004;
    for(int ch=0;ch<uCh;ch++){
      vec3 w=uCh==1?vec3(1.):vec3(ch==0,ch==1,ch==2);
      float ior=uIor+(uCh==1?0.:uDisp*(float(ch)-1.)*.42);
      vec3 q=P0,dd=refract(d,n,1./ior),T=vec3(1.-F),acc=vec3(0.); bool in_=true; int ev=0;
      for(int i=0;i<120;i++){
        float m=map(q),s=in_?-m:m;
        if(s<.0013){
          vec3 k=nrm(q); if(in_)k=-k; float c=-dot(k,dd);
          if(c<=0.){q+=dd*.004;continue;}
          vec3 r=refract(dd,k,in_?ior:1./ior);
          if(dot(r,r)<.5){dd=reflect(dd,k);q+=k*.003;}
          else{float f=fres(in_?-dot(k,r):c,ior); vec3 rr=reflect(dd,k); if(rr.y>0.)acc+=T*f*min(envm(rr),vec3(6.)); T*=1.-f; dd=r; in_=!in_; q-=k*.004;}
          if(++ev>10)break;
        }else{
          float st=max(s*.88,.0016); q+=dd*st;
          if(in_){T*=exp(-sigma(q.y)*st); if(uHot>.001){acc+=T*vec3(2.3,.30+.42*uHot*uHot,.012+.07*uHot*uHot)*uHot*uHot*st*1.7;T*=exp(-vec3(.5,1.5,2.6)*uHot*st*1.6);}}
          else if(q.y<0.||(q.y>uH+.03&&dd.y>0.)||(dot(q.xz,q.xz)>uRb*uRb&&dot(q.xz,dd.xz)>0.))break;
        }
      }
      vec3 bg;
      if(dd.y<-.012||q.y<=0.){vec2 f=q.xz;float ds=0.; if(q.y>0.){ds=q.y/-dd.y;f+=dd.xz*ds;}
        bg=inked(far_(table(f,3.),f),proj(vec3(f.x,0.,f.y)));}
      else bg=min(envm(dd),vec3(7.));
      col+=w*(acc+T*bg);
    }
    o=vec4(col,1.)*uK;
  }`;

  /* 5) 机と器を重ねて仕上げる */
  var F_FINAL = `#version 300 es
  precision highp float; uniform float uHot; ${LIGHT}${ROOM}
  uniform sampler2D uGl; uniform vec2 uRes; uniform float uGhost; in vec2 uv; out vec4 o;
  void main(){
    vec3 d=ray(uv),c=uWallC;
    if(d.y<-.004){float t=uEye.y/-d.y;vec2 p=uEye.xz+d.xz*t;c=far_(table(p,t),p);}
    c=inked(c,uv);
    vec4 g=texture(uGl,uv)*uGhost; c=c*(1.-g.a)+g.rgb;
    float mx=max(c.r,max(c.g,c.b)); if(mx>.8){float k=.8+.2*(1.-exp(-(mx-.8)/.34)); vec3 h=c*(k/mx); c=mix(h,min(vec3(1.),c),.32*smoothstep(1.,3.2,mx)+.1);}
    c=mix(c*12.92,1.055*pow(max(c,vec3(1e-4)),vec3(1./2.4))-.055,step(.0031,c));
    c+=(h12(gl_FragCoord.xy)-.5)/255.;
    o=vec4(c,1.);
  }`;

  /* ---------- 時刻ごとの光 ---------- */
  var KEY = [ // 時, 高さ(度), 向き(度), 日ざし, まわりの明るさ, 壁, 灯り
    [6, 18, 38, [.40, .26, .17], [.49, .51, .55], [.68, .70, .75], 0],
    [8.4, 30, 42, [.42, .375, .30], [.53, .555, .575], [.86, .875, .88], 0],
    [12, 62, 72, [.40, .39, .36], [.56, .58, .58], [.90, .915, .91], 0],
    [15, 40, 128, [.43, .38, .30], [.53, .54, .53], [.87, .87, .85], 0],
    [16.8, 24, 142, [.55, .36, .165], [.485, .465, .44], [.84, .79, .73], 0],
    [18, 17, 148, [.12, .06, .03], [.35, .355, .40], [.56, .55, .58], 0],
    [18.4, 42, 52, [.05, .035, .02], [.32, .32, .36], [.48, .47, .50], 1],
    [19.4, 42, 52, [.68, .50, .29], [.33, .31, .295], [.47, .42, .39], 1],
    [21, 42, 52, [.70, .47, .24], [.24, .225, .225], [.38, .33, .30], 1]
  ];
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpA(a, b, t) { var r = []; for (var i = 0; i < a.length; i++)r[i] = lerp(a[i], b[i], t); return r; }
  function mixLight(m) { var a = lightAt(m[0]), b = lightAt(m[1]), t = m[2]; return { el: b.el, az: b.az, sun: lerpA(a.sun, b.sun, t), amb: lerpA(a.amb, b.amb, t), wall: lerpA(a.wall, b.wall, t), lamp: lerp(a.lamp, b.lamp, t) }; }
  function lightAt(h) {
    h = Math.max(6, Math.min(21, h)); var i = 0; while (i < KEY.length - 2 && h > KEY[i + 1][0]) i++;
    var a = KEY[i], b = KEY[i + 1], t = (h - a[0]) / (b[0] - a[0]); if (i !== 5) t = t * t * (3 - 2 * t);
    var jump = a[6] !== b[6];
    return { el: jump ? (t < .5 ? a[1] : b[1]) : lerp(a[1], b[1], t), az: jump ? (t < .5 ? a[2] : b[2]) : lerp(a[2], b[2], t), sun: lerpA(a[3], b[3], t), amb: lerpA(a[4], b[4], t), wall: lerpA(a[5], b[5], t), lamp: jump ? (t < .5 ? 0 : 1) : lerp(a[6], b[6], t) };
  }

  /* ---------- 半径の並びを、なめらかな1本の式にする ---------- */
  var NS = 48, PINV = (function () {
    var n = 7, A = [], i, j, k, t; for (i = 0; i < n; i++) { A[i] = []; for (j = 0; j < n; j++) { var s = 0; for (k = 0; k <= NS; k++) { t = k / NS; s += Math.pow(t, i + j); } A[i][j] = s + (i === j ? 1e-7 : 0); } for (j = 0; j < n; j++)A[i][n + j] = i === j ? 1 : 0; }
    for (i = 0; i < n; i++) { var m = i; for (k = i + 1; k < n; k++)if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k; var tmp = A[i]; A[i] = A[m]; A[m] = tmp; var d = A[i][i]; for (j = 0; j < 2 * n; j++)A[i][j] /= d; for (k = 0; k < n; k++)if (k !== i) { var f = A[k][i]; for (j = 0; j < 2 * n; j++)A[k][j] -= f * A[i][j]; } }
    return A.map(function (r) { return r.slice(n); });
  })();
  function sampleR(w) {
    var out = [], k, t; if (!w.R) { var B = w.ball; for (k = 0; k <= NS; k++) { t = k / NS; var y = t * .93 + .07; out[k] = 4 * B * B * y * (1 - y); } return out; }
    var R = w.R, n = R.length;
    for (k = 0; k <= NS; k++) {
      t = k / NS; var i = 0; while (i < n - 2 && t > R[i + 1][0]) i++;
      var p0 = R[Math.max(0, i - 1)], p1 = R[i], p2 = R[i + 1], p3 = R[Math.min(n - 1, i + 2)], u = (t - p1[0]) / (p2[0] - p1[0]), dx = p2[0] - p1[0];
      var m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * dx, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * dx, u2 = u * u, u3 = u2 * u;
      var r = (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2; out[k] = r * r;
    } return out;
  }
  function fit(s) { var b = [0, 0, 0, 0, 0, 0, 0], k, i, t, p; for (k = 0; k <= NS; k++) { t = k / NS; p = 1; for (i = 0; i < 7; i++) { b[i] += p * s[k]; p *= t; } } return PINV.map(function (r) { var v = 0; for (var i = 0; i < 7; i++)v += r[i] * b[i]; return v; }); }
  function poly(P, t) { var v = P[6]; for (var i = 5; i >= 0; i--)v = v * t + P[i]; return v; }

  function shapeOf(w) {
    return {
      S: sampleR(w), H: w.H, A: { n: w.fl[0], o: w.fl[1], i: w.fl[2], tw: w.fl[3], sh: w.fl[4], cr: w.fl[5] }, B: { n: 8, o: 0, i: 0, tw: 0, sh: 0, cr: 0 },
      rn: w.ring[0], ra: w.ring[1], wall: w.wall, base: w.base, yb: w.yb, yt: w.yt || w.H + 1.2, kr: w.kr, wob: w.wob, c0: w.c0.slice(), c1: w.c1.slice(), hot: w.hot || 0, view: w.view
    };
  }
  function mixShape(a, b, t) {
    var fa = a.A.o + a.A.i >= a.B.o + a.B.i ? a.A : a.B, fb = b.A;
    var same = fa.n === fb.n && t < 1, r = { S: lerpA(a.S, b.S, t) };
    ['H', 'wall', 'base', 'yb', 'yt', 'kr', 'wob', 'hot', 'view'].forEach(function (k) { r[k] = lerp(a[k], b[k], t); });
    r.c0 = lerpA(a.c0, b.c0, t); r.c1 = lerpA(a.c1, b.c1, t);
    if (same) { r.A = {}; for (var k in fa) r.A[k] = lerp(fa[k], fb[k], t); r.B = { n: 8, o: 0, i: 0, tw: 0, sh: 0, cr: 0 }; }
    else { r.A = Object.assign({}, fa, { o: fa.o * (1 - t), i: fa.i * (1 - t) }); r.B = Object.assign({}, fb, { o: fb.o * t, i: fb.i * t }); if (t >= 1) { r.A = Object.assign({}, fb); r.B = { n: 8, o: 0, i: 0, tw: 0, sh: 0, cr: 0 }; } }
    if (a.rn === b.rn || !a.ra) { r.rn = b.rn; r.ra = lerp(a.ra, b.ra, t); } else if (!b.ra) { r.rn = a.rn; r.ra = lerp(a.ra, 0, t); } else { r.rn = t < .5 ? a.rn : b.rn; r.ra = t < .5 ? a.ra * (1 - 2 * t) : b.ra * (2 * t - 1); }
    return r;
  }

  /* ---------- 本体 ---------- */
  function create(canvas, opt) {
    opt = opt || {};
    var gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep });
    if (!gl) return null;
    var fl32 = !!gl.getExtension('EXT_color_buffer_float'), fl16 = fl32 || !!gl.getExtension('EXT_color_buffer_half_float');
    if (!fl16) return null;
    var info = gl.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if (!opt.force && /swiftshader|llvmpipe|basic render|software/i.test(name)) return null; // 画面が固まるほど遅い機械では止め絵にする
    var pce = gl.getExtension('KHR_parallel_shader_compile');
    var coarse = root.matchMedia && matchMedia('(pointer:coarse)').matches;
    var progs = {}, src = { ph: [VQ, F_PHOTON], sh: [VQ, F_SHADOW], sp: [V_SPLAT, F_SPLAT], gs: [VQ, F_GLASS], fi: [VQ, F_FINAL] };
    function build() {
      Object.keys(src).forEach(function (k) {
        var p = gl.createProgram(); [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach(function (ty, i) { var s = gl.createShader(ty); gl.shaderSource(s, src[k][i].trim()); gl.compileShader(s); gl.attachShader(p, s); p['s' + i] = s; }); gl.linkProgram(p); progs[k] = { p: p, u: {} };
      });
    }
    build();
    function ready() { if (!pce) return true; for (var k in progs) if (!gl.getProgramParameter(progs[k].p, pce.COMPLETION_STATUS_KHR)) return false; return true; }
    function check() { for (var k in progs) if (!gl.getProgramParameter(progs[k].p, gl.LINK_STATUS)) { if (root.console) console.error(k, gl.getProgramInfoLog(progs[k].p), gl.getShaderInfoLog(progs[k].p.s1), gl.getShaderInfoLog(progs[k].p.s0)); return false; } return true; }
    var cur; function use(k) { cur = progs[k]; gl.useProgram(cur.p); }
    function L(n) { return n in cur.u ? cur.u[n] : (cur.u[n] = gl.getUniformLocation(cur.p, n)); }
    function u1(n, a) { gl.uniform1f(L(n), a); } function u2(n, a, b) { gl.uniform2f(L(n), a, b); } function u3(n, v) { gl.uniform3f(L(n), v[0], v[1], v[2]); } function u4(n, a, b, c, d) { gl.uniform4f(L(n), a, b, c, d); }
    function tex(unit, n, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(L(n), unit); }
    function target(w, h, full, linear) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, full && fl32 ? gl.RGBA32F : gl.RGBA16F, w, h); var f = linear ? gl.LINEAR : gl.NEAREST;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t: t, fb: fb, w: w, h: h };
    }
    function drop(o) { if (o) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.fb); } }
    var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    var LV = [{ s: .42, n: 224, m: 768, c: 1 }, { s: .55, n: 288, m: 1024, c: 1 }, { s: .7, n: 352, m: 1024, c: 3 }, { s: .9, n: 448, m: 1280, c: 3 }, { s: 1.15, n: 512, m: 1536, c: 3 }];
    var level = opt.level != null ? opt.level : coarse ? 2 : 3, maxLevel = coarse ? 3 : 4, Q = LV[level];
    var ph, fm, gb, W = 0, H = 0, dpr = 1, textT = null;
    function buffers() { drop(ph); drop(fm); ph = target(Q.n, Q.n, true, false); fm = target(Q.m, Q.m, false, true); glassBuf(); wipe = 2; }
    function glassBuf() { drop(gb); var k = Q.s * Math.min(1.35, dpr) / dpr; if (opt.level != null) k = Q.s; gb = target(Math.max(8, Math.round(W * k)), Math.max(8, Math.round(H * k)), false, true); wipe = 2; }

    var works = root.KAGE_WORKS, st = {
      from: null, to: null, cur: null, mt: 1, md: 1.5, hour: 8.4, hourT: 8.4, rot: 0, rotV: 0, pitch: 24, pitchT: 24, sx: 0, sy: 0, sxT: 0, syT: 0, zoom: 1, zoomT: 1,
      ghost: 1, ghostT: 1, plain: 0, mixL: null, belly: 0, bellyT: 0, rim: 0, rimT: 0, tall: 0, tallT: 0, n: null, tw: 0, twT: 0, dep: 1, depT: 1, tint: null, motion: true, text: 0, textT: 0, clock: 0, drift: 1
    };
    var acc = 0, again = 0, seen = 0, ema = 16, wipe = 2, still = 0, frame = 0, running = false, raf = 0, last = 0, fast = 0, onframe = null, visible = true, info2 = {};
    function setShape(w, instant, dur) { var s = shapeOf(w); if (!st.cur || instant) { st.from = st.to = s; st.mt = 1; } else { st.from = st.base; st.to = s; st.mt = 0; st.md = dur || 1.5; } kick(); }

    function compose() {
      var s = st.mt >= 1 ? mixShape(st.to, st.to, 1) : mixShape(st.from, st.to, ease(st.mt)); st.base = s;
      s = Object.assign({}, s); var S = s.S, k, t;
      if (Math.abs(st.belly) + Math.abs(st.rim) > 1e-4) { S = []; for (k = 0; k <= NS; k++) { t = k / NS; var r = Math.sqrt(Math.max(0, s.S[k])); r += st.belly * Math.exp(-Math.pow((t - .42) / .24, 2)) + st.rim * Math.pow(Math.max(0, (t - .45) / .55), 2); S[k] = Math.pow(Math.max(.1, r), 2); } }
      s.P = fit(S); var h0 = s.H; s.H = s.H * (1 + st.tall); if (s.yt > h0) s.yt += s.H - h0;
      s.A = Object.assign({}, s.A); s.A.o *= st.dep; s.A.i *= st.dep; s.A.tw += st.tw; if (st.n) s.A.n = st.n; s.B = Object.assign({}, s.B); s.B.o *= st.dep; s.B.i *= st.dep;
      if (st.tint) { s.c0 = st.tint[0]; s.c1 = st.tint[1]; }
      var m = 0; for (k = 0; k <= 24; k++)m = Math.max(m, poly(s.P, k / 24)); s.Rm = Math.sqrt(m); s.Rb = s.Rm * (1.03 + s.A.o + s.B.o + s.wob * 2) + s.ra + .03; s.R0 = Math.sqrt(Math.max(0, poly(s.P, .02)));
      st.cur = s; return s;
    }
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function camera(s) {
      var tf = .235, asp = W / H, z = s.view * st.zoom, dist = z / (2 * tf), a = st.pitch * Math.PI / 180, ty = s.H * .5;
      var fw = [0, -Math.sin(a), -Math.cos(a)], eye = [0, ty + Math.sin(a) * dist, Math.cos(a) * dist];
      return { eye: eye, fw: fw, ri: [1, 0, 0], up: [0, Math.cos(a), -Math.sin(a)], x: tf * asp, y: tf };
    }
    function project(p) { var c = info2.cam, v = [p[0] - c.eye[0], p[1] - c.eye[1], p[2] - c.eye[2]], z = v[0] * c.fw[0] + v[1] * c.fw[1] + v[2] * c.fw[2]; var x = v[0] / (z * c.x) + st.sx, y = (v[1] * c.up[1] + v[2] * c.up[2]) / (z * c.y) + st.sy; return [(x * .5 + .5), .5 - y * .5]; }

    function setShapeU(s) {
      gl.uniform1fv(L('uP'), s.P); u1('uH', s.H); u1('uRot', st.rot); u1('uRb', s.Rb); u1('uWob', s.wob); u1('uHot', s.hot);
      u4('uFa', s.A.n, s.A.o, s.A.i, s.A.tw); u4('uFb', s.B.n, s.B.o, s.B.i, s.B.tw); u4('uFc', s.A.sh, s.A.cr, s.B.sh, s.B.cr); u4('uBody', s.wall, s.base, s.yb, s.kr); u1('uYt', s.yt); u2('uRing', s.rn, s.ra); u3('uC0', s.c0); u3('uC1', s.c1);
    }
    function setLightU(l) { u3('uL', l.L); u2('uA', l.ax, l.az_); u1('uTan', l.tan); u1('uLamp', l.lamp); u1('uT', st.clock); u1('uLeaf', .36 * (1 - l.lamp)); u1('uPlain', st.plain); }
    function setRoomU(l, s, M, c) {
      tex(0, 'uFloor', fm.t); if (textT) tex(1, 'uText', textT); else tex(1, 'uText', ph.t); u1('uM', M); u3('uSun', l.sun); u3('uAmb', l.amb); u3('uInk', [.022, .06, .066]); u3('uWallC', l.wall); u1('uR0', s.R0); u3('uTint', [0, 1, 2].map(function (i) { return Math.exp(-(s.c0[i] + s.c1[i]) * .85); })); u1('uTextOn', textT ? st.text : 0);
      u3('uEye', c.eye); u3('uFw', c.fw); u3('uRi', c.ri); u3('uUp', c.up); u4('uCam', c.x, c.y, st.sx, st.sy);
    }

    function draw(speed) {
      var s = compose(), dh = st.drift ? Math.sin(st.clock * .16) * .28 : 0, h = st.hour; // 日の光はいつも少し動く
      var h2 = h < 17.4 ? Math.min(17.4, h + dh * .8) : h > 19 ? h : h, l = st.mixL ? mixLight(st.mixL) : lightAt(h2), el = l.el * Math.PI / 180, az = l.az * Math.PI / 180 + (h > 19 && st.drift ? Math.sin(st.clock * .2) * .06 : 0);
      l.L = [Math.cos(el) * Math.cos(az), Math.sin(el), -Math.cos(el) * Math.sin(az)]; var hl = Math.hypot(l.L[0], l.L[2]); l.ax = -l.L[0] / hl; l.az_ = -l.L[2] / hl; l.tan = Math.tan(el);
      var len = (s.H + .02) / l.tan, M = Math.max(s.Rb + s.H * 2.55 + .4, 2.3), rect = [-s.Rb, -s.Rb, s.Rb + len, s.Rb], c = camera(s); info2.cam = c; info2.light = l; info2.shape = s;
      if (info2.M && Math.abs(info2.M - M) > .002) speed = Math.max(speed, .8); info2.M = M;
      frame++; if (wipe > 1) acc = 0; acc++; var kf = Math.max(1 / acc, speed > .5 ? .42 : speed > .1 ? .2 : still > 24 ? .04 : .08), area = (rect[2] - rect[0]) * (rect[3] - rect[1]);
      gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, ph.fb); gl.viewport(0, 0, Q.n, Q.n); use('ph'); setShapeU(s); setLightU(l); gl.uniform4fv(L('uRect'), rect); u1('uN', Q.n); u1('uFrame', frame % 4096); u1('uIor', 1.5); u1('uDisp', .11); u1('uSoft', .014 + .02 * l.lamp); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, fm.fb); gl.viewport(0, 0, Q.m, Q.m); gl.blendFunc(gl.ONE, gl.CONSTANT_ALPHA); gl.blendColor(0, 0, 0, 1 - kf);
      use('sh'); tex(0, 'uPh', ph.t); gl.uniform4fv(L('uRect'), rect); u2('uA', l.ax, l.az_); u1('uM', M); u1('uK', kf); gl.drawArrays(gl.TRIANGLES, 0, 3);
      var ps = (Q.n < 400 ? 4.2 : 3.2) * Q.m / 1280, tx = 2 * M / Q.m; ps = Math.max(ps, 2.4); gl.blendFunc(gl.ONE, gl.ONE); use('sp'); tex(0, 'uPh', ph.t); u1('uN', Q.n); u1('uFrame', frame % 4096); u1('uM', M); u1('uK', kf); u1('uSize', ps); u1('uE', 2.3 * area / (Q.n * Q.n) / (tx * tx) / (Math.PI * ps * ps / 4)); gl.drawArrays(gl.POINTS, 0, Q.n * Q.n);
      var kg = Math.max(1 / acc, speed > .5 ? .7 : speed > .1 ? .42 : still > 24 ? .05 : .17); gl.bindFramebuffer(gl.FRAMEBUFFER, gb.fb); gl.viewport(0, 0, gb.w, gb.h); gl.blendFunc(gl.ONE, gl.CONSTANT_ALPHA); gl.blendColor(0, 0, 0, 1 - kg);
      use('gs'); setShapeU(s); setLightU(l); setRoomU(l, s, M, c); u2('uRes', gb.w, gb.h); var jx = (frame * .7548777) % 1 - .5, jy = (frame * .5698403) % 1 - .5; u2('uJit', jx, jy); u1('uIor', 1.5); u1('uDisp', .055); u1('uK', kg); gl.uniform1i(L('uCh'), opt.level == null && Q.c === 1 ? 1 : 3); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); use('fi'); u1('uHot', s.hot); setLightU(l); setRoomU(l, s, M, c); tex(2, 'uGl', gb.t); u1('uGhost', st.ghost); u2('uRes', W, H); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (wipe) wipe--; if (onframe) onframe(api);
    }

    function step(dt) {
      var sp = 0, f = 1 - Math.exp(-dt * 7), f2 = 1 - Math.exp(-dt * 3.2);
      if (st.mt < 1) { st.mt = Math.min(1, st.mt + dt / st.md); sp = 1; }
      [['hour', f2, .5], ['pitch', f, .02], ['sx', f2, 2], ['sy', f2, 2], ['zoom', f2, 1], ['belly', f, 3], ['rim', f, 3], ['tall', f, 3], ['tw', f, .5], ['dep', f, 2], ['ghost', f2, .5]].forEach(function (a) { var k = a[0], d = st[k + 'T'] - st[k]; if (Math.abs(d) < 1e-4) { st[k] = st[k + 'T']; return; } st[k] += d * a[1]; sp = Math.max(sp, Math.min(1, Math.abs(d) * a[2] * 2)); });
      if (Math.abs(st.textT - st.text) > .001) { st.text += (st.textT - st.text) * f; sp = Math.max(sp, .2); } else st.text = st.textT;
      if (st.held) { sp = Math.max(sp, .6); } else if (Math.abs(st.rotV) > .002) { st.rot += st.rotV * dt; st.rotV *= Math.exp(-dt * 2.6); sp = Math.max(sp, Math.min(1, Math.abs(st.rotV) * 2)); }
      if (st.motion) { st.clock += dt; st.rot += dt * .05; sp = Math.max(sp, .06); }
      return sp;
    }
    function loop(now) {
      raf = 0; if (!running || !visible) return; var dt = Math.min(.05, (now - last) / 1000 || .016), real = now - last; last = now;
      var sp = step(dt); if (sp > .001) still = 0; else still++;
      if (still < 90) draw(sp);
      if (opt.level == null && real < 300) { // 重い機械では細かさを下げ、余裕があれば上げる
        seen++; if (seen > 20) { ema += (real - ema) * .06; if (ema < 18.5) fast++; else fast = 0; }
        var to = seen > 60 && ema > 25 && level > 0 ? level - (ema > 45 && level > 1 ? 2 : 1) : fast > 240 && level < maxLevel ? level + 1 : level;
        if (fast > 900 && level === maxLevel && again < 2 && level < LV.length - 1) { maxLevel++; again++; fast = 0; } // 一時的に重かっただけなら戻す
        if (to !== level) { if (to < level) maxLevel = to; level = to; Q = LV[level]; buffers(); seen = 0; ema = 16; fast = 0; }
      }
      if (still < 90) raf = requestAnimationFrame(loop);
    }
    function kick() { still = 0; if (running && visible && !raf) { last = performance.now() - 16; raf = requestAnimationFrame(loop); } }
    function size(w, h, d) { d = d || Math.min(2, root.devicePixelRatio || 1); if (w * d * h * d > 5.2e6) d = Math.sqrt(5.2e6 / (w * h)); var nw = Math.max(2, Math.round(w * d)), nh = Math.max(2, Math.round(h * d)); if (nw === W && nh === H) return; W = nw; H = nh; dpr = d; canvas.width = W; canvas.height = H; if (!ph) buffers(); else glassBuf(); if (running && visible) { draw(1); kick(); } }
    function text(cv) {
      if (!cv) { st.text = st.textT = 0; return; } if (!textT) textT = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textT); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, cv); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); st.text = st.textT = 1; kick();
    }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; if (opt.onlost) opt.onlost(); });
    var api = {
      st: st, canvas: canvas, gl: gl, ready: ready, check: check, size: size, text: text, project: project, kick: kick, info: info2, setShape: setShape,
      setWork: function (k, inst) { var w = works[k]; st.belly = inst ? 0 : st.belly; st.bellyT = st.rimT = st.tallT = st.twT = 0; st.depT = 1; st.n = null; st.tint = null; setShape(w, inst); }, 
      setMix: function (a, b, t) { st.from = shapeOf(a); st.to = shapeOf(b); var m = mixShape(st.from, st.to, t); if (m.B.o + m.B.i > m.A.o + m.A.i) m.A = m.B; m.B = { n: 8, o: 0, i: 0, tw: 0, sh: 0, cr: 0 }; st.from = m; st.to = m; st.mt = 1; kick(); },
      start: function () { running = true; kick(); }, stop: function () { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }, show: function (v) { if (v === visible) return; visible = v; if (v) { raf = 0; kick(); } }, isRunning: function () { return running; },
      onframe: function (f) { onframe = f; }, level: function () { return level; }, wipe: function () { wipe = 2; seen = 0; ema = 16; },
      renderStill: function (n) { ['hour', 'pitch', 'sx', 'sy', 'zoom', 'belly', 'rim', 'tall', 'tw', 'dep', 'ghost'].forEach(function (k) { st[k] = st[k + 'T']; }); st.mt = 1; wipe = 2; still = 0; for (var i = 0; i < n; i++) { still = i > 20 ? 30 : 5; draw(0); } }
    };
    return api;
  }
  root.KageGlass = { create: create, lightAt: lightAt };
})(window);
