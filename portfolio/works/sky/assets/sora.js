/* 冒頭の星空。実際の星の方向・明るさ・色・距離を使い、WebGL2 だけで描く（外部の部品なし） */
(function(){'use strict';
var root=document.querySelector('[data-sora]'); if(!root||!window.SORA) return;
var cv=root.querySelector('canvas'), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s){return root.querySelector(s)}, $$=function(s){return [].slice.call(root.querySelectorAll(s))};
var gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:/[?&]shot/.test(location.search)});
if(!gl){root.classList.add('no-gl');return}
var ST=SORA.s, LN=SORA.l, PI=Math.PI, H=PI/12, D=PI/180, LAT=35*D;
/* ---- 小さな計算 ---- */
var sub=function(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]},add=function(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]},mul=function(a,k){return[a[0]*k,a[1]*k,a[2]*k]},dot=function(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]},crs=function(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]},len=function(a){return Math.sqrt(dot(a,a))},nrm=function(a){return mul(a,1/(len(a)||1))},mix=function(a,b,t){return a+(b-a)*t},clamp=function(x,a,b){return x<a?a:x>b?b:x},ez=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
var eq=function(h,d){return[Math.cos(d*D)*Math.cos(h*H),Math.cos(d*D)*Math.sin(h*H),Math.sin(d*D)]};
var rotZ=function(v,a){var c=Math.cos(a),s=Math.sin(a);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]]};
var seed=20270109, rnd=function(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},gau=function(){return Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd())};
/* 銀河の向き */
var gp=eq(192.86/15,27.13),gc=eq(266.4/15,-28.94),gy=crs(gp,gc);
/* ---- 星 ---- */
var small=Math.min(innerWidth,innerHeight)<620, NF=small?6500:13000, P=[],named=[];
ST.forEach(function(s){var v=mul(eq(s[1],s[2]),s[5]);P.push(v[0],v[1],v[2],s[3],s[4]);named.push({n:s[0],p:v,d:s[5]})});
for(var i=0;i<NF;i++){var disc=rnd()<.62,g=disc?[gau(),gau(),gau()*.13]:[gau(),gau(),gau()];g=nrm(g);var r=Math.exp(mix(Math.log(90),Math.log(disc?5200:1500),Math.pow(rnd(),.75)));
 var m=Math.max(3.9,6.7+Math.log(rnd()+1e-4)*.62), v=[0,1,2].map(function(k){return(gc[k]*g[0]+gy[k]*g[1]+gp[k]*g[2])*r});P.push(v[0],v[1],v[2],m,.45+gau()*.5)}
