(()=>{var Lu=0,kc=1,Pu=2;var Ba=1,Nu=2,Pr=3,qi=0,Ri=1,me=2,Ws=0,ys=1,qs=2,Gc=3,Qc=4,Ks=5;var Kn=100,Uu=101,Ou=102,jo=103,$o=104,tl=200,Sn=201,ku=202,Gu=203,zc=204,Nr=205,Qu=206,zu=207,Hu=208,Vu=209,Wu=210,qu=211,Ku=212,Xu=213,Yu=214,wo=0,Mo=1,bo=2,Sr=3,Io=4,To=5,wr=6,Bo=7,Hc=0,Ju=1,Zu=2,wn=0,Vc=1,Wc=2,qc=3,Kc=4,Xc=5,Yc=6,Jc=7;var Zc=300,Es=301,Ur=302,el=303,il=304,Zi=1e3,Bi=1001,Ro=1002,He=1003,nl=1004;var Ra=1005;var be=1006,sl=1007;var ui=1008;var Ht=1009,jc=1010,$c=1011,Xn=1012,Cs=1013,Ui=1014,di=1015,qe=1016,rl=1017,al=1018,Xs=1020,Or=35902,kr=35899,th=1021,Ys=1022,De=1023,Hn=1026,Yn=1027,Oi=1028,ol=1029,ki=1030,ll=1031;var cl=1033,Ss=33776,Jn=33777,Da=33778,Zn=33779,Gr=35840,hl=35841,ws=35842,Js=35843,Qr=36196,Zs=37492,js=37496,zr=37488,Hr=37489,$s=37490,Vr=37491,jn=37808,ul=37809,fl=37810,dl=37811,Ms=37812,pl=37813,Al=37814,ml=37815,gl=37816,xl=37817,vl=37818,_l=37819,yl=37820,El=37821,bs=36492,Cl=36494,Wr=36495,qr=36283,Kr=36284,tr=36285,Xr=36286;var xa=2300,Do=2301,Co=2302,Rc=2303,Dc=2400,Fc=2401,Lc=2402;var ju=3200;var eh=0,$u=1,tn="",Ye="srgb",Vn="srgb-linear",Mr="linear",Re="srgb";var So=7680;var tf=519,ef=512,nf=513,sf=514,Fa=515,rf=516,af=517,ih=518,nh=519,of=35044,ti=35048;var $n="300 es",Ji=2e3,va=2001;function Vp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Wp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _a(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lf(){let s=_a("canvas");return s.style.display="block",s}var fu={},br=null;function sh(...s){let t="THREE."+s.shift();br?br("log",t,...s):console.log(t,...s)}function cf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=cf(s);let t="THREE."+s.shift();if(br)br("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=cf(s);let t="THREE."+s.shift();if(br)br("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ga(...s){let t=s.join(" ");t in fu||(fu[t]=!0,$t(...s))}function hf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var uf={[wo]:wo,[bo]:wr,[Io]:Io,[Sr]:To,[Mo]:Mo,[wr]:bo,[Bo]:Bo,[To]:Sr},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,Fo=180/Math.PI;function La(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[s&255]+xi[s>>8&255]+xi[s>>16&255]+xi[s>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function qp(s,t){return(s%t+t)%t}function uc(s,t,e){return(1-e)*s+e*t}function ff(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(s,t){if(t.constructor===Float32Array)return s;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Xp(s,t){if(t.constructor===Float32Array)return s;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var hh=class hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var Zt=hh,ji=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,l){let c=i[n+0],o=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],p=r[a+1],A=r[a+2],g=r[a+3];if(u!==g||c!==f||o!==p||h!==A){let d=c*f+o*p+h*A+u*g;d<0&&(f=-f,p=-p,A=-A,g=-g,d=-d);let m=1-l;if(d<.9995){let x=Math.acos(d),y=Math.sin(x);m=Math.sin(m*x)/y,l=Math.sin(l*x)/y,c=c*m+f*l,o=o*m+p*l,h=h*m+A*l,u=u*m+g*l}else{c=c*m+f*l,o=o*m+p*l,h=h*m+A*l,u=u*m+g*l;let x=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=x,o*=x,h*=x,u*=x}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let l=i[n],c=i[n+1],o=i[n+2],h=i[n+3],u=r[a],f=r[a+1],p=r[a+2],A=r[a+3];return t[e]=l*A+h*u+c*p-o*f,t[e+1]=c*A+h*f+o*u-l*p,t[e+2]=o*A+h*p+l*f-c*u,t[e+3]=h*A-l*u-c*f-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(i/2),h=l(n/2),u=l(r/2),f=c(i/2),p=c(n/2),A=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*p*A,this._y=o*p*u-f*h*A,this._z=o*h*A+f*p*u,this._w=o*h*u-f*p*A;break;case"YXZ":this._x=f*h*u+o*p*A,this._y=o*p*u-f*h*A,this._z=o*h*A-f*p*u,this._w=o*h*u+f*p*A;break;case"ZXY":this._x=f*h*u-o*p*A,this._y=o*p*u+f*h*A,this._z=o*h*A+f*p*u,this._w=o*h*u-f*p*A;break;case"ZYX":this._x=f*h*u-o*p*A,this._y=o*p*u+f*h*A,this._z=o*h*A-f*p*u,this._w=o*h*u+f*p*A;break;case"YZX":this._x=f*h*u+o*p*A,this._y=o*p*u+f*h*A,this._z=o*h*A-f*p*u,this._w=o*h*u-f*p*A;break;case"XZY":this._x=f*h*u-o*p*A,this._y=o*p*u-f*h*A,this._z=o*h*A+f*p*u,this._w=o*h*u+f*p*A;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-o)*p,this._z=(a-n)*p}else if(i>l&&i>u){let p=2*Math.sqrt(1+i-l-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+o)/p}else if(l>u){let p=2*Math.sqrt(1+l-i-u);this._w=(r-o)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-l);this._w=(a-n)/p,this._x=(r+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=i*h+a*l+n*o-r*c,this._y=n*h+a*c+r*l-i*o,this._z=r*h+a*o+i*c-n*l,this._w=a*h-i*l-n*c-r*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*n-l*i),h=2*(l*e-r*n),u=2*(r*i-a*e);return this.x=e+c*o+a*u-l*h,this.y=i+c*h+l*o-r*u,this.z=n+c*u+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=n*c-r*l,this.y=r*a-i*c,this.z=i*l-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var X=uh,fc=new X,du=new ji,fh=class fh{constructor(t,e,i,n,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o)}set(t,e,i,n,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=n,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],h=i[4],u=i[7],f=i[2],p=i[5],A=i[8],g=n[0],d=n[3],m=n[6],x=n[1],y=n[4],v=n[7],E=n[2],C=n[5],_=n[8];return r[0]=a*g+l*x+c*E,r[3]=a*d+l*y+c*C,r[6]=a*m+l*v+c*_,r[1]=o*g+h*x+u*E,r[4]=o*d+h*y+u*C,r[7]=o*m+h*v+u*_,r[2]=f*g+p*x+A*E,r[5]=f*d+p*y+A*C,r[8]=f*m+p*v+A*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-i*r*h+i*l*c+n*r*o-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=h*a-l*o,f=l*c-h*r,p=o*r-a*c,A=e*u+i*f+n*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=u*g,t[1]=(n*o-h*i)*g,t[2]=(l*i-n*a)*g,t[3]=f*g,t[4]=(h*e-n*c)*g,t[5]=(n*r-l*e)*g,t[6]=p*g,t[7]=(i*c-o*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+t,-n*o,n*c,-n*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var ie=fh,dc=new ie,pu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let s={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(n.r=zn(n.r),n.g=zn(n.g),n.b=zn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(n.r=Cr(n.r),n.g=Cr(n.g),n.b=Cr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===tn?Mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Vn]:{primaries:t,whitePoint:i,transfer:Mr,toXYZ:pu,fromXYZ:Au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:pu,fromXYZ:Au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}var de=Yp();function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hr,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hr===void 0&&(hr=_a("canvas")),hr.width=t.width,hr.height=t.height;let n=hr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zn(e[i]/255)*255):e[i]=zn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=La(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,l=n.length;a<l;a++)n[a].isDataTexture?r.push(pc(n[a].image)):r.push(pc(n[a]))}else r=pc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function pc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Zp=0,Ac=new X,ni=class s extends xn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Bi,n=Bi,r=be,a=ui,l=De,c=Ht,o=s.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=La(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Zc;ni.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,o=c[0],h=c[4],u=c[8],f=c[1],p=c[5],A=c[9],g=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(A-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(A+d)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(o+1)/2,v=(p+1)/2,E=(m+1)/2,C=(h+f)/4,_=(u+g)/4,S=(A+d)/4;return y>v&&y>E?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=C/i,r=_/i):v>E?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=C/n,r=S/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=S/r),this.set(i,n,r,e),this}let x=Math.sqrt((d-A)*(d-A)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(d-A)/x,this.y=(u-g)/x,this.z=(f-h)/x,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var Pt=dh,Po=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pt(0,0,t,e),this.scissorTest=!1,this.viewport=new Pt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Po{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gs=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tr=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zo=class Zo{constructor(t,e,i,n,r,a,l,c,o,h,u,f,p,A,g,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o,h,u,f,p,A,g,d)}set(t,e,i,n,r,a,l,c,o,h,u,f,p,A,g,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=A,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(n),o=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,A=l*h,g=l*u;e[0]=c*h,e[4]=-c*u,e[8]=o,e[1]=p+A*o,e[5]=f-g*o,e[9]=-l*c,e[2]=g-f*o,e[6]=A+p*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,A=o*h,g=o*u;e[0]=f+g*l,e[4]=A*l-p,e[8]=a*o,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=p*l-A,e[6]=g+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,A=o*h,g=o*u;e[0]=f-g*l,e[4]=-a*u,e[8]=A+p*l,e[1]=p+A*l,e[5]=a*h,e[9]=g-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*u,A=l*h,g=l*u;e[0]=c*h,e[4]=A*o-p,e[8]=f*o+g,e[1]=c*u,e[5]=g*o+f,e[9]=p*o-A,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*o,A=l*c,g=l*o;e[0]=c*h,e[4]=g-f*u,e[8]=A*u+p,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=p*u+A,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*c,p=a*o,A=l*c,g=l*o;e[0]=c*h,e[4]=-u,e[8]=o*h,e[1]=f*u+g,e[5]=a*h,e[9]=p*u-A,e[2]=A*u-p,e[6]=l*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,$p)}lookAt(t,e,i){let n=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),us.crossVectors(i,Hi),us.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),us.crossVectors(i,Hi)),us.normalize(),io.crossVectors(Hi,us),n[0]=us.x,n[4]=io.x,n[8]=Hi.x,n[1]=us.y,n[5]=io.y,n[9]=Hi.y,n[2]=us.z,n[6]=io.z,n[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],h=i[1],u=i[5],f=i[9],p=i[13],A=i[2],g=i[6],d=i[10],m=i[14],x=i[3],y=i[7],v=i[11],E=i[15],C=n[0],_=n[4],S=n[8],D=n[12],T=n[1],R=n[5],L=n[9],F=n[13],b=n[2],N=n[6],V=n[10],Q=n[14],U=n[3],k=n[7],W=n[11],K=n[15];return r[0]=a*C+l*T+c*b+o*U,r[4]=a*_+l*R+c*N+o*k,r[8]=a*S+l*L+c*V+o*W,r[12]=a*D+l*F+c*Q+o*K,r[1]=h*C+u*T+f*b+p*U,r[5]=h*_+u*R+f*N+p*k,r[9]=h*S+u*L+f*V+p*W,r[13]=h*D+u*F+f*Q+p*K,r[2]=A*C+g*T+d*b+m*U,r[6]=A*_+g*R+d*N+m*k,r[10]=A*S+g*L+d*V+m*W,r[14]=A*D+g*F+d*Q+m*K,r[3]=x*C+y*T+v*b+E*U,r[7]=x*_+y*R+v*N+E*k,r[11]=x*S+y*L+v*V+E*W,r[15]=x*D+y*F+v*Q+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],u=t[6],f=t[10],p=t[14],A=t[3],g=t[7],d=t[11],m=t[15],x=c*p-o*f,y=l*p-o*u,v=l*f-c*u,E=a*p-o*h,C=a*f-c*h,_=a*u-l*h;return e*(g*x-d*y+m*v)-i*(A*x-d*E+m*C)+n*(A*y-g*E+m*_)-r*(A*v-g*C+d*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-i*(r*h-l*c)+n*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=t[9],f=t[10],p=t[11],A=t[12],g=t[13],d=t[14],m=t[15],x=e*l-i*a,y=e*c-n*a,v=e*o-r*a,E=i*c-n*l,C=i*o-r*l,_=n*o-r*c,S=h*g-u*A,D=h*d-f*A,T=h*m-p*A,R=u*d-f*g,L=u*m-p*g,F=f*m-p*d,b=x*F-y*L+v*R+E*T-C*D+_*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/b;return t[0]=(l*F-c*L+o*R)*N,t[1]=(n*L-i*F-r*R)*N,t[2]=(g*_-d*C+m*E)*N,t[3]=(f*C-u*_-p*E)*N,t[4]=(c*T-a*F-o*D)*N,t[5]=(e*F-n*T+r*D)*N,t[6]=(d*v-A*_-m*y)*N,t[7]=(h*_-f*v+p*y)*N,t[8]=(a*L-l*T+o*S)*N,t[9]=(i*T-e*L-r*S)*N,t[10]=(A*C-g*v+m*x)*N,t[11]=(u*v-h*C-p*x)*N,t[12]=(l*D-a*R-c*S)*N,t[13]=(e*R-i*D+n*S)*N,t[14]=(g*y-A*E-d*x)*N,t[15]=(h*E-u*y+f*x)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+i,o*l-n*c,o*c+n*l,0,o*l+n*c,h*l+i,h*c-n*a,0,o*c-n*l,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,u=l+l,f=r*o,p=r*h,A=r*u,g=a*h,d=a*u,m=l*u,x=c*o,y=c*h,v=c*u,E=i.x,C=i.y,_=i.z;return n[0]=(1-(g+m))*E,n[1]=(p+v)*E,n[2]=(A-y)*E,n[3]=0,n[4]=(p-v)*C,n[5]=(1-(f+m))*C,n[6]=(d+x)*C,n[7]=0,n[8]=(A+y)*_,n[9]=(d-x)*_,n[10]=(1-(f+g))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ur.set(n[0],n[1],n[2]).length(),l=ur.set(n[4],n[5],n[6]).length(),c=ur.set(n[8],n[9],n[10]).length();r<0&&(a=-a),on.copy(this);let o=1/a,h=1/l,u=1/c;return on.elements[0]*=o,on.elements[1]*=o,on.elements[2]*=o,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,n,r,a,l=Ji,c=!1){let o=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),p=(i+n)/(i-n),A,g;if(c)A=r/(a-r),g=a*r/(a-r);else if(l===Ji)A=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===va)A=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=A,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,r,a,l=Ji,c=!1){let o=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),p=-(i+n)/(i-n),A,g;if(c)A=1/(a-r),g=a/(a-r);else if(l===Ji)A=-2/(a-r),g=-(a+r)/(a-r);else if(l===va)A=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=A,o[14]=g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Zo.prototype.isMatrix4=!0;var Ae=Zo,ur=new X,on=new Ae,jp=new X(0,0,0),$p=new X(1,1,1),us=new X,io=new X,Hi=new X,mu=new Ae,gu=new ji,vn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],l=n[8],c=n[1],o=n[5],h=n[9],u=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tA=0,xu=new X,fr=new ji,Pn=new Ae,no=new X,da=new X,eA=new X,iA=new ji,vu=new X(1,0,0),_u=new X(0,1,0),yu=new X(0,0,1),Eu={type:"added"},nA={type:"removed"},dr={type:"childadded",child:null},mc={type:"childremoved",child:null},Ni=class s extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tA++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new vn,i=new ji,n=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(da,no,this.up):Pn.lookAt(no,da,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),fr.setFromRotationMatrix(Pn),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),dr.child=t,this.dispatchEvent(dr),dr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nA),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,eA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,iA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(l=>({...l})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));n.material=l}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];n.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),A=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),A.length>0&&(i.nodes=A)}return i.object=n,i;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ni.DEFAULT_UP=new X(0,1,0);Ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},sA={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,i),m=this._getHandJoint(o,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,A=.005;o.inputState.pinching&&f>p+A?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&f<=p-A&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return l!==null&&(l.visible=n!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},so={h:0,s:0,l:0};function gc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=qp(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return de.colorSpaceToWorking(this,n),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],l=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return de.workingToColorSpace(vi.copy(this),t),Math.round(_e(vi.r*255,0,255))*65536+Math.round(_e(vi.g*255,0,255))*256+Math.round(_e(vi.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(vi.copy(this),e);let i=vi.r,n=vi.g,r=vi.b,a=Math.max(i,n,r),l=Math.min(i,n,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Ye){de.workingToColorSpace(vi.copy(this),t);let e=vi.r,i=vi.g,n=vi.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(so);let i=uc(fs.h,so.h,e),n=uc(fs.s,so.s,e),r=uc(fs.l,so.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new zt;zt.NAMES=df;var un=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new X,Nn=new X,xc=new X,Un=new X,pr=new X,Ar=new X,Cu=new X,vc=new X,_c=new X,yc=new X,Ec=new Pt,Cc=new Pt,Sc=new Pt,ms=class s{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),Nn.subVectors(i,e),xc.subVectors(t,e);let a=ln.dot(ln),l=ln.dot(Nn),c=ln.dot(xc),o=Nn.dot(Nn),h=Nn.dot(xc),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(o*c-l*h)*f,A=(a*h-l*c)*f;return r.set(1-p-A,A,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,i,n,r,a,l,c){return this.getBarycoord(t,e,i,n,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(l,Un.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ec.setScalar(0),Cc.setScalar(0),Sc.setScalar(0),Ec.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,i),Sc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),Nn.subVectors(t,e),ln.cross(Nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),ln.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,l;pr.subVectors(n,i),Ar.subVectors(r,i),vc.subVectors(t,i);let c=pr.dot(vc),o=Ar.dot(vc);if(c<=0&&o<=0)return e.copy(i);_c.subVectors(t,n);let h=pr.dot(_c),u=Ar.dot(_c);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(pr,a);yc.subVectors(t,r);let p=pr.dot(yc),A=Ar.dot(yc);if(A>=0&&p<=A)return e.copy(r);let g=p*o-c*A;if(g<=0&&o>=0&&A<=0)return l=o/(o-A),e.copy(i).addScaledVector(Ar,l);let d=h*A-p*u;if(d<=0&&u-h>=0&&p-A>=0)return Cu.subVectors(r,n),l=(u-h)/(u-h+(p-A)),e.copy(n).addScaledVector(Cu,l);let m=1/(d+g+f);return a=g*m,l=f*m,e.copy(i).addScaledVector(pr,a).addScaledVector(Ar,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pa),ao.subVectors(this.max,pa),mr.subVectors(t.a,pa),gr.subVectors(t.b,pa),xr.subVectors(t.c,pa),ds.subVectors(gr,mr),ps.subVectors(xr,gr),Ns.subVectors(mr,xr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ns.z,Ns.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ns.z,0,-Ns.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ns.y,Ns.x,0];return!wc(e,mr,gr,xr,ao)||(e=[1,0,0,0,1,0,0,0,1],!wc(e,mr,gr,xr,ao))?!1:(oo.crossVectors(ds,ps),e=[oo.x,oo.y,oo.z],wc(e,mr,gr,xr,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new X,new X,new X,new X,new X,new X,new X,new X],cn=new X,ro=new _n,mr=new X,gr=new X,xr=new X,ds=new X,ps=new X,Ns=new X,pa=new X,ao=new X,oo=new X,Us=new X;function wc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Us.fromArray(s,r);let l=n.x*Math.abs(Us.x)+n.y*Math.abs(Us.y)+n.z*Math.abs(Us.z),c=t.dot(Us),o=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var Qn=rA();function rA(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):o<-14?(i[c]=1024>>-o-14,i[c|256]=1024>>-o-14|32768,n[c]=-o-1,n[c|256]=-o-1):o<=15?(i[c]=o+15<<10,i[c|256]=o+15<<10|32768,n[c]=13,n[c|256]=13):o<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:l}}function aA(s){Math.abs(s)>65504&&$t("DataUtils.toHalfFloat(): Value out of range."),s=_e(s,-65504,65504),Qn.floatView[0]=s;let t=Qn.uint32View[0],e=t>>23&511;return Qn.baseTable[e]+((t&8388607)>>Qn.shiftTable[e])}function oA(s){let t=s>>10;return Qn.uint32View[0]=Qn.mantissaTable[Qn.offsetTable[t]+(s&1023)]+Qn.exponentTable[t],Qn.floatView[0]}var Ea=class{static toHalfFloat(t){return aA(t)}static fromHalfFloat(t){return oA(t)}},je=new X,lo=new Zt,lA=0,Le=class extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xp(t,this.array)}};var Ca=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fe=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},cA=new _n,Aa=new X,Mc=new X,fn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cA.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Aa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Mc)),this.expandByPoint(Aa.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hA=0,Yi=new Ae,bc=new Ni,vr=new X,Vi=new _n,ma=new _n,hi=new X,Ke=class s extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?Sa:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Vi.setFromBufferAttribute(r),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,Vi.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ma.setFromBufferAttribute(l),this.morphTargetsRelative?(hi.addVectors(Vi.min,ma.min),Vi.expandByPoint(hi),hi.addVectors(Vi.max,ma.max),Vi.expandByPoint(hi)):(Vi.expandByPoint(ma.min),Vi.expandByPoint(ma.max))}Vi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)hi.fromBufferAttribute(l,o),c&&(vr.fromBufferAttribute(t,o),hi.add(vr)),n=Math.max(n,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new X,c[D]=new X;let h=new X,u=new X,f=new X,p=new Zt,A=new Zt,g=new Zt,d=new X,m=new X;function x(D,T,R){o[D]=o[T]=o[R]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),p.fromBufferAttribute(r,D),A.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),u.sub(h),f.sub(h),A.sub(p),g.sub(p);let L=1/(A.x*g.y-g.x*A.y);isFinite(L)&&(d.copy(u).multiplyScalar(g.y).addScaledVector(f,-A.y).multiplyScalar(L),m.copy(f).multiplyScalar(A.x).addScaledVector(u,-g.x).multiplyScalar(L),l[D].add(d),l[T].add(d),l[R].add(d),c[D].add(m),c[T].add(m),c[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,T=y.length;D<T;++D){let R=y[D],L=R.start,F=R.count;for(let b=L,N=L+F;b<N;b+=3)x(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let v=new X,E=new X,C=new X,_=new X;function S(D){C.fromBufferAttribute(n,D),_.copy(C);let T=l[D];v.copy(T),v.sub(C.multiplyScalar(C.dot(T))).normalize(),E.crossVectors(_,T);let L=E.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,L)}for(let D=0,T=i.count;D<T;++D)o[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new X,r=new X,a=new X,l=new X,c=new X,o=new X,h=new X,u=new X;if(t)for(let f=0,p=t.count;f<p;f+=3){let A=t.getX(f+0),g=t.getX(f+1),d=t.getX(f+2);n.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,g),o.fromBufferAttribute(i,d),l.add(h),c.add(h),o.add(h),i.setXYZ(A,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(d,o.x,o.y,o.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),p=0,A=0;for(let g=0,d=c.length;g<d;g++){l.isInterleavedBufferAttribute?p=c[g]*l.data.stride+l.offset:p=c[g]*h;for(let m=0;m<h;m++)f[A++]=o[p++]}return new Le(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let l in n){let c=n[l],o=t(c,i);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],p=t(f,i);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let o=i[c];t.data.attributes[c]=o.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let p=o[u];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let h=n[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new X,uA=new X,fA=new ie,hn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ic.subVectors(i,e).cross(uA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ic),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fA.getNormalMatrix(t),n=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dA=0,Qs=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=La(),this.name="",this.type="Material",this.blending=ys,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Nr,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var kn=new X,Tc=new X,co=new X,ho=new X,No=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),l=ho.dot(this.direction),c=-ho.dot(co),o=ho.lengthSq(),h=Math.abs(1-a*a),u,f,p,A;if(h>0)if(u=a*c-l,f=a*l-c,A=r*h,u>=0)if(f>=-A)if(f<=A){let g=1/h;u*=g,f*=g,p=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;else f<=-A?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+o):f<=A?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Tc).addScaledVector(co,f),p}intersectSphere(t,e){if(t.radius<0)return null;kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),n=kn.dot(kn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(i=(t.min.x-f.x)*o,n=(t.max.x-f.x)*o):(i=(t.max.x-f.x)*o,n=(t.min.x-f.x)*o),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||l>n)||((l>i||i!==i)&&(i=l),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,A=e.x-a.x,g=e.y-a.y,d=e.z-a.z,m=i.x-a.x,x=i.y-a.y,y=i.z-a.z,v=Math.abs(c),E=Math.abs(o),C=Math.abs(h),_,S,D,T,R,L,F,b,N,V,Q,U;if(v>=E&&v>=C?(D=c,L=u,N=A,U=m,c>=0?(_=o,S=h,T=f,R=p,F=g,b=d,V=x,Q=y):(_=h,S=o,T=p,R=f,F=d,b=g,V=y,Q=x)):E>=C?(D=o,L=f,N=g,U=x,o>=0?(_=h,S=c,T=p,R=u,F=d,b=A,V=y,Q=m):(_=c,S=h,T=u,R=p,F=A,b=d,V=m,Q=y)):(D=h,L=p,N=d,U=y,h>=0?(_=c,S=o,T=u,R=f,F=A,b=g,V=m,Q=x):(_=o,S=c,T=f,R=u,F=g,b=A,V=x,Q=m)),D===0)return null;let k=_/D,W=S/D,K=1/D,lt=T-k*L,ut=R-W*L,q=F-k*N,at=b-W*N,ht=V-k*U,rt=Q-W*U,Z=ht*at-rt*q,ft=lt*rt-ut*ht,Tt=q*ut-at*lt;if(n){if(Z<0||ft<0||Tt<0)return null}else if((Z<0||ft<0||Tt<0)&&(Z>0||ft>0||Tt>0))return null;let wt=Z+ft+Tt;if(wt===0)return null;let Xt=K*(Z*L+ft*N+Tt*U);return(wt>0?Xt<0:Xt>0)?null:this.at(Xt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Uo=class extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ae,Os=new No,uo=new fn,wu=new X,fo=new X,po=new X,Ao=new X,Bc=new X,mo=new X,Mu=new X,go=new X,pe=class extends Ni{constructor(t=new Ke,e=new Uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let l=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(r&&l){mo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],u=r[c];h!==0&&(Bc.fromBufferAttribute(u,t),a?mo.addScaledVector(Bc,h):mo.addScaledVector(Bc.sub(e),h))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(uo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(uo,wu)===null||Os.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let A=0,g=f.length;A<g;A++){let d=f[A],m=a[d.materialIndex],x=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let C=l.getX(v),_=l.getX(v+1),S=l.getX(v+2);n=xo(this,m,t,i,o,h,u,C,_,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=d.materialIndex,e.push(n))}}else{let A=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let x=l.getX(d),y=l.getX(d+1),v=l.getX(d+2);n=xo(this,a,t,i,o,h,u,x,y,v),n&&(n.faceIndex=Math.floor(d/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let A=0,g=f.length;A<g;A++){let d=f[A],m=a[d.materialIndex],x=Math.max(d.start,p.start),y=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let v=x,E=y;v<E;v+=3){let C=v,_=v+1,S=v+2;n=xo(this,m,t,i,o,h,u,C,_,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=d.materialIndex,e.push(n))}}else{let A=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let x=d,y=d+1,v=d+2;n=xo(this,a,t,i,o,h,u,x,y,v),n&&(n.faceIndex=Math.floor(d/3),e.push(n))}}}};function pA(s,t,e,i,n,r,a,l){let c;if(t.side===Ri?c=i.intersectTriangle(a,r,n,!0,l):c=i.intersectTriangle(n,r,a,t.side===qi,l),c===null)return null;go.copy(l),go.applyMatrix4(s.matrixWorld);let o=e.ray.origin.distanceTo(go);return o<e.near||o>e.far?null:{distance:o,point:go.clone(),object:s}}function xo(s,t,e,i,n,r,a,l,c,o){s.getVertexPosition(l,fo),s.getVertexPosition(c,po),s.getVertexPosition(o,Ao);let h=pA(s,t,e,i,fo,po,Ao,Mu);if(h){let u=new X;ms.getBarycoord(Mu,fo,po,Ao,u),n&&(h.uv=ms.getInterpolatedAttribute(n,l,c,o,u,new Zt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,l,c,o,u,new Zt)),a&&(h.normal=ms.getInterpolatedAttribute(a,l,c,o,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new X,materialIndex:0};ms.getNormal(fo,po,Ao,f.normal),h.face=f,h.barycoord=u}return h}var yn=class extends ni{constructor(t=null,e=1,i=1,n,r,a,l,c,o=He,h=He,u,f){super(null,a,l,c,o,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends Le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ks=new fn,AA=new Zt(.5,.5),vo=new X,Wn=class{constructor(t=new hn,e=new hn,i=new hn,n=new hn,r=new hn,a=new hn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji,i=!1){let n=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],p=r[7],A=r[8],g=r[9],d=r[10],m=r[11],x=r[12],y=r[13],v=r[14],E=r[15];if(n[0].setComponents(o-a,p-h,m-A,E-x).normalize(),n[1].setComponents(o+a,p+h,m+A,E+x).normalize(),n[2].setComponents(o+l,p+u,m+g,E+y).normalize(),n[3].setComponents(o-l,p-u,m-g,E-y).normalize(),i)n[4].setComponents(c,f,d,v).normalize(),n[5].setComponents(o-c,p-f,m-d,E-v).normalize();else if(n[4].setComponents(o-c,p-f,m-d,E-v).normalize(),e===Ji)n[5].setComponents(o+c,p+f,m+d,E+v).normalize();else if(e===va)n[5].setComponents(c,f,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=AA.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(vo.x=n.normal.x>0?t.max.x:t.min.x,vo.y=n.normal.y>0?t.max.y:t.min.y,vo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Ae,Oo=class s{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Wn),i[n].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Wn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var gs=class extends ni{constructor(t=[],e,i,n,r,a,l,c,o,h,u,f){super(null,a,l,c,o,h,n,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},zs=class extends gs{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=Bi,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Rr=class extends gs{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Es),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},wa=class extends ni{constructor(t=[],e=Es,i,n,r,a,l,c,o,h){super(t,e,i,n,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var $i=class extends ni{constructor(t,e,i=Ui,n,r,a,l=He,c=He,o,h=Hn,u=1){if(h!==Hn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,l,c,h,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends $i{constructor(t,e=Ui,i=Es,n,r,a=He,l=He,c,o=Hn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dr=class s extends Ke{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let l=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,p=0;A("z","y","x",-1,-1,i,e,t,a,r,0),A("z","y","x",1,-1,i,e,-t,a,r,1),A("x","z","y",1,1,t,i,e,n,a,2),A("x","z","y",1,-1,t,i,-e,n,a,3),A("x","y","z",1,-1,t,e,i,n,r,4),A("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function A(g,d,m,x,y,v,E,C,_,S,D){let T=v/_,R=E/S,L=v/2,F=E/2,b=C/2,N=_+1,V=S+1,Q=0,U=0,k=new X;for(let W=0;W<V;W++){let K=W*R-F;for(let lt=0;lt<N;lt++){let ut=lt*T-L;k[g]=ut*x,k[d]=K*y,k[m]=b,o.push(k.x,k.y,k.z),k[g]=0,k[d]=0,k[m]=C>0?1:-1,h.push(k.x,k.y,k.z),u.push(lt/_),u.push(1-W/S),Q+=1}}for(let W=0;W<S;W++)for(let K=0;K<_;K++){let lt=f+K+N*W,ut=f+K+N*(W+1),q=f+(K+1)+N*(W+1),at=f+(K+1)+N*W;c.push(lt,ut,at),c.push(ut,q,at),U+=6}l.addGroup(p,U,D),p+=U,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ia=class s extends Ke{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,l=Math.floor(i),c=Math.floor(n),o=l+1,h=c+1,u=t/l,f=e/c,p=[],A=[],g=[],d=[];for(let m=0;m<h;m++){let x=m*f-a;for(let y=0;y<o;y++){let v=y*u-r;A.push(v,-x,0),g.push(0,0,1),d.push(y/l),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<l;x++){let y=x+o*m,v=x+o*(m+1),E=x+1+o*(m+1),C=x+1+o*m;p.push(y,v,C),p.push(v,E,C)}this.setIndex(p),this.setAttribute("position",new Fe(A,3)),this.setAttribute("normal",new Fe(g,3)),this.setAttribute("uv",new Fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function er(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Iu(n))n.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Iu(n[0])){let r=[];for(let a=0,l=n.length;a<l;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function yi(s){let t={};for(let e=0;e<s.length;e++){let i=er(s[e]);for(let n in i)t[n]=i[n]}return t}function Iu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function mA(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ah(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var pf={clone:er,merge:yi},gA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gA,this.fragmentShader=xA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=mA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cn=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ko=class extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Go=class extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var xs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends xs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,l=n[r],c=n[a];if(l===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,l=2*e-i;break;case Lc:r=n.length-2,l=e+n[r]-n[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,c=2*i-e;break;case Lc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,A=(i-e)/(n-e),g=A*A,d=g*A,m=-f*d+2*f*g-f*A,x=(1+f)*d+(-1.5-2*f)*g+(-.5+f)*A+1,y=(-1-p)*d+(1.5+p)*g+.5*A,v=p*d-p*g;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+x*a[o+E]+y*a[c+E]+v*a[u+E];return r}},zo=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},Ho=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends xs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let A=(i-e)/(n-e),g=1-A;for(let d=0;d!==l;++d)r[d]=a[o+d]*g+a[c+d]*A;return r}let f=l*2,p=t-1;for(let A=0;A!==l;++A){let g=a[o+A],d=a[c+A],m=p*f+A*2,x=u[m],y=u[m+1],v=t*f+A*2,E=h[v],C=h[v+1],_=_A(i,e,x,E,n);r[A]=Af(_,g,y,C,d)}return r}};function Af(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function vA(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function _A(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let l=Af(r,t,e,i,n)-s;if(Math.abs(l)<1e-10)break;let c=vA(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Wi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),_o(t.settings)&&(i.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;_o(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;_o(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(n!==void 0&&Wp(n))for(let l=0,c=n.length;l!==c;++l){let o=n[l];if(isNaN(o)){ee("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Co,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(n)c=!0;else{let u=l*i,f=u-i,p=u+i;for(let A=0;A!==i;++A){let g=e[u+A];if(g!==e[f+A]||g!==e[p+A]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,c=a*i,o=0;o!==i;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,_o(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Bu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Do;var vs=class extends Wi{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=xa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Wi{constructor(t,e,i,n){super(t,e,i,n)}};Wo.prototype.ValueTypeName="color";var qo=class extends Wi{constructor(t,e,i,n){super(t,e,i,n)}};qo.prototype.ValueTypeName="number";var Ko=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-e)/(n-e),o=t*l;for(let h=o+l;o!==h;o+=4)ji.slerpFlat(r,0,a,o-l,a,o,c);return r}},Ta=class extends Wi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Wi{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=xa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Wi{constructor(t,e,i,n){super(t,e,i,n)}};Xo.prototype.ValueTypeName="vector";var Pc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Ru(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Ru(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ru(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Yo=class{constructor(t,e,i){let n=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,l),a===l&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let p=o[u],A=o[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Yo,Hs=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gn={},Nc=class extends Error{constructor(t,e){super(t),this.response=e}},Vs=class extends Hs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pc.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Gn[t]!==void 0){Gn[t].push({onLoad:e,onProgress:i,onError:n});return}Gn[t]=[],Gn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(a).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&$t("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=Gn[t],u=o.body.getReader(),f=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),p=f?parseInt(f):0,A=p!==0,g=0,d=new ReadableStream({start(m){x();function x(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{g+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:A,loaded:g,total:p});for(let C=0,_=h.length;C<_;C++){let S=h[C];S.onProgress&&S.onProgress(E)}m.enqueue(v),x()}},y=>{m.error(y)})}}});return new Response(d)}else throw new Nc(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return o.json();default:if(l==="")return o.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return o.arrayBuffer().then(A=>p.decode(A))}}}).then(o=>{Pc.add(`file:${t}`,o);let h=Gn[t];delete Gn[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(o)}}).catch(o=>{let h=Gn[t];if(h===void 0)throw this.manager.itemError(t),o;delete Gn[t];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yo=new X,Eo=new ji,gn=new X,qn=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,Eo,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(yo,Eo,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new X,Du=new Zt,Fu=new Zt,Ti=class extends qn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Fu),e.subVectors(Fu,Du)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/o,n*=a.width/c,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fr=class extends qn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,l=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _i=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,Er=1,Lr=class extends Ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(yr,Er,t,e);n.layers=this.layers,this.add(n);let r=new Ti(yr,Er,t,e);r.layers=this.layers,this.add(r);let a=new Ti(yr,Er,t,e);a.layers=this.layers,this.add(a);let l=new Ti(yr,Er,t,e);l.layers=this.layers,this.add(l);let c=new Ti(yr,Er,t,e);c.layers=this.layers,this.add(c);let o=new Ti(yr,Er,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},Jo=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",yA=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",EA="[^"+oh.replace("\\.","")+"]",CA=/((?:WC+[\/:])*)/.source.replace("WC",lh),SA=/(WCOD+)?/.source.replace("WCOD",EA),wA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),MA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),bA=new RegExp("^"+CA+SA+wA+MA+"$"),IA=["material","materials","bones","map"],Uc=class{constructor(t,e,i){let n=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yA,"")}static parseTrackName(t){let e=bA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);IA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[n];if(a===void 0){let o=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Uc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var ph=class ph{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};ph.prototype.isMatrix2=!0;var Oc=ph;function ch(s,t,e,i){let n=TA(i);switch(e){case th:return s*t;case Oi:return s*t/n.components*n.byteLength;case ol:return s*t/n.components*n.byteLength;case ki:return s*t*2/n.components*n.byteLength;case ll:return s*t*2/n.components*n.byteLength;case Ys:return s*t*3/n.components*n.byteLength;case De:return s*t*4/n.components*n.byteLength;case cl:return s*t*4/n.components*n.byteLength;case Ss:case Jn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Da:case Zn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case Js:return Math.max(s,16)*Math.max(t,8)/4;case Gr:case ws:return Math.max(s,8)*Math.max(t,8)/2;case Qr:case Zs:case zr:case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case js:case $s:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ms:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bs:case Cl:case Wr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qr:case Kr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case tr:case Xr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function TA(s){switch(s){case Ht:case jc:return{byteLength:1,components:1};case Xn:case $c:case qe:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Ui:case Cs:case di:return{byteLength:4,components:1};case Or:case kr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Of(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function RA(s){let t=new WeakMap;function e(l,c){let o=l.array,h=l.usage,u=o.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,o,h),l.onUploadCallback();let p;if(o instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=s.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=s.SHORT;else if(o instanceof Uint32Array)p=s.UNSIGNED_INT;else if(o instanceof Int32Array)p=s.INT;else if(o instanceof Int8Array)p=s.BYTE;else if(o instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,o){let h=c.array,u=c.updateRanges;if(s.bindBuffer(o,l),u.length===0)s.bufferSubData(o,0,h);else{u.sort((p,A)=>p.start-A.start);let f=0;for(let p=1;p<u.length;p++){let A=u[f],g=u[p];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,A=u.length;p<A;p++){let g=u[p];s.bufferSubData(o,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:n,remove:r,update:a}}var DA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FA=`#ifdef USE_ALPHAHASH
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
#endif`,LA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GA=`#ifdef USE_BATCHING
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
#endif`,QA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WA=`#ifdef USE_IRIDESCENCE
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
#endif`,qA=`#ifdef USE_BUMPMAP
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
#endif`,KA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$A=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Tm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:DA,alphahash_pars_fragment:FA,alphamap_fragment:LA,alphamap_pars_fragment:PA,alphatest_fragment:NA,alphatest_pars_fragment:UA,aomap_fragment:OA,aomap_pars_fragment:kA,batching_pars_vertex:GA,batching_vertex:QA,begin_vertex:zA,beginnormal_vertex:HA,bsdfs:VA,iridescence_fragment:WA,bumpmap_pars_fragment:qA,clipping_planes_fragment:KA,clipping_planes_pars_fragment:XA,clipping_planes_pars_vertex:YA,clipping_planes_vertex:JA,color_fragment:ZA,color_pars_fragment:jA,color_pars_vertex:$A,color_vertex:tm,common:em,defaultnormal_vertex:im,displacementmap_pars_vertex:nm,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Cm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:Am,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:vm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:ym,lights_pars_begin:Em,lights_toon_fragment:Sm,lights_toon_pars_fragment:wm,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Im,lights_physical_pars_fragment:Tm,lights_fragment_begin:Bm,lights_fragment_maps:Rm,lights_fragment_end:Dm,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Om,map_pars_fragment:km,map_particle_fragment:Gm,map_particle_pars_fragment:Qm,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:qm,morphtarget_pars_vertex:Km,morphtarget_vertex:Xm,normal_fragment_begin:Ym,normal_fragment_maps:Jm,normal_pars_fragment:Zm,normal_pars_vertex:jm,normal_vertex:$m,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:ng,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:Ag,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:_g,specularmap_fragment:yg,specularmap_pars_fragment:Eg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Ig,uv_vertex:Tg,worldpos_vertex:Bg,background_vert:Rg,background_frag:Dg,backgroundCube_vert:Fg,backgroundCube_frag:Lg,cube_vert:Pg,cube_frag:Ng,depth_vert:Ug,depth_frag:Og,distance_vert:kg,distance_frag:Gg,equirect_vert:Qg,equirect_frag:zg,linedashed_vert:Hg,linedashed_frag:Vg,meshbasic_vert:Wg,meshbasic_frag:qg,meshlambert_vert:Kg,meshlambert_frag:Xg,meshmatcap_vert:Yg,meshmatcap_frag:Jg,meshnormal_vert:Zg,meshnormal_frag:jg,meshphong_vert:$g,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:i0,meshtoon_vert:n0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},Rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bn={basic:{uniforms:yi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:yi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:yi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:yi([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:yi([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:yi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:yi([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:yi([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:yi([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:yi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:yi([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:yi([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:yi([Rt.lights,Rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};bn.physical={uniforms:yi([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Sl={r:0,b:0,g:0},u0=new Ae,kf=new ie;kf.set(-1,0,0,0,1,0,0,0,1);function f0(s,t,e,i,n,r){let a=new zt(0),l=n===!0?0:1,c,o,h=null,u=0,f=null;function p(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function A(x){let y=!1,v=p(x);v===null?d(a,l):v&&v.isColor&&(d(v,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){let v=p(y);v&&v.isCubeTexture?(o===void 0&&(o=new pe(new Dr(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:er(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(kf),o.material.toneMapped=de.getTransfer(v.colorSpace)!==Re,(h!==v||u!==v.version||f!==s.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),o.layers.enableAll(),x.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pe(new Ia(2,2),new En({name:"BackgroundMaterial",uniforms:er(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,y){x.getRGB(Sl,ah(s)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:A,addToRenderList:g,dispose:m}}function d0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function l(R,L,F,b,N){let V=!1,Q=u(R,b,F,L);r!==Q&&(r=Q,o(r.object)),V=p(R,b,F,N),V&&A(R,b,F,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(R,L,F,b),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function o(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,L,F,b){let N=b.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let Q=R.isInstancedMesh===!0?R.id:0,U=V[Q];U===void 0&&(U={},V[Q]=U);let k=U[F.id];k===void 0&&(k={},U[F.id]=k);let W=k[N];return W===void 0&&(W=f(c()),k[N]=W),W}function f(R){let L=[],F=[],b=[];for(let N=0;N<e;N++)L[N]=0,F[N]=0,b[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:b,object:R,attributes:{},index:null}}function p(R,L,F,b){let N=r.attributes,V=L.attributes,Q=0,U=F.getAttributes();for(let k in U)if(U[k].location>=0){let K=N[k],lt=V[k];if(lt===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==b}function A(R,L,F,b){let N={},V=L.attributes,Q=0,U=F.getAttributes();for(let k in U)if(U[k].location>=0){let K=V[k];K===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),N[k]=lt,Q++}r.attributes=N,r.attributesNum=Q,r.index=b}function g(){let R=r.newAttributes;for(let L=0,F=R.length;L<F;L++)R[L]=0}function d(R){m(R,0)}function m(R,L){let F=r.newAttributes,b=r.enabledAttributes,N=r.attributeDivisors;F[R]=1,b[R]===0&&(s.enableVertexAttribArray(R),b[R]=1),N[R]!==L&&(s.vertexAttribDivisor(R,L),N[R]=L)}function x(){let R=r.newAttributes,L=r.enabledAttributes;for(let F=0,b=L.length;F<b;F++)L[F]!==R[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function y(R,L,F,b,N,V,Q){Q===!0?s.vertexAttribIPointer(R,L,F,N,V):s.vertexAttribPointer(R,L,F,b,N,V)}function v(R,L,F,b){g();let N=b.attributes,V=F.getAttributes(),Q=L.defaultAttributeValues;for(let U in V){let k=V[U];if(k.location>=0){let W=N[U];if(W===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let K=W.normalized,lt=W.itemSize,ut=t.get(W);if(ut===void 0)continue;let q=ut.buffer,at=ut.type,ht=ut.bytesPerElement,rt=at===s.INT||at===s.UNSIGNED_INT||W.gpuType===Cs;if(W.isInterleavedBufferAttribute){let Z=W.data,ft=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Tt=W.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let wt=0;wt<k.locationSize;wt++)m(k.location+wt,Z.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let wt=0;wt<k.locationSize;wt++)d(k.location+wt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let wt=0;wt<k.locationSize;wt++)y(k.location+wt,lt/k.locationSize,at,K,ft*ht,(Tt+lt/k.locationSize*wt)*ht,rt)}else{if(W.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,W.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Z=0;Z<k.locationSize;Z++)d(k.location+Z);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Z=0;Z<k.locationSize;Z++)y(k.location+Z,lt/k.locationSize,at,K,lt*ht,lt/k.locationSize*Z*ht,rt)}}else if(Q!==void 0){let K=Q[U];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(k.location,K);break;case 3:s.vertexAttrib3fv(k.location,K);break;case 4:s.vertexAttrib4fv(k.location,K);break;default:s.vertexAttrib1fv(k.location,K)}}}}x()}function E(){D();for(let R in i){let L=i[R];for(let F in L){let b=L[F];for(let N in b){let V=b[N];for(let Q in V)h(V[Q].object),delete V[Q];delete b[N]}}delete i[R]}}function C(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let F in L){let b=L[F];for(let N in b){let V=b[N];for(let Q in V)h(V[Q].object),delete V[Q];delete b[N]}}delete i[R.id]}function _(R){for(let L in i){let F=i[L];for(let b in F){let N=F[b];if(N[R.id]===void 0)continue;let V=N[R.id];for(let Q in V)h(V[Q].object),delete V[Q];delete N[R.id]}}}function S(R){for(let L in i){let F=i[L],b=R.isInstancedMesh===!0?R.id:0,N=F[b];if(N!==void 0){for(let V in N){let Q=N[V];for(let U in Q)h(Q[U].object),delete Q[U];delete N[V]}delete F[b],Object.keys(F).length===0&&delete i[L]}}}function D(){T(),a=!0,r!==n&&(r=n,o(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:D,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:d,disableUnusedAttributes:x}}function p0(s,t,e){let i;function n(c){i=c}function r(c,o){s.drawArrays(i,c,o),e.update(o,i,1)}function a(c,o,h){h!==0&&(s.drawArraysInstanced(i,c,o,h),e.update(o,i,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,h);let f=0;for(let p=0;p<h;p++)f+=o[p];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function A0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==De&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ht&&_!==di&&!S&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&($t("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:C}}function m0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new hn,l=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||n;return n=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let A=u.clippingPlanes,g=u.clipIntersection,d=u.clipShadows,m=s.get(u);if(!n||A===null||A.length===0||r&&!d)r?h(null):o();else{let x=r?0:i,y=x*4,v=m.clippingState||null;c.value=v,v=h(A,f,y,p);for(let E=0;E!==y;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,A){let g=u!==null?u.length:0,d=null;if(g!==0){if(d=c.value,A!==!0||d===null){let m=p+g*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let y=0,v=p;y!==g;++y,v+=4)a.copy(u[y]).applyMatrix4(x,l),a.normal.toArray(d,v),d[v+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}var Ua=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new wa(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Dr(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:Ws});r.uniforms.tEquirect.value=e;let a=new pe(n,r),l=e.minFilter;return e.minFilter===ui&&(e.minFilter=be),new Lr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},gf=256,g0=3,x0=20,Gf=256,Qf=16,v0=3,_0=new X,y0=new zt,Ml=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new pe(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:l=_0}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,A=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(y0));let d=new Lr(i,n,h);return d.position.copy(l),d.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=A,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,ff(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===Ur?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),i=Math.log2(t)-g0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Es||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=C0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=i;a++){let l=s.lodToRoughness(a,i);if(a>i-v0)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(l,4)))+.5:0;n.roughness.value=l,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function xf(s,t,e){return new Ua(s,{minFilter:ui,generateMipmaps:t,type:qe,colorSpace:Vn,depthBuffer:e})}function Oa(s,t,e){return new En({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ri,blending:Ws,depthTest:!1,depthWrite:!1})}function E0(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function C0(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function S0(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function vf(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===el||p===il)if(t.has(f)){let A=t.get(f).texture;return l(A,f.mapping)}else{let A=f.image;if(A&&A.height>0){let g=new Ua(A.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",o),l(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,A=p===el||p===il,g=p===Es||p===Ur;if(A||g){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Ml(s)),d=A?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let x=f.image;return A&&x&&x.height>0||g&&x&&c(x)?(i===null&&(i=new Ml(s)),d=A?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function l(f,p){return p===el?f.mapping=Es:p===il&&(f.mapping=Ur),f}function c(f){let p=0,A=6;for(let g=0;g<A;g++)f[g]!==void 0&&p++;return p===A}function o(f){let p=f.target;p.removeEventListener("dispose",o);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function M0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ga("WebGLRenderer: "+i+" extension not supported."),n}}}function b0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(A=>delete n[A]);function l(A){c(A.target)}function c(A){A.index!==null&&t.remove(A.index);for(let d in A.attributes)t.remove(A.attributes[d]);A.removeEventListener("dispose",l),delete n[A.id],a.unregister(A);let g=r.get(A);g&&(t.remove(g),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function o(A,g){return n[g.id]!==void 0||(g.addEventListener("dispose",l),n[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(A){let g=A.attributes;for(let d in g)t.update(g[d],s.ARRAY_BUFFER)}function u(A){let g=A.index,d=A.attributes.position,m=0;if(d===void 0)return;let x=g!==null?g.array.length:d.array.length/3-1,y=d.count>=65535?Sa:Ca,v=new y(Math.ceil(x/3)*6,1),E=v.array;if(g!==null){let _=g.array;m=g.version;for(let S=0,D=0;S<x;S+=3){let T=_[S+0],R=_[S+1],L=_[S+2];E[D++]=T,E[D++]=R,E[D++]=R,E[D++]=L,E[D++]=L,E[D++]=T}}else{m=d.version;for(let _=0,S=0;_<x;_+=3){let D=_+0,T=_+1,R=_+2;E[S++]=D,E[S++]=T,E[S++]=T,E[S++]=R,E[S++]=R,E[S++]=D}}v.version=m;let C=r.get(A);C&&t.remove(C),r.set(A,v)}function f(A){let g=r.get(A);if(g){let d=A.index;d!==null&&g.version<d.version&&u(A)}else u(A);return r.get(A)}function p(){for(let A in n){let g=n[A].deref();g!==void 0&&c(g)}}return{get:o,update:h,getWireframeAttribute:f,dispose:p}}function I0(s,t,e){let i;function n(u){i=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function o(u,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,u*a,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let g=0;for(let d=0;d<p;d++)g+=f[d];e.update(g,i,1)}this.setMode=n,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function T0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function B0(s,t,e){let i=new WeakMap,n=new Pt;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let D=function(){_.dispose(),i.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,A=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],y=0;p===!0&&(y=1),A===!0&&(y=2),g===!0&&(y=3);let v=l.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*E*4*u),_=new Gs(C,v,E,u);_.type=di,_.needsUpdate=!0;let S=y*4;for(let T=0;T<u;T++){let R=d[T],L=m[T],F=x[T],b=v*E*4*T;for(let N=0;N<R.count;N++){let V=N*S;p===!0&&(n.fromBufferAttribute(R,N),C[b+V+0]=n.x,C[b+V+1]=n.y,C[b+V+2]=n.z,C[b+V+3]=0),A===!0&&(n.fromBufferAttribute(L,N),C[b+V+4]=n.x,C[b+V+5]=n.y,C[b+V+6]=n.z,C[b+V+7]=0),g===!0&&(n.fromBufferAttribute(F,N),C[b+V+8]=n.x,C[b+V+9]=n.y,C[b+V+10]=n.z,C[b+V+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new Zt(v,E)},i.set(l,f),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<o.length;g++)p+=o[g];let A=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",o)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function R0(s,t,e,i,n){let r=new WeakMap;function a(o){let h=n.render.frame,u=o.geometry,f=t.get(o,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,s.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var D0={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function F0(s,t,e,i,n,r){let a=new Ue(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Ke;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new Cn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(h,u),p=new Fr(-1,1,1,-1,0,1),A=null,g=null,d=!1,m,x=null,y=[],v=!1;this.setSize=function(E,C){a.setSize(E,C),l!==null&&l.setSize(E,C),c!==null&&c.setSize(E,C);for(let _=0;_<y.length;_++){let S=y[_];S.setSize&&S.setSize(E,C)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let C=a.width,_=a.height;y.length>0&&l===null&&(l=new Ue(C,_,{type:qe,depthBuffer:!1,stencilBuffer:!1}),c=new Ue(C,_,{type:qe,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&y.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&o===null&&(o=new $i(C,_),r===!0&&(o.format=Yn,o.type=Xs)),a.dispose(),a.depthTexture=S?o:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<y.length;D++){let T=y[D];T.setSize&&T.setSize(C,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(o)}},this.begin=function(E,C){if(d||E.toneMapping===wn&&y.length===0)return!1;if(x=C,C!==null){let _=C.width,S=C.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return v===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=wn,!0},this.hasRenderPass=function(){return v},this.end=function(E,C){E.toneMapping=m,d=!0;let _=a,S=l;for(let D=0;D<y.length;D++){let T=y[D];T.enabled!==!1&&(T.render(E,S,_,C),T.needsSwap!==!1&&(_=S,S=S===l?c:l))}if(A!==E.outputColorSpace||g!==E.toneMapping){A=E.outputColorSpace,g=E.toneMapping,u.defines={},de.getTransfer(A)===Re&&(u.defines.SRGB_TRANSFER="");let D=D0[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(x),E.render(f,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zf=new ni,Hf=new $i(1,1),Vf=new Ma(1),Wf=new Gs,qf=new Tr,Kf=new wa,yf=[],Ef=[],Cf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function Jr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=yf[n];if(r===void 0&&(r=new Float32Array(n),yf[n]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function si(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ri(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Il(s,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function L0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function P0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2fv(this.addr,t),ri(e,t)}}function N0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;s.uniform3fv(this.addr,t),ri(e,t)}}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4fv(this.addr,t),ri(e,t)}}function O0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;wf.set(i),s.uniformMatrix2fv(this.addr,!1,wf),ri(e,i)}}function k0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Sf.set(i),s.uniformMatrix3fv(this.addr,!1,Sf),ri(e,i)}}function G0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Cf.set(i),s.uniformMatrix4fv(this.addr,!1,Cf),ri(e,i)}}function Q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2iv(this.addr,t),ri(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;s.uniform3iv(this.addr,t),ri(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4iv(this.addr,t),ri(e,t)}}function W0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2uiv(this.addr,t),ri(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;s.uniform3uiv(this.addr,t),ri(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4uiv(this.addr,t),ri(e,t)}}function Tl(s){return s.version===0&&(s.compareFunction=nh,s.needsUpdate=!0),s}function Y0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Tl(Hf):r=zf,e.setTexture2D(t||r,n)}function J0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||qf,n)}function Z0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Tl(Vf):r=Kf,e.setTextureCube(t||r,n)}function j0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Wf,n)}function $0(s){switch(s){case 5126:return L0;case 35664:return P0;case 35665:return N0;case 35666:return U0;case 35674:return O0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return Q0;case 35667:case 35671:return z0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return q0;case 36295:return K0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return j0}}function t1(s,t){s.uniform1fv(this.addr,t)}function e1(s,t){let e=Jr(t,this.size,2);s.uniform2fv(this.addr,e)}function i1(s,t){let e=Jr(t,this.size,3);s.uniform3fv(this.addr,e)}function n1(s,t){let e=Jr(t,this.size,4);s.uniform4fv(this.addr,e)}function s1(s,t){let e=Jr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function r1(s,t){let e=Jr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function a1(s,t){let e=Jr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function o1(s,t){s.uniform1iv(this.addr,t)}function l1(s,t){s.uniform2iv(this.addr,t)}function c1(s,t){s.uniform3iv(this.addr,t)}function h1(s,t){s.uniform4iv(this.addr,t)}function u1(s,t){s.uniform1uiv(this.addr,t)}function f1(s,t){s.uniform2uiv(this.addr,t)}function d1(s,t){s.uniform3uiv(this.addr,t)}function p1(s,t){s.uniform4uiv(this.addr,t)}function A1(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);si(i,r)||(s.uniform1iv(this.addr,r),ri(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Tl(Hf):a=zf;for(let l=0;l!==n;++l)e.setTexture2D(t[l]||a,r[l])}function m1(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);si(i,r)||(s.uniform1iv(this.addr,r),ri(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||qf,r[a])}function g1(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);si(i,r)||(s.uniform1iv(this.addr,r),ri(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Tl(Vf):a=Kf;for(let l=0;l!==n;++l)e.setTextureCube(t[l]||a,r[l])}function x1(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);si(i,r)||(s.uniform1iv(this.addr,r),ri(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function v1(s){switch(s){case 5126:return t1;case 35664:return e1;case 35665:return i1;case 35666:return n1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return f1;case 36295:return d1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let l=n[r];l.setValue(t,e[l.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Mf(s,t){s.seq.push(t),s.map[t.id]=t}function _1(s,t,e){let i=s.name,n=i.length;for(Ah.lastIndex=0;;){let r=Ah.exec(i),a=Ah.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===n){Mf(e,o===void 0?new gh(l,s,t):new xh(l,s,t));break}else{let u=e.map[l];u===void 0&&(u=new vh(l),Mf(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);_1(l,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function bf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var y1=37297,E1=0;function C1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var If=new ie;function S1(s){de._getMatrix(If,de.workingColorSpace,s);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case Mr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C1(s.getShaderSource(t),l)}else return r}function w1(s,t){let e=S1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M1={[Vc]:"Linear",[Wc]:"Reinhard",[qc]:"Cineon",[Kc]:"ACESFilmic",[Yc]:"AgX",[Jc]:"Neutral",[Xc]:"Custom"};function b1(s,t){let e=M1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new X;function I1(){de.getLuminanceCoefficients(wl);let s=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function B1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function Na(s){return s!==""}function Bf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(s){return s.replace(D1,F1)}function F1(s,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(s){return s.replace(L1,P1)}function P1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ff(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var N1={[Ba]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function U1(s){return N1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var O1={[Ur]:"ENVMAP_MODE_REFRACTION"};function k1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":O1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G1={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function Q1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":G1[s.combine]||"ENVMAP_BLENDING_NONE"}function z1(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=U1(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k1(e),u=Q1(e),f=T1(e),p=B1(r),A=n.createProgram(),g,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?fe.tonemapping_pars_fragment:"",e.toneMapping!==wn?b1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,w1("linearToOutputTexel",e.outputColorSpace),I1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=_h(a),a=Bf(a,e),a=Rf(a,e),l=_h(l),l=Bf(l,e),l=Rf(l,e),a=Df(a),l=Df(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===$n?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$n?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+g+a,y=m+d+l,v=bf(n,n.VERTEX_SHADER,x),E=bf(n,n.FRAGMENT_SHADER,y);n.attachShader(A,v),n.attachShader(A,E),e.index0AttributeName!==void 0?n.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(A,0,"position"),n.linkProgram(A);function C(T){if(s.debug.checkShaderErrors){let R=n.getProgramInfoLog(A)||"",L=n.getShaderInfoLog(v)||"",F=n.getShaderInfoLog(E)||"",b=R.trim(),N=L.trim(),V=F.trim(),Q=!0,U=!0;if(n.getProgramParameter(A,n.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,A,v,E);else{let k=Tf(n,v,"vertex"),W=Tf(n,E,"fragment");ee("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(A,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+k+`
`+W)}else b!==""?$t("WebGLProgram: Program Info Log:",b):(N===""||V==="")&&(U=!1);U&&(T.diagnostics={runnable:Q,programLog:b,vertexShader:{log:N,prefix:g},fragmentShader:{log:V,prefix:d}})}n.deleteShader(v),n.deleteShader(E),_=new Yr(n,A),S=R1(n,A)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(A,y1)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=v,this.fragmentShader=E,this}var H1=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=H1++,this.code=t,this.usedTimes=0}};function V1(s){return s===ki||s===$s||s===tr}function W1(s,t,e,i,n,r){let a=new ya,l=new yh,c=new Set,o=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function A(_,S,D,T,R,L){let F=T.fog,b=R.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=t.get(_.envMap||N,V),U=f[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let W=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,K=W!==void 0?W.length:0,lt=0;b.morphAttributes.position!==void 0&&(lt=1),b.morphAttributes.normal!==void 0&&(lt=2),b.morphAttributes.color!==void 0&&(lt=3);let ut,q,at,ht;if(U){let Mt=bn[U];ut=Mt.vertexShader,q=Mt.fragmentShader}else{ut=_.vertexShader,q=_.fragmentShader;let Mt=l.getVertexShaderStage(_),ge=l.getFragmentShaderStage(_);l.update(_,Mt,ge),at=Mt.id,ht=ge.id}let rt=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),ft=R.isInstancedMesh===!0,Tt=R.isBatchedMesh===!0,wt=!!_.map,Xt=!!_.matcap,Ft=!!Q,Lt=Ft&&Q.isPMREMTexture===!0,ae=!!_.aoMap,Ct=!!_.lightMap,te=!!_.bumpMap&&_.wireframe===!1,Yt=!!_.normalMap,ue=!!_.displacementMap,ce=!!_.emissiveMap,se=!!_.metalnessMap,Te=!!_.roughnessMap,oe=_.anisotropy>0,H=_.clearcoat>0,ke=_.diffuseRoughness>0,Ee=_.dispersion>0,Ce=_.retroreflectivity>0,St=_.iridescence>0,Qe=_.sheen>0,qt=_.transmission>0,Jt=oe&&!!_.anisotropyMap,B=H&&!!_.clearcoatMap,w=H&&!!_.clearcoatNormalMap,Y=H&&!!_.clearcoatRoughnessMap,dt=ke&&!!_.diffuseRoughnessMap,ot=St&&!!_.iridescenceMap,xt=St&&!!_.iridescenceThicknessMap,gt=Qe&&!!_.sheenColorMap,et=Qe&&!!_.sheenRoughnessMap,nt=!!_.specularMap,yt=!!_.specularColorMap,O=!!_.specularIntensityMap,st=qt&&!!_.transmissionMap,tt=qt&&!!_.thicknessMap,vt=!!_.gradientMap,mt=!!_.alphaMap,Et=_.alphaTest>0,Vt=!!_.alphaHash,re=!!_.extensions,pt=wn;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pt=s.toneMapping);let Kt=Lt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Gt={shaderID:U,shaderType:_.type,shaderName:_.name,vertexShader:ut,fragmentShader:q,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Tt,batchingColor:Tt&&R._colorsTexture!==null,instancing:ft,instancingColor:ft&&R.instanceColor!==null,instancingMorph:ft&&R.morphTexture!==null,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:wt,matcap:Xt,envMap:Ft,envMapMode:Ft&&Q.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?Kt.length-1:null,envMapSize:Lt?Kt[0].width:null,aoMap:ae,lightMap:Ct,bumpMap:te,normalMap:Yt,displacementMap:ue,emissiveMap:ce,normalMapObjectSpace:Yt&&_.normalMapType===$u,normalMapTangentSpace:Yt&&_.normalMapType===eh,packedNormalMap:Yt&&_.normalMapType===eh&&V1(_.normalMap.format),metalnessMap:se,roughnessMap:Te,anisotropy:oe,anisotropyMap:Jt,clearcoat:H,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:ke,diffuseRoughnessMap:dt,dispersion:Ee,retroreflection:Ce,iridescence:St,iridescenceMap:ot,iridescenceThicknessMap:xt,sheen:Qe,sheenColorMap:gt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:yt,specularIntensityMap:O,transmission:qt,transmissionMap:st,thicknessMap:tt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:Et,alphaHash:Vt,combine:_.combine,mapUv:wt&&p(_.map.channel),aoMapUv:ae&&p(_.aoMap.channel),lightMapUv:Ct&&p(_.lightMap.channel),bumpMapUv:te&&p(_.bumpMap.channel),normalMapUv:Yt&&p(_.normalMap.channel),displacementMapUv:ue&&p(_.displacementMap.channel),emissiveMapUv:ce&&p(_.emissiveMap.channel),metalnessMapUv:se&&p(_.metalnessMap.channel),roughnessMapUv:Te&&p(_.roughnessMap.channel),anisotropyMapUv:Jt&&p(_.anisotropyMap.channel),clearcoatMapUv:B&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(_.sheenRoughnessMap.channel),specularMapUv:nt&&p(_.specularMap.channel),specularColorMapUv:yt&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:st&&p(_.transmissionMap.channel),thicknessMapUv:tt&&p(_.thicknessMap.channel),alphaMapUv:mt&&p(_.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Yt||oe),vertexNormals:!!b.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!b.attributes.uv&&(wt||mt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||b.attributes.normal===void 0&&Yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:wt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:ce&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===me,flipSided:_.side===Ri,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(d(S,_),m(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function d(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=f[_.type],D;if(S){let T=bn[S];D=pf.clone(T.uniforms)}else D=_.uniforms;return D}function y(_,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new z1(s,S,_,n),o.push(D),h.set(S,D)),D}function v(_){if(--_.usedTimes===0){let S=o.indexOf(_);o[S]=o[o.length-1],o.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function C(){l.dispose()}return{getParameters:A,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:o,dispose:C}}function q1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function n(a,l,c){s.get(a)[l]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function K1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,A,g,d,m){let x=s[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:A,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:d,group:m},s[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=A,x.materialVariant=a(f),x.groupOrder=g,x.renderOrder=f.renderOrder,x.z=d,x.group=m),t++,x}function c(f,p,A,g,d,m,x){x.reversedDepth===!0&&(d=-d);let y=l(f,p,A,g,d,m);A.transmission>0?i.push(y):A.transparent===!0?n.push(y):e.push(y)}function o(f,p,A,g,d,m){let x=l(f,p,A,g,d,m);A.transmission>0?i.unshift(x):A.transparent===!0?n.unshift(x):e.unshift(x)}function h(f,p){e.length>1&&e.sort(f||K1),i.length>1&&i.sort(p||Lf),n.length>1&&n.sort(p||Lf)}function u(){for(let f=t,p=s.length;f<p;f++){let A=s[f];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:o,finish:u,sort:h}}function X1(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Pf,s.set(i,[a])):n>=r.length?(a=new Pf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Y1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new zt};break;case"SpotLight":e={position:new X,direction:new X,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function J1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Z1=0;function j1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $1(s){let t=new Y1,e=J1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new X);let n=new X,r=new Ae,a=new Ae;function l(o){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,A=0,g=0,d=0,m=0,x=0,y=0,v=0,E=0,C=0,_=0,S=0,D=0,T=0;o.sort(j1);for(let L=0,F=o.length;L<F;L++){let b=o[L],N=b.color,V=b.intensity,Q=b.distance,U=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ki?U=b.shadow.map.texture:U=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=N.r*V,u+=N.g*V,f+=N.b*V;else if(b.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(b.sh.coefficients[k],V);T++}else if(b.isSunLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let W=b.shadow,K=e.get(b);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[A]=K,i.sunShadowMap[A]=U;let lt=W.getViewportCount();for(let ut=0;ut<lt;ut++)i.sunShadowMatrix[g+ut]=W.getMatrix(ut),i.sunShadowCascade[g+ut]=W._cascadeData[ut];g+=lt,A++}i.sun[p]=k,p++}else if(b.isDirectionalLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let W=b.shadow,K=e.get(b);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=b.shadow.matrix,E++}i.directional[d]=k,d++}else if(b.isSpotLight){let k=t.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(N).multiplyScalar(V),k.distance=Q,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,i.spot[x]=k;let W=b.shadow;if(b.map&&(i.spotLightMap[S]=b.map,S++,W.updateMatrices(b),b.castShadow&&D++),i.spotLightMatrix[x]=W.matrix,b.castShadow){let K=e.get(b);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=U,_++}x++}else if(b.isRectAreaLight){let k=t.get(b);k.color.copy(N).multiplyScalar(V),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),i.rectArea[y]=k,y++}else if(b.isPointLight){let k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){let W=b.shadow,K=e.get(b);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=b.shadow.matrix,C++}i.point[m]=k,m++}else if(b.isHemisphereLight){let k=t.get(b);k.skyColor.copy(b.color).multiplyScalar(V),k.groundColor.copy(b.groundColor).multiplyScalar(V),i.hemi[v]=k,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==v||R.numSunShadows!==A||R.numDirectionalShadows!==E||R.numPointShadows!==C||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=d,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=T,R.sunLength=p,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=v,R.numSunShadows=A,R.numDirectionalShadows=E,R.numPointShadows=C,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=T,i.version=Z1++)}function c(o,h){let u=0,f=0,p=0,A=0,g=0,d=0,m=h.matrixWorldInverse;for(let x=0,y=o.length;x<y;x++){let v=o[x];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),f++}else if(v.isSpotLight){let E=i.spot[A];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),A++}else if(v.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:l,setupView:c,state:i}}function Nf(s){let t=new $1(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function l(u){i.push(u)}function c(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function tx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),l;return a===void 0?(l=new Nf(s),t.set(n,[l])):r>=a.length?(l=new Nf(s),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],sx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Uf=new Ae,Pa=new X,mh=new X;function rx(s,t,e){let i=new Wn,n=new Zt,r=new Zt,a=new Pt,l=new ko,c=new Go,o={},h=e.maxTextureSize,u={[qi]:Ri,[Ri]:qi,[me]:me},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:ex,fragmentShader:ix}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let A=new Ke;A.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pe(A,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(C,_,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;this.type===Nu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);let D=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ws),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(N=>N.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,N=C.length;b<N;b++){let V=C[b],Q=V.shadow;if(Q===void 0){$t("WebGLShadowMap:",V,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);let U=Q.getFrameExtents();n.multiply(U),r.copy(Q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/U.x),n.x=r.x*U.x,Q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/U.y),n.y=r.y*U.y,Q.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=k,Q.map===null||F===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Pr){if(V.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Ue(n.x,n.y,{format:ki,type:qe,minFilter:be,magFilter:be,generateMipmaps:!1}),Q.map.texture.name=V.name+".shadowMap",Q.map.depthTexture=new $i(n.x,n.y,di),Q.map.depthTexture.name=V.name+".shadowMapDepth",Q.map.depthTexture.format=Hn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=He,Q.map.depthTexture.magFilter=He}else V.isPointLight?(Q.map=new Ua(n.x),Q.map.depthTexture=new Ma(n.x,Ui)):(Q.map=new Ue(n.x,n.y),Q.map.depthTexture=new $i(n.x,n.y,Ui)),Q.map.depthTexture.name=V.name+".shadowMap",Q.map.depthTexture.format=Hn,this.type===Ba?(Q.map.depthTexture.compareFunction=k?ih:Fa,Q.map.depthTexture.minFilter=be,Q.map.depthTexture.magFilter=be):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=He,Q.map.depthTexture.magFilter=He);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==n.x||Q.map.height!==n.y)&&Q.map.setSize(n.x,n.y);let W=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();V.isPointLight!==!0&&Q.updateMatrices(V,S);let K=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:S.layers;for(let lt=0;lt<W;lt++){let ut=Q.getCamera(lt);if(V.isPointLight){let q=Q.camera,at=Q.matrix,ht=V.distance||q.far;ht!==q.far&&(q.far=ht,q.updateProjectionMatrix()),Pa.setFromMatrixPosition(V.matrixWorld),q.position.copy(Pa),mh.copy(q.position),mh.add(nx[lt]),q.up.copy(sx[lt]),q.lookAt(mh),q.updateMatrixWorld(),at.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Uf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Uf,q.coordinateSystem,q.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(Q.map),s.clear());let q=Q.getViewport(lt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}i=Q.getFrustum(lt),v(_,S,ut,V,K,this.type)}Q.isPointLightShadow!==!0&&this.type===Pr&&x(Q,S),Q.needsUpdate=!1}m=this.type,d.needsUpdate=!1,s.setRenderTarget(D,T,R)};function x(C,_){let S=t.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ue(n.x,n.y,{format:ki,type:qe}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(_,null,S,f,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(_,null,S,p,g,null)}function y(C,_,S,D){let T=null,R=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?c:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,F=_.uuid,b=o[L];b===void 0&&(b={},o[L]=b);let N=b[F];N===void 0&&(N=T.clone(),b[F]=N,_.addEventListener("dispose",E)),T=N}if(T.visible=_.visible,T.wireframe=_.wireframe,D===Pr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=s.properties.get(T);L.light=S}return T}function v(C,_,S,D,T,R){if(C.visible===!1)return;if(C.layers.test(T)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&R===Pr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let b=t.update(C),N=C.material;if(Array.isArray(N)){let V=b.groups;for(let Q=0,U=V.length;Q<U;Q++){let k=V[Q],W=N[k.materialIndex];if(W&&W.visible){let K=y(C,W,D,R);C.onBeforeShadow(s,C,_,S,b,K,k),s.renderBufferDirect(S,null,b,K,C,k),C.onAfterShadow(s,C,_,S,b,K,k)}}}else if(N.visible){let V=y(C,N,D,R);C.onBeforeShadow(s,C,_,S,b,V,null),s.renderBufferDirect(S,null,b,V,C,null),C.onAfterShadow(s,C,_,S,b,V,null)}}let F=C.children;for(let b=0,N=F.length;b<N;b++)v(F[b],_,S,D,T,R)}function E(C){C.target.removeEventListener("dispose",E);for(let S in o){let D=o[S],T=C.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function ax(s,t){function e(){let O=!1,st=new Pt,tt=null,vt=new Pt(0,0,0,0);return{setMask:function(mt){tt!==mt&&!O&&(s.colorMask(mt,mt,mt,mt),tt=mt)},setLocked:function(mt){O=mt},setClear:function(mt,Et,Vt,re,pt){pt===!0&&(mt*=re,Et*=re,Vt*=re),st.set(mt,Et,Vt,re),vt.equals(st)===!1&&(s.clearColor(mt,Et,Vt,re),vt.copy(st))},reset:function(){O=!1,tt=null,vt.set(-1,0,0,0)}}}function i(){let O=!1,st=!1,tt=null,vt=null,mt=null;return{setReversed:function(Et){if(st!==Et){let Vt=t.get("EXT_clip_control");Et?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),st=Et;let re=mt;mt=null,this.setClear(re)}},getReversed:function(){return st},setTest:function(Et){Et?Z(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(Et){tt!==Et&&!O&&(s.depthMask(Et),tt=Et)},setFunc:function(Et){if(st&&(Et=uf[Et]),vt!==Et){switch(Et){case wo:s.depthFunc(s.NEVER);break;case Mo:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Sr:s.depthFunc(s.LEQUAL);break;case Io:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case wr:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=Et}},setLocked:function(Et){O=Et},setClear:function(Et){mt!==Et&&(mt=Et,st&&(Et=1-Et),s.clearDepth(Et))},reset:function(){O=!1,tt=null,vt=null,mt=null,st=!1}}}function n(){let O=!1,st=null,tt=null,vt=null,mt=null,Et=null,Vt=null,re=null,pt=null;return{setTest:function(Kt){O||(Kt?Z(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!O&&(s.stencilMask(Kt),st=Kt)},setFunc:function(Kt,Gt,Mt){(tt!==Kt||vt!==Gt||mt!==Mt)&&(s.stencilFunc(Kt,Gt,Mt),tt=Kt,vt=Gt,mt=Mt)},setOp:function(Kt,Gt,Mt){(Et!==Kt||Vt!==Gt||re!==Mt)&&(s.stencilOp(Kt,Gt,Mt),Et=Kt,Vt=Gt,re=Mt)},setLocked:function(Kt){O=Kt},setClear:function(Kt){pt!==Kt&&(s.clearStencil(Kt),pt=Kt)},reset:function(){O=!1,st=null,tt=null,vt=null,mt=null,Et=null,Vt=null,re=null,pt=null}}}let r=new e,a=new i,l=new n,c={},o=new WeakMap,h={},u={},f={},p=new WeakMap,A=[],g=null,d=!1,m=null,x=null,y=null,v=null,E=null,C=null,_=null,S=new zt(0,0,0),D=0,T=!1,R=null,L=null,F=null,b=null,N=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,U=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(k)[1]),Q=U>=1):k.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Q=U>=2);let W=null,K={},lt=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),q=new Pt().fromArray(lt),at=new Pt().fromArray(ut);function ht(O,st,tt,vt){let mt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(O,Et),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<tt;Vt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(st+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return Et}let rt={};rt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Z(s.DEPTH_TEST),a.setFunc(Sr),te(!1),Yt(kc),Z(s.CULL_FACE),ae(Ws);function Z(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function ft(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Tt(O,st){return f[O]!==st?(s.bindFramebuffer(O,st),f[O]=st,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=st),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=st),!0):!1}function wt(O,st){let tt=A,vt=!1;if(O){tt=p.get(st),tt===void 0&&(tt=[],p.set(st,tt));let mt=O.textures;if(tt.length!==mt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Vt=mt.length;Et<Vt;Et++)tt[Et]=s.COLOR_ATTACHMENT0+Et;tt.length=mt.length,vt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,vt=!0);vt&&s.drawBuffers(tt)}function Xt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let Ft={[Kn]:s.FUNC_ADD,[Uu]:s.FUNC_SUBTRACT,[Ou]:s.FUNC_REVERSE_SUBTRACT};Ft[jo]=s.MIN,Ft[$o]=s.MAX;let Lt={[tl]:s.ZERO,[Sn]:s.ONE,[ku]:s.SRC_COLOR,[zc]:s.SRC_ALPHA,[Wu]:s.SRC_ALPHA_SATURATE,[Hu]:s.DST_COLOR,[Qu]:s.DST_ALPHA,[Gu]:s.ONE_MINUS_SRC_COLOR,[Nr]:s.ONE_MINUS_SRC_ALPHA,[Vu]:s.ONE_MINUS_DST_COLOR,[zu]:s.ONE_MINUS_DST_ALPHA,[qu]:s.CONSTANT_COLOR,[Ku]:s.ONE_MINUS_CONSTANT_COLOR,[Xu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(O,st,tt,vt,mt,Et,Vt,re,pt,Kt){if(O===Ws){d===!0&&(ft(s.BLEND),d=!1);return}if(d===!1&&(Z(s.BLEND),d=!0),O!==Ks){if(O!==m||Kt!==T){if((x!==Kn||E!==Kn)&&(s.blendEquation(s.FUNC_ADD),x=Kn,E=Kn),Kt)switch(O){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFunc(s.ONE,s.ONE);break;case Gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",O);break}else switch(O){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",O);break}y=null,v=null,C=null,_=null,S.set(0,0,0),D=0,m=O,T=Kt}return}mt=mt||st,Et=Et||tt,Vt=Vt||vt,(st!==x||mt!==E)&&(s.blendEquationSeparate(Ft[st],Ft[mt]),x=st,E=mt),(tt!==y||vt!==v||Et!==C||Vt!==_)&&(s.blendFuncSeparate(Lt[tt],Lt[vt],Lt[Et],Lt[Vt]),y=tt,v=vt,C=Et,_=Vt),(re.equals(S)===!1||pt!==D)&&(s.blendColor(re.r,re.g,re.b,pt),S.copy(re),D=pt),m=O,T=!1}function Ct(O,st){O.side===me?ft(s.CULL_FACE):Z(s.CULL_FACE);let tt=O.side===Ri;st&&(tt=!tt),te(tt),O.blending===ys&&O.transparent===!1?ae(Ws):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;l.setTest(vt),vt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ce(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(O){R!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),R=O)}function Yt(O){O!==Lu?(Z(s.CULL_FACE),O!==L&&(O===kc?s.cullFace(s.BACK):O===Pu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),L=O}function ue(O){O!==F&&(Q&&s.lineWidth(O),F=O)}function ce(O,st,tt){O?(Z(s.POLYGON_OFFSET_FILL),(b!==st||N!==tt)&&(b=st,N=tt,a.getReversed()&&(st=-st,tt=-tt),s.polygonOffset(st,tt))):ft(s.POLYGON_OFFSET_FILL)}function se(O){O?Z(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function Te(O){O===void 0&&(O=s.TEXTURE0+V-1),W!==O&&(s.activeTexture(O),W=O)}function oe(O,st,tt){tt===void 0&&(W===null?tt=s.TEXTURE0+V-1:tt=W);let vt=K[tt];vt===void 0&&(vt={type:void 0,texture:void 0},K[tt]=vt),(vt.type!==O||vt.texture!==st)&&(W!==tt&&(s.activeTexture(tt),W=tt),s.bindTexture(O,st||rt[O]),vt.type=O,vt.texture=st)}function H(){let O=K[W];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ke(){try{s.compressedTexImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Ce(){try{s.texSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function St(){try{s.texSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Qe(){try{s.compressedTexSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function qt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Jt(){try{s.texStorage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function B(){try{s.texStorage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function w(){try{s.texImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function Y(){try{s.texImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function dt(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function ot(O,st){u[O]!==st&&(s.pixelStorei(O,st),u[O]=st)}function xt(O){q.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function gt(O){at.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),at.copy(O))}function et(O,st){let tt=o.get(st);tt===void 0&&(tt=new WeakMap,o.set(st,tt));let vt=tt.get(O);vt===void 0&&(vt=s.getUniformBlockIndex(st,O.name),s.uniformBlockBinding(st,vt,vt),tt.set(O,vt))}function nt(O,st,tt){let mt=o.get(st).get(O);c[mt]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,tt),c[mt]=tt)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,K={},f={},c={},p=new WeakMap,A=[],g=null,d=!1,m=null,x=null,y=null,v=null,E=null,C=null,_=null,S=new zt(0,0,0),D=0,T=!1,R=null,L=null,F=null,b=null,N=null,q.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Z,disable:ft,bindFramebuffer:Tt,drawBuffers:wt,useProgram:Xt,setBlending:ae,setMaterial:Ct,setFlipSided:te,setCullFace:Yt,setLineWidth:ue,setPolygonOffset:ce,setScissorTest:se,activeTexture:Te,bindTexture:oe,unbindTexture:H,compressedTexImage2D:ke,compressedTexImage3D:Ee,texImage2D:w,texImage3D:Y,pixelStorei:ot,getParameter:dt,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Jt,texStorage3D:B,texSubImage2D:Ce,texSubImage3D:St,compressedTexSubImage2D:Qe,compressedTexSubImage3D:qt,scissor:xt,viewport:gt,reset:yt}}function ox(s,t,e,i,n,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Zt,h=new WeakMap,u=new Set,f,p=new WeakMap,A=new Set,g=new FinalizationRegistry(B=>A.delete(B)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,w){return d?new OffscreenCanvas(B,w):_a("canvas")}function x(B,w,Y){let dt=1,ot=Jt(B);if((ot.width>Y||ot.height>Y)&&(dt=Y/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let xt=Math.floor(dt*ot.width),gt=Math.floor(dt*ot.height);f===void 0&&(f=m(xt,gt));let et=w?m(xt,gt):f;return et.width=xt,et.height=gt,et.getContext("2d").drawImage(B,0,0,xt,gt),$t("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+xt+"x"+gt+")."),et}else return"data"in B&&$t("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),B;return B}function y(B){return B.generateMipmaps}function v(B){s.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(B,w,Y,dt,ot,xt=!1){if(B!==null){if(s[B]!==void 0)return s[B];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let gt;dt&&(gt=t.get("EXT_texture_norm16"),gt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===s.RED&&(Y===s.FLOAT&&(et=s.R32F),Y===s.HALF_FLOAT&&(et=s.R16F),Y===s.UNSIGNED_BYTE&&(et=s.R8),Y===s.UNSIGNED_SHORT&&gt&&(et=gt.R16_EXT),Y===s.SHORT&&gt&&(et=gt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.R8UI),Y===s.UNSIGNED_SHORT&&(et=s.R16UI),Y===s.UNSIGNED_INT&&(et=s.R32UI),Y===s.BYTE&&(et=s.R8I),Y===s.SHORT&&(et=s.R16I),Y===s.INT&&(et=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(et=s.RG32F),Y===s.HALF_FLOAT&&(et=s.RG16F),Y===s.UNSIGNED_BYTE&&(et=s.RG8),Y===s.UNSIGNED_SHORT&&gt&&(et=gt.RG16_EXT),Y===s.SHORT&&gt&&(et=gt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RG8UI),Y===s.UNSIGNED_SHORT&&(et=s.RG16UI),Y===s.UNSIGNED_INT&&(et=s.RG32UI),Y===s.BYTE&&(et=s.RG8I),Y===s.SHORT&&(et=s.RG16I),Y===s.INT&&(et=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGB16UI),Y===s.UNSIGNED_INT&&(et=s.RGB32UI),Y===s.BYTE&&(et=s.RGB8I),Y===s.SHORT&&(et=s.RGB16I),Y===s.INT&&(et=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),Y===s.UNSIGNED_INT&&(et=s.RGBA32UI),Y===s.BYTE&&(et=s.RGBA8I),Y===s.SHORT&&(et=s.RGBA16I),Y===s.INT&&(et=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&gt&&(et=gt.RGB16_EXT),Y===s.SHORT&&gt&&(et=gt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),w===s.RGBA){let nt=xt?Mr:de.getTransfer(ot);Y===s.FLOAT&&(et=s.RGBA32F),Y===s.HALF_FLOAT&&(et=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(et=nt===Re?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&gt&&(et=gt.RGBA16_EXT),Y===s.SHORT&&gt&&(et=gt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(B,w){let Y;return B?w===null||w===Ui||w===Xs?Y=s.DEPTH24_STENCIL8:w===di?Y=s.DEPTH32F_STENCIL8:w===Xn&&(Y=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===Xs?Y=s.DEPTH_COMPONENT24:w===di?Y=s.DEPTH_COMPONENT32F:w===Xn&&(Y=s.DEPTH_COMPONENT16),Y}function S(B,w){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==He&&B.minFilter!==be?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function D(B){let w=new WeakRef(B);i.get(B).__ref=w,A.add(w),g.register(B,w,w)}function T(B){let w=i.get(B).__ref;w!==void 0&&(A.delete(w),g.unregister(w))}function R(B){F(B.target)}function L(B){b(B.target)}function F(B){B.removeEventListener("dispose",R),T(B),V(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function b(B){B.removeEventListener("dispose",L),T(B),U(B)}function N(){for(let B of A){let w=B.deref();w!==void 0&&(w.isRenderTarget===!0?b(w):F(w))}A.clear(),u.clear()}function V(B){let w=i.get(B);if(w.__webglInit===void 0)return;let Y=B.source,dt=p.get(Y);if(dt){let ot=dt[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&Q(B),Object.keys(dt).length===0&&p.delete(Y)}i.remove(B)}function Q(B){let w=i.get(B);s.deleteTexture(w.__webglTexture);let Y=B.source,dt=p.get(Y);delete dt[w.__cacheKey],a.memory.textures--}function U(B){let w=i.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=B.depthTexture;if(Y&&Y.renderTarget===B&&F(Y),B.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let xt=0;xt<w.__webglFramebuffer[ot].length;xt++)s.deleteFramebuffer(w.__webglFramebuffer[ot][xt]);else s.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)s.deleteFramebuffer(w.__webglFramebuffer[ot]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let dt=B.textures;for(let ot=0,xt=dt.length;ot<xt;ot++){let gt=i.get(dt[ot]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(dt[ot])}i.remove(B)}let k=0;function W(){k=0}function K(){return k}function lt(B){k=B}function ut(){let B=k;return B>=n.maxTextures&&$t("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,B}function q(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function at(B,w){let Y=i.get(B);if(B.isVideoTexture&&Qe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let dt=B.image;if(dt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Y,B,w);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function ht(B,w){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){Ct(Y,B,w);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function rt(B,w){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){Ct(Y,B,w);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function Z(B,w){let Y=i.get(B);if(B.version>0&&Y.__version!==B.version){te(Y,B,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let ft={[Zi]:s.REPEAT,[Bi]:s.CLAMP_TO_EDGE,[Ro]:s.MIRRORED_REPEAT},Tt={[He]:s.NEAREST,[nl]:s.NEAREST_MIPMAP_NEAREST,[Ra]:s.NEAREST_MIPMAP_LINEAR,[be]:s.LINEAR,[sl]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},wt={[ef]:s.NEVER,[nh]:s.ALWAYS,[nf]:s.LESS,[Fa]:s.LEQUAL,[sf]:s.EQUAL,[ih]:s.GEQUAL,[rf]:s.GREATER,[af]:s.NOTEQUAL};function Xt(B,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===be||w.magFilter===sl||w.magFilter===Ra||w.magFilter===ui||w.minFilter===be||w.minFilter===sl||w.minFilter===Ra||w.minFilter===ui)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,ft[w.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,ft[w.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,ft[w.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,Tt[w.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==Ra&&w.minFilter!==ui||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ft(B,w){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",R),D(w));let dt=w.source,ot=p.get(dt);ot===void 0&&(ot={},p.set(dt,ot));let xt=q(w);if(xt!==B.__cacheKey){ot[xt]===void 0&&(ot[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ot[xt].usedTimes++;let gt=ot[B.__cacheKey];gt!==void 0&&(ot[B.__cacheKey].usedTimes--,gt.usedTimes===0&&Q(w)),B.__cacheKey=xt,B.__webglTexture=ot[xt].texture}return Y}function Lt(B,w,Y){return Math.floor(Math.floor(B/Y)/w)}function ae(B,w,Y,dt){let xt=B.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,dt,w.data);else{xt.sort((O,st)=>O.start-st.start);let gt=0;for(let O=1;O<xt.length;O++){let st=xt[gt],tt=xt[O],vt=st.start+st.count,mt=Lt(tt.start,w.width,4),Et=Lt(st.start,w.width,4);tt.start<=vt+1&&mt===Et&&Lt(tt.start+tt.count-1,w.width,4)===mt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++gt,xt[gt]=tt)}xt.length=gt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let O=0,st=xt.length;O<st;O++){let tt=xt[O],vt=Math.floor(tt.start/4),mt=Math.ceil(tt.count/4),Et=vt%w.width,Vt=Math.floor(vt/w.width),re=mt,pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(s.TEXTURE_2D,0,Et,Vt,re,pt,Y,dt,w.data)}B.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function Ct(B,w,Y){let dt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(dt=s.TEXTURE_3D);let ot=Ft(B,w),xt=w.source;e.bindTexture(dt,B.__webglTexture,s.TEXTURE0+Y);let gt=i.get(xt);if(xt.version!==gt.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pt=de.getPrimaries(de.workingColorSpace),Kt=w.colorSpace===tn?null:de.getPrimaries(w.colorSpace),Gt=w.colorSpace===tn||pt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=x(w.image,!1,n.maxTextureSize);nt=qt(w,nt);let yt=r.convert(w.format,w.colorSpace),O=r.convert(w.type),st=C(w.internalFormat,yt,O,w.normalized,w.colorSpace,w.isVideoTexture);Xt(dt,w);let tt,vt=w.mipmaps,mt=w.isVideoTexture!==!0,Et=gt.__version===void 0||ot===!0,Vt=xt.dataReady,re=S(w,nt);if(w.isDepthTexture)st=_(w.format===Yn,w.type),Et&&(mt?e.texStorage2D(s.TEXTURE_2D,1,st,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,st,nt.width,nt.height,0,yt,O,null));else if(w.isDataTexture)if(vt.length>0){mt&&Et&&e.texStorage2D(s.TEXTURE_2D,re,st,vt[0].width,vt[0].height);for(let pt=0,Kt=vt.length;pt<Kt;pt++)tt=vt[pt],mt?Vt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,yt,O,tt.data):e.texImage2D(s.TEXTURE_2D,pt,st,tt.width,tt.height,0,yt,O,tt.data);w.generateMipmaps=!1}else mt?(Et&&e.texStorage2D(s.TEXTURE_2D,re,st,nt.width,nt.height),Vt&&ae(w,nt,yt,O)):e.texImage2D(s.TEXTURE_2D,0,st,nt.width,nt.height,0,yt,O,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,re,st,vt[0].width,vt[0].height,nt.depth);for(let pt=0,Kt=vt.length;pt<Kt;pt++)if(tt=vt[pt],w.format!==De)if(yt!==null)if(mt){if(Vt)if(w.layerUpdates.size>0){let Gt=ch(tt.width,tt.height,w.format,w.type);for(let Mt of w.layerUpdates){let ge=tt.data.subarray(Mt*Gt/tt.data.BYTES_PER_ELEMENT,(Mt+1)*Gt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,Mt,tt.width,tt.height,1,yt,ge)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,nt.depth,yt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,st,tt.width,tt.height,nt.depth,0,tt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,nt.depth,yt,O,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,st,tt.width,tt.height,nt.depth,0,yt,O,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{mt&&Et&&e.texStorage2D(s.TEXTURE_2D,re,st,vt[0].width,vt[0].height);for(let pt=0,Kt=vt.length;pt<Kt;pt++)tt=vt[pt],w.format!==De?yt!==null?mt?Vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,st,tt.width,tt.height,0,tt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Vt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,yt,O,tt.data):e.texImage2D(s.TEXTURE_2D,pt,st,tt.width,tt.height,0,yt,O,tt.data)}else if(w.isDataArrayTexture)if(mt){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,re,st,nt.width,nt.height,nt.depth),Vt)if(w.layerUpdates.size>0){let pt=ch(nt.width,nt.height,w.format,w.type);for(let Kt of w.layerUpdates){let Gt=nt.data.subarray(Kt*pt/nt.data.BYTES_PER_ELEMENT,(Kt+1)*pt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,nt.width,nt.height,1,yt,O,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,O,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,yt,O,nt.data);else if(w.isData3DTexture)mt?(Et&&e.texStorage3D(s.TEXTURE_3D,re,st,nt.width,nt.height,nt.depth),Vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,O,nt.data)):e.texImage3D(s.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,yt,O,nt.data);else if(w.isFramebufferTexture){if(Et)if(mt)e.texStorage2D(s.TEXTURE_2D,re,st,nt.width,nt.height);else{let pt=nt.width,Kt=nt.height;for(let Gt=0;Gt<re;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,st,pt,Kt,0,yt,O,null),pt>>=1,Kt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let pt=s.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),nt.parentNode!==pt){pt.appendChild(nt),u.add(w),pt.onpaint=Kt=>{let Gt=Kt.changedElements;for(let Mt of u)Gt.includes(Mt.image)&&(Mt.needsUpdate=!0)},pt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{let Gt=s.RGBA,Mt=s.RGBA,ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Gt,Mt,ge,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(mt&&Et){let pt=Jt(vt[0]);e.texStorage2D(s.TEXTURE_2D,re,st,pt.width,pt.height)}for(let pt=0,Kt=vt.length;pt<Kt;pt++)tt=vt[pt],mt?Vt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,yt,O,tt):e.texImage2D(s.TEXTURE_2D,pt,st,yt,O,tt);w.generateMipmaps=!1}else if(mt){if(Et){let pt=Jt(nt);e.texStorage2D(s.TEXTURE_2D,re,st,pt.width,pt.height)}Vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,O,nt)}else e.texImage2D(s.TEXTURE_2D,0,st,yt,O,nt);y(w)&&w.mipmapsAutoUpdate===!0&&v(dt),gt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function te(B,w,Y){if(w.image.length!==6)return;let dt=Ft(B,w),ot=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+Y);let xt=i.get(ot);if(ot.version!==xt.__version||dt===!0){e.activeTexture(s.TEXTURE0+Y);let gt=de.getPrimaries(de.workingColorSpace),et=w.colorSpace===tn?null:de.getPrimaries(w.colorSpace),nt=w.colorSpace===tn||gt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Mt=0;Mt<6;Mt++)!yt&&!O?st[Mt]=x(w.image[Mt],!0,n.maxCubemapSize):st[Mt]=O?w.image[Mt].image:w.image[Mt],st[Mt]=qt(w,st[Mt]);let tt=st[0],vt=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),Et=C(w.internalFormat,vt,mt,w.normalized,w.colorSpace),Vt=w.isVideoTexture!==!0,re=xt.__version===void 0||dt===!0,pt=ot.dataReady,Kt=S(w,tt);Xt(s.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(Et=_(w.format===Yn,w.type),re)if(Vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,tt.width,tt.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,tt.width,tt.height,0,vt,mt,null)}else if(yt){Vt&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Et,tt.width,tt.height);for(let Mt=0;Mt<6;Mt++){Gt=st[Mt].mipmaps;for(let ge=0;ge<Gt.length;ge++){let Ve=Gt[ge];w.format!==De?vt!==null?Vt?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,Ve.width,Ve.height,vt,Ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,Et,Ve.width,Ve.height,0,Ve.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,0,0,Ve.width,Ve.height,vt,mt,Ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge,Et,Ve.width,Ve.height,0,vt,mt,Ve.data)}}}else{if(Gt=w.mipmaps,Vt&&re){Gt.length>0&&Kt++;let Mt=Jt(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,Et,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(O){Vt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st[Mt].width,st[Mt].height,vt,mt,st[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,st[Mt].width,st[Mt].height,0,vt,mt,st[Mt].data);for(let ge=0;ge<Gt.length;ge++){let bi=Gt[ge].image[Mt].image;Vt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,bi.width,bi.height,vt,mt,bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,Et,bi.width,bi.height,0,vt,mt,bi.data)}}else{Vt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,vt,mt,st[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Et,vt,mt,st[Mt]);for(let ge=0;ge<Gt.length;ge++){let Ve=Gt[ge];Vt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,0,0,vt,mt,Ve.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ge+1,Et,vt,mt,Ve.image[Mt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),xt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function Yt(B,w,Y,dt,ot,xt){let gt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=C(Y.internalFormat,gt,et,Y.normalized,Y.colorSpace),yt=i.get(w),O=i.get(Y);if(O.__renderTarget=w,!yt.__hasExternalTextures){let st=Math.max(1,w.width>>xt),tt=Math.max(1,w.height>>xt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,xt,nt,st,tt,w.depth,0,gt,et,null):e.texImage2D(ot,xt,nt,st,tt,0,gt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,B),St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,ot,O.__webglTexture,0,Ce(w)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,ot,O.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(B,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,B),w.depthBuffer){let dt=w.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,xt=_(w.stencilBuffer,ot),gt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(w),xt,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(w),xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,B)}else{let dt=w.textures;for(let ot=0;ot<dt.length;ot++){let xt=dt[ot],gt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),nt=C(xt.internalFormat,gt,et,xt.normalized,xt.colorSpace);St(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(w),nt,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(w),nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(B,w,Y){let dt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(w.depthTexture);ot.__renderTarget=w;let xt=dt?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),dt?Z(w.depthTexture,0):at(w.depthTexture,0);let gt=ot.__webglTexture,et=Ce(w),nt=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,yt=w.depthTexture.format===Yn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hn)St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,nt,gt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,yt,nt,gt,0);else if(w.depthTexture.format===Yn)St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,nt,gt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,yt,nt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(B){let w=i.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let dt=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),dt){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=dt}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)ce(w.__webglFramebuffer[dt],B,dt);else B.texture.mipmaps.length>0?ce(w.__webglFramebuffer[0],B,0):ce(w.__webglFramebuffer,B,0);else if(Y){w.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[dt]),w.__webglDepthbuffer[dt]===void 0)w.__webglDepthbuffer[dt]=s.createRenderbuffer(),ue(w.__webglDepthbuffer[dt],B,!1);else{let ot=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,xt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ue(w.__webglDepthbuffer,B,!1);else{let ot=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(B,w,Y){let dt=i.get(B);w!==void 0&&Yt(dt.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&se(B)}function oe(B){let w=B.texture,Y=i.get(B),dt=i.get(w);B.addEventListener("dispose",L),D(B);let ot=B.textures,xt=B.isWebGLCubeRenderTarget===!0,gt=ot.length>1;if(gt||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=w.version,a.memory.textures++),xt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=s.createFramebuffer()}else Y.__webglFramebuffer[et]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)Y.__webglFramebuffer[et]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(gt)for(let et=0,nt=ot.length;et<nt;et++){let yt=i.get(ot[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&St(B)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<ot.length;et++){let nt=ot[et];Y.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let yt=r.convert(nt.format,nt.colorSpace),O=r.convert(nt.type),st=C(nt.internalFormat,yt,O,nt.normalized,nt.colorSpace,B.isXRRenderTarget===!0),tt=Ce(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,st,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Yt(Y.__webglFramebuffer[et][nt],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Yt(Y.__webglFramebuffer[et],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let et=0,nt=ot.length;et<nt;et++){let yt=ot[et],O=i.get(yt),st=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(st=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Xt(st,yt),Yt(Y.__webglFramebuffer,B,yt,s.COLOR_ATTACHMENT0+et,st,0),y(yt)&&v(st)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(et=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,dt.__webglTexture),Xt(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Yt(Y.__webglFramebuffer[nt],B,w,s.COLOR_ATTACHMENT0,et,nt);else Yt(Y.__webglFramebuffer,B,w,s.COLOR_ATTACHMENT0,et,0);y(w)?v(et):w.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&se(B)}function H(B){let w=B.textures;for(let Y=0,dt=w.length;Y<dt;Y++){let ot=w[Y];if(y(ot)&&ot.mipmapsAutoUpdate===!0){let xt=E(B),gt=i.get(ot).__webglTexture;e.bindTexture(xt,gt),v(xt),e.unbindTexture()}}}let ke=[];function Ee(B){if(B.samples>0){if(St(B)===!1){let w=B.textures,Y=B.width,dt=B.height,ot=s.COLOR_BUFFER_BIT,xt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(B),et=w.length>1;if(et)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let O=i.get(w[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,ot,s.NEAREST),c===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+yt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&ke.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[yt]);let O=i.get(w[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let w=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ce(B){return Math.min(n.maxSamples,B.samples)}function St(B){let w=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qe(B){let w=a.render.frame;h.get(B)!==w&&(h.set(B,w),B.update())}function qt(B,w){let Y=B.colorSpace,dt=B.format,ot=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==Vn&&Y!==tn&&(de.getTransfer(Y)===Re?(dt!==De||ot!==Ht)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),w}function Jt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(o.width=B.naturalWidth||B.width,o.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(o.width=B.displayWidth,o.height=B.displayHeight):(o.width=B.width,o.height=B.height),o}this.allocateTextureUnit=ut,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=lt,this.setTexture2D=at,this.setTexture2DArray=ht,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=Te,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=St,this.dispose=N}function lx(s,t){function e(i,n=tn){let r,a=de.getTransfer(n);if(i===Ht)return s.UNSIGNED_BYTE;if(i===rl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===al)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Or)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===kr)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jc)return s.BYTE;if(i===$c)return s.SHORT;if(i===Xn)return s.UNSIGNED_SHORT;if(i===Cs)return s.INT;if(i===Ui)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===qe)return s.HALF_FLOAT;if(i===th)return s.ALPHA;if(i===Ys)return s.RGB;if(i===De)return s.RGBA;if(i===Hn)return s.DEPTH_COMPONENT;if(i===Yn)return s.DEPTH_STENCIL;if(i===Oi)return s.RED;if(i===ol)return s.RED_INTEGER;if(i===ki)return s.RG;if(i===ll)return s.RG_INTEGER;if(i===cl)return s.RGBA_INTEGER;if(i===Ss||i===Jn||i===Da||i===Zn)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gr||i===hl||i===ws||i===Js)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ws)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Js)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qr||i===Zs||i===js||i===zr||i===Hr||i===$s||i===Vr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qr||i===Zs)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===js)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zr)return r.COMPRESSED_R11_EAC;if(i===Hr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$s)return r.COMPRESSED_RG11_EAC;if(i===Vr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jn||i===ul||i===fl||i===dl||i===Ms||i===pl||i===Al||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jn)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ms)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bs||i===Cl||i===Wr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bs)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qr||i===Kr||i===tr||i===Xr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new En({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends xn{constructor(t,e){super();let i=this,n=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,p=null,A=null,g=typeof XRWebGLBinding<"u",d=new Ch,m={},x=e.getContextAttributes(),y=null,v=null,E=[],C=[],_=new Zt,S=null,D=null,T=new Ti;T.viewport=new Pt;let R=new Ti;R.viewport=new Pt;let L=[T,R],F=new Jo,b=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=E[q];return at===void 0&&(at=new Br,E[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=E[q];return at===void 0&&(at=new Br,E[q]=at),at.getGripSpace()},this.getHand=function(q){let at=E[q];return at===void 0&&(at=new Br,E[q]=at),at.getHandSpace()};function V(q){let at=C.indexOf(q.inputSource);if(at===-1)return;let ht=E[at];ht!==void 0&&(ht.update(q.inputSource,q.frame,o||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function Q(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",Q),n.removeEventListener("inputsourceschange",U);for(let q=0;q<E.length;q++){let at=C[q];at!==null&&(C[q]=null,E[q].disconnect(at))}b=null,N=null,d.reset();for(let q in m)delete m[q];if(t.setRenderTarget(y),p=null,f=null,u=null,n=null,v=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(q){o=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return A},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",Q),n.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Yn:Hn,rt=x.stencil?Xs:Ui);let ft={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ft),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ue(f.textureWidth,f.textureHeight,{format:De,type:Ht,depthTexture:new $i(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,ht),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ue(p.framebufferWidth,p.framebufferHeight,{format:De,type:Ht,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await n.requestReferenceSpace(l),ut.setContext(n),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(q){for(let at=0;at<q.removed.length;at++){let ht=q.removed[at],rt=C.indexOf(ht);rt>=0&&(C[rt]=null,E[rt].disconnect(ht))}for(let at=0;at<q.added.length;at++){let ht=q.added[at],rt=C.indexOf(ht);if(rt===-1){for(let ft=0;ft<E.length;ft++)if(ft>=C.length){C.push(ht),rt=ft;break}else if(C[ft]===null){C[ft]=ht,rt=ft;break}if(rt===-1)break}let Z=E[rt];Z&&Z.connect(ht)}}function k(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let at=q.near,ht=q.far;d.texture!==null&&(d.depthNear>0&&(at=d.depthNear),d.depthFar>0&&(ht=d.depthFar)),F.near=R.near=T.near=at,F.far=R.far=T.far=ht,(b!==F.near||N!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),b=F.near,N=F.far),F.layers.mask=q.layers.mask|6,T.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let rt=q.parent,Z=F.cameras;k(F,rt);for(let ft=0;ft<Z.length;ft++)k(Z[ft],rt);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),W(q,F,rt)};function W(q,at,ht){ht===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(q){return m[q]};let K=null;function lt(q,at){if(h=at.getViewerPose(o||a),A=at,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let rt=!1;ht.length!==F.cameras.length&&(F.cameras.length=0,rt=!0);for(let wt=0;wt<ht.length;wt++){let Xt=ht[wt],Ft=null;if(p!==null)Ft=p.getViewport(Xt);else{let ae=u.getViewSubImage(f,Xt);Ft=ae.viewport,wt===0&&(t.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(v))}let Lt=L[wt];Lt===void 0&&(Lt=new Ti,Lt.layers.enable(wt),Lt.viewport=new Pt,L[wt]=Lt),Lt.matrix.fromArray(Xt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Xt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),wt===0&&(F.matrix.copy(Lt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),rt===!0&&F.cameras.push(Lt)}let Z=n.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let wt=u.getDepthInformation(ht[0]);wt&&wt.isValid&&wt.texture&&d.init(wt,n.renderState)}if(Z&&Z.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<ht.length;wt++){let Xt=ht[wt].camera;if(Xt){let Ft=m[Xt];Ft||(Ft=new ba,m[Xt]=Ft);let Lt=u.getCameraImage(Xt);Ft.sourceTexture=Lt}}}}for(let ht=0;ht<E.length;ht++){let rt=C[ht],Z=E[ht];rt!==null&&Z!==void 0&&Z.update(rt,at,o||a)}K&&K(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),A=null}let ut=new Of;ut.setAnimationLoop(lt),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},ux=new Ae,Xf=new ie;Xf.set(-1,0,0,0,1,0,0,0,1);function fx(s,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,ah(s)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function n(d,m,x,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(r(d,m),A(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),g(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?c(d,m,x,y):m.isSpriteMaterial?o(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ri&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ri&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,v=x.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Xf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,x,y){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=y*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ri&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){let x=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function dx(s,t,e,i){let n={},r={};function a(x,y){let v=y.program;i.uniformBlockBinding(x,v,n[x.id])}function l(x,y){let v=n[x.id];v===void 0&&(A(x),v=c(x),n[x.id]=v,x.addEventListener("dispose",d));let E=y.program;i.updateUBOMapping(x,E);let C=t.render.frame;r[x.id]!==C&&(o(x),r[x.id]=C)}function c(x){let y=s.createBuffer(),v=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function o(x){let y=n[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let C=0,_=v.length;C<_;C++){let S=v[C];if(Array.isArray(S))for(let D=0,T=S.length;D<T;D++)h(S[D],C,D,E);else h(S,C,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,v,E){if(f(x,y,v,E)===!0){let C=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){let T=_[D],R=g(T,!0);u(T,x.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,x.__data)}}function u(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function f(x,y,v,E){let C=x.value,_=y+"_"+v;if(Array.isArray(C)){E[_]===void 0&&(E[_]=[]);let S=E[_],D=!1;for(let T=0;T<C.length;T++)p(C[T],S,T)===!0&&(D=!0);return D}return p(C,E,_)}function p(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let E=y[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function A(x){let y=x.uniforms,v=0,E=16;for(let _=0,S=y.length;_<S;_++){let D=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,R=D.length;T<R;T++){let L=D[T],F=Array.isArray(L.value)?L.value:[L.value],b=Array.isArray(y[_])||Array.isArray(L.value),N=v;for(let Q=0,U=F.length;Q<U;Q++){let k=F[Q],W=g(k,b),K=v%E,lt=K%W.boundary,ut=K+lt;v+=lt,ut!==0&&E-ut<W.storage&&(v+=E-ut),Q===0&&(N=v),v+=W.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((v-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let C=v%E;return C>0&&(v+=E-C),x.__size=v,x.__cache={},this}function g(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(x){let y=x.target;y.removeEventListener("dispose",d),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:l,dispose:m}}var px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function Ax(){return Mn===null&&(Mn=new yn(px,16,16,ki,qe),Mn.name="DFG_LUT",Mn.minFilter=be,Mn.magFilter=be,Mn.wrapS=Bi,Mn.wrapT=Bi,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var bl=class{constructor(t={}){let{canvas:e=lf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ht}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=a;let g=p,d=new Set([cl,ll,ol]),m=new Set([Ht,Ui,Xn,Xs,rl,al]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,C=null,_=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,L=null,F=null,b=null,N=null;this._outputColorSpace=Ye;let V=0,Q=0,U=null,k=-1,W=null,K=new Pt,lt=new Pt,ut=null,q=new zt(0),at=0,ht=e.width,rt=e.height,Z=1,ft=null,Tt=null,wt=new Pt(0,0,ht,rt),Xt=new Pt(0,0,ht,rt),Ft=!1,Lt=new Wn,ae=new Oo,Ct=!1,te=!1,Yt=new Ae,ue=new X,ce=new Pt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function oe(){return U===null?Z:1}let H=i;function ke(M,z){return e.getContext(M,z)}let Ee,Ce,St,Qe,qt,Jt,B,w,Y,dt,ot,xt,gt,et,nt,yt,O,st,tt,vt,mt,Et,Vt;try{let M={alpha:!0,depth:n,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),H===null){let z="webgl2";if(H=ke(z,M),H===null)throw ke(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(M){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ee("WebGLRenderer: "+M.message),M}function re(){Ee=new M0(H),Ee.init(),mt=new lx(H,Ee),Ce=new A0(H,Ee,t,mt),St=new ax(H,Ee),Ce.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),F=H.createFramebuffer(),b=H.createFramebuffer(),N=H.createFramebuffer(),Qe=new T0(H),qt=new q1,Jt=new ox(H,Ee,St,qt,Ce,mt,Qe),B=new w0(T),w=new RA(H),Et=new d0(H,w),Y=new b0(H,w,Qe,Et),dt=new R0(H,Y,w,Et,Qe),st=new B0(H,Ce,Jt),nt=new m0(qt),ot=new W1(T,B,Ee,Ce,Et,nt),xt=new fx(T,qt),gt=new X1,et=new tx(Ee),O=new f0(T,B,St,dt,A,c),yt=new rx(T,dt,Ce),Vt=new dx(H,Qe,Ce,St),tt=new p0(H,Ee,Qe),vt=new I0(H,Ee,Qe),Qe.programs=ot.programs,T.capabilities=Ce,T.extensions=Ee,T.properties=qt,T.renderLists=gt,T.shadowMap=yt,T.state=St,T.info=Qe}g!==Ht&&(D=new F0(g,e.width,e.height,l,n,r));let pt=new Sh(T,H);this.xr=pt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(M){M!==void 0&&(Z=M,this.setSize(ht,rt,!1))},this.getSize=function(M){return M.set(ht,rt)},this.setSize=function(M,z,$=!0){if(pt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,rt=z,e.width=Math.floor(M*Z),e.height=Math.floor(z*Z),$===!0&&(e.style.width=M+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(ht*Z,rt*Z).floor()},this.setDrawingBufferSize=function(M,z,$){ht=M,rt=z,Z=$,e.width=Math.floor(M*$),e.height=Math.floor(z*$),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(g===Ht){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(K)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,z,$,J){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,z,$,J),St.viewport(K.copy(wt).multiplyScalar(oe()).round())},this.getScissor=function(M){return M.copy(Xt)},this.setScissor=function(M,z,$,J){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,z,$,J),St.scissor(lt.copy(Xt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(M){St.setScissorTest(Ft=M)},this.setOpaqueSort=function(M){ft=M},this.setTransparentSort=function(M){Tt=M},this.getClearColor=function(M){return M.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,$=!0){let J=0;if(M){let j=!1;if(U!==null){let It=U.texture.format;j=d.has(It)}if(j){let It=U.texture.type,Ut=m.has(It),bt=O.getClearColor(),Dt=O.getClearAlpha(),Qt=bt.r,ne=bt.g,xe=bt.b;Ut?(x[0]=Qt,x[1]=ne,x[2]=xe,x[3]=Dt,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=Qt,y[1]=ne,y[2]=xe,y[3]=Dt,H.clearBufferiv(H.COLOR,0,y))}else J|=H.COLOR_BUFFER_BIT}z&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),O.dispose(),gt.dispose(),et.dispose(),Jt.dispose(),qt.dispose(),B.dispose(),dt.dispose(),Y.dispose(),Et.dispose(),Vt.dispose(),ot.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",iu),pt.removeEventListener("sessionend",nu),Fs.stop()};function Kt(M){M.preventDefault(),sh("WebGLRenderer: Context Lost."),R=!0}function Gt(){sh("WebGLRenderer: Context Restored."),R=!1;let M=Qe.autoReset,z=yt.enabled,$=yt.autoUpdate,J=yt.needsUpdate,j=yt.type;re(),Qe.autoReset=M,yt.enabled=z,yt.autoUpdate=$,yt.needsUpdate=J,yt.type=j}function Mt(M){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ge(M){let z=M.target;z.removeEventListener("dispose",ge),Ve(z)}function Ve(M){bi(M),qt.remove(M)}function bi(M){let z=qt.get(M).programs;z!==void 0&&(z.forEach(function($){ot.releaseProgram($)}),M.isShaderMaterial&&ot.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,$,J,j,It){z===null&&(z=se);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,bt=Qp(M,z,$,J,j);St.setMaterial(J,Ut);let Dt=$.index,Qt=1;if(J.wireframe===!0){if(Dt=Y.getWireframeAttribute($),Dt===void 0)return;Qt=2}let ne=$.drawRange,xe=$.attributes.position,Ot=ne.start*Qt,ve=(ne.start+ne.count)*Qt;It!==null&&(Ot=Math.max(Ot,It.start*Qt),ve=Math.min(ve,(It.start+It.count)*Qt)),Dt!==null?(Ot=Math.max(Ot,0),ve=Math.min(ve,Dt.count)):xe!=null&&(Ot=Math.max(Ot,0),ve=Math.min(ve,xe.count));let Ze=ve-Ot;if(Ze<0||Ze===1/0)return;Et.setup(j,J,bt,$,Dt);let Ge,Ne=tt;if(Dt!==null&&(Ge=w.get(Dt),Ne=vt,Ne.setIndex(Ge)),j.isMesh)J.wireframe===!0?(St.setLineWidth(J.wireframeLinewidth*oe()),Ne.setMode(H.LINES)):Ne.setMode(H.TRIANGLES);else if(j.isLine){let mi=J.linewidth;mi===void 0&&(mi=1),St.setLineWidth(mi*oe()),j.isLineSegments?Ne.setMode(H.LINES):j.isLineLoop?Ne.setMode(H.LINE_LOOP):Ne.setMode(H.LINE_STRIP)}else j.isPoints?Ne.setMode(H.POINTS):j.isSprite&&Ne.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ne.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let mi=j._multiDrawStarts,kt=j._multiDrawCounts,Ii=j._multiDrawCount,Be=Dt?w.get(Dt).bytesPerElement:1,Ls=qt.get(J).currentProgram.getUniforms();for(let gi=0;gi<Ii;gi++)Ls.setValue(H,"_gl_DrawID",gi),Ne.render(mi[gi]/Be,kt[gi])}else if(j.isInstancedMesh)Ne.renderInstances(Ot,Ze,j.count);else if($.isInstancedBufferGeometry){let mi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,kt=Math.min($.instanceCount,mi);Ne.renderInstances(Ot,Ze,kt)}else Ne.render(Ot,Ze)};function cs(M,z,$,J){L!==null&&M.isNodeMaterial&&L.setObject(J,M),Ct===!0&&nt.setState(M,$,!1),M.transparent===!0&&M.side===me&&M.forceSinglePass===!1?(M.side=Ri,M.needsUpdate=!0,fa(M,z,J),M.side=qi,M.needsUpdate=!0,fa(M,z,J),M.side=me):fa(M,z,J)}this.compile=function(M,z,$=null){$===null&&($=M),L!==null&&L.renderStart(M,z,$),C=et.get($),C.init(z),S.push(C),$.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),M!==$&&M.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),C.setupLights(),L!==null&&L.updateLights(C.state.lightsArray),te=this.localClippingEnabled,Ct=nt.init(this.clippingPlanes,te),Ct===!0&&nt.setGlobalState(this.clippingPlanes,z),L!==null&&yt.render(C.state.shadowsArray,$,z);let J=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let It=j.material;if(It)if(Array.isArray(It))for(let Ut=0;Ut<It.length;Ut++){let bt=It[Ut];cs(bt,$,z,j),J.add(bt)}else cs(It,$,z,j),J.add(It)}),C=S.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(M,z,$=null){let J=this.compile(M,z,$);return new Promise(j=>{function It(){if(J.forEach(function(Ut){let Dt=qt.get(Ut).currentProgram;(Dt===void 0||Dt.isReady())&&J.delete(Ut)}),J.size===0){j(M);return}setTimeout(It,10)}Ee.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let cr=null;function lc(M){cr&&cr(M)}function iu(){Fs.stop()}function nu(){Fs.start()}let Fs=new Of;Fs.setAnimationLoop(lc),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(M){cr=M,pt.setAnimationLoop(M),M===null?Fs.stop():Fs.start()},pt.addEventListener("sessionstart",iu),pt.addEventListener("sessionend",nu),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(M,z);let $=pt.enabled===!0&&pt.isPresenting===!0,J=D!==null&&(U===null||$)&&D.begin(T,U);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,z,U),C=et.get(M,S.length),C.init(z),C.state.textureUnits=Jt.getTextureUnits(),S.push(C),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ae.setFromArrayCamera(z):Lt.setFromProjectionMatrix(Yt,Ji,z.reversedDepth),te=this.localClippingEnabled,Ct=nt.init(this.clippingPlanes,te),E=gt.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&cc(Ut,z,-1/0,T.sortObjects)}cc(M,z,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(C.state.lightsArray),T.sortObjects===!0&&E.sort(ft,Tt),Te=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Te&&O.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&nt.beginShadows();let j=C.state.shadowsArray;if(yt.render(j,M,z),Ct===!0&&nt.endShadows(),(J&&D.hasRenderPass())===!1){let Ut=E.opaque,bt=E.transmissive;if(C.setupLights(),z.isArrayCamera){let Dt=z.cameras;if(bt.length>0)for(let Qt=0,ne=Dt.length;Qt<ne;Qt++){let xe=Dt[Qt];ru(Ut,bt,M,xe)}Te&&O.render(M);for(let Qt=0,ne=Dt.length;Qt<ne;Qt++){let xe=Dt[Qt];su(E,M,xe,xe.viewport)}}else bt.length>0&&ru(Ut,bt,M,z),Te&&O.render(M),su(E,M,z)}U!==null&&Q===0&&(Jt.updateMultisampleRenderTarget(U),Jt.updateRenderTargetMipmap(U)),J&&D.end(T),M.isScene===!0&&M.onAfterRender(T,M,z),Et.resetDefaultState(),k=-1,W=null,S.pop(),S.length>0?(C=S[S.length-1],Jt.setTextureUnits(C.state.textureUnits),Ct===!0&&nt.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,L!==null&&L.renderEnd()};function cc(M,z,$,J){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let Ut=z.isArrayCamera?ae:Lt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){J&&ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Yt);let bt=dt.update(M),Dt=M.material;Dt.visible&&E.push(M,bt,Dt,$,ce.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=z.isArrayCamera?ae:Lt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let bt=dt.update(M),Dt=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ce.copy(M.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ce.copy(bt.boundingSphere.center)),ce.applyMatrix4(M.matrixWorld).applyMatrix4(Yt)),Array.isArray(Dt)){let Qt=bt.groups;for(let ne=0,xe=Qt.length;ne<xe;ne++){let Ot=Qt[ne],ve=Dt[Ot.materialIndex];ve&&ve.visible&&E.push(M,bt,ve,$,ce.z,Ot,z)}}else Dt.visible&&E.push(M,bt,Dt,$,ce.z,null,z)}}}let It=M.children;for(let Ut=0,bt=It.length;Ut<bt;Ut++)cc(It[Ut],z,$,J)}function su(M,z,$,J){let{opaque:j,transmissive:It,transparent:Ut}=M;C.setupLightsView($),Ct===!0&&nt.setGlobalState(T.clippingPlanes,$),J&&St.viewport(K.copy(J)),j.length>0&&to(j,z,$),It.length>0&&to(It,z,$),Ut.length>0&&to(Ut,z,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function ru(M,z,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[J.id]===void 0){let Ot=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[J.id]=new Ue(1,1,{generateMipmaps:!0,type:Ot?qe:Ht,minFilter:ui,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let It=C.state.transmissionRenderTarget[J.id],Ut=J.viewport||K;It.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Dt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(It),T.getClearColor(q),at=T.getClearAlpha(),at<1&&T.setClearColor(16777215,.5),T.clear(),Te&&O.render($);let ne=T.toneMapping;T.toneMapping=wn;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),C.setupLightsView(J),Ct===!0&&nt.setGlobalState(T.clippingPlanes,J),to(M,$,J),Jt.updateMultisampleRenderTarget(It),Jt.updateRenderTargetMipmap(It),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ve=0,Ze=z.length;ve<Ze;ve++){let Ge=z[ve],{object:Ne,geometry:mi,material:kt,group:Ii}=Ge;if(kt.side===me&&Ne.layers.test(J.layers)){let Be=kt.side;kt.side=Ri,kt.needsUpdate=!0,au(Ne,$,J,mi,kt,Ii),kt.side=Be,kt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Jt.updateMultisampleRenderTarget(It),Jt.updateRenderTargetMipmap(It))}T.setRenderTarget(bt,Dt,Qt),T.setClearColor(q,at),xe!==void 0&&(J.viewport=xe),T.toneMapping=ne}function to(M,z,$){let J=z.isScene===!0?z.overrideMaterial:null;for(let j=0,It=M.length;j<It;j++){let Ut=M[j],{object:bt,geometry:Dt,group:Qt}=Ut,ne=Ut.material;ne.allowOverride===!0&&J!==null&&(ne=J),bt.layers.test($.layers)&&au(bt,z,$,Dt,ne,Qt)}}function au(M,z,$,J,j,It){L!==null&&j.isNodeMaterial&&L.setObject(M,j),M.onBeforeRender(T,z,$,J,j,It),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(T,z,$,J,M,It),j.transparent===!0&&j.side===me&&j.forceSinglePass===!1?(j.side=Ri,j.needsUpdate=!0,T.renderBufferDirect($,z,J,j,M,It),j.side=qi,j.needsUpdate=!0,T.renderBufferDirect($,z,J,j,M,It),j.side=me):T.renderBufferDirect($,z,J,j,M,It),M.onAfterRender(T,z,$,J,j,It)}function ou(M){let z=0;for(let $ of M)$.texture!==null&&z++;return z}function fa(M,z,$){z.isScene!==!0&&(z=se);let J=qt.get(M),j=C.state.lights,It=C.state.shadowsArray,Ut=j.state.version,bt=ot.getParameters(M,j.state,It,z,$,C.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(bt),Qt=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=B.get(M.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Qt===void 0&&(M.addEventListener("dispose",ge),Qt=new Map,J.programs=Qt,J.programVariants=new Map);let xe=Qt.get(Dt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ut)return cu(M,bt),xe}else bt.uniforms=ot.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,$,bt),M.onBeforeCompile(bt,T),xe=ot.acquireProgram(bt,Dt),Qt.set(Dt,xe),J.uniforms=bt.uniforms;let Ot=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ot.clippingPlanes=nt.uniform),cu(M,bt),J.needsLights=Hp(M),J.lightsStateVersion=Ut,J.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.lightProbe.value=j.state.probe,Ot.sunLights.value=j.state.sun,Ot.sunLightShadows.value=j.state.sunShadow,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.sunShadowMatrix.value=j.state.sunShadowMatrix,Ot.sunShadowCascade.value=j.state.sunShadowCascade,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=ou(C.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function Gp(M,z,$,J,j){let It=qt.get(M),Ut=It.currentProgram.id+","+J+","+j,bt=It.programVariants.get(Ut);return bt===void 0?(bt=fa(M,z,$),It.programVariants.set(Ut,bt)):(It.currentProgram=bt,It.uniformsList=null,It.outputColorSpace=J,It.toneMapping=j),bt}function lu(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Yr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function cu(M,z){let $=qt.get(M);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Qp(M,z,$,J,j){z.isScene!==!0&&(z=se),Jt.resetTextureUnits();let It=z.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,bt=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:de.workingColorSpace,Dt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Qt=B.get(J.envMap||Ut,Dt),ne=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xe=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!$.morphAttributes.position,ve=!!$.morphAttributes.normal,Ze=!!$.morphAttributes.color,Ge=wn;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ge=T.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mi=Ne!==void 0?Ne.length:0,kt=qt.get(J),Ii=C.state.lights;if(Ct===!0&&(te===!0||M!==W)){let We=M===W&&J.id===k;nt.setState(J,M,We)}let Be=!1,Ls=!1;J.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Ii.state.version||j.isBatchedMesh&&kt.batching===!1||!j.isBatchedMesh&&kt.batching===!0||j.isBatchedMesh&&kt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&kt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&kt.instancing===!1||!j.isInstancedMesh&&kt.instancing===!0||j.isSkinnedMesh&&kt.skinning===!1||!j.isSkinnedMesh&&kt.skinning===!0||j.isInstancedMesh&&kt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&kt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&kt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&kt.instancingMorph===!1&&j.morphTexture!==null||kt.envMap!==Qt||J.fog===!0&&kt.fog!==It||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==xe||kt.morphTargets!==Ot||kt.morphNormals!==ve||kt.morphColors!==Ze||kt.morphTargetsCount!==mi||kt.numLightProbeGrids!==ou(C.state.lightProbeGridArray)?Be=!0:(kt.outputColorSpace!==bt||kt.toneMapping!==Ge)&&(Ls=!0):(Be=!0,kt.__version=J.version);let gi=kt.currentProgram;(Be===!0||Ls===!0)&&(gi=Ls===!0?Gp(J,z,j,bt,Ge):fa(J,z,j),L&&J.isNodeMaterial&&L.onUpdateProgram(J,gi,kt));let eo=!1,hs=!1,Ps=!1,Me=gi.getUniforms(),fi=kt.uniforms;if(St.useProgram(gi.program)&&(eo=!0,hs=!0,Ps=!0),J.id!==k&&(k=J.id,hs=!0),eo||W!==M){St.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Me.setValue(H,"projectionMatrix",M.projectionMatrix),Me.setValue(H,"viewMatrix",M.matrixWorldInverse);let ci=Me.map.cameraPosition;ci!==void 0&&ci.setValue(H,ue.setFromMatrixPosition(M.matrixWorld)),Ce.logarithmicDepthBuffer&&Me.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Me.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,hs=!0,Ps=!0)}if(kt.needsLights&&(Ii.state.sunShadowMap.length>0&&Me.setValue(H,"sunShadowMap",Ii.state.sunShadowMap,Jt),Ii.state.directionalShadowMap.length>0&&Me.setValue(H,"directionalShadowMap",Ii.state.directionalShadowMap,Jt),Ii.state.spotShadowMap.length>0&&Me.setValue(H,"spotShadowMap",Ii.state.spotShadowMap,Jt),Ii.state.pointShadowMap.length>0&&Me.setValue(H,"pointShadowMap",Ii.state.pointShadowMap,Jt)),j.isSkinnedMesh){Me.setOptional(H,j,"bindMatrix"),Me.setOptional(H,j,"bindMatrixInverse");let We=j.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Me.setValue(H,"boneTexture",We.boneTexture,Jt))}j.isBatchedMesh&&(Me.setOptional(H,j,"batchingTexture"),Me.setValue(H,"batchingTexture",j._matricesTexture,Jt),Me.setOptional(H,j,"batchingIdTexture"),Me.setValue(H,"batchingIdTexture",j._indirectTexture,Jt),Me.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Me.setValue(H,"batchingColorTexture",j._colorsTexture,Jt));let an=$.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&st.update(j,$,gi),(hs||kt.receiveShadow!==j.receiveShadow)&&(kt.receiveShadow=j.receiveShadow,Me.setValue(H,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(fi.envMapIntensity.value=z.environmentIntensity),fi.dfgLUT!==void 0&&(fi.dfgLUT.value=Ax()),hs){if(Me.setValue(H,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&zp(fi,Ps),It&&J.fog===!0&&xt.refreshFogUniforms(fi,It),xt.refreshMaterialUniforms(fi,J,Z,rt,C.state.transmissionRenderTarget[M.id]),kt.needsLights&&kt.numLightProbeGrids>0){let We=v,ci=0;for(let Ln of C.state.lightProbeGridArray)Ln.texture!==null&&(We.textures[ci]=Ln.texture,We.min[ci]=Ln.boundingBox.min,We.max[ci]=Ln.boundingBox.max,We.resolution[ci]=Ln.resolution,ci++);for(let Ln in We)We[Ln].length=ci;fi.probesSH.value=We.textures,fi.probesMin.value=We.min,fi.probesMax.value=We.max,fi.probesResolution.value=We.resolution}Yr.upload(H,lu(kt),fi,Jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yr.upload(H,lu(kt),fi,Jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Me.setValue(H,"center",j.center),Me.setValue(H,"modelViewMatrix",j.modelViewMatrix),Me.setValue(H,"normalMatrix",j.normalMatrix),Me.setValue(H,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let We=J.uniformsGroups;for(let ci=0,Ln=We.length;ci<Ln;ci++){let uu=We[ci];Vt.update(uu,gi),Vt.bind(uu,gi)}}return gi}function zp(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Hp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,z,$){let J=qt.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),qt.get(M.texture).__webglTexture=z,qt.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let $=qt.get(M);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,$=0){U=M,V=z,Q=$;let J=null,j=!1,It=!1;if(M){let bt=qt.get(M);if(bt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),K.copy(M.viewport),lt.copy(M.scissor),ut=M.scissorTest,St.viewport(K),St.scissor(lt),St.setScissorTest(ut),k=-1;return}else if(bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(M);else if(bt.__hasExternalTextures)Jt.rebindTextures(M,qt.get(M.texture).__webglTexture,qt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ne=M.depthTexture;if(bt.__boundDepthTexture!==ne){if(ne!==null&&qt.has(ne)&&(M.width!==ne.image.width||M.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(M)}}let Dt=M.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(It=!0);let Qt=qt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qt[z])?J=Qt[z][$]:J=Qt[z],j=!0):M.samples>0&&Jt.useMultisampledRTT(M)===!1?J=qt.get(M).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[$]:J=Qt,K.copy(M.viewport),lt.copy(M.scissor),ut=M.scissorTest}else K.copy(wt).multiplyScalar(Z).floor(),lt.copy(Xt).multiplyScalar(Z).floor(),ut=Ft;if($!==0&&(J=F),St.bindFramebuffer(H.FRAMEBUFFER,J)&&St.drawBuffers(M,J),St.viewport(K),St.scissor(lt),St.setScissorTest(ut),j){let bt=qt.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,$)}else if(It){let bt=z;for(let Dt=0;Dt<M.textures.length;Dt++){let Qt=qt.get(M.textures[Dt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Dt,Qt.__webglTexture,$,bt)}}else if(M!==null&&$!==0){let bt=qt.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,$)}k=-1};function hu(M){let z=qt.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Ce.textureFormatReadable(M.format),z.__typeReadable=Ce.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,$,J,j,It,Ut,bt=0){if(!(M&&M.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){St.bindFramebuffer(H.FRAMEBUFFER,Dt);try{let Qt=M.textures[bt],ne=Qt.format,xe=Qt.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Ot=hu(Qt);if(Ot.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-J&&$>=0&&$<=M.height-j&&H.readPixels(z,$,J,j,mt.convert(ne),mt.convert(xe),It)}finally{let Qt=U!==null?qt.get(U).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(M,z,$,J,j,It,Ut,bt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(z>=0&&z<=M.width-J&&$>=0&&$<=M.height-j){St.bindFramebuffer(H.FRAMEBUFFER,Dt);let Qt=M.textures[bt],ne=Qt.format,xe=Qt.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Ot=hu(Qt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,It.byteLength,H.STREAM_READ),H.readPixels(z,$,J,j,mt.convert(ne),mt.convert(xe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ze=U!==null?qt.get(U).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Ze);let Ge=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hf(H,Ge,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,It),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ve),H.deleteSync(Ge),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,$=0){let J=Math.pow(2,-$),j=Math.floor(M.image.width*J),It=Math.floor(M.image.height*J),Ut=z!==null?z.x:0,bt=z!==null?z.y:0;Jt.setTexture2D(M,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Ut,bt,j,It),St.unbindTexture()},this.copyTextureToTexture=function(M,z,$=null,J=null,j=0,It=0){let Ut,bt,Dt,Qt,ne,xe,Ot,ve,Ze,Ge=M.isCompressedTexture?M.mipmaps[It]:M.image;if($!==null)Ut=$.max.x-$.min.x,bt=$.max.y-$.min.y,Dt=$.isBox3?$.max.z-$.min.z:1,Qt=$.min.x,ne=$.min.y,xe=$.isBox3?$.min.z:0;else{let Me=Math.pow(2,-j);Ut=Math.floor(Ge.width*Me),bt=Math.floor(Ge.height*Me),M.isDataArrayTexture?Dt=Ge.depth:M.isData3DTexture?Dt=Math.floor(Ge.depth*Me):Dt=1,Qt=0,ne=0,xe=0}J!==null?(Ot=J.x,ve=J.y,Ze=J.z):(Ot=0,ve=0,Ze=0);let Ne=mt.convert(z.format),mi=mt.convert(z.type),kt;z.isData3DTexture?(Jt.setTexture3D(z,0),kt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),kt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),kt=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Ii=St.getParameter(H.UNPACK_ROW_LENGTH),Be=St.getParameter(H.UNPACK_IMAGE_HEIGHT),Ls=St.getParameter(H.UNPACK_SKIP_PIXELS),gi=St.getParameter(H.UNPACK_SKIP_ROWS),eo=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),St.pixelStorei(H.UNPACK_SKIP_ROWS,ne),St.pixelStorei(H.UNPACK_SKIP_IMAGES,xe);let hs=M.isDataArrayTexture||M.isData3DTexture,Ps=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Me=qt.get(M),fi=qt.get(z),an=qt.get(Me.__renderTarget),We=qt.get(fi.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,an.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ci=0;ci<Dt;ci++)hs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(M).__webglTexture,j,xe+ci),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(z).__webglTexture,It,Ze+ci)),H.blitFramebuffer(Qt,ne,Qt+Ut,ne+bt,Ot,ve,Ot+Ut,ve+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||M.isRenderTargetTexture||qt.has(M)){let Me=qt.get(M),fi=qt.get(z);St.bindFramebuffer(H.READ_FRAMEBUFFER,b),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let an=0;an<Dt;an++)hs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.__webglTexture,j,xe+an):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,j),Ps?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fi.__webglTexture,It,Ze+an):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fi.__webglTexture,It),j!==0?H.blitFramebuffer(Qt,ne,Qt+Ut,ne+bt,Ot,ve,Ot+Ut,ve+bt,H.COLOR_BUFFER_BIT,H.NEAREST):Ps?H.copyTexSubImage3D(kt,It,Ot,ve,Ze+an,Qt,ne,Ut,bt):H.copyTexSubImage2D(kt,It,Ot,ve,Qt,ne,Ut,bt);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ps?M.isDataTexture||M.isData3DTexture?H.texSubImage3D(kt,It,Ot,ve,Ze,Ut,bt,Dt,Ne,mi,Ge.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(kt,It,Ot,ve,Ze,Ut,bt,Dt,Ne,Ge.data):H.texSubImage3D(kt,It,Ot,ve,Ze,Ut,bt,Dt,Ne,mi,Ge):M.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,It,Ot,ve,Ut,bt,Ne,mi,Ge.data):M.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,It,Ot,ve,Ge.width,Ge.height,Ne,Ge.data):H.texSubImage2D(H.TEXTURE_2D,It,Ot,ve,Ut,bt,Ne,mi,Ge);St.pixelStorei(H.UNPACK_ROW_LENGTH,Ii),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Be),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Ls),St.pixelStorei(H.UNPACK_SKIP_ROWS,gi),St.pixelStorei(H.UNPACK_SKIP_IMAGES,eo),It===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(kt),St.unbindTexture()},this.initRenderTarget=function(M){qt.get(M).__webglFramebuffer===void 0&&Jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Jt.setTextureCube(M,0):M.isData3DTexture?Jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Jt.setTexture2DArray(M,0):Jt.setTexture2D(M,0),St.unbindTexture()},this.resetState=function(){V=0,Q=0,U=null,St.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Bl=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var ir=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},JC=new Uint8Array([0]),Di=[171,75,84,88,32,50,48,187,13,10,26,10];function Yf(s){return new TextDecoder().decode(s)}function Jf(s){let t=new Uint8Array(s.buffer,s.byteOffset,Di.length);if(t[0]!==Di[0]||t[1]!==Di[1]||t[2]!==Di[2]||t[3]!==Di[3]||t[4]!==Di[4]||t[5]!==Di[5]||t[6]!==Di[6]||t[7]!==Di[7]||t[8]!==Di[8]||t[9]!==Di[9]||t[10]!==Di[10]||t[11]!==Di[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new ir(s,Di.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let r=n._nextUint32(),a=n._nextUint32(),l=n._nextUint32(),c=n._nextUint32(),o=n._nextUint64(),h=n._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new ir(s,Di.length+i,u,!0);for(let K=0,lt=Math.max(e.levelCount,1);K<lt;K++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new ir(s,r,a,!0);p._skip(4);let A=p._nextUint16(),g=p._nextUint16(),d=p._nextUint16(),m=p._nextUint16(),x={vendorId:A,descriptorType:g,versionNumber:d,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(m/4-6)/4;for(let K=0;K<y;K++){let lt={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&lt.channelType?(lt.sampleLower=p._nextInt32(),lt.sampleUpper=p._nextInt32()):(lt.sampleLower=p._nextUint32(),lt.sampleUpper=p._nextUint32()),x.samples[K]=lt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let v=new ir(s,l,c,!0);for(;v._offset<c;){let K=v._nextUint32(),lt=v._scan(K),ut=Yf(lt);if(e.keyValue[ut]=v._nextUint8Array(K-lt.byteLength-1),ut.match(/^ktx/i)){let q=Yf(e.keyValue[ut]);e.keyValue[ut]=q.substring(0,q.lastIndexOf("\0"))}v._skip(K%4?4-K%4:0)}if(h<=0)return e;let E=new ir(s,o,h,!0),C=E._nextUint16(),_=E._nextUint16(),S=E._nextUint32(),D=E._nextUint32(),T=E._nextUint32(),R=E._nextUint32(),L=[];for(let K=0,lt=Math.max(e.levelCount,1);K<lt;K++)L.push({imageFlags:E._nextUint32(),rgbSliceByteOffset:E._nextUint32(),rgbSliceByteLength:E._nextUint32(),alphaSliceByteOffset:E._nextUint32(),alphaSliceByteLength:E._nextUint32()});let F=o+E._offset,b=F+S,N=b+D,V=N+T,Q=new Uint8Array(s.buffer,s.byteOffset+F,S),U=new Uint8Array(s.buffer,s.byteOffset+b,D),k=new Uint8Array(s.buffer,s.byteOffset+N,T),W=new Uint8Array(s.buffer,s.byteOffset+V,R);return e.globalData={endpointCount:C,selectorCount:_,imageDescs:L,endpointsData:Q,selectorsData:U,tablesData:k,extendedData:W},e}var wh,ts,bh,Mh={env:{emscripten_notify_memory_growth:function(s){bh=new Uint8Array(ts.exports.memory.buffer)}}},Rl=class{init(){return wh||(wh=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Zf).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Mh)).then(this._init):WebAssembly.instantiate(Buffer.from(Zf,"base64"),Mh).then(this._init),wh)}_init(t){ts=t.instance,Mh.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!ts)throw new Error("ZSTDDecoder: Await .init() before decoding.");let i=t.byteLength,n=ts.exports.malloc(i);bh.set(t,n),e=e||Number(ts.exports.ZSTD_findDecompressedSize(n,i));let r=ts.exports.malloc(e),a=ts.exports.ZSTD_decompress(r,e,n,i),l=bh.slice(r,r+a);return ts.exports.free(n),ts.exports.free(r),l}},Zf="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var jf="display-p3",$f="display-p3-linear";var tS={...de.spaces[Ye],outputColorSpaceConfig:{drawingBufferColorSpace:Ye,toneMappingMode:"extended"}};var Ex=new URL("../libs/basis/basis_transcoder.wasm",document.baseURI).toString(),Cx=new URL("../libs/basis/basis_transcoder.js",document.baseURI).toString(),Ih=new WeakMap,Th=0,Bh,es=class s extends Hs{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Bl,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Vs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Vs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(Cx),n=e.loadAsync(Ex)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([r,a])=>{let l=s.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let o=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return o.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),o})}),Th>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Th++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Vs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ih.has(t))return Ih.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:r,width:a,height:l,format:c,type:o,dfdFlags:h}}=t;if(i==="error")return Promise.reject(n);let u;if(e.faceCount===6)u=new Rr(r,c,o);else{let f=r[0].mipmaps;u=e.layerCount>1?new zs(f,a,l,e.layerCount,c,o):new gs(f,a,l,c,o)}return u.minFilter=r[0].mipmaps.length===1?be:ui,u.magFilter=be,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=Hd(e),u.premultiplyAlpha=!!(h&1),u}async _createTexture(t,e={}){let i=Jf(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return Mx(i);let a=e,l=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,i));return Ih.set(t,{promise:l}),l}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Th--}};es.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};es.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};es.EngineFormat={RGBAFormat:De,RGBA_ASTC_4x4_Format:jn,RGB_BPTC_UNSIGNED_Format:Wr,RGBA_BPTC_Format:bs,RGBA_ETC2_EAC_Format:js,RGBA_PVRTC_4BPPV1_Format:ws,RGBA_S3TC_DXT5_Format:Zn,RGB_ETC1_Format:Qr,RGB_ETC2_Format:Zs,RGB_PVRTC_4BPPV1_Format:Gr,RGBA_S3TC_DXT1_Format:Jn};es.EngineType={UnsignedByteType:Ht,HalfFloatType:qe,FloatType:di};es.BasisWorker=function(){let s,t,e,i=_EngineFormat,n=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(A){let g=A.data;switch(g.type){case"init":s=g.config,l(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:d,buffers:m,width:x,height:y,hasAlpha:v,format:E,type:C,dfdFlags:_}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:d,width:x,height:y,hasAlpha:v,format:E,type:C,dfdFlags:_}},m)}catch(d){console.error(d),self.postMessage({type:"error",id:g.id,error:d.message})}});break}});function l(A){t=new Promise(g=>{e={wasmBinary:A,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){let g=new e.KTX2File(new Uint8Array(A));function d(){g.close(),g.delete()}if(!g.isValid())throw d(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=a.UASTC;else if(g.isETC1S())m=a.ETC1S;else if(g.isHDR())m=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=g.getWidth(),y=g.getHeight(),v=g.getLayers()||1,E=g.getLevels(),C=g.getFaces(),_=g.getHasAlpha(),S=g.getDFDFlags(),{transcoderFormat:D,engineFormat:T,engineType:R}=u(m,x,y,_);if(!x||!y||!E)throw d(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw d(),new Error("THREE.KTX2Loader: .startTranscoding failed");let L=[],F=[];for(let b=0;b<C;b++){let N=[];for(let V=0;V<E;V++){let Q=[],U,k;for(let K=0;K<v;K++){let lt=g.getImageLevelInfo(V,K,b);b===0&&V===0&&K===0&&(lt.origWidth%4!==0||lt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(U=lt.origWidth,k=lt.origHeight):(U=lt.width,k=lt.height);let ut=new Uint8Array(g.getImageTranscodedSizeInBytes(V,K,0,D)),q=g.transcodeImage(ut,V,K,b,D,0,-1,-1);if(R===n.HalfFloatType&&(ut=new Uint16Array(ut.buffer,ut.byteOffset,ut.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!q)throw d(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(ut)}let W=p(Q);N.push({data:W,width:U,height:k}),F.push(W.buffer)}L.push({mipmaps:N,width:x,height:y,format:T,type:R})}return d(),{faces:L,buffers:F,width:x,height:y,hasAlpha:_,dfdFlags:S,format:T,type:R}}let o=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[a.ETC1S]:o.filter(A=>A.basisFormat.includes(a.ETC1S)).sort((A,g)=>A.priorityETC1S-g.priorityETC1S),[a.UASTC]:o.filter(A=>A.basisFormat.includes(a.UASTC)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[a.UASTC_HDR]:o.filter(A=>A.basisFormat.includes(a.UASTC_HDR)).sort((A,g)=>A.priorityHDR-g.priorityHDR)};function u(A,g,d,m){let x=h[A];for(let y=0;y<x.length;y++){let v=x[y];if(v.if&&!s[v.if]||!v.basisFormat.includes(A)||m&&v.transcoderFormat.length<2||v.needsPowerOfTwo&&!(f(g)&&f(d)))continue;let E=v.transcoderFormat[m?1:0],C=v.engineFormat[m?1:0],_=v.engineType[0];return{transcoderFormat:E,engineFormat:C,engineType:_}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(A){return A<=2?!0:(A&A-1)===0&&A!==0}function p(A){if(A.length===1)return A[0];let g=0;for(let x=0;x<A.length;x++){let y=A[x];g+=y.byteLength}let d=new Uint8Array(g),m=0;for(let x=0;x<A.length;x++){let y=A[x];d.set(y,m),m+=y.byteLength}return d}};var Sx=new Set([De,Ys,ki,Oi]),wx=new Set([91]),Rh={109:De,103:ki,100:Oi,97:De,83:ki,76:Oi,91:De,43:De,37:De,22:ki,16:ki,15:Oi,9:Oi,123:Ys,122:Ys,152:js,148:Zs,153:zr,154:Hr,155:$s,156:Vr,1000066e3:jn,158:jn,157:jn,1000066004:Ms,166:Ms,165:Ms,134:Jn,133:Jn,132:Ss,131:Ss,138:Zn,137:Zn,140:Kr,139:qr,142:Xr,141:tr,146:bs,145:bs,1000054005:ws,1000054001:ws,1000054004:Js,1000054e3:Js},nr={109:di,103:di,100:di,97:qe,83:qe,76:qe,91:Xn,43:Ht,37:Ht,22:Ht,16:Ht,15:Ht,9:Ht,123:Or,122:kr,152:Ht,148:Ht,153:Ht,154:Ht,155:Ht,156:Ht,1000066e3:qe,158:Ht,157:Ht,1000066004:qe,166:Ht,165:Ht,134:Ht,133:Ht,132:Ht,131:Ht,138:Ht,137:Ht,140:Ht,139:Ht,142:Ht,141:Ht,146:Ht,145:Ht,1000054005:Ht,1000054001:Ht,1000054004:Ht,1000054e3:Ht};async function Mx(s){let{vkFormat:t}=s;if(Rh[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);nr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;s.supercompressionScheme===2&&(Bh||(Bh=new Promise(async a=>{let l=new Rl;await l.init(),a(l)})),e=await Bh);let i=[];for(let a=0;a<s.levels.length;a++){let l=Math.max(1,s.pixelWidth>>a),c=Math.max(1,s.pixelHeight>>a),o=s.pixelDepth?Math.max(1,s.pixelDepth>>a):0,h=s.levels[a],u;if(s.supercompressionScheme===0)u=h.levelData;else if(s.supercompressionScheme===2)u=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;nr[t]===di?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):nr[t]===qe||nr[t]===Xn?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):nr[t]===Or||nr[t]===kr?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,i.push({data:f,width:l,height:c,depth:o})}let n=s.levelCount===0||i.length>1,r;if(Sx.has(Rh[t]))r=s.pixelDepth===0?new yn(i[0].data,s.pixelWidth,s.pixelHeight):new Tr(i[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=i,r.minFilter=n?nl:He,r.magFilter=He,r.generateMipmaps=s.levelCount===0,r.normalized=wx.has(t);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let a=[];for(let l=0;l<6;l++){let c=[];for(let o of i){let h=o.data.length/6;c.push({data:o.data.subarray(l*h,(l+1)*h),width:o.width,height:o.height})}a.push({mipmaps:c,width:s.pixelWidth,height:s.pixelHeight})}r=new Rr(a)}else r=new gs(i,s.pixelWidth,s.pixelHeight);r.minFilter=n?ui:be,r.magFilter=be}return r.type=nr[t],r.format=Rh[t],r.colorSpace=Hd(s),r.needsUpdate=!0,r}function Hd(s){let t=s.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Ye:Vn:t.colorPrimaries===10?t.transferFunction===2?jf:$f:t.colorPrimaries===0?tn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),tn)}var bx={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array,u4:Uint32Array};async function Is(s){let t=await fetch(s);if(!t.ok)throw new Error("load "+s+" "+t.status);return Ix(await t.arrayBuffer())}function Ix(s){let t=new DataView(s);if(t.getUint32(0,!1)!==1262964785)throw new Error("bad pack");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,r=c=>{let[o,h,u]=i.arrays[c];return new bx[o](s,n+h,u)},a=c=>{let[,,,o,h]=i.arrays[c];return new Le(r(c),o,!!h)};return{meta:i,arr:r,attr:a,geo:c=>{let o=i.meshes[c];if(!o)return null;if(o._g)return o._g;let h=new Ke,u=r(o.p),f=new Float32Array(o.n*3);for(let A=0;A<o.n;A++)for(let g=0;g<3;g++)f[A*3+g]=o.c[g]+u[A*4+g]/32767*o.e;if(h.setAttribute("position",new Le(f,3)),o.no!=null&&h.setAttribute("normal",a(o.no)),o.uv!=null&&h.setAttribute("uv",a(o.uv)),o.co!=null&&h.setAttribute("color",a(o.co)),o.w!=null){h.setAttribute("aW",a(o.w));let A=a(o.j);A.normalized=!1,h.setAttribute("aJ",A)}if(o.m!=null){let A=a(o.m);A.normalized=!1,h.setAttribute("aM",A)}h.setIndex(new Le(r(o.i),1)),h.boundingSphere=new fn(new X(...o.c),o.e*1.8),h.userData=o,o._g=h;let p=A=>{if(A==null)return null;let g=new Ke;for(let d in h.attributes)g.setAttribute(d,h.attributes[d]);return g.setIndex(new Le(r(A),1)),g.boundingSphere=h.boundingSphere,g.userData=o,g};return h.l1=p(o.i1),h.l2=p(o.i2),h}}}var Ts=8,At={uTime:{value:0},uWind:{value:new Pt(.8,.6,.5,0)},uSunDir:{value:new X(.4,.8,.3)},uSunCol:{value:new zt(3,2.8,2.4)},uSky:{value:new zt(.4,.55,.8)},uHor:{value:new zt(.6,.6,.6)},uGnd:{value:new zt(.2,.17,.13)},uFogCol:{value:new zt(.6,.65,.7)},uFog:{value:new Pt(.01,.12,0,.5)},uCloud:{value:new Pt(.05,.35,.02,.01)},uShadow:{value:null},uShM:{value:new Ae},uShP:{value:new Pt(1/2048,.035,1,0)},uPL:{value:Array.from({length:Ts},()=>new Pt(0,-99,0,1))},uPC:{value:Array.from({length:Ts},()=>new X)},uPN:{value:0},uCam:{value:new X},uHero:{value:new Pt(0,0,0,1)},uHeroS:{value:new Pt(0,0,.1,0)},uRes:{value:new Zt(1,1)},uNoise:{value:null},uGust:{value:new Pt},uWet:{value:0},uBend:{value:Array.from({length:6},()=>new Pt(0,0,0,0))},uExpo:{value:1},uFlash:{value:0},uNear:{value:0}},Lh=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix; uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise; uniform vec4 uBend[6]; uniform vec4 uGust;
float gustAt(vec2 p){ float l=length(uGust.xy); if(l<.03) return 0.; float s=dot(p,uGust.xy)/l, n=textureLod(uNoise,p*.07,2.).g; float w=.5+.5*sin(s*.62+n*5.-uGust.z); return min(l,1.)*w*w*w*w; } // the guiding wind runs over the grass in bands, 10 m from crest to crest
vec3 windAt(vec3 p){ // shared wind field: slow gust fronts travelling with the wind + small turbulence
  vec2 d=uWind.xy; vec2 q=p.xz*.028-d*uTime*.075; float g=textureLod(uNoise,q,0.).r; float g2=textureLod(uNoise,p.xz*.11-d*uTime*.21,0.).g; float s=uWind.z*(.25+1.5*smoothstep(.35,.8,g))*(.6+.8*g2);
  return vec3(d.x*s+uGust.x*(.55+.9*g2), g2-.5, d.y*s+uGust.y*(.55+.9*g2)); }
`,Tx=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise;
`,Vd=`uniform vec3 uSunDir,uSunCol,uSky,uHor,uGnd,uFogCol; uniform vec4 uFog,uCloud,uShP,uHero,uHeroS; uniform sampler2DShadow uShadow; uniform mat4 uShM;
uniform vec4 uPL[${Ts}]; uniform vec3 uPC[${Ts}]; uniform int uPN; uniform vec2 uRes; uniform float uWet,uFlash;
`,Wd=`float sat(float x){return clamp(x,0.,1.);} 
float shadowAt(vec3 p, vec3 n){
  vec4 q=uShM*vec4(p+n*uShP.y,1.); vec3 c=q.xyz; vec2 e=abs(c.xy-.5); float fade=smoothstep(.5,.46,max(e.x,e.y)); if(fade<=0.||c.z>=1.) return 1.;
  float z=c.z; vec2 uv=c.xy/uShP.x; vec2 b=floor(uv+.5); vec2 st=uv+.5-b; b=(b-.5)*uShP.x; // Castano 5x5 PCF in 9 bilinear taps
  vec3 uw=vec3(4.-3.*st.x,7.,1.+3.*st.x), vw=vec3(4.-3.*st.y,7.,1.+3.*st.y); vec3 u=vec3((3.-2.*st.x)/uw.x-2.,(3.+st.x)/uw.y,st.x/uw.z+2.)*uShP.x, v=vec3((3.-2.*st.y)/vw.x-2.,(3.+st.y)/vw.y,st.y/vw.z+2.)*uShP.x;
  float s=0.; 
  #if SHQ>0
  float a0=texture(uShadow,vec3(b+vec2(u.x,v.x),z)),a1=texture(uShadow,vec3(b+vec2(u.z,v.x),z)),a2=texture(uShadow,vec3(b+vec2(u.x,v.z),z)),a3=texture(uShadow,vec3(b+vec2(u.z,v.z),z)); float am=a0+a1+a2+a3;
  if(am<.004||am>3.996) s=am*.25; else { s=uw.x*vw.x*a0+uw.z*vw.x*a1+uw.x*vw.z*a2+uw.z*vw.z*a3; s+=uw.y*vw.x*texture(uShadow,vec3(b+vec2(u.y,v.x),z)); s+=uw.x*vw.y*texture(uShadow,vec3(b+vec2(u.x,v.y),z)); s+=uw.y*vw.y*texture(uShadow,vec3(b+vec2(u.y,v.y),z)); s+=uw.z*vw.y*texture(uShadow,vec3(b+vec2(u.z,v.y),z)); s+=uw.y*vw.z*texture(uShadow,vec3(b+vec2(u.y,v.z),z)); s/=144.; }
  #else
  s=texture(uShadow,c);
  #endif
  return mix(1.,s,fade*uShP.z*(p.z<uShP.w?.40:1.)); } // under a roof the light comes through paper, and shadows are soft
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
float cloudAt(vec2 p){ if(uCloud.w>0.) return holesAt(p); float n=textureLod(uNoise,p*uCloud.x*.12-uWind.xy*uTime*.006,0.).r; return 1.-uCloud.y*smoothstep(.42,.62,n); }
vec3 envCol(vec3 d,float r){ float h=d.y; vec3 c=mix(uHor,uSky,smoothstep(-.1*r,.55+.4*r,h)); c=mix(c,uGnd,smoothstep(.06+.5*r,-.25-.4*r,h)); return c; }
vec3 ambient(vec3 n){ return mix(uGnd,mix(uHor,uSky,sat(n.y*.7+.3)),sat(n.y*.5+.5)); }
struct Surf{ vec3 alb; vec3 n; vec3 gn; float rough; float metal; float ao; float sss; vec3 sssc; float spec; float sheen; };
Surf surf(){ Surf s; s.alb=vec3(.5); s.n=vec3(0,1,0); s.gn=s.n; s.rough=.8; s.metal=0.; s.ao=1.; s.sss=0.; s.sssc=vec3(1); s.spec=1.; s.sheen=0.; return s; }
float D_G(float nh,float nl,float nv,float r){ float a=r*r; a=max(a,.02); float a2=a*a; float d=nh*nh*(a2-1.)+1.; float g=.5/max(mix(2.*nl*nv,nl+nv,a),1e-3); return a2/(3.1416*d*d)*g; }
vec3 sunlit(Surf s,vec3 v,float sh){
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal); float nv=max(dot(s.n,v),1e-3); vec3 L=uSunDir; float nl0=dot(s.n,L);
  vec3 h=normalize(L+v); float nh=sat(dot(s.n,h)), vh=sat(dot(v,h));
  float w=s.sss*.5; float nl=sat((nl0+w)/((1.+w)*(1.+w))); vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  vec3 c=uSunCol*sh*(nl*dif*(1.-F*.5)+sat(nl0)*F*D_G(nh,max(nl0,1e-3),nv,s.rough)*s.spec);
  if(s.sss>0.){ float bk=sat(dot(-v,L)*.5+.5); c+=uSunCol*sh*s.sssc*dif*s.sss*(.35*bk*bk+.25*sat(-nl0)); }
  if(s.sheen>0.) c+=uSunCol*sh*s.sheen*dif*pow(1.-nv,3.)*sat(nl0*.5+.5);
  vec3 a=ambient(s.n); float ao=s.ao; vec3 aoc=ao/(1.-dif*.55*(1.-ao)); // coloured multi-bounce approx.
  c+=dif*a*aoc; vec3 R=reflect(-v,s.n); vec4 r4=s.rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a004=min(r4.x*r4.x,exp2(-9.28*nv))*r4.x+r4.y; vec2 ab=vec2(-1.04,1.04)*a004+r4.zw; c+=envCol(R,s.rough)*(f0*ab.x+ab.y*s.spec)*ao*ao;
  return c+dif*uFlash; }
float gSh=1.;
vec3 shade(Surf s,vec3 p,vec3 v,float shMul){ gSh=shMul*shadowAt(p,s.gn)*cloudAt(p.xz); vec3 c=sunlit(s,v,gSh); if(uPN==0) return c;
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal); float nv=max(dot(s.n,v),1e-3), w=s.sss*.5, ao=s.ao;
  for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-p; float r=uPL[i].w; float q=dot(d,d); if(q>r*r) continue; float k=q/(r*r); float at=(1.-k*k); at*=at/(1.+q*.55); vec3 l=d/sqrt(q); float n1=dot(s.n,l); float nd=sat((n1+w+.12)/(1.12+w)); vec3 hh=normalize(l+v); c+=uPC[i]*at*(nd*dif*mix(1.,ao,.5)+sat(n1)*(f0+(1.-f0)*pow(1.-sat(dot(v,hh)),5.))*D_G(sat(dot(s.n,hh)),max(n1,1e-3),nv,max(s.rough,.22))*s.spec); }
  return c; }
// lamps and fires as plain diffuse light, for surfaces lit per vertex
vec3 lamps(vec3 p,vec3 n,float w){ vec3 c=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-p; float r=uPL[i].w,q=dot(d,d); if(q>r*r) continue; float k=q/(r*r),at=(1.-k*k); at*=at/(1.+q*.55); c+=uPC[i]*at*sat((dot(n,d)/sqrt(q)+w+.12)/(1.12+w)); } return c; }
// a few wide taps: one soft shadow value for a whole twig or blade
float shadeSoft(vec3 p,float r){ vec3 c=(uShM*vec4(p,1.)).xyz; vec2 e=abs(c.xy-.5); if(c.z>=1.||max(e.x,e.y)>.49) return 1.; vec2 o=vec2(r,r*.45); float s=texture(uShadow,vec3(c.xy+o,c.z))+texture(uShadow,vec3(c.xy-o,c.z))+texture(uShadow,vec3(c.xy+vec2(-o.y,o.x),c.z))+texture(uShadow,vec3(c.xy+vec2(o.y,-o.x),c.z)); return s*.25; }
vec4 fogV(vec3 p){ vec3 d=p-uCam; float L=length(d); d/=L; float hf=uFog.y; float od=uFog.x*(L-uFog.z)*exp(-hf*max(p.y,-1.)); // height fog, measured from the focus distance
  od+=uFog.x*2.2*max(0.,length(p.xz-uHero.xz)-9.)*exp(-hf*max(p.y,-1.)); float n=textureLod(uNoise,p.xz*.012-uWind.xy*uTime*.004,0.).r; od*=.55+.9*n; float f=1.-exp(-max(od,0.)); float s=pow(sat(dot(d,uSunDir)*.5+.5),6.)*uFog.w; return vec4((uFogCol+uSunCol*s*.06)*f,1.-f); }
vec3 fog(vec3 c,vec3 p){ vec4 g=fogV(p); return c*g.a+g.rgb; }
`,Bx=`layout(location=0) out vec4 oCol;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// see-through: geometry between the camera and the hero dissolves in a soft disc
// (foliage thins out leaf by leaf, everything else fades with a fine pattern; in dialogue uNear also clears what stands right before the lens)
uniform float uNear;
float gMark=1.; // written to alpha: 0 where a surface is partly dissolved, the final pass averages the pattern away
float seenK(vec3 p,float amt){ float dc=distance(uCam,p), dh=distance(uCam,uHero.xyz), k=0.; if(uNear>0.) k=smoothstep(uNear+min(1.8,uNear*.6),uNear,dc); if(uHeroS.w<0.){ float r=length((gl_FragCoord.xy/uRes-uHeroS.xy)*vec2(uRes.x/uRes.y,1.)*vec2(1.25,.8))/uHeroS.z; if(dc<dh-.7) k=max(k,smoothstep(1.,.55,r)*amt); } else if(uHeroS.w>0.&&dc<dh-.9&&p.y>uHero.y+1.15){ vec2 q=(gl_FragCoord.xy/uRes-uHeroS.xy)*vec2(uRes.x/uRes.y,1.); q.y*=q.y<0.?1.7:.85; float r=length(q)/uHeroS.z; k=max(k,smoothstep(1.,.5,r)*amt*uHeroS.w*smoothstep(1.15,1.6,p.y-uHero.y)); } return k; }
bool seen(vec3 p,float amt,float n){ float k=seenK(p,amt); return k>0.&&n<k; }
void seeThrough(vec3 p,float amt){ float k=seenK(p,amt); if(k>0.){ gMark=0.; if(ign(gl_FragCoord.xy)<k) discard; } }
void seeLeaf(vec3 p,float amt,float h){ if(seen(p,amt,h*.9)) discard; }
vec3 nmap(vec3 n,vec3 p,vec2 uv,vec2 t){ vec3 q0=dFdx(p),q1=dFdy(p); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 a=cross(q1,n),b=cross(n,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); return normalize(n*sqrt(max(1.-dot(t,t),.05))+(T*t.x+B*t.y)*m); }
`,Rx=Tx+Vd+Wd+Bx;function Oe(s){let t=Object.assign({},At,s.u||{}),e=new Cn({glslVersion:$n,uniforms:t,vertexShader:Lh+(s.vlit?`#define SHQ 0
`+Vd+Wd:"")+s.v,fragmentShader:"#define SHQ "+(s.shq==null?1:s.shq)+`
`+(s.defs||"")+Rx+s.f,side:s.side==null?qi:s.side,transparent:!!s.transparent,depthWrite:s.depthWrite==null?!0:s.depthWrite,blending:s.blending==null?ys:s.blending,depthTest:s.depthTest==null?!0:s.depthTest});return s.a2c&&(e.alphaToCoverage=!0),s.premul&&(e.premultipliedAlpha=!0),s.poly&&(e.polygonOffset=!0,e.polygonOffsetFactor=s.poly,e.polygonOffsetUnits=s.poly),e}function Dx(s,t,e,i){return new Cn({glslVersion:$n,uniforms:Object.assign({},At,t,{uSil:e}),vertexShader:`#define SIL 1
`+Lh+s,fragmentShader:"precision highp float; uniform vec4 uSil; uniform vec3 uCam; in vec3 vP; in vec3 vN; out vec4 oCol; void main(){ float nv=abs(dot(normalize(vN),normalize(uCam-vP))), k=smoothstep(.42,.74,1.-nv);"+(i?"vec3 t=uSil.rgb/max(max(uSil.r,uSil.g),uSil.b); oCol=vec4(mix(vec3(1.6),t*.27+.035,min(1.,uSil.w*1.25)*k),1.);":"oCol=vec4(uSil.rgb*uSil.w*k,0.);")+" }",side:me,transparent:!0,depthWrite:!1,depthFunc:wr,blending:Ks,blendEquation:i?jo:$o,blendSrc:Sn,blendDst:Sn})}var Zr=class{constructor(t,e,i,n){this.e=t,this.c={value:new Pt(0,0,0,0)},this.o=[1,0].map(r=>{let a=new pe(e,Dx(i,n,this.c,r));return a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.renderOrder=1-r,a.visible=!1,t.sil.add(a),a})}set(t,e,i,n){this.c.value.set(t,e,i,n),this.o[0].visible=this.o[1].visible=n>.02}dispose(){for(let t of this.o)this.e.sil.remove(t),t.material.dispose()}};function Ki(s){return new Cn({glslVersion:$n,uniforms:Object.assign({},At,s.u||{}),vertexShader:`#define DEPTH 1
`+Lh+s.v,fragmentShader:`#define DEPTH 1
precision highp float; precision highp sampler2D; precision highp sampler2DArray; out vec4 oCol;
`+(s.f||"void main(){oCol=vec4(1.);}"),side:s.side==null?qi:s.side})}var is=1.28,Gi=32,Xi=20,Dl={uC0:{value:null},uC1:{value:null},uCs:{value:new Pt(1/(is*Gi),1/(is*Xi),0,0)}},Fl=class{constructor(t,e){this.e=t,this.tag=new Float64Array(Gi*Xi).fill(NaN);let i=this.g=new _i;i.setAttribute("position",new Fe([0,0,0,1,0,0,0,1,0,1,1,0],3)),i.setIndex([0,1,2,1,3,2]),this.at=new $e(new Float32Array(Gi*Xi*4),4),this.at.setUsage(ti),i.setAttribute("aB",this.at),i.instanceCount=0,this.m=Oe({v:`in vec3 position; in vec4 aB; out vec2 vX; void main(){ vX=(aB.zw+position.xy)*${is.toFixed(2)}; vec2 u=(aB.xy+position.xy)/vec2(${Gi}.,${Xi}.); gl_Position=vec4(u*2.-1.,0.,1.); }`,f:e,u:Nt,defs:"#define TQ "+(t.q>0?1:0)+`
#define GK .8
`,shq:0,depthTest:!1,depthWrite:!1,side:me}),this.me=new pe(i,this.m),this.me.frustumCulled=!1,this.sc=new un,this.sc.add(this.me),this.cam=new qn,this.v=new X,this.n=0}size(t){t=Math.min(this.e.Q.gpx,Math.max(32,Math.round(t/8)*8)),this.px!==t&&(this.px=t,this.rt&&this.rt.dispose(),this.rt=new Ue(t*Gi,t*Xi,{count:2,type:Ht,format:De,minFilter:be,magFilter:be,wrapS:Zi,wrapT:Zi,depthBuffer:!1,generateMipmaps:!1}),Dl.uC0.value=this.rt.textures[0],Dl.uC1.value=this.rt.textures[1],this.clear())}clear(){this.tag.fill(NaN)}update(t,e){let i=t.position,n=this.v,r=1e9,a=-1e9,l=1e9,c=-1e9;for(let[v,E]of[[-1,-1],[1,-1],[-1,1],[1,1]]){n.set(v,E,.5).unproject(t).sub(i).normalize();let C=(e-1.2-i.y)/Math.min(-.08,n.y),_=i.x+n.x*C,S=i.z+n.z*C;r=Math.min(r,_),a=Math.max(a,_),l=Math.min(l,S),c=Math.max(c,S)}let o=Math.floor(r/is),h=Math.floor(a/is),u=Math.floor(l/is),f=Math.floor(c/is);if(h-o>=Gi){let v=o+h-Gi+1>>1;o=v,h=v+Gi-1}f-u>=Xi&&(u=f-Xi+1);let p=[],A=[],g=(v,E,C)=>{let _=(v%Gi+Gi)%Gi,S=(E%Xi+Xi)%Xi,D=S*Gi+_,T=v*4096+E;this.tag[D]!==T&&C.push([_,S,v,E,D,T])};for(let v=u;v<=f;v++)for(let E=o;E<=h;E++)g(E,v,p);if(!p.length){let v=h-o+3<=Gi,E=f-u+3<=Xi;if(v)for(let C of[o-1,h+1])for(let _=u;_<=f;_++)g(C,_,A);if(E)for(let C of[u-1,f+1])for(let _=o;_<=h;_++)g(_,C,A)}let d=p.length?p:A.slice(0,6);if(!d.length)return;let m=this.e.r,x=this.at.array,y=new Map;if(d.length>90)y.set(-1,d);else for(let v of d)y.has(v[0])||y.set(v[0],[]),y.get(v[0]).push(v);this.rt.scissorTest=!0;for(let[v,E]of y){let C=Xi,_=0;E.forEach((S,D)=>{x.set([S[0],S[1],S[2],S[3]],D*4),C=Math.min(C,S[1]),_=Math.max(_,S[1]),this.tag[S[4]]=S[5]}),v<0?this.rt.scissor.set(0,0,this.px*Gi,this.px*Xi):this.rt.scissor.set(v*this.px,C*this.px,this.px,(_-C+1)*this.px),this.at.needsUpdate=!0,this.g.instanceCount=E.length,m.setRenderTarget(this.rt),m.render(this.sc,this.cam),this.n+=E.length}}dispose(){this.rt&&this.rt.dispose(),this.m.dispose(),this.g.dispose(),this.rt=null,this.px=0}};var In=1.6,ka=X,Nt={uRf:{value:[new Pt,new Pt]},uRk:{value:[new Zt,new Zt]},uWin:{value:0},uDay:{value:new X},uShZ:{value:-1e9},uHgt:{value:null},uMisc:{value:null},uMap:{value:new Pt},uG:{value:null},uGn:{value:null},uB:{value:null},uBn:{value:null},uFol:{value:null},uFoln:{value:null},uWat:{value:null},uSeason:{value:new Pt(1,1,1,0)},uGrassA:{value:new zt("#2c3a14")},uGrassB:{value:new zt("#8a8a3c")},uMoss:{value:new Pt(.16,.2,.07,.6)},uWater:{value:new Pt(-.2,0,0,1)},uWaterC:{value:new zt("#0d2b2a")},uWaterK:{value:new X(3.2,1.6,1.5)},uLay:{value:new Int32Array(8)},uLayS:{value:new Float32Array(8)},uW0:{value:null},uW1:{value:null},uSign:{value:null},uFall:{value:new Pt(0,0,0,0)},uLeaf:{value:null},uLeafA:{value:new zt(.3,.035,.012)},uLeafB:{value:new zt(.42,.19,.03)},uGlow:{value:1.5}},Bs=`uniform sampler2D uHgt,uMisc; uniform vec4 uMap; vec2 muv(vec2 p){return (p-uMap.xy)*uMap.zw;}
`,Fx=Bs+"in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Zd=`uniform sampler2DArray uG,uGn; uniform sampler2D uW0,uW1; uniform int uLay[8]; uniform float uLayS[8];
void layer(int i,vec2 p,vec2 dx,vec2 dy,float k,out vec4 c,out vec4 n){ float s=uLayS[i]; float L=float(uLay[i]); float l=k*8.; float f=fract(l),fi=floor(l); vec2 oa=sin(vec2(3.,7.)*fi),ob=sin(vec2(3.,7.)*(fi+1.)); vec2 q=p*s; dx*=s; dy*=s;
  vec4 a=textureGrad(uG,vec3(q+oa,L),dx,dy); 
  #if TQ>0
  if(f<.1){ c=a; n=textureGrad(uGn,vec3(q+oa,L),dx,dy); } else if(f>.92){ c=textureGrad(uG,vec3(q+ob,L),dx,dy); n=textureGrad(uGn,vec3(q+ob,L),dx,dy); } else {
  vec4 b=textureGrad(uG,vec3(q+ob,L),dx,dy); float m=smoothstep(.2,.8,f-.12*(a.a-b.a)); c=mix(a,b,m); n=mix(textureGrad(uGn,vec3(q+oa,L),dx,dy),textureGrad(uGn,vec3(q+ob,L),dx,dy),m); }
  #else
  c=a; n=textureGrad(uGn,vec3(q+oa,L),dx,dy);
  #endif
}
void ground(vec3 P,vec3 N,out vec3 alb,out vec3 nt,out float rough,out float ao){ vec2 wq=(texture(uNoise,P.xz*.31).rg-.5)*.75+(texture(uNoise,P.xz*1.17).gb-.5)*.42; vec2 uv=muv2(P.xz+wq*.55); vec4 w0=texture(uW0,uv),w1=texture(uW1,uv); float w[8]=float[8](w0.x,w0.y,w0.z,w0.w,w1.x,w1.y,w1.z,w1.w); vec2 dx=dFdx(P.xz)*GK,dy=dFdy(P.xz)*GK; float k=texture(uNoise,P.xz*.013).b;
  vec4 C[8]; vec4 Nn[8]; float mx=0.; 
  for(int i=0;i<8;i++){ C[i]=vec4(0.); Nn[i]=vec4(.5,.5,1.,1.); if(w[i]>.02){ layer(i,P.xz,dx,dy,k,C[i],Nn[i]); if(uLay[i]==5){ float gm=texture(uNoise,P.xz*.23).g; C[i].rgb*=vec3(.80,.79,.76)*(.86+.28*gm); } else if(uLay[i]==6){ float ga=texture(uNoise,P.xz*.11).g*.6+texture(uNoise,P.xz*.47).b*.4; C[i].rgb=mix(vec3(dot(C[i].rgb,vec3(.4,.4,.2))),C[i].rgb,.45)*mix(vec3(.50,.50,.52),vec3(.98,.98,1.02),smoothstep(.44,.66,ga)); } w[i]=w[i]*(.30+1.1*C[i].a); } else w[i]=0.; mx=max(mx,w[i]); }
  float t=0.; vec4 c=vec4(0.),n=vec4(0.); for(int i=0;i<8;i++){ float q=max(w[i]-mx+.24,0.); t+=q; c+=C[i]*q; n+=Nn[i]*q; } c/=t; n/=t; alb=c.rgb*c.rgb; nt=vec3(n.xy*2.-1.,1.); rough=n.z; ao=n.w; }
`,Lx=Bs.replace(/uniform sampler2D uHgt,uMisc; uniform vec4 uMap;/,"uniform sampler2D uMisc; uniform vec4 uMap;").replace("muv(","muv2(")+Zd+`uniform vec4 uMoss,uWater; uniform vec3 uGrassA,uGrassB; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN;
void main(){ vec3 N=normalize(vN); vec3 a,t; float r,ao; ground(vP,N,a,t,r,ao); vec4 ms=texture(uMisc,muv2(vP.xz)); vec3 n=normalize(vec3(N.x+t.x*.9,N.y,N.z-t.y*.9)); // ground textures are laid on xz (v up = -z)
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat,steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao=mix(ao,mix(nx.w,nz.w,w.z),steep); }
  float macro=texture(uNoise,vP.xz*.021).g; float gm=ms.g*(1.-steep); { float cl=texture(uNoise,vP.xz*.09).g,c2=texture(uNoise,vP.xz*.31).b; vec3 gc=mix(uGrassA,uGrassB,clamp(.5+(cl-.5)*1.6+(c2-.5)*.9,0.,1.)); float lum=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(a*vec3(.80,.80,.72),gc*(.35+lum*5.),.62),smoothstep(.05,.5,gm)*.85); } a*=.74+.52*macro; float wet=max(smoothstep(.25,.0,vP.y-uWater.x)*ms.a*uWater.w,uWet*.8); wet=max(wet,smoothstep(.55,.12,ms.a)*0.); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=clamp(r*.92+.06,.2,1.); s.ao=ao*mix(.42,1.,ms.r); s.spec=mix(.6,1.,wet); vec3 v=normalize(uCam-vP); vec3 c=shade(s,vP,v,1.); oCol=vec4(fog(c,vP),1.); }`,Px=Bs+Zd.replace("uniform sampler2D uW0","uniform vec4 uWater; uniform vec3 uGrassA,uGrassB; uniform sampler2D uW0").replaceAll("muv2(","muv(")+`layout(location=1) out vec4 oC2; in vec2 vX;
void main(){ vec3 P=vec3(vX.x,0.,vX.y); vec3 a,t; float r,ao; ground(P,vec3(0.,1.,0.),a,t,r,ao); vec2 uv=muv(vX); vec4 ms=texture(uMisc,uv); float macro=texture(uNoise,vX*.021).g; { float cl=texture(uNoise,vX*.09).g,c2=texture(uNoise,vX*.31).b; vec3 gc=mix(uGrassA,uGrassB,clamp(.5+(cl-.5)*1.6+(c2-.5)*.9,0.,1.)); float lum=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(a*vec3(.80,.80,.72),gc*(.35+lum*5.),.62),smoothstep(.05,.5,ms.g)*.85); } a*=.74+.52*macro;
  float wet=smoothstep(.25,.0,texture(uHgt,uv).r-uWater.x)*ms.a*uWater.w; oCol=vec4(sqrt(clamp(a,0.,1.)),ao*mix(.42,1.,ms.r)); oC2=vec4(t.xy*.5+.5,clamp(r*.92+.06,.2,1.),wet); }`,Nx="in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec4 vG; void main(){ vP=position; vN=normal; vG=fogV(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Ux=`uniform sampler2D uC0,uC1; uniform vec4 uCs; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN; in vec4 vG;
void main(){ vec3 N=normalize(vN); vec2 uv=vP.xz*uCs.xy, dy=dFdy(uv)*.27; vec4 c=(texture(uC0,uv+dy)+texture(uC0,uv-dy))*.5, t=(texture(uC1,uv+dy)+texture(uC1,uv-dy))*.5; vec3 a=c.rgb*c.rgb; vec2 tn=t.xy*2.-1.; vec3 n=normalize(vec3(N.x+tn.x*.9,N.y,N.z-tn.y*.9)); float r=t.z,ao=c.a;
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat*(.74+.52*texture(uNoise,vP.xz*.021).g),steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao*=mix(1.,mix(nx.w,nz.w,w.z),steep); }
  float wet=max(t.a,uWet*.8); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao; s.spec=mix(.6,1.,wet); vec3 q=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(q*vG.a+vG.rgb,1.); }`,jd=`in vec4 aI0; in vec4 aI1; in float aF; uniform float uTree; vec3 gRest;
vec3 place(vec3 p,out vec3 nrm,vec3 n,float sway){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 q=R*(p*aI1.x); nrm=R*n; q.xz+=q.y*aI1.zw; nrm.xz+=nrm.y*aI1.zw*.0; vec3 b=aI0.xyz; gRest=b+q; vec3 w=windAt(b+q*.35); float h=q.y/uTree; 
  vec3 o=vec3(w.x,0.,w.z)*h*h*.10*uTree; float ph=dot(b.xz,vec2(.7,1.3)); o+=sway*(vec3(w.x,-.35*abs(w.x),w.z)*.16+vec3(sin(uTime*3.1+ph+q.x*2.3),sin(uTime*3.9+q.z*2.1+ph),cos(uTime*2.7+q.y*1.9+ph))*(.012+.028*length(w.xz))); return b+q+o; }
`,Ox=`uniform vec4 uHero,uHeroS; uniform vec2 uRes;
`,kx=`uniform float uNear;
float leafK(vec3 p,vec4 cp){ float dc=distance(uCam,p), dh=distance(uCam,uHero.xyz), k=0.; if(uNear>0.) k=smoothstep(uNear+min(1.8,uNear*.6),uNear,dc); if(uHeroS.w!=0.&&cp.w>0.){ vec2 q=(cp.xy/cp.w*.5+.5-uHeroS.xy)*vec2(uRes.x/uRes.y,1.);
  if(uHeroS.w<0.){ if(dc<dh-.7) k=max(k,smoothstep(1.,.55,length(q*vec2(1.25,.8))/uHeroS.z)); } else if(dc<dh-.9&&p.y>uHero.y+1.15){ q.y*=q.y<0.?1.7:.85; k=max(k,smoothstep(1.,.5,length(q)/uHeroS.z)*uHeroS.w*smoothstep(1.15,1.6,p.y-uHero.y)); } } return k; }
`,qd=jd+kx+`in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; out float vH; flat out float vF; flat out float vK;
#ifndef DEPTH
out vec4 vG; out vec4 vL; uniform float uTrans; const float SPM=.10;
#endif
void main(){ vec3 n; vec3 p=place(position,n,normal,color.g*aI1.x); vF=aF; vP=p; vH=fract(color.b*3.7+aI0.x*7.31); vN=n; vU=uv; vC=vec3(color.r,aI1.y,position.y/uTree); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); vK=leafK(p,gl_Position);
#ifndef DEPTH
  vec3 N=normalize(n); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); vL=vec4(lamps(p,N,uTrans*.5),shadeSoft(gRest+uSunDir*.30,um*SPM)*cloudAt(gRest.xz)*mix(.55,1.,smoothstep(.25,.85,color.r))); vG=fogV(p);
#endif
}`,Gx=`uniform sampler2D uFol,uFoln; uniform vec4 uSeason; uniform float uSpr; uniform vec3 uTintA,uTintB; uniform float uTrans; in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC; in float vH; flat in float vF; flat in float vK; in vec4 vG; in vec4 vL;
void main(){ vec2 px=vU*vec2(textureSize(uFol,0)); if(vF>0.||vK>0.){ /* the crown thins out evenly, leaf by leaf, never bough by bough */ float h=fract(sin(dot(floor(px/11.),vec2(12.9898,78.233))+vH*17.)*43758.5453); if(h<max(vF,vK*1.05)*1.02) discard; } vec4 t=texture(uFol,vU); vec2 dx=dFdx(px),dy=dFdy(px); float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); float a=t.a*(1.+ml*.28); a=(a-.45)/max(fwidth(a),1e-4)+.5; if(a<.12) discard;
  vec4 nt=texture(uFoln,vU); vec3 N=normalize(vN); vec3 n=nmap(N,vP,vU,(nt.rg*2.-1.)*.8); vec3 v=normalize(uCam-vP); 
  vec3 alb=t.rgb*t.rgb*mix(uTintA,uTintB,vC.y); if(uSpr*uSeason.w>.5) alb=mix(alb,vec3(.50,1.,.22)*dot(alb,vec3(.4,.5,.1))*1.15,smoothstep(-.01,.03,alb.r-alb.g)); /* no autumn leaves in the spring epilogue */ Surf s=surf(); s.alb=alb; s.n=n; s.gn=N; s.rough=.62; s.spec=.55; s.ao=vC.r*mix(.55,1.,nt.b); s.sss=uTrans; s.sssc=vec3(1.05,1.0,.55); vec3 c=sunlit(s,v,vL.a)+alb*vL.rgb*mix(1.,s.ao,.5); oCol=vec4(c*vG.a+vG.rgb,clamp(a,0.,1.)); }`,Qx="uniform sampler2D uFol; in vec2 vU; void main(){ if(texture(uFol,vU).a<.42) discard; oCol=vec4(1.); }",Kd=jd+"in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out float vF; void main(){ vec3 n; vec3 p=place(position,n,normal,0.); vF=aF; vP=p; vN=n; vU=uv; vC=color; vC.a*=smoothstep(-.2,.55,position.y)*.5+.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",Xd=s=>"uniform float uShZ; "+s.replace(/\}\s*$/," if(aI0.z<uShZ) gl_Position=vec4(0.,0.,-9.,1.); }"),zx=`uniform sampler2DArray uB,uBn; uniform float uBark; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in float vF;
void main(){ seeThrough(vP,.8); if(vF>0.){ float k=smoothstep(.1,.7,vF)*smoothstep(.0,.46,vP.y-uHero.y); if(k>0.){ gMark=0.; if(ign(gl_FragCoord.xy)<k) discard; } } vec3 N=normalize(vN); vec3 a; vec3 n=N; float r=.85,ao=1.; if(uBark<15.5){ vec4 c=texture(uB,vec3(vU,uBark)); vec4 q=texture(uBn,vec3(vU,uBark)); a=c.rgb*c.rgb; n=nmap(N,vP,vU,(q.rg*2.-1.)*1.2); r=q.b; ao=q.a; } else { float g=fract(vU.y*2.8); a=vec3(.75)*(1.-.5*smoothstep(.07,.0,abs(g-.5)))*(1.+.25*smoothstep(.0,.06,abs(g-.56)-.03)*0.); r=.42; }
  a*=vC.rgb*2.; float mo=smoothstep(.25,.9,texture(uNoise,vP.xz*.4+vP.y*.13).g+N.z*-.25+smoothstep(1.8,0.,vP.y)*.35-.35); a=mix(a,vec3(.055,.075,.022),mo*.7*step(uBark,15.5)); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*vC.a; s.spec=.7; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,Yd=Bs+"in vec4 aI0; in vec4 aI1; in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec3 vL; flat out vec2 vK; flat out float vZ; out float vH; void main(){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); float a=aI1.z,b=aI1.w; mat3 X=mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(b),sin(b),0.,-sin(b),cos(b),0.,0.,0.,1.); vec3 q=R*X*(position*aI1.x); vP=aI0.xyz+q; vP.y-=aI1.x*.13*smoothstep(.40,.26,aI1.x); vZ=min(1.,aI1.x*1.5); vN=R*X*normal; vL=q; vK=vec2(aI1.y,aI0.x); vH=vP.y-textureLod(uHgt,muv(vP.xz),0.).r; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Hx=`uniform sampler2DArray uB,uBn; uniform sampler2D uMisc; uniform vec4 uMoss,uMap,uWater; in vec3 vP; in vec3 vN; in vec3 vL; flat in vec2 vK; flat in float vZ; in float vH;
void main(){ seeThrough(vP,.7); vec3 N=normalize(vN); vec3 w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=.55; vec3 p=vL+vK.y; float L=12.; vec4 cx=texture(uB,vec3(p.zy*S,L)),cy=texture(uB,vec3(p.xz*S,L)),cz=texture(uB,vec3(p.xy*S,L)); vec4 nx=texture(uBn,vec3(p.zy*S,L)),ny=texture(uBn,vec3(p.xz*S,L)),nz=texture(uBn,vec3(p.xy*S,L));
  vec3 a=cx.rgb*w.x+cy.rgb*w.y+cz.rgb*w.z; a*=a; a*=.85+.4*vK.x; vec3 n=normalize(N+(vec3(0.,nx.y*2.-1.,nx.x*2.-1.)*w.x+vec3(ny.x*2.-1.,0.,ny.y*2.-1.)*w.y+vec3(nz.x*2.-1.,nz.y*2.-1.,0.)*w.z)*1.0); float r=nx.z*w.x+ny.z*w.y+nz.z*w.z, ao=nx.w*w.x+ny.w*w.y+nz.w*w.z;
  float g=texture(uNoise,vP.xz*.17).g; float g2=texture(uNoise,vP.xz*.9+vP.y*.4).b; float m=smoothstep(.62,.95,N.y*.8+(g-.5)*1.7+(cy.a-.5)*.7+(g2-.5)*.9)*uMoss.w; a=mix(a,uMoss.rgb*(.35+1.0*g2)*(.7+.6*cy.a),m); r=mix(r,.95,m); n=normalize(mix(n,N,m*.4)); vec4 ms=texture(uMisc,(vP.xz-uMap.xy)*uMap.zw); float wet=smoothstep(.12,-.02,vP.y-uWater.x)*step(.05,ms.a)*uWater.w; a*=mix(1.,.45,wet); r=mix(r,.22,wet);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*mix(.35,1.,smoothstep(-.05*vZ,.45*vZ,vH))*mix(.45,1.,ms.r); s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,Vx=Bs+`in vec3 position; in vec4 aB; in vec4 aK; in vec2 aO; out vec3 vC; uniform vec3 uGrassA,uGrassB; uniform float uGH,uGS;
void main(){ vec3 vP,vN; float vA; // aB: blade offset from its tuft (xy), random z, w; aK: tuft centre, tuft random, tuft size
  vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aK.xy-.5*uGS,b0=aB.xy; if(hh.x>.5){ k0=k0.yx; b0=b0.yx; } if(hh.y>.5){ k0.x=-k0.x; b0.x=-b0.x; } if(hh.z>.5){ k0.y=-k0.y; b0.y=-b0.y; }
  vec2 kc=aO+.5*uGS+k0; vec4 mk=texture(uMisc,muv(kc)); float cl=textureLod(uNoise,kc*.09,0.).g, c2=textureLod(uNoise,kc*.31,0.).b, c3=textureLod(uNoise,kc*.047+.3,0.).g; float kr=fract(aK.z+hh.w); float dens=mk.g; float lush=smoothstep(.34,.66,cl*.6+c2*.4); float keep=step(kr*.92+.03,dens*(.66+.75*lush)); if(keep<.5){ vC=vec3(0.); gl_Position=vec4(0.,0.,-9.,1.); return; } float tall=mk.b;
  vec2 r=kc+b0*mix(.7,1.35,lush); float ts=aK.w; float h=uGH*mix((.42+.95*lush*ts)*(.62+.62*aB.w),2.3+.9*aB.w,tall*step(.5,fract(aB.z*37.)))*(.6+.4*dens)*keep; float y=textureLod(uHgt,muv(r),0.).r-.01; float t=position.y;
  float an=aB.z*39.+aB.w*13.; vec2 od=b0/(length(b0)+.03); vec2 f=normalize(od*.9+vec2(cos(an),sin(an))*.55+vec2(.35,.1)); vec3 base=vec3(r.x,y,r.y); vec3 w=windAt(base); float gb=gustAt(r); w.xz+=uGust.xy*gb*1.9; vec2 ln=f*(.30+.55*aB.w)*h+w.xz*h*(.60+.22*sin(uTime*4.3+an*3.+r.x))*.8; 
  for(int i=0;i<6;i++){ vec2 d=r-uBend[i].xy; float l=length(d); float k=uBend[i].w*smoothstep(uBend[i].z,uBend[i].z*.25,l); ln+=d/(l+.02)*k*h*1.1; h*=1.-.55*k; }
  float wd=(.0085+.0085*aB.w)*(1.-t*t*.9)*mix(1.,1.35,tall)*step(.001,h)*uGW; vec2 sf=normalize(vec2(-f.y,f.x)+vec2(.55,0.)*sign(-f.y+.001)); vec3 side=vec3(sf.x,0.,sf.y); vec3 p=base+side*position.x*wd+vec3(ln.x*t*t,h*(t-.22*t*t*length(ln)/max(h,.01)),ln.y*t*t); vP=p; vec3 bn=normalize(vec3(-ln.x,h*1.1,-ln.y)); vN=normalize(mix(vec3(0.,1.,0.),bn+side*position.x*.4,.36)); 
  float hue=clamp(.5+(cl-.5)*1.5+(c2-.5)*.9+(ts-.8)*.5+(aB.w-.5)*.35,0.,1.); vC=mix(uGrassA,uGrassB,hue)*mix(.42,1.22,t); float dry=smoothstep(.55,.75,c3)*.55+step(.90,fract(aB.w*17.))*.5; vC=mix(vC,vec3(.40,.31,.145)*mix(.35,1.05,t),clamp(dry,0.,.75)); vC=mix(vC,vC*1.5+vec3(.035,.04,.022),gb*t); vA=mk.r*mix(.40,1.,t); { Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.7; s.spec=.22; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); float sh=shadeSoft((base+vec3(0.,.10,0.)),um*.055)*cloudAt((base+vec3(0.,.10,0.)).xz); vec3 c=sunlit(s,normalize(uCam-vP),sh)+vC*lamps(vP,vec3(0.,1.,0.),.4)*mix(1.,vA,.5); vC=fog(c,vP); } gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`.replace("uniform float uGH,uGS;","uniform float uGH,uGS,uGW;"),Wx=Bs+`in vec3 position; in vec4 aB; in vec2 aO; out vec3 vC; uniform sampler2D uLeaf; uniform vec3 uLeafA,uLeafB; uniform float uGS,uLS;
void main(){ vec3 vP,vN; float vA; vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aB.xy-.5*uGS; if(hh.x>.5) k0=k0.yx; if(hh.y>.5) k0.x=-k0.x; if(hh.z>.5) k0.y=-k0.y; vec2 r=aO+.5*uGS+k0; float kr=fract(aB.z+hh.w); float d=textureLod(uLeaf,muv(r),0.).r; float keep=step(kr+.02,d); if(keep<.5){ vC=vec3(0.); gl_Position=vec4(0.,0.,-9.,1.); return; } vec4 mk=texture(uMisc,muv(r)); float an=aB.w*39.+kr*17.; float q=fract(aB.w*7.3+hh.x);
  float sc=uLS*(.7+.6*q)*keep; vec3 p=position*sc; p.y=position.y*sc*(.25+.9*q)+position.z*sc*(q-.5)*.5; float c=cos(an),s=sin(an); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); float gy=textureLod(uHgt,muv(r),0.).r; vP=vec3(r.x,gy+.012+.05*mk.g*fract(q*5.),r.y)+p; for(int i=0;i<6;i++){ vec2 dd=r-uBend[i].xy; float l=length(dd); vP.y+=0.*l; }
  vN=normalize(vec3((q-.5)*.8+position.x*.5*c,1.,(kr-.5)*.8+position.x*.5*s)); vC=mix(uLeafA,uLeafB,clamp(fract(aB.w*3.7+hh.y)*1.2-.1,0.,1.))*(.45+.8*q); vC=mix(vC,vec3(.12,.06,.028),step(.72,fract(aB.w*11.))*.8); vA=mk.r; { Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.7; s.spec=.22; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); float sh=shadeSoft(vP,um*.055)*cloudAt(vP.xz); vec3 c=sunlit(s,normalize(uCam-vP),sh)+vC*lamps(vP,vec3(0.,1.,0.),.4)*mix(1.,vA,.5); vC=fog(c,vP); } gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Jd="in vec3 vC; void main(){ oCol=vec4(vC,1.); }",qx=Bs+"in vec3 position; out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Kx=Bs.replace("muv(","muv2(")+`uniform sampler2D uWat; uniform sampler2DArray uG,uGn; uniform vec4 uWater,uFlow; uniform float uFoam; uniform vec4 uFall; uniform vec3 uWaterC,uWaterK; in vec3 vP;
vec3 wn(vec2 p,vec2 f,float t){ vec2 a=texture(uWat,p-f*t).rg*2.-1.; return vec3(a,1.); }
void main(){ vec2 uv=muv2(vP.xz); float bed=texture(uHgt,uv).r; vec4 ms=texture(uMisc,uv); float dep=vP.y-bed; if(dep<=0.) discard; vec2 fl=uFlow.xy; float sp=uFlow.z; float t=uTime*sp; 
  float ph0=fract(t*.5),ph1=fract(t*.5+.5),wb=abs(ph0*2.-1.); vec2 P=vP.xz; vec2 q=P*.23; vec2 n0=texture(uWat,q-fl*ph0*.5+.17).rg*2.-1.,n1=texture(uWat,q-fl*ph1*.5+.63).rg*2.-1.; vec2 nn=mix(n0,n1,wb)*1.0; nn+= (texture(uWat,P*.71-fl*t*.35+uWind.xy*uTime*.03).rg*2.-1.)*.55; nn+=(texture(uWat,P*.09+uTime*.008).rg*2.-1.)*.4; vec3 n=normalize(vec3(nn.x*.16*uFlow.w,1.,nn.y*.16*uFlow.w)); vec3 v=normalize(uCam-vP);
  // refracted bed
  vec3 rv=refract(-v,n,.75); float tr=dep/max(-rv.y,.2); vec2 bp=P+rv.xz*tr; float bh=texture(uHgt,muv2(bp)).r; float d2=max(vP.y-bh,.0); vec4 bc=texture(uG,vec3(bp*.36,8.)); vec3 ba=bc.rgb*bc.rgb*.75; float ca=texture(uWat,bp*.33+n.xz*.6+uTime*.03).a; float ca2=texture(uWat,bp*.33-n.xz*.6-uTime*.021+.4).a; float caus=min(ca,ca2)*3.; float sh=shadowAt(vP,vec3(0.,1.,0.))*cloudAt(P); vec3 li=uSunCol*sh*max(uSunDir.y,0.)*(.55+caus*exp(-d2*1.5))+ambient(vec3(0.,1.,0.))*ms.r;
  vec3 T=exp(-uWaterK*(d2*1.0+d2*tr*.5)); vec3 sc=uWaterC*(uSunCol*sh*max(uSunDir.y,0.)*.55+ambient(vec3(0.,1.,0.))*ms.r*1.2); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-vP; float q2=dot(d,d); float r=uPL[i].w; if(q2<r*r){ float k=q2/(r*r); float at=(1.-k*k); at*=at/(1.+q2*.55); li+=uPC[i]*at; sc+=uWaterC*uPC[i]*at*.5; } }
  vec3 under=ba*li*T+sc*(1.-T); float nv=max(dot(n,v),0.); float F=.02+.98*pow(1.-nv,5.); vec3 R=reflect(-v,n); R.y=abs(R.y); vec3 env=envCol(R,.05); float tre=texture(uNoise,P*.03+n.xz*.8+vec2(.3,.1)).r; env*=mix(.35,1.,smoothstep(.35,.6,tre+ms.r*.35-.1)); vec3 h=normalize(uSunDir+v); float nh=max(dot(n,h),0.); vec3 spec=uSunCol*sh*(pow(nh,420.)*14.+pow(nh,60.)*.35)*F*6.; 
  for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-vP; float q2=dot(d,d); float r=uPL[i].w; if(q2<r*r){ vec3 hh=normalize(normalize(d)+v); spec+=uPC[i]*pow(max(dot(n,hh),0.),180.)*.9/(1.+q2*.12); } }
  // foam: along the banks, in the current and around stones
  vec2 fp=vec2(dot(P,fl),dot(P,vec2(-fl.y,fl.x))); vec2 fq=fp*vec2(.42,1.05)+n.xz*.7; float fo=mix(texture(uWat,fq-vec2(ph0*1.1,0.)).b,texture(uWat,fq-vec2(ph1*1.1,0.)+.37).b,wb); fo*=.55+.9*texture(uNoise,P*.35-fl*t*.2).b; float edge=smoothstep(.20,.0,dep+.035*sin(uTime*1.3+P.x*2.1+P.y*1.7))*uFoam; float rap=uWater.z*smoothstep(.55,.85,texture(uNoise,P*.06-fl*uTime*.01).g); float lace=texture(uNoise,P*1.9+n.xz*1.2-fl*t*.5).b*.6+texture(uNoise,P*4.6-n.xz*1.6-fl*t*.8).g*.4; float fz=clamp(edge*1.1+rap,0.,1.); float foam=smoothstep(.62-.42*edge-.20*rap,1.22-.40*edge-.15*rap,fo+.10)*fz*(.35+.95*smoothstep(.30,.66,lace))+smoothstep(.35,.9,fo)*fz*.10; vec3 fc=vec3(.72)*(uSunCol*sh*max(uSunDir.y,0.)*.6+ambient(vec3(0.,1.,0.))*ms.r);
  if(uFall.w>0.){ vec2 fd=vec2(max(abs(P.x-uFall.x)-uFall.z,0.),P.y-uFall.y); float fr=length(fd); float ch=texture(uNoise,P*.55-vec2(0.,uTime*.23)).b*.6+texture(uNoise,P*1.4+vec2(uTime*.11,-uTime*.31)).g*.5; float ff=smoothstep(.58,1.18,ch+.80*exp(-fr*1.05)+.10*(lace-.5)); foam=max(foam,ff*smoothstep(4.6,.2,fr)*(.75+.7*smoothstep(.3,.65,lace))); foam=max(foam,exp(-fr*fr*2.2)*1.25); }
  vec3 c=under*(1.-F)+env*F+spec; c=mix(c,fc,foam*.62); float a=smoothstep(0.,.06,dep); oCol=vec4(fog(c,vP),a); }`,Xx="in vec3 position; in vec3 normal; in vec2 uv; out vec3 vP; out vec3 vN; out vec2 vU; void main(){ vP=position; vN=normal; vU=uv; float k=sin(uv.y*3.1-uTime*3.+uv.x*2.); vP+=normal*k*.02; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Yx=`uniform sampler2D uWat; uniform vec3 uWaterC; uniform float uFW; uniform vec4 uWater; float uvEdge(float x){ float n=texture(uNoise,vec2(x*.7,uTime*.03)).g; return smoothstep(.0,.28,x+n*.18-.05)*smoothstep(.0,.28,uFW-x+n*.18-.05); } in vec3 vP; in vec3 vN; in vec2 vU;
void main(){ vec3 N=normalize(vN); float st=1.-smoothstep(.35,.85,N.y); float sp=mix(.35,1.,st); float t=uTime; vec2 q=vec2(vU.x*.55,vU.y*.10); // uv in metres: x across, y down the flow
  float a=texture(uWat,q*vec2(1.,1.)+vec2(.0,-t*.17)).b, b=texture(uWat,q*vec2(2.3,1.6)+vec2(.37,-t*.29)).b, c2=texture(uNoise,vec2(vU.x*.9,vU.y*.05-t*.11)).g, d=texture(uNoise,vec2(vU.x*2.6+.4,vU.y*.09-t*.21)).b; float str=c2*.55+d*.45; float fine=texture(uNoise,vec2(vU.x*1.3+.2,vU.y*.021-t*.055)).r; float white=smoothstep(.26,.74,str*.8+fine*.24+.22*(a-.4)+.14*(b-.4)+st*.14-.04)*(.72+.28*b); float e=min(vU.x,1.)*0.; 
  float ed=uvEdge(vU.x); float al=clamp(mix(.62,.94,white),0.,1.)*ed; { float bn=texture(uNoise,vec2(vP.x*.55,uTime*.21)).g*.55+texture(uNoise,vec2(vP.x*1.7,uTime*.37)).b*.35; al*=smoothstep(.02,.16+.75*bn,vP.y-uWater.x); white=max(white,smoothstep(.95,.1,vP.y-uWater.x)); } vec3 n=normalize(N+vec3((a-.5)*.7,(b-.4)*.5,(c2-.5)*.4)); vec3 v=normalize(uCam-vP); float sh=shadowAt(vP,N)*cloudAt(vP.xz); vec3 amb=ambient(vec3(0.,1.,0.)); vec3 li=uSunCol*sh*(.35+.65*max(dot(n,uSunDir),0.))*.8+amb*1.05; vec3 body=uWaterC*2.2*(uSunCol*sh*.35+amb)+pow(1.-max(dot(n,v),0.),4.)*envCol(reflect(-v,n),.1)*.6; vec3 h=normalize(uSunDir+v); vec3 col=mix(body,vec3(.80,.86,.88)*li*.62,white)+uSunCol*sh*pow(max(dot(n,h),0.),90.)*.5; oCol=vec4(fog(col,vP),al); }`,jr=`in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; in vec4 aM; 
#ifdef INST
in mat4 aX; in vec4 aT;
#endif
uniform float uWin; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out vec3 vM; out float vE; out float vD; out float vH;
void main(){ vec3 p=position,n=normal; vH=p.y; vE=0.; vD=0.;
#ifdef INST
  p=(aX*vec4(p,1.)).xyz; n=mat3(aX)*n; vE=aT.w; vC=vec4(color.rgb*aT.rgb,color.a);
#else
  vC=color;
#endif
  if(aM.w==199.) vD=1.; else if(aM.w>0.&&aM.w<200.){ vec3 w=windAt(p); float k=aM.w/100.; p.xz+=w.xz*k*.42; p.z+=k*(.05*sin(uTime*2.3+p.x*3.1+p.y*2.)+.02*sin(uTime*5.1+p.x*7.)); p.y+=k*length(w.xz)*.05; }
  vP=p; vN=n; vU=uv; vM=aM.xyz; vE+=aM.w==200.?uWin:aM.w>200.?(aM.w-199.)/55.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Ll=`uniform sampler2DArray uB,uBn; uniform sampler2D uSign,uMisc; uniform float uGlow; uniform vec4 uMap; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in vec3 vM; in float vE; in float vH; in float vD;
uniform vec4 uRf[2]; uniform vec2 uRk[2]; uniform float uWin; uniform vec3 uDay;
void main(){ float lift=0.;
  #ifndef INST
  for(int i=0;i<2;i++) if(uRk[i].y>0.&&vP.x>uRf[i].x&&vP.z>uRf[i].y&&vP.x<uRf[i].z&&vP.z<uRf[i].w){ lift=uRk[i].y; if(vP.y>uRk[i].x&&ign(gl_FragCoord.xy)<lift*1.01) discard; } // the whole roof comes off the house he walks behind
  #endif
  if(lift<.5) seeThrough(vP,1.02); vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.); vec3 a=vec3(1.); vec3 n=N; float r=vM.y/255.,ao=1.; float L=vM.x; if(L<31.5){ float pl=step(abs(L-2.),.4)*3.; vec4 c=texture(uB,vec3(vU,L),pl),q=texture(uBn,vec3(vU,L),pl); a=c.rgb*c.rgb; if(pl>0.) a*=.90+.20*texture(uNoise,vU*2.7).b; n=nmap(N,vP,vU,(q.rg*2.-1.)*.95); r=clamp(q.b*vM.y/128.,.12,1.); ao=q.a; } else if(L<33.5){ vec4 c=texture(uSign,vU); a=c.rgb*c.rgb; } else { vec2 nq=abs(N.y)>.45?vP.xz:abs(N.x)>.6?vP.zy:vP.xy; a*=1.+(texture(uNoise,nq*.55).b-.5)*.36+(texture(uNoise,nq*1.9+.37).g-.5)*.26; } a*=vC.rgb*2.; if(L>=33.5||L<31.5) a*=mix(1.,.86+.28*texture(uNoise,vec2(vP.x+vP.z,vP.y)*.13).g,1.);
  #ifndef INST
  float g=smoothstep(.55,.0,vP.y+(texture(uNoise,vP.xz*.6).g-.5)*.5); if(vM.x<31.5&&N.y<.6) a*=mix(vec3(1.),vec3(.62,.60,.52),g*.8); // rising damp and dirt
  #endif
  float wet=uWet*smoothstep(.2,.9,N.y); r=mix(r,.25,wet*.7); a*=1.-.35*wet;
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=max(r,.08); s.metal=vM.z/255.; s.ao=ao*vC.a; s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); c+=a*(uHor*.55+uSky*.35+uSunCol*.05+vec3(1.,.56,.26)*uWin*1.9)*lift*ao*vC.a; if(vE>0.){ float fl=.86+.14*sin(uTime*9.+vP.x*3.+vP.z*2.)*sin(uTime*5.3+vP.z*4.); c+=a*vec3(1.,.60,.26)*vE*fl*uGlow; } c+=a*uDay*vD; oCol=vec4(fog(c,vP),gMark); }`,Pl=class{constructor(t){this.e=t,this.scene=new Pi,this.shs=[0,1,2].map(()=>{let e=new un;return e.matrixWorldAutoUpdate=!1,e.userData.n=0,e}),this.groups=[],this.mats={},this.flora=t.flora}hAt(t,e){let i=this.map;if(!i)return 0;let n=(t+i.margin*In)/.4-.25,r=(e+i.margin*In)/.4-.25,a=Math.max(0,Math.min(this.nx-2,Math.floor(n))),l=Math.max(0,Math.min(this.ny-2,Math.floor(r))),c=Math.min(1,Math.max(0,n-a)),o=Math.min(1,Math.max(0,r-l)),h=this.wf,u=this.nx,f=l*u+a;return(h[f]*(1-c)+h[f+1]*c)*(1-o)+(h[f+u]*(1-c)+h[f+u+1]*c)*o}build(t){this.dispose(),this.pk=t;let e=this.map=t.meta.map,i=this.e;this.room=e.id.startsWith("r_")?new Pt(1.5,1.5,(e.w-1)*In+.1,(e.h-1)*In+.1):null,Nt.uSeason.value.w=e.id==="spring"?1:0,Nt.uShZ.value={castle:33.2*In,fortress:14*In}[e.id]||-1e9,At.uShP.value.w=Nt.uShZ.value,this.rfI=null;for(let F of Nt.uRk.value)F.set(0,0);let[n,r]=e.grid,[a,l]=e.fine;this.nx=n,this.ny=r;let c=t.arr(t.meta.hgt),[o,h]=e.hr,u=this.hf=new Float32Array(n*r);for(let F=0;F<u.length;F++)u[F]=o+c[F]/65535*(h-o);let f=t.arr(t.meta.wlk),[p,A]=e.wr,g=this.wf=new Float32Array(n*r);for(let F=0;F<g.length;F++)g[F]=p+f[F]/65535*(A-p);let d=-e.margin*In;Nt.uMap.value.set(d,d,1/(a*.2),1/(l*.2));let m=new Uint16Array(n*r);for(let F=0;F<m.length;F++)m[F]=Ea.toHalfFloat(u[F]);let x=(F,b,N,V,Q)=>{let U=new yn(F,b,N,V,Q);return U.minFilter=U.magFilter=be,U.wrapS=U.wrapT=Bi,U.needsUpdate=!0,this.tex.push(U),U};this.tex=[],Nt.uHgt.value=x(m,n,r,Oi,qe),Nt.uMisc.value=x(t.arr(t.meta.misc),n,r,De,Ht),Nt.uW0.value=x(t.arr(t.meta.w0),a,l,De,Ht),Nt.uW1.value=x(t.arr(t.meta.w1),a,l,De,Ht);let y=[.3,.34,.42,.36,.34,.42,.32,.3,.36,.3,.32,.28],v=e.layers.map(F=>F);for(;v.length<8;)v.push(0);Nt.uLay.value=new Int32Array(v),Nt.uLayS.value=new Float32Array(v.map(F=>y[F]));let E=new Float32Array(n*r*3),C=new Int8Array(n*r*4);for(let F=0,b=0;F<r;F++)for(let N=0;N<n;N++,b++){E[b*3]=d+(N*2+.5)*.2,E[b*3+1]=u[b],E[b*3+2]=d+(F*2+.5)*.2;let V=u[F*n+Math.max(0,N-1)]-u[F*n+Math.min(n-1,N+1)],Q=u[Math.max(0,F-1)*n+N]-u[Math.min(r-1,F+1)*n+N],U=127/Math.hypot(V,.8,Q);C[b*4]=V*U,C[b*4+1]=.8*U,C[b*4+2]=Q*U}let _=new Le(E,3),S=new Le(C,4,!0),D=this.m("terr",()=>Oe({v:Fx,f:Lx,u:Nt,defs:"#define TQ "+i.Q.tq+`
#define GK 1.
`,shq:i.Q.shq})),T=this.m("terrD",()=>Ki({v:"in vec3 position; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }"})),R=48;this.tg=[],this.tm=D,this.tc=this.m("terrC",()=>Oe({v:Nx,f:Ux,vlit:!0,u:Object.assign({},Nt,Dl),shq:i.Q.shq})),this.gc||(this.gc=new Fl(i,Px)),this.gc.clear();for(let F=0;F<r-1;F+=R)for(let b=0;b<n-1;b+=R){let N=[],V=1e9,Q=-1e9,U=Math.min(r-1,F+R),k=Math.min(n-1,b+R);for(let ut=F;ut<U;ut++)for(let q=b;q<k;q++){let at=ut*n+q;N.push(at,at+n,at+1,at+1,at+n,at+n+1),V=Math.min(V,u[at]),Q=Math.max(Q,u[at])}let W=new Ke;W.setAttribute("position",_),W.setAttribute("normal",S),W.setIndex(N);let K=new ka(E[(F*n+b)*3],V,E[(F*n+b)*3+2]),lt=new ka(E[(U*n+k)*3],Q,E[(U*n+k)*3+2]);W.boundingSphere=new _n(K,lt).getBoundingSphere(new fn),this.tg.push(this.add(W,D,T,1))}for(let F of t.meta.static||[])this.add(t.geo(F),this.m("arch",()=>Oe({v:jr,f:Ll,u:Nt,shq:i.Q.shq,side:me})),this.m("archD",()=>Ki({v:jr,u:Nt,side:me})),-3,!1);if(this.hi=t.meta.hi?this.add(t.geo("hi"),this.m("archHi",()=>Oe({v:jr,f:Ll,u:Nt,shq:i.Q.shq,side:qi})),null,0,!1):null,this.hi&&(this.hi.visible=!1),t.meta.lit&&this.add(t.geo("lit"),this.mats.arch,null,0,!1),t.meta.sh){let F=t.geo("sh"),b=new pe(F,this.mats.archD);b.matrixAutoUpdate=!1;let N=new Ni;this.scene.add(N),this.groups.push({a:N,d:b,g:null})}this.buildFlora(t),Nt.uLeaf.value=t.meta.leaf?x(t.arr(t.meta.leaf),n,r,Oi,Ht):null,this.buildGrass(),this.buildLitter(t),this.buildWater(t),this.buildFall(t),this.shs.forEach(F=>{F.userData.n=0}),this.shNew=!0;let L=F=>{let b=F.d.geometry,N=(b.index?b.index.count:0)/3,V=b.getAttribute("aI0");return V?N*Math.min(V.count,14):N*.5};for(let F of this.groups.filter(b=>b.d).sort((b,N)=>L(N)-L(b))){let b=this.shs.reduce((N,V)=>N.userData.n<=V.userData.n?N:V);b.add(F.d),b.userData.n+=L(F)}}ground(t){if(this.gOn!==t){this.gOn=t;for(let e of this.tg)e.material=t?this.tc:this.tm}}m(t,e){return this.mats[t]||(this.mats[t]=e())}add(t,e,i,n=0,r=!0){let a=new pe(t,e);a.renderOrder=n,a.matrixAutoUpdate=!1,this.scene.add(a);let l=null;return i&&(l=new pe(t,i),l.matrixAutoUpdate=!1),this.groups.push({a,d:l,g:r?t:null}),a}buildFlora(t){this.sp=[];let e=this.flora,i=r=>{if(r.userData.srt)return r;r.userData.srt=1;let a=r.index,l=r.attributes.position;if(!a)return r;let c=a.count/3,o=new Float32Array(c),h=Array.from({length:c},(f,p)=>p);for(let f=0;f<c;f++){let p=0,A=0,g=0;for(let d=0;d<3;d++){let m=a.getX(f*3+d);A+=l.getX(m),p+=l.getY(m),g+=l.getZ(m)}o[f]=p+.6*Math.hypot(A,g)}h.sort((f,p)=>o[p]-o[f]);let u=new a.array.constructor(a.count);return h.forEach((f,p)=>{for(let A=0;A<3;A++)u[p*3+A]=a.array[f*3+A]}),r.setIndex(new Le(u,1)),r},n={cedar:[[.92,.98,.92],[1.12,1.06,.8],.55],pine:[[.86,.98,.86],[1.12,1.08,.86],.45],momiji:[[1,1,1],[1.12,1.15,1],1],oak:[[.95,1,.9],[1.2,1.02,.85],.9],green:[[.9,1,.85],[1.15,1.1,.8],.8],sakura:[[1,.97,.98],[1.02,1,1],.7],bamboo:[[.95,1.02,.8],[1.15,1.08,.85],.9],shrub:[[.8,.9,.75],[1.15,1.05,.8],.6],azalea:[[.8,.95,.75],[1,1,.8],.5],fern:[[.7,.82,.55],[1.1,.95,.6],.8],susuki:[[1,.95,.85],[1.1,1.02,.9],.8],lily:[[1,1,1],[1.05,1,1],.6]};for(let r in t.meta.inst){let[a,l]=t.meta.inst[r],c=(x=>{let y=Array.from({length:l},(E,C)=>C).sort((E,C)=>x[C*8+2]-x[E*8+2]),v=new Float32Array(l*8);return y.forEach((E,C)=>v.set(x.subarray(E*8,E*8+8),C*8)),v})(t.arr(a)),o=r.replace(/\d+$/,""),h=[],u=this.e.q<2&&(this.e.q?/^(fern|lily|susuki)/:/^(fern|lily|susuki|rs)/).test(r),f=(x,y,v,E)=>{let C=new _i;for(let R in x.attributes)C.setAttribute(R,x.attributes[R]);C.setIndex(x.index);let _=new $e(new Float32Array(l*4),4),S=new $e(new Float32Array(l*4),4),D=new $e(new Float32Array(l),1);D.setUsage(ti),C.setAttribute("aF",D),_.setUsage(ti),S.setUsage(ti),C.setAttribute("aI0",_),C.setAttribute("aI1",S),C.instanceCount=0;let T=this.add(C,y,u?null:v);T.frustumCulled=!1,this.groups[this.groups.length-1].d&&(this.groups[this.groups.length-1].d.frustumCulled=!1),h.push({ig:C,b0:_,b1:S,b2:D})};if(/^(rk|rs|bo|rf|cl)/.test(r)){let x=e.geo(r);if(!x)continue;f(x,this.m("rock",()=>Oe({v:Yd,f:Hx,u:Nt,shq:this.e.Q.shq})),this.m("rockD",()=>Ki({v:Yd,u:Nt}))),this.sp.push({src:c,n:l,parts:h,r:x.userData.r,h:x.userData.h});continue}let p=e.geo(r+"_w"),A=e.geo(r+"_l"),g=A&&i(A),d=(g||p).userData.h,m=n[o]||[[1,1,1],[1,1,1],.5];p&&f(p,this.m("wood"+r,()=>Oe({v:Kd,f:zx,shq:this.e.Q.shq,u:Object.assign({uTree:{value:d},uBark:{value:p.userData.layer}},Nt)})),this.m("woodD"+r,()=>Ki({v:Xd(Kd),u:{uTree:{value:d},uShZ:Nt.uShZ}}))),g&&f(g,this.m("leaf"+r,()=>Oe({v:qd,f:Gx,vlit:!0,shq:this.e.Q.shq,side:me,a2c:!0,u:Object.assign({uTree:{value:d},uTintA:{value:new ka(...m[0])},uTintB:{value:new ka(...m[1])},uTrans:{value:m[2]},uSpr:{value:/^(shrub|azalea)/.test(r)?1:0}},Nt)})),this.m("leafD"+r,()=>Ki({v:Ox+Xd(qd),f:Qx,side:me,u:{uTree:{value:d},uFol:Nt.uFol,uShZ:Nt.uShZ}}))),this.sp.push({src:c,n:l,parts:h,r:(g||p).userData.r,h:d,tree:d>2||o==="bamboo",fd:new Float32Array(l),ix:new Int32Array(l),k:0,on:0})}this.lastC=null}cull(t,e,i){let n=this.cq;if(i||!this.lastC)n=this.cq=null;else if(n==null){if(this.lastC.distanceToSquared(e)<.25)return;n=this.cq=0}let r=4,a=this.sp,l=n==null?0:Math.floor(a.length*n/(r-1)),c=n==null?a.length:n<r-1?Math.floor(a.length*(n+1)/(r-1)):0;n||(this.lastC=(this.lastC||new ka).copy(e)),n!=null&&(this.cq=n+1<r?n+1:null);let o=this.cs=this.cs||new fn,h=At.uSunDir.value,u=this.lane,f=u?u[2]-u[0]:0,p=u?u[3]-u[1]:0,A=f*f+p*p+1e-6;for(let g=n===r-1?a.length:l;g<c;g++){let d=a[g],m=0,x=d.src;for(let y=0;y<d.n;y++){let v=y*8,E=x[v+4];if(u&&!d.tree&&d.h*E>.45){let S=Math.min(1,Math.max(0,((x[v]-u[0])*f+(x[v+2]-u[1])*p)/A));if(Math.hypot(x[v]-u[0]-f*S,x[v+2]-u[1]-p*S)<.35+.15*S+d.r*E*.8+(d.h*E>1?.55*Math.min(1,S*3):0))continue}let C=d.h*E*.5;o.center.set(x[v],x[v+1]+C,x[v+2]),o.radius=Math.hypot(C,d.r*E)+1.2;let _=t.intersectsSphere(o);if(!_){let S=Math.min(14,d.h*E/Math.max(.25,h.y));o.center.set(x[v]-h.x*S*.5,x[v+1]+C-h.y*S*.5,x[v+2]-h.z*S*.5),o.radius=S*.5+d.r*E,_=d.h>1.2&&t.intersectsSphere(o)}if(_){for(let S of d.parts){let D=S.b0.array,T=S.b1.array,R=m*4;D[R]=x[v],D[R+1]=x[v+1],D[R+2]=x[v+2],D[R+3]=x[v+3],T[R]=E,T[R+1]=x[v+5],T[R+2]=x[v+6],T[R+3]=x[v+7],d.fd&&(S.b2.array[m]=d.fd[y])}d.ix&&(d.ix[m]=y),m++}}d.k=m;for(let y of d.parts)y.ig.instanceCount=m,y.b0.clearUpdateRanges(),y.b1.clearUpdateRanges(),y.b0.addUpdateRange(0,m*4),y.b1.addUpdateRange(0,m*4),y.b0.needsUpdate=y.b1.needsUpdate=!0,d.fd&&(y.b2.needsUpdate=!0)}if(!(n!=null&&n<r-1))for(let g of[this.gr,this.lt]){if(!g)continue;let d=g.S,m=0,x=Math.round(e.x/d),y=Math.round(e.z/d),v=g.nx,E=g.nz;for(let C=-E;C<=E;C++)for(let _=-v;_<=v;_++){let S=(x+_)*d,D=(y+C)*d;if(o.center.set(S+d/2,this.hAt(S+d/2,D+d/2),D+d/2),o.radius=d+.3,!!t.intersectsSphere(o)&&(g===this.gr?this.hasGrass(S,D,d):this.hasLeaf(S,D,d))&&(g.o.array[m*2]=S,g.o.array[m*2+1]=D,m++,m>=g.max))break}g.ig.instanceCount=m,g.o.needsUpdate=!0}}lift(t,e,i,n,r,a,l){let c=this.pk&&this.pk.meta.roofs;if(!c)return;let o=Nt.uRf.value,h=Nt.uRk.value,u=-1;if(t)for(let f=0;f<c.length&&u<0;f++){let p=c[f],A=p[4]+1.9;for(let[g,d,m,x,y,v]of[[p[0]+.5,p[1]+.5,p[2]-.5,p[3]-.5,p[4]+1.25,A],[p[0]+1.1,p[1]+1.1,p[2]-1.1,p[3]-1.1,0,p[4]+1.4]]){let E=0,C=1,_=(S,D,T,R)=>{if(Math.abs(D)<1e-6){(S<T||S>R)&&(E=2);return}let L=(T-S)/D,F=(R-S)/D;E=Math.max(E,Math.min(L,F)),C=Math.min(C,Math.max(L,F))};if(_(e,r.x-e,g,m),_(i,r.y-i,y,v),_(n,r.z-n,d,x),E<=C){u=f;break}}}u<0?this.rfT=Math.max(0,(this.rfT||0)-a):this.rfT=.35;for(let f=0;f<2;f++){let p=this.rfI&&this.rfI[f],A=p!=null&&p>=0&&(p===u||u<0&&this.rfT>0&&p===this.rfH)?1:0,g=h[f].y+(A?1:-1)*a*4.5;g=l?A:Math.min(1,Math.max(0,g)),h[f].y=g}if(this.rfI=this.rfI||[-1,-1],u>=0&&(this.rfH=u,!this.rfI.includes(u))){let f=h[0].y<=h[1].y?0:1,p=c[u];this.rfI[f]=u,o[f].set(p[0],p[1],p[2],p[3]),h[f].set(p[4],l?1:0)}}fade(t,e,i,n){for(let r of this.sp){if(!r.tree)continue;let a=0,l=r.src;for(let c=0;c<r.k;c++){let o=r.ix[c],h=o*8,u=l[h+4],f=r.h*u,p=r.r*u,A=l[h],g=l[h+1],d=l[h+2],m=0;for(let v=0;v<t.length;v+=4){let E=t[v],C=t[v+1],_=t[v+2],S=e.y-C,D=Math.max(.02,(g+f*.16-C)/S),T=Math.min(1,(g+f-C)/S);if(T<=D)continue;let R=E+(e.x-E)*D,L=_+(e.z-_)*D,F=(e.x-E)*(T-D),b=(e.z-_)*(T-D),N=Math.min(1,Math.max(0,((A-R)*F+(d-L)*b)/(F*F+b*b+1e-6))),V=Math.hypot(A-R-F*N,d-L-b*N),Q=p*.98+.75+(r.fd[o]>.5?.55:0);if(V<Q&&t[v+3]>.3){m=1;break}}let x=r.fd[o];if(x===m)continue;let y=n?m:x+(m-x)*(1-Math.exp(-i*(m>x?8:3.2)));Math.abs(y-m)<.004&&(y=m),r.fd[o]=y;for(let v of r.parts)v.b2.array[c]=y;a=1}if(a)for(let c of r.parts)c.b2.clearUpdateRanges(),c.b2.addUpdateRange(0,r.k),c.b2.needsUpdate=!0}}hasGrass(t,e,i){let n=this.pk.arr(this.pk.meta.misc),r=this.map,a=l=>Math.round((l+r.margin*In)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),h=a(e+l);if(o>=0&&h>=0&&o<this.nx&&h<this.ny&&n[(h*this.nx+o)*4+1]>12)return!0}return!1}hasLeaf(t,e,i){let n=this.leaf,r=this.map,a=l=>Math.round((l+r.margin*In)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),h=a(e+l);if(o>=0&&h>=0&&o<this.nx&&h<this.ny&&n[h*this.nx+o]>6)return!0}return!1}buildGrass(){let t=this.e.Q;if(!t.grass){this.gr=null;return}let e=2.4,i=9,n=Math.round(t.grass*e*e/i),r=2,a=[],l=[],c=[],o=[],h=7,u=()=>(h=h*16807%2147483647)/2147483647,f=0,p=[];for(let x=0;x<n;x++){let y=null,v=-1;for(let E=0;E<6;E++){let C=u()*e,_=u()*e,S=9;for(let D of p){let T=Math.min(Math.abs(C-D[0]),e-Math.abs(C-D[0])),R=Math.min(Math.abs(_-D[1]),e-Math.abs(_-D[1]));S=Math.min(S,T*T+R*R)}S>v&&(v=S,y=[C,_])}p.push(y)}for(let x of p){let y=u(),v=.55+.55*u();for(let E=0;E<i;E++){let C=u()*6.283,_=Math.sqrt(u())*.115,S=Math.cos(C)*_,D=Math.sin(C)*_,T=u(),R=u(),L=(b,N)=>{a.push(b,N,0),l.push(S,D,T,R),c.push(x[0],x[1],y,v)};for(let b=0;b<r;b++){let N=b/r;L(-1,N),L(1,N)}L(0,1);for(let b=0;b<r-1;b++){let N=f+b*2;o.push(N,N+1,N+2,N+1,N+3,N+2)}let F=f+(r-1)*2;o.push(F,F+1,F+2),f+=r*2+1}}let A=new _i;A.setAttribute("position",new Fe(a,3)),A.setAttribute("aB",new Fe(l,4)),A.setAttribute("aK",new Fe(c,4)),A.setIndex(o);let g=420,d=new $e(new Float32Array(g*2),2);d.setUsage(ti),A.setAttribute("aO",d),A.instanceCount=0;let m=this.add(A,this.m("grass",()=>Oe({v:Vx,f:Jd,vlit:!0,side:me,shq:0,u:Object.assign({uGH:{value:.27},uGS:{value:e},uGW:{value:Math.min(1.9,Math.sqrt(170/t.grass))}},Nt)})),null);m.frustumCulled=!1,this.gr={ig:A,o:d,S:e,nx:9,nz:9,max:g}}buildLitter(t){if(this.lt=null,!t.meta.leaf||!(this.leaf=t.arr(t.meta.leaf)).some(g=>g>8))return;let i=2.4,n=Math.round([34,60,95,120][this.e.q??2]*i*i),r=11,a=()=>(r=r*16807%2147483647)/2147483647,l=[],c=[],o=[],h=[[0,0,-1],[-.52,.16,-.1],[.52,.16,-.1],[0,.02,1]];for(let g=0;g<n;g++){let d=[a()*i,a()*i,a(),a()];for(let x of h)l.push(...x),c.push(...d);let m=g*4;o.push(m,m+1,m+3,m,m+3,m+2)}let u=new _i;u.setAttribute("position",new Fe(l,3)),u.setAttribute("aB",new Fe(c,4)),u.setIndex(o);let f=420,p=new $e(new Float32Array(f*2),2);p.setUsage(ti),u.setAttribute("aO",p),u.instanceCount=0;let A=this.add(u,this.m("litter",()=>Oe({v:Wx,f:Jd,vlit:!0,side:me,shq:0,u:Object.assign({uGS:{value:i},uLS:this.uLS=this.uLS||{value:.042}},Nt)})),null);A.frustumCulled=!1,this.lt={ig:u,o:p,S:i,nx:9,nz:9,max:f}}buildWater(t){let e=t.arr(t.meta.misc),i=this.nx,n=this.ny,r=Nt.uWater.value.x,a=-this.map.margin*In,l=[],c=[],o=new Int32Array(i*n).fill(-1),h=(p,A)=>{let g=A*i+p;return o[g]<0&&(o[g]=l.length/3,l.push(a+(p*2+.5)*.2,r,a+(A*2+.5)*.2)),o[g]},u=2;for(let p=0;p+u<n;p+=u)for(let A=0;A+u<i;A+=u){let g=0;for(let v=0;v<=u;v++)for(let E=0;E<=u;E++)e[((p+v)*i+A+E)*4+3]>6&&this.hf[(p+v)*i+A+E]<r+.05&&(g=1);if(!g)continue;let d=h(A,p),m=h(A+u,p),x=h(A,p+u),y=h(A+u,p+u);c.push(d,x,m,m,x,y)}if(this.water=null,this.uFoam=this.uFoam||{value:.35},!c.length)return;let f=new Ke;f.setAttribute("position",new Fe(l,3)),f.setIndex(c),f.computeBoundingSphere(),this.uFlow=this.uFlow||{value:new Pt(0,1,.35,1)},this.water=this.add(f,this.m("water",()=>Oe({v:qx,f:Kx,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,u:Object.assign({uFlow:this.uFlow,uFoam:this.uFoam},Nt)})),null,2)}buildFall(t){this.fall=null,Nt.uFall.value.w=0;let e=t.meta.fall;if(!e)return;let[i,n,r,a]=e,l=(r-i)/2,c=[],o=[],h=[],u=[],f=14,p=[];for(let y=n-7;y<n-1;y+=.6)p.push(y);for(let y=n-1;y<=a+.35;y+=.1)p.push(y);let A=p.length,g=0,d=Nt.uWater.value.x,m=p.map(y=>{let v=0;for(let E=-2;E<=2;E++)v=Math.max(v===0?-9:v,this.hAt((i+r)/2+.35*Math.sin(y*.9)+E*l*.3,y));return v});for(let y=0;y<4;y++)for(let v=1;v<A-1;v++)m[v]=Math.max(m[v],(m[v-1]+m[v+1])/2);for(let y=0;y<A;y++){let v=p[y];y&&(g+=Math.hypot(v-p[y-1],m[y]-m[y-1]));let E=m[Math.max(0,y-1)],C=m[Math.min(A-1,y+1)],_=p[Math.min(A-1,y+1)]-p[Math.max(0,y-1)],S=Math.hypot(E-C,_),D=_/S,T=(E-C)/S,R=l*(.8+.16*Math.min(1,Math.max(0,(v-n)/(a-n))));for(let L=0;L<=f;L++){let F=L/f*2-1;c.push((i+r)/2+.35*Math.sin(v*.9)+F*R,Math.max(m[y]+.13*(1-F*F*.7),d+0),v+T*.05),o.push(F*.25,D,T),h.push((F+1)*l*.9,g)}}for(let y=0;y<A-1;y++)for(let v=0;v<f;v++){let E=y*(f+1)+v;u.push(E,E+f+1,E+1,E+1,E+f+1,E+f+2)}let x=new Ke;x.setAttribute("position",new Fe(c,3)),x.setAttribute("normal",new Fe(o,3)),x.setAttribute("uv",new Fe(h,2)),x.setIndex(u),x.computeBoundingSphere(),this.add(x,this.m("fall",()=>Oe({v:Xx,f:Yx,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,side:me,u:Object.assign({uFW:{value:l*1.8}},Nt)})),null,3),this.fall={x:(i+r)/2+.1,z:a+.05,w:l*.9,y:d,z0:n},Nt.uFall.value.set(this.fall.x,this.fall.z,this.fall.w,1)}dispose(){this.gOn=null;for(let t of this.groups)if(this.scene.remove(t.a),t.d&&t.d.removeFromParent(),t.g){let e=t.g;e.isInstancedBufferGeometry&&(e.deleteAttribute("aI0"),e.deleteAttribute("aI1"),e.deleteAttribute("aF"))}this.groups=[];for(let t of this.tex||[])t.dispose();this.tex=[];for(let t in this.mats)this.mats[t].dispose();this.mats={},this.sp=[],this.gr=null}};var Tn=X,$d=[{name:"Low",px:960*540,msaa:0,sm:1024,shq:0,tq:0,gpx:56,grass:40,bloom:4,rays:0,ao:0,parts:.5},{name:"Medium",px:1280*720,taa:1,msaa:4,sm:2048,shq:1,tq:0,gpx:88,grass:90,bloom:5,rays:10,ao:0,parts:.8},{name:"High",px:1920*1080,taa:1,up:.77,msaa:4,sm:2048,shq:1,tq:1,gpx:128,grass:170,bloom:6,rays:14,ao:1,parts:1},{name:"Ultra",px:"ontouchstart"in window?2560*1440:3840*2160,taa:1,up:"ontouchstart"in window?.77:0,msaa:4,sm:4096,shq:1,tq:1,gpx:152,grass:240,bloom:6,rays:24,ao:1,parts:1}],Jx="precision highp float; in vec3 position; out vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ns=(s,t,e={})=>new Cn(Object.assign({glslVersion:$n,vertexShader:Jx,fragmentShader:`precision highp float; precision highp sampler2D; precision highp sampler2DShadow; in vec2 vU; out vec4 oCol;
`+s,uniforms:t,depthTest:!1,depthWrite:!1},e)),Zx=.7,jx=.88,Nl=window.TT=window.TT||{},Ul=class{constructor(t,e,i="assets3d/"){this.base=i,this.q=e,this.Q=$d[e];let n=this.r=new bl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});n.autoClear=!1,n.outputColorSpace=Vn,n.info.autoReset=!1,n.shadowMap.enabled=!1,n.debug.checkShaderErrors=!!window.KG_DEV;let r=this.gl=n.getContext();this.att=[r.COLOR_ATTACHMENT0],this.att2=[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT],this.cam=new Ti(28,16/9,2,140),this.focus=new Tn,this.ndcTmp=new Tn,this.fr=new Wn,this.scam=new Fr(-20,20,20,-20,1,90),this.scamN=this.scam.clone(),this.shF={f:new Tn(1e9,0,0),d:0,p:0,i:0},this.tri=new pe(new Ke().setAttribute("position",new Le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null),this.tri.frustumCulled=!1,this.fscene=new un,this.fscene.add(this.tri),this.fcam=new qn,this.scale=1,this.pp={bloom:.55,bloomThr:1.1,expo:1,sat:1,contrast:1,tint:new Tn(1,1,1),shadowTint:new Tn(0,0,0),vig:.35,grain:.5,rays:1,dof:0,dofFocus:25,hurt:0,sneak:0,pause:0,fade:0,sharpen:.35,white:0},this.uNight={value:0},this.uKeep={value:new Pt},this.uZen={value:new zt},this.uHz={value:new zt},this.hook=[],this.sil=new Pi,this.sil.renderOrder=2,this.extra=new Pi,this.extraSh=new un,this.extraSh.matrixWorldAutoUpdate=!1,this.fxs=new Pi,this.fxs.renderOrder=3,this.root=new un,this.root.matrixWorldAutoUpdate=!1,this.root.add(this.extra,this.sil,this.fxs)}async load(t=()=>{}){let e=this.kt=new es().setTranscoderPath("vendor/basis/").detectSupport(this.r);e.setWorkerLimit(3);let i=0,n=62,r=()=>t(++i/n),a=async(T,R={})=>{let L=await(await fetch(this.base+T)).blob(),F=await createImageBitmap(L,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),b=new ni(F);return b.wrapS=b.wrapT=R.clamp?Bi:Zi,b.generateMipmaps=!0,b.minFilter=ui,b.magFilter=be,b.anisotropy=R.an||1,b.flipY=!1,b.premultiplyAlpha=!1,b.needsUpdate=!0,r(),b},l=["moss","dirt","litter","leaves","mud","gravel","burn","flag","river","rock","cobble","tan"],c=["plankdark","hinoki","plaster","thatch","reed","tile","tatami","mosswall","castle","bark","sakura","bamboo","rock","boards","linen","cedar"],o=this.q===0?1:0,h=async(T,R,L)=>{let F=await Promise.all(R.map((Q,U)=>e.loadAsync(`${this.base}tex/${T}${String(U).padStart(2,"0")}_${Q}_${L}.ktx2`).then(k=>(r(),k)))),b=[],N=F[0].mipmaps.length;for(let Q=o;Q<N;Q++){let U=F[0].mipmaps[Q],k=U.data.byteLength,W=new Uint8Array(k*F.length);F.forEach((K,lt)=>{let ut=K.mipmaps[Q].data;W.set(new Uint8Array(ut.buffer,ut.byteOffset,ut.byteLength),lt*k)}),b.push({data:W,width:U.width,height:U.height})}let V=new zs(b,b[0].width,b[0].height,F.length,F[0].format,Ht);return V.wrapS=V.wrapT=Zi,V.minFilter=ui,V.magFilter=be,V.anisotropy=this.q>0?4:1,V.needsUpdate=!0,F.forEach(Q=>Q.dispose()),V},[u,f,p,A,g,d,m,x,y,v,E,C,_,S,D]=await Promise.all([a("noise.png"),a("water.png",{an:4}),a("foliage_c.webp",{clamp:1,an:4}),a("foliage_n.webp",{clamp:1,an:2}),a("chardet.png"),a("signs.webp",{clamp:1,an:4}),Is(this.base+"props.kgp").catch(()=>null),Is(this.base+"flora.kgp"),Is(this.base+"clips.kgp"),Is(this.base+"chars.kgp").catch(()=>null),Is(this.base+"beasts.kgp"),h("g",l,"c"),h("g",l,"n"),h("b",c,"c"),h("b",c,"n")]);At.uNoise.value=u,Nt.uWat.value=f,Nt.uFol.value=p,Nt.uSign.value=d,this.props=m,Nt.uFoln.value=A,Nt.uG.value=C,Nt.uGn.value=_,Nt.uB.value=S,Nt.uBn.value=D,this.flora=x,this.clips=y,this.chars=v,this.beasts=E,this.cdet=g,this.world=new Pl(this),this.root.add(this.world.scene),e.dispose()}setQ(t){this.world&&this.world.gc&&(this.world.gc.dispose(),this.world.gc=null),this.q=t,this.Q=$d[t],this.free(!0),this.mFin=null,this.resize(this.w,this.h,this.dpr),this.world&&this.world.pk&&this.world.build(this.world.pk)}free(t,e){for(let i of["rt","rtShaft","rtShaft2","rtAO","rtAO2"].concat(e?[]:["hA","hB","rtD","rtD2"],t?["shRT","shA","shB"]:[]))this[i]&&(this[i].depthTexture&&this[i].depthTexture.dispose(),this[i].dispose(),this[i]=null);e||((this.bl||[]).forEach(i=>i.dispose()),this.bl=null)}resize(t,e,i=1){let n=Nl.up??this.Q.up??0,r=n&&Math.min(1,n*(this.boost||1));this.w=t,this.h=e,this.dpr=i;let a=t*e*i*i,l=Math.min(1,Math.sqrt(this.Q.px/a))*(r?1:this.scale),c=Math.max(64,Math.round(t*i*l)),o=Math.max(64,Math.round(e*i*l)),h=r?Math.max(64,Math.round(c*r*this.scale)):c,u=r?Math.max(64,Math.round(o*r*this.scale)):o;if(r&&this.hA&&this.W===c&&this.H===o&&this.shRT){(h!==this.iw||u!==this.ih)&&(this.free(!1,!0),this.inner(h,u)),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();return}this.r.setPixelRatio(1),this.r.setSize(c,o,!1),this.r.domElement.style.width=t+"px",this.r.domElement.style.height=e+"px",this.W=c,this.H=o,this.free();let f=qe,p=this.fmt={type:f,format:De,minFilter:be,magFilter:be,depthBuffer:!1};this.bl=[];let A=c,g=o;for(let d=0;d<this.Q.bloom;d++)A=Math.max(2,A>>1),g=Math.max(2,g>>1),this.bl.push(new Ue(A,g,p));if(this.hOk=0,this.Q.taa&&(this.hA=new Ue(c,o,p),this.hB=new Ue(c,o,p)),this.rtD=new Ue(c>>1,o>>1,p),this.rtD2=new Ue(c>>1,o>>1,p),!this.shRT){let d=this.Q.sm,m=y=>{let v=new $i(d,d,Ui);return y&&(v.compareFunction=Fa,v.minFilter=v.magFilter=be),new Ue(d,d,{depthTexture:v,depthBuffer:!0,format:Oi,type:Ht,minFilter:He,magFilter:He})};this.shRT=m(1),this.shA=m(0),this.shB=m(0),this.shF.f.set(1e9,0,0);let x=this.shRT.depthTexture;At.uShadow.value=x}this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.mFin||this.initPost(),this.inner(h,u),this.uF.px.value.set(1/c,1/o)}inner(t,e){let i=this.fmt,n=new $i(t,e,Ui);if(this.iw=t,this.ih=e,this.rt=new Ue(t,e,{...i,depthBuffer:!0,samples:this.Q.msaa,depthTexture:n}),this.Q.rays&&(this.rtShaft=new Ue(t>>2,e>>2,i),this.rtShaft2=new Ue(t>>2,e>>2,i)),this.Q.ao){let r={...i,type:Ht,format:De};this.rtAO=new Ue(t>>1,e>>1,r),this.rtAO2=new Ue(t>>1,e>>1,r)}At.uRes.value.set(t,e),this.uD.value=n,this.uT.is.value.set(t,e)}setCam(t,e,i,n,r){this.pitch=i,this.yaw=n;let a=this.cam,l=i*Math.PI/180,c=n*Math.PI/180;a.fov=r,a.position.set(t.x+Math.sin(c)*Math.cos(l)*e,t.y+Math.sin(l)*e,t.z+Math.cos(c)*Math.cos(l)*e),a.lookAt(t),a.near=Math.max(.3,e*.12),a.far=e*3.2+30,a.updateProjectionMatrix(),a.updateMatrixWorld(!0),this.focus.copy(t),this.dist=e,At.uCam.value.copy(a.position),At.uFog.value.z=e,this.fr.setFromProjectionMatrix(new Ae().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse))}project(t,e,i,n={}){let r=this.ndcTmp.set(t,e,i).project(this.cam);return n.x=r.x*.5+.5,n.y=.5-r.y*.5,n.z=r.z,n}fitShadow(t){let e=At.uSunDir.value,i=this.cam,n=[],r=new Tn;for(let[d,m]of[[-1,-1],[1,-1],[-1,1],[1,1]]){r.set(d,m,.5).unproject(i).sub(i.position).normalize();let x=this.focus.y,y=r.y<-.05?(x-i.position.y)/r.y:this.dist*2;y=Math.min(y,this.dist*1.75),n.push(r.clone().multiplyScalar(y).add(i.position))}let a=new Tn;n.forEach(d=>a.add(d)),a.multiplyScalar(.25);let l=0;n.forEach(d=>l=Math.max(l,d.distanceTo(a))),l=Math.ceil((l+2.5)*2)/2,t.up.set(0,0,-1),t.position.copy(a).addScaledVector(e,45),t.lookAt(a),t.updateMatrixWorld(!0);let c=2*l/this.Q.sm,o=a.clone().applyMatrix4(t.matrixWorldInverse),h=o.x-Math.round(o.x/c)*c,u=o.y-Math.round(o.y/c)*c,f=new Ae().extractRotation(t.matrixWorld),p=new Tn(0,0,0).applyMatrix4(t.matrixWorldInverse),A=p.x-Math.round(p.x/c)*c,g=p.y-Math.round(p.y/c)*c;t.position.add(new Tn(A,g,0).applyMatrix4(f)),t.left=t.bottom=-l,t.right=t.top=l,t.near=1,t.far=90,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),t.userData.m=(t.userData.m||new Ae).set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0016,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),t.userData.px=c}shadows(){let t=this.r,e=this.world,i=this.shF,n=t.getContext(),r=()=>{At.uShM.value.copy(this.scam.userData.m),At.uShP.value.x=1/this.Q.sm,At.uShP.value.y=Math.max(.03,this.scam.userData.px*1.6)},a=()=>{i.f.copy(this.focus),i.d=this.dist,i.p=this.pitch,i.y=this.yaw};if(t.setClearColor(16777215,1),i.f.distanceToSquared(this.focus)>6||Math.abs(i.d-this.dist)>2.5||Math.abs(i.p-this.pitch)>5||Math.abs(i.y-this.yaw)>5||e.shNew){e.shNew=!1,this.fitShadow(this.scam),t.setRenderTarget(this.shA),t.clear(!0,!0,!1);for(let h of e.shs)t.render(h,this.scam);r(),a(),i.i=0}else i.i===0&&(this.fitShadow(this.scamN),a()),t.setRenderTarget(this.shB),i.i===0&&t.clear(!0,!0,!1),t.render(e.shs[i.i],this.scamN),++i.i===e.shs.length&&(i.i=0,[this.shA,this.shB]=[this.shB,this.shA],[this.scam,this.scamN]=[this.scamN,this.scam],r());t.setRenderTarget(this.shRT);let l=this.Q.sm,c=t.properties,o=t.state;o.bindFramebuffer(n.READ_FRAMEBUFFER,c.get(this.shA).__webglFramebuffer),o.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.get(this.shRT).__webglFramebuffer),n.blitFramebuffer(0,0,l,l,0,0,l,l,n.DEPTH_BUFFER_BIT,n.NEAREST),o.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.setRenderTarget(this.shRT),t.render(this.extraSh,this.scam)}initPost(){let t=this.pp,e={value:null},i=this.uD={value:null};this.mDown=ns("uniform sampler2D t; uniform vec2 px; uniform float thr; void main(){ vec3 a=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; vec3 b=texture(t,vU+px*vec2(-2.,0.)).rgb+texture(t,vU+px*vec2(2.,0.)).rgb+texture(t,vU+px*vec2(0.,2.)).rgb+texture(t,vU+px*vec2(0.,-2.)).rgb; vec3 c=a*.17+b*.05+texture(t,vU).rgb*.12; if(thr>0.){ c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); float k=max(l-thr*.5,0.); k=min(k,thr)*min(k,thr)/(2.*thr+1e-3); c*=max(k,l-thr)/max(l,1e-3); } oCol=vec4(c,1.); }",{t:e,px:{value:new Zt},thr:{value:0}}),this.mUp=ns("uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture(t,vU).rgb*4.; c+=(texture(t,vU+px*vec2(-1.,0.)).rgb+texture(t,vU+px*vec2(1.,0.)).rgb+texture(t,vU+px*vec2(0.,1.)).rgb+texture(t,vU+px*vec2(0.,-1.)).rgb)*2.; c+=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; oCol=vec4(c/16.*k,1.); }",{t:e,px:{value:new Zt},k:{value:1}},{blending:qs,transparent:!0});let n={value:new Ae};this.mShaft=ns(`uniform sampler2D d; uniform highp sampler2DShadow uShadow; uniform mat4 inv,uShM; uniform vec3 uCam,uSunDir; uniform float uTime; uniform vec4 uWind,uCloud; uniform sampler2D uNoise; uniform float n0; uniform vec2 yr; uniform vec4 bx; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
      void main(){ float z=texture(d,vU).r; vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); vec3 e=q.xyz/q.w; vec3 dir=e-uCam; float L=length(dir); dir/=L; float t0=max(0.,(yr.y-uCam.y)/min(dir.y,-1e-3)); float t1=min(L,(yr.x-uCam.y)/min(dir.y,-1e-3)); float a=0.; float w=0.; float j=ign(gl_FragCoord.xy); if(t1>t0){ for(float i=0.;i<n0;i++){ float t=mix(t0,t1,(i+j)/n0); vec3 p=uCam+dir*t; vec3 c=(uShM*vec4(p,1.)).xyz; float s=(c.z<1.&&all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.))))?texture(uShadow,c):1.; vec2 cp=p.xz-uSunDir.xz*(p.y/uSunDir.y); s*=uCloud.w>0.?holesAt(cp)*1.5:1.; if(p.x<bx.x||p.z<bx.y||p.x>bx.z||p.z>bx.w) s=0.; float dn=.35+1.3*texture(uNoise,p.xz*.045+vec2(p.y*.06,0.)-uWind.xy*uTime*.012).g; float hf=exp(-max(p.y,0.)*.10); a+=s*dn*hf; w+=1.; } a=a/w*(t1-t0); } oCol=vec4(a*.1); }`,{d:i,inv:n,uShadow:At.uShadow,uShM:At.uShM,uCam:At.uCam,uSunDir:At.uSunDir,uTime:At.uTime,uWind:At.uWind,uCloud:At.uCloud,uNoise:At.uNoise,n0:{value:this.Q.rays},yr:{value:new Zt(0,9)},bx:{value:new Pt(-1e4,-1e4,1e4,1e4)}}),this.mBlur=ns("uniform sampler2D t; uniform vec2 px; void main(){ vec4 c=texture(t,vU)*.204; c+=(texture(t,vU+px*1.407)+texture(t,vU-px*1.407))*.304; c+=(texture(t,vU+px*3.294)+texture(t,vU-px*3.294))*.094; oCol=c; }",{t:e,px:{value:new Zt}}),this.mAO=ns(`uniform sampler2D d; uniform mat4 inv,vp; uniform vec3 uCam; uniform vec2 px; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } vec3 wp(vec2 u){ vec4 q=inv*vec4(u*2.-1.,texture(d,u).r*2.-1.,1.); return q.xyz/q.w; }
      void main(){ vec3 p=wp(vU); vec3 a=wp(vU+vec2(px.x,0.))-p,a2=p-wp(vU-vec2(px.x,0.)),b=wp(vU+vec2(0.,px.y))-p,b2=p-wp(vU-vec2(0.,px.y)); if(dot(a2,a2)<dot(a,a)) a=a2; if(dot(b2,b2)<dot(b,b)) b=b2; vec3 n=normalize(cross(a,b)); float r0=.55; float D=distance(p,uCam); float rs=r0/(D*.5)*1.; float j=ign(gl_FragCoord.xy)*6.283; float o=0.; for(int i=0;i<10;i++){ float f=(float(i)+.5)/10.; float an=j+f*6.283*2.4; vec2 u=vU+vec2(cos(an),sin(an)*px.y/px.x)*rs*sqrt(f)*.5; vec3 v=wp(u)-p; float dd=dot(v,v); o+=max(0.,dot(v,n)/sqrt(dd+1e-4)-.12)*smoothstep(r0*r0*2.6,0.,dd); } o=1.-min(1.,o/10.*1.9); oCol=vec4(o,fract(D),0.,1.); }`,{d:i,inv:n,vp:{value:new Ae},uCam:At.uCam,px:{value:new Zt}}),this.mCoc=ns("uniform sampler2D t,d; uniform float n,f,foc,amt; void main(){ float z=texture(d,vU).r; float l=n*f/(f-z*(f-n)); float c=clamp((l-foc)/foc*amt,-1.,1.); vec3 k=min(texture(t,vU).rgb,vec3(12.)); oCol=vec4(k,c); }",{t:e,d:i,n:{value:1},f:{value:10},foc:{value:10},amt:{value:1}}),this.mBok=ns("uniform sampler2D t; uniform vec2 px; void main(){ vec4 a=texture(t,vU); float c0=a.a, k0=abs(c0), W=max(k0,.02), sp=0.; vec3 q=a.rgb*W; for(int i=1;i<30;i++){ float r=sqrt(float(i)/30.)*5.6; float an=float(i)*2.39996; vec4 s=texture(t,vU+vec2(cos(an),sin(an))*r*px); float ks=abs(s.a), bh=smoothstep(.0,.07,s.a-c0), w=mix(ks,min(ks,k0),bh); q+=s.rgb*w; W+=w; sp+=(1.-bh)*max(0.,-s.a); } float A=max(k0,sp/29.); oCol=vec4(q/W*A,A); }",{t:e,px:{value:new Zt}}),this.uT={t:e,h:{value:null},d:i,inv:{value:new Ae},vp0:{value:new Ae},px:{value:new Zt},jit:{value:new Zt},k:{value:0},is:{value:new Zt(1,1)}},this.mTaa=ns(`uniform sampler2D t,h,d; uniform mat4 inv,vp0; uniform vec2 px,jit,is; uniform float k;
      vec3 en(vec3 c){ c=clamp(c,vec3(0.),vec3(200.)); c=c/(1.+max(c.r,max(c.g,c.b))); return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 de(vec3 y){ vec3 c=vec3(y.x+y.y-y.z,y.x+y.z,y.x-y.y-y.z); c=max(c,0.); return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
      vec3 hist(vec2 u){ vec2 p=u/px, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f); vec2 w=w1+w2, q=(c+w2/w)*px, a=(c-1.)*px, b=(c+2.)*px; float s=w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y; return max((texture(h,vec2(q.x,a.y)).rgb*(w.x*w0.y)+texture(h,vec2(a.x,q.y)).rgb*(w0.x*w.y)+texture(h,q).rgb*(w.x*w.y)+texture(h,vec2(b.x,q.y)).rgb*(w3.x*w.y)+texture(h,vec2(q.x,b.y)).rgb*(w.x*w3.y))/s,0.); }
      void main(){ vec2 ip=vU*is; ivec2 I=ivec2(ip), M=textureSize(t,0)-1; vec2 fr=ip-vec2(I)-.5; vec4 c0=texelFetch(t,I,0); vec3 m1=vec3(0.),m2=m1,a=m1,a2=m1; float W=0.,W2=0.,mk=c0.a,cf=0.;
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 s=texelFetch(t,clamp(I+ivec2(x,y),ivec2(0),M),0); vec3 e=en(s.rgb); m1+=e; m2+=e*e; vec2 o=vec2(x,y)-fr-jit; float w=exp(-FW*dot(o,o)); a+=e*w; W+=w; cf=max(cf,w); w=exp(-2.4*dot(o,o)); a2+=e*w; W2+=w; mk=max(mk,s.a); }
        a/=W; a2/=W2; m1/=9.; vec3 sd=sqrt(max(m2/9.-m1*m1,0.)); float z=texelFetch(d,I,0).r; z=min(z,min(min(texelFetch(d,clamp(I+ivec2(1,1),ivec2(0),M),0).r,texelFetch(d,clamp(I-ivec2(1,1),ivec2(0),M),0).r),min(texelFetch(d,clamp(I+ivec2(1,-1),ivec2(0),M),0).r,texelFetch(d,clamp(I+ivec2(-1,1),ivec2(0),M),0).r)));
        vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); q=vp0*vec4(q.xyz/q.w,1.); vec2 u=q.xy/q.w*.5+.5; float mv=length((u-vU)/px); float dyn=smoothstep(T0,T0+.3,mk)*mix(.35,1.,smoothstep(.1,.6,mv)); if(px.x*is.x<.98) a=mix(a,a2,max(dyn,k>0.?0.:1.)); float b=k; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) b=0.; 
        if(b<=0.){ oCol=vec4(de(a),c0.a); return; } vec3 e=en(hist(u)); if(!(e.x>=0.&&e.x<=1.)) e=a; vec3 g=sd*GAM+.002; vec3 v=(e-m1)/g; float n=max(abs(v.x),max(abs(v.y),abs(v.z))); if(n>1.) e=m1+(e-m1)/n; if(px.x*is.x<.98) b=1.-min(1.,(1.-b)*mix(.25,1.75,cf)); /* a pixel far from every new sample leans on the old picture */ b*=1.-dyn; oCol=vec4(de(mix(a,e,b)),c0.a); }`,this.uT,{defines:{FW:(Nl.f||7).toFixed(2),T0:(Nl.t||1.5).toFixed(2),GAM:(Nl.g||1.15).toFixed(2)}});let r=this.uF={t:{value:null},b:{value:null},sh:{value:null},ao:{value:null},dof:{value:null},d:i,px:{value:new Zt(1/this.W,1/this.H)},uTime:At.uTime,uSunCol:At.uSunCol,k:{value:new Pt},g:{value:new Pt},tint:{value:t.tint},stint:{value:t.shadowTint},k2:{value:new Pt},k3:{value:new Pt},n:{value:1},f:{value:10},foc:{value:new Zt(10,0)},uHeroS:At.uHeroS,uNear:At.uNear};this.mFin=ns(`uniform sampler2D t,b,sh,ao,dof,d; uniform vec2 px; uniform float uTime,n,f; uniform vec2 foc; uniform vec3 uSunCol,tint,stint; uniform vec4 k,g,k2,k3,uHeroS; uniform float uNear;
      vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; vec3 a=x*(x+.0245786)-.000090537,c=x*(.983729*x+.4329510)+.238081; return clamp(B*(a/c),0.,1.); }
      float h12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
      void main(){ vec2 u=vU; vec4 c4=texture(t,u); vec3 c=c4.rgb; float mk=0.; if(uNear>3.05||length((u-uHeroS.xy)*vec2(px.y/px.x,1.))<uHeroS.z*1.4){ float m=1.; vec3 q=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 w=texture(t,u+px*vec2(x,y)); m=min(m,w.a); q+=min(w.rgb,vec3(12.)); } if(m<.06){ c=q/9.; mk=1.; } } vec3 c0=c; 
        #ifdef AO
        c*=mix(vec3(1.),pow(vec3(texture(ao,u).r),vec3(1.05,1.12,1.2)),k3.w);
        #endif
        vec3 nb=(texture(t,u+vec2(px.x,0.)).rgb+texture(t,u-vec2(px.x,0.)).rgb+texture(t,u+vec2(0.,px.y)).rgb+texture(t,u-vec2(0.,px.y)).rgb)*.25; vec3 e=c0-nb; float lm=max(max(c0.r,max(c0.g,c0.b)),.02); c+=clamp(e,-lm*.2,lm*.2)*k3.z*(1.-mk); c=max(c,0.);
        if(k3.x>0.){ vec4 q=texture(dof,u); vec3 bb=q.rgb/max(q.a,1e-3); float z=texture(d,u).r, l=n*f/(f-z*(f-n)), kc=abs(l-foc.x)/foc.x*foc.y, m=q.a; vec2 o=px*2.6; m=min(m,min(min(texture(dof,u+o).a,texture(dof,u-o).a),min(texture(dof,u+vec2(o.x,-o.y)).a,texture(dof,u+vec2(-o.x,o.y)).a))); c=mix(c,bb,smoothstep(.04,.45,max(m,min(kc,q.a)))); }
        #ifdef RAYS
        c+=uSunCol*texture(sh,u).r*k2.w;
        #endif
        c+=texture(b,u).rgb*k.y; c*=k.x; vec2 v=u-.5; float vg=smoothstep(.95,.25,length(v*vec2(1.05,1.15))); c*=mix(1.-k.z,1.,vg);
        c*=tint; c=aces(c*.92); c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,g.x); c=mix(vec3(.46),c,g.y); c+=stint*(1.-l)*(1.-l); 
        if(k2.x>0.){ float r=length(v*vec2(1.,1.15)); float e_=smoothstep(.40,.86,r+(texture(b,u*.9).g-.2)*.05); c=mix(c,vec3(.24,.0,.008)*(.35+l),k2.x*e_*.92); c=mix(c,vec3(l),k2.x*.22);} if(k2.y>0.){ float r=length(v*vec2(1.,1.2)); c=mix(c,c*vec3(.62,.74,.92),k2.y*.55); c*=1.-k2.y*.45*smoothstep(.25,.75,r);} if(k2.z>0.){ c=mix(c,vec3(l)*vec3(.34,.33,.32),k2.z*.85);} 
        c+=(h12(gl_FragCoord.xy+fract(uTime)*vec2(191.,73.))-.5)*g.z*.035*(1.-l*.6); c=mix(c,vec3(0.),g.w); c=mix(c,vec3(1.),k3.y); oCol=vec4(clamp(c,0.,1.),1.); }`,r,{defines:Object.assign({},this.Q.rays?{RAYS:1}:{},this.Q.ao?{AO:1}:{})})}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),e&&t!==this.mUp&&this.gl.invalidateFramebuffer(this.gl.FRAMEBUFFER,this.att),this.r.render(this.fscene,this.fcam)}drop(t,e){let i=this.gl,n=this.r.properties.get(t),r=e&&n.__webglMultisampledFramebuffer;r&&(this.r.state.bindFramebuffer(i.READ_FRAMEBUFFER,r),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,this.att2),this.r.state.bindFramebuffer(i.READ_FRAMEBUFFER,null))}mkSky(){let t=Oe({u:{uInv:{value:new Ae},uNight:this.uNight,uKeep:this.uKeep,uZen:this.uZen,uHz:this.uHz},v:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 a=uInv*vec4(position.xy,1.,1.); vD=a.xyz/a.w-uCam; gl_Position=vec4(position.xy,1.,1.); }",f:`in vec3 vD; uniform float uNight; uniform vec4 uKeep; uniform vec3 uZen, uHz;
      // the Crow's Nest: four storeys of black boards on a battered stone base, on its crag
      float keep(vec2 p){ float x=abs(p.x), m=0.; float e=.006; float n=textureLod(uNoise,vec2(p.x*.05+.3,.2),0.).g*.5+textureLod(uNoise,vec2(p.x*.21,.7),0.).r*.18; m=max(m,smoothstep(e,-e,p.y+.26+x*.62-n*.34));
        if(p.y<.02&&p.y>-.4) m=max(m,smoothstep(e,-e,x-(.40+.20*pow(clamp(-p.y/.34,0.,1.),1.7))));
        for(int i=0;i<4;i++){ float k=float(i), w=.36-.075*k, y0=.19*k; float y=p.y-y0; if(y>-.01&&y<.12) m=max(m,smoothstep(e,-e,x-w)); float r=y-.10; if(r>-.03&&r<.105){ float t=clamp(r/.10,0.,1.); float rw=mix(w+.115,i==3?.03:w-.05,pow(t,.62)); float up=smoothstep(w,w+.13,x)*.028; m=max(m,smoothstep(e,-e,x-mix(w+.115,i==3?.05:w-.05,pow(clamp((r-up)/.10,0.,1.),.62)))*step(up-.004,r)); } }
        m=max(m,smoothstep(e,-e,x-.075)*step(.76,p.y)*step(p.y,.782)); m=max(m,smoothstep(e,-e,abs(x-.07)-.010)*step(.77,p.y)*step(p.y,.81)); return m; }
      float rd(vec2 q,float f,vec2 o){ float a=textureLod(uNoise,q*f+o,0.).g, b=textureLod(uNoise,q*f*2.3+o.yx,0.).b; a=1.-abs(a*2.-1.); return a*.70+b*.24+textureLod(uNoise,q*f*9.+o,0.).g*.045+textureLod(uNoise,q*f*40.+o,0.).g*.010; }
      void main(){ vec3 d=normalize(vD); vec2 q=normalize(d.xz); float el=d.y; vec3 fc=uFogCol; vec3 zen=uZen; vec3 c=mix(uHz,zen,smoothstep(-.02,.42,el)); 
        vec2 cp=d.xz/(max(el,0.)+.14); float n=texture(uNoise,cp*vec2(.035,.075)+uWind.xy*uTime*.0011).g*.6+texture(uNoise,cp*vec2(.09,.21)+uWind.xy*uTime*.0017).b*.4; float cl=smoothstep(.46,.72,n)*smoothstep(.0,.16,el); c=mix(c,mix(uHz,uSunCol*.16+uSky*.35,.45),cl*mix(.6,.35,uNight));
        if(uNight>.5){ vec2 g=vec2(atan(q.x,-q.y)*52.,el*60.); vec2 id=floor(g); float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5); vec2 o=vec2(fract(h*91.7),fract(h*37.3))*.7+.15; float st=smoothstep(.085*(.4+h*h),.0,length(fract(g)-o))*step(.72,h)*smoothstep(.10,.3,el)*(1.-cl); c+=vec3(.8,.88,1.)*st*(.35+.5*fract(h*7.7))*(.8+.2*sin(uTime*2.+h*90.)); }
        vec3 gl=vec3(0.); if(uKeep.y>0.){ vec2 mp=vec2(atan(d.x,-d.z)-uKeep.x-uKeep.y*1.15,el-uKeep.z-uKeep.y*.62); float r=length(mp); float disc=smoothstep(.0150,.0138,r)*(.72+.5*textureLod(uNoise,mp*3.+.4,0.).g); gl=vec3(.62,.70,.92)*(.05*exp(-r*r*40.)+.05*exp(-r*5.)); c+=vec3(.62,.70,.92)*(disc*1.5*(1.-cl*.75)+(.16*exp(-r*r*90.)+.13*exp(-r*5.))*(1.+cl*.35)); }
        for(int i=0;i<4;i++){ float k=float(i)/3.; if(i==2&&uKeep.y>0.){ vec2 kp=vec2(atan(d.x,-d.z)-uKeep.x,el-uKeep.z)/uKeep.y; if(abs(kp.x)<1.6&&kp.y<1.1){ float ms=smoothstep(-.55,.35,kp.y); c=mix(c,mix(c,fc*vec3(.20,.22,.30),uKeep.w*(.55+.45*ms)),keep(kp)*smoothstep(1.6,1.1,abs(kp.x))); vec2 wg=vec2(kp.x*11.,kp.y/.19); vec2 wi=floor(wg); float wh=fract(sin(dot(wi,vec2(41.3,17.7)))*9137.); if(wi.y>=0.&&wi.y<4.&&abs(kp.x)<.30-.07*wi.y&&wh>.62){ vec2 wf=abs(vec2(fract(wg.x)-.5,fract(wg.y)-.24)); float wa=uKeep.y/.165; c=mix(c,vec3(1.25,.60,.20)*(.5+wh)*(.9+.1*sin(uTime*3.+wh*40.)),smoothstep(.17,.12,wf.x)*smoothstep(.11,.08,wf.y)*min(1.,wa*wa)); } } } float hh=mix(1.,.52,uNight)*mix(.200,.050,k)*(.45+1.0*rd(q,mix(.040,.085,k),vec2(.37*float(i)+.13,.71*float(i))))+mix(.02,-.012,k); float a=smoothstep(hh+.0022,hh-.0022,el); vec3 rc=mix(fc,mix(uZen,uHz,.35),.45*(1.-uNight))*mix(vec3(.86,.90,.96),vec3(.40,.47,.50),k); float ms=smoothstep(hh-mix(.13,.07,k),hh,el); vec3 mist=mix(fc*1.03,uHz*.94,.6*(1.-uNight))+gl; c=mix(c,mix(mist,rc,.12+.88*ms*ms),a); }
        oCol=vec4(c,1.); }`,depthWrite:!1}),e=new Ke;e.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3)),this.skyM=new pe(e,t),this.skyM.frustumCulled=!1,this.skyS=new Pi,this.skyS.renderOrder=1,this.skyS.add(this.skyM),this.root.add(this.skyS)}render(t){let e=this.r,i=this.world,n=this.pp,r=this.Q;e.info.reset(),At.uTime.value+=t,i.cull(this.fr,this.focus,!1);{let d=this.pitch>32&&this.dist>12.5;i.ground(d),d&&(i.gc.size((this.iw<this.W?this.H:this.H/this.scale)/(2*22.4*Math.tan(14*Math.PI/180))*is),i.gc.update(this.cam,this.focus.y))}this.shadows();let a=At.uFogCol.value;e.setRenderTarget(this.rt),e.setClearColor(new zt(a.r,a.g,a.b),1),e.clear(!0,!0,!1);let l=this.pitch<34&&this.skyOn!==!1;l&&(this.skyS||this.mkSky(),this.skyM.material.uniforms.uInv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert()),this.skyS&&(this.skyS.visible=l);{let d=this.taa=r.taa&&!this.noT,m=this.cam,x=m.projectionMatrix.elements;if(this.vp=this.vp||new Ae,this.vp.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),d){let y=this.iw<this.W,v=this.jn=((this.jn||0)+1)%(y?16:8),E=window.TT.j??(y?.92:Zx),C=(D,T)=>{let R=1,L=0;for(D++;D>0;D=Math.floor(D/T))R/=T,L+=R*(D%T);return L-.5},_=C(v,2)*E,S=C(v,3)*E;this.uT.jit.value.set(_,S),x[8]-=_*2/this.iw,x[9]-=S*2/this.ih}e.render(this.root,m),d&&(x[8]+=this.uT.jit.value.x*2/this.iw,x[9]+=this.uT.jit.value.y*2/this.ih)}this.drop(this.rt,1);let c=this.mShaft.uniforms.inv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert(),o=this.rt.texture;if(this.taa){let d=this.uT,m=!this.vp0||this.cut||this.focus.distanceToSquared(this.f0)>4||Math.abs(this.d0-this.dist)>3;this.cut=!1,this.vp0||(this.vp0=new Ae,this.f0=new Tn),d.t.value=o,d.h.value=this.hA.texture,d.inv.value.copy(c),d.vp0.value.copy(this.vp0),d.px.value.set(1/this.W,1/this.H),d.k.value=m||!this.hOk?0:window.TT.k??jx,this.pass(this.mTaa,this.hB),[this.hA,this.hB]=[this.hB,this.hA],o=this.hA.texture,this.hOk=1,this.vp0.copy(this.vp),this.f0.copy(this.focus),this.d0=this.dist}if(r.rays&&n.rays>.001){{let x=this.world&&this.world.map&&this.world.room,y=this.mShaft.uniforms;x?(y.yr.value.set(-.1,3.1),y.bx.value.copy(x)):(y.yr.value.set(this.focus.y-1.2,this.focus.y+8),y.bx.value.set(-1e4,-1e4,1e4,1e4))}this.pass(this.mShaft,this.rtShaft);let m=this.mBlur.uniforms;m.t.value=this.rtShaft.texture,m.px.value.set(1/this.rtShaft.width,0),this.pass(this.mBlur,this.rtShaft2),m.t.value=this.rtShaft2.texture,m.px.value.set(0,1/this.rtShaft.height),this.pass(this.mBlur,this.rtShaft)}if(r.ao){let d=this.mAO.uniforms;d.inv.value.copy(c),d.px.value.set(1/this.iw,1/this.ih),this.pass(this.mAO,this.rtAO);let m=this.mBlur.uniforms;m.t.value=this.rtAO.texture,m.px.value.set(.8/this.rtAO.width,0),this.pass(this.mBlur,this.rtAO2),m.t.value=this.rtAO2.texture,m.px.value.set(0,.8/this.rtAO.height),this.pass(this.mBlur,this.rtAO)}if(n.dof>.01){let d=this.mCoc.uniforms;d.t.value=o,d.n.value=this.cam.near,d.f.value=this.cam.far,d.foc.value=n.dofFocus,d.amt.value=n.dof*3,this.pass(this.mCoc,this.rtD);let m=this.mBok.uniforms;m.t.value=this.rtD.texture,m.px.value.set(1/this.rtD.width,1/this.rtD.height).multiplyScalar(this.H/720),this.pass(this.mBok,this.rtD2)}let h=this.mDown.uniforms,u=this.mUp.uniforms,f=o,p=this.W,A=this.H;this.bl.forEach((d,m)=>{h.t.value=f,h.px.value.set(1/p,1/A),h.thr.value=m?0:n.bloomThr,this.pass(this.mDown,d),f=d.texture,p=d.width,A=d.height});for(let d=this.bl.length-1;d>0;d--)u.t.value=this.bl[d].texture,u.px.value.set(1/this.bl[d].width,1/this.bl[d].height),u.k.value=.9,this.pass(this.mUp,this.bl[d-1]);let g=this.uF;g.n.value=this.cam.near,g.f.value=this.cam.far,g.foc.value.set(n.dofFocus,n.dof*3),g.t.value=o,g.b.value=this.bl[0].texture,g.sh.value=this.rtShaft&&this.rtShaft.texture,g.ao.value=this.rtAO&&this.rtAO.texture,g.dof.value=this.rtD2.texture,g.px.value.set(1/this.W,1/this.H),g.k.value.set(n.expo,n.bloom/this.bl.length*2.2,n.vig,0),g.g.value.set(n.sat,n.contrast,n.grain,n.fade),g.k2.value.set(n.hurt,n.sneak,n.pause,n.rays*.03*(this.haze==null?1:this.haze)),g.k3.value.set(n.dof>.01?1:0,n.white,n.sharpen*(this.taa?this.iw<this.W?1.9:1.4:1),.85),this.pass(this.mFin,null)}};var _t=(s,t=1)=>{let e=new zt(s);return e.multiplyScalar(t),e},Fi=(s,t)=>{let e=s*Math.PI/180,i=t*Math.PI/180;return new X(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i))},$x={forest:{sun:Fi(-98,42),sunC:_t("#ffd9a6",6.2),sky:_t("#9dbbe8",1.5),hor:_t("#cfc8ba",1.05),gnd:_t("#7a6242",.62),fog:_t("#c9bfae",.62),fd:[.0035,.16,.8],cloud:.22,rays:.8,expo:1.12,sat:1.02,con:1.04,tint:[1.02,1,.97],st:[.01,.004,.018],wind:[.86,.5,.55],gA:"#2c3614",gB:"#7f8036",moss:[.075,.085,.03,.5],bloom:.5,vig:.38,flow:[0,1,.3,.8],rap:.1,foam:.3},grove:{sun:Fi(128,46),sunC:_t("#b9ccf2",2.5),sky:_t("#5c78a6",1.12),hor:_t("#5a7288",.78),gnd:_t("#36423a",.6),fog:_t("#3d5266",.34),fd:[.014,.18,.6],cloud:.35,rays:1.5,expo:1.35,sat:.95,con:1.05,tint:[.98,1,1.04],st:[0,.006,.014],wind:[.7,.7,.35],gA:"#16240f",gB:"#48602c",moss:[.05,.085,.03,.8],bloom:.75,vig:.45},village:{sun:Fi(-122,30),sunC:_t("#ffc496",5.4),sky:_t("#98a6d2",2),hor:_t("#bcaaa8",1.25),gnd:_t("#66554a",.8),fog:_t("#a39a9c",.55),fd:[.0075,.13,.6],cloud:.4,rays:.6,expo:1.34,sat:.95,con:1.07,tint:[1,.99,.98],st:[.012,.002,.016],wind:[.9,.3,.7],gA:"#262510",gB:"#6d6236",moss:[.075,.085,.035,.4],bloom:.6,vig:.45,flow:[1,.2,.15,.6],rap:0},town:{zen:_t("#6d93c0",.72),hz:_t("#f0dcc0",.92),sun:Fi(-128,46),sunC:_t("#ffe6c4",5.4),sky:_t("#9cc0f0",1.55),hor:_t("#dcdcd8",1.15),gnd:_t("#8a7658",.66),fog:_t("#c4d0d8",.72),fd:[.005,.12,.7],cloud:.32,rays:.5,expo:.95,sat:1.04,con:1.03,tint:[1,1,1],st:[0,.004,.014],wind:[.9,.35,.5],gA:"#2f3f14",gB:"#7f8a3a",moss:[.08,.1,.035,.45],bloom:.4,vig:.3,flow:[0,1,.1,.6],rap:0},pass:{sun:Fi(112,50),sunC:_t("#fbe9c8",5.2),sky:_t("#a4bfd8",1.45),hor:_t("#b8c4c0",1.08),gnd:_t("#606a50",.6),fog:_t("#a9bab9",.74),fd:[.0065,.1,.9],cloud:.24,rays:1.1,expo:1.05,sat:.99,con:1.06,tint:[.985,1.01,1],st:[0,.008,.012],wind:[.5,.8,.5],gA:"#2f3a18",gB:"#8a8638",moss:[.075,.088,.03,.5],bloom:.5,vig:.36,flow:[-1,.05,.75,1.25],rap:.55,foam:.8},fortress:{keep:[-.17,.085,.15,1],sun:Fi(-118,44),sunC:_t("#bccbee",2.3),sky:_t("#4c5f86",.74),hor:_t("#565f74",.56),gnd:_t("#302b2a",.42),fog:_t("#2c3444",.3),fd:[.013,.15,.7],cloud:.4,rays:.9,expo:1.4,sat:.96,con:1.07,tint:[1,1,1.03],st:[0,.003,.012],wind:[.7,.6,.6],gA:"#1a2212",gB:"#4a5230",moss:[.05,.065,.03,.5],bloom:.8,vig:.46},castle:{keep:[.015,.165,.215,1],sun:Fi(-115,42),sunC:_t("#a8b6e6",1.1),sky:_t("#7a6a78",1.15),hor:_t("#8a6450",1),gnd:_t("#4a2c20",.8),fog:_t("#2a1c20",.28),fd:[.012,.2,.8],cloud:0,rays:.9,expo:1.35,sat:1,con:1.08,tint:[1.03,.99,.97],st:[.01,0,.01],wind:[.5,.5,.3],gA:"#1a1f12",gB:"#434a2c",moss:[.07,.08,.04,.4],bloom:.85,vig:.5},cave:{sun:Fi(16,74),sunC:_t("#cfe2ee",2.6),holes:8.2,sky:_t("#587894",2.1),hor:_t("#44586a",1.3),gnd:_t("#2a2622",.5),fog:_t("#101a24",.24),fd:[.03,.25,.6],cloud:0,rays:1.8,expo:2.12,sat:.95,con:1.06,tint:[.98,1,1.04],st:[0,.003,.01],wind:[.3,.3,.06],gA:"#141a10",gB:"#2c3420",moss:[.05,.07,.04,.25],bloom:.9,vig:.55,flow:[.3,.2,.05,.4],rap:0,wet:.6},otogi:{zen:_t("#5f86b4",.8),hz:_t("#e9dccb",.98),sun:Fi(-104,34),sunC:_t("#ffe0b8",5.2),sky:_t("#9ab6dc",1.5),hor:_t("#cfcac2",1.08),gnd:_t("#77694f",.62),fog:_t("#bcc4cc",.72),fd:[.0085,.11,.8],cloud:.34,rays:.8,expo:1.06,sat:.96,con:1.05,tint:[1.01,1,.99],st:[.004,.004,.016],wind:[.95,.3,.85],gA:"#3a3a1a",gB:"#94834a",moss:[.075,.085,.035,.5],bloom:.5,vig:.36,flow:[0,1,.2,.6],rap:0},spring:{zen:_t("#6f9fd8",.95),hz:_t("#ffe6d6",1.12),sun:Fi(-115,42),sunC:_t("#ffe4c4",5.6),sky:_t("#a6c8f4",1.5),hor:_t("#f0dce0",1.15),gnd:_t("#7f8a58",.7),fog:_t("#e6d6dc",.78),fd:[.007,.12,.8],cloud:.25,rays:.9,expo:1,sat:1.05,con:1,tint:[1.01,1,1],st:[.008,.002,.012],wind:[.9,.4,.45],gA:"#35501a",gB:"#8fae46",moss:[.09,.13,.04,.5],bloom:.55,vig:.26,flow:[1,.2,.2,.6],rap:0,leaf:[[.62,.36,.42],[.74,.58,.6],.021]}},Ga={room:1,sun:Fi(206,40),sunC:_t("#ffdcae",11.5),sky:_t("#8c9ab4",1.35),hor:_t("#c9b094",1.35),gnd:_t("#6a4a34",1.1),fog:_t("#0c0a09",.05),fd:[.0022,.2,.2],cloud:0,rays:1.5,expo:1.22,sat:1,con:1.06,tint:[1.015,1,.985],st:[.008,.003,.008],wind:[.6,.5,.1],gA:"#2f3f14",gB:"#7f8a3a",moss:[.08,.1,.035,0],bloom:.55,vig:.42,day:[1.55,1.42,1.22]},tv={day:Ga,dawn:Object.assign({},Ga,{sun:Fi(118,24),sunC:_t("#ffc188",7.5),sky:_t("#8a9ac4",.92),hor:_t("#c8a48c",.88),day:[1.25,.98,.78],expo:1.3,rays:1.8,part:"dawn"}),dusk:Object.assign({},Ga,{sun:Fi(244,20),sunC:_t("#ff9a5a",8.5),sky:_t("#7c80a8",.82),hor:_t("#b88468",.84),day:[1.3,.74,.44],expo:1.32,rays:1.8,bloom:.65,part:"dusk"}),night:Object.assign({},Ga,{sun:Fi(160,48),sunC:_t("#9db4ee",1.5),sky:_t("#5a6c94",.92),hor:_t("#6e5c54",.96),gnd:_t("#4a3426",.9),day:[.055,.075,.13],expo:1.5,rays:1,bloom:.8,vig:.42,tint:[1.02,1,.98],hero:.6,part:"night"})};var tp=(s,t,e)=>new zt().copy(s).lerp(t,e),ev={dawn:{az:82,el:27,sunC:_t("#ffcf9e",4.5),sky:_t("#92a8d6",1.35),hor:_t("#d8bfb4",1.05),fog:_t("#c9b8b4",.6),zen:_t("#51699c",.7),hz:_t("#f3c6a0",1),fdk:1.75,expo:1.12,sat:.98,con:1.03,tint:[1.02,1,.98],st:[.01,.003,.02],rays:1.25,bloom:.62,vig:.4,k:.72},dusk:{az:-84,el:24,sunC:_t("#ffb482",4.7),sky:_t("#8089bc",1.35),hor:_t("#c4a09c",1),fog:_t("#a08088",.5),zen:_t("#3c4a80",.55),hz:_t("#f0a070",1),fdk:1.25,expo:1.17,sat:.97,con:1.05,tint:[1.01,.995,.985],st:[.01,.002,.024],rays:1,bloom:.64,vig:.44,k:.74},night:{az:118,el:47,sunC:_t("#a9bdf0",1.95),sky:_t("#4a6296",.92),hor:_t("#485f7e",.66),fog:_t("#2d3c56",.3),zen:_t("#141e38",.52),hz:_t("#4a6088",.42),fdk:1.2,expo:1.42,sat:.92,con:1.05,tint:[.97,1,1.05],st:[0,.005,.016],rays:1,bloom:.8,vig:.46,k:1,night:1}},Ph={};function ep(s,t){if(s.startsWith("r_"))return tv[t||"day"]||Ga;let e=$x[s],i=t&&t!=="day"?ev[t]:null;if(!i||!e)return e;let n=s+t;if(Ph[n])return Ph[n];let r=Object.assign({},e);r.sun=Fi(i.az,i.el);for(let a of["sunC","sky","hor","fog","zen","hz"]){let l=e[a]||(a==="zen"?tp(e.sky,e.sky,0).multiplyScalar(.42):a==="hz"?e.fog:e.sky);r[a]=tp(l,i[a],i.k)}r.gnd=e.gnd.clone().multiplyScalar(i.night?.62:.92),r.fd=[e.fd[0]*i.fdk,e.fd[1],e.fd[2]],r.expo=i.expo*(e.expo>1.2?1.05:1);for(let a of["sat","con","tint","st","rays","bloom","vig"])r[a]=i[a];return r.cloud=e.cloud*(i.night?.8:1),r.hero=i.night?.6:e.hero,r.part=t,Ph[n]=r}function Qa(s,t){Nt.uDay.value.set(...s.day||[0,0,0]),At.uSunDir.value.copy(s.sun),At.uSunCol.value.copy(s.sunC),At.uSky.value.copy(s.sky),At.uHor.value.copy(s.hor),At.uGnd.value.copy(s.gnd),At.uFogCol.value.copy(s.fog),At.uFog.value.set(s.fd[0],s.fd[1],0,s.fd[2]),At.uCloud.value.set(s.holes||.05,s.cloud,0,s.holes?1:0),At.uWind.value.set(...new Zt(s.wind[0],s.wind[1]).normalize().toArray(),s.wind[2],0),At.uWet.value=s.wet||0,Nt.uWin.value=s.part==="night"?.85:s.part==="dusk"?.42:s.part==="dawn"?.12:0,Nt.uGrassA.value.set(s.gA),Nt.uGrassB.value.set(s.gB),Nt.uMoss.value.set(...s.moss);let e=s.leaf||[[.3,.035,.012],[.42,.19,.03],.042];Nt.uLeafA.value.setRGB(...e[0]),Nt.uLeafB.value.setRGB(...e[1]),t.world.uLS&&(t.world.uLS.value=e[2]),Nt.uWater.value.z=s.rap||0,t.uNight.value=s.sunC.b>s.sunC.r?1:0,t.skyOn=!s.holes,s.zen?(t.uZen.value.copy(s.zen),t.uHz.value.copy(s.hz)):(t.uZen.value.copy(s.sky).multiplyScalar(t.uNight.value?.3:.42),t.uHz.value.copy(s.fog).multiplyScalar(1.06)),t.uKeep.value.set(...s.keep||[0,0,0,0]);let i=t.pp;if(i.rays=s.rays,i.expo=s.expo,i.sat=s.sat,i.contrast=s.con,i.tint.set(...s.tint),i.shadowTint.set(...s.st),i.bloom=s.bloom,i.vig=s.vig,s.flow&&t.world.uFlow){let n=new Zt(s.flow[0],s.flow[1]).normalize();t.world.uFlow.value.set(n.x,n.y,s.flow[2],s.flow[3]),t.world.uFoam&&(t.world.uFoam.value=s.foam==null?.3:s.foam)}}var{sin:Ei,cos:ss,random:Ha,min:za,max:Ol,exp:iv,PI:sr,hypot:ip,abs:nv,floor:np}=Math,ct=(s,t)=>s+Ha()*(t-s),Se={GLOW:0,SMOKE:1,RING:2,SPARK:3,LEAF:4,FLAME:5,STAR:6,DROP:7,PETAL:8,LINE:9,FLARE:10},sv=`in vec3 position; in vec4 aP; in vec4 aV; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS; flat out float vW; out vec3 vN; out vec3 vL;
uniform vec4 uPL[8]; uniform vec3 uPC[8]; uniform int uPN;
void main(){ vec2 c=position.xy; vU=c; vS=vec2(aR.y,aR.z); vW=aP.w; vC=aC; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]), fw=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vec3 p; vN=fw;
  if(aR.w>.5&&aR.w<1.5){ vec3 d=aV.xyz; float L=max(length(d),1e-4); d/=L; vec3 s=normalize(cross(d,uCam-aP.xyz)); p=aP.xyz+s*c.x*aP.w+d*c.y*aV.w; } // stretched along its velocity
  else if(aR.w>1.5){ float a=aR.x,b=aR.x*1.7+aP.w*40.; mat3 A=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a)), B=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); mat3 M=A*B; p=aP.xyz+M*vec3(c.x*aP.w,0.,c.y*aV.w); vN=M*vec3(0.,1.,0.); } // tumbling leaf
  else { float a=aR.x; vec2 q=vec2(c.x*cos(a)-c.y*sin(a),c.x*sin(a)+c.y*cos(a)); p=aP.xyz+rt*q.x*aP.w+up*q.y*aV.w; }
  vP=p; vL=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-aP.xyz; float q=dot(d,d), r=uPL[i].w; if(q<r*r){ float k=q/(r*r); float at=1.-k*k; vL+=uPC[i]*at*at/(1.+q*.55); } }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,rv=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; flat in float vW; in vec3 vN; in vec3 vL; uniform sampler2D uHgt; uniform vec4 uMap;
void main(){ int s=int(vS.x+.5); float r=length(vU); vec4 c=vec4(0.); float a=vC.a; float sd=vS.y;
  if(s==0){ float g=max(0.,1.-r); g*=g; c=vec4(vC.rgb*g*g*a*1.6,0.); }
  else if(s==1){ vec2 q=vU*.23+vec2(sd,sd*1.7); float n=texture(uNoise,q).g*.6+texture(uNoise,q*2.3+uTime*.02).b*.4; float d=smoothstep(1.,.25,r+(.5-n)*1.1); vec3 N=normalize(vec3(vU.x,.75,-vU.y*.5)+(n-.5)*1.2); float sh=shadowAt(vP,vec3(0.))*cloudAt(vP.xz); vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*sh*(.22+.30*sat(dot(N,uSunDir)))+vL*1.2; vec3 k=vC.rgb*li; k=fog(k,vP); float al=d*a; al*=smoothstep(0.,max(.35,vW*.62),vP.y-texture(uHgt,(vP.xz-uMap.xy)*uMap.zw).r+.08); c=vec4(k*al,al); }
  else if(s==2){ float w=max(.02,sd); float g=smoothstep(w,0.,abs(r-(1.-w)))*step(r,1.); c=vec4(vC.rgb*g*a,0.); }
  else if(s==3){ float g=max(0.,1.-abs(vU.x))*(1.-abs(vU.y)*abs(vU.y)); g*=g; c=vec4(vC.rgb*g*a*2.,0.); }
  else if(s==4||s==8){ vec2 q=vU; float w=s==4?.62*(1.-q.y*q.y)*(1.-.35*q.y):.78*sqrt(max(0.,1.-q.y*q.y))*(.75+.25*q.y); if(abs(q.x)>w) discard; if(s==8&&q.y>.72-abs(q.x)*.9&&q.y>.55) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N; float sh=shadowAt(vP,vec3(0.,1.,0.))*cloudAt(vP.xz); float nl=dot(N,uSunDir); vec3 al=vC.rgb*(.82+.3*smoothstep(.10,.0,abs(q.x))*float(s==4)); vec3 k=al*(uSunCol*sh*(max(nl,0.)*.8+.45*max(-nl,0.)+.08)+ambient(N)+vL); k=fog(k,vP); c=vec4(k*a,a); }
  else if(s==5){ // one tongue of fire: rising noise eats the body from the edges and the tip, colour follows heat
    float y=vU.y*.5+.5, x=vU.x; float t=uTime*(.85+.3*sd); float a1=texture(uNoise,vec2(sd*3.7+x*.05,y*.16-t*.42)).g-.5; x+=a1*(1.5*y*y+.15)+.10*sin(uTime*4.1+sd*30.+y*4.)*y; vec2 q=vec2(x*.13+sd*5.3,y*.15-t*.62); float n=texture(uNoise,q).g*.62+texture(uNoise,q*2.3+vec2(.3,-t*.33)).b*.38; float w=.66*pow(max(0.,1.-y),.72)*(.55+.45*smoothstep(0.,.28,y))+.02; float d=1.-abs(x)/w; d=d*.95+(n-.52)*(1.1+2.2*y)-.10-.35*y*y; d*=smoothstep(0.,.07,y)*smoothstep(1.,.86,abs(vU.x))*smoothstep(1.,.90,y); if(d<=0.) discard;
    float e=smoothstep(0.,.16,d), h=clamp(d*1.25*(1.12-.62*y),0.,1.); vec3 k=mix(vec3(.95,.10,.010),vec3(2.5,.72,.075),smoothstep(.02,.34,h)); k=mix(k,vec3(3.6,1.95,.50),smoothstep(.30,.62,h)); k=mix(k,vec3(4.2,3.1,1.45),smoothstep(.62,.95,h)); c=vec4(k*vC.rgb*e*a,e*a*.62); }
  else if(s==6){ float g=max(0.,1.-r); float x=max(0.,1.-abs(vU.x)*14.)*max(0.,1.-abs(vU.y)), y=max(0.,1.-abs(vU.y)*14.)*max(0.,1.-abs(vU.x)); c=vec4(vC.rgb*(g*g*g*1.5+(x*x+y*y)*1.4)*a,0.); }
  else if(s==7){ float g=smoothstep(1.,.7,length(vU*vec2(1.,1.-.25*vU.y))); if(g<.02) discard; float sh=shadowAt(vP,vec3(0.)); vec3 k=vC.rgb*(ambient(vec3(0.,1.,0.))+uSunCol*sh*.5+vL); c=vec4(k*g*a,g*a); }
  else if(s==9){ float g=smoothstep(1.,.2,abs(vU.x)); c=vec4(vC.rgb*g*a,0.); }
  else { float g=max(0.,1.-r); float an=atan(vU.y,vU.x); float ry=.6+.4*sin(an*9.+sd*20.)*sin(an*5.-sd*9.); c=vec4(vC.rgb*(pow(g,3.)*2.+g*ry*.6)*a,0.); }
  if(c.a<.002&&max(c.r,max(c.g,c.b))<.002) discard; oCol=c; }`,Uh=class{constructor(t,e){this.max=e,this.n=0;let i=this.g=new _i;i.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.A=["aP","aV","aC","aR"].map(n=>{let r=new $e(new Float32Array(e*4),4);return r.setUsage(ti),i.setAttribute(n,r),r}),this.m=Oe({v:sv,f:rv,u:Nt,transparent:!0,depthWrite:!1,side:me,shq:0}),this.m.blending=Ks,this.m.blendSrc=Sn,this.m.blendDst=Nr,this.m.blendSrcAlpha=this.m.blendDstAlpha=Sn,this.m.blendEquation=Kn,this.o=new pe(i,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=6,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c,o=0,h=0,u=0,f=0,p=0,A=0){if(this.n>=this.max||l<=.003)return;let g=this.n++*4,[d,m,x,y]=this.A;d.array[g]=t,d.array[g+1]=e,d.array[g+2]=i,d.array[g+3]=n,m.array[g]=f,m.array[g+1]=p,m.array[g+2]=A,m.array[g+3]=r,x.array[g]=a[0],x.array[g+1]=a[1],x.array[g+2]=a[2],x.array[g+3]=l,y.array[g]=o,y.array[g+1]=c,y.array[g+2]=h,y.array[g+3]=u}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},av=`in vec3 position; in vec4 aP; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS;
void main(){ vec2 c=position.xy; vU=c; vC=aC; vS=aR.yz; float a=aR.x; vec2 q=vec2(c.x*cos(a)*aP.z+c.y*sin(a)*aP.w,-c.x*sin(a)*aP.z+c.y*cos(a)*aP.w); vec2 r=aP.xy+q; float y=textureLod(uHgt,(r-uMap.xy)*uMap.zw,0.).r; y=max(y,aR.w); vP=vec3(r.x,y+.022,r.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0004*gl_Position.w; }`,ov=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; void main(){ int s=int(vS.x+.5); float r=length(vU); float a=0.; vec4 c; vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*shadowAt(vP,vec3(0.,1.,0.))*max(uSunDir.y,0.);
  if(s==0){ a=smoothstep(1.,.0,r); a=a*a*(3.-2.*a)*vC.a; c=vec4(0.,0.,0.,a); }
  else if(s==1){ float n=texture(uNoise,vU*.16+vS.y).g*.65+texture(uNoise,vU*.41+vS.y*2.).b*.45; a=smoothstep(.0,.14,1.-r-n*.95+.12); vec3 k=vC.rgb*li*(.6+.6*smoothstep(.0,.5,1.-r)); vec3 H=normalize(uSunDir+normalize(uCam-vP)); k+=uSunCol*pow(max(H.y,0.),60.)*.25*a; a*=vC.a; c=vec4(k*a,a); }
  else if(s==2){ float n=texture(uNoise,vU*.2+vS.y).g; a=smoothstep(1.,.35,r+(n-.5)*.9)*vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==3){ vec2 q=vU; float w=.30+.10*q.y; a=smoothstep(w+.12,w,abs(q.x-.05*q.y))*smoothstep(1.,.8,abs(q.y))*(1.-.7*smoothstep(.10,.03,abs(q.y+.18))); a*=vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==4){ float g=smoothstep(.07,.0,abs(r-.92))+.30*smoothstep(.3,.95,r)*step(r,.95); g*=.75+.25*sin(atan(vU.y,vU.x)*12.+uTime*5.); c=vec4(vC.rgb*g*vC.a,g*vC.a*.25); }
  else if(s==5){ float g=smoothstep(.12,.0,abs(r-.88))*step(r,1.); c=vec4(vC.rgb*g*vC.a,0.); }
  else if(s==6){ float g=smoothstep(1.,.3,abs(vU.x))*(.7+.3*sin(vU.y*60.-uTime*20.)); c=vec4(vC.rgb*g*vC.a,g*vC.a*.2); }
  else { float an=atan(vU.y,vU.x); float g=smoothstep(.10,.0,abs(r-.72))*(.5+.5*step(.0,sin(an*3.+uTime*2.))); c=vec4(vC.rgb*g*vC.a,0.); }
  oCol=c; }`,Oh=class{constructor(t,e){this.max=e,this.n=0;let i=6,n=[],r=[];for(let l=0;l<=i;l++)for(let c=0;c<=i;c++)n.push(c/i*2-1,l/i*2-1,0);for(let l=0;l<i;l++)for(let c=0;c<i;c++){let o=l*(i+1)+c;r.push(o,o+i+1,o+1,o+1,o+i+1,o+i+2)}let a=this.g=new _i;a.setAttribute("position",new Fe(n,3)),a.setIndex(r),this.A=["aP","aC","aR"].map(l=>{let c=new $e(new Float32Array(e*4),4);return c.setUsage(ti),a.setAttribute(l,c),c}),this.m=Oe({v:av,f:ov,u:Nt,transparent:!0,depthWrite:!1,side:me,shq:0}),this.m.blending=Ks,this.m.blendSrc=Sn,this.m.blendDst=Nr,this.m.blendSrcAlpha=tl,this.m.blendDstAlpha=Sn,this.o=new pe(a,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=1,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c=0,o=0,h=-99){if(this.n>=this.max||a<=.003)return;let u=this.n++*4,[f,p,A]=this.A;f.array[u]=t,f.array[u+1]=e,f.array[u+2]=i,f.array[u+3]=n,p.array[u]=r[0],p.array[u+1]=r[1],p.array[u+2]=r[2],p.array[u+3]=a,A.array[u]=c,A.array[u+1]=l,A.array[u+2]=o,A.array[u+3]=h}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},Nh=s=>{let t=new zt(s);return[t.r,t.g,t.b]},kl={leaves:["#c8481c","#d8862a","#a83218","#d0a038","#8a8a34"].map(Nh),petals:["#f4c8d4","#eab0c2","#fff0f4","#f2bccc"].map(Nh),ash:["#8a8480","#6a6460"].map(Nh)},Va=class{constructor(t){this.e=t,this.l=[],this.Q=new Uh(t,3200),this.D=new Oh(t,520),this.acc={},this.max=1500}clear(){this.l.length=0}add(t){return this.l.length<this.max&&(t.t=t.t||0,t.s0=Ha(),this.l.push(t)),t}rate(t,e,i,n){let r=(this.acc[t]||0)+e*i;for(;r>=1;)n(),r--;this.acc[t]=r}sparks(t,e,i,n,r={}){let a=r.c||[3.2,2,.7];for(let l=0;l<n;l++){let c=ct(0,2*sr),o=ct(-.2,1.2),h=ct(2,7)*(r.s||1);this.add({k:"spark",x:t,y:e,z:i,vx:ss(c)*ss(o)*h+(r.vx||0),vy:Ei(o)*h+1,vz:Ei(c)*ss(o)*h+(r.vz||0),g:11,dr:1.4,w:ct(.008,.018)*(r.w||1),len:ct(.03,.055),c:a,life:ct(.14,.42),bn:.45})}}blood(t,e,i,n,r,a){let l=ip(r,a)||1;r/=l,a/=l;for(let c=0;c<n;c++){let o=ct(1,5);this.add({k:"drop",x:t,y:e+ct(-.15,.15),z:i,vx:r*o+ct(-1.1,1.1),vy:ct(.4,3.2),vz:a*o+ct(-1.1,1.1),g:12,w:ct(.012,.042),c:[.105,.004,.005],life:1.4,land:c%3===0})}for(let c=0;c<n/5;c++)this.add({k:"smoke",x:t,y:e,z:i,vx:r*ct(.4,1.6),vy:ct(.1,.6),vz:a*ct(.4,1.6),dr:3,w:ct(.1,.2),gr:1.6,c:[.13,.006,.007],a:.38,life:ct(.25,.45)})}puff(t,e,i,n,r={}){for(let a=0;a<n;a++){let l=ct(0,2*sr),c=ct(.2,1)*(r.s||1);this.add({k:"smoke",x:t+ct(-.1,.1),y:e+ct(0,.12),z:i+ct(-.1,.1),vx:ss(l)*c+(r.vx||0),vy:ct(.15,.7)*(r.up||1),vz:Ei(l)*c+(r.vz||0),dr:2.6,w:ct(.1,.22)*(r.w||1),gr:r.gr||1.5,c:r.c||[.42,.36,.28],a:(r.a||.34)*ct(.6,1.1),life:ct(.5,1.1)*(r.l||1),rot:ct(0,6),rv:ct(-.7,.7)})}}shard(t,e,i,n,r,a={}){for(let l=0;l<n;l++){let c=ct(0,2*sr),o=ct(.8,3.4);this.add({k:"shard",m:a.m||"splinter",x:t+ct(-.2,.2),y:e+ct(.1,.6),z:i+ct(-.2,.2),vx:ss(c)*o,vy:ct(1.2,4.4),vz:Ei(c)*o,g:12,rx:ct(0,6),ry:ct(0,6),wx:ct(-14,14),wy:ct(-10,10),sc:ct(.6,1.25)*(a.s||1),c:r,life:ct(2.2,4),bn:.3})}}boom(t,e,i){this.add({k:"flare",x:t,y:e+.5,z:i,w:3.4,c:[5,2.8,1],life:.16});for(let n=0;n<16;n++){let r=ct(0,2*sr),a=ct(1,4.4);this.add({k:"fire",x:t,y:e+ct(.1,.6),z:i,vx:ss(r)*a,vy:ct(.6,3.2),vz:Ei(r)*a,dr:4,w:ct(.35,.75),c:[1.4,1,.8],life:ct(.22,.5)})}this.sparks(t,e+.4,i,46,{s:1.7,w:1.4});for(let n=0;n<20;n++){let r=ct(0,2*sr),a=ct(.4,2.6);this.add({k:"smoke",x:t,y:e+ct(.1,.8),z:i,vx:ss(r)*a,vy:ct(.5,2.2),vz:Ei(r)*a,dr:2.2,w:ct(.35,.8),gr:1.7,c:[.1,.09,.085],a:.55,life:ct(1.1,2.6),rot:ct(0,6),rv:ct(-.5,.5)})}}fire(t,e,i,n,r,a,l=1){let c=this.e.Q.parts*l,o=0,h=String(t);for(let A=0;A<h.length;A++)o=(o*31+h.charCodeAt(A))%9973;let u=this.t0=performance.now()/1e3,f=(At.uWind?At.uWind.value.x:0)*.1,p=(At.uWind?At.uWind.value.z||At.uWind.value.y:0)*.06;for(let A=0;A<4;A++){let g=(o*.377+A*.619)%1,d=(o*.731+A*.417)%1,m=.82+.18*Ei(u*(5+3*g)+d*9),x=(A?.34+.22*g:.58)*r*m,y=(A?.17+.07*d:.25)*r,v=A?(g-.5)*.34*r:0,E=A?(d-.5)*.24*r:0;this.Q.add(e+v,i+x*.94,n+E,y,x,[1,1,1],1,Se.FLAME,0,(g+d*.5)%1,1,f,1,p)}this.rate(t+"e",3*c,a,()=>this.add({k:"ember",x:e,y:i+.2*r,z:n,vx:ct(-.3,.3),vy:ct(1,2.1),vz:ct(-.3,.3),dr:.4,w:ct(.01,.02),c:[3.4,1.1,.18],life:ct(.8,1.9),fl:1.4,ph:ct(0,6)})),this.rate(t+"s",1.6*c,a,()=>this.add({k:"smoke",x:e,y:i+.7*r,z:n,vx:0,vy:ct(.6,1),vz:0,wd:.5,w:ct(.13,.22)*r,gr:2.4,c:[.12,.11,.11],a:.22,life:ct(1.6,2.6),rot:ct(0,6),rv:ct(-.4,.4),fi:.3}))}update(t){let e=At.uWind.value,i=this.e.world;for(let n of this.l){if(n.t+=t,n.g&&!n.rest&&(n.vy-=n.g*t),n.dr){let r=iv(-n.dr*t);n.vx*=r,n.vy*=r,n.vz*=r}if(n.wd&&(n.vx+=(e.x*e.z*1.8*n.wd-n.vx*.4)*t,n.vz+=(e.y*e.z*1.8*n.wd-n.vz*.4)*t),!n.rest){if(n.fl){let r=n.t*2.3+n.ph;n.x+=Ei(r)*n.fl*.3*t,n.z+=ss(r*.83)*n.fl*.3*t,n.k==="leaf"&&(n.y+=ss(r*2)*.22*t,n.rot+=t*n.rv*(.6+.5*Ei(r)))}else n.rv&&(n.rot+=n.rv*t);if(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.wx&&(n.rx+=n.wx*t,n.ry+=n.wy*t),n.vy<0&&n.k!=="smoke"&&n.k!=="fly"){let a=(i.map?Ol(i.hAt(n.x,n.z),(n.k==="leaf"&&this.water!=null,-9)):0)+(n.k==="leaf"?.025:.02);n.y<a&&(n.y=a,n.k==="leaf"?(n.rest=1,n.flat=1,n.life=za(n.life,n.t+ct(4,9))):n.k==="drop"?(n.land&&this.onDrop&&this.onDrop(n),n.t=n.life):n.k==="rain"?(n.t=n.life,Ha()<.35&&this.add({k:"ripple",x:n.x,y:a,z:n.z,w:.11,c:[.5,.55,.65],life:.28})):n.bn&&(n.vy*=-n.bn,n.vx*=.55,n.vz*=.55,n.wx&&(n.wx*=.5,n.wy*=.5),nv(n.vy)<.5&&(n.rest=1,n.vx=n.vy=n.vz=0)))}}}this.l.some(n=>n.t>=n.life)&&(this.l=this.l.filter(n=>n.t<n.life))}draw(t){let e=this.Q;for(let i of this.l){let n=i.t/i.life,r=za(1,(i.life-i.t)/(i.fo||.25*i.life)),a=za(1,i.t/(i.fi||.06));switch(i.k){case"spark":{let l=ip(i.vx,i.vy,i.vz);e.add(i.x,i.y,i.z,i.w,Ol(i.w,l*i.len*.5),i.c,1-n*n,Se.SPARK,0,0,1,i.vx,i.vy+1e-4,i.vz);break}case"ember":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*(.6+.4*Ei(i.t*17+i.ph))*1.6,Se.GLOW,0),e.add(i.x,i.y,i.z,i.w*4,i.w*4,i.c,a*r*.1,Se.GLOW,0);break;case"drop":e.add(i.x,i.y,i.z,i.w,i.w*1.6,i.c,1,Se.DROP,0,0,1,i.vx,i.vy+1e-4,i.vz);break;case"smoke":{let l=i.w*(1+(i.gr||1)*(1-(1-n)*(1-n)));e.add(i.x,i.y,i.z,l,l,i.c,i.a*a*(1-n)*(1-n*.3),Se.SMOKE,i.rot||0,i.s0);break}case"fire":{let l=i.w*(1-n*.45);e.add(i.x,i.y+l*.5,i.z,l,l*1.7,i.c,a*(1-n)*1.1,Se.FLAME,0,i.s0);break}case"leaf":e.add(i.x,i.y,i.z,i.w,i.w*1.35,i.c,a*r,i.sh||Se.LEAF,i.rest?i.rot*0+i.s0*.3:i.rot,i.s0,2);break;case"fly":{let l=Ol(0,Ei(i.t*1.9+i.ph))*a*r;e.add(i.x,i.y,i.z,.028,.028,[2.6,3.4,.8],l*1.6,Se.GLOW),e.add(i.x,i.y,i.z,.24,.24,[.9,1.3,.3],l*.32,Se.GLOW);break}case"mote":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*i.a,Se.GLOW);break;case"mist":e.add(i.x,i.y,i.z,i.w,i.w*.55,i.c,i.a*a*r,Se.SMOKE,i.rot,i.s0);break;case"rain":e.add(i.x,i.y,i.z,.006,.28,[.35,.42,.5],.55,Se.SPARK,0,0,1,i.vx,i.vy,i.vz);break;case"ripple":this.D.add(i.x,i.z,i.w*(.3+n),i.w*(.3+n),i.c,(1-n)*.5,5);break;case"flare":e.add(i.x,i.y,i.z,i.w*(.5+n*.6),i.w*(.5+n*.6),i.c,(1-n)*(1-n),Se.FLARE,i.s0*6,i.s0);break;case"cut":{let l=1-(1-za(1,n*3.2))**3;e.add(i.x,i.y,i.z,i.w*(1-n)*1.4,i.L*l,i.c,(1-n)*(1-n)*1.3,Se.SPARK,0,0,1,i.dx,.35,i.dy);break}case"wind":{let o=-i.dz,h=i.dx,u=A=>{let g=A*1.35+i.ph,d=Ei(g)*.2+Ei(g*.43+1)*.26;return[i.ox+i.dx*A+o*d,i.y+Ei(g*.7)*.1,i.oz+i.dz*A+h*d]},f=n*4.6*1.55,p=Ei(za(1,n*1.05)*sr);for(let A=0;A<11;A++){let g=f-4.6*(A+1)/11,d=f-4.6*A/11;if(g<0)continue;let m=u(g),x=u(d),y=x[0]-m[0],v=x[1]-m[1],E=x[2]-m[2],C=Math.hypot(y,v,E)||1,_=Ei((A+.6)/11*sr);e.add((m[0]+x[0])/2,(m[1]+x[1])/2,(m[2]+x[2])/2,i.w*(.45+.55*_),C*.62,i.c,p*_*.62,Se.LINE,0,0,1,y/C,v/C,E/C)}break}case"ring":e.add(i.x,i.y,i.z,i.w*(.15+.85*(1-(1-n)*(1-n))),i.w*(.15+.85*(1-(1-n)*(1-n))),i.c,1-n,Se.RING,0,.1*(1-n)+.02);break;case"gring":{let l=i.w*(.1+.9*(1-(1-n)**2.4));this.D.add(i.x,i.z,l,l,i.c,1-n,5);break}case"heal":e.add(i.x,i.y,i.z,.03,.1,i.c,a*r,Se.SPARK,0,0,0),e.add(i.x,i.y,i.z,.1,.1,i.c,a*r*.3,Se.GLOW);break;case"shard":t&&t.add(i.m,i.x,i.y,i.z,{rx:i.rx,ry:i.ry,s:i.sc*(r<1?r:1),c:i.c});break}}}weather(t,e,i,n,r){let a=this.e.Q.parts,l=At.uWind.value,c=Ol(9,r*.55),o=()=>e.x+ct(-c*1.25,c*1.25),h=()=>e.z+ct(-c,c),u=l.x*l.z,f=l.y*l.z;if(t==="leaves"||t==="petals"){let p=kl[t],A=t==="petals";this.rate(t,(A?15:8)*a,i,()=>this.add({k:"leaf",sh:A?Se.PETAL:Se.LEAF,x:o()-u*5,y:e.y+ct(2.5,7.5),z:h()-f*5,vx:u*ct(1.2,2.6),vy:-ct(.5,.95),vz:f*ct(1.2,2.6),fl:ct(1.2,3),ph:ct(0,6),rot:ct(0,6),rv:ct(1.5,4),w:A?ct(.026,.04):ct(.04,.068),c:p[np(Ha()*p.length)],life:16,fi:.6,fo:.8}))}t==="embers"&&(this.rate("wemb",15*a,i,()=>this.add({k:"ember",x:o(),y:e.y+ct(0,2),z:h(),vx:u*1.2+ct(-.3,.3),vy:ct(.5,1.5),vz:f*1.2+ct(-.3,.3),w:ct(.011,.022),c:[3.2,1,.16],life:ct(2.5,5),fl:2,ph:ct(0,6),fi:.4})),this.rate("wash",12*a,i,()=>this.add({k:"leaf",x:o(),y:e.y+ct(3,7),z:h(),vx:u*1.6,vy:-ct(.3,.6),vz:f*1.6,fl:2.4,ph:ct(0,6),rot:ct(0,6),rv:ct(2,5),w:ct(.012,.028),c:kl.ash[np(Ha()*2)],life:13,fi:.6}))),t==="fireflies"&&this.rate("fly",5*a,i,()=>{let p=o(),A=h();this.add({k:"fly",x:p,y:this.e.world.hAt(p,A)+ct(.25,1.7),z:A,vx:ct(-.3,.3),vy:ct(-.05,.08),vz:ct(-.3,.3),fl:1.6,ph:ct(0,6),life:ct(5,10),fi:1,fo:1.5})}),(t==="dust"||t==="fireflies")&&this.rate("dust",7*a,i,()=>this.add({k:"mote",x:o(),y:e.y+ct(.3,3.5),z:h(),vx:ct(-.1,.1),vy:ct(-.05,.06),vz:ct(-.1,.1),fl:.7,ph:ct(0,6),w:ct(.012,.024),c:[.9,.75,.5],a:.35,life:ct(4,8),fi:1.5,fo:1.5})),t==="mist"&&this.rate("mist",1.1*a,i,()=>{let p=o()-u*6,A=h();this.add({k:"mist",x:p,y:this.e.world.hAt(p,A)+ct(.4,1.6),z:A,vx:u*ct(.5,1),vy:0,vz:f*ct(.5,1),w:ct(2.6,5.2),c:[.75,.82,.84],a:ct(.05,.1),life:ct(9,16),rot:ct(-.2,.2),rv:ct(-.03,.03),fi:3,fo:3})}),t==="rain"&&this.rate("rain",420*a,i,()=>{let p=ct(3,9);this.add({k:"rain",x:o()+1,y:e.y+p,z:h(),vx:u*2.5,vy:-17,vz:f*2.5,life:1.2})})}};var{sin:Qi,cos:lv,abs:sp,min:kh,max:BS,PI:Wa,hypot:hv,atan2:uv,exp:fv,floor:Gh}=Math,rp=1.6,ta=.1,ye=(s,t)=>s+Math.random()*(t-s),Gl=(s,t)=>{let e=Qi(s*127.1+t*311.7)*43758.5453;return e-Gh(e)};var qa={rag(s,t,e,i,n,r,a){let l=At.uWind.value,c=At.uGust.value,o=uv(l.x+c.x*2,l.y+c.y*2),h=kh(1.1,.25+l.z*.5+hv(c.x,c.y)*.5),u=Qi(s.time*2.3+r*6)*.5+Qi(s.time*5.1+r*9)*.22;s.pr.add("rag",e,i,n,{ry:r*6});let f=lv(r*6),p=Qi(r*6),A=.098*f-.004*p,g=-.098*p-.004*f;s.pr.add("ragc",e+A,i+1.43,n+g,{ry:o,rx:-h*(.75+.3*u),rz:.12*u})},bar(s,t,e,i,n){s.pr.add("bar",e,i,n,{ry:.16})},glint(s,t,e,i,n,r){let a=(s.time*.55+r)%1.4;if(a<.5){let l=Qi(a*2*Wa);s.ps.Q.add(e,i+.14,n,.16*l,.16*l,[2.2,1.9,1.2],l*.9,Se.FLARE,a*2),s.glow(e,i+.12,n,.34,[1.2,.95,.5],.28*l)}},prints(s,t,e,i,n){let r=s.ps.D,a=[.05,.034,.024];for(let l=0;l<30;l++){let c=Gl(l,3),o=n+1.1-Gh(l/5)*.62-Gl(l,1)*.3,h=e+(l%5-2)*.46+(Gl(l,2)-.5)*.3;for(let u of[-1,1])r.add(h+u*.085,o-(u>0?.28:0)+(c-.5)*.1,.055,.135,a,.62,3,Wa+(c-.5)*.3)}for(let l=0;l<9;l++){let c=l/8,o=e+2.35-c*1.5+Qi(c*5)*.1,h=n-2.6+c*1.9;r.add(o,h,.062,l%2?.24:.14,[.04,.026,.018],.85,3,.66),l>5&&r.add(o+.16,h+.02,.062,.14,[.04,.026,.018],.85,3,.66)}for(let l=0;l<7;l++){let c=e+2-l*.34,o=n+.5-l*.1;r.add(c,o+l%2*.15,.055,.13,[.04,.026,.018],.8,3,-1.8),r.add(c+.12,o+.06+l%2*.12,.034,.04,[.036,.024,.018],.9,1,l,2)}},pit(s,t,e,i,n){s.pr.add("pit",e,i,n,{ry:.08})},mound(s,t,e,i,n,r){s.pr.add("mound",e,i,n,{ry:(r-.5)*.16,s:t.s||1})},hearth(s,t,e,i,n,r,a){s.pr.add("hearth",e,i,n,{ry:r*6}),s.ps.fire("hm"+r,e,i+.14,n,.55,a),s.glow(e,i+.45,n,1,[1.5,.55,.14],.34),s.LL.push({id:"hm"+r,x:e,y:i+.85,z:n+.3,r:6.5,c:s.dim?[5.4,2.5,.85]:[2.6,1.2,.42],f:.4,pri:-3})},lamp(s,t,e,i,n,r){if(!s.dim)return;let a=s.env.part==="night"?1:.6,l=.94+.06*Qi(s.time*7+r*20)*Qi(s.time*3.1+r*9),c=i+2.02;s.ps.Q.add(e,c,n+.19,.15,.235,[2.3,1.42,.62],.8*a*l,Se.GLOW,1),s.glow(e,c,n+.1,.95,[1.4,.74,.28],.42*a*l),s.LL.push({id:"lp"+r,x:e,y:c-.25,z:n+.35,r:8.5,c:[11*a,6*a,2.3*a],f:.12,pri:-1})},cat(s,t,e,i,n){let r=Qi(s.time*1.9)*.012,a=Qi(s.time*.9)+Qi(s.time*2.3)*.5;s.pr.add("cat",e,i,n,{ry:.35,s:1+r}),s.pr.add("cattail",e-.06,i+.03,n-.16,{ry:.35+.28*a}),s.blob(e,n,.24,.42)},biwa(s,t,e,i,n){s.pr.add("bundle",e-.75,i,n-.1,{ry:-.5})},cloth(s,t,e,i,n){s.pr.add("laundry",e,i,n,{ry:-.12})},rice(s,t,e,i,n,r){s.pr.add("riceleaf",e,i,n,{ry:r*6}),s.pr.add("riceheap",e,i+.004,n,{ry:r*9,c:t.c.map(a=>a*1.22)}),s.blob(e,n,.26,.3)},kiln(s,t,e,i,n,r,a){s.pr.add("kiln",e,i,n),s.ps.rate("kl"+r,2.6*s.e.Q.parts,a,()=>s.ps.add({k:"smoke",x:e+ye(-.06,.06),y:i+1.35,z:n-1.02,vx:0,vy:ye(.7,1.1),vz:0,wd:.8,w:ye(.2,.34),gr:3.4,c:[.42,.42,.44],a:.3,life:ye(3.5,6),rot:ye(0,6),rv:ye(-.3,.3),fi:.5})),s.glow(e,i+.16,n+1.4,.42,[1.5,.5,.12],.3+.06*Qi(s.time*6)),s.dim&&s.LL.push({id:"kl"+r,x:e,y:i+.5,z:n+1.9,r:4,c:[2.6,1,.3],f:.4,pri:-2})},bench(s,t,e,i,n){s.pr.add("bench",e,i,n,{ry:.05})},slip(s,t,e,i,n,r){s.pr.add("slip",e,i+(t.h||0),n,{ry:.5+r}),qa.glint(s,t,e,i+(t.h||0),n,r)},offer(s,t,e,i,n){s.pr.add("offer",e,i,n,{ry:Wa})},altar(s,t,e,i,n,r,a){s.pr.add("altar",e,i,n),!(!t.lit||!t.lit())&&(s.ps.rate("al"+r,3.2*s.e.Q.parts,a,()=>s.ps.add({k:"smoke",x:e+ye(-.12,.12),y:i+.35,z:n-.1,vx:0,vy:ye(.8,1.15),vz:0,wd:.35,w:ye(.12,.22),gr:2.4,c:[.92,.92,.9],a:.34,life:ye(3.2,5),rot:ye(0,6),rv:ye(-.3,.3),fi:.4})),s.glow(e,i+.5,n+.1,1.5,[1.35,1,.55],.3+.08*Qi(s.time*1.7)),qa.glint(s,t,e-.22,i+.2,n+.22,r),qa.glint(s,t,e+.25,i+.25,n+.1,r+.7),s.LL.push({id:"al"+r,x:e,y:i+1.1,z:n+.5,r:5.5,c:[3.2,2.3,1.2],f:.05,pri:-3}))},shrine(s,t,e,i,n){s.pr.add("shrine",e,i,n,{ry:Wa})},jizo(s,t,e,i,n){s.pr.add("jizo",e,i,n)},camstone(s,t,e,i,n){s.pr.add("camstone",e,i,n,{ry:.3})},desk(s,t,e,i,n){s.pr.add("desk",e,i,n)},nails(s,t,e,i,n,r){s.pr.add("nails",e,i,n);let a=(s.time*.4+r)%1;a<.3&&s.ps.Q.add(e+(r>.5?.15:-.15),i+.012,n+.1,.05,.05,[1.6,1.5,1.3],Qi(a/.3*Wa)*.5,Se.FLARE,1)},bowl(s,t,e,i,n){s.pr.add("cbowl",e,i+(t.h||0),n)},cache(s,t,e,i,n){s.pr.add("cache",e,i,n,{ry:.3})},smoke(s,t,e,i,n,r,a){s.ps.rate("sk"+r,1.8*s.e.Q.parts,a,()=>s.ps.add({k:"smoke",x:e+ye(-.1,.1),y:i+(t.h||0),z:n,vx:0,vy:ye(.6,1),vz:0,wd:.9,w:ye(.22,.36),gr:3.4,c:[.55,.56,.6],a:.24,life:ye(4,7),rot:ye(0,6),rv:ye(-.3,.3),fi:.8}))}};function ap(s,t){let e=typeof MARKS<"u"&&MARKS[G.map.id];if(s.dim=!!(s.env.part&&s.env.part!=="day")||G.map.dark>.3,G.campfire&&qa.hearth(s,null,G.campfire.x*ta,s.e.world.hAt(G.campfire.x*ta,G.campfire.y*ta),G.campfire.y*ta,.37,t),!!e)for(let i of e){let n=i.x,r=i.y;if(i.pos){if(i.cond&&!i.cond())continue;[n,r]=i.pos()}let a=n*rp,l=r*rp;if(sp(a-s.f.x)>25||sp(l-s.f.z)>21||i.cond&&!i.cond())continue;let c=qa[i.k];c&&c(s,i,a,s.e.world.hAt(a,l),l,Gl(n,r),t)}}var $r={x:0,y:0};function op(s,t){let e=typeof Lead<"u"?Lead:null,i=e&&e.d,n=i?kh(1,(5-e.on)*1.2)*kh(1,e.on*.8):0,r=1-fv(-2.2*t),a=At.uGust.value;if($r.x+=((i?i[0]*n:0)-$r.x)*r,$r.y+=((i?i[1]*n:0)-$r.y)*r,a.x=$r.x*1.15,a.y=$r.y*1.15,a.z=(a.z+t*5.4)%(Math.PI*200),!i||n<.15)return;let l=G.pl.x*ta,c=G.pl.y*ta,o=s.e.world,h=s.e.Q.parts,u=-i[1],f=i[0],p=Parts.kind==="petals"?"petals":Parts.kind==="embers"?"ash":"leaves",A=kl[p];s.ps.rate("gleaf",44*h*n,t,()=>{let g=ye(-6,2.5),d=ye(-1,1)*1.9,m=l+i[0]*g+u*d,x=c+i[1]*g+f*d;s.ps.add({k:"leaf",sh:p==="petals"?Se.PETAL:Se.LEAF,x:m,y:o.hAt(m,x)+ye(.35,1.9),z:x,vx:i[0]*ye(5.5,8),vy:ye(-.1,.35),vz:i[1]*ye(5.5,8),fl:1.6,ph:ye(0,6),rot:ye(0,6),rv:ye(2,5),w:ye(.075,.125),c:A[Gh(Math.random()*A.length)].map(y=>y*1.5),life:ye(1.6,2.6),fi:.25,fo:.7})}),s.ps.rate("gline",5.6*n,t,()=>{let g=ye(-3.5,1),d=ye(-1,1)*3.6,m=l+i[0]*g+u*d,x=c+i[1]*g+f*d;s.ps.add({k:"wind",x:m,y:o.hAt(m,x)+ye(.6,2),z:x,ox:m,oz:x,ph:ye(0,6),dx:i[0],dz:i[1],vx:0,vy:0,vz:0,w:ye(.022,.075),c:s.dim?[.62,.7,.86]:[1.15,1.12,1.02],life:ye(1,1.5)})})}var{sin:ea,cos:ia,sqrt:na,abs:dv,min:ra,max:Ka,PI:Ql,atan2:DS,hypot:Rn,exp:pv}=Math,nn=(s,t,e)=>(e=ra(1,Ka(0,(e-s)/(t-s))),e*e*(3-2*e)),Ie=(s,t,e,i)=>t+(s-t)*pv(-e*i),Dn=s=>(s=(s+Ql)%(2*Ql),s<0?s+Ql:s-Ql);function Je(s,t,e,i,n,r){let a=e[i],l=e[i+1],c=e[i+2],o=e[i+3],h=n[r],u=n[r+1],f=n[r+2],p=n[r+3];s[t]=o*h+a*p+l*f-c*u,s[t+1]=o*u-a*f+l*p+c*h,s[t+2]=o*f+a*u-l*h+c*p,s[t+3]=o*p-a*h-l*u-c*f}function pi(s,t,e,i,n,r,a){let l=s[t],c=s[t+1],o=s[t+2],h=s[t+3],u=2*(c*n-o*i),f=2*(o*e-l*n),p=2*(l*i-c*e);r[a]=e+h*u+c*p-o*f,r[a+1]=i+h*f+o*u-l*p,r[a+2]=n+h*p+l*f-c*u}function le(s,t,e,i){let n=ea(i/2),r=Rn(s,t,e)||1;return[s/r*n,t/r*n,e/r*n,ia(i/2)]}function zl(s,t,e,i,n,r){let a=Rn(s,t,e)||1,l=Rn(i,n,r)||1;s/=a,t/=a,e/=a,i/=l,n/=l,r/=l;let c=s*i+t*n+e*r;if(c<-.9999){let A=0,g=-e,d=t;Rn(g,d)<.1&&(A=e,g=0,d=-s);let m=Rn(A,g,d);return[A/m,g/m,d/m,0]}let o=t*r-e*n,h=e*i-s*r,u=s*n-t*i,f=1+c,p=Rn(o,h,u,f);return[o/p,h/p,u/p,f/p]}function aa(s,t,e){let i=s[0],n=s[1],r=s[2],a=t[0],l=t[1],c=t[2],o=e[0],h=e[1],u=e[2],f=i+l+u,p;return f>0?(p=.5/na(f+1),[(c-h)*p,(o-r)*p,(n-a)*p,.25/p]):i>l&&i>u?(p=2*na(1+i-l-u),[.25*p,(a+n)/p,(o+r)/p,(c-h)/p]):l>u?(p=2*na(1+l-i-u),[(a+n)/p,.25*p,(h+c)/p,(o-r)/p]):(p=2*na(1+u-i-l),[(o+r)/p,(h+c)/p,.25*p,(n-a)/p])}var sa=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Bn=s=>{let t=Rn(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]};function Xa(s,t){let e=Bn(s),i=t.slice(),n=i[0]*e[0]+i[1]*e[1]+i[2]*e[2];return i=Bn([i[0]-e[0]*n,i[1]-e[1]*n,i[2]-e[2]*n]),aa(sa(e,i),e,i)}function zh(s,t,e,i,n,r,a){let l=n[r],c=n[r+1],o=n[r+2],h=n[r+3],u=e[i],f=e[i+1],p=e[i+2],A=e[i+3];u*l+f*c+p*o+A*h<0&&(l=-l,c=-c,o=-o,h=-h);let g=u+(l-u)*a,d=f+(c-f)*a,m=p+(o-p)*a,x=A+(h-A)*a,y=1/(na(g*g+d*d+m*m+x*x)||1);s[t]=g*y,s[t+1]=d*y,s[t+2]=m*y,s[t+3]=x*y}var en=class{constructor(){this.q=new Float32Array(128),this.t=new Float32Array(3);for(let t=3;t<128;t+=4)this.q[t]=1}copy(t){return this.q.set(t.q),this.t.set(t.t),this}blend(t,e,i){if(e<=0)return this;for(let r=0;r<32;r++){let a=i?e*i[r]:e;a>0&&zh(this.q,r*4,this.q,r*4,t.q,r*4,a)}let n=i?e*i[0]:e;for(let r=0;r<3;r++)this.t[r]+=(t.t[r]-this.t[r])*n;return this}},Hl=class{constructor(t){this.bn=t.meta.bones,this.par=t.meta.parent,this.hip=t.meta.hip,this.bi={},this.bn.forEach((i,n)=>this.bi[i]=n),this.c={};for(let i in t.meta.clips){let n=t.meta.clips[i],r=t.arr(n.q),a=t.arr(n.t),l=new Float32Array(r.length),c=new Float32Array(a.length);for(let o=0;o<l.length;o++)l[o]=r[o]/32767;for(let o=0;o<c.length;o++)c[o]=a[o]/1e4;this.c[i]={q:l,t:c,n:n.n,d:n.d,loop:n.loop}}let e=this.bi;this.mUp=new Float32Array(32);for(let i of this.bn)this.mUp[e[i]]=/thigh|calf|foot|ball|pelvis/.test(i)?0:i==="spine_01"?.45:i==="spine_02"?.8:1;this.mArmL=new Float32Array(32),this.mArmR=new Float32Array(32);for(let i of this.bn)/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_l$/.test(i)&&(this.mArmL[e[i]]=1),/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_r$/.test(i)&&(this.mArmR[e[i]]=1)}sample(t,e,i,n){let r=this.c[t];if(!r)throw new Error("clip "+t);let a;n!=null?a=(n-Math.floor(n))*(r.n-1):r.loop?a=(e/r.d%1+1)%1*(r.n-1):a=ra(Ka(0,e/r.d),1)*(r.n-1);let l=ra(r.n-1,Math.floor(a)),c=ra(r.n-1,l+1),o=a-l,h=l*32*4,u=c*32*4;for(let f=0;f<128;f+=4)zh(i.q,f,r.q,h+f,r.q,u+f,o);for(let f=0;f<3;f++)i.t[f]=r.t[l*3+f]*(1-o)+r.t[c*3+f]*o;return i}},Vl=class{constructor(t,e){this.cl=t;let i=this.bi=t.bi;this.inv=new Float32Array(e.inv),this.leg=e.leg,this.ks=e.leg/t.hip,this.h=e.height,this.off=new Float32Array(96);let n=[],r=[];for(let a=0;a<32;a++){let l=this.inv,c=a*16,o=[l[c],l[c+1],l[c+2],l[c+4],l[c+5],l[c+6],l[c+8],l[c+9],l[c+10]],h=[l[c+12],l[c+13],l[c+14]];n.push(o),r.push([-(o[0]*h[0]+o[1]*h[1]+o[2]*h[2]),-(o[3]*h[0]+o[4]*h[1]+o[5]*h[2]),-(o[6]*h[0]+o[7]*h[1]+o[8]*h[2])])}this.P=r;for(let a=0;a<32;a++){let l=t.par[a],c=l<0?r[a]:[r[a][0]-r[l][0],r[a][1]-r[l][1],r[a][2]-r[l][2]];if(l<0){this.off.set(c,a*3);continue}let o=n[l];for(let h=0;h<3;h++)this.off[a*3+h]=o[h]*c[0]+o[3+h]*c[1]+o[6+h]*c[2]}this.len={};for(let a of"lr")this.len["a"+a]=Rn(...this.off.subarray(i["lowerarm_"+a]*3,i["lowerarm_"+a]*3+3)),this.len["b"+a]=Rn(...this.off.subarray(i["hand_"+a]*3,i["hand_"+a]*3+3))}};function hp(s,t){let e={},i=new oa(t),n=new en;for(let r of["walk","jog","sprint","crwalk","formal","carry","push"]){let a=s.c[r];if(!a)continue;let l=60,c=0,o=0,h=[[],[]],u=[[],[]];for(let f=0;f<=l;f++)s.sample(r,0,n,f/l*.9999),i.solve(n,0,0,0,0),["ball_l","ball_r"].forEach((p,A)=>{h[A].push(i.pw[s.bi[p]*3+2]),u[A].push(i.pw[s.bi[p]*3+1])});for(let f of[0,1]){let p=ra(...u[f]);for(let A=0;A<l;A++)if(u[f][A]<p+.035){let g=-(h[f][A+1]-h[f][A])*l/a.d;g>.2&&(c+=g,o++)}}e[r]=c/Ka(1,o)/t.ks}return e}var oa=class{constructor(t){this.rig=t,this.qw=new Float32Array(168),this.pw=new Float32Array(126),this.m=new Float32Array(504),this.qr=new Float32Array([0,0,0,1]),this.root=new Float32Array(3)}solve(t,e,i,n,r){let{par:a}=this.rig.cl,l=this.rig.off,c=this.qw,o=this.pw,h=this.qr;h[0]=0,h[1]=ea(r/2),h[2]=0,h[3]=ia(r/2),this.root[0]=e,this.root[1]=i,this.root[2]=n;let u=this.rig.ks;Je(c,0,h,0,t.q,0),pi(h,0,l[0]+t.t[0]*u,l[1]+t.t[1]*u,l[2]+t.t[2]*u,o,0),o[0]+=e,o[1]+=i,o[2]+=n;for(let f=1;f<32;f++){let p=a[f];Je(c,f*4,c,p*4,t.q,f*4),pi(c,p*4,l[f*3],l[f*3+1],l[f*3+2],o,f*3),o[f*3]+=o[p*3],o[f*3+1]+=o[p*3+1],o[f*3+2]+=o[p*3+2]}}sub(t,e){let{par:i}=this.rig.cl,n=this.rig.off,r=this.qw,a=this.pw;this._d||(this._d=new Uint8Array(32));let l=this._d;l.fill(0),l[e]=1;for(let c=e+1;c<32;c++){let o=i[c];l[o]&&(l[c]=1,Je(r,c*4,r,o*4,t.q,c*4),pi(r,o*4,n[c*3],n[c*3+1],n[c*3+2],a,c*3),a[c*3]+=a[o*3],a[c*3+1]+=a[o*3+1],a[c*3+2]+=a[o*3+2])}}turn(t,e,i){let n=new Float32Array(4);Je(n,0,i,0,this.qw,e*4),this.qw.set(n,e*4),this.sub(t,e)}armIK(t,e,i,n,r,a){if(r<=.001)return;let l=this.rig.bi,c=l["upperarm_"+e],o=l["lowerarm_"+e],h=l["hand_"+e],u=this.pw,f=this.qw,p=Qh[e],A=new Float32Array(4),g=new Float32Array(4);Je(A,0,n,0,p.qi,0),zh(g,0,f,h*4,A,0,r);let d=[0,0,0];pi(g,0,p.o[0],p.o[1],p.o[2],d,0);let m=[0,0,0];pi(f,h*4,p.o[0],p.o[1],p.o[2],m,0);let x=u[h*3]+(i[0]-d[0]-u[h*3])*r,y=u[h*3+1]+(i[1]-d[1]-u[h*3+1])*r,v=u[h*3+2]+(i[2]-d[2]-u[h*3+2])*r,E=[u[c*3],u[c*3+1],u[c*3+2]],C=this.rig.len["a"+e],_=this.rig.len["b"+e],S=[x-E[0],y-E[1],v-E[2]],D=Rn(...S),T=(C+_)*.998;D>T&&(S=S.map(U=>U*T/D),D=T);let R=S.map(U=>U/(D||1)),L;a?(L=[0,0,0],pi(this.qr,0,a[0],a[1],a[2],L,0)):L=[u[o*3]-E[0],u[o*3+1]-E[1],u[o*3+2]-E[2]];let F=L[0]*R[0]+L[1]*R[1]+L[2]*R[2];L=Bn([L[0]-R[0]*F,L[1]-R[1]*F,L[2]-R[2]*F]);let b=ra(1,Ka(-1,(C*C+D*D-_*_)/(2*C*D))),N=na(1-b*b),V=[E[0]+(R[0]*b+L[0]*N)*C,E[1]+(R[1]*b+L[1]*N)*C,E[2]+(R[2]*b+L[2]*N)*C],Q=zl(u[o*3]-E[0],u[o*3+1]-E[1],u[o*3+2]-E[2],V[0]-E[0],V[1]-E[1],V[2]-E[2]);this.turn(t,c,Q),Q=zl(u[h*3]-u[o*3],u[h*3+1]-u[o*3+1],u[h*3+2]-u[o*3+2],E[0]+S[0]-u[o*3],E[1]+S[1]-u[o*3+1],E[2]+S[2]-u[o*3+2]),this.turn(t,o,Q),f.set(g,h*4),this.sub(t,h)}gripWorld(t,e,i){let n=this.rig.bi["hand_"+t],r=Qh[t];Je(i,0,this.qw,n*4,r.q,0),pi(this.qw,n*4,r.o[0],r.o[1],r.o[2],e,0),e[0]+=this.pw[n*3],e[1]+=this.pw[n*3+1],e[2]+=this.pw[n*3+2]}setExtra(t,e,i,n=1){this.qw.set(i,t*4),this.pw.set(e,t*3),cp(this.m,t*12,i,0,e[0],e[1],e[2],n)}palette(){let t=this.m,e=this.rig.inv,i=Av;for(let n=0;n<32;n++){cp(i,0,this.qw,n*4,this.pw[n*3],this.pw[n*3+1],this.pw[n*3+2],1);let r=n*16,a=n*12;for(let l=0;l<3;l++){let c=i[l*4],o=i[l*4+1],h=i[l*4+2],u=i[l*4+3];t[a+l*4]=c*e[r]+o*e[r+1]+h*e[r+2],t[a+l*4+1]=c*e[r+4]+o*e[r+5]+h*e[r+6],t[a+l*4+2]=c*e[r+8]+o*e[r+9]+h*e[r+10],t[a+l*4+3]=c*e[r+12]+o*e[r+13]+h*e[r+14]+u}}}face(t,e,i){let n=this.m,r=t*12;if(!e||!i){for(let m=34;m<42;m++)for(let x=0;x<12;x++)n[m*12+x]=n[r+x];return}let a=(m,x,y,v,E,C,_,S,D,T,R,L,F)=>{let b=m*12;for(let N=0;N<3;N++){let V=n[r+N*4],Q=n[r+N*4+1],U=n[r+N*4+2];n[b+N*4]=V*x+Q*E+U*S,n[b+N*4+1]=V*y+Q*C+U*D,n[b+N*4+2]=V*v+Q*_+U*T,n[b+N*4+3]=V*R+Q*L+U*F+n[r+N*4+3]}},l=(m,x,y,v)=>a(m,x,0,0,0,1,0,0,0,1,0,y,v),c=e.jaw,o=c[2]*i.jaw,h=ia(o),u=ea(o);a(34,1,0,0,0,h,-u,0,u,h,0,c[0]-h*c[0]+u*c[1],c[1]-u*c[0]-h*c[1]),l(35,1,e.lidU[0]*i.lu,e.lidU[1]*i.lu),l(36,1,e.lidD[0]*i.ld,0),l(37,1-.1*Ka(0,-i.bi),e.browI[0]*i.bi,0),l(38,1,e.browO[0]*i.bo,0),l(39,1+e.mouth[0]*i.mo,e.mouth[1]*i.mo,e.mouth[2]*dv(i.mo));let f=ia(i.ey),p=ea(i.ey),A=ia(i.ep),g=ea(i.ep),d=e.eye;for(let m=0;m<2;m++){let x=d[m*3],y=d[m*3+1],v=d[m*3+2],E=f,C=p*g,_=p*A,S=A,D=-g,T=-p,R=f*g,L=f*A;a(40+m,E,C,_,0,S,D,T,R,L,x-E*x-C*y-_*v,y-S*y-D*v,v-T*x-R*y-L*v)}}attach(t,e,i,n){let r=this.m,a=e*12,l=[0,0,0];for(let p=0;p<3;p++)l[p]=r[a+p*4]*i[0]+r[a+p*4+1]*i[1]+r[a+p*4+2]*i[2]+r[a+p*4+3];let c=e*16,o=this.rig.inv,h=aa([o[c],o[c+1],o[c+2]],[o[c+4],o[c+5],o[c+6]],[o[c+8],o[c+9],o[c+10]]),u=new Float32Array(4),f=new Float32Array(4);Je(u,0,this.qw,e*4,h,0),Je(f,0,u,0,n,0),this.setExtra(t,l,f)}},lp={agura:{h:.15,z:-.1,T:[[.8,-.085,.6],[.8,-.085,.6]],C:[[-.93,-.11,.2],[-.9,-.07,.02]],ft:[.95,.95],hand:[[.29,.27,.2],[-.29,.27,.2]],pitch:.13},seiza:{h:.285,z:-.16,T:[[.17,-.42,.9],[.17,-.42,.9]],C:[[-.06,-.035,-1],[-.06,-.035,-1]],ft:[1.35,1.35],hand:[[.085,.335,.235],[-.085,.335,.235]],pitch:.03},tatehiza:{h:.15,z:-.08,T:[[.62,-.085,.78],[.16,.7,.72]],C:[[-.97,-.1,-.22],[-.02,-.98,-.06]],ft:[.95,.02],hand:[[.27,.27,.2],[-.1,.56,.25]],pitch:.15}};function up(s,t){let e=s.bi,i=t.off,n=s.par,r=new oa(t),a=new en,l=s.c.idle,c=25,o=t.inv,h=m=>{let x=m*16;return aa([o[x],o[x+4],o[x+8]],[o[x+1],o[x+5],o[x+9]],[o[x+2],o[x+6],o[x+10]])},u=(m,x)=>[m[0]-x[0],m[1]-x[1],m[2]-x[2]],f=(m,x)=>{let y=m[0]*x[0]+m[1]*x[1]+m[2]*x[2];return Bn([m[0]-x[0]*y,m[1]-x[1]*y,m[2]-x[2]*y])},p=m=>[-m[0],-m[1],-m[2],m[3]],A=(m,x)=>{let y=[0,0,0,0];return Je(y,0,m,0,x,0),y},g=(m,x)=>aa(sa(m,x),m,x),d=t.ks;for(let m in lp){let x=lp[m],y=new Float32Array(c*32*4),v=new Float32Array(c*3);for(let E=0;E<c;E++){s.sample("idle",l.d*E/(c-1)*.9999,a),a.t[1]=(x.h*d-i[1])/t.ks,a.t[0]=0,a.t[2]=(x.z*d-i[2])/t.ks;let C=h(e.pelvis);for(let T=0;T<4;T++)a.q[T]=C[T];r.solve(a,0,0,0,0);let _=e.spine_01,S=e.neck_01,D=Math.atan2(r.pw[S*3+2]-r.pw[_*3+2],r.pw[S*3+1]-r.pw[_*3+1]);E||(x.dl=x.pitch-D),r.turn(a,_,le(1,0,0,x.dl*.5)),r.turn(a,e.spine_02,le(1,0,0,x.dl*.5)),["l","r"].forEach((T,R)=>{let L=R?-1:1,F=Bn([x.T[R][0]*L,x.T[R][1],x.T[R][2]]),b=Bn([x.C[R][0]*L,x.C[R][1],x.C[R][2]]),N=e["thigh_"+T],V=e["calf_"+T],Q=e["foot_"+T],U=e["ball_"+T],k=Bn(u(t.P[V],t.P[N])),W=f([0,0,1],k),K=Bn(u(t.P[Q],t.P[V])),lt=f([0,0,1],K),ut=f([-b[0],-b[1],-b[2]],F),q=sa(F,ut),at=Bn(sa(q,b)),ht=(ft,Tt)=>{let wt=A(Tt,h(ft));r.qw.set(wt,ft*4),r.sub(a,ft)},rt=A(g(F,ut),p(g(k,W))),Z=A(g(b,f(at,b)),p(g(K,lt)));ht(N,rt),ht(V,Z),ht(Q,A(le(q[0],q[1],q[2],-x.ft[R]),Z)),U!=null&&ht(U,A(le(q[0],q[1],q[2],-x.ft[R]),Z))}),["l","r"].forEach((T,R)=>{let L=R?-1:1,F=x.hand[R],b=R?[0,1,0]:[0,-1,0],N=Bn([-.38*L,-.22,.86]),V=f(b,N),Q=aa(V,N,sa(V,N)),U=Qh[T],k=new Float32Array(4),W=[0,0,0];Je(k,0,Q,0,U.q,0),pi(Q,0,U.o[0],U.o[1],U.o[2],W,0),r.armIK(a,T,[F[0]*d+W[0],F[1]*d+W[1],F[2]*d+W[2]],k,1,[L*.8,-.55,-.35])});for(let T=0;T<32;T++){let R=n[T],L=R<0?[...r.qw.subarray(T*4,T*4+4)]:A(p([...r.qw.subarray(R*4,R*4+4)]),[...r.qw.subarray(T*4,T*4+4)]);y.set(L,(E*32+T)*4)}v.set(a.t,E*3)}s.c[m]={q:y,t:v,n:c,d:l.d*1.5,loop:!0}}}var Av=new Float32Array(12);function cp(s,t,e,i,n,r,a,l){let c=e[i],o=e[i+1],h=e[i+2],u=e[i+3];s[t]=(1-2*(o*o+h*h))*l,s[t+1]=2*(c*o-h*u)*l,s[t+2]=2*(c*h+o*u)*l,s[t+3]=n,s[t+4]=2*(c*o+h*u)*l,s[t+5]=(1-2*(c*c+h*h))*l,s[t+6]=2*(o*h-c*u)*l,s[t+7]=r,s[t+8]=2*(c*h-o*u)*l,s[t+9]=2*(o*h+c*u)*l,s[t+10]=(1-2*(c*c+o*o))*l,s[t+11]=a}var Qh=(()=>{let s=(t,e)=>{let i=ia(e),n=ea(e),r=[0,n,i],a=[0,i,-n],l=sa(r,a),c=new Float32Array(aa(l,r,a));return{o:[t*-.026,.092,.004],q:c,qi:new Float32Array([-c[0],-c[1],-c[2],c[3]])}};return{r:s(1,.3),l:s(-1,.1)}})();var{sin:Pe,cos:pn,abs:Rs,min:ei,max:wi,PI:fp,hypot:Si,exp:Hh,atan2:gp}=Math,Kl=s=>{let t=new zt(s);return[t.r,t.g,t.b]},mv=["c99a78","2b2f3a","333b4c","5a5e68","3a3230","6a665e","24242a","17120f","7a1c18","a8925e","2c241e","1c1c20","6a1a18","a8803c","7a7466","4a4238","c4c8cc","4a4a52","1c1c26","1a1416"];var la={ren:{m:"ren",w:"nin",sh:"nins",st:"one",scarf:"9c1f1a",pal:{12:"9c1f1a",19:"16161c"}},yuki:{m:"yuki",w:"nin",sh:"nins",st:"one",pal:{4:"8a8a94",18:"3a2238",19:"1a141c"}},yuki_mask:{m:"yuki_mask",w:"nin",sh:"nins",st:"one",scarf:"5a1a30",sl:.7,pal:{12:"5a1a30",18:"3a2238",19:"1a141c"}},sota:{m:"sota",w:"kat",sh:"kats",st:"two",pal:{18:"24304a",19:"1c2438"}},gonbei:{m:"gonbei"},villager:{m:"man"},villager2:{m:"man",pal:{1:"3c4a48",2:"5a7a70",3:"b0a890",4:"2a2a24",7:"2a2320"}},informant:{m:"man",pal:{1:"3a3844",2:"62607a",3:"9a96a4",4:"8a3a2c"}},woman:{m:"woman"},woman2:{m:"haru",pal:{2:"4a5c78",3:"c8c0ac",4:"7a5a34",5:"8c8674"}},innkeep:{m:"innkeep"},haru:{m:"haru"},mother:{m:"mother"},miko:{m:"miko"},clerk:{m:"clerk"},hoshi:{m:"hoshi",blind:1},kasafoe:{m:"pilgrim",w:"nin",st:"one",pal:{18:"5a3c22",19:"3a2414",16:"c0c4ca"}},gunboy:{m:"youth",w:"gun",st:"gun",pal:{16:"6a6c74",17:"8a6c34",19:"5a3420",18:"b8a070"}},oldwoman:{m:"oldwoman",hunch:.62},child:{m:"child"},merchant:{m:"merchant"},smith:{m:"smith",w:"hammer",st:"tool",pal:{15:"6e4e34",19:"6a4a2c",17:"3a3a40"}},priest:{m:"priest"},monk_npc:{m:"pilgrim",w:"staff",st:"pole",pal:{17:"a08040",19:"5a3c22"}},magistrate:{m:"magistrate"},ashigaru:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gate_guard:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gunner:{m:"ashigaru",w:"gun",st:"gun",pal:{2:"5a4a34",1:"463a2c",12:"3a4a6a",16:"6a6c74",17:"8a6c34",19:"5a3420",18:"b8a070"}},bandit:{m:"bandit",w:"kat",st:"one",pal:{18:"3a2c1c",17:"4a3c28",16:"a8aaa8"}},looter:{m:"bandit",w:"kama",st:"one",pal:{1:"3e3c34",2:"5e5a48",3:"3c382e",8:"4a4a44",15:"3c382e",19:"4a3624",16:"a0a2a0"}},tozo:{m:"tozo",w:"kanabo",st:"great",pal:{16:"6c6a68",17:"4a4038",18:"5a2a1a",19:"2e2018"}},ronin:{m:"kasaman",w:"kat",sh:"kats",st:"two",pal:{18:"22222c",19:"141418"}},crow:{m:"crow",w:"nin",sh:"nins",st:"one",pal:{18:"14141a",19:"101014",16:"9aa0a8"}},crow2:{m:"crow2",w:"nin",sh:"nins",st:"one",pal:{18:"5a1212",19:"101014",16:"a8acb4"}},shadow:{m:"crow",w:"nin",st:"one",ghost:1,pal:{0:"4a4450",1:"0e0e16",2:"101018",3:"16161f",4:"26263a",5:"14141c",6:"0c0c12",11:"0c0c14",12:"2a2a44",14:"0e0e16",16:"8a90c0"}},samurai:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{18:"3a1414",19:"3a1010",17:"a8803c"}},oda_officer:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{1:"2c2240",2:"4a3660",3:"c8bcd0",11:"1c1c24",12:"5a4a8a",13:"b89a40",18:"2a2040",19:"1c1428"}},monk:{m:"monk",w:"naginata",st:"pole",pal:{18:"4a2a18",19:"2a140c",17:"8a6a34"}},hanzaki:{m:"hanzaki",w:"nodachi",st:"great",pal:{18:"3a1010",17:"6a6258",19:"18141a"}},gensai:{m:"gensai",w:"kat",sh:"kats",st:"two",pal:{18:"4a0f1a",17:"b8903e",19:"2a0810",16:"d8dce4"}},dead:{m:"man"},cook:{m:"man",pal:{1:"34363c",2:"4e5058",3:"a8a294",4:"1c1c20",7:"1a1614"}},traveller:{m:"haru",pal:{2:"a89a78",3:"d8ccb0",4:"8a3a2c",5:"8c8674"}},shopwife:{m:"mother",pal:{2:"5a4a6a"}},boy:{m:"child",pal:{1:"3a4a5a",2:"5a7088",3:"b8b0a0",4:"7a5a34"}},girl:{m:"child",pal:{1:"7a3a30",2:"a85444",3:"d0c0a0",4:"3a3a4a"}},teagirl:{m:"woman",pal:{1:"3a5a5a",2:"5a8480",3:"d0c8b0",4:"8a3a2c",5:"a08c6a"}},ronin2:{m:"kasaman",pal:{1:"4a4438",2:"6a604c"}},farmer:{m:"man",pal:{1:"4c4636",2:"6e6a4e",3:"b4a684",4:"4a5a62",7:"3a2e22"}},carpenter:{m:"man",pal:{1:"3a4a58",2:"54708a",3:"b8ac90",4:"6a3a24",7:"2a221c"}},striker:{m:"man",pal:{1:"3c3028",2:"5c4a3a",3:"8a7c66",4:"1e1c1c",7:"1c1714"}},carver:{m:"hoshi",blind:1,hold:0},sweeper:{m:"woman",w:"broom",st:"tool",pal:{1:"5a4636",2:"7d6448",3:"b8a88a",4:"3c4a5a",5:"8a7a62",18:"a8905a",19:"8a6a3c"}},chopper:{m:"man",w:"axe",st:"tool",pal:{1:"4a3a2a",2:"7a6042",3:"a89a7c",4:"3a3026",7:"2c241c",16:"8a8c8e",19:"7a5a38"}},reaper:{m:"haru",w:"kama",pal:{2:"56684c",3:"c4b890",4:"8a4a34",5:"9a9070",16:"a8aaa8",19:"6a4a2c"}},reaper2:{m:"man",w:"kama",pal:{1:"4c4636",2:"6e6a4e",3:"b4a684",4:"4a5a62",7:"3a2e22",16:"a8aaa8",19:"6a4a2c"}},porter:{m:"man",pal:{1:"3a4656",2:"4c6078",3:"a8a08c",4:"7a3a2a",7:"241e1a"}},porter2:{m:"man",pal:{1:"5a4a3a",2:"8a5c3c",3:"b0a48c",4:"2e3c34",7:"2a221c"}},seller:{m:"oldwoman",hunch:.8,pal:{1:"54463c",2:"6a5a66",3:"b8ac98",4:"4a4a3a"}},buyer:{m:"woman",pal:{1:"4a5a50",2:"8a4038",3:"c8b896",4:"3a3a4a",5:"a08c6a"}}},gv={agura:1,seiza:1,tatehiza:1},xv={woman:1,haru:1,mother:1,innkeep:1,miko:1,clerk:1,hoshi:1,merchant:1,priest:1,oldwoman:1,magistrate:1,pilgrim:1},vv={woman:1,oldwoman:1,haru:1,mother:1,innkeep:1,miko:1},_v=[[5,.5,.62,.7,0,.45,0],[11,.8,.95,.35,.5,.12,0],[7,.55,.62,.7,.6,.05,0],[4,.9,.72,.7,0,0,0],[3,.35,.42,1,0,0,0],[3,.45,.5,1,0,0,1],[6,1,.95,.4,0,.3,0],[6,.9,.55,.9,0,.1,0],[3,.8,.7,.6,0,0,0],[1,0,.16,1.2,0,0,0],[8,1,.85,.45,.2,0,0],[6,1,.95,.2,.16,.2,0]],ar=`
#ifndef RIB
in vec3 position; in vec3 normal; in vec4 color; in vec4 aW; in uvec4 aJ; in uvec4 aM; uniform vec4 uB[${126}]; uniform vec3 uPal[20]; uniform vec3 uTie;
#else
in vec3 position; in vec3 normal; in vec4 color; uniform vec3 uRib; uniform float uRibM;
#endif
uniform vec4 uLag; out vec3 vP; out vec3 vN; out vec3 vL; out vec3 vBN; out vec4 vC; flat out int vM; out vec3 vF; flat out int vK;
void main(){ vF=vec3(0.); vK=0;
#ifndef RIB
  ivec4 j=ivec4(aJ)*3; vec4 r0=uB[j.x]*aW.x+uB[j.y]*aW.y+uB[j.z]*aW.z+uB[j.w]*aW.w, r1=uB[j.x+1]*aW.x+uB[j.y+1]*aW.y+uB[j.z+1]*aW.z+uB[j.w+1]*aW.w, r2=uB[j.x+2]*aW.x+uB[j.y+2]*aW.y+uB[j.z+2]*aW.z+uB[j.w+2]*aW.w;
  vec4 q=vec4(position,1.); vec3 p=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vec3 n=normalize(vec3(dot(r0.xyz,normal),dot(r1.xyz,normal),dot(r2.xyz,normal))); float s=aM.w==132u?0.:float(aM.z)/255.;
  if(s>0.){ vec3 w=windAt(p); float f=sin(uTime*4.3+position.x*9.+position.y*7.+uB[0].w*3.)*.5+.5; vec3 o=uLag.xyz+vec3(w.x,0.,w.z)*(.05+.05*f); o.y=max(o.y,-.02); p+=o*s*uLag.w; }
  vL=position; vBN=normal; vec3 pc=uPal[int(aM.y)]; vC=vec4(pc*color.rgb*2.,color.a); vM=int(aM.x);
  if(aM.w==128u||aM.w==130u||aM.w==131u||aM.w==132u){ vec3 b=floor(color.rgb*255.+.5); vF=vec3((b.r*16.+floor(b.g/16.))/4095.,(mod(b.g,16.)*256.+b.b)/4095.,1.); vC.rgb=pc; vK=1; if(aM.w!=128u){ vK=3; if(aM.w==132u) vF.z=float(aM.z)/255.; vec3 h=aM.w!=131u?uTie-position:vec3(0.,-1.,.12*sign(position.z-uTie.z)); h-=normal*dot(h,normal); vBN=vec3(dot(r0.xyz,h),dot(r1.xyz,h),dot(r2.xyz,h)); vBN/=max(length(vBN),1e-4); } } else if(aM.w==129u){ vF=color.rgb*2.-1.; vK=2; }
#else
  vec3 p=position,n=normal; vL=vec3(color.rg*2.,0.); vBN=vec3(0.,0.,1.); vC=vec4(uRib*color.b,color.a); vM=int(uRibM);
#endif
  vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#ifdef SIL
  vec4 sq=projectionMatrix*viewMatrix*vec4(p+normalize(uCam-p)*1.15,1.); gl_Position.z=sq.z/sq.w*gl_Position.w;
#endif
}`,rr=(s,t)=>`float[12](${_v.map(e=>e[t].toFixed(3)).join(",")})`,Xh=`uniform sampler2DArray uDet; uniform sampler2D uFace; in vec3 vF; flat in int vK; uniform vec4 uFx; uniform vec4 uRimC; in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vBN; in vec4 vC; flat in int vM;
const float DS[12]=${rr("s",0)}; const float DN[12]=${rr("n",1)}; const float DR[12]=${rr("r",2)}; const float DK[12]=${rr("k",3)}; const float DH[12]=${rr("h",4)}; const float DT[12]=${rr("t",5)}; const float DM[12]=${rr("m",6)};
void main(){ vec3 N=normalize(vN); int m=vM; if(!gl_FrontFacing&&m!=11) N=-N; float L=float(m), S=DS[m]; vec3 w=pow(abs(vBN),vec3(4.)); w/=w.x+w.y+w.z+1e-4; vec4 d; if(vK==3) d=texture(uDet,vec3(vF.xy*4.,7.)); else if(vK>0) d=vec4(.5); else { vec4 a=texture(uDet,vec3(vL.zy*S,L)),b=texture(uDet,vec3(vL.xz*S,L)),c=texture(uDet,vec3(vL.xy*S,L)); d=a*w.x+b*w.y+c*w.z; if(m==0) d=mix(vec4(.5),d,vec4(.45,.45,.35,1.)); }
  vec3 dx=dFdx(vP),dy=dFdy(vP); float px=length(dx)+length(dy); float fade=smoothstep(.030,.004,px); vec2 t=(d.rg*2.-1.)*DN[m]*(.35+.65*fade); vec3 T=normalize(cross(N,abs(N.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))); vec3 n=normalize(N+T*t.x+cross(N,T)*t.y);
  vec3 alb=vC.rgb*mix(.92,d.b*1.9,.55); float big=texture(uNoise,vL.xy*.9+vL.zx*.37).g; if(m==1||m==2||m==3||m==10) alb*=.84+.34*big;
  Surf s=surf(); s.gn=N; s.metal=DM[m]; s.rough=clamp(DR[m]*mix(.8,1.2,d.a),.10,1.); s.spec=DK[m]; s.sheen=DH[m]; s.sss=DT[m]; s.sssc=m==0?vec3(1.3,.55,.35):vec3(1.); s.ao=vC.a; vec3 v=normalize(uCam-vP);
  vec3 hT=vec3(0.);
  if(vK==1){ vec3 f=texture(uFace,vF.xy).rgb*2.; alb=vC.rgb*f; float lip=smoothstep(1.25,1.7,f.r/max(f.g,.05)); s.rough=mix(.50,.36,lip); s.spec=.75; if(fade>.02){ const float E=1./1024.; vec2 g=vec2(texture(uFace,vF.xy+vec2(E,0.)).g,texture(uFace,vF.xy+vec2(0.,E)).g)*2.-f.g; n=nmap(N,vP,vF.xy,clamp(-g*1.6,-.45,.45)*fade); } else n=N; }
  else if(vK==2){ vec3 e=normalize(vF); float r=e.z>0.?length(e.xy):1.; float an=atan(e.y,e.x), fb=texture(uNoise,vec2(an*.48,r*.35)).g; vec3 wh=mix(vec3(.60,.54,.48),vec3(.46,.20,.15),smoothstep(.55,1.,abs(e.x))*.55); vec3 ir=mix(vec3(.022,.011,.007),vec3(.088,.040,.017),sat(fb*1.1-.12+.30*sat(-e.y/max(r,.01))*smoothstep(.12,.40,r)))*(1.-.75*smoothstep(.33,.43,r)); alb=mix(ir,wh,smoothstep(.415,.465,r)); alb*=smoothstep(.155,.195,r); alb*=1.-.62*smoothstep(.05,.62,e.y); n=N; s.rough=.10; s.spec=1.; s.sss=.25; s.sssc=vec3(1.1,.6,.45); }
  else if(vK==3){ vec4 d2=texture(uDet,vec3(vF.x*1.15+.17,vF.y*.6,7.)); // combed strands over broader locks; the border frays into the skin instead of ending like a cap
    if(vF.z<.999){ float g=mix(.5,sat((d2.b-.5)*1.5+(d.b-.5)*1.1+.5),fade); if(vF.z<.08+.62*g) discard; }
    alb=vC.rgb*mix(.42,1.5,d.b)*mix(.52,1.42,d2.b)*mix(.62,1.,smoothstep(.0,.9,vF.z)); hT=normalize(vBN+1e-5); vec3 hb=cross(N,hT); n=normalize(N+hb*((d.r*2.-1.)*.42+(d2.r*2.-1.)*.62)*(.25+.75*fade)); s.rough=.74; s.spec=.22; s.sss=.10; }
  s.alb=alb; s.n=n; vec3 col=shade(s,vP,v,1.); { float mx=max(col.r,max(col.g,col.b)); if(mx>.9) col*=(.9+1.3*(1.-exp(-(mx-.9)/1.3)))/mx; } // glints stay below what MSAA can smooth
  if(vK==3){ vec3 H=normalize(uSunDir+v), H2=normalize(vec3(0.,1.,0.)+v); float q=(d.b-.5)*.55, a=dot(normalize(hT+n*(q+.10)),H), b=dot(normalize(hT+n*(q-.18)),H), c=dot(normalize(hT+n*(q+.06)),H2); float k1=pow(max(0.,1.-a*a),60.), k2=pow(max(0.,1.-b*b),11.), k3=pow(max(0.,1.-c*c),22.); vec3 tint=mix(vec3(1.),alb/max(max(alb.r,alb.g),max(alb.b,.004)),.35); col+=uSunCol*gSh*vC.a*sat(dot(N,uSunDir)*.7+.45)*(k1*.022+k2*.015*tint)+(uSky*.55+uHor*.35)*k3*.045*vC.a*vC.a*(.4+.6*sat(N.y+.4)); }
  if(vK==2){ vec3 h=normalize(v+normalize(normalize(vec3(uSunDir.x,.35,uSunDir.z))*.55+vec3(0.,.62,0.)+v)); col+=(uSky*.8+uHor*.5+uSunCol*.10)*3.2*pow(max(dot(n,h),0.),1400.)*smoothstep(.2,.6,vC.a+.25); }
  float rim=pow(1.-max(dot(n,v),0.),3.)*sat(n.y*.6+.55); col+=uRimC.rgb*rim*uRimC.w*(.25+alb)*vC.a; col+=(alb+.012)*(uSky*.5+uHor*.35+uSunCol*.035)*uRimC.w*.42*sat(.3+.7*dot(n,v))*vC.a; // figures carry a little light of their own, so they never sink into the shade
float nv=1.-max(dot(N,v),0.); if(uFx.x>0.) col=mix(col*(1.+uFx.x*2.2),vec3(1.30,.84,.46)*(.35+.65*max(dot(N,v),0.)),min(.30,uFx.x*.85)); if(uFx.z>0.) col+=vec3(.95,.085,.03)*uFx.z*(.05+nv*nv*1.0); if(uFx.w>0.) col=mix(col,vec3(.25,.35,.9)*(.15+2.*pow(1.-max(dot(n,v),0.),2.)),uFx.w);
  oCol=vec4(fog(col,vP),uFx.y<.98?uFx.y:2.); }`;function yv(s){let t=s.image,e=12,i=t.width,n=document.createElement("canvas");n.width=i,n.height=i*e;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,i,i*e).data,l=new Gs(new Uint8Array(a.buffer),i,i,e);return l.format=De,l.type=Ht,l.wrapS=l.wrapT=Zi,l.minFilter=ui,l.magFilter=be,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var dp={pole:{idle:[[-.34,.895,.1],[.03,1,.03],[0,0,1],0],walk:[[-.36,.92,.08],[.1,.93,.36],[0,0,1],0],run:[[-.33,.98,.02],[.2,.34,.92],[0,-1,0],0],stance:[[-.24,1.02,-.14],[.26,.12,1],[0,-1,0],.6],block:[[-.3,1.02,.34],[1,.42,.05],[0,0,1],.62],thrust:[[[-.3,1.12,-.44],[.2,.04,1],[0,-1,0],.62],[[-.06,1.22,.36],[.03,-.02,1],[0,-1,0],.42],[[-.18,1.1,.02],[.16,.06,1],[0,-1,0],.55]],sweep:[[[-.42,1.32,-.16],[-.92,.42,-.25],[-.2,0,1],.5],[[-.1,1.12,.4],[-.1,.02,1],[1,0,0],.48],[[.06,1.02,.24],[.96,-.1,.2],[0,0,-1],.42]],smash:[[[-.12,1.72,-.06],[.12,.62,-.72],[0,.7,.7],.45],[[-.06,1.18,.46],[.02,-.1,1],[0,-1,0],.42],[[-.08,.98,.4],[.06,-.3,1],[0,-1,0],.42]]},great:{idle:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],walk:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],run:[[-.42,.86,-.08],[-.32,-.22,-.92],[0,-1,0],0],stance:[[-.24,1.05,.22],[-.3,.92,.28],[0,-.2,1],-.2],block:[[-.32,1.22,.36],[1,.32,.12],[0,0,1],.52],thrust:[[[-.34,1.3,-.24],[.2,.05,1],[0,-1,0],-.18],[[-.05,1.28,.52],[.02,0,1],[0,-1,0],-.18],[[-.16,1.1,.24],[.1,.2,1],[0,-1,0],-.18]],sweep:[[[-.38,1.28,-.1],[-.82,.4,-.52],[-.3,0,1],-.2],[[-.06,1.12,.5],[-.12,.02,1],[1,0,0],-.2],[[.22,1.1,.26],[.9,.1,-.1],[0,0,-1],-.2]],smash:[[[-.1,1.92,-.04],[-.05,.42,-.92],[0,.92,.42],-.2],[[-.03,1.16,.54],[0,-.12,1],[0,-1,0],-.2],[[-.04,.92,.46],[0,-.42,1],[0,-1,0],-.2]]},gun:{idle:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],walk:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],run:[[-.3,.98,.1],[.62,.5,.6],[0,-1,0],.4],stance:[[-.2,1.16,.12],[.18,.2,1],[0,-1,0],.4],aim:[[-.105,1.45,.2],[.02,0,1],[0,-1,0],.42],kick:[[-.12,1.49,.08],[.02,.16,1],[0,-1,0],.42],reload:[[-.05,.92,.36],[.1,1,.1],[0,0,1],.62],block:[[-.3,1.1,.3],[1,.4,.1],[0,0,1],.45]},one:{stance:[[-.21,1.1,.27],[.42,.5,.76],[0,-.7,.7],0],run:[[-.36,.98,-.1],[-.42,.02,-.9],[0,-1,0],0]},two:{stance:[[-.07,1.02,.3],[.05,.56,.83],[0,-.83,.56],-.125],run:[[-.36,.98,-.06],[-.4,-.06,-.92],[0,-1,0],0],heavy:[[-.1,1.62,.06],[.05,.82,-.57],[0,.57,.82],-.125]},tool:{idle:[[-.3,.98,.14],[-.1,.35,.9],[0,-1,0],0]}},pp=(s,t,e)=>[0,1,2].map(i=>s[i].map((n,r)=>n+(t[i][r]-n)*e)).concat([s[3]&&t[3]?s[3]+(t[3]-s[3])*e:e<.5?s[3]:t[3]]),Ev=(s,t)=>{if(t<=1)return[s[0],1];if(t<=2){let i=t-1;return[pp(s[0],s[1],i*i*(3-2*i)),1]}let e=ei(1,t-2);return[pp(s[1],s[2],1-(1-e)*(1-e)),1]},Cv={A:["atkA",0,.19,.3,.43],B:["atkB",0,.17,.3,.53],C:["atkC",.28,.58,.72,1.25],T:["sdash",0,.25,.36,.8],H:["heavy",1.45,1.76,1.9,2.25],throw:["throw",0,.3,.4,.75],punch:["hook",0,.2,.3,.6]};function Ap(){let s=new yn(new Uint8Array([188,188,188,255]),1,1);return s.colorSpace=Ye,s.needsUpdate=!0,s}var Ja=class{constructor(t){this.e=t,this.cl=new Hl(t.clips),this.pk=t.chars,this.rigs={},this.det=yv(t.cdet),this.act=new Map,this.fs=null,this.free={},this.trailM=null,this.t=0}face(t){let e=this.faces||(this.faces=new Map),i=e.get(t);return i||(e.set(t,i={u:{value:this.plain||(this.plain=Ap())},n:0}),this.pk.meta.meshes[t]&&this.pk.meta.meshes[t].fm&&(i.p=fetch(this.e.base+"faces/"+t+".webp").then(n=>n.blob()).then(n=>createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none",...this.e.q===0?{resizeWidth:512,resizeHeight:512}:{}})).then(n=>{if(i.off)return n.close();let r=new ni(n);r.colorSpace=Ye,r.flipY=!1,r.generateMipmaps=!0,r.minFilter=ui,r.anisotropy=this.e.q>1?4:1,r.needsUpdate=!0,i.u.value=i.t=r}).catch(()=>0))),i.n++,i}freeFaces(){for(let[t,e]of this.faces||[])e.n<=0&&(e.off=1,e.t&&(e.t.dispose(),e.t.image.close&&e.t.image.close()),this.faces.delete(t))}rig(t){return this.rigs[t]||(this.rigs[t]=new Vl(this.cl,this.pk.meta.meshes[t]))}speeds(){return this.fs||(this.fs=hp(this.cl,this.rig("ren")),up(this.cl,this.rig("ren"))),this.fs}geo(t){let e=this.pk.geo(t);if(e&&!e._i){for(let i of["aJ","aM"])e.attributes[i].gpuType=Cs;e._i=1}return e}mats(t,e){let i=this.e.Q.shq,n=e?`#define RIB
`:"",r=Object.assign({},t,{uDet:{value:this.det},uTie:t.uTie||{value:new X(0,1.6,-.1)},uFace:t.uFace||{value:this.plain||(this.plain=Ap())},uHgt:Nt.uHgt});return[Oe({v:n+ar,f:Xh,u:r,shq:i,side:me}),Ki({v:n+ar,u:r,side:me})]}get(t,e){let i=this.act.get(t);return i&&i.key!==e&&(this.drop(t),i=null),i||(i=new Vh(this,e),this.act.set(t,i)),i.seen=this.t,i}drop(t){let e=this.act.get(t);e&&(e.dispose(),this.act.delete(t))}sweep(){for(let[t,e]of this.act)e.seen!==this.t&&this.drop(t);this.t++}clear(){for(let t of[...this.act.keys()])this.drop(t);this.freeFaces()}},mp={calm:{jaw:0,lu:.07,ld:.05,bi:0,bo:0,mo:.04},warm:{jaw:0,lu:.13,ld:.42,bi:.18,bo:.15,mo:.55},grim:{jaw:0,lu:.16,ld:.28,bi:-.75,bo:.1,mo:-.18},anger:{jaw:.05,lu:.08,ld:.42,bi:-1.15,bo:.25,mo:-.3,blink:2},shout:{jaw:.75,lu:.02,ld:.5,bi:-1.2,bo:.3,mo:-.2,blink:3},shock:{jaw:.3,lu:-.24,ld:-.1,bi:.95,bo:.85,mo:-.1,blink:2},sad:{jaw:0,lu:.26,ld:.14,bi:1,bo:-.45,mo:-.42,ep:.07},doubt:{jaw:0,lu:.12,ld:.18,bi:.25,bo:.75,mo:-.1},think:{jaw:0,lu:.22,ld:.1,bi:-.25,bo:.05,mo:-.06,ep:.1},pain:{jaw:.35,lu:.7,ld:.75,bi:-.6,bo:-.2,mo:.12,shut:1},down:{jaw:.16,lu:.74,ld:.25,bi:.45,bo:-.2,mo:-.25,shut:1},dead:{jaw:.24,lu:.9,ld:0,bi:.15,bo:-.1,mo:-.15,shut:1}},Sv={jaw:0,lu:.07,ld:0,bi:0,bo:0,mo:0,ey:0,ep:0},kS=new en,Wl=new en,Ya=new en,ql=new en,wv=new en,GS=new Float32Array(4),Ci=[0,0,0],Vh=class{constructor(t,e){this.st=t,this.key=e;let i=this.L=la[e]||la.villager,n=this.cl=t.cl;this.rig=t.rig(i.m),this.sk=new oa(this.rig),this.po=new en,this.snap=new en,this.fade=1,this.fadeD=.2,this.akey=null,this.ph=Math.random(),this.yaw=0,this.sp=0,this.x=null,this.lag=new Pt(0,0,0,1),this.lv=[0,0,0],this.lean=[0,0],this.look=0,this.up=0,this.ikL=0,this.hit=[0,0,0],this.sw=0,this.kp=null,this.vis=!0,this.rnd=Math.random()*10,this.trail=null,this.wipe=0;let r=mv.slice(),a=t.pk.meta.pal&&t.pk.meta.pal[i.m];a&&a.forEach((o,h)=>r[h]=o);for(let o in i.pal||{})r[o]=i.pal[o];this.palU={value:r.map(o=>new X(...Kl("#"+o)))},this.face_=t.face(i.m),this.fm=t.pk.meta.meshes[i.m].fm,this.fc={jaw:0,lu:.06,ld:0,bi:0,bo:0,mo:0,ey:0,ep:0},this.ft={b:Math.random()*4+1,s:0,x:0,y:0,sx:0,sy:0,k:0};let l=this.fm?this.fm.eye:[0,1.55,.08];this.u={uFace:this.face_.u,uTie:{value:new X(0,l[1]+.085,l[2]-.165)},uB:{value:this.sk.m},uPal:this.palU,uLag:{value:this.lag},uFx:{value:new Pt(0,1,0,i.ghost?.55:0)},uRimC:{value:new Pt(.85,.92,1,e==="ren"?1.7:.9)}},[this.m,this.md]=t.mats(this.u),this.objs=[];let c=this.mesh(t.geo(i.m));this.sil=new Zr(t.e,c[1].geometry,ar,Object.assign({},this.u,{uHgt:Nt.uHgt})),i.w&&this.setWeapon(i.w,i.sh),i.scarf&&(this.scarf=new Wh(t,i.scarf,.17,.92*(i.sl||1),15,1,i.sl?1:2,this.fm&&this.fm.knot,i.sh?i.sh==="nins"?.62:.78:0))}mesh(t){let e=this.st.e,i=new pe(t,this.m),n=new pe(t.l2||t,this.md);t.l1&&(i._lod=[t,t.l1]);for(let r of[i,n])r.matrixAutoUpdate=!1,r.frustumCulled=!1;return e.extra.add(i),e.extraSh.add(n),this.objs.push([i,n]),[i,n]}setWeapon(t,e,i){if(!(this.wn===t&&this.shn===e&&this.wp===i)){for(let n of[this.wo,this.so])n&&(this.st.e.extra.remove(n[0]),this.st.e.extraSh.remove(n[1]),this.objs.splice(this.objs.indexOf(n),1));if(this.wn=t,this.shn=e,this.wp=i,this.wo=t?this.mesh(this.st.geo("w_"+t)):null,e){let n=this.st.geo("w_"+e);if(!n._sh){let r=n.attributes.aJ;for(let a=0;a<r.count;a++)r.setX(a,33);n._sh=1}this.so=this.mesh(n)}else this.so=null;if(i)for(let n in i)this.palU.value[n].set(...Kl(i[n]))}}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){this.face_.n--,this.sil.dispose();for(let[t,e]of this.objs)this.st.e.extra.remove(t),this.st.e.extraSh.remove(e);this.m.dispose(),this.md.dispose(),this.scarf&&this.scarf.dispose(),this.trail&&this.trail.dispose(),this.chain&&this.chain.dispose()}head(t,e,i,n,r=0){let a=this.sk,l=this.cl,c=l.bi,o=a.m;l.sample("idle",0,this.po),a.solve(this.po,0,0,0,n),a.turn(this.po,c.Head,le(Pe(n),0,pn(n),r));let h=c.Head,u=[a.pw[h*3],a.pw[h*3+1]-.035,a.pw[h*3+2]],f=p=>{for(let A=p;A>=0;A=l.par[A])if(A===h)return!0;return!1};a.palette();for(let p=0;p<o.length/12;p++){let A=p*12;if(p<l.par.length&&f(p))for(let g=0;g<3;g++)o[A+g*4+3]+=[t,e,i][g]-u[g];else for(let g=0;g<3;g++)o[A+g*4]=o[A+g*4+1]=o[A+g*4+2]=0,o[A+g*4+3]=[t,e-.02,i][g]}a.face(h,this.fm,this.fm&&{jaw:.35,lu:.92,ld:.1,bi:.3,bo:-.2,mo:-.2,ey:0,ep:0}),this.lag.w=.4,this.wo&&(this.wo[0].visible=this.wo[1].visible=!1),this.so&&(this.so[0].visible=this.so[1].visible=!1),this.pos=[t,e,i]}kick(t,e,i=1){this.hit[0]+=t*i,this.hit[1]+=e*i}update(t,e){let i=this.cl,n=this.po,r=this.rig,a=this.sk,l=this.L,c=this.st.speeds(),o=this.x==null||Si(e.x-this.x,e.z-this.z0)>2.5;o&&(this.yaw=e.yaw,this.fade=1);let h=o||t<=0?0:(e.x-this.x)/t,u=o||t<=0?0:(e.z-this.z0)/t;this.x=e.x,this.z0=e.z;let f=Si(h,u);this.sp=o?e.sp||0:Ie(this.sp,e.sp!=null?e.sp:f,14,t);let p=Dn(e.yaw-this.yaw),A=e.turn||14,g=p*(1-Hh(-A*t));this.yaw=Dn(this.yaw+g);let d=t>0?g/t:0,m=r.ks,x=this.sp,y=e.act,v=y&&!y.upper;this.sneakK=Ie(this.sneakK||0,e.st==="sneak"?1:0,10,t),this.cbt=Ie(this.cbt||0,e.st==="combat"?1:0,9,t);let E=e.mvx!=null&&x>.3?(h*Pe(this.yaw)+u*pn(this.yaw))/(f||1)<-.35:!1,C=0,_=v?y.k:"loco";if(_!==this.akey&&(this.snap.copy(n),this.fade=o||this.akey==null?1:0,this.fadeD=(v?y.fade:this.fo!=null?this.fo:.22)||.12,this.akey=_),v&&(this.fo=y.out),v)this.clipPose(y,n,e),y.ph&&(this.ph=y.ph);else{let rt=c.walk*m,Z=c.jog*m,ft=c.sprint*m,Tt=i.c,wt,Xt,Ft;x<rt?(wt=null,Xt="walk",Ft=nn(.12,rt*.75,x),C=x/rt/Tt.walk.d,x<rt*.8&&(C=wi(C,.55/Tt.walk.d*Ft))):x<Z?(wt="walk",Xt="jog",Ft=nn(rt*1.15,Z*.85,x),C=x/rt/Tt.walk.d*(1-Ft)+x/Z/Tt.jog.d*Ft):(wt="jog",Xt="sprint",Ft=nn(Z*1.08,ft*.92,x),C=x/Z/Tt.jog.d*(1-Ft)+x/ft/Tt.sprint.d*Ft),C=ei(C,2.1),this.ph+=C*t*(E?-1:1);let Lt=e.idle||(this.cbt>.5?null:"idle");if(wt==null?(this.idlePose(e,n,Lt),Ft>0&&n.blend(i.sample(Xt,0,Wl,this.ph),Ft)):(i.sample(wt,0,n,this.ph),Ft>0&&n.blend(i.sample(Xt,0,Wl,this.ph),Ft),this.cbt>.02&&x<Z*1.1&&n.blend(this.stancePose(Ya),this.cbt*.55,i.mUp)),this.sneakK>.01){i.sample("cridle",this.st.t*0+At.uTime.value,Ya);let ae=nn(.1,.8,x);ae>0&&(this.phs=(this.phs||0)+x/(c.crwalk*m)/Tt.crwalk.d*t,Ya.blend(i.sample("crwalk",0,Wl,this.phs),ae)),n.blend(Ya,this.sneakK)}}if(this.fade=ei(1,this.fade+t/this.fadeD),this.fade<1){let rt=this.fade,Z=rt*rt*(3-2*rt);ql.copy(this.snap).blend(n,Z),n.copy(ql)}let S=y&&y.upper;this.up=Ie(this.up,S?1:0,22,t),S&&(this.lastUp=y),this.up>.01&&this.lastUp&&(this.clipPose(this.lastUp,ql,e),n.blend(ql,this.up,i.mUp));let D=i.bi,T=[Pe(this.yaw),pn(this.yaw)],R=t>0?(h-this.lv[0])/t:0,L=t>0?(u-this.lv[2])/t:0;this.lv[0]=h,this.lv[2]=u;let F=wi(-1,ei(1,(R*T[0]+L*T[1])/40));this.lean[0]=Ie(this.lean[0],v?y.look&&e.pitch||0:F*.22+(e.pitch||0),9,t),this.lean[1]=Ie(this.lean[1],v?0:wi(-.28,ei(.28,-d*x*.012)),9,t),this.hit[0]=Ie(this.hit[0],0,9,t),this.hit[1]=Ie(this.hit[1],0,9,t);let b=Pe(At.uTime.value*1.9+this.rnd)*(this.cbt*.012+(x<.2?.006:0)),N=this.hit[0]*T[1]-this.hit[1]*T[0],V=this.hit[0]*T[0]+this.hit[1]*T[1];a.solve(n,e.x,e.y,e.z,this.yaw+(e.spin||0));let Q=[T[1],0,-T[0]],U=this.lean[0]+b+V*.5,k=this.lean[1]-N*.5;if(Rs(U)+Rs(k)>.002){let Z=le(Q[0],0,Q[2],U*.5),ft=le(T[0],0,T[1],k*.5),Tt=new Float32Array(4);Je(Tt,0,ft,0,Z,0),a.turn(n,D.spine_01,Tt),a.turn(n,D.spine_02,Tt)}e.twist&&a.turn(n,D.spine_02,le(0,1,0,e.twist));let W=l.hunch;if(W&&(!v||y.look&&!y.cut&&gv[y.c])){let rt=(Z,ft)=>a.turn(n,D[Z],le(Q[0],0,Q[2],ft));rt("spine_01",W*.35),rt("spine_02",W*.4),rt("spine_03",W*.35),rt("neck_01",-W*.35),rt("Head",-W*.4)}if(xv[l.m]&&!v&&e.idle!=="arms"&&(this.ab=Ie(this.ab||0,x<.3&&e.idle!=="formal"?1:0,6,t),this.ab>.01)){let rt=.17*this.ab,Z=[Pe(this.yaw),0,pn(this.yaw)];a.turn(n,D.upperarm_r,le(Z[0],0,Z[2],-rt)),a.turn(n,D.upperarm_l,le(Z[0],0,Z[2],rt))}if(vv[l.m]&&!v&&(this.robe=Ie(this.robe||0,e.idle==="formal"&&x<.3?1:0,6,t),this.robe>.01)){let rt=this.robe,Z=[-.1,.22];a.turn(n,D.upperarm_r,le(Q[0],0,Q[2],Z[0]*rt)),a.turn(n,D.lowerarm_r,le(0,1,0,Z[1]*rt))}if(this.ease=Ie(this.ease||0,v||e.idle&&e.idle!=="idle"?0:(1-this.sneakK)*(1-this.cbt)*(1-nn(.1,.9,x)),8,t),this.ease>.01){let rt=this.ease,Z=(ft,Tt)=>a.turn(n,D[ft],le(T[0],0,T[1],Tt*rt));Z("thigh_l",-.085),Z("thigh_r",.085),Z("foot_l",.085),Z("foot_r",-.085),S||(Z("upperarm_l",-.16),Z("upperarm_r",.16))}let K=0;e.look!=null&&!(v&&!y.look)&&(K=Dn(e.look-this.yaw),Rs(K)>2.2&&(K=0),K=wi(-1.15,ei(1.15,K))),this.look=Ie(this.look,K,6,t),Rs(this.look)>.01&&(a.turn(n,D.spine_03,le(0,1,0,this.look*.2)),a.turn(n,D.neck_01,le(0,1,0,this.look*.3)),a.turn(n,D.Head,le(0,1,0,this.look*.45))),this.weapon(t,e,x,v?y:S),a.palette(),this.facial(t,e,K),this.sheath(e);let lt=[-h*.035,Rs(h)+Rs(u)>.5?.03:0,-u*.035],ut=this.lag;this.lgv||(this.lgv=[0,0,0]);let q=90,at=11,ht=ei(t,.033);"xyz".split("").forEach((rt,Z)=>{this.lgv[Z]+=((lt[Z]-ut[rt])*q-this.lgv[Z]*at)*ht,ut[rt]=wi(-.3,ei(.3,ut[rt]+this.lgv[Z]*ht))}),o&&(ut.set(0,0,0,1),this.lgv=[0,0,0]),this.scarf&&this.scarf.step(t,a,h,u,this.yaw,o),this.fx(e,t),this.v=x,this.pos=[e.x,e.y,e.z]}facial(t,e,i){let n=this.cl.bi.Head,r=this.fm,a=this.st.e;if(!r)return this.sk.face(n);if(a.dist>15&&!a.near)return this.sk.face(n,r,Sv);let l=this.fc,c=this.ft,o=mp[e.mood]||mp.calm,h=(m,x,y)=>{l[m]=t>0?Ie(l[m],x,y,t):x};c.b-=t;let u=0;c.b<.17&&(u=c.b>.1?(.17-c.b)/.07:c.b>.06?1:wi(0,c.b/.06)),c.b<=0&&(c.b=Math.random()<.16?.3:(1.6+Math.random()*4.2)*(o.blink||1)),c.s-=t,c.s<=0&&(c.s=.5+Math.random()*2.2,c.sx=(Math.random()-.5)*.2,c.sy=(Math.random()-.5)*.09);let f=e.look!=null?wi(-.42,ei(.42,i-this.look*.95)):0,p=e.look!=null?.35:1;c.x=Ie(c.x,f+c.sx*p,26,t),c.y=Ie(c.y,(o.ep||0)+c.sy*p,26,t),l.ey=c.x,l.ep=c.y,c.k+=t*(e.talk?1:0);let A=e.talk||0,g=A*wi(0,.42+.36*Pe(c.k*23)+.3*Pe(c.k*14.3+1)+.22*Pe(c.k*37)),d=A*.3*Pe(c.k*9.1+2);h("jaw",o.jaw+g*.42,A?26:12),h("ld",o.ld,10),h("bi",o.bi+A*.25*Pe(c.k*3.1),9),h("bo",o.bo+A*.22*wi(0,Pe(c.k*2.3)),9),h("mo",o.mo+d,A?16:7),h("lu0",o.lu+wi(0,c.y)*.9,12),l.lu=this.L.blind?1:l.lu0+(1.02-l.lu0)*(o.shut?0:u),this.sk.face(n,r,l)}stancePose(t){let e=this.cl,i=this.L.st;return e.sample(i==="two"||i==="one"?"atkA":"sidle",0,t),t}idlePose(t,e,i){let n=this.cl,r=At.uTime.value+this.rnd;if(this.cbt>.98&&!i)return this.stancePose(e);let a=i||"idle";return a!==this.idn&&(this.idp=this.idn,this.idn=a,this.idk=this.idp?1:0),n.sample(a,r*(t.idleR||.85),e),this.idk>.002&&(this.idk=Ie(this.idk,0,2.6,.016),this.idp!=="stance"&&e.blend(n.sample(this.idp,r*(t.idleR||.85),wv),this.idk)),this.cbt>.01&&!t.idle&&e.blend(this.stancePose(Ya),this.cbt),e}clipPose(t,e,i){let n=this.cl;if(t.cut){let r=Cv[t.cut],a=t.u,l=a<=1?r[1]+(r[2]-r[1])*nn(0,1.15,a)*1.02:a<=2?r[2]+(r[3]-r[2])*(a-1):r[3]+(r[4]-r[3])*(1-(1-ei(1,a-2))**1.6);n.sample(r[0],ei(l,r[4]),e)}else n.sample(t.c,t.t||0,e,t.phase);return t.mix&&e.blend(n.sample(t.mix[0],t.mix[1],Wl),t.mix[2],t.mix[3]?n.mUp:null),e}weapon(t,e,i,n){let r=this.L,a=this.sk,l=this.po,c=this.rig.bi,o=this.wP||(this.wP=[0,0,0]),h=this.wQ||(this.wQ=new Float32Array(4));if(this.hoK=Ie(this.hoK||0,e.hold?1:0,6,t),e.hold&&(this.ho=e.hold),this.hoK>.01&&this.ho){let A=new Float32Array(4),g=new Float32Array(4),d=this.yaw,m=Pe(d),x=pn(d),y=this.rig.h/1.74;for(let[v,E,C]of[["r",this.ho.r,-1],["l",this.ho.l,1]])E&&(a.gripWorld(v,o,g),Je(A,0,le(x,0,-m,E[3]),0,g,0),E[4]&&Je(A,0,le(0,1,0,E[4]),0,A.slice(),0),a.armIK(l,v,[e.x+(x*E[0]+m*E[2])*y,e.y+E[1]*y,e.z+(-m*E[0]+x*E[2])*y],A,this.hoK,[C*.7,-1,-.3]))}if(!this.wn){this.wk=0;return}let u=r.st,f=this.rig.h/1.74,p=u==="one"||u==="two"?null:dp[u];if(p&&!(n&&n.free)){let A,g=11;n&&n.keys?([A]=Ev(p[n.keys]||p.sweep||p.thrust,n.u),g=n.u>1&&n.u<2.4?60:16):n&&n.pose&&p[n.pose]?(A=p[n.pose],g=16):e.guard&&p.block?(A=p.block,g=20):e.st==="combat"&&p.stance?A=i>2.6?p.run:p.stance:A=i>2.4&&p.run?p.run:i>.4&&p.walk?p.walk:p.idle,e.poseP&&(A=e.poseP,e.poseF&&(g=e.poseF)),(!this.kp||t<=0||this.kpj)&&(this.kp=[A[0].slice(),A[1].slice(),A[2].slice()],this.kpj=0);let d=1-Hh(-g*t);for(let C=0;C<3;C++)for(let _=0;_<3;_++)this.kp[C][_]+=(A[C][_]-this.kp[C][_])*d;let m=i>.4?Pe(this.ph*4*fp)*.018:Pe(At.uTime.value*1.9+this.rnd)*.006;this.gl=this.gl==null?A[3]:A[3]?(this.gl||A[3])+(A[3]-(this.gl||A[3]))*d:this.gl,this.ikL=Ie(this.ikL,A[3]&&!(n&&n.nol)?1:0,14,t);let x=this.kp,y=Xa(x[1],x[2]);Je(h,0,a.qr,0,y,0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest();pi(a.qr,0,x[0][0]*f,x[0][1]*f+m+v*.8,x[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z;let E=e.held===0?0:1;a.armIK(l,"r",o,h,E,[-.45,-1,-.35]),a.gripWorld("r",o,h),this.gl&&this.ikL>.01&&(pi(h,0,0,this.gl*(u==="great"&&this.gl<0,1)*f,0,Ci,0),a.armIK(l,"l",[o[0]+Ci[0],o[1]+Ci[1],o[2]+Ci[2]],u==="gun"||u==="pole"&&this.gl>0?this.flip(h):h,this.ikL,[.5,-1,-.2]))}else{let A=dp[u],g=A&&e.out!==!1&&e.st==="combat"&&!n&&e.held!==0;if(this.kw=Ie(this.kw||0,g?1:0,g?9:30,t),this.kw>.01&&A){let m=i>2.6?A.run:e.high&&A.heavy?A.heavy:A.stance;this.kp||(this.kp=[m[0].slice(),m[1].slice(),m[2].slice()]);let x=1-Hh(-10*t),y=this.kp;for(let C=0;C<3;C++)for(let _=0;_<3;_++)y[C][_]+=(m[C][_]-y[C][_])*x;Je(h,0,a.qr,0,Xa(y[1],y[2]),0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest(),E=i>.4?Pe(this.ph*4*fp)*.02:Pe(At.uTime.value*1.9+this.rnd)*.007;pi(a.qr,0,y[0][0]*f,y[0][1]*f+E+v*.8,y[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z,a.armIK(l,"r",o,h,this.kw,[-.6,-1,-.3])}a.gripWorld("r",o,h);let d=u==="two"&&e.out!==!1&&(e.st==="combat"||n)&&!(n&&n.nol)&&!(i>2.6&&!n);if(this.ikL=Ie(this.ikL,d?1:0,14,t),this.ikL>.01){pi(h,0,0,-.125,0,Ci,0);let m=c.upperarm_l*3,x=[o[0]+Ci[0],o[1]+Ci[1],o[2]+Ci[2]],y=Si(x[0]-a.pw[m],x[1]-a.pw[m+1],x[2]-a.pw[m+2]),v=this.rig.len.al+this.rig.len.bl,E=this.ikL*(1-nn(v*.92,v*1.12,y));a.armIK(l,"l",x,h,E,[.6,-1,0])}}if(this.lfK=Ie(this.lfK||0,e.lift?1:0,9,t),this.lfK>.02){let A=new Float32Array(4),g=new Float32Array(4),d=this.yaw,m=Pe(d),x=pn(d),y=this.rig.h;for(let[v,E]of[["r",-1],["l",1]])a.gripWorld(v,o,g),Je(A,0,le(x,0,-m,-2.55),0,g,0),a.armIK(l,v,[e.x+m*.17+x*E*.12,e.y+y*1.12,e.z+x*.17-m*E*.12],A,this.lfK,[E*.7,-.4,.2])}if(e.touch>.01){let A=new Float32Array(4),g=new Float32Array(4),d=this.yaw+this.look,m=Pe(d),x=pn(d),y=c.Head*3,v=[a.pw[y],a.pw[y+1],a.pw[y+2]];for(let[E,C]of[["r",-1],["l",1]])a.gripWorld(E,o,g),Je(A,0,le(x,0,-m,-.9),0,g,0),a.armIK(l,E,[v[0]+m*.115+x*C*.105,v[1]+.055,v[2]+x*.115-m*C*.105],A,e.touch,[C*.8,-1,.1])}if(this.drawn=e.out!==!1,this.wo){let A=!(e.out===!1&&!this.so)||!!p;this.wo[0].visible=this.wo[1].visible=A&&e.alpha!==0&&e.hideW!==!0,this.drawn&&a.setExtra(32,o,h)}}flip(t){let e=new Float32Array(4);return Je(e,0,t,0,[0,1,0,0],0),e}restChest(){return this._rc||(this._rc=this.rig.P[this.rig.bi.spine_03][1])}sheath(t){if(!this.so)return;let e=this.sk,i=this.rig.h/1.74,n=this.shn==="nins",r=n?[.155*i,this.rig.leg+.1*i,.06*i]:[.165*i,this.rig.leg+.09*i,.09*i],a=new Float32Array(n?Xa([.3,-.42,-.86],[0,.9,-.45]):Xa([.26,-.34,-.9],[0,.93,-.36])),l=this.rig.bi.pelvis;if(e.attach(33,l,r,a),!this.drawn){let c=e.m;for(let o=0;o<12;o++)c[384+o]=c[396+o]}}bladeSeg(t){let e={nin:.6,kat:.76,nodachi:1.26,spear:1.3,naginata:1.44,kanabo:1.05,kama:.3,staff:1,tanto:.3}[this.wn]||.7,i={spear:.95,naginata:.92,kanabo:.45,kama:.2,staff:.5}[this.wn]||.12,n=this.wP,r=this.wQ;return pi(r,0,0,i,0,Ci,0),t[0]=n[0]+Ci[0],t[1]=n[1]+Ci[1],t[2]=n[2]+Ci[2],pi(r,0,0,e,this.wn==="kama"?.22:0,Ci,0),t[3]=n[0]+Ci[0],t[4]=n[1]+Ci[1],t[5]=n[2]+Ci[2],t}fx(t,e){let i=this.u.uFx.value;i.x=t.flash?ei(.75,t.flash):0,i.y=t.alpha==null?1:t.alpha,i.z=Ie(i.z,t.tele||0,18,e),i.w=this.L.ghost?.45:t.cold||0;for(let l of this.objs){let c=l[0].material;if(c&&c.uniforms&&c.uniforms.uFx){let o=c.uniforms.uFx.value.y<.999;c.transparent!==o&&(c.transparent=o,c.needsUpdate=!1)}}let n=i.y>.01,r=this.st.e.dist>(this.st.e.q>2?17:11)?1:0;for(let l of this.objs){if(l[0]._lod&&(l[0].geometry=l[0]._lod[r]),l===this.wo){l[0].visible=l[1].visible=l[0].visible&&n;continue}l[0].visible=l[1].visible=n}let a=this.u.uRimC.value;a.x=At.uSky.value.r,a.y=At.uSky.value.g,a.z=At.uSky.value.b,a.w=t.rim||.7,t.trail?(this.trail||(this.trail=new qh(this.st,t.trail)),this.trail.col(t.trail),this.trail.push(this.bladeSeg(Mv),e,!0,t.x,t.z)):this.trail&&this.trail.push(null,e,!1)}},Mv=new Float32Array(6),xp=[["pelvis","spine_03",.168],["spine_03","neck_01",.15],["upperarm_l","upperarm_r",.098],["neck_01","Head",.1],["thigh_l","calf_l",.108],["thigh_r","calf_r",.108],["calf_l","foot_l",.07],["calf_r","foot_r",.07],["upperarm_l","lowerarm_l",.068],["upperarm_r","lowerarm_r",.068]],sn=7,ai=new Float32Array((xp.length+1)*7),Wh=class{constructor(t,e,i,n,r,a,l,c,o){this.st=t,this.n=r,this.w=i,this.seg=n/(r-1),this.T=l,this.kn=c||[0,1.47,-.12],this.sh=o;let h=r*l;this.p=new Float32Array(h*3),this.o=new Float32Array(h*3),this.cn=new Float32Array(h*4),this.init=!1,this.a=null;let u=this.R=2*r-1,f=this.g=new Ke,p=u*l*sn;this.pos=new Le(new Float32Array(p*3),3),this.nor=new Le(new Float32Array(p*3),3),this.pos.setUsage(ti),this.nor.setUsage(ti);let A=new Uint8Array(p*4),g=[];for(let m=0;m<l;m++)for(let x=0;x<u;x++)for(let y=0;y<sn;y++){let v=(m*u+x)*sn+y;A[v*4]=8+y/(sn-1)*i*127,A[v*4+1]=x/u*n*127+m*90,A[v*4+2]=x===u-2?178:y%(sn-1)?255:214,A[v*4+3]=150+100*ei(1,x/5),x<u-1&&y<sn-1&&g.push(v,v+1,v+sn,v+1,v+sn+1,v+sn)}f.setAttribute("position",this.pos),f.setAttribute("normal",this.nor),f.setAttribute("color",new Le(A,4,!0)),f.setIndex(g);let d={uRib:{value:new X(...Kl("#"+e))},uRibM:{value:a},uLag:{value:new Pt},uFx:{value:new Pt(0,1,0,0)},uRimC:{value:new Pt(1,.8,.7,.5)}};this.u=d,[this.m,this.md]=t.mats(d,!0),this.a=new pe(f,this.m),this.d=new pe(f,this.md);for(let m of[this.a,this.d])m.frustumCulled=!1,m.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d)}dispose(){this.st.e.extra.remove(this.a),this.st.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}capsules(t){let e=t.rig.bi,i=t.pw,n=t.rig.h/1.74,r=0;for(let a of xp){let l=e[a[0]]*3,c=e[a[1]]*3,o=r++*7;for(let h=0;h<3;h++)ai[o+h]=i[l+h],ai[o+3+h]=i[c+h];ai[o+6]=a[2]*n}if(this.sh){let a=t.m,l=396,c=r++*7;for(let o=0;o<3;o++)ai[c+o]=a[l+o*4+3]-a[l+o*4+1]*.16,ai[c+3+o]=a[l+o*4+3]+a[l+o*4+1]*this.sh;ai[c+6]=.045}return r}step(t,e,i,n,r,a){let l=e.rig.bi.neck_01*12,c=e.m,o=this.kn,h=this.n,u=this.p,f=this.o,p=this.cn,A=this.T,g=ei(.034,t)||0,d=ut=>c[l+ut*4]*o[0]+c[l+ut*4+1]*o[1]+c[l+ut*4+2]*o[2]+c[l+ut*4+3],m=d(0),x=d(1),y=d(2),v=-c[l+2],E=-c[l+6],C=-c[l+10],_=Si(v,E,C)||1;v/=_,E/=_,C/=_;let S=c[l],D=c[l+4],T=c[l+8];_=Si(S,D,T)||1,S/=_,D/=_,T/=_,_=Si(v,C)||1;let R=v/_,L=C/_,F=gp(R,L);if(!this.init||a||Si(m-this.ax,y-this.az)>1.2){this.init=!0;for(let ut=0;ut<A;ut++)for(let q=0;q<h;q++){let at=(ut*h+q)*3,ht=A>1?ut*2-1:0;u[at]=f[at]=m+R*(.02+q*this.seg*.3)+S*ht*.05,u[at+1]=f[at+1]=x-q*this.seg*.92,u[at+2]=f[at+2]=y+L*(.02+q*this.seg*.3)+T*ht*.05}}else{let ut=Dn(F-this.hd),q=m-this.ax,at=x-this.ay,ht=y-this.az;if(Rs(ut)>1e-4||at||q||ht)for(let rt=0;rt<A;rt++)for(let Z=1;Z<h;Z++){let ft=Z/(h-1),Tt=.92-.5*ft,wt=.3*(1-ft)*(1-ft),Xt=pn(ut*Tt),Ft=Pe(ut*Tt);for(let Lt of[u,f]){let ae=(rt*h+Z)*3,Ct=Lt[ae]-this.ax,te=Lt[ae+2]-this.az;Lt[ae]=this.ax+Ct*Xt+te*Ft+q*wt,Lt[ae+1]+=at*wt,Lt[ae+2]=this.az-Ct*Ft+te*Xt+ht*wt}}}this.ax=m,this.ay=x,this.az=y,this.hd=F;let b=this.capsules(e),N=this.seg,V=At.uWind.value,Q=At.uTime.value,U=this.st.e.world,k=g>.02?2:1,W=g/k,K=ei(1,Si(i,n)/3);for(let ut=0;ut<A*h;ut++)p[ut*4+3]*=Math.exp(-g*9);let lt=-(V.x*R+V.y*L);for(let ut=0;ut<k;ut++)for(let q=0;q<A;q++){let at=A>1?q*2-1:0;u[q*h*3]=m+S*at*.018+v*.012,u[q*h*3+1]=x+D*at*.018-.006,u[q*h*3+2]=y+T*at*.018+C*.012;for(let ht=1;ht<h;ht++){let rt=(q*h+ht)*3,Z=ht/h,ft=1+.8*Pe(Q*5.3+ht*.62+q*2.1)+.4*Pe(Q*8.9+ht*1.1+q),Tt=V.z*(lt>0?2.6:4.4)*ft,wt=wi(0,lt)*.9,Xt=V.x+R*wt,Ft=V.y+L*wt,Lt=(1.1+2.2*K)*Pe(Q*(4.6+4*K)-ht*.72+q*2.7)*Z,ae=Xt*Tt+R*.5+S*Lt,Ct=Ft*Tt+L*.5+T*Lt,te=-7.6+1.3*Pe(Q*6.1+ht*.8+q)*(.35+K),Yt=u[rt],ue=u[rt+1],ce=u[rt+2],se=.956;u[rt]=Yt+(Yt-f[rt])*se+ae*W*W,u[rt+1]=ue+(ue-f[rt+1])*se+te*W*W,u[rt+2]=ce+(ce-f[rt+2])*se+Ct*W*W,f[rt]=Yt,f[rt+1]=ue,f[rt+2]=ce}for(let ht=0;ht<6;ht++){for(let rt=1;rt<h;rt++){let Z=(q*h+rt)*3,ft=Z-3,Tt=u[Z]-u[ft],wt=u[Z+1]-u[ft+1],Xt=u[Z+2]-u[ft+2],Ft=Si(Tt,wt,Xt)||1e-5,Lt=(Ft-N)/Ft,ae=rt===1?1:.5;if(u[Z]-=Tt*Lt*ae,u[Z+1]-=wt*Lt*ae,u[Z+2]-=Xt*Lt*ae,rt>1&&(u[ft]+=Tt*Lt*.5,u[ft+1]+=wt*Lt*.5,u[ft+2]+=Xt*Lt*.5),rt>1){let Ct=Z-6,te=u[Z]-u[Ct],Yt=u[Z+1]-u[Ct+1],ue=u[Z+2]-u[Ct+2],ce=Si(te,Yt,ue)||1e-5;if(ce<N*1.55){let se=(ce-N*1.55)/ce*.35;u[Z]-=te*se,u[Z+1]-=Yt*se,u[Z+2]-=ue*se}}}ht%2&&this.collide(q,b,m,y,R,L,S,T,U)}}if(A>1)for(let ut=2;ut<h;ut++){let q=ut*3,at=(h+ut)*3,ht=u[at]-u[q],rt=u[at+1]-u[q+1],Z=u[at+2]-u[q+2],ft=Si(ht,rt,Z),Tt=.035+.045*ei(1,ut/5);if(ft<Tt){ft<.004&&(ht=S*.01,rt=0,Z=T*.01);let wt=(Tt-ft)/(ft||.01)*.25;u[q]-=ht*wt,u[q+2]-=Z*wt,u[at]+=ht*wt,u[at+2]+=Z*wt}}this.skin(S,D,T,v,E,C,Q),this.pos.needsUpdate=this.nor.needsUpdate=!0}collide(t,e,i,n,r,a,l,c,o){let h=this.p,u=this.n,f=this.cn;for(let p=1;p<u;p++){let A=(t*u+p)*3,g=(t*u+p)*4;for(let v=0;v<e;v++){let E=v*7,C=ai[E+3]-ai[E],_=ai[E+4]-ai[E+1],S=ai[E+5]-ai[E+2],D=ei(1,wi(0,((h[A]-ai[E])*C+(h[A+1]-ai[E+1])*_+(h[A+2]-ai[E+2])*S)/(C*C+_*_+S*S||1))),T=h[A]-ai[E]-C*D,R=h[A+1]-ai[E+1]-_*D,L=h[A+2]-ai[E+2]-S*D,F=Si(T,R,L)||1e-4,b=ai[E+6]*(v<4?ei(1,.62+p*.13):1)+.012;if(F<b+.05){let N=F<b?1:1-(F-b)/.05;if(N>f[g+3]&&(f[g]=T/F,f[g+1]=R/F,f[g+2]=L/F,f[g+3]=N),F<b){let V=b/F-1;h[A]+=T*V,h[A+1]+=R*V,h[A+2]+=L*V}}}let d=-(h[A]-i)*r-(h[A+2]-n)*a,m=Rs((h[A]-i)*l+(h[A+2]-n)*c),x=-.01+wi(0,m-.2)*1.2;if(d>x){let v=(d-x)*.34;h[A]+=r*v,h[A+2]+=a*v}let y=o.map?o.hAt(h[A],h[A+2])+.025:.025;h[A+1]<y&&(h[A+1]=y,f[g]=0,f[g+1]=1,f[g+2]=0,f[g+3]=1)}}skin(t,e,i,n,r,a,l){let c=this.p,o=this.n,h=this.R,u=this.pos.array,f=this.nor.array,p=this.cn;for(let A=0;A<this.T;A++){let g=(y,v)=>c[(A*o+(y<0?0:y>=o?o-1:y))*3+v],d=0,m=0,x=0;for(let y=0;y<h;y++){let v=y>>1,E=y&1,C=E?v+1:v,_=E?(9*(g(v,0)+g(v+1,0))-g(v-1,0)-g(v+2,0))/16:g(v,0),S=E?(9*(g(v,1)+g(v+1,1))-g(v-1,1)-g(v+2,1))/16:g(v,1),D=E?(9*(g(v,2)+g(v+1,2))-g(v-1,2)-g(v+2,2))/16:g(v,2),T=E?v:v-1,R=v+1,L=g(R,0)-g(T,0),F=g(R,1)-g(T,1),b=g(R,2)-g(T,2),N=Si(L,F,b)||1;L/=N,F/=N,b/=N;let V=y/2,Q=.55*Pe(l*2.1+V*.5+A*2)+V*.05,U=(A*o+v)*4,k=(A*o+C)*4,W=p[U+3],K=p[k+3],lt=ei(1,(W+K)*.5),ut=p[U]*W+p[k]*K,q=p[U+1]*W+p[k+1]*K,at=p[U+2]*W+p[k+2]*K,ht=pn(Q),rt=Pe(Q)*.6,Z=t*ht+n*rt,ft=e*ht+Pe(Q)*.5,Tt=i*ht+a*rt;if(lt>.02){let se=F*at-b*q,Te=b*ut-L*at,oe=L*q-F*ut,H=Si(se,Te,oe);if(H>1e-4){let ke=(se*Z+Te*ft+oe*Tt<0?-1:1)/H*lt;Z=Z*(1-lt)+se*ke,ft=ft*(1-lt)+Te*ke,Tt=Tt*(1-lt)+oe*ke}}y&&(Z=Z*.55+d*.45,ft=ft*.55+m*.45,Tt=Tt*.55+x*.45);let wt=Z*L+ft*F+Tt*b;Z-=L*wt,ft-=F*wt,Tt-=b*wt,N=Si(Z,ft,Tt)||1,Z/=N,ft/=N,Tt/=N,d=Z,m=ft,x=Tt;let Xt=F*Tt-b*ft,Ft=b*Z-L*Tt,Lt=L*ft-F*Z,ae=-1;Xt*ut+Ft*q+Lt*at<0&&(Xt=-Xt,Ft=-Ft,Lt=-Lt,ae=1);let Ct=ei(1,V/3),te=this.w*.5*(.34+.46*Ct*(2-Ct)+.26*V/o),Yt=te*(.2-.09*V/o)*(1-.55*lt),ue=V*.42+A*1.9+l*1.1,ce=.008+.01*lt;for(let se=0;se<sn;se++){let Te=se/(sn-1)*2-1,oe=((A*h+y)*sn+se)*3,H=Yt*Pe(Te*4.3+ue)+ce,ke=Yt*4.3*pn(Te*4.3+ue)/te,Ee=Te*te*(1-Yt/te*.8),Ce=y===h-1?Te*.022:0;u[oe]=_+Z*Ee+Xt*H+L*Ce,u[oe+1]=S+ft*Ee+Ft*H+F*Ce,u[oe+2]=D+Tt*Ee+Lt*H+b*Ce,f[oe]=(Xt-Z*ke)*ae,f[oe+1]=(Ft-ft*ke)*ae,f[oe+2]=(Lt-Tt*ke)*ae}}}}},bv="in vec3 position; in vec4 color; out vec4 vC; void main(){ vC=color; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Iv="in vec4 vC; uniform vec3 uC0,uC1,uC2; void main(){ float e=vC.r, a=vC.a; float ed=smoothstep(.72,1.,e); vec3 c=mix(uC0,uC1,smoothstep(0.,.85,e)); c=mix(c,uC2,ed*smoothstep(.25,1.,a)); float k=a*a*(.55*e*e+.95*ed*a)*(1.-smoothstep(.97,1.,e)*.6); oCol=vec4(c*k,1.); }",qh=class{constructor(t,e){this.st=t,this.S=[];let i=this.M=160,n=this.g=new Ke;this.pos=new Le(new Float32Array(i*2*3),3),this.col_=new Le(new Float32Array(i*2*4),4),this.pos.setUsage(ti),this.col_.setUsage(ti),n.setAttribute("position",this.pos),n.setAttribute("color",this.col_);let r=[];for(let a=0;a<i-1;a++)r.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);n.setIndex(r),this.u={uC0:{value:new X},uC1:{value:new X},uC2:{value:new X}},this.m=Oe({v:bv,f:Iv,u:this.u,transparent:!0,depthWrite:!1,blending:qs,side:me}),this.o=new pe(n,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,t.e.fxs.add(this.o),this.life=.13,this.col(e)}col(t){this.c!==t&&(this.c=t,["uC0","uC1","uC2"].forEach((e,i)=>{let n=Kl(t[i]),r=[1.2,1.7,2.6][i];this.u[e].value.set(n[0]*r,n[1]*r,n[2]*r)}))}dispose(){this.st.e.fxs.remove(this.o),this.g.dispose(),this.m.dispose()}push(t,e,i,n=0,r=0){let a=this.S;for(let g of a)g.t+=e;if(i&&t){let g=new Float32Array(8),d=!this.on;for(let m=0;m<2;m++){let x=m?1:.42,y=t[0]+(t[3]-t[0])*x-n,v=t[1]+(t[4]-t[1])*x,E=t[2]+(t[5]-t[2])*x-r,C=gp(y,E);!d&&this.la&&(C=this.la[m]+Dn(C-this.la[m])),(this.la||(this.la=[0,0]))[m]=C,g[m*3]=C,g[m*3+1]=v,g[m*3+2]=Si(y,E)}g[6]=n,g[7]=r,a.push({p:g,t:0,g:d})}for(this.on=i;a.length&&a[0].t>this.life+.05;)a.shift();a.length>40&&a.shift();let l=this.pos.array,c=this.col_.array,o=0,h=this.M,u=9,f=this.q||(this.q=new Float32Array(8)),p=g=>{for(let d=0;d<2;d++){let m=o*6+d*3;l[m]=f[6]+Pe(f[d*3])*f[d*3+2],l[m+1]=f[d*3+1],l[m+2]=f[7]+pn(f[d*3])*f[d*3+2]}c[o*8]=0,c[o*8+4]=1,c[o*8+3]=c[o*8+7]=g,o++},A=(g,d,m,x,y)=>.5*(2*d+(m-g)*y+(2*g-5*d+4*m-x)*y*y+(3*d-g-3*m+x)*y*y*y);for(let g=0;g<a.length-1&&o<h-u;g++){if(a[g+1].g){o&&this.dup(l,c,o++);continue}let d=a[g>0&&!a[g].g?g-1:g],m=a[g],x=a[g+1],y=a[g+2<a.length&&!a[g+2].g?g+2:g+1];for(let v=0;v<u;v++){let E=v/u;for(let C=0;C<8;C++)f[C]=A(d.p[C],m.p[C],x.p[C],y.p[C],E);p(wi(0,1-(m.t+(x.t-m.t)*E)/this.life))}}a.length>1&&o<h&&(f.set(a[a.length-1].p),p(wi(0,1-a[a.length-1].t/this.life))),this.g.setDrawRange(0,wi(0,o-1)*6),this.pos.needsUpdate=this.col_.needsUpdate=!0,this.o.visible=o>1}dup(t,e,i){for(let n=0;n<6;n++)t[i*6+n]=t[(i-1)*6+n];for(let n=0;n<8;n++)e[i*8+n]=n%4===3?0:e[(i-1)*8+n]}};var Yh=160,vp=new Ae,Tv=new ji,Bv=new X,Rv=new X,_p=new vn,Za=class{constructor(t){this.e=t,this.k={};let e=t.Q.shq,i=`#define INST
`;this.m=Oe({v:i+jr,f:i+Ll,u:Nt,shq:e,side:me}),this.md=Ki({v:i+jr,u:Nt,side:me})}set(t){let e=this.k[t];if(e)return e;let i=this.e.props.geo(t);if(!i)return this.k[t]={n:0,none:1};let n=new _i;for(let o in i.attributes)n.setAttribute(o,i.attributes[o]);n.setIndex(i.index);let r=new $e(new Float32Array(Yh*16),16),a=new $e(new Float32Array(Yh*4),4);r.setUsage(ti),a.setUsage(ti),n.setAttribute("aX",r),n.setAttribute("aT",a);let l=new pe(n,this.m),c=new pe(n,this.md);for(let o of[l,c])o.frustumCulled=!1,o.matrixAutoUpdate=!1;return this.e.extra.add(l),this.e.extraSh.add(c),this.k[t]={ig:n,X:r,T:a,a:l,b:c,n:0}}begin(){for(let t in this.k)this.k[t].n=0}add(t,e,i,n,r={}){let a=this.set(t);if(a.none||a.n>=Yh)return;let l=a.n++;_p.set(r.rx||0,r.ry||0,r.rz||0,"YXZ"),vp.compose(Rv.set(e,i,n),Tv.setFromEuler(_p),Bv.setScalar(r.s||1)),vp.toArray(a.X.array,l*16);let c=a.T.array,o=r.c;c[l*4]=o?o[0]:1,c[l*4+1]=o?o[1]:1,c[l*4+2]=o?o[2]:1,c[l*4+3]=r.e||0}end(){for(let t in this.k){let e=this.k[t];if(!e.none&&(e.ig.instanceCount=e.n,e.a.visible=e.b.visible=e.n>0,e.n))for(let i of[e.X,e.T])i.clearUpdateRanges(),i.addUpdateRange(0,e.n*i.itemSize),i.needsUpdate=!0}}dispose(){for(let t in this.k){let e=this.k[t];e.none||(this.e.extra.remove(e.a),this.e.extraSh.remove(e.b))}this.k={},this.m.dispose(),this.md.dispose()}},Xl=class{constructor(){this.s=Array.from({length:Ts},()=>({id:null,k:0,L:null})),this.tr=[]}flash(t,e,i,n,r,a,l=1){this.tr.push({x:t,y:e,z:i,c:n,r,life:a,t:0,I:l})}reset(){for(let t of this.s)t.id=null,t.k=0,t.L=null;this.tr=[]}update(t,e,i,n){for(let h of e)h.d=Math.hypot(h.x-i.x,(h.z-i.z)*.85)-h.r*.5+(h.pri||0);e.sort((h,u)=>h.d-u.d),this.tr=this.tr.filter(h=>(h.t+=t)<h.life);let r=Math.min(3,this.tr.length),a=new Map;for(let h of e.slice(0,Ts-r))a.set(h.id,h);for(let h of this.s)h.id!=null&&a.has(h.id)?(h.L=a.get(h.id),a.delete(h.id),h.k=Math.min(1,h.k+t*3)):h.id!=null&&(h.k-=t*5,h.k<=0&&(h.id=null,h.k=0));for(let[h,u]of a){let f=this.s.find(p=>p.id==null);if(!f)break;f.id=h,f.L=u,f.k=u.d<-2&&this.warm||this.warm?.02:1}this.warm=1;let l=0,c=At.uPL.value,o=At.uPC.value;for(let h of this.tr.slice(-r)){let u=1-h.t/h.life;c[l].set(h.x,h.y,h.z,h.r),o[l].set(h.c[0],h.c[1],h.c[2]).multiplyScalar(u*u*h.I),l++}for(let h of this.s){if(h.id==null||l>=Ts)continue;let u=h.L,f=u.f?1-u.f*(.5+.5*Math.sin(n*11.3+u.x*5.1)*Math.sin(n*7.1+u.z*3.7))*.55-u.f*.12*Math.sin(n*23.7+u.x):1,p=u.f?.035:0;c[l].set(u.x+Math.sin(n*9+u.z)*p,u.y+Math.sin(n*13+u.x)*p,u.z+Math.cos(n*8+u.x)*p,u.r),o[l].set(u.c[0],u.c[1],u.c[2]).multiplyScalar(f*h.k*h.k),l++}At.uPN.value=l}};var{sin:ii,cos:Yl,abs:yp,min:ca,max:Fn,PI:Li,hypot:Dv,sqrt:Jl,exp:Fv,acos:JS}=Math,Lv=s=>{let t=new zt("#"+s);return new X(t.r,t.g,t.b)},ZS=new Float32Array(4),jS=new Float32Array(4);var zi=(s,t)=>{let e=new Float32Array(4);return Je(e,0,s,0,t,0),e},or=(s,t)=>{let e=[0,0,0];return pi(s,0,t[0],t[1],t[2],e,0),e},An=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],ha=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],ja=s=>Dv(s[0],s[1],s[2]),Pv={wolf:{curl:-.25,tail:.15},dog:{curl:.5,tail:.3},kuro:{side:.62,curl:1.42,tail:.4,base:1},boar:{curl:0,tail:.2,stiff:1}},Zl=class{constructor(t,e){this.S=t,this.key=e;let i=t.e.beasts,n=this.g=i.geo(e);if(!n._i){for(let o of["aJ","aM"])n.attributes[o].gpuType=Cs;n._i=1}let r=this.B=n.userData.rig;this.n=r.length,this.ix={},r.forEach((o,h)=>this.ix[o.r]=h),this.q=Array.from({length:this.n},()=>new Float32Array([0,0,0,1])),this.p=r.map(o=>o.h.slice()),this.m=new Float32Array(504),this.T=Pv[e],this.H=n.userData.height;let a=i.meta.pal[e].slice();for(;a.length<20;)a.push("000000");this.u={uB:{value:this.m},uPal:{value:a.map(Lv)},uLag:{value:new Pt(0,0,0,1)},uFx:{value:new Pt(0,1,0,0)},uRimC:{value:new Pt(.8,.9,1,.8)},uDet:{value:t.st.det},uHgt:Nt.uHgt};let l=t.e.Q.shq;this.mt=Oe({v:ar,f:Xh,u:this.u,shq:l,side:me}),this.md=Ki({v:ar,u:this.u,side:me}),this.a=new pe(n.l1||n,this.mt),this.d=new pe(n.l2||n,this.md);for(let o of[this.a,this.d])o.frustumCulled=!1,o.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d),this.sil=new Zr(t.e,n.l2||n,ar,this.u),this.ph=Math.random(),this.yaw=null,this.sp=0,this.dk=0,this.sit=0,this.lk=0,this.vy=0,this.pit=0,this.rnd=Math.random()*9;let c=this.ix;this.legs=["fl","fr","hl","hr"].map(o=>{let h=[0,1,2,3,4].map(g=>c[o+g]).filter(g=>g!=null),u=c[o+4],f=[c[o+1],c[o+2],c[o+3]],p=u!=null?r[u].h:r[f[2]].t,A={k:o,front:o[0]==="f",root:c[o+0],ch:f,paw:u,toe:p,L:[ja(An(r[f[1]].h,r[f[0]].h)),ja(An(r[f[2]].h,r[f[1]].h)),ja(An(p,r[f[2]].h))]};return A.reach=A.L[0]+A.L[1]+A.L[2],A})}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){let t=this.S.e;this.sil.dispose(),t.extra.remove(this.a),t.extraSh.remove(this.d),this.mt.dispose(),this.md.dispose()}set(t,e,i){this.q[t].set(e),this.p[t][0]=i[0],this.p[t][1]=i[1],this.p[t][2]=i[2]}child(t,e){let i=this.B,n=i[t].p,r=or(this.q[n],An(i[t].h,i[n].h));this.set(t,e?zi(this.q[n],e):this.q[n],ha(this.p[n],r))}update(t,e){let i=this.S,n=this.B,r=this.ix,a=this.T,l=i.e.world;(this.yaw==null||e.jump)&&(this.yaw=e.yaw,this.px=e.x,this.pz=e.z);let c=Dn(e.yaw-this.yaw),o=c*(1-Fv(-10*t));this.yaw=Dn(this.yaw+o),this.wv=Ie(this.wv||0,t>0?o/t:0,9,t),this.sp=Ie(this.sp,e.sp||0,9,t);let h=this.sp,u=i.time+this.rnd;this.dk=Ie(this.dk,e.dead?1:0,7,t);let f=1-this.dk,p=this.legs[0].reach,A=h/Jl(9.8*p),g=1-nn(.35,.6,A),d=nn(1.35,1.8,A),m=g*.95+(1-g-d)*.52+d*.42,x=g*.62+(1-g-d)*.46+d*.3,y=m*Jl(p/.55)/(1+.12*Fn(0,A-1.8)),v=nn(.12,.5,h);this.ph=(this.ph+t/y*v)%1;let E=this.ph,C={hl:0,fl:.25*g+.5*(1-g-d)+.56*d,hr:.5*g+.5*(1-g-d)+.1*d,fr:.75*g+0+.66*d};C.fr<.2&&d<.5&&(C.fr=.75*g%1);let _=e.wind!=null&&!e.charge?e.wind:0,S=e.leap?e.bite:0;this.sit=Ie(this.sit,e.sit?1:0,4,t);let D=this.li=Ie(this.li||0,e.lie?1:0,3.2,t),T=ii(u*2.1)*.006*(1-v),R=v*(d*.055*ii(E*2*Li+1.1)+(1-d)*.014*ii(E*4*Li))-_*.13*this.H-(e.hurt?.05:0),L=0,F=v*d*.13*ii(E*2*Li)+(e.hurt?.12:0)+(S?-.55+S*1:0)-_*.02+(e.dig?.12:0)-this.sit*.55-D*.03,b=Fn(-.22,ca(.22,-this.wv*h*.02))+this.dk*(Li/2)*(this.rnd>4.5?1:-1),N=le(0,1,0,this.yaw),V=zi(zi(N,le(0,0,1,b)),le(1,0,0,F)),Q=n[r.hip].h,U=[0,Q[1]*.92,0],k=[e.x,e.y+(Q[1]*.92+R+T)*f+this.dk*.17*(this.H/.8)-this.sit*Q[1]*.28-D*Q[1]*.73,e.z],W=ha(k,or(V,An(Q,U))),K=v*d*.3*Yl(E*2*Li+.3)+_*.15,lt=Fn(-.35,ca(.35,-this.wv*.05));this.set(r.hip,zi(V,zi(le(1,0,0,K*.5),le(0,1,0,lt*-.6))),W);let ut=["sp1","sp2","sp3"].filter(Ct=>r[Ct]!=null);for(let Ct of ut)this.child(r[Ct],zi(le(1,0,0,-K/ut.length*1),le(0,1,0,lt*.6)));let q=e.look!=null?Dn(e.look-this.yaw):0;yp(q)>2&&(q=0),this.lk=Ie(this.lk,Fn(-1,ca(1,q)),5,t);let at=v*(1-d)*.05*ii(E*4*Li)-v*d*.1*ii(E*2*Li+.6),ht=Ie(this.low||0,e.dig?.85:e.alert?.42:e.sniff?.8:v*d*.35,6,t);this.low=ht;let rt=e.bite!=null?ii(ca(1,e.bite*1.2)*Li):0,Z=ht+at+_*.35-rt*.4-this.dk*.3;this.child(r.neck,zi(le(0,1,0,this.lk*.45+(e.idle2||0)),le(1,0,0,Z*(a.stiff?.25:.75)))),this.child(r.head,zi(le(0,1,0,this.lk*.5),le(1,0,0,-Z*.35+(e.dig?ii(u*15)*.1:0)+rt*.3))),r.jaw!=null&&this.child(r.jaw,le(1,0,0,rt*.55+(e.alert?.1+.05*ii(u*9):.03+.05*v*(.5+.5*ii(u*8))))),r.nose!=null&&this.child(r.nose);let ft=e.wag||0;for(let Ct=0;Ct<4;Ct++){let te=r["ta"+Ct];if(te==null)break;let Yt=(Ct===0?a.base||a.curl*.75:a.curl)*f+(v*.15-_*.2)*(Ct?.3:1);this.child(te,zi(Ct===0&&a.side?zi(le(0,0,1,a.side*f),le(0,1,0,a.side*.5*f)):le(0,0,1,0),zi(le(0,1,0,(ii(u*(ft?13:1.7)-Ct*.7)*(a.tail*(ft?1.1:.35))+this.wv*.05)*f),le(1,0,0,Yt+ii(u*1.3-Ct)*.03))))}let Tt=[ii(this.yaw),Yl(this.yaw)],wt=Yl(this.yaw),Xt=ii(this.yaw);for(let Ct of this.legs){let te=Ct.ch;Ct.root!=null&&this.child(Ct.root);let Yt=n[te[0]].p,ue=ha(this.p[Yt],or(this.q[Yt],An(n[te[0]].h,n[Yt].h))),ce=((E+C[Ct.k])%1+1)%1,se=ca(Ct.reach*.62,h*y*x*.5)*v,Te,oe,H=0;if(ce<x)Te=se*(1-2*ce/x),oe=0;else{H=(ce-x)/(1-x);let Gt=H*H*(3-2*H);Te=-se+2*se*Gt,oe=ii(H*Li)*Ct.reach*(.1+.1*d)*v}S&&(Te=(Ct.front?1:-1)*Ct.reach*.55*ii(S*Li),oe=Ct.reach*.3*ii(S*Li),H=.6),e.dig&&Ct.front&&(Te=.05+.1*ii(u*15+(Ct.k==="fl"?0:Li)),oe=.05+.05*Yl(u*15+(Ct.k==="fl"?0:Li)));let ke=Ct.toe[0]*(1-.15*d),Ee=Ct.toe[2]+Te+(Ct.front?0:this.sit*.26),Ce=e.x+ke*wt+Ee*Xt,St=e.z-ke*Xt+Ee*wt,Qe=l.map?l.hAt(Ce,St):0,qt=e.y-l.hAt(e.x,e.z),Jt=[Ce,Qe+Fn(0,qt)+Ct.toe[1]+oe,St],B=this.q[Yt];if(this.dk>.01){let Gt=ha(ue,or(B,[0,-Ct.reach*.8,(Ct.front?.1:-.05)*Ct.reach]));Gt[1]=Fn(Gt[1],e.y+.05),Jt=Jt.map((Mt,ge)=>Mt+(Gt[ge]-Mt)*this.dk)}let w=zi(N,le(1,0,0,(Ct.front,1*(ii(H*Li)*(Ct.front?.9:.75)+(ce<x?(ce/x)**3*.45*v:0)+_*.15-D*(Ct.front?1.3:1.12))))),Y=this.dk>.3?B:w,dt=or(Y,An(Ct.toe,n[te[2]].h)),ot=An(Jt,dt);if(D>.01){let Gt=Ct.L[0],Mt=Ct.L[1],ge=Qe+Fn(0,qt)+.03,Ve=ue[1]-ge,bi=Ct.front?Mt*.96-Jl(Fn(0,Gt*Gt-Ve*Ve)):-.03*Ct.reach,cs=[ue[0]+Xt*bi,ge,ue[2]+wt*bi];ot=ot.map((cr,lc)=>cr+(cs[lc]-cr)*D)}let xt=An(ot,ue),gt=ja(xt),et=Ct.L[0],nt=Ct.L[1],yt=(et+nt)*.995;gt>yt&&(xt=xt.map(Gt=>Gt*yt/gt),gt=yt),gt=Fn(gt,yp(et-nt)+.01);let O=Fn(-1,ca(1,(et*et+gt*gt-nt*nt)/(2*et*gt))),st=Jl(1-O*O),tt=xt.map(Gt=>Gt/gt),vt=or(B,[0,0,Ct.front?-1:1]),mt=vt[0]*tt[0]+vt[1]*tt[1]+vt[2]*tt[2],Et=[vt[0]-tt[0]*mt,vt[1]-tt[1]*mt,vt[2]-tt[2]*mt],Vt=ja(Et)||1,re=[0,1,2].map(Gt=>ue[Gt]+tt[Gt]*et*O+Et[Gt]/Vt*et*st),pt=ha(ue,xt),Kt=(Gt,Mt,ge,Ve)=>{let bi=or(B,An(n[Ve].h,n[Gt].h)),cs=An(ge,Mt);this.set(Gt,zi(zl(bi[0],bi[1],bi[2],cs[0],cs[1],cs[2]),B),Mt)};Kt(te[0],ue,re,te[1]),Kt(te[1],re,pt,te[2]),this.set(te[2],Y,pt),Ct.paw!=null&&this.set(Ct.paw,this.dk>.3?B:zi(N,le(1,0,0,ii(H*Li)*.9)),ha(pt,dt))}let Ft=this.m;for(let Ct=0;Ct<this.n;Ct++){let[te,Yt,ue,ce]=this.q[Ct],se=n[Ct].h,Te=this.p[Ct],oe=Ct*12,H=1-2*(Yt*Yt+ue*ue),ke=2*(te*Yt-ue*ce),Ee=2*(te*ue+Yt*ce),Ce=2*(te*Yt+ue*ce),St=1-2*(te*te+ue*ue),Qe=2*(Yt*ue-te*ce),qt=2*(te*ue-Yt*ce),Jt=2*(Yt*ue+te*ce),B=1-2*(te*te+Yt*Yt);Ft[oe]=H,Ft[oe+1]=ke,Ft[oe+2]=Ee,Ft[oe+3]=Te[0]-(H*se[0]+ke*se[1]+Ee*se[2]),Ft[oe+4]=Ce,Ft[oe+5]=St,Ft[oe+6]=Qe,Ft[oe+7]=Te[1]-(Ce*se[0]+St*se[1]+Qe*se[2]),Ft[oe+8]=qt,Ft[oe+9]=Jt,Ft[oe+10]=B,Ft[oe+11]=Te[2]-(qt*se[0]+Jt*se[1]+B*se[2])}let Lt=this.u.uFx.value;Lt.x=e.flash||0,Lt.y=e.alpha==null?1:e.alpha,this.mt.transparent=Lt.y<.999,Lt.z=Ie(Lt.z,e.tele||0,18,t);let ae=this.u.uRimC.value;ae.x=At.uSky.value.r,ae.y=At.uSky.value.g,ae.z=At.uSky.value.b,(this.key==="kuro"||this.pet)&&(ae.w=G.mapId==="grove"?3.4:1.4),Uv(this)&&(this.a.geometry=i.e.dist>11?this.g.l1:this.g),this.a.visible=this.d.visible=Lt.y>.01,e.dead||(i.blob(e.x+Tt[0]*.02,e.z+Tt[1]*.02,.3*this.H/.8,.4),i.blob(e.x+Tt[0]*.4*this.H,e.z+Tt[1]*.4*this.H,.22*this.H/.8,.35),i.blob(e.x-Tt[0]*.4*this.H,e.z-Tt[1]*.4*this.H,.22*this.H/.8,.35))}},Ep="uniform float uScat; in vec3 position; in vec3 normal; in vec4 aA; in vec4 aB; out vec3 vN; out vec3 vP; void main(){ float t=uTime*aB.x+aB.y; vec2 c=aA.xz; float R=aA.w*(1.+uScat*2.6); vec3 ctr=vec3(c.x+cos(t)*R,aA.y+sin(t*1.7+aB.y)*1.1,c.y+sin(t)*R); float s=sign(aB.x); vec3 f=vec3(-sin(t)*s,0.,cos(t)*s); vec3 l=vec3(f.z,0.,-f.x); float gl=max(uScat,smoothstep(-.2,.35,sin(uTime*.7+aB.z*5.))); float fl=sin(uTime*(8.5+aB.z*1.5)+aB.z*9.)*gl; vec3 p=position; float ax=abs(p.x); p.y+=fl*ax*ax*1.25+(1.-gl)*ax*.12; p.z-=abs(fl)*ax*.10; p.y+=-fl*.03; float bk=.38*s; vec3 q=vec3(p.x*cos(bk)-p.y*sin(bk),p.x*sin(bk)+p.y*cos(bk),p.z); vP=ctr+l*q.x+vec3(0.,1.,0.)*q.y+f*q.z; vN=l*normal.x+vec3(0.,normal.y,0.)+f*normal.z; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Nv="in vec3 vN; in vec3 vP; void main(){ Surf s=surf(); s.alb=vec3(.012,.012,.016); s.n=normalize(vN); if(!gl_FrontFacing) s.n=-s.n; s.gn=s.n; s.rough=.38; s.spec=1.; vec3 v=normalize(uCam-vP); oCol=vec4(fog(shade(s,vP,v,1.),vP),2.); }",Uv=s=>s.g.l1,jl=class{constructor(t,e){let i=t.e,n=i.beasts.geo("raven"),r=new _i;r.setAttribute("position",n.attributes.position),r.setAttribute("normal",n.attributes.normal),r.setIndex(n.index);let a=new Float32Array(e.length*4),l=new Float32Array(e.length*4);e.forEach((c,o)=>{a.set([c.x,c.y,c.z,c.r],o*4),l.set([c.w,c.p,c.s,0],o*4)}),r.setAttribute("aA",new $e(a,4)),r.setAttribute("aB",new $e(l,4)),r.instanceCount=e.length,this.u=Object.assign({},Nt,{uScat:{value:0}}),this.m=Oe({v:Ep,f:Nv,u:this.u,shq:0,side:me}),this.md=Ki({v:Ep,u:this.u,side:me}),this.a=new pe(r,this.m),this.d=new pe(r.l2||r,this.md),this.e=i,this.g=r;for(let c of[this.a,this.d])c.frustumCulled=!1,c.matrixAutoUpdate=!1;i.extra.add(this.a),i.extraSh.add(this.d)}dispose(){this.e.extra.remove(this.a),this.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}};function Cp(s){let{sin:t,cos:e,min:i,max:n,PI:r,round:a}=Math,l=p=>n(0,i(1,p)),c=(p,A)=>A<46&&(p<200||p>VW-150),o=(p,A,g,d,m,x,y)=>{ctx.fillStyle=y||"rgba(8,7,9,.62)",ctx.fillRect(p-g/2-.5,A-.5,g+1,d+1),ctx.fillStyle=x,ctx.fillRect(p-g/2,A,g*l(m),d)},h=(p,A,g,d)=>{ctx.save(),ctx.translate(p,A);let m=6.2,x=1.2+2.6*g;ctx.beginPath(),ctx.moveTo(-m,0),ctx.quadraticCurveTo(0,-x*1.9,m,0),ctx.quadraticCurveTo(0,x*1.9,-m,0),ctx.closePath(),ctx.fillStyle="rgba(8,7,9,.72)",ctx.fill(),ctx.save(),ctx.clip(),ctx.fillStyle=d?"#e2522e":"#e0b860",ctx.fillRect(-m,-x*2,m*2*g,x*4),ctx.fillStyle="#140c0a",ctx.beginPath(),ctx.arc(0,0,i(x*.85,2),0,r*2),ctx.fill(),ctx.restore(),ctx.lineWidth=.8,ctx.strokeStyle=d?"#ffb090":"#f2e2b8",ctx.stroke(),ctx.restore()},u=(p,A,g,d=1)=>{ctx.save(),ctx.translate(p,A),ctx.scale(d,d),ctx.beginPath(),ctx.moveTo(-1.7,-11),ctx.lineTo(1.7,-11),ctx.lineTo(.8,-3.2),ctx.lineTo(-.8,-3.2),ctx.closePath(),ctx.moveTo(1.4,-.6),ctx.arc(0,-.6,1.4,0,r*2),ctx.lineWidth=2,ctx.strokeStyle="rgba(8,7,9,.75)",ctx.lineJoin="round",ctx.stroke(),ctx.fillStyle=g,ctx.fill(),ctx.restore()},f=(p,A,g)=>{let d=.5+.5*t(g*26);ctx.save(),ctx.translate(p,A),ctx.rotate(r/4),ctx.fillStyle=`rgba(${150+70*d|0},16,10,.92)`,ctx.fillRect(-6.4,-6.4,12.8,12.8),ctx.strokeStyle="#ffd9c8",ctx.lineWidth=.7,ctx.strokeRect(-5.4,-5.4,10.8,10.8),ctx.restore(),text("\u5371",p,A-5.6,{size:10.5,bold:!0,align:"center",color:"#fff2ea",shadow:!1})};s.drawOverlay=function(){if(!this.ready||this.cur!==(G.map&&G.map.id))return;let p=(d,m,x)=>this.toScreen(d,m,x),A=this.time,g=[];for(let d of G.ents)!d.dead&&d.state==="search"&&d.lastSeen&&!g.some(m=>Math.hypot(m.x-d.lastSeen.x,m.y-d.lastSeen.y)<24)&&g.push(d.lastSeen);for(let d of g){if(Math.hypot(d.x-G.pl.x,d.y-G.pl.y)<20)continue;let[m,x]=p(d.x,d.y,.05),y=15+t(A*2.6)*1;ctx.save(),ctx.translate(m,x),ctx.scale(1,.74),ctx.rotate(A*.25),inkImg("enso",-y,-y,y*2,y*2,"#cfd8ea",.42),ctx.restore(),h(m,x,.5,!1)}for(let d of G.ents){if(d.dead)continue;let m=this.st.act.get("e"+this.idOf(d)),x=(m?m.rig.h:1.05)*(d.pose?.8:1)+(d.z||0)*.05,[y,v]=p(d.x,d.y,x+.3);if(!(y<-30||y>VW+30||v<-30||v>VH+30||c(y,v))){if(d.state==="alert")u(y,v,"#ff4a2c",1+.35*n(0,1-d.t*5));else if(d.state==="suspicious"||d.aware>.05&&!inCombat(d))h(y,v-5,l(d.aware),d.aware>.6);else if(d.state==="search")h(y,v-5,.55+.2*t(A*4),!1);else if(d.st.blind>0||d.st.stun>0||d.state==="broken")for(let E=0;E<3;E++){let C=A*5+E*2.1;ctx.globalAlpha=.55+.45*t(C),ctx.fillStyle="#ffe9a8";let _=y+e(C)*6,S=v-1+t(C)*1.8;ctx.beginPath(),ctx.moveTo(_,S-1.8),ctx.lineTo(_+.6,S-.6),ctx.lineTo(_+1.8,S),ctx.lineTo(_+.6,S+.6),ctx.lineTo(_,S+1.8),ctx.lineTo(_-.6,S+.6),ctx.lineTo(_-1.8,S),ctx.lineTo(_-.6,S-.6),ctx.fill(),ctx.globalAlpha=1}if(d.state==="wind"&&d.perilous&&f(y,v-12,d.t),d.marked>0&&!inCombat(d)&&(ctx.globalAlpha=i(1,d.marked),ctx.fillStyle="#e8d8a0",ctx.beginPath(),ctx.moveTo(y-3,v-15),ctx.lineTo(y+3,v-15),ctx.lineTo(y,v-10.5),ctx.fill(),ctx.globalAlpha=1),!d.boss){let[E,C]=p(d.x,d.y,x+.12);if(d.hp<d.maxhp&&o(E,C,22,1.8,d.hp/d.maxhp,"#c8402c"),d.posture>1){let _=l(d.posture/d.postureMax);ctx.fillStyle=d.state==="broken"?"#ff5a3c":_>.75?"#ffb040":"#d8a048",ctx.fillRect(E-11*_,C+3,22*_,1.1)}}if(G.dbTarget===d){let E=.5+.5*t(A*8),[C,_]=p(d.x,d.y,x*.62);ctx.save(),ctx.translate(C,_),ctx.rotate(A*.8),ctx.strokeStyle=`rgba(255,70,44,${.65+E*.35})`,ctx.lineWidth=1.3;for(let T=0;T<4;T++)ctx.beginPath(),ctx.arc(0,0,9+E*1.6,T*r/2+.25,T*r/2+1.2),ctx.stroke();ctx.restore(),ctx.fillStyle="#ff4a2c",ctx.beginPath(),ctx.arc(C,_,1.8,0,r*2),ctx.fill();let S=G.pl,D=S.y<d.y-2&&Math.abs(S.x-d.x)<34?p(S.x,S.y,2.05)[1]-6:1e4;UI.prompt3d={x:y,y:i(v-12,D),s:d.dbKind==="assassinate"?"Assassinate":"Deathblow",c:"#ff9a84"}}}}for(let d of G.fx)if(d.type==="num"){let m=d.t/d.life,x=1-(1-m)*(1-m),[y,v]=p(d.x,d.y+14,1.35),E=m<.12?1.35-m*2.9:1,C=d.s.length>4,_=C?0:d.side||0,S=(d.lane||0)>>(C?0:1);ctx.globalAlpha=l(1.7-m*1.7),text(d.s,y+_*(15+3*d.s.length+11*x),v+3-20*x+7*m*m-S*12-(C?6:0),{size:(d.big?13:9.5)*E,bold:!0,align:"center",color:d.col}),ctx.globalAlpha=1}this.itemHint&&this.itemHint(p)}}var Ov=[6.0606060606060606,6.944444444444445,8.333333333333334,11.11111111111111,16.666666666666668],$l=class{constructor(t){this.o=t,this.mode=0,this.floor=.7,this.reset()}reset(t){this.b=[],this.last=null,this.disp=t?this.disp:0,this.div=t?this.div:1,this.k=t?this.k:1,this.bad=this.good=0,this.wait=40,this.ceil=t?this.ceil:1,this.upAt=-1,this.n=0}tick(t,e){let i=this.last==null?0:t-this.last;if(this.last=t,this.n++,i>0&&i<120&&e)this.wait>0?this.wait--:(this.b.push(i),this.b.length>=90&&(this.judge(this.b.sort((n,r)=>n-r)),this.b=[]));else if(!e&&(this.b.length=0,i>5&&i<40&&(this.idle=this.idle||[],this.idle.push(i),this.idle.length>=60))){let n=this.idle.sort((r,a)=>r-a)[12];(!this.hint||n<this.hint)&&(this.hint=Math.max(1e3/170,n)),this.idle=[]}return this.div>1&&this.n%this.div!==0}judge(t){let e=t[Math.floor(t.length*.08)];for(let r of Ov)if(Math.abs(e-r)<r*.13){e=r;break}e=Math.min(e,1e3/60,this.hint||99),!this.disp||e<this.disp*.87?this.disp=e:e>this.disp*1.2?(this.slowN=(this.slowN||0)+1,this.slowN>4&&(this.disp=e,this.slowN=0)):this.slowN=0;let i=this.disp,n=t.filter(r=>r>i*1.45).length/t.length;this.mode===1&&i<12.5?this.div=Math.max(1,Math.round(16.6/i)):this.mode===2&&(this.div=1),n>.09?(this.good=0,(++this.bad>=2||n>.5)&&(this.bad=0,this.down(i))):(this.bad=0,n<.025&&++this.good>=9&&(this.good=0,this.up()))}set(t){this.k=t,this.wait=24,this.o.scale(t)}down(t){this.upAt>=0&&this.n-this.upAt<700&&(this.ceil=this.k*.93,this.upAt=-1);let e=this.div===1&&t<12.5&&this.mode===0;if(e&&this.k<=.87){this.div=Math.max(2,Math.round(16.6/t)),this.ceil=1,this.set(1);return}this.k>this.floor+.01?this.set(Math.max(this.floor,this.k*(e?.93:.89))):this.o.slower()}up(){this.k>=this.ceil-.01||(this.upAt=this.n,this.set(Math.min(this.ceil,this.k*1.08)))}};var{sin:Wt,cos:we,abs:oi,min:jt,max:li,PI:rc,hypot:he,atan2:Mi,exp:Zh,floor:Ai,sqrt:xw}=Math,Bt=.1,Xe=1.6,tu=X,kv=s=>{let t=new zt(s);return[t.r,t.g,t.b]},Sp={},tc=s=>Sp[s]||(Sp[s]=kv(s)),ua=(s,t)=>{let e=Wt(s*127.1+t*311.7)*43758.5453;return e-Ai(e)},mn=(s,t,e,i)=>s+(t-s)*(1-Zh(-e*i));var rs=s=>rc/2-s,it=(s,t)=>s+Math.random()*(t-s),Gv="CUXOVKL_t",wp="kagenuma_g3",I=window.R3={U:At,T:1,ok:!1,active:!1,want3d:!0,q:2,lens:1,ready:!1,time:0,prog:0,cur:null,camK:{d:25,p:48,y:0,fov:28,fy:.9},ov:null,loadSettings(){let s={};try{s=JSON.parse(localStorage.getItem(wp)||"{}")||{}}catch{}let t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0;this.q=s.q!=null?s.q:t?1:2,this.lens=s.lens!=null?s.lens:1,this.auto=s.auto!==!1,this.man=!!s.man},saveSettings(){try{localStorage.setItem(wp,JSON.stringify({q:this.q,lens:this.lens,auto:this.auto,man:this.man}))}catch{}},init(){this.loadSettings();let s=document.getElementById("world");return this.e=new Ul(s,this.q),this.ok=!0,!0},async load(s){let t=this.e;await t.load(e=>{this.prog=e,s&&s(e)}),this.resize(),this.st=new Ja(t),this.pr=new Za(t),this.lt=new Xl,this.ps=new Va(t),this.packs={},t.world.uFlow=t.world.uFlow||{value:new Pt(0,1,.35,1)},this.ready=!0,this.active=!0,this.ps.onDrop=e=>{Math.random()<.8&&this.blots.push({x:e.x,z:e.z,s:it(.05,.16),t:0,life:26,r:it(0,6),k:Math.random()}),this.blots.length>90&&this.blots.shift()}},async loadPackFor(s){return this.packs[s]||(this.packs[s]=await Is(this.e.base+"maps/"+s+".kgp"))},async prepare(s){if(!this.ready)return;let t=await this.loadPackFor(s),e=this.envFor(s);if(this.cur===s&&this.e.world.pk===t){Qa(e,this.e),this.resetMap(s);return}for(let n in this.packs)n!==s&&delete this.packs[n];let i=this.e;this.st.clear(),Qa(e,i),i.world.build(t),Qa(e,i),this.cur=s,this.pk=t,this.ravens(s),this.resetMap(s)},envFor(s){return ep(s,typeof skyNow=="function"?skyNow(s):null)},ravens(s){this.rv&&(this.rv.dispose(),this.rv=null);let t=Yv[s];if(!t||!this.e.beasts)return;let e=[];t.forEach(([i,n,r,a,l],c)=>{for(let o=0;o<l;o++){let h=a*(.8+.22*o),u=(c+o)%2?1:-1;e.push({x:i*1.6,y:r+o*.9+this.e.world.hAt(i*1.6,n*1.6),z:n*1.6,r:h,w:u*4.2/h,p:c*2.1+o*(.55+.2*c),s:(c*3+o)%5/5})}}),this.rv=new jl(this,e)},dropBeasts(){if(this.beasts){for(let s of this.beasts.values())s.dispose();this.beasts.clear()}},resetMap(s){this.ps.clear(),this.lt.reset(),this.blots=[],this.dropBeasts(),this.env=this.envFor(s),this.applyLens(),this.cells=null,this.snap=!0,this.warmW=6,this.mem=new WeakMap,this.dying=[]},setQuality(s,t){if(this.q=clamp(s,0,3),this.man=!t,this.saveSettings(),!this.ready)return;let e=this.e;this.pr.dispose(),this.st.clear(),this.dropBeasts(),e.scale=1;{let i=this.pace.mode;this.pace.reset(),this.pace.mode=i,this.pace.floor=[.6,.7,.72,.68][this.q]}e.setQ(this.q);for(let i of["Q","D"])e.fxs.remove(this.ps[i].o);this.pr=new Za(e),this.ps=Object.assign(new Va(e),{onDrop:this.ps.onDrop}),this.st=new Ja(e),this.beasts=null,this.cur&&(Qa(this.env,e),this.applyLens()),this.snap=!0},setLens(s){this.lens=clamp(s,0,2),this.saveSettings(),this.applyLens()},applyLens(){let s=this.env;if(!s||!this.e)return;let t=[{b:.55,v:.5,g:0,s:.5},{b:1,v:1,g:.45,s:.26},{b:1.35,v:1.2,g:1,s:.3}][this.lens],e=this.e.pp;e.bloom=s.bloom*t.b,e.vig=s.vig*t.v,e.grain=t.g,e.sharpen=t.s},resize(){if(!this.ok)return;let s=innerWidth,t=innerHeight;this.e.r&&(this.ready||this.prog>.5)&&this.e.resize(s,t,window.devicePixelRatio||1)},toScreen(s,t,e=0){let i=s*Bt,n=t*Bt,r=this.e.project(i,this.e.world.hAt(i,n)+e,n,Np);return[(r.x*cv.width-OX)/SCALE,(r.y*cv.height-OY)/SCALE]}};I.idOf=s=>os(s).id;var Np={},Jh=new tu;I.titleCam=()=>{I.title=1,I.camO={d:8.6,p:8,y:-5,fy:1.72,x:G.pl.x*Bt-1.9,z:G.pl.y*Bt-.5,dof:.22,k:1},I.titleO=I.camO,I.snap=!0};var Qv=[[-2.7,-6.6,2.1],[-.9,-5.6,1.3],[.8,-6.9,2.3],[2.6,-5.7,1.6],[4.4,-7,2]];function zv(s){I.wz0==null&&(I.wz0=At.uWind.value.z),At.uWind.value.z=1.25+.3*Wt(I.time*.5);let t=G.pl.x*Bt,e=G.pl.y*Bt,i=I.e.world,n=I.camO;n.y=-5+1.6*Wt(I.time*.11),n.x=t-1.9+.18*Wt(I.time*.13+1),Qv.forEach(([r,a,l],c)=>{let o=t+r,h=e+a,u=i.hAt(o,h);I.ps.fire("tf"+c,o,u+.1,h,l,s,.8),I.glow(o,u+.7*l,h,2.2*l,[1.5,.62,.18],.3),I.LL.push({id:"tl"+c,x:o,y:u+1.5,z:h+.6,r:11,c:[6.5,2.7,.85],f:.5,pri:-9}),I.ps.rate("ts"+c,1.1,s,()=>I.ps.add({k:"smoke",x:o,y:u+1.4*l,z:h,vx:0,vy:it(.8,1.5),vz:0,wd:.9,w:it(.6,1.1),gr:2.8,c:[.09,.075,.07],a:.3,life:it(4,7),ro:it(-.4,.4)}))})}var Up=()=>G.alpha==null?1:G.alpha,ac=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.px:s.x,e=s._ox;return e==null||oi(t-e)>24?t:e+(t-e)*Up()},oc=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.py:s.y,e=s._oy;return e==null||oi(t-e)>24?t:e+(t-e)*Up()},as=(s,t)=>(t.x=ac(s)*Bt,t.z=oc(s)*Bt,t.y=I.e.world.hAt(t.x,t.z)+(s.z||0)*Bt*.5,t),os=s=>{let t=I.mem.get(s);return t||I.mem.set(s,t={id:++Hv,t:0,n:0}),t},Hv=0,Mp={nin:["nin","nins"],kat:["kat","kats"],kama:["kama",null],dark:["nin","nins"]};function Vv(s){let t=ITEMS[P.eq.weapon]||{},e=Mp[t.wt]||Mp.nin,i=t.trail||["#6a7888","#a0b0c0","#e8eef4"];if(I.wk!==P.eq.weapon||s._w!==P.eq.weapon){s._w=I.wk=P.eq.weapon;let n=t.col3||{};s.L.st="one",s.setWeapon(e[0],e[1],Object.assign({16:"#c4c8cc",17:"#4a4a52",18:"#1c1c26",19:"#16161c"},n))}return i}function rn(s){return s*s*(3-2*s)}function Wv(s){let t=G.pl,e=I.st.get("ren","ren"),i={};as(t,i);let n=Vv(e),r=angOf(t);i.yaw=rs(r);let a=(A,g)=>{i.act=Object.assign({k:A},g)},l=G.inFight||G.ents.some(A=>!A.dead&&inCombat(A)&&he(A.x-t.x,A.y-t.y)<170);I.drawT=l||["attack","dash","spin","guard","deathblow","recoil","stagger"].includes(t.state)||t.charge>.1?3.2:li(0,(I.drawT||0)-s);let c=I.drawT>0&&P.eq.weapon;i.out=!!c,!c&&e.wn==="kama"&&(i.hideW=!0),i.st=t.sneak?"sneak":c?"combat":"relax",i.sp=t.state==="normal"||t.state==="guard"?he(t.vx,t.vy)*Bt:0,t.state==="normal"&&t.sneak&&c&&i.sp<.2&&(i.st="sneak"),i.mvx=t.vx,i.mvz=t.vy;let o=t.T1||.13,h=t.T2||.24,u=t.T3||.4,f=t.t;switch(t.state){case"normal":t.charge>.12?a("chg",{cut:"H",u:jt(.9,.35+t.charge),upper:1,fade:.15}):t.anim==="push"&&(a("push",{c:"push",t:e._pt=(e._pt||0)+s,fade:.15,nol:1}),i.out=!1);break;case"attack":if(t.thr){a("thr",{cut:"throw",u:.4+jt(2.4,(f-.1)/.1),fade:.05,nol:1,free:1});break}{let A=f<o?.25+.75*f/o:f<h?1+(f-o)/(h-o):2+(f-h)/(u-h+(t.combo===3?.24:.1));a("atk"+t.combo+(e._n=t.t<(e._lt||0)?(e._n||0)+1:e._n||0)%2,{cut:"ABC"[t.combo-1]||"A",u:A,fade:.055,out:.16}),A>.85&&A<2.35&&(i.trail=n)}break;case"recoil":a("rcl",{cut:"A",u:1.5-jt(1,f/.2)*.9,fade:.03,out:.14});break;case"dash":a("dash",{cut:"T",u:1+jt(1,f/.17)*.9,fade:.03}),i.trail=n;break;case"roll":{let A=t.rollD||.52;a("roll",{c:"roll",t:jt(1,f/A)*1.18,fade:.05,out:.14,nol:1}),i.yaw=rs(Mi(t.rollV[1],t.rollV[0])),i.turn=40,i.held=0;break}case"cast":a("cast",{c:"castI",t:.3+f*1.6,fade:.12,nol:1}),i.out=!1;break;case"spin":{let A=jt(1,f/.36);a("spin",{cut:"B",u:1.35+A*.5,fade:.05,out:.18}),i.spin=-rn(A)*rc*2,i.yaw=rs(Mi(DV[t.spinDir||t.dir][1],DV[t.spinDir||t.dir][0])),i.trail=n;break}case"guard":a("blk",{c:"block",t:jt(.5,t.guardT*2.6),upper:1,fade:.06}),i.guard=1,i.sp=he(t.vx,t.vy)*Bt;break;case"hurt":a("hit",{c:"hit2",t:jt(.43,f*1.5),fade:.03,out:.14});break;case"stagger":a("stg",{c:"getup",t:.55+jt(.95,f*1.1),fade:.08,out:.2,nol:1});break;case"lift":a("lift",{c:"yes",t:0,mix:["aim",0,0],fade:.15,nol:1}),i.out=!1,i.lift=1;break;case"deathblow":{let A=f<.14?f/.14:f<.3?1+(f-.14)/.16:2+(f-.3)/.3;a("db",{cut:t.dbK==="assassinate"?"T":"C",u:A,fade:.05,out:.2}),A>.8&&A<2.3&&(i.trail=["#7a1018","#ff5a50","#fff0ea"]);break}case"dead":a("dead",{c:"death1",t:jt(2.38,f*1.15),fade:.1,nol:1});break}if(e._lt=t.t,t.poseA){let A=t.poseA;A.t+=s;let g=rn(jt(1,A.t/A.d));t.pose=A.c,t.poseT=A.a+(A.b-A.a)*g,A.end&&g>=1&&(t.poseA=t.pose=null,t.poseT=0)}{let A=ls();i.mood=t.state==="dead"?"dead":t.state==="hurt"||t.state==="stagger"?"pain":t.state==="deathblow"?"shout":t.state==="cast"?"think":c?t.state==="attack"||t.state==="spin"?"anger":"grim":"calm",A&&A.name==="Ren"?nc(i,A,"ren"):A&&A.name&&I.cv&&(i.mood=A.mood==="sad"?"sad":A.mood==="shock"?"doubt":"calm")}if(t.state==="normal"&&!t.poseT){let A=ls();if(A&&A.name==="Ren"&&!A.think){let g=sc(A,"ren",1);g&&(i.act=g),i.pitch=lr(A)}}t.poseT&&t.pose&&(a("st"+t.pose,{c:t.pose,t:t.poseT,fade:.25,nol:1}),i.out=!1),i.flash=t.flash>.78?.4:t.flash>0&&t.flash<.7?.13*(.5+.5*Wt(t.flash*38)):0,i.alpha=t.smokeT>0?.42:1,i.cold=t.smokeT>0?.25:0,t.smokeT>.7&&I.ps.rate("smk",16*I.e.Q.parts,s,()=>I.ps.add({k:"smoke",x:i.x+it(-.8,.8),y:i.y+it(.1,1.1),z:i.z+it(-.7,.7),vx:it(-.3,.3),vy:it(.05,.3),vz:it(-.3,.3),wd:.35,w:it(.45,.8),gr:.9,c:[.36,.355,.34],a:.3,life:it(1,2),rot:it(0,6),rv:it(-.4,.4),fi:1})),t.poisonT>0&&(i.tele=0);let p=I.lookAt(t);if(p!=null&&(i.look=p),i.rim=li(i.rim||0,{grove:3.4,cave:1.7,castle:1.7,fortress:1.7}[G.mapId]||1.1),I.hs=i,e.update(s,i),I.ha=e,t.liftItem){let A=e.sk.pw,g=e.rig.bi,d=i.x,m=i.y+2.16+Wt(I.time*3)*.02,x=i.z+.16;I.itemProp(t.liftItem,d,m,x,I.time*1.4,2),I.ps.rate("lift",14,s,()=>I.ps.add({k:"mote",x:d+it(-.3,.3),y:m+it(-.3,.3),z:x+it(-.2,.2),vx:0,vy:.25,vz:0,w:it(.012,.03),c:[2.4,1.7,.7],a:1,life:.8})),I.liftL={id:"lift",x:d,y:m+.2,z:x+.5,c:[2.4,1.7,.8],r:3.2,pri:-9}}else I.liftL=null}var qv=[[/iron/,"p_iron"],[/gourd|sake|potion|medic|salve|balm/,"p_med"],[/horoku|bomb/,"p_bomb"],[/scroll|makimono|letter|map|order|seal/,"p_scroll"],[/kunai|shuriken|needle/,"p_kunai"],[/onigiri|hyoro|gedoku|herb|makib/,"p_misc"]];I.itemProp=(s,t,e,i,n,r)=>{let a=ITEMS[s]||{};if(a.type==="weapon"){I.pr.add(/kama/.test(s)?"w_kama":"w_show",t,e+.1,i,{ry:n});return}let l=a.type==="armor"?"p_cloth":a.type==="charm"?"p_charm":"p_scroll";for(let[c,o]of qv)if(c.test(s)){l=o;break}I.pr.add(l,t,e-.1,i,{ry:n,s:{p_iron:1.15,p_cloth:1.1,p_charm:1.5}[l]||r})};I.lookAt=s=>{let t=null,e=60;for(let i of G.map.npcs)if(visibleNpc(i)){let n=he(i.px-s.x,i.py-s.y);n<e&&(e=n,t=[i.px,i.py])}for(let i of G.ents)if(!i.dead){let n=he(i.x-s.x,i.y-s.y)*.8;n<e+50&&n<110&&(e=n,t=[i.x,i.y])}return t?Mi(t[0]-s.x,t[1]-s.y):null};var bp={merchant:["arms","idle"],villager:["idle","arms"],villager2:["arms","idle"],informant:["arms"],woman:["idle","formal"],woman2:["formal","idle"],haru:["idle","formal"],mother:["idle"],miko:["formal"],clerk:["formal","idle"],innkeep:["formal","idle"],priest:["formal"],magistrate:["formal"],child:["idle"],oldwoman:["idle"],monk_npc:["idle"],gonbei:["arms","idle"]};function ls(){for(let s=UI.stack.length-1;s>=0;s--){let t=UI.stack[s];if(t instanceof Dialog)return t}return null}I.talker=ls;function Op(s){let t=s&&s.por,e=null,i=1e9;{let n=G.talkN;if(n&&s&&s.name&&(n.as===s.name||n.spr===t)&&G.map.npcs.includes(n)&&visibleNpc(n))return I.spk=n}if(s&&s.name){for(let n of G.map.npcs)if(n.as===s.name&&visibleNpc(n)){let r=he(n.px-G.pl.x,n.py-G.pl.y)-(n===G.talkN?40:0);r<i&&(i=r,e=n)}}if(t&&!e){for(let n of G.map.npcs)if(visibleNpc(n)&&n.spr===t){let r=he(n.px-G.pl.x,n.py-G.pl.y);r<i&&(i=r,e=n)}}if(s&&!e&&s.name){let n=s.name.toLowerCase().split(" ").pop();for(let r of G.map.npcs)if(visibleNpc(r)&&(r.id.startsWith(n)||r.spr===n)){e=r;break}}if(s&&!e&&s.name&&s.name!=="Ren"){let n=s.name.toLowerCase();e=(G.party||[]).find(r=>!r.down&&(r.spr===t||r.kind===n))||null}return I.spk=e}var eu={ren:"calm",yuki:"calm",yuki_mask:"grim",sota:"calm",gonbei:"warm",woman:"warm",haru:"sad",mother:"sad",woman2:"sad",miko:"calm",clerk:"calm",hoshi:"warm",gunboy:"sad",innkeep:"warm",oldwoman:"warm",merchant:"warm",child:"warm",priest:"calm",smith:"calm",monk_npc:"calm",gensai:"grim",magistrate:"grim",crow2:"grim",samurai:"grim",ashigaru:"grim",gate_guard:"grim",bandit:"grim",tozo:"anger",hanzaki:"anger"},Kv={gensai:1,magistrate:1,crow:1,crow2:1,samurai:1,oda_officer:1,ashigaru:1,gate_guard:1,gunner:1,bandit:1,looter:1,tozo:1,ronin:1,monk:1,hanzaki:1};function Xv(s,t){if(s.mk===s.pi&&s.ms===t)return s.mood;s.mk=s.pi,s.ms=t;let e=(s.pages[s.pi]||[]).join(" "),i=Kv[t],n=eu[t]||"calm";return/[A-Z]{4,}[^a-z]*!|!!/.test(e)?n="shout":/!/.test(e)?n=i?"anger":/\b(thank|good|ha|welcome|glad|look)\b/i.test(e)?"warm":"shock":/\b(dead|died|buried|grave|graves|ashes|burned|cried|weep|tears|sorry|forgive|alone|lost|mother|father|goodbye|last time|too late)\b/i.test(e)?n=i?"grim":"sad":/\b(kill|blood|traitor|coward|liar|fool|knife|blade)\b/i.test(e)?n="grim":/\b(ha|heh|laugh|laughed|smile|joke|thank you|thanks|welcome|friend|rice|sake|supper|lucky)\b/i.test(e)?n=i?"doubt":"warm":/\?\s*$/.test(e)?n="doubt":(/…|\.\.\./.test(e)||s.think)&&(n="think"),s.mood=n}var nc=(s,t,e)=>{s.mood=Xv(t,e),s.talk=t.think||t.ch>=t.total()?0:1},Yv={village:[[12,9,6.5,6,2]],forest:[[22,6,7,6.5,2],[10,13,7.5,6,1]],town:[[33,6,7.5,6,2]],pass:[[12,24,6.5,6,2],[26,13,7.5,7,2]],fortress:[[14,24,6,5.5,3],[22,26,7.5,7,2]],castle:[[14,35,6,6,3]]},Ip={ren:["talk",0,"no",0,"interact"],yuki:["no","talk",0,"interact"],yuki_mask:[0,"no",0,"talk"],gensai:["arms","no","arms","lantern","no"],sota:["no",0,"no"],magistrate:["no","interact",0],priest:["formal2","no","interact"],informant:["arms","no","arms","lantern"],merchant:["talk","interact","arms"],crow2:["arms","no"],samurai:["arms","no"],gonbei:["no","talk",0,"no"],"":["talk","no",0,"interact","talk"]},Tp={interact:1,lantern:1,no:.8};function sc(s,t,e){if(I.gD!==s&&(I.gD=s,I.gn=(I.gn||0)+1,I.g0=I.time),s.think||s.ch>=s.total()&&I.time-I.g0>2.2)return null;let i=Ip[t]||Ip[""],n=i[(I.gn+(s.name||"").length)%i.length];if(!n||n==="formal2")return null;let r=I.st.cl.c[n].d,a=I.time-I.g0;return{k:"g"+n,c:n,mix:n==="interact"?["idle",I.time*.8%2,.52]:n==="talk"?["idle",I.time*.8%2,.3]:null,t:Tp[n]?jt(r*.8,a*Tp[n]):a*.9%r,fade:.38,out:.45,upper:e,look:1}}function Jv(s){if(!s._pl){let t=I.st.pk.meta.meshes["w_"+s.L.w],e=s.rig.h/1.74;s._pl=[[-.03,(t.c[1]+t.e+.015)/e,.36],[0,-1,.03],[0,0,1],-.17]}return s._pl}var lr=s=>s&&!s.think&&s.ch<s.total()?.035*Wt(I.time*5.1)*(.5+.5*Wt(I.time*1.7)):0,jh=s=>{let t=I.cv&&I.cv.shot;if(!t||I.camO)return!1;let e=I.e.cam.position,i=s.x*Bt,n=s.y*Bt,r=he(i-e.x,n-e.z),a=he(t.sp[0]-e.x,t.sp[2]-e.z);if(r>a-.3)return!1;let l=(t.sp[0]-e.x)/a,c=(t.sp[2]-e.z)/a,o=(i-e.x)*l+(n-e.z)*c;return o>-.8&&oi((i-e.x)*c-(n-e.z)*l)<o*.5+.9},$a={lute:{p:"biwa",at:[-.22,.52,.2],rx:-.12,rz:-.8,r:[-.13,.65,.3,-1,.5],l:[.27,1,.16,-1.7]},basket:{p:"basket",at:[0,.94,.31],r:[-.25,.97,.28,-1.25],l:[.25,.97,.28,-1.25]}},Zv={hoshi:"lute",mother:"basket"},Bp={},jv=(s,t)=>Bp[s]||(Bp[s]=(e=>({...e,at:[e.at[0],e.at[1]+t,e.at[2]+.02],r:e.r&&[e.r[0],e.r[1]+t,e.r[2]+.02,...e.r.slice(3)],l:e.l&&[e.l[0],e.l[1]+t,e.l[2]+.02,...e.l.slice(3)]}))($a[s]));$a.bale={p:"bale",at:[0,1.03,.37],r:[-.2,.9,.33,-1.55],l:[.2,.9,.33,-1.55]};$a.yoke={p:"yoke",at:[-.17,1.455,.02],r:[-.17,1.44,.3,-1.75,.2],sw:1};var Rp={sweep(s,t,e){let i=e*2.1,n=Wt(i)+.25*Wt(i*2+.6),r=-.16-.1*n,a=.3,l=.8+.03*we(i*2),c=-.05+.46*n,o=.66+.1*we(i),h=he(r-c,l,a-o);if(t.poseP=[[r,l,a],[(r-c)/h,l/h,(a-o)/h],[0,0,1],.4],t.pitch=.22,we(i)>.55&&I.fr%7===0){let u=t.x+Wt(t.yaw)*o+we(t.yaw)*c,f=t.z+we(t.yaw)*o-Wt(t.yaw)*c;I.ps.puff(u,t.y+.06,f,1,{w:.3,s:.5,a:.1,c:I.dustC})}},chop(s,t,e){let n=e%3.8,r=Ai(e/3.8),a=[[-.22,.92,.26],[-.05,.45,.89],[0,-.89,.45],-.2],l=[[-.05,1.6,.06],[-.02,.5,-.86],[0,.86,.5],-.2],c=[[-.03,.6,.42],[0,-.12,.99],[0,-.99,-.12],-.2],o=rn(jt(1,li(0,(n-.7)/.75))),h=jt(1,li(0,(n-1.75)/.13)),u=rn(jt(1,li(0,(n-2.5)/.7))),f=(x,y,v)=>[0,1,2].map(E=>x[E].map((C,_)=>C+(y[E][_]-C)*v)).concat([-.2]);t.poseP=u>0?f(c,a,u):h>0?f(l,c,h*h):f(a,l,o),t.poseF=h>0&&u===0?30:9,t.pitch=-.1*o*(1-h)+.52*h*(1-u)+.08;let p=t.x+Wt(t.yaw)*.86,A=t.z+we(t.yaw)*.86,g=t.y+.425,d=li(0,n-1.84),m=x=>Wt(r*12.99+x*78.2)*43758.5%1;if(d>0&&s.cut!==r){s.cut=r,I.ps.puff(p,g+.08,A,3,{w:.22,s:.7,a:.16,c:[.55,.42,.26]});let x=he(G.pl.x-s.px,G.pl.y-s.py);x<120&&!UI.stack.length&&Snd.sfx("wood",{v:.5*(1-x/130)})}for(let x of[-1,1]){let y=jt(1,d*2.4),v=x*(.3+.16*Math.abs(m(x)))*y,E=d>0?li(-.36,.55*d-4.9*d*d):0,C=x*jt(1.57,d*6),_=n<.35?n/.35:1;I.pr.add("half",p+Wt(t.yaw+1.57)*v,g+E,A+we(t.yaw+1.57)*v,{ry:t.yaw+1.57+(x>0?0:rc),rx:Math.abs(C)*.98,s:_})}},forge(s,t,e){let n=e%4.6,r=Ai(e/4.6),a=[0,.92,1.84],l=[[-.2,1.06,.34],[0,.74,-.67],[0,.67,.74]],c=[[-.14,1.52,.16],[0,.6,-.8],[0,.8,.6]],o=[[-.08,.8,.5],[0,-.1,.99],[0,-.99,-.1]],h=(A,g,d)=>[0,1,2].map(m=>A[m].map((x,y)=>x+(g[m][y]-x)*d)).concat([0]),u=h(l,l,0),f=7,p=.1;for(let A=0;A<3;A++){let g=n-a[A];if(g<0||g>.92)continue;let d=A===2?.7:1;if(g<.55)u=h(l,c,rn(g/.55)*d),p=.1-.1*d*rn(g/.55);else if(g<.66)u=h(h(l,c,d).slice(0,3),o,((g-.55)/.11)**2),f=34,p=.3;else{u=h(o,l,rn((g-.66)/.26)),f=16,p=.3-.2*(g-.66)/.26;let m=r*3+A;if(s.hitN!==m){s.hitN=m;let x=t.x+Wt(t.yaw)*.86,y=t.z+we(t.yaw)*.86,v=t.y+.62;for(let E=0;E<(A===2?5:12)*I.e.Q.parts;E++)I.ps.add({k:"ember",x,y:v,z:y,vx:it(-1.6,1.6),vy:it(.6,2.4),vz:it(-1.4,1.4),wd:0,g:6,w:it(.007,.016),c:[4.2,1.7,.4],life:it(.25,.7),fl:2,ph:it(0,6),fi:.02});I.glowT={x,y:v,z:y,t:.12},UI.stack.length||Snd.sfx("anvil",{x:s.px,y:s.py,v:A===2?.45:.8})}}}t.poseP=u,t.poseF=f,t.pitch=p+.1,I.glowT&&I.glowT.t>0&&(I.glowT.t-=.016,I.glow(I.glowT.x,I.glowT.y,I.glowT.z,1.1,[2.4,1,.3],I.glowT.t*3))},reap(s,t,e){t.act={k:"reap",c:"harvest",t:e*.8%2.5,free:1,fade:.3}},chat(s,t,e){(Ai(e/3.6)%2?1:0)===(s.turn||0)?t.act={k:"chat",c:"talk",t:e%2.93,upper:1,fade:.4,out:.5,look:1}:t.pitch=.05*Wt(e*2.2)}};function $v(s){let t=ls(),e=Op(t);for(let n of G.map.npcs){if(!visibleNpc(n))continue;let r=n.px*Bt,a=n.py*Bt;if(he(r-I.f.x,a-I.f.z)>30||t&&n!==e&&n.pose!=="dead"&&jh({x:n.px,y:n.py}))continue;n.poseIf&&(n.pose=n.poseIf());let l=0;if(n.touch){let d=n.touch;d.t=(d.t||0)+s,l=rn(jt(1,d.t/d.d)),d.off&&(l=1-l,l<=0&&(n.touch=null))}if($h[n.spr]){I.beast("n"+os(n).id,n.spr,n,s,{lie:n.pose==="lie",sit:n.pose==="sit",alert:n.alert,wag:n.wag,sp:n.mv?n.mv.speed*Bt:0});continue}let c=I.st.get("n"+os(n).id,n.spr),o={};as(n,o),n.roof&&(o.y+=n.roof);let h=DV[n.dir||"down"];o.yaw=rs(Mi(h[1],h[0])),o.turn=7;let u=n.hold||Zv[n.spr],f=ic[n.pose]&&$a[u]?jv(u,u==="lute"?-.3:-.7):$a[u];f&&n.pose!=="dead"&&(o.hold=f),n===e&&t&&!n.mv&&he(n.px-G.pl.x,n.py-G.pl.y)<60&&n.pose!=="dead"&&(o.yaw=Mi(G.pl.x-n.px,G.pl.y-n.py));let p=la[n.spr]||{};o.st="relax",o.out=!p.sh;let A=bp[n.spr]||["idle"],g=ua(n.x0+os(n).id*3.7,n.y0);if(o.idle=A[Ai(g*7+I.time/(9+g*8))%A.length],o.idleR=.7+g*.3,o.mood=n===e&&t?null:eu[n.spr],n===e&&t&&nc(o,t,n.spr),n.spr==="dead"||n.pose==="dead")o.hideW=!0,o.mood="dead",o.talk=0,o.act={k:"lie",c:g<.5?"death1":"death2",t:9},g>=.5&&(o.act.t=.83);else if(n.pose==="sit")o.act={k:"sit",c:"sit",t:I.time*.6%1.6},n.seat!==0&&I.pr.add("boulder",o.x-Wt(c.yaw||o.yaw)*.16,o.y-.2,o.z-we(c.yaw||o.yaw)*.16,{s:.4,ry:1.3}),n===e&&(o.pitch=lr(t)*1.5);else if(n.pose==="kneel")o.act={k:"kneel",c:"kneel",t:2.4+.1*Wt(I.time)};else if(ic[n.pose]){let d=n===e?lr(t):0;o.act={k:n.pose,c:n.pose,t:I.time*.8+g*9,fade:.5,look:1},o.pitch=d*1.3+(n.bow?.3+.05*Wt(I.time*1.7+g*9):0),n.job&&Rp[n.job](n,o,I.time+g*20)}else if(n.poseA){let d=n.poseA;d.t=(d.t||0)+s;let m=rn(jt(1,d.t/d.d));o.act={k:"pa"+d.c,c:d.c,t:d.a+(d.b-d.a)*m,fade:.3,out:.4,upper:d.up==null?1:d.up,look:1},d.end&&m>=1&&(n.poseA=null)}else if(p.st==="great")o.poseP=Jv(c),n===e&&(o.pitch=lr(t)*1.6);else if(n===e&&t){let d=f?null:sc(t,p.st==="pole"?"-":n.spr,1);d&&p.st!=="pole"&&(o.act=d),o.pitch=lr(t)}if(n.job&&!ic[n.pose]&&!n.mv&&!(n===e&&t)&&Rp[n.job](n,o,I.time+g*20),o.touch=l,n.toRen&&(o.yaw=Mi(G.pl.x-n.px,G.pl.y-n.py)),!n.mv&&he(n.px-G.pl.x,n.py-G.pl.y)<62&&(o.look=Mi(G.pl.x-n.px,G.pl.y-n.py)),c.update(s,o),o.hold){let d=o.hold,m=c.yaw,x=c.rig.h/1.74,y=d.at[0]*x,v=d.at[2]*x,E=d.sw&&n.mv?Wt((n.af||0)*1.1):0;I.pr.add(d.p,o.x+we(m)*y+Wt(m)*v,o.y+(d.at[1]+E*.016)*x,o.z-Wt(m)*y+we(m)*v,{ry:m,rx:(d.rx||0)+E*.012,rz:d.rz||0,s:x})}}let i=I.cv&&I.cv.door;if(i&&i.spr!==void 0&&t&&t.por&&la[t.por]){i.spr=t.por;let n=I.st.get("door",t.por),r={};as({x:i.px,y:i.py},r),r.yaw=Mi(G.pl.x-i.px,G.pl.y-i.py),r.st="relax",r.out=!(la[t.por]||{}).sh,r.idle=(bp[t.por]||["idle"])[0],nc(r,t,t.por);let a=sc(t,t.por,1);a&&(r.act=a),r.pitch=lr(t),n.update(s,r)}}var $h={wolf:1,dog:1,boar:1,kuro:1},t_=["#8a3a34","#e89080","#fff4ec"],e_=["#c01810","#ff4a30","#fff0e0"];I.beast=(s,t,e,i,n)=>{I.beasts||(I.beasts=new Map);let r=I.beasts.get(s);r||I.beasts.set(s,r=new Zl(I,t)),r.seen=I.fr;let a=Object.assign({},n);as(e,a),e.up&&(a.y+=e.up),a.yaw==null&&(a.yaw=rs(angOf(e))),r.update(i,a)};function i_(s){for(let t of G.party||[]){let e={flash:t.flash>.66?.34:0};if(t.kind==="kuro"){e.dead=t.down,e.bite=t.atkT>0?1-t.atkT/.25:null,e.dig=G.digFound&&he(t.vx,t.vy)<6,e.sp=he(t.vx,t.vy)*Bt;{let c=e.sp<.1&&!t.down&&t.state==="follow"&&!G.inFight&&!I.combatNear&&!(t.atkT>0);t.rest=c?(t.rest||0)+s:0;let o=G.map.room?1.6:5;e.lie=t.rest>o+9&&!e.dig,e.sit=t.rest>o&&!e.lie,e.wag=t.rest>0&&t.rest<1.4||I.spk===t}I.spk!==t&&jh(t)&&(e.alpha=0),I.beast("kuro","kuro",t,s,e),t.atkT>0&&(t.atkT-=s);continue}let i=I.st.get("p"+t.kind,t.spr),n={};as(t,n),n.yaw=rs(angOf(t)),n.sp=he(t.vx,t.vy)*Bt;let r=t.state==="fight";n.st=r?"combat":G.pl.sneak?"sneak":"relax",n.out=r,n.flash=e.flash;let a=os(t);if(t.atkT>0){a.at>0||a.n++,t.atkT-=s;let c=1-li(0,t.atkT)/.25;n.act={k:"a"+a.n%2,cut:"AB"[a.n%2],u:.8+c*2,fade:.05,out:.16},c<.75&&(n.trail=["#6a3a58","#e090b8","#fff0f8"])}if(a.at=t.atkT,n.mood=t.down?"pain":r?"grim":eu[t.spr],t.down)n.act={k:"down",c:"kneel",t:jt(2.4,.4+t.t),nol:1};else if(I.spk===t){let c=ls();if(c){nc(n,c,t.spr),n.yaw=Mi(G.pl.x-t.x,G.pl.y-t.y);let o=sc(c,t.spr,1);o&&(n.act=o),n.pitch=lr(c)}}else jh(t)&&(n.alpha=0);let l=I.lookAt(t);l!=null&&(n.look=l),i.update(s,n)}}function n_(s){let t=I.eById||(I.eById=new Map);t.clear();for(let e of G.ents){let i=e.x*Bt,n=e.y*Bt;if(he(i-I.f.x,n-I.f.z)>34)continue;let r=os(e),a=e.state==="wind";t.set("e"+r.id,e);let l=a?jt(1,e.t/e.windT):e.state==="act"?1+jt(1,e.t/li(.1,e.actT)):e.state==="rec"?2+jt(1,e.t/jt(.6,e.recT)):0;if(a&&r.ps!=="wind"&&(r.n++,r.gl=0),a&&!r.gl&&e.move!=="shoot"&&!$h[e.spr]&&e.t>e.windT*.14){r.gl=1;let y=I.st.get("e"+r.id,e.spr),v=y&&y.wP?y.bladeSeg([]):null;v&&I.ps.add({k:"flare",x:v[3],y:v[4],z:v[5],w:e.perilous?1:.72,c:e.perilous?[4.5,.9,.4]:[2.6,2.7,3],life:.26})}r.ps=e.state;let c=a&&e.move!=="shoot"?e.perilous?.55+.35*Wt(e.t*26):.28*l:0;if($h[e.spr]){I.beast("e"+r.id,e.spr,e,s,{sp:he(e.vx,e.vy)*Bt,flash:e.flash>0?.34:0,tele:c,alpha:e.alpha,dead:e.dead,dt:e.t,wind:a?l:null,bite:e.state==="act"?l-1:null,leap:e.move==="pounce"&&e.state==="act",charge:e.move==="charge"&&e.state==="act",hurt:e.state==="hurt"||e.state==="stagger"||e.st.stun>0,alert:inCombat(e)});continue}let o=I.st.get("e"+r.id,e.spr),h=o.L,u={};as(e,u),u.yaw=rs(angOf(e));let f=inCombat(e)||e.state==="broken";u.rim=r.rm=r.rm==null?.8:r.rm+((f&&!e.dead?2.3:.8)-r.rm)*jt(1,s*4),u.st=f?"combat":"relax",u.out=f||!h.sh,u.sp=he(e.vx,e.vy)*Bt,u.mvx=e.vx,u.mvz=e.vy,u.flash=e.flash>0?jt(1,e.flash/.14)*.34:0,u.alpha=e.alpha,u.tele=c;let p=h.st,A=p==="pole"||p==="great",g=(y,v)=>{u.act=Object.assign({k:y},v)},d=e.perilous?e_:t_,m="AB"[r.n%2];if(he(e.x-G.pl.x,e.y-G.pl.y)<130&&f&&(u.look=Mi(G.pl.x-e.x,G.pl.y-e.y)),u.mood=e.dead?"dead":e.state==="hurt"||e.state==="stagger"||e.state==="broken"||e.state==="executed"||e.st.stun>0?"pain":l>=1&&l<2.2?"shout":f?"anger":"calm",e.dead)r.dk||(r.dk=Math.random()<.6?"death1":"death2"),g("die",{c:r.dk,t:r.dk==="death1"?jt(2.38,e.t*1.5):jt(.83,e.t*.95),fade:.08,nol:1}),u.st="relax",u.out=!0;else if(l>0&&e.move){let y=e.move;if(p==="gun")y==="shoot"&&g(e.state==="rec"&&e.t>.25?"rld":"aim",e.state==="rec"&&e.t>.25?{c:"reload",t:jt(1.66,(e.t-.25)*1.4),pose:"reload",fade:.2}:{c:"aim",t:0,pose:e.state==="act"||e.state==="rec"?"kick":"aim",fade:.18});else switch(y){case"slash":A?g("m"+r.n%2,{cut:m,keys:"sweep",u:l,fade:.12,out:.2}):g("m"+r.n%2,{cut:m,u:l,fade:.1,out:.2});break;case"heavy":g("m"+r.n%2,{cut:"C",keys:"smash",u:l,fade:.14,out:.22});break;case"thrust":g("m"+r.n%2,{cut:"T",keys:"thrust",u:l,fade:.12,out:.2});break;case"spin":{g("m"+r.n%2,{cut:"B",keys:"sweep",u:l<1?l:l<2?1.5:l,fade:.12,out:.24}),l>=1&&l<2&&(u.spin=-(l-1)*rc*2);break}case"leap":l<1?g("ls",{c:"njstart",t:.55*l,fade:.1}):l<2?g("li",{cut:"C",keys:"smash",u:l<1.55?.95:1+(l-1.55)/.45,fade:.1}):g("ll",{cut:"C",keys:"smash",u:l,fade:.05,out:.22});break;case"throw":case"fan":case"radial":g("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"powder":g("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"charge":case"pounce":break;default:g("m"+r.n%2,{cut:m,u:l,fade:.1})}l>.9&&l<2.3&&u.act&&u.act.cut&&u.act.cut!=="throw"&&(u.trail=d),p==="gun"&&(u.trail=null)}else if(e.state==="guard"||e.st.guard>0)g("blk",{c:"block",t:.5,upper:1,fade:.08}),u.guard=1;else if(e.state==="hurt")g("hit"+r.n%2,{c:r.n%2?"hit1":"hit2",t:jt(.4,e.t*1.4),fade:.03,out:.15});else if(e.st.stun>0||e.state==="stagger")g("stun",{c:"hit2",t:.2+.08*Wt(I.time*7),fade:.1,out:.2});else if(e.state==="broken")g("brk",{c:"kneel",t:jt(2.3,.5+e.t*3.2),fade:.12,out:.25,nol:1});else if(e.state==="executed")g("exe",{c:"hit2",t:jt(.4,e.t),fade:.05});else if(e.state==="blind")g("bld",{c:"no",t:I.time*1.2%2.5,upper:1,fade:.2});else if(e.state==="dodge")g("dge",{c:"slideS",t:jt(.5,e.t*1.6),fade:.06,out:.14});else if(e.state==="suspicious"||e.state==="search"){let y=e.lastHeard||e.lastSeen;y&&(u.look=Mi(y.x-e.x,y.y-e.y)+(e.state==="search"?Wt(I.time*1.6+r.id)*.8:0)),u.st="relax"}e.dead&&!r.fell&&e.t>.5&&(r.fell=1,I.ps.puff(u.x,u.y+.08,u.z,7,{w:1.2,s:1.4,a:.22,c:I.dustC})),o.update(s,u),e.dead||I.blob(u.x,u.z,.36*o.rig.h/1.74,.42)}}I.blob=(s,t,e,i)=>I.ps.D.add(s,t,e,e*.9,[0,0,0],i,0);function s_(){let s=G.map,t=[];for(let e=0;e<s.h;e++)for(let i=0;i<s.w;i++){let n=s.grid[e][i];(Gv.includes(n)||n==="l"||n==="k")&&t.push([i,e,n])}I.cells=t,I.cellK=new Set(t.map(e=>e[0]+","+e[1]))}function r_(s){let t=G.map,e=I.pr,i=I.e.world;I.cells||s_();for(let c in t.dyn)if(!I.cellK.has(c)){let[o,h]=c.split(",").map(Number);I.cells.push([o,h,t.grid[h][o]]),I.cellK.add(c)}let n=I.LL=[],r=t.id==="castle"||t.room,a=G.pl;for(let c of I.pk.meta.lights||[])n.push({id:c[0]+"|"+c[2],x:c[0],y:c[1],z:c[2],r:c[3],c:[c[4],c[5],c[6]],f:c[7]?.35:0});if(t.room){let c=I.env.day||[0,0,0],o=I.pk.meta.lights;for(let h=0;h<o.length;h++)if(o[h][8]){let u=n[n.length-o.length+h];u.c=[u.c[0]*c[0],u.c[1]*c[1],u.c[2]*c[2]]}}for(let[c,o,h]of I.cells){let u=(c+.5)*Xe,f=(o+.5)*Xe;if((oi(u-I.f.x)>24||oi(f-I.f.z)>20)&&(h!=="t"||oi(u-I.f.x)>32||oi(f-I.f.z)>28))continue;let p=tileAt(c,o),A=i.hAt(u,f),g=ua(c,o),d=c+","+o;if(h==="_"){let m=p==="O"||Ai(a.x/16)===c&&Ai((a.y-2)/16)===o,x=I.pl_||(I.pl_={});x[d]=mn(x[d]||0,m?1:0,12,s),e.add("plate",u,A-.055*x[d],f,{c:m?[1.25,1.15,.9]:null})}switch(p){case"k":{if(G.flags["bk_"+c])break;let m=c===13,x=I.st.get("head"+d,m?"child":["villager","smith","villager2","bandit"][c%4]);if(!x._hd){x._hd=1;for(let[y,v]of[[0,m?[.3,.24,.2]:[.17,.125,.1]],[7,[.012,.011,.012]]])x.palU.value[y].set(...v)}x.head(u+.03,A+(m?1.79:2.09),f+.01,(g-.5)*.5,(g-.5)*.24);break}case"C":{let m=G.flags["chest_"+t.id+"_"+d.replace(",","_")],x=I.op_||(I.op_={}),y=t.id+d;x[y]=m?jt(1,(x[y]==null?1:x[y])+s*2.2):0;let v=rn(x[y]);e.add("chest",u,A,f),e.add("chestlid",u,A+.52,f-.285,{rx:-v*1.95}),v>.02&&v<.98&&I.ps.rate("ch"+d,40,s,()=>I.ps.add({k:"mote",x:u+it(-.35,.35),y:A+.55,z:f+it(-.2,.2),vx:0,vy:it(.4,1.1),vz:0,w:it(.012,.03),c:[2.6,1.8,.7],a:1,life:it(.5,1)}));break}case"U":e.add("pot"+Ai(g*3),u+(g-.5)*.25,A,f+(ua(o,c)-.5)*.2,{ry:g*6,s:.92+ua(c+3,o)*.2});break;case"X":g<.35?e.add("barrel",u,A,f,{ry:g*18}):e.add("crate",u,A,f,{ry:(g-.6)*.35});break;case"K":e.add("cracked",u,A,f);break;case"V":e.add("bars",u,A,f);break;case"O":{let m=u,x=f,y=0;for(let v of G.slides)if(v.tx===c&&v.ty===o){let E=rn(jt(1,v.t/.22));m=(v.fx+(v.tx-v.fx)*E+.5)*Xe,x=(v.fy+(v.ty-v.fy)*E+.5)*Xe,y=E,I.ps.rate("sl",40,s,()=>I.ps.puff(m+it(-.6,.6),A+.05,x+.5,1,{s:.5,a:.3,c:I.dustC}))}e.add("boulder",m,A,x,{ry:g*6}),I.blob(m,x,.85,.5);break}case"L":case"l":{if(p==="L"&&e.add("toro",u,A,f),p==="l"||t.lit&&t.lit[d]){e.add("toroglow",u,A,f);let x=!t.dark;n.push({id:d,x:u,y:A+1.25,z:f+.25,r:x?2.4:5.5,c:x?[.5,.3,.12]:[2.6,1.4,.55],f:.3}),x||I.glow(u,A+1.16,f+.2,.5,[1.2,.66,.26],.5)}break}case"t":{let m=r?1.33:1.12;e.add(r?"shokudai":"kagari",u,A,f,{ry:g*6}),r?(I.ps.Q.add(u,A+m+.11,f,.045,.12+.012*Wt(I.time*12+c),[.9,.9,.9],1.1,Se.FLAME,0,g),I.glow(u,A+m+.1,f,.55,[1.5,.72,.24],.55),n.push({id:d,x:u,y:A+1.62,z:f+.22,r:8.2,c:[5.2,2.5,.95],f:.35})):(I.ps.fire("f"+d,u,A+m,f,1,s),I.glow(u,A+m+.3,f,1.5,[1.5,.55,.14],.42),n.push({id:d,x:u,y:A+1.75,z:f+.3,r:t.dark?10.5:5,c:t.dark?[8.5,3.5,1.05]:[2.4,1,.3],f:1}));break}}}ap(I,s);for(let c of G.gateAnims){let o=c.t/.7;o<1&&e.add("bars",(c.x+.5)*Xe,i.hAt((c.x+.5)*Xe,(c.y+.5)*Xe)+rn(o)*2.6,(c.y+.5)*Xe)}for(let c of I.pk.meta.emit||[]){if(oi(c[0]-I.f.x)>26||oi(c[2]-I.f.z)>24)continue;let[o,h,u,f,p]=c,A=I.e.Q.parts;if(f==="smoke")I.ps.rate("sm"+o,1.5*A,s,()=>I.ps.add({k:"smoke",x:o+it(-p,p),y:h+.4,z:u+it(-p,p)*.7,vx:0,vy:it(.6,1.1),vz:0,wd:.7,w:it(.5,.9),gr:2.6,c:[.1,.095,.095],a:.26,life:it(4,7),rot:it(0,6),rv:it(-.2,.2),fi:1}));else if(f==="hearth"||f==="forge"){let g=f==="forge",d=g?1+.35*Wt(I.time*1.9):1;I.ps.fire("hr"+o,o,h,u,p*d,s,.7),g&&I.ps.fire("hs"+o,o+.22,h,u+.04,p*.7*d,s,.6),I.glow(o,h+.22,u,(g?1.7:1.2)*d,[1.5,.55,.14],.34),I.ps.rate("he"+o,(g?3.2:.8)*A,s,()=>I.ps.add({k:"ember",x:o+it(-.2,.2),y:h,z:u+it(-.12,.12),vx:0,vy:it(.5,1.3),vz:0,wd:.15,w:it(.006,.013),c:[3.2,1,.18],life:it(.8,2),fl:2,ph:it(0,6),fi:.2})),g||I.ps.rate("hk"+o,.9*A,s,()=>I.ps.add({k:"smoke",x:o,y:h+.5,z:u,vx:0,vy:it(.3,.6),vz:0,wd:.15,w:it(.16,.3),gr:1.6,c:[.26,.24,.23],a:.1,life:it(3,5),rot:it(0,6),rv:it(-.2,.2),fi:1}))}else{I.ps.rate("eb"+o+u,2.4*p*A,s,()=>I.ps.add({k:"ember",x:o+it(-p,p),y:h,z:u+it(-p,p)*.7,vx:0,vy:it(.5,1.4),vz:0,wd:.5,w:it(.01,.02),c:[3.2,1,.18],life:it(1.5,3.4),fl:2,ph:it(0,6),fi:.2}));let g=2;for(let d=0;d<g;d++){let m=ua(o+d,u),x=ua(u+d,o);I.ps.fire("rf"+o+u+d,o+(m-.5)*p*1.3,h+.02,u+(x-.5)*p*.8,.75+m*.5,s,.8),n.push({id:"rf"+o+u+d,x:o+(m-.5)*p*1.3,y:h+.7,z:u+(x-.5)*p*.8+.2,r:6.5,c:[4.6,1.7,.42],f:1})}}}let l=i.fall;if(l&&oi(l.x-I.f.x)<24&&oi(l.z-I.f.z)<20){let c=I.e.Q.parts;I.ps.rate("wf",34*c,s,()=>I.ps.add({k:"smoke",x:l.x+it(-1,1)*l.w*.9,y:l.y+it(.05,.3),z:l.z+it(-.3,.5),vx:it(-.25,.25),vy:it(.25,.7),vz:it(.2,.8),wd:.3,w:it(.35,.7),gr:1.5,c:[.85,.92,.95],a:.24,life:it(.9,1.9),rot:it(0,6),rv:it(-.4,.4),fi:1})),I.ps.rate("wd",70*c,s,()=>I.ps.add({k:"mote",x:l.x+it(-1,1)*l.w*.85,y:l.y+.05,z:l.z+it(-.15,.3),vx:it(-.8,.8),vy:it(1,2.6),vz:it(.1,1.2),g:9,w:it(.012,.028),c:[.9,1,1.05],a:.8,life:it(.3,.55)}))}for(let c of G.picks){let o=as(c,{});if(c.t>17&&Ai(c.t*8)%2)continue;let h={coin:"p_coin",heal:"p_med",ki:"p_gourd"}[c.kind]||"p_scroll",u=o.y+.16+(c.z||0)*.03+Wt(I.time*3+c.x)*.03;e.add(h,o.x,u,o.z,{ry:I.time*2.2+c.x,s:c.kind==="coin"?.95:1.15}),I.blob(o.x,o.z,.16,.4),I.glow(o.x,u,o.z,.4,c.kind==="coin"?[.8,.55,.15]:c.kind==="ki"?[.25,.5,1.1]:[1,.3,.25],.28+.1*Wt(I.time*4+c.x))}for(let c of G.bombs){let o=as(c,{});e.add("p_bomb",o.x,o.y+.12,o.z,{s:1.7,c:c.t>1&&Ai(c.t*12)%2?[6,1.2,.5]:null}),I.blob(o.x,o.z,.24,.5),I.ps.rate("bmb",60,s,()=>I.ps.sparks(o.x,o.y+.42,o.z,1,{s:.35})),n.push({id:"b"+os(c).id,x:o.x,y:o.y+.6,z:o.z,r:3,c:[3,1.6,.5],f:1,pri:-5})}for(let c of G.hazards){let o=os(c);o.p||(o.p=Array.from({length:16},()=>[it(-.95,.95),it(-.8,.8),it(0,6),it(0,6)]));let h=as(c,{});for(let u of o.p)e.add("caltrop",h.x+u[0],h.y+.03,h.z+u[1],{ry:u[2],rx:u[3]})}for(let c of G.proj){let o=c.x*Bt,h=(c.y+8)*Bt,u=i.hAt(o,h)+1.15,f=Mi(c.vx,c.vy);c.kind==="star"?(e.add("star",o,u,h,{ry:c.t*42,rx:.25,s:1.35}),I.streak(o,u,h,c.vx*Bt,c.vy*Bt,.02,.5,[.5,.6,.8],.5)):c.kind==="kunai"||c.kind==="needle"?(e.add("kunai",o,u,h,{ry:f,s:1.4}),I.streak(o,u,h,c.vx*Bt,c.vy*Bt,.025,.8,c.kind==="needle"?[.4,1.2,.2]:[.6,.7,.9],.6)):c.kind==="bullet"?(I.streak(o,u+.1,h,c.vx*Bt,c.vy*Bt,.035,1.5,[3,1.9,.8],1),I.glow(o,u+.1,h,.22,[2.4,1.5,.6],1)):(e.add("kunai",o,u,h,{ry:f,s:1.1,c:[1.4,.5,.5]}),I.streak(o,u,h,c.vx*Bt,c.vy*Bt,.02,.4,[1.3,.2,.2],.6)),I.blob(o,h,.13,.3)}if(G.digFound){let c=G.digFound,o=(c[0]+.5)*Xe,h=(c[1]+.6)*Xe,u=i.hAt(o,h);I.ps.rate("dig",7,s,()=>I.ps.add({k:"mote",x:o+it(-.4,.4),y:u+it(.05,.3),z:h+it(-.3,.3),vx:0,vy:it(.2,.6),vz:0,w:it(.015,.035),c:[2.4,1.8,.7],a:1,life:it(.6,1.2)}))}}I.glow=(s,t,e,i,n,r)=>I.ps.Q.add(s,t,e,i,i,n,r,Se.GLOW);I.streak=(s,t,e,i,n,r,a,l,c)=>{let o=he(i,n)||1;I.ps.Q.add(s-i/o*a,t,e-n/o*a,r,a,l,c,Se.SPARK,0,0,1,i,1e-4,n)};function a_(s){let t=I.ps,e=I.e.world;for(let n of G.fx){let r=n.x*Bt,a=n.y*Bt,l=n.t/n.life;if(n.p3==null){n.p3=1;let c=e.hAt(r,a),o=(n.y+8)*Bt,h=e.hAt(r,o);switch(n.type){case"spark":t.sparks(r,h+1.15,o,16,{}),t.add({k:"flare",x:r,y:h+1.15,z:o,w:.55,c:[3.4,2.4,1.2],life:.09}),I.lt.flash(r,h+1.4,o+.3,[6,4,1.8],4.5,.12);break;case"parry":t.sparks(r,h+1.25,o,44,{s:1.5,w:1.25}),t.add({k:"flare",x:r,y:h+1.25,z:o,w:1.5,c:[4,3.4,2.4],life:.13}),t.add({k:"ring",x:r,y:h+1.25,z:o,w:1.7,c:[1.6,1.5,1.2],life:.26}),I.lt.flash(r,h+1.5,o+.3,[14,11,7],7,.2);break;case"blood":{let u=e.hAt(r,(n.gy||n.y)*Bt);Math.random()<.9&&t.blood(r,u+1.05,(n.gy||n.y)*Bt,3,n.vx,n.vy+30);break}case"puff":{let u=tc(n.col||"#c8c8d0"),f=n.vx*Bt,p=n.vy*Bt;n.r<1?t.add({k:"leaf",x:r,y:c+.08,z:a,vx:f*.8,vy:it(.8,1.8),vz:0,g:4,w:.035,c:u,life:.9,rot:it(0,6),rv:5,fl:1,ph:0}):t.add({k:"smoke",x:r,y:c+(n.vy<-14?.5:.12),z:a+(n.vy<-14?.6:0),vx:f,vy:li(.1,-p*.7)+.15,vz:p*.25,dr:3,w:.07*n.r,gr:1.8,c:u.map(A=>A*.8),a:.32,life:n.life*1.7,rot:it(0,6),rv:it(-.8,.8)});break}case"boom":t.boom(r,c+.1,a+.5),I.lt.flash(r,c+1.4,a+.6,[40,20,7],15,.5),I.push=1;break;case"ring":t.add({k:"gring",x:r,y:c,z:a,w:n.r*Bt*1.1,c:[1.1,.8,.5],life:.42});for(let u=0;u<22;u++){let f=u/22*6.283;t.puff(r+we(f)*.6,c+.05,a+Wt(f)*.6,1,{vx:we(f)*4,vz:Wt(f)*4,w:1.5,a:.34,c:I.dustC})}break;case"cloud":for(let u=0;u<46;u++){let f=it(0,6.28),p=it(.4,5.2);t.add({k:"smoke",x:r+we(f)*.2,y:c+it(.1,.7),z:a+Wt(f)*.2,vx:we(f)*p,vy:it(.1,1.5),vz:Wt(f)*p*.8,dr:3.4,wd:.3,w:it(.4,.85),gr:1.3,c:[.4,.395,.38],a:.42,life:it(1.4,3.6),rot:f,rv:it(-.5,.5)})}t.add({k:"flare",x:r,y:c+.4,z:a,w:1.2,c:[2.2,1.8,1.3],life:.1}),I.lt.flash(r,c+1,a+.3,[7,6,4.5],6,.16);break;case"dust":for(let u=0;u<34;u++){let f=(n.a||0)+it(-.5,.5),p=it(3,13);t.add({k:"smoke",x:r,y:c+it(.9,1.4),z:o,vx:we(f)*p,vy:it(-.2,.8),vz:Wt(f)*p,dr:4.2,w:it(.1,.24),gr:3.2,c:[.52,.42,.26],a:.5,life:it(.6,1.5),rot:f,rv:it(-1,1)})}break;case"camellia":{let u=190*I.e.Q.parts;for(let f=0;f<u;f++){let p=it(0,6.28),A=it(2,13),g=it(.2,.9);t.add({k:"leaf",sh:Se.PETAL,x:r+we(p)*g,y:c+it(.3,1.9),z:a+Wt(p)*g,vx:we(p)*A-Wt(p)*4,vy:it(.4,4.5),vz:Wt(p)*A+we(p)*4,dr:1.9,g:1.4,fl:2,ph:it(0,6),rot:it(0,6),rv:4,w:it(.06,.12),c:tc(f%5?"#b0101c":"#e8607a"),life:it(2.5,5)})}t.add({k:"gring",x:r,y:c,z:a,w:9,c:[2.2,.22,.28],life:.55}),t.add({k:"flare",x:r,y:c+1.2,z:o,w:2.4,c:[5,1.2,1.2],life:.18}),I.lt.flash(r,c+2,a+.5,[26,5,5],14,.7);break}case"cut":{let u=n.a||0,f=1.9;for(let[p,A]of[[.6,.07],[-.75,.05]])t.add({k:"cut",x:r,y:h+1.05,z:o+.5,vx:0,vy:0,vz:0,dx:we(u+p),dy:Wt(u+p)*.8,w:A,L:f,c:[5,1.4,1.5],life:.3});break}case"splinter":t.shard(r,h+1,o,16,tc("#8a6a44")),t.puff(r,h+.1,o,3,{s:1.1,a:.2,c:I.dustC});break;case"mist":for(let u=0;u<18;u++){let f=it(0,6.28);t.add({k:"smoke",x:r,y:c+it(.3,1.4),z:o,vx:we(f)*it(1,4),vy:it(0,.5),vz:Wt(f)*it(1,4),dr:3,w:it(.3,.6),gr:2,c:[.65,.75,.95],a:.3,life:it(.6,1.2),rot:f,rv:.4})}break;case"heal":for(let u=0;u<26;u++){let f=it(0,6.28),p=it(.2,.6);t.add({k:"heal",x:r+we(f)*p,y:c+it(0,.9),z:a+Wt(f)*p,vx:0,vy:it(.7,1.7),vz:0,c:[.5,1.9,.6],life:it(.6,1.2)})}I.lt.flash(r,c+1.2,a+.4,[1.4,5,1.8],4,.8);break;case"ghost":{for(let u=0;u<2;u++)t.add({k:"smoke",x:r+it(-.15,.15),y:c+it(.4,1.3),z:a,vx:0,vy:.1,vz:0,w:it(.18,.3),gr:1.2,c:[.3,.42,.75],a:.3,life:.35});break}case"petal":{let u=I.f.x+it(-9,9),f=I.f.z+it(-7,7);t.add({k:"leaf",sh:Se.PETAL,x:u,y:e.hAt(u,f)+it(1,6),z:f,vx:it(-1,1),vy:-it(.7,1.6),vz:it(-.6,.6),fl:2,ph:it(0,6),rot:it(0,6),rv:3,w:it(.05,.085),c:tc(Math.random()<.6?"#c01830":"#e86080"),life:5});break}case"thrust":case"slash":break;case"spin":t.puff(r,c+.1,a+.6,6,{s:1.6,a:.22,c:I.dustC});break}}}let i=t.D;for(let n of G.decals){let r=n.x*Bt,a=n.y*Bt;if(oi(r-I.f.x)>18||oi(a-I.f.z)>15)continue;let l=clamp(jt(1,(n.life-n.t)/3),0,1)*(n.a||1);if(n.kind==="foot"){let c=os(n);if(c.a==null){let f=[G.pl,...G.ents,...G.party||[]].reduce((p,A)=>he(A.x-n.x,A.y-n.y)<he(p.x-n.x,p.y-n.y)?A:p);c.a=Mi(f.vx||0,f.vy||1)}let o=we(c.a),h=Wt(c.a),u=(n.side?1:-1)*.1;i.add(r+o*u,a-h*u,.062,.15,I.footC,l*.5,3,c.a)}else n.kind==="blood"&&!G.flags.noBlood?i.add(r,a,.09*(n.s||1)+.05,.08*(n.s||1)+.05,[.055,.005,.005],l*.9,1,n.x,n.y*.13):n.kind==="scorch"&&i.add(r,a,2.1,2,[.012,.01,.009],l*.85,2,n.x,n.y*.1)}for(let n of I.blots)n.t+=s,G.flags.noBlood||i.add(n.x,n.z,n.s,n.s,[.2,.012,.01],jt(1,(n.life-n.t)/5)*.9,1,n.r,n.k);I.blots=I.blots.filter(n=>n.t<n.life);for(let n of G.ents)if(!n.dead&&(n.move==="leap"&&(n.state==="wind"||n.state==="act")&&n.leapTo&&i.add(n.leapTo.x*Bt,n.leapTo.y*Bt,3.8,3.8,[1.8,.16,.08],.75,4),n.aim&&n.state==="wind")){let r=n.t>n.windT-.28,a=(n.aim.x-n.x)*Bt,l=(n.aim.y+8-n.y)*Bt,c=he(a,l)||1,o=e.hAt(n.x*Bt,n.y*Bt)+1.4;t.Q.add(n.x*Bt+a*.5,o,n.y*Bt+l*.5,r?.035:.018,c*.5,r?[4,.25,.12]:[1.6,.18,.1],r?.8+.2*Wt(I.time*50):.5,Se.LINE,0,0,1,a,1e-4,l),t.rate("fuse",26,s,()=>t.sparks(n.x*Bt+a/c*.5,o+.06,n.y*Bt+l/c*.5,1,{s:.25}))}}var kp={T:7,P:6,h:5,b:6,v:4.5,H:4.5,R:5.2,c:5,"#":2.6,G:4.5,m:4,i:4.2,I:4.2};function o_(s,t,e){let i=G.map,n=s/Xe,r=t/Xe,a=e;for(let l=1;l<7;l++)for(let c=-1;c<=1;c++){let o=(i.grid[Ai(r)+l]||[])[Ai(n+c)],h=kp[o];if(!h)continue;let u=li(.6,(Ai(r)+l)*Xe-t),f=Mi(h-1.2,u)*57.3;a=li(a,jt(58,f))}return a}var l_={T:1.35,P:1.45,h:1.1,v:.7,b:.85,l:.45,t:.3,I:.5,i:.5,u:.9},Ds=57.2958;function Dp(s,t,e,i,n,r){let a=G.map,l=I.e.world,c=he(i-s,n-t,r-e),o=Math.ceil(c/.3);for(let h=2;h<=o;h++){let u=h/o,f=s+(i-s)*u,p=t+(n-t)*u,A=e+(r-e)*u,g=Ai(f/Xe),d=Ai(A/Xe),m=(a.grid[d]||[])[g];if(p<l.hAt(f,A)+(h===o?.45:.12))return u;let x=l_[m];if(x){if(he(f-(g+.5)*Xe,A-(d+.5)*Xe)<x)return u}else{let y=kp[m]||(m==="X"||m==="U"||m==="o"||m==="K"?1.2:m==="V"?2.6:0);if(y&&p<l.hAt(f,A)+y)return u}}return 1}var Fp=s=>s===G.pl?[ac(s)*Bt,oc(s)*Bt]:s.px!=null?[s.px*Bt,s.py*Bt]:[s.x*Bt,s.y*Bt],ic={agura:1,seiza:1,tatehiza:1},c_={up:"down",down:"up",left:"right",right:"left"},h_={hanzaki:.34,priest:.2,samurai:.1,monk:.1},Lp={child:.62,gunboy:.9,kuro:.42,dog:.42},ec=s=>{let t=Lp[s.spr]||Lp[s.kind]||1;return s.pose==="dead"||s.spr==="dead"?.3:s.pose==="sit"||s.pose==="kneel"||ic[s.pose]||s===G.pl&&s.pose?.62:t},Pp=Math.tan(14/Ds);function u_(s,t){let e=I.cv;if(!s||G.inFight)return e?(e.idle+=t,e.idle>(G.busy&&!G.inFight?1.5:.12)?(I.cv=null,null):e.shot):null;let i=s.name==="Ren",n=i?G.pl:Op(s),r=e&&e.who&&e.shot&&oi(ec(e.who)-e.hs)>.1;if(!n&&r&&(n=e.who,i=n===G.pl),!n&&s.por&&!i){let T=G.pl,R=DV[T.dir];if(e&&e.door)n=e.door;else{let L=Ai(T.x/16),F=Ai((T.y+2)/16),b=isSolidTile(tileAt(L-1,F))?1:-1;n=T.dir==="up"?{px:T.x+b*11,py:F*16+7,dir:b<0?"right":"left",spr:""}:{px:T.x+R[0]*15,py:T.y+R[1]*15-2,dir:c_[T.dir],spr:""}}}if(!n)return e?(e.idle=0,e.t+=t,e.shot):null;let a=e||(I.cv={side:0,n:0,who:null,last:null,t:0,idle:0,shot:null});if(a.idle=0,a.t+=t,a.D===s&&!r)return a.shot;if(a.who===n&&!r&&a.shot&&a.think===!!s.think&&!a.wide&&(a.hold=(a.hold||0)+1)<4)return a.D=s,a.shot;let l=a.who===n&&a.shot;a.hold=0;let c=s.pages?s.pages.flat().join(" ").length:99,o=a.n>1&&(c<46||s.think||/[!?…—]|\.\.\./.test(s.pages?s.pages.flat().join(" "):"")&&c<90)&&a.lt!==1;a.lt=o?1:0;let h=!a.n++;a.D=s,a.think=!!s.think,a.t=0,a.who=n,a.hs=ec(n),i||(a.last=n,n!==I.spk&&!r&&(a.door=n));let u=i?a.last:G.pl,[f,p]=Fp(n),A=I.e.world,g=ec(n),d=A.hAt(f,p),m=f,x=p,y=0;u&&u!==n&&([m,x]=Fp(u),y=he(m-f,x-p));let v=y>.2?Mi(m-f,x-p):f_(n),E=a.wide=h&&y>4.2,C=At.uSunDir.value,_=he(C.x,C.z)||1,S=null,D=h_[n.spr]||0;for(let T of y>.2?[24,38,56,78,104]:[22,40,65,95,130])for(let R of[1,-1])for(let L of E?[jt(13,y*.9+5.5),y*.6+5]:g<.4?[4.6,4]:g<.7?h?[6.2,5.4,4.6]:[3,3.4,4]:o?[2.5,2.9,3.5]:h?[5.6,4.8,4.2]:[3.15,3.6,4.3]){let F=L;L=E?F:F*(1+D*.75);let b=v+R*T/Ds,N=(E?13:g<.7?12:o?4:h?8:5)/Ds,V=E?.5:y>.2?jt(h?.32:o?.05:.09,(h?.75:.14)/y):0,Q=f+(m-f)*V,U=p+(x-p)*V,k=(E?.9:g<.4?1:h?g<.7?1.38:.92:g<.7?n.pose&&n.pose!=="sit"?1:1.36:o?1.34:1.27)*g+(E?0:D*.42),W=Q+Wt(b)*we(N)*L,K=U+we(b)*we(N)*L,lt=A.hAt(Q,U)+k+Wt(N)*L;if(Dp(f,d+1.45*g,p,W,lt,K)<1||A.room&&(W<A.room.x+.3||K<A.room.y+.3||W>A.room.z-.4||K>A.room.w-.4))continue;let q=R*(i?1:-1),at=-T*.01-(h?6.5-jt(6.5,L):oi(F-(o?2.5:3.1)))*.12+.42*(Wt(b)*C.x+we(b)*C.z)/_+(a.side&&q===a.side?.5:0);if(l&&oi(((b*Ds-l.y)%360+540)%360-180)<26&&!(oi(l.d-L)>2.4)&&(at-=.7),y>.2&&!E&&(at-=li(0,(h?.82:1.02)-y*Wt(T/Ds))*.95),y>.2&&!a.door&&Dp(m,A.hAt(m,x)+1.2,x,W,lt,K)<1&&(at-=.35),(K>(G.map.h+2.5)*Xe||W<-3||K<-3||W>(G.map.w+2)*Xe)&&(at-=.8),y>.2&&!E){let ht=m-W,rt=A.hAt(m,x)+1.72*ec(u)-lt,Z=x-K,ft=[-Wt(b)*we(N),-Wt(N),-we(b)*we(N)],Tt=ht*ft[0]+rt*ft[1]+Z*ft[2];if(Tt>.3){let wt=(ht*we(b)-Z*Wt(b))/Tt,Xt=(ht*-Wt(b)*Wt(N)+rt*we(N)+Z*-we(b)*Wt(N))/Tt;oi(wt)<Pp*innerWidth/innerHeight+.16/Tt&&Xt>Pp-.03&&(at-=h?.55:.3)}}if(y>.2){let ht=he(m-W,x-K),rt=(f-W)/(he(f-W,p-K)||1),Z=(p-K)/(he(f-W,p-K)||1),ft=oi((m-W)*Z-(x-K)*rt),Tt=(m-W)*rt+(x-K)*Z;Tt>-.2&&Tt<L&&ft<.34+(ht<1.6?.22:0)&&(at-=ht<1.6?1.6:.5)}(!S||at>S.sc)&&(S={sc:at,side:q,d:L,p:N*Ds,y:b*Ds,x:Q,z:U,fy:k,sp:[f,d+1.4*g,p]})}return S&&(a.side=S.side,S.t=0),a.shot=S,a.cut=1,h&&(I.dip=1),S}var f_=s=>{let t=s===G.pl||s.ang!=null?angOf(s):null;if(t!=null)return rs(t);let e=DV[s.dir||"down"];return rs(Mi(e[1],e[0]))};function d_(s){if(I.rv){let U=I.rv.u.uScat;U.value=mn(U.value,G.inFight||I.combatNear?1:0,G.inFight||I.combatNear?2.2:.25,s)}let t=G.pl,e=G.map,i=I.camK,n=I.e.world,r=ls(),a=ac(t)*Bt,l=oc(t)*Bt,c=innerWidth/innerHeight,o=e.room?16.6:G.inFight?19.2:I.combatNear?20.6:22.4,h=e.room?50:47,u=a,f=l,p=.95,A=0,g=4.2,d=0;if(G.bossBar&&!G.bossBar.dead){let U=G.bossBar,k=U.x*Bt-a,W=U.y*Bt-l,K=jt(1,7/(he(k,W)||1));u+=k*.32*K,f+=W*.32*K,o=20.8}let m=I.cv&&I.cv.shot,x=I.camO?null:u_(r,s);if(m&&!I.cv&&!I.camO&&(I.snap=!0,I.dip=1),I.camO?I.hadO=1:I.hadO&&(I.hadO=0,x&&(I.snap=!0)),x){I.cv.cut&&(I.cv.cut=0,I.snap=!0);let U=jt(1,I.cv.t/9),k=U*(2-U);o=x.d*(1-.07*k),h=x.p,d=x.y+x.side*2.2*k,u=x.x,f=x.z,p=x.fy,A=x.d>8?.22:.46,g=9}else if(r&&!G.inFight){let U=I.spk;if(o=U||!r.name?13.5:15,A=.5,p=1.15,U){let k=U.px*Bt-a,W=U.py*Bt-l,K=he(k,W),lt=K>9?9/K:1;u=a+k*lt/2,f=l+W*lt/2,o+=li(0,jt(6,K-4)*.8)}I.dk!==r&&(I.dk=r,I.dp=o_(a,li(l,f),34)),h=I.dp,f+=(h-34)*.022,g=2.6}else G.busy&&!G.inFight&&!UI.stack.length?(o=e.room?14.6:21,h=44,g=2.2):(u+=(t.vx||0)*Bt*.42,f+=(t.vy||0)*Bt*.42);if(e.room&&!x){let U=e.h*Xe/2-.5;f=U+(f-U)*.46}if(t.state==="deathblow"&&(o=15,h=42,g=9),t.liftItem&&(o=13,h=36,g=4,A=.6),I.camO){let U=I.camO;if(U.mv){U.t=(U.t||0)+s;let k=jt(1,U.t/(U.mv.s||10)),W=k*(1.6-.6*k),K={...U};for(let lt in U.mv)lt!=="s"&&(K[lt]=(U[lt]||0)+U.mv[lt]*W);U=K}U.d&&(o=U.d),U.p!=null&&(h=U.p),U.x!=null&&(u=U.x,f=U.z),U.fy&&(p=U.fy),U.y!=null&&(d=U.y),U.dof!=null&&(A=U.dof),g=U.k||2.5}c>1.9&&!(e.room&&!x)&&(o*=1-jt(.12,(c-1.9)*.3));let y=o*.249*c*.94,v=o*.43,E=o*.27,C=e.room?c>1.6?.5:0:6.4,_=e.w*Xe,S=e.h*Xe,D=(U,k,W)=>k>W?(k+W)/2:jt(W,li(k,U));if(!x&&(!I.camO||I.camO.x==null)&&(u=D(u,y-C,_-y+C),f=e.room?f:D(f,v-C-1,S-E+C-1)),I.snap)x&&(At.uNear.value=o*.3),i.d=o,i.p=h,i.x=u,i.z=f,i.fy=p,i.dof=A,i.y=d,i.h=n.hAt(u,f),I.snap=!1,I.sn1=!0;else{let U=1-Zh(-g*s),k=1-Zh(-2.4*s);i.d+=(o-i.d)*k*(g>5?2:1),i.p+=(h-i.p)*k*(g>5?2:1),i.y+=(d-i.y)*k,i.x+=(u-i.x)*U,i.z+=(f-i.z)*U,i.fy+=(p-i.fy)*k,i.dof+=(A-i.dof)*k,i.h=x||I.camO&&I.camO.x!=null?mn(i.h,n.hAt(u,f),3,s):mn(i.h,n.hAt(a,l),3,s)}let T=0,R=0;if(Shake.t>0){let U=I.time*46,k=Shake.mag*.022*jt(1,Shake.t*5);T=(Wt(U*1.1)+Wt(U*2.3+1))*k*.6,R=(Wt(U*1.7+2)+Wt(U*2.9))*k*.6}Jh.set(i.x+T,i.h+i.fy+R,i.z),I.f=I.f||new tu,I.f.copy(Jh);let L=I.e;L.setCam(Jh,i.d,i.p,i.y,i.fov),n.hi&&(n.hi.visible=i.p<27),L.pp.dof=I.q>0&&I.lens>0?i.dof*(I.lens>1?1.2:.8):0;{let U=r&&I.spk,k=L.cam.position,W=i.d;x?W=he(k.x-x.sp[0],k.y-x.sp[1],k.z-x.sp[2]):U&&(W=he(k.x-U.px*Bt,k.y-1.3-n.hAt(U.px*Bt,U.py*Bt),k.z-U.py*Bt)),i.ff=I.sn1?W:mn(i.ff||W,W,4,s),L.pp.dofFocus=i.ff}I.dip=li(0,(I.dip||0)-s*3.6),L.pp.fade=I.dip*I.dip,At.uNear.value=mn(At.uNear.value,x?i.d*.3:r&&!G.inFight?i.d*.46:3,5,s);let F=x?x.sp[0]:a,b=x?x.sp[2]:l,N=n.hAt(F,b);At.uHero.value.set(F,N,b,1);let V=L.project(F,N+1,b,Np);x?At.uHeroS.value.set(V.x,1-V.y,.3*6.5/i.d,-1):At.uHeroS.value.set(V.x,1-V.y,.17*25/i.d,mn(li(0,At.uHeroS.value.w),G.pl.liftItem?0:1,G.pl.liftItem?20:6,s));{let U=I.camO&&I.camO.vista;L.haze=U?I.camO.haze||.3:1,(U||I.camO&&I.camO.x!=null&&i.d<5)&&(At.uHeroS.value.set(-9,-9,.01,0),U||(At.uNear.value=jt(At.uNear.value,i.d*.28)))}let Q=I.sn1;if(I.sn1){let U=L.cam.position,k=x?x.sp[0]-U.x:0,W=x?x.sp[2]-U.z:0,K=he(k,W)||1;n.lane=x&&x.d<9?[U.x,U.z,U.x+k*(1-.25/K),U.z+W*(1-.25/K)]:null,L.world.cull(L.fr,L.focus,!0),I.sn1=!1}{let U=I.fT=I.fT||[];if(U.length=0,!I.camO&&!x&&!I.title){U.push(F,N+1,b,1);for(let k of G.ents){if(k.dead||!k.spr||U.length>32)continue;let W=he(k.x-G.pl.x,k.y-G.pl.y)*Bt;if(W<13){let K=k.x*Bt,lt=k.y*Bt;U.push(K,n.hAt(K,lt)+1,lt,inCombat(k)?1:.85*jt(1,(13-W)/3))}}}n.fade(U,L.cam.position,s,Q),n.lift(U.length>0,F,N+1,b,L.cam.position,s,Q)}}I.render=function(s){if(G.mode==="map"&&this.title&&(this.title=0,I.wz0!=null&&(At.uWind.value.z=I.wz0),this.camO===this.titleO&&(this.camO=null,this.snap=!0)),!this.ready||!G.map||this.cur!==G.map.id)return;let t=this.e;this.fr=(this.fr||0)+1;let e=jt(.05,s),i=e*(G.slowmo||1);this.time+=e,this.f=this.f||new tu(G.pl.x*Bt,0,G.pl.y*Bt),this.combatNear=G.ents.some(g=>!g.dead&&inCombat(g)&&he(g.x-G.pl.x,g.y-G.pl.y)<150);let n=this.env;this.dustC=n.dust||[.34,.28,.2],this.footC=this.cur==="village"?[.05,.042,.04]:[.12,.08,.05],d_(e);{let g=this.cv&&this.cv.shot&&!this.camO&&this.pace.k>.99?1.3:1;g!==(t.boost||1)&&(t.boost=g,this.resize())}let r=this.ps;r.Q.begin(),r.D.begin(),this.pr.begin(),op(this,e);let a=!UI.stack.length||G.inFight||ls()||this.title,l=this.warmW>0?90:1;if(this.warmW>0){for(let g=0;g<l;g++)this.weather(.12),r.update(.12);this.warmW=0}r_(a?e:0),this.title&&zv(e),Wv(i),this.blob(this.hs.x,this.hs.z,.36,G.pl.state==="dead"?0:.45),$v(e),i_(i),n_(i),a_(i),a&&(this.weather(e),r.update(i)),r.draw(this.pr);{let g=(ls()||this.camO?0:I.dim?.55:1)/this.e.pp.expo,d=(m,x)=>{if(x.silh)if(m[0]==="e"){let y=this.eById&&this.eById.get(m),v=y&&!y.dead&&y.state!=="dead";x.silh(.62,.12,.08,v&&inCombat(y)?g:0)}else x.silh(.24,.36,.62,m==="ren"?g:0)};for(let[m,x]of this.st.act)d(m,x);if(this.beasts)for(let[m,x]of this.beasts)d(m,x)}if(this.st.sweep(),this.beasts)for(let[g,d]of this.beasts)d.seen!==this.fr&&(d.dispose(),this.beasts.delete(g));this.pr.end(),r.Q.end(),r.D.end();let c=this.LL;this.liftL&&c.push(this.liftL);{let g=this.cv&&this.cv.shot;if(g&&ls()&&g.sp&&!this.camO){let m=this.e.uNight.value>.5||G.map.dark>.3,x=(g.y+g.side*38)/Ds,y=2.5;this.keyK=(this.keyK||0)+(1-(this.keyK||0))*jt(1,e*5);let v=this.keyK*(m?1:.42);c.push({id:"key",x:g.sp[0]+Wt(x)*y,y:g.sp[1]+1.1,z:g.sp[2]+we(x)*y,r:5.2,c:m?[4.6*v,4.6*v,5.3*v]:[2.6*v,2.2*v,1.7*v],f:0,pri:-20})}else if(this.keyK=0,this.camO&&this.camO.key){let m=this.e.cam.position,x=this.f,y=he(m.x-x.x,m.z-x.z)||1,v=(m.x-x.x)/y,E=(m.z-x.z)/y,C=this.camO.key;c.push({id:"key",x:x.x+v*1.5+E*1.3,y:x.y+1.2,z:x.z+E*1.5-v*1.3,r:4.5,c:[3.4*C,3.4*C,4*C],f:0,pri:-20})}}{let g=this.env.hero==null?.35:this.env.hero;G.map.dark<=.3&&g>0&&c.push({id:"hero",x:this.hs.x+.5,y:this.hs.y+2.7,z:this.hs.z+1.3,r:6,c:[1.25*g,1.15*g,1.05*g],f:0,pri:-20})}G.map.dark>.3&&c.push({id:"hero",x:this.hs.x+.4,y:this.hs.y+2.6,z:this.hs.z+1.1,r:7,c:G.map.id==="cave"?[.9,1.15,1.5]:G.map.id==="castle"?[1.1,.8,.6]:[.55,.65,.9],f:0,pri:-20}),this.lt.update(e,c,this.f,this.time);let o=At.uBend.value,h=0,u=(g,d)=>{h<6&&o[h++].set(ac(g)*Bt,oc(g)*Bt,d,1)};u(G.pl,.85);for(let g of G.party||[])u(g,.7);for(let g of G.ents)he(g.x-G.pl.x,g.y-G.pl.y)<150&&u(g,.8*(g.scale||1));for(;h<6;)o[h++].set(0,0,1,0);let f=t.pp,p=P.hp<maxHP()*.25&&G.pl.state!=="dead"?.3+.14*Wt(G.time*4):0;f.hurt=mn(f.hurt,li(p,G.pl.flash>.5?(G.pl.flash-.5)*1.6:0,G.pl.state==="dead"?.8:0),10,e),f.sneak=mn(f.sneak,G.pl.sneak?1:0,5,e);let A=typeof PauseScreen<"u"&&UI.stack.some(g=>g instanceof PauseScreen&&!g.closing)?1:0;f.pause=mn(f.pause,A,12,e),f.pause<.01&&(f.pause=0),At.uFlash.value=Flash.a>0?Flash.a*.25:0,t.render(e)};I.weather=function(s){let t=Parts.kind;t&&(this.ps.weather(t,this.f,s,G.map.dark,this.camK.d),At.uWet.value=mn(At.uWet.value,t==="rain"?1:this.env.wet||0,.4,s),t!=="dust"&&(G.map.id==="grove"||G.map.id==="pass")&&this.ps.weather("mist",this.f,s*.5,0,this.camK.d))};I.pace=new $l({scale:s=>{!I.auto||!I.ready||(I.e.scale=s,I.resize())},slower:()=>{I.auto&&!I.man&&I.q>0&&I.live()&&I.setQuality(I.q-1,!0)}});I.live=()=>I.ready&&G.mode==="map"&&!G.busy&&!UI.stack.length&&!(Fade.a>0);I.tick=s=>I.pace.tick(s,I.live());I.setFps=s=>{I.pace.mode=s,I.pace.reset(),I.e&&(I.e.scale=1,I.resize());try{window.KGHost&&window.KGHost.setHz(s===1?60:0)}catch{}};Cp(I);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
