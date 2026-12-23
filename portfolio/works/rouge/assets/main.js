(()=>{var d=[{id:"ichigo",name:"いちごあめ",tone:"赤",lip:"#bf0634",gnd:"#b80632",say:["いちごあめの赤と、","ひと筋のつや"],note:["光の芯まで、","まっすぐな赤"]},{id:"anzu",name:"あんずあめ",tone:"橙",lip:"#ee3f0c",gnd:"#ad320c",say:["あんずあめの橙と、","日なたのつや"],note:["熟した実の、","明るい橙"]},{id:"momo",name:"ももあめ",tone:"桃",lip:"#dd7169",gnd:"#97443f",say:["ももあめの桃と、","湯上がりのつや"],note:["素の唇に近い、","やわらかな桃"]},{id:"tsutsuji",name:"つつじあめ",tone:"紅",lip:"#d1035f",gnd:"#a8034c",say:["つつじあめの紅と、","冴えたつや"],note:["青みを一滴、","目の覚める紅"]},{id:"bekko",name:"べっこうあめ",tone:"茶",lip:"#8d2f10",gnd:"#74260d",say:["べっこうあめの茶と、","焦がし砂糖のつや"],note:["煮つめた砂糖の、","赤みの茶"]},{id:"budo",name:"ぶどうあめ",tone:"紫",lip:"#66064c",gnd:"#520a3e",say:["ぶどうあめの紫と、","夜のつや"],note:["黒のとなりの、","深い紫"]}],k=[{id:"tsuya",name:"つや",fin:[0,.18,.1],cover:.95},{id:"urumi",name:"うるみ",fin:[.4,1,.42],cover:.8},{id:"matte",name:"マット",fin:[1,0,1.25],cover:1.05}],S=[{name:"とても明るい肌",hex:"#f3d6c2"},{name:"明るい肌",hex:"#e6bd9f"},{name:"中くらいの肌",hex:"#cf9a76"},{name:"小麦色の肌",hex:"#a66f4c"},{name:"深い色の肌",hex:"#6a412c"}],X=[{n:1,price:1980,ship:280,text:"送料280円"},{n:2,price:3740,ship:280,text:"1本ずつより220円安い組。|送料280円"},{n:3,price:5400,ship:0,text:"1本ずつより540円安い組。|送料なし"}];function W(e){let t=[1,3,5].map(i=>parseInt(e.slice(i,i+2),16)/255).map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4),a=i=>i>.008856?Math.cbrt(i):7.787*i+16/116,o=a((.4124*t[0]+.3576*t[1]+.1805*t[2])/.95047),n=a(.2126*t[0]+.7152*t[1]+.0722*t[2]),c=a((.0193*t[0]+.1192*t[1]+.9505*t[2])/1.08883);return[116*n-16,500*(o-n),200*(n-c)]}var me=e=>Math.hypot(e[1],e[2]),ve=(e,t)=>Math.round(Math.hypot(...W(e).map((a,o)=>a-W(t)[o])));var Ae=`#version 300 es
in vec2 p; out vec2 uv; void main(){ uv=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;function he(e,t=!1){let a=e.getContext("webgl2",{alpha:t,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!a)return null;let o=a.createBuffer();return a.bindBuffer(a.ARRAY_BUFFER,o),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a}function M(e,t){let a=e.getExtension("KHR_parallel_shader_compile"),o=e.createProgram(),n=[];for(let[f,r]of[[e.VERTEX_SHADER,Ae],[e.FRAGMENT_SHADER,t]]){let l=e.createShader(f);e.shaderSource(l,r),e.compileShader(l),n.push(l),e.attachShader(o,l)}e.bindAttribLocation(o,0,"p"),e.linkProgram(o);let c=null,i=()=>{if(!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error(n.map(r=>e.getShaderInfoLog(r)).join()+e.getProgramInfoLog(o));c={};let f=e.getProgramParameter(o,e.ACTIVE_UNIFORMS)||0;for(let r=0;r<f;r++){let l=e.getActiveUniform(o,r);c[l.name.replace("[0]","")]={l:e.getUniformLocation(o,l.name),t:l.type}}};return{ready:()=>!a||e.isContextLost()||e.getProgramParameter(o,a.COMPLETION_STATUS_KHR),use(f={}){c||i(),e.useProgram(o);let r=0;for(let l in f){let m=c[l];if(!m)continue;let h=f[l];m.t===e.SAMPLER_2D?(e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_2D,h),e.uniform1i(m.l,r++)):m.t===e.FLOAT?e.uniform1f(m.l,h):m.t===e.FLOAT_VEC2?e.uniform2fv(m.l,h):m.t===e.FLOAT_VEC3?e.uniform3fv(m.l,h):m.t===e.FLOAT_VEC4?e.uniform4fv(m.l,h):e.uniform1i(m.l,h)}}}}var ee=e=>new Promise(t=>{let a=performance.now();(function o(){e.every(n=>n.ready())||performance.now()-a>15e3?t():setTimeout(o,16)})()});function O(e,t,a,o=!1){let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,a,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o&&e.generateMipmap(e.TEXTURE_2D);let c=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return{t:n,f:c,w:t,h:a,ok:i,free(){e.deleteTexture(n),e.deleteFramebuffer(c)}}}function $(e,t,a,o){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,a,o),e.drawArrays(e.TRIANGLES,0,3)}var B=`#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o;`,te=`
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec3 hash3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
`,Se=B+te+`
uniform vec2 size; uniform int N; uniform vec4 P[12]; uniform vec4 Q[12];
void main(){
  vec2 w=uv*size; float h=0.,g=0.,c=0.;
  for(int i=0;i<N;i++){
    float an=P[i].z,W=P[i].w,k=Q[i].x,L=Q[i].y,sd=Q[i].z,dry=Q[i].w;
    vec2 d=w-P[i].xy; float ca=cos(an),sa=sin(an); vec2 l=vec2(d.x*ca+d.y*sa,-d.x*sa+d.y*ca);
    // 手の弧。まっすぐな線ではなく、ゆるい円の上を走らせる
    float s=l.x,t=l.y; if(abs(k)>.001){ float R=1./k; vec2 z=vec2(l.x,R-l.y); float rr=length(z)*sign(R); t=R-rr; s=atan(z.x*sign(R),z.y*sign(R))*R; }
    s/=W; t/=W; float LL=L/W;
    t+=(vn(vec2(s*.55,sd))-.5)*.10+(vn(vec2(s*1.7,sd+4.))-.5)*.035;
    float ww=1.+(vn(vec2(s*.8,sd+9.))-.5)*.12+(vn(vec2(s*3.,sd+2.*sign(t)))-.5)*.022; float u=t/ww;
    // 筋。太い筋ほど深く、長く続く
    float b1=vn(vec2(u*2.2+sd*3.1,s*.12+sd)),b2=vn(vec2(u*5.5+sd*1.7,s*.16+sd*2.)),b3=vn(vec2(u*13.+sd*2.3,s*.22+sd)),b4=vn(vec2(u*31.+sd,s*.40)),b5=vn(vec2(u*74.+sd,s*.9+sd)),b6=vn(vec2(u*160.,s*2.1+sd));
    float st=b1*.66+b2*.24+b3*.07+b4*.02+b5*.01;
    float cap=s<0.?length(vec2(s*1.15,u)):abs(u); cap+=(b2-.5)*.03*smoothstep(0.,-.45,s);
    // 塗り始めの丸い縁では、細かい筋を消してなめらかにつなぐ
    float calm=smoothstep(.50,.78,cap)*smoothstep(.15,-.25,s); st=mix(st,b1*.66+.17,calm);
    float edge=1.-smoothstep(.955,1.,cap+(vn(vec2(s*5.,sd+u*2.))-.5)*.035);
    // 終わりは筋の濃い所だけ残って途切れる
    float tail=(s-(LL-dry))/max(dry,.01); float th=smoothstep(tail-.12,tail+.16,st*1.18+.02);
    float m=edge*th; if(m<=0.) continue;
    float au=abs(u);
    float body=.34+.56*st+.10*(b1-.5)+.10*(vn(vec2(s*.45+sd,u*1.1))-.5);
    // 両わきへ押し出された縁
    float rim=exp(-pow((cap-.90)/.075,2.))*(.20+.42*vn(vec2(s*.9+sd,sd*3.+sign(u))))+exp(-pow((cap-.78)/.16,2.))*.10;
    float start=exp(-pow((s-.10)/.42,2.))*.22;
    float hh=(body+rim+start)*mix(1.,smoothstep(1.02,.86,cap),1.)*mix(.55,1.,th);
    float gg=((b3-.5)*.16+(b4-.5)*.12+(b5-.5)*.055+(b6-.5)*.022)*(1.-.5*rim)*(1.-calm);
    // 前の塗りを押しのけて上に載る。縁の外側は、少しだけ盛り上がりが残る
    float mm=smoothstep(0.,.55,m);
    h=mix(h,h*.07+hh,mm); g=mix(g,gg,mm); c=max(c*(1.-mm*.0),smoothstep(0.,.6,m)*mix(.80,1.,smoothstep(.2,.5,hh)));
  }
  o=vec4(h,g,c,1.);
}`,_e=B+`
uniform sampler2D H; uniform vec2 px; uniform float rad;
void main(){ vec4 c=texture(H,uv); float a=0.,w=0.;
  for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){ vec2 d=vec2(float(x),float(y)); float k=exp(-dot(d,d)*.16); a+=texture(H,uv+d*px*rad).r*k; w+=k; }
  a/=w; o=vec4(a,c.g+(c.r-a)*.5,c.b,1.); }`,qe=B+te+`
