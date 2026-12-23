(()=>{var y=[{id:"ichigo",name:"いちごあめ",en:"RED",no:"赤",lip:"#c4041c",bg:"#c90a22",ink:"#ffffff",sub:"#ffb3d1",subInk:"#4d0310",deep:"#4d0310",deepInk:"#ffd9e6",say:"黄みにも|青みにも寄らない、|まっすぐな赤。"},{id:"anzu",name:"あんずあめ",en:"ORANGE",no:"橙",lip:"#ee3f0c",bg:"#ff5a1f",ink:"#2b0700",sub:"#d9c2ff",subInk:"#2b0700",deep:"#5a1300",deepInk:"#ffd8c4",say:"日なたで目を引く、|熟した橙。"},{id:"momo",name:"ももあめ",en:"PINK BEIGE",no:"桃",lip:"#dd7169",bg:"#f59a8f",ink:"#3d0a10",sub:"#7a1226",subInk:"#ffe3dd",deep:"#430713",deepInk:"#ffd5cd",btn:"#ffc9bf",btnInk:"#430713",say:"肌の色に近い桃。|毎日の1本に。"},{id:"tsutsuji",name:"つつじあめ",en:"MAGENTA",no:"紅",lip:"#d1035f",bg:"#d6006a",ink:"#ffffff",sub:"#ffb21a",subInk:"#470022",deep:"#4f0028",deepInk:"#ffd0e4",say:"青みを利かせた、|はっきりした紅。"},{id:"bekko",name:"べっこうあめ",en:"BROWN",no:"茶",lip:"#8d2f10",bg:"#93380f",ink:"#ffffff",sub:"#a9dcf5",subInk:"#331103",deep:"#331103",deepInk:"#ffdfc6",say:"煮つめた砂糖の、|赤みのある茶。"},{id:"budo",name:"ぶどうあめ",en:"PLUM",no:"紫",lip:"#66064c",bg:"#5c0f4a",ink:"#ffffff",sub:"#d8f04a",subInk:"#2b0424",deep:"#2b0424",deepInk:"#f3d3ec",say:"黒に近い紫。|薄く塗ると|赤が出る。"}],E=[{id:"tsuya",name:"つや",rough:0,lame:.35,cover:.8},{id:"urumi",name:"うるみ",rough:.42,lame:1,cover:.64},{id:"matte",name:"マット",rough:1,lame:0,cover:.95}],j=[{name:"とても明るい",hex:"#f3d6c2"},{name:"明るい",hex:"#e6bd9f"},{name:"中くらい",hex:"#cf9a76"},{name:"小麦色",hex:"#a66f4c"},{name:"深い色",hex:"#6a412c"}],T=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255);var yt=`#version 300 es
in vec2 p; out vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`,A=`
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 hash3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
`,S=`
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
// 四角い照明。ふちのぼけは、塗り心地の粗さで広がる
float box(vec2 r,vec2 c,vec2 s,float b){ vec2 d=abs(r-c)-s; return smoothstep(b,-b,d.x)*smoothstep(b,-b,d.y); }
// 撮影台の光。上に大きな面光源、左に縦長の窓、右下に弱い返し
float studio(vec2 r,float k){
  float b=mix(.035,.62,k), g=mix(1.,.36,k);
  float a=box(r,vec2(-.12,.66),vec2(.52,.15),b)*1.25;
  a+=box(r,vec2(-.80,.02),vec2(.085,.46),b)*.95;
  a+=box(r,vec2(.70,.30),vec2(.05,.30),b)*.6;
  a+=box(r,vec2(.35,-.74),vec2(.42,.05),b*1.4)*.34;
  // 部屋全体のやわらかい明暗
  a+=(smoothstep(-.4,.9,r.y)*.005+smoothstep(.75,.0,length(r-vec2(-.35,.45)))*.010);
  return a*g;
}
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
vec3 outc(vec3 c){ return pow(clamp(c,0.,1.),vec3(1./2.2)); }
// 口紅の材質。n＝面の向き、cav＝くぼみ(-)と盛り上がり(+)、k＝粗さ、gl＝ラメの光
vec3 lip(vec3 n,vec3 col,float cav,float k,float gl){
  vec3 L=normalize(vec3(-.35,.72,.62));
  float df=clamp(dot(n,L)*.62+.42,0.,1.);
  float thick=smoothstep(-.5,.6,cav);
  // 厚い所は色が深く、薄い所は明るく透ける
  vec3 deep=col*col*1.05+col*.10;
  vec3 body=mix(deep,col,.55+.45*df)*mix(.36,1.52,df)*mix(.62,1.12,thick);
  body+=col*pow(1.-n.z,2.)*.16*(1.-k*.3);
  vec3 r=reflect(vec3(0,0,-1),n);
  float fr=.045+.955*pow(1.-clamp(n.z,0.,1.),5.);
  float s=studio(r.xy,k);
  float amt=mix(1.05,.15,smoothstep(0.,1.,k));
  vec3 c=body+s*amt*mix(vec3(1.),col+.25,.10)*mix(.45,1.,thick)+s*fr*.4*(1.-k*.8);
  c+=fr*vec3(.10,.09,.11)*(1.-k);
  c+=gl*(vec3(1.,.93,.88)*.75+col*.6);
  return c;
}
// 1ますに1粒のラメ。粒ごとに向きが違い、面が動くと順に光る
float lame(vec2 p,vec3 n,float seed){
  vec2 i=floor(p),f=fract(p)-.5; vec3 h=hash3(i+seed);
  vec2 o=(h.xy-.5)*.5; float d=length(f-o);
  vec3 m=normalize(vec3((hash3(i+seed+71.).xy-.5)*1.5,1.));
  vec3 q=normalize(n+m*.9-vec3(0,0,.9));
  float a=pow(clamp(dot(q,normalize(vec3(-.2,.42,.9))),0.,1.),46.);
  return a*smoothstep(.42*h.z+.10,.02,d)*step(.45,h.z);
}
`;function C(t,e=!1){let n=t.getContext("webgl2",{alpha:e,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!n)return null;let s=n.createBuffer();return n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n}function F(t,e){let n=t.getExtension("KHR_parallel_shader_compile"),s=t.createProgram(),o=[];for(let[u,r]of[[t.VERTEX_SHADER,yt],[t.FRAGMENT_SHADER,e]]){let d=t.createShader(u);t.shaderSource(d,r),t.compileShader(d),o.push(d),t.attachShader(s,d)}t.bindAttribLocation(s,0,"p"),t.linkProgram(s);let a=null,p=()=>{if(!t.getProgramParameter(s,t.LINK_STATUS)&&!t.isContextLost())throw new Error(o.map(r=>t.getShaderInfoLog(r)).join()+t.getProgramInfoLog(s));a={};let u=t.getProgramParameter(s,t.ACTIVE_UNIFORMS)||0;for(let r=0;r<u;r++){let d=t.getActiveUniform(s,r);a[d.name.replace("[0]","")]={l:t.getUniformLocation(s,d.name),t:d.type}}};return{ready:()=>!n||t.isContextLost()||t.getProgramParameter(s,n.COMPLETION_STATUS_KHR),use(u={}){a||p(),t.useProgram(s);let r=0;for(let d in u){let m=a[d];if(!m)continue;let l=u[d];m.t===t.SAMPLER_2D?(t.activeTexture(t.TEXTURE0+r),t.bindTexture(t.TEXTURE_2D,l),t.uniform1i(m.l,r++)):m.t===t.FLOAT?t.uniform1f(m.l,l):m.t===t.FLOAT_VEC2?t.uniform2fv(m.l,l):m.t===t.FLOAT_VEC3?t.uniform3fv(m.l,l):m.t===t.FLOAT_VEC4?t.uniform4fv(m.l,l):t.uniform1i(m.l,l)}}}}var it=t=>new Promise(e=>{let n=performance.now();(function s(){t.every(o=>o.ready())||performance.now()-n>15e3?e():setTimeout(s,16)})()});function W(t,e,n,s=!1){let o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,e,n,0,t.RGBA,t.HALF_FLOAT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,s?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),s&&t.generateMipmap(t.TEXTURE_2D);let a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0);let p=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;return{t:o,f:a,w:e,h:n,ok:p,free(){t.deleteTexture(o),t.deleteFramebuffer(a)}}}function I(t,e,n,s){t.bindFramebuffer(t.FRAMEBUFFER,e),t.viewport(0,0,n,s),t.drawArrays(t.TRIANGLES,0,3)}var wt=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o;`,Ut=wt+A+`
uniform sampler2D H; uniform vec2 px; uniform float asp,flow,T,level;
uniform vec4 A[4]; uniform vec4 B[4]; uniform vec4 V[4];
void main(){
  vec2 q=vec2(uv.x*asp,uv.y); vec2 v=vec2(0.);
  // 3つの大きな渦が、位置を変えながら面を練る
  for(int i=0;i<4;i++){ vec2 d=q-V[i].xy; float r=V[i].z; v+=vec2(-d.y,d.x)*V[i].w*exp(-dot(d,d)/(r*r)); }
  vec2 s=uv-vec2(v.x/asp,v.y)*flow;
  vec4 c=textureLod(H,s,0.);
  vec4 av=(textureLod(H,s+vec2(px.x,0),0.)+textureLod(H,s-vec2(px.x,0),0.)+textureLod(H,s+vec2(0,px.y),0.)+textureLod(H,s-vec2(0,px.y),0.))*.25;
  c.r=mix(c.r,av.r,level); c.r=mix(c.r,.42,.0006); c.g*=.9995;
  for(int i=0;i<4;i++){
    if(A[i].w<=0.) continue;
    vec2 a=A[i].xy,b=B[i].xy; float R=A[i].z; vec2 ab=b-a; float L=length(ab); if(L<1e-5) continue;
    vec2 d=ab/L; vec2 w=q-a; float t=clamp(dot(w,d),0.,L); vec2 near=w-d*t; float dist=length(near)/R;
    if(dist>1.5) continue;
    float side=dot(w,vec2(-d.y,d.x))/R; float ahead=dot(w,d)-L; float sd=B[i].z;
    // ヘラの断面: 中は浅い筋、両わきに押し出された山
    float br=vn(vec2(side*2.6+sd*7.,sd))*.60+vn(vec2(side*6.+sd*3.,sd+9.))*.30+vn(vec2(side*15.,sd+5.))*.10;
    float trough=.24+.34*br;
    // 押し出された山は、両わきから先端へ丸くつながる（先を平らな坂にすると、照明が四角く映る）
    float rr=ahead>0.?length(w-ab)/R:abs(side);
    float rim=exp(-pow((rr-.93)/.15,2.))*.52;
    float tgt=trough+rim*(.7+.6*vn(vec2(T*1.7+side,sd)));
    float m=smoothstep(1.16,.86,dist);
    float k=A[i].w; tgt=mix(.42,tgt,B[i].w);
    c.r=mix(c.r,tgt,m*k);
    if(i==3) c.g=mix(c.g,1.,m*k*.5);
  }
  o=vec4(clamp(c.r,-.2,1.6),clamp(c.g,0.,1.),0.,1.);
}`,Bt=wt+A+S+`
uniform sampler2D H,F; uniform vec2 px,res,wpx; uniform vec4 box4; uniform vec3 col,col2; uniform float asp,k,lm,up,cell,T,seed,relief;
// なめらかな高さ（9点を重ねて、粗い網の角を消す）
vec4 tap(vec2 p){ vec2 h=px*.75; return texture(H,p)*.4+(texture(H,p+h)+texture(H,p-h)+texture(H,p+vec2(h.x,-h.y))+texture(H,p+vec2(-h.x,h.y)))*.15; }
vec2 fuv(vec2 p){ return (p-box4.xy)/box4.zw; }
float letter(vec2 p){ if(up<=0.) return 0.; vec2 f=fuv(p); if(f.x<0.||f.y<0.||f.x>1.||f.y>1.) return 0.;
  vec2 q=wpx*.8; float c=texture(F,f).r*.4+(texture(F,f+q).r+texture(F,f-q).r+texture(F,f+vec2(q.x,-q.y)).r+texture(F,f+vec2(-q.x,q.y)).r)*.15;
  // 芯から外へ向かって盛り上がる
  float g=max(0.,c-(1.-up)); return g*mix(1.6,1.,up); }
