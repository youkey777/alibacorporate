(()=>{var Gc=0,ko=1,Vc=2;var fi=1,Hc=2,Zi=3,jn=0,We=1,An=2,pi=0,$i=1,Go=2,Vo=3,Ho=4,Wc=5;var mi=100,Xc=101,qc=102,Yc=103,Jc=104,Zc=200,$c=201,Kc=202,Qc=203,Wo=204,Xo=205,jc=206,th=207,eh=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,Tr=0,Ar=1,wr=2,Oi=3,Er=4,Rr=5,Cr=6,Ir=7,qo=0,lh=1,ch=2,wn=0,Yo=1,Jo=2,Zo=3,$o=4,Ko=5,Qo=6,jo=7;var tl=300,Bn=301,ti=302,Is=303,Ps=304,Bi=1e3,_n=1001,Pr=1002,ye=1003,ia=1004;var el=1005;var ke=1006,hh=1007;var gi=1008;var qe=1009,nl=1010,il=1011,Ki=1012,sa=1013,hn=1014,tn=1015,un=1016,ra=1017,aa=1018,_i=1020,sl=35902,rl=35899,al=1021,ol=1022,dn=1023,yn=1026,En=1027,Ls=1028,oa=1029,ei=1030,la=1031;var ca=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,_a=37488,xa=37489,Os=37490,va=37491,ya=37808,Ma=37809,Sa=37810,ba=37811,Ta=37812,Aa=37813,wa=37814,Ea=37815,Ra=37816,Ca=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Na=36492,Ua=36494,Fa=36495,Oa=36283,Ba=36284,Bs=36285,za=36286;var ls=2300,Lr=2301,Sr=2302,Do=2303,No=2400,Uo=2401,Fo=2402;var uh=3200;var ka=0,dh=1,zn="",ze="srgb",cs="srgb-linear",hs="linear",ae="srgb";var br=7680;var fh=519,ph=512,mh=513,gh=514,ll=515,_h=516,xh=517,cl=518,hl=519,vh=35044;var ul="300 es",je=2e3,zi=2001;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ru={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ru.Float16Array=Float16Array);function Cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=us("canvas");return i.style.display="block",i}var uc={},ki=null;function dl(...i){let t="THREE."+i.shift();ki?ki("log",t,...i):console.log(t,...i)}function Mh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Mh(i);let t="THREE."+i.shift();if(ki)ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Mh(i);let t="THREE."+i.shift();if(ki)ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xn(...i){let t=i.join(" ");t in uc||(uc[t]=!0,Dt(...i))}function Sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bh={[Tr]:Tr,[wr]:Cr,[Er]:Er,[Oi]:Rr,[Ar]:Ar,[Cr]:wr,[Ir]:Ir,[Rr]:Oi},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oo=Math.PI/180,Dr=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Iu(i,t){return(i%t+t)%t}function lo(i,t,e){return(1-e)*i+e*t}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xl=class xl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;var $t=xl,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(u!==M||c!==d||l!==m||h!==_){let g=c*d+l*m+h*_+u*M;g<0&&(d=-d,m=-m,_=-_,M=-M,g=-g);let f=1-o;if(g<.9995){let S=Math.acos(g),E=Math.sin(S);f=Math.sin(f*S)/E,o=Math.sin(o*S)/E,c=c*f+d*o,l=l*f+m*o,h=h*f+_*o,u=u*f+M*o}else{c=c*f+d*o,l=l*f+m*o,h=h*f+_*o,u=u*f+M*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*u+c*m-l*d,t[e+1]=c*_+h*d+l*u-o*m,t[e+2]=l*_+h*m+o*d-c*u,t[e+3]=h*_-o*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"YXZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"ZXY":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"ZYX":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"YZX":this._x=d*h*u+l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u-d*m*_;break;case"XZY":this._x=d*h*u-l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u+d*m*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vl=class vl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;var V=vl,co=new V,dc=new Sn,yl=class yl{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],_=n[8],M=s[0],g=s[3],f=s[6],S=s[1],E=s[4],A=s[7],w=s[2],b=s[5],p=s[8];return r[0]=a*M+o*S+c*w,r[3]=a*g+o*E+c*b,r[6]=a*f+o*A+c*p,r[1]=l*M+h*S+u*w,r[4]=l*g+h*E+u*b,r[7]=l*f+h*A+u*p,r[2]=d*M+m*S+_*w,r[5]=d*g+m*E+_*b,r[8]=d*f+m*A+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,m=l*r-a*c,_=e*u+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=u*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;var zt=yl,ho=new zt,fc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:hs,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var jt=Du();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,Nr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=us("canvas")),bi.width=t.width,bi.height=t.height;let s=bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,Gi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uo(s[a].image)):r.push(uo(s[a]))}else r=uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Uu=0,fo=new V,Ge=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=ke,a=gi,o=dn,c=qe,l=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=zs(),this.name="",this.source=new Gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=tl;Ge.DEFAULT_ANISOTROPY=1;var Ml=class Ml{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],_=c[9],M=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,A=(m+1)/2,w=(f+1)/2,b=(h+d)/4,p=(u+M)/4,y=(_+g)/4;return E>A&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=p/n):A>w?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(u-M)/S,this.z=(d-h)/S,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ml.prototype.isVector4=!0;var fe=Ml,Ur=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends Ur{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ds=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var na=class na{constructor(t,e,n,s,r,a,o,c,l,h,u,d,m,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,m,_,M,g)}set(t,e,n,s,r,a,o,c,l,h,u,d,m,_,M,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=_,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new na().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,_=o*h,M=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+_*l,e[5]=d-M*l,e[9]=-o*c,e[2]=M-d*l,e[6]=_+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,_=l*h,M=l*u;e[0]=d+M*o,e[4]=_*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=M+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,_=l*h,M=l*u;e[0]=d-M*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,m=a*u,_=o*h,M=o*u;e[0]=c*h,e[4]=_*l-m,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=m*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,_=o*c,M=o*l;e[0]=c*h,e[4]=M-d*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*u+_,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*c,m=a*l,_=o*c,M=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Vn.crossVectors(n,Ye),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Vn.crossVectors(n,Ye)),Vn.normalize(),Zs.crossVectors(Ye,Vn),s[0]=Vn.x,s[4]=Zs.x,s[8]=Ye.x,s[1]=Vn.y,s[5]=Zs.y,s[9]=Ye.y,s[2]=Vn.z,s[6]=Zs.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],_=n[2],M=n[6],g=n[10],f=n[14],S=n[3],E=n[7],A=n[11],w=n[15],b=s[0],p=s[4],y=s[8],I=s[12],R=s[1],N=s[5],k=s[9],D=s[13],F=s[2],H=s[6],K=s[10],z=s[14],Q=s[3],W=s[7],tt=s[11],pt=s[15];return r[0]=a*b+o*R+c*F+l*Q,r[4]=a*p+o*N+c*H+l*W,r[8]=a*y+o*k+c*K+l*tt,r[12]=a*I+o*D+c*z+l*pt,r[1]=h*b+u*R+d*F+m*Q,r[5]=h*p+u*N+d*H+m*W,r[9]=h*y+u*k+d*K+m*tt,r[13]=h*I+u*D+d*z+m*pt,r[2]=_*b+M*R+g*F+f*Q,r[6]=_*p+M*N+g*H+f*W,r[10]=_*y+M*k+g*K+f*tt,r[14]=_*I+M*D+g*z+f*pt,r[3]=S*b+E*R+A*F+w*Q,r[7]=S*p+E*N+A*H+w*W,r[11]=S*y+E*k+A*K+w*tt,r[15]=S*I+E*D+A*z+w*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],_=t[3],M=t[7],g=t[11],f=t[15],S=c*m-l*d,E=o*m-l*u,A=o*d-c*u,w=a*m-l*h,b=a*d-c*h,p=a*u-o*h;return e*(M*S-g*E+f*A)-n*(_*S-g*w+f*b)+s*(_*E-M*w+f*p)-r*(_*A-M*b+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],_=t[12],M=t[13],g=t[14],f=t[15],S=e*o-n*a,E=e*c-s*a,A=e*l-r*a,w=n*c-s*o,b=n*l-r*o,p=s*l-r*c,y=h*M-u*_,I=h*g-d*_,R=h*f-m*_,N=u*g-d*M,k=u*f-m*M,D=d*f-m*g,F=S*D-E*k+A*N+w*R-b*I+p*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*D-c*k+l*N)*H,t[1]=(s*k-n*D-r*N)*H,t[2]=(M*p-g*b+f*w)*H,t[3]=(d*b-u*p-m*w)*H,t[4]=(c*R-a*D-l*I)*H,t[5]=(e*D-s*R+r*I)*H,t[6]=(g*A-_*p-f*E)*H,t[7]=(h*p-d*A+m*E)*H,t[8]=(a*k-o*R+l*y)*H,t[9]=(n*R-e*k-r*y)*H,t[10]=(_*b-M*A+f*S)*H,t[11]=(u*A-h*b-m*S)*H,t[12]=(o*I-a*N-c*y)*H,t[13]=(e*N-n*I+s*y)*H,t[14]=(M*E-_*w-g*S)*H,t[15]=(h*w-u*E+d*S)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,m=r*h,_=r*u,M=a*h,g=a*u,f=o*u,S=c*l,E=c*h,A=c*u,w=n.x,b=n.y,p=n.z;return s[0]=(1-(M+f))*w,s[1]=(m+A)*w,s[2]=(_-E)*w,s[3]=0,s[4]=(m-A)*b,s[5]=(1-(d+f))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(_+E)*p,s[9]=(g-S)*p,s[10]=(1-(d+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ti.set(s[0],s[1],s[2]).length(),o=Ti.set(s[4],s[5],s[6]).length(),c=Ti.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let l=1/a,h=1/o,u=1/c;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=je,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(o===je)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===zi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(o===je)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===zi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};na.prototype.isMatrix4=!0;var _e=na,Ti=new V,sn=new _e,Fu=new V(0,0,0),Ou=new V(1,1,1),Vn=new V,Zs=new V,Ye=new V,mc=new _e,gc=new Sn,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bu=0,_c=new V,Ai=new Sn,In=new _e,$s=new V,is=new V,zu=new V,ku=new Sn,xc=new V(1,0,0),vc=new V(0,1,0),yc=new V(0,0,1),Mc={type:"added"},Gu={type:"removed"},wi={type:"childadded",child:null},po={type:"childremoved",child:null},mo=!0,go=!0,Ve=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Fn,n=new Sn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(is,$s,this.up):In.lookAt($s,is,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(In),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}};Ve.DEFAULT_UP=new V(0,1,0);var cn=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),f=this._getHandJoint(l,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},ai={h:0,s:0,l:0};function _o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Iu(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return jt.workingToColorSpace(Fe.copy(this),t),Math.round(te(Fe.r*255,0,255))*65536+Math.round(te(Fe.g*255,0,255))*256+Math.round(te(Fe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=ze){jt.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(ai),rn.s===0&&(rn.h=ai.h),ai.s===0&&(ai.h=rn.h);let n=lo(rn.h,ai.h,e),s=lo(rn.s,ai.s,e),r=lo(rn.l,ai.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Jt;Jt.NAMES=Th;var ps=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new V,Pn=new V,xo=new V,Ln=new V,Ei=new V,Ri=new V,Sc=new V,vo=new V,yo=new V,Mo=new V,So=new fe,bo=new fe,To=new fe,ms=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Pn.subVectors(n,e),xo.subVectors(t,e);let a=an.dot(an),o=an.dot(Pn),c=an.dot(xo),l=Pn.dot(Pn),h=Pn.dot(xo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return So.setScalar(0),bo.setScalar(0),To.setScalar(0),So.fromBufferAttribute(t,e),bo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(bo,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Pn.subVectors(t,e),an.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),an.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ei.subVectors(s,n),Ri.subVectors(r,n),vo.subVectors(t,n);let c=Ei.dot(vo),l=Ri.dot(vo);if(c<=0&&l<=0)return e.copy(n);yo.subVectors(t,s);let h=Ei.dot(yo),u=Ri.dot(yo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ei,a);Mo.subVectors(t,r);let m=Ei.dot(Mo),_=Ri.dot(Mo);if(_>=0&&m<=_)return e.copy(r);let M=m*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Ri,o);let g=h*_-m*u;if(g<=0&&u-h>=0&&m-_>=0)return Sc.subVectors(r,s),o=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector(Sc,o);let f=1/(g+M+d);return a=M*f,o=d*f,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ss),Qs.subVectors(this.max,ss),Ci.subVectors(t.a,ss),Ii.subVectors(t.b,ss),Pi.subVectors(t.c,ss),!Ao(Hu,Ci,Ii,Pi,Qs)))return!1;Hn.subVectors(Ii,Ci),Wn.subVectors(Pi,Ii),oi.subVectors(Ci,Pi);let e=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-oi.z,oi.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,oi.z,0,-oi.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-oi.y,oi.x,0];return Ao(e,Ci,Ii,Pi,Qs)?(js.crossVectors(Hn,Wn),e=[js.x,js.y,js.z],Ao(e,Ci,Ii,Pi,Qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new V,new V,new V,new V,new V,new V,new V,new V],on=new V,Ks=new qn,Ci=new V,Ii=new V,Pi=new V,Hn=new V,Wn=new V,oi=new V,ss=new V,Qs=new V,js=new V,li=new V,Hu=[1,0,0,0,1,0,0,0,1];function Ao(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ae=new V,tr=new $t,Wu=0,vn=class extends Mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lu(t,this.array)}};var gs=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _s=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xu=new qn,rs=new V,wo=new V,ui=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);let e=rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(wo)),this.expandByPoint(rs.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qu=0,Qe=new _e,Eo=new Ve,Li=new V,Je=new qn,as=new qn,mn=new V,er=new V,nr=new V,He=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?_s:gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Je.min),nr.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(Je.min,as.min),nr.addVectors(Je.max,as.max),Je.expandByPoint(er),Je.expandByPoint(nr)):(Je.expandByPoint(as.min),Je.expandByPoint(as.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)mn.fromBufferAttribute(o,l),c&&(Li.fromBufferAttribute(t,l),mn.add(Li)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new V,c[I]=new V;let h=new V,u=new V,d=new V,m=new $t,_=new $t,M=new $t,g=new V,f=new V;function S(I,R,N){l[I]=l[R]=l[N]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),m.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),M.fromBufferAttribute(r,N),u.sub(h),d.sub(h),_.sub(m),M.sub(m);let k=1/(_.x*M.y-M.x*_.y);isFinite(k)&&(g.copy(u).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(k),f.copy(d).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(k),o[I].add(g),o[R].add(g),o[N].add(g),c[I].add(f),c[R].add(f),c[N].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,R=E.length;I<R;++I){let N=E[I],k=N.start,D=N.count;for(let F=k,H=Math.min(t.count,k+D);F<H;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new V,w=new V,b=new V,p=new V;function y(I){b.fromBufferAttribute(s,I),p.copy(b);let R=o[I];A.copy(R),A.sub(b.multiplyScalar(b.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),w.crossVectors(p,R);let k=w.dot(c[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,k)}for(let I=0,R=n.count;I<R;++I)l[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),m=0,_=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*h;for(let f=0;f<h;f++)d[_++]=l[m++]}return new vn(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new V,Yu=new V,Ju=new zt,ln=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ro.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ju.getNormalMatrix(t),s=this.coplanarPoint(Ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,bn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=$i,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Nn=new V,Co=new V,ir=new V,sr=new V,xs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Co.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(Co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=sr.dot(this.direction),c=-sr.dot(ir),l=sr.lengthSq(),h=Math.abs(1-a*a),u,d,m,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let M=1/h;u*=M,d*=M,m=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Co).addScaledVector(ir,d),m}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,g=e.z-a.z,f=n.x-a.x,S=n.y-a.y,E=n.z-a.z,A=Math.abs(c),w=Math.abs(l),b=Math.abs(h),p,y,I,R,N,k,D,F,H,K,z,Q;if(A>=w&&A>=b?(I=c,k=u,H=_,Q=f,c>=0?(p=l,y=h,R=d,N=m,D=M,F=g,K=S,z=E):(p=h,y=l,R=m,N=d,D=g,F=M,K=E,z=S)):w>=b?(I=l,k=d,H=M,Q=S,l>=0?(p=h,y=c,R=m,N=u,D=g,F=_,K=E,z=f):(p=c,y=h,R=u,N=m,D=_,F=g,K=f,z=E)):(I=h,k=m,H=g,Q=E,h>=0?(p=c,y=l,R=u,N=d,D=_,F=M,K=f,z=S):(p=l,y=c,R=d,N=u,D=M,F=_,K=S,z=f)),I===0)return null;let W=p/I,tt=y/I,pt=1/I,yt=R-W*k,Vt=N-tt*k,Z=D-W*H,ut=F-tt*H,Mt=K-W*Q,Rt=z-tt*Q,ft=Mt*ut-Rt*Z,Bt=yt*Rt-Vt*Mt,he=Z*Vt-ut*yt;if(s){if(ft<0||Bt<0||he<0)return null}else if((ft<0||Bt<0||he<0)&&(ft>0||Bt>0||he>0))return null;let Pt=ft+Bt+he;if(Pt===0)return null;let Kt=pt*(ft*k+Bt*H+he*Q);return(Pt>0?Kt<0:Kt>0)?null:this.at(Kt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bc=new _e,ci=new xs,rr=new ui,Tc=new V,ar=new V,or=new V,lr=new V,Ac=new V,wc=new V,Ec=new V,cr=new $t,hr=new $t,ur=new $t,Io=new fe,dr=new fe,Rc=new V,fr=new V,Xe=class extends Ve{constructor(t=new He,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){dr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Io.fromBufferAttribute(a[l],e),o?dr.addScaledVector(Io,u):dr.addScaledVector(Io.sub(n),u))}n.add(dr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(rr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(rr,Tc)===null||ci.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(bc.copy(r).invert(),ci.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],f=a[g.materialIndex],S=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let A=S,w=E;A<w;A+=3){let b=o.getX(A),p=o.getX(A+1),y=o.getX(A+2);s=pr(this,f,t,n,l,h,u,b,p,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,f=M;g<f;g+=3){let S=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);s=pr(this,a,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],f=a[g.materialIndex],S=Math.max(g.start,m.start),E=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let A=S,w=E;A<w;A+=3){let b=A,p=A+1,y=A+2;s=pr(this,f,t,n,l,h,u,b,p,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=_,f=M;g<f;g+=3){let S=g,E=g+1,A=g+2;s=pr(this,a,t,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $u(i,t,e,n,s,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===jn,o),c===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fr);return l<e.near||l>e.far?null:{distance:l,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ar),i.getVertexAttribute("position",c,or),i.getVertexAttribute("position",l,lr);let h=$u(i,t,e,n,ar,or,lr,Rc);if(h){let u=new V;ms.getBarycoord(Rc,ar,or,lr,u),s&&(i.getVertexAttribute("uv",o,cr),i.getVertexAttribute("uv",c,hr),i.getVertexAttribute("uv",l,ur),h.uv=new $t().addScaledVector(cr,u.x).addScaledVector(hr,u.y).addScaledVector(ur,u.z)),r&&(i.getVertexAttribute("uv1",o,cr),i.getVertexAttribute("uv1",c,hr),i.getVertexAttribute("uv1",l,ur),h.uv1=new $t().addScaledVector(cr,u.x).addScaledVector(hr,u.y).addScaledVector(ur,u.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",c,wc),i.getVertexAttribute("normal",l,Ec),h.normal=new V().addScaledVector(Ac,u.x).addScaledVector(wc,u.y).addScaledVector(Ec,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};ms.getNormal(ar,or,lr,d.normal),h.face=d,h.barycoord=u}return h}var Wi=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ye,h=ye,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=new ui,Ku=new $t(.5,.5),mr=new V,Yn=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],_=r[8],M=r[9],g=r[10],f=r[11],S=r[12],E=r[13],A=r[14],w=r[15];if(s[0].setComponents(l-a,m-h,f-_,w-S).normalize(),s[1].setComponents(l+a,m+h,f+_,w+S).normalize(),s[2].setComponents(l+o,m+u,f+M,w+E).normalize(),s[3].setComponents(l-o,m-u,f-M,w-E).normalize(),n)s[4].setComponents(c,d,g,A).normalize(),s[5].setComponents(l-c,m-d,f-g,w-A).normalize();else if(s[4].setComponents(l-c,m-d,f-g,w-A).normalize(),e===je)s[5].setComponents(l+c,m+d,f+g,w+A).normalize();else if(e===zi)s[5].setComponents(c,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=Ku.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new _e,Or=class i{constructor(){this.coordinateSystem=je,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yn),n[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xi=class extends bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Br=new V,zr=new V,Ic=new _e,os=new xs,gr=new ui,Po=new V,Pc=new V,kr=class extends Ve{constructor(t=new He,e=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Br.fromBufferAttribute(e,s-1),zr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Br.distanceTo(zr);t.setAttribute("lineDistance",new de(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;Ic.copy(s).invert(),os.copy(t.ray).applyMatrix4(Ic);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=m,g=_-1;M<g;M+=l){let f=h.getX(M),S=h.getX(M+1),E=_r(this,t,os,c,f,S,M);E&&e.push(E)}if(this.isLineLoop){let M=h.getX(_-1),g=h.getX(m),f=_r(this,t,os,c,M,g,_-1);f&&e.push(f)}}else{let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let M=m,g=_-1;M<g;M+=l){let f=_r(this,t,os,c,M,M+1,M);f&&e.push(f)}if(this.isLineLoop){let M=_r(this,t,os,c,_-1,m,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _r(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Br.fromBufferAttribute(o,s),zr.fromBufferAttribute(o,r),e.distanceSqToSegment(Br,zr,Po,Pc)>n)return;Po.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Po);if(!(l<t.near||l>t.far))return{distance:l,point:Pc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lc=new V,Dc=new V,vs=class extends kr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lc.fromBufferAttribute(e,s),Dc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lc.distanceTo(Dc);t.setAttribute("lineDistance",new de(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ys=class extends Ge{constructor(t=[],e=Bn,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends Ge{constructor(t,e,n=hn,s,r,a,o=ye,c=ye,l,h=yn,u=1){if(h!==yn&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ms=class extends On{constructor(t,e=hn,n=Bn,s,r,a=ye,o=ye,c,l=yn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ss=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function _(M,g,f,S,E,A,w,b,p,y,I){let R=A/p,N=w/y,k=A/2,D=w/2,F=b/2,H=p+1,K=y+1,z=0,Q=0,W=new V;for(let tt=0;tt<K;tt++){let pt=tt*N-D;for(let yt=0;yt<H;yt++){let Vt=yt*R-k;W[M]=Vt*S,W[g]=pt*E,W[f]=F,l.push(W.x,W.y,W.z),W[M]=0,W[g]=0,W[f]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(yt/p),u.push(1-tt/y),z+=1}}for(let tt=0;tt<y;tt++)for(let pt=0;pt<p;pt++){let yt=d+pt+H*tt,Vt=d+pt+H*(tt+1),Z=d+(pt+1)+H*(tt+1),ut=d+(pt+1)+H*tt;c.push(yt,Vt,ut),c.push(Vt,Z,ut),Q+=6}o.addGroup(m,Q,I),m+=Q,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,m=[],_=[],M=[],g=[];for(let f=0;f<h;f++){let S=f*d-a;for(let E=0;E<l;E++){let A=E*u-r;_.push(A,-S,0),M.push(0,0,1),g.push(E/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){let E=S+l*f,A=S+l*(f+1),w=S+1+l*(f+1),b=S+1+l*f;m.push(E,A,b),m.push(A,w,b)}this.setIndex(m),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var bs=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new V,d=new V,m=[],_=[],M=[],g=[];for(let f=0;f<=n;f++){let S=[],E=f/n,A=a+E*o,w=t*Math.cos(A),b=Math.sqrt(t*t-w*w),p=0;f===0&&a===0?p=.5/e:f===n&&c===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let I=y/e,R=s+I*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),_.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),g.push(I+p,1-E),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let E=h[f][S+1],A=h[f][S],w=h[f+1][S],b=h[f+1][S+1];(f!==0||a>0)&&m.push(E,A,b),(f!==n-1||c<Math.PI)&&m.push(A,w,b)}this.setIndex(m),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class extends bn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function xi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nc(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=xi(i[e]);for(let s in n)t[s]=n[s]}return t}function Nc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Ah={clone:xi,merge:Oe},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xi(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gr=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},As=class extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vr=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hr=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Di(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $n=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wr=class extends $n{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uo:r=t,o=2*e-n;break;case Fo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uo:a=t,c=2*n-e;break;case Fo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,f=-d*g+2*d*M-d*_,S=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*_+1,E=(-1-m)*g+(1.5+m)*M+.5*_,A=m*g-m*M;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+S*a[l+w]+E*a[c+w]+A*a[u+w];return r}},Xr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},qr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yr=class extends $n{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),M=1-_;for(let g=0;g!==o;++g)r[g]=a[l+g]*M+a[c+g]*_;return r}let d=o*2,m=t-1;for(let _=0;_!==o;++_){let M=a[l+_],g=a[c+_],f=m*d+_*2,S=u[f],E=u[f+1],A=t*d+_*2,w=h[A],b=h[A+1],p=nd(n,e,S,w,s);r[_]=wh(p,M,E,b,g)}return r}};function wh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ed(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ed(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xr(t.settings)&&(n.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ls:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case Sr:e=this.InterpolantFactoryMethodSmooth;break;case Do:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return Sr;case this.InterpolantFactoryMethodBezier:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xr(this.settings)&&(Uc(this.settings.inTangents,t),Uc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xr(this.settings)&&(Fc(this.settings.inTangents,t),Fc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Cu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,m=u+n;for(let _=0;_!==n;++_){let M=e[u+_];if(M!==e[d+_]||M!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Lr;var Kn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=ls;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Jr.prototype.ValueTypeName="color";var Zr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Zr.prototype.ValueTypeName="number";var $r=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ws=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ls;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Kr.prototype.ValueTypeName="vector";var Qr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eh=new Qr,jr=class{constructor(t){this.manager=t!==void 0?t:Eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rs=class extends Es{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lo=new _e,Oc=new V,Bc=new V,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===zi||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vr=new V,yr=new Sn,gn=new V,Cs=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vr,yr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,yr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vr,yr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,yr,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xn=new V,zc=new $t,kc=new $t,Ze=class extends Cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,zc,kc),e.subVectors(kc,zc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var di=class extends Cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oo=class extends ta{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends Es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Oo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=-90,Ui=1,Ji=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Ni,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Ni,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ni,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ni,Ui,t,e);o.layers=this.layers,this.add(o);let c=new Ze(Ni,Ui,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Ni,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ea=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ml="\\[\\]\\.:\\/",id=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",sd="[^"+ml.replace("\\.","")+"]",rd=/((?:WC+[\/:])*)/.source.replace("WC",gl),ad=/(WCOD+)?/.source.replace("WCOD",sd),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),cd=new RegExp("^"+rd+ad+od+ld+"$"),hd=["material","materials","bones","map"],Mr=["__proto__","constructor","prototype"],Bo=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(id,"")}static parseTrackName(t){let e=cd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mr.includes(n)||Mr.includes(e.objectIndex)||Mr.includes(s)||Mr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Bo;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p0=new Float32Array(1);var Sl=class Sl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sl.prototype.isMatrix2=!0;var zo=Sl;function _l(i,t,e,n){let s=ud(n);switch(e){case al:return i*t;case Ls:return i*t/s.components*s.byteLength;case oa:return i*t/s.components*s.byteLength;case ei:return i*t*2/s.components*s.byteLength;case la:return i*t*2/s.components*s.byteLength;case ol:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case ca:return i*t*4/s.components*s.byteLength;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Us:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ha:case da:return Math.max(i,8)*Math.max(t,8)/2;case pa:case ma:case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case Os:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Ua:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bs:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ud(i){switch(i){case qe:case nl:return{byteLength:1,components:1};case Ki:case il:case un:return{byteLength:2,components:1};case ra:case aa:return{byteLength:2,components:4};case hn:case sa:case tn:return{byteLength:4,components:1};case sl:case rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fd(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,u),c.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let M=d[m],g=d[_];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++m,d[m]=g)}d.length=m+1;for(let _=0,M=d.length;_<M;_++){let g=d[_];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Rd=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Od=`#define PI 3.141592653589793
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
} // validated`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,af=`#ifdef USE_ANISOTROPY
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`uniform sampler2D dfgLUT;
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
}`,ff=`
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform float backgroundBlurriness;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:_d,alphatest_fragment:xd,alphatest_pars_fragment:vd,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:bd,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:wd,iridescence_fragment:Ed,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ld,color_fragment:Dd,color_pars_fragment:Nd,color_pars_vertex:Ud,color_vertex:Fd,common:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Vd,colorspace_fragment:Hd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Jd,envmap_physical_pars_fragment:af,envmap_vertex:Zd,fog_vertex:$d,fog_pars_vertex:Kd,fog_fragment:Qd,fog_pars_fragment:jd,gradientmap_pars_fragment:tf,lightmap_pars_fragment:ef,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:of,lights_toon_pars_fragment:lf,lights_phong_fragment:cf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:ff,lights_fragment_maps:pf,lights_fragment_end:mf,lightprobes_pars_fragment:gf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:yf,map_fragment:Mf,map_pars_fragment:Sf,map_particle_fragment:bf,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:wf,morphinstance_vertex:Ef,morphcolor_vertex:Rf,morphnormal_vertex:Cf,morphtarget_pars_vertex:If,morphtarget_vertex:Pf,normal_fragment_begin:Lf,normal_fragment_maps:Df,normal_pars_fragment:Nf,normal_pars_vertex:Uf,normal_vertex:Ff,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:Gf,opaque_fragment:Vf,packing:Hf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:qf,dithering_pars_fragment:Yf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Kf,shadowmap_vertex:Qf,shadowmask_pars_fragment:jf,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:op,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:dp,worldpos_vertex:fp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:_p,cube_vert:xp,cube_frag:vp,depth_vert:yp,depth_frag:Mp,distance_vert:Sp,distance_frag:bp,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:wp,linedashed_frag:Ep,meshbasic_vert:Rp,meshbasic_frag:Cp,meshlambert_vert:Ip,meshlambert_frag:Pp,meshmatcap_vert:Lp,meshmatcap_frag:Dp,meshnormal_vert:Np,meshnormal_frag:Up,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:zp,meshtoon_vert:kp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Hp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},Vs=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:pi});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=ke),new Ji(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ji(1,10,null),this._boxMesh=new Xe(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bn||t.mapping===ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xa(i,t,e){return new Vs(i,{minFilter:gi,generateMipmaps:t,type:un,colorSpace:cs,depthBuffer:e})}function ji(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:We,blending:pi,depthTest:!1,depthWrite:!1})}function Rh(i){return ji(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ch(i){return ji(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jp=256,Ih=256,Zp=512,Al=class{constructor(t){this._cubeMapGenerator=new Wa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ga(6/r),16),Jp),o=Math.min(2*a,Ih),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xa(a,!1,!1),n.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$p());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bn||t.mapping===ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Ih),Zp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $p(){return ji("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Cn={basic:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Oe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Oe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Oe([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Oe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Oe([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Oe([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Oe([_t.common,_t.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Oe([_t.lights,_t.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Cn.physical={uniforms:Oe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Va={r:0,b:0,g:0},Kp=new _e,$h=new zt;$h.set(-1,0,0,0,1,0,0,0,1);function Qp(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,m=new WeakMap,_=null;function M(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Bn||p===ti||p===Is||p===Ps)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,p=m.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(w,p));let y=w.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==y){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Al(i)),p.renderTarget=_.fromTexture(b,y,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function f(w){let b=!1,p=M(w);p===null?E(a,o):p&&p.isColor&&(E(p,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,b){let p=M(b);p&&p.isCubeTexture?(l===void 0&&(l=new Xe(new Jn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:xi(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($h),l.material.toneMapped=jt.getTransfer(p.colorSpace)!==ae,(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Xe(new Zn(2,2),new Tn({name:"BackgroundMaterial",uniforms:xi(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=jt.getTransfer(p.colorSpace)!==ae,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function E(w,b){w.getRGB(Va,pl(i)),e.buffers.color.setClear(Va.r,Va.g,Va.b,b,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:f,addToRenderList:S,dispose:A}}function jp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,k,D,F,H){let K=!1,z=u(N,F,D,k);r!==z&&(r=z,l(r.object)),K=m(N,F,D,H),K&&_(N,F,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,A(N,k,D,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,D,F){let H=F.wireframe===!0,K=n[k.id];K===void 0&&(K={},n[k.id]=K);let z=N.isInstancedMesh===!0?N.id:0,Q=K[z];Q===void 0&&(Q={},K[z]=Q);let W=Q[D.id];W===void 0&&(W={},Q[D.id]=W);let tt=W[H];return tt===void 0&&(tt=d(c()),W[H]=tt),tt}function d(N){let k=[],D=[],F=[];for(let H=0;H<e;H++)k[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:F,object:N,attributes:{},index:null}}function m(N,k,D,F){let H=r.attributes,K=k.attributes,z=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=H[W],yt=K[W];if(yt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function _(N,k,D,F){let H={},K=k.attributes,z=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let pt=K[W];pt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor));let yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),H[W]=yt,z++}r.attributes=H,r.attributesNum=z,r.index=F}function M(){let N=r.newAttributes;for(let k=0,D=N.length;k<D;k++)N[k]=0}function g(N){f(N,0)}function f(N,k){let D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),H[N]!==k&&(i.vertexAttribDivisor(N,k),H[N]=k)}function S(){let N=r.newAttributes,k=r.enabledAttributes;for(let D=0,F=k.length;D<F;D++)k[D]!==N[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function E(N,k,D,F,H,K,z){z===!0?i.vertexAttribIPointer(N,k,D,H,K):i.vertexAttribPointer(N,k,D,F,H,K)}function A(N,k,D,F){M();let H=F.attributes,K=D.getAttributes(),z=k.defaultAttributeValues;for(let Q in K){let W=K[Q];if(W.location>=0){let tt=H[Q];if(tt===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let pt=tt.normalized,yt=tt.itemSize,Vt=t.get(tt);if(Vt===void 0)continue;let Z=Vt.buffer,ut=Vt.type,Mt=Vt.bytesPerElement,Rt=ut===i.INT||ut===i.UNSIGNED_INT||tt.gpuType===sa;if(tt.isInterleavedBufferAttribute){let ft=tt.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,he=tt.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)f(W.location+Pt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Pt=0;Pt<W.locationSize;Pt++)E(W.location+Pt,yt/W.locationSize,ut,pt,Bt*Mt,(he+yt/W.locationSize*Pt)*Mt,Rt)}else{if(tt.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)f(W.location+ft,tt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<W.locationSize;ft++)g(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ft=0;ft<W.locationSize;ft++)E(W.location+ft,yt/W.locationSize,ut,pt,yt*Mt,yt/W.locationSize*ft*Mt,Rt)}}else if(z!==void 0){let pt=z[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(W.location,pt);break;case 3:i.vertexAttrib3fv(W.location,pt);break;case 4:i.vertexAttrib4fv(W.location,pt);break;default:i.vertexAttrib1fv(W.location,pt)}}}}S()}function w(){I();for(let N in n){let k=n[N];for(let D in k){let F=k[D];for(let H in F){let K=F[H];for(let z in K)h(K[z].object),delete K[z];delete F[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let D in k){let F=k[D];for(let H in F){let K=F[H];for(let z in K)h(K[z].object),delete K[z];delete F[H]}}delete n[N.id]}function p(N){for(let k in n){let D=n[k];for(let F in D){let H=D[F];if(H[N.id]===void 0)continue;let K=H[N.id];for(let z in K)h(K[z].object),delete K[z];delete H[N.id]}}}function y(N){for(let k in n){let D=n[k],F=N.isInstancedMesh===!0?N.id:0,H=D[F];if(H!==void 0){for(let K in H){let z=H[K];for(let Q in z)h(z[Q].object),delete z[Q];delete H[K]}delete D[F],Object.keys(D).length===0&&delete n[k]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function tm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let m=0;m<h;m++)d+=l[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function em(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==dn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==qe&&p!==tn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Dt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:A,maxSamples:w,samples:b}}function nm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let _=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,E=S*4,A=f.clippingState||null;c.value=A,A=h(_,d,E,m);for(let w=0;w!==E;++w)A[w]=e[w];f.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,_){let M=u!==null?u.length:0,g=null;if(M!==0){if(g=c.value,_!==!0||g===null){let f=m+M*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,A=m;E!==M;++E,A+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(g,A),g[A+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Ph=256,im=3,sm=20,Kh=256,Qh=16,rm=3,am=new V,om=new Jt,qa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=am}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(om));let g=new Ji(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ph,Ga(t))}_fromTexture(t,e){t.mapping===Bn||t.mapping===ti?this._setSize(t.image.length===0?Ph:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xa(t,!1,!1),n=Math.log2(t)-im;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lm(),this._integrationMaterial=cm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Kh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lm(){return ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function cm(){return ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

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
	`)}function hm(){return ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sm}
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
	`)}function um(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Is||m===Ps)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Vs(_.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===Is||m===Ps,M=m===Bn||m===ti;if(_||M){let g=e.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new qa(i)),g=_?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return _&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new qa(i)),g=_?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,m){return m===Is?d.mapping=Bn:m===Ps&&(d.mapping=ti),d}function c(d){let m=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&m++;return m===_}function l(d){let m=d.target;m.removeEventListener("dispose",l);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function u(_){let M=_.index,g=_.attributes.position,f=0;if(g===void 0)return;let S=M!==null?M.count:g.count-1,E=g.count>=65535?_s:gs,A=new E(Math.ceil(S/3)*6,1),w=A.array;if(M!==null){let p=M.array;f=M.version;for(let y=0,I=0;y<S;y+=3){let R=p[y+0],N=p[y+1],k=p[y+2];w[I++]=R,w[I++]=N,w[I++]=N,w[I++]=k,w[I++]=k,w[I++]=R}}else{f=g.version;for(let p=0,y=0;p<S;p+=3){let I=p+0,R=p+1,N=p+2;w[y++]=I,w[y++]=R,w[y++]=R,w[y++]=N,w[y++]=N,w[y++]=I}}A.version=f;let b=r.get(_);b&&t.remove(b),r.set(_,A)}function d(_){let M=r.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&u(_)}else u(_);return r.get(_)}function m(){for(let _ in s){let M=s[_].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:m}}function pm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let M=0;for(let g=0;g<m;g++)M+=d[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function mm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gm(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;m===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let A=o.attributes.position.count*E,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*w*4*u),p=new ds(b,A,w,u);p.type=tn,p.needsUpdate=!0;let y=E*4;for(let R=0;R<u;R++){let N=g[R],k=f[R],D=S[R],F=A*w*4*R;for(let H=0;H<N.count;H++){let K=H*y;m===!0&&(s.fromBufferAttribute(N,H),b[F+K+0]=s.x,b[F+K+1]=s.y,b[F+K+2]=s.z,b[F+K+3]=0),_===!0&&(s.fromBufferAttribute(k,H),b[F+K+4]=s.x,b[F+K+5]=s.y,b[F+K+6]=s.z,b[F+K+7]=0),M===!0&&(s.fromBufferAttribute(D,H),b[F+K+8]=s.x,b[F+K+9]=s.y,b[F+K+10]=s.z,b[F+K+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new $t(A,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _m(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var xm={[Yo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Ko]:"CUSTOM_TONE_MAPPING"};function vm(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new He;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),m=new di(-1,1,1,-1,0,1),_=null,M=null,g=!1,f,S=null,E=[],A=!1,w=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),c!==null&&c.setSize(b,p);for(let y=0;y<E.length;y++){let I=E[y];I.setSize&&I.setSize(b,p)}},this.setEffects=function(b){E=b,A=E.length>0&&E[0].isRenderPass===!0;let p=a.width,y=a.height;E.length>0&&o===null&&(o=new $e(p,y,{type:un,depthBuffer:!1,stencilBuffer:!1}),c=new $e(p,y,{type:un,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new On(p,y),r===!0&&(l.format=En,l.type=_i)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(p,y),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(b,p){if(g||b.toneMapping===wn&&E.length===0)return!1;if(S=p,p!==null){let y=p.width,I=p.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return A===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=wn,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=f,g=!0;let p=performance.now(),y=(p-w)/1e3;w=p;let I=a,R=o;for(let N=0;N<E.length;N++){let k=E[N];k.enabled!==!1&&(k.render(b,R,I,y),k.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,u.defines={},jt.getTransfer(_)===ae&&(u.defines.SRGB_TRANSFER="");let N=xm[M];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(S),b.render(d,m),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jh=new Ge,tu=new On(1,1),eu=new Ms(1),nu=new ds,iu=new Fr,su=new ys,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Ce(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Ce(e,n)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Ce(e,n)}}function Em(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Za(i){return i.version===0&&(i.compareFunction=hl,i.needsUpdate=!0),i}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Za(tu):r=jh,e.setTexture2D(t||r,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Za(eu):r=su,e.setTextureCube(t||r,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function zm(i){switch(i){case 5126:return ym;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return Tm;case 35675:return Am;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}function km(i,t){i.uniform1fv(this.addr,t)}function Gm(i,t){let e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){let e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){let e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Wm(i,t){let e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xm(i,t){let e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qm(i,t){let e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ym(i,t){i.uniform1iv(this.addr,t)}function Jm(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function $m(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Za(tu):a=jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function ig(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Za(eu):a=su;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sg(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function rg(i){switch(i){case 5126:return km;case 35664:return Gm;case 35665:return Vm;case 35666:return Hm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Jm;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Km;case 36294:return Qm;case 36295:return jm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function ag(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Oh(e,l===void 0?new wl(o,i,t):new El(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rl(o),Oh(e,u)),e=u}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ag(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var og=37297,lg=0;function cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zh=new zt;function hg(i){jt._getMatrix(zh,jt.workingColorSpace,i);let t=`mat3( ${zh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case hs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cg(i.getShaderSource(t),o)}else return r}function ug(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dg={[Yo]:"Linear",[Jo]:"Reinhard",[Zo]:"Cineon",[$o]:"ACESFilmic",[Qo]:"AgX",[jo]:"Neutral",[Ko]:"Custom"};function fg(i,t){let e=dg[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new V;function pg(){jt.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function gg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function Gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(xg,vg)}function vg(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cl(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(yg,Mg)}function Mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sg={[fi]:"SHADOWMAP_TYPE_PCF",[Zi]:"SHADOWMAP_TYPE_VSM"};function bg(i){return Sg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tg={[ti]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[qo]:"ENVMAP_BLENDING_MULTIPLY",[lh]:"ENVMAP_BLENDING_MIX",[ch]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Rg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=bg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ag(e),u=Eg(e),d=mg(e),m=gg(r),_=s.createProgram(),M,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(M=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),g=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==wn?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=Cl(a),a=Gh(a,e),a=Vh(a,e),o=Cl(o),o=Gh(o,e),o=Vh(o,e),a=Hh(a),o=Hh(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=f+M+a,E=f+g+o,A=Bh(s,s.VERTEX_SHADER,S),w=Bh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,A),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(w)||"",F=N.trim(),H=k.trim(),K=D.trim(),z=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{let W=kh(s,A,"vertex"),tt=kh(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+tt)}else F!==""?Dt("WebGLProgram: Program Info Log:",F):(H===""||K==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:F,vertexShader:{log:H,prefix:M},fragmentShader:{log:K,prefix:g}})}s.deleteShader(A),s.deleteShader(w),p=new Qi(s,_),y=_g(s,_)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,og)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var Cg=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}};function Ig(i){return i===ei||i===Os||i===Bs}function Pg(i,t,e,n,s,r){let a=new fs,o=new Il,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function _(p,y,I,R,N,k){let D=R.fog,F=N.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||H,K),Q=d[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Dt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=tt!==void 0?tt.length:0,yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let Vt,Z,ut,Mt;if(Q){let gt=Cn[Q];Vt=gt.vertexShader,Z=gt.fragmentShader}else{Vt=p.vertexShader,Z=p.fragmentShader;let gt=o.getVertexShaderStage(p),Wt=o.getFragmentShaderStage(p);o.update(p,gt,Wt),ut=gt.id,Mt=Wt.id}let Rt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Bt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Pt=!!p.map,Kt=!!p.matcap,oe=!!z,qt=oe&&z.isPMREMTexture===!0,xe=!!p.aoMap,X=!!p.lightMap,vt=!!p.bumpMap&&p.wireframe===!1,St=!!p.normalMap,Gt=!!p.displacementMap,kt=!!p.emissiveMap,ee=!!p.metalnessMap,se=!!p.roughnessMap,ie=p.anisotropy>0,L=p.clearcoat>0,ve=p.diffuseRoughness>0,Yt=p.dispersion>0,Lt=p.retroreflectivity>0,st=p.iridescence>0,le=p.sheen>0,It=p.transmission>0,Nt=ie&&!!p.anisotropyMap,T=L&&!!p.clearcoatMap,x=L&&!!p.clearcoatNormalMap,O=L&&!!p.clearcoatRoughnessMap,et=ve&&!!p.diffuseRoughnessMap,j=st&&!!p.iridescenceMap,at=st&&!!p.iridescenceThicknessMap,lt=le&&!!p.sheenColorMap,J=le&&!!p.sheenRoughnessMap,$=!!p.specularMap,ot=!!p.specularColorMap,bt=!!p.specularIntensityMap,C=It&&!!p.transmissionMap,Y=It&&!!p.thicknessMap,nt=!!p.gradientMap,rt=!!p.alphaMap,dt=p.alphaTest>0,mt=!!p.alphaHash,Ut=!!p.extensions,it=wn;p.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ht=qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Et={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Vt,fragmentShader:Z,defines:p.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&N.instanceColor!==null,instancingMorph:Bt&&N.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:Kt,envMap:oe,envMapMode:oe&&z.mapping,envMapPMREM:qt,envMapMaxLod:qt?Ht.length-1:null,envMapSize:qt?Ht[0].width:null,aoMap:xe,lightMap:X,bumpMap:vt,normalMap:St,displacementMap:Gt,emissiveMap:kt,normalMapObjectSpace:St&&p.normalMapType===dh,normalMapTangentSpace:St&&p.normalMapType===ka,packedNormalMap:St&&p.normalMapType===ka&&Ig(p.normalMap.format),metalnessMap:ee,roughnessMap:se,anisotropy:ie,anisotropyMap:Nt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:ve,diffuseRoughnessMap:et,dispersion:Yt,retroreflection:Lt,iridescence:st,iridescenceMap:j,iridescenceThicknessMap:at,sheen:le,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:$,specularColorMap:ot,specularIntensityMap:bt,transmission:It,transmissionMap:C,thicknessMap:Y,gradientMap:nt,opaque:p.transparent===!1&&p.blending===$i&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:dt,alphaHash:mt,combine:p.combine,mapUv:Pt&&m(p.map.channel),aoMapUv:xe&&m(p.aoMap.channel),lightMapUv:X&&m(p.lightMap.channel),bumpMapUv:vt&&m(p.bumpMap.channel),normalMapUv:St&&m(p.normalMap.channel),displacementMapUv:Gt&&m(p.displacementMap.channel),emissiveMapUv:kt&&m(p.emissiveMap.channel),metalnessMapUv:ee&&m(p.metalnessMap.channel),roughnessMapUv:se&&m(p.roughnessMap.channel),anisotropyMapUv:Nt&&m(p.anisotropyMap.channel),clearcoatMapUv:T&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(p.sheenRoughnessMap.channel),specularMapUv:$&&m(p.specularMap.channel),specularColorMapUv:ot&&m(p.specularColorMap.channel),specularIntensityMapUv:bt&&m(p.specularIntensityMap.channel),transmissionMapUv:C&&m(p.transmissionMap.channel),thicknessMapUv:Y&&m(p.thicknessMap.channel),alphaMapUv:rt&&m(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(St||ie),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Pt||rt),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&St===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:yt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&jt.getTransfer(p.map.colorSpace)===ae,decodeVideoTextureEmissive:kt&&p.emissiveMap.isVideoTexture===!0&&jt.getTransfer(p.emissiveMap.colorSpace)===ae,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===An,flipSided:p.side===We,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ut&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&p.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function M(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)y.push(I),y.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(y,p),f(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function f(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let y=d[p.type],I;if(y){let R=Cn[y];I=Ah.clone(R.uniforms)}else I=p.uniforms;return I}function E(p,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new Rg(i,y,p,s),l.push(I),h.set(y,I)),I}function A(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:w,programs:l,dispose:b}}function Lg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,M,g,f){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:f},i[t]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=_,S.materialVariant=a(d),S.groupOrder=M,S.renderOrder=d.renderOrder,S.z=g,S.group=f),t++,S}function c(d,m,_,M,g,f,S){S.reversedDepth===!0&&(g=-g);let E=o(d,m,_,M,g,f);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(d,m,_,M,g,f){let S=o(d,m,_,M,g,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,m){e.length>1&&e.sort(d||Dg),n.length>1&&n.sort(m||Xh),s.length>1&&s.sort(m||Xh)}function u(){for(let d=t,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Jt};break;case"SpotLight":e={position:new V,direction:new V,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Og=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zg(i){let t=new Ug,e=Fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new _e,a=new _e;function o(l){let h=0,u=0,d=0,m=0,_=0,M=0,g=0,f=0,S=0,E=0,A=0,w=0,b=0,p=0,y=0,I=0;l.sort(Bg);for(let N=0,k=l.length;N<k;N++){let D=l[N],F=D.color,H=D.intensity,K=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ei?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,tt=e.get(D);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=tt,n.sunShadowMap[_]=z;let pt=W.getViewportCount();for(let yt=0;yt<pt;yt++)n.sunShadowMatrix[M+yt]=W.getMatrix(yt),n.sunShadowCascade[M+yt]=W._cascadeData[yt];M+=pt,_++}n.sun[m]=Q,m++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,tt=e.get(D);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=Q,g++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(F).multiplyScalar(H),Q.distance=K,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[S]=Q;let W=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,W.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[S]=W.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[S]=tt,n.spotShadowMap[S]=z,p++}S++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(F).multiplyScalar(H),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Q,E++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let W=D.shadow,tt=e.get(D);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[f]=tt,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=D.shadow.matrix,b++}n.point[f]=Q,f++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(H),Q.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[A]=Q,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==m||R.directionalLength!==g||R.pointLength!==f||R.spotLength!==S||R.rectAreaLength!==E||R.hemiLength!==A||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=g,n.spot.length=S,n.rectArea.length=E,n.point.length=f,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,R.sunLength=m,R.directionalLength=g,R.pointLength=f,R.spotLength=S,R.rectAreaLength=E,R.hemiLength=A,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=y,n.version=Og++)}function c(l,h){let u=0,d=0,m=0,_=0,M=0,g=0,f=h.matrixWorldInverse;for(let S=0,E=l.length;S<E;S++){let A=l[S];if(A.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(f),u++}else if(A.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(A.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(A.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(A.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),m++}else if(A.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Yh(i){let t=new zg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function kg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yh(i),t.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`,Hg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Wg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Jh=new _e,ks=new V,Tl=new V;function Xg(i,t,e){let n=new Yn,s=new $t,r=new $t,a=new fe,o=new Vr,c=new Hr,l={},h=e.maxTextureSize,u={[jn]:We,[We]:jn,[An]:An},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Gg,fragmentShader:Vg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new He;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Xe(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let f=this.type;this.render=function(b,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Hc&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=f!==this.type;D&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=b.length;F<H;F++){let K=b[F],z=K.shadow;if(z===void 0){Dt("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zi){if(K.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $e(s.x,s.y,{format:ei,type:un,minFilter:ke,magFilter:ke,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new On(s.x,s.y,tn),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=yn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye}else K.isPointLight?(z.map=new Vs(s.x),z.map.depthTexture=new Ms(s.x,hn)):(z.map=new $e(s.x,s.y),z.map.depthTexture=new On(s.x,s.y,hn)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=yn,this.type===fi?(z.map.depthTexture.compareFunction=W?cl:ll,z.map.depthTexture.minFilter=ke,z.map.depthTexture.magFilter=ke):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,y);let pt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let yt=0;yt<tt;yt++){let Vt=z.getCamera(yt);if(K.isPointLight){let Z=z.camera,ut=z.matrix,Mt=K.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),ks.setFromMatrixPosition(K.matrixWorld),Z.position.copy(ks),Tl.copy(Z.position),Tl.add(Hg[yt]),Z.up.copy(Wg[yt]),Z.lookAt(Tl),Z.updateMatrixWorld(),ut.makeTranslation(-ks.x,-ks.y,-ks.z),Jh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Jh,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(yt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=z.getFrustum(yt),A(p,y,Vt,K,pt,this.type)}z.isPointLightShadow!==!0&&this.type===Zi&&S(z,y),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,N)};function S(b,p){let y=t.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new $e(s.x,s.y,{format:ei,type:un}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,y,d,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,y,m,M,null)}function E(b,p,y,I){let R=null,N=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=R.uuid,D=p.uuid,F=l[k];F===void 0&&(F={},l[k]=F);let H=F[D];H===void 0&&(H=R.clone(),F[D]=H,p.addEventListener("dispose",w)),R=H}if(R.visible=p.visible,R.wireframe=p.wireframe,I===Zi?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=y}return R}function A(b,p,y,I,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Zi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let F=t.update(b),H=b.material;if(Array.isArray(H)){let K=F.groups;for(let z=0,Q=K.length;z<Q;z++){let W=K[z],tt=H[W.materialIndex];if(tt&&tt.visible){let pt=E(b,tt,I,N);b.onBeforeShadow(i,b,p,y,F,pt,W),i.renderBufferDirect(y,null,F,pt,b,W),b.onAfterShadow(i,b,p,y,F,pt,W)}}}else if(H.visible){let K=E(b,H,I,N);b.onBeforeShadow(i,b,p,y,F,K,null),i.renderBufferDirect(y,null,F,K,b,null),b.onAfterShadow(i,b,p,y,F,K,null)}}let D=b.children;for(let F=0,H=D.length;F<H;F++)A(D[F],p,y,I,R,N)}function w(b){b.target.removeEventListener("dispose",w);for(let y in l){let I=l[y],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function qg(i,t){function e(){let C=!1,Y=new fe,nt=null,rt=new fe(0,0,0,0);return{setMask:function(dt){nt!==dt&&!C&&(i.colorMask(dt,dt,dt,dt),nt=dt)},setLocked:function(dt){C=dt},setClear:function(dt,mt,Ut,it,Ht){Ht===!0&&(dt*=it,mt*=it,Ut*=it),Y.set(dt,mt,Ut,it),rt.equals(Y)===!1&&(i.clearColor(dt,mt,Ut,it),rt.copy(Y))},reset:function(){C=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,nt=null,rt=null,dt=null;return{setReversed:function(mt){if(Y!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(mt){mt?ft(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!C&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(Y&&(mt=bh[mt]),rt!==mt){switch(mt){case Tr:i.depthFunc(i.NEVER);break;case Ar:i.depthFunc(i.ALWAYS);break;case wr:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Er:i.depthFunc(i.EQUAL);break;case Rr:i.depthFunc(i.GEQUAL);break;case Cr:i.depthFunc(i.GREATER);break;case Ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){C=mt},setClear:function(mt){dt!==mt&&(dt=mt,Y&&(mt=1-mt),i.clearDepth(mt))},reset:function(){C=!1,nt=null,rt=null,dt=null,Y=!1}}}function s(){let C=!1,Y=null,nt=null,rt=null,dt=null,mt=null,Ut=null,it=null,Ht=null;return{setTest:function(Et){C||(Et?ft(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Et){Y!==Et&&!C&&(i.stencilMask(Et),Y=Et)},setFunc:function(Et,gt,Wt){(nt!==Et||rt!==gt||dt!==Wt)&&(i.stencilFunc(Et,gt,Wt),nt=Et,rt=gt,dt=Wt)},setOp:function(Et,gt,Wt){(mt!==Et||Ut!==gt||it!==Wt)&&(i.stencilOp(Et,gt,Wt),mt=Et,Ut=gt,it=Wt)},setLocked:function(Et){C=Et},setClear:function(Et){Ht!==Et&&(i.clearStencil(Et),Ht=Et)},reset:function(){C=!1,Y=null,nt=null,rt=null,dt=null,mt=null,Ut=null,it=null,Ht=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},m=new WeakMap,_=[],M=null,g=!1,f=null,S=null,E=null,A=null,w=null,b=null,p=null,y=new Jt(0,0,0),I=0,R=!1,N=null,k=null,D=null,F=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Q>=2);let tt=null,pt={},yt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Z=new fe().fromArray(yt),ut=new fe().fromArray(Vt);function Mt(C,Y,nt,rt){let dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(C,mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<nt;Ut++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Y+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}let Rt={};Rt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Oi),St(!1),Gt(ko),ft(i.CULL_FACE),X(pi);function ft(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Bt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function he(C,Y){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[C]===Y?!1:(i.bindFramebuffer(C,Y),d[C]=Y,!0)}function Pt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function Kt(C,Y){let nt=_,rt=!1;if(C){nt=m.get(Y),nt===void 0&&(nt=[],m.set(Y,nt));let dt=C.textures;if(nt.length!==dt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=dt.length;mt<Ut;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=dt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function oe(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let qt={[mi]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};qt[Yc]=i.MIN,qt[Jc]=i.MAX;let xe={[Zc]:i.ZERO,[$c]:i.ONE,[Kc]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[jc]:i.DST_ALPHA,[Qc]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function X(C,Y,nt,rt,dt,mt,Ut,it,Ht,Et){if(C===pi){g===!0&&(Bt(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),C!==Wc){if(C!==f||Et!==R){if((S!==mi||w!==mi)&&(i.blendEquation(i.FUNC_ADD),S=mi,w=mi),Et)switch(C){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",C);break}else switch(C){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vo:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ho:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",C);break}E=null,A=null,b=null,p=null,y.set(0,0,0),I=0,f=C,R=Et}return}dt=dt||Y,mt=mt||nt,Ut=Ut||rt,(Y!==S||dt!==w)&&(i.blendEquationSeparate(qt[Y],qt[dt]),S=Y,w=dt),(nt!==E||rt!==A||mt!==b||Ut!==p)&&(i.blendFuncSeparate(xe[nt],xe[rt],xe[mt],xe[Ut]),E=nt,A=rt,b=mt,p=Ut),(it.equals(y)===!1||Ht!==I)&&(i.blendColor(it.r,it.g,it.b,Ht),y.copy(it),I=Ht),f=C,R=!1}function vt(C,Y){C.side===An?Bt(i.CULL_FACE):ft(i.CULL_FACE);let nt=C.side===We;Y&&(nt=!nt),St(nt),C.blending===$i&&C.transparent===!1?X(pi):X(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Gt(C){C!==Gc?(ft(i.CULL_FACE),C!==k&&(C===ko?i.cullFace(i.BACK):C===Vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),k=C}function kt(C){C!==D&&(z&&i.lineWidth(C),D=C)}function ee(C,Y,nt){C?(ft(i.POLYGON_OFFSET_FILL),(F!==Y||H!==nt)&&(F=Y,H=nt,a.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):Bt(i.POLYGON_OFFSET_FILL)}function se(C){C?ft(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ie(C){C===void 0&&(C=i.TEXTURE0+K-1),tt!==C&&(i.activeTexture(C),tt=C)}function L(C,Y,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+K-1:nt=tt);let rt=pt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},pt[nt]=rt),(rt.type!==C||rt.texture!==Y)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(C,Y||Rt[C]),rt.type=C,rt.texture=Y)}function ve(){let C=pt[tt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function st(){try{i.texSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function le(){try{i.texSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function et(){try{i.texImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function at(C,Y){u[C]!==Y&&(i.pixelStorei(C,Y),u[C]=Y)}function lt(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){ut.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ut.copy(C))}function $(C,Y){let nt=l.get(Y);nt===void 0&&(nt=new WeakMap,l.set(Y,nt));let rt=nt.get(C);rt===void 0&&(rt=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,rt,rt),nt.set(C,rt))}function ot(C,Y,nt){let dt=l.get(Y).get(C);c[dt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,nt),c[dt]=nt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},d={},c={},m=new WeakMap,_=[],M=null,g=!1,f=null,S=null,E=null,A=null,w=null,b=null,p=null,y=new Jt(0,0,0),I=0,R=!1,N=null,k=null,D=null,F=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Bt,bindFramebuffer:he,getBoundFramebuffer:Pt,drawBuffers:Kt,useProgram:oe,setBlending:X,setMaterial:vt,setFlipSided:St,setCullFace:Gt,setLineWidth:kt,setPolygonOffset:ee,setScissorTest:se,activeTexture:ie,bindTexture:L,unbindTexture:ve,compressedTexImage2D:Yt,compressedTexImage3D:Lt,texImage2D:O,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ot,texStorage2D:T,texStorage3D:x,texSubImage2D:st,texSubImage3D:le,compressedTexSubImage2D:It,compressedTexSubImage3D:Nt,scissor:lt,viewport:J,reset:bt}}function Yg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,d,m=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,x){return g?new OffscreenCanvas(T,x):us("canvas")}function S(T,x,O){let et=1,j=Nt(T);if((j.width>O||j.height>O)&&(et=O/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(et*j.width),lt=Math.floor(et*j.height);d===void 0&&(d=f(at,lt));let J=x?f(at,lt):d;return J.width=at,J.height=lt,J.getContext("2d").drawImage(T,0,0,at,lt),Dt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+lt+")."),J}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function E(T){return T.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,O,et,j,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),O===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),x===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),O===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),O===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let $=at?hs:jt.getTransfer(j);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=$===ae?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),O===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(T,x){let O;return T?x===null||x===hn||x===_i?O=i.DEPTH24_STENCIL8:x===tn?O=i.DEPTH32F_STENCIL8:x===Ki&&(O=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hn||x===_i?O=i.DEPTH_COMPONENT24:x===tn?O=i.DEPTH_COMPONENT32F:x===Ki&&(O=i.DEPTH_COMPONENT16),O}function y(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==ye&&T.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function I(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function N(T){D(T.target)}function k(T){F(T.target)}function D(T){T.removeEventListener("dispose",N),R(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function F(T){T.removeEventListener("dispose",k),R(T),Q(T)}function H(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?F(x):D(x))}_.clear(),u.clear()}function K(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,et=m.get(O);if(et){let j=et[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(T),Object.keys(et).length===0&&m.delete(O)}n.remove(T)}function z(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,et=m.get(O);delete et[x.__cacheKey],a.memory.textures--}function Q(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&D(O),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let at=0;at<x.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[j][at]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=T.textures;for(let j=0,at=et.length;j<at;j++){let lt=n.get(et[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(T)}let W=0;function tt(){W=0}function pt(){return W}function yt(T){W=T}function Vt(){let T=W;return T>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Z(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ut(T,x){let O=n.get(T);if(T.isVideoTexture&&le(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let et=T.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function Mt(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){X(O,T,x);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Rt(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){X(O,T,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function ft(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){vt(O,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Bt={[Bi]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},he={[ye]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[el]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Pt={[ph]:i.NEVER,[hl]:i.ALWAYS,[mh]:i.LESS,[ll]:i.LEQUAL,[gh]:i.EQUAL,[cl]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function Kt(T,x){let O=x.magFilter,et=x.minFilter;if(x.type===tn&&x.format!==yn&&x.format!==En&&t.has("OES_texture_float_linear")===!1&&((O!==ye||et!==ye&&et!==ia)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ye,et=et!==ye&&et!==ke&&x.mipmaps.length>0?ia:ye),i.texParameteri(T,i.TEXTURE_WRAP_S,Bt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Bt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Bt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[et]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==el&&x.minFilter!==gi||x.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),I(x));let et=x.source,j=m.get(et);j===void 0&&(j={},m.set(et,j));let at=Z(x);if(at!==T.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[at].usedTimes++;let lt=j[T.__cacheKey];lt!==void 0&&(j[T.__cacheKey].usedTimes--,lt.usedTimes===0&&z(x)),T.__cacheKey=at,T.__webglTexture=j[at].texture}return O}function qt(T,x,O){return Math.floor(Math.floor(T/O)/x)}function xe(T,x,O,et){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,et,x.data);else{at.sort((bt,C)=>bt.start-C.start);let lt=0;for(let bt=1;bt<at.length;bt++){let C=at[lt],Y=at[bt],nt=C.start+C.count,rt=qt(Y.start,x.width,4),dt=qt(C.start,x.width,4);Y.start<=nt+1&&rt===dt&&qt(Y.start+Y.count-1,x.width,4)===rt?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++lt,at[lt]=Y)}at.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let bt=0,C=at.length;bt<C;bt++){let Y=at[bt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),dt=nt%x.width,mt=Math.floor(nt/x.width),Ut=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,mt,Ut,it,O,et,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function X(T,x,O){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let j=oe(T,x),at=x.source;e.bindTexture(et,T.__webglTexture,i.TEXTURE0+O);let lt=n.get(at);if(at.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=jt.getPrimaries(jt.workingColorSpace),Ht=x.colorSpace===zn?null:jt.getPrimaries(x.colorSpace),Et=x.colorSpace===zn||it===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=S(x.image,!1,s.maxTextureSize);$=It(x,$);let ot=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),C=b(x.internalFormat,ot,bt,x.normalized,x.colorSpace,x.isVideoTexture);Kt(et,x);let Y,nt=x.mipmaps,rt=x.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,mt=at.dataReady,Ut=y(x,$);if(x.isDepthTexture)C=p(x.format===En,x.type),dt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,ot,bt,null));else if(x.isDataTexture)if(nt.length>0){rt&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,C,nt[0].width,nt[0].height);for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,bt,Y.data):e.texImage2D(i.TEXTURE_2D,it,C,Y.width,Y.height,0,ot,bt,Y.data);x.generateMipmaps=!1}else rt?(dt&&e.texStorage2D(i.TEXTURE_2D,Ut,C,$.width,$.height),mt&&xe(x,$,ot,bt)):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,ot,bt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,C,nt[0].width,nt[0].height,$.depth);for(let it=0,Ht=nt.length;it<Ht;it++)if(Y=nt[it],x.format!==dn)if(ot!==null)if(rt){if(mt)if(x.layerUpdates.size>0){let Et=_l(Y.width,Y.height,x.format,x.type);for(let gt of x.layerUpdates){let Wt=Y.data.subarray(gt*Et/Y.data.BYTES_PER_ELEMENT,(gt+1)*Et/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,Y.width,Y.height,1,ot,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,$.depth,ot,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,$.depth,ot,bt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,Y.width,Y.height,$.depth,0,ot,bt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,C,nt[0].width,nt[0].height);for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],x.format!==dn?ot!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,bt,Y.data):e.texImage2D(i.TEXTURE_2D,it,C,Y.width,Y.height,0,ot,bt,Y.data)}else if(x.isDataArrayTexture)if(rt){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,C,$.width,$.height,$.depth),mt)if(x.layerUpdates.size>0){let it=_l($.width,$.height,x.format,x.type);for(let Ht of x.layerUpdates){let Et=$.data.subarray(Ht*it/$.data.BYTES_PER_ELEMENT,(Ht+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,$.width,$.height,1,ot,bt,Et)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,ot,bt,$.data);else if(x.isData3DTexture)rt?(dt&&e.texStorage3D(i.TEXTURE_3D,Ut,C,$.width,$.height,$.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)):e.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,ot,bt,$.data);else if(x.isFramebufferTexture){if(dt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ut,C,$.width,$.height);else{let it=$.width,Ht=$.height;for(let Et=0;Et<Ut;Et++)e.texImage2D(i.TEXTURE_2D,Et,C,it,Ht,0,ot,bt,null),it>>=1,Ht>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),u.add(x),it.onpaint=Wt=>{let Te=Wt.changedElements;for(let en of u)Te.includes(en.image)&&(en.needsUpdate=!0)},it.requestPaint();return}let Ht;try{Ht=it.getElementImageDefaultSize($)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;it.requestPaint();return}let Et=Math.ceil(Ht.width),gt=Math.ceil(Ht.height);if(Et===0||gt===0)return;(dt||T.__width!==Et||T.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Et,T.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Et,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&dt){let it=Nt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,C,it.width,it.height)}for(let it=0,Ht=nt.length;it<Ht;it++)Y=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,bt,Y):e.texImage2D(i.TEXTURE_2D,it,C,ot,bt,Y);x.generateMipmaps=!1}else if(rt){if(dt){let it=Nt($);e.texStorage2D(i.TEXTURE_2D,Ut,C,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,bt,$)}else e.texImage2D(i.TEXTURE_2D,0,C,ot,bt,$);E(x)&&x.mipmapsAutoUpdate===!0&&A(et),lt.__version=at.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function vt(T,x,O){if(x.image.length!==6)return;let et=oe(T,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let at=n.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+O);let lt=jt.getPrimaries(jt.workingColorSpace),J=x.colorSpace===zn?null:jt.getPrimaries(x.colorSpace),$=x.colorSpace===zn||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ot=x.isCompressedTexture||x.image[0].isCompressedTexture,bt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!ot&&!bt?C[gt]=S(x.image[gt],!0,s.maxCubemapSize):C[gt]=bt?x.image[gt].image:x.image[gt],C[gt]=It(x,C[gt]);let Y=C[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),dt=b(x.internalFormat,nt,rt,x.normalized,x.colorSpace),mt=x.isVideoTexture!==!0,Ut=at.__version===void 0||et===!0,it=j.dataReady,Ht=y(x,Y);Kt(i.TEXTURE_CUBE_MAP,x);let Et;if(x.isDepthTexture){if(dt=p(x.format===En,x.type),Ut)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,Y.width,Y.height,0,nt,rt,null)}else if(ot){mt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,Y.width,Y.height);for(let gt=0;gt<6;gt++){Et=C[gt].mipmaps;for(let Wt=0;Wt<Et.length;Wt++){let Te=Et[Wt];x.format!==dn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Te.width,Te.height,nt,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,dt,Te.width,Te.height,0,Te.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Te.width,Te.height,nt,rt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,dt,Te.width,Te.height,0,nt,rt,Te.data)}}}else{if(Et=x.mipmaps,mt&&Ut){Et.length>0&&Ht++;let gt=Nt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,nt,rt,C[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,C[gt].width,C[gt].height,0,nt,rt,C[gt].data);for(let Wt=0;Wt<Et.length;Wt++){let en=Et[Wt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,en.width,en.height,nt,rt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,dt,en.width,en.height,0,nt,rt,en.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,C[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,nt,rt,C[gt]);for(let Wt=0;Wt<Et.length;Wt++){let Te=Et[Wt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,nt,rt,Te.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,dt,nt,rt,Te.image[gt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),at.__version=j.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function St(T,x,O,et,j,at){let lt=r.convert(O.format,O.colorSpace),J=r.convert(O.type),$=b(O.internalFormat,lt,J,O.normalized,O.colorSpace),ot=n.get(x),bt=n.get(O);if(bt.__renderTarget=x,!ot.__hasExternalTextures){let C=Math.max(1,x.width>>at),Y=Math.max(1,x.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,$,C,Y,x.depth,0,lt,J,null):e.texImage2D(j,at,$,C,Y,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),st(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,bt.__webglTexture,0,Lt(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let et=x.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=p(x.stencilBuffer,j),lt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;st(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(x),at,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,T)}else{let et=x.textures;for(let j=0;j<et.length;j++){let at=et[j],lt=r.convert(at.format,at.colorSpace),J=r.convert(at.type),$=b(at.internalFormat,lt,J,at.normalized,at.colorSpace);st(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(x),$,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(T,x,O){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let at=et?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),et?ft(x.depthTexture,0):ut(x.depthTexture,0);let lt=j.__webglTexture,J=Lt(x),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ot=x.depthTexture.format===En?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===yn)st(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,$,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,$,lt,0);else if(x.depthTexture.format===En)st(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,$,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,$,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let et=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=et}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)kt(x.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?kt(x.__webglFramebuffer[0],T,0):kt(x.__webglFramebuffer,T,0);else if(O){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),Gt(x.__webglDepthbuffer[et],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Gt(x.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,x,O){let et=n.get(T);x!==void 0&&St(et.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ee(T)}function ie(T){let x=T.texture,O=n.get(T),et=n.get(x);T.addEventListener("dispose",k),I(T);let j=T.textures,at=T.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),at){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let $=0;$<x.mipmaps.length;$++)O.__webglFramebuffer[J][$]=i.createFramebuffer()}else O.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)O.__webglFramebuffer[J]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,$=j.length;J<$;J++){let ot=n.get(j[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&st(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];O.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ot=r.convert($.format,$.colorSpace),bt=r.convert($.type),C=b($.internalFormat,ot,bt,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Y=Lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,O.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)St(O.__webglFramebuffer[J][$],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else St(O.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,$=j.length;J<$;J++){let ot=j[J],bt=n.get(ot),C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,bt.__webglTexture),Kt(C,ot),St(O.__webglFramebuffer,T,ot,i.COLOR_ATTACHMENT0+J,C,0),E(ot)&&A(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Kt(J,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)St(O.__webglFramebuffer[$],T,x,i.COLOR_ATTACHMENT0,J,$);else St(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,J,0);E(x)?A(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ee(T)}function L(T){let x=T.textures;for(let O=0,et=x.length;O<et;O++){let j=x[O];if(E(j)&&j.mipmapsAutoUpdate===!0){let at=w(T),lt=n.get(j).__webglTexture;e.bindTexture(at,lt),A(at),e.unbindTexture()}}}let ve=[];function Yt(T){if(T.samples>0){if(st(T)===!1){let x=T.textures,O=T.width,et=T.height,j=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(T),J=x.length>1;if(J)for(let ot=0;ot<x.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ot=0;ot<x.length;ot++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let bt=n.get(x[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,O,et,0,0,O,et,j,i.NEAREST),c===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+ot),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ve.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<x.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let bt=n.get(x[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Lt(T){return Math.min(s.maxSamples,T.samples)}function st(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function le(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function It(T,x){let O=T.colorSpace,et=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==cs&&O!==zn&&(jt.getTransfer(O)===ae?(et!==dn||j!==qe)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),x}function Nt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Vt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=yt,this.setTexture2D=ut,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=ft,this.rebindTextures=se,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=St,this.useMultisampledRTT=st,this.dispose=H}function Jg(i,t){function e(n,s=zn){let r,a=jt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===al)return i.ALPHA;if(n===ol)return i.RGB;if(n===dn)return i.RGBA;if(n===yn)return i.DEPTH_COMPONENT;if(n===En)return i.DEPTH_STENCIL;if(n===Ls)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===la)return i.RG_INTEGER;if(n===ca)return i.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===Os||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_a)return r.COMPRESSED_R11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===wa||n===Ea||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Ua||n===Fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===Bs||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ss(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:Zg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,_=null,M=typeof XRWebGLBinding<"u",g=new Ll,f={},S=e.getContextAttributes(),E=null,A=null,w=[],b=[],p=new $t,y=null,I=null,R=new Ze;R.viewport=new fe;let N=new Ze;N.viewport=new fe;let k=[R,N],D=new ea,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Vi,w[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Vi,w[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=w[Z];return ut===void 0&&(ut=new Vi,w[Z]=ut),ut.getHandSpace()};function K(Z){let ut=b.indexOf(Z.inputSource);if(ut===-1)return;let Mt=w[ut];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,l||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){let ut=b[Z];ut!==null&&(b[Z]=null,w[Z].disconnect(ut))}F=null,H=null,g.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(E),m=null,d=null,u=null,s=null,A=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,ft=null;S.depth&&(ft=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=S.stencil?En:yn,Rt=S.stencil?_i:hn);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new $e(d.textureWidth,d.textureHeight,{format:dn,type:qe,depthTexture:new On(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new $e(m.framebufferWidth,m.framebufferHeight,{format:dn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let ut=0;ut<Z.removed.length;ut++){let Mt=Z.removed[ut],Rt=b.indexOf(Mt);Rt>=0&&(b[Rt]=null,w[Rt].disconnect(Mt))}for(let ut=0;ut<Z.added.length;ut++){let Mt=Z.added[ut],Rt=b.indexOf(Mt);if(Rt===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=b.length){b.push(Mt),Rt=Bt;break}else if(b[Bt]===null){b[Bt]=Mt,Rt=Bt;break}if(Rt===-1)break}let ft=w[Rt];ft&&ft.connect(Mt)}}function W(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,Mt=Z.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),D.near=N.near=R.near=ut,D.far=N.far=R.far=Mt,(F!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,H=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Rt=Z.parent,ft=D.cameras;W(D,Rt);for(let Bt=0;Bt<ft.length;Bt++)W(ft[Bt],Rt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,D,Rt)};function tt(Z,ut,Mt){Mt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let pt=null;function yt(Z,ut){if(h=ut.getViewerPose(l||a),_=ut,h!==null){let Mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Rt=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let Pt=0;Pt<Mt.length;Pt++){let Kt=Mt[Pt],oe=null;if(m!==null)oe=m.getViewport(Kt);else{let xe=u.getViewSubImage(d,Kt);oe=xe.viewport,Pt===0&&(t.setRenderTargetTextures(A,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(A))}let qt=k[Pt];qt===void 0&&(qt=new Ze,qt.layers.enable(Pt),qt.viewport=new fe,k[Pt]=qt),qt.matrix.fromArray(Kt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Kt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(oe.x,oe.y,oe.width,oe.height),Pt===0&&(D.matrix.copy(qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(qt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Pt=u.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(ft&&ft.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<Mt.length;Pt++){let Kt=Mt[Pt].camera;if(Kt){let oe=f[Kt];oe||(oe=new Ss,f[Kt]=oe);let qt=u.getCameraImage(Kt);oe.sourceTexture=qt}}}}for(let Mt=0;Mt<w.length;Mt++){let Rt=b[Mt],ft=w[Mt];Rt!==null&&ft!==void 0&&ft.update(Rt,ut,l||a)}pt&&pt(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),_=null}let Vt=new Zh;Vt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}},Kg=new _e,ru=new zt;ru.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,pl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,E,A){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,A)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),M(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,S,E):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===We&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===We&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=t.get(f),E=S.envMap,A=S.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ru),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=E*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,S){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===We&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){let S=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={};function a(S,E){let A=E.program;n.uniformBlockBinding(S,A,s[S.id])}function o(S,E){let A=s[S.id];A===void 0&&(_(S),A=c(S),s[S.id]=A,S.addEventListener("dispose",g));let w=E.program;n.updateUBOMapping(S,w);let b=t.render.frame;r[S.id]!==b&&(l(S),r[S.id]=b)}function c(S){let E=i.createBuffer(),A=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(S){let E=s[S.id],A=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,p=A.length;b<p;b++){let y=A[b];if(Array.isArray(y))for(let I=0,R=y.length;I<R;I++)h(y[I],b,I,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,A,w){if(d(S,E,A,w)===!0){let b=S.__offset,p=S.value;if(Array.isArray(p)){let y=0;for(let I=0;I<p.length;I++){let R=p[I],N=M(R,!0);u(R,S.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function u(S,E,A){typeof S=="number"||typeof S=="boolean"?E[A]=S:S.isMatrix3?(E[A]=S.elements[0],E[A+1]=S.elements[1],E[A+2]=S.elements[2],E[A+3]=0,E[A+4]=S.elements[3],E[A+5]=S.elements[4],E[A+6]=S.elements[5],E[A+7]=0,E[A+8]=S.elements[6],E[A+9]=S.elements[7],E[A+10]=S.elements[8],E[A+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-A),A):S.toArray(E,A)}function d(S,E,A,w){let b=S.value,p=E+"_"+A;if(Array.isArray(b)){w[p]===void 0&&(w[p]=[]);let y=w[p],I=!1;for(let R=0;R<b.length;R++)m(b[R],y,R)===!0&&(I=!0);return I}return m(b,w,p)}function m(S,E,A){if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:ArrayBuffer.isView(S)?E[A]=S.slice():E[A]=S.clone(),!0;{let w=E[A];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return E[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){let E=S.uniforms,A=0,w=16;for(let p=0,y=E.length;p<y;p++){let I=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,N=I.length;R<N;R++){let k=I[R],D=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(E[p])||Array.isArray(k.value),H=A;for(let z=0,Q=D.length;z<Q;z++){let W=D[z],tt=M(W,F),pt=A%w,yt=pt%tt.boundary,Vt=pt+yt;A+=yt,Vt!==0&&w-Vt<tt.storage&&(A+=w-Vt),z===0&&(H=A),A+=tt.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((A-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let b=A%w;return b>0&&(A+=w-b),S.__size=A,S.__cache={},this}function M(S,E){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(S){let E=S.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var t0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function e0(){return Rn===null&&(Rn=new Wi(t0,16,16,ei,un),Rn.name="DFG_LUT",Rn.minFilter=ke,Rn.magFilter=ke,Rn.wrapS=_n,Rn.wrapT=_n,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Ya=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=m,g=new Set([ca,la,oa]),f=new Set([qe,hn,Ki,_i,ra,aa]),S=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,p=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,D=null,F=null,H=null;this._outputColorSpace=ze;let K=0,z=0,Q=null,W=-1,tt=null,pt=new fe,yt=new fe,Vt=null,Z=new Jt(0),ut=0,Mt=e.width,Rt=e.height,ft=1,Bt=null,he=null,Pt=new fe(0,0,Mt,Rt),Kt=new fe(0,0,Mt,Rt),oe=!1,qt=new Yn,xe=new Or,X=!1,vt=!1,St=new _e,Gt=new V,kt=new fe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ie(){return Q===null?ft:1}let L=n;function ve(v,P){return e.getContext(v,P)}let Yt,Lt,st,le,It,Nt,T,x,O,et,j,at,lt,J,$,ot,bt,C,Y,nt,rt,dt,mt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){let P="webgl2";if(L=ve(P,v),L===null)throw ve(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(v){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+v.message),v}function Ut(){Yt=new dm(L),Yt.init(),rt=new Jg(L,Yt),Lt=new em(L,Yt,t,rt),st=new qg(L,Yt),Lt.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),D=L.createFramebuffer(),F=L.createFramebuffer(),H=L.createFramebuffer(),le=new mm(L),It=new Lg,Nt=new Yg(L,Yt,st,It,Lt,rt,le),T=new um(R),x=new fd(L),dt=new jp(L,x),O=new fm(L,x,le,dt),et=new _m(L,O,x,dt,le),C=new gm(L,Lt,Nt),$=new nm(It),j=new Pg(R,T,Yt,Lt,dt,$),at=new Qg(R,It),lt=new Ng,J=new kg(Yt),bt=new Qp(R,T,st,et,_,c),ot=new Xg(R,et,Lt),mt=new jg(L,le,Lt,st),Y=new tm(L,Yt,le),nt=new pm(L,Yt,le),le.programs=j.programs,R.capabilities=Lt,R.extensions=Yt,R.properties=It,R.renderLists=lt,R.shadowMap=ot,R.state=st,R.info=le}M!==qe&&(I=new vm(M,e.width,e.height,o,s,r));let it=new Dl(R,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Yt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Yt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(v){v===void 0||v===ft||(ft=v,this.setSize(Mt,Rt,!1))},this.getSize=function(v){return v.set(Mt,Rt)},this.setSize=function(v,P,q=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=v,Rt=P,e.width=Math.floor(v*ft),e.height=Math.floor(P*ft),q===!0&&(e.style.width=v+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Mt*ft,Rt*ft).floor()},this.setDrawingBufferSize=function(v,P,q){Mt=v,Rt=P,ft=q,e.width=Math.floor(v*q),e.height=Math.floor(P*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(M===qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pt)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,P,q,B){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,P,q,B),st.viewport(pt.copy(Pt).multiplyScalar(ie()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,P,q,B){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,P,q,B),st.scissor(yt.copy(Kt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(v){st.setScissorTest(oe=v)},this.setOpaqueSort=function(v){Bt=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,q=!0){let B=0;if(v){let G=!1;if(Q!==null){let ct=Q.texture.format;G=g.has(ct)}if(G){let ct=Q.texture.type,Tt=f.has(ct),ht=bt.getClearColor(),xt=bt.getClearAlpha(),Ct=ht.r,Ot=ht.g,Qt=ht.b;Tt?(S[0]=Ct,S[1]=Ot,S[2]=Qt,S[3]=xt,L.clearBufferuiv(L.COLOR,0,S)):(E[0]=Ct,E[1]=Ot,E[2]=Qt,E[3]=xt,L.clearBufferiv(L.COLOR,0,E))}else B|=L.COLOR_BUFFER_BIT}P&&(B|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I!==null&&I.dispose(),bt.dispose(),lt.dispose(),J.dispose(),Nt.dispose(),It.dispose(),T.dispose(),et.dispose(),O.dispose(),dt.dispose(),mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",ec),it.removeEventListener("sessionend",nc),ii.stop()};function Ht(v){v.preventDefault(),dl("WebGLRenderer: Context Lost."),N=!0}function Et(){dl("WebGLRenderer: Context Restored."),N=!1;let v=le.autoReset,P=ot.enabled,q=ot.autoUpdate,B=ot.needsUpdate,G=ot.type;Ut(),le.autoReset=v,ot.enabled=P,ot.autoUpdate=q,ot.needsUpdate=B,ot.type=G}function gt(v){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Wt(v){let P=v.target;P.removeEventListener("dispose",Wt),Te(P)}function Te(v){en(v),It.remove(v)}function en(v){let P=It.get(v).programs;P!==void 0&&(P.forEach(function(q){j.releaseProgram(q)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,q,B,G,ct){P===null&&(P=ee);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=Tu(v,P,q,B,G);st.setMaterial(B,Tt);let xt=q.index,Ct=1;if(B.wireframe===!0){if(xt=O.getWireframeAttribute(q),xt===void 0)return;Ct=2}let Ot=q.drawRange,Qt=q.attributes.position,wt=Ot.start*Ct,Zt=(Ot.start+Ot.count)*Ct;ct!==null&&(wt=Math.max(wt,ct.start*Ct),Zt=Math.min(Zt,(ct.start+ct.count)*Ct)),xt!==null?(wt=Math.max(wt,0),Zt=Math.min(Zt,xt.count)):Qt!=null&&(wt=Math.max(wt,0),Zt=Math.min(Zt,Qt.count));let Me=Zt-wt;if(Me<0||Me===1/0)return;dt.setup(G,B,ht,q,xt);let ue,ce=Y;if(xt!==null&&(ue=x.get(xt),ce=nt,ce.setIndex(ue)),G.isMesh)B.wireframe===!0?(st.setLineWidth(B.wireframeLinewidth*ie()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(G.isLine){let De=B.linewidth;De===void 0&&(De=1),st.setLineWidth(De*ie()),G.isLineSegments?ce.setMode(L.LINES):G.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else G.isPoints?ce.setMode(L.POINTS):G.isSprite&&ce.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let De=G._multiDrawStarts,At=G._multiDrawCounts,Be=G._multiDrawCount,re=xt?x.get(xt).bytesPerElement:1,si=It.get(B).currentProgram.getUniforms();for(let Ne=0;Ne<Be;Ne++)si.setValue(L,"_gl_DrawID",Ne),ce.render(De[Ne]/re,At[Ne])}else if(G.isInstancedMesh)ce.renderInstances(wt,Me,G.count);else if(q.isInstancedBufferGeometry){let De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,De);ce.renderInstances(wt,Me,At)}else ce.render(wt,Me)};function tc(v,P,q,B){k!==null&&v.isNodeMaterial&&k.setObject(B,v),X===!0&&$.setState(v,q,!1),v.transparent===!0&&v.side===An&&v.forceSinglePass===!1?(v.side=We,v.needsUpdate=!0,ns(v,P,B),v.side=jn,v.needsUpdate=!0,ns(v,P,B),v.side=An):ns(v,P,B)}this.compile=function(v,P,q=null){q===null&&(q=v),k!==null&&k.renderStart(v,P,q),b=J.get(q),b.init(P),y.push(b),q.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),v!==q&&v.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),vt=this.localClippingEnabled,X=$.init(this.clippingPlanes,vt),X===!0&&$.setGlobalState(this.clippingPlanes,P),k!==null&&ot.render(b.state.shadowsArray,q,P);let B=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let Tt=0;Tt<ct.length;Tt++){let ht=ct[Tt];tc(ht,q,P,G),B.add(ht)}else tc(ct,q,P,G),B.add(ct)}),b=y.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(v,P,q=null){let B=this.compile(v,P,q);return new Promise(G=>{function ct(){if(B.forEach(function(Tt){let xt=It.get(Tt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(Tt)}),B.size===0){G(v);return}setTimeout(ct,10)}Yt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ro=null;function Su(v){ro&&ro(v)}function ec(){ii.stop()}function nc(){ii.start()}let ii=new Zh;ii.setAnimationLoop(Su),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(v){ro=v,it.setAnimationLoop(v),v===null?ii.stop():ii.start()},it.addEventListener("sessionstart",ec),it.addEventListener("sessionend",nc),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(v,P);let q=it.enabled===!0&&it.isPresenting===!0,B=I!==null&&(Q===null||q)&&I.begin(R,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,Q),b=J.get(v,y.length),b.init(P),b.state.textureUnits=Nt.getTextureUnits(),y.push(b),St.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?xe.setFromArrayCamera(P):qt.setFromProjectionMatrix(St,je,P.reversedDepth),vt=this.localClippingEnabled,X=$.init(this.clippingPlanes,vt),w=lt.get(v,p.length),w.init(),p.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&ao(Tt,P,-1/0,R.sortObjects)}ao(v,P,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Bt,he),se=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,se&&bt.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),X===!0&&$.beginShadows();let G=b.state.shadowsArray;if(ot.render(G,v,P),X===!0&&$.endShadows(),(B&&I.hasRenderPass())===!1){let Tt=w.opaque,ht=w.transmissive;if(b.setupLights(),P.isArrayCamera){let xt=P.cameras;if(ht.length>0)for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let Qt=xt[Ct];sc(Tt,ht,v,Qt)}se&&bt.render(v);for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let Qt=xt[Ct];ic(w,v,Qt,Qt.viewport)}}else ht.length>0&&sc(Tt,ht,v,P),se&&bt.render(v),ic(w,v,P)}Q!==null&&z===0&&(Nt.updateMultisampleRenderTarget(Q),Nt.updateRenderTargetMipmap(Q)),B&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),dt.resetDefaultState(),W=-1,tt=null,y.pop(),y.length>0?(b=y[y.length-1],Nt.setTextureUnits(b.state.textureUnits),X===!0&&$.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,k!==null&&k.renderEnd()};function ao(v,P,q,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let Tt=P.isArrayCamera?xe:qt;if(!v.frustumCulled||v.intersectsFrustum(Tt)){B&&kt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(St);let ht=et.update(v),xt=v.material;xt.visible&&w.push(v,ht,xt,q,kt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Tt=P.isArrayCamera?xe:qt;if(!v.frustumCulled||v.intersectsFrustum(Tt)){let ht=et.update(v),xt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),kt.copy(v.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),kt.copy(ht.boundingSphere.center)),kt.applyMatrix4(v.matrixWorld).applyMatrix4(St)),Array.isArray(xt)){let Ct=ht.groups;for(let Ot=0,Qt=Ct.length;Ot<Qt;Ot++){let wt=Ct[Ot],Zt=xt[wt.materialIndex];Zt&&Zt.visible&&w.push(v,ht,Zt,q,kt.z,wt,P)}}else xt.visible&&w.push(v,ht,xt,q,kt.z,null,P)}}}let ct=v.children;for(let Tt=0,ht=ct.length;Tt<ht;Tt++)ao(ct[Tt],P,q,B)}function ic(v,P,q,B){let{opaque:G,transmissive:ct,transparent:Tt}=v;b.setupLightsView(q),X===!0&&$.setGlobalState(R.clippingPlanes,q),B&&st.viewport(pt.copy(B)),G.length>0&&Ys(G,P,q),ct.length>0&&Ys(ct,P,q),Tt.length>0&&Ys(Tt,P,q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function sc(v,P,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let wt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new $e(1,1,{generateMipmaps:!0,type:wt?un:qe,minFilter:gi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ct=b.state.transmissionRenderTarget[B.id],Tt=B.viewport||pt;ct.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(Z),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),se&&bt.render(q);let Ot=R.toneMapping;R.toneMapping=wn;let Qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),X===!0&&$.setGlobalState(R.clippingPlanes,B),Ys(v,q,B),Nt.updateMultisampleRenderTarget(ct),Nt.updateRenderTargetMipmap(ct),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Zt=0,Me=P.length;Zt<Me;Zt++){let ue=P[Zt],{object:ce,geometry:De,material:At,group:Be}=ue;if(At.side===An&&ce.layers.test(B.layers)){let re=At.side;At.side=We,At.needsUpdate=!0,rc(ce,q,B,De,At,Be),At.side=re,At.needsUpdate=!0,wt=!0}}wt===!0&&(Nt.updateMultisampleRenderTarget(ct),Nt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,xt,Ct),R.setClearColor(Z,ut),Qt!==void 0&&(B.viewport=Qt),R.toneMapping=Ot}function Ys(v,P,q){let B=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ct=v.length;G<ct;G++){let Tt=v[G],{object:ht,geometry:xt,group:Ct}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&B!==null&&(Ot=B),ht.layers.test(q.layers)&&rc(ht,P,q,xt,Ot,Ct)}}function rc(v,P,q,B,G,ct){k!==null&&G.isNodeMaterial&&k.setObject(v,G),v.onBeforeRender(R,P,q,B,G,ct),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(R,P,q,B,v,ct),G.transparent===!0&&G.side===An&&G.forceSinglePass===!1?(G.side=We,G.needsUpdate=!0,R.renderBufferDirect(q,P,B,G,v,ct),G.side=jn,G.needsUpdate=!0,R.renderBufferDirect(q,P,B,G,v,ct),G.side=An):R.renderBufferDirect(q,P,B,G,v,ct),v.onAfterRender(R,P,q,B,G,ct)}function ac(v){let P=0;for(let q of v)q.texture!==null&&P++;return P}function ns(v,P,q){P.isScene!==!0&&(P=ee);let B=It.get(v),G=b.state.lights,ct=b.state.shadowsArray,Tt=G.state.version,ht=j.getParameters(v,G.state,ct,P,q,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(ht),Ct=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let Ot=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=T.get(v.envMap||B.environment,Ot),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",Wt),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let Qt=Ct.get(xt);if(Qt!==void 0){if(B.currentProgram===Qt&&B.lightsStateVersion===Tt)return lc(v,ht),Qt}else ht.uniforms=j.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,q,ht),v.onBeforeCompile(ht,R),Qt=j.acquireProgram(ht,xt),Ct.set(xt,Qt),B.uniforms=ht.uniforms;let wt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=$.uniform),lc(v,ht),B.needsLights=wu(v),B.lightsStateVersion=Tt,B.needsLights&&(wt.ambientLightColor.value=G.state.ambient,wt.sunLights.value=G.state.sun,wt.sunLightShadows.value=G.state.sunShadow,wt.directionalLights.value=G.state.directional,wt.directionalLightShadows.value=G.state.directionalShadow,wt.spotLights.value=G.state.spot,wt.spotLightShadows.value=G.state.spotShadow,wt.rectAreaLights.value=G.state.rectArea,wt.ltc_1.value=G.state.rectAreaLTC1,wt.ltc_2.value=G.state.rectAreaLTC2,wt.pointLights.value=G.state.point,wt.pointLightShadows.value=G.state.pointShadow,wt.hemisphereLights.value=G.state.hemi,wt.sunShadowMatrix.value=G.state.sunShadowMatrix,wt.sunShadowCascade.value=G.state.sunShadowCascade,wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,wt.spotLightMatrix.value=G.state.spotLightMatrix,wt.spotLightMap.value=G.state.spotLightMap,wt.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=ac(b.state.lightProbeGridArray),B.currentProgram=Qt,B.uniformsList=null,Qt}function bu(v,P,q,B,G){let ct=It.get(v),Tt=ct.currentProgram.id+","+B+","+G,ht=ct.programVariants.get(Tt);return ht===void 0?(ht=ns(v,P,q),ct.programVariants.set(Tt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=B,ct.toneMapping=G),ht}function oc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Qi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function lc(v,P){let q=It.get(v);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function Tu(v,P,q,B,G){P.isScene!==!0&&(P=ee),Nt.resetTextureUnits();let ct=P.fog,Tt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ht=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:jt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=T.get(B.envMap||Tt,xt),Ot=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),wt=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,ue=wn;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=R.toneMapping);let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,De=ce!==void 0?ce.length:0,At=It.get(B),Be=b.state.lights;if(X===!0&&(vt===!0||v!==tt)){let me=v===tt&&B.id===W;$.setState(B,v,me)}let re=!1,si=!1;B.version===At.__version?At.needsLights&&At.lightsStateVersion!==Be.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Ct||B.fog===!0&&At.fog!==ct||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==$.numPlanes||At.numIntersection!==$.numIntersection)||At.vertexAlphas!==Ot||At.vertexTangents!==Qt||At.morphTargets!==wt||At.morphNormals!==Zt||At.morphColors!==Me||At.morphTargetsCount!==De||At.numLightProbeGrids!==ac(b.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==ht||At.toneMapping!==ue)&&(si=!0):(re=!0,At.__version=B.version);let Ne=At.currentProgram;(re===!0||si===!0)&&(Ne=si===!0?bu(B,P,G,ht,ue):ns(B,P,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ne,At));let Js=!1,Gn=!1,ri=!1,ne=Ne.getUniforms(),Pe=At.uniforms;if(st.useProgram(Ne.program)&&(Js=!0,Gn=!0,ri=!0),B.id!==W&&(W=B.id,Gn=!0),Js||tt!==v){st.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ne.setValue(L,"projectionMatrix",v.projectionMatrix),ne.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ee=ne.map.cameraPosition;Ee!==void 0&&Ee.setValue(L,Gt.setFromMatrixPosition(v.matrixWorld)),Lt.logarithmicDepthBuffer&&ne.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ne.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),tt!==v&&(tt=v,Gn=!0,ri=!0)}if(At.needsLights&&(Be.state.sunShadowMap.length>0&&ne.setValue(L,"sunShadowMap",Be.state.sunShadowMap,Nt),Be.state.directionalShadowMap.length>0&&ne.setValue(L,"directionalShadowMap",Be.state.directionalShadowMap,Nt),Be.state.spotShadowMap.length>0&&ne.setValue(L,"spotShadowMap",Be.state.spotShadowMap,Nt),Be.state.pointShadowMap.length>0&&ne.setValue(L,"pointShadowMap",Be.state.pointShadowMap,Nt)),G.isSkinnedMesh){ne.setOptional(L,G,"bindMatrix"),ne.setOptional(L,G,"bindMatrixInverse");let me=G.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ne.setValue(L,"boneTexture",me.boneTexture,Nt))}G.isBatchedMesh&&(ne.setOptional(L,G,"batchingTexture"),ne.setValue(L,"batchingTexture",G._matricesTexture,Nt),ne.setOptional(L,G,"batchingIdTexture"),ne.setValue(L,"batchingIdTexture",G._indirectTexture,Nt),ne.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(L,"batchingColorTexture",G._colorsTexture,Nt));let nn=q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&C.update(G,q,Ne),(Gn||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,ne.setValue(L,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Pe.envMapIntensity.value=P.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=e0()),Gn){if(ne.setValue(L,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Au(Pe,ri),ct&&B.fog===!0&&at.refreshFogUniforms(Pe,ct),at.refreshMaterialUniforms(Pe,B,ft,Rt,b.state.transmissionRenderTarget[v.id]),At.needsLights&&At.numLightProbeGrids>0){let me=A,Ee=0;for(let pn of b.state.lightProbeGridArray)pn.texture!==null&&(me.textures[Ee]=pn.texture,me.min[Ee]=pn.boundingBox.min,me.max[Ee]=pn.boundingBox.max,me.resolution[Ee]=pn.resolution,me.intensity[Ee]=pn.intensity,Ee++);for(let pn in me)me[pn].length=Ee;Pe.probesSH.value=me.textures,Pe.probesMin.value=me.min,Pe.probesMax.value=me.max,Pe.probesResolution.value=me.resolution,Pe.probesIntensity.value=me.intensity}Qi.upload(L,oc(At),Pe,Nt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Qi.upload(L,oc(At),Pe,Nt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ne.setValue(L,"center",G.center),ne.setValue(L,"modelViewMatrix",G.modelViewMatrix),ne.setValue(L,"normalMatrix",G.normalMatrix),ne.setValue(L,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let me=B.uniformsGroups;for(let Ee=0,pn=me.length;Ee<pn;Ee++){let hc=me[Ee];mt.update(hc,Ne),mt.bind(hc,Ne)}}return Ne}function Au(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function wu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,P,q){let B=It.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),It.get(v.texture).__webglTexture=P,It.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let q=It.get(v);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,q=0){Q=v,K=P,z=q;let B=null,G=!1,ct=!1;if(v){let ht=It.get(v);if(ht.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),pt.copy(v.viewport),yt.copy(v.scissor),Vt=v.scissorTest,st.viewport(pt),st.scissor(yt),st.setScissorTest(Vt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(ht.__hasExternalTextures)Nt.rebindTextures(v,It.get(v.texture).__webglTexture,It.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ot=v.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&It.has(Ot)&&(v.width!==Ot.image.width||v.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Ct=It.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?B=Ct[P][q]:B=Ct[P],G=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?B=It.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[q]:B=Ct,pt.copy(v.viewport),yt.copy(v.scissor),Vt=v.scissorTest}else pt.copy(Pt).multiplyScalar(ft).round(),yt.copy(Kt).multiplyScalar(ft).round(),Vt=oe;if(q!==0&&(B=D),st.bindFramebuffer(L.FRAMEBUFFER,B)&&st.drawBuffers(v,B),st.viewport(pt),st.scissor(yt),st.setScissorTest(Vt),G){let ht=It.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,q)}else if(ct){let ht=P;for(let xt=0;xt<v.textures.length;xt++){let Ct=It.get(v.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,q,ht)}}else if(v!==null&&q!==0){let ht=It.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,q)}W=-1};function cc(v){let P=It.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=Lt.textureFormatReadable(v.format),P.__typeReadable=Lt.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,q,B,G,ct,Tt,ht=0){if(!(v&&v.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(xt=xt[Tt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=st.getBoundFramebuffer(L.READ_FRAMEBUFFER);st.bindFramebuffer(L.READ_FRAMEBUFFER,xt);try{let Ot=v.textures[ht],Qt=Ot.format,wt=Ot.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Zt=cc(Ot);if(Zt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&q>=0&&q<=v.height-G&&L.readPixels(P,q,B,G,rt.convert(Qt),rt.convert(wt),ct)}finally{st.bindFramebuffer(L.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,P,q,B,G,ct,Tt,ht=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(xt=xt[Tt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(P>=0&&P<=v.width-B&&q>=0&&q<=v.height-G){let Ct=st.getBoundFramebuffer(L.READ_FRAMEBUFFER);st.bindFramebuffer(L.READ_FRAMEBUFFER,xt);let Ot=v.textures[ht],Qt=Ot.format,wt=Ot.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Zt=cc(Ot);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(P,q,B,G,rt.convert(Qt),rt.convert(wt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(L.READ_FRAMEBUFFER,Ct);let ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Sh(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Me),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Me),L.deleteSync(ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,q=0){let B=Math.pow(2,-q),G=Math.floor(v.image.width*B),ct=Math.floor(v.image.height*B),Tt=P!==null?P.x:0,ht=P!==null?P.y:0;Nt.setTexture2D(v,0),st.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Tt,ht,G,ct),st.unbindTexture()},this.copyTextureToTexture=function(v,P,q=null,B=null,G=0,ct=0){let Tt,ht,xt,Ct,Ot,Qt,wt,Zt,Me,ue=v.isCompressedTexture?v.mipmaps[ct]:v.image;if(q!==null)Tt=q.max.x-q.min.x,ht=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Ot=q.min.y,Qt=q.isBox3?q.min.z:0;else{let ne=Math.pow(2,-G);Tt=Math.floor(v.width*ne),ht=Math.floor(v.height*ne),v.isDataArrayTexture?xt=ue.depth:v.isData3DTexture?xt=Math.floor(ue.depth*ne):xt=1,Ct=0,Ot=0,Qt=0}B!==null?(wt=B.x,Zt=B.y,Me=B.z):(wt=0,Zt=0,Me=0);let ce=rt.convert(P.format),De=rt.convert(P.type),At;P.isData3DTexture?(Nt.setTexture3D(P,0),At=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Nt.setTexture2DArray(P,0),At=L.TEXTURE_2D_ARRAY):(Nt.setTexture2D(P,0),At=L.TEXTURE_2D),st.activeTexture(L.TEXTURE0),st.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),st.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),st.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Be=st.getParameter(L.UNPACK_ROW_LENGTH),re=st.getParameter(L.UNPACK_IMAGE_HEIGHT),si=st.getParameter(L.UNPACK_SKIP_PIXELS),Ne=st.getParameter(L.UNPACK_SKIP_ROWS),Js=st.getParameter(L.UNPACK_SKIP_IMAGES);st.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),st.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),st.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),st.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),st.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);let Gn=v.isDataArrayTexture||v.isData3DTexture,ri=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let ne=It.get(v),Pe=It.get(P),nn=It.get(ne.__renderTarget),me=It.get(Pe.__renderTarget);st.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),st.bindFramebuffer(L.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<xt;Ee++)Gn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(v).__webglTexture,G,Qt+Ee),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(P).__webglTexture,ct,Me+Ee)),L.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ht,wt,Zt,wt+Tt,Zt+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);st.bindFramebuffer(L.READ_FRAMEBUFFER,null),st.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||It.has(v)){let ne=It.get(v),Pe=It.get(P);st.bindFramebuffer(L.READ_FRAMEBUFFER,F),st.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let nn=0;nn<xt;nn++)Gn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.__webglTexture,G,Qt+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ne.__webglTexture,G),ri?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.__webglTexture,ct,Me+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,ct),G!==0?L.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ht,wt,Zt,wt+Tt,Zt+ht,L.COLOR_BUFFER_BIT,L.NEAREST):ri?L.copyTexSubImage3D(At,ct,wt,Zt,Me+nn,Ct,Ot,Tt,ht):L.copyTexSubImage2D(At,ct,wt,Zt,Ct,Ot,Tt,ht);st.bindFramebuffer(L.READ_FRAMEBUFFER,null),st.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ri?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(At,ct,wt,Zt,Me,Tt,ht,xt,ce,De,ue.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(At,ct,wt,Zt,Me,ue.width,ue.height,xt,ce,ue.data):L.texSubImage3D(At,ct,wt,Zt,Me,Tt,ht,xt,ce,De,ue):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,wt,Zt,Tt,ht,ce,De,ue.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,wt,Zt,ue.width,ue.height,ce,ue.data):L.texSubImage2D(L.TEXTURE_2D,ct,wt,Zt,Tt,ht,ce,De,ue);st.pixelStorei(L.UNPACK_ROW_LENGTH,Be),st.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re),st.pixelStorei(L.UNPACK_SKIP_PIXELS,si),st.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),st.pixelStorei(L.UNPACK_SKIP_IMAGES,Js),ct===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(At),st.unbindTexture()},this.initRenderTarget=function(v){It.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),st.unbindTexture()},this.resetState=function(){K=0,z=0,Q=null,st.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var U=132,Nl=(i,t,e)=>Math.max(t,Math.min(e,i));function n0(i){let t=document.createElement("canvas");t.width=U,t.height=U;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,U,U),e.imageSmoothingQuality="high",e.drawImage(i,0,0,U,U);let n=e.getImageData(0,0,U,U).data,s=new Uint8Array(U*U);for(let r=0;r<U*U;r++)Math.min(n[r*4],n[r*4+1],n[r*4+2])<226&&(s[r]=1);return s}function $a(i,t){let e=new Float32Array(U*U);for(let s=0;s<U*U;s++)e[s]=i[s]===t?0:1e6;let n=Math.SQRT2;for(let s=0;s<U;s++)for(let r=0;r<U;r++){let a=s*U+r,o=e[a];r&&(o=Math.min(o,e[a-1]+1)),s&&(o=Math.min(o,e[a-U]+1),r&&(o=Math.min(o,e[a-U-1]+n)),r<U-1&&(o=Math.min(o,e[a-U+1]+n))),e[a]=o}for(let s=U-1;s>=0;s--)for(let r=U-1;r>=0;r--){let a=s*U+r,o=e[a];r<U-1&&(o=Math.min(o,e[a+1]+1)),s<U-1&&(o=Math.min(o,e[a+U]+1),r<U-1&&(o=Math.min(o,e[a+U+1]+n)),r&&(o=Math.min(o,e[a+U-1]+n))),e[a]=o}return e}function Ka(i,t,e=0){let n=new Int32Array(U*U),s=[0],r=[],a=0;for(let o=e*U;o<U*U;o++){if(i[o]!==t||n[o])continue;a++;let c=0;for(r.push(o),n[o]=a;r.length;){let l=r.pop();c++;let h=l%U,u=l/U|0;h&&i[l-1]===t&&!n[l-1]&&(n[l-1]=a,r.push(l-1)),h<U-1&&i[l+1]===t&&!n[l+1]&&(n[l+1]=a,r.push(l+1)),u>e&&i[l-U]===t&&!n[l-U]&&(n[l-U]=a,r.push(l-U)),u<U-1&&i[l+U]===t&&!n[l+U]&&(n[l+U]=a,r.push(l+U))}s.push(c)}return{L:n,size:s}}function i0(i){let{L:t}=Ka(i,0),e=new Set;for(let a=0;a<U;a++)e.add(t[a]),e.add(t[(U-1)*U+a]),e.add(t[a*U]),e.add(t[a*U+U-1]);let n=new Set([0,U-1,(U-1)*U,U*U-1].map(a=>t[a])),s=[...e].filter(a=>a&&!n.has(a));s.length===1&&e.delete(s[0]);let r=new Uint8Array(U*U);for(let a=0;a<U*U;a++)r[a]=i[a]||!e.has(t[a])?1:0;return r}function ou(i,t){let e=i;for(let n=0;n<t;n++){let s=new Float32Array(U*U);for(let r=1;r<U-1;r++)for(let a=1;a<U-1;a++){let o=r*U+a;s[o]=(e[o]*4+(e[o-1]+e[o+1]+e[o-U]+e[o+U])*2+e[o-U-1]+e[o-U+1]+e[o+U-1]+e[o+U+1])/16}e=s}return e}function lu(i,t,e){let n=e-t,s=null;for(let c of[.3,.24,.18,.13]){let l=Math.max(0,Math.round(e-n*c)),{L:h,size:u}=Ka(i,1,l),d=[];for(let m=1;m<u.length;m++){let _=0,M=0,g=0;for(let f=l*U;f<U*U;f++)h[f]===m&&(_=Math.max(_,f/U|0),M+=f%U,g++);_>e-n*.1&&u[m]>14&&d.push({k:m,x:M/g})}(!s||d.length>s.good.length&&d.length<=6)&&(s={y0:l,L:h,good:d})}s.good.sort((c,l)=>c.x-l.x);let r=Math.max(0,Math.round(e-Math.max(3,n*.07))),a=[];for(let{k:c}of s.good){let l=U,h=-1;for(let u=r*U;u<U*U;u++)s.L[u]===c&&(l=Math.min(l,u%U),h=Math.max(h,u%U));h>=l&&a.push([l,h])}let o={};return s.good.forEach((c,l)=>{o[c.k]=l}),{y0:s.y0,L:s.L,order:o,count:s.good.length,feet:a}}function Qa(i,t,e={}){let n=e.margin??3,s=n0(i),r=0;for(let X=0;X<U*U;X++)r+=s[X];if(r<4)return null;let a=Ka(s,1);if(a.size.some(X=>X>7))for(let X=0;X<U*U;X++)s[X]&&a.size[a.L[X]]<3&&(s[X]=0);let o=3.6,c=$a(s,1),l=new Uint8Array(U*U);for(let X=0;X<U*U;X++)l[X]=c[X]<=o?1:0;l=i0(l);let h=$a(l,0);for(let X=0;X<U*U;X++)l[X]=h[X]>o-.5||s[X]?1:0;let u=$a(l,1),d=$a(l,0),m=new Float32Array(U*U);for(let X=0;X<U*U;X++)m[X]=n-(u[X]>0?u[X]-.5:-d[X]+.5);m=ou(m,3);for(let X=0;X<U;X++)for(let vt of[X,U+X,(U-1)*U+X,(U-2)*U+X,X*U,X*U+1,X*U+U-1,X*U+U-2])m[vt]=Math.min(m[vt],-2);let _=new Uint8Array(U*U);for(let X=0;X<U*U;X++)_[X]=m[X]>0?1:0;let M=Ka(_,0);for(let X=0;X<U*U;X++)!_[X]&&M.size[M.L[X]]<38&&(_[X]=1,m[X]=.6);let g=U,f=0,S=U,E=0;for(let X=0;X<U*U;X++){if(!_[X])continue;let vt=X%U,St=X/U|0;g=Math.min(g,vt),f=Math.max(f,vt),S=Math.min(S,St),E=Math.max(E,St)}let A=new Float32Array(U*U);for(let X=0;X<110;X++)for(let vt=Math.max(1,S);vt<=Math.min(U-2,E);vt++)for(let St=Math.max(1,g);St<=Math.min(U-2,f);St++){let Gt=vt*U+St;if(!_[Gt])continue;let kt=(A[Gt-1]+A[Gt+1]+A[Gt-U]+A[Gt+U]+1)*.25;A[Gt]+=(kt-A[Gt])*1.88}let w=t/U,b=new Float32Array(U*U),p=15;for(let X=0;X<U*U;X++){let vt=Math.sqrt(Math.max(0,A[X]))*1.42;b[X]=_[X]?p*(1-Math.exp(-vt/p)):0}b=ou(b,2);let y=lu(_,S,E);if(y.count<2){let X=0;for(let St=0;St<U*U;St++)l[St]&&(X=Math.max(X,St/U|0));let vt=lu(l,S,X);vt.count>1&&vt.count<7&&(y=vt)}let I=U,R=0;for(let X=Math.max(0,Math.round(E-Math.max(3,(E-S)*.12)))*U;X<U*U;X++)_[X]&&(I=Math.min(I,X%U),R=Math.max(R,X%U));let N=[],k=[],D=[],F=new Map,H=(g+f)/2,K=(X,vt,St,Gt)=>{let kt=Gt||St+1,ee=F.get(kt);if(ee!==void 0)return ee;let se=N.length/3,ie=Math.min(U-1,Math.round(X)),L=Math.min(U-1,Math.round(vt));N.push((X-H)*w,(E+.5-vt)*w,Gt?0:b[St]*w),k.push((X+.5)/U,1-(vt+.5)/U);let ve=0,Yt=0;if(vt>y.y0){let Lt=(vt-y.y0)/Math.max(1,E-y.y0);Yt=Lt*Lt*(3-2*Lt);let st=y.order[y.L[L*U+ie]];if(st===void 0)for(let le=1;le<6&&st===void 0;le++)for(let It=-le;It<=le&&st===void 0;It++)for(let Nt=-le;Nt<=le&&st===void 0;Nt++){let T=Math.max(0,Math.min(U*U-1,(L+It)*U+ie+Nt));st=y.order[y.L[T]]}(st===void 0||y.count<2)&&(Yt=0),ve=st===void 0?0:st%2}return D.push(ve,Yt),F.set(kt,se),se},z=(X,vt)=>{let St=Math.min(X,vt),Gt=Math.max(X,vt),kt=m[St]/(m[St]-m[Gt]),ee=St%U,se=St/U|0,ie=Gt%U,L=Gt/U|0;return K(ee+(ie-ee)*kt,se+(L-se)*kt,0,"e"+St+"_"+Gt)},Q=X=>K(X%U,X/U|0,X),W=[],tt=[],pt=(X,vt,St)=>{let Gt=[X,vt,St],kt=Gt.map(st=>m[st]>0),ee=kt[0]+kt[1]+kt[2];if(!ee)return;if(ee===3){W.push(Q(X),Q(vt),Q(St));return}let se=ee===1?kt.indexOf(!0):kt.indexOf(!1),ie=Gt[se],L=Gt[(se+1)%3],ve=Gt[(se+2)%3],Yt=z(ie,L),Lt=z(ie,ve);ee===1?(W.push(Q(ie),Yt,Lt),tt.push(Yt,Lt)):(W.push(Yt,Q(L),Q(ve),Yt,Q(ve),Lt),tt.push(Lt,Yt))};for(let X=Math.max(0,S-2);X<Math.min(U-1,E+2);X++)for(let vt=Math.max(0,g-2);vt<Math.min(U-1,f+2);vt++){let St=X*U+vt,Gt=St+1,kt=St+U,ee=kt+1;(vt+X)%2?(pt(St,kt,Gt),pt(Gt,kt,ee)):(pt(St,kt,ee),pt(St,ee,Gt))}let yt=N.length/3,Vt=new He;Vt.setAttribute("position",new de(N,3)),Vt.setIndex(W),Vt.computeVertexNormals();let Z=Vt.attributes.normal.array,ut=[],Mt=[],Rt=[],ft=[],Bt=[],he=[],Pt=(e.thick??1.2)*w;for(let X of[1,-1])for(let vt=0;vt<yt;vt++)ut.push(N[vt*3],N[vt*3+1],X*N[vt*3+2]),ft.push(Z[vt*3],Z[vt*3+1],X*Z[vt*3+2]),Mt.push(k[vt*2],k[vt*2+1]),Rt.push(D[vt*2],D[vt*2+1]),Bt.push(X*Pt,1);for(let X=0;X<W.length;X+=3)he.push(W[X],W[X+1],W[X+2]),he.push(yt+W[X],yt+W[X+2],yt+W[X+1]);for(let X=0;X<tt.length;X+=2){let vt=tt[X],St=tt[X+1],Gt=N[St*3]-N[vt*3],kt=N[St*3+1]-N[vt*3+1],ee=Math.hypot(Gt,kt)||1,se=-kt/ee,ie=Gt/ee,L=Math.round((k[vt*2]+k[St*2])/2*U-.5+se*2),ve=Math.round((1-(k[vt*2+1]+k[St*2+1])/2)*U-.5-ie*2);(m[ve*U+L]??-1)>0&&(se=-se,ie=-ie);let Lt=ut.length/3;for(let[st,le]of[[vt,1],[St,1],[vt,-1],[St,-1]])ut.push(N[st*3],N[st*3+1],0),ft.push(se,ie,0),Mt.push(k[st*2],k[st*2+1]),Rt.push(D[st*2],D[st*2+1]),Bt.push(le*Pt,0);kt*se-Gt*ie<0?he.push(Lt,Lt+1,Lt+2,Lt+1,Lt+3,Lt+2):he.push(Lt,Lt+2,Lt+1,Lt+1,Lt+2,Lt+3)}let Kt=new He;Kt.setAttribute("position",new de(ut,3)),Kt.setAttribute("normal",new de(ft,3)),Kt.setAttribute("uv",new de(Mt,2)),Kt.setAttribute("aLeg",new de(Rt,2)),Kt.setAttribute("aEdge",new de(Bt,2)),Kt.setIndex(he);let oe=document.createElement("canvas");oe.width=512,oe.height=512;let qt=oe.getContext("2d"),xe=qt.createImageData(512,512);for(let X=0;X<512;X++){let vt=Nl((X+.5)/512*U-.5,0,U-1.001),St=vt|0,Gt=vt-St;for(let kt=0;kt<512;kt++){let ee=Nl((kt+.5)/512*U-.5,0,U-1.001),se=ee|0,ie=ee-se,L=St*U+se,ve=(m[L]*(1-ie)+m[L+1]*ie)*(1-Gt)+(m[L+U]*(1-ie)+m[L+U+1]*ie)*Gt,Yt=Nl(128-ve*90,0,255),Lt=(X*512+kt)*4;xe.data[Lt]=Yt,xe.data[Lt+1]=Yt,xe.data[Lt+2]=Yt,xe.data[Lt+3]=255}}return qt.putImageData(xe,0,0),{geometry:Kt,hole:oe,footY:(U/2-(E+.5))*w,centerX:(H-U/2+.5)*w,width:(f-g)*w,height:(E-S)*w,legCount:y.count,feet:y.feet.map(([X,vt])=>({x:((X+vt)/2-H)*w,w:(vt-X)*w})),base:{x:((I+R)/2-H)*w,w:(R-I)*w},vertices:ut.length/3}}var Ie=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Fl=Math.PI/180,Ul=i=>new As({color:i,roughness:1});function ja(i,t,e,n=0,s=0,r=0){let a=new Xe(t,e);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function s0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,.68],[.33,.48],[.65,.1],[1,0]])e.addColorStop(n,"rgba(45,31,12,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new qi(i)}function cu(i,t,e,n){let s=Qa(i,4,{thick:.46,margin:2.45});if(!s)return null;let r=new cn,a=new cn;r.add(a);let o=new qi(i);o.colorSpace=ze,o.anisotropy=4;let c=Ul(16776953);c.map=o,c.bumpMap=n,c.bumpScale=.52;let l=s.geometry,h=l.attributes.position,u=l.attributes.aEdge,d=h.clone(),m=h.clone();for(let I=0;I<h.count;I++){let R=h.getX(I),N=h.getY(I),k=h.getZ(I),D=Ie(.02,.42,N),F=u.getX(I),H=Math.sin(31*R-12*N)*Math.sin(23*N+2*R)*.008+Math.sin(10*R-7*N)*.012,K=t?Ie(-.98,-1.82,R):0;h.setZ(I,k*(.55+.33*D)+F+H*D),d.setZ(I,F*.18),m.setXYZ(I,R+.095*K,Math.max(.003,N-.83*K),h.getZ(I)-.33*K)}l.morphAttributes.position=[d,m],l.computeVertexNormals();let _=[];for(let I=0;I<h.count;I++)if(!(u.getY(I)>.5)){for(let R of[I,I+1])_.push(m.getX(R),m.getY(R),(m.getZ(R)+m.getZ(R+2))*.5);I+=3}let M=new He;M.setAttribute("position",new de(_,3));let g=new vs(M,new Xi({color:9203786,transparent:!0,opacity:.42}));a.add(g);let f=ja(a,l,c),S=t?[[-.57,.254,.02],[.574,.26,.103]]:s.feet.length>=2?s.feet.slice(0,5).map(I=>[I.x,Math.min(.32,Math.max(.16,I.w*.69)),.1]):[[s.base.x-.13,.18,.12],[s.base.x+.13,.18,.12]],E=Ul(16446169),A=Ul(16163640);A.bumpMap=n,A.bumpScale=.65;let w=new Jn,b=new cn;r.add(b);function p(I,R,N,k){let D=new Xe(new Zn(N,k),new Hi({map:e,transparent:!0,depthWrite:!1}));return D.rotation.x=-Math.PI/2,D.position.set(I,.003,R),b.add(D),D}for(let[I,R,N]of S){ja(b,w,E,I,.018,-.078).scale.set(R,.027,.63),ja(b,w,E,I,(N+.19)*.5,-.075).scale.set(R,N+.19,.025);let F=new bs(1,24,14),H=F.attributes.position;for(let z=0;z<H.count;z++){let Q=1+.043*Math.sin(7*H.getX(z)+H.getY(z)*3.2)*Math.sin(4*H.getZ(z));H.setXYZ(z,H.getX(z)*Q,Math.max(-.71,H.getY(z)*Q),H.getZ(z)*Q)}F.computeVertexNormals(),ja(b,F,A,I,.108,-.238).scale.set(R*.59,.114,.14),p(I,-.08,R*2.6,1.18)}p(0,0,s.width*.92,.94);let y=t&&p(-1.54,-.31,.6,.42);return{root:r,shape:s,pose(I,R,N){let k=Ie(.01,.86,I);y&&(y.material.opacity=N),g.visible=(!t||N>.98)&&I>.96;let D=t?.018:.14;a.rotation.x=-Math.PI/2*(1-I),a.position.y=.008+D*I,f.morphTargetInfluences[0]=1-k,f.morphTargetInfluences[1]=N,b.visible=I>.42,b.scale.y=Math.max(.001,Ie(.42,.98,I)),b.scale.z=Math.max(.001,Ie(.42,.96,I)),r.rotation.y=R*Fl},dispose(){r.traverse(I=>{I.geometry?.dispose(),I.material?.dispose()}),o.dispose()}}}function hu(i,t){let e=i.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0});if(!e)return;let n=new Ya({canvas:i,context:e,alpha:!0,antialias:!0}),s=new ps,r=new di(-3,3,3,-3,.1,100),a=s0(),o=new Wi(new Uint8Array(256*256).map((g,f)=>Math.round(127+75*Math.sin(f*f*2.121)+45*Math.sin(f*37.91))),256,256,Ls);o.wrapS=o.wrapT=Bi,o.repeat.set(2,2),o.needsUpdate=!0;let c=new Rs(16776694,15919061,1.8),l=new Yi(16775406,2.1);l.castShadow=!0;let h=new Yi(16776435,0);h.position.set(-5,8,5),s.add(h),Object.assign(l.shadow.camera,{left:-3.6,right:3.6,top:3.6,bottom:-3.6,near:.1,far:28}),l.shadow.mapSize.set(1024,1024),l.shadow.radius=8,l.shadow.bias=-19e-5,l.shadow.normalBias=.011,s.add(c,l),n.shadowMap.enabled=!0,n.shadowMap.type=fi;let u=new Xe(new Zn(40,40),new Ts({color:4074269,opacity:.29,transparent:!0}));u.receiveShadow=!0,u.rotation.x=-Math.PI/2,s.add(u);let d=cu(t,!0,a,o);s.add(d.root);let m,_=1.5;function M(g,f,S,E,A,w,b,p){let y=Math.min(devicePixelRatio,_,Math.sqrt(22e5/(f*S)));(i.width!==Math.floor(f*y)||i.height!==Math.floor(S*y))&&n.setSize(f*y,S*y,!1),Object.assign(r,{left:-w/A,right:(f-w)/A,top:b/A,bottom:(b-S)/A}),r.position.set(0,20*Math.sin(E*Fl),20*Math.cos(E*Fl)),r.lookAt(0,0,0),r.updateProjectionMatrix(),l.position.set(-4.7+p*4.46,9.4-p*3.4,4.8-p*11.83),h.intensity=p*1.38,l.intensity=2.1-p*.9,d.root.visible=g===d,m&&(m.root.visible=g===m),n.render(s,r)}return{preview(g){return m&&(s.remove(m.root),m.dispose()),m=cu(g,!1,a,o),m?(s.add(m.root),!0):!1},sketch(g,f){let S=g.getContext("2d"),E=g.width,A=m.shape;m.pose(f,-21*f,0);let w=Math.min(.77/(A.width+.16),.78/(A.height+.23),.52);M(m,500,500,84-63*f,500*w,250,248+w*(A.height+.1)*228,.1),S.clearRect(0,0,E,E),S.drawImage(i,0,0,E,E)},lower(){_=1,l.shadow.radius=3},frame(g,f,S,E,A){let w=Ie(0,.38,E),b=Ie(.02,.32,E),p=Ie(.29,.63,E),y=Ie(.63,1,E),I=A*.58,R=I+(1-I)*w,N=-2-4*A-(14-4*A)*w-51*p+70*y;d.pose(R,N,Ie(.31,.49,E));let k=83-44*A-(61-44*A)*w-9*p+34*y,D=Math.min(g*(S?.496:.814),f*(S?.876:.509)),F=Math.min(g*.8,f*.96),H=D+(F-D)*b+(Math.min(g*1.54,f*1.04)-F)*(p-y)-y*(1-y)*F*.29-(F-Math.min(F,f*.62))*y,K=(S?.668:.477)+(.5-(S?.668:.477))*b-.013*y,z=S?.5:.544+.026*Ie(.49,.6,g/f),Q=z+(.477-z)*b,W=H/3.63;M(d,g,f,k,W,g*K,f*Q+W*(1.31-.14*w+.16*p-.99*y),y)}}}var uu="data:image/webp;base64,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";var du="data:image/webp;base64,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";var o0=(i,t)=>{let e=document.createElement("canvas");e.width=t,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i.shape.hole,0,0,t,t);let s=n.getImageData(0,0,t,t).data;for(let r=0;r<s.length;r+=4)s[r]=Math.max(0,Math.min(255,(s[r]-128)*5+128));return s};function fu(i){if(!i?.shape)return null;if(i.still)return i.still;let t=512,e=document.createElement("canvas");e.width=t,e.height=t;let n=e.getContext("2d");n.drawImage(i.canvas,0,0,t,t);let s=n.getImageData(0,0,t,t),r=o0(i,t),a=t,o=0,c=t,l=0;for(let _=0;_<t*t;_++){let M=255-r[_*4];if(s.data[_*4+3]=M,M<40)continue;let g=_%t,f=_/t|0;g<a&&(a=g),g>o&&(o=g),f<c&&(c=f),f>l&&(l=f)}n.putImageData(s,0,0);let h=o-a+1,u=l-c+1,d=document.createElement("canvas");d.width=h+14,d.height=u+14;let m=d.getContext("2d");return m.shadowColor="rgba(8,30,22,.45)",m.shadowOffsetX=6,m.shadowOffsetY=5,m.shadowBlur=5,m.drawImage(e,a,c,h,u,2,2,h,u),i.still={url:d.toDataURL("image/png"),w:d.width,h:d.height},i.still}var be=i=>document.querySelector(i),l0=["年少","年中","年長","小1","小2","小3","小4","小5","小6"],c0=[["ぺたんこ",60,"親子6組",5500,["水曜 15:30","土曜 10:00"]],["ぷくっ",75,"定員8人",6600,["火曜 15:30","木曜 15:30","土曜 13:00"]],["すたすた",90,"定員8人",7700,["水曜 16:45","土曜 15:00"]]],pu=be("#grade"),Hs=be("#tGrade"),Bl=be("#choose"),Ol=be("#check"),mu=i=>c0[i<2?0:i<5?1:2];function zl(){Ol.hidden=!0,Bl.hidden=!1}function gu(i){pu.selectedIndex=Hs.selectedIndex=i;let[t,e,n,s,r]=mu(i);be("#courseName").textContent=t,be("#days").innerText=r.join("　").length<=19?r.join("　"):r.join(`
`);let a=i<2?"保護者と2人で作ります。":"送り迎えだけでも通えます。";be("#condition").innerText=e+"分・"+n+`
`+a,be("#accompany").textContent=a,be("#price").textContent="月謝"+s.toLocaleString("ja-JP")+"円";let o=be("#options"),c=o.querySelector(":checked")?.value;o.replaceChildren();for(let l of r){let h=document.createElement("label"),u=document.createElement("input");u.type="radio",u.name="day",u.value=l,u.checked=l===c,u.setAttribute("aria-describedby","warn"),h.append(u,l),o.append(h)}be("#warn").textContent="",zl()}for(let i of[pu,Hs])l0.forEach(t=>i.add(new Option(t,t))),i.addEventListener("change",()=>gu(i.selectedIndex));gu(0);be("#options").addEventListener("change",()=>be("#warn").textContent="");be("#confirm").onclick=()=>{let i=be("#options :checked");if(!i){be("#warn").textContent="希望曜日を選んでください。",be("#options input").focus();return}be("#chosen").textContent=Hs.value+"・"+mu(Hs.selectedIndex)[0],be("#chosenDay").textContent=i.value,Bl.hidden=!0,Ol.hidden=!1,be("#check h2").focus({preventScroll:!0}),Ol.scrollIntoView({block:"center"})};be("#back").onclick=()=>{zl(),Hs.focus({preventScroll:!0}),Bl.scrollIntoView({block:"center"})};function kl(i){zl(),document.querySelectorAll(".attachment").forEach(t=>{t.hidden=!i,i?t.querySelector("img").src=i:t.querySelector("img").removeAttribute("src")})}var pe=i=>document.querySelector(i),Se=pe("#pad"),we=Se.getContext("2d"),Le=Se.width,es=document.createElement("canvas");es.width=es.height=Le;var fn=es.getContext("2d"),Gl=pe("#tools"),_u=pe(".start"),to=pe("#again"),Vl=pe("#note"),Wl=new Image;Wl.src=du;var Xl=[["くろ","#2f3029"],["あか","#d14324"],["きいろ","#ffbd06"],["みどり","#1b9b46"],["あお","#2470d8"],["むらさき","#8550b8"]],h0=Xl.map(i=>u0(fn,i[1])),eo=3,vi=!1,kn=[],yi,no=0,Mi=!1,Ws=Le/2,Xs=Le/2,Hl=!1;function xu(i,t){function e(){let u=pe(".work").getBoundingClientRect();(u.bottom>innerHeight-12||u.top<12)&&pe(".work").scrollIntoView({block:"center"})}function n(u){vi=u,Se.classList.toggle("active",u),Se.tabIndex=u?0:-1,yi=void 0,Mi=!1,pe("#stop").textContent=u?"休む":"かく",pe("#stop").setAttribute("aria-label",u?"描くのを休んでスクロールする":"続きをかく"),Se.setAttribute("aria-label",u?"画用紙。矢印キーで移動、スペースでクレヨンを上げ下げします":"絵を描く画用紙"),u||s()}function s(){we.clearRect(0,0,Le,Le),we.drawImage(es,0,0),pe("#undo").disabled=pe("#clear").disabled=pe("#rise").disabled=!kn.length,document.activeElement===Se&&vi&&(we.beginPath(),we.arc(Ws,Xs,18,0,Math.PI*2),we.strokeStyle=Xl[eo][1],we.lineWidth=4,we.stroke())}function r(u){cancelAnimationFrame(no),to.hidden=_u.hidden=!0,Gl.hidden=!1,n(u),s(),Vl.textContent=Hl?"次の絵を立たせるまで、前の絵が申しこみ票に残ります。":"",(u?Se:pe("#rise")).focus({preventScroll:!0}),e()}function a(u,d,m){fn.strokeStyle=h0[u.color],fn.lineWidth=18,fn.lineJoin="round",fn.lineCap="round",fn.beginPath(),fn.moveTo(d[0],d[1]),fn.lineTo(m[0]+.02,m[1]+.02),fn.stroke()}function o(){fn.clearRect(0,0,Le,Le);for(let u of kn){if(u.sample){fn.drawImage(Wl,0,0,Le,Le);continue}u.points.forEach((d,m)=>a(u,u.points[Math.max(0,m-1)],d))}s()}function c(u,d){d&&kn.push({color:eo,points:[]});let m=kn.at(-1);m?.points&&(a(m,m.points.at(-1)||u,u),m.points.push(u),s())}function l(u){eo=u,[...pe(".colors").children].forEach((d,m)=>d.setAttribute("aria-pressed",u===m?"true":"false"))}Xl.forEach(([u,d],m)=>{let _=document.createElement("button");_.setAttribute("aria-label",u),_.style.setProperty("--wax",d),_.onclick=()=>{l(m),n(!0),Se.focus({preventScroll:!0})},pe(".colors").append(_)}),l(eo),pe("#begin").onclick=()=>r(!0),pe("#sample").onclick=async()=>{await Wl.decode(),kn=[{sample:!0}],o(),r(!1)},pe("#edit").onclick=()=>r(!0),pe("#stop").onclick=()=>{n(!vi),vi&&Se.focus({preventScroll:!0})},pe("#undo").onclick=()=>{Mi=!1,yi=void 0,kn.pop(),o(),kn.length||n(!0)},pe("#clear").onclick=()=>{cancelAnimationFrame(no),n(!1),kn=[],o(),Hl=!1,kl(null),Vl.textContent="",Gl.hidden=to.hidden=!0,_u.hidden=!1,pe("#begin").focus({preventScroll:!0})};function h(u){let d=Se.getBoundingClientRect();return[Le*(u.clientX-d.left)/d.width,Le*(u.clientY-d.top)/d.height].map(m=>Math.max(28,Math.min(Le-28,m)))}Se.onpointerdown=u=>{!vi||!u.isPrimary||u.button!==0||(u.preventDefault(),Se.blur(),yi=u.pointerId,Se.setPointerCapture(yi),c(h(u),!0))},Se.onpointermove=u=>{vi&&yi===u.pointerId&&c(h(u),!1)},Se.onlostpointercapture=Se.onpointercancel=Se.onpointerup=u=>{yi===u.pointerId&&(yi=void 0)},Se.onfocus=s,Se.onblur=()=>{Mi=!1,s()},Se.onkeydown=u=>{if(!vi)return;let d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[u.key];if(u.key==="Escape"){n(!1),pe("#stop").focus();return}if(u.key===" "){u.preventDefault(),u.repeat||(Mi=!Mi,Mi&&c([Ws,Xs],!0));return}d&&(u.preventDefault(),[Ws,Xs]=[Ws+d[0]*18,Xs+d[1]*18].map(m=>Math.max(28,Math.min(Le-28,m))),Mi?c([Ws,Xs],!1):s())},pe("#rise").onclick=()=>{if(!kn.length)return;n(!1),Gl.hidden=!0,to.hidden=!1,Vl.textContent="",Hl=!0,kl(es.toDataURL()),pe("#edit").focus({preventScroll:!0}),e();let u=document.createElement("canvas");u.width=u.height=Le;let d=u.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,Le,Le),d.drawImage(es,0,0);let m=i();if(!m||!m.preview(u)){let g=Qa(u,4);if(!g)return;let f=fu({shape:g,canvas:u}),S=new Image;g.geometry.dispose(),S.onload=()=>{if(to.hidden)return;we.clearRect(0,0,Le,Le),we.save();let E=545/Math.max(f.w,f.h),A=f.w*E,w=f.h*E,b=338+w/2;we.translate(384,b),we.shadowColor="#4c3f3055",we.shadowOffsetX=35,we.shadowOffsetY=26,we.shadowBlur=16,we.fillStyle="#c4a77b";let p=g.base.x/4*512*E,y=Math.min(86,Math.max(24,g.base.w*48*E));we.fillRect(p-y-24,-55,2*y+48,36);for(let I of[-1,1])we.fillRect(p+I*y-21,-44,42,100);we.transform(.95,-.04,.15,1,0,0),we.drawImage(S,-A/2,-w,A,w),we.restore()},S.src=f.url;return}let _=performance.now();function M(g){let f=t.matches?1:Ie(0,990,g-_);m.sketch(Se,f);let S=pe(".work").getBoundingClientRect();f<1&&S.bottom>0&&S.top<innerHeight?no=requestAnimationFrame(M):f<1&&m.sketch(Se,1)}no=requestAnimationFrame(M)}}function u0(i,t){let n=document.createElement("canvas");n.width=192,n.height=192;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,192,192);let r=s.getImageData(0,0,192,192),a=new Float32Array(36864).map(()=>Math.random());for(let o=0;o<192;o++)for(let c=0;c<192;c++){let l=(u,d)=>a[(o+d+192)%192*192+(c+u+192)%192],h=(l(0,0)*2+l(1,0)+l(0,1)+l(1,1)+l(-1,0)+l(0,-1))/7;r.data[(o*192+c)*4+3]=Math.max(0,Math.min(255,(h-.33)*1500))}return s.putImageData(r,0,0),i.createPattern(n,"repeat")}var ni=i=>document.querySelector(i),qs=matchMedia("(prefers-reduced-motion: reduce)"),vu=matchMedia("(min-width:850px) and (min-aspect-ratio:11/10),(min-aspect-ratio:13/10)"),io=ni(".intro"),d0=ni("#desk"),yu=ni(".view"),jl=ni("#dino"),Si,ql=0,Yl=0,Jl=!1,$l=0,f0=0,Zl=0;function so(){$l||($l=requestAnimationFrame(Mu))}function Mu(i){if($l=0,!Si||document.hidden)return;let t=d0.getBoundingClientRect(),e=yu.offsetWidth,n=yu.offsetHeight;if(t.bottom<0||t.top>innerHeight)return;Yl||(Yl=i),-t.top>1&&(Jl=!0);let s=qs.matches?0:Math.max(0,Math.min(1,-t.top/Math.max(1,t.height-n)));Jl||(ql=Ie(320,1950,i-Yl));let r=1-Ie(.01,.12,s);io.style.opacity=r,io.inert=r<.1,ni(".sheet").style.transform="rotate("+((vu.matches?-.85:-.52)+Ie(0,.55,s)*2.2)+"deg) scale("+(1+.14*Ie(.07,.45,s)-.088*Ie(.68,1,s))+")",i-Zl>34&&i-Zl<110&&++f0===8&&Si.lower(),Zl=i,Si.frame(e,n,vu.matches,s,qs.matches?1:ql),ni("#still").hidden=!0,!qs.matches&&!Jl&&ql<1&&so()}function Kl(){Si=null,document.documentElement.classList.add("static"),jl.hidden=!0,ni("#still").hidden=!1,io.inert=!1,io.style.opacity=1,ni("#still").src="assets/stand.webp"}jl.addEventListener("webglcontextlost",Kl);var Ql=new Image;Ql.onload=()=>{try{if(Si=hu(jl,Ql),!Si)return Kl();Mu(performance.now())}catch(i){console.warn(i),Kl()}};Ql.src=uu;for(let i of["resize","scroll","pageshow"])addEventListener(i,so,{passive:!0});document.addEventListener("visibilitychange",so);qs.addEventListener("change",so);xu(()=>Si,qs);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