/* 飛ぶ道すじの星。近くを通ると明るくなる */
[[5.58,-.8,150,1900,520],[12.4,55.8,30,260,110],[19.75,31,60,1700,460],[1,60,40,700,200]].forEach(function(z){var c=eq(z[0],z[1]);for(var i=0;i<(small?420:900);i++){var d=mix(z[2],z[3],rnd()),v=add(mul(c,d),[gau()*z[4],gau()*z[4],gau()*z[4]]);P.push(v[0],v[1],v[2],4.9+rnd()*1.7,.4+gau()*.6)}});
var NS=P.length/5;
/* ---- 線 ---- */
var EDGE=[],LG={orion:0,hokuto:1,natsu:2,cas:3,etc:4};
Object.keys(LN).forEach(function(k){LN[k].forEach(function(e,j){var a=named[e[0]].p,b=named[e[1]].p;EDGE.push(a[0],a[1],a[2],b[0],b[1],b[2],LG[k],j/LN[k].length)})});
['orion','hokuto','natsu','cas'].forEach(function(k,g){var seen={};LN[k].forEach(function(e){e.forEach(function(i){if(!seen[i]){seen[i]=1;var a=named[i].p;EDGE.push(0,0,0,a[0],a[1],a[2],5+g,0)}})})});
/* ---- 描く部品 ---- */
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(q){var s=gl.createShader(q[0]);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+q[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p:p,u:u}}
var COL='vec3 bv(float b){float t=clamp((b+.25),0.,1.),u=clamp(b-.75,0.,1.);return mix(mix(vec3(.60,.74,1.),vec3(1.,.97,.93),t),vec3(1.,.62,.34),u);}\n';
var NOI='float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+7.3;a*=.5;}return s;}\n';
var QUAD='out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0,1);}';
/* 天の川は最初に1回だけ描いて、あとは貼るだけ（軽くするため） */
var bake=prog(QUAD,NOI+'in vec2 q;out vec4 o;void main(){float l=(q.x-.5)*6.28318,b=(q.y-.5)*3.14159;vec3 g=vec3(cos(b)*cos(l),cos(b)*sin(l),sin(b));float w=fb(g*3.+4.)-.5,bb=b+w*.17,co=exp(-pow(l/.55,2.));float I=exp(-pow(bb/(.12+.12*co),2.))*(.42+.8*exp(-pow(l/1.1,2.))+.12*cos(l-1.3))+.30*exp(-pow(bb/.40,2.))*(.35+.65*exp(-pow(l/1.3,2.)));float d=fb(g*5.5+9.),du=clamp((d-.45)*5.4,0.,1.)*exp(-pow((b+.012+w*.12)/.10,2.))*clamp(1.2-abs(l)/2.7,.3,1.);I*=(.35+1.35*fb(g*9.+2.))*(1.-.88*du);vec3 c=mix(vec3(.50,.66,1.),vec3(1.,.77,.52),co*.9);float pk=clamp(fb(g*12.+20.)-.62,0.,1.)*2.6*exp(-pow(b/.09,2.));o=vec4(sqrt(clamp((I*c+pk*vec3(.85,.20,.32))*.5,0.,1.)),1.);}');
var TW=small?1536:2560,mwT=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,mwT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,TW,TW/2,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
var vao0=gl.createVertexArray();gl.bindVertexArray(vao0);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,mwT,0);gl.viewport(0,0,TW,TW/2);gl.useProgram(bake.p);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
var back=prog(QUAD,'in vec2 q;out vec4 o;uniform mat3 B;uniform vec2 f;uniform mat3 G;uniform vec3 up;uniform float gnd,bri,t,off;uniform sampler2D M;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=(q*2.-1.);p.y-=off;vec3 d=normalize(B*vec3(p*f,1.));vec3 g=G*d;vec2 uv=vec2(atan(g.y,g.x)/6.28318+.5,asin(clamp(g.z,-1.,1.))/3.14159+.5);vec3 m=textureLod(M,uv,0.).rgb;m=pow(m,vec3(2.5))*2.7;float e=dot(d,up);vec3 s=vec3(.008,.015,.036)+gnd*(vec3(.020,.040,.085)*exp(-max(e,0.)*2.6)+vec3(.20,.085,.040)*exp(-max(e,0.)*7.5));vec3 c=s+m*bri*mix(1.,smoothstep(-.02,.42,e),gnd);c=1.-exp(-c*1.55);c=pow(c,vec3(.72));o=vec4(c+(h(gl_FragCoord.xy+t)-.5)/170.,1.);}');
var star=prog('layout(location=0)in vec3 p;layout(location=1)in vec2 mb;uniform mat4 VP;uniform vec3 cam;uniform float px,t,fade,off,tw;out vec3 c;out float s,k;'+COL+'float h(float n){return fract(sin(n*91.7)*4375.5);}void main(){vec3 r=p-cam;float d=length(r),d0=length(p);float m=mb.x+5.*log(d/d0)/2.302585;gl_Position=VP*vec4(r,1.);gl_Position.y+=off*gl_Position.w;float I=pow(10.,-.4*(m-2.6)*.78);float id=float(gl_VertexID);I*=1.-tw*.28*(.5+.5*sin(t*(1.4+3.*h(id))+id));s=clamp(3.7*pow(I,.41),1.75,52.)*px;k=clamp(1.75*pow(I,.60),.0,1.9)*smoothstep(1.5,9.,d)*fade;gl_PointSize=s*3.;c=bv(mb.y);}','in vec3 c;in float s,k;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float co=exp(-r*r*42.),ha=.26*exp(-r*r*9.)+.075*(1.-r)*(1.-r);float big=smoothstep(8.,30.,s);float sp=big*.35*(exp(-abs(q.x)*60.)*exp(-abs(q.y)*5.)+exp(-abs(q.y)*60.)*exp(-abs(q.x)*5.))*(1.-r);o=vec4((mix(c,vec3(1.),.72)*co*1.3+c*(ha+sp))*k,1.);}');
/* 星が動いた跡。空を回した分だけ、北極星のまわりに弧をのばす */
var RB='vec4 pj(vec3 r){vec4 a=VP*vec4(r,1.);a.y+=off*a.w;return a;}void rib(vec4 a,vec4 b,float side,float w,bool e){vec2 A=a.xy/a.w,Bb=b.xy/b.w;vec2 d=(Bb-A)*rs;float l=length(d);d=l>1e-4?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x)*side*w/rs;vec4 c=e?b:a;gl_Position=vec4((c.xy/c.w+n),0.,1.);if(a.w<.02||b.w<.02||l>max(rs.x,rs.y)*.6)gl_Position=vec4(3,3,3,1);}';
var trail=prog('layout(location=0)in vec3 p;layout(location=1)in vec2 mb;uniform mat4 VP;uniform vec2 rs;uniform float a0,px,fade,off;out vec3 c;out float s,k;'+COL+RB+'vec3 rz(vec3 v,float a){float C=cos(a),S=sin(a);return vec3(v.x*C-v.y*S,v.x*S+v.y*C,v.z);}void main(){float N=28.;float i=float(gl_VertexID/2),sd=float(gl_VertexID&1)*2.-1.;vec3 d=normalize(p);bool la=i>=N;float j=la?N-1.:i;vec4 A=pj(rz(d,a0*(1.-j/N))),B2=pj(rz(d,a0*(1.-(j+1.)/N)));float I=pow(10.,-.4*(mb.x-2.6)*.62);rib(A,B2,sd,clamp(1.5*pow(I,.32),1.1,4.4)*px*1.6,la);s=sd;k=clamp(1.2*pow(I,.62),.10,1.5)*fade*pow(i/N,.7);c=bv(mb.y);}','in vec3 c;in float s,k;out vec4 o;void main(){float r=abs(s);o=vec4(mix(c,vec3(1.),.25)*k*(exp(-r*r*5.)),1.);}');
var line=prog('layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 g;uniform mat4 VP;uniform vec3 cam;uniform vec2 rs;uniform float px,off,on[9],dr[9];out float s,k,u;'+RB+'void main(){float N=24.;float i=float(gl_VertexID/2),sd=float(gl_VertexID&1)*2.-1.;bool la=i>=N;float j=la?N-1.:i;int gi=int(g.x);float D=clamp(dr[gi]*1.6-g.y*.6,0.,1.);float A0=.045,A1=mix(.045,.955,D);vec3 r0=mix(a,b,mix(A0,A1,j/N))-cam,r1=mix(a,b,mix(A0,A1,(j+1.)/N))-cam;rib(pj(r0),pj(r1),sd,px*3.6,la);s=sd;k=on[gi]*step(.001,D)*smoothstep(0.,14.,length(la?r1:r0));u=i/N;}','in float s,k,u;out vec4 o;void main(){float r=abs(s);float v=exp(-r*r*26.)*.85+exp(-r*r*3.2)*.20;o=vec4(vec3(1.,.84,.54)*v*k*smoothstep(0.,.05,u)*smoothstep(1.,.95,u),1.);}');
/* 近くを通りすぎる、うすいガス */
var CL=[],NC=small?20:38;for(i=0;i<NC;i++){var a=rnd()*6.283,R=420+rnd()*2300,z=gau()*85,vv=[0,1,2].map(function(k){return(gc[k]*Math.cos(a)+gy[k]*Math.sin(a))*R+gp[k]*z});CL.push(vv[0],vv[1],vv[2],190+rnd()*330,rnd(),i)}
var on=mul(eq(5.588,-5.39),1340);CL.push(on[0],on[1],on[2],95,2,99);NC++;
var gas=prog('layout(location=0)in vec3 p;layout(location=1)in vec3 q;uniform mat4 VP;uniform vec3 cam;uniform vec2 f;uniform float fade,off;out vec2 v;out vec3 c;out float k,sd;void main(){vec2 e=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec3 r=p-cam;float d=length(r);vec4 a=VP*vec4(r,1.);a.xy+=e*q.x/f;a.y+=off*a.w;gl_Position=a;v=e;sd=q.z;c=q.y>1.5?vec3(1.,.36,.42):q.y>.72?vec3(.75,.30,.42):vec3(.34,.50,.95);k=(q.y>1.5?.34:.085)*smoothstep(q.x*.35,q.x*1.6,d)*(q.y>1.5?max(fade,.35):fade);}',NOI+'in vec2 v;in vec3 c;in float k,sd;out vec4 o;void main(){float r=length(v);if(r>1.)discard;float n=n3(vec3(v*2.2,sd))*.6+n3(vec3(v*5.,sd+4.))*.4;o=vec4(c*k*pow(1.-r,2.)*smoothstep(.22,.85,n+(1.-r)*.25)*1.7,1.);}');
/* ---- データを渡す ---- */
function vao(arr,st,at,div){var a=gl.createVertexArray();gl.bindVertexArray(a);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);at.forEach(function(q,i){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,q[0],gl.FLOAT,false,st*4,q[1]*4);if(div)gl.vertexAttribDivisor(i,1)});return a}
var vS=vao(P,5,[[3,0],[2,3]]),NT=small?800:1700,vT=vao(P.slice(0,NT*5),5,[[3,0],[2,3]],1),vL=vao(EDGE,8,[[3,0],[3,3],[2,6]],1),vC=vao(CL,6,[[3,0],[3,3]],1);
/* ---- 見る星座（季節・日付・向き・横から見る場所） ---- */
var SC={
 orion:{g:0,fv:25,day:20,date:'1月20日',t:21,az:180,alt:49,c:[5.58,-.8],d:900,out:980,name:'オリオン座',lab:['bet','rig','bel','min','alm','alk','sai'],ids:[0,1,2,3,4,5,6],roll:.0},
 hokuto:{g:1,fv:27,day:110,date:'4月20日',t:20.5,ox:.34,az:12,alt:60,c:[12.4,55.8],d:92,out:105,name:'北斗七星'},
 natsu:{g:2,fv:35,day:219,date:'8月7日',ox:.36,t:21,az:112,alt:64,c:[19.75,31],d:560,out:1150,name:'夏の大三角'},
 cas:{g:3,fv:22,day:293,date:'10月20日',t:20.5,az:14,alt:57,c:[1.0,60],d:255,out:330,name:'カシオペヤ座'}};
