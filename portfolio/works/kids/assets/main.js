(()=>{var Rc=0,Do=1,Cc=2;var ui=1,Ic=2,Wi=3,Kn=0,ze=1,Qe=2,di=0,Xi=1,No=2,Uo=3,Fo=4,Pc=5;var fi=100,Lc=101,Dc=102,Nc=103,Uc=104,Fc=200,Oc=201,Bc=202,zc=203,Oo=204,Bo=205,kc=206,Vc=207,Gc=208,Hc=209,Wc=210,Xc=211,qc=212,Yc=213,$c=214,yr=0,Mr=1,Sr=2,Di=3,br=4,wr=5,Tr=6,Er=7,zo=0,Jc=1,Zc=2,je=0,ko=1,Vo=2,Go=3,Ho=4,Wo=5,Xo=6,qo=7;var Yo=300,On=301,Qn=302,Rs=303,Cs=304,ci=1e3,_n=1001,Ar=1002,ve=1003,Kr=1004;var $o=1005;var Oe=1006,Kc=1007;var pi=1008;var Ge=1009,Jo=1010,Zo=1011,qi=1012,Qr=1013,un=1014,tn=1015,dn=1016,jr=1017,ta=1018,mi=1020,Ko=35902,Qo=35899,jo=1021,tl=1022,fn=1023,yn=1026,wn=1027,el=1028,ea=1029,jn=1030,na=1031;var ia=1033,Is=33776,Ps=33777,Ls=33778,Ds=33779,sa=35840,ra=35841,aa=35842,oa=35843,la=36196,ca=37492,ha=37496,ua=37488,da=37489,Ns=37490,fa=37491,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,ya=37814,Ma=37815,Sa=37816,ba=37817,wa=37818,Ta=37819,Ea=37820,Aa=37821,Ra=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Us=36285,Da=36286;var os=2300,Rr=2301,xr=2302,To=2303,Eo=2400,Ao=2401,Ro=2402;var Qc=3200,nl=3201;var Na=0,jc=1,Bn="",Ue="srgb",ls="srgb-linear",cs="linear",ce="srgb";var vr=7680;var th=519,eh=512,nh=513,ih=514,il=515,sh=516,rh=517,sl=518,rl=519,ah=35044;var al="300 es",Ke=2e3,Ni=2001;function mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gu.Float16Array=Float16Array);function _u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oh(){let i=hs("canvas");return i.style.display="block",i}var tc={},Ui=null;function ol(...i){let t="THREE."+i.shift();Ui?Ui("log",t,...i):console.log(t,...i)}function lh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=lh(i);let t="THREE."+i.shift();if(Ui)Ui("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=lh(i);let t="THREE."+i.shift();if(Ui)Ui("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xn(...i){let t=i.join(" ");t in tc||(tc[t]=!0,Bt(...i))}function ch(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hh={[yr]:yr,[Sr]:Tr,[br]:br,[Di]:wr,[Mr]:Mr,[Tr]:Sr,[Er]:Er,[wr]:Di},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,Cr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function eo(i,t,e){return(1-e)*i+e*t}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;var Xt=fl,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],S=r[a+3];if(p!==S||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+p*S;m<0&&(u=-u,g=-g,_=-_,S=-S,m=-m);let f=1-o;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);f=Math.sin(f*M)/E,o=Math.sin(o*M)/E,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+S*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,p=p*f+S*o;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*p+l*g-c*u,t[e+1]=l*_+h*u+c*p-o*g,t[e+2]=c*_+h*g+o*u-l*p,t[e+3]=h*_-o*p-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"YXZ":this._x=u*h*p+c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"ZXY":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p-u*g*_;break;case"ZYX":this._x=u*h*p-c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p+u*g*_;break;case"YZX":this._x=u*h*p+c*g*_,this._y=c*g*p+u*h*_,this._z=c*h*_-u*g*p,this._w=c*h*p-u*g*_;break;case"XZY":this._x=u*h*p-c*g*_,this._y=c*g*p-u*h*_,this._z=c*h*_+u*g*p,this._w=c*h*p+u*g*_;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pl=class pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;var W=pl,no=new W,ec=new Sn,ml=class ml{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],g=n[5],_=n[8],S=s[0],m=s[3],f=s[6],M=s[1],E=s[4],w=s[7],A=s[2],b=s[5],d=s[8];return r[0]=a*S+o*M+l*A,r[3]=a*m+o*E+l*b,r[6]=a*f+o*w+l*d,r[1]=c*S+h*M+p*A,r[4]=c*m+h*E+p*b,r[7]=c*f+h*w+p*d,r[2]=u*S+g*M+_*A,r[5]=u*m+g*E+_*b,r[8]=u*f+g*w+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*p+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=p*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=g*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;var zt=ml,io=new zt,nc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:cs,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var jt=Mu();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vi,Ir=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vi===void 0&&(vi=hs("canvas")),vi.width=t.width,vi.height=t.height;let s=vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Su=0,Fi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var bu=0,ro=new W,Be=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=Oe,a=pi,o=fn,l=Ge,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Fs(),this.name="",this.source=new Fi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Yo;Be.DEFAULT_ANISOTROPY=1;var gl=class gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],g=l[5],_=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(g+1)/2,A=(f+1)/2,b=(h+u)/4,d=(p+S)/4,y=(_+m)/4;return E>w&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=d/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(p-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;var fe=gl,Pr=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Pr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},us=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zr=class Zr{constructor(t,e,n,s,r,a,o,l,c,h,p,u,g,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,S,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,g,_,S,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=g,f[7]=_,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),a=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*p,_=o*h,S=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=g+_*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*p,_=c*h,S=c*p;e[0]=u+S*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*p,_=c*h,S=c*p;e[0]=u-S*o,e[4]=-a*p,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*p,_=o*h,S=o*p;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+S,e[1]=l*p,e[5]=S*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=S-u*p,e[8]=_*p+g,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*p+_,e[10]=u-S*p}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+S,e[5]=a*h,e[9]=g*p-_,e[2]=_*p-g,e[6]=o*h,e[10]=S*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wu,t,Tu)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Vn.crossVectors(n,We),Vn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Vn.crossVectors(n,We)),Vn.normalize(),Ys.crossVectors(We,Vn),s[0]=Vn.x,s[4]=Ys.x,s[8]=We.x,s[1]=Vn.y,s[5]=Ys.y,s[9]=We.y,s[2]=Vn.z,s[6]=Ys.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],g=n[13],_=n[2],S=n[6],m=n[10],f=n[14],M=n[3],E=n[7],w=n[11],A=n[15],b=s[0],d=s[4],y=s[8],P=s[12],R=s[1],N=s[5],k=s[9],I=s[13],U=s[2],Y=s[6],Z=s[10],z=s[14],tt=s[3],$=s[7],nt=s[11],H=s[15];return r[0]=a*b+o*R+l*U+c*tt,r[4]=a*d+o*N+l*Y+c*$,r[8]=a*y+o*k+l*Z+c*nt,r[12]=a*P+o*I+l*z+c*H,r[1]=h*b+p*R+u*U+g*tt,r[5]=h*d+p*N+u*Y+g*$,r[9]=h*y+p*k+u*Z+g*nt,r[13]=h*P+p*I+u*z+g*H,r[2]=_*b+S*R+m*U+f*tt,r[6]=_*d+S*N+m*Y+f*$,r[10]=_*y+S*k+m*Z+f*nt,r[14]=_*P+S*I+m*z+f*H,r[3]=M*b+E*R+w*U+A*tt,r[7]=M*d+E*N+w*Y+A*$,r[11]=M*y+E*k+w*Z+A*nt,r[15]=M*P+E*I+w*z+A*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],g=t[14],_=t[3],S=t[7],m=t[11],f=t[15],M=l*g-c*u,E=o*g-c*p,w=o*u-l*p,A=a*g-c*h,b=a*u-l*h,d=a*p-o*h;return e*(S*M-m*E+f*w)-n*(_*M-m*A+f*b)+s*(_*E-S*A+f*d)-r*(_*w-S*b+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],g=t[11],_=t[12],S=t[13],m=t[14],f=t[15],M=e*o-n*a,E=e*l-s*a,w=e*c-r*a,A=n*l-s*o,b=n*c-r*o,d=s*c-r*l,y=h*S-p*_,P=h*m-u*_,R=h*f-g*_,N=p*m-u*S,k=p*f-g*S,I=u*f-g*m,U=M*I-E*k+w*N+A*R-b*P+d*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/U;return t[0]=(o*I-l*k+c*N)*Y,t[1]=(s*k-n*I-r*N)*Y,t[2]=(S*d-m*b+f*A)*Y,t[3]=(u*b-p*d-g*A)*Y,t[4]=(l*R-a*I-c*P)*Y,t[5]=(e*I-s*R+r*P)*Y,t[6]=(m*w-_*d-f*E)*Y,t[7]=(h*d-u*w+g*E)*Y,t[8]=(a*k-o*R+c*y)*Y,t[9]=(n*R-e*k-r*y)*Y,t[10]=(_*b-S*w+f*M)*Y,t[11]=(p*w-h*b-g*M)*Y,t[12]=(o*P-a*N-l*y)*Y,t[13]=(e*N-n*P+s*y)*Y,t[14]=(S*E-_*A-m*M)*Y,t[15]=(h*A-p*E+u*M)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,g=r*h,_=r*p,S=a*h,m=a*p,f=o*p,M=l*c,E=l*h,w=l*p,A=n.x,b=n.y,d=n.z;return s[0]=(1-(S+f))*A,s[1]=(g+w)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(g-w)*b,s[5]=(1-(u+f))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(_+E)*d,s[9]=(m-M)*d,s[10]=(1-(u+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=yi.set(s[0],s[1],s[2]).length(),o=yi.set(s[4],s[5],s[6]).length(),l=yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,h=1/o,p=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=p,sn.elements[9]*=p,sn.elements[10]*=p,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Ke)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ni)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Ke)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ni)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zr.prototype.isMatrix4=!0;var ge=Zr,yi=new W,sn=new ge,wu=new W(0,0,0),Tu=new W(1,1,1),Vn=new W,Ys=new W,We=new W,sc=new ge,rc=new Sn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Oi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eu=0,ac=new W,Mi=new Sn,Rn=new ge,$s=new W,is=new W,Au=new W,Ru=new Sn,oc=new W(1,0,0),lc=new W(0,1,0),cc=new W(0,0,1),hc={type:"added"},Cu={type:"removed"},Si={type:"childadded",child:null},ao={type:"childremoved",child:null},oo=!0,lo=!0,ke=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Nn,n=new Sn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=oo,this.matrixWorldAutoUpdate=lo,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(is,$s,this.up):Rn.lookAt($s,is,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Mi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Si.child=t,this.dispatchEvent(Si),Si.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cu),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,Au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lo=t}};ke.DEFAULT_UP=new W(0,1,0);var cn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},si={h:0,s:0,l:0};function co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=xu(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=co(a,r,t+1/3),this.g=co(a,r,t),this.b=co(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return jt.workingToColorSpace(Le.copy(this),t),Math.round(te(Le.r*255,0,255))*65536+Math.round(te(Le.g*255,0,255))*256+Math.round(te(Le.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ue){jt.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(si),rn.s===0&&(rn.h=si.h),si.s===0&&(si.h=rn.h);let n=eo(rn.h,si.h,e),s=eo(rn.s,si.s,e),r=eo(rn.l,si.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new qt;qt.NAMES=uh;var ds=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new W,Cn=new W,ho=new W,In=new W,bi=new W,wi=new W,uc=new W,uo=new W,fo=new W,po=new W,mo=new fe,go=new fe,_o=new fe,fs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Cn.subVectors(n,e),ho.subVectors(t,e);let a=an.dot(an),o=an.dot(Cn),l=an.dot(ho),c=Cn.dot(Cn),h=Cn.dot(ho),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(_o,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Cn.subVectors(t,e),an.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),an.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bi.subVectors(s,n),wi.subVectors(r,n),uo.subVectors(t,n);let l=bi.dot(uo),c=wi.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,s);let h=bi.dot(fo),p=wi.dot(fo);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(bi,a);po.subVectors(t,r);let g=bi.dot(po),_=wi.dot(po);if(_>=0&&g<=_)return e.copy(r);let S=g*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(wi,o);let m=h*_-g*p;if(m<=0&&p-h>=0&&g-_>=0)return uc.subVectors(r,s),o=(p-h)/(p-h+(g-_)),e.copy(s).addScaledVector(uc,o);let f=1/(m+S+u);return a=S*f,o=u*f,e.copy(n).addScaledVector(bi,a).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ss),Zs.subVectors(this.max,ss),Ti.subVectors(t.a,ss),Ei.subVectors(t.b,ss),Ai.subVectors(t.c,ss),!xo(Pu,Ti,Ei,Ai,Zs)))return!1;Gn.subVectors(Ei,Ti),Hn.subVectors(Ai,Ei),ri.subVectors(Ti,Ai);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-ri.z,ri.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,ri.z,0,-ri.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-ri.y,ri.x,0];return xo(e,Ti,Ei,Ai,Zs)?(Ks.crossVectors(Gn,Hn),e=[Ks.x,Ks.y,Ks.z],xo(e,Ti,Ei,Ai,Zs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new W,new W,new W,new W,new W,new W,new W,new W],on=new W,Js=new Xn,Ti=new W,Ei=new W,Ai=new W,Gn=new W,Hn=new W,ri=new W,ss=new W,Zs=new W,Ks=new W,ai=new W,Pu=[1,0,0,0,1,0,0,0,1];function xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new W,Qs=new Xt,Lu=0,vn=class extends Mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.array)}};var ps=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ms=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Du=new Xn,rs=new W,vo=new W,zi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);let e=rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(vo)),this.expandByPoint(rs.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nu=0,Ze=new ge,yo=new ke,Ri=new W,Xe=new Xn,as=new Xn,mn=new W,js=new W,tr=new W,hn=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?ms:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(js.addVectors(this.boundingBox.min,Xe.min),tr.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(js),this.boundingBox.expandByPoint(tr)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(js.addVectors(Xe.min,as.min),tr.addVectors(Xe.max,as.max),Xe.expandByPoint(js),Xe.expandByPoint(tr)):(Xe.expandByPoint(as.min),Xe.expandByPoint(as.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(t,c),mn.add(Ri)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new W,l[P]=new W;let h=new W,p=new W,u=new W,g=new Xt,_=new Xt,S=new Xt,m=new W,f=new W;function M(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),S.fromBufferAttribute(r,N),p.sub(h),u.sub(h),_.sub(g),S.sub(g);let k=1/(_.x*S.y-S.x*_.y);isFinite(k)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(k),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(k),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(f),l[R].add(f),l[N].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let N=E[P],k=N.start,I=N.count;for(let U=k,Y=Math.min(t.count,k+I);U<Y;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new W,A=new W,b=new W,d=new W;function y(P){b.fromBufferAttribute(s,P),d.copy(b);let R=o[P];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),A.crossVectors(d,R);let k=A.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,k)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,p=new W;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),S=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new vn(u,h,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let g=c[p];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=new W,Uu=new W,Fu=new zt,ln=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mo.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ou=0,Un=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Xi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ln=new W,So=new W,er=new W,nr=new W,gs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=nr.dot(this.direction),l=-nr.dot(er),c=nr.lengthSq(),h=Math.abs(1-a*a),p,u,g,_;if(h>0)if(p=a*l-o,u=a*o-l,_=r*h,p>=0)if(u>=-_)if(u<=_){let S=1/h;p*=S,u*=S,g=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(So).addScaledVector(er,u),g}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,S=e.y-a.y,m=e.z-a.z,f=n.x-a.x,M=n.y-a.y,E=n.z-a.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(h),d,y,P,R,N,k,I,U,Y,Z,z,tt;if(w>=A&&w>=b?(P=l,k=p,Y=_,tt=f,l>=0?(d=c,y=h,R=u,N=g,I=S,U=m,Z=M,z=E):(d=h,y=c,R=g,N=u,I=m,U=S,Z=E,z=M)):A>=b?(P=c,k=u,Y=S,tt=M,c>=0?(d=h,y=l,R=g,N=p,I=m,U=_,Z=E,z=f):(d=l,y=h,R=p,N=g,I=_,U=m,Z=f,z=E)):(P=h,k=g,Y=m,tt=E,h>=0?(d=l,y=c,R=p,N=u,I=_,U=S,Z=f,z=M):(d=c,y=l,R=u,N=p,I=S,U=_,Z=M,z=f)),P===0)return null;let $=d/P,nt=y/P,H=1/P,j=R-$*k,ft=N-nt*k,F=I-$*Y,at=U-nt*Y,ot=Z-$*tt,Mt=z-nt*tt,lt=ot*at-Mt*F,Lt=j*Mt-ft*ot,Zt=F*ft-at*j;if(s){if(lt<0||Lt<0||Zt<0)return null}else if((lt<0||Lt<0||Zt<0)&&(lt>0||Lt>0||Zt>0))return null;let It=lt+Lt+Zt;if(It===0)return null;let se=H*(lt*k+Lt*Y+Zt*tt);return(It>0?se<0:se>0)?null:this.at(se/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dc=new ge,oi=new gs,ir=new zi,fc=new W,sr=new W,rr=new W,ar=new W,pc=new W,mc=new W,gc=new W,or=new Xt,lr=new Xt,cr=new Xt,bo=new fe,hr=new fe,_c=new W,ur=new W,Ve=class extends ke{constructor(t=new hn,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){hr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(bo.fromBufferAttribute(a[c],e),o?hr.addScaledVector(bo,p):hr.addScaledVector(bo.sub(n),p))}n.add(hr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(ir.containsPoint(oi.origin)===!1&&(oi.intersectSphere(ir,fc)===null||oi.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(dc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],f=a[m.materialIndex],M=Math.max(m.start,g.start),E=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let w=M,A=E;w<A;w+=3){let b=o.getX(w),d=o.getX(w+1),y=o.getX(w+2);s=dr(this,f,t,n,c,h,p,b,d,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let m=_,f=S;m<f;m+=3){let M=o.getX(m),E=o.getX(m+1),w=o.getX(m+2);s=dr(this,a,t,n,c,h,p,M,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],f=a[m.materialIndex],M=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=M,A=E;w<A;w+=3){let b=w,d=w+1,y=w+2;s=dr(this,f,t,n,c,h,p,b,d,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let m=_,f=S;m<f;m+=3){let M=m,E=m+1,w=m+2;s=dr(this,a,t,n,c,h,p,M,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bu(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;ur.copy(o),ur.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ur);return c<e.near||c>e.far?null:{distance:c,point:ur.clone(),object:i}}function dr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,sr),i.getVertexAttribute("position",l,rr),i.getVertexAttribute("position",c,ar);let h=Bu(i,t,e,n,sr,rr,ar,_c);if(h){let p=new W;fs.getBarycoord(_c,sr,rr,ar,p),s&&(i.getVertexAttribute("uv",o,or),i.getVertexAttribute("uv",l,lr),i.getVertexAttribute("uv",c,cr),h.uv=new Xt().addScaledVector(or,p.x).addScaledVector(lr,p.y).addScaledVector(cr,p.z)),r&&(i.getVertexAttribute("uv1",o,or),i.getVertexAttribute("uv1",l,lr),i.getVertexAttribute("uv1",c,cr),h.uv1=new Xt().addScaledVector(or,p.x).addScaledVector(lr,p.y).addScaledVector(cr,p.z)),a&&(i.getVertexAttribute("normal",o,pc),i.getVertexAttribute("normal",l,mc),i.getVertexAttribute("normal",c,gc),h.normal=new W().addScaledVector(pc,p.x).addScaledVector(mc,p.y).addScaledVector(gc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};fs.getNormal(sr,rr,ar,u.normal),h.face=u,h.barycoord=p}return h}var Nr=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=new zi,zu=new Xt(.5,.5),fr=new W,qn=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],g=r[7],_=r[8],S=r[9],m=r[10],f=r[11],M=r[12],E=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,g-h,f-_,A-M).normalize(),s[1].setComponents(c+a,g+h,f+_,A+M).normalize(),s[2].setComponents(c+o,g+p,f+S,A+E).normalize(),s[3].setComponents(c-o,g-p,f-S,A-E).normalize(),n)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,g-u,f-m,A-w).normalize();else if(s[4].setComponents(c-l,g-u,f-m,A-w).normalize(),e===Ke)s[5].setComponents(c+l,g+u,f+m,A+w).normalize();else if(e===Ni)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=zu.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new ge,Ur=class i{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qn),n[s].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _s=class extends Be{constructor(t=[],e=On,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hi=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Be{constructor(t,e,n=un,s,r,a,o=ve,l=ve,c,h=yn,p=1){if(h!==yn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xs=class extends Fn{constructor(t,e=un,n=On,s,r,a=ve,o=ve,l,c=yn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vs=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(p,2));function _(S,m,f,M,E,w,A,b,d,y,P){let R=w/d,N=A/y,k=w/2,I=A/2,U=b/2,Y=d+1,Z=y+1,z=0,tt=0,$=new W;for(let nt=0;nt<Z;nt++){let H=nt*N-I;for(let j=0;j<Y;j++){let ft=j*R-k;$[S]=ft*M,$[m]=H*E,$[f]=U,c.push($.x,$.y,$.z),$[S]=0,$[m]=0,$[f]=b>0?1:-1,h.push($.x,$.y,$.z),p.push(j/d),p.push(1-nt/y),z+=1}}for(let nt=0;nt<y;nt++)for(let H=0;H<d;H++){let j=u+H+Y*nt,ft=u+H+Y*(nt+1),F=u+(H+1)+Y*(nt+1),at=u+(H+1)+Y*nt;l.push(j,ft,at),l.push(ft,F,at),tt+=6}o.addGroup(g,tt,P),g+=tt,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yn=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,g=[],_=[],S=[],m=[];for(let f=0;f<h;f++){let M=f*u-a;for(let E=0;E<c;E++){let w=E*p-r;_.push(w,-M,0),S.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let E=M+c*f,w=M+c*(f+1),A=M+1+c*(f+1),b=M+1+c*f;g.push(E,w,b),g.push(w,A,b)}this.setIndex(g),this.setAttribute("position",new Te(_,3)),this.setAttribute("normal",new Te(S,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ys=class extends Un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=gi(i[e]);for(let s in n)t[s]=n[s]}return t}function vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ku(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var dh={clone:gi,merge:De},Vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gi(t.uniforms),this.uniformsGroups=ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fr=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gi=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Or=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ci(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $n=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Br=class extends $n{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ao:r=t,o=2*e-n;break;case Ro:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ao:a=t,l=2*n-e;break;case Ro:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),S=_*_,m=S*_,f=-u*m+2*u*S-u*_,M=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*_+1,E=(-1-g)*m+(1.5+g)*S+.5*_,w=g*m-g*S;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+M*a[c+A]+E*a[l+A]+w*a[p+A];return r}},zr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},kr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vr=class extends $n{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-e)/(s-e),S=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let S=a[c+_],m=a[l+_],f=g*u+_*2,M=p[f],E=p[f+1],w=t*u+_*2,A=h[w],b=h[w+1],d=Wu(n,e,M,A,s);r[_]=fh(d,S,E,b,m)}return r}};function fh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Hu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ci(e,this.TimeBufferType),this.values=Ci(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ci(t.times,Array),values:Ci(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pr(t.settings)&&(n.settings={inTangents:Ci(t.settings.inTangents,Array),outTangents:Ci(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case os:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case xr:e=this.InterpolantFactoryMethodSmooth;break;case To:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return xr;case this.InterpolantFactoryMethodBezier:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pr(this.settings)&&(yc(this.settings.inTangents,t),yc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pr(this.settings)&&(Mc(this.settings.inTangents,t),Mc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_u(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,g=p+n;for(let _=0;_!==n;++_){let S=e[p+_];if(S!==e[u+_]||S!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[p+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Rr;var Jn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=os;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};Gr.prototype.ValueTypeName="color";var Hr=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};Hr.prototype.ValueTypeName="number";var Wr=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ms=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=os;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};Xr.prototype.ValueTypeName="vector";var qr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ph=new qr,Yr=class{constructor(t){this.manager=t!==void 0?t:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bs=class extends Ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wo=new ge,Sc=new W,bc=new W,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Ge,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ni||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mr=new W,gr=new Sn,gn=new W,ws=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mr,gr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mr,gr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wn=new W,wc=new Xt,Tc=new Xt,Fe=class extends ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Tc),e.subVectors(Tc,wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ts=class extends ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Co=class extends $r{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Co}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ii=-90,Pi=1,Hi=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Ii,Pi,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Ii,Pi,t,e);r.layers=this.layers,this.add(r);let a=new Fe(Ii,Pi,t,e);a.layers=this.layers,this.add(a);let o=new Fe(Ii,Pi,t,e);o.layers=this.layers,this.add(o);let l=new Fe(Ii,Pi,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Ii,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ni)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Jr=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hl="\\[\\]\\.:\\/",Xu=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",qu="[^"+hl.replace("\\.","")+"]",Yu=/((?:WC+[\/:])*)/.source.replace("WC",ul),$u=/(WCOD+)?/.source.replace("WCOD",qu),Ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),Ku=new RegExp("^"+Yu+$u+Ju+Zu+"$"),Qu=["material","materials","bones","map"],_r=["__proto__","constructor","prototype"],Io=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(t){let e=Ku.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_r.includes(n)||_r.includes(e.objectIndex)||_r.includes(s)||_r.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Io;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a0=new Float32Array(1);var Ec=new ge,As=class{constructor(t,e,n=0,s=1/0){this.ray=new gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ec.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ec),this}intersectObject(t,e=!0,n=[]){return Po(t,this,n,e),n.sort(Ac),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Po(t[s],this,n,e);return n.sort(Ac),n}};function Ac(i,t){return i.distance-t.distance}function Po(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Po(r[a],t,e,!0)}}var _l=class _l{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_l.prototype.isMatrix2=!0;var Lo=_l;function dl(i,t,e,n){let s=ju(n);switch(e){case jo:return i*t;case el:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case jn:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case tl:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case Is:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case oa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case Ns:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Us:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(i){switch(i){case Ge:case Jo:return{byteLength:1,components:1};case qi:case Zo:case dn:return{byteLength:2,components:1};case jr:case ta:return{byteLength:2,components:4};case un:case Qr:case tn:return{byteLength:4,components:1};case Ko:case Qo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ed(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let S=u[g],m=u[_];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,S=u.length;_<S;_++){let m=u[_];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yd=`#ifdef USE_ANISOTROPY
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
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,jd=`uniform sampler2D dfgLUT;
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
}`,tf=`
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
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
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform float backgroundBlurriness;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:hd,batching_vertex:ud,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:vd,clipping_planes_vertex:yd,color_fragment:Md,color_pars_fragment:Sd,color_pars_vertex:bd,color_vertex:wd,common:Td,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Ad,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Id,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Ud,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:Bd,fog_pars_vertex:zd,fog_fragment:kd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:$d,lights_toon_pars_fragment:Jd,lights_phong_fragment:Zd,lights_phong_pars_fragment:Kd,lights_physical_fragment:Qd,lights_physical_pars_fragment:jd,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,lightprobes_pars_fragment:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:uf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:_f,morphtarget_pars_vertex:xf,morphtarget_vertex:vf,normal_fragment_begin:yf,normal_fragment_maps:Mf,normal_pars_fragment:Sf,normal_pars_vertex:bf,normal_vertex:wf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:If,packing:Pf,premultiplied_alpha_fragment:Lf,project_vertex:Df,dithering_fragment:Nf,dithering_pars_fragment:Uf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:Of,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:zf,shadowmap_vertex:kf,shadowmask_pars_fragment:Vf,skinbase_vertex:Gf,skinning_pars_vertex:Hf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:qf,specularmap_pars_fragment:Yf,tonemapping_fragment:$f,tonemapping_pars_fragment:Jf,transmission_fragment:Zf,transmission_pars_fragment:Kf,uv_pars_fragment:Qf,uv_pars_vertex:jf,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distance_vert:hp,distance_frag:up,equirect_vert:dp,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:Sp,meshnormal_frag:bp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Ip,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Np,sprite_frag:Up},zs=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:di});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Oe),new Hi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ba=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hi(1,10,null),this._boxMesh=new Ve(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===On||t.mapping===Qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function za(i,t,e){return new zs(i,{minFilter:pi,generateMipmaps:t,type:dn,colorSpace:ls,depthBuffer:e})}function $i(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ze,blending:di,depthTest:!1,depthWrite:!1})}function mh(i){return $i(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gh(i){return $i(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fp=256,_h=256,Op=512,yl=class{constructor(t){this._cubeMapGenerator=new Ba(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),Fp),o=Math.min(2*a,_h),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=za(a,!1,!1),n.texture.minFilter=Oe);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bp());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===On||t.mapping===Qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),_h),Op);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=za(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bp(){return $i("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},En={basic:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:De([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:De([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:De([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:De([yt.points,yt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:De([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:De([yt.common,yt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:De([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:De([yt.sprite,yt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:De([yt.common,yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:De([yt.lights,yt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};En.physical={uniforms:De([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Fa={r:0,b:0,g:0},zp=new ge,Oh=new zt;Oh.set(-1,0,0,0,1,0,0,0,1);function kp(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,g=new WeakMap,_=null;function S(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let d=b.mapping;(d===On||d===Qn||d===Rs||d===Cs)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,d=g.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(A,d));let y=A.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==y){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new yl(i)),d.renderTarget=_.fromTexture(b,y,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function f(A){let b=!1,d=S(A);d===null?E(a,o):d&&d.isColor&&(E(d,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,b){let d=S(b);d&&d.isCubeTexture?(c===void 0&&(c=new Ve(new ki(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:gi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oh),c.material.toneMapped=jt.getTransfer(d.colorSpace)!==ce,(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ve(new Yn(2,2),new bn({name:"BackgroundMaterial",uniforms:gi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(d.colorSpace)!==ce,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,b){A.getRGB(Fa,cl(i)),e.buffers.color.setClear(Fa.r,Fa.g,Fa.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:f,addToRenderList:M,dispose:w}}function Vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,k,I,U,Y){let Z=!1,z=p(N,U,I,k);r!==z&&(r=z,c(r.object)),Z=g(N,U,I,Y),Z&&_(N,U,I,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(N,k,I,U),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,k,I,U){let Y=U.wireframe===!0,Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);let z=N.isInstancedMesh===!0?N.id:0,tt=Z[z];tt===void 0&&(tt={},Z[z]=tt);let $=tt[I.id];$===void 0&&($={},tt[I.id]=$);let nt=$[Y];return nt===void 0&&(nt=u(l()),$[Y]=nt),nt}function u(N){let k=[],I=[],U=[];for(let Y=0;Y<e;Y++)k[Y]=0,I[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:U,object:N,attributes:{},index:null}}function g(N,k,I,U){let Y=r.attributes,Z=k.attributes,z=0,tt=I.getAttributes();for(let $ in tt)if(tt[$].location>=0){let H=Y[$],j=Z[$];if(j===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),H===void 0||H.attribute!==j||j&&H.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function _(N,k,I,U){let Y={},Z=k.attributes,z=0,tt=I.getAttributes();for(let $ in tt)if(tt[$].location>=0){let H=Z[$];H===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let j={};j.attribute=H,H&&H.data&&(j.data=H.data),Y[$]=j,z++}r.attributes=Y,r.attributesNum=z,r.index=U}function S(){let N=r.newAttributes;for(let k=0,I=N.length;k<I;k++)N[k]=0}function m(N){f(N,0)}function f(N,k){let I=r.newAttributes,U=r.enabledAttributes,Y=r.attributeDivisors;I[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),Y[N]!==k&&(i.vertexAttribDivisor(N,k),Y[N]=k)}function M(){let N=r.newAttributes,k=r.enabledAttributes;for(let I=0,U=k.length;I<U;I++)k[I]!==N[I]&&(i.disableVertexAttribArray(I),k[I]=0)}function E(N,k,I,U,Y,Z,z){z===!0?i.vertexAttribIPointer(N,k,I,Y,Z):i.vertexAttribPointer(N,k,I,U,Y,Z)}function w(N,k,I,U){S();let Y=U.attributes,Z=I.getAttributes(),z=k.defaultAttributeValues;for(let tt in Z){let $=Z[tt];if($.location>=0){let nt=Y[tt];if(nt===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let H=nt.normalized,j=nt.itemSize,ft=t.get(nt);if(ft===void 0)continue;let F=ft.buffer,at=ft.type,ot=ft.bytesPerElement,Mt=at===i.INT||at===i.UNSIGNED_INT||nt.gpuType===Qr;if(nt.isInterleavedBufferAttribute){let lt=nt.data,Lt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Zt=nt.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let It=0;It<$.locationSize;It++)f($.location+It,lt.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<$.locationSize;It++)m($.location+It);i.bindBuffer(i.ARRAY_BUFFER,F);for(let It=0;It<$.locationSize;It++)E($.location+It,j/$.locationSize,at,H,Lt*ot,(Zt+j/$.locationSize*It)*ot,Mt)}else{if(nt.isInstancedBufferAttribute){for(let lt=0;lt<$.locationSize;lt++)f($.location+lt,nt.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let lt=0;lt<$.locationSize;lt++)m($.location+lt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let lt=0;lt<$.locationSize;lt++)E($.location+lt,j/$.locationSize,at,H,j*ot,j/$.locationSize*lt*ot,Mt)}}else if(z!==void 0){let H=z[tt];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv($.location,H);break;case 3:i.vertexAttrib3fv($.location,H);break;case 4:i.vertexAttrib4fv($.location,H);break;default:i.vertexAttrib1fv($.location,H)}}}}M()}function A(){P();for(let N in n){let k=n[N];for(let I in k){let U=k[I];for(let Y in U){let Z=U[Y];for(let z in Z)h(Z[z].object),delete Z[z];delete U[Y]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let I in k){let U=k[I];for(let Y in U){let Z=U[Y];for(let z in Z)h(Z[z].object),delete Z[z];delete U[Y]}}delete n[N.id]}function d(N){for(let k in n){let I=n[k];for(let U in I){let Y=I[U];if(Y[N.id]===void 0)continue;let Z=Y[N.id];for(let z in Z)h(Z[z].object),delete Z[z];delete Y[N.id]}}}function y(N){for(let k in n){let I=n[k],U=N.isInstancedMesh===!0?N.id:0,Y=I[U];if(Y!==void 0){for(let Z in Y){let z=Y[Z];for(let tt in z)h(z[tt].object),delete z[tt];delete Y[Z]}delete I[U],Object.keys(I).length===0&&delete n[k]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function Gp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==fn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ge&&d!==tn&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:b}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,E=M*4,w=f.clippingState||null;l.value=w,w=h(_,u,E,g);for(let A=0;A!==E;++A)w[A]=e[A];f.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,g,_){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,_!==!0||m===null){let f=g+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,w=g;E!==S;++E,w+=4)a.copy(p[E]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var xh=256,Xp=3,qp=20,Bh=256,zh=16,Yp=3,$p=new W,Jp=new qt,ka=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ba(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$p}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Jp));let m=new Hi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xh,Ua(t))}_fromTexture(t,e){t.mapping===On||t.mapping===Qn?this._setSize(t.image.length===0?xh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=za(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=za(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zp(),this._integrationMaterial=Kp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zp(){return $i("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bh}u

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
	`)}function Kp(){return $i("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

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
	`)}function Qp(){return $i("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qp}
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
	`)}function jp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Rs||g===Cs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new zs(_.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Rs||g===Cs,S=g===On||g===Qn;if(_||S){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new ka(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return _&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new ka(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===Rs?u.mapping=On:g===Cs&&(u.mapping=Qn),u}function l(u){let g=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function p(_){let S=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let M=S!==null?S.count:m.count-1,E=m.count>=65535?ms:ps,w=new E(Math.ceil(M/3)*6,1),A=w.array;if(S!==null){let d=S.array;f=S.version;for(let y=0,P=0;y<M;y+=3){let R=d[y+0],N=d[y+1],k=d[y+2];A[P++]=R,A[P++]=N,A[P++]=N,A[P++]=k,A[P++]=k,A[P++]=R}}else{f=m.version;for(let d=0,y=0;d<M;d+=3){let P=d+0,R=d+1,N=d+2;A[y++]=P,A[y++]=R,A[y++]=R,A[y++]=N,A[y++]=N,A[y++]=P}}w.version=f;let b=r.get(_);b&&t.remove(b),r.set(_,w)}function u(_){let S=r.get(_);if(S){let m=_.index;m!==null&&S.version<m.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function nm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let S=0;for(let m=0;m<g;m++)S+=u[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),S===!0&&(E=3);let w=o.attributes.position.count*E,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*A*4*p),d=new us(b,w,A,p);d.type=tn,d.needsUpdate=!0;let y=E*4;for(let R=0;R<p;R++){let N=m[R],k=f[R],I=M[R],U=w*A*4*R;for(let Y=0;Y<N.count;Y++){let Z=Y*y;g===!0&&(s.fromBufferAttribute(N,Y),b[U+Z+0]=s.x,b[U+Z+1]=s.y,b[U+Z+2]=s.z,b[U+Z+3]=0),_===!0&&(s.fromBufferAttribute(k,Y),b[U+Z+4]=s.x,b[U+Z+5]=s.y,b[U+Z+6]=s.z,b[U+Z+7]=0),S===!0&&(s.fromBufferAttribute(I,Y),b[U+Z+8]=s.x,b[U+Z+9]=s.y,b[U+Z+10]=s.z,b[U+Z+11]=I.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Xt(w,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var am={[ko]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[Go]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Xo]:"AGX_TONE_MAPPING",[qo]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function om(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new hn;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let p=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,p),g=new Ts(-1,1,1,-1,0,1),_=null,S=null,m=!1,f,M=null,E=[],w=!1,A=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let y=0;y<E.length;y++){let P=E[y];P.setSize&&P.setSize(b,d)}},this.setEffects=function(b){E=b,w=E.length>0&&E[0].isRenderPass===!0;let d=a.width,y=a.height;E.length>0&&o===null&&(o=new qe(d,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(d,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Fn(d,y),r===!0&&(c.format=wn,c.type=mi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(d,y),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,d){if(m||b.toneMapping===je&&E.length===0)return!1;if(M=d,d!==null){let y=d.width,P=d.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return w===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=je,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=f,m=!0;let d=performance.now(),y=(d-A)/1e3;A=d;let P=a,R=o;for(let N=0;N<E.length;N++){let k=E[N];k.enabled!==!1&&(k.render(b,R,P,y),k.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(_!==b.outputColorSpace||S!==b.toneMapping){_=b.outputColorSpace,S=b.toneMapping,p.defines={},jt.getTransfer(_)===ce&&(p.defines.SRGB_TRANSFER="");let N=am[S];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(u,g),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var kh=new Be,Vh=new Fn(1,1),Gh=new xs(1),Hh=new us,Wh=new Lr,Xh=new _s,vh=[],yh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function Ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vh[s];if(r===void 0&&(r=new Float32Array(s),vh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),Ae(e,n)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),Ae(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),Ae(e,n)}}function mm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Ha(i){return i.version===0&&(i.compareFunction=rl,i.needsUpdate=!0),i}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ha(Vh):r=kh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ha(Gh):r=Xh,e.setTextureCube(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=Ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=Ji(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){let e=Ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=Ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=Ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=Ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ha(Vh):a=kh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ha(Gh):a=Xh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function wh(i,t){i.seq.push(t),i.map[t.id]=t}function $m(i,t,e){let n=i.name,s=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),a=xl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wh(e,c===void 0?new Ml(o,i,t):new Sl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new bl(o),wh(e,p)),e=p}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$m(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,Zm=0;function Km(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eh=new zt;function Qm(i){jt._getMatrix(Eh,jt.workingColorSpace,i);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case cs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Km(i.getShaderSource(t),o)}else return r}function jm(i,t){let e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tg={[ko]:"Linear",[Vo]:"Reinhard",[Go]:"Cineon",[Ho]:"ACESFilmic",[Xo]:"AgX",[qo]:"Neutral",[Wo]:"Custom"};function eg(i,t){let e=tg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oa=new W;function ng(){jt.getLuminanceCoefficients(Oa);let i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function sg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Bs(i){return i!==""}function Rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(ag,og)}function og(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wl(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hg={[ui]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function ug(i){return hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dg={[Qn]:"ENVMAP_MODE_REFRACTION"};function fg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pg={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Jc]:"ENVMAP_BLENDING_MIX",[Zc]:"ENVMAP_BLENDING_ADD"};function mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pg[i.combine]||"ENVMAP_BLENDING_NONE"}function gg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ug(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fg(e),p=mg(e),u=ig(e),g=sg(r),_=s.createProgram(),S,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(S=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==je?"#define TONE_MAPPING":"",e.toneMapping!==je?Yt.tonemapping_pars_fragment:"",e.toneMapping!==je?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),a=wl(a),a=Rh(a,e),a=Ch(a,e),o=wl(o),o=Rh(o,e),o=Ch(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=f+S+a,E=f+m+o,w=Th(s,s.VERTEX_SHADER,M),A=Th(s,s.FRAGMENT_SHADER,E);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",U=N.trim(),Y=k.trim(),Z=I.trim(),z=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{let $=Ah(s,w,"vertex"),nt=Ah(s,A,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+$+`
`+nt)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(Y===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:z,programLog:U,vertexShader:{log:Y,prefix:S},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(w),s.deleteShader(A),d=new Yi(s,_),y=rg(s,_)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,Jm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var _g=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function xg(i){return i===jn||i===Ns||i===Us}function vg(i,t,e,n,s,r){let a=new Oi,o=new Tl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,y,P,R,N,k){let I=R.fog,U=N.geometry,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=t.get(d.envMap||Y,Z),tt=u[d.type],$=n.precision;d.precision!==null&&($=n.getMaxPrecision(d.precision),$!==d.precision&&Bt("WebGLProgram.getParameters:",d.precision,"not supported, using",$,"instead."));let nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=nt!==void 0?nt.length:0,j=0;U.morphAttributes.position!==void 0&&(j=1),U.morphAttributes.normal!==void 0&&(j=2),U.morphAttributes.color!==void 0&&(j=3);let ft,F,at,ot;if(tt){let vt=En[tt];ft=vt.vertexShader,F=vt.fragmentShader}else{ft=d.vertexShader,F=d.fragmentShader;let vt=o.getVertexShaderStage(d),Wt=o.getFragmentShaderStage(d);o.update(d,vt,Wt),at=vt.id,ot=Wt.id}let Mt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,Zt=N.isBatchedMesh===!0,It=!!d.map,se=!!d.matcap,le=!!z,X=le&&z.isPMREMTexture===!0,bt=!!d.aoMap,Ct=!!d.lightMap,Vt=!!d.bumpMap&&d.wireframe===!1,Dt=!!d.normalMap,re=!!d.displacementMap,Kt=!!d.emissiveMap,ee=!!d.metalnessMap,he=!!d.roughnessMap,_e=d.anisotropy>0,D=d.clearcoat>0,$t=d.diffuseRoughness>0,Gt=d.dispersion>0,ne=d.retroreflectivity>0,ht=d.iridescence>0,xe=d.sheen>0,Nt=d.transmission>0,kt=_e&&!!d.anisotropyMap,T=D&&!!d.clearcoatMap,x=D&&!!d.clearcoatNormalMap,O=D&&!!d.clearcoatRoughnessMap,it=$t&&!!d.diffuseRoughnessMap,et=ht&&!!d.iridescenceMap,ut=ht&&!!d.iridescenceThicknessMap,pt=xe&&!!d.sheenColorMap,K=xe&&!!d.sheenRoughnessMap,Q=!!d.specularMap,dt=!!d.specularColorMap,wt=!!d.specularIntensityMap,C=Nt&&!!d.transmissionMap,J=Nt&&!!d.thicknessMap,st=!!d.gradientMap,ct=!!d.alphaMap,_t=d.alphaTest>0,xt=!!d.alphaHash,Ft=!!d.extensions,rt=je;d.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ht=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:tt,shaderType:d.type,shaderName:d.name,vertexShader:ft,fragmentShader:F,defines:d.defines,customVertexShaderID:at,customFragmentShaderID:ot,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:$,batching:Zt,batchingColor:Zt&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:It,matcap:se,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:X,envMapMaxLod:X?Ht.length-1:null,envMapSize:X?Ht[0].width:null,aoMap:bt,lightMap:Ct,bumpMap:Vt,normalMap:Dt,displacementMap:re,emissiveMap:Kt,normalMapObjectSpace:Dt&&d.normalMapType===jc,normalMapTangentSpace:Dt&&d.normalMapType===Na,packedNormalMap:Dt&&d.normalMapType===Na&&xg(d.normalMap.format),metalnessMap:ee,roughnessMap:he,anisotropy:_e,anisotropyMap:kt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:$t,diffuseRoughnessMap:it,dispersion:Gt,retroreflection:ne,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:xe,sheenColorMap:pt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:dt,specularIntensityMap:wt,transmission:Nt,transmissionMap:C,thicknessMap:J,gradientMap:st,opaque:d.transparent===!1&&d.blending===Xi&&d.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:xt,combine:d.combine,mapUv:It&&g(d.map.channel),aoMapUv:bt&&g(d.aoMap.channel),lightMapUv:Ct&&g(d.lightMap.channel),bumpMapUv:Vt&&g(d.bumpMap.channel),normalMapUv:Dt&&g(d.normalMap.channel),displacementMapUv:re&&g(d.displacementMap.channel),emissiveMapUv:Kt&&g(d.emissiveMap.channel),metalnessMapUv:ee&&g(d.metalnessMap.channel),roughnessMapUv:he&&g(d.roughnessMap.channel),anisotropyMapUv:kt&&g(d.anisotropyMap.channel),clearcoatMapUv:T&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:dt&&g(d.specularColorMap.channel),specularIntensityMapUv:wt&&g(d.specularIntensityMap.channel),transmissionMapUv:C&&g(d.transmissionMap.channel),thicknessMapUv:J&&g(d.thicknessMap.channel),alphaMapUv:ct&&g(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Dt||_e),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(It||ct),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&Dt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:j,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&d.map.isVideoTexture===!0&&jt.getTransfer(d.map.colorSpace)===ce,decodeVideoTextureEmissive:Kt&&d.emissiveMap.isVideoTexture===!0&&jt.getTransfer(d.emissiveMap.colorSpace)===ce,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Qe,flipSided:d.side===ze,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ft&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&d.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function S(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)y.push(P),y.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(m(y,d),f(y,d)),y.push(d.customProgramCacheKey),y.join()}function m(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function f(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let y=u[d.type],P;if(y){let R=En[y];P=dh.clone(R.uniforms)}else P=d.uniforms;return P}function E(d,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new gg(i,y,d,s),c.push(P),h.set(y,P)),P}function w(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function yg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,S,m,f){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},i[t]=M):(M.id=u.id,M.object=u,M.geometry=g,M.material=_,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=m,M.group=f),t++,M}function l(u,g,_,S,m,f,M){M.reversedDepth===!0&&(m=-m);let E=o(u,g,_,S,m,f);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,g,_,S,m,f){let M=o(u,g,_,S,m,f);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,g){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(g||Lh),s.length>1&&s.sort(g||Lh)}function p(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Sg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dh,i.set(n,[a])):s>=r.length?(a=new Dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new qt};break;case"SpotLight":e={position:new W,direction:new W,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tg=0;function Eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){let t=new bg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ge,a=new ge;function o(c){let h=0,p=0,u=0,g=0,_=0,S=0,m=0,f=0,M=0,E=0,w=0,A=0,b=0,d=0,y=0,P=0;c.sort(Eg);for(let N=0,k=c.length;N<k;N++){let I=c[N],U=I.color,Y=I.intensity,Z=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===jn?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*Y,p+=U.g*Y,u+=U.b*Y;else if(I.isSunLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,nt=e.get(I);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=nt,n.sunShadowMap[_]=z;let H=$.getViewportCount();for(let j=0;j<H;j++)n.sunShadowMatrix[S+j]=$.getMatrix(j),n.sunShadowCascade[S+j]=$._cascadeData[j];S+=H,_++}n.sun[g]=tt,g++}else if(I.isDirectionalLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,nt=e.get(I);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=tt,m++}else if(I.isSpotLight){let tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(U).multiplyScalar(Y),tt.distance=Z,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,n.spot[M]=tt;let $=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,$.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=$.matrix,I.castShadow){let nt=e.get(I);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.spotShadow[M]=nt,n.spotShadowMap[M]=z,d++}M++}else if(I.isRectAreaLight){let tt=t.get(I);tt.color.copy(U).multiplyScalar(Y),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=tt,E++}else if(I.isPointLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){let $=I.shadow,nt=e.get(I);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,n.pointShadow[f]=nt,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=I.shadow.matrix,b++}n.point[f]=tt,f++}else if(I.isHemisphereLight){let tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(Y),tt.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[w]=tt,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==M||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==d||R.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=f,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,R.sunLength=g,R.directionalLength=m,R.pointLength=f,R.spotLength=M,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=d,R.numSpotMaps=y,n.version=Tg++)}function l(c,h){let p=0,u=0,g=0,_=0,S=0,m=0,f=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let w=c[M];if(w.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),p++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(w.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),_++}else if(w.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),g++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Nh(i){let t=new Ag(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nh(i),t.set(s,[o])):r>=a.length?(o=new Nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`,Pg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Lg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Uh=new ge,Os=new W,vl=new W;function Dg(i,t,e){let n=new qn,s=new Xt,r=new Xt,a=new fe,o=new Gi,l=new Or,c={},h=e.maxTextureSize,p={[Kn]:ze,[ze]:Kn,[Qe]:Qe},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Cg,fragmentShader:Ig}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new hn;_.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ve(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ui;let f=this.type;this.render=function(b,d,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ic&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ui);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(di),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=f!==this.type;I&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Y=>Y.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Y=b.length;U<Y;U++){let Z=b[U],z=Z.shadow;if(z===void 0){Bt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();s.multiply(tt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Wi){if(Z.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qe(s.x,s.y,{format:jn,type:dn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Fn(s.x,s.y,tn),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=yn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve}else Z.isPointLight?(z.map=new zs(s.x),z.map.depthTexture=new xs(s.x,un)):(z.map=new qe(s.x,s.y),z.map.depthTexture=new Fn(s.x,s.y,un)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=yn,this.type===ui?(z.map.depthTexture.compareFunction=$?sl:il,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let nt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,y);let H=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let j=0;j<nt;j++){let ft=z.getCamera(j);if(Z.isPointLight){let F=z.camera,at=z.matrix,ot=Z.distance||F.far;ot!==F.far&&(F.far=ot,F.updateProjectionMatrix()),Os.setFromMatrixPosition(Z.matrixWorld),F.position.copy(Os),vl.copy(F.position),vl.add(Pg[j]),F.up.copy(Lg[j]),F.lookAt(vl),F.updateMatrixWorld(),at.makeTranslation(-Os.x,-Os.y,-Os.z),Uh.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Uh,F.coordinateSystem,F.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,j),i.clear();else{j===0&&(i.setRenderTarget(z.map),i.clear());let F=z.getViewport(j);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),k.viewport(a)}n=z.getFrustum(j),w(d,y,ft,Z,H,this.type)}z.isPointLightShadow!==!0&&this.type===Wi&&M(z,y),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function M(b,d){let y=t.update(S);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new qe(s.x,s.y,{format:jn,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,S,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,y,g,S,null)}function E(b,d,y,P){let R=null,N=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let k=R.uuid,I=d.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let Y=U[I];Y===void 0&&(Y=R.clone(),U[I]=Y,d.addEventListener("dispose",A)),R=Y}if(R.visible=d.visible,R.wireframe=d.wireframe,P===Wi?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:p[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=y}return R}function w(b,d,y,P,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Wi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let U=t.update(b),Y=b.material;if(Array.isArray(Y)){let Z=U.groups;for(let z=0,tt=Z.length;z<tt;z++){let $=Z[z],nt=Y[$.materialIndex];if(nt&&nt.visible){let H=E(b,nt,P,N);b.onBeforeShadow(i,b,d,y,U,H,$),i.renderBufferDirect(y,null,U,H,b,$),b.onAfterShadow(i,b,d,y,U,H,$)}}}else if(Y.visible){let Z=E(b,Y,P,N);b.onBeforeShadow(i,b,d,y,U,Z,null),i.renderBufferDirect(y,null,U,Z,b,null),b.onAfterShadow(i,b,d,y,U,Z,null)}}let I=b.children;for(let U=0,Y=I.length;U<Y;U++)w(I[U],d,y,P,R,N)}function A(b){b.target.removeEventListener("dispose",A);for(let y in c){let P=c[y],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Ng(i,t){function e(){let C=!1,J=new fe,st=null,ct=new fe(0,0,0,0);return{setMask:function(_t){st!==_t&&!C&&(i.colorMask(_t,_t,_t,_t),st=_t)},setLocked:function(_t){C=_t},setClear:function(_t,xt,Ft,rt,Ht){Ht===!0&&(_t*=rt,xt*=rt,Ft*=rt),J.set(_t,xt,Ft,rt),ct.equals(J)===!1&&(i.clearColor(_t,xt,Ft,rt),ct.copy(J))},reset:function(){C=!1,st=null,ct.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,st=null,ct=null,_t=null;return{setReversed:function(xt){if(J!==xt){let Ft=t.get("EXT_clip_control");xt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),J=xt;let rt=_t;_t=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(xt){xt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(xt){st!==xt&&!C&&(i.depthMask(xt),st=xt)},setFunc:function(xt){if(J&&(xt=hh[xt]),ct!==xt){switch(xt){case yr:i.depthFunc(i.NEVER);break;case Mr:i.depthFunc(i.ALWAYS);break;case Sr:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case br:i.depthFunc(i.EQUAL);break;case wr:i.depthFunc(i.GEQUAL);break;case Tr:i.depthFunc(i.GREATER);break;case Er:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=xt}},setLocked:function(xt){C=xt},setClear:function(xt){_t!==xt&&(_t=xt,J&&(xt=1-xt),i.clearDepth(xt))},reset:function(){C=!1,st=null,ct=null,_t=null,J=!1}}}function s(){let C=!1,J=null,st=null,ct=null,_t=null,xt=null,Ft=null,rt=null,Ht=null;return{setTest:function(Rt){C||(Rt?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!C&&(i.stencilMask(Rt),J=Rt)},setFunc:function(Rt,vt,Wt){(st!==Rt||ct!==vt||_t!==Wt)&&(i.stencilFunc(Rt,vt,Wt),st=Rt,ct=vt,_t=Wt)},setOp:function(Rt,vt,Wt){(xt!==Rt||Ft!==vt||rt!==Wt)&&(i.stencilOp(Rt,vt,Wt),xt=Rt,Ft=vt,rt=Wt)},setLocked:function(Rt){C=Rt},setClear:function(Rt){Ht!==Rt&&(i.clearStencil(Rt),Ht=Rt)},reset:function(){C=!1,J=null,st=null,ct=null,_t=null,xt=null,Ft=null,rt=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},g=new WeakMap,_=[],S=null,m=!1,f=null,M=null,E=null,w=null,A=null,b=null,d=null,y=new qt(0,0,0),P=0,R=!1,N=null,k=null,I=null,U=null,Y=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),z=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=tt>=2);let nt=null,H={},j=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),F=new fe().fromArray(j),at=new fe().fromArray(ft);function ot(C,J,st,ct){let _t=new Uint8Array(4),xt=i.createTexture();i.bindTexture(C,xt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<st;Ft++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(J+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return xt}let Mt={};Mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Di),Dt(!1),re(Do),lt(i.CULL_FACE),Ct(di);function lt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Lt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Zt(C,J){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[C]===J?!1:(i.bindFramebuffer(C,J),u[C]=J,!0)}function It(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function se(C,J){let st=_,ct=!1;if(C){st=g.get(J),st===void 0&&(st=[],g.set(J,st));let _t=C.textures;if(st.length!==_t.length||st[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ft=_t.length;xt<Ft;xt++)st[xt]=i.COLOR_ATTACHMENT0+xt;st.length=_t.length,ct=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ct=!0);ct&&i.drawBuffers(st)}function le(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let X={[fi]:i.FUNC_ADD,[Lc]:i.FUNC_SUBTRACT,[Dc]:i.FUNC_REVERSE_SUBTRACT};X[Nc]=i.MIN,X[Uc]=i.MAX;let bt={[Fc]:i.ZERO,[Oc]:i.ONE,[Bc]:i.SRC_COLOR,[Oo]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Gc]:i.DST_COLOR,[kc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[Vc]:i.ONE_MINUS_DST_ALPHA,[Xc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[$c]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(C,J,st,ct,_t,xt,Ft,rt,Ht,Rt){if(C===di){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),C!==Pc){if(C!==f||Rt!==R){if((M!==fi||A!==fi)&&(i.blendEquation(i.FUNC_ADD),M=fi,A=fi),Rt)switch(C){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",C);break}else switch(C){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uo:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",C);break}E=null,w=null,b=null,d=null,y.set(0,0,0),P=0,f=C,R=Rt}return}_t=_t||J,xt=xt||st,Ft=Ft||ct,(J!==M||_t!==A)&&(i.blendEquationSeparate(X[J],X[_t]),M=J,A=_t),(st!==E||ct!==w||xt!==b||Ft!==d)&&(i.blendFuncSeparate(bt[st],bt[ct],bt[xt],bt[Ft]),E=st,w=ct,b=xt,d=Ft),(rt.equals(y)===!1||Ht!==P)&&(i.blendColor(rt.r,rt.g,rt.b,Ht),y.copy(rt),P=Ht),f=C,R=!1}function Vt(C,J){C.side===Qe?Lt(i.CULL_FACE):lt(i.CULL_FACE);let st=C.side===ze;J&&(st=!st),Dt(st),C.blending===Xi&&C.transparent===!1?Ct(di):Ct(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function re(C){C!==Rc?(lt(i.CULL_FACE),C!==k&&(C===Do?i.cullFace(i.BACK):C===Cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),k=C}function Kt(C){C!==I&&(z&&i.lineWidth(C),I=C)}function ee(C,J,st){C?(lt(i.POLYGON_OFFSET_FILL),(U!==J||Y!==st)&&(U=J,Y=st,a.getReversed()&&(J=-J,st=-st),i.polygonOffset(J,st))):Lt(i.POLYGON_OFFSET_FILL)}function he(C){C?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function _e(C){C===void 0&&(C=i.TEXTURE0+Z-1),nt!==C&&(i.activeTexture(C),nt=C)}function D(C,J,st){st===void 0&&(nt===null?st=i.TEXTURE0+Z-1:st=nt);let ct=H[st];ct===void 0&&(ct={type:void 0,texture:void 0},H[st]=ct),(ct.type!==C||ct.texture!==J)&&(nt!==st&&(i.activeTexture(st),nt=st),i.bindTexture(C,J||Mt[C]),ct.type=C,ct.texture=J)}function $t(){let C=H[nt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function ht(){try{i.texSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function xe(){try{i.texSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function it(){try{i.texImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function et(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function ut(C,J){p[C]!==J&&(i.pixelStorei(C,J),p[C]=J)}function pt(C){F.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),F.copy(C))}function K(C){at.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),at.copy(C))}function Q(C,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let ct=st.get(C);ct===void 0&&(ct=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,ct,ct),st.set(C,ct))}function dt(C,J,st){let _t=c.get(J).get(C);l[_t]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,st),l[_t]=st)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},nt=null,H={},u={},l={},g=new WeakMap,_=[],S=null,m=!1,f=null,M=null,E=null,w=null,A=null,b=null,d=null,y=new qt(0,0,0),P=0,R=!1,N=null,k=null,I=null,U=null,Y=null,F.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Zt,getBoundFramebuffer:It,drawBuffers:se,useProgram:le,setBlending:Ct,setMaterial:Vt,setFlipSided:Dt,setCullFace:re,setLineWidth:Kt,setPolygonOffset:ee,setScissorTest:he,activeTexture:_e,bindTexture:D,unbindTexture:$t,compressedTexImage2D:Gt,compressedTexImage3D:ne,texImage2D:O,texImage3D:it,pixelStorei:ut,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:x,texSubImage2D:ht,texSubImage3D:xe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:kt,scissor:pt,viewport:K,reset:wt}}function Ug(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,p=new Set,u,g=new WeakMap,_=new Set,S=new FinalizationRegistry(T=>_.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,x){return m?new OffscreenCanvas(T,x):hs("canvas")}function M(T,x,O){let it=1,et=kt(T);if((et.width>O||et.height>O)&&(it=O/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ut=Math.floor(it*et.width),pt=Math.floor(it*et.height);u===void 0&&(u=f(ut,pt));let K=x?f(ut,pt):u;return K.width=ut,K.height=pt,K.getContext("2d").drawImage(T,0,0,ut,pt),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+pt+")."),K}else return"data"in T&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function E(T){return T.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,O,it,et,ut=!1){if(T!==null){if(i[T]!==void 0)return i[T];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt;it&&(pt=t.get("EXT_texture_norm16"),pt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8),O===i.UNSIGNED_SHORT&&pt&&(K=pt.R16_EXT),O===i.SHORT&&pt&&(K=pt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),x===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8),O===i.UNSIGNED_SHORT&&pt&&(K=pt.RG16_EXT),O===i.SHORT&&pt&&(K=pt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&pt&&(K=pt.RGB16_EXT),O===i.SHORT&&pt&&(K=pt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let Q=ut?cs:jt.getTransfer(et);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=Q===ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&pt&&(K=pt.RGBA16_EXT),O===i.SHORT&&pt&&(K=pt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function d(T,x){let O;return T?x===null||x===un||x===mi?O=i.DEPTH24_STENCIL8:x===tn?O=i.DEPTH32F_STENCIL8:x===qi&&(O=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===un||x===mi?O=i.DEPTH_COMPONENT24:x===tn?O=i.DEPTH_COMPONENT32F:x===qi&&(O=i.DEPTH_COMPONENT16),O}function y(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==ve&&T.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function P(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),S.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function N(T){I(T.target)}function k(T){U(T.target)}function I(T){T.removeEventListener("dispose",N),R(T),Z(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&p.delete(T)}function U(T){T.removeEventListener("dispose",k),R(T),tt(T)}function Y(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):I(x))}_.clear(),p.clear()}function Z(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,it=g.get(O);if(it){let et=it[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(T),Object.keys(it).length===0&&g.delete(O)}n.remove(T)}function z(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,it=g.get(O);delete it[x.__cacheKey],a.memory.textures--}function tt(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&I(O),T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ut=0;ut<x.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(x.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)i.deleteFramebuffer(x.__webglFramebuffer[et]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let et=0,ut=it.length;et<ut;et++){let pt=n.get(it[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(it[et])}n.remove(T)}let $=0;function nt(){$=0}function H(){return $}function j(T){$=T}function ft(){let T=$;return T>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,T}function F(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function at(T,x){let O=n.get(T);if(T.isVideoTexture&&xe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let it=T.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function ot(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Ct(O,T,x);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Mt(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Ct(O,T,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function lt(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Vt(O,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Lt={[ci]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},Zt={[ve]:i.NEAREST,[Kr]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},It={[eh]:i.NEVER,[rl]:i.ALWAYS,[nh]:i.LESS,[il]:i.LEQUAL,[ih]:i.EQUAL,[sl]:i.GEQUAL,[sh]:i.GREATER,[rh]:i.NOTEQUAL};function se(T,x){let O=x.magFilter,it=x.minFilter;if(x.type===tn&&x.format!==yn&&x.format!==wn&&t.has("OES_texture_float_linear")===!1&&((O!==ve||it!==ve&&it!==Kr)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ve,it=it!==ve&&it!==Oe&&x.mipmaps.length>0?Kr:ve),i.texParameteri(T,i.TEXTURE_WRAP_S,Lt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Lt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Lt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Zt[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Zt[it]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,It[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ve||x.minFilter!==$o&&x.minFilter!==pi||x.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function le(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),P(x));let it=x.source,et=g.get(it);et===void 0&&(et={},g.set(it,et));let ut=F(x);if(ut!==T.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[ut].usedTimes++;let pt=et[T.__cacheKey];pt!==void 0&&(et[T.__cacheKey].usedTimes--,pt.usedTimes===0&&z(x)),T.__cacheKey=ut,T.__webglTexture=et[ut].texture}return O}function X(T,x,O){return Math.floor(Math.floor(T/O)/x)}function bt(T,x,O,it){let ut=T.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,it,x.data);else{ut.sort((wt,C)=>wt.start-C.start);let pt=0;for(let wt=1;wt<ut.length;wt++){let C=ut[pt],J=ut[wt],st=C.start+C.count,ct=X(J.start,x.width,4),_t=X(C.start,x.width,4);J.start<=st+1&&ct===_t&&X(J.start+J.count-1,x.width,4)===ct?C.count=Math.max(C.count,J.start+J.count-C.start):(++pt,ut[pt]=J)}ut.length=pt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let wt=0,C=ut.length;wt<C;wt++){let J=ut[wt],st=Math.floor(J.start/4),ct=Math.ceil(J.count/4),_t=st%x.width,xt=Math.floor(st/x.width),Ft=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,_t,xt,Ft,rt,O,it,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Ct(T,x,O){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let et=le(T,x),ut=x.source;e.bindTexture(it,T.__webglTexture,i.TEXTURE0+O);let pt=n.get(ut);if(ut.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=jt.getPrimaries(jt.workingColorSpace),Ht=x.colorSpace===Bn?null:jt.getPrimaries(x.colorSpace),Rt=x.colorSpace===Bn||rt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=M(x.image,!1,s.maxTextureSize);Q=Nt(x,Q);let dt=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),C=b(x.internalFormat,dt,wt,x.normalized,x.colorSpace,x.isVideoTexture);se(it,x);let J,st=x.mipmaps,ct=x.isVideoTexture!==!0,_t=pt.__version===void 0||et===!0,xt=ut.dataReady,Ft=y(x,Q);if(x.isDepthTexture)C=d(x.format===wn,x.type),_t&&(ct?e.texStorage2D(i.TEXTURE_2D,1,C,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,dt,wt,null));else if(x.isDataTexture)if(st.length>0){ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,C,st[0].width,st[0].height);for(let rt=0,Ht=st.length;rt<Ht;rt++)J=st[rt],ct?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,dt,wt,J.data):e.texImage2D(i.TEXTURE_2D,rt,C,J.width,J.height,0,dt,wt,J.data);x.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(i.TEXTURE_2D,Ft,C,Q.width,Q.height),xt&&bt(x,Q,dt,wt)):e.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,dt,wt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,st[0].width,st[0].height,Q.depth);for(let rt=0,Ht=st.length;rt<Ht;rt++)if(J=st[rt],x.format!==fn)if(dt!==null)if(ct){if(xt)if(x.layerUpdates.size>0){let Rt=dl(J.width,J.height,x.format,x.type);for(let vt of x.layerUpdates){let Wt=J.data.subarray(vt*Rt/J.data.BYTES_PER_ELEMENT,(vt+1)*Rt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,vt,J.width,J.height,1,dt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,dt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,Q.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,dt,wt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,Q.depth,0,dt,wt,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,C,st[0].width,st[0].height);for(let rt=0,Ht=st.length;rt<Ht;rt++)J=st[rt],x.format!==fn?dt!==null?ct?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,C,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,dt,wt,J.data):e.texImage2D(i.TEXTURE_2D,rt,C,J.width,J.height,0,dt,wt,J.data)}else if(x.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,C,Q.width,Q.height,Q.depth),xt)if(x.layerUpdates.size>0){let rt=dl(Q.width,Q.height,x.format,x.type);for(let Ht of x.layerUpdates){let Rt=Q.data.subarray(Ht*rt/Q.data.BYTES_PER_ELEMENT,(Ht+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,Q.width,Q.height,1,dt,wt,Rt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(x.isData3DTexture)ct?(_t&&e.texStorage3D(i.TEXTURE_3D,Ft,C,Q.width,Q.height,Q.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,dt,wt,Q.data);else if(x.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(i.TEXTURE_2D,Ft,C,Q.width,Q.height);else{let rt=Q.width,Ht=Q.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,C,rt,Ht,0,dt,wt,null),rt>>=1,Ht>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),p.add(x),rt.onpaint=Wt=>{let Me=Wt.changedElements;for(let en of p)Me.includes(en.image)&&(en.needsUpdate=!0)},rt.requestPaint();return}let Ht;try{Ht=rt.getElementImageDefaultSize(Q)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;rt.requestPaint();return}let Rt=Math.ceil(Ht.width),vt=Math.ceil(Ht.height);if(Rt===0||vt===0)return;(_t||T.__width!==Rt||T.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Rt,T.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&_t){let rt=kt(st[0]);e.texStorage2D(i.TEXTURE_2D,Ft,C,rt.width,rt.height)}for(let rt=0,Ht=st.length;rt<Ht;rt++)J=st[rt],ct?xt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt,wt,J):e.texImage2D(i.TEXTURE_2D,rt,C,dt,wt,J);x.generateMipmaps=!1}else if(ct){if(_t){let rt=kt(Q);e.texStorage2D(i.TEXTURE_2D,Ft,C,rt.width,rt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,C,dt,wt,Q);E(x)&&x.mipmapsAutoUpdate===!0&&w(it),pt.__version=ut.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Vt(T,x,O){if(x.image.length!==6)return;let it=le(T,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let ut=n.get(et);if(et.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+O);let pt=jt.getPrimaries(jt.workingColorSpace),K=x.colorSpace===Bn?null:jt.getPrimaries(x.colorSpace),Q=x.colorSpace===Bn||pt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,wt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!dt&&!wt?C[vt]=M(x.image[vt],!0,s.maxCubemapSize):C[vt]=wt?x.image[vt].image:x.image[vt],C[vt]=Nt(x,C[vt]);let J=C[0],st=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),_t=b(x.internalFormat,st,ct,x.normalized,x.colorSpace),xt=x.isVideoTexture!==!0,Ft=ut.__version===void 0||it===!0,rt=et.dataReady,Ht=y(x,J);se(i.TEXTURE_CUBE_MAP,x);let Rt;if(x.isDepthTexture){if(_t=d(x.format===wn,x.type),Ft)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,_t,J.width,J.height,0,st,ct,null)}else if(dt){xt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,_t,J.width,J.height);for(let vt=0;vt<6;vt++){Rt=C[vt].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let Me=Rt[Wt];x.format!==fn?st!==null?xt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,0,0,Me.width,Me.height,st,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,_t,Me.width,Me.height,0,Me.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,0,0,Me.width,Me.height,st,ct,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,_t,Me.width,Me.height,0,st,ct,Me.data)}}}else{if(Rt=x.mipmaps,xt&&Ft){Rt.length>0&&Ht++;let vt=kt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,_t,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,st,ct,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,_t,C[vt].width,C[vt].height,0,st,ct,C[vt].data);for(let Wt=0;Wt<Rt.length;Wt++){let en=Rt[Wt].image[vt].image;xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,0,0,en.width,en.height,st,ct,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,_t,en.width,en.height,0,st,ct,en.data)}}else{xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,st,ct,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,_t,st,ct,C[vt]);for(let Wt=0;Wt<Rt.length;Wt++){let Me=Rt[Wt];xt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,0,0,st,ct,Me.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,_t,st,ct,Me.image[vt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ut.__version=et.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Dt(T,x,O,it,et,ut){let pt=r.convert(O.format,O.colorSpace),K=r.convert(O.type),Q=b(O.internalFormat,pt,K,O.normalized,O.colorSpace),dt=n.get(x),wt=n.get(O);if(wt.__renderTarget=x,!dt.__hasExternalTextures){let C=Math.max(1,x.width>>ut),J=Math.max(1,x.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,Q,C,J,x.depth,0,pt,K,null):e.texImage2D(et,ut,Q,C,J,0,pt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,wt.__webglTexture,0,ne(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,et,wt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,et=it&&it.isDepthTexture?it.type:null,ut=d(x.stencilBuffer,et),pt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),ut,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),ut,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ut,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,T)}else{let it=x.textures;for(let et=0;et<it.length;et++){let ut=it[et],pt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Q=b(ut.internalFormat,pt,K,ut.normalized,ut.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(x),Q,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(T,x,O){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(x.depthTexture);et.__renderTarget=x;let ut=it?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||ut.width!==x.width||ut.height!==x.height)&&(ut.width=x.width,ut.height=x.height,x.depthTexture.needsUpdate=!0),it?lt(x.depthTexture,0):at(x.depthTexture,0);let pt=et.__webglTexture,K=ne(x),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,dt=x.depthTexture.format===wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===yn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else if(x.depthTexture.format===wn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let it=0;it<6;it++)Kt(x.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Kt(x.__webglFramebuffer[0],T,0):Kt(x.__webglFramebuffer,T,0);else if(O){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),re(x.__webglDepthbuffer[it],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),re(x.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,x,O){let it=n.get(T);x!==void 0&&Dt(it.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ee(T)}function _e(T){let x=T.texture,O=n.get(T),it=n.get(x);T.addEventListener("dispose",k),P(T);let et=T.textures,ut=T.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),ut){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let Q=0;Q<x.mipmaps.length;Q++)O.__webglFramebuffer[K][Q]=i.createFramebuffer()}else O.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)O.__webglFramebuffer[K]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(pt)for(let K=0,Q=et.length;K<Q;K++){let dt=n.get(et[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];O.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[K]);let dt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),C=b(Q.internalFormat,dt,wt,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),J=ne(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,O.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),re(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),se(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Dt(O.__webglFramebuffer[K][Q],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Dt(O.__webglFramebuffer[K],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let K=0,Q=et.length;K<Q;K++){let dt=et[K],wt=n.get(dt),C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,wt.__webglTexture),se(C,dt),Dt(O.__webglFramebuffer,T,dt,i.COLOR_ATTACHMENT0+K,C,0),E(dt)&&w(C)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),se(K,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Dt(O.__webglFramebuffer[Q],T,x,i.COLOR_ATTACHMENT0,K,Q);else Dt(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,K,0);E(x)?w(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ee(T)}function D(T){let x=T.textures;for(let O=0,it=x.length;O<it;O++){let et=x[O];if(E(et)&&et.mipmapsAutoUpdate===!0){let ut=A(T),pt=n.get(et).__webglTexture;e.bindTexture(ut,pt),w(ut),e.unbindTexture()}}}let $t=[];function Gt(T){if(T.samples>0){if(ht(T)===!1){let x=T.textures,O=T.width,it=T.height,et=i.COLOR_BUFFER_BIT,ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(T),K=x.length>1;if(K)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let wt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,O,it,0,0,O,it,et,i.NEAREST),l===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$t.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let wt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function ht(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xe(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Nt(T,x){let O=T.colorSpace,it=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ls&&O!==Bn&&(jt.getTransfer(O)===ce?(it!==fn||et!==Ge)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",O)),x}function kt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=nt,this.getTextureUnits=H,this.setTextureUnits=j,this.setTexture2D=at,this.setTexture2DArray=ot,this.setTexture3D=Mt,this.setTextureCube=lt,this.rebindTextures=he,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ht,this.dispose=Y}function Fg(i,t){function e(n,s=Bn){let r,a=jt.getTransfer(s);if(n===Ge)return i.UNSIGNED_BYTE;if(n===jr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jo)return i.BYTE;if(n===Zo)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===jo)return i.ALPHA;if(n===tl)return i.RGB;if(n===fn)return i.RGBA;if(n===yn)return i.DEPTH_COMPONENT;if(n===wn)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===jn)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===Is||n===Ps||n===Ls||n===Ds)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===Ns||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ua)return r.COMPRESSED_R11_EAC;if(n===da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ns)return r.COMPRESSED_RG11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Us||n===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Us)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,g=null,_=null,S=typeof XRWebGLBinding<"u",m=new Al,f={},M=e.getContextAttributes(),E=null,w=null,A=[],b=[],d=new Xt,y=null,P=null,R=new Fe;R.viewport=new fe;let N=new Fe;N.viewport=new fe;let k=[R,N],I=new Jr,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let at=A[F];return at===void 0&&(at=new Bi,A[F]=at),at.getTargetRaySpace()},this.getControllerGrip=function(F){let at=A[F];return at===void 0&&(at=new Bi,A[F]=at),at.getGripSpace()},this.getHand=function(F){let at=A[F];return at===void 0&&(at=new Bi,A[F]=at),at.getHandSpace()};function Z(F){let at=b.indexOf(F.inputSource);if(at===-1)return;let ot=A[at];ot!==void 0&&(ot.update(F.inputSource,F.frame,c||a),ot.dispatchEvent({type:F.type,data:F.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",tt);for(let F=0;F<A.length;F++){let at=b[F];at!==null&&(b[F]=null,A[F].disconnect(at))}U=null,Y=null,m.reset();for(let F in f)delete f[F];if(t.setRenderTarget(E),g=null,u=null,p=null,s=null,w=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Mt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?wn:yn,Mt=M.stencil?mi:un);let Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new qe(u.textureWidth,u.textureHeight,{format:fn,type:Ge,depthTexture:new Fn(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new qe(g.framebufferWidth,g.framebufferHeight,{format:fn,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(F){for(let at=0;at<F.removed.length;at++){let ot=F.removed[at],Mt=b.indexOf(ot);Mt>=0&&(b[Mt]=null,A[Mt].disconnect(ot))}for(let at=0;at<F.added.length;at++){let ot=F.added[at],Mt=b.indexOf(ot);if(Mt===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=b.length){b.push(ot),Mt=Lt;break}else if(b[Lt]===null){b[Lt]=ot,Mt=Lt;break}if(Mt===-1)break}let lt=A[Mt];lt&&lt.connect(ot)}}function $(F,at){at===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(at.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let at=F.near,ot=F.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),I.near=N.near=R.near=at,I.far=N.far=R.far=ot,(U!==I.near||Y!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,Y=I.far),I.layers.mask=F.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Mt=F.parent,lt=I.cameras;$(I,Mt);for(let Lt=0;Lt<lt.length;Lt++)$(lt[Lt],Mt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),nt(F,I,Mt)};function nt(F,at,ot){ot===null?F.matrix.copy(at.matrixWorld):(F.matrix.copy(ot.matrixWorld),F.matrix.invert(),F.matrix.multiply(at.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(at.projectionMatrix),F.projectionMatrixInverse.copy(at.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Cr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(F){return f[F]};let H=null;function j(F,at){if(h=at.getViewerPose(c||a),_=at,h!==null){let ot=h.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let Mt=!1;ot.length!==I.cameras.length&&(I.cameras.length=0,Mt=!0);for(let It=0;It<ot.length;It++){let se=ot[It],le=null;if(g!==null)le=g.getViewport(se);else{let bt=p.getViewSubImage(u,se);le=bt.viewport,It===0&&(t.setRenderTargetTextures(w,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(w))}let X=k[It];X===void 0&&(X=new Fe,X.layers.enable(It),X.viewport=new fe,k[It]=X),X.matrix.fromArray(se.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(se.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(le.x,le.y,le.width,le.height),It===0&&(I.matrix.copy(X.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Mt===!0&&I.cameras.push(X)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let It=p.getDepthInformation(ot[0]);It&&It.isValid&&It.texture&&m.init(It,s.renderState)}if(lt&&lt.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let It=0;It<ot.length;It++){let se=ot[It].camera;if(se){let le=f[se];le||(le=new vs,f[se]=le);let X=p.getCameraImage(se);le.sourceTexture=X}}}}for(let ot=0;ot<A.length;ot++){let Mt=b[ot],lt=A[ot];Mt!==null&&lt!==void 0&&lt.update(Mt,at,c||a)}H&&H(F,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let ft=new Fh;ft.setAnimationLoop(j),this.setAnimationLoop=function(F){H=F},this.dispose=function(){}}},zg=new ge,qh=new zt;qh.set(-1,0,0,0,1,0,0,0,1);function kg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,cl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,E,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),E=M.envMap,w=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vg(i,t,e,n){let s={},r={};function a(M,E){let w=E.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,E){let w=s[M.id];w===void 0&&(_(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(M,A);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),w=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],w=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,d=w.length;b<d;b++){let y=w[b];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)h(y[P],b,P,A);else h(y,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,w,A){if(u(M,E,w,A)===!0){let b=M.__offset,d=M.value;if(Array.isArray(d)){let y=0;for(let P=0;P<d.length;P++){let R=d[P],N=S(R,!0);p(R,M.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function p(M,E,w){typeof M=="number"||typeof M=="boolean"?E[w]=M:M.isMatrix3?(E[w]=M.elements[0],E[w+1]=M.elements[1],E[w+2]=M.elements[2],E[w+3]=0,E[w+4]=M.elements[3],E[w+5]=M.elements[4],E[w+6]=M.elements[5],E[w+7]=0,E[w+8]=M.elements[6],E[w+9]=M.elements[7],E[w+10]=M.elements[8],E[w+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-w),w):M.toArray(E,w)}function u(M,E,w,A){let b=M.value,d=E+"_"+w;if(Array.isArray(b)){A[d]===void 0&&(A[d]=[]);let y=A[d],P=!1;for(let R=0;R<b.length;R++)g(b[R],y,R)===!0&&(P=!0);return P}return g(b,A,d)}function g(M,E,w){if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:ArrayBuffer.isView(M)?E[w]=M.slice():E[w]=M.clone(),!0;{let A=E[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function _(M){let E=M.uniforms,w=0,A=16;for(let d=0,y=E.length;d<y;d++){let P=Array.isArray(E[d])?E[d]:[E[d]];for(let R=0,N=P.length;R<N;R++){let k=P[R],I=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(E[d])||Array.isArray(k.value),Y=w;for(let z=0,tt=I.length;z<tt;z++){let $=I[z],nt=S($,U),H=w%A,j=H%nt.boundary,ft=H+j;w+=j,ft!==0&&A-ft<nt.storage&&(w+=A-ft),z===0&&(Y=w),w+=nt.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((w-Y)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Y}}let b=w%A;return b>0&&(w+=A-b),M.__size=w,M.__cache={},this}function S(M,E){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Hg(){return Tn===null&&(Tn=new Nr(Gg,16,16,jn,dn),Tn.name="DFG_LUT",Tn.minFilter=Oe,Tn.magFilter=Oe,Tn.wrapS=_n,Tn.wrapT=_n,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var Va=class{constructor(t={}){let{canvas:e=oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ge}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=g,m=new Set([ia,na,ea]),f=new Set([Ge,un,qi,mi,jr,ta]),M=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,d=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=je,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,I=null,U=null,Y=null;this._outputColorSpace=Ue;let Z=0,z=0,tt=null,$=-1,nt=null,H=new fe,j=new fe,ft=null,F=new qt(0),at=0,ot=e.width,Mt=e.height,lt=1,Lt=null,Zt=null,It=new fe(0,0,ot,Mt),se=new fe(0,0,ot,Mt),le=!1,X=new qn,bt=new Ur,Ct=!1,Vt=!1,Dt=new ge,re=new W,Kt=new fe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function _e(){return tt===null?lt:1}let D=n;function $t(v,L){return e.getContext(v,L)}let Gt,ne,ht,xe,Nt,kt,T,x,O,it,et,ut,pt,K,Q,dt,wt,C,J,st,ct,_t,xt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let L="webgl2";if(D=$t(L,v),D===null)throw $t(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(v){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ut("WebGLRenderer: "+v.message),v}function Ft(){Gt=new tm(D),Gt.init(),ct=new Fg(D,Gt),ne=new Hp(D,Gt,t,ct),ht=new Ng(D,Gt),ne.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),I=D.createFramebuffer(),U=D.createFramebuffer(),Y=D.createFramebuffer(),xe=new im(D),Nt=new yg,kt=new Ug(D,Gt,ht,Nt,ne,ct,xe),T=new jp(R),x=new ed(D),_t=new Vp(D,x),O=new em(D,x,xe,_t),it=new rm(D,O,x,_t,xe),C=new sm(D,ne,kt),Q=new Wp(Nt),et=new vg(R,T,Gt,ne,_t,Q),ut=new kg(R,Nt),pt=new Sg,K=new Rg(Gt),wt=new kp(R,T,ht,it,_,l),dt=new Dg(R,it,ne),xt=new Vg(D,xe,ne,ht),J=new Gp(D,Gt,xe),st=new nm(D,Gt,xe),xe.programs=et.programs,R.capabilities=ne,R.extensions=Gt,R.properties=Nt,R.renderLists=pt,R.shadowMap=dt,R.state=ht,R.info=xe}S!==Ge&&(P=new om(S,e.width,e.height,o,s,r));let rt=new Rl(R,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=Gt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Gt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(v){v===void 0||v===lt||(lt=v,this.setSize(ot,Mt,!1))},this.getSize=function(v){return v.set(ot,Mt)},this.setSize=function(v,L,q=!0){if(rt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=v,Mt=L,e.width=Math.floor(v*lt),e.height=Math.floor(L*lt),q===!0&&(e.style.width=v+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(ot*lt,Mt*lt).floor()},this.setDrawingBufferSize=function(v,L,q){ot=v,Mt=L,lt=q,e.width=Math.floor(v*q),e.height=Math.floor(L*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(S===Ge){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(H)},this.getViewport=function(v){return v.copy(It)},this.setViewport=function(v,L,q,B){v.isVector4?It.set(v.x,v.y,v.z,v.w):It.set(v,L,q,B),ht.viewport(H.copy(It).multiplyScalar(_e()).round())},this.getScissor=function(v){return v.copy(se)},this.setScissor=function(v,L,q,B){v.isVector4?se.set(v.x,v.y,v.z,v.w):se.set(v,L,q,B),ht.scissor(j.copy(se).multiplyScalar(_e()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(v){ht.setScissorTest(le=v)},this.setOpaqueSort=function(v){Lt=v},this.setTransparentSort=function(v){Zt=v},this.getClearColor=function(v){return v.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,q=!0){let B=0;if(v){let V=!1;if(tt!==null){let mt=tt.texture.format;V=m.has(mt)}if(V){let mt=tt.texture.type,Tt=f.has(mt),gt=wt.getClearColor(),St=wt.getClearAlpha(),Pt=gt.r,Ot=gt.g,Qt=gt.b;Tt?(M[0]=Pt,M[1]=Ot,M[2]=Qt,M[3]=St,D.clearBufferuiv(D.COLOR,0,M)):(E[0]=Pt,E[1]=Ot,E[2]=Qt,E[3]=St,D.clearBufferiv(D.COLOR,0,E))}else B|=D.COLOR_BUFFER_BIT}L&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),wt.dispose(),pt.dispose(),K.dispose(),kt.dispose(),Nt.dispose(),T.dispose(),it.dispose(),O.dispose(),_t.dispose(),xt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Wl),rt.removeEventListener("sessionend",Xl),ei.stop()};function Ht(v){v.preventDefault(),ol("WebGLRenderer: Context Lost."),N=!0}function Rt(){ol("WebGLRenderer: Context Restored."),N=!1;let v=xe.autoReset,L=dt.enabled,q=dt.autoUpdate,B=dt.needsUpdate,V=dt.type;Ft(),xe.autoReset=v,dt.enabled=L,dt.autoUpdate=q,dt.needsUpdate=B,dt.type=V}function vt(v){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Wt(v){let L=v.target;L.removeEventListener("dispose",Wt),Me(L)}function Me(v){en(v),Nt.remove(v)}function en(v){let L=Nt.get(v).programs;L!==void 0&&(L.forEach(function(q){et.releaseProgram(q)}),(v.isShaderMaterial||v.isNodeMaterial)&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,q,B,V,mt){L===null&&(L=ee);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=du(v,L,q,B,V);ht.setMaterial(B,Tt);let St=q.index,Pt=1;if(B.wireframe===!0){if(St=O.getWireframeAttribute(q),St===void 0)return;Pt=2}let Ot=q.drawRange,Qt=q.attributes.position,At=Ot.start*Pt,Jt=(Ot.start+Ot.count)*Pt;mt!==null&&(At=Math.max(At,mt.start*Pt),Jt=Math.min(Jt,(mt.start+mt.count)*Pt)),St!==null?(At=Math.max(At,0),Jt=Math.min(Jt,St.count)):Qt!=null&&(At=Math.max(At,0),Jt=Math.min(Jt,Qt.count));let ye=Jt-At;if(ye<0||ye===1/0)return;_t.setup(V,B,gt,q,St);let de,ue=J;if(St!==null&&(de=x.get(St),ue=st,ue.setIndex(de)),V.isMesh)B.wireframe===!0?(ht.setLineWidth(B.wireframeLinewidth*_e()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(V.isLine){let Ce=B.linewidth;Ce===void 0&&(Ce=1),ht.setLineWidth(Ce*_e()),V.isLineSegments?ue.setMode(D.LINES):V.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else V.isPoints?ue.setMode(D.POINTS):V.isSprite&&ue.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))ue.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ce=V._multiDrawStarts,Et=V._multiDrawCounts,Ne=V._multiDrawCount,ae=St?x.get(St).bytesPerElement:1,ni=Nt.get(B).currentProgram.getUniforms();for(let Ie=0;Ie<Ne;Ie++)ni.setValue(D,"_gl_DrawID",Ie),ue.render(Ce[Ie]/ae,Et[Ie])}else if(V.isInstancedMesh)ue.renderInstances(At,ye,V.count);else if(q.isInstancedBufferGeometry){let Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Ce);ue.renderInstances(At,ye,Et)}else ue.render(At,ye)};function Hl(v,L,q,B){k!==null&&v.isNodeMaterial&&k.setObject(B,v),Ct===!0&&Q.setState(v,q,!1),v.transparent===!0&&v.side===Qe&&v.forceSinglePass===!1?(v.side=ze,v.needsUpdate=!0,ns(v,L,B),v.side=Kn,v.needsUpdate=!0,ns(v,L,B),v.side=Qe):ns(v,L,B)}this.compile=function(v,L,q=null){q===null&&(q=v),k!==null&&k.renderStart(v,L,q),b=K.get(q),b.init(L),y.push(b),q.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),v!==q&&v.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Ct=Q.init(this.clippingPlanes,Vt),Ct===!0&&Q.setGlobalState(this.clippingPlanes,L),k!==null&&dt.render(b.state.shadowsArray,q,L);let B=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let gt=mt[Tt];Hl(gt,q,L,V),B.add(gt)}else Hl(mt,q,L,V),B.add(mt)}),b=y.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(v,L,q=null){let B=this.compile(v,L,q);return new Promise(V=>{function mt(){if(B.forEach(function(Tt){let St=Nt.get(Tt).currentProgram;(St===void 0||St.isReady())&&B.delete(Tt)}),B.size===0){V(v);return}setTimeout(mt,10)}Gt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Qa=null;function hu(v){Qa&&Qa(v)}function Wl(){ei.stop()}function Xl(){ei.start()}let ei=new Fh;ei.setAnimationLoop(hu),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){Qa=v,rt.setAnimationLoop(v),v===null?ei.stop():ei.start()},rt.addEventListener("sessionstart",Wl),rt.addEventListener("sessionend",Xl),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(v,L);let q=rt.enabled===!0&&rt.isPresenting===!0,B=P!==null&&(tt===null||q)&&P.begin(R,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,L,tt),b=K.get(v,y.length),b.init(L),b.state.textureUnits=kt.getTextureUnits(),y.push(b),Dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?bt.setFromArrayCamera(L):X.setFromProjectionMatrix(Dt,Ke,L.reversedDepth),Vt=this.localClippingEnabled,Ct=Q.init(this.clippingPlanes,Vt),A=pt.get(v,d.length),A.init(),d.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&ja(Tt,L,-1/0,R.sortObjects)}ja(v,L,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Lt,Zt),he=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,he&&wt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&Q.beginShadows();let V=b.state.shadowsArray;if(dt.render(V,v,L),Ct===!0&&Q.endShadows(),(B&&P.hasRenderPass())===!1){let Tt=A.opaque,gt=A.transmissive;if(b.setupLights(),L.isArrayCamera){let St=L.cameras;if(gt.length>0)for(let Pt=0,Ot=St.length;Pt<Ot;Pt++){let Qt=St[Pt];Yl(Tt,gt,v,Qt)}he&&wt.render(v);for(let Pt=0,Ot=St.length;Pt<Ot;Pt++){let Qt=St[Pt];ql(A,v,Qt,Qt.viewport)}}else gt.length>0&&Yl(Tt,gt,v,L),he&&wt.render(v),ql(A,v,L)}tt!==null&&z===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),B&&P.end(R),v.isScene===!0&&v.onAfterRender(R,v,L),_t.resetDefaultState(),$=-1,nt=null,y.pop(),y.length>0?(b=y[y.length-1],kt.setTextureUnits(b.state.textureUnits),Ct===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,k!==null&&k.renderEnd()};function ja(v,L,q,B){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let Tt=L.isArrayCamera?bt:X;if(!v.frustumCulled||v.intersectsFrustum(Tt)){B&&Kt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Dt);let gt=it.update(v),St=v.material;St.visible&&A.push(v,gt,St,q,Kt.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Tt=L.isArrayCamera?bt:X;if(!v.frustumCulled||v.intersectsFrustum(Tt)){let gt=it.update(v),St=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Kt.copy(v.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Kt.copy(gt.boundingSphere.center)),Kt.applyMatrix4(v.matrixWorld).applyMatrix4(Dt)),Array.isArray(St)){let Pt=gt.groups;for(let Ot=0,Qt=Pt.length;Ot<Qt;Ot++){let At=Pt[Ot],Jt=St[At.materialIndex];Jt&&Jt.visible&&A.push(v,gt,Jt,q,Kt.z,At,L)}}else St.visible&&A.push(v,gt,St,q,Kt.z,null,L)}}}let mt=v.children;for(let Tt=0,gt=mt.length;Tt<gt;Tt++)ja(mt[Tt],L,q,B)}function ql(v,L,q,B){let{opaque:V,transmissive:mt,transparent:Tt}=v;b.setupLightsView(q),Ct===!0&&Q.setGlobalState(R.clippingPlanes,q),B&&ht.viewport(H.copy(B)),V.length>0&&Xs(V,L,q),mt.length>0&&Xs(mt,L,q),Tt.length>0&&Xs(Tt,L,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Yl(v,L,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let At=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new qe(1,1,{generateMipmaps:!0,type:At?dn:Ge,minFilter:pi,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let mt=b.state.transmissionRenderTarget[B.id],Tt=B.viewport||H;mt.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),St=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(F),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),he&&wt.render(q);let Ot=R.toneMapping;R.toneMapping=je;let Qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),Ct===!0&&Q.setGlobalState(R.clippingPlanes,B),Xs(v,q,B),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Jt=0,ye=L.length;Jt<ye;Jt++){let de=L[Jt],{object:ue,geometry:Ce,material:Et,group:Ne}=de;if(Et.side===Qe&&ue.layers.test(B.layers)){let ae=Et.side;Et.side=ze,Et.needsUpdate=!0,$l(ue,q,B,Ce,Et,Ne),Et.side=ae,Et.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt))}R.setRenderTarget(gt,St,Pt),R.setClearColor(F,at),Qt!==void 0&&(B.viewport=Qt),R.toneMapping=Ot}function Xs(v,L,q){let B=L.isScene===!0?L.overrideMaterial:null;for(let V=0,mt=v.length;V<mt;V++){let Tt=v[V],{object:gt,geometry:St,group:Pt}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&B!==null&&(Ot=B),gt.layers.test(q.layers)&&$l(gt,L,q,St,Ot,Pt)}}function $l(v,L,q,B,V,mt){k!==null&&V.isNodeMaterial&&k.setObject(v,V),v.onBeforeRender(R,L,q,B,V,mt),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,L,q,B,v,mt),V.transparent===!0&&V.side===Qe&&V.forceSinglePass===!1?(V.side=ze,V.needsUpdate=!0,R.renderBufferDirect(q,L,B,V,v,mt),V.side=Kn,V.needsUpdate=!0,R.renderBufferDirect(q,L,B,V,v,mt),V.side=Qe):R.renderBufferDirect(q,L,B,V,v,mt),v.onAfterRender(R,L,q,B,V,mt)}function Jl(v){let L=0;for(let q of v)q.texture!==null&&L++;return L}function ns(v,L,q){L.isScene!==!0&&(L=ee);let B=Nt.get(v),V=b.state.lights,mt=b.state.shadowsArray,Tt=V.state.version,gt=et.getParameters(v,V.state,mt,L,q,b.state.lightProbeGridArray),St=et.getProgramCacheKey(gt),Pt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ot=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=T.get(v.envMap||B.environment,Ot),B.envMapRotation=B.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Pt===void 0&&(v.addEventListener("dispose",Wt),Pt=new Map,B.programs=Pt,B.programVariants=new Map);let Qt=Pt.get(St);if(Qt!==void 0){if(B.currentProgram===Qt&&B.lightsStateVersion===Tt)return Kl(v,gt),Qt}else gt.uniforms=et.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,q,gt),v.onBeforeCompile(gt,R),Qt=et.acquireProgram(gt,St),Pt.set(St,Qt),B.uniforms=gt.uniforms;let At=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=Q.uniform),Kl(v,gt),B.needsLights=pu(v),B.lightsStateVersion=Tt,B.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=Jl(b.state.lightProbeGridArray),B.currentProgram=Qt,B.uniformsList=null,Qt}function uu(v,L,q,B,V){let mt=Nt.get(v),Tt=mt.currentProgram.id+","+B+","+V,gt=mt.programVariants.get(Tt);return gt===void 0?(gt=ns(v,L,q),mt.programVariants.set(Tt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=B,mt.toneMapping=V),gt}function Zl(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Yi.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Kl(v,L){let q=Nt.get(v);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function du(v,L,q,B,V){L.isScene!==!0&&(L=ee),kt.resetTextureUnits();let mt=L.fog,Tt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,gt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:jt.workingColorSpace,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pt=T.get(B.envMap||Tt,St),Ot=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,de=je;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=R.toneMapping);let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ce=ue!==void 0?ue.length:0,Et=Nt.get(B),Ne=b.state.lights;if(Ct===!0&&(Vt===!0||v!==nt)){let pe=v===nt&&B.id===$;Q.setState(B,v,pe)}let ae=!1,ni=!1;B.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ne.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Pt||B.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==Qt||Et.morphTargets!==At||Et.morphNormals!==Jt||Et.morphColors!==ye||Et.morphTargetsCount!==Ce||Et.numLightProbeGrids!==Jl(b.state.lightProbeGridArray)?ae=!0:(Et.outputColorSpace!==gt||Et.toneMapping!==de)&&(ni=!0):(ae=!0,Et.__version=B.version);let Ie=Et.currentProgram;(ae===!0||ni===!0)&&(Ie=ni===!0?uu(B,L,V,gt,de):ns(B,L,V),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ie,Et));let qs=!1,kn=!1,ii=!1,ie=Ie.getUniforms(),Re=Et.uniforms;if(ht.useProgram(Ie.program)&&(qs=!0,kn=!0,ii=!0),B.id!==$&&($=B.id,kn=!0),qs||nt!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ie.setValue(D,"projectionMatrix",v.projectionMatrix),ie.setValue(D,"viewMatrix",v.matrixWorldInverse);let we=ie.map.cameraPosition;we!==void 0&&we.setValue(D,re.setFromMatrixPosition(v.matrixWorld)),ne.logarithmicDepthBuffer&&ie.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),nt!==v&&(nt=v,kn=!0,ii=!0)}if(Et.needsLights&&(Ne.state.sunShadowMap.length>0&&ie.setValue(D,"sunShadowMap",Ne.state.sunShadowMap,kt),Ne.state.directionalShadowMap.length>0&&ie.setValue(D,"directionalShadowMap",Ne.state.directionalShadowMap,kt),Ne.state.spotShadowMap.length>0&&ie.setValue(D,"spotShadowMap",Ne.state.spotShadowMap,kt),Ne.state.pointShadowMap.length>0&&ie.setValue(D,"pointShadowMap",Ne.state.pointShadowMap,kt)),V.isSkinnedMesh){ie.setOptional(D,V,"bindMatrix"),ie.setOptional(D,V,"bindMatrixInverse");let pe=V.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ie.setValue(D,"boneTexture",pe.boneTexture,kt))}V.isBatchedMesh&&(ie.setOptional(D,V,"batchingTexture"),ie.setValue(D,"batchingTexture",V._matricesTexture,kt),ie.setOptional(D,V,"batchingIdTexture"),ie.setValue(D,"batchingIdTexture",V._indirectTexture,kt),ie.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ie.setValue(D,"batchingColorTexture",V._colorsTexture,kt));let nn=q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&C.update(V,q,Ie),(kn||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,ie.setValue(D,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Re.envMapIntensity.value=L.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=Hg()),kn){if(ie.setValue(D,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&fu(Re,ii),mt&&B.fog===!0&&ut.refreshFogUniforms(Re,mt),ut.refreshMaterialUniforms(Re,B,lt,Mt,b.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let pe=w,we=0;for(let pn of b.state.lightProbeGridArray)pn.texture!==null&&(pe.textures[we]=pn.texture,pe.min[we]=pn.boundingBox.min,pe.max[we]=pn.boundingBox.max,pe.resolution[we]=pn.resolution,pe.intensity[we]=pn.intensity,we++);for(let pn in pe)pe[pn].length=we;Re.probesSH.value=pe.textures,Re.probesMin.value=pe.min,Re.probesMax.value=pe.max,Re.probesResolution.value=pe.resolution,Re.probesIntensity.value=pe.intensity}Yi.upload(D,Zl(Et),Re,kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Yi.upload(D,Zl(Et),Re,kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(D,"center",V.center),ie.setValue(D,"modelViewMatrix",V.modelViewMatrix),ie.setValue(D,"normalMatrix",V.normalMatrix),ie.setValue(D,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let pe=B.uniformsGroups;for(let we=0,pn=pe.length;we<pn;we++){let jl=pe[we];xt.update(jl,Ie),xt.bind(jl,Ie)}}return Ie}function fu(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function pu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,L,q){let B=Nt.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=L,Nt.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let q=Nt.get(v);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,q=0){tt=v,Z=L,z=q;let B=null,V=!1,mt=!1;if(v){let gt=Nt.get(v);if(gt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(D.FRAMEBUFFER,gt.__webglFramebuffer),H.copy(v.viewport),j.copy(v.scissor),ft=v.scissorTest,ht.viewport(H),ht.scissor(j),ht.setScissorTest(ft),$=-1;return}else if(gt.__webglFramebuffer===void 0)kt.setupRenderTarget(v);else if(gt.__hasExternalTextures)kt.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ot=v.depthTexture;if(gt.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(v.width!==Ot.image.width||v.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Pt=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?B=Pt[L][q]:B=Pt[L],V=!0):v.samples>0&&kt.useMultisampledRTT(v)===!1?B=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[q]:B=Pt,H.copy(v.viewport),j.copy(v.scissor),ft=v.scissorTest}else H.copy(It).multiplyScalar(lt).round(),j.copy(se).multiplyScalar(lt).round(),ft=le;if(q!==0&&(B=I),ht.bindFramebuffer(D.FRAMEBUFFER,B)&&ht.drawBuffers(v,B),ht.viewport(H),ht.scissor(j),ht.setScissorTest(ft),V){let gt=Nt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,q)}else if(mt){let gt=L;for(let St=0;St<v.textures.length;St++){let Pt=Nt.get(v.textures[St]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+St,Pt.__webglTexture,q,gt)}}else if(v!==null&&q!==0){let gt=Nt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,q)}$=-1};function Ql(v){let L=Nt.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=ne.textureFormatReadable(v.format),L.__typeReadable=ne.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,q,B,V,mt,Tt,gt=0){if(!(v&&v.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),Array.isArray(St)&&(St=St[0]),St){let Pt=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,St);try{let Ot=v.textures[gt],Qt=Ot.format,At=Ot.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt);let Jt=Ql(Ot);if(Jt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-B&&q>=0&&q<=v.height-V&&D.readPixels(L,q,B,V,ct.convert(Qt),ct.convert(At),mt)}finally{ht.bindFramebuffer(D.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(v,L,q,B,V,mt,Tt,gt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),Array.isArray(St)&&(St=St[0]),St)if(L>=0&&L<=v.width-B&&q>=0&&q<=v.height-V){let Pt=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,St);let Ot=v.textures[gt],Qt=Ot.format,At=Ot.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt);let Jt=Ql(Ot);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ye),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(L,q,B,V,ct.convert(Qt),ct.convert(At),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(D.READ_FRAMEBUFFER,Pt);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ch(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ye),D.deleteSync(de),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,q=0){let B=Math.pow(2,-q),V=Math.floor(v.image.width*B),mt=Math.floor(v.image.height*B),Tt=L!==null?L.x:0,gt=L!==null?L.y:0;kt.setTexture2D(v,0),ht.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Tt,gt,V,mt),ht.unbindTexture()},this.copyTextureToTexture=function(v,L,q=null,B=null,V=0,mt=0){let Tt,gt,St,Pt,Ot,Qt,At,Jt,ye,de=v.isCompressedTexture?v.mipmaps[mt]:v.image;if(q!==null)Tt=q.max.x-q.min.x,gt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Ot=q.min.y,Qt=q.isBox3?q.min.z:0;else{let ie=Math.pow(2,-V);Tt=Math.floor(v.width*ie),gt=Math.floor(v.height*ie),v.isDataArrayTexture?St=de.depth:v.isData3DTexture?St=Math.floor(de.depth*ie):St=1,Pt=0,Ot=0,Qt=0}B!==null?(At=B.x,Jt=B.y,ye=B.z):(At=0,Jt=0,ye=0);let ue=ct.convert(L.format),Ce=ct.convert(L.type),Et;L.isData3DTexture?(kt.setTexture3D(L,0),Et=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Et=D.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Et=D.TEXTURE_2D),ht.activeTexture(D.TEXTURE0),ht.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),ht.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ht.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let Ne=ht.getParameter(D.UNPACK_ROW_LENGTH),ae=ht.getParameter(D.UNPACK_IMAGE_HEIGHT),ni=ht.getParameter(D.UNPACK_SKIP_PIXELS),Ie=ht.getParameter(D.UNPACK_SKIP_ROWS),qs=ht.getParameter(D.UNPACK_SKIP_IMAGES);ht.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),ht.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,Qt);let kn=v.isDataArrayTexture||v.isData3DTexture,ii=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let ie=Nt.get(v),Re=Nt.get(L),nn=Nt.get(ie.__renderTarget),pe=Nt.get(Re.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<St;we++)kn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,V,Qt+we),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(L).__webglTexture,mt,ye+we)),D.blitFramebuffer(Pt,Ot,Pt+Tt,Ot+gt,At,Jt,At+Tt,Jt+gt,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Nt.has(v)){let ie=Nt.get(v),Re=Nt.get(L);ht.bindFramebuffer(D.READ_FRAMEBUFFER,U),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Y);for(let nn=0;nn<St;nn++)kn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.__webglTexture,V,Qt+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ie.__webglTexture,V),ii?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.__webglTexture,mt,ye+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,mt),V!==0?D.blitFramebuffer(Pt,Ot,Pt+Tt,Ot+gt,At,Jt,At+Tt,Jt+gt,D.COLOR_BUFFER_BIT,D.NEAREST):ii?D.copyTexSubImage3D(Et,mt,At,Jt,ye+nn,Pt,Ot,Tt,gt):D.copyTexSubImage2D(Et,mt,At,Jt,Pt,Ot,Tt,gt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ii?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Et,mt,At,Jt,ye,Tt,gt,St,ue,Ce,de.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,mt,At,Jt,ye,de.width,de.height,St,ue,de.data):D.texSubImage3D(Et,mt,At,Jt,ye,Tt,gt,St,ue,Ce,de):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,mt,At,Jt,Tt,gt,ue,Ce,de.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,mt,At,Jt,de.width,de.height,ue,de.data):D.texSubImage2D(D.TEXTURE_2D,mt,At,Jt,Tt,gt,ue,Ce,de);ht.pixelStorei(D.UNPACK_ROW_LENGTH,Ne),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,ni),ht.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,qs),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&kt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?kt.setTextureCube(v,0):v.isData3DTexture?kt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?kt.setTexture2DArray(v,0):kt.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){Z=0,z=0,tt=null,ht.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var G=168,Cl=(i,t,e)=>Math.max(t,Math.min(e,i));function Wg(i){let t=document.createElement("canvas");t.width=G,t.height=G;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,G,G),e.imageSmoothingQuality="high",e.drawImage(i,0,0,G,G);let n=e.getImageData(0,0,G,G).data,s=new Uint8Array(G*G);for(let r=0;r<G*G;r++)Math.min(n[r*4],n[r*4+1],n[r*4+2])<226&&(s[r]=1);return s}function Wa(i,t){let e=new Float32Array(G*G);for(let s=0;s<G*G;s++)e[s]=i[s]===t?0:1e6;let n=Math.SQRT2;for(let s=0;s<G;s++)for(let r=0;r<G;r++){let a=s*G+r,o=e[a];r&&(o=Math.min(o,e[a-1]+1)),s&&(o=Math.min(o,e[a-G]+1),r&&(o=Math.min(o,e[a-G-1]+n)),r<G-1&&(o=Math.min(o,e[a-G+1]+n))),e[a]=o}for(let s=G-1;s>=0;s--)for(let r=G-1;r>=0;r--){let a=s*G+r,o=e[a];r<G-1&&(o=Math.min(o,e[a+1]+1)),s<G-1&&(o=Math.min(o,e[a+G]+1),r<G-1&&(o=Math.min(o,e[a+G+1]+n)),r&&(o=Math.min(o,e[a+G-1]+n))),e[a]=o}return e}function Xa(i,t,e=0){let n=new Int32Array(G*G),s=[0],r=[],a=0;for(let o=e*G;o<G*G;o++){if(i[o]!==t||n[o])continue;a++;let l=0;for(r.push(o),n[o]=a;r.length;){let c=r.pop();l++;let h=c%G,p=c/G|0;h&&i[c-1]===t&&!n[c-1]&&(n[c-1]=a,r.push(c-1)),h<G-1&&i[c+1]===t&&!n[c+1]&&(n[c+1]=a,r.push(c+1)),p>e&&i[c-G]===t&&!n[c-G]&&(n[c-G]=a,r.push(c-G)),p<G-1&&i[c+G]===t&&!n[c+G]&&(n[c+G]=a,r.push(c+G))}s.push(l)}return{L:n,size:s}}function Xg(i){let{L:t}=Xa(i,0),e=new Set;for(let s=0;s<G;s++)e.add(t[s]),e.add(t[(G-1)*G+s]),e.add(t[s*G]),e.add(t[s*G+G-1]);let n=new Uint8Array(G*G);for(let s=0;s<G*G;s++)n[s]=i[s]||!e.has(t[s])?1:0;return n}function $h(i,t){let e=i;for(let n=0;n<t;n++){let s=new Float32Array(G*G);for(let r=1;r<G-1;r++)for(let a=1;a<G-1;a++){let o=r*G+a;s[o]=(e[o]*4+(e[o-1]+e[o+1]+e[o-G]+e[o+G])*2+e[o-G-1]+e[o-G+1]+e[o+G-1]+e[o+G+1])/16}e=s}return e}function qg(i,t,e){let n=e-t,s=null;for(let a of[.3,.24,.18,.13]){let o=Math.max(0,Math.round(e-n*a)),{L:l,size:c}=Xa(i,1,o),h=[];for(let p=1;p<c.length;p++){let u=0,g=0,_=0;for(let S=o*G;S<G*G;S++)l[S]===p&&(u=Math.max(u,S/G|0),g+=S%G,_++);u>e-n*.1&&c[p]>24&&h.push({k:p,x:g/_})}(!s||h.length>s.good.length&&h.length<=6)&&(s={y0:o,L:l,good:h})}s.good.sort((a,o)=>a.x-o.x);let r={};return s.good.forEach((a,o)=>{r[a.k]=o}),{y0:s.y0,L:s.L,order:r,count:s.good.length}}function Jh(i,t,e={}){let n=e.margin??3.6,s=Wg(i),r=0;for(let X=0;X<G*G;X++)r+=s[X];if(r<6)return null;let a=Xa(s,1);if(a.size.some(X=>X>10))for(let X=0;X<G*G;X++)s[X]&&a.size[a.L[X]]<5&&(s[X]=0);let o=4.5,l=Wa(s,1),c=new Uint8Array(G*G);for(let X=0;X<G*G;X++)c[X]=l[X]<=o?1:0;c=Xg(c);let h=Wa(c,0);for(let X=0;X<G*G;X++)c[X]=h[X]>o-.5||s[X]?1:0;let p=Wa(c,1),u=Wa(c,0),g=new Float32Array(G*G);for(let X=0;X<G*G;X++)g[X]=n-(p[X]>0?p[X]-.5:-u[X]+.5);g=$h(g,3);for(let X=0;X<G;X++)for(let bt of[X,G+X,(G-1)*G+X,(G-2)*G+X,X*G,X*G+1,X*G+G-1,X*G+G-2])g[bt]=Math.min(g[bt],-2);let _=new Uint8Array(G*G);for(let X=0;X<G*G;X++)_[X]=g[X]>0?1:0;let S=Xa(_,0);for(let X=0;X<G*G;X++)!_[X]&&S.size[S.L[X]]<60&&(_[X]=1,g[X]=.6);let m=G,f=0,M=G,E=0;for(let X=0;X<G*G;X++){if(!_[X])continue;let bt=X%G,Ct=X/G|0;m=Math.min(m,bt),f=Math.max(f,bt),M=Math.min(M,Ct),E=Math.max(E,Ct)}let w=new Float32Array(G*G);for(let X=0;X<150;X++)for(let bt=Math.max(1,M);bt<=Math.min(G-2,E);bt++)for(let Ct=Math.max(1,m);Ct<=Math.min(G-2,f);Ct++){let Vt=bt*G+Ct;if(!_[Vt])continue;let Dt=(w[Vt-1]+w[Vt+1]+w[Vt-G]+w[Vt+G]+1)*.25;w[Vt]+=(Dt-w[Vt])*1.88}let A=t/G,b=new Float32Array(G*G),d=19;for(let X=0;X<G*G;X++){let bt=Math.sqrt(Math.max(0,w[X]))*1.42;b[X]=_[X]?d*(1-Math.exp(-bt/d)):0}b=$h(b,2);let y=qg(_,M,E),P=[],R=[],N=[],k=new Map,I=(m+f)/2,U=(X,bt,Ct,Vt)=>{let Dt=Vt||Ct+1,re=k.get(Dt);if(re!==void 0)return re;let Kt=P.length/3,ee=Math.min(G-1,Math.round(X)),he=Math.min(G-1,Math.round(bt));P.push((X-I)*A,(E+.5-bt)*A,Vt?0:b[Ct]*A),R.push((X+.5)/G,1-(bt+.5)/G);let _e=0,D=0;if(bt>y.y0){let $t=(bt-y.y0)/Math.max(1,E-y.y0);D=$t*$t*(3-2*$t);let Gt=y.order[y.L[he*G+ee]];if(Gt===void 0)for(let ne=1;ne<4&&Gt===void 0;ne++)for(let ht=-ne;ht<=ne&&Gt===void 0;ht++)for(let xe=-ne;xe<=ne&&Gt===void 0;xe++){let Nt=Math.max(0,Math.min(G*G-1,(he+ht)*G+ee+xe));Gt=y.order[y.L[Nt]]}(Gt===void 0||y.count<2)&&(D=0),_e=Gt===void 0?0:Gt%2}return N.push(_e,D),k.set(Dt,Kt),Kt},Y=(X,bt)=>{let Ct=Math.min(X,bt),Vt=Math.max(X,bt),Dt=g[Ct]/(g[Ct]-g[Vt]),re=Ct%G,Kt=Ct/G|0,ee=Vt%G,he=Vt/G|0;return U(re+(ee-re)*Dt,Kt+(he-Kt)*Dt,0,"e"+Ct+"_"+Vt)},Z=X=>U(X%G,X/G|0,X),z=[],tt=[],$=(X,bt,Ct)=>{let Vt=[X,bt,Ct],Dt=Vt.map(Gt=>g[Gt]>0),re=Dt[0]+Dt[1]+Dt[2];if(!re)return;if(re===3){z.push(Z(X),Z(bt),Z(Ct));return}let Kt=re===1?Dt.indexOf(!0):Dt.indexOf(!1),ee=Vt[Kt],he=Vt[(Kt+1)%3],_e=Vt[(Kt+2)%3],D=Y(ee,he),$t=Y(ee,_e);re===1?(z.push(Z(ee),D,$t),tt.push(D,$t)):(z.push(D,Z(he),Z(_e),D,Z(_e),$t),tt.push($t,D))};for(let X=Math.max(0,M-2);X<Math.min(G-1,E+2);X++)for(let bt=Math.max(0,m-2);bt<Math.min(G-1,f+2);bt++){let Ct=X*G+bt,Vt=Ct+1,Dt=Ct+G,re=Dt+1;(bt+X)%2?($(Ct,Dt,Vt),$(Vt,Dt,re)):($(Ct,Dt,re),$(Ct,re,Vt))}let nt=P.length/3,H=new hn;H.setAttribute("position",new Te(P,3)),H.setIndex(z),H.computeVertexNormals();let j=H.attributes.normal.array,ft=[],F=[],at=[],ot=[],Mt=[],lt=[],Lt=(e.thick??1.5)*A;for(let X of[1,-1])for(let bt=0;bt<nt;bt++)ft.push(P[bt*3],P[bt*3+1],X*P[bt*3+2]),ot.push(j[bt*3],j[bt*3+1],X*j[bt*3+2]),F.push(R[bt*2],R[bt*2+1]),at.push(N[bt*2],N[bt*2+1]),Mt.push(X*Lt,1);for(let X=0;X<z.length;X+=3)lt.push(z[X],z[X+1],z[X+2]),lt.push(nt+z[X],nt+z[X+2],nt+z[X+1]);for(let X=0;X<tt.length;X+=2){let bt=tt[X],Ct=tt[X+1],Vt=P[Ct*3]-P[bt*3],Dt=P[Ct*3+1]-P[bt*3+1],re=Math.hypot(Vt,Dt)||1,Kt=-Dt/re,ee=Vt/re,he=Math.round((R[bt*2]+R[Ct*2])/2*G-.5+Kt*2),_e=Math.round((1-(R[bt*2+1]+R[Ct*2+1])/2)*G-.5-ee*2);(g[_e*G+he]??-1)>0&&(Kt=-Kt,ee=-ee);let $t=ft.length/3;for(let[Gt,ne]of[[bt,1],[Ct,1],[bt,-1],[Ct,-1]])ft.push(P[Gt*3],P[Gt*3+1],0),ot.push(Kt,ee,0),F.push(R[Gt*2],R[Gt*2+1]),at.push(N[Gt*2],N[Gt*2+1]),Mt.push(ne*Lt,0);Dt*Kt-Vt*ee<0?lt.push($t,$t+1,$t+2,$t+1,$t+3,$t+2):lt.push($t,$t+2,$t+1,$t+1,$t+2,$t+3)}let Zt=new hn;Zt.setAttribute("position",new Te(ft,3)),Zt.setAttribute("normal",new Te(ot,3)),Zt.setAttribute("uv",new Te(F,2)),Zt.setAttribute("aLeg",new Te(at,2)),Zt.setAttribute("aEdge",new Te(Mt,2)),Zt.setIndex(lt);let It=document.createElement("canvas");It.width=512,It.height=512;let se=It.getContext("2d"),le=se.createImageData(512,512);for(let X=0;X<512;X++){let bt=Cl((X+.5)/512*G-.5,0,G-1.001),Ct=bt|0,Vt=bt-Ct;for(let Dt=0;Dt<512;Dt++){let re=Cl((Dt+.5)/512*G-.5,0,G-1.001),Kt=re|0,ee=re-Kt,he=Ct*G+Kt,_e=(g[he]*(1-ee)+g[he+1]*ee)*(1-Vt)+(g[he+G]*(1-ee)+g[he+G+1]*ee)*Vt,D=Cl(128-_e*90,0,255),$t=(X*512+Dt)*4;le.data[$t]=D,le.data[$t+1]=D,le.data[$t+2]=D,le.data[$t+3]=255}}return se.putImageData(le,0,0),{geometry:Zt,hole:It,footY:(G/2-(E+.5))*A,centerX:(I-G/2+.5)*A,width:(f-m)*A,height:(E-M)*A,legCount:y.count,vertices:ft.length/3}}var Il=Math.PI/180,Zh=22,ks=100,$e=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),qa=i=>i*i*(3-2*i),Yg=i=>{let e=i-1;return 1+(1.9+1)*e*e*e+1.9*e*e},$g=i=>1-Math.exp(-5.2*i)*Math.cos(11*i);function Jg(){let t=document.createElement("canvas");t.width=256,t.height=256;let e=t.getContext("2d"),n=e.createImageData(256,256),s=7,r=()=>(s=s*16807%2147483647,s/2147483647),a=[];for(let l=0;l<26;l++)a.push([r()*256,r()*256,r()*6.283,10+r()*34,.3+r()*.7]);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=0;for(let[g,_,S,m,f]of a){let M=c-g,E=l-_;M-=Math.round(M/256)*256,E-=Math.round(E/256)*256;let w=Math.abs(M*Math.cos(S)+E*Math.sin(S)),A=Math.abs(-M*Math.sin(S)+E*Math.cos(S));w<m&&A<70&&(h+=f*(1-w/m)*(1-A/70))}let p=118+h*42+r()*9,u=(l*256+c)*4;n.data[u]=p,n.data[u+1]=p,n.data[u+2]=p,n.data[u+3]=255}e.putImageData(n,0,0);let o=new hi(t);return o.wrapS=ci,o.wrapT=ci,o.repeat.set(1.7,1.7),o}var Zi=class{constructor(t,e={}){this.canvas=t,this.face=e.face??1,this.shape=Jh(t,4,e),this.map=new hi(t),this.map.colorSpace=Ue,this.map.anisotropy=4,this.shape&&(this.hole=new hi(this.shape.hole))}},Pl=class{constructor(t,e,n){this.stage=t,this.o={x:0,y:0,size:300,range:0,speed:1,sheet:!0,delay:0,turn:0,...n},this.root=new cn,this.tilt=new cn,this.root.add(this.tilt),this.time=-this.o.delay,this.mode="flat",this.walkX=0,this.dir=this.o.dir??1,this.yaw=0,this.phase=Math.random()*6,this.jump=0,this.u={uPuff:{value:0},uT:{value:0},uStride:{value:0},uLift:{value:0},uBend:{value:0}},this.sheet=new cn,t.scene.add(this.root,this.sheet),this.set(e)}set(t){this.d=t;let e=t.shape;this.tilt.clear(),this.sheet.clear();let n=(r,a)=>(r.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
            attribute vec2 aLeg;
            attribute vec2 aEdge;
            uniform float uPuff, uT, uStride, uLift, uBend;
            varying float vSide;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
            objectNormal = normalize(mix(vec3(0., 0., sign(aEdge.x)), objectNormal, aEdge.y > .5 ? clamp(uPuff, 0., 1.) : 1.));`).replace("#include <begin_vertex>",`
            vec3 transformed = position;
            vSide = aEdge.y;
            transformed.z = position.z * uPuff + aEdge.x * min(uPuff * 2., 1.);
            float la = uT + aLeg.x * PI;
            transformed.x += aLeg.y * uStride * sin(la) + uBend * position.y * position.y * .1;
            transformed.y += aLeg.y * uLift * max(0., cos(la));`),a&&(o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vSide;`).replace("#include <map_fragment>",`#include <map_fragment>
if (vSide < .99) diffuseColor.rgb = vec3(.93, .9, .83);`))},r),s=n(new Vi({map:t.map,roughness:1,bumpMap:this.stage.bump,bumpScale:1.6}),!0);if(this.mesh=new Ve(e.geometry,s),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.customDepthMaterial=n(new Gi({depthPacking:nl}),!1),this.mesh.userData.actor=this,this.tilt.add(this.mesh),this.o.sheet){let r=new Vi({color:new qt(1.12,1.19,1.32),map:t.map,alphaMap:t.hole,alphaTest:.5,roughness:1,side:Qe}),a=new Ve(new Yn(4,4),r);a.rotation.x=-Math.PI/2,a.position.y=.022,a.receiveShadow=!0,a.castShadow=!0,this.sheet.add(a)}}dispose(){this.stage.scene.remove(this.root,this.sheet),this.stage.actors=this.stage.actors.filter(t=>t!==this)}stand(){this.mode="walk",this.time=10}hop(){this.jump<=0&&this.mode==="walk"&&(this.jump=1)}update(t,e){let{shape:n,face:s}=this.d,r=this.o,a=this.stage,o=r.size/ks/4;this.time+=t;let l=this.mode==="walk"?1:qa($e((this.time-.35)/.9)),c=o*(1-(1-(r.fit??1))*l),h=1,p=0,u=0,g=0,_=1,S=0,m=0,f=0,M=0,E=this.time;if(this.mode==="flat"&&(h=0,p=-90,this.play&&E>0&&(this.mode="rise")),this.mode==="rise"){let y=$e(E/1.15);h=y<=0?0:Math.max(0,$g(y)),_=1+.07*Math.sin(y*16)*(1-y);let P=qa($e((E-1.15)/.55)),R=$e((E-1.95)/.75),N=R<=0?0:Yg(R);p=-90+44*P+46*N,u=.24*P*(1-$e(R*1.6))-.17*Math.sin($e((E-2.1)/.75)*Math.PI),g=.34*Math.sin($e((E-1.2)/.6)*Math.PI)+.26*Math.sin($e((E-1.98)/.6)*Math.PI),S=.5*Math.sin($e((E-1.95)/.8)*Math.PI)*-.4,f=E>1.9?Math.PI:0;let k=$e((E-2.75)/.5);k>0&&k<1&&(u+=Math.sin(k*22)*.06*(1-k)),M=this.dir*s*-.3*qa($e((E-1.3)/1.4)),this.yaw=M,E>3.3&&(this.mode="walk",this.phase=0)}if(this.mode==="walk"){let y=e?0:$e((E-3.3)/.6),P=n.legCount;this.wait=Math.max(0,(this.wait||0)-t),this.gait=(this.gait??0)+((r.range>4&&!this.wait?1:0)-(this.gait??0))*(1-Math.exp(-t*6));let R=y*this.gait,N=P>1?7.4:5.6;this.phase+=t*N*(.4+.6*R)*r.speed;let k=this.phase,I=.3+.7*R;m=.2*I*y,g=.17*I*y,f=k,P>1?(u=Math.sin(k)*.075*I*y,this.root.position.y=0):u=Math.sin(k)*.09*y;let U=Math.abs(Math.sin(P>1?k:k*.5+.5));if(this.bob=U*(P>1?.07:.22)*I*y,_=1+(U-.5)*(P>1?.03:.12)*I*y,S=Math.sin(k-.8)*.12*I*y,R>.01||this.rest){let z=r.size*.13*r.speed*(.75+.5*U)*R;this.walkX+=this.dir*z*t,Math.abs(this.walkX)>=r.range&&Math.sign(this.walkX)===this.dir&&(this.walkX=this.dir*r.range,this.rest?this.wait||(this.rest=0,this.dir*=-1):(this.rest=1.6+Math.random()*2,this.wait=this.rest))}let Y=this.dir===s?-.3*s:Math.PI-.3*this.dir,Z=r.range>4&&!r.front?Y:-.3*s;this.yaw+=(Z-this.yaw)*(1-Math.exp(-t*9)),M=this.yaw}let w=this.mode==="walk"&&this.bob||0,A=Math.abs(this.yaw-(this.lastYaw??this.yaw))/Math.max(t,.001);if(this.mode==="walk"&&(w+=$e(A/12)*.35),this.lastYaw=this.yaw,this.jump>0){this.jump=Math.max(0,this.jump-t*1.5);let y=1-this.jump;w+=Math.sin(y*Math.PI)*(r.hopH??1.15),_*=1+.16*Math.sin(y*Math.PI*3)*(1-y),r.spin!==!1?M+=qa(y)*Math.PI*2:u+=Math.sin(y*Math.PI*2)*.07}this.u.uPuff.value=h,this.u.uT.value=f,this.u.uStride.value=m,this.u.uLift.value=g,this.u.uBend.value=S;let b=r.x+this.walkX+(r.sheet?n.centerX*o*ks:0)+(r.dx??0)*l,d=a.toFloor(b,r.y+(r.dy??0)*l);if(this.root.position.set(d.x,.026+w*c,d.z),this.root.rotation.y=M,this.root.scale.set(c/Math.sqrt(_),c*_,c/Math.sqrt(_)),this.tilt.rotation.x=p*Il,this.tilt.rotation.z=u,r.sheet){let y=a.toFloor(r.x+n.centerX*o*ks,r.y);this.sheet.position.set(y.x-n.centerX*o,0,y.z+n.footY*o),this.sheet.scale.setScalar(o)}}extent(t){let e=this.d.shape.geometry.attributes.position.array,n=this.d.shape.geometry.attributes.aEdge.array,s=e.length/3,r=Math.max(1,Math.floor(s/260)),a=new W,o=this.stage,l=o.sun.position,c=this.u.uPuff.value;this.root.updateMatrixWorld(!0);let h=p=>{a.project(o.cam);let u=(1-a.y)/2*o.h;if(t.y0=Math.min(t.y0,u),p)return;let g=(a.x+1)/2*o.w;t.x0=Math.min(t.x0,g),t.x1=Math.max(t.x1,g),t.y1=Math.max(t.y1,u)};for(let p=0;p<s;p+=r){a.set(e[p*3],e[p*3+1],e[p*3+2]*c+n[p*2]).applyMatrix4(this.mesh.matrixWorld);let{x:u,y:g,z:_}=a;h(!1);let S=Math.max(0,g)/l.y;a.set(u-l.x*S,0,_-l.z*S),h(!0)}return t}},Ki=class{constructor(t,e={}){this.canvas=t,this.o={shadow:8001328,shadowA:.42,elev:32,...e},this.elev=this.o.elev,this.r=new Va({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=ui,this.r.toneMapping=je,this.r.setClearColor(0,0),this.scene=new ds,this.cam=new Fe(Zh,1,.1,400),this.bump=Jg();let n=new bs("#ffffff","#ffd3d8",1.98);this.sun=new Es("#fff6ea",1.72),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=5,this.scene.add(n,this.sun,this.sun.target),this.floor=new Ve(new Yn(400,400),new ys({color:this.o.shadow,opacity:this.o.shadowA})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.actors=[],this.ray=new As,this.v=new W,this.q=1,this.slow=0,this.last=0,this.offY=0}size(t,e){this.w=t,this.h=e,this.maxQ=Math.min(devicePixelRatio||1,2),this.r.setPixelRatio(this.maxQ*this.q),this.r.setSize(t,e,!1);let n=this.sun.shadow,s=2048;n.mapSize.x!==s&&(n.mapSize.set(s,s),n.map?.dispose(),n.map=null),this.aim()}aim(){let t=this.h/ks,e=this.w/ks,n=t/2/Math.tan(Zh/2*Il),s=this.elev*Il;this.cam.aspect=this.w/this.h,this.cam.position.set(0,Math.sin(s)*n,Math.cos(s)*n),this.cam.up.set(0,1,0),this.elev>89&&this.cam.up.set(0,0,-1),this.cam.lookAt(0,0,0),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let r=Math.hypot(e,t/Math.sin(Math.max(s,.5)))*.5+1.5;this.sun.position.set(-7,13,5.5).multiplyScalar(2.2);let a=this.sun.shadow.camera;a.left=-r,a.right=r,a.top=r,a.bottom=-r,a.near=.5,a.far=90,a.updateProjectionMatrix()}toFloor(t,e){let n=this.v.set(t/this.w*2-1,1-(e-this.offY)/this.h*2,.5).unproject(this.cam),s=this.cam.position,r=-s.y/(n.y-s.y);return{x:s.x+(n.x-s.x)*r,z:s.z+(n.z-s.z)*r}}add(t,e){let n=new Pl(this,t,e);return this.actors.push(n),n}pick(t,e){this.ray.setFromCamera(new Xt(t/this.w*2-1,1-e/this.h*2),this.cam);let n=this.ray.intersectObjects(this.actors.filter(s=>s.root.visible).map(s=>s.mesh),!1)[0];return n?n.object.userData.actor:null}pace(t){if(t>1.5||document.hidden||(this.log||(this.log=[]),this.log.push(t),this.log.length>30&&this.log.shift(),this.since=(this.since||0)+t,this.log.length<30&&!(this.since>2.5&&this.log.length>6)))return;let e=[...this.log].sort((n,s)=>n-s)[this.log.length>>1];e<=.022||(this.q>.45?(this.q=e>.08?.42:Math.max(.42,this.q*.8),this.log=[],this.since=0,this.r.setPixelRatio(this.maxQ*this.q),this.r.setSize(this.w,this.h,!1),this.q<.7&&this.sun.shadow.mapSize.set(1024,1024),this.q<.7&&(this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)):e>.034&&(this.tooSlow=!0,this.log=[],this.since=0))}frame(t,e){for(let n of this.actors){let s=n.o.y-this.offY,r=s>-40&&s-n.o.size*1.1<this.h&&!n.off;n.root.visible=r,n.sheet.visible=r,(r||n.mode==="rise")&&n.update(t,e)}this.r.render(this.scene,this.cam)}};function _i(i){if(!i?.shape)return null;let t=512,e=document.createElement("canvas");e.width=t,e.height=t;let n=e.getContext("2d");n.drawImage(i.canvas,0,0,t,t);let s=n.getImageData(0,0,t,t),r=i.shape.hole.getContext("2d").getImageData(0,0,t,t).data,a=t,o=0,l=t,c=0;for(let _=0;_<t*t;_++){let S=255-r[_*4];if(s.data[_*4+3]=S,S<40)continue;let m=_%t,f=_/t|0;m<a&&(a=m),m>o&&(o=m),f<l&&(l=f),f>c&&(c=f)}n.putImageData(s,0,0);let h=o-a+1,p=c-l+1,u=document.createElement("canvas");u.width=h+12,u.height=p+14;let g=u.getContext("2d");return g.shadowColor="rgba(122,23,48,.38)",g.shadowOffsetX=5,g.shadowOffsetY=7,g.shadowBlur=3,g.drawImage(e,a,l,h,p,2,2,h,p),{url:u.toDataURL("image/png"),w:u.width,h:u.height}}var He=768,Ya=[["くろ","#33292b"],["あか","#e23a2e"],["だいだい","#f58220"],["きいろ","#f7c600"],["みどり","#2ba84a"],["みずいろ","#2f9fe0"],["むらさき","#8a4fc0"],["ももいろ","#f06a9b"]];function Zg(i,t){let n=document.createElement("canvas");n.width=192,n.height=192;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,192,192);let r=s.getImageData(0,0,192,192),a=new Float32Array(36864).map(()=>Math.random());for(let o=0;o<192;o++)for(let l=0;l<192;l++){let c=(p,u)=>a[(o+u+192)%192*192+(l+p+192)%192],h=(c(0,0)*2+c(1,0)+c(0,1)+c(1,1)+c(-1,0)+c(0,-1))/7;r.data[(o*192+l)*4+3]=Math.max(0,Math.min(255,(h-.33)*1500))}return s.putImageData(r,0,0),i.createPattern(n,"repeat")}var Qh=i=>{let t=Math.max(0,Math.min(1,(i-.95)/1.9));return 90-58*t*t*t*(t*(6*t-15)+10)};function Kh(i,t,e){let n=t.o,s=t.d.shape.legCount>1,r=()=>{let a={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};t.jump=0,t.walkX=0,t.mode="rise";for(let o=.5;o<3.25;o+=.125)i.elev=Qh(o),i.aim(),t.time=o,t.update(0,!1),t.extent(a);i.elev=32,i.aim();for(let o of[-1,1])for(let l=0;l<6.3;l+=.7)t.mode="walk",t.time=9,t.gait=1,t.phase=s?l:l*2,t.walkX=o*n.range,t.update(0,!1),t.extent(a);return a};n.dx=0,n.dy=0,n.fit=1;for(let a=0;a<26;a++){let o=r(),l=e.x1-e.x0,c=e.y1-e.y0,h=Math.max((o.x1-o.x0)/l,(o.y1-o.y0)/c);if(h>1){n.range>0&&(o.x1-o.x0)/l>=h?n.range=Math.max(0,n.range-(o.x1-o.x0-l)/2-1):n.fit*=Math.max(.8,Math.min(.98,1/h));continue}let p=Math.max(0,e.x0-o.x0)-Math.max(0,o.x1-e.x1),u=Math.max(0,e.y0-o.y0)-Math.max(0,o.y1-e.y1);if(Math.abs(p)<.6&&Math.abs(u)<.6){let g=n.size/400*n.fit*100;n.hopH=Math.max(.06,Math.min(1,(o.y0-e.y0)/g*.9));break}n.dx+=p,n.dy+=u}t.mode="flat",t.time=0,t.walkX=0,t.phase=0,t.gait=0,t.yaw=0,t.lastYaw=0}function jh({onStand:i,onClear:t,isSlow:e}){let n=H=>document.querySelector(H),s=n("#pad"),r=s.getContext("2d"),a=n(".board"),o=n(".pad-hint"),l=n(".draw-msg"),c=n("#up"),h=n("#undo"),p=n("#clear"),u=n("#sample"),g=n(".crayons"),_=Ya.map(([,H])=>Zg(r,H)),S=1,m=[],f=null,M=null,E=null,w=-1,A=0,b=null;Ya.forEach(([H,j],ft)=>{let F=document.createElement("button");F.type="button",F.setAttribute("role","radio"),F.setAttribute("aria-label",H),F.style.setProperty("--c",j),F.addEventListener("click",()=>d(ft)),F.addEventListener("keydown",at=>{let ot={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[at.key];ot&&(at.preventDefault(),d((S+ot+Ya.length)%Ya.length),g.children[S].focus())}),g.append(F)});function d(H){S=H,[...g.children].forEach((j,ft)=>{j.setAttribute("aria-checked",String(ft===H)),j.tabIndex=ft===H?0:-1})}d(1);function y(H,j=0){r.lineCap="round",r.lineJoin="round",r.strokeStyle=_[H.c];let ft=H.p;ft.length===1&&ft.push([ft[0][0]+.5,ft[0][1]+.5,ft[0][2]]);for(let F=Math.max(1,j);F<ft.length;F++){let at=ft[F-1],ot=ft[F];r.lineWidth=ot[2],r.beginPath(),r.moveTo(at[0],at[1]),r.lineTo(ot[0],ot[1]),r.stroke()}}function P(){r.fillStyle="#fff",r.fillRect(0,0,He,He),m.forEach(H=>y(H)),R()}function R(){let H=m.length>0;h.disabled=!H||w>=0,p.disabled=!H&&!b,u.disabled=w>=0,o.hidden=H}let N=H=>{let j=s.getBoundingClientRect();return[(H.clientX-j.left)/j.width*He,(H.clientY-j.top)/j.height*He]};s.addEventListener("pointerdown",H=>{if(w>=0||H.pointerType==="mouse"&&H.button)return;H.preventDefault(),s.setPointerCapture(H.pointerId);let[j,ft]=N(H);f={c:S,p:[[j,ft,26]],id:H.pointerId},m.push(f),l.textContent="",y(f),R()}),s.addEventListener("pointermove",H=>{if(!f||f.id!==H.pointerId)return;let j=H.getCoalescedEvents?.()??[];for(let ft of j.length?j:[H]){let[F,at]=N(ft),ot=f.p[f.p.length-1],Mt=Math.hypot(F-ot[0],at-ot[1]);if(Mt<3)continue;let lt=Math.max(17,Math.min(28,29-Mt*.16))+Math.random()*2.4-1.2;f.p.push([F,at,ot[2]*.7+lt*.3]),y(f,f.p.length-1)}});let k=()=>{if(f){let H=f.p.map(Mt=>Mt[0]),j=f.p.map(Mt=>Mt[1]),ft=Math.min(...H),F=Math.max(...H),at=Math.min(...j),ot=Math.max(...j);if(F-ft<40&&ot-at<40){let lt=Math.max(0,24-ft)-Math.max(0,F-(He-24)),Lt=Math.max(0,24-at)-Math.max(0,ot-(He-24));(lt||Lt)&&(f.p.forEach(Zt=>{Zt[0]+=lt,Zt[1]+=Lt}),P())}}f=null};s.addEventListener("pointerup",k),s.addEventListener("pointercancel",k),h.addEventListener("click",()=>{m.pop(),P()});let I=(H,j,ft,F,at,ot,Mt=34)=>Array.from({length:Mt+1},(lt,Lt)=>{let Zt=at+(ot-at)*Lt/Mt;return[H+ft*Math.cos(Zt)+Math.sin(Zt*5)*5,j+F*Math.sin(Zt)+Math.cos(Zt*4)*6,23+Math.sin(Lt)*2]}),U=(...H)=>H.map(([j,ft])=>[j,ft,24]),Y=(H,j,ft,F)=>Array.from({length:34},(at,ot)=>{let Mt=-1+2*ot/33,lt=Math.sqrt(Math.max(.02,1-Mt*Mt))*ft;return[H+Mt*14+(ot%2?lt:-lt),j+Mt*F+(ot%2?-12:12),20]}),Z=[[[3,Y(370,360,190,170)],[0,I(370,360,220,205,.2,6.7)],[2,U([585,330],[690,365],[588,410])],[2,U([310,560],[300,690],[245,700])],[2,U([300,690],[350,702])],[2,U([450,558],[462,672],[410,690])],[2,U([462,672],[520,690])],[0,I(450,290,13,13,0,6.3,10)],[0,U([350,160],[330,80])],[0,U([375,156],[392,74])],[2,I(300,380,80,60,.4,3.6)]],[[7,Y(384,400,150,130)],[7,I(300,170,45,120,0,6.5)],[7,I(470,160,42,128,0,6.5)],[6,I(384,400,185,165,-1.4,5)],[6,U([310,560],[306,700],[250,702])],[6,U([460,555],[470,690],[530,694])],[0,I(320,370,12,16,0,6.3,10)],[0,I(446,362,16,20,0,6.3,10)],[1,I(384,440,60,40,.3,2.9)],[6,U([205,420],[110,350])],[6,U([565,410],[670,470])]],[[5,Y(384,370,95,190)],[0,U([384,70],[270,230],[272,560],[500,556],[498,226],[390,72])],[1,I(384,300,48,48,0,6.5)],[1,U([272,440],[160,580],[274,560])],[1,U([500,440],[612,570],[498,556])],[2,U([320,575],[310,700])],[2,U([455,575],[462,690])],[0,I(366,296,8,8,0,6.3,8)],[0,I(404,292,8,8,0,6.3,8)]]];u.addEventListener("click",()=>{m=Z[A++%Z.length].map(([H,j])=>({c:H,p:j.map(ft=>[...ft])})),l.textContent="",P()});function z(){E?.dispose(),E=null,a.classList.remove("up");let H=new Image;H.onload=()=>{if(w<0)return;r.fillStyle="#b9e2ec",r.fillRect(0,0,He,He);let j=Math.min(He*.86/H.width,He*.86/H.height);r.drawImage(H,(He-H.width*j)/2,He-H.height*j-30,H.width*j,H.height*j)},H.src=b.url}let tt=(H,j)=>({x0:6,x1:j.width-6,y0:H.top-j.top-14,y1:H.bottom-j.top+12});function $(){let H=n("#rise");M.size(H.clientWidth,H.clientHeight)}function nt(){w=-1,E?.dispose(),E=null,a.classList.remove("up"),c.textContent="立たせる",l.textContent="",R()}return p.addEventListener("click",()=>{m=[],b=null,nt(),P(),l.textContent="申し込みの欄の絵も、消しました。",t()}),c.addEventListener("click",()=>{if(w>=0){m=[],nt(),P(),l.textContent="次の子が立つまで、前の子が申し込みの欄にいます。";return}if(!m.length){l.textContent="先に、なにかかいてください。丸ひとつでも立ちます。";return}let H=document.createElement("canvas");H.width=He,H.height=He,H.getContext("2d").drawImage(s,0,0);let j=new Zi(H);if(!j.shape){l.textContent="もう少しだけ、大きくかいてみてください。";return}let ft=_i(j);if(b=ft,c.textContent="もう1枚かく",l.textContent="立ちました。申し込みの欄まで、この子がついていきます。",w=0,e())M=null;else try{M||(M=new Ki(n("#rise")))}catch{M=null}if(M){$(),M.elev=90,M.aim();let F=s.getBoundingClientRect(),at=n("#rise").getBoundingClientRect(),ot=j.shape,Mt=F.width/4;E=M.add(j,{x:F.left-at.left+F.width/2,y:F.top-at.top+F.height/2-ot.footY*Mt,size:F.width,front:!0,spin:!1,range:F.width*.12}),Kh(M,E,tt(F,at)),M.elev=90,M.aim(),E.play=!0,M.frame(0,!1),a.classList.add("up")}else z();R(),a.scrollIntoView({block:"center"}),i(j,ft)}),n("#rise").parentElement.addEventListener("click",()=>E?.hop()),addEventListener("resize",()=>{if(!M||!E)return;let H=E.d;E.dispose(),$();let j=s.getBoundingClientRect(),ft=n("#rise").getBoundingClientRect(),F=j.width/4;E=M.add(H,{x:j.left-ft.left+j.width/2,y:j.top-ft.top+j.height/2-H.shape.footY*F,size:j.width,range:j.width*.12,front:!0,spin:!1}),Kh(M,E,tt(j,ft)),E.stand(),M.elev=32,M.aim()}),P(),{slow(){E&&z()},frame(H,j,ft){if(!E||!M)return;let F=a.getBoundingClientRect();F.bottom<-100||F.top>innerHeight+200||(j?(E.stand(),M.elev=32,M.aim()):w<4&&(w+=H,M.elev=Qh(w),M.aim()),M.frame(H,j),M.pace(ft),M.tooSlow&&z())}}}var tu=[{name:"ぺたんこ",age:"年少・年中",text:"おうちの人と2人で作ります。切って、貼って、はじめて立つところまで。",time:"60分",cap:"親子6組",days:["水曜 15:30","土曜 10:00"],make:"紙の生き物・紙粘土の小さな動物",month:5500},{name:"ぷくっ",age:"年長〜小2",text:"ひとりで切って、詰めて、ふくらませます。立たない日は、立つまでいっしょに考えます。",time:"75分",cap:"8人",days:["火曜 15:30","木曜 15:30","土曜 13:00"],make:"紙の生き物・紙粘土の動物",month:6600},{name:"すたすた",age:"小3〜小6",text:"針金で骨を作り、歩く途中の形に挑みます。2回かけて、ひとつを仕上げる月もあります。",time:"90分",cap:"8人",days:["水曜 16:45","土曜 15:00"],make:"骨のある紙の作品・大きめの粘土作品",month:7700}],Vs=[["年少",0,96],["年中",0,112],["年長",1,128],["小1",1,143],["小2",1,158],["小3",2,173],["小4",2,188],["小5",2,204],["小6",2,220]],eu=5500,Ll=880,Gs=i=>`${i.toLocaleString("ja-JP")}円`;function nu(){let i=(E,w=document)=>w.querySelector(E),t=(E,w)=>{i(E).textContent=w},e=i(".tall"),n=i("#f-grade"),s=i("form"),r=i(".check"),a=i(".done"),o=document.createElement("img");o.alt="",e.after(o),e.append(o);let l=3,c="";Vs.forEach(([E,,w],A)=>{let b=document.createElement("button");b.type="button",b.setAttribute("role","radio"),b.setAttribute("aria-label",E),b.style.setProperty("--h",w),b.innerHTML=`<span aria-hidden="true">${E}</span>`,b.addEventListener("click",()=>_(A)),b.addEventListener("keydown",y=>{let P={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[y.key];P&&(y.preventDefault(),_((l+P+9)%9),e.children[l].focus())}),e.insertBefore(b,o);let d=document.createElement("option");d.value=String(A),d.textContent=E,n.append(d)}),n.addEventListener("change",()=>_(+n.value));function h(E){let w=i(".days");E.days.includes(c)||(c=""),w.textContent="",E.days.forEach(A=>{let b=document.createElement("label"),d=document.createElement("input");d.type="radio",d.name="day",d.value=A,d.checked=A===c,d.setAttribute("aria-describedby","e-day"),d.addEventListener("change",()=>{c=A,t("#e-day","")}),b.append(d,`${A}から`),w.append(b)})}let p="",u=()=>[l,c,i("#f-name").value.trim(),i("#f-mail").value.trim(),i("#f-memo").value.trim()].join(`
`);function g(){r.hidden=!0,s.hidden=!1,p="",t(".f-note",c?"学年が変わりました。もう一度「内容を確かめる」を押してください。":"学年が変わりました。体験の曜日をえらび直してください。")}function _(E){let w=E!==l;l=E;let[,A,b]=Vs[E],d=tu[A];[...e.querySelectorAll("button")].forEach((y,P)=>{y.setAttribute("aria-checked",String(P===E)),y.tabIndex=P===E?0:-1}),o.style.left=`clamp(-12px, calc(${(E+.5)/9*100}% - 42px), calc(100% - 72px))`,o.style.bottom=`${b-5}px`,t(".c-age",`${Vs[E][0]}さんは`),document.querySelectorAll(".c-name > span").forEach((y,P)=>{y.hidden=P!==A}),t(".c-text",d.text),t(".c-time",d.time),t(".c-cap",d.cap),t(".c-days",d.days.map(y=>y.replace(" "," ")).join("、 ")),t(".c-make",d.make),t(".p-name",d.name),t(".p-month",Gs(d.month)),t(".p-mat",Gs(Ll)),t(".p-join",Gs(eu)),t(".p-first",Gs(d.month+Ll+eu)),t(".p-next",Gs(d.month+Ll)),document.querySelectorAll("tr[data-c]").forEach(y=>y.classList.toggle("on",+y.dataset.c===A)),n.value=String(E),t(".f-course",`${d.name}コースの体験になります（${d.time}）。`),h(d),w&&!r.hidden?g():w&&t(".f-note","")}_(3);let S=E=>{[s,r,a].forEach(w=>{w.hidden=w!==E}),E.scrollIntoView({block:"start"}),E.focus?.({preventScroll:!0})},m=(E,w)=>{t(`#e-${E}`,w);let A=i(`#f-${E}`);return A&&(A.setAttribute("aria-invalid",String(!!w)),A.setAttribute("aria-describedby",`e-${E}`)),!!w},f=i("#f-name"),M=i("#f-mail");return f.addEventListener("input",()=>m("name","")),M.addEventListener("input",()=>m("mail","")),s.addEventListener("submit",E=>{E.preventDefault();let w=m("name",f.value.trim()?"":"呼び名を入れてください。"),A=m("day",c?"":"曜日を1つえらんでください。"),b=m("mail",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(M.value.trim())?"":"メールアドレスの形を確かめてください。");if(w)return f.focus();if(A)return i(".days input").focus();if(b)return M.focus();let d=i("dl",r);d.textContent="";let y=tu[Vs[l][1]];[["呼び名",f.value.trim()],["学年",Vs[l][0]],["体験",`${y.name}コース（${y.time}）`],["曜日",`${c}から`],["料金","2,000円（税込・材料費込み）"],["メール",M.value.trim()],["伝えたいこと",i("#f-memo").value.trim()||"なし"]].forEach(([P,R])=>{let N=document.createElement("div"),k=document.createElement("dt"),I=document.createElement("dd");k.textContent=P,I.textContent=R,N.append(k,I),d.append(N)}),p=u(),t(".f-note",""),S(r)}),i("#back").addEventListener("click",()=>{S(s),f.focus({preventScroll:!0})}),i("#send").addEventListener("click",()=>{if(p!==u()){g(),S(s);return}t(".done h3",`${f.value.trim()}を、待っています。`),S(a)}),i("#retry").addEventListener("click",()=>{s.reset(),c="",_(l),S(s)}),{setPet(E){let w=E?.url;document.querySelectorAll(".t-img").forEach(A=>{A.hidden=!w,w&&(A.src=w)}),o.classList.toggle("none",!w),w&&(o.src=w)}}}var Dl="data:image/webp;base64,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";var Nl="data:image/webp;base64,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";var Ul="data:image/webp;base64,UklGRkYKAQBXRUJQVlA4IDoKAQDwIwOdASrQAtACPpVCmkklo6KhLNopqLASiWJu+ngUO3D8A/qKztQ36osetZ8n/wlDVeN8o73BtAP7NwpsMB3gOct9J38Z+zPmI/OP9Z6hP141NdtXd9hvHvZX0VOWe/r7T+I/zn/79rPSz3L5f3snf3/7nq//q/qLf0j/KetL0yeZXzjPTf/iPUK/qX/n9cn1efQ085P1cP8F/8fTL9QD//+3V0W/Wv/befvxS/W/l55v/kX1D+f/v3+k/7P+A+Pj8S+ofGx6P/h/t36l/y/8Ofw/8P7SP7D9sPIH57/6v+j9gv8n/qP/B/xPrCfh/tn35u4/7v9sfYI90fvHgAfU3rf+lf6X/z/534Af5r/af/T6u/83w+/wn/M/dD4Af6d/q/VW/zv/5/x/Pp9e+wN/R/8p+1HbH9JE69Mvuv1+v1+v1cOAnc8qg8rsenC4X/vgreX3X04W81fPk4anXkGuXgkEgkEgkEgkEgkEgkEgkEgjJsDMkaVoTqIRpaV7y244XKqG5Zoa1Uczy0zdBxzuZdduIYdcIDEPWdmYo3j1K7RpkrnCbNkrXdntdQ+hU4lPD+fz+fz+fz+fz+fz+fz+dnyxHo1HNWSgnvVBRMSh0LZy+Lhcp68iB6SGlv0P6Bp8OQx6jElmr8x1xfJp8SjjGbzaxI5z0WysbbbCobE9cqDMw0YyhfkgO4OIARVrFbcOgzsuKyGeBBrdbrdbrdbrdbrdbrFFL0L1olvl/b9FweqtcIET+/UKiUbZlF05NamZfyT8MRfpnl8QmoCxSTFmyyksmXSU8y/iehKjFUqQwVT4513myAPtTWGY15Ozllner4ZwNhJzjWPONZ+OzRSK3pMASiJx6/UV1mcI+hpM6HU8NEolEolEolEolEolDMaHOLG2cUjCKhVR1FntfpQpxXYHK1xgJzMqk+JiyQjNvHNESr///vwBGnzRMTPvsIYU0fyDbEQo2OSaC9H4O9ndY2oTMgGPlAf9S8oYp3bXstscukhfSYHrVsc4uRnVqW0ECxwAvw9JIyY+pY7wvY5RCocq5SKevtmZXRNm7eGMp6hspu4KNBSxFQZc9/XzKtgtm4UZvRK3fG2M/n8/n8/n8/nbj0u6ifCiG2e9+fntcSM1flgw+WQM/FhFNa4u75ATWK9d8lvGmVfVD7ZYtk3hEHblNWZYn4up8vAHnWxc9DLmcaIcjTh+CV+hKOI41QFpdp4med7L+TyyKKFWTbMdCR9P1fwhTJSj6UsVXN9Z8hZ8BDA/mdF9zvaxLdkCxPnNqt0+A97rR5EKvoAL7TUAT1cg7uNGb2+QnE1ut1ut1ut1ut1h5ydjIKjcRAwyMwecv16g8pfDOmxEDnSDfKvmo1ztbu7HWF/IUmkfvCZT40X1diDf1Suf6RBOuzT5l/wV05sM5MW62khonZN9ziFRBCgiQgV7KIAOp5lF+sNxjTyA0Pe1R9jgt3PzlK0d8Pcq0qSwM9TFDPIvwHNzy4EEiBqLSSRYwR1Op1Op1Op1Op1OTEQOVJ8XbmVvekF+mwfDFVGSGHRLHykjvrJw3PQkz+1lTs0K4rBbUeM1/7JUncGObq50zbRY7Q7CLoWiMCZt44Nv8XYGnsQM9+TBB8a+jaY/ElnTuNxFgtlVhoeD5gEehgSGxLRBFTNNUSUDA71WYQfd8uo/rcmUMR9zr1p93zsW5e9zIZMisVisVisVisTtYA/ZNCuXHyHEsz+1r8xNyEg+feW+8wrFqdXrm7kT5JI7f6fdVP5H7alMLBXvg0p5QkNBMJRTTKYaJP+Y5X76c5/Gn0z3CU73efJws0OVulnbgfwbGzurbU9RyMw2qxhEMMUTh+X/ZYh+tOnzd/nGCp3audbwX/TWtirNAhxXs9dxlMBzAULg0IaAopJgyz85BwAEBXCqFgZnQLgm+6/X6/X6/X6xRxQ+ckaQeqpNmIe16JoJjsHWjScVBD7OQoMqQ4Y6i57JTtMbnZV4ISrtnVzE+m2P1mjpLmGmlE/fJygBepfHdYBavCRIyrvq3Q3x3g+i4m8U9cTa3DgWMxH6aftqCGBUrWrYT4oj5KxvfBz8nWREDUyECvpmLrKiYIc6t2aMilvA7QGD3rVRywYmXEymM8FARvheG0/z+fz+fz+fzt/M1DG9kWdh2FYgcCNvLieyxhfW/yY9ADAsHWGZIsk2fZZPp9V+U357TBxZ539f3ZATsY48LHsDANYejwQxSc8507JT42jqaaogz0iDOof7oz5ZFskTqGg/LibBHhdbkS8142O+1wtT0a3CBP/FblBfGG9IaAVa19Kh3vDaY9uiokyQmAbgjTOM979oUtd70BBrdbrdbrdbiZZUsN45GG/luZJe9CN8fgDkWwJ75kIA6vj0k3pO/6zcnSWcQK4wwPoJzoz5aNNWyPUyhKLXe4sUpF07MnpuIG0o/+CLXfp8utBP6PL+VgC4RRAAv9MWvzjWmBG9Pvfwzyrz9ytqg6ApD7r29OeEbALls6/p2Ojo8Up7DalZoPBhAhR8W8h1V6Ow+iUSiUSiUSiUSOZ5VBrPLnwlu/sARQddP3ZQXp4zuGseNiLiakFqbLkI31UyU/gFm/j3LYl0KXkG/zJWydVxCrChsNtKD8SMTcgMBG1bvf++VSITtALZturIDI+64B+mbCJK0rtfm/FbEqeMJyZQaXwvkZWo0H+QfbOmZtvShP7bU4AYRC9+x6mcyuKG1QML3yMR8nU5F0ySpAY2/pevl6ADh/P5/Ox22tP9vigpXFcHrqdf29i7BEY38pfynNQlmzXBlUsC0I2x7qmaMqzfEr6obdM3R+PPTAuqMaAWjr9CzfonO7jDvT6dfe/3hYSRqFZJaxSqldKjC21loQUtoB+fLp0G7it8OAQNQjfBTXce04LWYioAVMfY1BMNZ7nPMmLOPAszOgFJmvCkqcG15z26i72EVk3E6i6mIV8WGLmK5oBsgUkcVSrUUSiUSTk0lrpO3ybTzmzfVKID68k6p/KTV9ztTJfvaDTDgAapi+Fkt+/HckdEAE0EHndSTCqmxSPmLTgB3wMvZYEhaRsaHxSO1dMo56tuOADRi0XLScAijAgISIm9ubnqGGNakVK0FLbdaNKs4R7ZTtPb6gtbxUc+z0WWNd6AWiOQQ+eVY71Wc6iHaeOLCcAS2bllWSN+S77BXw9+N25VfVag0B5cxFPpQQIjxwT7DSFl9rFbrwTfva0Ah74SN7VGwf20ATg0gMUz3IrE7PuMoiGWgVnsfzZWP8+2YMEJMdXYZSBD1q9dXw8nS45DMHuOhXM25cROaKbuRMiu9SCftQrrLCRLPsnNOayiDU43XGswQjJPjyciqBcBA++sSq0uFsei/ZXhh5WBrWYPww2kqtJoZyYvua4Vfyqfjf5cAX0n3FbVbPpvA3tATaGH6aix+Y0n4bXDHZqp1bUdz5PT2ruqq8SvjHU0Dd4gtkAJwEgqWIQJqGbZP9+j8JWMKYGfXiWJKvakWmkwXIJNnfkSvjTOfR+XHeLqjTvjTskzVB4xIT0U15SAcYJumiDK5h4q3p1oqcY7D1K7hTuWh1VQa/QySom8audKWGmH6TMTGKOOsogDoQpGR37T3kE4KrrTSuMJzY6PTnFdQYVloN0tz4Ib3dL+dgLJOrIpw2iHNZYxwnH5pH1e6Ek/z865ZoWcEwFJUaxq4l3zJR0z/6EZyVMcJhzFtGk4i3V3n4D6JKm62aLFjlUfKkCcrweFDVXcQpdgjjblsB0b6uYBMpo/DQfUylatQaV1GKCjeSttsW43uM6x5JBLrWgpN0I8MoJot2M9HqstaSB6VIjyupN8fnma8F7wivN9oO1zpasV6gGz9dzYpuVj6gn+W/1oPJqrxepxqUpXOyW+IdY8U9AqgRFhZri2YY2/IcF9HB7LsarltrXU/NVmhvL1kJuDyaAe28cyeC+6r83/LwgpskcPK1sAw29jSXgw6NdAnj9rE3vLkCTH/6fiI38ywwgHC/Zmj2Ye6eRG4803mL5eVbHXSbuVLuBoPNyaRP0YXMh3jj79Khs2kOmEGyaLOJ2OQ7b0q6ehkDVUd9lBuMwfPbxU5w/q4kk8RGVJNpG5CyycXH9gG4ppNM3iXrh7xES3wdjJWKUz1QqQZ59PWdXvieL/X3/lsH4a134NBylY7F3k75cmm9OwKCJ6VSDTUTlcN2ejTyUd55ygF/Z253qbX97WiaU6PO3n+ceGdMy8f6hG07L0sCGm6AUEKNHu0Ek7BhKvrp5BQR0ib/poR7XLkwOUxIUAwfmq4p/SxtwJQbNqhfqcIuToEyz4GuYd8cHjtvIqyRX0JZTvEinl27WVeOjUzgggbkMDBLNM4f+n7kwiHg12vt7vHbTOyY0PB8m1wq7ZrXpyV9cXYdkWf7Y9LSog5USFID6UV3PSIViNb3I+rWC7RCnL+jaRDSuYEFxavl0y3z3B9Yb0d5Ws3hcbekrFsrkPWGTd+Ktfoz/F64h5r6CO7UmXoATov4lZwYG+5AWM4IiFttUoGVIzbnSvIZmqGeynHM3UfKeFIm4G4INEe13O/gH6UrkqSODRr+iLgdUIlI5yqVTxLJ3UV46kstjiqOdx1JMvayzUHIrM8TX3055/aP1US3FQdN1Z3UfXaPn7scHulcoaLFTaK3UIc9qMr49teqfDZGyz1cEJjiCMWlKF8gl1cZtU0bbtVdWIfQ/DxqhUsXThPW03HKWgEWnlMkj7gXJ7Rsesbhpmo7abjFzExLX0UAjDCObT6YY9ofybal18Y2e3HsYc/oUnNYAxpI7L7zRzhPUVz4/x+1dhfY/7WTrpu6tlhfvcXWxf4ies8v837Sxuc/OkT3F37DW6RzmL/P53CEmAAmtvuV7Z44/0pCoCp1c8XX14S1h9r4W8m5b6rQ564mrF69uQFiM7Op7aKJnhmsuwPj0Kl5mrd8h3zoC3+u0H9i5ldDFmNoJIHsOWloDq3JLoH/CdwrUnwg3A178/g+nBPvfawHsXIPSXkZvJ0XOs0IxQ2m9PPDIxuyHU39NLfUHylSrzgooyPYSRZ1HDe+egiIzjTEvo29/3XHXYycpCb7qg3CR2rOuQ4NUTGQNaqrGRIismIlHrc7I6/iW9wLBPRdao2pKhCC9Qu+jS02m0vL07SqTQqDJIB99kvI+NmpuQxy/m99ZcsfmBSlqyBvtJg6xy0ISJZsTsYQv/esiSl9o6m2cInplZaU1S5kV2NeTYSFd0alCl4eHkUBKLmHRoH/7xtGV+y9iXOAXK4fs2+HtXrlq5/DtgKlMwFMjkjtlRKcWLgzXREMBTsAe+uhxCBxihj8APZk44seG2ijlzecBZIea/K5f96JRKJRKJRKGsr0igbxxDmJDAKaX1iLmabu6+SGYbtftq1/YJt8h549vgQDNgqPstH70cU8M6Sd2YlmZYxs86AVLowjRNjAQ0siT+rIsuqdZd9qvTN7/wuz2WJ9cSTWMeXa6vQJquwOra312Bp+AT32Eo/nf8Hy6X7qPV4szZBBn9SHnh0lWj6yCQSCQSCQSCRq9hsM1iOpj32pj3Unt2Vtf0bxh5cEkzNSjqg09n/TTRjxFc/p3DmpNq2g0CgGSbBbeuIjM/PL7QbUCIaIaD1aEurKV/RU61Q572a1i9QuWGTTOlaz3BmBVcawI2v0m3QxrL94rJsdCJxpcnxbRoEGEdBuksuQkiw/n8/n8/n8/n8/n9BBHFgVPnOzFtWLxHsblVdub2lY0Shr2ciA7V4iO+nz4waQ6Kx8uRCDXxrJXRu4EbK5yr3p5OWm4bMQw4KjQJTIbG/kpeW2xHZaPtgMEalIbfDIekvj7G/Aj76c/Cjs310070hhW48ryQSCQSCQSCQSCQSCQSEdfjWZGfJDj3cQ0C+6/aqfI9/2fQl/BmwyWLbt19LWkHNHnSY4z+xa95CHDtn/Lq6+Vop4IkHEMIr/+bZJxwaeZ3SdY9pk6WP+Gm9zabLc4go6yVF+ZkmoKfBYoebUBTkljsdjsdjsdoTh/P5/P5/OzqR28dGFAyCa+nYU3rcwthtAAbr+dJm5439iS8ERzty6gUheR+5toObjnRARtUFbAV5AzKbKGXJiUOCm72yEOOiqCuZFimX2IfrSofM0y+6/X6/X6/X6/X6/X6tTHEimqXBpOnOVcFBBY6OszFNF/OhtsgAlXTMXvnVaxjJVBb7VRTrQ6HezycgAx5wwqW+LdoNmebrHaXXEeV0sMmRWKxWKxWKxWKxWKu1WAVj1qs7Ja+894Rd3LseOPTSXSS0vy3Jl9oN1C08nJgTE276Avs5imzyu6ozW8PiQvWufPV2I9wWWyDlnnBkyKxWKxWKxWKxWKxWKs07/qivIfC3eb+fbw+lUDllJUVJCAApsU67hOkEeyClgpo8+2L2GHH5CW+D5efXGwk9+rFQ93k5OmRF1+v1+v1+v1+v1+v1+vsDnvZUpMXLy65Oyef4wqd3zkd1H3HdAWVQDQMmQALuzqx3dWShFVax0ED5ay8mKnxZRcttErVa31NqufMk1R/l1pQ9uSdTqdTqdTqdTqdTqdTqMbWh9V1boqXYv86GWLrhYLta0ZeusnfnwKK+1P3IqyvdX3bAgjg0d4C8hrPH+fufS8WgG/iRU8zmczmczmczmczmczmcMifZSjktVaVYoABHSNutfHdm6d6xFL9fqTJ7B1IlzXfiFy2cOUidEt2gUVBwxeP6TCVNptNptNptNptNptNptLvf/Fmtw8GNs58dQxx1rMVnrRQz/foseL6USOsdBjdcCJH8/m/+g7SbmVHRsY34nU8odEEHRdlO+dmW6Zfdfr9fr9fr9fr9fq3llfD4masuaNvWezeCNNJTYMB7JQ+rt7UrE95hNa1ut1ezLf2GoyBpsgNtnXGZl54ypH1pq5WczTL7r9fr9fr9fr9fr6TABB5Fq1AWhWEKB5QSRIP+eBXVUT/UX6N8BntZXtkDW63Bpjnb+sdcxxLctZ8UmQh5yVTYEwugcHFEolEolEolEolEoc8afzrm+t1vrN8pgqAcu6d7r89O4fSZIcE97RrA5QO/hG3WfCeP363k6nNQ1bAKYWpfOZMMyZ1P8/r5WvebZ/0qw9ulSBgM30g6U4oC2UQezMETT0USiUSiUSiUShmS6XOfnB8PrJuDK69OmvpIt3/07+SiAtOTD3fgj8J9O8gZSH+I0S7pmIKHAqPQo4K2QP+XznscbxapaACT9BCUFI7neH7YwKv+gly6fCvArZU+JLRLyigEeVoraxjnbTZ1o+RvZiAyOA8APV/Wd4+8NrHxnx2YVQZ/ke2gBzOdjUzY3oaBT3csux0tNptNptNpsexUWwcweGpTNsofK8gB/dtlAIck6f+7BNvRw5oyBu04Uvc5MD6xEiMp/tdFi4rdPbiX2+9VvSA6iUTHwWbg6tz/bhDEbx40sZPTilsy/+O13tpX4f9jlSvTZuDsfMwlUUnOAG3mbB5puKrWphJ3CFzcp4RYdG01ASm0o/Q3/lYZyy+sEsRJ98EqMZExm2YA7IzGUdtt162bjAevoWNy3fP6wm8cHrpt32o3uRWKxWKvYbFPr5ygy0Rmvap/eKvlw2fwwvYavUgiIenrIjbqDYjNLmjF2Q/au4eK83n/r6DwDzgrD/TpW2nQyIKJsLUzUHhvm7tuWrMyvMgICoAsGbLCiaUAfMavRkOERILnzDcBih52iKGo1KofDn1EZwuaexEmUoMm5s0UkIApY5nv8C2cmzy+/HfdEzbHudIw9LkBE4moFeWEu1ZVDQcbJQ6EO4NbbTnlaWzpKbHY7HY7F8i7KXfqn0vgV+hHlZsUctRwBeyNLyI75U/AD9+r/rQkd5qutpAhPeYIYdVwjc02lfEbuK56ivaAfavL1FsSRt9UB/VtFyS84cjY8hKypLHPSQvnRNdG0ypk7giwY9T2YtSnkv3/KJYyY/APTc5sTfcwEYgLy01SQsLK22TP6Fx0l7zESOA1br+hFrlO2YZYWWndUs80eljaRGEiGSyHFHTy9AngRiMrOAZpl91+vpmyk9hUwLKRZXnclMUg/s3ytIAUU1nhYPHFNkRgdpZSjpgyK5DBQIl/w/+pgK9HGPW03NzajaWihiLtdXoY7BC4lqFnFyCZ4UkFZ4Vu99EdJfG6XdifbiSWLcUPezZDYNpYJsziWkJM95CnRTwGzoXo5mGuWmrPy1xj98ayYVngpGF2ZF4f+uOQM7FYO6/Pt6waO3Rdh24L4+vtsUgRW8luzuP1Op1Op1OogcmCdhAaySEW0Hotd/F22RlUxNwmKlKKa+47aDBENnoUPTe9w0HxnLHx66R+HcERsQRy9Llol1940IIE2dmjArXRm4a3qXzXbihplaWwWIQtvT0TN1ez59rrg6Z992V0GhoPvidIleIbNbC28B836uyslzMvqwg7p1TycwBPTs3Gdp9VJ1BtC1WC4diInFJ1s5slE8eOzhWrwNSizWf/vKhmUTspbyQSCQSCQRm9r5OdUffHSePUmcf53XL/PvdYmeA8TtVS1TXxhigseA7NH+OZdXbJEa0V/vrdzIeJRr5usvXw06WbG4WVn096a4UYuOse6/UCu3mCNFhkyKsAAD++9mALnCZ5nVyWyjaqR5rK66395Xpyro/z78Z6/TwEOcC78C01U+5UTAcGdbaTjt4IYKt1WuSGmfDLdZ1JDM43PKi5iT2r6/oucGCA99lqhq6R4Tv97Hhdy0e48+Prd5s3/nzE4iiVUECd3CUx2ip3rwdegNG2Z7vFLztBWk8wK4hegg2H3UGED/CHbLelouyhYOiBFNN9NKpsV/SU6Ga1WJC/GyKofCHHnh/3LAABw2wwIkNxUVLmC7r+eCZ6x2eObFN97Pqts1J92DXr82tjTC9KfOHF2HYhl51x2bgsUP6vNxpS4uw/u+K7WRjt3uOx0nUxiPAdc/EoyjXmSDPVaEeGeo8zCb9wPewfRP1J8YQNc41u9ADCIiLQemwQs8nkN3I8qY1osYLjRwLbH9FctxXkY5idzn2Yp9TnabgOF37TJIk/qsya2sBprdl7Pr7pv4PQGJhZsvtHttS4xoguATN1uW/5/jTmb6jJpvc0jiofEq2hbov6jytKd6/itsw0E9LnCy6Kidy4/ruFfLSDLsnu4W/jwQUDIXXyF7dVx0On2UqsTchCFjk2PhYRMHFNBuaIAvWcCqAAWJGhMMwEMdjEG4Xzr4Yof7Vg1AP5SZL9QgLgr5mDVrWki+rGL42N6LADu6V98byTB7OE7TC4kyAA7tLpJQYMbeKHCqaDmNPbFcbcjMHMwcFTzcjYEnWRYnp8nXIjV37YmShoUiFIWy0j941/JmJ/ak/tQfOn66zBN2bZmcu3ycBAP7677Tbi9oEU3E/jm6MWbPQBO0IeWXStDvE23gmda1h174UCerif0YNrYRWwbkxbIYMrPMMQhZom/GB9EcTBmaNzqyOwADJQH3NUYR/HBrXkpLhteWTMGd+4PZioOSaYTqqjWtJP3Z2t8ReuRah9SgDpKMRllxgcab8r409qICygz1oytMTgPt1CJF9dP1K+XgbT9pr/hj5v5xFEF+ticFJ6caapj5jn3Z/PlmEHzZmi20x/2lcsRpQVp00ziF3M8VHJG+Wt01eB/2Up1DoPAGZzY1UqO2xRgTNBckCmo5O7x4Pw8aCvyrCFFOa5kn6lbUDsVAhh6r1BuNTyfRNuIOkd8xaEd5NxwAhMALMJOvZirOz8BotBeRWjlxxx3sVbzDFWeAVIAQ0Dw+S7ayPfQnD84IwV3MEjB3xEJnZoIZWIixm8OoG74gJc2SbAHRLwEPC5SABPHFzuCoWVlluKcVLzLLiMXOzcEpBBUvlXJaQtHxopaL+uFaJulsM14DWOoBt4Kz5jpC8quCdRU9vJ0Unnq+9OCJsVoAfxUccj0r8eh4l+WA25jORER91owVnWU70d9jRvzwmfd+La634Z8xURgIUPd4Zu/pe3orWao4zRG3lr4WVLt8sFELsl+AWaXf/s3E08cMviKB48fJVIqOljR8ldisqd/U1C8VWecy+3DQnWj8L2qGps0D7UYetjPUDUWdQD7EuDVI1ebRm2AuEyjbu2cMs+MnFe1kJSUoKQNMTtcsQCRLRnCefUYKUm7y4uYuhDtCfYBaoCv2dEPbg/FjZscdd3tK55FguUT/3VA5/IUToA9EnLgWkZ7eih188OPaQNmKemq9HOxv/2PaFnQp+60URetegl6E2tPP+YmRlg9LGCycl4t4m0gqM/Db05RPXLSJmSyzNALz4sQGCE0zyj7ec5p3qH2RigRPGQ0j6KMkciX2qvwkdifR+HTwO9n5Jo/0BxPol9lGrE1ETHp8/ldVVzzJfCmDUc0TEA3r6ObRPFHcAHXF/gTzOb/OMmfxAfwKzrviTyGsIUx89gAkOcMMcCa+Of3vvLewawPgzpu0FIdxFbDfBns/2DJOKXyf7uZZ3rEh/U61QyqBS4+SDoz8jau1JA4yQsRub0Y1d/BZT0IPCCcTRbKE7HvBsqDVz4sz/xKYR1JiY0RD4KUPxYuxJFRz7nmKn3B40wuBjZKjvu/LWUbfRr4icRwaNljBPt9JS9aqY9HSEnKD2vbEWCM7cMlFvPMpPQ4H1oWtAZb+LiJrtIN9ZzrJSu6Tr27+X+npxXC5WcanH3ID4QO/pipJTde3BevYNuqLLJj3E21ZCbnX3fw6Hpr8dXGGE0cR4syCwUpwhcTW2/TYxoBT+AWaCX72e/j6RMwb/TSZXe0SDIzLrZY/dlxSWNR/Pm8qzCzxktk5oMZx1dn2DU04asWbiLt0jBQIgRIP8NgnBoA0sjHNykfAjGllRHnHMt0qZT5+pnyjZtWh816xZOVveY8H7f6K7yEjJmG0QE1cwhyfT6DgXjXpzOTYd/S+tA+6dGVe28FWf5mRmJxNnfx7lWtR0iEs3faUNG97CnPsE6Uv7oFDaCWtX8N9Idlgwuffc7Qh0xvwr701YHFJ+ILMrl912qDdmPIXRajdMZIzDpwNTMZQajNL6trGDlx7DwqfTj376JdcA+7Nf0gZQ55ZUIyUjQK6WSDRsMFD0RVYAAX1owtpTf3MzI7RoV9Y4b05FWnz8fDG/s/W7wIwJMXkhx6YaTTbloHzURrZmapfseqm9Je/tlhkr9t+t6J/uHUA5mipVpdZsYmrs6m83wDq1PQEiLhr5GNDSHCYZI/tfWgo3pLzK+wt7IEG2JDFy+SyZ2vO+SnYGYc+U3E/ZgFrTtEom1yddaW3br7P7fIfwcY2wqlelnuf7aoypHuK1FDPvGrZsE7cPdj2us97EOWcVsvE9vusD5xosBQLxdqx0GpnfXdJaOkZ8D8EjhDPKJUnRn+OvUAj3eKTlD6ARl2hpWI10DIq4F4/eFI9gI4OXFTiKiZvhEKprg07BpQkbXicaJM2TSTr0+R+ptsPCqEbgFY9YnK6zhsRC3Yz2VKtPWTR1S0UVllUIDX9F2RnhOWEJgQHDtjzoYxYqIiou8OZx2zONLoyhJW+bEevJCFRVWrWASp0cIVmFT381ugsx+OoAqN98EhZGqTXJFppPbzr2hk3j9cX5aoYND7AAEs0yHwcTrvvn1LDYkOsPJ/sF9ZEefexn0eJ/1x0N8LspwRUs0gbJZ2Mb7f/NXbFEVrvyeahmCmmNpYnkJLPlO/yAW30f/bKVnsIgUR5dj5/FqDr7nwFb+eAmCOFArzCDFOwN1Z/yBmivbitsGEhnLQNxcpbvknif0oJ8DLPFp58rRp0oGpffQPklhkEBfoH002TIhnIhy4PTN+PIlE7B9KB7YEVmywEmgjE9OswmDbvaZL690k+sbQWzNh8Bl9hXvZlghYWE8YCVwWQY+rtk5MR8vbZSvnlQ6BkX+oum1W4w3DmFKGJu3Sb7uO3ne8j4UytATOjXI+8QqHeW0B1YSX+18+NgoyHJ3GepLiCMXHoRGg+qjWLWi2KGcbKv20WIDpmIwbWyAYn6yqa0MteauFkVoQVXDuiOys5enXcGXgRV5w5uLLzTJagE9bIKjJEAlaRs3qjmAoBBob7uS9m2VwmaKZ0DwW6bF82664bAf/oOsI+vx5rAmqk20OpBjz+p4E+OkawabIiy9xlJ3JJYtNXsohOJEK/+iGd2VtBxMXVrHdGFBfrWI/XDhvLCEkEFbiiJfRLvKhzZuZahLMZTtFy8MTSiWAex3nPJvFtn2ZYkKXXQ1xlAi0rCDPr+Bvpa0HsbYlWfVdUa+35QHuVIn9vy/Ge48g5NUixgC2S7hTBZItyL6eW7PYDX6c0YN7l+D8+09MDu4U+tWKwp/QZSsCHg4vP1z7D7/DR7KchEFyz7SBgOfxE2kW28zi48NFP7T3aLCz8BXUooXWRKSM6epqa0mho/K+e6wQCYM9VcQ97XLgzHZjK9RhgyGg7rupzX3uwkyg+2HDazooSXMjtq2wjHZ/qhInWqaZp05X/3o3pCv0rE0Q1b68THVufqDswfEJXewubZo+0J0KxwkvBC+EatL1SmtnyyXPNIfYlMD0jnEC/qigXw0aecHO5kWi1VLWjdvwECagsthoGOgxoeFAJS/VDOopzq+vBev0YtQVtJZ8UshE7NDqdIH9E/9dKv4d0T3ndSI3+8lHu8eU4r6nmizNDHATfZG3NccDI6XarRpPlx9AnqcG9nvRkNmVduAyouAB0WvxfBNQEj+8N/JGJccPQhI7HeWu2imNxh059cyNhVuiYJMLezMAWHICCDGMjKdOb+i+BEVpJqzQD6winr/CfZuSLwDBTBtL7sDDF93qJAQ5WtuJPiwmh7p+0tcdOBZ9CsgUizwNVOgjsZOb/9sUqObvz/2dRjJ868s0lnnyWOjEfcvlsbN/JM9VjO08DUQnAx7wGJF7E7ojI9WECs0fpY5jLtB+7qgI7FcYVfUwTu4qEP1Woydhb4oKxfJAvxpNU8qTq3YZ+eAscmQ+9laqBHXDDKp/cuzp+GG4cIQQOlrEJNHEg0UBDRJS032MtVu67yhZsvHIz3WDqmPqoaUV5Z/9ocFJHcq41e0bwI7SrW2z2j9Jq2qoz5UXuypA1wq6NI2uYTELeF4++/ixKJFKJG71QTHkQlJaaSbay1vLvksVx7ZhGwivyQ4SRPPL/mQRhNc0VlqayEcF6W0y9ftP1a3f2wA+Okkchvl5VEa4WoFs6uCVZsvcOkItxr9lznxSki4sjmICm00+dhjAN5oxF3N/FsBM4lth2HZIkcpMASA5bFGYXvap7Si9YvXFen48VHtG9gtomVYMxHy2Lk+6TsqpMSv9USRWLTc0TfO8SZoP9glbLSyGWSnTccR62ZXH43WRj4rytL85Nyzqt8G5nNwxbtYQDWnjCxpF8SR2OEq1/YYXMFubH2ZqX87+++KO1oZTztjqpU7JJeYN6NAj9Zxc//cUyXNz/CCyFvvfBhQE+TwHKNB5lbVSA8zHo4B33xolA/ThKgxiPXNPinQODMJJQthzUH2B/f1L4TZG5L0goF7XeJebYtK0EB3lCV1r6t0WZQKU8IlmHgz17VPctMrBThojD2xWYReZKPfdVgtI/lvf/rbt8RjP10Semj6V13c08vv/5HwGcWIkAhTBMKop/n9FRR7nDZkJblniYlIN3y7EZTnHPmGd9C2aV7mYzG13AdGyqnSiaaf7RnqWeKR7jARq8pgCg7W8tabsmgIh5fbwHbW9Fo+oHt182K7JJo8jc2eVAMf/uSSB87jLgnJtED+S6q/Jh537rdhSlxz0JeqrBOcvUzghySYqEtsFbMSkSry/sdfDyqDJ8cwz5HuyemtBNvmg75PeLcBvwhWeCC3bz4zdoRWnitpZ6896eYXkElq2PmvyAASrZkNnU4mcLM726M+DJZ1mBb7ofZsgOxZ+f2dH6U9JpUeIoIXaCpatV40kt/PzrDzBBvyBslpJDmcHkSK4TIXxduyN2CUplJTZ+hmYkLo9t5zv+8OUHqbyHjbTwTCr6yxVdLHvqmThHnaEk10bM0z9znX5dOjftOVPuQUC4jkYAe9NZUMah7bZSj8JedW0YAZQAAIIFKVSGmMU0NcP6Z8FsncS2bfyM1mYvZ0REb9H8YP/OzxUwiRPpiuptSqitEeWIldsk1NRxp0NhqUh6iE7wG2P7USNJ05diiUl/V0TeiufO20jxKW8Imj7zWm4n3ilUq+nREV/qrhrU9cYS7OZ29hphNf1tXAftpxG4Aecq3zs1cLKBP8glBaA3UvbfP/blMXxgXfcTetmRdLLXQNV0mb3/EQuq+sBaTkxF3HXOrzwmInFt+2PgYe0Rk7kypBLwkRanp1QY//xBI8zqWeejqSxGGJ2Jh7YdnhbmZishoyTt35re4R24AJxtMPiiGBhfcEXakEha4pbOWWPvcLUKiHa0RthazGDJWXwGdjNg5DMmCsrOM8ILloXLlzxGlQR39lODVWfsU3Sp913CR5ihfxq/rd+IPQt34hJnPDVpFg85g+Y+E9atlxzTTB+xYfTE7E6Slfoa30PBgfXps/7CvSIBKBuDUw6P8VX0rM6yQVvS2eBgsMBDuXzXVHCbvXH0w8iwvoSzh93F347HohWzGpaH2WK+wfkiMk300wDkDmooO4KTNl5K+u6l85lk4yWWhq3BFpnfpW6doWYUWPhEA15VAZAE9ScPzDIL5fMGvRhBUYz502b9tmWxPUbl+wSXzxpzdN6hNHloOGZM4rLU6SKbPLJhs8exZheM/cD1lcdwwn8e10+Pwse2Lrd3QZmYF02jy4+r7ib4vSMAfcZiqgcDQMzbfWYvCmElFJs+5EVfsu724eZQ/gFbR3wJH7HPzi828GJV+EZuh33V9WCQHVHO77OQ9xMh8eg6DapsempnQFUUN+ogDEqRA5N8sDEs9+II904aGPiGvF2sOEg3n5kmC7tIyIlJHP3iOn8aS4CeDjiNwR7W1uBQJRjtVVlNsUQVV8CDE9eGyi+h+CpBsqPt8wXH1J1BoEI9w5DnVGCVuaZRbK9dxjcE6yHqJQ34NL+bdyuJ2o7sFWDH6SbblIa4mIJKzZ0sLivGTea2IfSLaEFvoKznkdX+XDw/WMUsZh0JGUNscHgumyP45icH79/D4+SB5MBuXhY9wC59vWMvRHn+/CBzcur1lMSSMoDs74xw/0i8y0X8IFV/oL8sA+oxBOt+3mvsZTtkJ+MDDHJMBnkWE59h7C687n/Q+vBGlRlK/bhOhD34P1Ejl1wI4XC48+LeZYQ2pVLWueuz0D71s6etkZ6YttjipdGaR0pZ52p1YpgvrUkEkxjPos1a0iK3zhroEAXAD7cVvBNWqutpq7hJOUxA3K+c5UKxDuM2L881gW+ph1VuM7o/YHiC6rbtFfpVx3lhPpRoPiR4uYrCkCrbv0OldgjY1VlWEM5DPXOIqajUN6dDvFWZzLI8nWEP78Yn6VLE9aiZhJ3Z8BfFS76nIzsGMUIC9hsIfWKh/2RoWFrcWcKtf6HwSkOhHzxQS3dSkuCNsiWYcVm/6sKv/j0xwGJI2T4eiR5h5FwasXjC0KB+QorgdAzVKfte4XYMoRpQcmw74TeRhY6/fO+i5GiKJaMsJ8x3OcRgyuNxpYSBNeH0Rc32HZFGhpT0dlAd+JzhutTyRoXohj27EsBdEpjWwfaPziuZMHDnb8ixxmN0xIRrQBBDEoZxGl59Otg7FNe6Ncgy8UZeBC7k6JE3bt/Ziayj5VnC8VnTpiGrxyDSwloivelhyvtA1bm8NDVVk134tJYC/3OK/GX3ZavaTs3X4oUYMC8cahSQYUtaDt3Px+Lihn1JcK1lsbwPa5O1sKsOM5QreTZ9UyXpr4xTGuJL5PWxVnXKLpn7nd4NIdHv4Xqp4CZJf3tJ23JS7bj6vhu87PC34e01f6ZTYBG0oDANiu8TcSK7CB0czbiYDIKnDRC+HAwSJW6wKFGBRn1VtjNgPpIXYKHAdABpkwDa4Qn0N/gJOtxsmWgpnaDfYXT4rXNMtkElc/b9W0nYKcSfZI30U++lW+ORHAGfLrNf18oni01eNbzCVwNTGwa9AQRT6aZrh/hwcqvExEZkUtKy8fWKmIJRfJdGNbP8HmNcRzAP2uthKg2w2V2HAvv71zFg6Lmng5dzGofRxAWk25AhXIs/x5owkOOrYhxnn6dCWk3sDQr6MD4OL3nlLP3VN+bYORf/kH86ok0KSXK3E9L9jcBw0cO1fxUyRN34tyf9g6kt5ahL6rhI5bQQO6RsMN6IAFpvM/pX65MTl+0LeRi8it7rm2X3aV9RJCvwWr3f8u8riXeKcZW0fMpljslWRjsrDqgFc7UaCJSSnhtFqMOMeB/BarS1KU/6VCRgnXWayn63IxxuVyAQtkduiK1Y3s+6hdnaJQx7N9xr17zOry85DavALmUGAXH25bMkwdo8vqtbUdGFDgfXOXL6cY2gkojUe/gvDFMDvBIOidlC4L37HAYoC80lvl0l+HtbduAhHiXcGv2IxfGUutm9ySsXvLV5G33A387kqBdJEAlNhGCk3GgcfigWuMREZAX0ezf4zXB+kPFxBz/nmcnUQQSpbEehsIvuK/on1MmRR5N9ISeTMJULezg1DAF/E4caDAy+m9uqJoB2DmogxGj/RlSllKFyNPGWAxC8LZQuike+LIYH6pTKSMqiOFtRbXsTgLoH+E6fgSKKmhAQSetRbJJYs+rYeRN88vGnyhgMN3aY6ejwv46l+rltXCkA+y9rKbBDQY1HFWwwyXuiX0fn5iXc8IE3SW44bqDgTg7pv59XJafLur1DSNCXx14K71itCcp+0VohbhuIskeqjYFLyIHy8mfqY5FA8YDIHFI+OcNb7Cb0s5id2jqHHo+Y/FSUWDyNo7Kwl+7dpOZWA4Mfyb9UEZJcfWX8nN7HwxkzysNfs+3cPzoiXcwcGQW9xUrQEdqHFFbYzGfwyGhG31m14pxidt/ienWkp5+k8CtDoz+B8gwZzmALpCPvJl1fH5iqQ6Srx4UTQ4+g2Kvo4DyW9Ihc8tUDYECSXxGnW3/QZ9ILT7CAdhFdTVyOUejKX9MA/MJ5TENE+jZ8FQUnEjXlLw8P1ZrTa63c31EWEbHOirUrtlobM/fXOFKyT4L3yqBlfasWkxWZKDsIqyYwE2fdVO8NO5JjV/U41Jfol5Y9MoRqAAAINd4Vv7AX2V8Ox/YvucCJaIZER9/1hGQg4oJetYGELDzOcGBaj2pEXPfBlqC0QuzX5D8VMuUYJ2fEMDhzps/zbrmbJXald+1zEfcjn74IV+Afa8SZgdCXBFqD/BKJu1GbnkGO1NZO/LuvjpTLogcGs/2MNZzeYsN6xIwAUK4EP9JxBx2eooGBwphrC5QmGKxLsv6ZVDzz7kD/muIb9Q6DlnfohMQc944gTfDumGyPdB7ZVvfMgtSoApruZ77wi/KFELEwDx9BRwGJ5R9ykMhgHNaJqNBbJQkZYE8UM1g9lzD7k8Lp8C0S6XBawD0GSYRADpOsTeJ7+mtItPtkgBE1VfRe+rW2UduBPOJDFznfeN52BbBF3c2i+tXFh+MiK7gy8aZr/qyoC1wX1CBZnN/pcz/e26SXRSeJBQTX9gKmFHSQgCVuvKLeDBWSryqj0ORuGfgttZ/JWJsP+eJo99P/UzilSduq84ZdO62FRdvdrjHKqdoYD/huHOZ6WHnNczS3kA+wNEBR937NW8/JRBwbvUYHPXGKSVlab5YrDp3i9zraR30URz2djYLATEciPRXiTlIovdgATOPOMEN+344CsmadQNGW9eiX3J82P1aS8t/PMaUyigXkhrVpnCgrPfW1dYJ7qu2fXhizobpTpiyKKXodRBbf+3du9TEOp96AR6MQnPz2gIur1uivz6hkafqlLkNIuKh62agTIl5e0ZlrG/Zv3QkwVMR4jXdDwv3GDaxCFTmdAa7mVt8ok7N79l8rLuj47EiQIuPb+GEnZL9QfgM9ZLlz4osOS5kaoS/K0Y/AqA8dTMfFIqFOqM+6D/78Bf2KpnU6pXzz54OQ6ICDyFA3957x+nkYP5PH0hRU3b+VUYq0EeZp/stV/oLeJVDwbJkYMiP9CzCSvbTI+ZDZyz0BJczMfGX/zyUlgvG50LVeIRwL6ldCSeu5NsV4tBzDuaxqtQa8xiOqgUDYBYppCPQ2KKDDKVxq5wg9KQE4AOPd/RqUvxvrpZQ+QuBEW9/qi5Nkd3aFIlvjT9wpkyGOmt5hMyQiFlmuIQb0K+vTcbBeYWYmv9a/Dg+HEJ+o/ysbSFYayaVThTpLB7Yt1AVzRAyWn0pH88UVTzOqhQrLEJqauPYO8kmRXeJsyVSTdFax7wemoOxaA6avcyPFJaWOm6k63IeO8v0Guh1w9n7l3jICZaCSKGtQWtKXDJF4E4zZ/Gm1HooWNchKnShn2iCPK2jZLsYrdzbNRtvqkQvMkr57hw/xPhyXpdOSSSq76LnWWBJ73iaNEMV+oxC/zQ7fbZxGpheRu70GkXy5yYVpX6eeeNlNjvLkAgdWG9wU0O7ow2B7pyU8fy6rn8fRQFBFQPdAIKjRUZ273AnlKtheddm+BkwxWrahfJIY8EMyUTSaGYWYc3LQn3rbIajsxHlJKoEirpXEG5iaK4ftQupWnX1b5I4kfeEcqzkB9xhfBBcn11AkhglAP6S8QGcX4hCnxZkK1ZJMH9M4td6Un4fmi1URwTDvGEJagmEgrZMLokHe6P5671kSh7asgFCDLbS/21hfOxXV2r7po9ylsZQAAzLO2ocSzUf6eXLNUKnThXhRZZhyys2w9XipoWbWw8B5znvg6d/6+PTIcHyK0kEsrl/DOK4X8JIjs+5R5Zlx7V2nBV1kPTuNUED/aZDtC5WeXu43j6upRmvU0CgafFP/iEYUHM9WbzvAdmt9DwxTO6iUcdmmpiYxZM/MwniM8XUZLZHQjaVGo5xgnRd5xEiRYT9wIO/tMKIAXwS6OM3CRYdinMj9kkE3uZeD5G4b28lTdP55qZzNaM6ygXCrKPC9kn6URB7e5XGVGJSNzAVkkmx/RP9x4be3NPV6C5YvBQdYFl1LhxbX2P6U5+22Fi+0uTsoUx1KpNC3YzgKDTolc3AAHnPX/ccAa7Vi808gL7ZVEc7aN9I4MXU+6l2K5Fm6aosUbdiEVs0pTdpGaNnsa1uDidcfSff5RmwOLI6sMNCHvk0aitt7jxgL++NA70oHHzB6DothAk6VBNLoDFeoZY7kxFYkB/6EamKn6sePkiNIKyfLFcVyi1BYf5cKvX1kpa35ahFzwGzo8gT1yqzrXEBbsZdWnDG7i8PSqEC9n+PqzjZu9UCTWoUFTCfBQQnkFsI3J5THcS+kuMHJwy8n/4mBzjGk01DJxgdBKMTcDnXuq6xq3wZPu5UkYYo5vGq0LEzOSnGD23Qlv68jt1HJ9E58DyLr1+BcQ+nqIGqUruHilS18plwtiRlu9Dl7DWz0kKSt1JtHrUOkyai+xv6sNTWqNeyhaRXWnP9tt3l/UJFYvYKpKN84Z7z1PMXfTpmRmxj2sLtNmADFp+HfBaJiMg2lULnoYVJ/WBfHW2j0p5rZxx+v7fJwajZo+GmadNTY+sDQn+VYA1NRrDkKQIDv5ATvlwZShrjIqT+hjkVmWCl0UieuS/ArhxsqumqX01jHhYpvaMzsvWBjPv5dKWUgvgv2fh2KUT+aqjTWVYbpnDWuqxRCOJDdyjGQNGE079rMhqI0gF0A40Lr65RanpcPj3CfCF2k82AIIaxQ53J2ukiNgzsYZC9GpAQA2hgyGnJWuQkr0OVBv2wBAl3VVc7ZP4lZHJSPRHRyaww9V+6+SHjTSYE1Qtrj0uZlHBNjucI4mHA/C++b7T2xxgJRZ9ZuxTqnQU2xYV6TNdr9ORN1AWy6P1UCDUS7Lk3ZaTL+oovCRTcRtRTEavapF1qy4+jKIq63k/pdqLR9KaWIHY+HgC/BfeSezAnaeqSB5H+kDyguaVJnHORirzw68n53ykTErSDlMl7Y6WCdwy1xfTFpP+VUl+k3+WRY+GdsrxslJ7B6wXybm8n1HeVrdlr7DqxJmowcmehGUDc8Lq/E14Hpg5K29e5A00XgvGD4SROPQiK+uV2SGbhWuYOeDNrdsxYcniWp6oYXUGVO2aXkxWC09H6POwCPVkqPKClJPPZq6ljjPoVh9sVFzyydXkPJDwNw08QPAg8msV2QOq+1x96PFY612QQuArl9PvJp38GQbRw8K9PXDE9J6daYwso0snpPyTNfkLdmRn4UX6D9ZOFXIRyWygtv7GjuKdJMokdG0bBHxKw4UMIfPAUw9G9vJgTYjbVgTV9uUt82gfBx/ByO0iKMdyuAITV2IWyk1weLTSA3cfgo331yCQB+Cv6WON2GGzY0ccetDCokY9UdxmHwI5w6uaPehn4i0Z1ujG25W5Rg5vZN5GTQ8yOmV/DDbhxTt0VAwg/ZqIJPqJF6NSX0wlvIosClcfU1mtmVaGfGM4ZvUTT3p+hLcjjkl/U8OkwzB4mHfXc62rGzRA94a8yHUQvhWgXFqvYbkr/1tXW6Ozm5/gdyVPEpEMfaqIRKEshV7T0Si5gYS9fcgIFFpQhhW833vbflmPUm9BK484pk0zfgHGAlI4KnHuGegHzSDSWi+7jH0VJ88n4i9cEF5jmSFzi64bO07FG0/MrvkN+CpRW8BXzzq1ciuOUiT+QlBqpuPKa2rwWXCQTjBWf+qmW2EqWtKHUpQeTkRFM87LcA1QUy65wzNUTRwGNFuXFn6TYJKDiJe+CChOE800FwrcCIiVVE1ksAG8bdf4Nv/WQa8HyWxtza/blcAvXCON710AequRS4fjR5ElnMJHzUb9nLwqFzkYEUEuxm/e2l30OPE7bIgACkkVJrF2WGtbTeVJaEPwXlBzIZkBVn/+7KvFY0JMze2rTr8KPsNWHnfX43MrHPJ9/j2H9zcWZbL4Ax8XqvO2UsujF+ron3lVbiNfHztCNdJce4ANhrXms1wBll7VDq1rz0qVqsnP3wAxfNuYbElkhY+LUy22DM+aG7sp6apUYCX8Qp89ivA6U06b8xwHl2sEkkJjIRD74XKIRVDVmoysPC58POtQRPbcSvSh4vwwRay24Bh0EmxJylASmcKhIDUlsd15WvsiPN/W3H7g+QbMcibzDvLB3lWIpHzqdM5LhqjCMzJx776CVJrCw0I/IZplgvL6OX2fz3yVJDfDbGXnJZwE6A8xzVkVBdTJD3jyj3JRqw51eJp0R5Sqxu51fQ9Quv3QWlgM2w/tv0xoPW96UqjlZF2G7x2suR2m/7S20rASAgDuD68/4jEVVQSMEFiO/CnMIszXRKXIFs6dZtNUcFrSnoo+mZ7drITiV1NWR/gAn2HE5DaS5vicT4PX0fMA9Fp8o4EipS/EOM0EjprPzmoDYnd3syq3QVMArPDm7aWNkaUlita/5dVOltfbhjzMyid8AaEpJ9B1wvBc6rCy6I6c6o1SGOmKwaTChBYATynzXm1vhFwN2hTba+3vxaE7C8ZMWVggROXLs8h/wtRRVWy6eaXZPaP+elO/EowJZHknbkAu3cJAKJGhS1QgLIwHwFSNLvb58VqGCbegXcuUqZ79OrB06TzzAz5kxRy2YrVN5H5u5ESh32O5+eaxqA9ObQQ/UEj1aYbn0vt4gBlLe+eB3Q9t415jA5pZJMsbMuG8g+0MSs8+YZn8Qi6tONwhDW4w+LtwIDO1gSk26a/5o0EEd8fay36/H6Q906SHZKq6AVbZnec3ATmeJbVn0OnVxe2ZtggMuWVCnMi9ZSVDjIBFqDJxWSw+lgiEQ3USDQPOQiv6NBJsfAf1WPYXIRcX76eKWCfwZ4r/bYnNhfWasZJvOoYYzw0kgR7ZmDDQO7n9iAtdy+HDlcnjjsnJFA1RNHb2NTdaztd1+y7NDzEbL2A5MAAj3KrU4Yn0ev+FaLkOa0cJrV1tE/gVKA4vBxo4dyynCuk+MstS994i9kMy2XdBTuSswUujkQk7zgLRXpf6dJuGy1NBLenFzmKZHq47dYLKIlylkoED7y0q7BLgyR+8W93jnfNebXeDP4B8AFAU2+zx2nivPgzuhgPhBjfg7yt3z7X6WCX1xY8Y/0h2YytOwfYXHL4iGB9ru2jj5NSUmB5eDyEg1Shqxoly2L3c8b83kDlULwOWVPmiIckjrNkc8By7yHqA4g7hNSrlcmjqYLJLJcj5he86jYUDu83PlbUg+nHJN996JOhTdrNTJTmJOWLEHV7hMfQlPYfcVehexbyvV/CaipNXhXEF+uS3ifFd0TmmLUMfNIhGcC5uxoiroeeEQtqRf7GocUIbLCyvj31H32hblDPp5Nc6H2nf+r+HWJMCGgnJVB8Kt9htI1tSp+UvwdtkS/W84GjRi8JoTPCjWuvkG/o3nMFtr2u6omAciDQIvV4Flck+C3HAoNHN2hHwXHldgeDWxcScbhX6ff/PwnfK6A+s5HPLG1j/pwJ8s5+iH6X+L4eXF+Uet2GOeCCv0QHxPGPUQUa9Ye1JdArtYxxECsxsY1kYj57PA5Dk7rLl40WIP0cht7rfip0sgzvac8u0AlMjLNHL7iHcedWh04E/YUbpYJDYPq/wi+vPBwO/Y9N2TudmguKqbCi8CZIKN4pQT+1P5bxaWqgYH1zf8Dg8py42yJlRqWWc+S15pFUL1UEfEsiqyguIv2J7GSmkE+0Dn6RzTbFS2P+PDcuJBDfpOv7oLhviEJp18vYRjc77I8G1nvz/HayyU26Ka/uZtReXFzoaqv/+IIiB4A1djjqeLN7R7l2G0GFxg0j7ZgxHFE18cng7olHQaHuK3LknbcFlAbRhVTa0veBRGnKEc8oEzB1DwvHNJxqRJvOBlReKlVI6uLLPnUJKAi8Sj/YmPVibNndCmzLe4RWmevYtZiHDzQ3yGvewnvwq9EQAH2WAzcq5A/LXpTLc1xyd7L+ZsnQhH+mACSA8BlDxgpMZXLMXuYruRjMLAARhOfDltxcTv2gtW9JurpQOK9AAwvU1iAE3A1dP/SCjlVP55KpPR83EObAMt2tekQRBwqrDjbZ78S24gxIwo/dJC0G0nJX+Fny33w70kUiPH9NFUOgEwY4wj8rcZptHU30qyzufPhuWq8wxpKQO1HsBQoXfTgGMqWI/bgx7JF4IrLZGnbiA3o57u+xcHF/BePiPuE2fofPcvkB4ZQKj3LGZjcEyj/VCihl0Rks+SOgfMkKbmg32zIPLQ449vHDIPouqm71grqHgsP9PTrLP0/nahptYrMrz1noB0+9qhdcwvRBeE/qjGTzwEmunPyijsntN+bx5ydWU7vH083BcKR0KXtU3lAY0qYttIcppyKHmyfaeI3tvmBjyiwA3Dbw79oc9rAkLcTFbuEFy907FPDlaxCxqagkIqQqCXsg27/DUOmqexIgq5JlXKD6UGWE66iigj8v6+p7kT8jnqAUDb0RwJIp60pBIIY/6ox9M1cJHdG+dWDwj133nm+DIvJBP9rIurGc7ifnFZWNhtdAaW0t5JaI2bz6nCzfJF80l4Cm91hcdzQBRt84PWXg9ReXNL+LwEWwPiG/5vyzapO5gw5CWLv/LmSyAQ6O7qhr3Onha+8c6W3LhV2jLAlimZgbh7bOO6tpNRsaxx7+taEWv0IFI38wp/7jkLIx5APBCctCLFCTxoQlQkWTYbcSXNXon/II8RMj09RL64lYJDc2Qbzx08fvBGUwqdsFONcWcPLfxImpP/HR4Y6fQcc+y4EGpCf4kpNldA58PSHvAsXvuLq+JG2eDeOPmsfD7w7TtL1Pj+gP+TdM5hCn8JHAnMchK1VEOElW3IrHOOi8CXBZ67K1tSqDE07gN1931m5ANWUvrJe5zK/dCf4L5TrAzvnVWkpI7QPCJnT74FcFWWbappP8uHmTQVFnONF4ZbGHcTNZ8ubLK6w9A1nPeI0r3Uj9kdMkzKZI/jTs0EBfBcYr5V1vjoainVBssRb8EjkV0fSyExFoS/QaRj0K0RdkiHnOVU6F/Arpj+gPSSHkcmDrvrEONFk/a7x9gvs0VoyLDSSj0sRYROOvAe744wivD3aEgg24k2B0ykkjB3MpA285V64nklBuF/0V0gh4wtQAchRBVrpbmtXTqs8/ANalMidree6N55wTbMxREaxy44DOSggEDbl+0gcupad2zMxMCAh24pOhBrLj3TcRtyMt2d7w2PXr8a8d0KlKCvBucv1exKBKF5OmpGkN7G8j6+mxXuA91cV1u/X0C4x/8op8io1/5YAbugJXEax7OMGhcqY6jsRs/cmIjyjDDSahh/hl+Xc3nMICZjVUUdmVV+ZM5hqfN+dB9Px+THQtXnqY0G27vpeOeVHDZUwNbqQMZMCOGFzTowB3XmoMDGeUDPJOFISE1kj04PUafBCyfdu/6Gnsy84CqGMqDeqvKw49+ApdY/h2VP1Lj7Oqg6bfVdZlQGQxItBfcN6zTF6wFOm7UiPk1JaaEE0DkAUUO7uSLJSvBHJ07s2hLGXyKqJkDTSX/3sPOSOj5S2kK1O9Wl1N7a5Hjm1viDZhxj1BmX91Ez1F4vxOB3tXQ3SzZxGrvNTCoyHYWkxW8BYSZPDrOXGHcOL00NrKxZFN0tmyAAu9D+78NyUHSBSZwgntsatatohRIGnzCAgJD0PbuEfDIaEM6WdA/KA49hijufoJx94b/2cV/KhJEE0O1djXw16T2Ag/5lhpnXvIbZDFWpB6oVURYJHyljtFPDTZMG0/0UGKd1lhEQQzqEPqQgsfgJBGZr1KfrdOXGq4hA9fkwqdXg6NsUep/1QQ1KrmT14wMGVHhy6pwAudljxb8yk2ccI5qa69Wq5mLzm6qfNTzT3fRjx6K/8Lbc2evDT7s4lNbH1J+Gxggt9gOH3LmOqiMv90Mks4gSJdT+t9oBuIojkwgzR4hjkGZ4NQY98bxPWi3+PZu/0dLq83Vo9snAoW7TNK1JaLRjWdnA6I8W4P5nwJddZXt0Po7Gqi2pNN9D5CfdpTfyGwQoR8WXt29GjXBBGuRrXrxIrPQ7aTHEQamzUoqPy21QVsB3M8HwfCGHgTeJkj000d2O3tRSBviMgEdi6eadkg893iXkADpWrvG2GdaejU0e5f1uDh20an/5SqVgTa5QNw4XsLcMR62IgBpK7CbXsr26PUgqkmE8gb4xqJ5rFUCR074KyggWMdfv23dGQqC+ZQ8i3Dhp4/aOS1nPGyvysNK2/z0iHVgjdv0CS2HNcVz4ZsUFDSKL5AlP6mrRlsIAVqGBn/QjolrzpX/990xyULBAlXf/jXqK+qAfVXCpPhaBZsr2wBJ5rZf/glyZlJTGsRcmpC7SBqLTc1+JGy6cJyzJAFfbjO/o5FoZZyrVhit1/pPHsm2pbN5D+mChlBAz5+KJ5kDKKJwFCjqeQ8wWaYJeAH+64Loc2YcpVKw1xLGCOG1Lc+A33ZqnJ5nOAeID/dIBuCHbQLYB01foy/zw4tMUIe7zK6J/Ct25DQhTU06DWw6j7b233BsmiuyK3owrkScSDzrm7Hvak4VmKRi1L6RMXJSv+vEx1IVwlmeZEeaop/3fipjAmVkxuLzyljBNdD15m8ZODJGRMdywz5JP2EVE1od9j/m03+dvnseR2ZRUScFiUJiN8gIURrj/18Gf6NZs8cSkEH+HNsY6W+jkOvgu1DUUZSwogpTyjR9xrc8swyD4S+KJNACOgRPvqJ+66wMkH+0Nh7kmpKGaAg+6HbVEsb0gHrZ9gs9pDJc/aM1Ph+lR3kUaGd0wyoDKnJccNDDxofSy0QOox+avgAGnwsdshvN64b2WeUQP5hwCUkMZ0i9ynST8JiKdJaJSSXrj/fKxHjHRnKVjasQe4ijFOKNmvvWa9mUSbb8QYsKPR1a0kkuG6UTTIx2j8+Vp33p/deVtxJ9nN4UEW5+++Evg5EUP52fEkbsj+uOrtSgmFeG1ze1AiaaAHWJutWbzn2/eIBs6PS+3d6EbvqyhSrOUldKlEw2c9LpuxHdfTfVcvotKzRZt2x46z1qGFOvox/HlC9ZA6WMO7H/mDYgeZ0EJO6Wm+3FQ7V1ugnEh6151nF2kDpqLO+3car6ApqfzbdX9DQLbLmWdEAJ2YOIEZDpCSg+2fb3WY3B8tSA/u51I/eNL1TO8InsU0vV4ct7XpbWHsMYD1Ye6WHR8w+VtJahqroX1VBgJ2LteKfZ3xFFT+rEB75DVoSzigUdebEYjwxEUkABB0tHddcMqvunTKXRF2BUfuBl8Rj3OOSqvVq+ZRxxfQcvQnihaw7dMNpOiAjnbWC9inl+9lsSHd/gZNZqtR5Iz17FhvwzBK8AXkEbcw4XHhxeuWQXKmsuQPBub/RrhiWr7xgAPB4a9R5yqnyoE/GcMyA3f3Hn0uRx7QabAXXC+63mTeB0ieeocOQ037HI0ZkyJ6dCLuoLOb88XoN0rEJmSnfWFjIaGflqyDgg/dtMVxyK3pyPC6wFMQNgCEunnIx336DOgokes+j+Ff3DDLC4XsPIh2KgYsaQGT2ovOViq0nGE96E/5eWsNwUYQOJ0l3ag0fKiyRIErA9zX7CHCL1RQaXe4h7SyoTIeApT64bB3TaaR5RoGbZqERphR/NcWmjfozDX3biinC92hz26YxWqJyknkc7aWQy1jw4HmSGRca+OkdFZBeSdBQM7o2YajtPfyrxtCxIXvlx96M/qOB3p9ri+vkZg308pibrNahBSg9ftKMNfMJkImDC/eX08Zs9A6/jV9MwVR9YLIml8ebEF5JHhCmHd3+n4Csg+eMj1FeuIcbQt9D5U1lCU608uFNDtVcKj89g3ypbcf6ZjTi6V+m1BBCaqQ5g2xdYqSQw+2irtIFgQopqHfFGw7UnO6Kncs1WjAaeNFIKqxgBef7T6CgrO+wmEtdTXgR2g8QsNGkFHUn0MuzseuE+xmWzAL5exGWau0RQ9KP5gSMQaiF1b0vVeBEaxSXNOIdWy2n1V/jn93dd3riyZ2J3Tn5JpV9pAIT7qObL9nmLbfdBkKQoVDuDcFQjly516efjoJjANt/PhYnp4Cv2XEfcRSawmgysSttLjTLy1/KPBNsjb6E77NjYyGoLYpAHNv6vR+WvTeHJsQxr2PvoNYVmCRddSaa4HFIP3Qiex3Z6OesmJeUfRByJ+nM6AnzxGHOaBXIZgAt42s9S1B/vcWFvvH9jjDvnUtTXXWOyN5F2MciQ0z/CP2d9cERkwXw8vMmFCwTjB/5eHq3etMzZIWIxK1ActGMwspmon5APksTfJR4v56THAzJJZDrQ4TpeLt6GbbWfSQP/tr8FrsRJ7nDlCpu72Fo5b6R0MTdCXZu+JWHS2MTuNpSpJBm9nnYGSVZV16Aw2VtFsnVUSYUDhxC46inG3rXizaWcGkzauQYuMN+KMb+v6wC9z/Va0BzYbY/QD0hj+wmI4qKvDYrIrrCRpd4Qfe72x6YnxsWSD6+RJCbu5bAQjqV7xfYRLJ6M/ZHy8P9cD2GQTRFa0tGpKmmx9eJvEUcfMf8CnvHRQhbMX+qEc8TV5e1qa4mUE7QMH7xYYtQAKgWwc4To0auyny8IALBU7xBM36Ku+ynOGQAM84VJXasUvQHG++WwYUOrYfeYBB/Jzp7mAt1Pyq2ujLJWcGOMOKaMcP/gvOb9cCN06GXHLaw8AOv7YyT+3KYVmiUQCMsf7nCozetRJycgcZx9VaKav/Q+pAxdotwAG21HoWXC3bzrzADXsAXtEWE4HtnnpPO9abWJN22jW3RIBJp9snjgXUZT+Vb3bWPTweKBa7dGI2yKczC3R9+kiQFeMfOEWSh2JUSjI1EByUwnI7UdrTC14s6d+oni0sIqsumrtsxqiVhpmLYNV7gBTxwiEpD5TJqf8B3Ydds3m4fpo9e2uSbvMgrziZq9+0DiQgBNfUz6V6xeNtsz99B21VVE8ihDQ86+d+/PFiTBMa6F8Cn4yC9yXmn33cXTunrDexciJcEcIDYA3aEQbyL2gVuNV5fvwUqs6aXjn1KqvSP1v34+FP3yKo8wGdxhR9+8rDrh+MmTdTvA8fHQEJh3TfHTCPaVBZES/2gTk4+rCsCOsQt6E9dCt2ovNMTiZSteiuITUe/EBDyYsKSDldZTAnIBlt+39idhTQAxOKbXuSB8XRuXechrzDkRHLOE9l+YgqTM6uoJbiFzwCmyc8HUu16Arpr0KkG5pa19YlMRASZz1EYbwtYSC1GJA0WP8lvr03mM8eAokmsHkOgipL1nZJ+BVNgwmvk49OxKRwI57en7gI+SoqF0ltO+vQF9SWAzyZuW4pHAvgawHVlaJaGm/ZPwKA+M47jPMtmzSYwRVXiXgCnDgeeSd+8AohhxucfwtIS5tV7dPfs+u18DuDSqHq6frFQlgE3u2VruyA7GcHwQdDSlwpmLVKZ0XRSlhiiMHgl4hppaShcrIN/20xoG44Mjs0gW7AxFmgi9In05XZWux6aCv5sW4jv7RgD9HZfbPnRy+oOo8U9h+TFOREKUUlfisRkgRDgS2vOHIhltGq5pYiBg5UYK6hOae+3zMA+Y+XF+vyEKMzUAO2bWk7Vh7K0o9rf9t+/Ua7m9e4D5iKc6sV08S0G9nYxtzCsJmCk1Mkui9UYFT3wmJXnVm5kFUsi+yJfKs6GM+OxHgLYDcXdZjgeEil5daTNPFJPq8PPf65T3gIx78DRdQQ+1vBm7Lj087iVrpuc7B9kygPbX53urDCxe7dGet6SRI4xZhvfRNbouu7iCkBh5nH8MLbfMXiybtHOrc8qXchIsbGUFF+Z923zR4vugPd4a83Xg92t/KB+EbpVI9BJ1tYUjI//uUEpcFWkjO5Hlv57kznoV1+n51wKAu0f47p3JYMkBdXpwavDM94bUYV+74gcwQeAEVXUTrr1BIwtb5Xl9rN0ZoeFRVB+BNYHmXWS6jj1fElqJ+qCBEJRVe3vTJN7zf/bWSdwWRwBlkmDbF0TncUx85J7QBXImmL1IRDaoP+a3ZKsNU8Da0TbPk4cGpl4dYY66Vl3Gp62wiFNZtmlXGG+Ro/8ZAhpaJ7Ii5T5mexbfkutWIUlo43w6PNwNY9lZUsB7ObrE9sC8VVVdjPWHXZOZ4cs3kHsIfh9iYYa40GbI4wlPuJ17ID6ps2w6jyLQ6wsLwvE9p3YlvjM3rb2yFY7kdf+7PXZ0wEJqux2Hrsk5XyrKZ8CORgAODBG4A2QW9ZcY7KycUqlHJrWflLCehBLOfJEToXq3HV1A18X3txJk848HmKbyQpk065g5z00K3JVHS3eWDSYa6NtAOy+9HuPJmH2zLLEroYo95lxjAbUFVdk/i87uQwZ4JjAl20QTceWkw0R1Hr4CQaW2NmBCy4hEluKdpy6jZhM9/Ucl0ra4FqrKmr00lG5eeeQ1MY2KPOxz/9LWLvlFbIx8nBWTYa57VOKDz7opxbc+drGc1GnEFd0R5m6gc55Gn6Ol1o5BxM16/6FfaLl/l94Z3dkxX5UJoWwcepXKLX0ABIKjTmDjfsTJNwwB9kYdpF6j/GzVnMZPe6qWW7LMytwtEZP0MyGx9DV1Obplc+LkiVA7AEXajSEqQUOluBsLC2DnVsDw0VyJfr7qfsz7SlPLC8xJXpEMLlL+/nj76duUmtb6P/qwvmO9uy32l5SEjfbENjdU1PxNpn5iXP2k39JFmGlY8IpOK/P3865lj0tNNfhO4bW7jLMWFK3F5V5HSa1Jx2tzPb1S4w6Xro8dE4rcF5ktHBNKD23qaPXsCHmyafCHguEgwSme2xLWh3kqtCFAcxNnr5y/4MSRkNNz1vLqxnxz5PIDtGiRqudTT6gvq60Jr+gfHRB8Eu+dozg2aRMRxq2C7C7PUANwk+qqdAOtZl/TB/81u//TD+oEPueSGTMwmQDD9kEZPEDjZe0yu8pxt/OlsFMfV4rl2Ri+tQ7fFX/LkMfHAe6oDpsZerYLxGHOYNFbtBh0/sJTDP9KXp36eVgULd4Z31+nsUyXQpVJLZ5W158PWHwcqe6779ab6su9BJyg0IJb4f8+TInHTMbcFq3SUnBBeoLkPLVUn2J2JVjFUOI9j3GhI6uLxh864v/1cVELHor5j8PvAeBifIDcPA8F0e1AjgQ4iEpcDnixQHiLXtB9q2bumLsUylIK+gEpQnqwZteaUR2+CKkWcX+63oDZfOhqD8Llhoh7tW9jiQdLhRyMFQJlMYLe4oEzmLbkdPFEHuduy9HidFi3nKt3Lv4Kmp6XyyDlNWw/l2nn/Ti1XAUiMb7fKj9Gn4kY0nnhyhmZCVEgSCB7LgD8TPwchDJCtXhoYcFYYszGHqMfA7uB+g10be1N8ZVviZBuc5W3XWIiKUvkJBnRCKpEKTG+F4LJIq/r4GJXhCdUVR1vSjpCkjaxjTR5ZXvmvZm2B9XU/1DtJ8cNm68/ZLoW0tT0wZ0iqqXZahF4NSnnbOhhDTb6CbIfCazK7hy9HRW7uuoAAWRWbMds2ebjs54Mm8cyABTMuOCjJxoqt70PTf+oEAAkJ23h1wM2BwbEbnQeQ9z4/FbVqgQEA156uMQHQicKM1MMes92182xiEFZkgHF2aukqNJI/xacQV1JK2ZCL4C/F0N8e5MrWj0x5J+6PxdDH4Nq+y2l4jvnXGIJ64poXimO2y2LCMPVs9wgcOWa9gQricnGIMd9iwBu8hzS4UYWhU/fm1fDgQCt2W7J6cry3CHoMFgxfM8delTek+wPLKtr3h4JkfETAbAwBwvvl9xn61Ll/zusE4G6Mem7hGYxYbDL0/uFulEJZlu8y0UePekPw8iVJE9X3izQzQMXEo8d/eyjb20B+mRZNeB8RPox6zwxT1es7euKBx/c25ArKj1WZkdN2FElyDdLEDDUVdRYqj7uK21k7XNaedbazejcDmjzIgnLr9y626ryF9zcEQv+fRpfwAUG0JouUTcXAKFtsujL8mM6Oj63sXsAD/wMRv38cYj33TFhlJ0P8CRmG2kvIPxp+HxD5m9Eh9M0f7PGlCqAhByTMRrCn6a5eTnsO57YpMfGlLZg6AwSoAnoCs4AZCbpLpgDktDqLGpjVhdVSZp9rrE5WpaW4JhvwdFRc6497Ryf3QD559v5TZ64m6CxOBoaN5Onh/iS/uuohl+shSRweP+1+I+wDvN0FbW213Yn9fzZI9h0m+jiii59l69hvgLQ53oKpqH5uxt+oxsErw7AiqQYm0sX7eV7a4dytuiZ2+7ssAm+/7ZC/Eqn/3j4xsRGGE5WXoMYWuO4bRweXxKclIenZXWmuL/ESDtinsDr4bCrMQlCJSB1f79UfaeOgTLH+QRpRLo9htCDpp3p5Zn1drm6JVBJcDbpbtWBc/vKIRVnTV/JF+HDjqYRaAbq1jChnYeJG+EKuHlpidD+J/riV5oGuUq9w5l0fBa7XH5OYdDHz4hFlFMmnc+l2niNDE9QvTKc4TeKhj+60WCexjgJMvtEugoTyjEu0fv65mKqoQHTqa5QbwrcZBZ+uDxv852AjbrEl4Ng/n0m46yQbhmRgolCsu3nRq416aOkKHQ1flUNCCEhNXkoaYgbpViZl512JxNq9NWOosCaXJVn0wU5tm1olVkNiopn2OHiXZ+8+1xu0cFa1NUswq6+2dxs+vzhDmxROwxSa4tWFnIZUj9qyseuK6rfFSkK6BSeol1BAHVGj1FmfxYj85MRWDlDZDvrK3ttU7N0Fukql9cA6w2KweRmpf1iVnqURcsGbrZMlN+ctrNgQHU1azn7ExLo96bWaG/T+NWwWqWlBZK55590bMfu59+4ZxekjcZfgqIYtjzwJyCHG1cI35i6tK5FE+sBBmrdMxidRwYlOeqxjgToY1m633dyUKAw2TnXV8Y7t9RRfsN33H4KZuyxykKMoG/Z55l9JfplIB9bsIqZleXi9vLpodff3EpUa4CR9J8YCHThtWnha2aqxCGpoSV3khZbaW0eId9C0AflijAJEdymXPfTUcPrfmM//OvhytMEqq7K0bKNEK7UBSf3U8MHeFSGJ/Fk5enurG1G4HRkLTazK1ROPeHXYuwI8+zjgfgx8yYBNff2T0ISN8OMWV/qM6Yxf5gaEReMMFGmOylSdNe/Dvi8X/riBbr9sElI+wKFYqykaK89CWwFnDJ8MhzzsUQiRmwE8ExEf1qqVptexD4dE9EnzTiNv+aKZdZviRZ8iEC6tklF42VmhimLDQccfLKaVuZkNE5G50TSJczLT2ckVv+4gX8LZM3pwgPIgBudIl0PCkiFDEi7OtNKFyHeS7rMJBUonwGIbnwIUntKqYBCFDwu7V4VfVd/zw6+YY6TBOtT1TapLBkhanT9AaM0c10lkSW3VD1UgksgBGZ2DYGsSwALtYekKM9KEAIf+IUAykD/hmFyGoV/MtoSNYF2f2YqbEeiUiCgNyixYv5WXeSHJJDVE4/Gwt9s16mn4z//R0WwYJyU0U3NpgwTrgU8XMS8kU3GhaqUmuiyroXDwr2iJrbpoFtE6Ztt+J7iZlEZ8aGzNLZH8I2f96Y6dmqxihRtwd1zUkRBbM6+sd98+dsSpF1TD2pyIFuo/QVlP9Q2sYOlEZggpw1BtkIBiPKI0bUTnq9HAuccoosEl3JSO42fZ60amAk6HFSeFq4+hYCO7+eeaCpyC0M1oPK6z4b6J9iG0HXeC1YNbqXDop94om0YFKXHK3U5R5CBNjELlU5cVguTsQvb19ry8IZlDmETlj8Ccm37qz6UgZAqt8mhaZzXWA3wyF5iC3atKYX9mM7MEW2gCRE+dFp73lMFr/8UqYVYpD6E2SP97PohWBInL2Cc7SFJCyFgp9lWghgXaEm8ZC4A3fCa909Iz8DoH4KN8xzt1Wx9nibXSqBl7IF3Z+Y9PyMsVi6Y6ZUY22gBPTWCIRzXa7lrV61W/Hj3KOwYIOWRo0kyxeH4n16gelxs05yhfvoFG5KJU+4CO0kADL6Hr5qSdMsDCCI9prP8qE1pMbeo/wDn6lHAud3liLtNL2JxuPuaa5JluGu1MlNqCDU9wUm6C8lCpPYwwz4SqtZJCleotyWLoBn4ZOsbRtq0TCsfqk3YJY5hl4s59MDFA8407WvQVflfF8Nnm0s+eyvn4cJf6v49wEjwrv2OXefTQsazHzD6wptc50nQLD6GrhFGK4D2WxFIaZaJgfxFjtvSugrDyp00jNO+Mc+YjUjIeIByv3RjjuFBqo9VmfPbyQ/DI7y2ScsphEjA9CRMpm+cHPY4mTgGRT2bFkQV5bGrBVbeRl2BEhWlMz7QcC+/ImCKwxlqrw6mR/4afofOkOt7H5yj2tuaIt//QiK5EgPHi4msEFWFLsLbSFq46uzbhduzAKsmDJOYFAPDXTdPRokunAqwWTuOlNri/xZNJtXrEgEA7sAFBt/x/fOJpEGQ8iLs3Y6JJBLTdDwdkphGH/1SHbicZPyit+1VIg+f5VQ7XqLVZpshmQDXY/wsNmrts9yRC3jwK9rMcuJraLnryX81i3Md+pvuWlzzDUH/huVxA0fZJbU252UPwkt1ThJnjeUZpZEFqrDhOkLPvZaCncc38C1pdF9MRZA3cc4s9Q7rNIctp2pCKBBja5qeprad92x/jFuVFTTLjfiRZoM+E4f7vsRB9FMCkoKrN2yuuPj0GAdzR1btrWxTZca9UBCm8oAY7L0q45uSNDpn+Po+9nvvSSFpevz/JGR04Yk7DvgzPeF5zEnY086tBg1N0N5W9iZq5JdwzCSn0LLG++Gbji/SQPdR0Ch1kQZCuOUn1At/tn3gg9aGPwcxR0Ziro0aHHLT/ETkxv+8zdpyT2n0IVr2baet7mcin1FhuMqGD9d5ewcaNRhrJ/5SgBVsQl1VKL3Vr27QBSIyinfLarPa7w9Vhs1DBM6AXHFms16VSrR/ra0Qh5Ee/5Ur+e/nxfZiVYEFJ0oNJIwlBmRVa/ME/8bd/cRB66iwG0Jo6VCWYFzCNmR9ePeCNKVIcL61gCK6TmzQibNqN29+HeFwYKHF47oWYLO+XV5kv7OL5oOLDvZxe77nhR5d2UVKZOFuZru1B0TBFcnvAgfkHXMjPxiC0TthjKFuSHP34RBOcNjuuimn2u7ObhxibM9ecqk6M0hOZuEqpVl+syARQprqGWAXMq75MI/PpnxZBq9thDX7vKmKhbnFounsQOJjjYwGnPHqk36XgoJDVqB/XXdDCTZaoTfhdL8hs0f67zOvC4ozi+7/HdMOzgLsYy2OEym9uO+MAIny56YNIvs1dMtPf8QewQurWcOu0xrbFQ15/NO0Ih5cyliVzco47KIqa7pxaxQqZ4MvuY4N/dGwPiJW8L+oUEa37NV0Kw5FYhSIzc1s+D93kQ9x0pO3gJ8WseWsmzAOSQg9aSdYnHR7955OtuLopFFF6Ocw8Fj0MW/GEBVbNrlHx13Lfe9DYaSPgI65IvCepJDyxZ+umNUiBidPdsCcDFxPPoC1c3XP6NDwj+Fb/I18ULK+eiYJuvJPn++c4SE2TfyBqmQbJsgpR/QAjJPTzXLxDhZMSufl3rhSjfVLntK4gJl4m721HXA4NWyTHb1keBRCah/kKSVLP3tiNSycQaejMYxE5hcWafVEDFeP4AiNDqnHMu40gbpEgKlZ1tjiSjG/z9k3fEm0gRDl2XqcgnSaSBa1h69i68xBut7iJL69Hmaj/ecKlGIqLCmK4UUsAkAyob924B7KsEOFbVZIWvjLOh98umR/WbZcC8//MNwkT6+2NMWrZTBb4rb88L9lT+B3VcdEUfDmRPdi0VOnjHf51cwCXzHkejxnZQxnKAy7/Dyo5AYxngSxs5dDczw+Xdm/6n65iRiFhUP1BhlRXbOZJ2SFC+45HMqJcUS6EnA+DVFGXxPasKvhQnziDFKvtDmof5qUmmfICkUhoI4hheBYEjLK7PJtElZ712C5RWa0ltEhDft6JcUx9J2lDNAjApP7t6I0j90mgHrc+7uvNqfgorsrYLAozmDiqvyJ2RrudvM6HMj1GDD1faQOl7ZXqFw857+fYHkjZpxo2X/093IBBOT1W7qTB3iEp6nD5R94fLeDdFN/SyZj5b+nS1lDi1dm3SD9t5B6RMzEBYKs4JKEkNypyhzL++O0n0n47niDTeOK5leTzpunRC5q3gX3BRPTuWRL/pnGc3L9em1rViak0A4ahr7HkeCGzKgQxou4uCr5ZvQ7j9NGv7DeimRkgS/HoNjtLBXPhdiSJJpRSpvIOGZs0/h9gDpidKZNf3H+6XApGIC/2VAlUSiO5ajavJtwfBDuJE6hTDmhjH8IHm6oQZJuZJ9Ix8LVfL0PNA6PEt6riepa3QJJEB+UetzSlla+/WFdNS+sdEnEEYvDmMecnKlXKQjeYiWu1P9d6e1B/C5gRNkBKowzuP9lmBjYoR4+I2hc3sQ02gYqr4sSarPLTvLx7vxBcZECmApN1wokFB2LN8qVdnCefZbJSw+JJOCdwRw8lVd22GXJA+2GyABPrB+a6xL7E3udCr0O1YoeL/YuRa8TYb7cyv+XIIt0Tyad5gHVKJMhizAKHoysulC+5pE4Sk/XGFdK0YP4fP4LqIDh+JqyHmFHjW4GIvh/K11xzb+HP8zksoJIsO9o6QxsXHCdvPD0RHFMawGdKblIemcv9Eh2807fbZyVj9HLXCnZUXk54TYljtyGpCzlZvl5KxzxaUj3laxtR4kfJlqkRFqAmJgjgUqpOfDkO137R7NLQdBaufzs/RzFOVoCddgz6Ec/p59jslEFCDAqwCEBHFBXIcPfuyXs5h/jQRxIE1h09v12dU7G/8jE75f42yNJN3PqIwIWK7c1PuYHa0mGsR3CvXCaxrbPQfikM0o06br5LdOYDGsqKs/gH0OTYyOmjiOkyGusdVYNWH+nZLJrGiGftFr/8EskLSdsnJPJLtUDUmIVFx8NBcw6EUevjTDv/kVlZg2IwnXyOPwvjAx71dkN5ddEfuc6CfOILPPijKP9rViRG3RRzPI9wz1eseg8URzvP1uYbE8A30vhmVJXNPeF6b/nqnmp3WQLWezrJJXsZF3vu2rE/EGCvQgQXajA6x8sEht6ULvyHzU+8yRsgeoQ86aTfEKZIaL7aDWU12h4H8HS/m9wY2oXL8oykgk+2C938iq9Lces60HLCD6EpZLUzXsHDt+ZPIX6s8+rhbKdKkInzW9EwwImei8puK+IV4rrD6ansNFT/bmr5WRkF7mK6K4e9x0zbllCV5NViyEfcbgtH+uaCsDAaJMQCl3qGQLCQ3t4dUD9Wsjiu4wkuXkdwvsWlDZAj/uWso9pVa5vJAexPged2Lk/x8X8zp3K95zvoJ00DdoCRD9npEOV/jS6LKwzPa0/Wncg3OxWuYd642JGVjgEMJJdoX6i0Dmsh7Dis0kux/DPfhB0tG6Nl4S4RXK0xsHoIYS3pNDvkf/q8K5vXgEVBG6P/j08TiVv59l94puF50E+JEf/thoaIqD2xmOB9uWzV07qEOpq8JWxv/w/sbTLjI0XHgrszxYzBk3X2VuvrHhDbUh5h86C0WiMfloUbwSd+mcF8LNYY5sYLSHXf+DCdsya/llwGe2yLeNgGdPAW4bM34RiAcvApDxof/QIUQLY0siBIqiLuvRf+KK80jZDQZXTLUFYhc64D+DRtN4ajaLw5OijU5rkuG0lSDFE9rUiDsLAgE012UDb3ffIr1U65vFYJiePVW6ayk3a6b2pk96/SF84laU0xM1Zxzmb9bkhlszq0mRHI6lY9ONowecy8QkGWHhJ3qaw/GUkJaderdaMRSIWBpDRChAjXZAR4+cxuOLwuThCedTjABReLXR//LqUGRdeqlx/WnUbrGvPSAd9GMNpPbSEOtXgu8vs1EyUdKMupVnUbcmQHZ45EhimHTP7brMtqvdPN2jK5dZq53hbGFm05JXV2fjpmQkzMkEhgjbViuQDY+DDv/Jk1XqLp0Lc5uL4RQieuhxAopg7cZVnkSBcblaVoJuMKx7F/vQS00CAxcwAPPBaIPbY4+TMPSI1/gI3o+IWykWd2TstXbztkcOlFoGsX1oSNdX1xIyyRjfQel3o9xqUeQOto5pI7bETo6L44zYO8rUwmnxOTgseSLUeiopx6K3CNYaN/LXsTXOPV6ajtlFuqqfqewuGW1T/ULgr9SUF7Dfgovs5l/kDK+OXX1tKn+hP5T8z18tYin6fseBGuhWpTB1IHz9qOyffoP9ZX3bf8oOlRPBw4i721WKnCwHuFac9JmVScFmG6SdrdHFZHSpv1H7Gx8g0EQ4rW2daSJ5rCjqV4VRZXr8TyLC/G9VMVRr6R8lkKZ8tvo7Yl6+gkvw+GcH2iaP2PWkUvDcOzICVQRg1FFsz0jEh9D7eLV04P4Gguae0zb9OZJCU0Pm7wGA40MOkQM8KXW4UHRtXKWNT7YCCYnfIe1udftMxwD3eR6h8kHcODg2MuMoiRgq6bXyvEIbpYIWBLiMpPY7nzGtBvkRwMivGovR7NUAWg9STwa+CoE6Q0TS8n4UAxM6DjkhLjpTciTDikx191ei4M2RuRpDSC6IiJD6h9ah6Q1VSejnFh+13zevxH8EHScIUgdiplATl6uDwhC7DHeHQ8yWplUD1Wxv+pAtG3VmOknUXGJALY20kWiGYXwgumECUs+aw1l97meiHhJXUez2EEzFPY0/STBL5M3FTNbs/2Rabbx40F+4+s/ruZV0/+qi41009UTNblmDKhLoczOIDPcwyl6PRdcXOXrwuyN/vMIsh6hAgC2sODMce8zy0Yi6Zr0lMBjdEyLRDqWzuhAu+sJzfj5O7MRqEm/01VlWXfSjNIk1+fVT+2zlmHXKdcvlpsqj7AuzsixSwhSAA6QhF3Wqvd+Ai06e5qg6aje/4IZpgGn7bXsjkiiaVZwkj0txHVbWqcHXfGCD5aWeTlJNrQ4wlVXjG+UDGD5lNExPATib5Ko1Q3g0CnaCDZlpa69PuODkMb5KWE+FkdSr+5fEQz6uFqFNeGNP/mj+OifK1oPRCFBbdlC11QAoq7zFbPzYh5tYz8MxjgO1M0BBsIn7E6FZlkD3QKNFRWU1zHktWdBQQYNFVV9IyOWo7QNzw/1v3wv3Et42HbPlyYSYApf0JDJQZ3XFybaOUL3RU2cqAExuyyGjfSb0HI6cYpMOh7GSBZK7wocltKSv2KIx1lzxnLXX0xThvOi4pu8oaZoDR64TogJwirEtAFJ4PzOIwn2Dx2iX2prwEg0YUmEWhjIJNEXa+hv+4Z3aw6qxrEZjPXhMk+4U8KsiR1dzFOeorM9N4Hh17k6dtok/Na2b4PfZ7EWFK7FEaRncBvDwa3sCcTfe6YuilXP2/SDc9LtVfsLAmJu/IWNVYoojlHnmS+GJCG1nK5warY+th/BmCGIg/8v26uwcG0gSV7iAB11DI4ZOH8H1ZJfMkiAPIwkV++l0xrDgz+tM3oUKEidRLKkp79cQU2mJF11aVSv2DKHgN7KxV84rwdEITRiduN87gPfbONZwGbOgD8mghPugPXVPWNGGJKbSaU3BkMPg4KB+ZBVnYO90XvSI6WEx0Uu2/v/FMD0jTekL6q1ecP1X3JiQPFnLmxYwpI7RDINfuIlg5NbVLic6PZx0ORIIqkpp8ppvYsa/gkgSxCDqMz9klgP6RyPMBISfYcZpJyxbeJAjxZltqdum3rRgLWdSywc197021LjeLpe77nrCcaviaDUslWPWPBVRe/d3bqxFWiPVw4AqkIA73Z7lRmy7m3RP9YH1a4pb8y/vK+JPuZAnmBOJVHE3wxK6bECDFnAwc/DVBQ5UlPfQSgfSnJ5FlQBCtIUUQHPapcHM3D/m/YXcuBEXrRyUFUbcPqmE7tu6rLgm4ChD42TxvwKsG09O93UTMZoY82SbgFaFchOXUDmOh412Zfr20MCSdEylgpYzA8mmjrveoFol4V9ui9nChaevrLQrcLN6naSUIRABUJwT3+Yi196Wr9zH0HxRYpO/FNf+AgrZs+Y22eSct5onywiS4RPezC0cyzafR7FOvGU4qi8xfHi8pnGkAAYBx0oTlherc/a3p+DQw/2PtE7bsu5y48snXFJFrOvfhTX3pBFpRAn1iS7I5chh3LMpeLegzKlQh96nRSZwAi6Ut/uMAXw/GaRpN7HQEkf6bWtqxXDdlC/OWkSSyE6NsaeB9W9cF0Ei45+cW9iw1eO4nYQ0UqXIxyxuPNN9B+GqMEfOpUpKzhPgVqdQacZxZSSmnXbSbhKCNkzsherfBvPalDkJck2sZ1QT2ykzVWdGI9tk+b/wGRxqHjZtvM4dFPcagH1hAl8v1s5tpPMxwUdngS9vlCjSgApiPI2eW2tDRxG4du8zIH8/knRv44VjkMlPi5PbKaAYmfA3iwgQhzdwiqm/tCqiqnhY+o+rRfSipuIphz137mQ32h+CrMadah1AAw313ej3w2JA/1pFty4iGTMFo6qmxRCAN1vBFJC4cVBq6LpUwtRaFMUerDFqkSZTw2ikCkfla52L9qFHDkBlOZdSXOnKZJG665hehKeuKynbD/iYw/8WpRTwcZqbxxbRqs7BnluU9vIj/SgCu1riDslebT5L4uNe9D6BNpED9/VyZ/Nuq2x7JWEvDHEI353NgkSr0GF43VLO+JIWkQky8glb2uSz9luM2L+4nLQQ4Ot194Zf18g56gLGfStp2yPNFbQICfEDvSSWNswpgXlDiV47yuId2V7o136mnADXyG8U3rBVVrq8Lu/lWxvXheF838i9yzFwl/FKFb+dfi770yWxxaXncRYlKUDzJsuU6MxKI7mrD3XRlY4WP6ULbyQFdoaPnHxZmdFqAXQqv1hr2vhrMU2PD35hYrmfZqvAq+u9jzXi/JgeFNCtz9YWs7feR4XYAXvRlzkJBN3victjtMw0Z5XMfYUzFVPvmUy8xCAcY3Kd6gKesGtzzBuFkkV+Y4MDyvI3w9YBjlXOuGmOCQom5dbEnRqmmDM3MZiB0Eh1D0jaF4YWoAVNUtCWMyBfQbx4VsCKkyMrPrT9SV6jY8t5HDZUzgHBItfHF26Gz9Ag/JDJZ4HjnD9md4Lcm1DTMtXIqftqCeispXrA/IzA539rSFGLttYqIE+tjA91zm7SItU8aU0/KlD5x22IohhLCUSPk9Fzp61Iepq+oMuccakD5SfI2cYDvtpgW0XYge6Rb69AacxgKho6fL9CTSwIoHDMMM25qfC8aMoKR5hDmd7GSE76wNlt/pwKYcVtvv9alUoV1z1UgUwtG2ztSVcWhagjrpzq46Rfyv3enZUJVwYuSscW/FGbz28TQ65BUpOtXN9QS4CHjJDKx30hXyAX67gz1LtaY1QLBLgWMJqpF1OF0jcRtY/M94tighoMP3+JghlFhHSi7R3cIrtDNt57gXO0YmD2v7A2NHUUv0aSuybIJYCMQLYDN0a0prv8CDlBLndoZd73xbeb4ELpVWUTa3PkdQAtd6tJiRes46mxEPJbZ3KbO3hVTXMB8M0Y8c5+tCptHkXkZ50gBRt5NuV7KBn4GrpiJdW5mH7X0pUjjquzWqmCoxer7u5JJ3D+WSKIiyPlRpcvSU1Io2+mYRtejF8BPD7r9gfEfcU29WlU9tzja4tnJPzeGd0M45ObfSFAeEAXkq19M0sSE5xQrz/y7N7jNf/4FVLb7qL3JR3T0P4iZirRkd80hoEDeEqq5TgGw8YmFdX6hrbnkLYiPQjI0/6UtdhGiQnzBV82AAADWdmN6e8zv29lS6Ai6on7diu9Ge3Kh0efh990VaC09pivSHq99DNHOul3Yieo6910rtGjkcScEsyaAWVlcby8DHrm0lyuk52PKrkkMxWey2Lhs+dJj6KirJw6uCcaDqSFAjInvIlnPjora1LABv84ghf8+3EBqcvgCAKT7up8NpUVroxmu+kSVCYdFkRpV85446y1YK2UFF2vGeWm64VEJVoshjisV3acOXD520rdGfjFTn2u2A0KqFLIyB+j4t/nFdh26n4qbXzUYC/CFI4L1+/VR4hpR0K8/8dOOp2PEJXWOVb35NxFRFQX2i3ir0kCti88KoW11HOFEzqIGFKPg/KZbRQzct71OsMcFUDzNM07ppnUC2v2zQnSFFogY/Wbi4SiED8AscpVKK1MMQbdfX7B2tZXWabv3vj88R0H1+8ME07YkFlBwpuqWZ3Y+A7G7LIdRGPO0N+tsf7d9THB9MEabeKN8sfY7D4oMGr1N76jjLB5eOLTSB1HIptKWo8a+j9mf3OQ1c/xgfkBYNFXa1u11Vfe5UBhLaNpzf7tKKdksrntyq3K7FU0Vz5BXpb5KtytPh0mtlSj4jogG6PWqKBbt/K7T/r4QsHzWaszfaByiToAFjXy1YbAE2P/ZMhZ8cSzbZ0Ipu+B14S/SlRe0OROR3C65QgT1fu3n/N4+JeqEztFOpfAWE0JUUt+NdilHzA+TmNRrZY1rd/iF34zojOljzi8KAgL2gHg5MRlNi2orI3B6uOyupIkXyVwNHOEi8IpJyLNyH+Wz0TArUaKQ7g0DGLpf63ejbyU6JN3kiepwIwF0XUbuPt9wWMXZi4F/2kuS339nh4+fJ+x/FtVsCzkzD3dk985MqgXZWe6VQtuoqs2NmzsoRQLfso10MJjE380qkDP+AfkRzjB6+DsWW1u6w8ZbLFM44v5N/jEXmmcvE4uAWAlDevcTceVYl6aJkKWY3OtzEF3LXhMuJTI+Dc1vdIP8T9N/AUewvyEPMlne7fAW0IZWC/vlacv/lbThd9PHsPx2akS4b1meE2hME3irrN+mNH2Lvgm+4g5/UCtdW6plEp7uK+hmOHalD3Okz+vlyyGHcSNigS1I5TXjs2T/3kfZBwK/xzzyDusl5BO4G+C2qlxN53wRNWi6paUwRhuTZrz9OH1Gb7DFAg6lOsIKFFs0tCtmbSTTVL8UKwuCcFdj0lJo4SLbDfvaxNQHYlkQ+QGJPZC+K0RVgyzG7NaNc3nhWPTtmGmvEdMo7dQw3/xOEk/4X/KrFeMhsaC2KpV5kltzCdECXMEYh7Lf/ApnrssNc/PelFyFY7o9VONEwwNNLPBV3stfBBN2oufFavkJ5oNL9wc94TCTGQzHq7/QwDJRsnBnY2UxwHdVqkeJj/vhkcIBeS0lBuGTHtLyexYGYRiYV6m37qTEjOV7IbcHRe4TtXT67YkBacPXv82OQuIN4KEO4yDog2Ut9zcLfPtAu/yS5D7ne58rrN6wmV/HNc702W6KVLl4HAwUGtZvlZN5ooB9I10mTco2pRIq4YGEz+8JQBjoeF4ngdzdgWWLnYyQ/w1fIOhH6LghE9OJOCozg0d8BT4mMCeDfAMiRmV0UNA3HH4m9DPHFQKWNP3dUhE0KwKS/ief2FRexbL7o01M/J7p0HAdroO8nVLKf/yk9BdM9SCfZj23wR0zdGr3oKinYo/Sl1sZpmI0SyewDMR79/gsH6YbQ9rYggg/Lwr8qhi5ezYhlzrf410O5qjr8BOsOYRcyd3yV9BYODzaH/lLpqaE5tElwyM/Jx0ejG0yX2OXVgQ9x0y3YqvruYWLHPiNyOdWQQBwyCJhT/SKZj9ut3YsNnvk/JRdvZsXb3P7mDzPZd1pBgqnrhpnja67SimsCsjIn+NpjtDwECtT7kGVUkiCoGPIG6GjGFuTL9jMov5mD2Qw0ZPp86EwweMApL6KGpIcW9NuW5IgE8z0FgHqv+cGevmfrlN1h/P3vlXKXsS+j80cGfI7MRoDUj+1lBJIEZzMrb36Xmx1eURwwPOnyuqgbUMmOMG7233nJsmt4rPVsB23PAkXDWEry/g+qmUr6eR8NEstAHfoA0xHZWyQUWMjKbrbcxQGC3F17Y/LblXvhvJ6Aztt64tnO5ngks3pWvdUmcjN/aYqtcl0qFicn0aQ8mE+Jjh75KdLLUglaN9l3fdESuVr5CNGGNXKiZ9Z8+ADEszFKRbf9ksYwU5A3FmL9cBRpdRXyQwY64UgRFlT7yh1m5c+u1drCohhQCFVhQxEq4Hx6i7DMR1gg+SXI5W2AXrUzUcSPcbTp7ff9vONkpKXOCECDS0MBTLh1xzR17jdlmIdPQxeWjYoCVNVEhtM/tCgpfwLqxLMJqejVoOgrA3v/BlmjnkduqAkOWDrhFbE+KV3+/bDh1rSc8d+vjkGrBJN6W3YlxjwYYrvzCGLrQCe6e+6kJkdeTfh6qH5tz8w92gzxYGoY3TYejz/qBJgBeMNzRund2oqQEZhAlgDBsYcGoSJd1sHd/4FIc94uKrxLrhgiZj9x2SWMSBhqmJFFdfPtjujyZ5LCjASRX9+KOWZaw2ouIPMXPS3M1ER0ENkPLp0BoeO2bFLWQZDZUayUDEBKQSbooHjKOFSROrGCqyQjUQwNuhrr1d5TPKGuEIAviGCu3himFAKbrrpyWtPe81PeHorIHNaBYZdqdlI7g+VrHTH1ahYqbFJfjaYQe4hOmBG6TRO2vl542uiQFmJVviitvF6UbYcessGcTKQXMQxX+/z7vf/DAaJSqPmHVzyzxsfdueDCASghsCOkJsDV8uycm5hlAa37a/7EfUo792LrmjKLH6qwpSEmFle8I6wiClUF28EblS/WOZpMcvnNVfTY2xOFAwxokMUCmZMFjob79oYhl71Ov8HIBpL3M9+JZ1+GDFhhY0oHrHhgmqqtsNRdBOtTmKBkJfB9JJgR0vzT1jsSKF7FzKNyaRMevhHCvv+XgUQcXIuX8Ty5Zv/bOjDkMumeOrvl+Ouz+sH3qu2y9DxMJIqbVwGLA5xZuFmQueHzxL6QFEo7VaQY3uXVesOObKr6Vzxrf3UY1jK/CPQ+jIQhB6ha+RrZr1YqsoaY2YWf6e3L1HcqsrKmioxxp8yZlG60veweUOPNtl0UmTXPSHdvkUW9U573wr93JTX8gge0p8F4WN8dEqgJBzLRiQMCcKLPPl0j7OU5uhO7lt2nOLSFOI8RGey/DgSanIm3SC9CL0H+vmAGP72ByP45nbC+yKxeDXe2Mb1Rgc9TMAePL+ycHIqJOX2LkYQArFDc9GA62mfEtDjz5L2/Fonep7rCi/d0c4ltAYt8jcWquCZ0Zhp+R4m3TNdOa3stbB+g/Dnk3DuOsl0bslAa1Rpu32napKrMcIgdaoh/SClpuhN6e0p8o4wRNXKdWffHp2S40+6mhgRxkNvB910V1hKnFFNieafEguoFEUYmJpxBqfoOdHxOZ2y2cU/fN999iPivhizdT/nOsaEz9o7LOPao2R6eKLS2JK9g5ZoXma/R7VGVst+6kIRM2rf0bLtKYtvqguUI+sXS9xyzp7cCLADa3d7Gjg8LLqQzhTuZHHTHrdDJgk142/SonNO0OG8Il8MxIJBEn7JBLpmZrtRBVFzJB8d3mqE53GsknafOpBORKt6WHsPC+pfWZz+9BC72tGhmqnpksVTGA5h4ja//JPcLXPY8RzPBO8jVX7yt1Dr7mOquiR1v1EoAY4uQavNBH+3XlNpQkjHPdl2UTxAeAj8+UUaAnikKomBTbE+9B/qRxxsvpBUvuiNKQcEUL1xKyTzK0UQW8or8elp+KRO7F8c3z8c2vJisJR01ZwVwEYpMFjX/N2HKqFndDwhDn6cWHawh2dOkY1bNfKwVC5WnPYggVlMdyFG31tsyi8fpFDrfnls+mG//2Sn24/7XABnLyQuwLH1kzMXcdbZDOpYoqsHI0fo4EUxY7gPRmkJ33TBpPhZXnWsaDVPaT1RW1E+PAGttCSsPA2LJ8QGGLTE63fmC+MtUAjI6u9/tCKhaxbMPAtNJo6O4oj0ELQ9LbsNO9Lx6LjXDELXN3Ip3tbufkvGiZ0QQcxqlfxkoDC7vKg1Mj3+h3N9ZwIL7F9AO16T2OMM/rQORDFYKpZg2lpKc0PcR2jlYVIK4LvRDR+upbpdw6O0ZJy8Jj+S5ezWw9sjUp2F6xIR9v1d2KRAuIilczziz0B2DE6qLjNwTbP3dNFfPqa9w//U+8+cT0Z0fEPfRjstN82VJJ1iWl4hIS1HAG7gNz+lZD+WGyv57T2/9fvny9LHRdXQ4MJRpE15LcM+Dq9ylTdsDF8cRSoxS1b3OwzlCRTFZceaiveHGLimm3Tv/1hUx1PGRFp38JEky0ztgfWr2lihxH+hiD2b+1ir+87C6Uzk5Ww2aEkpNYklX3w+9DCEiA3k8gW5s4spqhi6IvN/JH50/r/kvPwS5ZJoNRNyECzcMTBFXnLrKGFktXejeVCBqKsDkMn1sOEzgJb6IVDuBKL7oRUfQifVE+p+i4db08TTHLan4YsPFFMu58S9ZsCFG4C42ig1YIRoTAU1bCAnXHe9W7uue52PvD6b3+k5BUGQNw4w62L11Gc+bg8QXBUdZo2BlHvDKpyPukVLTtJwUv+T7q0jcxJr41/irIrKIAuuAbKq4YTOHCKFWpegedcYNQbuVc+LaCFY+/oliM5354BSJse7axj/QJCN9XHjhUfbD0ni8wTXd82LIVdFGNxvfBouRi9l3rnICzSLHLdcswQDyO7dtnkRKHTnqLLpWn7mRNRF6tfILpavUqcf/PiFSMuB6YWUh8EBB/9Jbw8tWjtWTHiG6UI94nXV5QjvGr+NJfqbtM25Aijb9UHm6cgW3qKimAc2KmbEvxFHSQyOqQT3fodmzc1kX7V3s8EzK9D3f66O3wS9+WeLNDdYnE8xmpvYkB+33iRCszMS7ID+Q8Rb1wcd5fSABu5dl+G8J+KgGz4G6PoP/DXINrk09wTiipha0D3wuIfvO5UNRSufHG0SHY+hmpNyW3TJm5iNxIoJo064UXdLssY9EnlFLCGT9hhCii47gZ8HXsOqA+v/cofDs89sJiHf/CZES4g2ttIqtSNb18kmkFqT6gTeM+o7cJ+RJbx3QC1DhWgkFHz917366n1Qy7340J9K9+3cNtnxUp88hxXmLteYWl3U1TW10NGXzJ/73KB1DaNXt23EUWs1xFZ1+0goFKSCrh8Q9MaS1orNUM3BxRs9dzUvp+ge7Ikjri0IIGlWsl4LV44Y4YP4lShNb0pcAMbnyeD0gig+Wx65uYPW0wi/8bnmUa8kaj20LFY7czhET66TS0yPNDu61kKmx9bfpKiKB5mQiPLBF6EZJAh6pXYLpuAts5SFeLvyUWD9T5CszUJFl9MvpHxXFm2CWu4IYBfQ/4EUO1KT41PN+QlCUtPCdlsLbFNIynRWbf50KI8CXoPLswFyNVf24aye9ADmEsOO6kOW+ZdI9TTgTGxkSDG2CCWzjDOmoDyDnGyyrUsXk40SdYP8yhRyp6ZOFNeIZNQKDcA2CCRvEyBr+o5hDceWCWNvbA15N5kqf03IhkbaXnKp8f/6+yj/oDyu6oSJQCPBk3bGDELWp9J2BZWRQ+ef7yMzL79TBQEYfIHs0qTZHNjOeiP4vDa1roI61fM44ktETK5BESRA/89Wbpn/1mbdgMS2mMexLhMd6Ra5rIeldVxBH1xCcFq5GpTazXKf1ITti7cACABJzO838moOg/FPw4aWA1m39aAatTpW/xxwTKtTyYJcSab2yxYeveHiUewqgASIiQ2eusApfV2Kc0P4pkJxrmfOfJTDt6k6ks9qtbAApcuJMcENmSd/pT/aKC9lRTv5PACDxCZoCeDl6uxNZuyxO6Hzwm8vF//Aza6NtelaWGUWeYq7PMlafXfg79WBiNyRbH1Ekgc7zJfPUMnUEyW0iNznzgn2ILjDV86xSnwIC4U/00TCIi2bp/CBPy7LGuW1tWKleWdOfPzQmnV+lqlqUDOld5TbpOvF1sQQLS5hpu5FJCTGeQgR+s5+ZnQasXxtF0MoqTHOTJL8mngx43q5zcaJ+ahqXuYX3eu6znSSaC/MSf5qumEzHWqygGTDW5Dl5rVI9U73WMMBLpiLQJmP7uYpru52WhoCKxu02i+7l+aOrV3YO4nURDZe+4V7NtSm/2i8qPSbZTz9dsu6vYUZyVyA2Z/HWfBlHv9k9cycnPPUbvflRBL56ijwxfnQsdon47oAKDZ2w4Ccg4/FsmxmRI6mFJeadwbpDysXl7PsG6cerDaU+zps4Zz2mAOf5r+Q05McD8YGE0vSWl+ieDDARm3Qqn6su3IFEWdDvlnj4LRcj9G1zcg/AZQnii2EDYfwJnqCFfhmZ3l5jaVW7bPp6Giv5Lo/DxfM4NujNUQCFge9VH1anTOnANwKG3Y7eIuGce9LvQ3+kfK1rckHqmb10OS887wvZSQbsHopzeuzwvqkENEgFt12H6oo2WjQQVYHghrCkZwgDtIxIZhhLGzpXXv5vJFk4TbVz5ZMpEee3YWtxcJTgP5W6lDNBkApDMbVjxf+INYZCTVA7lX1hRjJFLns08Sir2a6G2YAONyzx2EipWsi+yd5Sj8fA93m1Vp70GUZcyIlDUGaj4JlQXbdcNAdtxO4glT+bJTIEtMP76u3DNYO0GOJJ+/tfe6/KebNRA2JMQ9eChFGKLyKLtcmSVKs1HzVBbXrJWMZS9M1x9O4zNY38oZKkrRaKS4o3Ud59Ti5ZSzjEm5xC8V4mbcQ791rE82nhZV5efo6ktOXnM19CXZvWuuv8IGuSl+KDqtzV2BJLcwIDCEjanijLswM9YwITP5QzoOL1KWcZjm6WkErCLA/bQxxPot3CDSOHVd4U17mh7YibHkDzteJkSVPtzK0TSq3ItjfiiBFeU6X2QkiWBSKdzI9KL9/ElYeH72mlU4079EmPuKawpCwhgSyn8d3SNX82TXZK/MKdrpT6LX1msRpFP2JFOt1+/2HA67POfMtfDoIORX4VgJ17EoL+bwdQ37dAtlSzvx9Cn7ZnzSK4FUCIvOfRjuJK04pMc84b0kIOjUa9O9Ed9pm67FgG377Ei0cOz7V5CuohlFtL/E9/JZ44PMRu3NVHWexRcRvLDR51fzCvtfCf+2+V084iitegP1iEKUT3yeDESheEziv9NAfPngNRoB65+yGROwcMLNeQ7xSPCidRadAo1SnoEf6aT+I4ZEuVux8E+CV9tg3upr2AffD9/6y5iDWTmHcrZ7GyMy3f5v0YtyFV7EGpK4Y7r1bEIU2aEG4yyLbvPZYQ0kWJ2PXa4dmvjRjXsbwnEw3xN0aLii0pceACuZsCxPSZD6nU/7pnEdn6thx/3nFkov12Stl4Gm4xffQW1p2g+UVi7IoUXjSHm34JhgIPC7b81OHphiaFghL102Rqq1TjfPmyl58yftlXHj3ZvrZ1QZiqeJTzOoQNl9aVmpiQ/S03Px7equG2mPUTC088nnFQx9fxLQZO70bfUQ+veISKoT4jsqT9D1ps7VzH3EwlAESqidDTBSo8hkdViytV9Id2yqjpNh/7ELb724cOUgRoIGnnlRqPFfjrswY6z1oTNjOU90q9zA1y56r2NDYXa5kL6YjW9aEo70Heymvu/G3jtcF2/Lp0an97v59YWvUX7T3atr7k5l2JeKd9HeI9+kz7V1uC4HaoqSOp/GGdn+KLPha2KDkFnXEHpJ29Hdot7Gdvl3ZTEPD+FFSmF/98o7v/hak7hfY4KeMM7uPtbG2UlkN+F3g00ieVuQqUOcEOzT1Vockx9BDb15CiVCtde9VH7cfNHiDaZaM7jtoVBiVwX1B7iLqD+hWjTXVGpRaGzntqHaIR5YmLgymFUjeQxfpoez7+qQFzCoVtaP67S1+MBQRry1tzRvN7p3szisRZKro4uWZeatllDLTmwQ6d2YFcH/hPm4z8gjnT8VO6VcSGd92qPNxVgh5R2Ft02DHg6UwuLiZGuAtfgPFe+gC96OyPTgUTW7DCF4QuTe0Eu2THWi9aLuWoVxB0KJnlQtO8+bfQUPdrm0whlbjmfF2QyeSuOXmRDl/N/PHxBB6a9ibINWwOIzTIqQvh5O/8w28qd++EEd5yvhDMHwuRtM5Mh35Piqe02f95AqTsSxRyNwhwh8eE0CyrfoArIPEIcDGLreCYkQeASLAvbxwznEcQeUGHfbCSUYxEWQ741cxoBSPrzJKR3P1WkulN3CjM6kW6bS2KK4ZT54YmMZNMGXHGKLwUF+L2/1c2G+vAstSbmQ73FZiqnpOi+jER+GxY47E7pqKKpM51fgla2Y4uJcQOsfniZR1FCfovIAk9SPuSb+4D2Ag998YDpGHApoakJWN0UdtivUIhZQzCJnPI/1LwJLDkvHuVjuDsJtA5k/xayCxkGbNUuUNIRIwdzlJMCfeS1UJLp4mxHMlSgrKg66xb5lvS03cB/nq8STBz74WIPy3nGQ+TCabIEjIWuctB+4h2Wj9cakPBZyMUdrGV/2+mNJAFM10ahYrcuiyCEgD+TwZGXMC3+ZQkMyUyC+zeaa3R+wwJ4t+ku4TmNGHTD7WYEsMLYJaHm7ysONfxeb4gzk4pnEE4heQGzCyh3RPBcXG8OoKwokOyI/2+Inx3h9mEIU20fl7Cby0IyDTAk35B+6wb/zefKD0K7OrLHBRztJJxzeGvMldvTfpntPp1Zukb295CMVodHup5gYcnXegB5vEDUtR17mdkXQ0LhlO/harLgKntUQC5iDyVpIctKQACLwkILpD3J13D3e4X0RhPO0xUud6brwzuJhgxM200lutvtl8SHXUUxVSpb2OcsKXizTWI1uTr6oz0zSJ0pjEpTrgUghOJoEIMfPgclxJ8xjQB1CE5cknv52rFIuyCl+HfM7TsAKaEdG2hbO3y57wCA78eXj4+uCvWlJB3EPPsSonyzz6ETVDOE+N5KuBvSdAyCItPbNH0yH9IpfWPlQgTlT0xRJeiwtDEYcLnJalMB6yHxYn1oMPyNZc7udtbVDUs5rKyLB7ae8UrHI5rX4fw0CziBV8h6ME3uXFoCtKGEkKG7OMWXhJGT3uPzXveSdomHf6N02VHVvRQBJKEcC8H4KIP3xwoXupD4Ucpp8C7tj+IpoS/iW1RLc0FHpar3J8v7TlXGppQ73Dw0kfCJs9RB/ttKkcZyRNugwW92b6wKpoOP2ToSBV4QLFfc9wgrCBXReS3BRmFqv5Qeqgv4DvcRNtIfj50txXwYiKVcPnGakBS6gyV3k3hMkx6tAr5sxB+hGlilQAMKktf8w1awVBfArMuXWfAWabjeoQKloaK6elsQ7ZBsrVp+hdC35oJ2y51Dvws2tnB6fRTYfgt35nNkM3lFpkf9/FVDm/89fjxzJfjqUx0HA1VCZxw33SO3dOp7jmNZ/5QFQG31UvGVBJxAev64Z/ozEq8/yw21NTUtQG56ogYe3iBW3F103xU6Dg6Q/hsVpeHv4PaNXIB/Jshim5CmIpP1iiXKARFcq3zKGhGfCgJN+nJYm/CB7S1b6ps/Dtr2y6fWgHtbygo72G2O6NR3/ImTx73j9L6qzPe0I9Tj/G2ijigxmt3UoMMjP3baz2x01vfeQ5kiAr+zHOPHWzQj3LqAwcWjU9Xj/uhCjosJzh7TEE6l72qKfGHsm7HVpszSV+wBA8o6+oI+JwUP3hctiHTAeJBIxrE015sfCSbzD0mm7ZfS63t3FqL/KGicf7yWSZI3FpevTkg8+P/ezMfqkNMj2eyiBHRYBltbl/6BM4mef7uH/J7nmeNfdk54Jbd98RAjyBV8ZGpOKUIODKR9B5RZ7IKd7Qrd3nRGflPUd3SM8lHUkXewGl6Meg7QrxQJXoDamNwZWBCCbGcRgdoCLwSaW5+HNhYvfjYEKUyZAlN9Q+G1NlTkHewqHkJnrZ0A98xbJzmkRU0UyjObZzahWEgAMBLZUjyaEfA3daC3XwHo8uNyP9J0wNXvIbm+M0COsbfsN3tTfkUtfVb7wrm7j8ncaFmhDEljCYcL1T+Wc/sxnUp0D+3Hhhb2a6E7rpgwmspnDzAYLBIOrZUhl1/yS4tdfBVMPfSE9TiEQz/yOsuXm++qcnsLEdKSoz3CLzFIYGcR3/8HX6kavdRCEy5Itpng1I2IjYpW4oogFMnhehzaOlf4ULVhgDmZwD/F0XbYqoan04jKEN0hvcpkoh2B2QT9iFXGZD0yJQE3eXo00benVM072IPlXMk6Y0LjxA6EXKd/VOHJ3crvZmgVXq6zRpm6tWHL4FfESN4wvyQOawV0M0nFG65BYS59ZbvwR1U7OpDRsj5hXus5IaR15HsD2Dm6Ul5bozlDh96pmoN9516R7MMqRI182cI8nzZy3ztLQz9a+b8ynvp5svsekDU5sk4CycBbL508aHv/NHfRM46159KqGwMmoVrN3FNkyJl8ZT6DfrPqU0fIl7WX4Yfci6jMnni6qur28bqG9YmHHl0flajMc1EqpMiQQ3vCrbhjl/DSFR9IAUGfYHvDmXszUr3ZREIjIXEFdrYKy2K4901XptJ1DakMf0DU2wvCoz/t494oFokxgmI/xabqvjyKXBbJxBFUpddm/UYEz7VuX47Y3StZH9VwJ4h/t6gzJ/YhBlafmt/jL3+6aPKAmTwuCH9cZeVYpsxjzRnslhyC+gOlLzs1bDbUNzeJikmmuZnFsA4PhHdZp3jVWidi+lPjGyghPc9ms9ATPt845ByT/8aB0HKUyFj7wxnu2FSq9IOcJAogJAY3nhPhbnxq3pJX2ozg78x+jAaeXO9NlTBdnA5l6yjfFTBLdNU6rTBOycLMT3iUIFAusLjwqg7ZpCzKBBkhijerL3pVh8KG+S+K5o0LvxIWCYNgdTsLqNGtAqDFF2xfGUU7j4xOsYhbSQuGkAevladiya8DRtHzzuZGgmAkVkY6e/ge5HtjNMhzeRJTiXhZEJ42T6unZdfgMSjMoZ718DhJ+x13PpBkqQ5q3ENi1QNv0YMeNSF0FXWiu8XhTUy4Bt3om1UkpisCGQeZq3NPj71FPKEvqH4gKpKxn8A+PRYV5GUdS95JrQ9RGH9M8og6ZRaaSF3UTW4780oFdxP7oTl7rGrtqtszLiBgBErz7tQ8UaIDAsQu+Ha+Ql+ZY8Vszn4PEv795oi8ppV1sVSiuYpHF7L0C+izhS5tYJZhGUzWH5cQ2kSu3GkFdgTPxYyMB4hytzxAmNDJmuqs4BZ6Lzc0khoJuP99O+JJFlSio1cY8lTeoKEyEQE4CIXRgGQ+X7v/jjMam89AArbjpfvjzWMuRm0yOPiBMIDXp0zNU13Iw76hFV4PMWR4qLii+d8aBYto6tzMXMryICSiA7aJYwfoGTGUISz0RBAzC9xkHf5/RibNaCh1V/0dFu/q5Lhi2q1/DWE/jTfABylrPQ2jhuRq8bqEKQod/pc5MS8Ejs5k4gg+k0HdS7jtn73zGnOfqi2cX0eCq5DBKba8JypBI4/GBhtS0IQZBwJ6+4/DNIDQ2U45TdrS+F0lRa2JzM1wBekXemoDkbrYyvmU3CyWxoX5q89R3QntXD8BHLct6vh+xFUK2kUufZp/M6qtZw9FCfMzYfFp0OMu8jZ+lkUtr25EmuskKl4qUwABuFeIa/B1jcipDiUN4ODtJjMx26+Tu0/OnLnNXAEXJW3zVSKL6T3hiOeohBjpUPMSQIWJ9bT4fgHH7YPb3JyB1anjPaVRgX2s4C8g8jKmJSvRRZ/Rk9JaNWQgHHwllG7gbIBXYlcLwFqxsKnYcL9XLUNAJJbsI+QrbZXsr8nY50rg7p0t5DJS0fwmA0yR4ldtTEuPDe0f3mp/XIkVPhpA/0zCAxWxhIA2Cn7STs9voiUaXuDaxB/vTl3XrX4WBZhph2TA5vpgBaGBmLDkQrWVYkE25ZUt/CMshKu3wy5NyYiJ987RtlVC4dIovu2cUovWXKFM5w06U7+Tn8JBWVAqeHqB3gLcqE6oftpDY44k+Y8z1Q4dnthfsogoDKa3yBw9v3MFW7YJKv16v1FECrVHPh4YFie14zH3C+YtXy9jy1mMJ3HZ6uhY1yV4Lune8Ken75p1eBcovTdzdq/ffggba51XfVl1RWyz3U7F9qXosivHeKODEtXkruIi3FYQFcMYUDUMWA4X5wXVUkBGemXAJgB2uJxiTlCeF7E5oT0DV2a8BrPpCekaSP8U+F1oTR4ppfFx+5hpnqoxxvDez9r/rnIp2JadSxtt00JsxcWyie0u3uFtYTU6eL2tTZ54f4zJamwf+YU3gIn4HyT2E7gx3yWjZaLybxBoHN9vc97A76mnvHPESes9YohAclLpfhP500BwagdK1BuEyCYL/OF0Gw4Yow+gIynK7x6i+94Ya29aW3IK7jgLSPviaqGUrn+Hm99PF6vqCEutgAAAWWiBWVmWX0Vqubrt27xgtfOM04WYJwY6xRNGrUp3C7X0Na9cayfNoOhoC+lYsiL/MLsIxwK18SfQc7y/bBTZGmrvW+jZAoDCQdVDMMz2veDV5TSCB/2IMDIy0dqd6Pqn3K+z8uWrrXsIwlB3f4DX/d/CR7Jtf3PR1p//InMGaCLsVjy9bGIDitsYGOQjuJ1XUzIu57EyzTSZM5Ppus0SxRsHeo/ShEmh+HMHiOrfD07of3kDMlcuhI5WLKN4h9xBAP7d+JLcok2gmd1SQh4HITNqlu+AEQIhQZGSNhKeVjfmW1QQ0yneCg3W7b2Z+I8Yj6ihprK6/0a9z7ChEGFML6yiy6PCREaBeLBtFroGikHubkMywAgdwys0oYxdRE7k1KniQT9iq7a7ztIleFIrt+dCpGj31rbcT2sGa3BdJgWBnLKPNa/N/lR0UtCXcmwo8skn7M1ZBWIXd3rbHIWMDSuHJVE1OerqHk9+JfIyUQS7oruxrIkvCDZAOvVxB3DmZyUnggjVQ9rAYaD+z/1tUC/thuXRVlUEk1RCeoy1V0kAx5ZyItUwPTszDB5eApZBhdcTzvKCZZOT4ERhR83V4Gu0Fg99xoxBe0YlHSvNwhNydDiCwMNdzCOYC/cCMIJppgPcS8D0AKk2UsojVBChhuyggfswIfPz8U5W+ZS+7EhOOmsW+3agSBlqwFIn3uN8Fnqi951hiWiL3okZ77y/ssvit6Osgkt5jvzBShjFKFyna6zwCKUwfiGWUv7cWlxFL8VXZjzsv+9njUiJDZGqu91Cf1JQZQWJm7x3mFLHIi+sqXCQbdPE+e20mNGkO+7V8eIfcQv1ybj9Lx1GJhIzClz6rw2t4W0+2tTLqxpPGGYSBc57cc6OlpvHlSbDiWmWcxT8vh2VR53A+J2xieR3HPXenoAnyCLWjHtadUZteUGJQKtyT2EjIgo5099Cva/dZygjvRH073FTuybJFccAraLliZ9DJoOetizel5ebP3gADS4o526t3fEOIoQzXG8+M5lBRGuQx81OcndGmk+Dp+8OctqfFvZ/M4IRWsR1vcYV+gXDatbFkwUNzqA2VkCUgvL9RvGsz3dS+iYEVBadR/YtJPzBUPgE6k83cBsHab6qC2l+k6rLKOIcXMeH4Mr9MLaewlEsbA3rLlIHxZafuyIU4v45HBWEhHjYr10vEw7YsVAE1mcOVWoCMUBQEgFQcu1cciEWuMtNWcEHsFUiCBZ3v36cfsPCwaL4rtVp1quj/adkDApcr+sdEYj6YEcn8oKEW59lDIoX/H6WfqDub1XxC6iq/E3rHg3/1VSpwJvfnrBeOBfMBK0ZerqrMjUuCh100KusHMskP1bSSDYDdLQX0IJxUcUYEZF7YZ8//gA3kVeb1QXxh9bb2ZhuiGPKs443x5Fo0MfhUXHaasZumgJiVuAuV+QEIpCwxqd/Ldhnv0MY8lmjg/1TtkGVWH0vo63cPBeeRg60Qjxea8jLnDImtmME7OTNtTVl4EWhfgNe/F38JHz5di+Wdj85Ld+PtxGjlHMykL7uuvaQCqAH8na7vacUhVVVpJpUfopjueEHGeYytiPRau8tHCfvNSibLwXKaH0Vo/qgaKlRhIDFKYrvGXXpzgr/UuToNJS/s3Z3w8q9shw01lwuVQiFj+0u1rnwMWQ3xikIRNyyKsWVtPRgCPuz6EP4pLcLHyJKnfxyCQ2ogJkcURrU2Ujtbu/xn+zmYdN8BojA6mwNVkza1qneNm4igoFxYAKD7FiIfAAo9vEDixKHJnKCUV4h7DgPnnc1OOrIDusgDzM4b7ArfV+zur63W6SrAyjCRg0z/9r8wK50mq3FchcLlvz1pOSq9lqkL5SI42zwOmfvzdAvB5Cdm0F0YJjOpUgaZsj/QCdQUGalMT1CjsuRXmbhayOYbXs2vq2wNTuXsL+AQfys7w5/P/eRQfw9z3vSI4HYgEUsOdjdE1xyRZKuqFyMpfDTbEyG9Fs/a28kkDR/qcRtMV/XfTuKDWnToqzY9xSGeTzCaGJ4mt77LCbVCrbGtQdLJTQt4tWiYD8/ceqBIXMW20oY8nsRH80cnuEj1ANCg+dqXU8JFTih8PmHF3uerEZxc4fOE9rZTvjKcYuQfYsGOmmXXaHZPfIT2v4zp1TkeXR4YgB8gDoWAPrtCfwUDYqLCsHoV1GHySc9wHold4+P9nluyBoP8tNTlwd8A1bOkqI7j0Igf3+526ICUvqh3eoIXzcs4aZ+OMak7UrGmcPX3vuZU7i7m20U/bksOf+jHNYFRxsyvqABtp9G5NuongaPIbRpFH5/4m8d8ZgiuIS+CpVtiCFCh13eqFr/ZX4ftqd8WavFxtiCeqBIyxiuCf+DLkSQczjAdiPO/6lhSQPZUx7VPmFNjG0ms+xkJ+Pb225GDI4h19Yzqj1acsIubzHiARsL6a4uLCOkvP4XW7xFAJDELaHpbqJ5PDivN2HZRk+sd9r0CiwIGAyvbImB+tCHf8Z5mpjXRMxzrnVMhg2lRPFLPwP0u6zaZynPuGupdGwVifNnuY7yy3IlF5CH6M7mKrfvPKdxEKVNlQcgFHGmOkYrx6qltWp9El5evEd9dEAYdNdR091vDwaXFRlc/1jgU5Xky/zrolP7v8Llv/6BedKwNlFTNISVmeaJ/lNtMiWgfeQ8nG5kVKOJ+OmjIejOB/HSd7Xv6P8HkaCjXQvO+3R5aJg53p4+kUwcfy1Vchhrw0jaASlLd3fUe97BXMAi0kWCQRp50vJ1YZ9ehMKM48puK12dyDcCA/0ppXAjrtMy9DPD0c45xNOtn6f3keITMYYs6kwhhGb+fkmOYzTe9c6Tf9KekvzwgxbikybkSWGoBi7BxqRCh5wuw7tep9PGh/D+STfWt5Be1ubtnmmWYkbQacimMClRc8wUGdtEfTfOMjzHCanflPFG8Lt/9kXfN85EMDV8wDPVIYzTy1TkZTQQeJNaCiXu/E0uRH4RLBhjv3BYaJmbNOT26FzG9eGZsKS0IsmW3Wj05pp+IO/ITn0YcadG1occTvAS4oDOCLX45kpd5MiAPNN90euW9FBXQz3ErZfBkFgLr9SvMTLjN9uaC8VmIHB2Ppb84wqfCCmmyN3Ii5kM/eS5dxd9g2dGdb6WXxtlW40eS/8rxsq1rdEg2LGPlvjM1WpsDQDC4i5JKBETnQCOArMvYzIsefJM+3AAW//ah9QRt5Ro4jQ7pl11Zj5ctEwNvIpyLWYir3BCM0XduM0dLamUe7F9MLsA23xxDjdft1vrpbmTiUQXyySVesDt0+yviaiy+9bhl/K0jbvPRBJzjaiE3as/vX08TengieFfhMWcaoXL0Ek65s4NFuJUhwRK/DtAajlCCslRN+d9dkG5KHQ9r5rpso4085hdVX/xRJoHgYRcpobXjtK9K4EQlsVobK09Dq5IycMX98hToD5g6cI+sfIgei5fu6qDyl7xIKpXxtzSptzs3aBs/DYJocHPc5SKYR48UgdPewVMMgy+lgaLgLqpYqEIHgnKH2v27/orCOh5Wur7o8DDAgzNLABfz9kpAv37MTFYG8p9ni4+CQtarN1Y+hksZWyWqVNERa1IeRV2Y4G1egSYP41BZ7JjxunkKbYjXlBOvSc1OQ1GzKboansqvXNmVVeN+/7UlwPtxD4jiLA2qV60K+LLJOCRER366L1MuLExSOA189OAHpVWYMuiiAAAA4X5VbAJpKYTINeGSuie9JezEXh2joWL/ocxKVerccVj9H4CtnfLbVOPyPrD0ndJDAboU0Q3lUga5MABOwj1hg42hurcPV72vspnhGr3ZVtaRCFqcNkBpdK3CJvaWr3HsNuOdz9xROlj6gR7/gJQoS+WPjQq76e650w1DIbuL8kW19bYwAUJzplZjM4gEnKd3iISSZYvrmhpUkxiWQkdXg1cpEVpyQNG7oh5YJq2jMNxH65fY4sjNVdiCGfzuuZchoTvd3Ys4LeOX2CUFkuCWPfGrstpm9K5AIRSgPNtFtENIfG69GKeVp1asJJVUF7T5b2gHdEaRTBfnfSCSrI+3GTdfmWECuoYWxHv6jhdJbU22Xet5CcIq97dZisiQkx9V8Qh6NsQloZwJ2pF8AgrFEcj4GTDMscW4J4aPuzujRP1W4eYqUkilZS4hp1wUuk51OC9b+A4htIM7icw/4wEi+wAheMPEMdN74uqwCmtxbW7OhxHWelTqyhkjFyMpgXXcXcOiBobFjPJWszt2nRgcXUFt9CfySPMB5j1EstfMH80otgx8LV0mwMz6vO4dKcrSzdhsxA2jTwi39Deqv5weLl2Q1dnQGdWYfHFMvErECFvBnaH5oTlCuD7l4TznQ8uXAP2ns/5RGRyI7LfALOBAzXgMb1nyRhNQKGtv3gXlBQ+Fc0vgX10PVxqQ4ElKYsNIVYmPlTGn2Lv/UPQioXlUXzGkVyzMjXNIzrINwz/WCdeUDUd9JF9NaCjCNBj/k5KpZBz/otaOi47Yekw6zh/cUap6biYBXV0Uv6k7/ajIyWEn8ForHg6FKnFiMe7xvrxJBFm5R2NdHpqPShnOLbdogVsAgUtg7GN0QXYRpBQHN9SScU+CFJorq9FhKR9//Kkma0WSsMQPAblyUiu12o4tSMEsfW6WTTzoLp0P4rfc5vpoAcOJiQgn/dA7hePbVc2j3dNRuW7Lj9K1zBc153+NKKca8rtML0SI2pWr4DBT6peaUvYnrkwnjejC1S65bXn1LngApeidwxjmiaWPA0hDh6Ij84v9vBQakr2llKMBuxk/nG1TxFOTn52GkvBsdDCmGnstLlP7DWlC/fdl3mKjjgEN0ziHcJP42xhFwbmfdKY1jEUT/rreOZZXgdoSzK11uz3JgzFtAr9T3Snaodn2qQ8VtxZboLomxaAlY9tMVomiY4sCvK2XJTDpKmYjfXC5AYI5QysO7nVy6b6rPpzRBkz2y/lEONYJmBVNjKv9d8hVVX7BUwjolLD4cUAFKSJbeN38RQq8m325zsbdwSWZ4CkqJgjjUj4Cvqg2bhZx/iASxId2sqjlmhHyuAtOvrWWqPrq0uMZmGOkY9qKNeUwJ+RrDbdf0bexZiNXKHq0qda/8nyGy1h6Clue6jxlbSBG1l0NSPdRIVD4Bz0zLLaDY1OcrPFPyUlV7U3tFgbfjnawUMJYp0pWkpP7ohkpavun/YjvSwahWL+6paobuZzOZaI3JxAY58sVTGZ38JEHwYfxptFWDqA/WvBxDAXOGzb2YzgPEYWcCc8X4lpguXJrrDz8KB26ZmU++/IMo/KJ0hpzpMcykKMHHfHp12kbJIndrEgDNBph086URvX5/rYbUBhjTlJuuZsJljv5pat7kWTGcPi5e0l0SqmnFyBLnignxdTQjEV5sSec1YuqrThzayEuKwtQE5xijpHgLzmLBL5qMWE9VFBiXJvh4smzdStuAKbD38OP2Uksj4/nCyCh3FqmMhVorlkTe/HAHvh9ZVNxK3A9KyGQCKLZtCABZmgAABu7JWl4t6IwZPLBEohugSK/H8bYT5H3MWa6uYQgK4vrPSTAsSSW40UItxIdWVF7IfLkU08pYx3ZKb8orbe98lE0fpc4XvThl7CfQ2gHcloicZx35Tq5DE/AH9GfXPGePN2bsEsGiOuD7e3LZ5u7kNSyYjutzTubODfkeMdNfb0p9xnTCx36NakWGi2Na5y/Rhm+aVnRSNDzvak+cF73TV7WRLP8nBCRZeQwtgU7HmcwpWk2BtO+91NB7cBWFf11P+tx6vzBeArvzZtDFIqLJVhcOS4g9orZmb6gTds2m4+2zNM8i1HNr6J+E1XZOrazKJfcuHKcR7hDa9thVQbEQW2nvC1iZ7yMETxzhPggJyWt16frjDMxDdCPkEryqt2VgjcdVNLf3MpSDLZTpljwKWGqiSXKE6feKNELqR4UPHSjeOCgWXLHJO0BqzCyD01IDEFCfpwRO0w0y1sg72FrYDgZ9G/8ZIuoUvvuyH1knV6etnQWFOOu4DLIoPQhYkOQWLdvME7kXUOOg21beXO4v7cVmNhks2mGdcEjS2nueP4LlMBV82si5ttd+moxkqKC/3Zhxqi8/nc5swN50v7jwr39IVvScGoE4P3EtCeGXRjKK7gDvBKQi18fFXOR9m8rmpk/imYUSLyQdSbVgeMvOkf/lLzQr6yQfdQlo3kOUQWMbY8nvEPJoUzpW8mjPu/LxpqrxO71ln+c5BTmOc73jaHFN9cJwY3Ie7sYyYlVdLd0vJrqGCM+NIF7r8Hh60bLHMtbKOsSqEoEG58F4gIBivJpFQ6HlJgGFsmwRCZoV8K9WnykkSv/5x/ljOUOYYeAkw+KFgnV9j7jgsXEOj/YZPuUFqYPoXkUHlFGiwuvUxMLFbGZRUBtfSDPCtguThTt+2wu7FvCXbW09vU8dGVMROFsiIini4yyoIhYN+MrKWT+MFtn1KHHRxRTqeZHM38qYtaMeZeBNKoa6Ijvj0ygEgkOq0POhwFZOJf/rPbI808P1uX8uK5KA9FLJ5PCgRo+urErvVsEVjSMDJY1RXUHhF3VGUyh/Tu65CB9e3Dpu4Q/O1rRfvOG3cjTJQHk/6MVBuTOJgjFwYjBEJMYbZyGRPQLXU0DvpKyyG1sfw8cCscbsfvK7PG8axON4vzqknwrw/YiNsEfQCcPcREu/+9mCKeerItqfVekJJVOKpE3BfdVFX1A9yA84Ef/oj6O4bprddFV2LLvJVrP/yzyI81kUTaI0lPMHEIlow35VaTTydt3QeeCQ4gItEp/UOtH48Z73anvmzLPeGo2TLFyOrDKf+PX914DnsNsNPAqp2VjnrRj0xLHlTR5lgAoA+R/NLF6fRj6uMh92axcQRvqikjHnjiVtpKwVzhlnSqs42ItmCTbJ3JOJWXVKZIantF1FHKsURVkYwtO6OzhITkEY7KBAQryDSiC6eesWWvZKg0KHQF7Huzp2Bd2YK5HPpBZ8Z7dTZUr2UwCtgxmAPAezlNBin916qLESVMVuAjhDJ1xcLa+/GyOiFoCi8ID6pBU5/e00kXgl/gdplEAF1+NAfL3QDgQADPGfy0AAAAeDQ2qS9T842K5/H7boRLVWYvWkMfJFnWRN4PSlDFpAY3/A8/ZYR8SWX8D4P6aRHc6+SqK4Pbvn7grnaaiZnACK/RvoLXxNW1+NltBgZ3UC8d3+aBA2CfHlQHLatyKAGtOsg2moAtTjLwEYhoPWh6GGVruPZBBl61KiUgjomf9BysbS3FnfO/oZ+q+PSZzNXYzsAwMYyairsXSKIocNMQUDxnX68+d3Tz6UynwMwuniDk3Gw9lnb59QMRyw4j2FhyrWt/5BAYZkxgIfGDRUkYySk8WjKSKAWqEGm8+NpwalsX7AEW/YPl6hnkuSmAjQmE1BqfRqPA+JO7tldkMsHtHFCY3niMF0IASyDw1L0HFfmRnu6DEov7+GnwObneWkkzLgSnskUC5bv6Haw16Fzof1eHbae5+kbulcjO0PeNtv6NwIXBaETqLhQEoyFLm86Z75XfhBnDFhI+xnB8QzdscT7Y5DtyZgGvi2IMOZtsCmKSdGM4AIGzK6zIlZigGl0ETZ5gF/OSw+GS3MCgdLnFER/FdeVKpj3c4POYciyB/F1CMnt0L0q2tSygNaA7ghNDus7pXTgJqMVBm/HhMz4xdoOjLOmK/pdkRVs3O+5bBVxN1nei2KXEX85sN+AccnuNxl2EQ9DSwzRW4Q56FgE7BTrs5RwptIGOlGmuMIBSNHAbo9euGaft1ub3UGIVjXE5nJiY0R27kUvfKqcD+DWWTM3MWTLSX9/2nMQHxOILr7o1UGXfBd+G2wHej7/PoH7geocm2IDIVnXa5muBSJnK3eztV+NKYt6n4onpJgDxRtFZ1/0Gi7u+PRAr49W4SnxnOYjPFFaeeQLp5W1Vxu7IXdl9XBlm35JqEDERCf6dqQ3573VRP9cJhYYdWcCFdBIEmL05+4UreusN29uRui30bfrlErNhRCL7dMkaPSgf8tN2c7sfupXlGUTw2WLE05Lm1MmzxjbzTynQ+Fk00eDCjtY7ovcxJiZMSGYpqj7jDPLncOlADd4JTKatHb4BBIkep+hw58BoVkAD5anJgyVCsG4TdjtJVjlITFKOt/9oJC1y80k59fjlc0u6RkF84K/3DsOGPasQDiLlEDZIK4Fum2B3oiP+clzf37ZgQXbjWume6ykalN9YUXKA0pbxMQFjqqWbXjUZM7uXVGSDNicCJJyclUHttQ5Kc4KkxqtDzut0hrWqm6UjgZsbhR0BS43n7cYSHKvRdLdf7PKtv7HPiUA0DV/8okGYZ+/GLHltXPbLsCaBh1HPBOc/3QVDamuuc1VTCOv9VV+e4JJTvXNDdrTkdPI3SxasyB7p1fD4AsuHPzxl1Ro+2gEI2rby8swQet4fqDZ0hpnhsTy/DIg01eZ3gCGIIqxOLdRwKYASzYCDnFIO0ut0xdVpXxjTOyyjvL3/ArbNO9sbdzWKoUHAF0m4Ta6IzZe3wpf+VIYvGLuB4FfxevC2XUf0Nf3yxNzeTb0/tuf9wnyce7ABr9kLp7Asu1o9KlkP/VJqQhJHFN34NlqsfshAA1Z6m0htF3u3rInJ6pZtBKONa2PoxQ+nFKzsEqTlOuZNMvEBe/3t2G1W3lJcLV3dyo7k/sdCQv9c4jDCqVFGl9snkpbfxPzTM8vOvty63G7NeG+qbZvJ7IgBgYLlc1EeCXjhPfBitpohQUemh0XOkBPhbMZUsPyGRGDVthQ6ZYKCSfHyIMowm7jcQ94ji6KF48aflkPO2qi2D+a4KA95qwCGeWC80kBL4HxIuk57ZsR4e1nLxdonWilFYLUbVWjOv3+Rhm8mLe4iuwm2VhpXTkqUNaGFuGVMMz0hgx4uyZd872IGwpuD50uReN064tE10ocJjdZNeaxDubIs7Nrpc2G72eysJJ+Vv7URmQsMPl4j8WrUnQd5Os7MC7Hz0t7fm9PHYx13Ce0ISJKIovfYDDfiio2XXO0reB5ZZa45mcNI5u/q7oC7kNgt4uunCfqsDSzcQwaHqexV5tJ+udYGdyD2Vt9GK8yNGwONpM45r95rK56RCBmmEyfh1xoN0uF+dxQXLS5gGoXv3BXYRZfWwqImhTRVguyN7TujmbOJ3uDK+KGrFW0sN64JMVcRdqrsl5AV8WUybhZDcpAEDj35vRVB0vBpmhFfLqSD6+cn8Bq7aptYZQxo0qIBOVDWHhiRr8/zAew2XO6NKVwbULQH3KAbI8uinEKB56VFxAbrhXciogdHgnom9Op1wqwHoCzNPOnowCj0KSl2PwnXXrJMbQIKXappFn4fCvAwNKcjFtyLeahIBxb+V7jcKPU+Ae1ovZapUnVetm4U2VT99QgHp0k8vmjHOjMMoJw7Y3SVM3cFTvFjTswjspJE8fB5WNhwf/Wgh6jxlrUuYQh4C4cAUaNIIN0ScEXDnp1TwHtaBFZph/cbryKGHM+voUPHCKLb+Hu49tCCU+EjgJLXaifVo9+xG5BJVl4qaMnsaQGu8dpd2ZVORbR74ARzlj9zI25ze+I+4MMPwZ6PTHWJjJNWfj1dJjwPfZdjrJiBNohbTgBnnv2xPjMyqHhWB7AIvIyHh86rxD7JOuf3Jj72RyDsF1LJR+0xFd+ZY6FoTaQ6S4u0kAAACGErU0Pl2cnrW/omEau1ZlbxiKgPsQQ887yliNJ6rzll9TpgmxuV0vzH0FWQ9suB41l8CSOr+4/y2l9xSvj0bqrzTlA1ad8TRcFtaXr6g38IUgaJ1ToP0CG1v9s+WtzeuAhjTrD9eIW8E22GMMevrdZcwl2ExPnV1uoQtm9xckcMhOF0PtyWGqJ+IkEhtjUcYNb9JmLaRS+JEXm3iYmDr8YGdrsFC/EzgguFloJZmoiha4DdhAkayO7IGP2jAoVlbdY5UUzK2nPu8YcgvfK/6Wd+rl4Rz3LpmCBl/nzJ1uy4U7vAZBtk388p2NHeS5wXFmjRXoxK8/o4f6S3RvG1tcp1XIdQYThV0c0bDfikJeccq/5AEQY9gu4xTGF+Ha5lHkr/hZAkS5icD1TeCxzezNtH43Abf21scmRRSx5PuSVm/E3t6K4G+VfocHSmEO9/q2QQK0S2PqhcHAtX3Rkgh9p29aVlg75R+SYCNZH1MLdAH2GsHyXyXoCzGYtwZ9y3w30gyyaL+JDo0rVUM1TbB1BFWKsIHP2mW+YEXZ+JvQQTbVuiAsEChiWyEsswSvi1rsxjlnKF7e00dWyqWnU4ayOLzppCntmRRn0g3tNGOsv2PVETnGJirA2O4AXXS6m4TDUhl2lv1mm/PVrlMeQnbghcnqPxL+AAAAQF66opTZAgjintckIoDRWNVGhAxl6GmTtjId2r71WjEVuxR/5WVz2Q8ShA0tzvy1PrGJo++2hsEbvNxwbSkoNAfp80WevkuL81JJRjxV1HvPocEI8QMyjKasmSmqiDbvkRDnsTcKbLIIsD4evUx2hY6aZI1w19PB9COqS9FOboTkGvJouWWosKjN3KhHizEHlT5Nbgf7xwpT2IwALCwlhi9aptsYFGe3vI1DC32nFYKE0vz21mm6ln3YLW10rUeUsPy2vKf8D9G4WJNq+AazXTpkyrfmXTdFgxJxRiTMSGuyOC70MFR15xbuquBOLKfWZejV+khaVCTqan33Ewh1EJuwd6PIkbhRsqJNt1KUuUMYAAr+N5XIH/rZvE4MDpSx6eHWLzGczyltMJ24/bhVZ5ibA2xKmaMWzOG7TURvX/9JjcWj0JhJYrhVa6aCCC3hcT1I9nlVvEenU1mMFkw63BEANG+iWqO94vfBkGcfuk7jxtS0GGInO7Y7Sf+Oejmmk/305oTde0/yWPA2pm72ZRPJcXizF/EMsgtQUvPXVrwppMxC+hOuQffapMr3tbXnhBC8wd4dEyiPwe/5NlyAARhzq/N9hkUDQ+Gc8NTi9uWQsJK2WqtAV2rqMXifivH3VoGKoIibKpPTkQ74HlaEWqG3iv2ezZdBG50jRqCFk00Lznve1bA9IpUYxXYEoAAAGty/DX/P27EYdu2p3n9bK5bQkMpascQq9uCvkhKDz30bjQE/t40H85+DtDsXtm092oWRWaVdKEGUm0QlFjSz7NqZjrtSmsWkQY7Ul+FTOxyCB7+/1l/wXkwQhaF9vZtIvY/I9aBVJN7LnW2e+XGdMeA2/wKSuqBgUO4s4MYq5n4PQEzlvuG3kwvidNIkxDeQtut5EgcItOFIChOpVFGZDAMsTJBLTtX83FMqzBQnhwzn0THm3gM3n7Oe2lSLtWnZ8OUof/GAYzuPKtKfHV/EktpSQdccmTfWfRQv5CWmkfPa6mYd9/YZeyvFW5Azl+pIYCIP5wHrvDxYd8F1xBehATQASOZ/hgeNrMupDRgxSDUDn+4fYtsRSX7SSUTmCUOnNrmT0eGu9CQMOqCPXcDp9oxSh8zRtW1uJ8t2ezkx4YhVuYhmdmoq7TAp73UkBvOM0x3OS5PTb3uGMs4Egbah8ABAN6RgtbREiWLL720mTNc0xPOvnWvatRDPf40iTfj4Zd8FgNcbesbM9FbUrvKrRU9lPDN47Yk+T5e7LvWUcUPqbQXq52BqECjVrTdWN6K2rJIhklzuJx6ozQul2TrFZBT9GmyIIvLWcqWKtJavdV50gnnQYg4PIlqoIgzRS/SmwgLQRCe79z7a4nPpMs0COf2twALSlDFS79kW01cDuuLWJjQW2Tuy7cI+p1XHhMT4vD4n7IaY6fVATlFtHhJs1Qvk9wMCBkdTiJGUQzbDwAbbGDdNPdW1Ssb+oYlyKoLb0oibhApLO8KjnLP3AZMCUR9Kj2svmEqsowmf8tFgskMmpKT5a4I53awDRAl7HO1cO0/4+WSh83bMLbUnXp/9cYaZFu+JWYo+n9D9J6Moh3lEHlsCN6qkdWDuMd71RQGt4wKlsp8rp9yoZ025pvDO6NshbZvrC5MJTEWDXYWdgoXinS4icSVRhKR2YrnX2RtXFfKSlpVLO7QGf0W2NVTeDUAIGXAuh9IGpAOEEgMvNIVMjLOsD0Z0ffxYmm95JqgefqqNzWvGZA6w4yfF/MUXZTqN6AgAFU+PsGxKyUV2E1VlsrdUKgCevuS6t44LJKABXUEu7sFpBTsra38YjphMSREySFxTnyUMXPPYmOBSdQqrOkgtIu44XoU2O5y3oHzh6d6+A/lZ7opMP48RYq4aBgGqopythPls+G+Zm481SrcCs5P7QGNWvSUZvngJX/wQrHUeB4vsdqXVagjukYi7WS8wJ/BKaHEvLCH2CYSwPbKoFFpVfmUUhaWYxZP6ucHFwXMk+ZalCehHsv3A7gEEEovFaoM0N8VZVaItXNaOXh05EXd6DEICUzrwwkWZyoJuqm3Wvf8SnaMDgwuJvqsJf5uhbsSyyMBwAWsm3S0RU5EHi67CCs01y4vSeZQgktjeq9l5Tg5g3gZq5R4T84H3+Jcu5jxcmDB8V9gZlJ5zGQOAeDAmtI+D+iVqxgl8UhUp4yyeZQd5vEMJMHuunk0V1tWXIQOwU1lQheUCvlibtmwQ0X/S/L2RRvrfMknsjsJXmXGtaK8YBkS+izHDT3ugGFAjiVKxtTl9eaeVg3KlhmL0270hfFThAz0DsA8FlUPThtpOBMcYvkVyVc7R1KMYyUCoR6tvvF2YSzvH4meeOXttJQlzogu3gdU95UD5y/asy1HmidWxOKPlZEBY117SyckhHTW22HEHXLk9DvDw2mHyX2cCC3nRnj5hA06arYhoYEKXGaWsYAADc3hzJSvpU8SuF8oshL/1ekasu5v5nJSdjSvBuHWzFaLKV5Pp5eo/34Skt+8vhSLfECymbpbo0Z/p3bxgenFI0BebzwaQV7BC8XSAl8P/RvGK1ZFoDisq+fJKN747jQY5Fhs1+lFyp6Ylv2XWh00/78hpXLrDwQz7IEVO96t5YiHEjlCFMvxV18YU+kj+sAg0n0HMLWAeT3LohLcYL6GcX6Oe46zsrsieI61cMYbWZcpLATvVaWYmk58uIZFh8X4IezL6uCvP/36ub5gohZPKYP7yGka/IGVnM8uCGBeJrdGmYeC2mMC5+e+PxqQycFGccEziFkBFtteUVctBjVN7rF82PEJH41CDmgKkNGkTU977ew/r1625Fep4vuD+aM6qxSCeav3RPO1nwWn1BlY3cm28c9aPh3fSsihx2Eo56Cu5SWP1coIukvzzrXoOVNSCg7BBUCYWPcxCrpwFrOcUZtuj3D5/BKyZlTRRMv165/+mSRkdDSxpw2Zfqw+VrdyKfEbeVH8X/VfjPX1MBLFL7kzQJiVd1hwfg/lfkoS7KwGrFkklRNQkAWkT4z7sbwio7UUVyNEUXJFGCuLmt4Rzw9XR2hyMsVe1fzAQ8Qd3LYAA0+S6VC+dw+Z/gZx+Q/JiK4RNdDcGU9p+rSJ0gWWMPS8/D/wI9mf/AYKlo/bt5BmeoeljfpI6WzU7giX5Umi4NfDTytqO/ycYol8yHjOHXSCsWyLt5cpxLg+WcTEMi++8lXx1YDAqGNLSNkR4EqEGvY02gDOLDRDVV/0p5BQ0fYRbrgO4NK3qKXBwB/WX1/geXtwzj9Mv3HLGKeDl5r2vj6KJgk/lyMDKaHprENIjJYJ1D4kcZEOJdNlYHhgWrbM48GCuQXGRpmoAdAY33vK9Dimw43KUhWxqRA17zOYUiXO/32iSELBqQF/007f0BI4uOyg5pwv+zDV5LkWX2Jww1RVWRDqbf8dv3uxgPZ6Bmi1V3f5CIHz1l3adEVqhO7c+goyUAG8vTFGlEYDbqSdoqDYhRDAuBIN3BCxV+bM/CE2g+s5qZq8iFcFdKOvouhGsAmJRN0M3BK2up4x2FlCxqX7NZn6Rta1nmp0Wg2brofZfJk6H+BMCNtPSECPqbJArZn1Q90jeD/cmjcLrXjQAvT207pP8m9XDzK9rYWFyvpyajg4L4hbRTmmD/gYRMOqSzxJ0vH2PDgZDm7CIiu2zfNjOf1PnJpgNTDaMH1Jgqqosx/t+LqtDetlUIK4OJOq0U4uKoimEZkNnvHAZNd3SWVxnhEyIqmIhQj7GMa37ZX/RQd9wjlPk/chnBs6Nug5sug+YK0z3sZqedfzlqAQdQAAUd+uvAv/uzL/AqmshC/09BIobqAPaW7a0SRKnaBsFPyKt1dqG+cbCI4kBIsAmEhSXujAichy1fEry1XUplSSYsjH4HuS+yB9q1B9GYujdn1Z1k3z1fPEYiYa4mGYdIoSXpREDFrH2bnuoLajDm6pS9xI9RcZ/bivx18tWv03fjivoD8OuA0PcVb3T6/6z95UxqGEWPP6NAxKrQP3vJlt9g/Gcl45TpRrDIqUdA/BzEFWUAyaCcOFCmGuKGm+noF6yJr7wYnLoF9hM/APmrKzkIHDgOJKkKUpdDAktXvpEOvwHY6vcaNIzKPynMz2wSmQ5gMqTnDCPy4G/futzgl6LbmQtu9DxpR7Y0rtvNtouz1SgRyX58pQy6N/R7ZlBYcKGiNl2YbPGnxwNiK1mEyQCewB8UHaKHpSag/KvJYQr96uOHOaWgPeS8FCK7u/ac9o7ekNhnNdTGzv4KKB3DG7l5iiZJmHkB5Pga1rJeMwXt/s0fRsXUYl1S5Hqo11VGVfkfH8uotZ4SrRsjwRoos2937lmvJuHn1PV6ZipeRO2pWrspCJwvBcu4cZvxzhJR3p1fO7DPjLQybkoVE+CgTPntxrUElErH24dR/y2eid8tuK8Dw67i93nGAKoHuKX6IJvbsudRsA1tVl5zyEpAtH280HiKTJ/i6T+8J4PqZnyXL925R+HZNtSqaA0NsLfDmDeolefUcLhNj6zN+gyo7IGAvgB2cSOOi0ZoAJnGyrCaXoowf2xFSeSy67J8SR9bF5SAreo/ALBafL6r2qBhCv9HRpzMmEDil59xYlPGEJB9TqXVoH2LHrVtxZ4DzJElkNSL7PLvHFYXErANdSe1p+7dJQTZkOmmM47T0BWDjPFSSjRKCLBqaRtxaibJ6vUVIS+PLvPNVFiCtWgeYFEnjyR75jjLen3xvyYql09UdVq6ks5kqDjSbt2pwPCs26n3AsB6gsiWOhUypYPyRKwzR9aTakRW3coCc1FQFrHPyw/tb24T6u6Zg/827CjsIIbaep+vo3CUXnoqo0LteI1HykW/ZPu9SSf6tfj0HGuHELmrVWoN8mOb1g7WMgLfhlIkPXVSZ29/QIMv8jp8ieulcE9KguP8/O2CfeSIy0AhDtJRiMTprXKpLAURj9HkysYevtK6hwaMD/sCmweXGnLmujlEUbJQ+rJURBk9T3T4ZEbsuJo7HBTxqGXAmauel10jejEqk9BVD6YvgwhUDug3RmhP8kxGB2eCiAKsk9Ork59NooATllxb045iB4o8dZ+U3XeGq72ADELGGAg+Ta7tv1SOwkar4PtLAETx1RM1V791de6V7JaX2/KCO0h4jlerqIrH9eNC1NPSVhVuc2p6rarL6y9QExUycDZvZ1W0AF0dOUSIlSZMIV8GHu9LdGSSSut3ROP/tgzImNzwgJFyrJgxKzWN7nhfN5FqVhmW2sSMOfADaEAB9o5LbT1Cvi8Db1bHu+t7aCD+oy5FPa0d9bHpRPNahEJ8kLBkzss1DvxZeJUDZoPLmNxh15zTRCbzRBHSFJrWhnD7PLf88cIc3lfmeyevkXAMR3R3sOXvRdsKJ5mH6+iCt/xZr39dMj+zO9c4XYB7r7C2rroDA8sCgBp1FC1Keis8DrAxMamB/VO5pSYR0t5rW1Y7RjUiGyVw2EfsoBG+/aeSO5MjadlFSdHaBhTJmDqXfXD+IIqkMHojfAS2QqXxbAyfxjr0YGS4pAFuwb5ey7D1a+fs+RwaxP0dK/OecEtRQd/b5YfPEcMMql8MBZMtnoAfCORihiYyQoe5/dyATXNZwiNcAKIfXnrZrly6qmMeW/xMLcOwMkEVsmCzrVQ06cGn51ARDTASs2HWHSJSDIIrElMUVWYG4W+vGjUG1QQAm5WwIxReM/P/DGFeZUJ0StC18m2gtMKKpj0RE2ztltaxjuASLZ+qQmo/0MnoBTpY/z+5hG0Zxq/U7ZpYvcnifwYNOSFEklgvanCwtmXfRP9aED1zFJAyuKHH1TJvtCSbrZfzYp4BcT4XLdC6DsJMx0X5b/h4oXSLgkkN+LckIsiX0YPZYqG7NOQZMWf/28dXvxmQ9uWROkaqeKSQXgma99oN9QiWWUeMle1CyZFikIPeo7mUHS1yLkYysij7MrJeaGT4I6NTi7/LYTDIYAAdq7cWdgor7eA6ZCRIUeE0afeDCvaQhn1WdPzaZN+odt9fC+TShqku66IViD81RZNq8FBjaHJtNapuy9bSGPsOmvBQj7yNHqMJwyMx0n+vxQ57qvXek+49MM/EhFYcdJZ0NmA9miKzQJUfGdE8GsyWpPflEgR9Yhxd7IWjiWnck9zWZP1K6ZaQyvErFZL+qiwHQFZQkPDLnj7UKw5PtqFlPHbDTJH21gBFfZ2Di/m4H2XGHCAFJLfcBMN1zZ+kqZrYdc2mVtQwjkUeYSs+FifElimaevQFpUOkNJwL8Ss8bQHga83kmO0H1podPeBFcmnqxJxuenMEo0PhbHTtkYSllteablxJ4wInIPqUIzyKl2a3sx4mmKLSka62/Rsws5yGqD4pRW75asdCHIXpV51o4PZY1dJcw0r4QAO7Tif0nx6JjTxeoOhK9OM9CUA1nQGFqk5gtfhQqLYcBcwxhHd+8o0qGSBTInf4tyQCFkUL5XvPfYw2YTZ/9ZRYuxf5xZHYRddP83uywsr+aPDoJV3jOpXFzaA35whLG+S3U05Dx68KQasLQ8sfDsW6AlUHfmwxFepVGcMJuTTzf6vq/Yp8tI17GD3i9OJVD898RsIRc+84CZPQMWNKy9Lb7kR16S8jT1dWE6VhbuSJKiu8D3E0n+X4LlDTx3EL/AUn1HaUEltuYccXgWWQR1PbBmAl3ekl9eiMS09/QAA/EJOpY2B38hWflNPnHllPa2FBqnu9BZVEluS5zAIW2/Joqntzq5OmXgqNGwEDn9pj1G6Re7u0p1cesFcpnuD0FgN+3brHXph4EbeGZYWr9BTgUptOZ4MTCA3Z3MN/DU0JgQooig3ma78rFPgRVXPo95zPM47wsXiLnd9eg/8OO2Nw/hYyekpvyxBD6AKcBXvWfTjox2TIOpk4YgBChLhM3NqqeMcftSKjDpCSbP0851qSag399QlgrVFsFknZ+kcSV0w7PVGkneAEs9CbulolyT/K74eJrqayJM1ziUf7HiVAZjQmPUzLj1ijvxKHYlnaM1tQ25p4PNk99hXZqtivh3OUDGiBpa0I+MhTFbcw6oE+84XWH7EsETsman9Ewf6+hEDqXMbeZUP8EJMkDb3/UGpmHeHXbOAGbOlKmVBHK9d1I4HP9pNIp1StnAQDwuQy/AbP7/TtpbSdtG+tNBLdzN9XVrLsfiioVweFr3wOaVugN7PFshO1YITHCkhFsNBlMRNxiL21r8jOCyCHLGVBmgEByYhcCspTwxdImlE34pBESkk8IDymjLBwQlPDF+ZNBpNkOanBzA48/w48TmGgsA6PWdJ234H8e02atqxFFcqpBFKmgrP7uoaGsD7GHxQ/j4b9sh/w/PlUw2k3NtFBUpVXBfemDeEcIFbPE6WJDuyOOQtUzD3vhFHf8dOtzD5NEh57oksrzJ7VUQxii3Ql53Zc9cIasI/foNj7L/2z7OGVawH15c/1yplrRO8JGEB9Oi903LDje2eyMP72xqSJ0v+FsCupMSHR5nWvu2sbVrxRkZgCTKRKk3yrexIQPrYuNb2tZoqUnly0yZ7OLoV+Dza/HLvsX71rtBbbEx1npPQA3wpHJ4/dJQ0fmCOPzVq1N6d8yWR1/EaE/+X6bfoB4vLWA/P8Z7/8PkJX+ATcgs3dyzGS3Ag3//NZo0WjpMtjIVfJ3eR3fL/axr/ea3FfkvbvIPG10Gmvfkk+bTZhW6hdyV1/Q9hi8pIGbJAWq8nVST0Jr0CPFOKYK7EK2wAzrM6nxYttQuB/qkmYtkFLViwi0s3Ephf/RtbHiZwikw7JSljJEygLGpP8/ZzIt5U45wZdWXhTVd7gk4MqN54w4Dw/UbjyqbH7tCRYvNj38IoG0RxZS+HsxziL2uoH17/N5sT2BvQZBlRERaHo8NgHS7eXNZh0rjkS8eIISzmzicb2eCpfo92owvPS+u/DqlMXiGDUZcotX7kv21bQSmGkQ+GoLtXVnRdkkL74ZDM4eDnXg64Zsckjkl6sPgufq61yL6E+WZJoQHhPEsi5+Ju7bUTB+VwNVg0u1LO/Smlqs0UEave7JG4x6azkZqz32o3Rwjrhpbw/jpMuPfU+gJsF3e7/xqxfDKnYO8PweB/QQMctQLltcDLlPlWVUbhcUEvEgG/kr34kq4Afr/kNDHUbgJ4+POPPJ/WC/ybwHfd9lDzHaSqw3bOl75PEaV83XsgXecNDs8Ysz8+50RQBg7HgNQFmC91H142f0HedBgfMEFcF2bwgbA/B0gdZzoP9X+0+Lj4PeNko7Fznz0eOmjBskQTzky05Huf8U41tKuXopC1XXnDlYxPfqdg/ijWWClUG2Gs4IBSIC9q6yC9TCW/8BiNr312C+vFNqXAvu+99eAh2HQC8Pk7ZQcaWAFQDEbtapk7wXfE2GzZBhVSKCb18hjQC2jEjESr2kL1GUBDxV1fHoYgcyKEBMC1Kd+AdRNOCFlL7zwYRrWM5G1PSConBQ8QpY61j63nNVJAlEFIhD0E9t+RkNMwwU1/7Ev1RUtW7WeInTPxEUvBdM0mwmOw7n8wl4DqdDmRgdK305ToCPnjbJmwlvi61Zx1CUJsQYuNnx1//tsUsVe0oLSGSBVE6NarxWmO4Pq50oRUCTJTeY89diwL1Ezl33alJuoOrmS8cTpKoPTfJJKzhkzY785p6FVCLdg8asb2LbMTqbjqqjUh/v5q89mWq955gyqvyKd4rZIPTzv9VfcJhyXvUI2KGZVm4npy8aOmV5OYPl9lslE0XZbv3l33cdYuJ2mRNU0PqYB4fDXstlWD2r9rAwx4vreaa5J26e5IDg+K108Ug7FemKpmrMhd9T5d2M/xVCQZSV7TkIi88sLzVW1u8bLR8u7TLoC7xmnqFMi+VrR++LuAsap5oNzhFn/YDE6teAquHUzzve9yxtaDXTzV2EspA3ep8Hd4ac66dhbLcQ3qWUJ/HvWeqngNssMl7R9i4YxkVaYMatakUIEUbBkeZJWErd2Fcwz/P7sMR0MNHPrONEsB+3blhNMR1ZmmfiWyVRoUFf8xMNoDyyAU+IjoYbc9PTO0jggeFOOGpXzT5TfTex/L5Z9mkCtJGQW7CsuGQM6sb08NyiBxhVHymaFyQUGcuBTDdEYCiqfuolbDX2l6T/fJxW2Vz5z3cs9jEPU+oFIm1NY3tgHi08vEH41K2StiDatc47iARITM5iWEGc6tyr9fb279rKhX5sxHCXtmZsZXCZYPmfFeZEvbtKW6xd+rSA9/Ow8eXECOC0N0IIfGZxLWyqSDpf8K8AJlB6OqQM7K3hHF0ktuxqJK3U0OuETQQONai3AI4kCv7dHQOoA0jKXnN6R8WSqZstDZWBr4ni/P97MMQAWIIJjSkAJ7GgulU39G/pne5JURJFiAXXekk6b5Ob2JZFxHkLdi+kniv9UwgY4RLxoYA+lt5vB3oEQodE+b8qdU2Zi5kHgonFqi9gdoMiNfHL9a2sKDw3xR2LZR5sRN2ibhOIhQr169I25pKkGpSjvGbmvwpIzPQK4ZBevusCTQc41CEaOQjsNfKXxlLyVnb80NQpiXeIAa6NQcH35OOX+efg5a6xKrWQauOe+FJ1w45b9I9QX1aWvjnaVcHJiGQjMBQ70bGo4xUAE+ZG11d98VDirwi87epHOSdChkZk5VhNd4mrDPbHWbJMx2mgNIcm4dDWwIbUk572UqHqIKDuUvNRAPy7flaiwBrI4WKifcXWNxGtyHJD22RKsrxNYLnD6IVKlWxrZcsJ3sbd5SAESMyBvSQGamdIbNdPZADcvBJW+TG9gbdMFfSglG+QuJnA/AXmXLv9dKhpSsqjFIKJaYR6dsGgbJ1CdNAbfL8EAtz+AcZEQxshmKf7RkAu+YQh+0t8pBF5+ANV0Ok224eS3yVMmjsPLIhqfSICaPweql76+z15vEpRLcwZgsw25rdRNx8TELu09UbCpbMxXePwMkUhG1LiC6sPUAe6M/iEZKY2+n6EUAZnTF9TiAtpjZ9VQJCA8LNhsSJBufYivM+7TK3OFiZM3I5ZPqCtFBXU5j4Fs3VfiMmKKM3nZFvuKCvX54svnLFZZhV6fPEUuy9GEjLlLTnMbafGyg0l7sm5zriN49BlKVn+SoiU8Pwi83OAWutWh2It532C18rnhQK9HzcBotSvzK7Yim6l8XhyxKJ627ZiwqaoSrvdc632ju79eegCA/TFbGMmLuNp2YQv2mtzwN0ZUuy2L1Ess8jzwp1XavmxfP54JAhaoqPKTtuK/gjLOkm1Y/+qpabIo/SoLGYFfPk4DxLd9sTMG0n+phZ1mYmCNko4+IeQtvWBhDfgEysTu9CnPXih1IxmKlSa7Na1JUvk/1lu7lkRxsGBvxz4e+QVCnlHAIk3pQrjkoPcBdz3A6p53pwb2OoG5RQrqy2+TbZ1mIeGxDGMNkOTkoHCS1vo4XCBBxdBE554zttzMC2a8We49gzb1TFy7WpH8umkFDV0+Gw/QbPDx9kaGblmT2rGc8TQilHnUhDnGVF6rjkilNr4aKV99T5Kg03REsmbUwM7nNjlCvojPh4mBGhEt9/UKwmr89sxv6GAPmYUz3Emfopx4h8z6sfIqJD1nExhskTSvC9kyzMC3VW6Q1R6Y3UgBeETkS6GDgvRce9/HloPSSOlhqoEtkic99HXmKJnYpGKff4gMu7Q39daM2lKlrjH8h45hhGX6QJUZPmwXBl3jhdFkVRjQIgnzgMpQX81eK2CGAAy4SkJIDl8UqLhvfhfSQrbmxcWqzglUFF8RF9JAOD2gzjAdhdHsTwMwI7Mnx1wI8455V7PJl/UzkIjEEvsLZyHucbYN+pV/OoVuRB5OapKZBaXBDvQV0SjK6/dESSyFwy3HB8Fg2aNx39qJtTX5HtPBZIBOhl5/CWSp171zXZI0T1qYso3TrjxIccXYjeQZuVNCdoTiewtwdVmJ7W4qNWKmwaqGaebpfd7WbxnHvdt2pisGdITK0bOEvhLCcDSHMZJ1EUpCX8Zvi1F0Q9wfbRH1VPtYUuqMx7/TG/Q9FTbqfjcptOdLWbLpHJDvHo/8lC9fkqwZ6SIyyC6bzBOJJaOAqiVzNU76fjh8UmX9pw1iZTWkIVFTnh7fSAW5xZvSYiPElEM6SmFxuulLWDuXrMY2t+/HpB9U7Y1PNguTniMcTSMdg+T5Cm3fvKPYl/+ifyl6rRnY19GTIGTHz4SCdHqrBDtooJbnyTHmnTdN/8iXEK/hOg42mxBC9AIKCeGtKIq2oGEo+hUYRjZvURBWVviTZvgLOXrxG77NIRnNuFyL+LvBNKxVrCKqgL898sV3lwrF1dxl0FhSX8BrORxL6K8CZ7xvLJpqAO9NdPs/r3YLlXfpn+2A3kQDfx7yA+l3tvYqNhGRouXusc3MPOc0QcK5CuNUUpwPrv6TAj7pZqDGwm2yHPCgPQGFJmNzOFkwysHdLHSvfQZAln3//Bf6KiL6h3Dh6K27ovvS3Mtx46lCIlCRuZ4Y6cZRsGPNLYS0mTgEfNt0W6UdlYM4HICFTuw29OfCe2IhHprpWzYK7J47LtQ7xSMjHNC5x37CdTtIBGwJ2GoqaRNjuXW8adH8gCQtrI57+yIfizDXeA0ruTxFcTEPOXAyhNEk+zHiSXu1IqWjy++vrDEyDW+SDGBLBJ+22YRxIL1uTsJLMkFl+8j0sDEnX2hrwFohROr4YUHau/Rfuv+OVQS3ZGRgTvv0wZ71JxHzy/AfuGQxFvgDEwptMQXwpRSetNB2v2ujMIRbSoOztXVUJROUCmp8DAWxXvo2KJ1wFIDfoynxVhqZtN8RiyqLbgtqG9C8i8ivBiGKuEOan134qnEEzl2IEUJJI0FYBBchW+CPtZgx/jxKajyt3pmBslX0hpmPZVcmq+Az4hEqho1ptmi6X0Vojsi9LdJI9yAmHh3Wj9u3kHhIuQnUiQ4S2zWJmvOWQqWyYvy5rIduEHiOCn58CT7IGedZwmNg/hSNNHOND//Xtg2oub17lpZtyLsOB7WSJ/PTJETMFscGE2kxk/HCcYByr0YAuGOlPycaHvxnMD8rgwVSZfQ+ufx2udUujgAxHA16FUeb92PR0zosw8oTaLVEubcxrf2egsoW0TD6tOuI6QnseQPfG/PvaRJc+G6yTdA91SjBlZErMy0LTxF3d2SE2xXf4GtM0ncoUXlTqbnTasQE4ZF1BSNMIfcgrdprPwiT2i3LVT42U4WOkxnkKWM0bR4u2J8wi0vwcvtTVU1m4MB5qxGD/We8914ps1s18x32MG9xQrFE5hzqK6IasDCIubqLAPIRng/9AIpJGndAX5yPHK+wAhUw8MxmVP6ZWmZ+Hqd00N/f8mY3VHhzzYj51igtEWtfsTBB8MbeWynwIJeD7v/gb1OlitrPWDjRjqxUE+h2L7+haVD41n9YHKK8P1xYbh1m4rYDKA1g2/dBADawFkhFZKTiXyRZ26GuWnt2T4q3IJZY7kNZi55WcPx4nGNL1xMLLrfKmxjZ4efwHlrHY/YA+A2HTCqliazugWlQqFAsyARjMFShSwxYehRHGjVH+H9SBUq2DYqTvE0gZU2sV0rmdZTforlVmleEHW+LcifsscE/xHVwPiKXUAYZlz5oOKLdCi93t6hjrjAMWsCeOIzjERYRvGNnAI0BMejbHkRacW7HxJCkanHB5HWX3AwicGh2PkVVgRYK49U+1b/pAx6+PvChQxI4ZhV1U+8ryDAFI9F5N6TNItojmwa9S9j4LMRTNxHcMMRq1008cS9e7G/mfuEr17WycWZmhFe1oB+9Cr+HdAnrJt5NfLjQNTLjl5tHS6St5sIRv1yyQ8t9pdHib0kc07VsmKYJE/A+ZekNYfUIzWp4DNrOwaqtLlOuE54IsWehjhaseJFcXFyunJeUPGoBPoStdZUjpwLP5V5sUrMGQGry1ViUD9KMDvSzYXB7X954zj8l3EH+svkU8gooDu0v0ZDMyy4udaH3LE26G9diuLGLwy/fBRDxhoJOEvfaTpwhQIxFsfVnbjcUbFOhq0jFT6TyBH5eReBGpiFn4JMxi+9yAb2sLMCOSE4BZ12HyLkbTN+4flLKLQ4DHAdedSuESrKrv7isZw1r/9RMKwUY2zZk0Vps/PyoyXi/FPiu7SuDJWEleQU7n77lAk7JpPSHlyn9aPkbrfDqG/PiWaTapEvh2kvPuXrLxR0VNdvVu5upxVZ3rT92nytQT8IN8FWf7tJAhZJtugg2objtSO9h5fE24hHc5ZBHts7Nfa+FpToSQPyrZrndAySX9Sq2SOPOKMbi2modyzhOEcu75DTfDHzGW79KtV9I1dsBZzPmGa5EbENCEVBVWpopziG33+WXZperOMZRINVMSh4pDHT2A1/AuQdF8XJSR3Zsc3AC0+vigJT6mO0dcf58gBtnzIn589Z9NP7tcIHFOD703Bf6NlIW6NzK9X36l69U6ln1pd/UyKTZ3EVHfaMxAAzkogwkA0+5pqCUg+lP1ikhZLxcUihoBFjKNnu8UeLseGo3P0ozz6G51hLR0EF5nG7Pv+bLGLiWzJRL9v9sfYoVrNB5Tga2ZJhDyop2ktF777XLpOOu3qk9A07Yw1radHnFI4RQDq4TylKRcWMZTcEgVThKUAC8/waWgRnLhM0jz+pb6SVWdRX5C8SVKSgEC04+/O8iHsqgf9hyqdGniElCo8iQrSKK7TftB0n2+cCCaNDLbUvf2SdlTrlurWVAHtxzCDzoSZsXsiqK3hllniFUb30swlv4jx1SzLFs22F9CYc+fpqm6IQp5qvCwT1AGUzrfiYLTljoJAuzJEqkBnhL+ZWLX2aDOthmPMssV431sfi+DSLXolaRozJP+qqJkzF6ob2/jxshfTnOKAG7Omv9H455K09etLZd3vW0kd4khSRFOtVYGqbf9JS9vYb1e7G4wWKexl5wx8r5wCccr8/g0wYwC0UDf1IzYLAIbfy1+SN6vEASVxhRpIK+E496DkoydoRObPQx3kZ1et24cQ6n98N8LraPv7bBWWCNR+d0flZiUn0bj007vdXAARuSz8HK1kaiEoTdNpUS2h6nXFIvKBnt8e6LeKPZjkS22OfE60o3F+LtQ/cMVuMi0IEJcPUgcoc4Ovn54SyQdv3YZqY+QpbfyRViVIMfjXKB2vMz+gsJsPuxoNw0qaLjgvswa3PSxUWZ/PdbnD+m2Trl7+KxAMq5TC1+ZtPA6V5EW1GZXBUQ1TZOpwRnxHBJUAATuY1pqpZWvGLGGvuDLXvBYseygp+13k2q2g/FIqmUH3oCRZgJaromOazS03vItsrTw62jTXjcghjo/ja1Ma5IXNKecxUO9xj4Dl3D/CAeV9VukVDggclgpQJvcfgy8WsjbOSjfocotfVoEFBB7asbGnFCQu+db5EQNj00Q1oIFApfvN2DztD0ldipgU6JBSGTDsH5M6+5lDXlAJy4QXuo8vP07LFd5G8PoxeqXRbXG0RpZ51fR9LwXmGiemwhi7QHFv3yIPZCg7UmCzxXFZeH63OYYqcNXiTlo/2yCeFL54GoD88P62IT7KrN2KMmKqt66PMNGkXTMhKmxkGt2UvpyYoI0eF6EFu+vgaIQnT0MondGZ4P8MY6Sr5DaJb40/lGmQKGcQ68vUYRgGOc9JHByangItc88N8el002kz3mt4r99hhcHvpg3XN3P0N2xKdVj5Xrs7xlLbvjJPtgOro6jKivW622EHM8KLv2FbvaLHlYM3hNNNQSIzTB6cm8xJ4H23IRQg4ozFPEi0yhNUo+G2zurMutAcFO73mO1mPkgMV5T836USEmnij1gY6x73MMDWuQ+8JB1BN0WfPKoRW1MCP+KRW+lyX2P5If3JQPlniALEIv8RXfRihRtDs5wU2YBIilvtBtvVR610cFDTMwjMSvBR5soMErj4vTM+zIVn3zDHl+wiD7EI0vnUFU6MCPAozdpr4MfVkDeAzz+bsP50AmP3K3mC1H6CSNHTFN28b+Vnagt8xHeM1UpCbeEVkBFklavEujM/BmN8NzcGEeLPtRCtITEPBcoce5J+TPnr0BhlkPQc8TqQ6khZUT7+Tjs99SapguikcN0+3feZclbofiQqQQdq0T17Q8AZtfXCP9L9BugeEqyQ8Jkk9pj7niN1tlmuPulRKzH6AJZboHgAxzvODj5dg1H3lk8qAu7dpYOJ6AoR9R3OOdTr3l2nxJAPCvuKOsN1jPxr9QKDAtZG5iBAGZRWXOkq5mLOT0+K54SZONcU3g+WkGlJWDNumeavR/G5Wimkzx5tritzFBLg9eahW7ZqntFgpGKsR1dH4+p3cD31Kvf0OqokpkUCSIHDzJdG30sVx++Y6FKEPgFpRHCNB+cqMM/chf825jADjkjqKJCKcd0Z6lZvHnPIUg06LCMYVBW4+3ojyCXbG3iHhkHXpj0uvBmlQTTNondKpLNH5AshGO2jGNFOQoEWixn6Hh1VqBD60QFaPiYXjicmvdWy3+118PQ+3VFdxAMFc9KG9pq0/ZLtg0Aa0f/wFgy9LBEm+buGpwjio3EGU5KlZQwDmYOvplB6kszee0KQrmFE05nER+ZYJDCvZ+O+KyjxurjYW8HG1CbXaSq0idm3XdN9S08peY3YJVst3gVCt2+6gLzhVtMCnvQ0VRBGVrBnm4Xl0CGKx8zS8JqV7rlBKH8yEWiSh8KIaQjIdjsG0lDPN9g7HwixS++NEcoHBNm77/yWdZw5lSikepRtkyU/61IEq1zzYeDWkgoZoGuM70/nZwNrYcaDvjfW1GfP1Xuo274egnas+qJjpUPrtPb62f0D4WRyYnB4ovNxmYDiMMIMQJH2qVJz5HDVGpuQ3rYRC/Va0gvW0Ah9QCAfiOXbve6kaU1DCah9ok492dU2gmmVKfED9jQCwszvMUI3nGPdbGXT8qQpF6bTMEpUQ/Zbsdfat35B9nFq5SPp/RylpPs1V/640iPHrgql79WedZXCjo6y+iCE8ie6qg/IeHk+brcDlN+/t8fDvMl1ujJpQPJ0WuA9esG3z1sByn57IP1KM06uRIHqBg2YH89hc5/E//RXcXzuQwPAJJjTZlGm0Q9/msEFO+fcELShN/gJ0RH0CqFn+Zq70wMIecl5rrKGpcSJi2LgKtF2yFNFZ5IDbhG1Q5AYJZ3EKU7aqzWivZ2+EWCBik//9E1MpKNgllbD+yEXKPLz+p2MipWvoTMXjHuJ9llCEvYWZZBWeKRh3s7dDlsoJWN3CMMzWfnRIblROYVHXnykKmOGkhsFpnhhWTMlEqkLVwaQFWu2D7H54w5i6slYc4r6vLZgXAHKBQh9wDo876O4JiO+MuUCbSKz73TPCo1h0xqJchynLMVKRRVYd29ExG1UNYIxK4CTk5SUuh1t6G402CC0L107le4ND2KQf9gpd3YCmQUy7hyMAF/UBJfedQXH83XRLUG6sqiC0UxzmyyUL04MgNiLyLmnS8in9WjzNHVgpU4oFGC2awftwbseS23JghL+3bh0xkz+aw2T+58WUShLWz2hX8JUScn5f5NxtSr7JYBDEM0gIw7l8ndLH8eriDNBcnJFqr7qfDuQs1QDQYXZwWPnMe6WoJiI1yUQ227GzWBaqyeCX17ACUeOXFfbDbzTLmlETQro3iH6lLsttAShOXlAu1Qz74+IccNpvxo61xnr7Ox9URj+ZyLdFZGp3MFJKVV1xhGPxeD3XbniPNCJm8AuBpsx2Rlz7NQBsfFG5NSF4SJvqmv6ylFzMAi6p/U5LAIikDUW3aBb3wIIzbSu2BWEA1C/lIsSQB9TsBXUTX0YPsOaGCqm3GVJ8C7Y/7O8u1JLMQV+Zm1TcECPrfvhAJpsq/bCBMTZlc0ZLKFmYFbfFFVFYFkDR/j6UNj1yKmmorA1o+BrwVf6//gK9RpNhjMLYgSHNZFMli42o3B5Q0KoGU7kfT5YEYqRkTTvvK1ozjc/WmEP43d/eh5Z/tuX0A7OlHOlt5v2ECpcJ2K5hUCfI6KelK63DqSjGm5JXNSMEkCDmeoquegcXfWX7skBstNqXmbLZ6F7FABA6Qvt2RURnqFHYBiH++yiVNEEwIRO59JuBBSel3jH3IaSTZn6+a3SqgTkRDnXTXcFFdFwIHMTmhdejrOS3T0+WTsDtGuMfKnBhUIbhiQVHVthiohl40FkoFkGvxTZykNSq6398gx+Ld7G4neH1wp0KCuBRdz6BPh5geypIIWUergLPimnidgSvhYIWS5dwWRRVmGM+Pi1xH3dmcqnlvrQx2E7VE/u9pLznpFZUk9rJHtPCPtqxiJpX0Qf0Vx3qmHQIByy4ZWeeKj5A2sJS1VXWVVrIq6Ae5W3flsRLP7BuPSPcCu0DJCvBUiaCCfPhTmYLNf+eY5ottttOtb9JR6xS+KuPuC5bq3cXiV/KPMiCTBOAp/IWtW6kOkNQ8mXdhzCQEAbzziY+e7LvE/LUUi3jtYAwPbHYgdGJSHUwicNA1TGLAtbh5bz10iBrU1GphkVg3BD+b+3jh7SIoEzWoIYF0p4YMJFTzf6NcSBuqU5jZYH9mvamzWAbu1VfpGNbrF4T4SwWCCrTgt8z2xYIQ//nVffVkXB5sAaDY4VXe5n0geEixVzLfO+tAO5z8ih1EMurK4rHkV/72imQw2qIWSsMo3zH78KLf5YuFNPleYctJI0+HfrQAfSdBjgr4ShgroteE8SzQ1y5p8fTqZJGoc0Pni1ZP5IKrlfe8a9QRisOnlkAQP2sPq34Qsk9oDIfg9T8dGjYjSmjFnmHG2mhpFPTqNuMM+69C20MusOoE7n2C/mtcfY2q2Zp4Il/CvS/Uuo6Tr1sSmHVkGNKmGOW8S2acnx+mXX/EciB7SEf8ASqT9FNCij3f+i9k8sLXc3+uS+1lUzJmM7P1KA89zJF3Ia3q4lIbj84XSZ1IbHl1YEjVCt0SxzpS3uFL8PCTdCY+LbJLxr3Ml1eP7elQjrZur7nfBRrj0iZILA49/y6ZEkdbiN9EPPsvcc9N2ufFlRdpraP5J3cZvClcGZjCjGGRG4hIhAYeNkrbKcB7uNLocogwavIXCCwqB0FpxUoZ/sDff4smL6G57E4Cu0yo2qa1uzxbBNeLxyxvdwQyqXO6cdn4aPyOctRRtB02j/C5lriTDqki/TjISjIjN3YMmqCYPYgtQ6QE9sfQXfvS746qMdpdWDLzAoV9AJ6/dmcBOXZc6NMZcV/jKHFonGHGCBS/ksSs54yMGQWVW7rrIfeKSWWD1d9yjXoFWZcYB24zvkmT5k2QmuSZ9affU5YeP80oHMQ0//HhI1Fok6e0IErtws1WNXeEr5jq8SccRR0DpS+ZjRgJy3nyVH0x3zpUdRFb0WlJEbV3dboelYbSvBoL/Z1khaIVN8fhA2Eq/XSvTZ2t7ap7mMZ+Na4pTYiHXo068VvMwfHFfBYOroazvx1D9Xmr94y1wRvJHlEsJVDASVgQsziU5hmzrCH4DvCtZdeXzj2YnYwI9Lbbwlwg3Aw91IX46MuLwFvi515prDd1b/2/AH3BH93yATQnQoYUStC4CRI5KGFCGURtUDzTFoMngxuUnjwCSjB7xCfKVOtQ2dLjgP3SKp0ev04XgsrwrM4VNMnPiQP2QPnIz2C/UcR7FWwlyGiWLeuCNcOwkoyzlrfVeQsHoI9ZXBNK4l8Au3kQa/u/aBnxErFFZLCtv01grGsl3Kq0ovJmp8YtFu01LnMp2F4Om5FF/xH8g/Vy/PXWBSUfJoVWj1POldUg075x+X1i+ZUVJGmWl643dHCR14JAWR9O/2FsJ+B2tIr3JzJw6fenvq4qiwoX/R4ggNiIbzfPfzyrVPy/POVP3qF6ypMga1imzwUC/jhhJhTbY8y4SAOZWGx+Co/t3U4VKydmZuAIR+FRrjksfP6Zx6aw101+lI+JRPHfTJZiWZQAf724FK5R5EESEKVjzR705f3nBXoiMUCHtw/syMuMD4L3TLBLTlfiBcEIkc2EjMUHo1R49jX8/t7CT5+i1ZVjIco2fOUnvm4RbQQkjCPekGbqxZAP/9fJW3JaLZyEfNtC4q4W08d8afUm9Jbi/UkNZG/bU/wtiS/op+LLKNWoAj7g/yahNRCCZpPNgWvMmwOsWIn7ezwsYmd94vdyGj5ZRPjWzudQp3C5zx7ExV4nPYTVWa1nf7S+ph2lhw9j6m2t+OBE6U9AxkSg/nihTRA++jBXYSsbZT/MCJ/uByWFKFv1ZGwZ2q/KVoE94JU/IYvaxyPprZSTkOFErc+iLwvgKu/tETwEul3eL+R/ywvuyQzzgiaJcS+UYRGmyKrKlHkX9CQd0zLQMy2rfO6+qlPKLVSF+ht9ZfLP+HJXc6fih4xBG01Pe6SBXnt0ocgh8pSPLWDQoLDumCKwgGd7qFcpPwi1CFYdAMNgntVP4b8tvNN/UiiB+cCcAN+cWnWIPr3Vwo+BJ4FIjSUsstPni/TiFcgqTUIdMltmTbPi5WnkzOeQcKnRy0efKBH/RIF5gKEhW+drZwTS5lkl99IcSeBPskLGU1P6B58aixyZXjqkwqcgRjd3SJrIDHDru+K7BoFtlW6xa0stOaebwRXYZ+cbng0XTHh6dDnEmpwZnWHK3oegCp7Gq6PCtRc7oDTuCiY7fjzIZ/ZBPhVKhp8wFXsQ3DSpRD+Yd9lr2EWftY2TaIX9vgudWiLJx9nahZ8DBod8Z/2ep/EsY1DWnQ/CKnp5/z4ntyO4aJ7+qS90hypv53AdxK6u2SHLr1YDpFBmIFeUIdky8M44N2i/cpTS6khzXymkXF/NYJfDuEBQ8lDdVBln/aGrpjUrv3NT8sOWs1Hwsvwo8hfHhwHMWZup//1YrEgiUonflywBXE3VHl36qtNbcw9KwySf2nUJhTG5m20T6ZAi+XB1YC0isYVEpyppmEGn17iGBjk5nMWzmIN9SRXIjUGkhDF1fm6tyOG+QLVAqcIJM9kolUxTzlHkhgr1GLplHOGRULwHDkowU/W/PnwurNcflM8naVSD3v33KWZvBbUHlGnj0YZo6eG4ltrGls4LZaDF5Xu+9pLYqwbqJx9yj5lEiL4cbZXGatp+1x14SyBH5tXy3rbpqX1Z3rmtjfid15/BMp2EpK7daskVe75WgKwiMP0cxWwpMdXsxEZWUQymu+488Vt2MprjXuiJlBc9wOggLItp+aKezDgfnreV7jZsNDa9PPqeIHK/UZCgO8CBYZJsyp5wMfQT9Qp7CgxZuFMPKX7fJnlduQOjlgF1n1dtsIzibi4E3KMbw73k5n1pvSAEpq6f6dKfijBL3rdhhloQyzd0iIFlOxTb38+qvmn2gyaSaiuKzyKuil5NAhZycZ+6Xqe/hczsD9OZEdn5Qyb6PI3RP2IyEJ0j2CJ0QLF0+bOy+fqJ7Y37yxUpGVFv+Pw7kdF3bQkZBW0BW45K8SNj0eU5DZsALU13liWgunAno/aMjXvtPGZ9ieJTKn9Uy1ymQ5gfEOaCmJhcR+3rXG2A743e+wK+nrZ5dvPXCJIphPZSAomuhSoQqaDT73srnh+R/rG5Eju+ejdRuJQtbg5/4YHGSMAoOH0MW77Kzz+3PuWCKqt0QacAeusRHX7S6nfYbXMunJfVclVQefhkifnTXreb4hiu3Mlkf34ppMkZwyRwjxyVTt0fa9jdpTCFfYkhSnDFNOl+uSHAw8uOn3pMsVb+jAdyplQxsJyzy8WEarSalc2kulgelzRVj0feWnTC9vkLHw/10l2h/XaT+EeB4Vk690PCwnHPgywpe9CAoh2X3xo6/QfXcPqD3g31lLRhoK7mbCZQEnIBFLVm/X5PkJPnwS6rE6M5aCm18GbRtacmMKUSx8fz139eVkI0ESOxkiYBBLR1Z4dMXoMz/aaukv4sh2XfqfuGn7G5DLCEDs0XlXNioDnAhwWJefARngretY1KSFaM1UUIY1eVKMT0NVkZaHPiX5M6xAx570b7UTxBI1B3rpO7BDtkaeROvgUaQJE5EL1VCWNuO3sdQ11V40vydCeVxG8qQ0s9Ki+B//GZA9dy3gX03hJ2OJFCyQ8H7w4VQjn4dCpjZAYqK8o0QY0V+QPTuzegm3ETwcmpHFNO28Hqkd2sdrfPsegdrrKhgZtGlanLJrNuwHyLqT5Kg02jhOpVwSwd4uhDK2Lbems+/qw8Piu11Y/HcP6BoVWtZrICx2nZeO+NzESAbvlnfqUJ6g1CZHpdV6gbEaet4cBViFPDIjzFnSzDeetKj+ChBhzWpw3cpwTAZSV280wsjeefi3bSV5LgfjfPAoEfYilQ2YDGzJD1oHHf5UZ02TMIbBpGvKoXURI2kJOwQ8hXaaJDOuLPdbhog9XFom4gfx3+7DRV24d7xQuZWktaOtIIA8gbLi8N5Fxn2IVeX6y60FXKN3UJ5v6QCycS4xua3GThIRQHCWSLyBGHxvJ5CEIE66i6QHWYqOaWNZzDRzkO8mujxeyCaKZt4ZdQE9qKIo2V2hzoxzlmun1Or2tf61TTWk8BZ/2pCuB7HDj05qsKGTYLA6f+qsFvp7PIaJQGOorSj/P5XgBR09jHHiGFJRLPedUsT/62NALTPkWpKeHFcSzKSCNuF2V5cFaOeJuDwpBY+TkJlKDbop769U83LRv5haU2xkM5G3K66RKJG5xaglcep7rRGF/jA5nBWhTBQ89Hw2UYGKFrFl+CzkFLKKBeXH9kLFYumJM7aytrOvUUMIYNgUHpEw9lxs8ek/AK5BRC1goMgpjhbLDnipW2YNC2+IxwUQqfAPmpwpaBTcd3d5SMSrVI1sx5Y4y8jbl6x9WD6h/bW0dCTKp8MIuRaR6Lxx86gURX987FiU2X65gxOW+6Cry9MNkXLfuztaMYf/nRwbYOiXgrM1oRRxFQcrQ/pEiVNafeeKZRDB7LJt3nv7Czp6+eqxB6XVnmM7Mti6WkWyPHq/kiPR/pNZKrHKtdSCu5iChVd+NjtqO5BTsxpkgnM+DzapoBe2GFW5VHwl25Fpg8difFAjNW93Eejz5n28Ac/XopuJqdbrMjHby+rhvN9aiRdTGaqp+RKQuEz+H8MV4Wix5WpWdyM2yVAkm6zv8hjy/+kmlMXIIM4lAAOGKbp7AQM/w8GortaDshIZZ9QgGdsTAnCblMYseXJqGEreg68jNDY2oWdCVVPsuJGfgC8HskRTtlZCks9B/f4FIi3kIgXxR+GLPYnQch1jtWJEVPhIktAahGmkhhr6ZeSGgivS0+PQLobqyXmFY0jdweF5ofeRR9RzrKDIJFg5KW9iqDHSX2mdDYVHBtdEE4JsuNQ/73qJI3xPqr1+qktf8ZD4cmZDVP8owLpU+a98zfqurSSCWjOvAx6iBV9/QniWKa7241kQ2hr5JMjXWrINJrgaD7joN9l3eEgufuRCJnBzM7vnMBi11DKDCa/XSVHfZ0lBXV1uQECNpcr7zsOUlW2VCkv4Z9dxL33jlhhs2vDjjL0QHmluQZxedW0psQlK09VWDmADZpR86dRXB4jSeuwy/FdjvAj8mY7gZyNyd7sAnMEaKYLW0TQGCu5qNWPTtzxh4crdFoRf3+F3q7ksDc+snBGcj6edUgzJxhyXN7oKX1qKJpDXxuTtnYOTsC2EC9q0DOgdJsKgXX6OYwvRbhqtb0uaHNiEBRTswpvfkDYmOI1HkhXxkpPI28r/zaAN7amIrE58vKrDjrftIXuwZBJ/5BDXtFCP6aTBEzUFbnOcVH8fz/7W3yVbTVWbqnd651qb81szTRhETJ5VP7KGBHSUZOlD0T9jIHGJczWoPQzkALyWcvA7i1akB+am9pQggbBOwoid/Y0mKDu2FAxkPRP0T0K4wjRxffxIUWSmsP1rHigY2MZ/7wecMaQSZKHGiarlmR/CK7KpV9Vvi980LZP2EvYdzzMH5MOlPOb56yvMAjTtMcgfiQxJFOLwL/Oa2rrbNI2B3GeUji9rJXbtBNcTjCnWkVlZ2U/v0ivduqqf4P07RsLAmSSTqTKU3ATLaaNeMhBQtySOnrucxGXodVey5EUiwhWkW8rXULkHQv8wKokcl9fSkatqGsfEaKHdvImk1JbX4kq0o43rSY2TubPD8SYS33f3J5OxqrLA/4N4Cyz4v99LLh6LqPG8y8GQ3/Sc/2LFnU9P3WxrkXXundbAsPwiEYAC4YrtRG1kV9Xrp+A29dlxd1//+bnaw2VksrwtlGc/6Vo/ftpBhZLNlH9UsMn1pQCsVEJcmFpFw8wXhG7pWZuLmuVpnHRU4XinE91YNu2lL8gqfFH2AIPhuGVGnlLuM5o9borhyYQR9fd8vSU8sBRVkESszMDnvE9jXIkrRoA/61V1vfLhFsjF5jla65DBIgs0dE8aL+7vR2vkOMDVaOsu5T6xL1kIYAD1yPRcCtWQ+bmWgWc7C/WH+63l/foRaG07cMld1rlj6BcjeOaq0//jPWIjvOQQ6f/AXv25utDlaGH4XtCc7ScI7+GkjpBrUcQ+WWqmvGi+5H9Mil7AD853ZvumviMMtcCnZo3LPCRIyEmzV2cnXxHIcT2HZ6KAgQqVHSQrKwt3fJ/Gx4ixkU+cdQmQEQ0LK/poRs5q1OSQP7tFX/99SmWXu8fEKN425ehnO6SfdfWw3Tmf42wmj2iW+hZK4tyPgO32vvZSmKKPBDPDYXsSIuOvSLk31fedZ0qArLeIM6z0FcUpw1c+jP0rZJeFTXxkQL+wg71Wh0AelBg+YTiuVUd1GvoBsZT7yWlE0Ul7txXRxABE7Ep4X7vJige6trClEwDudAJ3XEUKPucFgNpWkIWtU51o1TmPUHXX1Nw4JWGxx1uJMT1qi2xfUvdvrg5coismaikti04DeIPrSFe+gyKKGLuR4wP4i7CTSPNyZpgX0oHROOXjtTXCpX0z4WXCROFx+aWlw8MP+aA92zPlfM3HqJq8Z0jyvPbNxryokIFHbzUdK3lgcorHLtwv44mW8kg3QOu9nN44twA5+GuJQgUJFoy/Vgm9xY36WwTR8avc6B2fNtCuWImF6Yyhoj1w1o9MdaRyYQaRxNZuTvdvw+1ifqPHKMQ3QAen+6TUbx4dfk6ktcFRXCIDVX/MJ4k0SJa2qEAqqY0ilayAg12FHgGu8+NYT8mrIhE6L+5ftFXqOcRL1ZwyKJHsz2kYtRZ7wbfxI9fxF/WuwZ1A0fwv5q5wRAQ8Arb8+IsYdnbG9JS2lUgNclLjyj2RR0qLHy/+TKzYYVJEI1eTP6dh1RA7QpZlpTjcq7w9rGPD+sT55fHRM8QqZAHZ3u0pDO5ZMavjEtTA2efhaebD44/OZgjE6P1bkjuAVGA5cTAqsikc9lXzIx/g5ls887RO5v1qJwjgfmsqByKefDbAKNaoildxFu8734sdFPe65XHblfcVeiNNlY0ORTb453pIw0BDmdSQVf4IgjwNV8xHeax1GTQdCaVQ4ipWTihcdgFo+jtSRo18DfGS+GH8OPh8sym8pvHRTOkbfZbYEQnqLO7I1KSXYbEvdh1+lQFSmMTnkEHeJxxsFUJ5q1SxPRP8LFHkZux5SE6AvQ516x3wgau3RSDbZfiKSIY2he36Jyaxy2kUnjF6ujOG9avyhTQxgjhBL35Irgq3dzcKhvBAa94IS9CRuEZWqRjvlhfUv4TWNIn7qrXHJfcyFHYdi6/aqdiR8bv1n29t5siSI9faXsCdu5qKSlArEH2NESJO8yrl7AnradS36mgOlfwzyvoBmYynW4doSiUtw7FL4U6xU6Q9DWgiR/e23gAcv965G99JdJ9pRwgGe4lE075KmKHxB893jh8AplsUpNZZG36V0U4uPIsVEx2djASDlOdsHlPV2G0POBAxhu+qwGqFkGAjkubpJMIZ8NyXQHDiGSKAJKJWLhSy4dTo8AboIIjJNGvvOtvYsYAnEZkrs/OK+h8MGGd5lsQHaezDgLZgQ634RkmV5UvXZn2v3dDsJfSfql3xDKddRz8pYFyqwmsiESB5pxwrK6snKziGSka3rmSy0UmpjgzcVNnC4omamPneaqgm0KxUrqz87oNoFuB20utgp1SPhV6ndxQT6LnOUeiQuwurOtatf/k55hyPPyvSOfxh+iUZRVINUdAYEZTLLBCq3WsZy8hAeWA4VmKRrixURWBAghQGhmw2UarNRuGICFWxMCS3rGDI4JGo0EYgt8V+qgD+qwdcPI8lKRe01PEQsQXq9mNXqUYsvl651kiEXvhkrOzFsmJT+oONPfOWUGOolxTScA9d6+YPH7ptxk7eRfpEh4qJ+u/XRFZLXzcZpXjer5Ble9fT5jTndEw1l9QcY3KwqzScSdC/xN5Qp3sUI29KrDgWwrGnV3UDtWEWn9DxBHmUZF4JHc74qoaf3gielyXsjUbbxfk4NMmtv6jLVhwqAtkYysINZZplTROpOWlRNSzLyO2/1yKozatBv9aMvk3bW+NdJs/aiAd0Gzgs95djVZexEzLW/zOoju4c2Gyyo5Tg6ItrDV0TXqDLYX8ZOIEHDu9ddblKlR6C+40WluSkskhoqz4WYmb7iIDmtkj5Pw/nL9BKRAmwI+94RPlOW6ZLg5ix1qIxBUfT2z6gSrre+nJE2bm3xTiGXTJq9njxwkyefusjWwMS9SXgyAeklzbz1F1JY3sUXH7obnIGI4Je7rkxblybR5N1489fZndzn5w3Ki7/LuKb7WoHCYmUItZI4gAzFBzPHpOGYvboiWMVqTsNqZwEnuzNSlEvyLpYOqjeuuD4hwZzhtpl9jMJ9tE9T2OB7t9OVOsP86pITE698N0GXn0/1aEf1a7XgyfABBPLS8vyyyWGtf2ExtY+orVOWb3Tczkvk+3ZNsPzpRSnPW8ZVrdGkM/7UnNzfElRVFbE+dSkvecLGEUcEUAEwCqGkpNVpX9o4Ydq+iWyTgYryW3D1dyK1n9BBLYD0czolbRRei7LOFIZohH8+SJSJK+3v5WmQEEFHcsoxONOtXZRq9/ve7JMTxCnN2jnA2r4U01T4B04bSTXMiZtE2BLLXyS8oNThVO3TvaECMgpHGX6zGuuaFANqLrSw6gIT1iL7E1G+7iKGCxHgeWmrz6qDPuLobFlgSgCGq2agboYghHZYXBI73Bpmg+uMTb9SSKr3cehu1kuOIr6JNNzAjdb3WfAFBvTCyOCKirAloSWTdrRRZSmtSTUWp/QwaF3UVlti2mtGcC8c5HoN2fcMLNkknMkqduUs09rE70AW3oovwC8gfLPLEYBExEgGjSCUPfE1Y0Fm4gZI6j7AiEx2GvjqMvH+RQVIzw0WzQvc+alrLxMjKoS1j+ZBPBE3fPoQbvaVMtW/lWc63VvFpqVmhjoW8S9neXK6HLcx3GymMgpQjnUQKmTmhUu/Xdy9GrWfZi0GWWyNlGKprt6sJmqeEZEP7/lJl3C50qyqksks6dYTO4pgDqZk4NKZswlJthHzNcC5GICsqK69OYRsFav+dljzHirPJTKrXj7k8U3j02ALuwjPuCyPgSML6HVPx4azKKKoEvkuCQyeBcFWHMbvbsPYmQgOSYCgct1jRk4gOTCRyAupyFbOPkPFwADvgAPtioWAAyaN+1Dx9L11vYxTYhR030DjaTnVsjRCKxBxNeV9cKE0XFmjRGK4Ytl4ABAXvZRCRpTnK0+Jg1+GPe4Sk1GR3kLIV1k507oR/dYQ/haZnXCqxgpuhMTOfZxFHZOJ7BRHpEG+7J13LZ/dsWx5wipVMZPZmtpdigijTuWQK1+S2tB5igS16duB7kuJCTtIYz8bgrjY/yV204a69LiLoDtAmVgePerkUjJ7PpM8+RDABEnxSRA2fhBKQ3bia8/Q1reYYJ044XkumlJZurTNWBth/SWNC9GqpOH8H1oDlITjxa+ErYpa9weYxmUj7J5gu1+umOdTGFpEO3Q5NlGoBiv1ZRPXW/CAAF2TfhI++YTf33vIRt2FdnYP1lqy0BTACgStv8BNgCEKAArds1R7lJEKjzR5+CVA7tb8RKsmhIb5YRGWVOhYJf+9VUoap9BGS/t5uXnh0aGmPnkYAhtDK6Xv5AqM4fcwAOq9BvQa/oiVLBjzXW5KzlFL63XU5F3bUFOX8QJYdLeluyT2gAaZnVV9jm1jtcGpGLiURE5ZfnthVXI3iA5/bFD7IkJKXQ5kLGfqj1CFKEts0ZKC7QPJE1o8x0dS5DcDPaBm2HynO3VS4tsGM/pOjOvIhE4mCs6LNrf2MakvNCRkB63/fVLuWOlFKLIEWdhDHSGfQMgl+XXxZU3tAw73YwW8WCEtq2oZE3noi30y4kvuf40aTiKgIhuhSWciz3TIM/dwD3//t8I4vCoso/lvIfH7jFmaX4TmodzRnQxuyjqGHI1CipxrLcNKxroxzT+ZY8yQFjqX1R958iAIjmQsnHrL3+A9RKFSiCvCkKxUxFzg3vDf1xwmgA5lD3z0IOpL79rWeQ7V7hzqs3IplZCl5BumOrcKjR6KHjw/CkXQz5wY4Bem9AzTJdwV5VYfmwqYUEmgzMrqQpyXxML9BmjIrWnPkFysgiwACsFMt2JMv8hOkzyFuP+nrTu0lqgGA9whugAaKU6uCwtAAAAA=";var be=(i,t=document)=>t.querySelector(i),Ja=(i,t=document)=>[...t.querySelectorAll(i)],xi=matchMedia("(prefers-reduced-motion: reduce)"),Hs=()=>innerWidth>=900,t0={d1:1,d2:1,d3:1,d4:-1,d5:1,d6:1,d7:-1,d8:1},zn={},Ws=null,e0=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>{let s=document.createElement("canvas");s.width=720,s.height=720;let r=s.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,720,720),r.drawImage(n,0,0,720,720),t(s)},n.onerror=e,n.src=i}),ti=async(i,t)=>{zn[i]=new Zi(await e0(t),{face:t0[i]})},n0=()=>new Promise(i=>{setTimeout(i,30)}),kl=!1,ts=!0,ji=be(".menu-b"),Ka=be("#menu"),Vl=()=>{Ka.classList.remove("on"),ji.setAttribute("aria-expanded","false"),ji.textContent="メニュー"};ji.addEventListener("click",()=>{let i=Ka.classList.toggle("on");ji.setAttribute("aria-expanded",String(i)),ji.textContent=i?"閉じる":"メニュー"});Ka.addEventListener("click",i=>{i.target.closest("a")&&Vl()});addEventListener("keydown",i=>{i.key==="Escape"&&Ka.classList.contains("on")&&(Vl(),ji.focus())});document.addEventListener("click",i=>{i.target.closest(".head")||Vl()});Ja("[data-to]").forEach(i=>i.addEventListener("click",()=>be(i.dataset.to).scrollIntoView()));var Za=nu(),lu=jh({onStand(i,t){Ws=i,Za.setPet(t),es(),ts=!0},onClear(){Ws=null,Za.setPet(_i(zn.d1)),es(),ts=!0},isSlow:()=>kl}),oe=null,An=[],Je=-1,Bl=!1;function i0(){let i=be(".hero").getBoundingClientRect(),t=i.top+scrollY,e=innerWidth,n=i.height;if(Hs()){let l=Math.min(e*.33,n*.62),c=e<1240;return[{d:"d1",x:Math.max(e*.52,500+l*.55),y:t+n*.95,size:l,delay:.55,range:e*.012,front:!0},{d:"d2",x:e*.855,y:t+n*(c?.6:.79),size:l*.72,delay:1.2,range:e*.012,front:!0},{d:"d3",x:e*(c?.68:.735),y:t+n*(c?.42:.4),size:l*.6,delay:1.8,range:e*.012,front:!0}]}let s=be(".hero-row").getBoundingClientRect().bottom+scrollY-t,r=be(".hero-foot").getBoundingClientRect().top+scrollY-t,a=r-s,o=Math.min(e*.68,a*.77);return[{d:"d1",x:e*.4,y:t+r-22,size:o,delay:.55,range:e*.02,front:!0},{d:"d2",x:e*.79,y:t+s+a*.45,size:o*.56,delay:1.2,range:e*.015,front:!0},{d:"d3",x:e*.24,y:t+s+a*.38,size:o*.52,delay:1.8,range:e*.03,front:!0}]}function Gl(i){An.forEach(t=>t.dispose()),An=i0().map(t=>oe.add(zn[t.d],t)),!i&&Je<0?(oe.elev=32,An.forEach(t=>t.stand())):(Je=0,An.forEach(t=>{t.play=!0})),oe.aim()}var Qi=[];function es(){if(!oe)return;Qi.forEach(e=>e.dispose()),Qi=[];let i=innerWidth,t=(e,n)=>{let s=e==="mine"?Ws:zn[e];if(!s?.shape)return;let r=oe.add(s,{sheet:!1,...n});r.stand(),r.phase=Qi.length*1.7,Qi.push(r)};if(Ja(".gap").forEach((e,n)=>{let s=e.getBoundingClientRect(),r=s.top+scrollY,a=e.dataset.cast.split(",");Ws&&(a.length>1?a[1]="mine":a[0]="mine");let o=Math.min(s.height*.86,300);a.forEach((l,c)=>{let h=a.length>1;t(l,{x:h?i*(Hs()?[.42,.6][c]:[.3,.74][c]):i*.5,y:r+s.height*(h?[.72,.94][c]:.88),size:h?o*(Hs()?.92:.72):o,range:h?i*(Hs()?.05:.07):i*(Hs()?.14:.22),dir:(n+c)%2?-1:1})})}),i>=1100){let n=(i-600)/2,s=be("#draw").getBoundingClientRect().top+scrollY+420,r=document.documentElement.scrollHeight-200,a=[".steps",".clay",".room"].map(c=>{let h=be(c).getBoundingClientRect();return[h.top+scrollY-40,h.bottom+scrollY+260]}).concat(Ja(".gap").map(c=>{let h=c.getBoundingClientRect();return[h.top+scrollY-60,h.bottom+scrollY+200]})),o=["d6","d8","d1","d4","d7","d3","d5","d2"],l=0;for(let c=s;c<r;c+=390){if(a.some(([u,g])=>c>u&&c<g))continue;let h=l%2===0,p=Math.min(n*.54,235);t(Ws&&l%4===1?"mine":o[l%o.length],{x:h?n*.5:i-n*.5,y:c,size:p,range:n*.1,dir:l%3?1:-1}),l++}}}function s0(){if(!oe)return;let i=be("#desk");oe.size(i.clientWidth,i.clientHeight),An.forEach(t=>t.dispose()),An=[],Gl(!1),Je>=0&&(An.forEach(t=>t.stand()),Je=5,be(".again").hidden=!1),oe.elev=32,oe.aim(),es()}var iu=0,su=-1,Fl=!1;function zl(i){requestAnimationFrame(zl);let t=(i-iu)/1e3,e=Math.min(.05,t||.016);if(iu=i,lu.frame(e,xi.matches,t),!oe)return;let n=scrollY;if(Bl&&Je>=0&&Je<4.6&&n>innerHeight*.5&&(Je=5,An.forEach(r=>{r.mode!=="walk"&&r.stand()}),oe.elev=32,oe.aim(),be(".again").hidden=!1),![...An,...Qi].some(r=>r.o.y-n>-40&&r.o.y-r.o.size*1.1-n<oe.h)){Fl||oe.r.clear(),Fl=!0;return}if(Fl=!1,!(xi.matches&&n===su&&!ts)){if(su=n,ts=!1,oe.offY=n,Bl&&Je>=0&&Je<4.6){Je+=e;let r=Math.max(0,Math.min(1,(Je-1.4)/2)),a=r*r*r*(r*(6*r-15)+10);oe.elev=84-52*a,oe.aim(),Je>=4.6&&(be(".again").hidden=!1)}oe.pace(t),oe.frame(e,xi.matches),oe.tooSlow&&cu()}}function $a(i){let t=_i(zn[i]);Ja(".gap").forEach(e=>{if(!e.dataset.cast.split(",").includes(i)||!t)return;let n=new Image;n.src=t.url,n.alt="",e.append(n)})}function cu(){kl=!0,oe&&(Qi=[],An=[],oe.r.dispose(),oe=null),be("#desk").hidden=!0,be(".again").hidden=!0;let i=be(".hero-still");i.src=i.dataset.src,i.hidden=!1,document.documentElement.classList.add("flat"),Object.keys(zn).forEach($a),lu.slow()}async function r0(){try{oe=new Ki(be("#desk"))}catch{oe=null}if(!oe){cu(),requestAnimationFrame(zl),await Promise.all([ti("d1",Dl),ti("d2",Nl),ti("d3",Ul)]),Za.setPet(_i(zn.d1)),["d2","d3"].forEach($a),window.__more=async i=>{for(let[t,e]of Object.entries(i))await ti(t,e),$a(t)},ru();return}oe.size(be("#desk").clientWidth,be("#desk").clientHeight),await Promise.all([ti("d1",Dl),ti("d2",Nl),ti("d3",Ul),document.fonts.ready.catch(()=>0)]),Za.setPet(_i(zn.d1)),Je=xi.matches?-1:0,oe.elev=xi.matches?32:84,Gl(!xi.matches),Bl=!0,es(),requestAnimationFrame(zl),await new Promise(i=>{setTimeout(i,xi.matches?200:4200)}),window.__more=async i=>{for(let[t,e]of Object.entries(i))await ti(t,e),kl&&$a(t),await n0();es(),ts=!0},ru()}function ru(){let i=document.createElement("script");i.src="assets/more.js",document.body.append(i)}be(".again").addEventListener("click",()=>{be(".again").hidden=!0,Gl(!0)});document.addEventListener("click",i=>{!oe||i.target.closest("a,button,input,select,textarea,label,summary,.sheet")||oe.pick(i.clientX,i.clientY)?.hop()});var Ol=innerWidth,au=0,ou=0;new ResizeObserver(()=>{let i=document.documentElement.scrollHeight;if(innerWidth===Ol&&Math.abs(i-au)<4)return;let t=innerWidth!==Ol;Ol=innerWidth,au=i,clearTimeout(ou),ou=setTimeout(()=>{t?s0():es(),ts=!0},180)}).observe(document.body);{let i=document.querySelector(".head"),t=scrollY;addEventListener("scroll",()=>{let e=scrollY-t;if(Math.abs(e)<8)return;t=scrollY;let n=i.querySelector('[aria-expanded="true"]');i.classList.toggle("shimau",e>0&&scrollY>160&&!n&&!i.contains(document.activeElement))},{passive:!0}),i.addEventListener("focusin",()=>i.classList.remove("shimau"))}window.__kids={get desk(){return oe},art:zn};r0();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
