(()=>{var Wu=0,bc=1,Xu=2;var hs=1,qu=2,Hs=3,ai=0,Ye=1,He=2,us=0,Ws=1,Tc=2,wc=3,Ac=4,Yu=5;var ds=100,$u=101,Zu=102,Ju=103,Ku=104,Qu=200,ju=201,td=202,ed=203,Ec=204,Rc=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Ha=0,Wa=1,Xa=2,Ns=3,qa=4,Ya=5,$a=6,Za=7,Cc=0,ud=1,dd=2,oi=0,Ic=1,Pc=2,Lc=3,Dc=4,Nc=5,Uc=6,Wr=7;var Fc=300,Ai=301,Gi=302,Xr=303,qr=304,Ja=1e3,ii=1001,Ka=1002,Ie=1003,Co=1004;var Oc=1005;var ln=1006,fd=1007;var fs=1008;var mn=1009,Bc=1010,zc=1011,Xs=1012,Io=1013,$n=1014,hn=1015,Zn=1016,Po=1017,Lo=1018,ps=1020,kc=35902,Gc=35899,Vc=1021,Hc=1022,An=1023,si=1026,li=1027,Do=1028,No=1029,Vi=1030,Uo=1031;var Fo=1033,Yr=33776,$r=33777,Zr=33778,Jr=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Go=36196,Vo=37492,Ho=37496,Wo=37488,Xo=37489,Kr=37490,qo=37491,Yo=37808,$o=37809,Zo=37810,Jo=37811,Ko=37812,Qo=37813,jo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Qr=36285,dl=36286;var _r=2300,Qa=2301,Ga=2302,fc=2303,pc=2400,mc=2401,gc=2402;var pd=3200;var fl=0,md=1,Ei="",Ke="srgb",xr="srgb-linear",vr="linear",me="srgb";var Va=7680;var gd=519,_d=512,xd=513,vd=514,Wc=515,yd=516,Md=517,Xc=518,qc=519,Sd=35044,Yc=35048;var $c="300 es",Cn=2e3,Us=2001;function cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hp.Float16Array=Float16Array);function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){let i=yr("canvas");return i.style.display="block",i}var hu={},Fs=null;function Zc(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function Td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Td(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Td(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function In(...i){let t=i.join(" ");t in hu||(hu[t]=!0,Wt(...i))}function wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad={[Ha]:Ha,[Xa]:$a,[qa]:qa,[Ns]:Ya,[Wa]:Wa,[$a]:Xa,[Za]:Za,[Ya]:Ns},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,ja=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function dp(i,t){return(i%t+t)%t}function Gl(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nh=class nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var tt=nh,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var L=ih,Vl=new L,uu=new dn,sh=class sh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],S=s[4],M=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*p+o*S+l*T,r[6]=a*m+o*M+l*x,r[1]=c*_+h*v+d*E,r[4]=c*p+h*S+d*T,r[7]=c*m+h*M+d*x,r[2]=u*_+f*v+g*E,r[5]=u*p+f*S+g*T,r[8]=u*m+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var $t=sh,Hl=new $t,du=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:me,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var ce=mp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=yr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var _p=0,Xl=new L,cn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=ln,a=fs,o=An,l=mn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=qs(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Fc;cn.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,E=(m+1)/2,T=(h+u)/4,x=(d+_)/4,y=(g+p)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var be=rh,eo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,vp)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Pi.crossVectors(n,vn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Pi.crossVectors(n,vn)),Pi.normalize(),fa.crossVectors(vn,Pi),s[0]=Pi.x,s[4]=fa.x,s[8]=vn.x,s[1]=Pi.y,s[5]=fa.y,s[9]=vn.y,s[2]=Pi.z,s[6]=fa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],S=n[7],M=n[11],E=n[15],T=s[0],x=s[4],y=s[8],R=s[12],A=s[1],I=s[5],F=s[9],D=s[13],O=s[2],B=s[6],W=s[10],z=s[14],Y=s[3],H=s[7],Q=s[11],at=s[15];return r[0]=a*T+o*A+l*O+c*Y,r[4]=a*x+o*I+l*B+c*H,r[8]=a*y+o*F+l*W+c*Q,r[12]=a*R+o*D+l*z+c*at,r[1]=h*T+d*A+u*O+f*Y,r[5]=h*x+d*I+u*B+f*H,r[9]=h*y+d*F+u*W+f*Q,r[13]=h*R+d*D+u*z+f*at,r[2]=g*T+_*A+p*O+m*Y,r[6]=g*x+_*I+p*B+m*H,r[10]=g*y+_*F+p*W+m*Q,r[14]=g*R+_*D+p*z+m*at,r[3]=v*T+S*A+M*O+E*Y,r[7]=v*x+S*I+M*B+E*H,r[11]=v*y+S*F+M*W+E*Q,r[15]=v*R+S*D+M*z+E*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],v=l*f-c*u,S=o*f-c*d,M=o*u-l*d,E=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(_*v-p*S+m*M)-n*(g*v-p*E+m*T)+s*(g*S-_*E+m*x)-r*(g*M-_*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=e*o-n*a,S=e*l-s*a,M=e*c-r*a,E=n*l-s*o,T=n*c-r*o,x=s*c-r*l,y=h*_-d*g,R=h*p-u*g,A=h*m-f*g,I=d*p-u*_,F=d*m-f*_,D=u*m-f*p,O=v*D-S*F+M*I+E*A-T*R+x*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*D-l*F+c*I)*B,t[1]=(s*F-n*D-r*I)*B,t[2]=(_*x-p*T+m*E)*B,t[3]=(u*T-d*x-f*E)*B,t[4]=(l*A-a*D-c*R)*B,t[5]=(e*D-s*A+r*R)*B,t[6]=(p*M-g*x-m*S)*B,t[7]=(h*x-u*M+f*S)*B,t[8]=(a*F-o*A+c*y)*B,t[9]=(n*A-e*F-r*y)*B,t[10]=(g*T-_*M+m*v)*B,t[11]=(d*M-h*T-f*v)*B,t[12]=(o*R-a*I-l*y)*B,t[13]=(e*I-n*R+s*y)*B,t[14]=(_*S-g*E-p*v)*B,t[15]=(h*E-d*S+u*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,v=l*c,S=l*h,M=l*d,E=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*E,s[1]=(f+M)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+S)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,d=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Cn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ro.prototype.isMatrix4=!0;var ge=Ro,ys=new L,zn=new ge,xp=new L(0,0,0),vp=new L(1,1,1),Pi=new L,fa=new L,vn=new L,pu=new ge,mu=new dn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,gu=new L,Ms=new dn,pi=new ge,pa=new L,lr=new L,Mp=new L,Sp=new dn,_u=new L(1,0,0),xu=new L(0,1,0),vu=new L(0,0,1),yu={type:"added"},bp={type:"removed"},Ss={type:"childadded",child:null},ql={type:"childremoved",child:null},Yl=!0,$l=!0,je=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Xn,n=new dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new $t}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Yl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(lr,pa,this.up):pi.lookAt(pa,lr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(pi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};je.DEFAULT_UP=new L(0,1,0);var ue=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=dp(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ce.workingToColorSpace(rn.copy(this),t),Math.round(jt(rn.r*255,0,255))*65536+Math.round(jt(rn.g*255,0,255))*256+Math.round(jt(rn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ke){ce.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ki),kn.s===0&&(kn.h=Ki.h),Ki.s===0&&(Ki.h=kn.h);let n=Gl(kn.h,Ki.h,e),s=Gl(kn.s,Ki.s,e),r=Gl(kn.l,Ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Yt;Yt.NAMES=Ed;var Ui=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new L,mi=new L,Jl=new L,gi=new L,bs=new L,Ts=new L,Mu=new L,Kl=new L,Ql=new L,jl=new L,tc=new be,ec=new be,nc=new be,br=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),mi.subVectors(n,e),Jl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(mi),l=Gn.dot(Jl),c=mi.dot(mi),h=mi.dot(Jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),mi.subVectors(t,e),Gn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Gn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ts.subVectors(r,n),Kl.subVectors(t,n);let l=bs.dot(Kl),c=Ts.dot(Kl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=bs.dot(Ql),d=Ts.dot(Ql);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(bs,a);jl.subVectors(t,r);let f=bs.dot(jl),g=Ts.dot(jl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ts,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Mu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Mu,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(bs,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),ga.subVectors(this.max,cr),ws.subVectors(t.a,cr),As.subVectors(t.b,cr),Es.subVectors(t.c,cr),!ic(wp,ws,As,Es,ga)))return!1;Li.subVectors(As,ws),Di.subVectors(Es,As),Qi.subVectors(ws,Es);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return ic(e,ws,As,Es,ga)?(_a.crossVectors(Li,Di),e=[_a.x,_a.y,_a.z],ic(e,ws,As,Es,ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,ma=new Pn,ws=new L,As=new L,Es=new L,Li=new L,Di=new L,Qi=new L,cr=new L,ga=new L,_a=new L,ji=new L,wp=[1,0,0,0,1,0,0,0,1];function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new L,xa=new tt,Ap=0,Wn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.array)}};var Tr=class extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=new Pn,hr=new L,sc=new L,Fi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(sc)),this.expandByPoint(hr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,Rn=new ge,rc=new je,Rs=new L,yn=new Pn,ur=new Pn,ei=new L,va=new L,ya=new L,tn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?wr:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,yn.min),ya.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(yn.min,ur.min),ya.addVectors(yn.max,ur.max),yn.expandByPoint(va),yn.expandByPoint(ya)):(yn.expandByPoint(ur.min),yn.expandByPoint(ur.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ei.add(Rs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;let h=new L,d=new L,u=new L,f=new tt,g=new tt,_=new tt,p=new L,m=new L;function v(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[R].add(p),o[A].add(p),o[I].add(p),l[R].add(m),l[A].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let I=S[R],F=I.start,D=I.count;for(let O=F,B=Math.min(t.count,F+D);O<B;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new L,E=new L,T=new L,x=new L;function y(R){T.fromBufferAttribute(s,R),x.copy(T);let A=o[R];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let F=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,A=n.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Wn(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new L,Cp=new L,Ip=new $t,Hn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pp=0,yi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ws,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Rc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new L,oc=new L,Ma=new L,Sa=new L,io=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oc).addScaledVector(Ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),x,y,R,A,I,F,D,O,B,W,z,Y;if(M>=E&&M>=T?(R=l,F=d,B=g,Y=m,l>=0?(x=c,y=h,A=u,I=f,D=_,O=p,W=v,z=S):(x=h,y=c,A=f,I=u,D=p,O=_,W=S,z=v)):E>=T?(R=c,F=u,B=_,Y=v,c>=0?(x=h,y=l,A=f,I=d,D=p,O=g,W=S,z=m):(x=l,y=h,A=d,I=f,D=g,O=p,W=m,z=S)):(R=h,F=f,B=p,Y=S,h>=0?(x=l,y=c,A=d,I=u,D=g,O=_,W=m,z=v):(x=c,y=l,A=u,I=d,D=_,O=g,W=v,z=m)),R===0)return null;let H=x/R,Q=y/R,at=1/R,St=A-H*F,Vt=I-Q*F,$=D-H*B,_t=O-Q*B,wt=W-H*Y,Ut=z-Q*Y,dt=wt*_t-Ut*$,Ft=St*Ut-Vt*wt,xe=$*Vt-_t*St;if(s){if(dt<0||Ft<0||xe<0)return null}else if((dt<0||Ft<0||xe<0)&&(dt>0||Ft>0||xe>0))return null;let zt=dt+Ft+xe;if(zt===0)return null;let Jt=at*(dt*F+Ft*B+xe*Y);return(zt>0?Jt<0:Jt>0)?null:this.at(Jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new ge,ts=new io,ba=new Fi,bu=new L,Ta=new L,wa=new L,Aa=new L,Tu=new L,wu=new L,Au=new L,Ea=new tt,Ra=new tt,Ca=new tt,lc=new be,Ia=new be,Eu=new L,Pa=new L,_e=class extends je{constructor(t=new tn,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(lc.fromBufferAttribute(a[c],e),o?Ia.addScaledVector(lc,d):Ia.addScaledVector(lc.sub(n),d))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ba.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ba,bu)===null||ts.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let T=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=La(this,m,t,n,c,h,d,T,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);s=La(this,a,t,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,E=S;M<E;M+=3){let T=M,x=M+1,y=M+2;s=La(this,m,t,n,c,h,d,T,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,S=p+1,M=p+2;s=La(this,a,t,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Lp(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ta),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Aa);let h=Lp(i,t,e,n,Ta,wa,Aa,Eu);if(h){let d=new L;br.getBarycoord(Eu,Ta,wa,Aa,d),s&&(i.getVertexAttribute("uv",o,Ea),i.getVertexAttribute("uv",l,Ra),i.getVertexAttribute("uv",c,Ca),h.uv=new tt().addScaledVector(Ea,d.x).addScaledVector(Ra,d.y).addScaledVector(Ca,d.z)),r&&(i.getVertexAttribute("uv1",o,Ea),i.getVertexAttribute("uv1",l,Ra),i.getVertexAttribute("uv1",c,Ca),h.uv1=new tt().addScaledVector(Ea,d.x).addScaledVector(Ra,d.y).addScaledVector(Ca,d.z)),a&&(i.getVertexAttribute("normal",o,Tu),i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Au),h.normal=new L().addScaledVector(Tu,d.x).addScaledVector(wu,d.y).addScaledVector(Au,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};br.getNormal(Ta,wa,Aa,u.normal),h.face=u,h.barycoord=d}return h}var is=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ge,Ru=new ge,Da=[],Cu=new Pn,Dp=new ge,dr=new _e,fr=new Fi,qn=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Cu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),fr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Ru.multiplyMatrices(n,Cs),dr.matrixWorld=Ru,dr.raycast(t,Da);for(let a=0,o=Da.length;a<o;a++){let l=Da[a];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,Do,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new Fi,Np=new tt(.5,.5),Na=new L,Oi=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-g,E-v).normalize(),s[1].setComponents(c+a,f+h,m+g,E+v).normalize(),s[2].setComponents(c+o,f+d,m+_,E+S).normalize(),s[3].setComponents(c-o,f-d,m-_,E-S).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,E-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,E-M).normalize(),e===Cn)s[5].setComponents(c+l,f+u,m+p,E+M).normalize();else if(e===Us)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=Np.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new ge,so=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ar=class extends cn{constructor(t=[],e=Ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends cn{constructor(t,e,n=$n,s,r,a,o=Ie,l=Ie,c,h=si,d=1){if(h!==si&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends bi{constructor(t,e=$n,n=Ai,s,r,a=Ie,o=Ie,l,c=si){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qe=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(_,p,m,v,S,M,E,T,x,y,R){let A=M/x,I=E/y,F=M/2,D=E/2,O=T/2,B=x+1,W=y+1,z=0,Y=0,H=new L;for(let Q=0;Q<W;Q++){let at=Q*I-D;for(let St=0;St<B;St++){let Vt=St*A-F;H[_]=Vt*v,H[p]=at*S,H[m]=O,c.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[m]=T>0?1:-1,h.push(H.x,H.y,H.z),d.push(St/x),d.push(1-Q/y),z+=1}}for(let Q=0;Q<y;Q++)for(let at=0;at<x;at++){let St=u+at+B*Q,Vt=u+at+B*(Q+1),$=u+(at+1)+B*(Q+1),_t=u+(at+1)+B*Q;l.push(St,Vt,_t),l.push(Vt,$,_t),Y+=6}o.addGroup(f,Y,R),f+=Y,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ss=class i extends tn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=s+1,p=new L,m=new L;for(let v=0;v<=g;v++){let S=0,M=0,E=0,T=0;if(v<=n){let R=v/n,A=R*Math.PI/2;M=-h-t*Math.cos(A),E=t*Math.sin(A),T=-t*Math.cos(A),S=R*d}else if(v<=n+r){let R=(v-n)/r;M=-h+R*e,E=t,T=0,S=d+R*u}else{let R=(v-n-r)/n,A=R*Math.PI/2;M=h+t*Math.sin(A),E=t*Math.cos(A),T=t*Math.sin(A),S=d+u+R*d}let x=Math.max(0,Math.min(1,S/f)),y=0;v===0?y=-.5/s:v===g&&(y=.5/s);for(let R=0;R<=s;R++){let A=R/s,I=A*Math.PI*2,F=Math.sin(I),D=Math.cos(I);m.x=-E*D,m.y=M,m.z=E*F,o.push(m.x,m.y,m.z),p.set(-E*D,T,E*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+y,x)}if(v>0){let R=(v-1)*_;for(let A=0;A<s;A++){let I=R+A,F=R+A+1,D=v*_+A,O=v*_+A+1;a.push(I,F,D),a.push(F,O,D)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cr=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function v(){let M=new L,E=new L,T=0,x=(e-t)/n;for(let y=0;y<=r;y++){let R=[],A=y/r,I=A*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,O=D*l+o,B=Math.sin(O),W=Math.cos(O);E.x=I*B,E.y=-A*n+p,E.z=I*W,d.push(E.x,E.y,E.z),M.set(B,x,W).normalize(),u.push(M.x,M.y,M.z),f.push(D,1-A),R.push(g++)}_.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let A=_[R][y],I=_[R+1][y],F=_[R+1][y+1],D=_[R][y+1];(t>0||R!==0)&&(h.push(A,I,D),T+=3),(e>0||R!==r-1)&&(h.push(I,F,D),T+=3)}c.addGroup(m,T,0),m+=T}function S(M){let E=g,T=new tt,x=new L,y=0,R=M===!0?t:e,A=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let I=g;for(let F=0;F<=s;F++){let O=F/s*l+o,B=Math.cos(O),W=Math.sin(O);x.x=R*W,x.y=p*A,x.z=R*B,d.push(x.x,x.y,x.z),u.push(0,A,0),T.x=B*.5+.5,T.y=W*.5*A+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){let D=E+F,O=I+F;M===!0?h.push(O,O+1,D):h.push(O+1,O,D),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ro=class i extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new L,M=new L,E=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],S),f(e[T+1],M),f(e[T+2],E),l(S,M,E,v)}function l(v,S,M,E){let T=E+1,x=[];for(let y=0;y<=T;y++){x[y]=[];let R=v.clone().lerp(M,y/T),A=S.clone().lerp(M,y/T),I=T-y;for(let F=0;F<=I;F++)F===0&&y===T?x[y][F]=R:x[y][F]=R.clone().lerp(A,F/I)}for(let y=0;y<T;y++)for(let R=0;R<2*(T-y)-1;R++){let A=Math.floor(R/2);R%2===0?(u(x[y][A+1]),u(x[y+1][A]),u(x[y][A])):(u(x[y][A+1]),u(x[y+1][A+1]),u(x[y+1][A]))}}function c(v){let S=new L;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new L;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=p(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],E=a[v+4],T=Math.max(S,M,E),x=Math.min(S,M,E);T>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){let v=new L,S=new L,M=new L,E=new L,T=new tt,x=new tt,y=new tt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),E.copy(v).add(S).add(M).divideScalar(3);let I=p(E);_(T,A+0,v,I),_(x,A+2,S,I),_(y,A+4,M,I)}}function _(v,S,M,E){E<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Pu=new L,Lu=new L,cc=new Kc,hc=new Kc,uc=new Kc,ks=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),cc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,p),hc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,p),uc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),hc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),uc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(cc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Up(i,t){let e=1-i;return e*e*t}function Fp(i,t){return 2*(1-i)*i*t}function Op(i,t){return i*i*t}function mr(i,t,e,n){return Up(i,t)+Fp(i,e)+Op(i,n)}function Bp(i,t){let e=1-i;return e*e*e*t}function zp(i,t){let e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function Gp(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Bp(i,t)+zp(i,e)+kp(i,n)+Gp(i,s)}var Pr=class extends Sn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Sn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends Sn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Sn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Sn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Sn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rs=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,l.x,c.x,h.x,d.x),Du(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},co=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:ks,CubicBezierCurve:Pr,CubicBezierCurve3:oo,EllipseCurve:zs,LineCurve:Lr,LineCurve3:lo,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Nr,SplineCurve:rs}),ho=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ti=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Pr(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new rs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new zs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bn=class extends Ti{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ti().fromJSON(s))}return this}};function Vp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Yp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function Rd(i,t,e,n,s){let r;if(s===sm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nu(a/n|0,i[a],i[a+1],r);return r&&Gs(r,r.next)&&(Or(r),r=r.next),r}function as(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wp(i,n,s,r):Hp(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xp(as(i),t),Ur(i,t,e,n,s,r,2)):a===2&&qp(i,t,e,n,s,r):Ur(as(i),t,e,n,s,r,1);break}}}function Hp(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&pr(s,o,r,l,a,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),_=Math.max(o,l,c),p=Math.max(h,d,u),m=_c(f,g,t,e,n),v=_c(_,p,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&pr(o,h,l,d,c,u,S.x,S.y)&&Ce(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&pr(o,h,l,d,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&pr(o,h,l,d,c,u,S.x,S.y)&&Ce(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&pr(o,h,l,d,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&Id(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return as(e)}function qp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let l=Pd(a,o);a=as(a,a.next),l=as(l,l.next),Ur(a,t,e,n,s,r,0),Ur(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tm(c))}s.sort($p);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function $p(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zp(i,t){let e=Jp(i,t);if(!e)return t;let n=Pd(e,i);return as(n,n.next),as(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Kp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Kp(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Qp(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cd(i,t,e,n,s,r,a,o)}function em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nm(i,t)&&(Fr(i,t)&&Fr(t,i)&&im(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Gs(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function Id(i,t,e,n){let s=Fa(Ce(i,t,e)),r=Fa(Ce(i,t,n)),a=Fa(Ce(e,n,i)),o=Fa(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&Ua(i,e,t)||r===0&&Ua(i,n,t)||a===0&&Ua(e,i,n)||o===0&&Ua(e,t,n))}function Ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function nm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function im(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){let e=xc(i.i,i.x,i.y),n=xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vc=class{static triangulate(t,e,n=2){return Vp(t,e,n)}},ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Fu(n,t);let a=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fu(n,e[l]);let o=vc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wi=class i extends tn{constructor(t=new bn([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:rm,S,M=!1,E,T,x,y;if(m){S=m.getSpacedPoints(h),M=!0,u=!1;let X=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,X),T=new L,x=new L,y=new L}u||(p=0,f=0,g=0,_=0);let R=o.extractPoints(c),A=R.shape,I=R.holes;!ns.isClockWise(A)&&(A=A.reverse());for(let X=0,et=I.length;X<et;X++){let rt=I[X];ns.isClockWise(rt)&&(I[X]=rt.reverse())}function D(X){let rt=10000000000000001e-36,At=X[0];for(let ut=1;ut<=X.length;ut++){let Zt=ut%X.length,Ot=X[Zt],ee=Ot.x-At.x,oe=Ot.y-At.y,de=ee*ee+oe*oe,U=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(At.x),Math.abs(At.y)),ke=rt*U*U;if(de<=ke){X.splice(Zt,1),ut--;continue}At=Ot}}D(A),I.forEach(D);let O=I.length,B=A;for(let X=0;X<O;X++){let et=I[X];A=A.concat(et)}function W(X,et,rt){return et||Gt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(et,rt)}let z=A.length;function Y(X,et,rt){let At,ut,Zt,Ot=X.x-et.x,ee=X.y-et.y,oe=rt.x-X.x,de=rt.y-X.y,U=Ot*Ot+ee*ee,ke=Ot*de-ee*oe;if(Math.abs(ke)>Number.EPSILON){let ne=Math.sqrt(U),ye=Math.sqrt(oe*oe+de*de),lt=et.x-ee/ne,De=et.y+Ot/ne,kt=rt.x-de/ye,qt=rt.y+oe/ye,C=((kt-lt)*de-(qt-De)*oe)/(Ot*de-ee*oe);At=lt+Ot*C-X.x,ut=De+ee*C-X.y;let b=At*At+ut*ut;if(b<=2)return new tt(At,ut);Zt=Math.sqrt(b/2)}else{let ne=!1;Ot>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Ot<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(ee)===Math.sign(de)&&(ne=!0),ne?(At=-ee,ut=Ot,Zt=Math.sqrt(U)):(At=Ot,ut=ee,Zt=Math.sqrt(U/2))}return new tt(At/Zt,ut/Zt)}let H=[];for(let X=0,et=B.length,rt=et-1,At=X+1;X<et;X++,rt++,At++)rt===et&&(rt=0),At===et&&(At=0),H[X]=Y(B[X],B[rt],B[At]);let Q=[],at,St=H.concat();for(let X=0,et=O;X<et;X++){let rt=I[X];at=[];for(let At=0,ut=rt.length,Zt=ut-1,Ot=At+1;At<ut;At++,Zt++,Ot++)Zt===ut&&(Zt=0),Ot===ut&&(Ot=0),at[At]=Y(rt[At],rt[Zt],rt[Ot]);Q.push(at),St=St.concat(at)}let Vt;if(p===0)Vt=ns.triangulateShape(B,I);else{let X=[],et=[];for(let rt=0;rt<p;rt++){let At=rt/p,ut=f*Math.cos(At*Math.PI/2),Zt=g*Math.sin(At*Math.PI/2)+_;for(let Ot=0,ee=B.length;Ot<ee;Ot++){let oe=W(B[Ot],H[Ot],Zt);Ft(oe.x,oe.y,-ut),At===0&&X.push(oe)}for(let Ot=0,ee=O;Ot<ee;Ot++){let oe=I[Ot];at=Q[Ot];let de=[];for(let U=0,ke=oe.length;U<ke;U++){let ne=W(oe[U],at[U],Zt);Ft(ne.x,ne.y,-ut),At===0&&de.push(ne)}At===0&&et.push(de)}}Vt=ns.triangulateShape(X,et)}let $=Vt.length,_t=g+_;for(let X=0;X<z;X++){let et=u?W(A[X],St[X],_t):A[X];M?(x.copy(E.normals[0]).multiplyScalar(et.x),T.copy(E.binormals[0]).multiplyScalar(et.y),y.copy(S[0]).add(x).add(T),Ft(y.x,y.y,y.z)):Ft(et.x,et.y,0)}for(let X=1;X<=h;X++)for(let et=0;et<z;et++){let rt=u?W(A[et],St[et],_t):A[et];M?(x.copy(E.normals[X]).multiplyScalar(rt.x),T.copy(E.binormals[X]).multiplyScalar(rt.y),y.copy(S[X]).add(x).add(T),Ft(y.x,y.y,y.z)):Ft(rt.x,rt.y,d/h*X)}for(let X=p-1;X>=0;X--){let et=X/p,rt=f*Math.cos(et*Math.PI/2),At=g*Math.sin(et*Math.PI/2)+_;for(let ut=0,Zt=B.length;ut<Zt;ut++){let Ot=W(B[ut],H[ut],At);Ft(Ot.x,Ot.y,d+rt)}for(let ut=0,Zt=I.length;ut<Zt;ut++){let Ot=I[ut];at=Q[ut];for(let ee=0,oe=Ot.length;ee<oe;ee++){let de=W(Ot[ee],at[ee],At);M?Ft(de.x,de.y+S[h-1].y,S[h-1].x+rt):Ft(de.x,de.y,d+rt)}}}wt(),Ut();function wt(){let X=s.length/3;if(u){let et=0,rt=z*et;for(let At=0;At<$;At++){let ut=Vt[At];xe(ut[2]+rt,ut[1]+rt,ut[0]+rt)}et=h+p*2,rt=z*et;for(let At=0;At<$;At++){let ut=Vt[At];xe(ut[0]+rt,ut[1]+rt,ut[2]+rt)}}else{for(let et=0;et<$;et++){let rt=Vt[et];xe(rt[2],rt[1],rt[0])}for(let et=0;et<$;et++){let rt=Vt[et];xe(rt[0]+z*h,rt[1]+z*h,rt[2]+z*h)}}n.addGroup(X,s.length/3-X,0)}function Ut(){let X=s.length/3,et=0;dt(B,et),et+=B.length;for(let rt=0,At=I.length;rt<At;rt++){let ut=I[rt];dt(ut,et),et+=ut.length}n.addGroup(X,s.length/3-X,1)}function dt(X,et){let rt=X.length;for(;--rt>=0;){let At=rt,ut=rt-1;ut<0&&(ut=X.length-1);for(let Zt=0,Ot=h+p*2;Zt<Ot;Zt++){let ee=z*Zt,oe=z*(Zt+1),de=et+At+ee,U=et+ut+ee,ke=et+ut+oe,ne=et+At+oe;zt(de,U,ke,ne)}}}function Ft(X,et,rt){l.push(X),l.push(et),l.push(rt)}function xe(X,et,rt){Jt(X),Jt(et),Jt(rt);let At=s.length/3,ut=v.generateTopUV(n,s,At-3,At-2,At-1);ae(ut[0]),ae(ut[1]),ae(ut[2])}function zt(X,et,rt,At){Jt(X),Jt(et),Jt(At),Jt(et),Jt(rt),Jt(At);let ut=s.length/3,Zt=v.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);ae(Zt[0]),ae(Zt[1]),ae(Zt[3]),ae(Zt[1]),ae(Zt[2]),ae(Zt[3])}function Jt(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function ae(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new co[s.type]().fromJSON(s)),new i(n,t.options)}},rm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(u,1-g),new tt(_,1-m)]:[new tt(o,1-l),new tt(h,1-d),new tt(f,1-g),new tt(p,1-m)]}};function am(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Tn=class i extends tn{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new tt,f=new L,g=new L,_=new L,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let S=n+v*h*s,M=Math.sin(S),E=Math.cos(S);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*E,a.push(d.x,d.y,d.z),u.x=v/e,u.y=T/(t.length-1),o.push(u.x,u.y);let x=l[3*T+0]*M,y=l[3*T+1],R=l[3*T+0]*E;c.push(x,y,R)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,E=M,T=M+t.length,x=M+t.length+1,y=M+1;r.push(E,T,y),r.push(x,y,T)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let S=0;S<c;S++){let M=S*d-r;g.push(M,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),T=v+1+c*m;f.push(S,M,T),f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pn=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,M=a+S*o,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let R=y/e,A=s+R*r;d.x=-T*Math.cos(A),d.y=E,d.z=T*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(R+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let S=h[m][v+1],M=h[m][v],E=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&f.push(S,M,T),(m!==n-1||l<Math.PI)&&f.push(M,E,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var os=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,g=new L;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zr=class i extends tn{constructor(t=new Nr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new tt,h=new L,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),v(),m()}function p(S){h=t.getPointAt(S/e,h);let M=a.normals[S],E=a.binormals[S];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,y=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+y*E.x,l.y=R*M.y+y*E.y,l.z=R*M.z+y*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let E=(s+1)*(S-1)+(M-1),T=(s+1)*S+(M-1),x=(s+1)*S+M,y=(s+1)*(S-1)+M;g.push(E,T,y),g.push(T,x,y)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var kr=class extends yi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Ld={clone:ms,merge:an},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ls=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yn=class extends ls{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fo=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+S*a[l+E]+M*a[d+E];return r}},go=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_o=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,v=d[m],S=d[m+1],M=t*u+g*2,E=h[M],T=h[M+1],x=um(n,e,v,E,s);r[g]=Dd(x,_,S,T,p)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function um(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oa(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oa(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oa(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Qa;var zi=class extends wn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=_r;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var yo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=_r;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new bo,To=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var dc=new ge,ku=new L,Gu=new L,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new L,za=new dn,ni=new L,Vr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ba,za,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new L,Vu=new tt,Hu=new tt,Qe=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Hu),e.subVectors(Hu,Vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hr=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yc=class extends Ao{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ps=-90,Ls=1,Vs=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",dm=new RegExp("["+jc+"]","g"),th="[^"+jc+"]",fm="[^"+jc.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",th),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),xm=new RegExp("^"+pm+mm+gm+_m+"$"),vm=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],Mc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(s)||ka.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Mc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var ah=class ah{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ah.prototype.isMatrix2=!0;var Sc=ah;function eh(i,t,e,n){let s=ym(n);switch(e){case Vc:return i*t;case Do:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Hc:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Kr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case mn:case Bc:return{byteLength:1,components:1};case Xs:case zc:case Zn:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case $n:case Io:case hn:return{byteLength:4,components:1};case kc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,y0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,M0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:bm,alphahash_pars_fragment:Tm,alphamap_fragment:wm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:$m,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:_0,lights_phong_pars_fragment:x0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:b0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:K0,premultiplied_alpha_fragment:Q0,project_vertex:j0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:dg,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Tg,backgroundCube_frag:wg,cube_vert:Ag,cube_frag:Eg,depth_vert:Rg,depth_frag:Cg,distance_vert:Ig,distance_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:kg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:Qg,shadow_frag:jg,sprite_vert:t_,sprite_frag:e_},ea=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qe(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:us});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=ln),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new _e(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xl(i,t,e){return new ea(i,{minFilter:fs,generateMipmaps:t,type:Zn,colorSpace:xr,depthBuffer:e})}function Zs(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ye,blending:us,depthTest:!1,depthWrite:!1})}function Ud(i){return Zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fd(i){return Zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,Od=256,i_=512,ch=class{constructor(t){this._cubeMapGenerator=new _l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),n_),o=Math.min(2*a,Od),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xl(a,!1,!1),n.texture.minFilter=ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),Od),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s_(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},hi={basic:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:an([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:an([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:an([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:an([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:an([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:an([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:an([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:an([bt.lights,bt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};hi.physical={uniforms:an([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ml={r:0,b:0,g:0},r_=new ge,sf=new $t;sf.set(-1,0,0,0,1,0,0,0,1);function a_(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function _(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ai||x===Gi||x===Xr||x===qr)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=t.get(T)}return T}function p(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new ch(i)),x.renderTarget=g.fromTexture(T,y,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(E){let T=!1,x=_(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new _e(new qe(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:ms(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==me,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _e(new fn(2,2),new Dn({name:"BackgroundMaterial",uniforms:ms(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,T){E.getRGB(ml,Qc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:m,addToRenderList:v,dispose:M}}function o_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,F,D,O,B){let W=!1,z=d(I,O,D,F);r!==z&&(r=z,c(r.object)),W=f(I,O,D,B),W&&g(I,O,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,F,D,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,F,D,O){let B=O.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let z=I.isInstancedMesh===!0?I.id:0,Y=W[z];Y===void 0&&(Y={},W[z]=Y);let H=Y[D.id];H===void 0&&(H={},Y[D.id]=H);let Q=H[B];return Q===void 0&&(Q=u(l()),H[B]=Q),Q}function u(I){let F=[],D=[],O=[];for(let B=0;B<e;B++)F[B]=0,D[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,F,D,O){let B=r.attributes,W=F.attributes,z=0,Y=D.getAttributes();for(let H in Y)if(Y[H].location>=0){let at=B[H],St=W[H];if(St===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),at===void 0||at.attribute!==St||St&&at.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(I,F,D,O){let B={},W=F.attributes,z=0,Y=D.getAttributes();for(let H in Y)if(Y[H].location>=0){let at=W[H];at===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let St={};St.attribute=at,at&&at.data&&(St.data=at.data),B[H]=St,z++}r.attributes=B,r.attributesNum=z,r.index=O}function _(){let I=r.newAttributes;for(let F=0,D=I.length;F<D;F++)I[F]=0}function p(I){m(I,0)}function m(I,F){let D=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;D[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),B[I]!==F&&(i.vertexAttribDivisor(I,F),B[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==I[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function S(I,F,D,O,B,W,z){z===!0?i.vertexAttribIPointer(I,F,D,B,W):i.vertexAttribPointer(I,F,D,O,B,W)}function M(I,F,D,O){_();let B=O.attributes,W=D.getAttributes(),z=F.defaultAttributeValues;for(let Y in W){let H=W[Y];if(H.location>=0){let Q=B[Y];if(Q===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let at=Q.normalized,St=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let $=Vt.buffer,_t=Vt.type,wt=Vt.bytesPerElement,Ut=_t===i.INT||_t===i.UNSIGNED_INT||Q.gpuType===Io;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Ft=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,xe=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt,dt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let zt=0;zt<H.locationSize;zt++)S(H.location+zt,St/H.locationSize,_t,at,Ft*wt,(xe+St/H.locationSize*zt)*wt,Ut)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<H.locationSize;dt++)p(H.location+dt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let dt=0;dt<H.locationSize;dt++)S(H.location+dt,St/H.locationSize,_t,at,St*wt,St/H.locationSize*dt*wt,Ut)}}else if(z!==void 0){let at=z[Y];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}v()}function E(){R();for(let I in n){let F=n[I];for(let D in F){let O=F[D];for(let B in O){let W=O[B];for(let z in W)h(W[z].object),delete W[z];delete O[B]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let D in F){let O=F[D];for(let B in O){let W=O[B];for(let z in W)h(W[z].object),delete W[z];delete O[B]}}delete n[I.id]}function x(I){for(let F in n){let D=n[F];for(let O in D){let B=D[O];if(B[I.id]===void 0)continue;let W=B[I.id];for(let z in W)h(W[z].object),delete W[z];delete B[I.id]}}}function y(I){for(let F in n){let D=n[F],O=I.isInstancedMesh===!0?I.id:0,B=D[O];if(B!==void 0){for(let W in B){let z=B[W];for(let Y in z)h(z[Y].object),delete z[Y];delete B[W]}delete D[O],Object.keys(D).length===0&&delete n[F]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function l_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==An&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mn&&x!==hn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:T}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;l.value=M,M=h(g,u,S,f);for(let E=0;E!==S;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Bd=256,u_=3,d_=20,rf=256,af=16,f_=3,p_=new L,m_=new Yt,$s=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(m_));let p=new Vs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,pl(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Gi?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xl(t,!1,!1),n=Math.log2(t)-u_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function g_(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x_(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function v_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xr||f===qr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new ea(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Xr||f===qr,_=f===Ai||f===Gi;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new $s(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new $s(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Xr?u.mapping=Ai:f===qr&&(u.mapping=Gi),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,S=p.count>=65535?wr:Tr,M=new S(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,R=0;y<v;y+=3){let A=x[y+0],I=x[y+1],F=x[y+2];E[R++]=A,E[R++]=I,E[R++]=I,E[R++]=F,E[R++]=F,E[R++]=A}}else{m=p.version;for(let x=0,y=0;x<v;x+=3){let R=x+0,A=x+1,I=x+2;E[y++]=R,E[y++]=A,E[y++]=A,E[y++]=I,E[y++]=I,E[y++]=R}}M.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,M)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function S_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*d),x=new Mr(T,M,E,d);x.type=hn,x.needsUpdate=!0;let y=S*4;for(let A=0;A<d;A++){let I=p[A],F=m[A],D=v[A],O=M*E*4*A;for(let B=0;B<I.count;B++){let W=B*y;f===!0&&(s.fromBufferAttribute(I,B),T[O+W+0]=s.x,T[O+W+1]=s.y,T[O+W+2]=s.z,T[O+W+3]=0),g===!0&&(s.fromBufferAttribute(F,B),T[O+W+4]=s.x,T[O+W+5]=s.y,T[O+W+6]=s.z,T[O+W+7]=0),_===!0&&(s.fromBufferAttribute(D,B),T[O+W+8]=s.x,T[O+W+9]=s.y,T[O+W+10]=s.z,T[O+W+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new tt(M,E)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function w_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var A_={[Ic]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Wr]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function E_(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,d),f=new Hr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,S=[],M=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let y=0;y<S.length;y++){let R=S[y];R.setSize&&R.setSize(T,x)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,y=a.height;S.length>0&&o===null&&(o=new Mn(x,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(x,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new bi(x,y),r===!0&&(c.format=li,c.type=ps)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(x,y),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===oi&&S.length===0)return!1;if(v=x,x!==null){let y=x.width,R=x.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,p=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let R=a,A=o;for(let I=0;I<S.length;I++){let F=S[I];F.enabled!==!1&&(F.render(T,A,R,y),F.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},ce.getTransfer(g)===me&&(d.defines.SRGB_TRANSFER="");let I=A_[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var of=new cn,lf=new bi(1,1),cf=new Er(1),hf=new Mr,uf=new no,df=new Ar,zd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Ze(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),Ze(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Ze(e,n)}}function U_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Ml(i){return i.version===0&&(i.compareFunction=qc,i.needsUpdate=!0),i}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(lf):r=of,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(cf):r=df,e.setTextureCube(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function $_(i,t){i.uniform1fv(this.addr,t)}function Z_(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function Q_(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j_(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tx(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ex(i,t){i.uniform1iv(this.addr,t)}function nx(i,t){i.uniform2iv(this.addr,t)}function ix(i,t){i.uniform3iv(this.addr,t)}function sx(i,t){i.uniform4iv(this.addr,t)}function rx(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function lx(i,t){i.uniform4uiv(this.addr,t)}function cx(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(lf):a=of;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(cf):a=df;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function fx(i){switch(i){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return K_;case 35674:return Q_;case 35675:return j_;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Wd(i,t){i.seq.push(t),i.map[t.id]=t}function px(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new hh(o,i,t):new uh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new dh(o),Wd(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);px(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mx=37297,gx=0;function _x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qd=new $t;function xx(i){ce._getMatrix(qd,ce.workingColorSpace,i);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(t),o)}else return r}function vx(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Ic]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Dc]:"ACESFilmic",[Uc]:"AgX",[Wr]:"Neutral",[Nc]:"Custom"};function Mx(i,t){let e=yx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new L;function Sx(){ce.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ta(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(Ax,Ex)}function Ex(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(Rx,Cx)}function Cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ix={[hs]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[Gi]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(e),d=Ux(e),u=bx(e),f=Tx(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(_=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?te.tonemapping_pars_fragment:"",e.toneMapping!==oi?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),a=fh(a),a=$d(a,e),a=Zd(a,e),o=fh(o),o=$d(o,e),o=Zd(o,e),a=Jd(a),o=Jd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,S=m+p+o,M=Xd(s,s.VERTEX_SHADER,v),E=Xd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",O=I.trim(),B=F.trim(),W=D.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{let H=Yd(s,M,"vertex"),Q=Yd(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+H+`
`+Q)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(B===""||W==="")&&(Y=!1);Y&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new Ys(s,g),y=wx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,mx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var Ox=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Bx(i){return i===Vi||i===Kr||i===Qr}function zx(i,t,e,n,s,r){let a=new Sr,o=new ph,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,R,A,I,F){let D=A.fog,O=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,W),Y=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=Q!==void 0?Q.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Vt,$,_t,wt;if(Y){let Mt=hi[Y];Vt=Mt.vertexShader,$=Mt.fragmentShader}else{Vt=x.vertexShader,$=x.fragmentShader;let Mt=o.getVertexShaderStage(x),Qt=o.getFragmentShaderStage(x);o.update(x,Mt,Qt),_t=Mt.id,wt=Qt.id}let Ut=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,xe=I.isBatchedMesh===!0,zt=!!x.map,Jt=!!x.matcap,ae=!!z,X=ae&&z.isPMREMTexture===!0,et=!!x.aoMap,rt=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Zt=!!x.displacementMap,Ot=!!x.emissiveMap,ee=!!x.metalnessMap,oe=!!x.roughnessMap,de=x.anisotropy>0,U=x.clearcoat>0,ke=x.diffuseRoughness>0,ne=x.dispersion>0,ye=x.retroreflectivity>0,lt=x.iridescence>0,De=x.sheen>0,kt=x.transmission>0,qt=de&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,nt=ke&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,ct=lt&&!!x.iridescenceThicknessMap,ft=De&&!!x.sheenColorMap,J=De&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,Ct=!!x.specularIntensityMap,P=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,it=!!x.gradientMap,ot=!!x.alphaMap,xt=x.alphaTest>0,yt=!!x.alphaHash,Ht=!!x.extensions,st=oi;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(st=i.toneMapping);let Kt=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Vt,fragmentShader:$,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:xe,batchingColor:xe&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Jt,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:X,envMapMaxLod:X?Kt.length-1:null,envMapSize:X?Kt[0].width:null,aoMap:et,lightMap:rt,bumpMap:At,normalMap:ut,displacementMap:Zt,emissiveMap:Ot,normalMapObjectSpace:ut&&x.normalMapType===md,normalMapTangentSpace:ut&&x.normalMapType===fl,packedNormalMap:ut&&x.normalMapType===fl&&Bx(x.normalMap.format),metalnessMap:ee,roughnessMap:oe,anisotropy:de,anisotropyMap:qt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:ke,diffuseRoughnessMap:nt,dispersion:ne,retroreflection:ye,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:De,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:Ct,transmission:kt,transmissionMap:P,thicknessMap:Z,gradientMap:it,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:yt,combine:x.combine,mapUv:zt&&f(x.map.channel),aoMapUv:et&&f(x.aoMap.channel),lightMapUv:rt&&f(x.lightMap.channel),bumpMapUv:At&&f(x.bumpMap.channel),normalMapUv:ut&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:Ot&&f(x.emissiveMap.channel),metalnessMapUv:ee&&f(x.metalnessMap.channel),roughnessMapUv:oe&&f(x.roughnessMap.channel),anisotropyMapUv:qt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:Ct&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||de),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(zt||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:St,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)y.push(R),y.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],R;if(y){let A=hi[y];R=Ld.clone(A.uniforms)}else R=x.uniforms;return R}function S(x,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Fx(i,y,x,s),c.push(R),h.set(y,R)),R}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(u,f,g,_,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,f,g,_,p,m){let v=o(u,f,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Gx),n.length>1&&n.sort(f||Qd),s.length>1&&s.sort(f||Qd)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jd,i.set(n,[a])):s>=r.length?(a=new jd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yx(i){let t=new Hx,e=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,v=0,S=0,M=0,E=0,T=0,x=0,y=0,R=0;c.sort(qx);for(let I=0,F=c.length;I<F;I++){let D=c[I],O=D.color,B=D.intensity,W=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*B,d+=O.g*B,u+=O.b*B;else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Q=e.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=z;let at=H.getViewportCount();for(let St=0;St<at;St++)n.sunShadowMatrix[_+St]=H.getMatrix(St),n.sunShadowCascade[_+St]=H._cascadeData[St];_+=at,g++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Q=e.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=Y,p++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(B),Y.distance=W,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;let H=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,H.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=H.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=z,x++}v++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(O).multiplyScalar(B),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=Y,S++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let H=D.shadow,Q=e.get(D);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(B),Y.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=Y,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==E||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=E,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=y,n.version=Xx++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function tf(i){let t=new Yx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $x(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tf(i),t.set(s,[o])):r>=a.length?(o=new tf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Qx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ef=new ge,jr=new L,lh=new L;function jx(i,t,e){let n=new Oi,s=new tt,r=new tt,a=new be,o=new fo,l=new po,c={},h=e.maxTextureSize,d={[ai]:Ye,[Ye]:ai,[He]:He},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _e(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let m=this.type;this.render=function(T,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===qu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(us),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=T.length;O<B;O++){let W=T[O],z=W.shadow;if(z===void 0){Wt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hs){if(W.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mn(s.x,s.y,{format:Vi,type:Zn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new bi(s.x,s.y,hn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie}else W.isPointLight?(z.map=new ea(s.x),z.map.depthTexture=new Er(s.x,$n)):(z.map=new Mn(s.x,s.y),z.map.depthTexture=new bi(s.x,s.y,$n)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=si,this.type===hs?(z.map.depthTexture.compareFunction=H?Xc:Wc,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let at=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let St=0;St<Q;St++){let Vt=z.getCamera(St);if(W.isPointLight){let $=z.camera,_t=z.matrix,wt=W.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),jr.setFromMatrixPosition(W.matrixWorld),$.position.copy(jr),lh.copy($.position),lh.add(Kx[St]),$.up.copy(Qx[St]),$.lookAt(lh),$.updateMatrixWorld(),_t.makeTranslation(-jr.x,-jr.y,-jr.z),ef.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ef,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,St),i.clear();else{St===0&&(i.setRenderTarget(z.map),i.clear());let $=z.getViewport(St);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=z.getFrustum(St),M(x,y,Vt,W,at,this.type)}z.isPointLightShadow!==!0&&this.type===Hs&&v(z,y),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,I)};function v(T,x){let y=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mn(s.x,s.y,{format:Vi,type:Zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function S(T,x,y,R){let A=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)A=I;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,D=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let B=O[D];B===void 0&&(B=A.clone(),O[D]=B,x.addEventListener("dispose",E)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Hs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=y}return A}function M(T,x,y,R,A,I){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Hs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=t.update(T),B=T.material;if(Array.isArray(B)){let W=O.groups;for(let z=0,Y=W.length;z<Y;z++){let H=W[z],Q=B[H.materialIndex];if(Q&&Q.visible){let at=S(T,Q,R,I);T.onBeforeShadow(i,T,x,y,O,at,H),i.renderBufferDirect(y,null,O,at,T,H),T.onAfterShadow(i,T,x,y,O,at,H)}}}else if(B.visible){let W=S(T,B,R,I);T.onBeforeShadow(i,T,x,y,O,W,null),i.renderBufferDirect(y,null,O,W,T,null),T.onAfterShadow(i,T,x,y,O,W,null)}}let D=T.children;for(let O=0,B=D.length;O<B;O++)M(D[O],x,y,R,A,I)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let R=c[y],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function tv(i,t){function e(){let P=!1,Z=new be,it=null,ot=new be(0,0,0,0);return{setMask:function(xt){it!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),it=xt)},setLocked:function(xt){P=xt},setClear:function(xt,yt,Ht,st,Kt){Kt===!0&&(xt*=st,yt*=st,Ht*=st),Z.set(xt,yt,Ht,st),ot.equals(Z)===!1&&(i.clearColor(xt,yt,Ht,st),ot.copy(Z))},reset:function(){P=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,it=null,ot=null,xt=null;return{setReversed:function(yt){if(Z!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Z=yt;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(yt){yt?dt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(yt){it!==yt&&!P&&(i.depthMask(yt),it=yt)},setFunc:function(yt){if(Z&&(yt=Ad[yt]),ot!==yt){switch(yt){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=yt}},setLocked:function(yt){P=yt},setClear:function(yt){xt!==yt&&(xt=yt,Z&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,it=null,ot=null,xt=null,Z=!1}}}function s(){let P=!1,Z=null,it=null,ot=null,xt=null,yt=null,Ht=null,st=null,Kt=null;return{setTest:function(Nt){P||(Nt?dt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!P&&(i.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,Mt,Qt){(it!==Nt||ot!==Mt||xt!==Qt)&&(i.stencilFunc(Nt,Mt,Qt),it=Nt,ot=Mt,xt=Qt)},setOp:function(Nt,Mt,Qt){(yt!==Nt||Ht!==Mt||st!==Qt)&&(i.stencilOp(Nt,Mt,Qt),yt=Nt,Ht=Mt,st=Qt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Kt!==Nt&&(i.clearStencil(Nt),Kt=Nt)},reset:function(){P=!1,Z=null,it=null,ot=null,xt=null,yt=null,Ht=null,st=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,M=null,E=null,T=null,x=null,y=new Yt(0,0,0),R=0,A=!1,I=null,F=null,D=null,O=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let Q=null,at={},St=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),$=new be().fromArray(St),_t=new be().fromArray(Vt);function wt(P,Z,it,ot){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<it;Ht++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Z+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let Ut={};Ut[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ns),ut(!1),Zt(bc),dt(i.CULL_FACE),rt(us);function dt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ft(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function xe(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function zt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Jt(P,Z){let it=g,ot=!1;if(P){it=f.get(Z),it===void 0&&(it=[],f.set(Z,it));let xt=P.textures;if(it.length!==xt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=xt.length;yt<Ht;yt++)it[yt]=i.COLOR_ATTACHMENT0+yt;it.length=xt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function ae(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let X={[ds]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};X[Ju]=i.MIN,X[Ku]=i.MAX;let et={[Qu]:i.ZERO,[ju]:i.ONE,[td]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(P,Z,it,ot,xt,yt,Ht,st,Kt,Nt){if(P===us){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),P!==Yu){if(P!==m||Nt!==A){if((v!==ds||E!==ds)&&(i.blendEquation(i.FUNC_ADD),v=ds,E=ds),Nt)switch(P){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",P);break}S=null,M=null,T=null,x=null,y.set(0,0,0),R=0,m=P,A=Nt}return}xt=xt||Z,yt=yt||it,Ht=Ht||ot,(Z!==v||xt!==E)&&(i.blendEquationSeparate(X[Z],X[xt]),v=Z,E=xt),(it!==S||ot!==M||yt!==T||Ht!==x)&&(i.blendFuncSeparate(et[it],et[ot],et[yt],et[Ht]),S=it,M=ot,T=yt,x=Ht),(st.equals(y)===!1||Kt!==R)&&(i.blendColor(st.r,st.g,st.b,Kt),y.copy(st),R=Kt),m=P,A=!1}function At(P,Z){P.side===He?Ft(i.CULL_FACE):dt(i.CULL_FACE);let it=P.side===Ye;Z&&(it=!it),ut(it),P.blending===Ws&&P.transparent===!1?rt(us):rt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ee(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(P){I!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),I=P)}function Zt(P){P!==Wu?(dt(i.CULL_FACE),P!==F&&(P===bc?i.cullFace(i.BACK):P===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),F=P}function Ot(P){P!==D&&(z&&i.lineWidth(P),D=P)}function ee(P,Z,it){P?(dt(i.POLYGON_OFFSET_FILL),(O!==Z||B!==it)&&(O=Z,B=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):Ft(i.POLYGON_OFFSET_FILL)}function oe(P){P?dt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function de(P){P===void 0&&(P=i.TEXTURE0+W-1),Q!==P&&(i.activeTexture(P),Q=P)}function U(P,Z,it){it===void 0&&(Q===null?it=i.TEXTURE0+W-1:it=Q);let ot=at[it];ot===void 0&&(ot={type:void 0,texture:void 0},at[it]=ot),(ot.type!==P||ot.texture!==Z)&&(Q!==it&&(i.activeTexture(it),Q=it),i.bindTexture(P,Z||Ut[P]),ot.type=P,ot.texture=Z)}function ke(){let P=at[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function lt(){try{i.texSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function De(){try{i.texSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function nt(){try{i.texImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ct(P,Z){d[P]!==Z&&(i.pixelStorei(P,Z),d[P]=Z)}function ft(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function J(P){_t.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function K(P,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let ot=it.get(P);ot===void 0&&(ot=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ot,ot),it.set(P,ot))}function ht(P,Z,it){let xt=c.get(Z).get(P);l[xt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,it),l[xt]=it)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,at={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,M=null,E=null,T=null,x=null,y=new Yt(0,0,0),R=0,A=!1,I=null,F=null,D=null,O=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ft,bindFramebuffer:xe,getBoundFramebuffer:zt,drawBuffers:Jt,useProgram:ae,setBlending:rt,setMaterial:At,setFlipSided:ut,setCullFace:Zt,setLineWidth:Ot,setPolygonOffset:ee,setScissorTest:oe,activeTexture:de,bindTexture:U,unbindTexture:ke,compressedTexImage2D:ne,compressedTexImage3D:ye,texImage2D:k,texImage3D:nt,pixelStorei:ct,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:b,texSubImage2D:lt,texSubImage3D:De,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:ft,viewport:J,reset:Ct}}function ev(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):yr("canvas")}function v(C,b,k){let nt=1,j=qt(C);if((j.width>k||j.height>k)&&(nt=k/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(nt*j.width),ft=Math.floor(nt*j.height);u===void 0&&(u=m(ct,ft));let J=b?m(ct,ft):u;return J.width=ct,J.height=ft,J.getContext("2d").drawImage(C,0,0,ct,ft),Wt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ft+")."),J}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function S(C){return C.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,b,k,nt,j,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),k===i.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),b===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),k===i.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),k===i.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let K=ct?vr:ce.getTransfer(j);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),k===i.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,b){let k;return C?b===null||b===$n||b===ps?k=i.DEPTH24_STENCIL8:b===hn?k=i.DEPTH32F_STENCIL8:b===Xs&&(k=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===ps?k=i.DEPTH_COMPONENT24:b===hn?k=i.DEPTH_COMPONENT32F:b===Xs&&(k=i.DEPTH_COMPONENT16),k}function y(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ie&&C.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),_.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function I(C){D(C.target)}function F(C){O(C.target)}function D(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function O(C){C.removeEventListener("dispose",F),A(C),Y(C)}function B(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):D(b))}g.clear(),d.clear()}function W(C){let b=n.get(C);if(b.__webglInit===void 0)return;let k=C.source,nt=f.get(k);if(nt){let j=nt[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(C),Object.keys(nt).length===0&&f.delete(k)}n.remove(C)}function z(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let k=C.source,nt=f.get(k);delete nt[b.__cacheKey],a.memory.textures--}function Y(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&D(k),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ct=0;ct<b.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=C.textures;for(let j=0,ct=nt.length;j<ct;j++){let ft=n.get(nt[j]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(C)}let H=0;function Q(){H=0}function at(){return H}function St(C){H=C}function Vt(){let C=H;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function $(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function _t(C,b){let k=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let nt=C.image;if(nt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(k,C,b);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function wt(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){rt(k,C,b);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Ut(C,b){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){rt(k,C,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function dt(C,b){let k=n.get(C);if(C.version>0&&k.__version!==C.version){At(k,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Ft={[Ja]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},xe={[Ie]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Oc]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[fd]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},zt={[_d]:i.NEVER,[qc]:i.ALWAYS,[xd]:i.LESS,[Wc]:i.LEQUAL,[vd]:i.EQUAL,[Xc]:i.GEQUAL,[yd]:i.GREATER,[Md]:i.NOTEQUAL};function Jt(C,b){let k=b.magFilter,nt=b.minFilter;if(b.type===hn&&b.format!==si&&b.format!==li&&t.has("OES_texture_float_linear")===!1&&((k!==Ie||nt!==Ie&&nt!==Co)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ie,nt=nt!==Ie&&nt!==ln&&b.mipmaps.length>0?Co:Ie),i.texParameteri(C,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,xe[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,xe[nt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ie||b.minFilter!==Oc&&b.minFilter!==fs||b.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ae(C,b){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));let nt=b.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let ct=$(b);if(ct!==C.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ct].usedTimes++;let ft=j[C.__cacheKey];ft!==void 0&&(j[C.__cacheKey].usedTimes--,ft.usedTimes===0&&z(b)),C.__cacheKey=ct,C.__webglTexture=j[ct].texture}return k}function X(C,b,k){return Math.floor(Math.floor(C/k)/b)}function et(C,b,k,nt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,nt,b.data);else{ct.sort((Ct,P)=>Ct.start-P.start);let ft=0;for(let Ct=1;Ct<ct.length;Ct++){let P=ct[ft],Z=ct[Ct],it=P.start+P.count,ot=X(Z.start,b.width,4),xt=X(P.start,b.width,4);Z.start<=it+1&&ot===xt&&X(Z.start+Z.count-1,b.width,4)===ot?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++ft,ct[ft]=Z)}ct.length=ft+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,P=ct.length;Ct<P;Ct++){let Z=ct[Ct],it=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),xt=it%b.width,yt=Math.floor(it/b.width),Ht=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Ht,st,k,nt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function rt(C,b,k){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let j=ae(C,b),ct=b.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+k);let ft=n.get(ct);if(ct.version!==ft.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=ce.getPrimaries(ce.workingColorSpace),Kt=b.colorSpace===Ei?null:ce.getPrimaries(b.colorSpace),Nt=b.colorSpace===Ei||st===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,s.maxTextureSize);K=kt(b,K);let ht=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),P=T(b.internalFormat,ht,Ct,b.normalized,b.colorSpace,b.isVideoTexture);Jt(nt,b);let Z,it=b.mipmaps,ot=b.isVideoTexture!==!0,xt=ft.__version===void 0||j===!0,yt=ct.dataReady,Ht=y(b,K);if(b.isDepthTexture)P=x(b.format===li,b.type),xt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ht,Ct,null));else if(b.isDataTexture)if(it.length>0){ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,P,it[0].width,it[0].height);for(let st=0,Kt=it.length;st<Kt;st++)Z=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,ht,Ct,Z.data);b.generateMipmaps=!1}else ot?(xt&&e.texStorage2D(i.TEXTURE_2D,Ht,P,K.width,K.height),yt&&et(b,K,ht,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ht,Ct,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,P,it[0].width,it[0].height,K.depth);for(let st=0,Kt=it.length;st<Kt;st++)if(Z=it[st],b.format!==An)if(ht!==null)if(ot){if(yt)if(b.layerUpdates.size>0){let Nt=eh(Z.width,Z.height,b.format,b.type);for(let Mt of b.layerUpdates){let Qt=Z.data.subarray(Mt*Nt/Z.data.BYTES_PER_ELEMENT,(Mt+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,Z.width,Z.height,1,ht,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,P,Z.width,Z.height,K.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,ht,Ct,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,P,Z.width,Z.height,K.depth,0,ht,Ct,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,P,it[0].width,it[0].height);for(let st=0,Kt=it.length;st<Kt;st++)Z=it[st],b.format!==An?ht!==null?ot?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ht,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,ht,Ct,Z.data)}else if(b.isDataArrayTexture)if(ot){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,P,K.width,K.height,K.depth),yt)if(b.layerUpdates.size>0){let st=eh(K.width,K.height,b.format,b.type);for(let Kt of b.layerUpdates){let Nt=K.data.subarray(Kt*st/K.data.BYTES_PER_ELEMENT,(Kt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,K.width,K.height,1,ht,Ct,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Ct,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ht,Ct,K.data);else if(b.isData3DTexture)ot?(xt&&e.texStorage3D(i.TEXTURE_3D,Ht,P,K.width,K.height,K.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Ct,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ht,Ct,K.data);else if(b.isFramebufferTexture){if(xt)if(ot)e.texStorage2D(i.TEXTURE_2D,Ht,P,K.width,K.height);else{let st=K.width,Kt=K.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,st,Kt,0,ht,Ct,null),st>>=1,Kt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),d.add(b),st.onpaint=Qt=>{let Ge=Qt.changedElements;for(let On of d)Ge.includes(On.image)&&(On.needsUpdate=!0)},st.requestPaint();return}let Kt;try{Kt=st.getElementImageDefaultSize(K)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;st.requestPaint();return}let Nt=Math.ceil(Kt.width),Mt=Math.ceil(Kt.height);if(Nt===0||Mt===0)return;(xt||C.__width!==Nt||C.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Nt,C.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&xt){let st=qt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ht,P,st.width,st.height)}for(let st=0,Kt=it.length;st<Kt;st++)Z=it[st],ot?yt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,Ct,Z):e.texImage2D(i.TEXTURE_2D,st,P,ht,Ct,Z);b.generateMipmaps=!1}else if(ot){if(xt){let st=qt(K);e.texStorage2D(i.TEXTURE_2D,Ht,P,st.width,st.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ct,K)}else e.texImage2D(i.TEXTURE_2D,0,P,ht,Ct,K);S(b)&&b.mipmapsAutoUpdate===!0&&M(nt),ft.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function At(C,b,k){if(b.image.length!==6)return;let nt=ae(C,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ct=n.get(j);if(j.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let ft=ce.getPrimaries(ce.workingColorSpace),J=b.colorSpace===Ei?null:ce.getPrimaries(b.colorSpace),K=b.colorSpace===Ei||ft===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,P=[];for(let Mt=0;Mt<6;Mt++)!ht&&!Ct?P[Mt]=v(b.image[Mt],!0,s.maxCubemapSize):P[Mt]=Ct?b.image[Mt].image:b.image[Mt],P[Mt]=kt(b,P[Mt]);let Z=P[0],it=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),xt=T(b.internalFormat,it,ot,b.normalized,b.colorSpace),yt=b.isVideoTexture!==!0,Ht=ct.__version===void 0||nt===!0,st=j.dataReady,Kt=y(b,Z);Jt(i.TEXTURE_CUBE_MAP,b);let Nt;if(b.isDepthTexture){if(xt=x(b.format===li,b.type),Ht)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,Z.width,Z.height,0,it,ot,null)}else if(ht){yt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,xt,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){Nt=P[Mt].mipmaps;for(let Qt=0;Qt<Nt.length;Qt++){let Ge=Nt[Qt];b.format!==An?it!==null?yt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,Ge.width,Ge.height,it,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,xt,Ge.width,Ge.height,0,Ge.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,Ge.width,Ge.height,it,ot,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,xt,Ge.width,Ge.height,0,it,ot,Ge.data)}}}else{if(Nt=b.mipmaps,yt&&Ht){Nt.length>0&&Kt++;let Mt=qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,P[Mt].width,P[Mt].height,it,ot,P[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,P[Mt].width,P[Mt].height,0,it,ot,P[Mt].data);for(let Qt=0;Qt<Nt.length;Qt++){let On=Nt[Qt].image[Mt].image;yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,On.width,On.height,it,ot,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,xt,On.width,On.height,0,it,ot,On.data)}}else{yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,ot,P[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,it,ot,P[Mt]);for(let Qt=0;Qt<Nt.length;Qt++){let Ge=Nt[Qt];yt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,it,ot,Ge.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,xt,it,ot,Ge.image[Mt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ut(C,b,k,nt,j,ct){let ft=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=T(k.internalFormat,ft,J,k.normalized,k.colorSpace),ht=n.get(b),Ct=n.get(k);if(Ct.__renderTarget=b,!ht.__hasExternalTextures){let P=Math.max(1,b.width>>ct),Z=Math.max(1,b.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,K,P,Z,b.depth,0,ft,J,null):e.texImage2D(j,ct,K,P,Z,0,ft,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,Ct.__webglTexture,0,ye(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,Ct.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(C,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let nt=b.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ct=x(b.stencilBuffer,j),ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),ct,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{let nt=b.textures;for(let j=0;j<nt.length;j++){let ct=nt[j],ft=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=T(ct.internalFormat,ft,J,ct.normalized,ct.colorSpace);lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),K,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,b,k){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let ct=nt?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),nt?dt(b.depthTexture,0):_t(b.depthTexture,0);let ft=j.__webglTexture,J=ye(b),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ht=b.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ft,0);else if(b.depthTexture.format===li)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(C){let b=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Ot(b.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],C,0):Ot(b.__webglFramebuffer,C,0);else if(k){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),Zt(b.__webglDepthbuffer[nt],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Zt(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(C,b,k){let nt=n.get(C);b!==void 0&&ut(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ee(C)}function de(C){let b=C.texture,k=n.get(C),nt=n.get(b);C.addEventListener("dispose",F),R(C);let j=C.textures,ct=C.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)for(let J=0,K=j.length;J<K;J++){let ht=n.get(j[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),Ct=r.convert(K.type),P=T(K.internalFormat,ht,Ct,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ut(k.__webglFramebuffer[J][K],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ut(k.__webglFramebuffer[J],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,K=j.length;J<K;J++){let ht=j[J],Ct=n.get(ht),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),Jt(P,ht),ut(k.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+J,P,0),S(ht)&&M(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),Jt(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ut(k.__webglFramebuffer[K],C,b,i.COLOR_ATTACHMENT0,J,K);else ut(k.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,J,0);S(b)?M(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ee(C)}function U(C){let b=C.textures;for(let k=0,nt=b.length;k<nt;k++){let j=b[k];if(S(j)&&j.mipmapsAutoUpdate===!0){let ct=E(C),ft=n.get(j).__webglTexture;e.bindTexture(ct,ft),M(ct),e.unbindTexture()}}}let ke=[];function ne(C){if(C.samples>0){if(lt(C)===!1){let b=C.textures,k=C.width,nt=C.height,j=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),J=b.length>1;if(J)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Ct=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,j,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ke.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Ct=n.get(b[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function lt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function kt(C,b){let k=C.colorSpace,nt=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==xr&&k!==Ei&&(ce.getTransfer(k)===me?(nt!==An||j!==mn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),b}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=at,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Ut,this.setTextureCube=dt,this.rebindTextures=oe,this.setupRenderTarget=de,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=lt,this.dispose=B}function nv(i,t){function e(n,s=Ei){let r,a=ce.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===An)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Jr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===Kr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Qr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new gh,m={},v=e.getContextAttributes(),S=null,M=null,E=[],T=[],x=new tt,y=null,R=null,A=new Qe;A.viewport=new be;let I=new Qe;I.viewport=new be;let F=[A,I],D=new Eo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=E[$];return _t===void 0&&(_t=new Bs,E[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=E[$];return _t===void 0&&(_t=new Bs,E[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=E[$];return _t===void 0&&(_t=new Bs,E[$]=_t),_t.getHandSpace()};function W($){let _t=T.indexOf($.inputSource);if(_t===-1)return;let wt=E[_t];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<E.length;$++){let _t=T[$];_t!==null&&(T[$]=null,E[$].disconnect(_t))}O=null,B=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,M=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?li:si,Ut=v.stencil?ps:$n);let Ft={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:An,type:mn,depthTexture:new bi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:An,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let _t=0;_t<$.removed.length;_t++){let wt=$.removed[_t],Ut=T.indexOf(wt);Ut>=0&&(T[Ut]=null,E[Ut].disconnect(wt))}for(let _t=0;_t<$.added.length;_t++){let wt=$.added[_t],Ut=T.indexOf(wt);if(Ut===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=T.length){T.push(wt),Ut=Ft;break}else if(T[Ft]===null){T[Ft]=wt,Ut=Ft;break}if(Ut===-1)break}let dt=E[Ut];dt&&dt.connect(wt)}}function H($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _t=$.near,wt=$.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=I.near=A.near=_t,D.far=I.far=A.far=wt,(O!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,B=D.far),D.layers.mask=$.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ut=$.parent,dt=D.cameras;H(D,Ut);for(let Ft=0;Ft<dt.length;Ft++)H(dt[Ft],Ut);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),Q($,D,Ut)};function Q($,_t,wt){wt===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function($){return m[$]};let at=null;function St($,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ut=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Ut=!0);for(let zt=0;zt<wt.length;zt++){let Jt=wt[zt],ae=null;if(f!==null)ae=f.getViewport(Jt);else{let et=d.getViewSubImage(u,Jt);ae=et.viewport,zt===0&&(t.setRenderTargetTextures(M,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(M))}let X=F[zt];X===void 0&&(X=new Qe,X.layers.enable(zt),X.viewport=new be,F[zt]=X),X.matrix.fromArray(Jt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Jt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ae.x,ae.y,ae.width,ae.height),zt===0&&(D.matrix.copy(X.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ut===!0&&D.cameras.push(X)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let zt=d.getDepthInformation(wt[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<wt.length;zt++){let Jt=wt[zt].camera;if(Jt){let ae=m[Jt];ae||(ae=new Rr,m[Jt]=ae);let X=d.getCameraImage(Jt);ae.sourceTexture=X}}}}for(let wt=0;wt<E.length;wt++){let Ut=T[wt],dt=E[wt];Ut!==null&&dt!==void 0&&dt.update(Ut,_t,c||a)}at&&at($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let Vt=new nf;Vt.setAnimationLoop(St),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},rv=new ge,ff=new $t;ff.set(-1,0,0,0,1,0,0,0,1);function av(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ff),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=S.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let S=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=M.length;T<x;T++){let y=M[T];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],T,R,E);else h(y,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,E){if(u(v,S,M,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let R=0;R<x.length;R++){let A=x[R],I=_(A,!0);d(A,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function u(v,S,M,E){let T=v.value,x=S+"_"+M;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let y=E[x],R=!1;for(let A=0;A<T.length;A++)f(T[A],y,A)===!0&&(R=!0);return R}return f(T,E,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let E=S[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,E=16;for(let x=0,y=S.length;x<y;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,I=R.length;A<I;A++){let F=R[A],D=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(S[x])||Array.isArray(F.value),B=M;for(let z=0,Y=D.length;z<Y;z++){let H=D[z],Q=_(H,O),at=M%E,St=at%Q.boundary,Vt=at+St;M+=St,Vt!==0&&E-Vt<Q.storage&&(M+=E-Vt),z===0&&(B=M),M+=Q.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((M-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function cv(){return ci===null&&(ci=new is(lv,16,16,Vi,Zn),ci.name="DFG_LUT",ci.minFilter=ln,ci.magFilter=ln,ci.wrapS=ii,ci.wrapT=ii,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var vl=class{constructor(t={}){let{canvas:e=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Fo,Uo,No]),m=new Set([mn,$n,Xs,ps,Po,Lo]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,F=null,D=null,O=null,B=null;this._outputColorSpace=Ke;let W=0,z=0,Y=null,H=-1,Q=null,at=new be,St=new be,Vt=null,$=new Yt(0),_t=0,wt=e.width,Ut=e.height,dt=1,Ft=null,xe=null,zt=new be(0,0,wt,Ut),Jt=new be(0,0,wt,Ut),ae=!1,X=new Oi,et=new so,rt=!1,At=!1,ut=new ge,Zt=new L,Ot=new be,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function de(){return Y===null?dt:1}let U=n;function ke(w,N){return e.getContext(w,N)}let ne,ye,lt,De,kt,qt,C,b,k,nt,j,ct,ft,J,K,ht,Ct,P,Z,it,ot,xt,yt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let N="webgl2";if(U=ke(N,w),U===null)throw ke(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(w){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+w.message),w}function Ht(){ne=new y_(U),ne.init(),ot=new nv(U,ne),ye=new c_(U,ne,t,ot),lt=new tv(U,ne),ye.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),De=new b_(U),kt=new kx,qt=new ev(U,ne,lt,kt,ye,ot,De),C=new v_(A),b=new Sm(U),xt=new o_(U,b),k=new M_(U,b,De,xt),nt=new w_(U,k,b,xt,De),P=new T_(U,ye,qt),K=new h_(kt),j=new zx(A,C,ne,ye,xt,K),ct=new av(A,kt),ft=new Vx,J=new $x(ne),Ct=new a_(A,C,lt,nt,g,l),ht=new jx(A,nt,ye),yt=new ov(U,De,ye,lt),Z=new l_(U,ne,De),it=new S_(U,ne,De),De.programs=j.programs,A.capabilities=ye,A.extensions=ne,A.properties=kt,A.renderLists=ft,A.shadowMap=ht,A.state=lt,A.info=De}_!==mn&&(R=new E_(_,e.width,e.height,o,s,r));let st=new _h(A,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(w){w===void 0||w===dt||(dt=w,this.setSize(wt,Ut,!1))},this.getSize=function(w){return w.set(wt,Ut)},this.setSize=function(w,N,q=!0){if(st.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Ut=N,e.width=Math.floor(w*dt),e.height=Math.floor(N*dt),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(wt*dt,Ut*dt).floor()},this.setDrawingBufferSize=function(w,N,q){wt=w,Ut=N,dt=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===mn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(at)},this.getViewport=function(w){return w.copy(zt)},this.setViewport=function(w,N,q,G){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,N,q,G),lt.viewport(at.copy(zt).multiplyScalar(de()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,N,q,G){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,N,q,G),lt.scissor(St.copy(Jt).multiplyScalar(de()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){lt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){Ft=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let V=!1;if(Y!==null){let pt=Y.texture.format;V=p.has(pt)}if(V){let pt=Y.texture.type,It=m.has(pt),mt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),Bt=mt.r,Xt=mt.g,le=mt.b;It?(v[0]=Bt,v[1]=Xt,v[2]=le,v[3]=Tt,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Bt,S[1]=Xt,S[2]=le,S[3]=Tt,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),R!==null&&R.dispose(),Ct.dispose(),ft.dispose(),J.dispose(),qt.dispose(),kt.dispose(),C.dispose(),nt.dispose(),k.dispose(),xt.dispose(),yt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",tu),st.removeEventListener("sessionend",eu),$i.stop()};function Kt(w){w.preventDefault(),Zc("WebGLRenderer: Context Lost."),I=!0}function Nt(){Zc("WebGLRenderer: Context Restored."),I=!1;let w=De.autoReset,N=ht.enabled,q=ht.autoUpdate,G=ht.needsUpdate,V=ht.type;Ht(),De.autoReset=w,ht.enabled=N,ht.autoUpdate=q,ht.needsUpdate=G,ht.type=V}function Mt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let N=w.target;N.removeEventListener("dispose",Qt),Ge(N)}function Ge(w){On(w),kt.remove(w)}function On(w){let N=kt.get(w).programs;N!==void 0&&(N.forEach(function(q){j.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,V,pt){N===null&&(N=ee);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=ap(w,N,q,G,V);lt.setMaterial(G,It);let Tt=q.index,Bt=1;if(G.wireframe===!0){if(Tt=k.getWireframeAttribute(q),Tt===void 0)return;Bt=2}let Xt=q.drawRange,le=q.attributes.position,Dt=Xt.start*Bt,ie=(Xt.start+Xt.count)*Bt;pt!==null&&(Dt=Math.max(Dt,pt.start*Bt),ie=Math.min(ie,(pt.start+pt.count)*Bt)),Tt!==null?(Dt=Math.max(Dt,0),ie=Math.min(ie,Tt.count)):le!=null&&(Dt=Math.max(Dt,0),ie=Math.min(ie,le.count));let Ne=ie-Dt;if(Ne<0||Ne===1/0)return;xt.setup(V,G,mt,q,Tt);let Se,Me=Z;if(Tt!==null&&(Se=b.get(Tt),Me=it,Me.setIndex(Se)),V.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*de()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(V.isLine){let en=G.linewidth;en===void 0&&(en=1),lt.setLineWidth(en*de()),V.isLineSegments?Me.setMode(U.LINES):V.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else V.isPoints?Me.setMode(U.POINTS):V.isSprite&&Me.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,Pt=V._multiDrawCounts,on=V._multiDrawCount,fe=Tt?b.get(Tt).bytesPerElement:1,Zi=kt.get(G).currentProgram.getUniforms();for(let nn=0;nn<on;nn++)Zi.setValue(U,"_gl_DrawID",nn),Me.render(en[nn]/fe,Pt[nn])}else if(V.isInstancedMesh)Me.renderInstances(Dt,Ne,V.count);else if(q.isInstancedBufferGeometry){let en=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,en);Me.renderInstances(Dt,Ne,Pt)}else Me.render(Dt,Ne)};function jh(w,N,q,G){F!==null&&w.isNodeMaterial&&F.setObject(G,w),rt===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,or(w,N,G),w.side=ai,w.needsUpdate=!0,or(w,N,G),w.side=He):or(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),F!==null&&F.renderStart(w,N,q),T=J.get(q),T.init(N),y.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),At=this.localClippingEnabled,rt=K.init(this.clippingPlanes,At),rt===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&ht.render(T.state.shadowsArray,q,N);let G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let It=0;It<pt.length;It++){let mt=pt[It];jh(mt,q,N,V),G.add(mt)}else jh(pt,q,N,V),G.add(pt)}),T=y.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(w,N,q=null){let G=this.compile(w,N,q);return new Promise(V=>{function pt(){if(G.forEach(function(It){let Tt=kt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(It)}),G.size===0){V(w);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Bl=null;function sp(w){Bl&&Bl(w)}function tu(){$i.stop()}function eu(){$i.start()}let $i=new nf;$i.setAnimationLoop(sp),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){Bl=w,st.setAnimationLoop(w),w===null?$i.stop():$i.start()},st.addEventListener("sessionstart",tu),st.addEventListener("sessionend",eu),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,N);let q=st.enabled===!0&&st.isPresenting===!0,G=R!==null&&(Y===null||q)&&R.begin(A,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,Y),T=J.get(w,y.length),T.init(N),T.state.textureUnits=qt.getTextureUnits(),y.push(T),ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?et.setFromArrayCamera(N):X.setFromProjectionMatrix(ut,Cn,N.reversedDepth),At=this.localClippingEnabled,rt=K.init(this.clippingPlanes,At),E=ft.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=A.xr.getDepthSensingMesh();It!==null&&zl(It,N,-1/0,A.sortObjects)}zl(w,N,0,A.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Ft,xe),oe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,oe&&Ct.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),rt===!0&&K.beginShadows();let V=T.state.shadowsArray;if(ht.render(V,w,N),rt===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let It=E.opaque,mt=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(mt.length>0)for(let Bt=0,Xt=Tt.length;Bt<Xt;Bt++){let le=Tt[Bt];iu(It,mt,w,le)}oe&&Ct.render(w);for(let Bt=0,Xt=Tt.length;Bt<Xt;Bt++){let le=Tt[Bt];nu(E,w,le,le.viewport)}}else mt.length>0&&iu(It,mt,w,N),oe&&Ct.render(w),nu(E,w,N)}Y!==null&&z===0&&(qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y)),G&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),xt.resetDefaultState(),H=-1,Q=null,y.pop(),y.length>0?(T=y[y.length-1],qt.setTextureUnits(T.state.textureUnits),rt===!0&&K.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function zl(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let It=N.isArrayCamera?et:X;if(!w.frustumCulled||w.intersectsFrustum(It)){G&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);let mt=nt.update(w),Tt=w.material;Tt.visible&&E.push(w,mt,Tt,q,Ot.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let It=N.isArrayCamera?et:X;if(!w.frustumCulled||w.intersectsFrustum(It)){let mt=nt.update(w),Tt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ot.copy(mt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Tt)){let Bt=mt.groups;for(let Xt=0,le=Bt.length;Xt<le;Xt++){let Dt=Bt[Xt],ie=Tt[Dt.materialIndex];ie&&ie.visible&&E.push(w,mt,ie,q,Ot.z,Dt,N)}}else Tt.visible&&E.push(w,mt,Tt,q,Ot.z,null,N)}}}let pt=w.children;for(let It=0,mt=pt.length;It<mt;It++)zl(pt[It],N,q,G)}function nu(w,N,q,G){let{opaque:V,transmissive:pt,transparent:It}=w;T.setupLightsView(q),rt===!0&&K.setGlobalState(A.clippingPlanes,q),G&&lt.viewport(at.copy(G)),V.length>0&&ua(V,N,q),pt.length>0&&ua(pt,N,q),It.length>0&&ua(It,N,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function iu(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Dt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Mn(1,1,{generateMipmaps:!0,type:Dt?Zn:mn,minFilter:fs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let pt=T.state.transmissionRenderTarget[G.id],It=G.viewport||at;pt.setSize(It.z*A.transmissionResolutionScale,It.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Bt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor($),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Ct.render(q);let Xt=A.toneMapping;A.toneMapping=oi;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),rt===!0&&K.setGlobalState(A.clippingPlanes,G),ua(w,q,G),qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ie=0,Ne=N.length;ie<Ne;ie++){let Se=N[ie],{object:Me,geometry:en,material:Pt,group:on}=Se;if(Pt.side===He&&Me.layers.test(G.layers)){let fe=Pt.side;Pt.side=Ye,Pt.needsUpdate=!0,su(Me,q,G,en,Pt,on),Pt.side=fe,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(qt.updateMultisampleRenderTarget(pt),qt.updateRenderTargetMipmap(pt))}A.setRenderTarget(mt,Tt,Bt),A.setClearColor($,_t),le!==void 0&&(G.viewport=le),A.toneMapping=Xt}function ua(w,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,pt=w.length;V<pt;V++){let It=w[V],{object:mt,geometry:Tt,group:Bt}=It,Xt=It.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),mt.layers.test(q.layers)&&su(mt,N,q,Tt,Xt,Bt)}}function su(w,N,q,G,V,pt){F!==null&&V.isNodeMaterial&&F.setObject(w,V),w.onBeforeRender(A,N,q,G,V,pt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,N,q,G,w,pt),V.transparent===!0&&V.side===He&&V.forceSinglePass===!1?(V.side=Ye,V.needsUpdate=!0,A.renderBufferDirect(q,N,G,V,w,pt),V.side=ai,V.needsUpdate=!0,A.renderBufferDirect(q,N,G,V,w,pt),V.side=He):A.renderBufferDirect(q,N,G,V,w,pt),w.onAfterRender(A,N,q,G,V,pt)}function ru(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function or(w,N,q){N.isScene!==!0&&(N=ee);let G=kt.get(w),V=T.state.lights,pt=T.state.shadowsArray,It=V.state.version,mt=j.getParameters(w,V.state,pt,N,q,T.state.lightProbeGridArray),Tt=j.getProgramCacheKey(mt),Bt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",Qt),Bt=new Map,G.programs=Bt,G.programVariants=new Map);let le=Bt.get(Tt);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===It)return ou(w,mt),le}else mt.uniforms=j.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,q,mt),w.onBeforeCompile(mt,A),le=j.acquireProgram(mt,Tt),Bt.set(Tt,le),G.uniforms=mt.uniforms;let Dt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=K.uniform),ou(w,mt),G.needsLights=lp(w),G.lightsStateVersion=It,G.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.sunLights.value=V.state.sun,Dt.sunLightShadows.value=V.state.sunShadow,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.sunShadowMatrix.value=V.state.sunShadowMatrix,Dt.sunShadowCascade.value=V.state.sunShadowCascade,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ru(T.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function rp(w,N,q,G,V){let pt=kt.get(w),It=pt.currentProgram.id+","+G+","+V,mt=pt.programVariants.get(It);return mt===void 0?(mt=or(w,N,q),pt.programVariants.set(It,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=V),mt}function au(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function ou(w,N){let q=kt.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function ap(w,N,q,G,V){N.isScene!==!0&&(N=ee),qt.resetTextureUnits();let pt=N.fog,It=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,mt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ce.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Bt=C.get(G.envMap||It,Tt),Xt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,Ne=!!q.morphAttributes.color,Se=oi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=A.toneMapping);let Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,en=Me!==void 0?Me.length:0,Pt=kt.get(G),on=T.state.lights;if(rt===!0&&(At===!0||w!==Q)){let we=w===Q&&G.id===H;K.setState(G,w,we)}let fe=!1,Zi=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==on.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Bt||G.fog===!0&&Pt.fog!==pt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==le||Pt.morphTargets!==Dt||Pt.morphNormals!==ie||Pt.morphColors!==Ne||Pt.morphTargetsCount!==en||Pt.numLightProbeGrids!==ru(T.state.lightProbeGridArray)?fe=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==Se)&&(Zi=!0):(fe=!0,Pt.__version=G.version);let nn=Pt.currentProgram;(fe===!0||Zi===!0)&&(nn=Zi===!0?rp(G,N,V,mt,Se):or(G,N,V),F&&G.isNodeMaterial&&F.onUpdateProgram(G,nn,Pt));let da=!1,Ii=!1,Ji=!1,he=nn.getUniforms(),Je=Pt.uniforms;if(lt.useProgram(nn.program)&&(da=!0,Ii=!0,Ji=!0),G.id!==H&&(H=G.id,Ii=!0),da||Q!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",w.projectionMatrix),he.setValue(U,"viewMatrix",w.matrixWorldInverse);let Xe=he.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,Zt.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Ii=!0,Ji=!0)}if(Pt.needsLights&&(on.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",on.state.sunShadowMap,qt),on.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,qt),on.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",on.state.spotShadowMap,qt),on.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",on.state.pointShadowMap,qt)),V.isSkinnedMesh){he.setOptional(U,V,"bindMatrix"),he.setOptional(U,V,"bindMatrixInverse");let we=V.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),he.setValue(U,"boneTexture",we.boneTexture,qt))}V.isBatchedMesh&&(he.setOptional(U,V,"batchingTexture"),he.setValue(U,"batchingTexture",V._matricesTexture,qt),he.setOptional(U,V,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",V._indirectTexture,qt),he.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",V._colorsTexture,qt));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&P.update(V,q,nn),(Ii||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,he.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=cv()),Ii){if(he.setValue(U,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&op(Je,Ji),pt&&G.fog===!0&&ct.refreshFogUniforms(Je,pt),ct.refreshMaterialUniforms(Je,G,dt,Ut,T.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let we=M,Xe=0;for(let ti of T.state.lightProbeGridArray)ti.texture!==null&&(we.textures[Xe]=ti.texture,we.min[Xe]=ti.boundingBox.min,we.max[Xe]=ti.boundingBox.max,we.resolution[Xe]=ti.resolution,we.intensity[Xe]=ti.intensity,Xe++);for(let ti in we)we[ti].length=Xe;Je.probesSH.value=we.textures,Je.probesMin.value=we.min,Je.probesMax.value=we.max,Je.probesResolution.value=we.resolution,Je.probesIntensity.value=we.intensity}Ys.upload(U,au(Pt),Je,qt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ys.upload(U,au(Pt),Je,qt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(U,"center",V.center),he.setValue(U,"modelViewMatrix",V.modelViewMatrix),he.setValue(U,"normalMatrix",V.normalMatrix),he.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let we=G.uniformsGroups;for(let Xe=0,ti=we.length;Xe<ti;Xe++){let cu=we[Xe];yt.update(cu,nn),yt.bind(cu,nn)}}return nn}function op(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function lp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,N,q){let G=kt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=N,kt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=kt.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){Y=w,W=N,z=q;let G=null,V=!1,pt=!1;if(w){let mt=kt.get(w);if(mt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),at.copy(w.viewport),St.copy(w.scissor),Vt=w.scissorTest,lt.viewport(at),lt.scissor(St),lt.setScissorTest(Vt),H=-1;return}else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(w);else if(mt.__hasExternalTextures)qt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(pt=!0);let Bt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?G=Bt[N][q]:G=Bt[N],V=!0):w.samples>0&&qt.useMultisampledRTT(w)===!1?G=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[q]:G=Bt,at.copy(w.viewport),St.copy(w.scissor),Vt=w.scissorTest}else at.copy(zt).multiplyScalar(dt).round(),St.copy(Jt).multiplyScalar(dt).round(),Vt=ae;if(q!==0&&(G=D),lt.bindFramebuffer(U.FRAMEBUFFER,G)&&lt.drawBuffers(w,G),lt.viewport(at),lt.scissor(St),lt.setScissorTest(Vt),V){let mt=kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(pt){let mt=N;for(let Tt=0;Tt<w.textures.length;Tt++){let Bt=kt.get(w.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,q,mt)}}else if(w!==null&&q!==0){let mt=kt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,q)}H=-1};function lu(w){let N=kt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=ye.textureFormatReadable(w.format),N.__typeReadable=ye.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,V,pt,It,mt=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let Xt=w.textures[mt],le=Xt.format,Dt=Xt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let ie=lu(Xt);if(ie.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-V&&U.readPixels(N,q,G,V,ot.convert(le),ot.convert(Dt),pt)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,V,pt,It,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-V){let Bt=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let Xt=w.textures[mt],le=Xt.format,Dt=Xt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let ie=lu(Xt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ne),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(N,q,G,V,ot.convert(le),ot.convert(Dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Bt);let Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wd(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ne),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ne),U.deleteSync(Se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let G=Math.pow(2,-q),V=Math.floor(w.image.width*G),pt=Math.floor(w.image.height*G),It=N!==null?N.x:0,mt=N!==null?N.y:0;qt.setTexture2D(w,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,It,mt,V,pt),lt.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,V=0,pt=0){let It,mt,Tt,Bt,Xt,le,Dt,ie,Ne,Se=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(q!==null)It=q.max.x-q.min.x,mt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,Xt=q.min.y,le=q.isBox3?q.min.z:0;else{let he=Math.pow(2,-V);It=Math.floor(w.width*he),mt=Math.floor(w.height*he),w.isDataArrayTexture?Tt=Se.depth:w.isData3DTexture?Tt=Math.floor(Se.depth*he):Tt=1,Bt=0,Xt=0,le=0}G!==null?(Dt=G.x,ie=G.y,Ne=G.z):(Dt=0,ie=0,Ne=0);let Me=ot.convert(N.format),en=ot.convert(N.type),Pt;N.isData3DTexture?(qt.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Pt=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let on=lt.getParameter(U.UNPACK_ROW_LENGTH),fe=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),Zi=lt.getParameter(U.UNPACK_SKIP_PIXELS),nn=lt.getParameter(U.UNPACK_SKIP_ROWS),da=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,le);let Ii=w.isDataArrayTexture||w.isData3DTexture,Ji=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let he=kt.get(w),Je=kt.get(N),Bn=kt.get(he.__renderTarget),we=kt.get(Je.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Xe=0;Xe<Tt;Xe++)Ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,V,le+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,pt,Ne+Xe)),U.blitFramebuffer(Bt,Xt,Bt+It,Xt+mt,Dt,ie,Dt+It,ie+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||kt.has(w)){let he=kt.get(w),Je=kt.get(N);lt.bindFramebuffer(U.READ_FRAMEBUFFER,O),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Bn=0;Bn<Tt;Bn++)Ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,V,le+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,V),Ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,pt,Ne+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,pt),V!==0?U.blitFramebuffer(Bt,Xt,Bt+It,Xt+mt,Dt,ie,Dt+It,ie+mt,U.COLOR_BUFFER_BIT,U.NEAREST):Ji?U.copyTexSubImage3D(Pt,pt,Dt,ie,Ne+Bn,Bt,Xt,It,mt):U.copyTexSubImage2D(Pt,pt,Dt,ie,Bt,Xt,It,mt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ji?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Pt,pt,Dt,ie,Ne,It,mt,Tt,Me,en,Se.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,pt,Dt,ie,Ne,Se.width,Se.height,Tt,Me,Se.data):U.texSubImage3D(Pt,pt,Dt,ie,Ne,It,mt,Tt,Me,en,Se):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,Dt,ie,It,mt,Me,en,Se.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,Dt,ie,Se.width,Se.height,Me,Se.data):U.texSubImage2D(U.TEXTURE_2D,pt,Dt,ie,It,mt,Me,en,Se);lt.pixelStorei(U.UNPACK_ROW_LENGTH,on),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Zi),lt.pixelStorei(U.UNPACK_SKIP_ROWS,nn),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,da),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),lt.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){W=0,z=0,Y=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var na=new L;function Nn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;na.copy(t),na[n]=0,na.normalize();let c=.5*a/(a+o),h=1-na.angleTo(i)/l;return Math.sign(na[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ue=class i extends qe{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new L,p=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Nn(_,c,"z","y",r,n),f[v+1]=1-Nn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Nn(_,c,"z","y",r,n),f[v+1]=1-Nn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Nn(_,c,"x","z",r,t),f[v+1]=Nn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Nn(_,c,"x","z",r,t),f[v+1]=1-Nn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Nn(_,c,"x","y",r,t),f[v+1]=1-Nn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Nn(_,c,"x","y",r,t),f[v+1]=1-Nn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var gt={r:.42,R:2.55,H:4.9,T:.9,ring:1.95,hole:.5,n:8,out:50*Math.PI/180,dome:{y:-1.05,r:1.5},cap:{y:-1,r:1.17},xL:-1.62,yA:-2.32,yB:-2.84,zEnd:3.86,yEnd:-3.1},gn=gt.ring*Math.sin(gt.out),We=gt.ring*Math.cos(gt.out),hv=27,Ks=.32,pf=.3,Sl=class{constructor(t){this.max=t,this.n=0,this.p=new Float64Array(t*3),this.q0=new Float64Array(t*3),this.v=new Float64Array(t*3),this.w=new Float64Array(t*3),this.q=new Float64Array(t*4),this.on=new Uint8Array(t),this.angle=0,this.spin=0,this.pairs=new Int32Array(t*40),this.np=0,this.c=[],this.hits=[],this.lam=new Float64Array(t*40)}add(t,e,n,s){let r=0;for(;r<this.n&&this.on[r];)r++;if(r>=this.max)return-1;r===this.n&&this.n++,this.p.set([t,e,n],r*3),this.v.fill(0,r*3,r*3+3);for(let c=0;c<3;c++)this.w[r*3+c]=(s()-.5)*9;let a=s()*6.283,o=Math.acos(2*s()-1),l=Math.sin(o/2);return this.q.set([l*Math.cos(a),l*Math.sin(a),0,Math.cos(o/2)],r*4),this.on[r]=1,r}step(t,e){let{r:n}=gt,s=this.p,r=this.n,a=this.eco?8:12,o=t/a,l=0;for(let f=0;f<r;f++)this.on[f]&&(l=Math.max(l,-this.v[f*3+1]));this.iter=l>5?this.eco?4:7:2;let c=0,h=2*n+.2+l*t*1.5,d=h*h;for(let f=0;f<r;f++)if(this.on[f])for(let g=f+1;g<r;g++){if(!this.on[g])continue;let _=s[g*3]-s[f*3];if(_>h||_<-h)continue;let p=s[g*3+1]-s[f*3+1];if(p>h||p<-h)continue;let m=s[g*3+2]-s[f*3+2];_*_+p*p+m*m<d&&c*2<this.pairs.length-2&&(this.pairs[c*2]=f,this.pairs[c*2+1]=g,c++)}this.np=c,this.hits.length=0;let u=(e-this.angle)/a;this.spin=u/o;for(let f=0;f<a;f++)this.angle+=u,this.sub(o,f);this.angle=e}sub(t){let{r:e}=gt,n=this.p,s=this.v,r=this.w,a=this.q0,o=this.n,l=this.pairs,c=this.lam,h=2*e;for(let g=0;g<o;g++){if(!this.on[g])continue;let _=g*3;s[_+1]-=hv*t;for(let p=0;p<3;p++)a[_+p]=n[_+p],n[_+p]+=s[_+p]*t}c.fill(0,0,this.np),this.c.length=0;let d=this.c,u=new Map;for(let g=0;g<this.iter;g++){for(let _=0;_<this.np;_++){let p=l[_*2]*3,m=l[_*2+1]*3,v=n[m]-n[p],S=n[m+1]-n[p+1],M=n[m+2]-n[p+2],E=v*v+S*S+M*M;if(E>=h*h||E<1e-9)continue;let T=Math.sqrt(E),x=(h-T)*.5/T;n[p]-=v*x,n[p+1]-=S*x,n[p+2]-=M*x,n[m]+=v*x,n[m+1]+=S*x,n[m+2]+=M*x,c[_]+=h-T}for(let _=0;_<o;_++)this.on[_]&&this.walls(_,d,u)}let f=this.pv||(this.pv=new Float64Array(this.max*3));f.set(s);for(let g=0;g<o;g++)if(this.on[g])for(let _=g*3;_<g*3+3;_++)s[_]=(n[_]-a[_])/t;for(let g=0;g<this.np;g++){if(c[g]<=0)continue;let _=l[g*2]*3,p=l[g*2+1]*3,m=n[p]-n[_],v=n[p+1]-n[_+1],S=n[p+2]-n[_+2],M=Math.hypot(m,v,S);m/=M,v/=M,S/=M;let E=r[_]+r[p],T=r[_+1]+r[p+1],x=r[_+2]+r[p+2],y=s[_]-s[p]+e*(T*S-x*v),R=s[_+1]-s[p+1]+e*(x*m-E*S),A=s[_+2]-s[p+2]+e*(E*v-T*m),I=y*m+R*v+A*S;y-=I*m,R-=I*v,A-=I*S;let F=Math.hypot(y,R,A);if(F>1e-6){let O=Math.min(F/7,Ks*c[g]*.5/t)/F;y*=O,R*=O,A*=O,s[_]-=y,s[_+1]-=R,s[_+2]-=A,s[p]+=y,s[p+1]+=R,s[p+2]+=A;let B=2.5/e,W=(v*A-S*R)*B,z=(S*y-m*A)*B,Y=(m*R-v*y)*B;r[_]-=W,r[_+1]-=z,r[_+2]-=Y,r[p]-=W,r[p+1]-=z,r[p+2]-=Y}let D=(f[_]-f[p])*m+(f[_+1]-f[p+1])*v+(f[_+2]-f[p+2])*S;if(D>1.6){let O=(s[_]-s[p])*m+(s[_+1]-s[p+1])*v+(s[_+2]-s[p+2])*S,B=(O+pf*D)*.5;s[_]-=B*m,s[_+1]-=B*v,s[_+2]-=B*S,s[p]+=B*m,s[p+1]+=B*v,s[p+2]+=B*S,D>3&&this.hits.length<12&&this.hits.push(D)}}for(let g of d){let _=g.i*3,{nx:p,ny:m,nz:v}=g,S=s[_]-g.vx+e*(r[_+2]*m-r[_+1]*v),M=s[_+1]+e*(r[_]*v-r[_+2]*p),E=s[_+2]-g.vz+e*(r[_+1]*p-r[_]*m),T=S*p+M*m+E*v;S-=T*p,M-=T*m,E-=T*v;let x=Math.hypot(S,M,E);if(x>1e-6){let R=Math.min(x/3.5,g.mu*g.l/t)/x;S*=R,M*=R,E*=R,s[_]-=S,s[_+1]-=M,s[_+2]-=E;let A=2.5/e;r[_]+=(m*E-v*M)*A,r[_+1]+=(v*S-p*E)*A,r[_+2]+=(p*M-m*S)*A}let y=-((f[_]-g.vx)*p+f[_+1]*m+(f[_+2]-g.vz)*v);if(y>1.6){let R=(s[_]-g.vx)*p+s[_+1]*m+(s[_+2]-g.vz)*v,A=pf*y-R;A>0&&(s[_]+=A*p,s[_+1]+=A*m,s[_+2]+=A*v),y>3&&this.hits.length<12&&this.hits.push(y)}}for(let g=0;g<o;g++){if(!this.on[g])continue;let _=g*3,p=this.on[g]===1,m=s[_]*s[_]+s[_+1]*s[_+1]+s[_+2]*s[_+2],v=1-t*(p&&m<.05?7:.12),S=1-t*(p?m<.05?9:1.2:.5);for(let Y=_;Y<_+3;Y++)s[Y]*=v,r[Y]*=S;let M=this.q,E=g*4,T=M[E],x=M[E+1],y=M[E+2],R=M[E+3],A=r[_]*t*.5,I=r[_+1]*t*.5,F=r[_+2]*t*.5,D=T+A*R+I*y-F*x,O=x+I*R+F*T-A*y,B=y+F*R+A*x-I*T,W=R-A*T-I*x-F*y,z=1/Math.hypot(D,O,B,W);M[E]=D*z,M[E+1]=O*z,M[E+2]=B*z,M[E+3]=W*z}}push(t,e,n,s,r,a,o,l,c,h,d){let u=t*3,f=this.p;f[u]+=e*r,f[u+1]+=n*r,f[u+2]+=s*r;let g=t*32+h,_=c.get(g);if(_)_.l+=r,_.nx=e,_.ny=n,_.nz=s;else{let p={i:t,nx:e,ny:n,nz:s,vx:a,vz:o,l:r,mu:d};c.set(g,p),l.push(p)}}walls(t,e,n){let s=this.p,r=t*3,{r:a,R:o,T:l,ring:c,hole:h,n:d}=gt,u=s[r],f=s[r+1],g=s[r+2],_=this.spin;if(this.on[t]===1){let S=Math.hypot(u,g);S>o-a&&this.push(t,-u/S,0,-g/S,S-(o-a),0,0,e,n,0,.15);{let M=s[r+1]-gt.dome.y,E=Math.hypot(s[r],M,s[r+2]),T=gt.dome.r+a;f>0&&E<T&&this.push(t,s[r]/E,M/E,s[r+2]/E,T-E,_*s[r+2],-_*s[r],e,n,1,Ks)}if(f>.05){let M=s[r]-gn,E=s[r+1]-gt.cap.y,T=s[r+2]-We,x=Math.hypot(M,E,T),y=gt.cap.r+a;x<y&&this.push(t,M/x,E/x,T/x,y-x,0,0,e,n,2,.1)}if(s[r+1]<a+.05){let M=s[r],E=s[r+2],T=Math.atan2(M,E)-this.angle-gt.out,x=Math.round(T/(2*Math.PI/d)),y=x*2*Math.PI/d+this.angle+gt.out,R=c*Math.sin(y),A=c*Math.cos(y),I=M-R,F=E-A,D=Math.hypot(I,F)||1e-6,O=h-D,B=s[r+1];if(O<=0)B<a&&this.push(t,0,1,0,a-B,_*E,-_*M,e,n,3,Ks);else if(B>0){let W=Math.hypot(O,B);W<a&&this.push(t,-I/D*O/W,B/W,-F/D*O/W,a-W,_*E,-_*M,e,n,3,Ks)}else B>-l-a&&O<a&&this.push(t,-I/D,0,-F/D,a-O,_*E,-_*M,e,n,4,.12);if(s[r+1]<-l+a){let W=s[r]-gn,z=s[r+2]-We,Y=Math.hypot(W,z)||1e-6,H=.56-Y,Q=s[r+1]+l;if(H<=0)this.push(t,0,1,0,a-Q,0,0,e,n,5,.1);else if(Q>0){let at=Math.hypot(H,Q);at<a&&this.push(t,-W/Y*H/at,Q/at,-z/Y*H/at,a-at,0,0,e,n,5,.1)}else H<a&&this.push(t,-W/Y,0,-z/Y,a-H,0,0,e,n,5,.1);Q<-a*.6&&(this.on[t]=2)}}return}let p=(gt.yA-gt.yB)/(gn-gt.xL),m=1/Math.hypot(1,p),v=s[r]<gt.xL+.5;if(!v&&s[r+2]<We+.3){let S=(s[r+1]-(gt.yB+(s[r]-gt.xL)*p))*m;S<a&&this.push(t,-p*m,m,0,a-S,0,0,e,n,6,Ks)}else{let S=(gt.yB-gt.yEnd)/(3.1-We),M=s[r+2]<3.1?gt.yB-(s[r+2]-We)*S:gt.yEnd,E=s[r+2]<3.1?1/Math.hypot(1,S):1,T=(s[r+1]-M)*E;T<a&&this.push(t,0,E,s[r+2]<3.1?S*E:0,a-T,0,0,e,n,7,Ks)}s[r]>gn+.12&&this.push(t,-1,0,0,s[r]-gn-.12,0,0,e,n,8,.05),s[r]<gt.xL&&this.push(t,1,0,0,gt.xL-s[r],0,0,e,n,9,.05),s[r+2]<We-.1&&this.push(t,0,0,1,We-.1-s[r+2],0,0,e,n,10,.05),!v&&s[r+2]>We+.1&&s[r+2]<We+.6&&this.push(t,0,0,-1,s[r+2]-We-.1,0,0,e,n,11,.05),s[r+2]>We+.45&&s[r]>gt.xL+.24&&this.push(t,-1,0,0,s[r]-gt.xL-.24,0,0,e,n,12,.05),s[r+2]>gt.zEnd&&this.push(t,0,0,-1,s[r+2]-gt.zEnd,0,0,e,n,13,.2)}ready(t=1){let e=gt.out-t*2*Math.PI/gt.n,n=gt.ring*Math.sin(e),s=gt.ring*Math.cos(e);for(let r=0;r<this.n;r++)if(this.on[r]===1&&this.p[r*3+1]<-.3&&Math.hypot(this.p[r*3]-n,this.p[r*3+2]-s)<.3)return r;return-1}check(){let t=0,e=0,n=this.p,{r:s,R:r}=gt;for(let a=0;a<this.n;a++)if(this.on[a]){this.on[a]===1&&(e=Math.max(e,Math.hypot(n[a*3],n[a*3+2])-(r-s),-gt.T+s-n[a*3+1]>0&&Math.hypot(n[a*3]-gn,n[a*3+2]-We)>.56?-gt.T+s-n[a*3+1]:0));for(let o=a+1;o<this.n;o++)this.on[o]&&(t=Math.max(t,2*s-Math.hypot(n[a*3]-n[o*3],n[a*3+1]-n[o*3+1],n[a*3+2]-n[o*3+2])))}return[t/s,e/s]}},Qs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function mf(i,t,e,n=6){let s=0,r=n;for(;s<t;){let o=e()*6.28;for(let l=0;l<5&&s<t;l++,s++){let c=o+l*6.283/5,h=1.05+e()*.75;i.add(h*Math.sin(c),r+e()*.2,h*Math.cos(c),e)}r+=1.12}}var gf={},Rt=(i,t={})=>{let e=i+JSON.stringify(t);return gf[e]||(gf[e]=new Yn({color:i,roughness:.32,clearcoat:.5,clearcoatRoughness:.2,...t}))},vt=(i,t,e=[0,0,0],n=[0,0,0],s)=>{let r=new _e(i,t);return r.position.set(...e),r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=r.receiveShadow=!0,r},_n=(i,t,e,n=.04)=>new Ue(i,t,e,3,Math.min(n,i/2.01,t/2.01,e/2.01)),Be=(i,t,e,n=40)=>new Pe(i,t,e,n),Kn=(i,t=32)=>new pn(i,t,t*.7|0),wl=(i,t,e=6.2832)=>new os(i,t,16,48,e),Un=(i,t=48)=>new Tn(i.map(e=>new tt(...e)),t),gs=(i,t,e=40)=>new zr(new ks(i.map(n=>new L(...n))),e,t,12),Ri=(i,t=40)=>new rs(i.map(e=>new tt(...e))).getPoints(t).map(e=>[Math.max(0,e.x),e.y]),_f=(i,t,e=.03)=>{let n=new wi(i,{depth:t-2*e,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:4,curveSegments:28});return n.translate(0,0,-(t-2*e)/2),n},Fe=Math.PI,xn="#ffffff",bl="#20222b",Jn="#ff3d22",tr="#ffc400",yh="#1747ff",Tl="#00a566",Mh="#ff86c0",js={metalness:.9,roughness:.22,clearcoat:0},uv=()=>{let i=new ue;i.add(vt(_n(1.5,.14,1.5,.06),Rt(Jn),[0,-.93,0]));let t=n=>.58-(n+.86)*.255,e=(n,s,r)=>i.add(vt(Be(t(s),t(n),s-n,56),Rt(r),[0,(n+s)/2,0]));return e(-.86,-.42,Jn),e(-.42,-.06,xn),e(-.06,.26,Jn),e(.26,.56,xn),e(.56,.92,Jn),i.add(vt(wl(.12,.035),Rt(Jn),[0,.92,0],[Fe/2,0,0])),i},dv=()=>{let i=new ue;return i.add(vt(Be(.42,.48,.12),Rt("#b9c0cc"),[0,-.98,0])),i.add(vt(Be(.08,.08,1.2),Rt("#b9c0cc",js),[0,-.5,0])),i.add(vt(_n(.86,1.3,.42,.1),Rt("#3a4150"),[0,.38,0])),[[Jn,.7,.06],[Tl,.08,1.4]].forEach(([t,e,n])=>{i.add(vt(Be(.25,.25,.06),Rt("#0f1116"),[0,e,.21],[Fe/2,0,0])),i.add(vt(Kn(.225),Rt(t,{emissive:t,emissiveIntensity:n*.45}),[0,e,.2],[0,0,0],[1,1,.45]));let s=new Pe(.29,.29,.34,40,1,!0,-Fe/2,Fe);i.add(vt(s,new Yn({color:"#3a4150",roughness:.4,side:He}),[0,e,.36],[Fe/2+.12,Fe,0]))}),i},fv=()=>{let i=new ue;return i.add(vt(Un([[0,-.86],[.62,-.86],[.7,-.8],[1.04,-.68],[1.06,-.63],[.7,-.72],[0,-.74]]),Rt(xn,{clearcoat:1,roughness:.15}))),i.add(vt(Un(Ri([[0,-.72],[.74,-.72],[.79,-.64],[.72,-.2],[.62,.24],[.54,.34],[.3,.37],[0,.37]],60)),Rt("#ffd257",{roughness:.38,clearcoat:.8}))),i.add(vt(Un(Ri([[0,.43],[.34,.43],[.56,.38],[.645,.27],[.655,.16],[.63,.14],[.6,.2],[.4,.3],[0,.3]],50).reverse()),Rt("#8a3208",{roughness:.12,clearcoat:1}))),[[.4,-.16],[1.7,-.05],[2.7,-.25],[4.1,-.02],[5.2,-.18]].forEach(([t,e])=>{let n=.685-(e+.05)*.23;i.add(vt(new ss(.075,.3-e*.6,6,14),Rt("#8a3208",{roughness:.12,clearcoat:1}),[Math.sin(t)*n,e+.13,Math.cos(t)*n],[.2*Math.cos(t),0,-.2*Math.sin(t)],[1,1,.6]))}),i.add(vt(Un(Ri([[0,.72],[.1,.68],[.2,.56],[.27,.46],[.24,.41],[0,.4]],30).reverse()),Rt("#fffaf0",{roughness:.5}))),i.add(vt(Kn(.17),Rt("#e3122a",{roughness:.1,clearcoat:1}),[0,.82,0])),i.add(vt(gs([[0,.96,0],[.05,1.12,0],[.18,1.25,0]],.02),Rt("#5e7a1e"))),i},pv=()=>{let i=new ue,t=new Yn({color:"#e9fff6",transparent:!0,opacity:.3,roughness:.03,clearcoat:1,side:He,depthWrite:!1});i.add(vt(Un(Ri([[0,-1],[.44,-1],[.46,-.95],[.2,-.9],[.1,-.78],[.16,-.68],[.36,-.54],[.45,-.2],[.53,.36]],60)),Rt("#d9fff0",{transparent:!0,opacity:.55,roughness:.05,clearcoat:1}))),i.add(vt(Un([...Ri([[0,-.62],[.2,-.6],[.34,-.48],[.42,-.2],[.485,.2]],40),[0,.2]]),Rt("#00c46a",{roughness:.12,clearcoat:1,emissive:"#00a050",emissiveIntensity:.35}))),[[.2,.2,.16,.5],[-.24,.17,.12,1.1],[0,.18,-.26,.2]].forEach(([r,a,o,l])=>i.add(vt(_n(.22,.22,.22,.05),Rt("#c8ffe4",{roughness:.08,clearcoat:1}),[r,a,o],[l,l*1.3,.3])));let e=new Br(.33,5),n=e.attributes.position;for(let r=0;r<n.count;r++){let a=new L().fromBufferAttribute(n,r),o=1+.035*Math.sin(a.x*23+a.y*9)*Math.sin(a.z*19+a.y*21);n.setXYZ(r,a.x*o,a.y*o,a.z*o)}e.computeVertexNormals(),i.add(vt(e,Rt("#fff3cf",{roughness:.65,clearcoat:0}),[-.08,.46,.02])),i.add(vt(Kn(.12),Rt("#e3122a",{roughness:.1,clearcoat:1}),[.16,.8,.14])),i.add(vt(gs([[.16,.9,.14],[.14,1.04,.1],[.05,1.16,.08]],.017),Rt("#5e7a1e"))),i.add(vt(Be(.05,.05,1.5,20),Rt(xn),[.3,.52,-.2],[.05,0,-.22])),[.15,.45,.75,1.05].forEach(r=>i.add(vt(Be(.053,.053,.12,20),Rt(Jn),[.3+.218*(r-.52),r,-.2+.05*(r-.52)],[.05,0,-.22])));let s=vt(Un(Ri([[.45,-.2],[.53,.36]],10)),t);return s.castShadow=!1,i.add(s),i.add(vt(wl(.53,.02),Rt("#e9fff6",{transparent:!0,opacity:.8}),[0,.36,0],[Fe/2,0,0])),i},mv=()=>{let i=new ue;i.add(vt(Un(Ri([[0,-.78],[.2,-.8],[.46,-.86],[.56,-.95],[.56,-1.02],[0,-1.02]],40)),Rt(yh))),i.add(vt(_n(.5,.05,.12),Rt(xn),[0,-.87,.42],[.35,0,0])),[-.16,0,.16].forEach((s,r)=>i.add(vt(Be(.05,.05,.05),Rt(r?xn:Jn),[s,-.83,.43],[.35,0,0]))),i.add(vt(Be(.07,.09,.5),Rt(xn),[0,-.6,-.1])),i.add(vt(new ss(.2,.3,10,28),Rt(yh),[0,.2,-.28],[Fe/2,0,0]));let t=new ue;t.position.set(0,.2,.12),i.add(t);let e=Rt("#eef2f7",{metalness:.5,roughness:.25});[.78,.55].forEach((s,r)=>[1,-1].forEach(a=>t.add(vt(wl(s,r?.013:.03),e,[0,0,a*(r?.17:.06)]))));for(let s=0;s<28;s++){let r=s*Fe/14,a=Math.sin(r),o=Math.cos(r);[1,-1].forEach(l=>t.add(vt(gs([[a*.13,o*.13,l*.21],[a*.5,o*.5,l*.18],[a*.78,o*.78,l*.06]],.0105,12),e)))}let n=new bn;n.moveTo(.04,.05),n.bezierCurveTo(.06,.5,.3,.72,.5,.48),n.bezierCurveTo(.62,.28,.3,.1,.05,-.02);for(let s=0;s<4;s++)t.add(vt(_f(n,.04,.012),Rt("#8fd3ff",{transparent:!0,opacity:.92}),[0,0,0],[0,.22,s*Fe/2]));return t.add(vt(Be(.14,.14,.44),Rt(xn),[0,0,0],[Fe/2,0,0])),t.add(vt(Be(.09,.09,.02),Rt(Jn),[0,0,.225],[Fe/2,0,0])),i},gv=()=>{let i=new ue;i.add(vt(_n(1.9,1.02,.5,.1),Rt("#d7dce4",{metalness:.35,roughness:.3}),[0,-.2,0])),i.add(vt(_n(1.74,.3,.04,.03),Rt(bl),[0,.1,.25])),[-.6,.6].forEach(t=>{i.add(vt(Be(.32,.32,.05,56),Rt(bl),[t,-.38,.25],[Fe/2,0,0])),i.add(vt(wl(.31,.03),Rt("#f4f6f9",js),[t,-.38,.275])),i.add(vt(Un([[0,.02],[.1,.03],[.27,.07],[.27,0]],40),Rt("#4a5160",{roughness:.6}),[t,-.38,.27],[Fe/2,0,0])),i.add(vt(Kn(.09),Rt(yh),[t,-.38,.29],[0,0,0],[1,1,.5]))}),i.add(vt(_n(.46,.34,.05,.03),Rt("#15171d"),[0,-.4,.25])),i.add(vt(_n(.36,.2,.03,.02),Rt(tr),[0,-.4,.27])),[-.08,.08].forEach(t=>i.add(vt(Be(.045,.045,.03,20),Rt(xn),[t,-.4,.285],[Fe/2,0,0]))),i.add(vt(_n(.98,.13,.02,.02),Rt("#fff7da"),[-.26,.12,.275])),i.add(vt(_n(.03,.15,.02,.01),Rt(Jn),[-.02,.12,.29])),[.42,.68].forEach(t=>i.add(vt(Be(.09,.1,.1,30),Rt("#f4f6f9",js),[t,.11,.3],[Fe/2,0,0])));for(let t=0;t<5;t++)i.add(vt(_n(.17,.09,.14,.03),Rt(t===4?Jn:bl),[-.7+t*.2,.34,.08]));return i.add(vt(gs([[-.86,.2,-.05],[-.86,.55,-.05],[-.72,.7,-.05],[0,.72,-.05],[.72,.7,-.05],[.86,.55,-.05],[.86,.2,-.05]],.05,80),Rt(bl))),i.add(vt(Be(.018,.025,1,12),Rt("#f4f6f9",js),[.88,.72,-.2],[0,0,-.42])),i.add(vt(Kn(.04),Rt("#f4f6f9",js),[1.08,1.18,-.2])),i},_v=()=>{let i=new ue;i.add(vt(Un([[0,-1],[.36,-1],[.4,-.97],[.5,-.5],[.58,-.5],[.6,-.46],[.6,-.32],[.57,-.29],[.5,-.3],[.48,-.4],[0,-.4]]),Rt("#f06a3a",{roughness:.6,clearcoat:.1}))),i.add(vt(Be(.48,.48,.04),Rt("#4b3527",{roughness:1,clearcoat:0}),[0,-.38,0]));let t=(r,a,o=10)=>{let l=new ss(r,a,18,80),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=c.getZ(h),f=Math.atan2(d,u),g=.9+.13*Math.pow(Math.abs(Math.cos(f*o/2)),.7);c.setX(h,d*g),c.setZ(h,u*g)}return l.computeVertexNormals(),l},e=Rt(Tl,{roughness:.42});i.add(vt(t(.33,.75),e,[0,.25,0])),i.add(vt(gs([[.25,.05,0],[.52,.03,0],[.64,.16,0],[.65,.4,0]],.13),e)),i.add(vt(Kn(.132),e,[.65,.4,0])),i.add(vt(gs([[-.25,.3,0],[-.46,.27,0],[-.57,.38,0],[-.58,.62,0]],.115),e)),i.add(vt(Kn(.117),e,[-.58,.62,0]));let n=new Ir(.012,.11,6),s=Rt("#fff8dc");for(let r=0;r<10;r++)for(let a=0;a<6;a++){let o=r*Fe/5,l=-.12+a*.16;i.add(vt(n,s,[Math.sin(o)*.37,l,Math.cos(o)*.37],[Math.cos(o)*Fe/2,0,-Math.sin(o)*Fe/2]))}for(let r=0;r<7;r++){let a=r*Fe*2/7;i.add(vt(Kn(.1),Rt(Mh),[Math.sin(a)*.13,.98,Math.cos(a)*.13],[Math.cos(a)*.6,0,-Math.sin(a)*.6],[.7,.45,.7]))}return i.add(vt(Kn(.07),Rt(tr),[0,1.02,0])),i},xv=()=>{let i=new ue,t=Rt(Tl),e=Rt("#e9edf2",js);i.add(vt(Un(Ri([[0,-.86],[.3,-.87],[.5,-.92],[.54,-1],[0,-1]],30)),t,[-.3,0,0]));let n=(l,c)=>{let h=new L(c[0]-l[0],c[1]-l[1],0),d=h.length();[-.05,.05].forEach(u=>i.add(vt(Be(.026,.026,d,14),e,[(l[0]+c[0])/2,(l[1]+c[1])/2,u],[0,0,-Math.atan2(h.x,h.y)])))},s=[-.3,-.84],r=[-.68,.02],a=[.12,.66];n(s,r),n(r,a),[s,r,a].forEach(l=>i.add(vt(Be(.085,.085,.2,28),t,[l[0],l[1],0],[Fe/2,0,0])));let o=new ue;return o.position.set(.2,.6,0),o.rotation.z=.62,i.add(o),o.add(vt(Un([...Ri([[.1,.2],[.16,.16],[.2,.02],[.32,-.16],[.52,-.38]],30),[.5,-.38],[.3,-.15],[.17,.02],[.1,.1]]),new Yn({color:Tl,roughness:.3,clearcoat:.6,side:He}))),o.add(vt(Be(.11,.11,.12),e,[0,.24,0])),o.add(vt(Kn(.17),Rt("#fff6c8",{emissive:"#ffd84a",emissiveIntensity:.9}),[0,-.2,0])),o.add(vt(Be(.47,.47,.01),Rt("#fff0a0",{emissive:"#ffe27a",emissiveIntensity:.6}),[0,-.33,0])),i},vv=()=>{let i=new ue,t=new bn;t.moveTo(-.62,.36),t.bezierCurveTo(-.95,.1,-1.12,-.35,-.86,-.72),t.bezierCurveTo(-.66,-.98,-.3,-.98,0,-.98),t.bezierCurveTo(.3,-.98,.66,-.98,.86,-.72),t.bezierCurveTo(1.12,-.35,.95,.1,.62,.36),t.closePath();let e=new wi(t,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.24,bevelSegments:14,curveSegments:40});e.translate(0,0,-.06),i.add(vt(e,Rt(Mh,{roughness:.5,sheen:1})));let n=Rt("#f4c24a",{metalness:.95,roughness:.18,clearcoat:0});return[-.06,.06].forEach(s=>i.add(vt(gs([[-.7,.1,s*2.4],[-.64,.38,s*1.6],[-.4,.44,s],[0,.45,s],[.4,.44,s],[.64,.38,s*1.6],[.7,.1,s*2.4]],.05,80),n))),[[-.1,.05],[.1,-.05]].forEach(([s,r])=>{i.add(vt(Be(.03,.04,.14,16),n,[s*.7,.53,r],[0,0,-s*3])),i.add(vt(Kn(.125),n,[s,.66,r]))}),[[-.46,-.2,xn],[.02,-.48,tr],[.46,-.16,xn],[-.36,-.68,tr],[.42,-.66,xn],[0,.05,tr]].forEach(([s,r,a])=>[1,-1].forEach(o=>i.add(vt(Be(.12,.12,.03,36),Rt(a,{roughness:.5}),[s,r,o*.295],[Fe/2,0,0])))),i},yv=()=>{let i=new ue,t=new bn;t.moveTo(-.3,.75),t.lineTo(.24,.75),t.bezierCurveTo(.24,.2,.24,-.1,.32,-.3),t.bezierCurveTo(.44,-.46,.72,-.42,.84,-.6),t.bezierCurveTo(.9,-.7,.9,-.8,.88,-.86),t.lineTo(-.36,-.86),t.bezierCurveTo(-.42,-.5,-.24,-.2,-.3,.75);let e=new bn;return e.moveTo(-.42,-.84),e.lineTo(.92,-.84),e.lineTo(.92,-.95),e.lineTo(.1,-.95),e.lineTo(.02,-1),e.lineTo(-.42,-1),e.closePath(),[[-.29,0,.1],[.29,-.16,-.12]].forEach(([n,s,r])=>{let a=new ue;a.position.set(s,0,n),a.rotation.y=r,i.add(a);let o=new wi(t,{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.13,bevelSegments:12,curveSegments:40});o.translate(0,0,-.08),a.add(vt(o,Rt(Mh,{roughness:.12,clearcoat:1}))),a.add(vt(_f(e,.46,.03),Rt(xn))),a.add(vt(_n(.6,.14,.45,.06),Rt(xn),[-.03,.72,0])),a.add(vt(_n(.46,.02,.3,.01),Rt("#7a1f4d"),[-.03,.795,0])),a.add(vt(_n(.1,.24,.06,.02),Rt(tr),[-.02,.5,.21]))}),i},un=[{id:"cone",name:"工事中のコーン",say:"机のまん中に置くと、そこは今日は通れません。",zone:0,make:uv,ry:.5,rx:.12},{id:"signal",name:"夜中の信号",say:"車は来ないけれど、青になるまで待つ。",zone:0,make:dv,ry:-.5,rx:.06},{id:"pudding",name:"固めのプリン",say:"さじを入れても、角がくずれない方。",zone:1,make:fv,ry:.2,rx:.32},{id:"soda",name:"飲む前のソーダ",say:"アイスが溶けるまでに、写真は1枚だけ。",zone:1,make:pv,ry:-.1,rx:.14},{id:"fan",name:"強だけの扇風機",say:"ボタンは3つ。どれを押しても強。",zone:2,make:mv,ry:-.42,rx:.02},{id:"radio",name:"父のラジカセ",say:"テープは入ったまま。取り出し方は父が知っている。",zone:2,make:gv,ry:-.36,rx:.12},{id:"cactus",name:"水やり禁止の鉢",say:"忘れるくらいで、ちょうどいい。",zone:3,make:_v,ry:.2,rx:.12},{id:"lamp",name:"残業のあかり",say:"首を下げると、少しだけ早く帰れる気がする。",zone:3,make:xv,ry:-.35,rx:-.14},{id:"purse",name:"小銭のがま口",say:"両替のあとは、だいたいこのくらいふくらむ。",zone:4,make:vv,ry:.35,rx:.05},{id:"boots",name:"雨待ちの長靴",say:"買った日から、ずっと晴れている。",zone:4,make:yv,ry:-.5,rx:.16}],vh={};function xf(i){if(vh[i])return vh[i];let t=un[i],e=t.make(),n=new Pn().setFromObject(e),s=n.getCenter(new L),r=n.getSize(new L);e.position.sub(s);let a=new ue;a.add(e),a.scale.setScalar(2/Math.max(r.y,Math.hypot(r.x,r.z)*.92));let o=new ue;return o.add(a),o.rotation.set(t.rx,t.ry,0,"XYZ"),vh[i]=o}var Ee=["#ff3d22","#ffc400","#1747ff","#00a566","#ff86c0"],pe=Math.PI,_s=12;function bh(i){let t=new Ui,e=(r,a,o,l,c=1)=>{let h=new _e(new fn(a,o),new Ln({color:new Yt(r).multiplyScalar(c),side:He}));h.position.set(...l),h.lookAt(0,0,0),t.add(h)};t.add(new _e(new pn(20,32,16),new Ln({color:"#c9d0d8",side:Ye}))),e("#fff",14,9,[-4,13,5],5.2),e("#fff",3.2,13,[-13,3,6],5),e("#fff",2.4,11,[13,2,4],3.4),e("#fff",16,3,[0,6,14],1.7),e("#59626e",3,14,[-9,0,12]),e("#59626e",3,14,[9,0,12]),e("#8d96a1",40,40,[0,-14,0]);let n=new $s(i),s=n.fromScene(t,.02).texture;return n.dispose(),s}function Th(i,t){let e=new vl({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});return e.setPixelRatio(t),e.toneMapping=Wr,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.type=hs,e}var ze=(i,t={})=>new Yn({color:i,roughness:.34,clearcoat:.6,clearcoatRoughness:.18,...t}),Te=(i,t,e,n=0,s=0,r=0,a=!0)=>{let o=new _e(t,e);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=!0,i.add(o),o},vf=(i,t,e,n=bn)=>{let s=new n,r=-i/2,a=-t/2;return s.moveTo(r+e,a),s.lineTo(r+i-e,a),s.absarc(r+i-e,a+e,e,-pe/2,0),s.lineTo(r+i,a+t-e),s.absarc(r+i-e,a+t-e,e,0,pe/2),s.lineTo(r+e,a+t),s.absarc(r+e,a+t-e,e,pe/2,pe),s.lineTo(r,a+e),s.absarc(r+e,a+e,e,pe,pe*1.5),s},Sh=(i,t,e=.05,n=28)=>{let s=new wi(i,{depth:t-2*e,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:4,curveSegments:n});return s.translate(0,0,e),s},Mv=i=>{let t=[];for(let e=0;e<=22;e++){let n=e/22*pe/2;t.push(new tt(Math.sin(n)*i,Math.cos(n)*i))}t.push(new tt(i*1.02,.045*i),new tt(i*1.02,0));for(let e=22;e>=0;e--){let n=e/22*pe/2;t.push(new tt(Math.sin(n)*i*.93,Math.cos(n)*i*.93))}return new Tn(t,56)},Al=class{constructor(t,{dpr:e,count:n,onHit:s,onOut:r,lite:a}){this.canvas=t,this.dpr=e,this.count=n,this.onHit=s,this.onOut=r,this.ren=Th(t,e),this.scene=new Ui,this.env=bh(this.ren),this.scene.environment=this.env,this.scene.environmentIntensity=.82,this.cam=new Qe(20,1,1,90),this.cam.position.set(0,3.6,30),this.cam.lookAt(0,-.07,0),this.rnd=Qs(20270320),this.world=new Sl(n+6),this.colors=new Uint8Array(n+6),this.turn=0,this.goal=0,this.done=0,this.t=0,this.acc=0,this.phase="fill",this.show=null,this.lights(a),this.body(),this.balls(),this.capsule(),this.reset()}lights(t){let e=this.sun=new cs("#fff",2.5);e.position.set(-3.6,14,9.5),e.castShadow=!0;let n=e.shadow.camera;n.left=-7,n.right=7,n.top=8,n.bottom=-7,n.near=2,n.far=34,e.shadow.mapSize.setScalar(t?1024:2048),e.shadow.radius=5,e.shadow.bias=-.0012,e.shadow.normalBias=.042,this.scene.add(e)}body(){let t=this.scene,e=ze(Ee[2],{roughness:.3}),n=ze("#f6f8fb"),s=ze("#ffffff",{roughness:.7,clearcoat:0,emissive:"#dfe8ff",emissiveIntensity:.45}),r=this.base=new ue;t.add(r);let a=6.3,o=-4.05,l=-.06,c=l-o,h=2.98,d=-2.95,u=vf(a,c,.42),f=vf(5.3,2.92,.3,Ti);u.holes.push(new Ti(f.getPoints(20).map(X=>new tt(X.x,X.y-.1)))),Te(r,Sh(u,.36,.06),e,0,o+c/2,h-.36),Te(r,new Ue(a,c,3,5,.42),e,0,o+c/2,-1.45),Te(r,new Ue(.42,c-.1,3.4,3,.1),e,-a/2+.25,o+c/2,1.2),Te(r,new Ue(.42,c-.1,3.4,3,.1),e,a/2-.25,o+c/2,1.2),Te(r,new Ue(a-.3,.3,3.2,3,.08),e,0,o+.2,1.2),Te(r,new fn(5.6,3.2),s,0,o+c/2,.07,!1);let g=new Tn([[2.58,-.5],[2.58,.06],[2.64,.12],[2.86,.12],[2.92,.06],[2.92,-.2],[2.98,-.5]].map(X=>new tt(...X)),96),_=Te(r,g,n,0,.02,0);_.castShadow=!1;let p=this.disc=new ue;t.add(p);let m=new bn;m.absarc(0,0,2.52,0,2*pe);for(let X=0;X<gt.n;X++){let et=gt.out+X*pe/4,rt=new Ti;rt.absarc(gt.ring*Math.sin(et),-gt.ring*Math.cos(et),gt.hole+.02,0,2*pe),m.holes.push(rt)}let v=Sh(m,gt.T-.02,.03,40);v.rotateX(pe/2),Te(p,v,ze(Ee[1]),0,0,0);let S=new _e(new pn(gt.dome.r,48,20,0,2*pe,0,.8),ze(Ee[1]));S.position.y=gt.dome.y,S.receiveShadow=!0,p.add(S),Te(p,new Pe(2.86,2.86,.16,96,1),ze(Ee[1]),0,-.93,0).castShadow=!1;let M=new qn(new Ue(.125,.17,.42,2,.03),ze(Ee[1]),64),E=new je;for(let X=0;X<64;X++){let et=(X+.5)*2*pe/64;E.position.set(2.66*Math.sin(et),-1.07,2.66*Math.cos(et)),E.rotation.set(0,et,0),E.updateMatrix(),M.setMatrixAt(X,E.matrix)}M.receiveShadow=!0,p.add(M);let T=Te(t,new pn(gt.cap.r,40,12,0,2*pe,0,Math.acos(1/gt.cap.r)-.02),ze(Ee[4]),gn,gt.cap.y,We),x=this.axle=new ue;x.position.set(0,-1.52,0),t.add(x);let y=ze("#dfe5ec",{metalness:.9,roughness:.25}),R=ze(Ee[0]),A=new bn;for(let X=0;X<8;X++){let et=pe/2-X*pe/4;[[-.3,.27],[-.17,.4],[.17,.4],[.3,.27]].forEach(([rt,At],ut)=>A[X+ut?"lineTo":"moveTo"](Math.cos(et-rt*.9)*At,Math.sin(et-rt*.9)*At))}Te(x,Sh(A,.42,.03,4),R,0,0,2.42);let I=Te(x,new Pe(.1,.1,3.4,24),y,0,0,1.8);I.rotation.x=pe/2;let F=this.handle=new ue;F.position.z=3.42,x.add(F),Te(F,new os(.98,.13,20,72),R);for(let X=0;X<3;X++){let et=Te(F,new Ue(.2,.95,.14,3,.06),R);et.position.set(Math.sin(X*2.094)*.48,Math.cos(X*2.094)*.48,0),et.rotation.z=-X*2.094}let D=Te(F,new Pe(.27,.27,.3,40),ze("#fff"),0,0,.02);D.rotation.x=pe/2;let O=Te(F,new Pe(.19,.22,.62,32),ze("#fff"),0,.98,.42);O.rotation.x=pe/2;let B=Te(F,new pn(.22,28,18),ze(Ee[1]),0,.98,.74),W=ze(Ee[3]),z=(gt.yA-gt.yB)/(gn-gt.xL),Y=gn-gt.xL+.95,H=Math.atan(z),Q=Te(t,new Ue(Y/Math.cos(H),.12,1.02,3,.04),W);Q.rotation.z=H,Q.position.set((gn+gt.xL)/2,(gt.yA+gt.yB)/2-.062/Math.cos(H),We),[-.56].forEach(X=>{let et=Te(t,new Ue(Y/Math.cos(H),.5,.07,3,.03),W);et.rotation.z=H,et.position.set((gn+gt.xL)/2,(gt.yA+gt.yB)/2+.14,We+X)});let at=Te(t,new Ue((Y-1.05)/Math.cos(H),.2,.07,3,.03),W);at.rotation.z=H,at.position.set((gn+gt.xL)/2+.52,(gt.yA+gt.yB)/2+.04+.52*z,We+.55);let St=Math.atan((gt.yB-gt.yEnd)/(3.1-We)),Vt=Te(t,new Ue(1.06,.1,1.62,3,.04),W);Vt.rotation.x=St,Vt.position.set(gt.xL+.08,(gt.yB+gt.yEnd)/2-.05,(We+2.7)/2),Vt.position.y+=.03;let $=new _e(new Pe(.55,.55,.5,40,1,!0),ze("#fff",{side:He}));$.position.set(gn,-1.2,We),$.receiveShadow=!0,t.add($);let _t=new Tn([[0,0],[.62,0],[.8,.09],[.86,.34],[.91,.34],[.86,.02],[.66,-.09],[0,-.09]].map(X=>new tt(...X)),60,-2.15,4.3);Te(t,_t,ze(Ee[4],{side:He}),gt.xL+.08,gt.yEnd-.005,3.52),Te(t,new Pe(.68,.64,.05,48),ze(Ee[4]),gt.xL+.08,gt.yEnd-.035,3.52),Te(t,new Pe(.12,.2,.9,24),ze(Ee[4]),gt.xL+.08,gt.yEnd-.5,3.4),[[-2.5,2.2],[2.5,2.2],[-2.5,-2.2],[2.5,-2.2]].forEach(([X,et])=>Te(t,new Pe(.3,.26,.24,32),ze("#20242f"),X,o-.1,et));let wt=new _e(new fn(60,40),new kr({opacity:.1,color:"#13205a"}));wt.rotation.x=-pe/2,wt.position.y=o-.22,wt.receiveShadow=!0,t.add(wt);let Ut=document.createElement("canvas");Ut.width=Ut.height=256;let dt=Ut.getContext("2d"),Ft=dt.createRadialGradient(128,128,20,128,128,127);Ft.addColorStop(0,"rgba(16,26,80,.55)"),Ft.addColorStop(.55,"rgba(16,26,80,.26)"),Ft.addColorStop(1,"rgba(16,26,80,0)"),dt.fillStyle=Ft,dt.fillRect(0,0,256,256);let xe=new _e(new fn(10.5,9),new Ln({map:new Si(Ut),transparent:!0,depthWrite:!1}));xe.rotation.x=-pe/2,xe.position.y=o-.21,t.add(xe);let zt=X=>new Dn({transparent:!0,depthWrite:!1,side:X,uniforms:{back:{value:X===Ye?1:0}},vertexShader:"varying vec3 n,v,w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);w=position;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 n,v,w;uniform float back;
        float bar(float x,float c,float s){return smoothstep(s,s*.72,abs(x-c));}
        void main(){vec3 N=normalize(n);float f=1.-abs(dot(N,v));float e=pow(f,3.2);float a=N.x*(back>.5?-1.:1.);
          float y=w.y/${(gt.H/2).toFixed(2)};float fade=smoothstep(-1.02,-.86,y)*smoothstep(1.01,.93,y);
          float hi=back>.5?bar(a,.55,.05)*.25:(bar(a,-.72,.085)*.62+bar(a,-.555,.018)*.42+bar(a,.8,.035)*.45)*fade;
          vec3 edge=mix(vec3(.60,.76,.86),vec3(.30,.50,.66),e);float ea=e*(back>.5?.35:.62)+.035;
          float al=max(ea,hi);gl_FragColor=vec4(mix(edge,vec3(1.),hi/(al+.001)*step(ea*.5,hi)),al);
          #include <colorspace_fragment>
        }`}),Jt=new Pe(gt.R+.1,gt.R+.1,gt.H,96,1,!0);this.glass=[Ye,ai].map((X,et)=>{let rt=new _e(Jt,zt(X));return rt.position.y=gt.H/2+.1,rt.renderOrder=et?6:1,t.add(rt),rt});let ae=new Tn([[2.5,0],[2.5,.2],[2.56,.27],[2.72,.27],[2.78,.2],[2.78,0],[2.72,-.05],[2.56,-.05],[2.5,0]].map(X=>new tt(...X)),96);Te(t,ae,e,0,gt.H+.05,0),this.decal()}decal(){let t=document.createElement("canvas");t.width=1400,t.height=262;let e=t.getContext("2d");this.decalCtx=e;let n=this.decalTex=new Si(t);n.colorSpace=Ke,n.anisotropy=8;let s=new _e(new fn(2.03,.38),new Ln({map:n,transparent:!0}));s.position.set(1.85,-3.79,2.995),this.scene.add(s)}setLogo(t){let e=new Image;e.onload=()=>{let n=this.decalCtx;n.clearRect(0,0,1400,262),n.drawImage(e,50,10,1300,1300*e.height/e.width),this.decalTex.needsUpdate=!0},e.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(t)}balls(){let t=this.world.max,e=[],n=gt.r*.985;for(let c=0;c<=13;c++){let h=c/13*(pe/2-.07);e.push(new tt(Math.sin(h)*n,Math.cos(h)*n))}e.push(new tt(n,.055*n),new tt(n,.012*n),new tt(n*.965,0));let s=e.slice(0,-1).reverse().map(c=>new tt(c.x,-c.y)),r=new Tn([...e,...s].reverse(),34);this.nbData=new Float32Array(t*_s*4),this.nbTex=new is(this.nbData,_s,t,An,hn);let a=this.bmat=new Yn({roughness:.2,clearcoat:1,clearcoatRoughness:.06});this.nbN={value:_s},a.onBeforeCompile=c=>{c.uniforms.nb={value:this.nbTex},c.uniforms.nbN=this.nbN,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute float aId;varying vec3 vL,vW;flat varying float vId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vId=aId;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D nb;uniform int nbN;varying vec3 vL,vW;flat varying float vId;vec3 pal(float i){return i<.5?vec3(1.,.047,.016):i<1.5?vec3(1.,.6,0.):i<2.5?vec3(.0086,.063,1.):i<3.5?vec3(0.,.376,.133):i<4.5?vec3(1.,.238,.527):vec3(1.,.5,0.);}`).replace("#include <color_fragment>",`#include <color_fragment>
float sd=smoothstep(-.004,.004,vL.y);float sm=1.-.35*smoothstep(.016,.004,abs(vL.y));diffuseColor.rgb=mix(mix(vec3(.94),diffuseColor.rgb,.13),diffuseColor.rgb,sd)*sm;`).replace("#include <aomap_fragment>",`
          vec3 wn=inverseTransformDirection(normal,viewMatrix);float oc=1.;vec3 bl=vec3(0.);
          for(int k=0;k<nbN;k++){vec4 b=texelFetch(nb,ivec2(k,int(vId+.5)),0);if(b.w<-.5)break;vec3 d=b.xyz-vW;float l=length(d);float nl=dot(wn,d)/l;float h=l/${(gt.r*.985).toFixed(4)};float o=pow(clamp(.5*(nl*h+1.)/(h*h),0.,1.),1.5);oc*=1.-o*.96;bl+=o*pal(b.w);}
          float fl=clamp(.5-.5*wn.y,0.,1.)*smoothstep(1.4,.2,vW.y)*.5;oc*=1.-fl;
          reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectDiffuse+=diffuseColor.rgb*bl*.1;reflectedLight.indirectSpecular*=mix(1.,oc,.75);
          #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect*=mix(1.,oc,.8);
          #endif
          float dk=smoothstep(.02,.62,oc);reflectedLight.directDiffuse*=dk;reflectedLight.directSpecular*=dk;`)};let o=this.im=new qn(r,a,t);o.instanceMatrix.setUsage(Yc),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let l=new Float32Array(t);for(let c=0;c<t;c++)l[c]=c;r.setAttribute("aId",new Mi(l,1)),o.setColorAt(0,new Yt),this.scene.add(o)}paint(t){let e,n=0;do e=this.rnd()*5|0;while(e===this.lastC&&n++<2);this.lastC=e,this.colors[t]=e,this.im.setColorAt(t,new Yt(e===1?"#ffd21f":Ee[e])),this.im.instanceColor.needsUpdate=!0}capsule(){let t=this.cap=new ue;this.scene.add(t),t.visible=!1;let e=Mv(1);this.capTop=new _e(e,ze("#fff",{side:He,roughness:.18,clearcoat:1})),this.capBot=new _e(e,ze("#f4f5f7",{side:He,roughness:.18,clearcoat:1})),this.capBot.rotation.x=pe,this.inner=new ue,t.add(this.capTop,this.capBot,this.inner),this.spot=new _e(new Cr(1,96),new Ln({color:"#fff",toneMapped:!1})),this.spot.visible=!1,this.scene.add(this.spot)}reset(){mf(this.world,this.count,this.rnd,7);for(let t=0;t<this.world.n;t++)this.world.v[t*3+1]=-11,this.paint(t)}fit(t,e,n){this.ren.setSize(t,e,!1);let s=10.5,r=Math.max(n.w,1),a=Math.max(n.h,1),o=Math.min(a/s,r/7.1),l=30.1,c=e/o;this.k=o,this.cam.fov=2*Math.atan(c/2/l)*180/pe,this.cam.aspect=t/e;let h=n.x+n.w/2,d=n.y+n.h/2;this.cam.setViewOffset(t,e,t/2-h,e/2-d,t,e),this.cam.updateProjectionMatrix(),this.w=t,this.h=e}setDpr(t){this.dpr=t,this.ren.setPixelRatio(t)}canTurn(){return this.phase==="idle"}begin(){if(this.phase!=="idle")return!1;let t=1;for(;t<5&&this.world.ready(t)<0;)t++;return this.need=t>4?1:t,this.goal=this.done+this.need,this.phase="turn",!0}push(t){if(this.phase==="idle"){if(t<=0)return;this.begin()}this.phase==="turn"&&(this.manual=1,t>0&&(this.turn=Math.min(this.goal,this.turn+t)))}auto(){this.begin()?(this.manual=0,this.from=this.turn,this.ta=0):this.phase==="turn"&&(this.manual=0,this.from=this.turn,this.ta=0)}tick(t){let e=this.world;if(this.t+=t,this.phase==="turn"&&!this.manual){this.ta+=t;let a=1.25*(this.goal-this.from),o=Math.min(1,this.ta/Math.max(a,.2));this.turn=this.from+(this.goal-this.from)*(o<.5?2*o*o:1-2*(1-o)*(1-o))}if(this.phase==="turn"&&this.manual){for(let a=0;a<e.n;a++)if(e.on[a]===2){this.auto();break}}this.acc=Math.min(this.acc+t,6.01/60);let n=e.angle,s=this.turn*pe/4,r=Math.floor(this.acc*60+.001);for(let a=1;a<=r;a++)e.step(1/60,n+(s-n)*a/r),this.acc-=1/60,e.hits.length&&this.onHit&&this.onHit(e.hits);if(this.acc=Math.max(0,this.acc),this.phase==="fill"&&this.t>2.6&&(this.phase="idle"),this.phase==="turn"&&this.turn>=this.goal-1e-4&&(this.phase="roll",this.done=this.goal,this.tr=0),this.phase==="turn"||this.phase==="roll"){this.tr+=t;for(let a=0;a<e.n;a++)if(e.on[a]===2&&e.p[a*3+2]>3.35&&Math.abs(e.v[a*3+2])<.6&&this.phase==="roll"){this.open(a);break}this.phase==="roll"&&this.tr>5&&(this.phase="idle")}this.sync(),this.show&&this.anim(t)}open(t){let e=this.world;this.phase="open";let n=this.colors[t],s=new L().fromArray(e.p,t*3),r=new dn().fromArray(e.q,t*4);e.on[t]=0;let a=this.onOut(n);for(;this.inner.children.length;)this.inner.remove(this.inner.children[0]);let o=xf(a);o.scale.setScalar(.8),this.inner.add(o),this.capTop.material.color.set(Ee[n]),this.capTop.position.set(0,0,0),this.capBot.position.set(0,0,0),this.capTop.rotation.set(0,0,0),this.capBot.rotation.set(pe,0,0),this.spot.material.color.set(Ee[(n+(n===1?4:1)+0)%5]),this.cap.visible=!0,this.show={t:0,p:s,q:r,c:n,pick:a,held:0},this.pickCol=n}spotColor(t){this.spot.material.color.set(t)}anim(t){let e=this.show,n=this.cap;e.t+=t;let s=e.t,r=g=>1-Math.pow(1-Math.min(1,Math.max(0,g)),3),a=g=>{g=Math.min(1,Math.max(0,g));let _=1.9;return 1+(_+1)*Math.pow(g-1,3)+_*Math.pow(g-1,2)},o=r(s/.55),l=new L(0,2.38,9);n.position.lerpVectors(e.p,l,o),n.position.y+=Math.sin(o*pe)*.7;let c=gt.r,d=c+(1.1-c)*o;n.quaternion.slerpQuaternions(e.q,new dn().setFromEuler(new Xn(.12,0,0)),o);let u=s>.72?a((s-.72)/.5):0,f=s>.55&&s<.72?Math.sin((s-.55)/.17*pe)*.09:0;if(n.scale.set(d*(1+f),d*(1-f),d*(1+f)),this.capTop.position.set(-.5*u,1.26*u,-.6*u),this.capTop.rotation.set(-.25*u,0,.62*u),this.capBot.position.set(.1*u,-1.05*u,-.3*u),this.capBot.rotation.x=pe+.12*u,this.inner.scale.setScalar(.72+.6*u),this.inner.rotation.y=-1.9*(1-r((s-.72)/1.3))+(s>2?Math.sin((s-2)*.9)*.35:0),this.inner.position.y=.12*u,this.spot.visible=s>.6,this.spot.position.set(0,2.42,6.4),this.spot.scale.setScalar(Math.max(.001,2.32*a((s-.6)/.45))),this.spot.lookAt(this.cam.position),e.close){e.ct+=t;let g=Math.min(1,e.ct/.42),_=1-r(g);if(n.scale.multiplyScalar(Math.max(.001,_)),this.spot.scale.multiplyScalar(Math.max(.001,_)),g>=1){n.visible=this.spot.visible=!1,this.show=null,this.phase="idle";let p=this.world.add((this.rnd()-.5)*1.2,8,(this.rnd()-.5)*1.2,this.rnd);p>=0&&(this.world.v[p*3+1]=-8,this.paint(p))}}}close(){return this.show&&!this.show.close&&this.show.t>.9?(this.show.close=!0,this.show.ct=0,!0):!1}sync(){let t=this.world,e=this._o||(this._o=new ge),n=new L,s=new dn,r=new L(1,1,1),a=new L(0,0,0),o=this.nbData,l=t.n;this.im.count=l;for(let d=0;d<l;d++)n.fromArray(t.p,d*3),s.fromArray(t.q,d*4),this.im.setMatrixAt(d,e.compose(n,s,t.on[d]?r:a));this.im.instanceMatrix.needsUpdate=!0;let c=this._c||(this._c=new Uint8Array(t.max));c.fill(0);let h=(d,u)=>{if(c[d]>=_s)return;let f=(d*_s+c[d]++)*4;o[f]=t.p[u*3],o[f+1]=t.p[u*3+1],o[f+2]=t.p[u*3+2],o[f+3]=this.colors[u]};for(let d=0;d<t.np;d++){let u=t.pairs[d*2],f=t.pairs[d*2+1],g=t.p[u*3]-t.p[f*3],_=t.p[u*3+1]-t.p[f*3+1],p=t.p[u*3+2]-t.p[f*3+2];g*g+_*_+p*p<1.2&&(h(u,f),h(f,u))}for(let d=0;d<l;d++)c[d]<_s&&(o[(d*_s+c[d])*4+3]=-1);this.nbTex.needsUpdate=!0,this.disc.rotation.y=t.angle,this.axle.rotation.z=-this.turn*2*pe}draw(){this.ren.render(this.scene,this.cam)}handleAt(){let t=new L(0,-1.52,3.42).project(this.cam);return{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h,r:1.25*this.k*1.12}}};var Hi=[{name:"まちの物",col:"#ff3d22",faces:336,say:"看板、標識、工事の道具。机に置くと、そこが道になります。",list:[["ミニ道路標識 24分の1",400,12,60],["工事現場の3点",300,6,54],["商店街のアーケード",500,5,40],["自動販売機 夜の色",500,6,42]]},{name:"たべもの",col:"#ffc400",faces:312,say:"喫茶店の定食から、駅の売店の棚まで。においはしません。",list:[["純喫茶の銀の皿",400,8,56],["立ち食いそばの丼",300,6,60],["折り詰め弁当",500,5,40],["冷凍みかん",200,4,72]]},{name:"機械と道具",col:"#1747ff",faces:384,say:"つまみは回り、ふたは開きます。動く所が一番多い売り場です。",list:[["首が回る扇風機",500,4,40],["押せる電卓",400,5,50],["測れるノギス",300,6,60],["レコード盤の乗る卓",1e3,4,24]]},{name:"部屋と植物",col:"#00a566",faces:240,say:"本棚のすき間に置ける大きさの、椅子とあかりと鉢植え。",list:[["名作でない椅子",400,8,56],["点くデスクライト",500,5,40],["多肉の寄せ植え",300,9,54],["脚立と踏み台",300,6,60]]},{name:"身につける物",col:"#ff86c0",faces:240,say:"指輪、ポーチ、かばんの金具。大人の手に合う大きさです。",list:[["小銭の入るがま口",500,5,40],["切符の形のタグ",300,10,60],["ねじの指輪",400,6,48],["給食袋のポーチ",500,6,42]]}],wh=[["200円",168],["300円",504],["400円",420],["500円",336],["1,000円以上",84]],Ah=[["100円玉で回す台",1134],["カードやスマホで回す台",378]],Eh=1512,ia=[["3月20日（土）","開店の日"],["3月21日（日）","春分の日"],["3月22日（月）","休日"]],er=["10:00","11:30","13:00","14:30","16:00","17:30"];var yf=[[10.8,-8.4,28,1],[0,-8.4,26,-1],[-11.2,-8.4,32,-1],[-12.2,3,20,1],[12.2,3,20,-1]],Oe=(i,t,e,n,s,r)=>{let a=new _e(t,e);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a},Qn=(i,t={})=>new ls({color:i,roughness:.55,...t}),El=class{constructor(t,e){this.ren=Th(t,e),this.ren.toneMappingExposure=1.05;let n=this.scene=new Ui;n.environment=bh(this.ren),n.environmentIntensity=.75,this.cam=new Qe(20,1,.3,160);let s=new cs("#fff",1.9);s.position.set(-14,30,16),s.castShadow=!0;let r=s.shadow.camera;r.left=-24,r.right=24,r.top=22,r.bottom=-22,r.far=80,s.shadow.mapSize.setScalar(2048),s.shadow.normalBias=.05,s.shadow.radius=3,n.add(s),this.sun=s,this.build(),this.ren.shadowMap.autoUpdate=!1,this.ren.shadowMap.needsUpdate=!0,this.k=0,this.from=this.to=this.over(),this.sel=-1}build(){let t=this.scene,e=Qs(5),n=Qn("#ffffff"),s=Qn("#1b1e2a");Oe(t,new Ue(35.6,.5,28.6,3,.2),Qn("#f3f6fb"),0,-.26,0).castShadow=!1,Oe(t,new qe(35.6,2.6,.24),n,0,1.3,-14.2),Oe(t,new qe(.24,2.6,28.6),n,-17.7,1.3,0),[[-11.4,12.6],[11.4,12.6]].forEach(([y,R])=>Oe(t,new qe(R,.9,.2),n,y,.45,14.2));let r=new qn(new qe(.292,1.62,.4),n,504),a=new qn(new fn(.272,.47),null,1512),o=new qn(new Pe(.045,.05,.05,12).rotateX(Math.PI/2),n,1512),l=new je,c=new Float32Array(1512),h=0,d=0;yf.forEach(([y,R,A],I)=>{let F=A*.3,D=Qn(Hi[I].col,{roughness:.8}),O=Oe(t,new Ue(F+1.7,.04,5.9,2,.02),D,y,.01,R);O.castShadow=!1,[-1.6,1.6].forEach(Y=>{Oe(t,new qe(F+.06,.16,.86),D,y,.08,R+Y),Oe(t,new qe(F+.06,.12,.86),D,y,1.84,R+Y),[-1,1].forEach(H=>{for(let Q=0;Q<A;Q++){let at=y+(Q-(A-1)/2)*.3;l.position.set(at,.97,R+Y+H*.2),l.rotation.y=0,l.updateMatrix(),r.setMatrixAt(h++,l.matrix);for(let St=0;St<3;St++)l.rotation.y=H>0?0:Math.PI,l.position.set(at,.44+St*.53,R+Y+H*.403),l.updateMatrix(),a.setMatrixAt(d,l.matrix),l.position.y-=.115,l.position.z+=H*.02,l.updateMatrix(),o.setMatrixAt(d,l.matrix),o.setColorAt(d,new Yt(I===2?"#ffffff":"#1747ff")),c[d++]=I*8+(e()*8|0)}})});let B=new ue;B.position.set(y,3.15,R),t.add(B);let W=Oe(B,new Pe(.78,.78,.12,56),D,0,0,0);W.rotation.x=Math.PI/2;let z=Oe(B,new Pe(.02,.02,1.3,8),s,0,1.35,0);z.castShadow=!1,W.castShadow=!1,this.signs=this.signs||[],this.signs.push(B)});let u=128,f=220,g=document.createElement("canvas");g.width=u*8,g.height=f*5;let _=g.getContext("2d"),p=Ee;for(let y=0;y<5;y++)for(let R=0;R<8;R++){let A=R*u,I=y*f,F=p[(y+1+R%4)%5],D=p[(y+R)%5];_.fillStyle="#fff",_.fillRect(A,I,u,f),_.fillStyle=R%3?F:D,_.fillRect(A+5,I+5,u-10,70),_.fillStyle="#fff";let O=(R+y*3)%6;_.beginPath(),O===0?_.arc(A+44,I+40,22,0,7):O===1?_.roundRect(A+22,I+20,44,40,8):O===2?(_.moveTo(A+44,I+16),_.lineTo(A+68,I+62),_.lineTo(A+20,I+62)):O===3?(_.arc(A+44,I+44,24,Math.PI,0),_.rect(A+20,I+44,48,14)):O===4?(_.roundRect(A+34,I+16,20,48,10),_.roundRect(A+20,I+30,48,20,10)):(_.arc(A+34,I+32,12,0,7),_.arc(A+56,I+32,12,0,7),_.arc(A+45,I+50,12,0,7)),_.fill(),_.fillStyle="#12131a",_.font="900 25px sans-serif",_.fillText([200,300,300,400,400,500,500,300][R],A+77,I+66),_.save(),_.beginPath(),_.roundRect(A+9,I+82,u-18,62,7),_.clip(),_.fillStyle="#9fb4cf",_.fillRect(A,I+80,u,70);for(let B=0;B<17;B++){let W=A+14+B%6*20+(B/6|0)%2*10,z=I+136-(B/6|0)*17,Y=e()*6;_.fillStyle="#fff",_.beginPath(),_.arc(W,z,10.5,0,7),_.fill(),_.fillStyle=p[e()*5|0],_.beginPath(),_.arc(W,z,10.5,Y,Y+Math.PI),_.fill(),_.strokeStyle="rgba(20,30,70,.45)",_.lineWidth=1.6,_.beginPath(),_.arc(W,z,10.5,0,7),_.stroke()}_.restore(),_.fillStyle="#e8ecf3",_.fillRect(A+5,I+150,u-10,64),_.fillStyle="#1b1e2a",_.beginPath(),_.roundRect(A+14,I+178,30,28,6),_.fill(),_.fillRect(A+92,I+164,5,20)}let m=new Si(g);m.colorSpace=Ke,m.anisotropy=8;let v=new ls({map:m,roughness:.3});v.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute float cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x+mod(cell,8.))/8.,(uv.y+4.-floor(cell/8.))/5.);`)},a.material=v,a.geometry.setAttribute("cell",new Mi(c,1)),[r,a,o].forEach(y=>{y.castShadow=y===r,y.receiveShadow=!0,y.frustumCulled=!1,t.add(y)});let S=new ue;S.position.set(0,0,1.6),t.add(S),Oe(S,new Ue(7,.05,3.2,2,.02),Qn("#dfe6f2"),0,.02,0).castShadow=!1;for(let y=0;y<4;y++)Oe(S,new qe(5.4,.06,.9),n,0,.3+y*.42,0);[-2.7,-.9,.9,2.7].forEach(y=>Oe(S,new qe(.06,1.7,.9),n,y,.85,0));let M=new qn(new pn(.11,16,12),Qn("#fff",{roughness:.25}),132),E=0;for(let y=0;y<3;y++)for(let R=0;R<2;R++)for(let A=0;A<22;A++)l.rotation.set(0,0,0),l.position.set(-2.52+A*.24,.45+y*.42,R?.3:-.3),l.updateMatrix(),M.setMatrixAt(E,l.matrix),M.setColorAt(E++,new Yt(Ee[e()*5|0]));M.castShadow=!0,t.add(M),M.position.set(0,0,1.6);for(let y=0;y<8;y++){let R=-8.6+y*.75;Oe(t,new Ue(.6,1.5,.55,3,.05),s,R,.75,9.4),Oe(t,new qe(.42,.3,.02),Qn("#ffc400",{emissive:"#ffc400",emissiveIntensity:.4}),R,1.15,9.69),Oe(t,new qe(.34,.12,.05),n,R,.7,9.69)}[[5.4,8.8],[8.4,9.6],[6.6,11.6]].forEach(([y,R])=>{Oe(t,new Pe(.85,.85,.07,48),n,y,.95,R),Oe(t,new Pe(.09,.3,.92,24),s,y,.46,R),[0,2,4].forEach(A=>Oe(t,new pn(.1,16,12),Qn(Ee[(A+y*5|0)%5]),y+Math.sin(A)*.45,1.08,R+Math.cos(A)*.45))}),Oe(t,new Ue(3.6,1.05,.8,3,.1),Qn("#ff3d22"),12.6,.53,10.4),Oe(t,new Ue(3.7,.07,.9,2,.03),n,12.6,1.09,10.4);let T=new Tn([[0,-.65],[.13,-.65],[.15,-.6],[.17,.1],[.2,.42],[.17,.58],[.07,.68],[0,.69]].map(y=>new tt(...y)),24),x=new pn(.125,20,16);[[8.6,-7.7,0],[10.4,-9.2,1],[2.2,-9.2,2],[.9,-7.7,3],[-8.6,-9.2,4],[-10.4,-7.7,0],[-13.4,2.2,1],[-14.4,3.8,2],[13.6,2.2,3],[14.6,3.8,1],[-1.2,3.2,4],[1.8,3,0],[-6.4,10.5,2],[5.6,10,1],[7.6,10.8,3],[.8,11.5,4],[-.6,12.4,2],[12.4,11.6,1],[-4.9,-3.6,3],[5.2,-3.9,0]].forEach(([y,R,A])=>{let I=Qn(A===4?"#ffffff":["#1b1e2a","#ff3d22","#1747ff","#ffc400"][A]);Oe(t,T,I,y,.66,R),Oe(t,x,Qn("#f3c7a6"),y,1.5,R)})}labels(t){this.signs.forEach((e,n)=>{let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.fillStyle=n===2||n===3?"#fff":"#12131a",r.font=`900 150px ${t}`,r.textAlign="center",r.textBaseline="middle",r.fillText(n+1,128,138);let a=new Si(s);a.colorSpace=Ke,[0,Math.PI].forEach(o=>{let l=new _e(new fn(1.3,1.3),new Ln({map:a,transparent:!0,toneMapped:!1}));l.rotation.y=o,l.position.z=o?-.07:.07,e.add(l)})})}over(){let t=this.w||1,e=this.h||1,n=t/e,s=n<1.15,r=s?112:88,a=new L(s?.42:.5,.92,1).normalize(),o=s?45/n:Math.max(33,50/n);return{p:a.multiplyScalar(r).add(new L(0,0,.5)),t:new L(s?0:.2,0,.6),f:2*Math.atan(o/2/r)*180/Math.PI}}zone(t){let[e,n,s,r]=yf[t],a=s*.3,o=this.w/this.h<1.15;return{p:new L(e+r*(a/2+1.5),1.72,n+.42),t:new L(e-r*a*.1,1.18,n-.24),f:o?66:50}}size(t,e){this.w=t,this.h=e,this.ren.setSize(t,e,!1),this.cam.aspect=t/e,(this.k>=1||!this.k)&&(this.to=this.sel<0?this.over():this.zone(this.sel),this.from=this.to,this.k=1),this.draw()}go(t,e){this.from=this.now(),this.sel=t,this.to=t<0?this.over():this.zone(t),this.k=e?1:0}now(){let t=this.k<.5?4*this.k**3:1-(-2*this.k+2)**3/2,e=this.from,n=this.to;if(this.k>=1)return n;let s=e.p.distanceTo(e.t),r=n.p.distanceTo(n.t),a=e.t.clone().lerp(n.t,Math.min(1,t*1.25)),o=e.p.clone().sub(e.t).normalize(),l=n.p.clone().sub(n.t).normalize(),c=Math.tan(e.f*Math.PI/360)*s,h=Math.tan(n.f*Math.PI/360)*r,d=Math.exp(Math.log(s)+(Math.log(r)-Math.log(s))*t),u=Math.exp(Math.log(c)+(Math.log(h)-Math.log(c))*t);return{t:a,p:o.lerp(l,t).normalize().multiplyScalar(d).add(a),f:2*Math.atan(u/d)*180/Math.PI}}tick(t){return this.k>=1?!1:(this.k=Math.min(1,this.k+t/1.5),!0)}draw(){let t=this.now();this.cam.position.copy(t.p),this.cam.fov=t.f,this.cam.near=Math.max(.2,t.p.distanceTo(t.t)*.02),this.cam.updateProjectionMatrix(),this.cam.lookAt(t.t),this.ren.render(this.scene,this.cam)}at(t){let e=this.signs[t].position.clone();return e.y+=.9,e.project(this.cam),[(e.x+1)/2*this.w,(1-e.y)/2*this.h]}};function sa({ink:i="#12131a",a:t=["#ff3d22","#ffc400","#1747ff","#00a566","#ff86c0"],half:e="#fff",small:n=!1}={}){let s=`fill="none" stroke="${i}" stroke-width="27" stroke-linejoin="round"`,r=(h,d,u,f,g)=>n?`<circle cx="${h}" cy="${d}" r="${u}" fill="${f}"/>`:`<g transform="translate(${h} ${d}) rotate(${g})"><circle r="${u}" fill="${e}" stroke="${i}" stroke-width="3"/><path d="M${-u} 0A${u} ${u} 0 0 1 ${u} 0Z" fill="${f}"/><path d="M${-u} 0H${u}" stroke="${i}" stroke-width="2.5"/><circle r="${u}" fill="none" stroke="${i}" stroke-width="3"/></g>`,a=h=>`<g transform="translate(${h})"><path ${s} d="M3 18.500H58Q78 18.500 78 38V81.500M3 81.500H95"/></g>`,o=h=>`<g transform="translate(${h})"><circle cx="49" cy="50" r="35.500" ${s}/></g>`,l=(h,d)=>`<g transform="translate(${h})">${r(18,21,17,d,-28)}<path ${s} d="M4 83.500C52 83.500 82 58 88 12"/></g>`,c=h=>`<g transform="translate(${h})"><path ${s} d="M20 2V98M20 42C44 46 60 54 74 66"/>${r(53,13,12,t[1],20)}${r(80,23,12,t[3],-35)}</g>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 538 100" width="538" height="100">${a(0)}${o(103)}${l(209,t[0])}${c(318)}${l(437,t[4])}</svg>`}var Mf="data:image/webp;base64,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";var Sf="data:image/webp;base64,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";var bf="data:image/webp;base64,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";var Tf="data:image/webp;base64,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";var wf="data:image/webp;base64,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";var Af="data:image/webp;base64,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";var Ef="data:image/webp;base64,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";var Rf="data:image/webp;base64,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";var Cf="data:image/webp;base64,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";var If="data:image/webp;base64,UklGRsIUAABXRUJQVlA4WAoAAAAQAAAAZwEAZwEAQUxQSBADAAABkB3Abd1ILA2lobMpDR/ed2wJ52T3ImIC5r//Pylbx3LZ+ThH29axR3Z+IEfb1rExMnlUjrZ1bIedcwXcCDun7DLI5KzBlkpg5wLR9tm5Su+LLOnbnCu1NkQ2eRewJX2Jc7VbIZt8OWBJH1A6I9v5qYAtcT1ePtlkjRdONlnpVRNZbi0aKZhssuKrZWfZ18pZ+aVyOqYs/qwzi8c6KYvvms0682TEQuXlGbcz10w1G9/O9PJsXp/x8sy/BunXoPl7A78G+c9n+vPZ/A9Lnnz4y5/+rOM/N/BrUF6f6WWDbwl5KuJ2ltcNup35hqCbBLez3M9UM98PfJegZrmfqWZeJm4T1Cw9U818N8j6U7P0TDXzGmkHqFl6ppq5ZiyRtyA98+0sK8Qm+HaWnnl9sovULK5ZXLNobbQTUc3SM9SyROvi3YhqFtcsXhQ2JKhliWsW1LLEy5F9RS1LUMsStA7anAS1LEEtS9AKeIsS1LIEtSyJr42dSlDLEtSyBF1Uttw1S1DLEnQx2rcEtSxBLUuoWeKr8P4FtSxBV0AFEtcsqGWJaxZOLlVUzeKaxeelNsQ1CzULNQvn5EbENYvPiE7ENYtqlp75dNJL1yw9c83iU9EtKL6dpWc+EZcjPXPNqFl65tOgHtQsPfPtLD1TzXw7o2a5n6lmfnnG71JuiGuGpY69jVsW/pHobuZUzE5VH8dp66M4fX0QUlj/jcJ3Jv3NTY2ZlrllnpJ5SuYpmadknpJ5SuZ57KJ4SuYpGVMypmRMVXggpiszIxkegOnLu5LhBzHnKLFh70qGH8CcqMyevSsZ+DrmbAXb9q5k4At0OjMjwc69K8nwAc1ZS+zeu5IMaE5dogDXKVOyo2ArWJijoGQzI1Gyo0TJjjLfY2jRUfBF9hwFLToKPmXPByVo0cxIfMTzeYkWHSUOnq+WaNFRmu+VaNGPlCnZUVCyo6BkR8GVaadmRoJr8uy4xOV49l3iQuzZfJlr8FRQ5uw8RRScl6eOgjPydFKCc/E0U+I0PP2UOAF7SirxWJ6qyjyK56oBVlA4IIwRAABQfgCdASpoAWgBPlUokkajv7+ko/DJi/AKiWVu8miXonqGADnv2L3mZyA6yCudSvdmyn9R/Sflz/SevMJr+Z6N+VX4if8f2sfnv9aPgF/Vj9R+vj+4/qD/nf98/Xz3iv+d6v/+P6h39y/wHpM+0F6AH7AenP7MH9k/6X7ce2dqqHX36VfqJ5fUmbjozMeJitpyUk9/qPocTU/u7RhxDxpnREqIDDCAlQRKQp6kc0eIq/qxksa4H7guydbqTkfUgDHN+ZfhtJfagBxszsvh40n5PTPKMWZqq4/59IZEZpv9dntmfCXo57f/uDZEAlzw/SQPSmvy97DGpCuxwgJRju011P/JQ6bhThJ9d6clpcZKf3iWYWuNafE+gL1HJ5jAML8x4GLhE4MPBKeFy+eIxBDhASodTp8Lky0qm4j7z5riSGaRJQfA7ZddY0n5Cp9sLYXTqWniuWaOSOyqGGksYLNUDLJw5AgmzAJiZtXCnT8XvfVwl8D9wW522hcv1Qtao7refYfthT56XVTK4Lw5dbKhj/y8hOP+XpvtwWrD+d5JsfOkCleChE1Oh7Y4QEo/EHv+FaQ+IkI++nxRJepCAlQ6o3AoggJJSQ5CtgzMlO0iaxU7s59BNqHWyMX/cdTBxs4YmuPHVop2xNHMqg91yxFiyOq6I5UMg/6bcCiCw0KIXY+UrI5XGVlMXToSzbQtOyqGP54m8IfFLjeW4zh07GmnBQgB/gfuC3mIHBEpDMsjWWvOzaB6swDk0zFmZMTQMy5dbkRPbzeB+4Hk6WSChOCiGhaqHT9odn0LJh1PdBsWjqoMZmU6+PfZrpWdeY19TsGD9wW8qzR2LMjdbJOsXPugml0lF1hthciTkx9uyQ5eiJxRJx5HRfP3DZazRgyxRcnqUU/l15Z/Q3ka5T1VQABqwDpaQkhGmyKOaVmEwPKKhoa8gft94n/s6ki0KKQJ7vdkg+2E05058Y3Vc7jJ4yfcAnqOVDJcMK1iny4PbgyZue882XOFLPDC/FrGDkeZgjsiQ+00cysgYF+aP9scFBwrw3ferlJPm2aZOwpdDsaPvl2XkGJ574WGfEJuBgGN6h4fTyeRAnJIKJU6wYxL2rbyOW0ll+brNGTqZgH4q6B3rrbtapOLh9cMp1EZGshLR40p+4UBxS1PKOi46p2nZDofCoGBFo1t0gbFjgASaqaXsttQgeX5IBY06nLy3v/2kEu/9xf4Yrk5CWYMHMCXOvAZU5tAcNyZvF+4StRC9dSEKJt9u59m9dynerH/TMaAvuushfRzR3f370VlI9zoggyQbqtUjgVDDMohwSTNNfqv+/q+DHCBeAHaVngOG5AGlte6YyFUb1Aj4LqYAAD+9kfAtfL4PD9e6vSydTM6MfwbA06dEkegJYB2MEnvX8PmGThXq9XHdtS/78Xx9w5g2Zn/0Lf2sGUwsgAj+tRETyU1HcQLRj1FQStgEJ/9AAWk5C+NXtogAamKDb5x5gm4Ad/Mgp4e6tLOCaNHfNToz30FJm7k8jer/PFED8Qm9/2SSIVoJmcpNWs3SHnx9apupBD2NXsE8xckaz/fbfJgIKz44V64RRxNhXn6TU31NKA/TzUp8IJPPd66KWt/nlU8NC0qt/i+yVagKtAFQvuW/AMX2SmfuwklV95LdEI0QV1oeVyD+YpjKmtwbQPq/aD9r4vrPPJgjtK0sd5+tDYcFmRI884MXL5KHPg5Sm1QICnJnhuGffvXS/hNOgDX2gh9S+mnmmZtHf2VnSgtRyy4jVrThODxGtbnqE9wNOqLTGpuuKbKfjajPrnUVmEh9HQCz8syMOvGoD4l1dHt4bgv9YLLUCL38YncVNqyYSE85pjBDtcz4k6FQ8Xb14wDuOhzkLCM2limrF8UoeqxI7COaD/vgmjAnf3ZCiINBBSFy4zUaWb5j55Q0m7/870wsGRadsIDKAQfK+FRkH/KUHWFdS6bkQhfdfcWCH+ClW+L0vqLoI9JiSoKYKAVzgFwzKDmNzvg3ZYHKXwCzqWEn9vkVgQBRehoNhTdQysmu0mFFD9HPsMr4taSS723GyMF4/VlUtlrbpnN0Bu6XgRbv27VgO+mrM76fxTZ1iyboqemPTY/f2hlo3Kh8f/zR5IW0L/78evXVDaT8napY5ta2wTruNdPLPh1PvZ8lY7118bifjwKiPW+zhQn878H62UZSlyQ40ahgH8frtNHOYk3RHqtH1/zyU1WY7f1BYh3WHqduj3gDWy8wN0rWdfosAB9XumNqR0aTq6z/Z6SECH7F4cy/jIIG5xtBcg1T7QrjXq4xquwxELvv2VE62ot9IsQm/Y+RiIrGTvkpjD+VT/On/bM+cKkq5j3ro8cxbfci9adV6bgxX9kY/EofbH7mEsZHIJYtzLiC43RSmH/MZ0ZhPbiEj2avjMqw/lI/SLtp7YtZ9DB1eFyW/C+DHRL9jL7cV8oDkt6eqcyOvXPF/lZ5zg4tdIpGrsB8OkvXvPLT81Qwu2c0SFJGnp2gF6g1ihEKkrnO86TZujZGM1cdoeHosCH755tmxQ+5HMsq9dy9UM8hJpZA/nxHKFPcHcggBVRdMDx/eTtv15N+MieX2Z2v9rVbEReHe3KVVrRfwZ3H7/EzXVHkAsxNfv9Us6FT478NwvYxABeAi7VfF/RMEXE8u2HxaUImmVT8P0IUVmR2an7qaq2n9HKRCp8j8uwF65RT0CB8vbjjh+0Bg/XeKE3U9L85vx05hsAlOR8OATJ3eLa2Teh8v+tZLjIyZx+O1UFi9g/7kff/3JeqqvgHHK3cHjvA+ZX2LfQAM/SrOpoOes1r8Up1W2/1uAYfsxTEocjd5Lq2JHP/DOFd8GRhHDQB5IUle9U90O78iSflQLdNOE8bB1/QSrQOnn08PVLBjxSMkaW9e0/0IrpQVXeDDrYB0pCU8PwVmU4V2MCKhaXeY9Skb8YToHj8dDSphY/LzmxGaOh90Eytto61U2/z5pSN5z6YfsClQBE0au3uJlR+kCDgtfKrU+cTiuHCy1MOS5c5gltiSzw5pW9VWKRpg//n496L4eA2v1IvnvjPKqH+j4OcyB6exvLvwMpSjbskOXcgHrNAVlbLdnRvs1haP112P+knj0wm378712mY9KTgjVaoaVNvsjW4p/vZ7FIdZ/dmy/h8dksd7+H4aAc+cd5dkmIP1vf5+7wQFCYW1Bfnjhywwq3UWTiRc3e5Mw0yA79cCBNHLLWRWFJJ5bZpO7qOfmuRObuvZ+uV8yps0cDO03XQwBS8AIsSGOoRbVmN0ij0n9on9cuvkeyx+gvv3oMSjfN1TuKCaHgVlfwUM6gBai00BMo19b/WtvMo8HqG2kCP2mvdVS66Jta79J3xb+0Vshea8+3pvP7jev7d7JQH259dNkyVwT2/H38l/16bgbeTWqAkAZjJI3pddk5V160dXddh9b6GNAuEBnDsA1RZs8ssHVbUisvzEmEgBSW1KtIJQxRi/mgPLhhQuOxCh14xbhnXOoiSYW07rfjlbfRLwAJxylFlQx5gMw9rmgwXpISpUivx2Hg5Mf3SvwaA57+jPV6QuAHNpB0D++eTv+Xmkb/cPOpPCvFJ31ofq3uAYKKHHOtFQczRUtGGZJBK+fT91wuPMqR4CD0IATv32r463ZXQCnncXyYXhZ5BQ3zBlqLGd0+0o49lVhmmfX2tNSTdPW3oUxI08+gM6XfIZJEQYrIE0z5E+yFwV7Ub/9A7avdLGJUdJ2oajtcK/wAqlUuZVd9Aco9ofAKQiyxKlh8QEQ7NgvDjZpU7F6qxtlo54J8WYjdFPNIIC8NuYrUQ2ZBbdMGOYLOA3xWwJl1yWtg2ygENVNuAA77sUb9v+npuv/jssr3nbAlEwV+e4TlpGdLp+BJIiTFOT7jw2wYI1OUnMts8VzUPDddRogDF934fq94mcaETsveL67PJe5mjqR+tb2CGn5kkvDKiBhb/0/1AuGE5IINwgjWBN7QWRbASqcIcokO6BXr++VQNL2taX3uvI25YNmRjFC7SsJemtEvuybffpgT4SjvXTEzY70lUd9k2hbIzNl5CtIaf9z6V1j6Zj0Wprg7z5FBMPwkC3g79QjTH4fmhDdXVpJHpirpeFuesBSWxKeGf1zlXyGHqiCLA4tD3haHd5f0Yqpt8MP0W1yIZgD+JouRe61PVGRJpf3nAYCz4/KZTCJTnJNBIPYJuVv/fFy7N6K0h4OHWUR/+p/7iOMqJEf8w7uK5aTwJpcKkGCO6e3GEHbW4Ydntnop3AC5gl00sTBrr4Tx9l+g3pt2cCblTieglAZU0oavVIaeyoCj71D1gK4AsAlHB89qU0i/JfgH/Os35hwIWoNFHtOrBuSrcgVSn8cC980jqJnIm5jiuZs1DFgvmEvLPrTgfpz30lljrVSjL2tQ+C+VMCOtvbXLz0eO9dn5z2IS/1FRlgts+eUiDIAzqg2ZcWgdHLGK/T5eDFShyZNndONx6HYXde2MSdC9waEyBLiAOd1MElP7YUgcEbVowxa4io5PF5DTCoATS5CugYPQgkvpvnjrAiIRxmwDxgxz0plmjaiKlbbRh2EJo3oHKgKJmdxQDwHKT92icv/Fpk70tpZa4Hf/RPWA5f/ShuqYTOsL/UWjtxBQFcQ2rkCXHqDb0E3tpPFyaV6+If3ciusPHiD3ahIvuD676VkUSetSoCjnq9whXjVMs8QxkGIgkQARH2ncBycMn0JW3ig/epIZkLGosUp9iV0tmK568wB0tvE2UlKG82iFKER1CSMc/obyBDK7misukVx1pOKmuJZYMy4bm7MTaxC6V2LDR5Jvwnf/qj6n0XEZqZUbZf+7OY/8n01CxAzk3pcZibwu7DLzcug5SDPZPGhNPVNMiKZWeA8DhgBcbY1nlLjg86cd0IfP3zCMXUgP6SDy0lb2bqlFAawAdASu5qT2Qoe9j47lxza5EGxKv5KhENMqpVlxcHzzo9A5OnNHc5pjw0nzHlzRu+x3/WTHB2wcBUDjvl+kG54SHXJX2J5uu8aoVCmp6GV4tWOkCfIc9U3O/dPi4u7FVoJPIrbsuOYrRAk2vvUFsq6dQ2L9YUhZwSirBqz5PmcDh/0vBn9sDlKtLP9VK7MhKtgYSyXM/x3r6hBc8qOfblSipKSH+v35ZVufMyCd1iGX6tOeYzThGJMMUIOYDQPsYDTD1TAnP4AWVaeVkbZypqu44lfFD1CBd9vNFxu5Hslyu3bBCj5MBAjO1NIPvkR+dyEG9BTV3hvzk8D3h4+ZceM5makHXA9ZW9xFzpFXytrAIaOcK5sLubBJMf8tg5vMa4CIRoH4/BcRV/6WDXNR9jNrp4EX0eqLVJXgYdfRDHzGDcHDPWatZ31QwJJMEmizLdzfiKji0e+HQOHCwRpJoAtGXmldIpXWjCVjeQ3ZohBSJ70Vy/zxFNwvC84Kjtk94Sh2CcP19w6fHfx5l3GL0FutCFCL6ZJ0Ikl9ZIUS8xK0p5+7PrgQ8eSUOakhfrJvrPli/pUejJN32c/vHJjngHOEkw2pYTHEffSEsmGY350BgHN/LGq90bACd5p6VyVrQooeS//J0SN70kCaEyMRnYjQqJP2gBGV58x10/49EueFT2yAUAOLSoNzjEYF3pDUt3r9zN//j1lN/8ehsxYWgAF76XJFPGCNtrd9Kt5naj7/UDPSvZEPehCzUPIY4gQW9luGjPht8TABAfwklhaqbkz/wHXyQSEufsLQkl+bKApAGwFOBZjvZD6kwo2WuJmLsMBu1SeLee88gGpPmhvxEh/myNO1cEHbhn86egucWITr0cfbMUEvnbxLfaZH+BBvC3z9e5AEgCKRatfpWhjgfvnizGOHtJYw15AloW0UStWvDP9p9LjGcri5PC1wA7pyBteEUCZkeTiYJkHRb+AAAAHXJ1//8I6hn8n9ZcQxUAigRO/CA/4/1thRo2O8KxKc4ADl97QVlVSXN+hyts7BIjuC6UewYgpTyTOG2WNjg7D/oCy9cAAA";var ra=[Mf,Sf,bf,Tf,wf,Af,Ef,Rf,Cf,If],Lt=i=>document.querySelector(i),Oh=i=>[...document.querySelectorAll(i)],fi=(i,t="",e="")=>{let n=document.createElement(i);return n.innerHTML=t,e&&(n.className=e),n},Fn=matchMedia("(prefers-reduced-motion:reduce)").matches,aa=i=>i.toLocaleString("ja-JP"),kf=!/nogl/.test(location.hash)&&(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})();Oh("[data-logo]").forEach(i=>{i.innerHTML=sa({small:i.classList.contains("head-logo")})});Lt("#mapLogo").innerHTML=sa({ink:"#fff",half:"#12131a"});var jn=[],Rh=-1,Ci=Array(10).fill(0),Cl=0,Bh=()=>{let i=jn.length?jn:un.map((t,e)=>e);return!jn.length&&Rh>=0&&(i=i.filter(t=>t!==Rh)),un.map((t,e)=>i.includes(e)?1/i.length:0)},zh=()=>{let i=Bh().map((n,s)=>n?s:-1).filter(n=>n>=0),t=new Uint32Array(1);crypto.getRandomValues(t);let e=i[t[0]%i.length];return jn.length||(jn=un.map((n,s)=>s)),jn=jn.filter(n=>n!==e),Rh=e,Ci[e]++,Cl++,e};window.__bag={draw:zh,chance:Bh,get bag(){return jn}};var Gf=`<img alt="カプセルの絵" width="360" height="360" src="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="-60 -60 120 120"><g transform="rotate(-24)"><circle r="46" fill="#fff"/><path d="M-46 0A46 46 0 0 1 46 0Z" fill="#ff3d22"/><path d="M-46 0H46" stroke="#12131a" stroke-width="5"/><circle r="46" fill="none" stroke="#12131a" stroke-width="5"/></g></svg>')}">`,Vf=Lt("#slots"),Hf=Lt("#oddsBody");un.forEach((i,t)=>{Vf.append(fi("li",`<img src="${ra[t]}" alt="" width="360" height="360">`)),Hf.append(fi("tr",`<th scope="row"><div><img src="${ra[t]}" alt="" width="360" height="360">${i.name}</div></th><td></td><td><div class="bar"><i></i><span></span></div></td>`))});function kh(i=-1){let t=Bh(),e=Ci.filter(Boolean).length;Lt("#kinds").textContent=`${e}種類／10種類`,un.forEach((s,r)=>{let a=Vf.children[r],o=Hf.children[r];a.className=Ci[r]?"on":"",r===i&&(a.offsetWidth,a.classList.add("new")),a.querySelector("img").alt=Ci[r]?`${s.name}　${Ci[r]}個`:"まだ出ていない物";let l=a.querySelector("span");Ci[r]>1&&(l||a.append(l=fi("span")),l.textContent="×"+Ci[r]),o.children[1].textContent=Ci[r]+"個",o.querySelector("i").style.width=Math.min(100,t[r]*100)+"%",o.querySelector("span").textContent=t[r]?(t[r]*100).toFixed(1).replace(".0","")+"%":"0%　もう出た",!t[r]&&!jn.length&&(o.querySelector("span").textContent="0%　いま出た")});let n=jn.length||10;Lt("#oddsNow").textContent=Cl?jn.length?`ここまで${Cl}回。この組は、あと${n}種類が1個ずつ残っています。`:`ここまで${Cl}回で、1組を出し切りました。次は新しい組です。`:"まだ1回も回していません。どれも10分の1です。",Gv(i)}var En=null,Wi=!1,Lv=()=>{let i=En.createBuffer(1,En.sampleRate*.12,En.sampleRate),t=i.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*Math.exp(-e/t.length*9);return i},Wf,sr=(i,t,e=0,n=.05)=>{if(!Wi||!En)return;let s=En.createOscillator(),r=En.createGain(),a=En.createBufferSource(),o=En.createBiquadFilter(),l=En.currentTime+e;a.buffer=Wf,o.type="bandpass",o.frequency.value=i*2.4,o.Q.value=3,s.frequency.setValueAtTime(i,l),s.frequency.exponentialRampToValueAtTime(i*.7,l+n),r.gain.setValueAtTime(t,l),r.gain.exponentialRampToValueAtTime(8e-4,l+n),s.connect(r),a.connect(o).connect(r),r.connect(En.destination),s.start(l),s.stop(l+n+.02),a.start(l),a.stop(l+n+.02)};Lt("#snd").onclick=i=>{Wi=!Wi,Wi&&!En&&(En=new AudioContext,Wf=Lv()),Wi&&(En.resume(),sr(520,.2),sr(780,.2,.09)),i.currentTarget.setAttribute("aria-pressed",Wi),i.currentTarget.textContent=Wi?"音を消す":"音を出す"};var Gh=Lt("#top"),Ll=Lt("#mc"),Dv=Lt("#stage"),ui=Lt("#grip"),oa=Lt("#got"),Xf=Lt("#turn"),di=Lt("#tip"),Et=null,Vh=!1,Ch=!0,qi=0,Pf=0,Hh="赤いハンドルをつかんで、右へ1回転。",Nl=()=>{let i=Gh.getBoundingClientRect(),t=Dv.getBoundingClientRect(),e=innerWidth<=900,n=e?t.bottom-i.top+24:i.height,s=i.width;Ll.style.width=s+"px",Ll.style.height=n+"px";let r=Lt("#still");if(r.style.cssText=`left:${t.left-i.left}px;top:${t.top-i.top}px;width:${t.width}px;height:${t.height}px`,!Et)return;Et.cap0=Math.min(devicePixelRatio,2,Math.sqrt(52e5/(s*n))),Et.setDpr(Et.cap0*(Et.q||1)),Et.fit(s,n,{x:t.left-i.left,y:t.top-i.top,w:t.width,h:t.height});let a=Et.handleAt();Object.assign(ui.style,{left:a.x-(t.left-i.left)+"px",top:a.y-(t.top-i.top)+"px",width:a.r*2+"px",height:a.r*2+"px"}),Et.draw(),qi=0},qf=(i,t)=>{Lt("#gotName").textContent=un[i].name,Lt("#gotSay").textContent=t||un[i].say,Et||(Lt("#gotName").innerHTML=`<img src="${ra[i]}" alt="" width="360" height="360">${un[i].name}`),oa.hidden=!1},Il=-1,Ih=0,Ul=()=>Et&&Et.close()?(oa.hidden=!0,clearTimeout(Ih),kh(Il),sr(300,.18),!0):!1;function Wh(){if(Vh=!0,!Et){oa.hidden||(oa.hidden=!0);let i=zh();qf(i),kh(i);return}if(qi=0,Et.phase==="open"){Ul(),rr=!0;return}if(Et.phase==="fill"){rr=!0;return}Et.auto()}var rr=!1,Rl=!1;if(kf)try{let i=performance.now();if(Et=new Al(Ll,{dpr:1,count:140,lite:innerWidth<=900,onHit:l=>{Wi&&l.slice(0,3).forEach((c,h)=>sr(330+Math.random()*420,Math.min(.12,c*.008),h*.012))},onOut:()=>{Il=zh();let l=Il;return Et.spotNext=l,setTimeout(()=>{let c=un[l].zone,h=[1,4,0,3,2].find(d=>d!==c&&d!==Et.pickCol);Et.spotColor(Ee[h])},0),clearTimeout(Ih),Ih=setTimeout(Ul,6500),l}}),window.__m=Et,window.__init=Math.round(performance.now()-i),Et.setLogo(sa({ink:"#fff",half:"#fff",a:["#ff3d22","#ffc400","#fff","#00a566","#ff86c0"]})),Et.setDpr(1),Nl(),Fn){for(let l=0;l<270;l++)Et.tick(1/60);Et.draw()}let t=0,e=16,n=0,s=0,r=0,a=0,o=l=>{requestAnimationFrame(o);let c=t?Math.max(0,l-t):16;if(t=l,!Ch||document.hidden)return;if(Et.phase!=="idle"||Et.t<5?qi=0:qi+=c,qi>2200){!Rl&&(Et.q||1)<1&&(Et.setDpr(Et.cap0),Et.draw()),Rl=!0;return}Rl&&(Rl=!1,Et.setDpr(Et.cap0*(Et.q||1))),Et.tick(Math.min(c,100)/1e3),Et.draw(),Et.show&&!Et.show.told&&Et.show.t>.95&&!Et.show.close&&(Et.show.told=!0,qf(Il),di.textContent=Hh,sr(900,.22,0,.09)),Et.phase==="roll"&&di.textContent.startsWith("あと")&&(di.textContent="落ちました。坂を下りてきます。"),Xf.disabled=Et.phase==="turn"&&!Et.manual||Et.phase==="roll",rr&&Et.phase==="idle"&&(rr=!1,Et.auto());let d=Math.floor(Et.turn*8);d!==Pf&&(Pf=d,sr(210,.16,0,.03)),++a>70&&c<1500&&(e+=(Math.min(c,120)-e)/30);let u=Et.q||1,f=g=>{Et.q=g,Et.setDpr(Et.cap0*g);let _=g<.72;Et.nbN.value=_?6:12,Et.ren.shadowMap.autoUpdate=!_,Et.world.eco=_,Et.draw()};e>22?(s=0,++n>40&&u>.5&&(n=0,f(u*.82))):(n=0,e<13&&u<1&&r<4&&++s>90&&(s=0,r++,f(Math.min(1,u/.82)))),Et.ren.shadowMap.autoUpdate===!1&&(Et.ren.shadowMap.needsUpdate=(Et.fr=(Et.fr||0)+1)%3===0),window.__avg=e};requestAnimationFrame(o),Fn||setTimeout(()=>{!Vh&&Ch&&(di.textContent="最初の1回は、店が回します。",rr=!0)},3300)}catch(i){console.warn(i),Et=null}Et||(Ll.hidden=!0,Lt("#still").hidden=!1,ui.hidden=!0,di.textContent="ボタンを押すと、1つ出てきます。",Nl());Xf.onclick=()=>{Et&&(di.textContent=Hh),Wh()};ui.onclick=i=>{i.detail===0&&Wh()};oa.onclick=Ul;Oh("[data-turn]").forEach(i=>{i.onclick=()=>{Gh.scrollIntoView({behavior:Fn?"auto":"smooth"}),setTimeout(Wh,Fn?0:700)}});{let i=null,t=n=>{let s=ui.getBoundingClientRect();return Math.atan2(n.clientY-s.top-s.height/2,n.clientX-s.left-s.width/2)};ui.addEventListener("pointerdown",n=>{Vh=!0,qi=0,i=t(n),ui.setPointerCapture(n.pointerId),Et.phase==="open"&&Ul(),di.textContent=Hh}),ui.addEventListener("pointermove",n=>{if(i===null)return;let s=t(n),r=s-i;r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI),i=s,qi=0,Math.abs(r)<2.4&&Et.push(r/2/Math.PI),Et.phase==="turn"?di.textContent=r<0?"左には回りません。右へどうぞ。":"そのまま、右へ。":Et.phase==="roll"&&(di.textContent="落ちました。坂を下りてきます。")});let e=()=>{i!==null&&(i=null,Et.phase==="turn"&&(di.textContent=`あと${Math.max(1,Math.round((Et.goal-Et.turn)*100))}%。続きからまわせます。`))};ui.addEventListener("pointerup",e),ui.addEventListener("pointercancel",e),ui.addEventListener("keydown",()=>{qi=0})}new IntersectionObserver(i=>{Ch=i[0].isIntersecting},{threshold:.05}).observe(Gh);var Nv=Oh(".slope"),Fl=()=>{Nv.forEach((i,t)=>{let e=i.getBoundingClientRect();if(e.bottom<-50||e.top>innerHeight+50)return;let n=i.firstElementChild,s=n.offsetWidth,r=e.width,a=t%2?1:-1,o=e.height-s-8,l=Fn?.5:(innerHeight-e.top)/(innerHeight+e.height);l=Math.min(1,Math.max(0,l));let c=l*l*.4+l*.6,h=c*(r+s)-s/2,d=a>0?h:r-h,u=s+8+o*(a>0?d/r:1-d/r),f=Math.atan2(o,r),g=Math.sin(f)*s/2*(a>0?1:-1),_=Math.cos(f)*s/2;n.style.transform=`translate(${d+g-s/2}px,${u-_-s/2+1}px) rotate(${(a*h/(s/2)).toFixed(3)}rad)`})};addEventListener("scroll",Fl,{passive:!0});var xs=Lt("#dots"),Re=xs.getContext("2d"),Yf=Qs(1512),Lf=i=>{for(let t=i.length-1;t>0;t--){let e=Yf()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},Ph=i=>i.flatMap(([,t],e)=>Array(t).fill(e)),Xh=Ph(Hi.map(i=>[i.name,i.faces])),Uv=[Xh,Lf(Ph(wh)),Lf(Ph(Ah))],Lh=[Hi.map(i=>[i.name,i.faces]),wh,Ah],Fv=Xh.map(()=>Yf()*6.28),la=[],ar=0,$f=null,Df=0,Dh=10;function qh(){let i=xs.clientWidth,t=i<760,e=Math.min(2,devicePixelRatio),n=0,s=r=>Uv.map((a,o)=>{let l=new Float32Array(Eh*2),c=[],h=0,d=Lh[o].map(()=>[]);if(a.forEach((u,f)=>d[u].push(f)),t){let u=Math.floor(i/r),f=0;d.forEach((g,_)=>{c.push([0,f+17,_]),f+=27,g.forEach((p,m)=>{l[p*2]=(m%u+.5)*r,l[p*2+1]=f+((m/u|0)+.5)*r}),f+=Math.ceil(g.length/u)*r+12}),h=f}else{let f=Math.max(56,i*.026),g=0;d.forEach((_,p)=>{c.push([g,0,p]),_.forEach((m,v)=>{l[m*2]=g+((v/18|0)+.5)*r,l[m*2+1]=f+(v%18+.5)*r}),g+=Math.ceil(_.length/18)*r+r*1.25}),h=f+18*r}return{P:l,T0:c,H:h}});Dh=t?i/32:i/Math.max(...Lh.map(r=>r.reduce((a,[,o])=>a+Math.ceil(o/18),0)+(r.length-1)*1.25)),la=s(Dh),n=Math.max(...la.map(r=>r.H)),xs.style.height=n+"px",xs.width=i*e,xs.height=n*e,Re.setTransform(e,0,0,e,0,0),Nh(1e9)}function Nh(i){let t=xs.clientWidth,e=xs.clientHeight,n=la[ar].P,s=$f||n,r=Dh*.46;Re.clearRect(0,0,t,e);let a=!1,o=t<760;for(let c=0;c<Eh;c++){let h=n[c*2]/t*260+c*37%97*2,d=Math.min(1,Math.max(0,(i-h)/620));d<1&&(a=!0);let u=d<.5?4*d*d*d:1-(-2*d+2)**3/2,f=s[c*2]+(n[c*2]-s[c*2])*u,g=s[c*2+1]+(n[c*2+1]-s[c*2+1])*u-Math.sin(d*Math.PI)*26,_=Fv[c]+u*6.283*(s===n?0:1);Re.fillStyle="#12131a",Re.beginPath(),Re.arc(f,g,r,0,7),Re.fill(),Re.fillStyle="#fff",Re.beginPath(),Re.arc(f,g,r*.86,0,7),Re.fill(),Re.fillStyle=Ee[Xh[c]],Re.beginPath(),Re.arc(f,g,r*.86,_,_+Math.PI),Re.fill()}Re.fillStyle="#12131a";let l=o?16:Math.max(16,Math.min(30,t*.0118));return la[ar].T0.forEach(([c,h,d])=>{let[u,f]=Lh[ar][d],g=`${aa(f)}面`;if(o)Re.font="700 16px zk",Re.fillText(`${u}　${g}`,c,h);else{Re.font=`900 ${l}px zk`;let _=Re.measureText(u).width;Re.textAlign=c+_>t?"right":"left";let p=c+_>t?t:c;Re.fillText(u,p,l*1.05),Re.font=`500 ${l}px zk`,Re.fillText(g,p,l*2.35),Re.textAlign="left"}}),a}var Ov=i=>{if(i===ar)return;$f=la[ar].P,ar=i;let t=performance.now();if(Df=t,Fn){Nh(1e9);return}let e=n=>{Df===t&&Nh(n-t)&&requestAnimationFrame(e)};requestAnimationFrame(e)};Lt("#sort").onchange=i=>Ov(+i.target.value);Lt("#legend").innerHTML=Hi.map(i=>`<li><i style="background:${i.col}"></i>${i.name}</li>`).join("");var Zf=Lt("#fc"),ir=Lt("#mapView"),ca=Lt("#pins"),Jf=Lt("#tabs"),Nf=Lt("#zone"),Kf=Lt("#back"),Le=null;var Uh=!1,Qf=()=>{Le&&(Le.ren.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(36e5/(ir.clientWidth*ir.clientHeight)))),Le.size(ir.clientWidth,ir.clientHeight),Yh())},Yh=()=>{if(!Le)return;let i=Le.sel<0&&Le.k>=1;ca.hidden=!i,i&&[...ca.children].forEach((t,e)=>{let[n,s]=Le.at(e),r=t.offsetWidth/2;t.style.translate=`${n-r}px ${s-r}px`})},Bv=()=>{let i=performance.now();Uh=!0;let t=e=>{let n=Le.tick(Math.min(Math.max(e-i,0),160)/1e3);i=e,Le.draw(),n?requestAnimationFrame(t):(Uh=!1,Yh())};requestAnimationFrame(t)};function ha(i){if([...Jf.children].forEach((t,e)=>t.setAttribute("aria-pressed",e===i)),Kf.hidden=i<0||!Le,i<0)Nf.innerHTML="<p>入口は図の手前。左に両替機、まん中に交換だな、右に開けるための丸い机があります。</p>";else{let t=Hi[i];Nf.innerHTML=`<p>${t.say}</p><ul>${t.list.map(([e,n,s,r])=>`<li><b>${e}</b><b>${aa(n)}円</b><span>${s}種類、${r}個入り。1種類あたり${(100/s).toFixed(1).replace(".0","")}%</span></li>`).join("")}</ul>`}Le&&(Le.go(i,Fn),ca.hidden=!0,Fn?(Le.draw(),Yh()):Uh||Bv())}Hi.forEach((i,t)=>{let e=fi("button",String(t+1));e.type="button",e.style.background=i.col,e.setAttribute("aria-label",`${t+1}番 ${i.name}の通路に立つ`),e.onclick=()=>ha(t),ca.append(e);let n=fi("button",`<i style="background:${i.col}"></i>${t+1}　${i.name}<em>${i.faces}面</em>`);n.type="button",n.setAttribute("aria-pressed","false"),n.onclick=()=>{ha(Le&&Le.sel===t?-1:t),innerWidth<=900&&ir.scrollIntoView({block:"center",behavior:Fn?"auto":"smooth"})},Jf.append(n)});Kf.onclick=()=>ha(-1);ha(-1);var Uf=()=>{Zf.hidden=!0,Lt("#fstill").hidden=!1,ca.hidden=!0};kf?new IntersectionObserver((i,t)=>{if(!(!i[0].isIntersecting||Le)){t.disconnect();try{Le=new El(Zf,1),window.__f=Le,document.fonts.load("900 40px un","1").then(()=>{Le.labels("un"),Le.draw()}),Qf()}catch{Le=null,Uf()}}},{rootMargin:"900px"}).observe(ir):Uf();var zv=[200,300,400,500,1e3],$h=300,Yi=3;Lt("#price").append(...zv.map(i=>fi("label",`<input type="radio" name="price" value="${i}" ${i===$h?"checked":""}><span>${aa(i)}円</span>`)));var Xi=Lt("#stack"),re=Xi.getContext("2d"),nr=0,jf=()=>$h*Yi/100;function Ol(){let i=jf();Lt("#times").textContent=Yi,Lt("#coins").textContent=i;let t=i*1.7,e=Math.ceil(i/10);Lt("#coinSub").textContent=`合計${aa(i*100)}円。千円札なら${e}枚を両替。${i*1.7>=100?"1列に積むと約"+(t/10).toFixed(1)+"cm":"1列に積むと約"+Math.round(t)+"mm"}、重さは約${aa(Math.round(i*4.8))}gです。`,Lt("#minus").disabled=Yi<=1,Lt("#plus").disabled=Yi>=20,Zh()}function kv(i){let t=Xi.clientWidth,e=Xi.clientHeight,n=Math.min(2,devicePixelRatio);(Xi.width!==Math.round(t*n)||Xi.height!==Math.round(e*n))&&(Xi.width=Math.round(t*n),Xi.height=Math.round(e*n)),re.setTransform(n,0,0,n,0,0),re.clearRect(0,0,t,e);let s=jf(),r=s<=20?10:20,a=Math.ceil(s/r),o=Math.min(t*.94/(Math.max(a,2)*26+4),e*.86/(r*1.7+9),14);nr=nr?nr+(o-nr)*(Fn?1:.16):o;let l=nr,c=11.3*l,h=c*.3,d=1.7*l,u=t/2-(a-1)*13*l,f=e*.94-h,g=Math.abs(o-nr)>.01;for(let _=0;_<s;_++){let p=_/r|0,m=_%r,v=Fn?1:Math.min(1,Math.max(0,(i-_*Math.min(38,900/s))/260));if(v<1&&(g=!0),v<=0)continue;let S=u+p*26*l+Math.sin(_*12.9)*.28*l,M=f-(m+1)*d-(1-v*v)*e*.6;m||(re.fillStyle="rgba(18,19,26,.12)",re.beginPath(),re.ellipse(S+3*l,f+1.5*l,c*1.12,h*1.1,0,0,7),re.fill());let E=re.createLinearGradient(S-c,0,S+c,0);E.addColorStop(0,"#7f8794"),E.addColorStop(.25,"#eef1f5"),E.addColorStop(.55,"#aab1bd"),E.addColorStop(.85,"#dde1e8"),E.addColorStop(1,"#777f8c"),re.fillStyle=E,re.beginPath(),re.moveTo(S-c,M),re.lineTo(S-c,M+d),re.ellipse(S,M+d,c,h,0,Math.PI,0,!0),re.lineTo(S+c,M),re.closePath(),re.fill(),re.strokeStyle="rgba(40,46,60,.55)",re.lineWidth=Math.max(.6,.16*l),re.beginPath(),re.ellipse(S,M+d,c,h,0,0,Math.PI),re.stroke(),re.fillStyle="#d5dae2",re.beginPath(),re.ellipse(S,M,c,h,0,0,7),re.fill(),re.strokeStyle="#8d95a3",re.lineWidth=Math.max(.6,.22*l),re.beginPath(),re.ellipse(S,M,c*.9,h*.88,0,0,7),re.stroke(),re.save(),re.translate(S,M),re.scale(1,.34),re.fillStyle="#7b8392",re.font=`900 ${6.6*l}px un`,re.textAlign="center",re.textBaseline="middle",re.fillText("100",0,l*.6),re.restore()}return g}var Ff=0,tp=!1;function Zh(){let i=performance.now();if(Ff=i,!tp)return;let t=e=>{Ff===i&&kv(e-i)&&requestAnimationFrame(t)};requestAnimationFrame(t)}Lt("#price").onchange=i=>{$h=+i.target.value,Ol()};Lt("#minus").onclick=()=>{Yi=Math.max(1,Yi-1),Ol()};Lt("#plus").onclick=()=>{Yi=Math.min(20,Yi+1),Ol()};new IntersectionObserver((i,t)=>{i[0].isIntersecting&&(tp=!0,t.disconnect(),Zh())},{threshold:.25}).observe(Xi);{let i=Lt("#cal");i.append(fi("thead","<tr>"+"日月火水木金土".split("").map(s=>`<th scope="col">${s}</th>`).join("")+"</tr>"));let t=fi("tbody"),e=new Date(2027,2,1).getDay(),n="<tr>"+"<td></td>".repeat(e);for(let s=1;s<=31;s++){let r=(e+s-1)%7,a=s<20?"shut":s===20?"first":s<23?"tk":r===0?"hol":"";n+=`<td class="${a}">${s}${s===20?"<small>開店</small>":s===21||s===22?"<small>券の日</small>":""}</td>`,r===6&&(n+="</tr><tr>")}t.innerHTML=n+"</tr>",i.append(t)}var ve={day:0,slot:0,num:2,name:"",art:-1},Jh=(i,t,e,n)=>e.forEach((s,r)=>Lt(i).append(fi("label",`<input type="radio" name="${t}" value="${r}" ${r===n?"checked":""}><span>${s}</span>`)));Jh("#fday","day",ia.map(([i,t])=>`${i.replace("3月","")}<small>${t}</small>`),0);Jh("#fslot","slot",er,0);Jh("#fnum","num",["1人","2人","3人","4人"],1);function Gv(i=-1){let t=Lt("#arts");i>=0&&(ve.art=i);let e=un.map((n,s)=>s).filter(n=>Ci[n]);t.innerHTML="",[-1,...e].forEach(n=>{let s=fi("label",`<input type="radio" name="art" value="${n}" ${n===ve.art?"checked":""}><span>${n<0?Gf:`<img src="${ra[n]}" alt="${un[n].name}" width="360" height="360">`}</span>`);t.append(s)}),np()}var ep=i=>i<0?Ee[1]:Ee[(un[i].zone+1)%5];function np(){Lt("#tArt").innerHTML=ve.art<0?Gf:`<img src="${ra[ve.art]}" alt="${un[ve.art].name}" width="360" height="360">`,Lt("#tArt").style.background=ep(ve.art),Lt("#tDay").textContent=ia[ve.day][0],Lt("#tTime").textContent=er[ve.slot],Lt("#tNum").textContent=`${ve.num}人`,Lt("#tName").textContent=ve.name?ve.name+" 様":""}var ip=Lt("#form"),Dl=Lt("#done"),Pl=Lt("#err");ip.addEventListener("input",i=>{let{name:t,value:e}=i.target;t==="day"&&(ve.day=+e),t==="slot"&&(ve.slot=+e),t==="num"&&(ve.num=+e+1),t==="art"&&(ve.art=+e),t==="nick"&&(ve.name=e.trim(),ve.name&&(Pl.hidden=!0)),Dl.hidden=!0,np()});ip.addEventListener("submit",i=>{if(i.preventDefault(),!ve.name){Pl.textContent="券に書く名前を入れてください。呼び名でかまいません。",Pl.hidden=!1,Lt("#nick").focus();return}Pl.hidden=!0,Lt("#doneText").textContent=`${ia[ve.day][0]} ${er[ve.slot]}から、${ve.num}人。${ve.name}様。10分前までに、入口の赤い受付へお越しください。`,Dl.hidden=!1,Dl.focus({preventScroll:!0}),Lt("#tw").scrollIntoView({block:"center",behavior:Fn?"auto":"smooth"})});Lt("#edit").onclick=()=>{Dl.hidden=!0,Lt("#nick").focus()};Lt("#save").onclick=async()=>{let i=document.createElement("canvas");i.width=1400,i.height=700;let t=i.getContext("2d"),e=s=>new Promise(r=>{let a=new Image;a.onload=()=>r(a),a.src=s});t.fillStyle="#fff",t.fillRect(0,0,1400,700),t.fillStyle=ep(ve.art),t.fillRect(0,0,616,700),t.drawImage(await e(Lt("#tArt img").src),50,92,516,516),t.drawImage(await e("data:image/svg+xml,"+encodeURIComponent(sa())),690,80,500,93),t.fillStyle="#12131a",t.font="900 64px zk",t.fillText(ia[ve.day][0],690,350),t.font="900 170px un",t.letterSpacing="-9px",t.fillText(er[ve.slot],680,512);let n=t.measureText(er[ve.slot]).width;t.letterSpacing="0px",t.font="900 60px zk",t.fillText(ve.num+"人",700+n,508),t.font="700 44px zk",t.fillText(ve.name+" 様",690,596),t.font="500 24px zk",t.fillText("架空の店の見本です。入場には使えません。",690,654),i.toBlob(s=>{let r=document.createElement("a");r.href=URL.createObjectURL(s),r.download="korondon-ticket.png",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3),Lt("#save").textContent="保存しました",setTimeout(()=>{Lt("#save").textContent="券の絵を保存する"},2500)},"image/png")};var Kh=Lt("#nav"),Fh=Lt("#menu"),Qh=i=>{Kh.classList.toggle("is-open",i),Fh.setAttribute("aria-expanded",i),Fh.textContent=i?"閉じる":"メニュー"};Fh.onclick=()=>Qh(!Kh.classList.contains("is-open"));Kh.onclick=i=>{i.target.closest("a")&&Qh(!1)};addEventListener("keydown",i=>{i.key==="Escape"&&(Qh(!1),Le&&Le.sel>=0&&ha(-1))});var Of=0,Bf=innerWidth,zf=innerHeight;addEventListener("resize",()=>{innerWidth===Bf&&innerWidth<=900&&Math.abs(innerHeight-zf)<140||(clearTimeout(Of),Of=setTimeout(()=>{Bf=innerWidth,zf=innerHeight,Nl(),qh(),Qf(),Fl(),Zh()},120))});kh();Ol();qh();Fl();document.fonts.ready.then(()=>{Nl(),qh(),Fl()});})();