float swell(vec2 p){ vec2 q=vec2(p.x*asp,p.y); return (vn(q*2.1+vec2(T*.05,seed))+vn(q*3.7-vec2(seed,T*.06))*.45)*.55; }
float hgt(vec2 p){ float l=letter(p); float h=tap(p).r+swell(p); return mix(h,h*.30+.45,smoothstep(0.,.3,l))+l*1.05; }
// 影さがし用の、1点だけ読む軽い高さ
float fast(vec2 p){ float h=textureLod(H,p,0.).r; if(up<=0.) return h; vec2 f=fuv(p); if(f.x<0.||f.y<0.||f.x>1.||f.y>1.) return h; float g=max(0.,textureLod(F,f,0.).r-(1.-up))*mix(1.6,1.,up); return mix(h,h*.30+.45,smoothstep(0.,.3,g))+g*1.05; }
void main(){
  vec2 e=px*1.05; float h0=fast(uv); vec4 c=tap(uv); float l=letter(uv);
  float h=hgt(uv),hx=hgt(uv+vec2(e.x,0))-hgt(uv-vec2(e.x,0)),hy=hgt(uv+vec2(0,e.y))-hgt(uv-vec2(0,e.y));
  // px は網1ますの大きさ。高さの単位を画面の縦に合わせて傾きにする
  vec2 g=vec2(hx/(2.*e.x*asp),hy/(2.*e.y))*relief;
  vec3 n=normalize(vec3(-g,1.));
  float lo=textureLod(H,uv,4.5).r, cav=(c.r-lo)*2.6+l*.5;
  // 光の来る方へ少しずつ進み、手前の山がかぶせる影を見る
  float sh=0.; for(int i=1;i<=7;i++){ float t=float(i)*.0072; vec2 q=uv+vec2(-.45*t/asp,.9*t); sh=max(sh,((fast(q)-h0)*relief-t*.62)/(.012+t)); }
  sh=smoothstep(0.,1.1,sh);
  vec2 P=vec2(uv.x*res.x,uv.y*res.y)/cell;
  float gl=0.; if(lm>.01) gl=(lame(P,n,seed)*1.1+lame(P*.47+7.3,n,seed+3.)*1.5*step(.6,lm))*lm;
  vec3 base=mix(col,col2,smoothstep(.02,.3,l)); base=mix(base,base*.80,c.g*.55);
  vec3 s=lip(n,base,cav,k,gl)*mix(1.,.38,sh); s=mix(s,s*.80,smoothstep(0.,.2,l));
  // 周りをわずかに落として、真ん中へ目を寄せる
  vec2 z=uv-.5; s*=1.-dot(z,z)*.32;
  o=vec4(outc(s),1.);
}`,ct=[.33,.43,.38],V=class{constructor(e){this.cv=e;let n=this.gl=C(e);if(!n||!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float"))throw new Error("nogl");this.step=F(n,Ut),this.show=F(n,Bt),this.t=0,this.up=0,this.k=0,this.lm=.35,this.col=[1,0,0],this.col2=[1,.6,.7],this.queue=[],this.calm=0,this.scale=1,this.sweeps=[],this.auto=0}resize(e,n,s){let o=this.gl;this.w=e,this.h=n,this.dpr=s,this.asp=e/n;let a=23e5,p=e*n*s*s,u=Math.min(1,Math.sqrt(a/p))*this.scale;this.cv.width=Math.round(e*s*u),this.cv.height=Math.round(n*s*u);let r=Math.round(Math.min(760,Math.max(520,n*.8))),d=Math.round(r*this.asp),m=Math.min(1,1600/Math.max(d,r)),l=Math.round(d*m),x=Math.round(r*m);if(this.a&&this.a.w===l&&this.a.h===x)return;this.a?.free(),this.b?.free();let w=(v,k)=>[W(o,v,k,!0),W(o,v,k,!0)];[this.a,this.b]=w(l>>1,x>>1),o.bindFramebuffer(o.FRAMEBUFFER,this.a.f),o.clearColor(.42,0,0,1),o.clear(o.COLOR_BUFFER_BIT),this.t=3;for(let v=0;v<210;v++)this.tick(1/7,!0);let[f,b]=[this.a,this.b];[this.a,this.b]=w(l,x),o.bindFramebuffer(o.READ_FRAMEBUFFER,f.f),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,this.a.f),o.blitFramebuffer(0,0,f.w,f.h,0,0,l,x,o.COLOR_BUFFER_BIT,o.LINEAR),f.free(),b.free();for(let v=0;v<44;v++)this.tick(1/50,!0)}setWord(e,n){let s=this.gl,o=e.width,a=e.height,p=e.getContext("2d").getImageData(0,0,o,a).data,u=o*a,r=new Float32Array(u),d=new Float32Array(u);for(let f=0;f<u;f++)r[f]=p[f*4]/255;let m=1.93;for(let f=0;f<140;f++)for(let b=0;b<2;b++)for(let v=1;v<a-1;v++)for(let k=1+(v+b&1),g=v*o+k;k<o-1;k+=2,g+=2){if(r[g]<.02)continue;let X=(d[g-1]+d[g+1]+d[g-o]+d[g+o]+1)*.25;d[g]=Math.max(0,d[g]+m*(X-d[g]))*(r[g]>.9?1:r[g])}let l=0;for(let f=0;f<u;f++)l=Math.max(l,d[f]);let x=new Float32Array(u);for(let f=0;f<u;f++)x[f]=Math.pow(d[f]/l,.56);for(let f=0;f<5;f++){let b=new Float32Array(u);for(let v=1;v<a-1;v++)for(let k=1,g=v*o+1;k<o-1;k++,g++)b[g]=x[g]*.4+(x[g-1]+x[g+1]+x[g-o]+x[g+o])*.15;x=b}let w=new Float32Array(u*4);for(let f=0;f<a;f++)for(let b=0;b<o;b++)w[((a-1-f)*o+b)*4]=x[f*o+b];this.word?.free(),this.word=W(s,o,a),s.bindTexture(s.TEXTURE_2D,this.word.t),s.texSubImage2D(s.TEXTURE_2D,0,0,0,o,a,s.RGBA,s.FLOAT,w),this.wpx=[1/o,1/a],this.box=n}pt(e,n){return[e/this.h,1-n/this.h]}paint(e,n,s,o,a){let p=this.pt(e,n),u=this.pt(s,o);this.queue.push([p,u,a/this.h]),this.queue.length>60&&this.queue.shift(),this.calm=7}spatula(e,n){let s=this.asp,o=ct[e],a=e*2.1,p=s>1.2?[.5,.24,.77][e]:.5,u=s>1.2?[.55,.3,.3][e]:.56;return[s*(p+u*Math.sin(n*o+a)*Math.cos(n*o*.31+a*.6)),.5+.54*Math.sin(n*o*1.73+a*1.3)]}tick(e,n){let s=this.gl;this.calm=Math.max(0,this.calm-e);let o=n?1:Math.max(0,1-this.calm/1.5),a=this.t;this.t+=e*o;let p=this.t,u=this.asp,r=[];if(o>.02)for(let l=0;l<3;l++){let x=this.spatula(l,a),w=this.spatula(l,p),f=Math.floor(p*ct[l]/3.14),b=Math.abs(Math.sin(p*ct[l]*.5));r.push([x,w,[.19,.12,.15][l]*Math.min(1.15,.45+.45*u),.55*o*Math.min(1,b*2.2),3.1+l*5.7+f,1])}else r.push(null,null,null);let d=[];for(let l=0;l<4;l++){let x=l*1.9;d.push(u*(.5+.42*Math.sin(p*.07+x*1.7)),.5+.4*Math.cos(p*.09+x),.26+.1*Math.sin(x),(l%2?1:-1)*.62)}let m=Math.max(1,Math.min(6,this.queue.length));for(let l=0;l<m;l++){let x=this.queue.shift(),w=l?[null,null,null]:r.slice();w.push(x?[x[0],x[1],x[2],.9,2.3,1]:null);let f=[],b=[];for(let v of w)v?(f.push(v[0][0],v[0][1],v[2],v[3]),b.push(v[1][0],v[1][1],v[4],v[5])):(f.push(0,0,1,0),b.push(0,0,0,0));this.step.use({H:this.a.t,px:[1/this.a.w,1/this.a.h],asp:u,flow:l?0:e*.8*o,T:p,level:l?0:.16,A:f,B:b,V:d}),I(s,this.b.f,this.b.w,this.b.h),[this.a,this.b]=[this.b,this.a]}}render(){let e=this.gl;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.a.t),e.generateMipmap(e.TEXTURE_2D);let n=s=>s.map(o=>Math.pow(o,2.2));this.show.use({H:this.a.t,F:this.word?this.word.t:this.a.t,wpx:this.wpx||[1,1],px:[1/this.a.w,1/this.a.h],res:[this.w,this.h],box4:this.box||[0,0,1,1],col:n(this.col),col2:n(this.col2),asp:this.asp,k:this.k,lm:this.lm,up:this.word?this.up:0,cell:3.2,T:this.t,seed:5,relief:.115}),I(e,null,this.cv.width,this.cv.height)}};var rt=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o;`,Et=`
uniform float fine;
float bris(vec2 q,float sd){ return vn(vec2(q.y*2.7+sd*7.,q.x*.10+sd))*.55+vn(vec2(q.y*7.+sd,q.x*.16+sd*3.))*.30*fine+vn(vec2(q.y*19.+sd*5.,q.x*.3))*.15*fine+.225*(1.-fine); }
vec2 stroke(vec2 q,float L,float sd,float dry){
  float w=1.+(vn(vec2(q.x*.7,sd))-.5)*.10+(vn(vec2(q.x*2.3,sd+3.))-.5)*.04;
  float b=bris(q,sd); float y=q.y/w;
  float cap=q.x<0.?length(vec2(q.x,y)):abs(y);
  float m=smoothstep(1.,.93,cap);
  float tail=(q.x-(L-dry))/dry;
  m*=smoothstep(tail-.10,tail+.10,b*1.15-.02);
  float h=.22+.46*b+exp(-pow((cap-.86)/mix(.17,.10,fine),2.))*.42;
  h+=exp(-pow((q.x-.15)/.55,2.))*.25;
  return vec2(h*smoothstep(1.02,.80,cap)*mix(1.,m,.8),m);
}`,Dt=rt+A+S+Et+`
uniform vec3 S[5]; uniform vec3 C[6]; uniform float rows,k,lm,cover,coat,bands,cell,len,sel; uniform vec2 res; uniform float gap;
void main(){
  vec2 p=vec2(uv.x,1.-uv.y);
  float bi=min(floor(p.x*bands),bands-1.); vec3 sk=lin(S[int(bi)]);
  // 肌のごく細かなきめ
  vec2 pp=p*res; sk*=.985+.03*vn(pp*.55);
  float r=floor(p.y*rows); float fy=fract(p.y*rows); float rh=res.y/rows;
  float hw=rh*(1.-gap)*.5; float cy=gap+(1.-gap)*.5;
  vec2 q=vec2((p.x*res.x)/hw-1.12,((fy-cy)*rh)/hw*1.08); q.y+=sin(q.x*.35+r*1.7)*.05;
  float L=(res.x/hw-2.0)*len; float sd=r*1.37+1.; vec3 c=lin(C[int(r)]);
  float e=1.2/hw; vec2 a=stroke(q,L,sd,2.4);
  float hx=stroke(q+vec2(e,0),L,sd,2.4).x-stroke(q-vec2(e,0),L,sd,2.4).x, hy=stroke(q+vec2(0,e),L,sd,2.4).x-stroke(q-vec2(0,e),L,sd,2.4).x;
  vec3 n=normalize(vec3(-hx/(2.*e)*mix(.40,.62,fine),hy/(2.*e)*mix(.40,.62,fine),1.));
  float th=clamp(a.x*1.5,0.,1.); float al=clamp(cover*mix(.72,1.12,th),0.,1.); if(coat>1.) al=1.-pow(1.-al,2.1);
  al=clamp(al,0.,1.);
  vec3 under=sk*mix(vec3(1.),c*1.25+.05,.75);
  vec3 col=mix(under,c,al);
  float gl=lm>.01?(lame(pp/cell,n,sd)*.8+lame(pp/cell*.5,n,sd+4.)*step(.6,lm))*lm:0.;
  vec3 s=lip(n,col,(a.x-.42)*1.2,k,gl);
  float shd=stroke(q+vec2(-.05,-.10),L,sd,2.4).y; sk*=1.-.34*shd*(1.-a.y);
  o=vec4(outc(mix(sk,s,a.y)),1.);
}`,Ot=rt+A+S+Et+`
uniform vec2 res; uniform vec3 col; uniform float front,tail,k,sd;
float hh(vec2 q){ return stroke(vec2(front-q.x,q.y*.90),60.,sd,.5).x; }
void main(){
  float asp=res.x/res.y; vec2 q=vec2(uv.x*asp*2.,(uv.y-.5)*2.);
  q.x+=q.y*q.y*.10;
  vec2 a=stroke(vec2(front-q.x,q.y*.72),60.,sd,.5);
  float e=.008; float hx=hh(q+vec2(e,0))-hh(q-vec2(e,0)),hy=hh(q+vec2(0,e))-hh(q-vec2(0,e));
  vec3 n=normalize(vec3(-hx/(2.*e)*.7,-hy/(2.*e)*.7,1.));
  float b=bris(q,sd+2.); float tl=smoothstep(-.025,.025,q.x-tail+(b-.5)*4.2);
  float m=a.y*tl; vec3 s=lip(n,lin(col),(a.x-.45)*1.1,k,0.);
  o=vec4(outc(s)*m,m);
}`,Nt=rt+A+S+`
uniform vec2 res; uniform vec3 cas,lipc; uniform float k,out_,cap,turn,zoom,cx,cy,lm; uniform int aa;
float rbox(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cyl(vec3 p,float r,float h,float e){ vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e); return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
float smax(float a,float b,float s){ float h=clamp(.5-.5*(b-a)/s,0.,1.); return mix(b,a,h)+s*h*(1.-h); }
// 角の丸い四角を縦に伸ばした、飴の包みのような容器
float body(vec3 p,float h){ float pf=.05*cos(clamp(p.y/h,-1.,1.)*1.4); vec2 w=abs(p.xz)-vec2(.40+pf)+.33; float a=length(max(w,0.))+min(max(w.x,w.y),0.)-.33; vec2 d=vec2(a,abs(p.y)-h)+.10; return min(max(d.x,d.y),0.)+length(max(d,0.))-.10; }
vec2 U(vec2 a,vec2 b){ return a.x<b.x?a:b; }
vec2 map(vec3 p){
  vec3 q=p; float c=cos(turn),s=sin(turn); q.xz=mat2(c,-s,s,c)*q.xz;
  vec2 d=vec2(body(q,.72),1.);
  d=U(d,vec2(cyl(p-vec3(0,.90,0),.292,.25,.02),2.));
  d=U(d,vec2(cyl(p-vec3(0,1.13,0),.308,.030,.016),2.));
  float top=1.02+out_*.86; vec3 b=p-vec3(0,top-.7,0);
  float bl=cyl(b,.240,.7,.06); vec3 nn=normalize(vec3(-.52,.82,.16));
  bl=smax(bl,dot(b-vec3(.02,.46,0),nn),.12);
  d=U(d,vec2(bl,3.));
  if(cap>.5){ vec3 g=p-vec3(-1.12,-.02,-.30); float c2=cos(.5),s2=sin(.5); g.xz=mat2(c2,-s2,s2,c2)*g.xz; d=U(d,vec2(body(g,.70),1.2)); }
  return d;
}
vec3 nor(vec3 p){ vec2 e=vec2(.0012,-.0012); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
vec4 shot(vec2 q){
  vec3 ro=vec3(cx*.0,1.35,7.2), ta=vec3(0.,.0,0.); vec3 f=normalize(ta+vec3(0,cy,0)-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);
  vec3 rd=normalize(f*zoom+r*(q.x+cx)+u*q.y);
  float t=4.; vec2 h=vec2(1.,0.); int i=0;
  for(;i<90;i++){ h=map(ro+rd*t); if(h.x<.0006*t*.3||t>12.) break; t+=h.x*.86; }
  vec3 L=normalize(vec3(-.45,.85,.55));
  float gt=(-.72-ro.y)/rd.y;
  if(t>12.||(gt>0.&&gt<t)){
    if(gt<0.||gt>14.) return vec4(0.);
    vec3 g=ro+rd*gt; float sh=1.,s=.03; for(int j=0;j<30;j++){ float d=map(g+L*s).x; sh=min(sh,5.*d/s+.02); s+=clamp(d,.03,.2); if(s>4.) break; }
    float ao=clamp(map(g+vec3(0,.10,0)).x/.10,0.,1.)*.5+.5*clamp(map(g+vec3(0,.3,0)).x/.3,0.,1.);
    float a=(1.-clamp(sh,0.,1.))*.34+(1.-ao)*.42; a*=smoothstep(4.2,1.6,length(g.xz*vec2(.8,1.)))*smoothstep(1.,.62,abs(q.x)/(res.x/res.y))*smoothstep(-1.,-.90,q.y);
    return vec4(0.,0.,0.,a);
  }
  vec3 p=ro+rd*t,n=nor(p); vec3 v=-rd; vec3 rf=reflect(rd,n);
  vec3 vn3=vec3(dot(n,r),dot(n,u),dot(n,-f)); vec3 vr=vec3(dot(rf,r),dot(rf,u),dot(rf,-f));
  float ao=clamp(.35+.65*map(p+n*.16).x/.16,0.,1.);
  float fr=.045+.955*pow(1.-clamp(dot(n,v),0.,1.),5.); vec3 c;
  if(h.y<1.5){
    float gr=h.y<1.1?smoothstep(.016,.006,abs(p.y-.40)):0.;
    // 容器は樹脂。光を足さず、白へ寄せて色を残す
    c=lip(vn3,lin(cas),.25,1.,0.)*.86; c=mix(c,vec3(1.),clamp(studio(vr.xy,.07)*.50+fr*.25,0.,.72)); c*=1.-gr*.72;
  } else if(h.y<2.5){
    float x=vr.x; float m=.10+.95*smoothstep(-.75,-.45,x)*smoothstep(-.05,-.35,x)+.55*smoothstep(.45,.65,x)*smoothstep(.95,.75,x)+.12*smoothstep(-.2,.6,vr.y);
    c=mix(vec3(1.,.93,.88),lin(cas)+.3,.22)*m;
  } else {
    float gl=lm>.5?lame(vec2(atan(p.x,p.z)*14.,p.y*40.),vn3,2.)*lm*.8:0.;
    c=lip(vn3,lin(lipc),.3,k,gl);
    c*=mix(.6,1.,smoothstep(1.16,1.45,p.y));
  }
  c*=mix(vec3(.45),vec3(1.),ao); return vec4(outc(c),1.);
}
void main(){
  vec2 px=1./res; vec4 a=vec4(0.); int N=aa;
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){ vec2 j=(vec2(float(x),float(y))+.5)/float(N)-.5; vec2 q=((uv+j*px)*2.-1.)*vec2(res.x/res.y,1.); vec4 s=shot(q); a+=vec4(s.rgb*s.a,s.a); }
  o=a/float(N*N);
}`,kt=t=>t.flat(),K=class{constructor(){if(this.cv=document.createElement("canvas"),this.gl=C(this.cv,!0),!this.gl)throw new Error("nogl");this.pSkin=F(this.gl,Dt),this.pStick=F(this.gl,Nt)}put(e,n,s){(e.width!==n||e.height!==s)&&(e.width=n,e.height=s);let o=e.getContext("2d");o.clearRect(0,0,n,s),o.drawImage(this.cv,0,0)}size(e,n){this.cv.width!==e&&(this.cv.width=e),this.cv.height!==n&&(this.cv.height=n)}skin(e,n){let s=Math.min(2,devicePixelRatio||1),o=Math.round(n.w*s),a=Math.round(n.h*s);this.size(o,a);let p=n.cols.slice();for(;p.length<6;)p.push([0,0,0]);this.pSkin.use({S:kt(n.skins),C:kt(p),rows:n.cols.length,bands:n.bands||5,k:n.k,lm:n.lm,cover:n.cover,coat:n.coat,cell:2.6*s,fine:.12+.88*n.k,len:n.len||1,res:[o,a],gap:n.gap??.3}),I(this.gl,null,o,a),this.put(e,o,a)}stick(e,n){let s=Math.min(2,devicePixelRatio||1)*(n.fast?.6:1),o=Math.round(n.w*s),a=Math.round(n.h*s);this.size(o,a),this.pStick.use({res:[o,a],cas:n.cas,lipc:n.lip,k:n.k,lm:n.lm||0,out_:n.out,cap:n.cap?1:0,turn:n.turn??.42,zoom:n.zoom||5.2,cx:n.cx||0,cy:n.cy??.5,aa:n.fast?1:2}),I(this.gl,null,o,a),this.put(e,o,a)}},G=class{constructor(e){if(this.cv=e,this.gl=C(e,!0),!this.gl)throw new Error("nogl");this.p=F(this.gl,Ot),this.n=0}run(e,n,s){let o=innerWidth,a=innerHeight,p=Math.min(1.5,Math.sqrt(11e5/(o*a)));this.cv.width=Math.round(o*p),this.cv.height=Math.round(a*p),this.cv.style.visibility="visible";let u=++this.n,r=o/a*2,d=1050,m=0,l=!1,x=w=>{if(u!==this.n){l||(l=!0,s());return}m||(m=w);let f=Math.min(1,(w-m)/d),b=g=>g<0?0:g>1?1:g*g*(3-2*g),v=-.4+(r+3.4)*b(f/.56),k=-2.2+(r+4.4)*b((f-.44)/.56);!l&&f>=.52&&(l=!0,s()),this.p.use({res:[this.cv.width,this.cv.height],col:e,front:v,tail:k,k:Math.min(n,.35),fine:.35,sd:1.7+u%5}),I(this.gl,null,this.cv.width,this.cv.height),f<1?requestAnimationFrame(x):this.cv.style.visibility="hidden"};requestAnimationFrame(x)}};var i=t=>document.querySelector(t),R=t=>[...document.querySelectorAll(t)],tt=matchMedia("(prefers-reduced-motion:reduce)"),et=document.documentElement,U=t=>t.toLocaleString("ja-JP"),O=[{n:1,price:1980,ship:280,text:"送料280円"},{n:2,price:3740,ship:280,text:"1本ずつより220円安い。送料280円"},{n:3,price:5400,ship:0,text:"1本ずつより540円安い。送料なし"}],Xt=[{p:"光の形が、そのまま映るつや。塗った直後の濡れたような面が、いちばんきれいに出ます。",l:[["光り方","窓の形が映る"],["透け方","少し透ける"],["ラメ","ごく細かい粒を少し"]]},{p:"光がにじんで、輪郭がやわらかく見えます。細かいラメが、口を動かすたびに順に光ります。",l:[["光り方","やわらかくにじむ"],["透け方","いちばん透ける"],["ラメ","細かい粒をたっぷり"]]},{p:"光をほとんど返さず、色だけが残ります。塗り跡の筋まで見える、さらりとした面です。",l:[["光り方","ほとんど映らない"],["透け方","1回でしっかり隠れる"],["ラメ","なし"]]}],c={color:0,fin:0,coat:1,plan:0,slots:[{c:0,f:0},{c:2,f:1},{c:5,f:2}],out:1},h=null,q=null,dt=null,It=!1;i("#chips").innerHTML=y.map((t,e)=>`<button class="chip" type="button" data-color="${e}" style="--c:${t.bg};--ci:${t.ink}" aria-label="${t.name}"><span>${t.name}</span></button>`).join("");i("#cols").innerHTML=y.map((t,e)=>`<div class="col" style="--c:${t.bg};--ci:${t.ink}"><button class="pick" type="button" data-color="${e}"><span>${t.name}</span><i aria-hidden="true">${t.en}</i></button><div class="more"><div class="say"><p>${t.say.split("|").map(n=>`<span class="nb">${n}</span>`).join("")}</p><a class="link" href="#skin">肌の上で見る</a><br><a class="link" href="#price">この色を買う</a></div><canvas aria-hidden="true" data-stick="${e}"></canvas></div></div>`).join("");i("#fins").innerHTML=E.map((t,e)=>`<button class="fin" type="button" data-fin="${e}">${t.name}</button>`).join("");i("#coat").innerHTML=[1,2].map(t=>`<button type="button" data-coat="${t}">${t}回塗り</button>`).join("");i("#tones").innerHTML=j.map(t=>`<span>${t.name.replace("とても","とても<wbr>")}</span>`).join("");i("#rows").innerHTML=y.map((t,e)=>`<button class="row" type="button" data-color="${e}" aria-label="${t.name}を選ぶ"><span>${t.name}</span></button>`).join("");i("#plans").innerHTML=O.map((t,e)=>`<button class="plan" type="button" data-plan="${e}"><b>${t.n}本</b><em>${U(t.price)}<small>円</small></em><span>${t.text}</span></button>`).join("");var Tt=new WeakMap;function ot(t,e,n,s={}){if(!q){t.style.background=`url(assets/stick_${y[e].id}.webp) center bottom/contain no-repeat`;return}let o=t.getBoundingClientRect();if(!o.width||!o.height)return;let a=y[e],p=E[n],u=[e,n,o.width|0,o.height|0,JSON.stringify(s)].join();Tt.get(t)!==u&&(Tt.set(t,u),t.style.background="",q.stick(t,{w:o.width,h:o.height,cas:T(a.sub),lip:T(a.lip),k:p.rough,lm:p.lame,out:1,...s}))}var ut=new Set,N=new Map,jt=new IntersectionObserver(t=>{for(let e of t)e.isIntersecting?(ut.add(e.target),N.get(e.target)?.()):ut.delete(e.target)},{rootMargin:"30% 0px"});function z(t,e){N.set(t,e),jt.observe(t)}function M(){for(let t of ut)N.get(t)?.()}z(i("#cols"),()=>R("[data-stick]").forEach(t=>ot(t,+t.dataset.stick,c.fin,innerWidth<900?{}:{zoom:4.5,cy:.46})));z(i("#skins"),()=>{let t=i("#skins"),e=E[c.fin],n=t.getBoundingClientRect();if(It){if(!q){t.width=n.width,t.height=n.height;let s=t.getContext("2d");j.forEach((o,a)=>{s.fillStyle=o.hex,s.fillRect(a*n.width/5,0,n.width/5+1,n.height)}),y.forEach((o,a)=>{s.globalAlpha=c.coat>1?1:e.cover,s.fillStyle=o.lip,s.beginPath(),s.roundRect(10,n.height/6*(a+.36),n.width-30,n.height/6*.56,40),s.fill()});return}q.skin(t,{w:n.width,h:n.height,skins:j.map(s=>T(s.hex)),cols:y.map(s=>T(s.lip)),k:e.rough,lm:e.lame,cover:e.cover,coat:c.coat,gap:.34})}});var B=i("#big"),bt=!1;z(B,()=>{let t=B.getBoundingClientRect(),e=t.width/t.height;ot(B,c.color,c.fin,{out:c.out,cap:1,cx:-.42,cy:.42,zoom:Math.min(5.1,6*e*1),fast:bt})});R("[data-step]").forEach(t=>z(t,()=>{let e=t.getBoundingClientRect(),n=y[c.color],s=E[c.fin];if(!q)return;let o=+t.dataset.step,a=T(n.sub);q.skin(t,{w:e.width,h:e.height,skins:[a,a,a,a,a],cols:[T(n.lip)],k:s.rough,lm:s.lame,cover:s.cover,coat:o>1?2:1,gap:.12,len:[.36,.96,.96][o]})}));z(i("#slots"),()=>R(".slot").forEach((t,e)=>ot(t.querySelector("canvas"),c.slots[e].c,c.slots[e].f,{zoom:4.6,cy:.52})));z(i("#pack"),Wt);var qt=document.createElement("canvas");function Wt(){let t=i("#pack"),e=t.getBoundingClientRect(),n=O[c.plan].n;if(!e.width)return;if(!q){ot(t,c.slots[0].c,c.slots[0].f);return}t.style.background="";let s=Math.min(2,devicePixelRatio||1);t.width=e.width*s,t.height=e.height*s;let o=t.getContext("2d"),a=e.height,p=a*1.05,u=Math.min((e.width-a*.42)/Math.max(1,n-1),a*.37);for(let r=n-1;r>=0;r--){let d=c.slots[r],m=E[d.f];q.stick(qt,{w:p,h:a,cas:T(y[d.c].sub),lip:T(y[d.c].lip),k:m.rough,lm:m.lame,out:1,zoom:4.7,cy:.52,turn:.42+r*.25});let l=e.width/2-p/2+(r-(n-1)/2)*u;o.drawImage(qt,l*s,(r%2?-a*.05:0)*s,p*s,a*s)}}function Vt(t){let e=c.slots[t],n=y[e.c];return`<div class="slot" style="--sc:${n.bg};--sci:${n.ink}"><canvas aria-hidden="true"></canvas><h3>${n.name}<small>${O[c.plan].n>1?`${t+1}本目　`:""}${E[e.f].name}</small></h3><div class="sw" role="group" aria-label="${t+1}本目の色">${y.map((s,o)=>`<button type="button" data-slot="${t}" data-c="${o}" style="--c:${s.bg};--ci:${s.ink}" aria-label="${s.name}" aria-pressed="${e.c===o}"></button>`).join("")}</div><div class="sf" role="group" aria-label="${t+1}本目の塗り心地">${E.map((s,o)=>`<button type="button" data-slot="${t}" data-f="${o}" aria-pressed="${e.f===o}">${s.name}</button>`).join("")}</div></div>`}function Y(){let t=O[c.plan],e=i("#slots"),n=document.activeElement,s=n&&n.dataset&&n.dataset.slot!==void 0?`[data-slot="${n.dataset.slot}"]${n.dataset.c!==void 0?`[data-c="${n.dataset.c}"]`:`[data-f="${n.dataset.f}"]`}`:"";e.className=`slots n${t.n}`,e.innerHTML=c.slots.slice(0,t.n).map((o,a)=>Vt(a)).join(""),s&&e.querySelector(s)?.focus({preventScroll:!0}),R("[data-plan]").forEach((o,a)=>o.setAttribute("aria-pressed",a===c.plan)),i("#lines").innerHTML=c.slots.slice(0,t.n).map(o=>`<li><i style="--c:${y[o.c].lip}"></i><span>${y[o.c].name}</span><span>${E[o.f].name}</span></li>`).join(""),i("#sum").innerHTML=`<div><dt>ペカリ ${t.n}本</dt><dd>${U(t.price)}円</dd></div><div><dt>送料</dt><dd>${t.ship?U(t.ship)+"円":"無料"}</dd></div><div class="all"><dt>合計（税込）</dt><dd>${U(t.price+t.ship)}<small>円</small></dd></div>`,i("#done").hidden=!0}function $t(){let t=y[c.color],e={bg:t.bg,ink:t.ink,sub:t.sub,subink:t.subInk,deep:t.deep,deepink:t.deepInk,lip:t.lip,btn:t.btn||t.deep,btnink:t.btnInk||t.deepInk};for(let n in e)et.style.setProperty("--"+n,e[n]);et.classList.toggle("deepsub",t.id==="momo"),i("meta[name=theme-color]").content=t.bg,R("[data-color]").forEach(n=>n.setAttribute("aria-pressed",+n.dataset.color===c.color)),R(".col").forEach((n,s)=>n.classList.toggle("on",s===c.color)),i("#bar-name").textContent=t.name,h&&(h.col=T(t.lip),h.col2=T(t.sub))}function mt(){let t=E[c.fin];R("[data-fin]").forEach((n,s)=>n.setAttribute("aria-pressed",s===c.fin));let e=Xt[c.fin];i("#fintext").innerHTML=`<p>${e.p}</p><ul>${e.l.map(([n,s])=>`<li><b>${n}</b><span>${s}</span></li>`).join("")}</ul>`,i("#bar-fin").textContent=t.name}function St(){$t(),mt(),Y(),M(),h&&!D&&h.render()}var _t=!1;function Kt(){if(_t)return;let t=[2,5,0].filter(e=>e!==c.color);c.slots[1].c=t[0],c.slots[2].c=t[1]}function Mt(t){if(t===c.color)return;c.color=t,c.slots[0].c=t,Kt(),i("#live").textContent=`${y[t].name}に替えました`;let e=()=>{St(),tt.matches||setTimeout(M,600)};dt&&!tt.matches?dt.run(T(y[t].lip),E[c.fin].rough,e):e()}document.addEventListener("click",t=>{let e=t.target.closest("button,a");if(!e)return;let n=e.dataset;if(n.color!==void 0)Mt(+n.color);else if(n.fin!==void 0)c.fin=+n.fin,c.slots[0].f=c.fin,mt(),Y(),M(),_();else if(n.coat!==void 0)c.coat=+n.coat,zt(),M();else if(n.plan!==void 0)c.plan=+n.plan,Y(),M();else if(n.slot!==void 0){let s=c.slots[+n.slot];if(n.slot!=="0"&&(_t=!0),n.c!==void 0?s.c=+n.c:s.f=+n.f,n.slot==="0"&&n.c!==void 0&&+n.c!==c.color){let o=s.c;s.c=c.color,Mt(o);return}n.slot==="0"&&n.f!==void 0&&(c.fin=s.f,mt(),_()),Y(),M()}else if(e.id==="menu")J(!i("#nav").classList.contains("open"));else if(e.id==="confirm"){let s=O[c.plan],o=i("#done");o.innerHTML=`<b>確認できました。</b>ペカリ ${s.n}本、合計 ${U(s.price+s.ship)}円（税込）です。見本のため、注文は送信されません。<br><button class="again" type="button">選び直す</button>`,o.hidden=!1,o.focus({preventScroll:!0}),o.scrollIntoView({block:"nearest"})}else e.classList.contains("again")&&(i("#done").hidden=!0,i("#price").scrollIntoView(),i("#plans button").focus({preventScroll:!0}));e.closest("#nav")&&J(!1),e.classList.contains("brand")&&(t.preventDefault(),J(!1),scrollTo(0,0))});function J(t){i("#nav").classList.toggle("open",t);let e=i("#menu");e.setAttribute("aria-expanded",t),e.textContent=t?"閉じる":"メニュー",et.style.overflow=t?"hidden":""}addEventListener("keydown",t=>{t.key==="Escape"&&i("#nav").classList.contains("open")&&(J(!1),i("#menu").focus())});i("#top").addEventListener("focusin",()=>{i("#top").classList.contains("off")&&scrollTo({top:0,behavior:"instant"})});function zt(){R("[data-coat]").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.coat===c.coat))}var vt=i("#out"),lt=0;vt.addEventListener("input",()=>{c.out=vt.value/100,bt=!0,lt||(lt=requestAnimationFrame(()=>{lt=0,N.get(B)()}))});vt.addEventListener("change",()=>{bt=!1,N.get(B)()});var D=!1,L=!0,st=!1,Ct=!1,Q=0,Pt=()=>h&&!document.hidden&&(L||st)&&!i("#nav").classList.contains("open");function nt(){if(!h)return;let t=innerWidth,e=i("#paste").getBoundingClientRect().height;h.resize(t,e,Math.min(2,devicePixelRatio||1));let n=i("#chips").getBoundingClientRect(),s=i("#top").getBoundingClientRect(),o=i(".brand").getBoundingClientRect().height+4,a=n.top-s.top-(t<900?4:8),p=t/(a-o)<1.75?["PEK","ARI"]:["PEKARI"],u=p.length,r=p.length>1?190:150,d=document.createElement("canvas"),m=d.getContext("2d",{willReadFrequently:!0}),l=.8;m.font=`${r}px Pk`;let x=p.map(at=>m.measureText(at).width),w=Math.max(...x),f=14;d.width=Math.ceil(w+f*2),d.height=Math.ceil((p.length-1)*r*l+r*.76+f*2),m.fillStyle="#000",m.fillRect(0,0,d.width,d.height),m.fillStyle="#fff",m.font=`${r}px Pk`,p.forEach((at,gt)=>{m.save(),m.translate(f,f+r*.735+gt*r*l),m.scale(w/x[gt],1),m.fillText(at,0,0),m.restore()});let b=t*(t<900?.95:.955),v=b*d.height/d.width,k=(a-o)*(t<900?.93:.94);v>k&&(b*=k/v,v=k);let g=(o+a)/2,X=[.5-b/t/2,1-(g+v/2)/e,b/t,v/e];h.wkey!==u?(h.setWord(d,X),h.wkey=u):h.box=X}var xt=0,P=0,Z=0,ft=0,Lt=!1,H=[];function Ht(t){if(!Pt()){D=!1;return}requestAnimationFrame(Ht);let e=Math.min(.1,Math.max(0,(t-xt)/1e3));xt=t;let n=E[c.fin],s=1-Math.exp(-e*6);h.k+=(n.rough-h.k)*s,h.lm+=(n.lame-h.lm)*s,Q||(Q=t);let o=Math.min(1,Math.max(0,(t-Q-350)/1500)),a=L&&!st?1-Math.pow(1-o,3):0;if(h.up=o<1&&a?a:h.up+(a-h.up)*(1-Math.exp(-e*5)),Math.abs(a-h.up)<.002&&(h.up=a),P=Math.min(P+e,.06),P<1/61)return;let p=0;for(;P>=1/61&&p<3;)(!Ct||h.queue.length)&&h.tick(1/60),P-=1/60,p++;h.render(),Gt(t)}function Gt(t){if(Z&&H.push(t-Z),Z=t,t-Q<1500||H.length<30)return;let e=H.sort((n,s)=>n-s)[15];if(H.length=0,!(e<=22||Lt)){if(ft&&e>ft*.88){h.scale=1,Lt=!0,nt();return}ft=e,h.scale>.4?(h.scale*=.8,nt()):e>45&&(Ct=!0)}}function _(){if(h){if(tt.matches){let t=E[c.fin];h.k=t.rough,h.lm=t.lame,h.up=L&&!st?1:0,h.render();return}!D&&!L&&(h.up=0),!D&&Pt()&&(D=!0,Z=0,H.length=0,xt=performance.now(),requestAnimationFrame(Ht))}}new IntersectionObserver(t=>{L=t[0].isIntersecting,$()},{rootMargin:"0px"}).observe(i("#color").previousElementSibling);new IntersectionObserver(t=>{st=t[0].isIntersecting,$()}).observe(i("#pad-fin"));function $(){L=i("#color").getBoundingClientRect().top>0,i("#top").classList.toggle("off",!L),!L&&h&&(h.up=0);let t=i("#buy").getBoundingClientRect(),e=i("#price").getBoundingClientRect(),n=i("#bar");n.hidden=!1;let s=e.top<innerHeight*.7&&e.bottom>innerHeight*.3||t.top<innerHeight*.8;n.classList.toggle("down",i("#color").getBoundingClientRect().top>innerHeight*.4||s),_()}var ht=0,pt=0;addEventListener("scroll",()=>{let t=scrollY;Math.abs(t-pt)>6&&(i(".top").classList.toggle("away",t>pt&&t>innerHeight*.6&&!i("#nav").classList.contains("open")),pt=t),ht||(ht=requestAnimationFrame(()=>{ht=0,$()}))},{passive:!0});document.addEventListener("visibilitychange",_);for(let t of[i("#pad-hero"),i("#pad-fin")]){let e=null,n=()=>Math.max(19,Math.min(62,innerWidth*.026+10)),s=o=>{if(!h)return;let a=[o.clientX,o.clientY],p=o.getCoalescedEvents?o.getCoalescedEvents():[o];for(let u of p.length?p:[o]){let r=[u.clientX,u.clientY];e&&Math.hypot(r[0]-e[0],r[1]-e[1])>5&&(h.paint(e[0],e[1],r[0],r[1],n()),e=r),e||(e=r)}if(tt.matches){for(;h.queue.length;)h.tick(1/60);h.render()}else _()};t.addEventListener("pointerdown",o=>{e=[o.clientX,o.clientY],h?.paint(e[0]-5,e[1],e[0]+5,e[1],n()),_()}),t.addEventListener("pointermove",s);for(let o of["pointerup","pointercancel","pointerleave"])t.addEventListener(o,()=>{e=null})}St();zt();var Rt=0,At=innerWidth;addEventListener("resize",()=>{clearTimeout(Rt),Rt=setTimeout(()=>{if(innerWidth===At&&innerWidth<900){$();return}At=innerWidth,nt(),M(),$()},160)});function Ft(){h=null,i("#paste").classList.remove("go"),et.classList.add("nogl")}document.fonts.load("100px Pk","PEKARI").catch(()=>{}).then(async()=>{try{let t=new V(i("#paste"));await it([t.step,t.show]),h=t,h.k=E[c.fin].rough,nt(),$t(),i("#paste").addEventListener("webglcontextlost",e=>{e.preventDefault(),Ft()}),h.render(),i("#paste").classList.add("go"),$()}catch{Ft()}try{let t=new K,e=new G(i("#wipe"));await it([t.pSkin,t.pStick,e.p]),q=t,dt=e}catch{q=null}It=!0,M()});$();})();