vec2 cell(vec2 p,float N){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 q=mod(i+g,N); vec2 r=g+.5+(hash2(q)-.5)*.86-f; float d=dot(r,r); if(d<a){ b=a; a=d; } else if(d<b) b=d; }
  return vec2(sqrt(a),sqrt(b)); }
float pn(vec2 p,float N){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(mod(i,N)),hash(mod(i+vec2(1,0),N)),f.x),mix(hash(mod(i+vec2(0,1),N)),hash(mod(i+vec2(1,1),N)),f.x),f.y); }
void main(){
  vec2 p=uv; vec2 q=p*88.+vec2(pn(p*22.,22.),pn(p*22.+5.,22.))*2.2; q=vec2(q.x,q.y);
  vec2 a=cell(q,88.), b=cell(p*170.+3.,170.);
  float f1=smoothstep(-.12,.62,a.y-a.x), f2=smoothstep(-.15,.7,b.y-b.x);
  float h=f1*.42+f2*.34; h*=.35+.75*pn(p*9.,9.);
  float pore=0.; vec2 z=p*15.; vec2 zi=floor(z); vec2 zf=fract(z)-.5-(hash2(mod(zi,15.)+40.)-.5)*.6; pore=smoothstep(.085,.02,length(zf*vec2(1.,1.25)))*step(.35,hash(mod(zi,15.)+9.));
  h-=pore*.22;
  float t=pn(p*5.,5.)*.5+pn(p*13.,13.)*.3+pn(p*37.,37.)*.2;
  o=vec4(h,t,pore,1.);
}`,ae=`
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
vec3 outc(vec3 c){ return pow(clamp(c,0.,1.),vec3(1./2.2)); }
float sb(float x,float a,float b,float e0,float e1){ return smoothstep(a-e0,a+e0,x)*(1.-smoothstep(b-e1,b+e1,x)); }
// 撮影台の光。上に大きな布の光、斜めに細い光の筋、下から弱い返し。k＝粗さ、lx＝光の位置
float studio(vec2 r,float k,float lx){
  float e=mix(.03,.50,k); vec2 q=vec2(r.x*.97+r.y*.24,r.y*.97-r.x*.24);
  float x=q.x-lx;
  // 主の光: 上の辺はくっきり、下へ向かってゆっくり消える
  float key=sb(q.y,.30,.86,mix(.16,.5,k),e)*sb(x,-.95,.75,.30+e,.18+e); key*=mix(.55+.45*smoothstep(.25,.8,q.y),.7,k);
  float slit=sb(x,-.62,-.50,e*.8,e*.8)*sb(q.y,-.75,.55,.25+e,.2+e);
  float slit2=sb(x,.47,.515,e*.7,e*.7)*sb(q.y,-.55,.62,.3+e,.2+e);
  float low=sb(q.y,-.86,-.62,e,.12+e)*sb(x,-.3,.7,.3,.3);
  return key*1.18*mix(1.,.55,k)+slit*.85*mix(1.,.40,k)+slit2*.55*mix(1.,.35,k)+low*.20+.030*smoothstep(-.6,.9,q.y);
}`,Pe=B+te+ae+`
uniform sampler2D H,K; uniform vec2 size,px,res; uniform vec4 view; uniform float clear;
uniform vec3 A,B,S[5]; uniform vec3 fin; uniform vec4 seam; uniform float lx,skins,coat,skz,cover,edge,bal,skd;
vec2 hx(vec2 p,float fine){ vec4 a=textureLod(H,p,0.); return vec2(a.r+a.g*fine,a.b); }
void main(){
  // 画面の点 → 塗り跡の点
  vec2 sp=vec2(uv.x*res.x,uv.y*res.y); vec2 hp=(view.xy+uv*view.zw)/size; vec3 F=fin; vec3 col; vec3 sk=S[0];
  float row=0.;
  if(skins>1.5){ float y=(1.-uv.y)*skins; row=min(floor(y),skins-1.); sk=S[int(row)]; hp=vec2(view.x+uv.x*view.z,view.y+(1.-fract(y))*view.w)/size; }
  col=mix(A,B,smoothstep(-.7,.7,dot(sp-seam.xy,seam.zw)));
  float k=F.x,lm=F.y,fine=F.z; col=lin(col); sk=lin(sk);
  vec2 kp=hp*size*skz; vec3 kt=texture(K,kp).rgb;
  vec2 e=px*1.4; vec2 c0=hx(hp,fine);
  float ax=hx(hp+vec2(e.x,0),fine).x,bx=hx(hp-vec2(e.x,0),fine).x,ay=hx(hp+vec2(0,e.y),fine).x,by=hx(hp-vec2(0,e.y),fine).x;
  vec2 g=vec2(ax-bx,ay-by)/(2.*e*size)*edge;
  // 肌の溝。薄く塗れた所には溝が透けて出る
  vec2 ke=vec2(1./1024.); vec2 kg=vec2(texture(K,kp+vec2(ke.x,0)).r-texture(K,kp-vec2(ke.x,0)).r,texture(K,kp+vec2(0,ke.y)).r-texture(K,kp-vec2(0,ke.y)).r);
  float lo=textureLod(H,hp,5.).r, lo2=textureLod(H,hp,3.).r, cav=c0.x-mix(lo,lo2,.5);
  float thick=c0.x*mix(1.,1.35,step(1.5,coat));
  float thin=1.-smoothstep(.10,.46,thick);
  vec3 n=normalize(vec3(-g-kg*thin*skd*.7,1.));
  vec3 ns=normalize(vec3(-kg*skd,1.));
  vec3 L=normalize(vec3(-.42+lx*.5,.74,.60));
  // --- 肌
  float sd=clamp(dot(ns,L)*.75+.42,0.,1.2);
  vec3 sc=sk*(.90+.20*(kt.g-.5)*vec3(.8,1.05,1.15))*mix(.95,1.02,smoothstep(.1,.8,kt.r)); sc*=mix(vec3(1.),vec3(1.06,.92,.86),smoothstep(.35,.75,kt.g)*.55); sc*=1.-kt.b*.05;
  vec3 rs=reflect(vec3(0,0,-1),ns); float ssp=studio(rs.xy*.9+vec2(0,.28),.62,lx);
  vec3 skin=sc*mix(.52,1.02,sd)+ssp*(.030+.02*(1.-sk.g));
  // 塗った縁が肌に落とす影と、縁の赤み
  vec2 so=vec2(.0060,-.0085)/size; float sh=textureLod(H,hp-so*vec2(1.,1.),2.).b; float sh2=textureLod(H,hp,4.).b;
  skin*=1.-.42*sh; skin*=mix(vec3(1.),vec3(.98,.86,.84),sh2*.6);
  // --- 紅
  float cv=clamp(c0.y*mix(cover*.70,1.12,smoothstep(.12,.62,thick)),0.,1.); if(coat>1.5) cv=1.-pow(1.-cv,2.2);
  float df=clamp(dot(n,L)*.70+.34,0.,1.15);
  float ao=smoothstep(-.20,.12,cav);
  vec3 deep=col*col*.78+col*.05;
  vec3 body=mix(deep,col,clamp(df*1.02,0.,1.))*mix(.34,1.16,df)*mix(.46,1.05,ao);
  // 薄い所は下の肌の明るさを拾う
  body=mix(body,(sc*.45+.55*max(max(col.r,col.g),col.b))*mix(vec3(1.),col/max(max(col.r,col.g),col.b)+.02,.93)*mix(.6,1.05,df),thin*.40*(1.-k*.7));
  body+=col*vec3(1.,.35,.30)*pow(1.-n.z,1.5)*.20;
  vec2 mic=(vec2(vn(sp*.55),vn(sp*.55+19.))-.5)*mix(.012,.16,k);
  vec3 nn=normalize(vec3(n.xy+mic,n.z)); vec3 r=reflect(vec3(0,0,-1),nn);
  float s=studio(r.xy,k,lx); float s2=studio(r.xy,min(1.,k+.30),lx);
  float fr=.05+.95*pow(1.-clamp(nn.z,0.,1.),5.);
  float amt=mix(.86,.085,smoothstep(0.,1.,k));
  vec3 spec=(s*.78+s2*.30)*amt*mix(vec3(1.),col*1.3+.42,.22+.3*k)*mix(.42,1.,ao)+fr*s2*.35*(1.-k);
  spec*=mix(col*2.2+.06,vec3(1.),smoothstep(.04,.80,s)); vec3 lip=body+spec;
  // 細かい粒の光
  if(lm>.01){ vec2 q=sp/bal; vec2 i=floor(q); vec3 z=hash3(i+7.); vec2 f=fract(q)-.5-(z.xy-.5)*.6; vec3 mm=normalize(vec3((hash3(i+31.).xy-.5)*1.3,1.));
    float gl=pow(clamp(dot(normalize(n+mm*.8-vec3(0,0,.8)),normalize(vec3(-.18+lx*.5,.40,.9))),0.,1.),60.)*smoothstep(.40*z.z+.12,.04,length(f))*step(.62,z.z); lip+=gl*lm*(vec3(1.,.90,.84)*.55+col*.5); }
  vec3 c=mix(skin,lip,cv);
  // 明るすぎる所を白で潰さず、なだらかに丸める
  c=c/(1.+max(vec3(0.),c-.72)*.62);
  vec2 v=uv-.5; c*=1.-dot(v,v)*.16;
  c+=(hash(sp+.5)-.5)*.006;
  if(clear>.5){ lip*=mix(1.,.86,smoothstep(.25,.55,uv.y)); float al=clamp(cv*1.15,0.,1.); o=vec4(outc(lip/(1.+max(vec3(0.),lip-.72)*.62))*al,max(al,sh*.45)); return; }
  o=vec4(outc(c),1.);
}`,T=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),j=class{constructor(){this.cv=document.createElement("canvas");let t=this.gl=he(this.cv,!0);if(!t||!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))throw new Error("nogl");this.p={relief:M(t,Se),level:M(t,_e),skin:M(t,qe),shade:M(t,Pe)},this.map={}}begin(){let t=this.gl;this.k=O(t,1024,1024,!0),this.p.skin.use({}),$(t,this.k.f,1024,1024),t.bindTexture(t.TEXTURE_2D,this.k.t),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.REPEAT),t.generateMipmap(t.TEXTURE_2D)}relief(t,a,o,n,c=1){let i=this.gl,f=Math.min(1,4e3/(n*a[0]/a[1])),r=Math.round(n*f),l=Math.round(r*a[0]/a[1]),m=O(i,l,r),h=O(i,l,r,!0),L=[],b=[];for(let g=0;g<12;g++){let u=o[g]||[0,0,0,1,0,0,0,1];L.push(u[0],u[1],u[2],u[3]),b.push(u[4],u[5],u[6],u[7])}this.p.relief.use({size:a,N:o.length,P:L,Q:b}),$(i,m.f,l,r),this.p.level.use({H:m.t,px:[1/l,1/r],rad:c*r/1e3}),$(i,h.f,l,r),i.bindTexture(i.TEXTURE_2D,h.t),i.generateMipmap(i.TEXTURE_2D),m.free(),this.map[t]?.t.free(),this.map[t]={t:h,size:a,px:[1/l,1/r]}}shade(t,a,o,n,c){let i=this.gl,f=this.map[a];(this.cv.width!==o||this.cv.height!==n)&&(this.cv.width=o,this.cv.height=n);let r=[];for(let l=0;l<5;l++)r.push(...c.S[l]||c.S[0]);if(this.p.shade.use({H:f.t.t,K:this.k.t,size:f.size,px:f.px,res:[o,n],view:c.view||[0,0,...f.size],A:c.A,B:c.B||c.A,S:r,fin:c.fin,clear:c.clear?1:0,seam:c.seam||[1e6,0,1,0],lx:c.lx||0,skins:c.skins||1,coat:c.coat||1,skd:c.skd??.5,skz:c.skz||.9,cover:c.cover??1,edge:c.edge??.055,bal:c.bal||3.4}),$(i,null,o,n),t){(t.width!==o||t.height!==n)&&(t.width=o,t.height=n);let l=t.getContext("2d");l.clearRect(0,0,o,n),l.drawImage(this.cv,0,0)}}};var Fe=`#version 300 es
precision highp float; in vec2 uv; out vec4 o;`+ae+`
uniform vec2 res; uniform vec3 lipc,gnd; uniform float k,out_,turn,lx,H0; uniform vec4 cam; uniform int aa;
float cyl(vec3 p,float r,float h,float e){ vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e); return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
float smax(float a,float b,float s){ float h=clamp(.5-.5*(b-a)/s,0.,1.); return mix(b,a,h)+s*h*(1.-h); }
vec2 U(vec2 a,vec2 b){ return a.x<b.x?a:b; }
vec3 rot(vec3 p){ float c=cos(turn),s=sin(turn); return vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z); }
vec2 map(vec3 p){
  // 外の軸・色の輪・中の軸・芯
  vec2 d=vec2(cyl(p-vec3(0,.56,0),.350,.56,.022),1.);
  d=U(d,vec2(cyl(p-vec3(0,1.135,0),.336,.030,.008),4.));
  d=U(d,vec2(cyl(p-vec3(0,1.185,0),.350,.026,.010),1.));
  d=U(d,vec2(cyl(p-vec3(0,1.44,0),.283,.30,.012),2.));
  float top=1.74+out_*.86; vec3 b=p-vec3(0,top-.7,0); vec3 q=rot(b);
  float bl=cyl(b,.236,.7,.05); vec3 nn=normalize(vec3(-.80,.60,.0));
  // 切り口は、わずかにくぼむ
  float cut=dot(q-vec3(.0,.42,0),nn); float w=length(cross(q-vec3(0,.42,0),nn)); cut+=.012*smoothstep(.22,.0,w);
  bl=smax(bl,cut,.045); d=U(d,vec2(bl,3.)); return d; }