Object.keys(SC).forEach(function(k){var s=SC[k],set={};LN[k].forEach(function(e){set[e[0]]=set[e[1]]=1});s.ids=Object.keys(set).map(Number);s.C=mul(eq(s.c[0],s.c[1]),s.d)});
var lstOf=function(day,t){return(6.6646+.0657098*day+(t-9)*1.0027379+9)%24};
/* 地上で見る向きは、その時刻の星座の中心に合わせる */
Object.keys(SC).forEach(function(k){var s=SC[k],m=[0,0,0];s.ids.forEach(function(i){m=add(m,nrm(named[i].p))});m=nrm(m);var v=rotZ(m,-lstOf(s.day,s.t)*H),n=-v[0]*Math.sin(LAT)+v[2]*Math.cos(LAT),z=v[0]*Math.cos(LAT)+v[2]*Math.sin(LAT);s.az=(Math.atan2(v[1],n)/D+360)%360;s.alt=Math.asin(z)/D});
var cur='orion',S=SC.orion,time=S.t,day=S.day,lst=lstOf(day,time),lstV=lst,tail=lst,orb=0,orbV=0,tilt=0,auto=true,paused=still,want=0,u=still?0:1,ut=null,az=S.az,alt=S.alt,dr=[1,0,0,0,1,1,1,1,1],onA=[1,0,0,0,0,0,0,0,0],drag=null,vis=true,t0=performance.now(),last=t0,idle=0;
var wrap=function(d){d%=24;return d>12?d-24:d<-12?d+24:d};
/* ---- 画面の札 ---- */
var labs=[],box=$('[data-labels]');for(i=0;i<8;i++){var e=document.createElement('span');e.innerHTML='<b></b><i></i>';box.appendChild(e);labs.push(e)}
var earth=document.createElement('span');earth.className='earth';earth.innerHTML='<b>地球</b>';box.appendChild(earth);
var dial=$('[data-dial]'),clock=$('[data-clock]'),dateE=$('[data-date]'),flyB=$('[data-fly]'),stopB=$('[data-stop]'),hint=$('[data-hint]'),town=$('[data-town]');
var fmt=function(t){var m=Math.round(t*60/5)*5,h=Math.floor(m/60)%24;return h+':'+('0'+m%60).slice(-2)};
function ui(){clock.textContent=fmt(time);dateE.textContent=S.date;dial.value=time;dial.style.setProperty('--p',((time-18)/11*100)+'%');dial.setAttribute('aria-valuetext',S.date+' '+fmt(time));
 var sp=want>.5;root.classList.toggle('is-space',sp);flyB.querySelector('span').textContent=sp?'地球へもどる':S.name+'を横から見る';hint.textContent=sp?'左右に動かすと、星座のまわりを回れます':'左右に動かすと、時刻が進みます';
 $$('[data-sc]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sc===cur)});stopB.setAttribute('aria-pressed',paused);stopB.textContent=paused?'動かす':'動きを止める'}
function fly(to,ms){want=to;if(paused){u=to;ut=null;orb=0;ui();kick();return}ut={a:u,b:to,t:0,ms:still?1:ms||5200};if(to)orb=0;ui();kick()}
function pick(k){if(k===cur&&want<.5&&!drag)return;cur=k;S=SC[k];day=S.day;time=S.t;if(want>.5){want=0;ut={a:u,b:0,t:0,ms:still?1:1900}}if(paused){ut=null;u=want=0}dr[S.g]=paused?1:0;auto=true;ui();kick()}
/* ---- 1コマ ---- */
var W,Hh,dpr,q=1,f=[1,1],offY=0,VP=new Float32Array(16),raf=0,slow=0,cnt=0;
var fv=25,oxs=.36;function size(){lens();kick()}function lens(){W=cv.clientWidth;Hh=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,small?2:1.6)*q;var cw=Math.round(W*dpr),ch=Math.round(Hh*dpr);if(cv.width!==cw)cv.width=cw;if(cv.height!==ch)cv.height=ch;var P_=W/Hh,tv=Math.tan(fv*(P_>1?1:1.3)*D);f=[tv*P_,tv]}
function labelFits(x,y,w,h){
 var a=root.getBoundingClientRect(),left=x+a.left,top=y+a.top;
 if(x<9||x+w>W-9||y<8||y+h>Hh-8)return false;
 return protectedAreas.every(function(r){return left+w+14<r.left||left>r.right+14||top+h+12<r.top||top>r.bottom+12})
}
var protectedAreas=[];
function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000);last=now;var k=function(r){return still||paused?1:1-Math.exp(-dt*r)};
 if(!paused&&!drag&&want<.5&&auto&&!ut){time+=dt*.02;if(time>29)time=18;if(((now/500)|0)!==((now-dt*1000)/500|0))ui()}
 var goal=lstOf(day,time),dl=wrap(goal-lstV);lstV+=dl*k(drag?14:Math.abs(dl)>1?1.9:5);tail+=(lstV-tail)*k(drag?.42:.95);if(paused||still)tail=lstV;
 if(ut&&!paused){ut.t+=dt*1000/ut.ms;u=mix(ut.a,ut.b,ez(clamp(ut.t,0,1)));if(ut.t>=1||still){u=ut.b;ut=null}}
 if(want>.5&&!drag){orb+=orbV*dt;orbV*=Math.exp(-dt*2.2);if(!paused&&!ut)orb+=dt*.05}
 var ka=k(2.0);var fg=mix(S.fv,30,clamp(u*2,0,1));if(Math.abs(fg-fv)>.01){fv+=(fg-fv)*k(3);lens()}az+=(((S.az-az+540)%360)-180)*ka;alt+=(S.alt-alt)*ka;
 for(var g=0;g<4;g++){var me=g===S.g;onA[g]+=((me?1:.0)-onA[g])*k(me?3:6);if(me&&Math.abs(dl)<1.2)dr[g]=Math.min(1,dr[g]+(still?1:dt*.62))}
 onA[4]+=((want>.5||u>.12?0:.17)-onA[4])*k(2.5);for(g=0;g<4;g++)onA[5+g]=g===S.g?.15*clamp((u-.45)*2.4,0,1):0;
 /* 見る向き：地上では方角と高さ、宇宙では星座の中心 */
 var th=lstV*H,Z=rotZ([Math.cos(LAT),0,Math.sin(LAT)],th),N=rotZ([-Math.sin(LAT),0,Math.cos(LAT)],th),E=crs(N,Z);E=mul(E,1);
 var a=az*D,h=alt*D,hd=add(mul(N,Math.cos(a)),mul(E,Math.sin(a))),fw0=nrm(add(mul(hd,Math.cos(h)),mul(Z,Math.sin(h))));
 var cd=nrm(S.C),sd=nrm(crs(cd,Z)),upc=crs(sd,cd),b=orb+1.42,dirO=add(mul(cd,-Math.cos(b)),mul(sd,Math.sin(b)));dirO=nrm(add(dirO,mul(upc,.20+tilt)));
 var pos=add(S.C,mul(dirO,S.out*(W<Hh?1.45:1)));var e=u;var arcv=mul(sd,Math.sin(e*PI)*S.d*.12);var cam=add(mul(pos,e),arcv);
 var fwC=nrm(sub(S.C,cam)),w=clamp(e*3.2,0,1);w=w*w*(3-2*w);var fw=nrm(add(mul(fw0,1-w),mul(fwC,w)));
 var rt=nrm(crs(fw,Z)),up=crs(rt,fw);
 offY=mix(W<Hh?-.13:.16,W<Hh?-.06:.04,w);oxs+=((S.ox||.38)-oxs)*k(3);var ox=W<Hh?mix(.2,0,w):mix(oxs,.30,w);
 /* 列ごとの行列。x は主役を右へ寄せる */
 var n=.5,X=mul(rt,1/f[0]),Y=mul(up,1/f[1]);VP.set([X[0]+fw[0]*ox,Y[0],fw[0],fw[0],X[1]+fw[1]*ox,Y[1],fw[1],fw[1],X[2]+fw[2]*ox,Y[2],fw[2],fw[2],0,0,-n,0]);
 var B=new Float32Array([rt[0]*1,rt[1],rt[2],up[0],up[1],up[2],fw[0]-rt[0]*ox*f[0],fw[1]-rt[1]*ox*f[0],fw[2]-rt[2]*ox*f[0]]),G=new Float32Array([gc[0],gy[0],gp[0],gc[1],gy[1],gp[1],gc[2],gy[2],gp[2]]);
 var gnd=1-clamp(e*7,0,1),ts=still?0:now/1000,px=dpr*(W<Hh?.92:Math.max(.95,Math.min(1.35,Hh/900)));
 gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.useProgram(back.p);gl.bindVertexArray(vao0);gl.uniformMatrix3fv(back.u.B,false,B);gl.uniformMatrix3fv(back.u.G,false,G);gl.uniform2f(back.u.f,f[0],f[1]);gl.uniform3fv(back.u.up,Z);gl.uniform1f(back.u.gnd,gnd);gl.uniform1f(back.u.bri,.80);gl.uniform1f(back.u.t,ts%10);gl.uniform1f(back.u.off,offY);gl.bindTexture(gl.TEXTURE_2D,mwT);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 gl.useProgram(gas.p);gl.bindVertexArray(vC);gl.uniformMatrix4fv(gas.u.VP,false,VP);gl.uniform3fv(gas.u.cam,cam);gl.uniform2f(gas.u.f,f[0],f[1]);gl.uniform1f(gas.u.fade,clamp(e*4,0,1));gl.uniform1f(gas.u.off,offY);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,NC);
 var arc=wrap(lstV-tail),ta=clamp(Math.abs(arc)*5,0,1)*(1-clamp(e*6,0,1));
 if(ta>.01){gl.useProgram(trail.p);gl.bindVertexArray(vT);gl.uniformMatrix4fv(trail.u.VP,false,VP);gl.uniform2f(trail.u.rs,cv.width/2,cv.height/2);gl.uniform1f(trail.u.a0,arc*H);gl.uniform1f(trail.u.px,px);gl.uniform1f(trail.u.off,offY);gl.uniform1f(trail.u.fade,ta*.85);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,58,NT)}
 gl.useProgram(line.p);gl.bindVertexArray(vL);gl.uniformMatrix4fv(line.u.VP,false,VP);gl.uniform3fv(line.u.cam,cam);gl.uniform2f(line.u.rs,cv.width/2,cv.height/2);gl.uniform1f(line.u.px,px);gl.uniform1f(line.u.off,offY);gl.uniform1fv(line.u['on[0]'],onA);gl.uniform1fv(line.u['dr[0]'],dr);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,50,EDGE.length/8);
 gl.useProgram(star.p);gl.bindVertexArray(vS);gl.uniformMatrix4fv(star.u.VP,false,VP);gl.uniform3fv(star.u.cam,cam);gl.uniform1f(star.u.px,px);gl.uniform1f(star.u.t,ts);gl.uniform1f(star.u.off,offY);gl.uniform1f(star.u.tw,paused?0:1-clamp(e*4,0,1));gl.uniform1f(star.u.fade,1);gl.drawArrays(gl.POINTS,0,NS);gl.uniform1f(star.u.px,px*1.75);gl.uniform1f(star.u.fade,.75);S.ids.forEach(function(i){gl.drawArrays(gl.POINTS,i,1)});
 /* 星の名前と距離 */
 var cr=sub(S.C,cam),cz=dot(fw,cr)||1,cxs=((VP[0]*cr[0]+VP[4]*cr[1]+VP[8]*cr[2])/cz*.5+.5)*W;var sh=(u>.93||(u<.02&&Math.abs(dl)<.3))?1:0,used=[];
 protectedAreas=Array.from(document.querySelectorAll('.head,.sora__txt h1,.sora__txt p,.sora__txt a,.con,.con .stop')).map(function(n){return n.getBoundingClientRect()});
 labs.forEach(function(el,i){var id=S.ids.filter(function(q){return named[q].n})[i];if(id==null){el.style.opacity=0;return}var s=named[id],r=sub(s.p,cam),x=VP[0]*r[0]+VP[4]*r[1]+VP[8]*r[2],y=VP[1]*r[0]+VP[5]*r[1]+VP[9]*r[2],zz=dot(fw,r);if(zz<=0){el.style.opacity=0;return}x=(x/zz*.5+.5)*W;y=(.5-(y/zz+offY)*.5)*Hh;
  var ok=sh&&x>8&&x<W-104&&y>84&&y<Hh-150;if(ok&&used.some(function(p){return Math.abs(p[0]-x)<118&&Math.abs(p[1]-y)<(u>.5?44:26)}))ok=0;if(u<.5&&W<760&&i>1)ok=0;if(ok&&W>760&&x<W*.42&&y>Hh*.28)ok=0;if(el.k!==id){el.k=id;el.firstChild.textContent=s.n;el.lastChild.textContent=s.d+'光年'}
  var labelW=el.offsetWidth,labelH=el.offsetHeight;
  var lf=x<cxs&&labelFits(x-14-labelW,y-10,labelW,labelH);
  if(!lf&&!labelFits(x+12,y-10,labelW,labelH)){lf=labelFits(x-14-labelW,y-10,labelW,labelH);if(!lf)ok=0}
  if(ok)used.push([x,y]);el.style.opacity=ok?1:0;el.style.textAlign=lf?'right':'left';el.style.transform='translate('+(lf?x-14-el.offsetWidth:x+12).toFixed(1)+'px,'+(y-10).toFixed(1)+'px)';});
 town.style.transform='translate3d(0,'+(clamp(e*4.2,0,1.05)*100).toFixed(2)+'%,0)';town.style.opacity=1-clamp(e*3.4-.35,0,1);
 var ea=mul(cam,-1),ez_=dot(fw,ea);if(u>.9&&ez_>0){var X1=(VP[0]*ea[0]+VP[4]*ea[1]+VP[8]*ea[2])/ez_,Y1=(VP[1]*ea[0]+VP[5]*ea[1]+VP[9]*ea[2])/ez_+offY;X1=(X1*.5+.5)*W;Y1=(.5-Y1*.5)*Hh;earth.style.opacity=(labelFits(X1-6,Y1-12,earth.offsetWidth,earth.offsetHeight)&&X1>10&&X1<W-60&&Y1>90&&Y1<Hh-130&&!used.some(function(p){return Math.abs(p[0]-X1)<70&&Math.abs(p[1]-Y1)<44}))?1:0;earth.style.transform='translate('+(X1-6).toFixed(1)+'px,'+(Y1-12).toFixed(1)+'px)'}else earth.style.opacity=0;
 /* 重い機械では、細かさを自動で下げる */
 if(!still&&vis){cnt++;if(dt>.030)slow++;if(cnt>=70){if(slow>40&&q>.55){q*=.8;size()}cnt=slow=0}}
 root.classList.add('is-live');
 var settle=Math.abs(dl)>.002||Math.abs(wrap(lstV-tail))>.01||ut||Math.abs(orbV)>.01||dr[S.g]<1||Math.abs(S.alt-alt)>.05||onA[S.g]<.99;
 if(vis&&!paused&&(!still||settle||drag))kick()}