vec3 nor(vec3 p){ vec3 n=vec3(0.); for(int i=min(aa,0);i<4;i++){ vec3 e=vec3(float(((i+3)>>1)&1),float((i>>1)&1),float(i&1))*2.-1.; n+=e*map(p+e*.0009).x; } return normalize(n); }
// 銀に映る部屋。縦に長い明かりと暗い布が交互に並ぶ。下は床の色
vec3 room(vec3 r,float k2){
  float x=r.x-lx*.35; float e=mix(.02,.25,k2);
  float m=.035+.95*sb(x,-.80,-.42,e,.10+e)+.50*sb(x,-.20,-.13,e,e)+.80*sb(x,.52,.66,.03+e,e)+.16*sb(x,.80,.97,.05,.05)+.10*smoothstep(-.1,.4,x)*smoothstep(.5,.3,x);
  m*=mix(.75,1.05,smoothstep(-.4,.5,r.y)); vec3 c=vec3(m)*vec3(1.,.985,.975); c=mix(c,gnd*(.25+.9*m)+.02,smoothstep(-.22,-.62,r.y)*.75);
  return c+vec3(1.)*smoothstep(.70,.95,r.y)*.55; }
vec4 shot(vec2 q){
  vec3 ro=vec3(0.,cam.y+1.35,9.), ta=vec3(0.,cam.y,0.); vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);
  vec3 rd=normalize(f*cam.x+r*(q.x+cam.z)+u*q.y); float t=6.5; vec2 h=vec2(1.,0.);
  for(int i=0;i<110;i++){ h=map(ro+rd*t); if(h.x<.0008||t>13.) break; t+=h.x*.88; }
  vec3 L=normalize(vec3(-.55,1.05,.50)); float gt=-ro.y/rd.y;
  if(t>13.||(gt>0.&&gt<t)){
    if(gt<0.||gt>16.) return vec4(0.);
    vec3 g=ro+rd*gt; float sh=1.,s=.02; for(int j=0;j<40;j++){ float d=map(g+L*s).x; sh=min(sh,4.*d/s+.02); s+=clamp(d,.02,.16); if(s>4.) break; }
    float ao=clamp(map(g+vec3(0,.05,0)).x/.22,0.,1.); float a=(1.-clamp(sh,0.,1.))*.40+(1.-ao)*.38;
    // 塗膜の床に、軸がうっすら映る
    vec3 rr=reflect(rd,vec3(0,1,0)); float t2=.01; vec2 h2; for(int i=0;i<60;i++){ h2=map(g+rr*t2); if(h2.x<.002||t2>4.) break; t2+=h2.x*.9; }
    vec3 rc=vec3(0.); float ra=0.; if(t2<4.){ vec3 p2=g+rr*t2,n2=nor(p2); vec3 z=reflect(rr,n2); rc=h2.y>2.5?lin(lipc)*.7:room(vec3(z.x,abs(z.y),z.z),.4)*.8; ra=.20*exp(-t2*.9); }
    a*=smoothstep(1.,.80,abs(q.x)/(res.x/res.y))*smoothstep(-1.,-.90,q.y); float al=max(a,ra); vec3 cc=rc*ra/max(al,.001); return vec4(outc(cc),clamp(al,0.,.8)); }
  vec3 p=ro+rd*t,n=nor(p); vec3 rf=reflect(rd,n); vec3 vv=vec3(dot(n,r),dot(n,u),dot(n,-f)); vec3 vr=vec3(dot(rf,r),dot(rf,u),dot(rf,-f));
  float ao=clamp(.30+.70*map(p+n*.12).x/.12,0.,1.); float fr=pow(1.-clamp(dot(n,-rd),0.,1.),5.); vec3 c;
  if(h.y<1.5) c=room(vr,.0)*vec3(.95,.95,.96)+fr*.1;
  else if(h.y<2.5){ float rg=sin(p.y*95.); vec3 z=normalize(vr+vec3(0.,rg*.05,0.)); c=room(z,.35)*.92; c*=.86+.14*smoothstep(-1.,.2,rg); }
  else if(h.y>3.5) c=lin(lipc)*.30+vec3(.5)*studio(vr.xy,.2,lx)*.5;
  else { vec3 col=lin(lipc); float df=clamp(dot(vv,normalize(vec3(-.42,.74,.60)))*.70+.36,0.,1.15);
    vec3 body=mix(col*col*.7+col*.04,col,clamp(df,0.,1.))*mix(.34,1.14,df); body+=col*vec3(1.,.35,.3)*pow(1.-vv.z,1.5)*.25;
    float kk=min(1.,k*.75+.16); float s=studio(vr.xy,kk,lx); float fade=mix(1.,smoothstep(1.95,2.62,p.y+vv.x*.25)*.85+.10,smoothstep(.25,.7,vv.y)); c=body+s*fade*mix(.44,.09,k)*mix(vec3(1.),col*1.3+.35,.45); c+=fr*.25*(1.-k); c*=mix(.42,1.,smoothstep(1.72,1.96,p.y)); }
  c*=mix(.35,1.,ao); c=c/(1.+max(vec3(0.),c-.78)*.5); return vec4(outc(c),1.);
}
void main(){ vec2 px=1./res; vec4 a=vec4(0.); int N=aa; for(int y=0;y<N;y++)for(int x=0;x<N;x++){ vec2 j=(vec2(float(x),float(y))+.5)/float(N)-.5; vec4 s=shot(((uv+j*px)*2.-1.)*vec2(res.x/res.y,1.)); a+=vec4(s.rgb*s.a,s.a); } o=a/float(N*N); }`,K=class{constructor(t){this.gl=t,this.p=M(t,Fe)}render(t,a,o){let n=this.gl;(n.canvas.width!==t||n.canvas.height!==a)&&(n.canvas.width=t,n.canvas.height=a),this.p.use({res:[t,a],lipc:o.lip,gnd:o.gnd.map(c=>c**2.2),k:o.k,out_:o.out??1,turn:o.turn??.5,lx:o.lx||0,cam:[o.zoom||6.4,o.cy??1.28,o.cx||0,0],aa:o.aa||2}),$(n,null,t,a)}};var p=e=>document.querySelector(e),E=e=>[...document.querySelectorAll(e)],U=document.documentElement,re=matchMedia("(prefers-reduced-motion:reduce)"),V=e=>e.toLocaleString("ja-JP"),x=.22,_=Math.hypot(1,x),oe=["一","二","三"],s={pair:[0,5],old:1,tb:innerWidth<900,cut:.5,coat:1,plan:1,slots:[{c:0,f:0},{c:5,f:0},{c:2,f:0}],own:!1,lx:0},z=s.pair.map(e=>T(d[e].lip)),ue=[{say:"窓の形まで映る、ぬれた面",p:["少し透ける、ごく細かな粒入り。","三つの中では、いちばんコップに移る油の多さ。気になる日は、塗ったあとに紙で軽くひと押し。","落とす時は、いつもの化粧落とし。"]},{say:"光のにじむ、やわらかな面",p:["いちばん透ける、細かな粒をたっぷり。","コップへの移り方は、つやとマットの中間。塗り直しは、上から重ねるだけ。","落とす時は、いつもの化粧落とし。残った粒は、ぬれた綿で。"]},{say:"筋まで見える、さらりとした面",p:["一回で肌が隠れる、粒なしの濃さ。","三つの中では、いちばんコップに移りにくい面。それでも、まったく移らないわけではない一本。",'落とす時は、化粧落としを<span class="nb">なじませて数秒。</span>']}];p("#edge").innerHTML=d.map((e,t)=>`<button type="button" data-color="${t}" aria-label="${e.name}"><canvas aria-hidden="true" style="background:url(assets/edge_${e.id}.webp) 0 0/100% 100%"></canvas><span aria-hidden="true">${e.name.replace("あめ",'<i style="font-style:normal">あめ</i>')}</span><small aria-hidden="true"></small></button>`).join("");p("#leaves").innerHTML=d.map((e,t)=>`<button type="button" class="leaf" data-color="${t}"><span class="pic"><canvas class="face" aria-hidden="true"></canvas></span><span class="cap"><strong>${e.name}</strong><em>${e.note.map(a=>`<span class="nb">${a}</span>`).join("")}</em><span class="on"></span></span></button>`).join("");p("#coat").innerHTML=[["一回塗り","普段の濃さ"],["二回塗り","色もつやも厚く"]].map((e,t)=>`<button type="button" data-coat="${t+1}">${e[0]}<br>${e[1]}</button>`).join("");p("#tones").innerHTML=S.map(e=>`<li><span>${e.name}</span><div class="dif"></div></li>`).join("");p("#fins").innerHTML=k.map((e,t)=>`<article class="leaf"><div class="pic"><canvas class="face" aria-hidden="true"></canvas></div><div class="cap"><strong>${e.name}</strong><p>${ue[t].say}</p>${ue[t].p.map(a=>`<p>${a}</p>`).join("")}<button class="pickf" type="button" data-fin="${t}"></button></div></article>`).join("");p("#plans").innerHTML=X.map((e,t)=>`<button class="plan" type="button" data-plan="${t}"><b>${e.n}本</b><span class="num">${V(e.price)}<small>円</small></span><span>${e.text.split("|").map(a=>`<span class="nb">${a}</span>`).join("")}</span></button>`).join("");p("#last").innerHTML=d.map((e,t)=>`<i style="--c:${e.lip};--i:var(--i${t})"></i>`).join("");var v=null,H=null,Q=new Set,q=new Map,J=new Set,Ee=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting?(Q.add(t.target),J.delete(t.target)&&q.get(t.target)?.(1)):Q.delete(t.target)}),{rootMargin:"25% 0px"});function P(e,t){q.set(e,t),J.add(e),Ee.observe(e)}function R(e,t=1){for(let a of e)q.has(a)&&(Q.has(a)?q.get(a)(t):J.add(a))}var se=()=>R(q.keys());function A(e,t=1){let a=e.clientWidth,o=e.clientHeight,n=Math.min(2,Math.max(1.4,devicePixelRatio||1)),c=Math.min(n,Math.sqrt((t<1?15e5:34e5)/Math.max(1,a*o)));return[Math.max(2,Math.round(a*c)),Math.max(2,Math.round(o*c)),c]}function ge(e,t,a=s.tb){return a?[e/2,(1-s.cut)*t,x/_,-1/_]:[s.cut*e,t/2,1/_,-x/_]}var C=e=>T(S[e].hex),F=e=>({fin:k[e].fin,cover:k[e].cover});function le(e,t){let[a,o]=[e.clientWidth,e.clientHeight];e.width=a,e.height=o;let n=e.getContext("2d");t(n,a,o)}var y=p("#hero");function He(e){if(!v&&s.pair.join()==="0,5"&&s.cut===.5&&s.tb===innerWidth<900){y.getContext("2d").clearRect(0,0,y.width,y.height);return}if(!v){le(y,(n,c,i)=>{if(n.fillStyle=d[s.pair[0]].lip,n.fillRect(0,0,c,i),n.fillStyle=d[s.pair[1]].lip,n.beginPath(),s.tb){let f=s.cut*i;n.moveTo(0,f+c/2*x),n.lineTo(c,f-c/2*x),n.lineTo(c,i),n.lineTo(0,i)}else{let f=s.cut*c;n.moveTo(f+i/2*x,0),n.lineTo(c,0),n.lineTo(c,i),n.lineTo(f-i/2*x,i)}n.fill()});return}let[t,a,o]=A(y,e);v.shade(y,"hero",t,a,{A:z[0],B:z[1],S:[C(1)],...F(s.slots[0].f),seam:ge(t,a),lx:s.lx,bal:2.3*o,skz:1.3,skd:.34})}P(y,He);var w=p("#skins");P(w,e=>{if(!v){le(w,(c,i,f)=>{let r=f/5;S.forEach((l,m)=>{c.fillStyle=l.hex,c.fillRect(0,m*r,i,r+1);let h=s.cut*i+(f/2-(m+.5)*r)*x,L=i*(innerWidth<900?.06:.27);c.fillStyle=d[s.pair[0]].lip,c.fillRect(L,m*r+r*.42,Math.max(0,h-L),r*.4),c.fillStyle=d[s.pair[1]].lip,c.fillRect(h,m*r+r*.42,i*.95-h,r*.4)})});return}let[t,a,o]=A(w,e),n=t/a*5;v.shade(w,"one",t,a,{A:z[0],B:z[1],S:S.map(c=>T(c.hex)),skins:5,view:[0,0,n,1],...F(s.slots[0].f),coat:s.coat,seam:ge(t,a,!1),lx:s.lx,bal:2.3*o,skz:innerWidth<900?.3:.24})});P(p("#bare"),()=>{let e=p("#bare");if(!v)return;let[t,a]=A(e,.5),o=p("#arm").clientWidth/p("#arm").clientHeight*5;v.shade(e,"none",t,a,{A:z[0],S:[C(0)],...F(0),view:[0,1,o,a/t*o],skz:innerWidth<900?.3:.24})});function fe(e,t,a,o,n={}){if(!v){le(e,(b,g,u)=>{b.fillStyle=d[n.c??s.pair[0]].lip,b.fillRect(0,0,g,u),n.two&&(b.fillStyle=d[s.pair[1]].lip,b.beginPath(),b.moveTo(0,u/2+g/2*x),b.lineTo(g,u/2-g/2*x),b.lineTo(g,u),b.lineTo(0,u),b.fill())});return}let[c,i,f]=A(e,1),r=c/i,l=n.z||1;l*r>1.76&&(l=1.76/r);let m=l*r,h=Math.min(1.8-m/2,Math.max(m/2,n.x??.9)),L=Math.min(1-l/2,Math.max(l/2,n.y??.5));v.shade(e,"leaf",c,i,{A:t,B:a||t,S:[C(1)],...F(o),view:[h-m/2,L-l/2,m,l],seam:a?[c/2,i/2,x/_,-1/_]:[1e6,0,1,0],lx:n.lx||0,bal:2.3*f})}E("#leaves .face").forEach((e,t)=>P(e,()=>fe(e,T(d[t].lip),null,0,{c:t,x:.8})));E("#fins .face").forEach((e,t)=>P(e,()=>fe(e,z[0],z[1],t,{two:!0,z:.92,x:.85})));function Ie(e,t){let a=s.slots[t],o=T(d[a.c].lip);fe(e.querySelector(".face"),o,null,a.f,{c:a.c,z:.8,x:.95});let n=e.querySelector(".body");if(!H){n.style.background=`url(assets/stick_${d[a.c].id}.webp) center bottom/contain no-repeat`;return}let c=Math.min(1400,Math.round(n.clientHeight*Math.min(2,Math.max(1.25,devicePixelRatio||1))));c&&(n.style.background="",H.render(c,c,{lip:o,gnd:o,k:k[a.f].fin[0],turn:.5+t*.3,zoom:6.1,cy:1.24}),n.width=c,n.height=c,n.getContext("2d").drawImage(v.cv,0,0))}var ie=e=>(s.tb?["上","下"]:["左","右"])[e];function N(){s.pair.forEach((t,a)=>{let o=d[t],n=W(o.lip);p(a?"#sayB":"#sayA").innerHTML=`<p>${o.say.map(c=>`<span class="nb">${c}</span>`).join("")}</p><div class="vals"><span>明るさ<b>${Math.round(n[0])}</b></span><span>あざやかさ<b>${Math.round(me(n))}</b></span></div>`,U.style.setProperty(a?"--cb":"--ca",o.lip)}),E("[data-color]").forEach(t=>{let a=s.pair.indexOf(+t.dataset.color);t.setAttribute("aria-pressed",a>=0);let o=t.querySelector("small,.on");a>=0&&(o.textContent=t.classList.contains("leaf")?`${ie(a)}の色`:ie(a))}),E(".dif").forEach((t,a)=>{t.innerHTML=s.pair.map(o=>`<b><i style="--c:${d[o].lip}"></i><span class="sr">${d[o].name}と肌の差 </span>${ve(d[o].lip,S[a].hex)}</b>`).join("")});let e=d[s.pair[0]].gnd;U.style.setProperty("--gnd",e),p("meta[name=theme-color]").content=e,p("#turn").textContent=s.tb?"左右で比べる":"上下で比べる",p("#plate").classList.toggle("tb",s.tb),Te()}function I(e){let t=X[s.plan],a=p("#cards"),o=document.activeElement?.dataset,n=e&&o?.slot!==void 0?`[data-slot="${o.slot}"]${o.c!==void 0?`[data-c="${o.c}"]`:`[data-f="${o.f}"]`}`:"";for(a.style.setProperty("--n",t.n);a.children.length>t.n;){let c=a.lastChild;Ee.unobserve(c),q.delete(c),Q.delete(c),J.delete(c),c.remove()}for(;a.children.length<t.n;){let c=document.createElement("article"),i=a.children.length;c.className="card leaf",c.innerHTML='<div class="pic"><canvas class="face" aria-hidden="true"></canvas><canvas class="body" aria-hidden="true"></canvas></div><div class="cap"></div>',a.append(c),P(c,()=>Ie(c,i))}[...a.children].forEach((c,i)=>{let f=s.slots[i];c.querySelector(".cap").innerHTML=`<strong><small>${oe[i]}本目</small>${d[f.c].name}</strong><div class="sw" role="group" aria-label="${oe[i]}本目の色">${d.map((r,l)=>`<button type="button" data-slot="${i}" data-c="${l}" style="--c:${r.lip};--i:var(--i${l})" aria-label="${r.name}" aria-pressed="${f.c===l}"></button>`).join("")}</div><div class="sf" role="group" aria-label="${oe[i]}本目の仕上げ">${k.map((r,l)=>`<button type="button" data-slot="${i}" data-f="${l}" aria-pressed="${f.f===l}">${r.name}</button>`).join("")}</div>`}),n&&a.querySelector(n)?.focus({preventScroll:!0}),p("#h-order").innerHTML=`<span class="nb">選んだ${["一色","二色","三本"][s.plan]}の、</span><span class="nb">注文の札</span>`,E("[data-plan]").forEach((c,i)=>c.setAttribute("aria-pressed",i===s.plan)),E("[data-fin]").forEach((c,i)=>{let f=s.slots.slice(0,2).every(r=>r.f===i);c.setAttribute("aria-pressed",f),c.textContent=f?`二色とも${k[i].name}`:`${k[i].name}に替える`}),p("#sum").innerHTML=s.slots.slice(0,t.n).map(c=>`<div><dt>${d[c.c].name}</dt><dd>${k[c.f].name}</dd></div>`).join("")+`<div><dt>ペカリ ${t.n}本</dt><dd><span class="num">${V(t.price)}</span><small>円</small></dd></div><div><dt>送料</dt><dd>${t.ship?`<span class="num">${t.ship}</span><small>円</small>`:"無料"}</dd></div><div class="all"><dt>合計（税込）</dt><dd><span class="num">${V(t.price+t.ship)}</span><small>円</small></dd></div>`,p("#done").hidden=!0}var Ue=E(".rod"),ke=E(".rod input");function Te(){Ue.forEach((t,a)=>{let o=s.tb&&!a;t.style.left=o?"50%":`${s.cut*100}%`,t.style.top=o?`${s.cut*100}%`:"50%"});let e=Math.round(s.cut*100);ke.forEach(t=>{t.value=e,t.setAttribute("aria-valuetext",`${d[s.pair[0]].name} ${e}、${d[s.pair[1]].name} ${100-e}`)}),U.style.setProperty("--lx",s.lx.toFixed(3))}var Y=0,xe=0,be=()=>[y,w];function D(e=.5){Te(),R(be(),e),clearTimeout(xe),e<1&&(xe=setTimeout(()=>R(be(),1),140))}function Z(e){s.cut=Math.min(.94,Math.max(.06,e)),s.lx=(s.cut-.5)*.9}function pe(e,t,a){let o=++Y;if(re.matches){t(1),D(1),a?.();return}let n=0,c=i=>{if(o!==Y)return;n||(n=i);let f=Math.min(1,(i-n)/e);t(f),D(),f<1?requestAnimationFrame(c):a?.()};requestAnimationFrame(c)}var we=e=>e*e*(3-2*e);function ze(e,t=520){let a=s.cut;pe(t,o=>Z(a+(e-a)*we(o)))}var Re=!1,de=()=>{Re=!0};for(let e of[p("#plate"),p("#arm")]){let t=!1,a=o=>{let n=e.getBoundingClientRect(),c=s.tb&&e.id==="plate",i=o.clientX-n.left,f=o.clientY-n.top;Y++,Z(c?(f+(i-n.width/2)*x)/n.height:(i+(f-n.height/2)*x)/n.width),D()};e.addEventListener("pointerdown",o=>{if(o.target.closest("button")||o.button)return;t=!0,de();let n=o.target.closest("b");(n||o.pointerType==="mouse")&&(e.setPointerCapture(o.pointerId),n||a(o))}),e.addEventListener("pointermove",o=>{t&&a(o)});for(let o of["pointerup","pointercancel"])e.addEventListener(o,()=>{t=!1})}ke.forEach(e=>e.addEventListener("input",()=>{de(),Y++,Z(e.value/100),D()}));function Le(e=480){let t=z.map(n=>n.slice()),a=s.pair.map(n=>T(d[n].lip)),o=s.lx;pe(e,n=>{z.forEach((c,i)=>c.forEach((f,r)=>{c[r]=t[i][r]+(a[i][r]-t[i][r])*we(n)})),s.lx=o+Math.sin(n*Math.PI)*.35},()=>R(E("#fins .face")))}function Me(e,t){s.pair[1-e]===t&&(s.pair[1-e]=s.pair[e],s.slots[1-e].c=s.pair[e]),s.pair[e]=t,s.slots[e].c=t,s.old=1-e,s.own||(s.slots[2].c=[2,0,5,1].find(o=>!s.pair.includes(o)))}function Ne(e){let t=s.pair.indexOf(e);if(t>=0){s.old=1-t,ze(t?.24:.76);return}let a=s.old;Me(a,e),p("#live").textContent=`${ie(a)}を${d[e].name}に替えました`,N(),I(),Le(),R([...p("#cards").children])}document.addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let a=t.dataset;if(de(),a.color!==void 0)Ne(+a.color);else if(a.step)ze(Math.min(.94,Math.max(.06,s.cut+a.step/100)),360);else if(t.id==="turn")s.tb=!s.tb,N(),D(1);else if(a.coat)s.coat=+a.coat,$e(),R([w]);else if(a.fin!==void 0)s.slots.forEach((o,n)=>{(n<2||!s.own)&&(o.f=+a.fin)}),I(),se();else if(a.plan!==void 0)s.plan=+a.plan,I(),R([...p("#cards").children]);else if(a.slot!==void 0){let o=+a.slot;o===2&&(s.own=!0),a.f!==void 0?s.slots[o].f=+a.f:o===2?s.slots[2].c=+a.c:(Me(o,+a.c),N(),Le(1)),I(!0),se()}else if(t.id==="confirm"){let o=X[s.plan],n=p("#done");n.innerHTML=`注文内容の確認済み。<br>ペカリ ${o.n}本、合計 ${V(o.price+o.ship)}円（税込）。<br>見本のため、注文の送信なし。<br><button class="again" type="button">札を選び直す</button>`,n.hidden=!1,n.focus({preventScroll:!0}),n.scrollIntoView({block:"nearest",behavior:re.matches?"auto":"smooth"})}else t.classList.contains("again")&&(p("#done").hidden=!0,p("#order").scrollIntoView(),p("#cards button").focus({preventScroll:!0}))});function $e(){E("[data-coat]").forEach(e=>e.setAttribute("aria-pressed",+e.dataset.coat===s.coat))}function G(){let e=innerWidth<900;if(v){let t=y.clientWidth/y.clientHeight,[,a]=A(y);v.relief("hero",[t,1],t>1.25?[[-.15,.28,.1,.5,-.1,t*1.5,5.3,.9],[t*.34,.98,-.34,.4,.05,t*1.2,3.7,1]]:[[-.25,.18,.16,.4,-.12,2.4,5.3,.9],[t*.16,1.02,-.62,.36,.22,2.2,3.7,.9]],Math.max(900,a),4);let o=w.clientWidth/w.clientHeight*5,n=e?[[o*.095,.29,.004,.22,.006,o*.9,2.3,1.6]]:[[o*.295,.49,0,.335,.001,o*.68,2.3,3]];v.relief("one",[o,1],n,Math.max(420,Math.round(A(w)[1]/5)),9);let c=p("#edge canvas"),i=c.clientWidth/c.clientHeight;v.relief("edge",[i*6,1],d.map((f,r)=>[i*(r+.5),1.4,-Math.PI/2,i*.505,0,1.4+.03*Math.sin(r*2.4)-.05,1.7+r*2.9,Math.min(.6,.34/i)]),420,6),E("#edge canvas").forEach((f,r)=>{let[l,m]=A(f);v.shade(f,"edge",l,m,{A:T(d[r].lip).map(h=>h*[1,.94,.86,1,1,1][r]),S:[C(1)],...F(0),clear:!0,view:[i*r,0,i,1],edge:.06,lx:-.05}),f.style.background="none"})}se()}var ne=new Set,De=new IntersectionObserver(e=>{e.forEach(t=>t.isIntersecting?ne.add(t.target):ne.delete(t.target)),p("#tag").classList.toggle("on",!ne.size)});[p(".shop"),p("#order"),p(".foot"),p("#plate")].forEach(e=>De.observe(e));N();I();$e();var ye=0,ce=innerWidth;addEventListener("resize",()=>{clearTimeout(ye),ye=setTimeout(()=>{innerWidth===ce&&innerWidth<900||(ce<900!=innerWidth<900&&(s.tb=innerWidth<900),ce=innerWidth,N(),G())},160)});(async()=>{try{let e=new j,t=new K(e.gl);await ee(Object.values(e.p)),e.begin(),e.relief("leaf",[1.8,1],[[-.2,.18,.12,.48,-.12,3,9.3,.9],[.3,1.08,-.42,.44,.1,2.6,6.7,.9]],1100,4),e.relief("none",[1,1],[],32,1),v=e,e.cv.addEventListener("webglcontextlost",a=>{a.preventDefault(),v=H=null,G()}),d.forEach((a,o)=>{e.shade(null,"leaf",240,130,{A:T(a.lip),S:[C(1)],...F(0),view:[.62,.36,.55,.3]}),U.style.setProperty(`--i${o}`,`url(${e.cv.toDataURL("image/jpeg",.86)})`)}),G(),p("#plate").style.backgroundImage="none",ee([t.p]).then(()=>{v&&(H=t,R([...p("#cards").children]))})}catch{v=H=null,U.classList.add("nogl"),G()}v&&!re.matches&&setTimeout(()=>{Re||pe(3600,e=>Z(.5+Math.sin(e*Math.PI*2)*.24*(1-e*.15)))},900)})();window.__S=s;})();