function kick(){if(!raf&&vis)raf=requestAnimationFrame(function(t){if(t-last>200)last=t-16;frame(t)})}
/* ---- さわる ---- */
var pad=$('[data-pad]');
pad.addEventListener('pointerdown',function(e){if(e.button)return;drag={x:e.clientX,t:time,o:orb,v:0,l:e.clientX};auto=false;try{pad.setPointerCapture(e.pointerId)}catch(_){ }root.classList.add('is-drag');kick()});
pad.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;root.dataset.touched=1;if(want>.5){orb=drag.o-dx/W*3.6;orbV=-(e.clientX-drag.l)/W*60*3.0;drag.l=e.clientX}else{time=clamp(drag.t+dx/W*(W<Hh?6:8),18,29);ui()}kick()});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){pad.addEventListener(n,function(){drag=null;root.classList.remove('is-drag');kick()})});
dial.addEventListener('input',function(){auto=false;root.dataset.touched=1;time=+dial.value;if(want>.5||paused&&ut)fly(0,1800);ui();kick()});
flyB.addEventListener('click',function(){fly(want>.5?0:1)});stopB.addEventListener('click',function(){paused=!paused;orbV=0;if(paused){dr[S.g]=1;if(raf)cancelAnimationFrame(raf);raf=0}ui();if(!paused)kick()});
$$('[data-sc]').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.sc)})});
addEventListener('resize',size);new IntersectionObserver(function(x){vis=x[0].isIntersecting&&!document.hidden;kick()}).observe(root);document.addEventListener('visibilitychange',function(){vis=!document.hidden;kick()});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();vis=false;root.classList.remove('is-live');root.classList.add('no-gl')});
if(/[?&]shot/.test(location.search))window.__sora={fly:fly,pick:pick,set:function(o){if('u'in o){u=o.u;want=o.u;ut=null}if('time'in o){auto=false;time=o.time}ui();kick()},get:function(){return{u:u,time:time,q:q,want:want,paused:paused,lst:lstV,tail:tail}}};
ui();size();if(!still){want=0;ut={a:1,b:0,t:.0,ms:6400};dr[0]=1}kick();
})();
