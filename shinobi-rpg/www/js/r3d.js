(()=>{var au=0,lc=1,ou=2;var da=1,lu=2,Cr=3,Pi=0,yi=1,de=2,Fs=0,es=1,Ls=2,cc=3,hc=4,Ps=5;var Bn=100,cu=101,hu=102,Bo=103,Ro=104,uu=200,is=201,fu=202,du=203,uc=204,Mr=205,pu=206,Au=207,mu=208,gu=209,_u=210,xu=211,vu=212,yu=213,Eu=214,io=0,no=1,so=2,dr=3,ro=4,ao=5,pr=6,oo=7,fc=0,Su=1,Cu=2,hn=0,dc=1,pc=2,Ac=3,mc=4,gc=5,_c=6,xc=7;var vc=300,ns=301,wr=302,Do=303,Fo=304,wn=1e3,vi=1001,lo=1002,Ne=1003,Lo=1004;var pa=1005;var Ce=1006,Po=1007;var ai=1008;var Gt=1009,yc=1010,Ec=1011,Rn=1012,ss=1013,Ii=1014,oi=1015,ze=1016,No=1017,Uo=1018,Ns=1020,Ir=35902,br=35899,Sc=1021,Us=1022,Me=1023,In=1026,Dn=1027,Wi=1028,Oo=1029,bi=1030,ko=1031;var Qo=1033,rs=33776,Fn=33777,Aa=33778,Ln=33779,Tr=35840,Go=35841,as=35842,Os=35843,Br=36196,ks=37492,Qs=37496,Rr=37488,Dr=37489,Gs=37490,Fr=37491,Pn=37808,zo=37809,Ho=37810,Vo=37811,os=37812,Wo=37813,qo=37814,Ko=37815,Xo=37816,Yo=37817,Jo=37818,Zo=37819,$o=37820,jo=37821,ls=36492,tl=36494,Lr=36495,Pr=36283,Nr=36284,zs=36285,Ur=36286;var ea=2300,co=2301,to=2302,tc=2303,ec=2400,ic=2401,nc=2402;var Mu=3200;var Cc=0,wu=1,qi="",ti="srgb",bn="srgb-linear",Ar="linear",ye="srgb";var eo=7680;var Iu=519,bu=512,Tu=513,Bu=514,ma=515,Ru=516,Du=517,Mc=518,wc=519,Fu=35044,ii=35048;var Nn="300 es",Gi=2e3,ia=2001;function np(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lu(){let s=na("canvas");return s.style.display="block",s}var Oh={},mr=null;function Ic(...s){let t="THREE."+s.shift();mr?mr("log",t,...s):console.log(t,...s)}function Pu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Pu(s);let t="THREE."+s.shift();if(mr)mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=Pu(s);let t="THREE."+s.shift();if(mr)mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ta(...s){let t=s.join(" ");t in Oh||(Oh[t]=!0,Wt(...s))}function Nu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Uu={[io]:io,[so]:pr,[ro]:ro,[dr]:ao,[no]:no,[pr]:so,[oo]:oo,[ao]:dr},rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,ho=180/Math.PI;function ga(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function rp(s,t){return(s%t+t)%t}function Ll(s,t,e){return(1-e)*s+e*t}function Ou(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(s,t){if(t.constructor===Float32Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function op(s,t){if(t.constructor===Float32Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Fc=class Fc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fc.prototype.isVector2=!0;var $t=Fc,zi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,l){let c=i[n+0],o=i[n+1],u=i[n+2],h=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],A=r[a+3];if(h!==A||c!==f||o!==d||u!==p){let m=c*f+o*d+u*p+h*A;m<0&&(f=-f,d=-d,p=-p,A=-A,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=Math.sin(l*_)/y,c=c*g+f*l,o=o*g+d*l,u=u*g+p*l,h=h*g+A*l}else{c=c*g+f*l,o=o*g+d*l,u=u*g+p*l,h=h*g+A*l;let _=1/Math.sqrt(c*c+o*o+u*u+h*h);c*=_,o*=_,u*=_,h*=_}}t[e]=c,t[e+1]=o,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,a){let l=i[n],c=i[n+1],o=i[n+2],u=i[n+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+u*h+c*d-o*f,t[e+1]=c*p+u*f+o*h-l*d,t[e+2]=o*p+u*d+l*f-c*h,t[e+3]=u*p-l*h-c*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(i/2),u=l(n/2),h=l(r/2),f=c(i/2),d=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+o*d*p,this._y=o*d*h-f*u*p,this._z=o*u*p+f*d*h,this._w=o*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+o*d*p,this._y=o*d*h-f*u*p,this._z=o*u*p-f*d*h,this._w=o*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-o*d*p,this._y=o*d*h+f*u*p,this._z=o*u*p+f*d*h,this._w=o*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-o*d*p,this._y=o*d*h+f*u*p,this._z=o*u*p-f*d*h,this._w=o*u*h+f*d*p;break;case"YZX":this._x=f*u*h+o*d*p,this._y=o*d*h+f*u*p,this._z=o*u*p-f*d*h,this._w=o*u*h-f*d*p;break;case"XZY":this._x=f*u*h-o*d*p,this._y=o*d*h-f*u*p,this._z=o*u*p+f*d*h,this._w=o*u*h+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],u=e[6],h=e[10],f=i+l+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-o)*d,this._z=(a-n)*d}else if(i>l&&i>h){let d=2*Math.sqrt(1+i-l-h);this._w=(u-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+o)/d}else if(l>h){let d=2*Math.sqrt(1+l-i-h);this._w=(r-o)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-l);this._w=(a-n)/d,this._x=(r+o)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,u=e._w;return this._x=i*u+a*l+n*o-r*c,this._y=n*u+a*c+r*l-i*o,this._z=r*u+a*o+i*c-n*l,this._w=a*u-i*l-n*c-r*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),u=Math.sin(o);c=Math.sin(c*o)/u,e=Math.sin(e*o)/u,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*n-l*i),u=2*(l*e-r*n),h=2*(r*i-a*e);return this.x=e+c*o+a*h-l*u,this.y=i+c*u+l*o-r*h,this.z=n+c*h+r*u-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=n*c-r*l,this.y=r*a-i*c,this.z=i*l-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var X=Lc,Pl=new X,kh=new zi,Pc=class Pc{constructor(t,e,i,n,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o)}set(t,e,i,n,r,a,l,c,o){let u=this.elements;return u[0]=t,u[1]=n,u[2]=l,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],A=n[0],m=n[3],g=n[6],_=n[1],y=n[4],v=n[7],S=n[2],M=n[5],x=n[8];return r[0]=a*A+l*_+c*S,r[3]=a*m+l*y+c*M,r[6]=a*g+l*v+c*x,r[1]=o*A+u*_+h*S,r[4]=o*m+u*y+h*M,r[7]=o*g+u*v+h*x,r[2]=f*A+d*_+p*S,r[5]=f*m+d*y+p*M,r[8]=f*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8];return e*a*u-e*l*o-i*r*u+i*l*c+n*r*o-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],h=u*a-l*o,f=l*c-u*r,d=o*r-a*c,p=e*h+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/p;return t[0]=h*A,t[1]=(n*o-u*i)*A,t[2]=(l*i-n*a)*A,t[3]=f*A,t[4]=(u*e-n*c)*A,t[5]=(n*r-l*e)*A,t[6]=d*A,t[7]=(i*c-o*e)*A,t[8]=(a*e-i*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+t,-n*o,n*c,-n*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var Zt=Pc,Nl=new Zt,Qh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let s={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(n.r=Mn(n.r),n.g=Mn(n.g),n.b=Mn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(n.r=fr(n.r),n.g=fr(n.g),n.b=fr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qi?Ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[bn]:{primaries:t,whitePoint:i,transfer:Ar,toXYZ:Qh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Qh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}var oe=lp();function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{js===void 0&&(js=na("canvas")),js.width=t.width,js.height=t.height;let n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,l=n.length;a<l;a++)n[a].isDataTexture?r.push(Ul(n[a].image)):r.push(Ul(n[a]))}else r=Ul(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var hp=0,Ol=new X,ri=class s extends rn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vi,n=vi,r=Ce,a=ai,l=Me,c=Gt,o=s.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ga(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=vc;ri.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,o=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],A=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-A)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+A)<.1&&Math.abs(p+m)<.1&&Math.abs(o+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(o+1)/2,v=(d+1)/2,S=(g+1)/2,M=(u+f)/4,x=(h+A)/4,w=(p+m)/4;return y>v&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=M/i,r=x/i):v>S?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=M/n,r=w/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=x/r,n=w/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-A)*(h-A)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-A)/_,this.z=(f-u)/_,this.w=Math.acos((o+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var Ut=Nc,fo=class extends rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ut(0,0,t,e),this.scissorTest=!1,this.viewport=new Ut(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ri({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Is=class extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _r=class extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var To=class To{constructor(t,e,i,n,r,a,l,c,o,u,h,f,d,p,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o,u,h,f,d,p,A,m)}set(t,e,i,n,r,a,l,c,o,u,h,f,d,p,A,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=l,g[13]=c,g[2]=o,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=A,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(n),o=Math.sin(n),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=l*u,A=l*h;e[0]=c*u,e[4]=-c*h,e[8]=o,e[1]=d+p*o,e[5]=f-A*o,e[9]=-l*c,e[2]=A-f*o,e[6]=p+d*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,p=o*u,A=o*h;e[0]=f+A*l,e[4]=p*l-d,e[8]=a*o,e[1]=a*h,e[5]=a*u,e[9]=-l,e[2]=d*l-p,e[6]=A+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,p=o*u,A=o*h;e[0]=f-A*l,e[4]=-a*h,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*u,e[9]=A-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=l*u,A=l*h;e[0]=c*u,e[4]=p*o-d,e[8]=f*o+A,e[1]=c*h,e[5]=A*o+f,e[9]=d*o-p,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*o,p=l*c,A=l*o;e[0]=c*u,e[4]=A-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-l*u,e[2]=-o*u,e[6]=d*h+p,e[10]=f-A*h}else if(t.order==="XZY"){let f=a*c,d=a*o,p=l*c,A=l*o;e[0]=c*u,e[4]=-h,e[8]=o*u,e[1]=f*h+A,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=l*u,e[10]=A*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,fp)}lookAt(t,e,i){let n=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Vn.crossVectors(i,Ri),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Vn.crossVectors(i,Ri)),Vn.normalize(),La.crossVectors(Ri,Vn),n[0]=Vn.x,n[4]=La.x,n[8]=Ri.x,n[1]=Vn.y,n[5]=La.y,n[9]=Ri.y,n[2]=Vn.z,n[6]=La.z,n[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],A=i[6],m=i[10],g=i[14],_=i[3],y=i[7],v=i[11],S=i[15],M=n[0],x=n[4],w=n[8],N=n[12],B=n[1],F=n[5],R=n[9],O=n[13],I=n[2],z=n[6],H=n[10],D=n[14],k=n[3],U=n[7],q=n[11],W=n[15];return r[0]=a*M+l*B+c*I+o*k,r[4]=a*x+l*F+c*z+o*U,r[8]=a*w+l*R+c*H+o*q,r[12]=a*N+l*O+c*D+o*W,r[1]=u*M+h*B+f*I+d*k,r[5]=u*x+h*F+f*z+d*U,r[9]=u*w+h*R+f*H+d*q,r[13]=u*N+h*O+f*D+d*W,r[2]=p*M+A*B+m*I+g*k,r[6]=p*x+A*F+m*z+g*U,r[10]=p*w+A*R+m*H+g*q,r[14]=p*N+A*O+m*D+g*W,r[3]=_*M+y*B+v*I+S*k,r[7]=_*x+y*F+v*z+S*U,r[11]=_*w+y*R+v*H+S*q,r[15]=_*N+y*O+v*D+S*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],A=t[7],m=t[11],g=t[15],_=c*d-o*f,y=l*d-o*h,v=l*f-c*h,S=a*d-o*u,M=a*f-c*u,x=a*h-l*u;return e*(A*_-m*y+g*v)-i*(p*_-m*S+g*M)+n*(p*y-A*S+g*x)-r*(p*v-A*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],u=t[10];return e*(a*u-l*o)-i*(r*u-l*c)+n*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],A=t[13],m=t[14],g=t[15],_=e*l-i*a,y=e*c-n*a,v=e*o-r*a,S=i*c-n*l,M=i*o-r*l,x=n*o-r*c,w=u*A-h*p,N=u*m-f*p,B=u*g-d*p,F=h*m-f*A,R=h*g-d*A,O=f*g-d*m,I=_*O-y*R+v*F+S*B-M*N+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(l*O-c*R+o*F)*z,t[1]=(n*R-i*O-r*F)*z,t[2]=(A*x-m*M+g*S)*z,t[3]=(f*M-h*x-d*S)*z,t[4]=(c*B-a*O-o*N)*z,t[5]=(e*O-n*B+r*N)*z,t[6]=(m*v-p*x-g*y)*z,t[7]=(u*x-f*v+d*y)*z,t[8]=(a*R-l*B+o*w)*z,t[9]=(i*B-e*R-r*w)*z,t[10]=(p*M-A*v+g*_)*z,t[11]=(h*v-u*M-d*_)*z,t[12]=(l*N-a*F-c*w)*z,t[13]=(e*F-i*N+n*w)*z,t[14]=(A*y-p*S-m*_)*z,t[15]=(u*S-h*y+f*_)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,l=t.y,c=t.z,o=r*a,u=r*l;return this.set(o*a+i,o*l-n*c,o*c+n*l,0,o*l+n*c,u*l+i,u*c-n*a,0,o*c-n*l,u*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,u=a+a,h=l+l,f=r*o,d=r*u,p=r*h,A=a*u,m=a*h,g=l*h,_=c*o,y=c*u,v=c*h,S=i.x,M=i.y,x=i.z;return n[0]=(1-(A+g))*S,n[1]=(d+v)*S,n[2]=(p-y)*S,n[3]=0,n[4]=(d-v)*M,n[5]=(1-(f+g))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(p+y)*x,n[9]=(m-_)*x,n[10]=(1-(f+A))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=tr.set(n[0],n[1],n[2]).length(),l=tr.set(n[4],n[5],n[6]).length(),c=tr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Yi.copy(this);let o=1/a,u=1/l,h=1/c;return Yi.elements[0]*=o,Yi.elements[1]*=o,Yi.elements[2]*=o,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,e.setFromRotationMatrix(Yi),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,n,r,a,l=Gi,c=!1){let o=this.elements,u=2*r/(e-t),h=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,A;if(c)p=r/(a-r),A=a*r/(a-r);else if(l===Gi)p=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(l===ia)p=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=h,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=A,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,r,a,l=Gi,c=!1){let o=this.elements,u=2/(e-t),h=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,A;if(c)p=1/(a-r),A=a/(a-r);else if(l===Gi)p=-2/(a-r),A=-(a+r)/(a-r);else if(l===ia)p=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=h,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=A,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};To.prototype.isMatrix4=!0;var me=To,tr=new X,Yi=new me,up=new X(0,0,0),fp=new X(1,1,1),Vn=new X,La=new X,Ri=new X,zh=new me,Hh=new zi,an=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],l=n[8],c=n[1],o=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,Vh=new X,er=new zi,_n=new me,Pa=new X,Jr=new X,pp=new X,Ap=new zi,Wh=new X(1,0,0),qh=new X(0,1,0),Kh=new X(0,0,1),Xh={type:"added"},mp={type:"removed"},ir={type:"childadded",child:null},kl={type:"childremoved",child:null},Hi=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new an,i=new zi,n=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new Zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Jr,Pa,this.up):_n.lookAt(Pa,Jr,this.up),this.quaternion.setFromRotationMatrix(_n),n&&(_n.extractRotation(n.matrixWorld),er.setFromRotationMatrix(_n),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),ir.child=t,this.dispatchEvent(ir),ir.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(l=>({...l})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,u=c.length;o<u;o++){let h=c[o];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));n.material=l}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];n.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(l){let c=[];for(let o in l){let u=l[o];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hi.DEFAULT_UP=new X(0,1,0);Hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ws=class extends Hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let A of t.hand.values()){let m=e.getJointPose(A,i),g=this._getHandJoint(o,A);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;o.inputState.pinching&&f>d+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&f<=d-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return l!==null&&(l.visible=n!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ws;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Ql(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=rp(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ql(a,r,t+1/3),this.g=Ql(a,r,t),this.b=Ql(a,r,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=ti){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],l=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let i=ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return oe.workingToColorSpace(fi.copy(this),t),Math.round(ue(fi.r*255,0,255))*65536+Math.round(ue(fi.g*255,0,255))*256+Math.round(ue(fi.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(fi.copy(this),e);let i=fi.r,n=fi.g,r=fi.b,a=Math.max(i,n,r),l=Math.min(i,n,r),c,o,u=(l+a)/2;if(l===a)c=0,o=0;else{let h=a-l;switch(o=u<=.5?h/(a+l):h/(2-a-l),a){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return t.h=c,t.s=o,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=ti){oe.workingToColorSpace(fi.copy(this),t);let e=fi.r,i=fi.g,n=fi.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Na);let i=Ll(Wn.h,Na.h,e),n=Ll(Wn.s,Na.s,e),r=Ll(Wn.l,Na.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Ot;Ot.NAMES=ku;var Fi=class extends Hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new X,xn=new X,Gl=new X,vn=new X,nr=new X,sr=new X,Yh=new X,zl=new X,Hl=new X,Vl=new X,Wl=new Ut,ql=new Ut,Kl=new Ut,Yn=class s{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ji.subVectors(t,e),n.cross(Ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ji.subVectors(n,e),xn.subVectors(i,e),Gl.subVectors(t,e);let a=Ji.dot(Ji),l=Ji.dot(xn),c=Ji.dot(Gl),o=xn.dot(xn),u=xn.dot(Gl),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(o*c-l*u)*f,p=(a*u-l*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,i,n,r,a,l,c){return this.getBarycoord(t,e,i,n,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(l,vn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Wl.setScalar(0),ql.setScalar(0),Kl.setScalar(0),Wl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Kl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,i,n){return Ji.subVectors(i,e),xn.subVectors(t,e),Ji.cross(xn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Ji.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,l;nr.subVectors(n,i),sr.subVectors(r,i),zl.subVectors(t,i);let c=nr.dot(zl),o=sr.dot(zl);if(c<=0&&o<=0)return e.copy(i);Hl.subVectors(t,n);let u=nr.dot(Hl),h=sr.dot(Hl);if(u>=0&&h<=u)return e.copy(n);let f=c*h-u*o;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector(nr,a);Vl.subVectors(t,r);let d=nr.dot(Vl),p=sr.dot(Vl);if(p>=0&&d<=p)return e.copy(r);let A=d*o-c*p;if(A<=0&&o>=0&&p<=0)return l=o/(o-p),e.copy(i).addScaledVector(sr,l);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Yh.subVectors(r,n),l=(h-u)/(h-u+(d-p)),e.copy(n).addScaledVector(Yh,l);let g=1/(m+A+f);return a=A*g,l=f*g,e.copy(i).addScaledVector(nr,a).addScaledVector(sr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Oa.subVectors(this.max,Zr),rr.subVectors(t.a,Zr),ar.subVectors(t.b,Zr),or.subVectors(t.c,Zr),qn.subVectors(ar,rr),Kn.subVectors(or,ar),Es.subVectors(rr,or);let e=[0,-qn.z,qn.y,0,-Kn.z,Kn.y,0,-Es.z,Es.y,qn.z,0,-qn.x,Kn.z,0,-Kn.x,Es.z,0,-Es.x,-qn.y,qn.x,0,-Kn.y,Kn.x,0,-Es.y,Es.x,0];return!Xl(e,rr,ar,or,Oa)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,rr,ar,or,Oa))?!1:(ka.crossVectors(qn,Kn),e=[ka.x,ka.y,ka.z],Xl(e,rr,ar,or,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yn=[new X,new X,new X,new X,new X,new X,new X,new X],Zi=new X,Ua=new on,rr=new X,ar=new X,or=new X,qn=new X,Kn=new X,Es=new X,Zr=new X,Oa=new X,ka=new X,Ss=new X;function Xl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ss.fromArray(s,r);let l=n.x*Math.abs(Ss.x)+n.y*Math.abs(Ss.y)+n.z*Math.abs(Ss.z),c=t.dot(Ss),o=e.dot(Ss),u=i.dot(Ss);if(Math.max(-Math.max(c,o,u),Math.min(c,o,u))>l)return!1}return!0}var Cn=_p();function _p(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):o<-14?(i[c]=1024>>-o-14,i[c|256]=1024>>-o-14|32768,n[c]=-o-1,n[c|256]=-o-1):o<=15?(i[c]=o+15<<10,i[c|256]=o+15<<10|32768,n[c]=13,n[c|256]=13):o<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,u=0;for(;(o&8388608)===0;)o<<=1,u-=8388608;o&=-8388609,u+=947912704,r[c]=o|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:l}}function xp(s){Math.abs(s)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),s=ue(s,-65504,65504),Cn.floatView[0]=s;let t=Cn.uint32View[0],e=t>>23&511;return Cn.baseTable[e]+((t&8388607)>>Cn.shiftTable[e])}function vp(s){let t=s>>10;return Cn.uint32View[0]=Cn.mantissaTable[Cn.offsetTable[t]+(s&1023)]+Cn.exponentTable[t],Cn.floatView[0]}var ra=class{static toHalfFloat(t){return xp(t)}static fromHalfFloat(t){return vp(t)}},Ke=new X,Qa=new $t,yp=0,be=class extends rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.array)}};var aa=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oa=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ep=new on,$r=new X,Yl=new X,ji=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ep.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($r,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(Yl)),this.expandByPoint($r.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,Qi=new me,Jl=new Hi,lr=new X,Di=new on,jr=new on,je=new X,Ve=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];jr.setFromBufferAttribute(l),this.morphTargetsRelative?(je.addVectors(Di.min,jr.min),Di.expandByPoint(je),je.addVectors(Di.max,jr.max),Di.expandByPoint(je)):(Di.expandByPoint(jr.min),Di.expandByPoint(jr.max))}Di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,u=l.count;o<u;o++)je.fromBufferAttribute(l,o),c&&(lr.fromBufferAttribute(t,o),je.add(lr)),n=Math.max(n,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new X,c[N]=new X;let u=new X,h=new X,f=new X,d=new $t,p=new $t,A=new $t,m=new X,g=new X;function _(N,B,F){o[N]=o[B]=o[F]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,B),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,B),A.fromBufferAttribute(r,F),h.sub(u),f.sub(u),p.sub(d),A.sub(d);let R=1/(p.x*A.y-A.x*p.y);isFinite(R)&&(m.copy(h).multiplyScalar(A.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-A.x).multiplyScalar(R),l[N].add(m),l[B].add(m),l[F].add(m),c[N].add(g),c[B].add(g),c[F].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,B=y.length;N<B;++N){let F=y[N],R=F.start,O=F.count;for(let I=R,z=R+O;I<z;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new X,S=new X,M=new X,x=new X;function w(N){M.fromBufferAttribute(n,N),x.copy(M);let B=l[N];v.copy(B),v.sub(M.multiplyScalar(M.dot(B))).normalize(),S.crossVectors(x,B);let R=S.dot(c[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,R)}for(let N=0,B=i.count;N<B;++N)o[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new X,r=new X,a=new X,l=new X,c=new X,o=new X,u=new X,h=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),A=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,A),o.fromBufferAttribute(i,m),l.add(u),c.add(u),o.add(u),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(A,c.x,c.y,c.z),i.setXYZ(m,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(l,c){let o=l.array,u=l.itemSize,h=l.normalized,f=new o.constructor(c.length*u),d=0,p=0;for(let A=0,m=c.length;A<m;A++){l.isInterleavedBufferAttribute?d=c[A]*l.data.stride+l.offset:d=c[A]*u;for(let g=0;g<u;g++)f[p++]=o[d++]}return new be(f,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let l in n){let c=n[l],o=t(c,i);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let u=0,h=o.length;u<h;u++){let f=o[u],d=t(f,i);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let o=i[c];t.data.attributes[c]=o.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],u=[];for(let h=0,f=o.length;h<f;h++){let d=o[h];u.push(d.toJSON(t.data))}u.length>0&&(n[c]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let u=n[o];this.setAttribute(o,u.clone(e))}let r=t.morphAttributes;for(let o in r){let u=[],h=r[o];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[o]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,u=a.length;o<u;o++){let h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new X,Cp=new X,Mp=new Zt,$i=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Zl.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mp.getNormalMatrix(t),n=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,bs=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=es,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=Mr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var En=new X,$l=new X,Ga=new X,za=new X,po=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){$l.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),za.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),l=za.dot(this.direction),c=-za.dot(Ga),o=za.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*c-l,f=a*l-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let A=1/u;h*=A,f*=A,d=h*(h+a*f+2*l)+f*(a*h+f+2*c)+o}else f=r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*c)+o;else f=-r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*c)+o;else f<=-p?(h=Math.max(0,-(-a*r+l)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+o):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+o):(h=Math.max(0,-(a*r+l)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+o);else f=a>0?-r:r,h=Math.max(0,-(a*f+l)),d=-h*h+f*(f+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy($l).addScaledVector(Ga,f),d}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let i=En.dot(this.direction),n=En.dot(En)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,l,c,o=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return o>=0?(i=(t.min.x-f.x)*o,n=(t.max.x-f.x)*o):(i=(t.max.x-f.x)*o,n=(t.min.x-f.x)*o),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(l=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(l=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||l>n)||((l>i||i!==i)&&(i=l),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,u=l.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,A=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,v=Math.abs(c),S=Math.abs(o),M=Math.abs(u),x,w,N,B,F,R,O,I,z,H,D,k;if(v>=S&&v>=M?(N=c,R=h,z=p,k=g,c>=0?(x=o,w=u,B=f,F=d,O=A,I=m,H=_,D=y):(x=u,w=o,B=d,F=f,O=m,I=A,H=y,D=_)):S>=M?(N=o,R=f,z=A,k=_,o>=0?(x=u,w=c,B=d,F=h,O=m,I=p,H=y,D=g):(x=c,w=u,B=h,F=d,O=p,I=m,H=g,D=y)):(N=u,R=d,z=m,k=y,u>=0?(x=c,w=o,B=h,F=f,O=p,I=A,H=g,D=_):(x=o,w=c,B=f,F=h,O=A,I=p,H=_,D=g)),N===0)return null;let U=x/N,q=w/N,W=1/N,tt=B-U*R,lt=F-q*R,K=O-U*z,ct=I-q*z,yt=H-U*k,pt=D-q*k,ot=yt*ct-pt*K,Bt=tt*pt-lt*yt,te=K*lt-ct*tt;if(n){if(ot<0||Bt<0||te<0)return null}else if((ot<0||Bt<0||te<0)&&(ot>0||Bt>0||te>0))return null;let Rt=ot+Bt+te;if(Rt===0)return null;let kt=W*(ot*R+Bt*z+te*k);return(Rt>0?kt<0:kt>0)?null:this.at(kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ao=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new me,Cs=new po,Ha=new ji,Zh=new X,Va=new X,Wa=new X,qa=new X,jl=new X,Ka=new X,$h=new X,Xa=new X,fe=class extends Hi{constructor(t=new Ve,e=new Ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let l=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(r&&l){Ka.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let u=l[c],h=r[c];u!==0&&(jl.fromBufferAttribute(h,t),a?Ka.addScaledVector(jl,u):Ka.addScaledVector(jl.sub(e),u))}e.add(Ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Ha.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ha,Zh)===null||Cs.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,A=f.length;p<A;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=l.getX(v),x=l.getX(v+1),w=l.getX(v+2);n=Ya(this,g,t,i,o,u,h,M,x,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let m=p,g=A;m<g;m+=3){let _=l.getX(m),y=l.getX(m+1),v=l.getX(m+2);n=Ya(this,a,t,i,o,u,h,_,y,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,A=f.length;p<A;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=v,x=v+1,w=v+2;n=Ya(this,g,t,i,o,u,h,M,x,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let m=p,g=A;m<g;m+=3){let _=m,y=m+1,v=m+2;n=Ya(this,a,t,i,o,u,h,_,y,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Ip(s,t,e,i,n,r,a,l){let c;if(t.side===yi?c=i.intersectTriangle(a,r,n,!0,l):c=i.intersectTriangle(n,r,a,t.side===Pi,l),c===null)return null;Xa.copy(l),Xa.applyMatrix4(s.matrixWorld);let o=e.ray.origin.distanceTo(Xa);return o<e.near||o>e.far?null:{distance:o,point:Xa.clone(),object:s}}function Ya(s,t,e,i,n,r,a,l,c,o){s.getVertexPosition(l,Va),s.getVertexPosition(c,Wa),s.getVertexPosition(o,qa);let u=Ip(s,t,e,i,Va,Wa,qa,$h);if(u){let h=new X;Yn.getBarycoord($h,Va,Wa,qa,h),n&&(u.uv=Yn.getInterpolatedAttribute(n,l,c,o,h,new $t)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,l,c,o,h,new $t)),a&&(u.normal=Yn.getInterpolatedAttribute(a,l,c,o,h,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new X,materialIndex:0};Yn.getNormal(Va,Wa,qa,f.normal),u.face=f,u.barycoord=h}return u}var Jn=class extends ri{constructor(t=null,e=1,i=1,n,r,a,l,c,o=Ne,u=Ne,h,f){super(null,a,l,c,o,u,n,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ms=new ji,bp=new $t(.5,.5),Ja=new X,Tn=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,r=new $i,a=new $i){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],A=r[9],m=r[10],g=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(n[0].setComponents(o-a,d-u,g-p,S-_).normalize(),n[1].setComponents(o+a,d+u,g+p,S+_).normalize(),n[2].setComponents(o+l,d+h,g+A,S+y).normalize(),n[3].setComponents(o-l,d-h,g-A,S-y).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(o-c,d-f,g-m,S-v).normalize();else if(n[4].setComponents(o-c,d-f,g-m,S-v).normalize(),e===Gi)n[5].setComponents(o+c,d+f,g+m,S+v).normalize();else if(e===ia)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=bp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ja.x=n.normal.x>0?t.max.x:t.min.x,Ja.y=n.normal.y>0?t.max.y:t.min.y,Ja.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new me,mo=class s{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Tn),i[n].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Tn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Zn=class extends ri{constructor(t=[],e,i,n,r,a,l,c,o,u,h,f){super(null,a,l,c,o,u,n,r,h,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Ts=class extends Zn{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=vi,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends Zn{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,ns),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},la=class extends ri{constructor(t=[],e=ns,i,n,r,a,l,c,o,u){super(t,e,i,n,r,a,l,c,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vi=class extends ri{constructor(t,e,i=Ii,n,r,a,l=Ne,c=Ne,o,u=In,h=1){if(u!==In&&u!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,n,r,a,l,c,u,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Vi{constructor(t,e=Ii,i=ns,n,r,a=Ne,l=Ne,c,o=In){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yr=class s extends Ve{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let l=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function p(A,m,g,_,y,v,S,M,x,w,N){let B=v/x,F=S/w,R=v/2,O=S/2,I=M/2,z=x+1,H=w+1,D=0,k=0,U=new X;for(let q=0;q<H;q++){let W=q*F-O;for(let tt=0;tt<z;tt++){let lt=tt*B-R;U[A]=lt*_,U[m]=W*y,U[g]=I,o.push(U.x,U.y,U.z),U[A]=0,U[m]=0,U[g]=M>0?1:-1,u.push(U.x,U.y,U.z),h.push(tt/x),h.push(1-q/w),D+=1}}for(let q=0;q<w;q++)for(let W=0;W<x;W++){let tt=f+W+z*q,lt=f+W+z*(q+1),K=f+(W+1)+z*(q+1),ct=f+(W+1)+z*q;c.push(tt,lt,ct),c.push(lt,K,ct),k+=6}l.addGroup(d,k,N),d+=k,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class s extends Ve{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,l=Math.floor(i),c=Math.floor(n),o=l+1,u=c+1,h=t/l,f=e/c,d=[],p=[],A=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let y=0;y<o;y++){let v=y*h-r;p.push(v,-_,0),A.push(0,0,1),m.push(y/l),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<l;_++){let y=_+o*g,v=_+o*(g+1),S=_+1+o*(g+1),M=_+1+o*g;d.push(y,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(A,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(tu(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(tu(n[0])){let r=[];for(let a=0,l=n.length;a<l;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function di(s){let t={};for(let e=0;e<s.length;e++){let i=Hs(s[e]);for(let n in i)t[n]=i[n]}return t}function tu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Tp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Qu={clone:Hs,merge:di},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(n.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new me().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cn=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var go=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Za(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var $n=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends $n{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,l=n[r],c=n[a];if(l===void 0)switch(this.getSettings_().endingStart){case ic:r=t,l=2*e-i;break;case nc:r=n.length-2,l=e+n[r]-n[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,c=2*i-e;break;case nc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let o=(i-e)*.5,u=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),A=p*p,m=A*p,g=-f*m+2*f*A-f*p,_=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*A+.5*p,v=d*m-d*A;for(let S=0;S!==l;++S)r[S]=g*a[u+S]+_*a[o+S]+y*a[c+S]+v*a[h+S];return r}},vo=class extends $n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=(i-e)/(n-e),h=1-u;for(let f=0;f!==l;++f)r[f]=a[o+f]*h+a[c+f]*u;return r}},yo=class extends $n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Eo=class extends $n{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(n-e),A=1-p;for(let m=0;m!==l;++m)r[m]=a[o+m]*A+a[c+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let A=a[o+p],m=a[c+p],g=d*f+p*2,_=h[g],y=h[g+1],v=t*f+p*2,S=u[v],M=u[v+1],x=Fp(i,e,_,S,n);r[p]=Gu(x,A,y,M,m)}return r}};function Gu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Dp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Fp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let l=Gu(r,t,e,i,n)-s;if(Math.abs(l)<1e-10)break;let c=Dp(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Za(t.settings)&&(i.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Za(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Za(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(n!==void 0&&sp(n))for(let l=0,c=n.length;l!==c;++l){let o=n[l];if(isNaN(o)){Jt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===to,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],u=t[l+1];if(o!==u&&(l!==1||o!==t[0]))if(n)c=!0;else{let h=l*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let A=e[h+p];if(A!==e[f+p]||A!==e[d+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let h=l*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,c=a*i,o=0;o!==i;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Za(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function iu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=co;var jn=class extends Li{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ea;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="color";var Co=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};Co.prototype.ValueTypeName="number";var Mo=class extends $n{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-e)/(n-e),o=t*l;for(let u=o+l;o!==u;o+=4)zi.slerpFlat(r,0,a,o-l,a,o,c);return r}},fa=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Li{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ea;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};wo.prototype.ValueTypeName="vector";var sc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(nu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!nu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function nu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Io=class{constructor(t,e,i){let n=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,l),a===l&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return o.push(u,h),this},this.removeHandler=function(u){let h=o.indexOf(u);return h!==-1&&o.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=o.length;h<f;h+=2){let d=o[h],p=o[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new Io,Bs=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sn={},rc=class extends Error{constructor(t,e){super(t),this.response=e}},Rs=class extends Bs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=sc.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Sn[t]!==void 0){Sn[t].push({onLoad:e,onProgress:i,onError:n});return}Sn[t]=[],Sn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(a).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let u=Sn[t],h=o.body.getReader(),f=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,A=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:y,value:v})=>{if(y)g.close();else{A+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:A,total:d});for(let M=0,x=u.length;M<x;M++){let w=u[M];w.onProgress&&w.onProgress(S)}g.enqueue(v),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new rc(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return o.json();default:if(l==="")return o.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return o.arrayBuffer().then(p=>d.decode(p))}}}).then(o=>{sc.add(`file:${t}`,o);let u=Sn[t];delete Sn[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(o)}}).catch(o=>{let u=Sn[t];if(u===void 0)throw this.manager.itemError(t),o;delete Sn[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $a=new X,ja=new zi,sn=new X,Ds=class extends Hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,ja,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,ja,sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($a,ja,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,ja,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xn=new X,su=new $t,ru=new $t,xi=class extends Ds{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/o,n*=a.width/c,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Er=class extends Ds{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,l=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var wi=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hr=-90,ur=1,Sr=class extends Hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new xi(hr,ur,t,e);n.layers=this.layers,this.add(n);let r=new xi(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new xi(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new xi(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new xi(hr,ur,t,e);c.layers=this.layers,this.add(c);let o=new xi(hr,ur,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=A,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bo=class extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bc="\\[\\]\\.:\\/",Lp=new RegExp("["+Bc+"]","g"),Rc="[^"+Bc+"]",Pp="[^"+Bc.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Up=/(WCOD+)?/.source.replace("WCOD",Pp),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Qp=new RegExp("^"+Np+Up+Op+kp+"$"),Gp=["material","materials","bones","map"],ac=class{constructor(t,e,i){let n=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Gp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===o){o=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[n];if(a===void 0){let o=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=ac;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var Uc=class Uc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Uc.prototype.isMatrix2=!0;var oc=Uc;function Dc(s,t,e,i){let n=zp(i);switch(e){case Sc:return s*t;case Wi:return s*t/n.components*n.byteLength;case Oo:return s*t/n.components*n.byteLength;case bi:return s*t*2/n.components*n.byteLength;case ko:return s*t*2/n.components*n.byteLength;case Us:return s*t*3/n.components*n.byteLength;case Me:return s*t*4/n.components*n.byteLength;case Qo:return s*t*4/n.components*n.byteLength;case rs:case Fn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ln:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Go:case Os:return Math.max(s,16)*Math.max(t,8)/4;case Tr:case as:return Math.max(s,8)*Math.max(t,8)/2;case Br:case ks:case Rr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qs:case Gs:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case os:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ls:case tl:case Lr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pr:case Nr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zs:case Ur:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(s){switch(s){case Gt:case yc:return{byteLength:1,components:1};case Rn:case Ec:case ze:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case Ii:case ss:case oi:return{byteLength:4,components:1};case Ir:case br:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vp(s){let t=new WeakMap;function e(l,c){let o=l.array,u=l.usage,h=o.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,o,u),l.onUploadCallback();let d;if(o instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=s.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=s.SHORT;else if(o instanceof Uint32Array)d=s.UNSIGNED_INT;else if(o instanceof Int32Array)d=s.INT;else if(o instanceof Int8Array)d=s.BYTE;else if(o instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,o){let u=c.array,h=c.updateRanges;if(s.bindBuffer(o,l),h.length===0)s.bufferSubData(o,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],A=h[d];A.start<=p.start+p.count+1?p.count=Math.max(p.count,A.start+A.count-p.start):(++f,h[f]=A)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let A=h[d];s.bufferSubData(o,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:n,remove:r,update:a}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,tA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sA=`#ifdef USE_IRIDESCENCE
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
#endif`,rA=`#ifdef USE_BUMPMAP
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
#endif`,aA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pA=`#define PI 3.141592653589793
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
} // validated`,AA=`vec3 transformedNormal = objectNormal;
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
#endif`,mA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_A=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vA="gl_FragColor = linearToOutputTexel( gl_FragColor );",yA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EA=`#ifdef USE_ENVMAP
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
#endif`,SA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,CA=`#ifdef USE_ENVMAP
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
#endif`,MA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wA=`#ifdef USE_ENVMAP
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
#endif`,IA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RA=`#ifdef USE_GRADIENTMAP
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
}`,DA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,NA=`#ifdef USE_ENVMAP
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
#endif`,UA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GA=`PhysicalMaterial material;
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
#endif`,zA=`uniform sampler2D dfgLUT;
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
}`,HA=`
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
#endif`,VA=`#if defined( RE_IndirectDiffuse )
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
#endif`,WA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$A=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Wp,alphahash_pars_fragment:qp,alphamap_fragment:Kp,alphamap_pars_fragment:Xp,alphatest_fragment:Yp,alphatest_pars_fragment:Jp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:jp,batching_vertex:tA,begin_vertex:eA,beginnormal_vertex:iA,bsdfs:nA,iridescence_fragment:sA,bumpmap_pars_fragment:rA,clipping_planes_fragment:aA,clipping_planes_pars_fragment:oA,clipping_planes_pars_vertex:lA,clipping_planes_vertex:cA,color_fragment:hA,color_pars_fragment:uA,color_pars_vertex:fA,color_vertex:dA,common:pA,defaultnormal_vertex:AA,displacementmap_pars_vertex:mA,displacementmap_vertex:gA,emissivemap_fragment:_A,emissivemap_pars_fragment:xA,colorspace_fragment:vA,colorspace_pars_fragment:yA,envmap_fragment:EA,envmap_common_pars_fragment:SA,envmap_pars_fragment:CA,envmap_pars_vertex:MA,envmap_physical_pars_fragment:NA,envmap_vertex:wA,fog_vertex:IA,fog_pars_vertex:bA,fog_fragment:TA,fog_pars_fragment:BA,gradientmap_pars_fragment:RA,lightmap_pars_fragment:DA,lights_lambert_fragment:FA,lights_lambert_pars_fragment:LA,lights_pars_begin:PA,lights_toon_fragment:UA,lights_toon_pars_fragment:OA,lights_phong_fragment:kA,lights_phong_pars_fragment:QA,lights_physical_fragment:GA,lights_physical_pars_fragment:zA,lights_fragment_begin:HA,lights_fragment_maps:VA,lights_fragment_end:WA,lightprobes_pars_fragment:qA,logdepthbuf_fragment:KA,logdepthbuf_pars_fragment:XA,logdepthbuf_pars_vertex:YA,logdepthbuf_vertex:JA,map_fragment:ZA,map_pars_fragment:$A,map_particle_fragment:jA,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:im,morphinstance_vertex:nm,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:xm,premultiplied_alpha_fragment:vm,project_vertex:ym,dithering_fragment:Em,dithering_pars_fragment:Sm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Im,shadowmap_vertex:bm,shadowmask_pars_fragment:Tm,skinbase_vertex:Bm,skinning_pars_vertex:Rm,skinning_vertex:Dm,skinnormal_vertex:Fm,specularmap_fragment:Lm,specularmap_pars_fragment:Pm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Om,transmission_pars_fragment:km,uv_pars_fragment:Qm,uv_pars_vertex:Gm,uv_vertex:zm,worldpos_vertex:Hm,background_vert:Vm,background_frag:Wm,backgroundCube_vert:qm,backgroundCube_frag:Km,cube_vert:Xm,cube_frag:Ym,depth_vert:Jm,depth_frag:Zm,distance_vert:$m,distance_frag:jm,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ig,linedashed_frag:ng,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:Ag,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:_g,points_frag:xg,shadow_vert:vg,shadow_frag:yg,sprite_vert:Eg,sprite_frag:Sg},It={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},fn={basic:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:di([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:di([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:di([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ot(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:di([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:di([It.points,It.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:di([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:di([It.common,It.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:di([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:di([It.sprite,It.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:di([It.common,It.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:di([It.lights,It.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};fn.physical={uniforms:di([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var el={r:0,b:0,g:0},Cg=new me,ff=new Zt;ff.set(-1,0,0,0,1,0,0,0,1);function Mg(s,t,e,i,n,r){let a=new Ot(0),l=n===!0?0:1,c,o,u=null,h=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1,v=d(_);v===null?m(a,l):v&&v.isColor&&(m(v,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function A(_,y){let v=d(y);v&&v.isCubeTexture?(o===void 0&&(o=new fe(new yr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Hs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(ff),o.material.toneMapped=oe.getTransfer(v.colorSpace)!==ye,(u!==v||h!==v.version||f!==s.toneMapping)&&(o.material.needsUpdate=!0,u=v,h=v.version,f=s.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new fe(new ua(2,2),new ln({name:"BackgroundMaterial",uniforms:Hs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(el,Tc(s)),e.buffers.color.setClear(el.r,el.g,el.b,y,r)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:p,addToRenderList:A,dispose:g}}function wg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function l(F,R,O,I,z){let H=!1,D=h(F,I,O,R);r!==D&&(r=D,o(r.object)),H=d(F,I,O,z),H&&p(F,I,O,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(F,R,O,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function o(F){return s.bindVertexArray(F)}function u(F){return s.deleteVertexArray(F)}function h(F,R,O,I){let z=I.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let D=F.isInstancedMesh===!0?F.id:0,k=H[D];k===void 0&&(k={},H[D]=k);let U=k[O.id];U===void 0&&(U={},k[O.id]=U);let q=U[z];return q===void 0&&(q=f(c()),U[z]=q),q}function f(F){let R=[],O=[],I=[];for(let z=0;z<e;z++)R[z]=0,O[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:I,object:F,attributes:{},index:null}}function d(F,R,O,I){let z=r.attributes,H=R.attributes,D=0,k=O.getAttributes();for(let U in k)if(k[U].location>=0){let W=z[U],tt=H[U];if(tt===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor)),W===void 0||W.attribute!==tt||tt&&W.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function p(F,R,O,I){let z={},H=R.attributes,D=0,k=O.getAttributes();for(let U in k)if(k[U].location>=0){let W=H[U];W===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));let tt={};tt.attribute=W,W&&W.data&&(tt.data=W.data),z[U]=tt,D++}r.attributes=z,r.attributesNum=D,r.index=I}function A(){let F=r.newAttributes;for(let R=0,O=F.length;R<O;R++)F[R]=0}function m(F){g(F,0)}function g(F,R){let O=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;O[F]=1,I[F]===0&&(s.enableVertexAttribArray(F),I[F]=1),z[F]!==R&&(s.vertexAttribDivisor(F,R),z[F]=R)}function _(){let F=r.newAttributes,R=r.enabledAttributes;for(let O=0,I=R.length;O<I;O++)R[O]!==F[O]&&(s.disableVertexAttribArray(O),R[O]=0)}function y(F,R,O,I,z,H,D){D===!0?s.vertexAttribIPointer(F,R,O,z,H):s.vertexAttribPointer(F,R,O,I,z,H)}function v(F,R,O,I){A();let z=I.attributes,H=O.getAttributes(),D=R.defaultAttributeValues;for(let k in H){let U=H[k];if(U.location>=0){let q=z[k];if(q===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){let W=q.normalized,tt=q.itemSize,lt=t.get(q);if(lt===void 0)continue;let K=lt.buffer,ct=lt.type,yt=lt.bytesPerElement,pt=ct===s.INT||ct===s.UNSIGNED_INT||q.gpuType===ss;if(q.isInterleavedBufferAttribute){let ot=q.data,Bt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,te=q.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Rt=0;Rt<U.locationSize;Rt++)g(U.location+Rt,ot.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<U.locationSize;Rt++)m(U.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Rt=0;Rt<U.locationSize;Rt++)y(U.location+Rt,tt/U.locationSize,ct,W,Bt*yt,(te+tt/U.locationSize*Rt)*yt,pt)}else{if(q.isInstancedBufferAttribute){for(let ot=0;ot<U.locationSize;ot++)g(U.location+ot,q.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ot=0;ot<U.locationSize;ot++)m(U.location+ot);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ot=0;ot<U.locationSize;ot++)y(U.location+ot,tt/U.locationSize,ct,W,tt*yt,tt/U.locationSize*ot*yt,pt)}}else if(D!==void 0){let W=D[k];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(U.location,W);break;case 3:s.vertexAttrib3fv(U.location,W);break;case 4:s.vertexAttrib4fv(U.location,W);break;default:s.vertexAttrib1fv(U.location,W)}}}}_()}function S(){N();for(let F in i){let R=i[F];for(let O in R){let I=R[O];for(let z in I){let H=I[z];for(let D in H)u(H[D].object),delete H[D];delete I[z]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let R=i[F.id];for(let O in R){let I=R[O];for(let z in I){let H=I[z];for(let D in H)u(H[D].object),delete H[D];delete I[z]}}delete i[F.id]}function x(F){for(let R in i){let O=i[R];for(let I in O){let z=O[I];if(z[F.id]===void 0)continue;let H=z[F.id];for(let D in H)u(H[D].object),delete H[D];delete z[F.id]}}}function w(F){for(let R in i){let O=i[R],I=F.isInstancedMesh===!0?F.id:0,z=O[I];if(z!==void 0){for(let H in z){let D=z[H];for(let k in D)u(D[k].object),delete D[k];delete z[H]}delete O[I],Object.keys(O).length===0&&delete i[R]}}}function N(){B(),a=!0,r!==n&&(r=n,o(r.object))}function B(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:N,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:A,enableAttribute:m,disableUnusedAttributes:_}}function Ig(s,t,e){let i;function n(c){i=c}function r(c,o){s.drawArrays(i,c,o),e.update(o,i,1)}function a(c,o,u){u!==0&&(s.drawArraysInstanced(i,c,o,u),e.update(o,i,u))}function l(c,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,u);let f=0;for(let d=0;d<u;d++)f+=o[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function bg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Me&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gt&&x!==oi&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",u=c(o);u!==o&&(Wt("WebGLRenderer:",o,"not supported, using",u,"instead."),o=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:M}}function Tg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new $i,l=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,A=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!n||p===null||p.length===0||r&&!m)r?u(null):o();else{let _=r?0:i,y=_*4,v=g.clippingState||null;c.value=v,v=u(p,f,y,d);for(let S=0;S!==y;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){let A=h!==null?h.length:0,m=null;if(A!==0){if(m=c.value,p!==!0||m===null){let g=d+A*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=d;y!==A;++y,v+=4)a.copy(h[y]).applyMatrix4(_,l),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}var va=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new la(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yr(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Fs});r.uniforms.tEquirect.value=e;let a=new fe(n,r),l=e.minFilter;return e.minFilter===ai&&(e.minFilter=Ce),new Sr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Hu=256,Bg=3,Rg=20,df=256,pf=16,Dg=3,Fg=new X,Lg=new Ot,nl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new fe(new yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:l=Fg}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(Lg));let m=new Sr(i,n,u);return m.position.copy(l),m.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=A,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,Ou(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===wr?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Vu(t,!1,!1),i=Math.log2(t)-Bg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Ng());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pf);for(let a=0;a<=i;a++){let l=s.lodToRoughness(a,i);if(a>i-Dg)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(df*Math.pow(l,4)))+.5:0;n.roughness.value=l,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ug());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Vu(s,t,e){return new va(s,{minFilter:ai,generateMipmaps:t,type:ze,colorSpace:bn,depthBuffer:e})}function ya(s,t,e){return new ln({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:yi,blending:Fs,depthTest:!1,depthWrite:!1})}function Pg(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function Ng(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function Ug(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Wu(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Og(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Do||d===Fo)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let A=new va(p.height);return A.fromEquirectangularTexture(s,f),t.set(f,A),f.addEventListener("dispose",o),l(A.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Do||d===Fo,A=d===ns||d===wr;if(p||A){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new nl(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||A&&_&&c(_)?(i===null&&(i=new nl(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function l(f,d){return d===Do?f.mapping=ns:d===Fo&&(f.mapping=wr),f}function c(f){let d=0,p=6;for(let A=0;A<p;A++)f[A]!==void 0&&d++;return d===p}function o(f){let d=f.target;d.removeEventListener("dispose",o);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function kg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ta("WebGLRenderer: "+i+" extension not supported."),n}}}function Qg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete n[p.id],a.unregister(p);let A=r.get(p);A&&(t.remove(A),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(p,A){return n[A.id]!==void 0||(A.addEventListener("dispose",l),n[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function u(p){let A=p.attributes;for(let m in A)t.update(A[m],s.ARRAY_BUFFER)}function h(p){let A=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=A!==null?A.array.length:m.array.length/3-1,y=m.count>=65535?oa:aa,v=new y(Math.ceil(_/3)*6,1),S=v.array;if(A!==null){let x=A.array;g=A.version;for(let w=0,N=0;w<_;w+=3){let B=x[w+0],F=x[w+1],R=x[w+2];S[N++]=B,S[N++]=F,S[N++]=F,S[N++]=R,S[N++]=R,S[N++]=B}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let N=x+0,B=x+1,F=x+2;S[w++]=N,S[w++]=B,S[w++]=B,S[w++]=F,S[w++]=F,S[w++]=N}}v.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function f(p){let A=r.get(p);if(A){let m=p.index;m!==null&&A.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in n){let A=n[p].deref();A!==void 0&&c(A)}}return{get:o,update:u,getWireframeAttribute:f,dispose:d}}function Gg(s,t,e){let i;function n(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,f){s.drawElements(i,f,r,h*a),e.update(f,i,1)}function o(h,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let A=0;for(let m=0;m<d;m++)A+=f[m];e.update(A,i,1)}this.setMode=n,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=u}function zg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hg(s,t,e){let i=new WeakMap,n=new Ut;function r(a,l,c){let o=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==h){let N=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),A===!0&&(y=3);let v=l.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*h),x=new Is(M,v,S,h);x.type=oi,x.needsUpdate=!0;let w=y*4;for(let B=0;B<h;B++){let F=m[B],R=g[B],O=_[B],I=v*S*4*B;for(let z=0;z<F.count;z++){let H=z*w;d===!0&&(n.fromBufferAttribute(F,z),M[I+H+0]=n.x,M[I+H+1]=n.y,M[I+H+2]=n.z,M[I+H+3]=0),p===!0&&(n.fromBufferAttribute(R,z),M[I+H+4]=n.x,M[I+H+5]=n.y,M[I+H+6]=n.z,M[I+H+7]=0),A===!0&&(n.fromBufferAttribute(O,z),M[I+H+8]=n.x,M[I+H+9]=n.y,M[I+H+10]=n.z,M[I+H+11]=O.itemSize===4?n.w:1)}}f={count:h,texture:x,size:new $t(v,S)},i.set(l,f),l.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let A=0;A<o.length;A++)d+=o[A];let p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",o)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vg(s,t,e,i,n){let r=new WeakMap;function a(o){let u=n.render.frame,h=o.geometry,f=t.get(o,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==u&&(e.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,s.ARRAY_BUFFER),r.set(o,u))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function l(){r=new WeakMap}function c(o){let u=o.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var Wg={[dc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function qg(s,t,e,i,n,r){let a=new Ge(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,u=new Ve;u.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Te([0,2,0,0,2,0],2));let h=new cn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(u,h),d=new Er(-1,1,1,-1,0,1),p=null,A=null,m=!1,g,_=null,y=[],v=!1;this.setSize=function(S,M){a.setSize(S,M),l!==null&&l.setSize(S,M),c!==null&&c.setSize(S,M);for(let x=0;x<y.length;x++){let w=y[x];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let M=a.width,x=a.height;y.length>0&&l===null&&(l=new Ge(M,x,{type:ze,depthBuffer:!1,stencilBuffer:!1}),c=new Ge(M,x,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&o===null&&(o=new Vi(M,x),r===!0&&(o.format=Dn,o.type=Ns)),a.dispose(),a.depthTexture=w?o:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<y.length;N++){let B=y[N];B.setSize&&B.setSize(M,x),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(o)}},this.begin=function(S,M){if(m||S.toneMapping===hn&&y.length===0)return!1;if(_=M,M!==null){let x=M.width,w=M.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=hn,!0},this.hasRenderPass=function(){return v},this.end=function(S,M){S.toneMapping=g,m=!0;let x=a,w=l;for(let N=0;N<y.length;N++){let B=y[N];B.enabled!==!1&&(B.render(S,w,x,M),B.needsSwap!==!1&&(x=w,w=w===l?c:l))}if(p!==S.outputColorSpace||A!==S.toneMapping){p=S.outputColorSpace,A=S.toneMapping,h.defines={},oe.getTransfer(p)===ye&&(h.defines.SRGB_TRANSFER="");let N=Wg[A];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Af=new ri,mf=new Vi(1,1),gf=new ca(1),_f=new Is,xf=new _r,vf=new la,Ku=[],Xu=[],Yu=new Float32Array(16),Ju=new Float32Array(9),Zu=new Float32Array(4);function kr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ku[n];if(r===void 0&&(r=new Float32Array(n),Ku[n]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function rl(s,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function Zg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,i))return;Zu.set(i),s.uniformMatrix2fv(this.addr,!1,Zu),Je(e,i)}}function $g(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,i))return;Ju.set(i),s.uniformMatrix3fv(this.addr,!1,Ju),Je(e,i)}}function jg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,i))return;Yu.set(i),s.uniformMatrix4fv(this.addr,!1,Yu),Je(e,i)}}function t0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function e0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function i0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function n0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function s0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function r0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function a0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function al(s){return s.version===0&&(s.compareFunction=wc,s.needsUpdate=!0),s}function l0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=al(mf):r=Af,e.setTexture2D(t||r,n)}function c0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xf,n)}function h0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=al(gf):r=vf,e.setTextureCube(t||r,n)}function u0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_f,n)}function f0(s){switch(s){case 5126:return Kg;case 35664:return Xg;case 35665:return Yg;case 35666:return Jg;case 35674:return Zg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return i0;case 35669:case 35673:return n0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}function d0(s,t){s.uniform1fv(this.addr,t)}function p0(s,t){let e=kr(t,this.size,2);s.uniform2fv(this.addr,e)}function A0(s,t){let e=kr(t,this.size,3);s.uniform3fv(this.addr,e)}function m0(s,t){let e=kr(t,this.size,4);s.uniform4fv(this.addr,e)}function g0(s,t){let e=kr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _0(s,t){let e=kr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function x0(s,t){let e=kr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function v0(s,t){s.uniform1iv(this.addr,t)}function y0(s,t){s.uniform2iv(this.addr,t)}function E0(s,t){s.uniform3iv(this.addr,t)}function S0(s,t){s.uniform4iv(this.addr,t)}function C0(s,t){s.uniform1uiv(this.addr,t)}function M0(s,t){s.uniform2uiv(this.addr,t)}function w0(s,t){s.uniform3uiv(this.addr,t)}function I0(s,t){s.uniform4uiv(this.addr,t)}function b0(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=al(mf):a=Af;for(let l=0;l!==n;++l)e.setTexture2D(t[l]||a,r[l])}function T0(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||xf,r[a])}function B0(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=al(gf):a=vf;for(let l=0;l!==n;++l)e.setTextureCube(t[l]||a,r[l])}function R0(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||_f,r[a])}function D0(s){switch(s){case 5126:return d0;case 35664:return p0;case 35665:return A0;case 35666:return m0;case 35674:return g0;case 35675:return _0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return E0;case 35669:case 35673:return S0;case 5125:return C0;case 36294:return M0;case 36295:return w0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return R0}}var Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=f0(e.type)}},Gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D0(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let l=n[r];l.setValue(t,e[l.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function $u(s,t){s.seq.push(t),s.map[t.id]=t}function F0(s,t,e){let i=s.name,n=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===n){$u(e,o===void 0?new Qc(l,s,t):new Gc(l,s,t));break}else{let h=e.map[l];h===void 0&&(h=new zc(l),$u(e,h)),e=h}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);F0(l,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ju(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var L0=37297,P0=0;function N0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var tf=new Zt;function U0(s){oe._getMatrix(tf,oe.workingColorSpace,s);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ef(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N0(s.getShaderSource(t),l)}else return r}function O0(s,t){let e=U0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k0={[dc]:"Linear",[pc]:"Reinhard",[Ac]:"Cineon",[mc]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function Q0(s,t){let e=k0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new X;function G0(){oe.getLuminanceCoefficients(il);let s=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function H0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function xa(s){return s!==""}function nf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(s){return s.replace(W0,q0)}function q0(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(s){return s.replace(K0,X0)}function X0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function af(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Y0={[da]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function J0(s){return Y0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z0={[wr]:"ENVMAP_MODE_REFRACTION"};function $0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j0={[fc]:"ENVMAP_BLENDING_MULTIPLY",[Su]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function t_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":j0[s.combine]||"ENVMAP_BLENDING_NONE"}function e_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=J0(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$0(e),h=t_(e),f=z0(e),d=H0(r),p=n.createProgram(),A,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xa).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(A=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?se.tonemapping_pars_fragment:"",e.toneMapping!==hn?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,O0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=Hc(a),a=nf(a,e),a=sf(a,e),l=Hc(l),l=nf(l,e),l=sf(l,e),a=rf(a),l=rf(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,A=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",e.glslVersion===Nn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+A+a,y=g+m+l,v=ju(n,n.VERTEX_SHADER,_),S=ju(n,n.FRAGMENT_SHADER,y);n.attachShader(p,v),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(B){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(p)||"",R=n.getShaderInfoLog(v)||"",O=n.getShaderInfoLog(S)||"",I=F.trim(),z=R.trim(),H=O.trim(),D=!0,k=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,S);else{let U=ef(n,v,"vertex"),q=ef(n,S,"fragment");Jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+I+`
`+U+`
`+q)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(z===""||H==="")&&(k=!1);k&&(B.diagnostics={runnable:D,programLog:I,vertexShader:{log:z,prefix:A},fragmentShader:{log:H,prefix:m}})}n.deleteShader(v),n.deleteShader(S),x=new Or(n,p),w=V0(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=n.getProgramParameter(p,L0)),N},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var i_=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function n_(s){return s===bi||s===Gs||s===zs}function s_(s,t,e,i,n,r){let a=new sa,l=new Vc,c=new Set,o=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,N,B,F,R){let O=B.fog,I=F.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||z,H),k=f[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=q!==void 0?q.length:0,tt=0;I.morphAttributes.position!==void 0&&(tt=1),I.morphAttributes.normal!==void 0&&(tt=2),I.morphAttributes.color!==void 0&&(tt=3);let lt,K,ct,yt;if(k){let Ct=fn[k];lt=Ct.vertexShader,K=Ct.fragmentShader}else{lt=x.vertexShader,K=x.fragmentShader;let Ct=l.getVertexShaderStage(x),xe=l.getFragmentShaderStage(x);l.update(x,Ct,xe),ct=Ct.id,yt=xe.id}let pt=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,Rt=!!x.map,kt=!!x.matcap,Vt=!!D,Kt=Vt&&D.isPMREMTexture===!0,Mt=!!x.aoMap,qt=!!x.lightMap,re=!!x.bumpMap&&x.wireframe===!1,ee=!!x.normalMap,we=!!x.displacementMap,le=!!x.emissiveMap,Re=!!x.metalnessMap,_e=!!x.roughnessMap,Le=x.anisotropy>0,V=x.clearcoat>0,Ze=x.diffuseRoughness>0,Ee=x.dispersion>0,Se=x.retroreflectivity>0,vt=x.iridescence>0,Pe=x.sheen>0,Qt=x.transmission>0,Ht=Le&&!!x.anisotropyMap,b=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ht=Ze&&!!x.diffuseRoughnessMap,st=vt&&!!x.iridescenceMap,ft=vt&&!!x.iridescenceThicknessMap,At=Pe&&!!x.sheenColorMap,et=Pe&&!!x.sheenRoughnessMap,nt=!!x.specularMap,gt=!!x.specularColorMap,L=!!x.specularIntensityMap,it=Qt&&!!x.transmissionMap,j=Qt&&!!x.thicknessMap,_t=!!x.gradientMap,dt=!!x.alphaMap,xt=x.alphaTest>0,Pt=!!x.alphaHash,ie=!!x.extensions,ut=hn;x.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Tt=Kt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Yt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:K,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:kt,envMap:Vt,envMapMode:Vt&&D.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Tt.length-1:null,envMapSize:Kt?Tt[0].width:null,aoMap:Mt,lightMap:qt,bumpMap:re,normalMap:ee,displacementMap:we,emissiveMap:le,normalMapObjectSpace:ee&&x.normalMapType===wu,normalMapTangentSpace:ee&&x.normalMapType===Cc,packedNormalMap:ee&&x.normalMapType===Cc&&n_(x.normalMap.format),metalnessMap:Re,roughnessMap:_e,anisotropy:Le,anisotropyMap:Ht,clearcoat:V,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Ze,diffuseRoughnessMap:ht,dispersion:Ee,retroreflection:Se,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:Pe,sheenColorMap:At,sheenRoughnessMap:et,specularMap:nt,specularColorMap:gt,specularIntensityMap:L,transmission:Qt,transmissionMap:it,thicknessMap:j,gradientMap:_t,opaque:x.transparent===!1&&x.blending===es&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:xt,alphaHash:Pt,combine:x.combine,mapUv:Rt&&d(x.map.channel),aoMapUv:Mt&&d(x.aoMap.channel),lightMapUv:qt&&d(x.lightMap.channel),bumpMapUv:re&&d(x.bumpMap.channel),normalMapUv:ee&&d(x.normalMap.channel),displacementMapUv:we&&d(x.displacementMap.channel),emissiveMapUv:le&&d(x.emissiveMap.channel),metalnessMapUv:Re&&d(x.metalnessMap.channel),roughnessMapUv:_e&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:b&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:gt&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:it&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:dt&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ee||Le),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Rt||dt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===de,flipSided:x.side===yi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function A(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],N;if(w){let B=fn[w];N=Qu.clone(B.uniforms)}else N=x.uniforms;return N}function y(x,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new e_(s,w,x,n),o.push(N),u.set(w,N)),N}function v(x){if(--x.usedTimes===0){let w=o.indexOf(x);o[w]=o[o.length-1],o.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){l.remove(x)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:A,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:o,dispose:M}}function r_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function n(a,l,c){s.get(a)[l]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function a_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function of(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,A,m,g){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:A,renderOrder:f.renderOrder,z:m,group:g},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=A,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,d,p,A,m,g,_){_.reversedDepth===!0&&(m=-m);let y=l(f,d,p,A,m,g);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):e.push(y)}function o(f,d,p,A,m,g){let _=l(f,d,p,A,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||a_),i.length>1&&i.sort(d||of),n.length>1&&n.sort(d||of)}function h(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:o,finish:h,sort:u}}function o_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new lf,s.set(i,[a])):n>=r.length?(a=new lf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function l_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Ot};break;case"SpotLight":e={position:new X,direction:new X,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function c_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var h_=0;function u_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function f_(s){let t=new l_,e=c_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new X);let n=new X,r=new me,a=new me;function l(o){let u=0,h=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,p=0,A=0,m=0,g=0,_=0,y=0,v=0,S=0,M=0,x=0,w=0,N=0,B=0;o.sort(u_);for(let R=0,O=o.length;R<O;R++){let I=o[R],z=I.color,H=I.intensity,D=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bi?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=z.r*H,h+=z.g*H,f+=z.b*H;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],H);B++}else if(I.isSunLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,W=e.get(I);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=k;let tt=q.getViewportCount();for(let lt=0;lt<tt;lt++)i.sunShadowMatrix[A+lt]=q.getMatrix(lt),i.sunShadowCascade[A+lt]=q._cascadeData[lt];A+=tt,p++}i.sun[d]=U,d++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,W=e.get(I);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=U,m++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(z).multiplyScalar(H),U.distance=D,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[_]=U;let q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[_]=q.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=k,x++}_++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(z).multiplyScalar(H),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=U,y++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let q=I.shadow,W=e.get(I);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=U,g++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(H),U.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[v]=U,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let F=i.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==y||F.hemiLength!==v||F.numSunShadows!==p||F.numDirectionalShadows!==S||F.numPointShadows!==M||F.numSpotShadows!==x||F.numSpotMaps!==w||F.numLightProbes!==B)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=B,F.sunLength=d,F.directionalLength=m,F.pointLength=g,F.spotLength=_,F.rectAreaLength=y,F.hemiLength=v,F.numSunShadows=p,F.numDirectionalShadows=S,F.numPointShadows=M,F.numSpotShadows=x,F.numSpotMaps=w,F.numLightProbes=B,i.version=h_++)}function c(o,u){let h=0,f=0,d=0,p=0,A=0,m=0,g=u.matrixWorldInverse;for(let _=0,y=o.length;_<y;_++){let v=o[_];if(v.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),f++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let S=i.rectArea[A];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),A++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:i}}function cf(s){let t=new f_(s),e=[],i=[],n=[];function r(h){u.camera=h,e.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):e.push(h)}function l(h){i.push(h)}function c(){t.setup(e),n.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function o(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function d_(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),l;return a===void 0?(l=new cf(s),t.set(n,[l])):r>=a.length?(l=new cf(s),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,m_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],g_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],hf=new me,_a=new X,kc=new X;function __(s,t,e){let i=new Tn,n=new $t,r=new $t,a=new Ut,l=new go,c=new _o,o={},u=e.maxTextureSize,h={[Pi]:yi,[yi]:Pi,[de]:de},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:p_,fragmentShader:A_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new fe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===lu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let N=s.getRenderTarget(),B=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Fs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=M.length;I<z;I++){let H=M[I],D=H.shadow;if(D===void 0){Wt("WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;n.copy(D.mapSize);let k=D.getFrameExtents();n.multiply(k),r.copy(D.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/k.x),n.x=r.x*k.x,D.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/k.y),n.y=r.y*k.y,D.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||O===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Cr){if(H.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ge(n.x,n.y,{format:bi,type:ze,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),D.map.texture.name=H.name+".shadowMap",D.map.depthTexture=new Vi(n.x,n.y,oi),D.map.depthTexture.name=H.name+".shadowMapDepth",D.map.depthTexture.format=In,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ne,D.map.depthTexture.magFilter=Ne}else H.isPointLight?(D.map=new va(n.x),D.map.depthTexture=new ca(n.x,Ii)):(D.map=new Ge(n.x,n.y),D.map.depthTexture=new Vi(n.x,n.y,Ii)),D.map.depthTexture.name=H.name+".shadowMap",D.map.depthTexture.format=In,this.type===da?(D.map.depthTexture.compareFunction=U?Mc:ma,D.map.depthTexture.minFilter=Ce,D.map.depthTexture.magFilter=Ce):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ne,D.map.depthTexture.magFilter=Ne);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==n.x||D.map.height!==n.y)&&D.map.setSize(n.x,n.y);let q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();H.isPointLight!==!0&&D.updateMatrices(H,w);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let tt=0;tt<q;tt++){let lt=D.getCamera(tt);if(H.isPointLight){let K=D.camera,ct=D.matrix,yt=H.distance||K.far;yt!==K.far&&(K.far=yt,K.updateProjectionMatrix()),_a.setFromMatrixPosition(H.matrixWorld),K.position.copy(_a),kc.copy(K.position),kc.add(m_[tt]),K.up.copy(g_[tt]),K.lookAt(kc),K.updateMatrixWorld(),ct.makeTranslation(-_a.x,-_a.y,-_a.z),hf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D._frustum.setFromProjectionMatrix(hf,K.coordinateSystem,K.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,tt),s.clear();else{tt===0&&(s.setRenderTarget(D.map),s.clear());let K=D.getViewport(tt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}i=D.getFrustum(tt),v(x,w,lt,H,W,this.type)}D.isPointLightShadow!==!0&&this.type===Cr&&_(D,w),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,B,F)};function _(M,x){let w=t.update(A);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ge(n.x,n.y,{format:bi,type:ze}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,w,f,A,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,w,d,A,null)}function y(M,x,w,N){let B=null,F=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)B=F;else if(B=w.isPointLight===!0?c:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=B.uuid,O=x.uuid,I=o[R];I===void 0&&(I={},o[R]=I);let z=I[O];z===void 0&&(z=B.clone(),I[O]=z,x.addEventListener("dispose",S)),B=z}if(B.visible=x.visible,B.wireframe=x.wireframe,N===Cr?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:h[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let R=s.properties.get(B);R.light=w}return B}function v(M,x,w,N,B,F){if(M.visible===!1)return;if(M.layers.test(B)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Cr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let I=t.update(M),z=M.material;if(Array.isArray(z)){let H=I.groups;for(let D=0,k=H.length;D<k;D++){let U=H[D],q=z[U.materialIndex];if(q&&q.visible){let W=y(M,q,N,F);M.onBeforeShadow(s,M,x,w,I,W,U),s.renderBufferDirect(w,null,I,W,M,U),M.onAfterShadow(s,M,x,w,I,W,U)}}}else if(z.visible){let H=y(M,z,N,F);M.onBeforeShadow(s,M,x,w,I,H,null),s.renderBufferDirect(w,null,I,H,M,null),M.onAfterShadow(s,M,x,w,I,H,null)}}let O=M.children;for(let I=0,z=O.length;I<z;I++)v(O[I],x,w,N,B,F)}function S(M){M.target.removeEventListener("dispose",S);for(let w in o){let N=o[w],B=M.target.uuid;B in N&&(N[B].dispose(),delete N[B])}}}function x_(s,t){function e(){let L=!1,it=new Ut,j=null,_t=new Ut(0,0,0,0);return{setMask:function(dt){j!==dt&&!L&&(s.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){L=dt},setClear:function(dt,xt,Pt,ie,ut){ut===!0&&(dt*=ie,xt*=ie,Pt*=ie),it.set(dt,xt,Pt,ie),_t.equals(it)===!1&&(s.clearColor(dt,xt,Pt,ie),_t.copy(it))},reset:function(){L=!1,j=null,_t.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,j=null,_t=null,dt=null;return{setReversed:function(xt){if(it!==xt){let Pt=t.get("EXT_clip_control");xt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),it=xt;let ie=dt;dt=null,this.setClear(ie)}},getReversed:function(){return it},setTest:function(xt){xt?ot(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(xt){j!==xt&&!L&&(s.depthMask(xt),j=xt)},setFunc:function(xt){if(it&&(xt=Uu[xt]),_t!==xt){switch(xt){case io:s.depthFunc(s.NEVER);break;case no:s.depthFunc(s.ALWAYS);break;case so:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case ro:s.depthFunc(s.EQUAL);break;case ao:s.depthFunc(s.GEQUAL);break;case pr:s.depthFunc(s.GREATER);break;case oo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=xt}},setLocked:function(xt){L=xt},setClear:function(xt){dt!==xt&&(dt=xt,it&&(xt=1-xt),s.clearDepth(xt))},reset:function(){L=!1,j=null,_t=null,dt=null,it=!1}}}function n(){let L=!1,it=null,j=null,_t=null,dt=null,xt=null,Pt=null,ie=null,ut=null;return{setTest:function(Tt){L||(Tt?ot(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Tt){it!==Tt&&!L&&(s.stencilMask(Tt),it=Tt)},setFunc:function(Tt,Yt,Ct){(j!==Tt||_t!==Yt||dt!==Ct)&&(s.stencilFunc(Tt,Yt,Ct),j=Tt,_t=Yt,dt=Ct)},setOp:function(Tt,Yt,Ct){(xt!==Tt||Pt!==Yt||ie!==Ct)&&(s.stencilOp(Tt,Yt,Ct),xt=Tt,Pt=Yt,ie=Ct)},setLocked:function(Tt){L=Tt},setClear:function(Tt){ut!==Tt&&(s.clearStencil(Tt),ut=Tt)},reset:function(){L=!1,it=null,j=null,_t=null,dt=null,xt=null,Pt=null,ie=null,ut=null}}}let r=new e,a=new i,l=new n,c={},o=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],A=null,m=!1,g=null,_=null,y=null,v=null,S=null,M=null,x=null,w=new Ot(0,0,0),N=0,B=!1,F=null,R=null,O=null,I=null,z=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=k>=2);let q=null,W={},tt=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),K=new Ut().fromArray(tt),ct=new Ut().fromArray(lt);function yt(L,it,j,_t){let dt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(L,xt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<j;Pt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(it+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return xt}let pt={};pt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ot(s.DEPTH_TEST),a.setFunc(dr),re(!1),ee(lc),ot(s.CULL_FACE),Mt(Fs);function ot(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Bt(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function te(L,it){return f[L]!==it?(s.bindFramebuffer(L,it),f[L]=it,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=it),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Rt(L,it){let j=p,_t=!1;if(L){j=d.get(it),j===void 0&&(j=[],d.set(it,j));let dt=L.textures;if(j.length!==dt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Pt=dt.length;xt<Pt;xt++)j[xt]=s.COLOR_ATTACHMENT0+xt;j.length=dt.length,_t=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,_t=!0);_t&&s.drawBuffers(j)}function kt(L){return A!==L?(s.useProgram(L),A=L,!0):!1}let Vt={[Bn]:s.FUNC_ADD,[cu]:s.FUNC_SUBTRACT,[hu]:s.FUNC_REVERSE_SUBTRACT};Vt[Bo]=s.MIN,Vt[Ro]=s.MAX;let Kt={[uu]:s.ZERO,[is]:s.ONE,[fu]:s.SRC_COLOR,[uc]:s.SRC_ALPHA,[_u]:s.SRC_ALPHA_SATURATE,[mu]:s.DST_COLOR,[pu]:s.DST_ALPHA,[du]:s.ONE_MINUS_SRC_COLOR,[Mr]:s.ONE_MINUS_SRC_ALPHA,[gu]:s.ONE_MINUS_DST_COLOR,[Au]:s.ONE_MINUS_DST_ALPHA,[xu]:s.CONSTANT_COLOR,[vu]:s.ONE_MINUS_CONSTANT_COLOR,[yu]:s.CONSTANT_ALPHA,[Eu]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(L,it,j,_t,dt,xt,Pt,ie,ut,Tt){if(L===Fs){m===!0&&(Bt(s.BLEND),m=!1);return}if(m===!1&&(ot(s.BLEND),m=!0),L!==Ps){if(L!==g||Tt!==B){if((_!==Bn||S!==Bn)&&(s.blendEquation(s.FUNC_ADD),_=Bn,S=Bn),Tt)switch(L){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ls:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}y=null,v=null,M=null,x=null,w.set(0,0,0),N=0,g=L,B=Tt}return}dt=dt||it,xt=xt||j,Pt=Pt||_t,(it!==_||dt!==S)&&(s.blendEquationSeparate(Vt[it],Vt[dt]),_=it,S=dt),(j!==y||_t!==v||xt!==M||Pt!==x)&&(s.blendFuncSeparate(Kt[j],Kt[_t],Kt[xt],Kt[Pt]),y=j,v=_t,M=xt,x=Pt),(ie.equals(w)===!1||ut!==N)&&(s.blendColor(ie.r,ie.g,ie.b,ut),w.copy(ie),N=ut),g=L,B=!1}function qt(L,it){L.side===de?Bt(s.CULL_FACE):ot(s.CULL_FACE);let j=L.side===yi;it&&(j=!j),re(j),L.blending===es&&L.transparent===!1?Mt(Fs):Mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let _t=L.stencilWrite;l.setTest(_t),_t&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(L){F!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),F=L)}function ee(L){L!==au?(ot(s.CULL_FACE),L!==R&&(L===lc?s.cullFace(s.BACK):L===ou?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),R=L}function we(L){L!==O&&(D&&s.lineWidth(L),O=L)}function le(L,it,j){L?(ot(s.POLYGON_OFFSET_FILL),(I!==it||z!==j)&&(I=it,z=j,a.getReversed()&&(it=-it,j=-j),s.polygonOffset(it,j))):Bt(s.POLYGON_OFFSET_FILL)}function Re(L){L?ot(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function _e(L){L===void 0&&(L=s.TEXTURE0+H-1),q!==L&&(s.activeTexture(L),q=L)}function Le(L,it,j){j===void 0&&(q===null?j=s.TEXTURE0+H-1:j=q);let _t=W[j];_t===void 0&&(_t={type:void 0,texture:void 0},W[j]=_t),(_t.type!==L||_t.texture!==it)&&(q!==j&&(s.activeTexture(j),q=j),s.bindTexture(L,it||pt[L]),_t.type=L,_t.texture=it)}function V(){let L=W[q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Se(){try{s.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function vt(){try{s.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Pe(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Qt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ht(){try{s.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function b(){try{s.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function E(){try{s.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Y(){try{s.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ht(L){return h[L]!==void 0?h[L]:s.getParameter(L)}function st(L,it){h[L]!==it&&(s.pixelStorei(L,it),h[L]=it)}function ft(L){K.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function At(L){ct.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ct.copy(L))}function et(L,it){let j=o.get(it);j===void 0&&(j=new WeakMap,o.set(it,j));let _t=j.get(L);_t===void 0&&(_t=s.getUniformBlockIndex(it,L.name),s.uniformBlockBinding(it,_t,_t),j.set(L,_t))}function nt(L,it,j){let dt=o.get(it).get(L);c[dt]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,j),c[dt]=j)}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,W={},f={},c={},d=new WeakMap,p=[],A=null,m=!1,g=null,_=null,y=null,v=null,S=null,M=null,x=null,w=new Ot(0,0,0),N=0,B=!1,F=null,R=null,O=null,I=null,z=null,K.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ot,disable:Bt,bindFramebuffer:te,drawBuffers:Rt,useProgram:kt,setBlending:Mt,setMaterial:qt,setFlipSided:re,setCullFace:ee,setLineWidth:we,setPolygonOffset:le,setScissorTest:Re,activeTexture:_e,bindTexture:Le,unbindTexture:V,compressedTexImage2D:Ze,compressedTexImage3D:Ee,texImage2D:E,texImage3D:Y,pixelStorei:st,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Ht,texStorage3D:b,texSubImage2D:Se,texSubImage3D:vt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Qt,scissor:ft,viewport:At,reset:gt}}function v_(s,t,e,i,n,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new $t,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,A=new FinalizationRegistry(b=>p.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,E){return m?new OffscreenCanvas(b,E):na("canvas")}function _(b,E,Y){let ht=1,st=Ht(b);if((st.width>Y||st.height>Y)&&(ht=Y/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ft=Math.floor(ht*st.width),At=Math.floor(ht*st.height);f===void 0&&(f=g(ft,At));let et=E?g(ft,At):f;return et.width=ft,et.height=At,et.getContext("2d").drawImage(b,0,0,ft,At),Wt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ft+"x"+At+")."),et}else return"data"in b&&Wt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),b;return b}function y(b){return b.generateMipmaps}function v(b){s.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(b,E,Y,ht,st,ft=!1){if(b!==null){if(s[b]!==void 0)return s[b];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let At;ht&&(At=t.get("EXT_texture_norm16"),At||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===s.RED&&(Y===s.FLOAT&&(et=s.R32F),Y===s.HALF_FLOAT&&(et=s.R16F),Y===s.UNSIGNED_BYTE&&(et=s.R8),Y===s.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),Y===s.SHORT&&At&&(et=At.R16_SNORM_EXT)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.R8UI),Y===s.UNSIGNED_SHORT&&(et=s.R16UI),Y===s.UNSIGNED_INT&&(et=s.R32UI),Y===s.BYTE&&(et=s.R8I),Y===s.SHORT&&(et=s.R16I),Y===s.INT&&(et=s.R32I)),E===s.RG&&(Y===s.FLOAT&&(et=s.RG32F),Y===s.HALF_FLOAT&&(et=s.RG16F),Y===s.UNSIGNED_BYTE&&(et=s.RG8),Y===s.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),Y===s.SHORT&&At&&(et=At.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RG8UI),Y===s.UNSIGNED_SHORT&&(et=s.RG16UI),Y===s.UNSIGNED_INT&&(et=s.RG32UI),Y===s.BYTE&&(et=s.RG8I),Y===s.SHORT&&(et=s.RG16I),Y===s.INT&&(et=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGB16UI),Y===s.UNSIGNED_INT&&(et=s.RGB32UI),Y===s.BYTE&&(et=s.RGB8I),Y===s.SHORT&&(et=s.RGB16I),Y===s.INT&&(et=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),Y===s.UNSIGNED_INT&&(et=s.RGBA32UI),Y===s.BYTE&&(et=s.RGBA8I),Y===s.SHORT&&(et=s.RGBA16I),Y===s.INT&&(et=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),Y===s.SHORT&&At&&(et=At.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),E===s.RGBA){let nt=ft?Ar:oe.getTransfer(st);Y===s.FLOAT&&(et=s.RGBA32F),Y===s.HALF_FLOAT&&(et=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(et=nt===ye?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),Y===s.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(b,E){let Y;return b?E===null||E===Ii||E===Ns?Y=s.DEPTH24_STENCIL8:E===oi?Y=s.DEPTH32F_STENCIL8:E===Rn&&(Y=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===Ns?Y=s.DEPTH_COMPONENT24:E===oi?Y=s.DEPTH_COMPONENT32F:E===Rn&&(Y=s.DEPTH_COMPONENT16),Y}function w(b,E){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ne&&b.minFilter!==Ce?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function N(b){let E=new WeakRef(b);i.get(b).__ref=E,p.add(E),A.register(b,E,E)}function B(b){let E=i.get(b).__ref;E!==void 0&&(p.delete(E),A.unregister(E))}function F(b){O(b.target)}function R(b){I(b.target)}function O(b){b.removeEventListener("dispose",F),B(b),H(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function I(b){b.removeEventListener("dispose",R),B(b),k(b)}function z(){for(let b of p){let E=b.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}p.clear(),h.clear()}function H(b){let E=i.get(b);if(E.__webglInit===void 0)return;let Y=b.source,ht=d.get(Y);if(ht){let st=ht[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&D(b),Object.keys(ht).length===0&&d.delete(Y)}i.remove(b)}function D(b){let E=i.get(b);s.deleteTexture(E.__webglTexture);let Y=b.source,ht=d.get(Y);delete ht[E.__cacheKey],a.memory.textures--}function k(b){let E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=b.depthTexture;if(Y&&Y.renderTarget===b&&O(Y),b.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let ft=0;ft<E.__webglFramebuffer[st].length;ft++)s.deleteFramebuffer(E.__webglFramebuffer[st][ft]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ht=b.textures;for(let st=0,ft=ht.length;st<ft;st++){let At=i.get(ht[st]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(ht[st])}i.remove(b)}let U=0;function q(){U=0}function W(){return U}function tt(b){U=b}function lt(){let b=U;return b>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+n.maxTextures),U+=1,b}function K(b){let E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function ct(b,E){let Y=i.get(b);if(b.isVideoTexture&&Pe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&Y.__version!==b.version){let ht=b.image;if(ht===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(Y,b,E);return}}else b.isExternalTexture&&(Y.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function yt(b,E){let Y=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Y.__version!==b.version){qt(Y,b,E);return}else b.isExternalTexture&&(Y.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function pt(b,E){let Y=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Y.__version!==b.version){qt(Y,b,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function ot(b,E){let Y=i.get(b);if(b.version>0&&Y.__version!==b.version){re(Y,b,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}let Bt={[wn]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[lo]:s.MIRRORED_REPEAT},te={[Ne]:s.NEAREST,[Lo]:s.NEAREST_MIPMAP_NEAREST,[pa]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[Po]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},Rt={[bu]:s.NEVER,[wc]:s.ALWAYS,[Tu]:s.LESS,[ma]:s.LEQUAL,[Bu]:s.EQUAL,[Mc]:s.GEQUAL,[Ru]:s.GREATER,[Du]:s.NOTEQUAL};function kt(b,E){if(E.type===oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ce||E.magFilter===Po||E.magFilter===pa||E.magFilter===ai||E.minFilter===Ce||E.minFilter===Po||E.minFilter===pa||E.minFilter===ai)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,Bt[E.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,Bt[E.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,Bt[E.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,te[E.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ne||E.minFilter!==pa&&E.minFilter!==ai||E.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Vt(b,E){let Y=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",F),N(E));let ht=E.source,st=d.get(ht);st===void 0&&(st={},d.set(ht,st));let ft=K(E);if(ft!==b.__cacheKey){st[ft]===void 0&&(st[ft]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[ft].usedTimes++;let At=st[b.__cacheKey];At!==void 0&&(st[b.__cacheKey].usedTimes--,At.usedTimes===0&&D(E)),b.__cacheKey=ft,b.__webglTexture=st[ft].texture}return Y}function Kt(b,E,Y){return Math.floor(Math.floor(b/Y)/E)}function Mt(b,E,Y,ht){let ft=b.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,ht,E.data);else{ft.sort((L,it)=>L.start-it.start);let At=0;for(let L=1;L<ft.length;L++){let it=ft[At],j=ft[L],_t=it.start+it.count,dt=Kt(j.start,E.width,4),xt=Kt(it.start,E.width,4);j.start<=_t+1&&dt===xt&&Kt(j.start+j.count-1,E.width,4)===dt?it.count=Math.max(it.count,j.start+j.count-it.start):(++At,ft[At]=j)}ft.length=At+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let L=0,it=ft.length;L<it;L++){let j=ft[L],_t=Math.floor(j.start/4),dt=Math.ceil(j.count/4),xt=_t%E.width,Pt=Math.floor(_t/E.width),ie=dt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,xt,Pt,ie,ut,Y,ht,E.data)}b.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function qt(b,E,Y){let ht=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=s.TEXTURE_3D);let st=Vt(b,E),ft=E.source;e.bindTexture(ht,b.__webglTexture,s.TEXTURE0+Y);let At=i.get(ft);if(ft.version!==At.__version||st===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=oe.getPrimaries(oe.workingColorSpace),Tt=E.colorSpace===qi?null:oe.getPrimaries(E.colorSpace),Yt=E.colorSpace===qi||ut===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=_(E.image,!1,n.maxTextureSize);nt=Qt(E,nt);let gt=r.convert(E.format,E.colorSpace),L=r.convert(E.type),it=M(E.internalFormat,gt,L,E.normalized,E.colorSpace,E.isVideoTexture);kt(ht,E);let j,_t=E.mipmaps,dt=E.isVideoTexture!==!0,xt=At.__version===void 0||st===!0,Pt=ft.dataReady,ie=w(E,nt);if(E.isDepthTexture)it=x(E.format===Dn,E.type),xt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,L,null));else if(E.isDataTexture)if(_t.length>0){dt&&xt&&e.texStorage2D(s.TEXTURE_2D,ie,it,_t[0].width,_t[0].height);for(let ut=0,Tt=_t.length;ut<Tt;ut++)j=_t[ut],dt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,gt,L,j.data):e.texImage2D(s.TEXTURE_2D,ut,it,j.width,j.height,0,gt,L,j.data);E.generateMipmaps=!1}else dt?(xt&&e.texStorage2D(s.TEXTURE_2D,ie,it,nt.width,nt.height),Pt&&Mt(E,nt,gt,L)):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,L,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,it,_t[0].width,_t[0].height,nt.depth);for(let ut=0,Tt=_t.length;ut<Tt;ut++)if(j=_t[ut],E.format!==Me)if(gt!==null)if(dt){if(Pt)if(E.layerUpdates.size>0){let Yt=Dc(j.width,j.height,E.format,E.type);for(let Ct of E.layerUpdates){let xe=j.data.subarray(Ct*Yt/j.data.BYTES_PER_ELEMENT,(Ct+1)*Yt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Ct,j.width,j.height,1,gt,xe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,gt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,it,j.width,j.height,nt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,gt,L,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,it,j.width,j.height,nt.depth,0,gt,L,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&xt&&e.texStorage2D(s.TEXTURE_2D,ie,it,_t[0].width,_t[0].height);for(let ut=0,Tt=_t.length;ut<Tt;ut++)j=_t[ut],E.format!==Me?gt!==null?dt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,gt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,it,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,gt,L,j.data):e.texImage2D(s.TEXTURE_2D,ut,it,j.width,j.height,0,gt,L,j.data)}else if(E.isDataArrayTexture)if(dt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,it,nt.width,nt.height,nt.depth),Pt)if(E.layerUpdates.size>0){let ut=Dc(nt.width,nt.height,E.format,E.type);for(let Tt of E.layerUpdates){let Yt=nt.data.subarray(Tt*ut/nt.data.BYTES_PER_ELEMENT,(Tt+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Tt,nt.width,nt.height,1,gt,L,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,L,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,gt,L,nt.data);else if(E.isData3DTexture)dt?(xt&&e.texStorage3D(s.TEXTURE_3D,ie,it,nt.width,nt.height,nt.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,L,nt.data)):e.texImage3D(s.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,gt,L,nt.data);else if(E.isFramebufferTexture){if(xt)if(dt)e.texStorage2D(s.TEXTURE_2D,ie,it,nt.width,nt.height);else{let ut=nt.width,Tt=nt.height;for(let Yt=0;Yt<ie;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,it,ut,Tt,0,gt,L,null),ut>>=1,Tt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ut=s.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),nt.parentNode!==ut){ut.appendChild(nt),h.add(E),ut.onpaint=Tt=>{let Yt=Tt.changedElements;for(let Ct of h)Yt.includes(Ct.image)&&(Ct.needsUpdate=!0)},ut.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{let Yt=s.RGBA,Ct=s.RGBA,xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,Ct,xe,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(dt&&xt){let ut=Ht(_t[0]);e.texStorage2D(s.TEXTURE_2D,ie,it,ut.width,ut.height)}for(let ut=0,Tt=_t.length;ut<Tt;ut++)j=_t[ut],dt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,gt,L,j):e.texImage2D(s.TEXTURE_2D,ut,it,gt,L,j);E.generateMipmaps=!1}else if(dt){if(xt){let ut=Ht(nt);e.texStorage2D(s.TEXTURE_2D,ie,it,ut.width,ut.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,L,nt)}else e.texImage2D(s.TEXTURE_2D,0,it,gt,L,nt);y(E)&&E.mipmapsAutoUpdate===!0&&v(ht),At.__version=ft.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function re(b,E,Y){if(E.image.length!==6)return;let ht=Vt(b,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+Y);let ft=i.get(st);if(st.version!==ft.__version||ht===!0){e.activeTexture(s.TEXTURE0+Y);let At=oe.getPrimaries(oe.workingColorSpace),et=E.colorSpace===qi?null:oe.getPrimaries(E.colorSpace),nt=E.colorSpace===qi||At===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,it=[];for(let Ct=0;Ct<6;Ct++)!gt&&!L?it[Ct]=_(E.image[Ct],!0,n.maxCubemapSize):it[Ct]=L?E.image[Ct].image:E.image[Ct],it[Ct]=Qt(E,it[Ct]);let j=it[0],_t=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),xt=M(E.internalFormat,_t,dt,E.normalized,E.colorSpace),Pt=E.isVideoTexture!==!0,ie=ft.__version===void 0||ht===!0,ut=st.dataReady,Tt=w(E,j);kt(s.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(xt=x(E.format===Dn,E.type),ie)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,j.width,j.height,0,_t,dt,null)}else if(gt){Pt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,xt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Yt=it[Ct].mipmaps;for(let xe=0;xe<Yt.length;xe++){let He=Yt[xe];E.format!==Me?_t!==null?Pt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,0,0,He.width,He.height,_t,He.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,xt,He.width,He.height,0,He.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,0,0,He.width,He.height,_t,dt,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,xt,He.width,He.height,0,_t,dt,He.data)}}}else{if(Yt=E.mipmaps,Pt&&ie){Yt.length>0&&Tt++;let Ct=Ht(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,xt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(L){Pt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,it[Ct].width,it[Ct].height,_t,dt,it[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,it[Ct].width,it[Ct].height,0,_t,dt,it[Ct].data);for(let xe=0;xe<Yt.length;xe++){let ki=Yt[xe].image[Ct].image;Pt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,0,0,ki.width,ki.height,_t,dt,ki.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,xt,ki.width,ki.height,0,_t,dt,ki.data)}}else{Pt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,_t,dt,it[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,_t,dt,it[Ct]);for(let xe=0;xe<Yt.length;xe++){let He=Yt[xe];Pt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,0,0,_t,dt,He.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,xt,_t,dt,He.image[Ct])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ft.__version=st.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ee(b,E,Y,ht,st,ft){let At=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=M(Y.internalFormat,At,et,Y.normalized,Y.colorSpace),gt=i.get(E),L=i.get(Y);if(L.__renderTarget=E,!gt.__hasExternalTextures){let it=Math.max(1,E.width>>ft),j=Math.max(1,E.height>>ft);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,ft,nt,it,j,E.depth,0,At,et,null):e.texImage2D(st,ft,nt,it,j,0,At,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),vt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,st,L.__webglTexture,0,Se(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,st,L.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function we(b,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,b),E.depthBuffer){let ht=E.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,ft=x(E.stencilBuffer,st),At=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(E),ft,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(E),ft,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ft,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,b)}else{let ht=E.textures;for(let st=0;st<ht.length;st++){let ft=ht[st],At=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),nt=M(ft.internalFormat,At,et,ft.normalized,ft.colorSpace);vt(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(E),nt,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(E),nt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,nt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(b,E,Y){let ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(E.depthTexture);st.__renderTarget=E;let ft=ht?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||ft.width!==E.width||ft.height!==E.height)&&(ft.width=E.width,ft.height=E.height,E.depthTexture.needsUpdate=!0),ht?ot(E.depthTexture,0):ct(E.depthTexture,0);let At=st.__webglTexture,et=Se(E),nt=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,gt=E.depthTexture.format===Dn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===In)vt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,At,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,At,0);else if(E.depthTexture.format===Dn)vt(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,nt,At,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,gt,nt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(b){let E=i.get(b),Y=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){let ht=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ht}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ht=0;ht<6;ht++)le(E.__webglFramebuffer[ht],b,ht);else b.texture.mipmaps.length>0?le(E.__webglFramebuffer[0],b,0):le(E.__webglFramebuffer,b,0);else if(Y){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=s.createRenderbuffer(),we(E.__webglDepthbuffer[ht],b,!1);else{let st=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ft)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),we(E.__webglDepthbuffer,b,!1);else{let st=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(b,E,Y){let ht=i.get(b);E!==void 0&&ee(ht.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Re(b)}function Le(b){let E=b.texture,Y=i.get(b),ht=i.get(E);b.addEventListener("dispose",R),N(b);let st=b.textures,ft=b.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=E.version,a.memory.textures++),ft){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<E.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=s.createFramebuffer()}else Y.__webglFramebuffer[et]=s.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)Y.__webglFramebuffer[et]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(At)for(let et=0,nt=st.length;et<nt;et++){let gt=i.get(st[et]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(b.samples>0&&vt(b)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];Y.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let gt=r.convert(nt.format,nt.colorSpace),L=r.convert(nt.type),it=M(nt.internalFormat,gt,L,nt.normalized,nt.colorSpace,b.isXRRenderTarget===!0),j=Se(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,it,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),we(Y.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),kt(s.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)ee(Y.__webglFramebuffer[et][nt],b,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else ee(Y.__webglFramebuffer[et],b,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(E)?v(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,nt=st.length;et<nt;et++){let gt=st[et],L=i.get(gt),it=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(it=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,L.__webglTexture),kt(it,gt),ee(Y.__webglFramebuffer,b,gt,s.COLOR_ATTACHMENT0+et,it,0),y(gt)&&v(it)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(et=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),kt(et,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)ee(Y.__webglFramebuffer[nt],b,E,s.COLOR_ATTACHMENT0,et,nt);else ee(Y.__webglFramebuffer,b,E,s.COLOR_ATTACHMENT0,et,0);y(E)?v(et):E.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Re(b)}function V(b){let E=b.textures;for(let Y=0,ht=E.length;Y<ht;Y++){let st=E[Y];if(y(st)&&st.mipmapsAutoUpdate===!0){let ft=S(b),At=i.get(st).__webglTexture;e.bindTexture(ft,At),v(ft),e.unbindTexture()}}}let Ze=[];function Ee(b){if(b.samples>0){if(vt(b)===!1){let E=b.textures,Y=b.width,ht=b.height,st=s.COLOR_BUFFER_BIT,ft=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=i.get(b),et=E.length>1;if(et)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[gt]);let L=i.get(E[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,st,s.NEAREST),c===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+gt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ze.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,At.__webglColorRenderbuffer[gt]);let L=i.get(E[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let E=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Se(b){return Math.min(n.maxSamples,b.samples)}function vt(b){let E=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pe(b){let E=a.render.frame;u.get(b)!==E&&(u.set(b,E),b.update())}function Qt(b,E){let Y=b.colorSpace,ht=b.format,st=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||Y!==bn&&Y!==qi&&(oe.getTransfer(Y)===ye?(ht!==Me||st!==Gt)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Y)),E}function Ht(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(o.width=b.naturalWidth||b.width,o.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(o.width=b.displayWidth,o.height=b.displayHeight):(o.width=b.width,o.height=b.height),o}this.allocateTextureUnit=lt,this.resetTextureUnits=q,this.getTextureUnits=W,this.setTextureUnits=tt,this.setTexture2D=ct,this.setTexture2DArray=yt,this.setTexture3D=pt,this.setTextureCube=ot,this.rebindTextures=_e,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=vt,this.dispose=z}function y_(s,t){function e(i,n=qi){let r,a=oe.getTransfer(n);if(i===Gt)return s.UNSIGNED_BYTE;if(i===No)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ir)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===br)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===yc)return s.BYTE;if(i===Ec)return s.SHORT;if(i===Rn)return s.UNSIGNED_SHORT;if(i===ss)return s.INT;if(i===Ii)return s.UNSIGNED_INT;if(i===oi)return s.FLOAT;if(i===ze)return s.HALF_FLOAT;if(i===Sc)return s.ALPHA;if(i===Us)return s.RGB;if(i===Me)return s.RGBA;if(i===In)return s.DEPTH_COMPONENT;if(i===Dn)return s.DEPTH_STENCIL;if(i===Wi)return s.RED;if(i===Oo)return s.RED_INTEGER;if(i===bi)return s.RG;if(i===ko)return s.RG_INTEGER;if(i===Qo)return s.RGBA_INTEGER;if(i===rs||i===Fn||i===Aa||i===Ln)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ln)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ln)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tr||i===Go||i===as||i===Os)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===as)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Os)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Br||i===ks||i===Qs||i===Rr||i===Dr||i===Gs||i===Fr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Br||i===ks)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qs)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rr)return r.COMPRESSED_R11_EAC;if(i===Dr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gs)return r.COMPRESSED_RG11_EAC;if(i===Fr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pn||i===zo||i===Ho||i===Vo||i===os||i===Wo||i===qo||i===Ko||i===Xo||i===Yo||i===Jo||i===Zo||i===$o||i===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pn)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===os)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ls||i===tl||i===Lr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ls)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pr||i===Nr||i===zs||i===Ur)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ur)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ln({vertexShader:E_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends rn{constructor(t,e){super();let i=this,n=null,r=1,a=null,l="local-floor",c=1,o=null,u=null,h=null,f=null,d=null,p=null,A=typeof XRWebGLBinding<"u",m=new qc,g={},_=e.getContextAttributes(),y=null,v=null,S=[],M=[],x=new $t,w=null,N=null,B=new xi;B.viewport=new Ut;let F=new xi;F.viewport=new Ut;let R=[B,F],O=new bo,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=S[K];return ct===void 0&&(ct=new xr,S[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=S[K];return ct===void 0&&(ct=new xr,S[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=S[K];return ct===void 0&&(ct=new xr,S[K]=ct),ct.getHandSpace()};function H(K){let ct=M.indexOf(K.inputSource);if(ct===-1)return;let yt=S[ct];yt!==void 0&&(yt.update(K.inputSource,K.frame,o||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",D),n.removeEventListener("inputsourceschange",k);for(let K=0;K<S.length;K++){let ct=M[K];ct!==null&&(M[K]=null,S[K].disconnect(ct))}I=null,z=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(y),d=null,f=null,h=null,n=null,v=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(K){o=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&A&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",D),n.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,pt=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?Dn:In,pt=_.stencil?Ns:Ii);let Bt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Bt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ge(f.textureWidth,f.textureHeight,{format:Me,type:Gt,depthTexture:new Vi(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ge(d.framebufferWidth,d.framebufferHeight,{format:Me,type:Gt,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await n.requestReferenceSpace(l),lt.setContext(n),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(K){for(let ct=0;ct<K.removed.length;ct++){let yt=K.removed[ct],pt=M.indexOf(yt);pt>=0&&(M[pt]=null,S[pt].disconnect(yt))}for(let ct=0;ct<K.added.length;ct++){let yt=K.added[ct],pt=M.indexOf(yt);if(pt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=M.length){M.push(yt),pt=Bt;break}else if(M[Bt]===null){M[Bt]=yt,pt=Bt;break}if(pt===-1)break}let ot=S[pt];ot&&ot.connect(yt)}}function U(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let ct=K.near,yt=K.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),O.near=F.near=B.near=ct,O.far=F.far=B.far=yt,(I!==O.near||z!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,z=O.far),O.layers.mask=K.layers.mask|6,B.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let pt=K.parent,ot=O.cameras;U(O,pt);for(let Bt=0;Bt<ot.length;Bt++)U(ot[Bt],pt);O.projectionMatrix.copy(B.projectionMatrix),O.projectionMatrixInverse.copy(B.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),q(K,O,pt)};function q(K,ct,yt){yt===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ho*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let W=null;function tt(K,ct){if(u=ct.getViewerPose(o||a),p=ct,u!==null){let yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let pt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,pt=!0);for(let Rt=0;Rt<yt.length;Rt++){let kt=yt[Rt],Vt=null;if(d!==null)Vt=d.getViewport(kt);else{let Mt=h.getViewSubImage(f,kt);Vt=Mt.viewport,Rt===0&&(t.setRenderTargetTextures(v,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(v))}let Kt=R[Rt];Kt===void 0&&(Kt=new xi,Kt.layers.enable(Rt),Kt.viewport=new Ut,R[Rt]=Kt),Kt.matrix.fromArray(kt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(kt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Rt===0&&(O.matrix.copy(Kt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),pt===!0&&O.cameras.push(Kt)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&A){h=i.getBinding();let Rt=h.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,n.renderState)}if(ot&&ot.includes("camera-access")&&A){t.state.unbindTexture(),h=i.getBinding();for(let Rt=0;Rt<yt.length;Rt++){let kt=yt[Rt].camera;if(kt){let Vt=g[kt];Vt||(Vt=new ha,g[kt]=Vt);let Kt=h.getCameraImage(kt);Vt.sourceTexture=Kt}}}}for(let yt=0;yt<S.length;yt++){let pt=M[yt],ot=S[yt];pt!==null&&ot!==void 0&&ot.update(pt,ct,o||a)}W&&W(K,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let lt=new uf;lt.setAnimationLoop(tt),this.setAnimationLoop=function(K){W=K},this.dispose=function(){}}},C_=new me,yf=new Zt;yf.set(-1,0,0,0,1,0,0,0,1);function M_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Tc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),A(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?c(m,g,_,y):g.isSpriteMaterial?o(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function A(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function w_(s,t,e,i){let n={},r={};function a(_,y){let v=y.program;i.uniformBlockBinding(_,v,n[_.id])}function l(_,y){let v=n[_.id];v===void 0&&(p(_),v=c(_),n[_.id]=v,_.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(o(_),r[_.id]=M)}function c(_){let y=s.createBuffer(),v=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function o(_){let y=n[_.id],v=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,x=v.length;M<x;M++){let w=v[M];if(Array.isArray(w))for(let N=0,B=w.length;N<B;N++)u(w[N],M,N,S);else u(w,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,y,v,S){if(f(_,y,v,S)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let B=x[N],F=A(B,!0);h(B,_.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function h(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function f(_,y,v,S){let M=_.value,x=y+"_"+v;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],N=!1;for(let B=0;B<M.length;B++)d(M[B],w,B)===!0&&(N=!0);return N}return d(M,S,x)}function d(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let S=y[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let x=0,w=y.length;x<w;x++){let N=Array.isArray(y[x])?y[x]:[y[x]];for(let B=0,F=N.length;B<F;B++){let R=N[B],O=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(y[x])||Array.isArray(R.value),z=v;for(let D=0,k=O.length;D<k;D++){let U=O[D],q=A(U,I),W=v%S,tt=W%q.boundary,lt=W+tt;v+=tt,lt!==0&&S-lt<q.storage&&(v+=S-lt),D===0&&(z=v),v+=q.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((v-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function A(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let y=_.target;y.removeEventListener("dispose",m),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:l,dispose:g}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function b_(){return un===null&&(un=new Jn(I_,16,16,bi,ze),un.name="DFG_LUT",un.minFilter=Ce,un.magFilter=Ce,un.wrapS=vi,un.wrapT=vi,un.generateMipmaps=!1,un.needsUpdate=!0),un}var sl=class{constructor(t={}){let{canvas:e=Lu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gt}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let A=d,m=new Set([Qo,ko,Oo]),g=new Set([Gt,Ii,Rn,Ns,No,Uo]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,M=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,F=!1,R=null,O=null,I=null,z=null;this._outputColorSpace=ti;let H=0,D=0,k=null,U=-1,q=null,W=new Ut,tt=new Ut,lt=null,K=new Ot(0),ct=0,yt=e.width,pt=e.height,ot=1,Bt=null,te=null,Rt=new Ut(0,0,yt,pt),kt=new Ut(0,0,yt,pt),Vt=!1,Kt=new Tn,Mt=new mo,qt=!1,re=!1,ee=new me,we=new X,le=new Ut,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Le(){return k===null?ot:1}let V=i;function Ze(C,Q){return e.getContext(C,Q)}let Ee,Se,vt,Pe,Qt,Ht,b,E,Y,ht,st,ft,At,et,nt,gt,L,it,j,_t,dt,xt,Pt;try{let C={alpha:!0,depth:n,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){let Q="webgl2";if(V=Ze(Q,C),V===null)throw Ze(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+C.message),C}function ie(){Ee=new kg(V),Ee.init(),dt=new y_(V,Ee),Se=new bg(V,Ee,t,dt),vt=new x_(V,Ee),Se.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),O=V.createFramebuffer(),I=V.createFramebuffer(),z=V.createFramebuffer(),Pe=new zg(V),Qt=new r_,Ht=new v_(V,Ee,vt,Qt,Se,dt,Pe),b=new Og(B),E=new Vp(V),xt=new wg(V,E),Y=new Qg(V,E,Pe,xt),ht=new Vg(V,Y,E,xt,Pe),it=new Hg(V,Se,Ht),nt=new Tg(Qt),st=new s_(B,b,Ee,Se,xt,nt),ft=new M_(B,Qt),At=new o_,et=new d_(Ee),L=new Mg(B,b,vt,ht,p,c),gt=new __(B,ht,Se),Pt=new w_(V,Pe,Se,vt),j=new Ig(V,Ee,Pe),_t=new Gg(V,Ee,Pe),Pe.programs=st.programs,B.capabilities=Se,B.extensions=Ee,B.properties=Qt,B.renderLists=At,B.shadowMap=gt,B.state=vt,B.info=Pe}A!==Gt&&(N=new qg(A,e.width,e.height,l,n,r));let ut=new Kc(B,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=Ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(C){C!==void 0&&(ot=C,this.setSize(yt,pt,!1))},this.getSize=function(C){return C.set(yt,pt)},this.setSize=function(C,Q,$=!0){if(ut.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=C,pt=Q,e.width=Math.floor(C*ot),e.height=Math.floor(Q*ot),$===!0&&(e.style.width=C+"px",e.style.height=Q+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(yt*ot,pt*ot).floor()},this.setDrawingBufferSize=function(C,Q,$){yt=C,pt=Q,ot=$,e.width=Math.floor(C*$),e.height=Math.floor(Q*$),this.setViewport(0,0,C,Q)},this.setEffects=function(C){if(A===Gt){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Q=0;Q<C.length;Q++)if(C[Q].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Rt)},this.setViewport=function(C,Q,$,J){C.isVector4?Rt.set(C.x,C.y,C.z,C.w):Rt.set(C,Q,$,J),vt.viewport(W.copy(Rt).multiplyScalar(Le()).round())},this.getScissor=function(C){return C.copy(kt)},this.setScissor=function(C,Q,$,J){C.isVector4?kt.set(C.x,C.y,C.z,C.w):kt.set(C,Q,$,J),vt.scissor(tt.copy(kt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){vt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){Bt=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,$=!0){let J=0;if(C){let Z=!1;if(k!==null){let St=k.texture.format;Z=m.has(St)}if(Z){let St=k.texture.type,Dt=g.has(St),Et=L.getClearColor(),bt=L.getClearAlpha(),Nt=Et.r,ne=Et.g,ce=Et.b;Dt?(_[0]=Nt,_[1]=ne,_[2]=ce,_[3]=bt,V.clearBufferuiv(V.COLOR,0,_)):(y[0]=Nt,y[1]=ne,y[2]=ce,y[3]=bt,V.clearBufferiv(V.COLOR,0,y))}else J|=V.COLOR_BUFFER_BIT}Q&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),L.dispose(),At.dispose(),et.dispose(),Ht.dispose(),Qt.dispose(),b.dispose(),ht.dispose(),Y.dispose(),xt.dispose(),Pt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",bh),ut.removeEventListener("sessionend",Th),xs.stop()};function Tt(C){C.preventDefault(),Ic("WebGLRenderer: Context Lost."),F=!0}function Yt(){Ic("WebGLRenderer: Context Restored."),F=!1;let C=Pe.autoReset,Q=gt.enabled,$=gt.autoUpdate,J=gt.needsUpdate,Z=gt.type;ie(),Pe.autoReset=C,gt.enabled=Q,gt.autoUpdate=$,gt.needsUpdate=J,gt.type=Z}function Ct(C){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){let Q=C.target;Q.removeEventListener("dispose",xe),He(Q)}function He(C){ki(C),Qt.remove(C)}function ki(C){let Q=Qt.get(C).programs;Q!==void 0&&(Q.forEach(function($){st.releaseProgram($)}),C.isShaderMaterial&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,$,J,Z,St){Q===null&&(Q=Re);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Et=tp(C,Q,$,J,Z);vt.setMaterial(J,Dt);let bt=$.index,Nt=1;if(J.wireframe===!0){if(bt=Y.getWireframeAttribute($),bt===void 0)return;Nt=2}let ne=$.drawRange,ce=$.attributes.position,Ft=ne.start*Nt,he=(ne.start+ne.count)*Nt;St!==null&&(Ft=Math.max(Ft,St.start*Nt),he=Math.min(he,(St.start+St.count)*Nt)),bt!==null?(Ft=Math.max(Ft,0),he=Math.min(he,bt.count)):ce!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,ce.count));let qe=he-Ft;if(qe<0||qe===1/0)return;xt.setup(Z,J,Et,$,bt);let De,Ie=j;if(bt!==null&&(De=E.get(bt),Ie=_t,Ie.setIndex(De)),Z.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*Le()),Ie.setMode(V.LINES)):Ie.setMode(V.TRIANGLES);else if(Z.isLine){let ci=J.linewidth;ci===void 0&&(ci=1),vt.setLineWidth(ci*Le()),Z.isLineSegments?Ie.setMode(V.LINES):Z.isLineLoop?Ie.setMode(V.LINE_LOOP):Ie.setMode(V.LINE_STRIP)}else Z.isPoints?Ie.setMode(V.POINTS):Z.isSprite&&Ie.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ci=Z._multiDrawStarts,Lt=Z._multiDrawCounts,_i=Z._multiDrawCount,ve=bt?E.get(bt).bytesPerElement:1,vs=Qt.get(J).currentProgram.getUniforms();for(let hi=0;hi<_i;hi++)vs.setValue(V,"_gl_DrawID",hi),Ie.render(ci[hi]/ve,Lt[hi])}else if(Z.isInstancedMesh)Ie.renderInstances(Ft,qe,Z.count);else if($.isInstancedBufferGeometry){let ci=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,ci);Ie.renderInstances(Ft,qe,Lt)}else Ie.render(Ft,qe)};function Ih(C,Q,$,J){R!==null&&C.isNodeMaterial&&R.setObject(J,C),qt===!0&&nt.setState(C,$,!1),C.transparent===!0&&C.side===de&&C.forceSinglePass===!1?(C.side=yi,C.needsUpdate=!0,Yr(C,Q,J),C.side=Pi,C.needsUpdate=!0,Yr(C,Q,J),C.side=de):Yr(C,Q,J)}this.compile=function(C,Q,$=null){$===null&&($=C),R!==null&&R.renderStart(C,Q,$),M=et.get($),M.init(Q),w.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Q.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),C!==$&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Q.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),re=this.localClippingEnabled,qt=nt.init(this.clippingPlanes,re),qt===!0&&nt.setGlobalState(this.clippingPlanes,Q),R!==null&&gt.render(M.state.shadowsArray,$,Q);let J=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Et=St[Dt];Ih(Et,$,Q,Z),J.add(Et)}else Ih(St,$,Q,Z),J.add(St)}),M=w.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(C,Q,$=null){let J=this.compile(C,Q,$);return new Promise(Z=>{function St(){if(J.forEach(function(Dt){let bt=Qt.get(Dt).currentProgram;(bt===void 0||bt.isReady())&&J.delete(Dt)}),J.size===0){Z(C);return}setTimeout(St,10)}Ee.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Rl=null;function $d(C){Rl&&Rl(C)}function bh(){xs.stop()}function Th(){xs.start()}let xs=new uf;xs.setAnimationLoop($d),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(C){Rl=C,ut.setAnimationLoop(C),C===null?xs.stop():xs.start()},ut.addEventListener("sessionstart",bh),ut.addEventListener("sessionend",Th),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;R!==null&&R.renderStart(C,Q);let $=ut.enabled===!0&&ut.isPresenting===!0,J=N!==null&&(k===null||$)&&N.begin(B,k);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Q),Q=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,Q,k),M=et.get(C,w.length),M.init(Q),M.state.textureUnits=Ht.getTextureUnits(),w.push(M),ee.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Mt.setFromArrayCamera(Q):Kt.setFromProjectionMatrix(ee,Gi,Q.reversedDepth),re=this.localClippingEnabled,qt=nt.init(this.clippingPlanes,re),S=At.get(C,x.length),S.init(),x.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Dt=B.xr.getDepthSensingMesh();Dt!==null&&Dl(Dt,Q,-1/0,B.sortObjects)}Dl(C,Q,0,B.sortObjects),S.finish(),R!==null&&R.updateLights(M.state.lightsArray),B.sortObjects===!0&&S.sort(Bt,te),_e=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,_e&&L.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),qt===!0&&nt.beginShadows();let Z=M.state.shadowsArray;if(gt.render(Z,C,Q),qt===!0&&nt.endShadows(),(J&&N.hasRenderPass())===!1){let Dt=S.opaque,Et=S.transmissive;if(M.setupLights(),Q.isArrayCamera){let bt=Q.cameras;if(Et.length>0)for(let Nt=0,ne=bt.length;Nt<ne;Nt++){let ce=bt[Nt];Rh(Dt,Et,C,ce)}_e&&L.render(C);for(let Nt=0,ne=bt.length;Nt<ne;Nt++){let ce=bt[Nt];Bh(S,C,ce,ce.viewport)}}else Et.length>0&&Rh(Dt,Et,C,Q),_e&&L.render(C),Bh(S,C,Q)}k!==null&&D===0&&(Ht.updateMultisampleRenderTarget(k),Ht.updateRenderTargetMipmap(k)),J&&N.end(B),C.isScene===!0&&C.onAfterRender(B,C,Q),xt.resetDefaultState(),U=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],Ht.setTextureUnits(M.state.textureUnits),qt===!0&&nt.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,R!==null&&R.renderEnd()};function Dl(C,Q,$,J){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Dt=Q.isArrayCamera?Mt:Kt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){J&&le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);let Et=ht.update(C),bt=C.material;bt.visible&&S.push(C,Et,bt,$,le.z,null,Q)}}else if(C.isMesh||C.isLine||C.isPoints){let Dt=Q.isArrayCamera?Mt:Kt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){let Et=ht.update(C),bt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),le.copy(C.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),le.copy(Et.boundingSphere.center)),le.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(bt)){let Nt=Et.groups;for(let ne=0,ce=Nt.length;ne<ce;ne++){let Ft=Nt[ne],he=bt[Ft.materialIndex];he&&he.visible&&S.push(C,Et,he,$,le.z,Ft,Q)}}else bt.visible&&S.push(C,Et,bt,$,le.z,null,Q)}}}let St=C.children;for(let Dt=0,Et=St.length;Dt<Et;Dt++)Dl(St[Dt],Q,$,J)}function Bh(C,Q,$,J){let{opaque:Z,transmissive:St,transparent:Dt}=C;M.setupLightsView($),qt===!0&&nt.setGlobalState(B.clippingPlanes,$),J&&vt.viewport(W.copy(J)),Z.length>0&&Da(Z,Q,$),St.length>0&&Da(St,Q,$),Dt.length>0&&Da(Dt,Q,$),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Rh(C,Q,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ft=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new Ge(1,1,{generateMipmaps:!0,type:Ft?ze:Gt,minFilter:ai,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let St=M.state.transmissionRenderTarget[J.id],Dt=J.viewport||W;St.setSize(Dt.z*B.transmissionResolutionScale,Dt.w*B.transmissionResolutionScale);let Et=B.getRenderTarget(),bt=B.getActiveCubeFace(),Nt=B.getActiveMipmapLevel();B.setRenderTarget(St),B.getClearColor(K),ct=B.getClearAlpha(),ct<1&&B.setClearColor(16777215,.5),B.clear(),_e&&L.render($);let ne=B.toneMapping;B.toneMapping=hn;let ce=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),qt===!0&&nt.setGlobalState(B.clippingPlanes,J),Da(C,$,J),Ht.updateMultisampleRenderTarget(St),Ht.updateRenderTargetMipmap(St),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,qe=Q.length;he<qe;he++){let De=Q[he],{object:Ie,geometry:ci,material:Lt,group:_i}=De;if(Lt.side===de&&Ie.layers.test(J.layers)){let ve=Lt.side;Lt.side=yi,Lt.needsUpdate=!0,Dh(Ie,$,J,ci,Lt,_i),Lt.side=ve,Lt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Ht.updateMultisampleRenderTarget(St),Ht.updateRenderTargetMipmap(St))}B.setRenderTarget(Et,bt,Nt),B.setClearColor(K,ct),ce!==void 0&&(J.viewport=ce),B.toneMapping=ne}function Da(C,Q,$){let J=Q.isScene===!0?Q.overrideMaterial:null;for(let Z=0,St=C.length;Z<St;Z++){let Dt=C[Z],{object:Et,geometry:bt,group:Nt}=Dt,ne=Dt.material;ne.allowOverride===!0&&J!==null&&(ne=J),Et.layers.test($.layers)&&Dh(Et,Q,$,bt,ne,Nt)}}function Dh(C,Q,$,J,Z,St){R!==null&&Z.isNodeMaterial&&R.setObject(C,Z),C.onBeforeRender(B,Q,$,J,Z,St),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(B,Q,$,J,C,St),Z.transparent===!0&&Z.side===de&&Z.forceSinglePass===!1?(Z.side=yi,Z.needsUpdate=!0,B.renderBufferDirect($,Q,J,Z,C,St),Z.side=Pi,Z.needsUpdate=!0,B.renderBufferDirect($,Q,J,Z,C,St),Z.side=de):B.renderBufferDirect($,Q,J,Z,C,St),C.onAfterRender(B,Q,$,J,Z,St)}function Fh(C){let Q=0;for(let $ of C)$.texture!==null&&Q++;return Q}function Yr(C,Q,$){Q.isScene!==!0&&(Q=Re);let J=Qt.get(C),Z=M.state.lights,St=M.state.shadowsArray,Dt=Z.state.version,Et=st.getParameters(C,Z.state,St,Q,$,M.state.lightProbeGridArray),bt=st.getProgramCacheKey(Et),Nt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Q.environment:null,J.fog=Q.fog;let ne=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=b.get(C.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",xe),Nt=new Map,J.programs=Nt,J.programVariants=new Map);let ce=Nt.get(bt);if(ce!==void 0){if(J.currentProgram===ce&&J.lightsStateVersion===Dt)return Ph(C,Et),ce}else Et.uniforms=st.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,$,Et),C.onBeforeCompile(Et,B),ce=st.acquireProgram(Et,bt),Nt.set(bt,ce),J.uniforms=Et.uniforms;let Ft=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),Ph(C,Et),J.needsLights=ip(C),J.lightsStateVersion=Dt,J.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=Fh(M.state.lightProbeGridArray),J.currentProgram=ce,J.uniformsList=null,ce}function jd(C,Q,$,J,Z){let St=Qt.get(C),Dt=St.currentProgram.id+","+J+","+Z,Et=St.programVariants.get(Dt);return Et===void 0?(Et=Yr(C,Q,$),St.programVariants.set(Dt,Et)):(St.currentProgram=Et,St.uniformsList=null,St.outputColorSpace=J,St.toneMapping=Z),Et}function Lh(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=Or.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function Ph(C,Q){let $=Qt.get(C);$.outputColorSpace=Q.outputColorSpace,$.batching=Q.batching,$.batchingColor=Q.batchingColor,$.instancing=Q.instancing,$.instancingColor=Q.instancingColor,$.instancingMorph=Q.instancingMorph,$.skinning=Q.skinning,$.morphTargets=Q.morphTargets,$.morphNormals=Q.morphNormals,$.morphColors=Q.morphColors,$.morphTargetsCount=Q.morphTargetsCount,$.numClippingPlanes=Q.numClippingPlanes,$.numIntersection=Q.numClipIntersection,$.vertexAlphas=Q.vertexAlphas,$.vertexTangents=Q.vertexTangents,$.toneMapping=Q.toneMapping}function tp(C,Q,$,J,Z){Q.isScene!==!0&&(Q=Re),Ht.resetTextureUnits();let St=Q.fog,Dt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?Q.environment:null,Et=k===null?B.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:oe.workingColorSpace,bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Nt=b.get(J.envMap||Dt,bt),ne=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ce=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ft=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,De=hn;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=B.toneMapping);let Ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ci=Ie!==void 0?Ie.length:0,Lt=Qt.get(J),_i=M.state.lights;if(qt===!0&&(re===!0||C!==q)){let Qe=C===q&&J.id===U;nt.setState(J,C,Qe)}let ve=!1,vs=!1;J.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==_i.state.version||Z.isBatchedMesh&&Lt.batching===!1||!Z.isBatchedMesh&&Lt.batching===!0||Z.isBatchedMesh&&Lt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Lt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Lt.instancing===!1||!Z.isInstancedMesh&&Lt.instancing===!0||Z.isSkinnedMesh&&Lt.skinning===!1||!Z.isSkinnedMesh&&Lt.skinning===!0||Z.isInstancedMesh&&Lt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Lt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Lt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Lt.instancingMorph===!1&&Z.morphTexture!==null||Lt.envMap!==Nt||J.fog===!0&&Lt.fog!==St||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==ne||Lt.vertexTangents!==ce||Lt.morphTargets!==Ft||Lt.morphNormals!==he||Lt.morphColors!==qe||Lt.morphTargetsCount!==ci||Lt.numLightProbeGrids!==Fh(M.state.lightProbeGridArray)?ve=!0:(Lt.outputColorSpace!==Et||Lt.toneMapping!==De)&&(vs=!0):(ve=!0,Lt.__version=J.version);let hi=Lt.currentProgram;(ve===!0||vs===!0)&&(hi=vs===!0?jd(J,Q,Z,Et,De):Yr(J,Q,Z),R&&J.isNodeMaterial&&R.onUpdateProgram(J,hi,Lt));let Fa=!1,Hn=!1,ys=!1,Ae=hi.getUniforms(),si=Lt.uniforms;if(vt.useProgram(hi.program)&&(Fa=!0,Hn=!0,ys=!0),J.id!==U&&(U=J.id,Hn=!0),Fa||q!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ae.setValue(V,"projectionMatrix",C.projectionMatrix),Ae.setValue(V,"viewMatrix",C.matrixWorldInverse);let $e=Ae.map.cameraPosition;$e!==void 0&&$e.setValue(V,we.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,Hn=!0,ys=!0)}if(Lt.needsLights&&(_i.state.sunShadowMap.length>0&&Ae.setValue(V,"sunShadowMap",_i.state.sunShadowMap,Ht),_i.state.directionalShadowMap.length>0&&Ae.setValue(V,"directionalShadowMap",_i.state.directionalShadowMap,Ht),_i.state.spotShadowMap.length>0&&Ae.setValue(V,"spotShadowMap",_i.state.spotShadowMap,Ht),_i.state.pointShadowMap.length>0&&Ae.setValue(V,"pointShadowMap",_i.state.pointShadowMap,Ht)),Z.isSkinnedMesh){Ae.setOptional(V,Z,"bindMatrix"),Ae.setOptional(V,Z,"bindMatrixInverse");let Qe=Z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ae.setValue(V,"boneTexture",Qe.boneTexture,Ht))}Z.isBatchedMesh&&(Ae.setOptional(V,Z,"batchingTexture"),Ae.setValue(V,"batchingTexture",Z._matricesTexture,Ht),Ae.setOptional(V,Z,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",Z._indirectTexture,Ht),Ae.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",Z._colorsTexture,Ht));let Xi=$.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&it.update(Z,$,hi),(Hn||Lt.receiveShadow!==Z.receiveShadow)&&(Lt.receiveShadow=Z.receiveShadow,Ae.setValue(V,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&Q.environment!==null&&(si.envMapIntensity.value=Q.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=b_()),Hn){if(Ae.setValue(V,"toneMappingExposure",B.toneMappingExposure),Lt.needsLights&&ep(si,ys),St&&J.fog===!0&&ft.refreshFogUniforms(si,St),ft.refreshMaterialUniforms(si,J,ot,pt,M.state.transmissionRenderTarget[C.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Qe=v,$e=0;for(let gn of M.state.lightProbeGridArray)gn.texture!==null&&(Qe.textures[$e]=gn.texture,Qe.min[$e]=gn.boundingBox.min,Qe.max[$e]=gn.boundingBox.max,Qe.resolution[$e]=gn.resolution,$e++);for(let gn in Qe)Qe[gn].length=$e;si.probesSH.value=Qe.textures,si.probesMin.value=Qe.min,si.probesMax.value=Qe.max,si.probesResolution.value=Qe.resolution}Or.upload(V,Lh(Lt),si,Ht)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Or.upload(V,Lh(Lt),si,Ht),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ae.setValue(V,"center",Z.center),Ae.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Ae.setValue(V,"normalMatrix",Z.normalMatrix),Ae.setValue(V,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){let Qe=J.uniformsGroups;for(let $e=0,gn=Qe.length;$e<gn;$e++){let Uh=Qe[$e];Pt.update(Uh,hi),Pt.bind(Uh,hi)}}return hi}function ep(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.sunLights.needsUpdate=Q,C.sunLightShadows.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,Q,$){let J=Qt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Qt.get(C.texture).__webglTexture=Q,Qt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let $=Qt.get(C);$.__webglFramebuffer=Q,$.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,$=0){k=C,H=Q,D=$;let J=null,Z=!1,St=!1;if(C){let Et=Qt.get(C);if(Et.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),W.copy(C.viewport),tt.copy(C.scissor),lt=C.scissorTest,vt.viewport(W),vt.scissor(tt),vt.setScissorTest(lt),U=-1;return}else if(Et.__webglFramebuffer===void 0)Ht.setupRenderTarget(C);else if(Et.__hasExternalTextures)Ht.rebindTextures(C,Qt.get(C.texture).__webglTexture,Qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ne=C.depthTexture;if(Et.__boundDepthTexture!==ne){if(ne!==null&&Qt.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(C)}}let bt=C.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(St=!0);let Nt=Qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Nt[Q])?J=Nt[Q][$]:J=Nt[Q],Z=!0):C.samples>0&&Ht.useMultisampledRTT(C)===!1?J=Qt.get(C).__webglMultisampledFramebuffer:Array.isArray(Nt)?J=Nt[$]:J=Nt,W.copy(C.viewport),tt.copy(C.scissor),lt=C.scissorTest}else W.copy(Rt).multiplyScalar(ot).floor(),tt.copy(kt).multiplyScalar(ot).floor(),lt=Vt;if($!==0&&(J=O),vt.bindFramebuffer(V.FRAMEBUFFER,J)&&vt.drawBuffers(C,J),vt.viewport(W),vt.scissor(tt),vt.setScissorTest(lt),Z){let Et=Qt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et.__webglTexture,$)}else if(St){let Et=Q;for(let bt=0;bt<C.textures.length;bt++){let Nt=Qt.get(C.textures[bt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,$,Et)}}else if(C!==null&&$!==0){let Et=Qt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,$)}U=-1};function Nh(C){let Q=Qt.get(C);return(Q.__readFormat!==C.format||Q.__readType!==C.type)&&(Q.__readFormat=C.format,Q.__readType=C.type,Q.__formatReadable=Se.textureFormatReadable(C.format),Q.__typeReadable=Se.textureTypeReadable(C.type)),Q}this.readRenderTargetPixels=function(C,Q,$,J,Z,St,Dt,Et=0){if(!(C&&C.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(bt=bt[Dt],Array.isArray(bt)&&(bt=bt[0])),bt){vt.bindFramebuffer(V.FRAMEBUFFER,bt);try{let Nt=C.textures[Et],ne=Nt.format,ce=Nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ft=Nh(Nt);if(Ft.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-J&&$>=0&&$<=C.height-Z&&V.readPixels(Q,$,J,Z,dt.convert(ne),dt.convert(ce),St)}finally{let Nt=k!==null?Qt.get(k).__webglFramebuffer:null;vt.bindFramebuffer(V.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,Q,$,J,Z,St,Dt,Et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(bt=bt[Dt],Array.isArray(bt)&&(bt=bt[0])),bt)if(Q>=0&&Q<=C.width-J&&$>=0&&$<=C.height-Z){vt.bindFramebuffer(V.FRAMEBUFFER,bt);let Nt=C.textures[Et],ne=Nt.format,ce=Nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ft=Nh(Nt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.bufferData(V.PIXEL_PACK_BUFFER,St.byteLength,V.STREAM_READ),V.readPixels(Q,$,J,Z,dt.convert(ne),dt.convert(ce),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let qe=k!==null?Qt.get(k).__webglFramebuffer:null;vt.bindFramebuffer(V.FRAMEBUFFER,qe);let De=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Nu(V,De,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,St),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(he),V.deleteSync(De),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,$=0){let J=Math.pow(2,-$),Z=Math.floor(C.image.width*J),St=Math.floor(C.image.height*J),Dt=Q!==null?Q.x:0,Et=Q!==null?Q.y:0;Ht.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Dt,Et,Z,St),vt.unbindTexture()},this.copyTextureToTexture=function(C,Q,$=null,J=null,Z=0,St=0){let Dt,Et,bt,Nt,ne,ce,Ft,he,qe,De=C.isCompressedTexture?C.mipmaps[St]:C.image;if($!==null)Dt=$.max.x-$.min.x,Et=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Nt=$.min.x,ne=$.min.y,ce=$.isBox3?$.min.z:0;else{let Ae=Math.pow(2,-Z);Dt=Math.floor(De.width*Ae),Et=Math.floor(De.height*Ae),C.isDataArrayTexture?bt=De.depth:C.isData3DTexture?bt=Math.floor(De.depth*Ae):bt=1,Nt=0,ne=0,ce=0}J!==null?(Ft=J.x,he=J.y,qe=J.z):(Ft=0,he=0,qe=0);let Ie=dt.convert(Q.format),ci=dt.convert(Q.type),Lt;Q.isData3DTexture?(Ht.setTexture3D(Q,0),Lt=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ht.setTexture2DArray(Q,0),Lt=V.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Q,0),Lt=V.TEXTURE_2D),vt.activeTexture(V.TEXTURE0),vt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),vt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),vt.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);let _i=vt.getParameter(V.UNPACK_ROW_LENGTH),ve=vt.getParameter(V.UNPACK_IMAGE_HEIGHT),vs=vt.getParameter(V.UNPACK_SKIP_PIXELS),hi=vt.getParameter(V.UNPACK_SKIP_ROWS),Fa=vt.getParameter(V.UNPACK_SKIP_IMAGES);vt.pixelStorei(V.UNPACK_ROW_LENGTH,De.width),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,De.height),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,Nt),vt.pixelStorei(V.UNPACK_SKIP_ROWS,ne),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,ce);let Hn=C.isDataArrayTexture||C.isData3DTexture,ys=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let Ae=Qt.get(C),si=Qt.get(Q),Xi=Qt.get(Ae.__renderTarget),Qe=Qt.get(si.__renderTarget);vt.bindFramebuffer(V.READ_FRAMEBUFFER,Xi.__webglFramebuffer),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let $e=0;$e<bt;$e++)Hn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qt.get(C).__webglTexture,Z,ce+$e),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qt.get(Q).__webglTexture,St,qe+$e)),V.blitFramebuffer(Nt,ne,Nt+Dt,ne+Et,Ft,he,Ft+Dt,he+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Qt.has(C)){let Ae=Qt.get(C),si=Qt.get(Q);vt.bindFramebuffer(V.READ_FRAMEBUFFER,I),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let Xi=0;Xi<bt;Xi++)Hn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.__webglTexture,Z,ce+Xi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,Z),ys?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,si.__webglTexture,St,qe+Xi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,si.__webglTexture,St),Z!==0?V.blitFramebuffer(Nt,ne,Nt+Dt,ne+Et,Ft,he,Ft+Dt,he+Et,V.COLOR_BUFFER_BIT,V.NEAREST):ys?V.copyTexSubImage3D(Lt,St,Ft,he,qe+Xi,Nt,ne,Dt,Et):V.copyTexSubImage2D(Lt,St,Ft,he,Nt,ne,Dt,Et);vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ys?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Lt,St,Ft,he,qe,Dt,Et,bt,Ie,ci,De.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Lt,St,Ft,he,qe,Dt,Et,bt,Ie,De.data):V.texSubImage3D(Lt,St,Ft,he,qe,Dt,Et,bt,Ie,ci,De):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,St,Ft,he,Dt,Et,Ie,ci,De.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,St,Ft,he,De.width,De.height,Ie,De.data):V.texSubImage2D(V.TEXTURE_2D,St,Ft,he,Dt,Et,Ie,ci,De);vt.pixelStorei(V.UNPACK_ROW_LENGTH,_i),vt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ve),vt.pixelStorei(V.UNPACK_SKIP_PIXELS,vs),vt.pixelStorei(V.UNPACK_SKIP_ROWS,hi),vt.pixelStorei(V.UNPACK_SKIP_IMAGES,Fa),St===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&V.generateMipmap(Lt),vt.unbindTexture()},this.initRenderTarget=function(C){Qt.get(C).__webglFramebuffer===void 0&&Ht.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ht.setTextureCube(C,0):C.isData3DTexture?Ht.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ht.setTexture2DArray(C,0):Ht.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){H=0,D=0,k=null,vt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var ol=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var Vs=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},kE=new Uint8Array([0]),Ei=[171,75,84,88,32,50,48,187,13,10,26,10];function Ef(s){return new TextDecoder().decode(s)}function Sf(s){let t=new Uint8Array(s.buffer,s.byteOffset,Ei.length);if(t[0]!==Ei[0]||t[1]!==Ei[1]||t[2]!==Ei[2]||t[3]!==Ei[3]||t[4]!==Ei[4]||t[5]!==Ei[5]||t[6]!==Ei[6]||t[7]!==Ei[7]||t[8]!==Ei[8]||t[9]!==Ei[9]||t[10]!==Ei[10]||t[11]!==Ei[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new Vs(s,Ei.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let r=n._nextUint32(),a=n._nextUint32(),l=n._nextUint32(),c=n._nextUint32(),o=n._nextUint64(),u=n._nextUint64(),h=3*Math.max(e.levelCount,1)*8,f=new Vs(s,Ei.length+i,h,!0);for(let W=0,tt=Math.max(e.levelCount,1);W<tt;W++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let d=new Vs(s,r,a,!0);d._skip(4);let p=d._nextUint16(),A=d._nextUint16(),m=d._nextUint16(),g=d._nextUint16(),_={vendorId:p,descriptorType:A,versionNumber:m,colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},y=(g/4-6)/4;for(let W=0;W<y;W++){let tt={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&tt.channelType?(tt.sampleLower=d._nextInt32(),tt.sampleUpper=d._nextInt32()):(tt.sampleLower=d._nextUint32(),tt.sampleUpper=d._nextUint32()),_.samples[W]=tt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(_);let v=new Vs(s,l,c,!0);for(;v._offset<c;){let W=v._nextUint32(),tt=v._scan(W),lt=Ef(tt);if(e.keyValue[lt]=v._nextUint8Array(W-tt.byteLength-1),lt.match(/^ktx/i)){let K=Ef(e.keyValue[lt]);e.keyValue[lt]=K.substring(0,K.lastIndexOf("\0"))}v._skip(W%4?4-W%4:0)}if(u<=0)return e;let S=new Vs(s,o,u,!0),M=S._nextUint16(),x=S._nextUint16(),w=S._nextUint32(),N=S._nextUint32(),B=S._nextUint32(),F=S._nextUint32(),R=[];for(let W=0,tt=Math.max(e.levelCount,1);W<tt;W++)R.push({imageFlags:S._nextUint32(),rgbSliceByteOffset:S._nextUint32(),rgbSliceByteLength:S._nextUint32(),alphaSliceByteOffset:S._nextUint32(),alphaSliceByteLength:S._nextUint32()});let O=o+S._offset,I=O+w,z=I+N,H=z+B,D=new Uint8Array(s.buffer,s.byteOffset+O,w),k=new Uint8Array(s.buffer,s.byteOffset+I,N),U=new Uint8Array(s.buffer,s.byteOffset+z,B),q=new Uint8Array(s.buffer,s.byteOffset+H,F);return e.globalData={endpointCount:M,selectorCount:x,imageDescs:R,endpointsData:D,selectorsData:k,tablesData:U,extendedData:q},e}var Xc,Un,Jc,Yc={env:{emscripten_notify_memory_growth:function(s){Jc=new Uint8Array(Un.exports.memory.buffer)}}},ll=class{init(){return Xc||(Xc=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Cf).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Yc)).then(this._init):WebAssembly.instantiate(Buffer.from(Cf,"base64"),Yc).then(this._init),Xc)}_init(t){Un=t.instance,Yc.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!Un)throw new Error("ZSTDDecoder: Await .init() before decoding.");let i=t.byteLength,n=Un.exports.malloc(i);Jc.set(t,n),e=e||Number(Un.exports.ZSTD_findDecompressedSize(n,i));let r=Un.exports.malloc(e),a=Un.exports.ZSTD_decompress(r,e,n,i),l=Jc.slice(r,r+a);return Un.exports.free(n),Un.exports.free(r),l}},Cf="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var Mf="display-p3",wf="display-p3-linear";var HE={...oe.spaces[ti],outputColorSpaceConfig:{drawingBufferColorSpace:ti,toneMappingMode:"extended"}};var P_=new URL("../libs/basis/basis_transcoder.wasm",document.baseURI).toString(),N_=new URL("../libs/basis/basis_transcoder.js",document.baseURI).toString(),Zc=new WeakMap,$c=0,jc,On=class s extends Bs{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new ol,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Rs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Rs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(N_),n=e.loadAsync(P_)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([r,a])=>{let l=s.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let o=new Worker(this.workerSourceURL),u=this.transcoderBinary.slice(0);return o.postMessage({type:"init",config:this.workerConfig,transcoderBinary:u},[u]),o})}),$c>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),$c++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Rs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Zc.has(t))return Zc.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:r,width:a,height:l,format:c,type:o,dfdFlags:u}}=t;if(i==="error")return Promise.reject(n);let h;if(e.faceCount===6)h=new vr(r,c,o);else{let f=r[0].mipmaps;h=e.layerCount>1?new Ts(f,a,l,e.layerCount,c,o):new Zn(f,a,l,c,o)}return h.minFilter=r[0].mipmaps.length===1?Ce:ai,h.magFilter=Ce,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=md(e),h.premultiplyAlpha=!!(u&1),h}async _createTexture(t,e={}){let i=Sf(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return k_(i);let a=e,l=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,i));return Zc.set(t,{promise:l}),l}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),$c--}};On.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};On.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};On.EngineFormat={RGBAFormat:Me,RGBA_ASTC_4x4_Format:Pn,RGB_BPTC_UNSIGNED_Format:Lr,RGBA_BPTC_Format:ls,RGBA_ETC2_EAC_Format:Qs,RGBA_PVRTC_4BPPV1_Format:as,RGBA_S3TC_DXT5_Format:Ln,RGB_ETC1_Format:Br,RGB_ETC2_Format:ks,RGB_PVRTC_4BPPV1_Format:Tr,RGBA_S3TC_DXT1_Format:Fn};On.EngineType={UnsignedByteType:Gt,HalfFloatType:ze,FloatType:oi};On.BasisWorker=function(){let s,t,e,i=_EngineFormat,n=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(p){let A=p.data;switch(A.type){case"init":s=A.config,l(A.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:m,buffers:g,width:_,height:y,hasAlpha:v,format:S,type:M,dfdFlags:x}=c(A.buffer);self.postMessage({type:"transcode",id:A.id,data:{faces:m,width:_,height:y,hasAlpha:v,format:S,type:M,dfdFlags:x}},g)}catch(m){console.error(m),self.postMessage({type:"error",id:A.id,error:m.message})}});break}});function l(p){t=new Promise(A=>{e={wasmBinary:p,onRuntimeInitialized:A},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(p){let A=new e.KTX2File(new Uint8Array(p));function m(){A.close(),A.delete()}if(!A.isValid())throw m(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(A.isUASTC())g=a.UASTC;else if(A.isETC1S())g=a.ETC1S;else if(A.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let _=A.getWidth(),y=A.getHeight(),v=A.getLayers()||1,S=A.getLevels(),M=A.getFaces(),x=A.getHasAlpha(),w=A.getDFDFlags(),{transcoderFormat:N,engineFormat:B,engineType:F}=h(g,_,y,x);if(!_||!y||!S)throw m(),new Error("THREE.KTX2Loader:	Invalid texture");if(!A.startTranscoding())throw m(),new Error("THREE.KTX2Loader: .startTranscoding failed");let R=[],O=[];for(let I=0;I<M;I++){let z=[];for(let H=0;H<S;H++){let D=[],k,U;for(let W=0;W<v;W++){let tt=A.getImageLevelInfo(H,W,I);I===0&&H===0&&W===0&&(tt.origWidth%4!==0||tt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),S>1?(k=tt.origWidth,U=tt.origHeight):(k=tt.width,U=tt.height);let lt=new Uint8Array(A.getImageTranscodedSizeInBytes(H,W,0,N)),K=A.transcodeImage(lt,H,W,I,N,0,-1,-1);if(F===n.HalfFloatType&&(lt=new Uint16Array(lt.buffer,lt.byteOffset,lt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!K)throw m(),new Error("THREE.KTX2Loader: .transcodeImage failed.");D.push(lt)}let q=d(D);z.push({data:q,width:k,height:U}),O.push(q.buffer)}R.push({mipmaps:z,width:_,height:y,format:B,type:F})}return m(),{faces:R,buffers:O,width:_,height:y,hasAlpha:x,dfdFlags:w,format:B,type:F}}let o=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[a.ETC1S]:o.filter(p=>p.basisFormat.includes(a.ETC1S)).sort((p,A)=>p.priorityETC1S-A.priorityETC1S),[a.UASTC]:o.filter(p=>p.basisFormat.includes(a.UASTC)).sort((p,A)=>p.priorityUASTC-A.priorityUASTC),[a.UASTC_HDR]:o.filter(p=>p.basisFormat.includes(a.UASTC_HDR)).sort((p,A)=>p.priorityHDR-A.priorityHDR)};function h(p,A,m,g){let _=u[p];for(let y=0;y<_.length;y++){let v=_[y];if(v.if&&!s[v.if]||!v.basisFormat.includes(p)||g&&v.transcoderFormat.length<2||v.needsPowerOfTwo&&!(f(A)&&f(m)))continue;let S=v.transcoderFormat[g?1:0],M=v.engineFormat[g?1:0],x=v.engineType[0];return{transcoderFormat:S,engineFormat:M,engineType:x}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(p){return p<=2?!0:(p&p-1)===0&&p!==0}function d(p){if(p.length===1)return p[0];let A=0;for(let _=0;_<p.length;_++){let y=p[_];A+=y.byteLength}let m=new Uint8Array(A),g=0;for(let _=0;_<p.length;_++){let y=p[_];m.set(y,g),g+=y.byteLength}return m}};var U_=new Set([Me,Us,bi,Wi]),O_=new Set([91]),th={109:Me,103:bi,100:Wi,97:Me,83:bi,76:Wi,91:Me,43:Me,37:Me,22:bi,16:bi,15:Wi,9:Wi,123:Us,122:Us,152:Qs,148:ks,153:Rr,154:Dr,155:Gs,156:Fr,1000066e3:Pn,158:Pn,157:Pn,1000066004:os,166:os,165:os,134:Fn,133:Fn,132:rs,131:rs,138:Ln,137:Ln,140:Nr,139:Pr,142:Ur,141:zs,146:ls,145:ls,1000054005:as,1000054001:as,1000054004:Os,1000054e3:Os},Ws={109:oi,103:oi,100:oi,97:ze,83:ze,76:ze,91:Rn,43:Gt,37:Gt,22:Gt,16:Gt,15:Gt,9:Gt,123:Ir,122:br,152:Gt,148:Gt,153:Gt,154:Gt,155:Gt,156:Gt,1000066e3:ze,158:Gt,157:Gt,1000066004:ze,166:Gt,165:Gt,134:Gt,133:Gt,132:Gt,131:Gt,138:Gt,137:Gt,140:Gt,139:Gt,142:Gt,141:Gt,146:Gt,145:Gt,1000054005:Gt,1000054001:Gt,1000054004:Gt,1000054e3:Gt};async function k_(s){let{vkFormat:t}=s;if(th[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Ws[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;s.supercompressionScheme===2&&(jc||(jc=new Promise(async a=>{let l=new ll;await l.init(),a(l)})),e=await jc);let i=[];for(let a=0;a<s.levels.length;a++){let l=Math.max(1,s.pixelWidth>>a),c=Math.max(1,s.pixelHeight>>a),o=s.pixelDepth?Math.max(1,s.pixelDepth>>a):0,u=s.levels[a],h;if(s.supercompressionScheme===0)h=u.levelData;else if(s.supercompressionScheme===2)h=e.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Ws[t]===oi?f=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ws[t]===ze||Ws[t]===Rn?f=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ws[t]===Ir||Ws[t]===br?f=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=h,i.push({data:f,width:l,height:c,depth:o})}let n=s.levelCount===0||i.length>1,r;if(U_.has(th[t]))r=s.pixelDepth===0?new Jn(i[0].data,s.pixelWidth,s.pixelHeight):new _r(i[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=i,r.minFilter=n?Lo:Ne,r.magFilter=Ne,r.generateMipmaps=s.levelCount===0,r.normalized=O_.has(t);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let a=[];for(let l=0;l<6;l++){let c=[];for(let o of i){let u=o.data.length/6;c.push({data:o.data.subarray(l*u,(l+1)*u),width:o.width,height:o.height})}a.push({mipmaps:c,width:s.pixelWidth,height:s.pixelHeight})}r=new vr(a)}else r=new Zn(i,s.pixelWidth,s.pixelHeight);r.minFilter=n?ai:Ce,r.magFilter=Ce}return r.type=Ws[t],r.format=th[t],r.colorSpace=md(s),r.needsUpdate=!0,r}function md(s){let t=s.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ti:bn:t.colorPrimaries===10?t.transferFunction===2?Mf:wf:t.colorPrimaries===0?qi:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),qi)}var Q_={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array,u4:Uint32Array};async function cs(s){let t=await fetch(s);if(!t.ok)throw new Error("load "+s+" "+t.status);return G_(await t.arrayBuffer())}function G_(s){let t=new DataView(s);if(t.getUint32(0,!1)!==1262964785)throw new Error("bad pack");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,r=c=>{let[o,u,h]=i.arrays[c];return new Q_[o](s,n+u,h)},a=c=>{let[,,,o,u]=i.arrays[c];return new be(r(c),o,!!u)};return{meta:i,arr:r,attr:a,geo:c=>{let o=i.meshes[c];if(!o)return null;if(o._g)return o._g;let u=new Ve,h=r(o.p),f=new Float32Array(o.n*3);for(let p=0;p<o.n;p++)for(let A=0;A<3;A++)f[p*3+A]=o.c[A]+h[p*4+A]/32767*o.e;if(u.setAttribute("position",new be(f,3)),o.no!=null&&u.setAttribute("normal",a(o.no)),o.uv!=null&&u.setAttribute("uv",a(o.uv)),o.co!=null&&u.setAttribute("color",a(o.co)),o.w!=null){u.setAttribute("aW",a(o.w));let p=a(o.j);p.normalized=!1,u.setAttribute("aJ",p)}if(o.m!=null){let p=a(o.m);p.normalized=!1,u.setAttribute("aM",p)}u.setIndex(new be(r(o.i),1)),u.boundingSphere=new ji(new X(...o.c),o.e*1.8),u.userData=o,o._g=u;let d=p=>{if(p==null)return null;let A=new Ve;for(let m in u.attributes)A.setAttribute(m,u.attributes[m]);return A.setIndex(new be(r(p),1)),A.boundingSphere=u.boundingSphere,A.userData=o,A};return u.l1=d(o.i1),u.l2=d(o.i2),u}}}var hs=8,mt={uTime:{value:0},uWind:{value:new Ut(.8,.6,.5,0)},uSunDir:{value:new X(.4,.8,.3)},uSunCol:{value:new Ot(3,2.8,2.4)},uSky:{value:new Ot(.4,.55,.8)},uHor:{value:new Ot(.6,.6,.6)},uGnd:{value:new Ot(.2,.17,.13)},uFogCol:{value:new Ot(.6,.65,.7)},uFog:{value:new Ut(.01,.12,0,.5)},uCloud:{value:new Ut(.05,.35,.02,.01)},uShadow:{value:null},uShM:{value:new me},uShP:{value:new Ut(1/2048,.035,1,0)},uPL:{value:Array.from({length:hs},()=>new Ut(0,-99,0,1))},uPC:{value:Array.from({length:hs},()=>new X)},uPN:{value:0},uCam:{value:new X},uHero:{value:new Ut(0,0,0,1)},uHeroS:{value:new Ut(0,0,.1,0)},uRes:{value:new $t(1,1)},uNoise:{value:null},uWet:{value:0},uBend:{value:Array.from({length:6},()=>new Ut(0,0,0,0))},uExpo:{value:1},uFlash:{value:0},uNear:{value:0}},nh=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix; uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise; uniform vec4 uBend[6];
vec3 windAt(vec3 p){ // shared wind field: slow gust fronts travelling with the wind + small turbulence
  vec2 d=uWind.xy; vec2 q=p.xz*.028-d*uTime*.075; float g=textureLod(uNoise,q,0.).r; float g2=textureLod(uNoise,p.xz*.11-d*uTime*.21,0.).g; float s=uWind.z*(.25+1.5*smoothstep(.35,.8,g))*(.6+.8*g2);
  return vec3(d.x*s, g2-.5, d.y*s); }
`,z_=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform float uTime; uniform vec4 uWind; uniform vec3 uSunDir,uSunCol,uSky,uHor,uGnd,uFogCol,uCam; uniform vec4 uFog,uCloud,uShP,uHero,uHeroS; uniform sampler2DShadow uShadow; uniform mat4 uShM;
uniform vec4 uPL[${hs}]; uniform vec3 uPC[${hs}]; uniform int uPN; uniform sampler2D uNoise; uniform vec2 uRes; uniform float uWet,uFlash;
layout(location=0) out vec4 oCol;
float sat(float x){return clamp(x,0.,1.);} 
float shadowAt(vec3 p, vec3 n){
  vec4 q=uShM*vec4(p+n*uShP.y,1.); vec3 c=q.xyz; vec2 e=abs(c.xy-.5); float fade=smoothstep(.5,.46,max(e.x,e.y)); if(fade<=0.||c.z>=1.) return 1.;
  float z=c.z; vec2 uv=c.xy/uShP.x; vec2 b=floor(uv+.5); vec2 st=uv+.5-b; b=(b-.5)*uShP.x; // Castano 5x5 PCF in 9 bilinear taps
  vec3 uw=vec3(4.-3.*st.x,7.,1.+3.*st.x), vw=vec3(4.-3.*st.y,7.,1.+3.*st.y); vec3 u=vec3((3.-2.*st.x)/uw.x-2.,(3.+st.x)/uw.y,st.x/uw.z+2.)*uShP.x, v=vec3((3.-2.*st.y)/vw.x-2.,(3.+st.y)/vw.y,st.y/vw.z+2.)*uShP.x;
  float s=0.; 
  #if SHQ>0
  s+=uw.x*vw.x*texture(uShadow,vec3(b+vec2(u.x,v.x),z)); s+=uw.y*vw.x*texture(uShadow,vec3(b+vec2(u.y,v.x),z)); s+=uw.z*vw.x*texture(uShadow,vec3(b+vec2(u.z,v.x),z));
  s+=uw.x*vw.y*texture(uShadow,vec3(b+vec2(u.x,v.y),z)); s+=uw.y*vw.y*texture(uShadow,vec3(b+vec2(u.y,v.y),z)); s+=uw.z*vw.y*texture(uShadow,vec3(b+vec2(u.z,v.y),z));
  s+=uw.x*vw.z*texture(uShadow,vec3(b+vec2(u.x,v.z),z)); s+=uw.y*vw.z*texture(uShadow,vec3(b+vec2(u.y,v.z),z)); s+=uw.z*vw.z*texture(uShadow,vec3(b+vec2(u.z,v.z),z)); s/=144.;
  #else
  s=texture(uShadow,c);
  #endif
  return mix(1.,s,fade*uShP.z); }
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
float cloudAt(vec2 p){ if(uCloud.w>0.) return holesAt(p); float n=textureLod(uNoise,p*uCloud.x*.12-uWind.xy*uTime*.006,0.).r; return 1.-uCloud.y*smoothstep(.42,.62,n); }
vec3 envCol(vec3 d,float r){ float h=d.y; vec3 c=mix(uHor,uSky,smoothstep(-.1*r,.55+.4*r,h)); c=mix(c,uGnd,smoothstep(.06+.5*r,-.25-.4*r,h)); return c; }
vec3 ambient(vec3 n){ return mix(uGnd,mix(uHor,uSky,sat(n.y*.7+.3)),sat(n.y*.5+.5)); }
struct Surf{ vec3 alb; vec3 n; vec3 gn; float rough; float metal; float ao; float sss; vec3 sssc; float spec; float sheen; };
Surf surf(){ Surf s; s.alb=vec3(.5); s.n=vec3(0,1,0); s.gn=s.n; s.rough=.8; s.metal=0.; s.ao=1.; s.sss=0.; s.sssc=vec3(1); s.spec=1.; s.sheen=0.; return s; }
float D_G(float nh,float nl,float nv,float r){ float a=r*r; a=max(a,.02); float a2=a*a; float d=nh*nh*(a2-1.)+1.; float g=.5/max(mix(2.*nl*nv,nl+nv,a),1e-3); return a2/(3.1416*d*d)*g; }
vec3 shade(Surf s,vec3 p,vec3 v,float shMul){
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal); float nv=max(dot(s.n,v),1e-3); vec3 L=uSunDir; float nl0=dot(s.n,L);
  float sh=shMul*shadowAt(p,s.gn)*cloudAt(p.xz); vec3 h=normalize(L+v); float nh=sat(dot(s.n,h)), vh=sat(dot(v,h));
  float w=s.sss*.5; float nl=sat((nl0+w)/((1.+w)*(1.+w))); vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  vec3 c=uSunCol*sh*(nl*dif*(1.-F*.5)+sat(nl0)*F*D_G(nh,max(nl0,1e-3),nv,s.rough)*s.spec);
  if(s.sss>0.){ float bk=sat(dot(-v,L)*.5+.5); c+=uSunCol*sh*s.sssc*dif*s.sss*(.35*bk*bk+.25*sat(-nl0)); }
  if(s.sheen>0.) c+=uSunCol*sh*s.sheen*dif*pow(1.-nv,3.)*sat(nl0*.5+.5);
  vec3 a=ambient(s.n); float ao=s.ao; vec3 aoc=ao/(1.-dif*.55*(1.-ao)); // coloured multi-bounce approx.
  c+=dif*a*aoc; vec3 R=reflect(-v,s.n); vec4 r4=s.rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a004=min(r4.x*r4.x,exp2(-9.28*nv))*r4.x+r4.y; vec2 ab=vec2(-1.04,1.04)*a004+r4.zw; c+=envCol(R,s.rough)*(f0*ab.x+ab.y*s.spec)*ao*ao;
  for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-p; float r=uPL[i].w; float q=dot(d,d); if(q>r*r) continue; float k=q/(r*r); float at=(1.-k*k); at*=at/(1.+q*.55); vec3 l=d/sqrt(q); float n1=dot(s.n,l); float nd=sat((n1+w+.12)/(1.12+w)); vec3 hh=normalize(l+v); c+=uPC[i]*at*(nd*dif*mix(1.,ao,.5)+sat(n1)*(f0+(1.-f0)*pow(1.-sat(dot(v,hh)),5.))*D_G(sat(dot(s.n,hh)),max(n1,1e-3),nv,max(s.rough,.22))*s.spec); }
  return c+dif*uFlash; }
vec3 fog(vec3 c,vec3 p){ vec3 d=p-uCam; float L=length(d); d/=L; float hf=uFog.y; float od=uFog.x*(L-uFog.z)*exp(-hf*max(p.y,-1.)); // height fog, measured from the focus distance
  od+=uFog.x*2.2*max(0.,length(p.xz-uHero.xz)-9.)*exp(-hf*max(p.y,-1.)); float n=textureLod(uNoise,p.xz*.012-uWind.xy*uTime*.004,0.).r; od*=.55+.9*n; float f=1.-exp(-max(od,0.)); float s=pow(sat(dot(d,uSunDir)*.5+.5),6.)*uFog.w; return mix(c,uFogCol*(1.+0.*s)+uSunCol*s*.06,f); }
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
`;function Ue(s){let t=Object.assign({},mt,s.u||{}),e=new cn({glslVersion:Nn,uniforms:t,vertexShader:nh+s.v,fragmentShader:"#define SHQ "+(s.shq==null?1:s.shq)+`
`+(s.defs||"")+z_+s.f,side:s.side==null?Pi:s.side,transparent:!!s.transparent,depthWrite:s.depthWrite==null?!0:s.depthWrite,blending:s.blending==null?es:s.blending,depthTest:s.depthTest==null?!0:s.depthTest});return s.a2c&&(e.alphaToCoverage=!0),s.premul&&(e.premultipliedAlpha=!0),s.poly&&(e.polygonOffset=!0,e.polygonOffsetFactor=s.poly,e.polygonOffsetUnits=s.poly),e}function H_(s,t,e,i){return new cn({glslVersion:Nn,uniforms:Object.assign({},mt,t,{uSil:e}),vertexShader:`#define SIL 1
`+nh+s,fragmentShader:"precision highp float; uniform vec4 uSil; uniform vec3 uCam; in vec3 vP; in vec3 vN; out vec4 oCol; void main(){ "+(i?"vec3 t=uSil.rgb/max(max(uSil.r,uSil.g),uSil.b); oCol=vec4(mix(vec3(1.6),t*.27+.035,min(1.,uSil.w*1.25)),1.);":"float nv=abs(dot(normalize(vN),normalize(uCam-vP))); oCol=vec4(uSil.rgb*uSil.w*(.36+.65*(1.-nv)*(1.-nv)),0.);")+" }",side:de,transparent:!0,depthWrite:!1,depthFunc:pr,blending:Ps,blendEquation:i?Bo:Ro,blendSrc:is,blendDst:is})}var Qr=class{constructor(t,e,i,n){this.e=t,this.c={value:new Ut(0,0,0,0)},this.o=[1,0].map(r=>{let a=new fe(e,H_(i,n,this.c,r));return a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.renderOrder=1-r,a.visible=!1,t.sil.add(a),a})}set(t,e,i,n){this.c.value.set(t,e,i,n),this.o[0].visible=this.o[1].visible=n>.02}dispose(){for(let t of this.o)this.e.sil.remove(t),t.material.dispose()}};function Ni(s){return new cn({glslVersion:Nn,uniforms:Object.assign({},mt,s.u||{}),vertexShader:`#define DEPTH 1
`+nh+s.v,fragmentShader:`#define DEPTH 1
precision highp float; precision highp sampler2D; precision highp sampler2DArray; out vec4 oCol;
`+(s.f||"void main(){oCol=vec4(1.);}"),side:s.side==null?Pi:s.side})}var us=1.6,Ea=X,zt={uShZ:{value:-1e9},uHgt:{value:null},uMisc:{value:null},uMap:{value:new Ut},uG:{value:null},uGn:{value:null},uB:{value:null},uBn:{value:null},uFol:{value:null},uFoln:{value:null},uWat:{value:null},uSeason:{value:new Ut(1,1,1,0)},uGrassA:{value:new Ot("#2c3a14")},uGrassB:{value:new Ot("#8a8a3c")},uMoss:{value:new Ut(.16,.2,.07,.6)},uWater:{value:new Ut(-.2,0,0,1)},uWaterC:{value:new Ot("#0d2b2a")},uWaterK:{value:new X(3.2,1.6,1.5)},uLay:{value:new Int32Array(8)},uLayS:{value:new Float32Array(8)},uW0:{value:null},uW1:{value:null},uSign:{value:null},uFall:{value:new Ut(0,0,0,0)},uLeaf:{value:null},uLeafA:{value:new Ot(.3,.035,.012)},uLeafB:{value:new Ot(.42,.19,.03)},uGlow:{value:1.5}},qs=`uniform sampler2D uHgt,uMisc; uniform vec4 uMap; vec2 muv(vec2 p){return (p-uMap.xy)*uMap.zw;}
`,V_=qs+"in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",W_=`uniform sampler2DArray uG,uGn; uniform sampler2D uW0,uW1; uniform int uLay[8]; uniform float uLayS[8];
void layer(int i,vec2 p,vec2 dx,vec2 dy,float k,out vec4 c,out vec4 n){ float s=uLayS[i]; float L=float(uLay[i]); float l=k*8.; float f=fract(l),fi=floor(l); vec2 oa=sin(vec2(3.,7.)*fi),ob=sin(vec2(3.,7.)*(fi+1.)); vec2 q=p*s; dx*=s; dy*=s;
  vec4 a=textureGrad(uG,vec3(q+oa,L),dx,dy); 
  #if TQ>0
  vec4 b=textureGrad(uG,vec3(q+ob,L),dx,dy); float m=smoothstep(.2,.8,f-.12*(a.a-b.a)); c=mix(a,b,m); n=mix(textureGrad(uGn,vec3(q+oa,L),dx,dy),textureGrad(uGn,vec3(q+ob,L),dx,dy),m);
  #else
  c=a; n=textureGrad(uGn,vec3(q+oa,L),dx,dy);
  #endif
}
void ground(vec3 P,vec3 N,out vec3 alb,out vec3 nt,out float rough,out float ao){ vec2 wq=(texture(uNoise,P.xz*.31).rg-.5)*.75+(texture(uNoise,P.xz*1.17).gb-.5)*.42; vec2 uv=muv2(P.xz+wq*.55); vec4 w0=texture(uW0,uv),w1=texture(uW1,uv); float w[8]=float[8](w0.x,w0.y,w0.z,w0.w,w1.x,w1.y,w1.z,w1.w); vec2 dx=dFdx(P.xz),dy=dFdy(P.xz); float k=texture(uNoise,P.xz*.013).b;
  vec4 C[8]; vec4 Nn[8]; float mx=0.; 
  for(int i=0;i<8;i++){ C[i]=vec4(0.); Nn[i]=vec4(.5,.5,1.,1.); if(w[i]>.02){ layer(i,P.xz,dx,dy,k,C[i],Nn[i]); if(uLay[i]==5){ float gm=texture(uNoise,P.xz*.23).g; C[i].rgb*=vec3(.80,.79,.76)*(.86+.28*gm); } else if(uLay[i]==6){ float ga=texture(uNoise,P.xz*.11).g*.6+texture(uNoise,P.xz*.47).b*.4; C[i].rgb=mix(vec3(dot(C[i].rgb,vec3(.4,.4,.2))),C[i].rgb,.45)*mix(vec3(.50,.50,.52),vec3(.98,.98,1.02),smoothstep(.44,.66,ga)); } w[i]=w[i]*(.30+1.1*C[i].a); } else w[i]=0.; mx=max(mx,w[i]); }
  float t=0.; vec4 c=vec4(0.),n=vec4(0.); for(int i=0;i<8;i++){ float q=max(w[i]-mx+.24,0.); t+=q; c+=C[i]*q; n+=Nn[i]*q; } c/=t; n/=t; alb=c.rgb*c.rgb; nt=vec3(n.xy*2.-1.,1.); rough=n.z; ao=n.w; }
`,q_=qs.replace(/uniform sampler2D uHgt,uMisc; uniform vec4 uMap;/,"uniform sampler2D uMisc; uniform vec4 uMap;").replace("muv(","muv2(")+W_+`uniform vec4 uMoss,uWater; uniform vec3 uGrassA,uGrassB; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN;
void main(){ vec3 N=normalize(vN); vec3 a,t; float r,ao; ground(vP,N,a,t,r,ao); vec4 ms=texture(uMisc,muv2(vP.xz)); vec3 n=normalize(vec3(N.x+t.x*.9,N.y,N.z-t.y*.9)); // ground textures are laid on xz (v up = -z)
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat,steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao=mix(ao,mix(nx.w,nz.w,w.z),steep); }
  float macro=texture(uNoise,vP.xz*.021).g; float gm=ms.g*(1.-steep); { float cl=texture(uNoise,vP.xz*.09).g,c2=texture(uNoise,vP.xz*.31).b; vec3 gc=mix(uGrassA,uGrassB,clamp(.5+(cl-.5)*1.6+(c2-.5)*.9,0.,1.)); float lum=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(a*vec3(.80,.80,.72),gc*(.35+lum*5.),.62),smoothstep(.05,.5,gm)*.85); } a*=.74+.52*macro; float wet=max(smoothstep(.25,.0,vP.y-uWater.x)*ms.a*uWater.w,uWet*.8); wet=max(wet,smoothstep(.55,.12,ms.a)*0.); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=clamp(r*.92+.06,.2,1.); s.ao=ao*mix(.42,1.,ms.r); s.spec=mix(.6,1.,wet); vec3 v=normalize(uCam-vP); vec3 c=shade(s,vP,v,1.); oCol=vec4(fog(c,vP),1.); }`,Ed=`in vec4 aI0; in vec4 aI1; in float aF; uniform float uTree;
vec3 place(vec3 p,out vec3 nrm,vec3 n,float sway){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 q=R*(p*aI1.x); nrm=R*n; q.xz+=q.y*aI1.zw; nrm.xz+=nrm.y*aI1.zw*.0; vec3 b=aI0.xyz; vec3 w=windAt(b+q*.35); float h=q.y/uTree; 
  vec3 o=vec3(w.x,0.,w.z)*h*h*.10*uTree; float ph=dot(b.xz,vec2(.7,1.3)); o+=sway*(vec3(w.x,-.35*abs(w.x),w.z)*.16+vec3(sin(uTime*3.1+ph+q.x*2.3),sin(uTime*3.9+q.z*2.1+ph),cos(uTime*2.7+q.y*1.9+ph))*(.012+.028*length(w.xz))); return b+q+o; }
`,K_=`uniform vec4 uHero,uHeroS; uniform vec2 uRes; uniform float uNear;
float leafK(vec3 p,vec4 cp){ float dc=distance(uCam,p), dh=distance(uCam,uHero.xyz), k=0.; if(uNear>0.) k=smoothstep(uNear+min(1.8,uNear*.6),uNear,dc); if(uHeroS.w!=0.&&cp.w>0.){ vec2 q=(cp.xy/cp.w*.5+.5-uHeroS.xy)*vec2(uRes.x/uRes.y,1.);
  if(uHeroS.w<0.){ if(dc<dh-.7) k=max(k,smoothstep(1.,.55,length(q*vec2(1.25,.8))/uHeroS.z)); } else if(dc<dh-.9&&p.y>uHero.y+1.15){ q.y*=q.y<0.?1.7:.85; k=max(k,smoothstep(1.,.5,length(q)/uHeroS.z)*uHeroS.w*smoothstep(1.15,1.6,p.y-uHero.y)); } } return k; }
`,gd=Ed+K_+"in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; out float vH; flat out float vF; flat out float vK; void main(){ vec3 n; vec3 p=place(position,n,normal,color.g*aI1.x); vF=aF; vP=p; vH=fract(color.b*3.7+aI0.x*7.31); vN=n; vU=uv; vC=vec3(color.r,aI1.y,position.y/uTree); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); vK=leafK(p,gl_Position); }",X_=`uniform sampler2D uFol,uFoln; uniform vec4 uSeason; uniform float uSpr; uniform vec3 uTintA,uTintB; uniform float uTrans; in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC; in float vH; flat in float vF; flat in float vK;
void main(){ if(vH<vF*1.02||(vK>0.&&vH*.9<vK)) discard; vec4 t=texture(uFol,vU); vec2 px=vU*vec2(textureSize(uFol,0)); vec2 dx=dFdx(px),dy=dFdy(px); float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); float a=t.a*(1.+ml*.28); a=(a-.45)/max(fwidth(a),1e-4)+.5; if(a<.12) discard;
  vec4 nt=texture(uFoln,vU); vec3 N=normalize(vN); vec3 n=nmap(N,vP,vU,(nt.rg*2.-1.)*.8); vec3 v=normalize(uCam-vP); 
  vec3 alb=t.rgb*t.rgb*mix(uTintA,uTintB,vC.y); if(uSpr*uSeason.w>.5) alb=mix(alb,vec3(.50,1.,.22)*dot(alb,vec3(.4,.5,.1))*1.15,smoothstep(-.01,.03,alb.r-alb.g)); /* no autumn leaves in the spring epilogue */ Surf s=surf(); s.alb=alb; s.n=n; s.gn=N; s.rough=.62; s.spec=.55; s.ao=vC.r*mix(.55,1.,nt.b); s.sss=uTrans; s.sssc=vec3(1.05,1.0,.55); vec3 c=shade(s,vP+uSunDir*.34,v,mix(.55,1.,smoothstep(.25,.85,vC.r))); oCol=vec4(fog(c,vP),clamp(a,0.,1.)); }`,Y_="uniform sampler2D uFol; in vec2 vU; void main(){ if(texture(uFol,vU).a<.42) discard; oCol=vec4(1.); }",_d=Ed+"in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out float vF; void main(){ vec3 n; vec3 p=place(position,n,normal,0.); vF=aF; vP=p; vN=n; vU=uv; vC=color; vC.a*=smoothstep(-.2,.55,position.y)*.5+.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",xd=s=>"uniform float uShZ; "+s.replace(/\}\s*$/," if(aI0.z<uShZ) gl_Position=vec4(0.,0.,-9.,1.); }"),J_=`uniform sampler2DArray uB,uBn; uniform float uBark; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in float vF;
void main(){ seeThrough(vP,.8); if(vF>0.){ float k=smoothstep(.1,.7,vF)*smoothstep(.80,1.05,vP.y-uHero.y); if(k>0.){ gMark=0.; if(ign(gl_FragCoord.xy)<k) discard; } } vec3 N=normalize(vN); vec3 a; vec3 n=N; float r=.85,ao=1.; if(uBark<15.5){ vec4 c=texture(uB,vec3(vU,uBark)); vec4 q=texture(uBn,vec3(vU,uBark)); a=c.rgb*c.rgb; n=nmap(N,vP,vU,(q.rg*2.-1.)*1.2); r=q.b; ao=q.a; } else { float g=fract(vU.y*2.8); a=vec3(.75)*(1.-.5*smoothstep(.07,.0,abs(g-.5)))*(1.+.25*smoothstep(.0,.06,abs(g-.56)-.03)*0.); r=.42; }
  a*=vC.rgb*2.; float mo=smoothstep(.25,.9,texture(uNoise,vP.xz*.4+vP.y*.13).g+N.z*-.25+smoothstep(1.8,0.,vP.y)*.35-.35); a=mix(a,vec3(.055,.075,.022),mo*.7*step(uBark,15.5)); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*vC.a; s.spec=.7; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,vd=qs+"in vec4 aI0; in vec4 aI1; in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec3 vL; flat out vec2 vK; flat out float vZ; out float vH; void main(){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); float a=aI1.z,b=aI1.w; mat3 X=mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(b),sin(b),0.,-sin(b),cos(b),0.,0.,0.,1.); vec3 q=R*X*(position*aI1.x); vP=aI0.xyz+q; vP.y-=aI1.x*.13*smoothstep(.40,.26,aI1.x); vZ=min(1.,aI1.x*1.5); vN=R*X*normal; vL=q; vK=vec2(aI1.y,aI0.x); vH=vP.y-textureLod(uHgt,muv(vP.xz),0.).r; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Z_=`uniform sampler2DArray uB,uBn; uniform sampler2D uMisc; uniform vec4 uMoss,uMap,uWater; in vec3 vP; in vec3 vN; in vec3 vL; flat in vec2 vK; flat in float vZ; in float vH;
void main(){ seeThrough(vP,.7); vec3 N=normalize(vN); vec3 w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=.55; vec3 p=vL+vK.y; float L=12.; vec4 cx=texture(uB,vec3(p.zy*S,L)),cy=texture(uB,vec3(p.xz*S,L)),cz=texture(uB,vec3(p.xy*S,L)); vec4 nx=texture(uBn,vec3(p.zy*S,L)),ny=texture(uBn,vec3(p.xz*S,L)),nz=texture(uBn,vec3(p.xy*S,L));
  vec3 a=cx.rgb*w.x+cy.rgb*w.y+cz.rgb*w.z; a*=a; a*=.85+.4*vK.x; vec3 n=normalize(N+(vec3(0.,nx.y*2.-1.,nx.x*2.-1.)*w.x+vec3(ny.x*2.-1.,0.,ny.y*2.-1.)*w.y+vec3(nz.x*2.-1.,nz.y*2.-1.,0.)*w.z)*1.0); float r=nx.z*w.x+ny.z*w.y+nz.z*w.z, ao=nx.w*w.x+ny.w*w.y+nz.w*w.z;
  float g=texture(uNoise,vP.xz*.17).g; float g2=texture(uNoise,vP.xz*.9+vP.y*.4).b; float m=smoothstep(.62,.95,N.y*.8+(g-.5)*1.7+(cy.a-.5)*.7+(g2-.5)*.9)*uMoss.w; a=mix(a,uMoss.rgb*(.35+1.0*g2)*(.7+.6*cy.a),m); r=mix(r,.95,m); n=normalize(mix(n,N,m*.4)); vec4 ms=texture(uMisc,(vP.xz-uMap.xy)*uMap.zw); float wet=smoothstep(.12,-.02,vP.y-uWater.x)*step(.05,ms.a)*uWater.w; a*=mix(1.,.45,wet); r=mix(r,.22,wet);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*mix(.35,1.,smoothstep(-.05*vZ,.45*vZ,vH))*mix(.45,1.,ms.r); s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,$_=qs+`in vec3 position; in vec4 aB; in vec4 aK; in vec2 aO; out vec3 vP; out vec3 vN; out vec3 vC; out float vA; uniform vec3 uGrassA,uGrassB; uniform float uGH,uGS;
void main(){ // aB: blade offset from its tuft (xy), random z, w; aK: tuft centre, tuft random, tuft size
  vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aK.xy-.5*uGS,b0=aB.xy; if(hh.x>.5){ k0=k0.yx; b0=b0.yx; } if(hh.y>.5){ k0.x=-k0.x; b0.x=-b0.x; } if(hh.z>.5){ k0.y=-k0.y; b0.y=-b0.y; }
  vec2 kc=aO+.5*uGS+k0; vec4 mk=texture(uMisc,muv(kc)); float cl=textureLod(uNoise,kc*.09,0.).g, c2=textureLod(uNoise,kc*.31,0.).b, c3=textureLod(uNoise,kc*.047+.3,0.).g; float kr=fract(aK.z+hh.w); float dens=mk.g; float lush=smoothstep(.34,.66,cl*.6+c2*.4); float keep=step(kr*.92+.03,dens*(.66+.75*lush)); float tall=mk.b;
  vec2 r=kc+b0*mix(.7,1.35,lush); float ts=aK.w; float h=uGH*mix((.42+.95*lush*ts)*(.62+.62*aB.w),2.3+.9*aB.w,tall*step(.5,fract(aB.z*37.)))*(.6+.4*dens)*keep; float y=textureLod(uHgt,muv(r),0.).r-.01; float t=position.y;
  float an=aB.z*39.+aB.w*13.; vec2 od=b0/(length(b0)+.03); vec2 f=normalize(od*.9+vec2(cos(an),sin(an))*.55+vec2(.35,.1)); vec3 base=vec3(r.x,y,r.y); vec3 w=windAt(base); vec2 ln=f*(.30+.55*aB.w)*h+w.xz*h*(.60+.22*sin(uTime*4.3+an*3.+r.x))*.8; 
  for(int i=0;i<6;i++){ vec2 d=r-uBend[i].xy; float l=length(d); float k=uBend[i].w*smoothstep(uBend[i].z,uBend[i].z*.25,l); ln+=d/(l+.02)*k*h*1.1; h*=1.-.55*k; }
  float wd=(.0085+.0085*aB.w)*(1.-t*t*.9)*mix(1.,1.35,tall)*step(.001,h)*uGW; vec2 sf=normalize(vec2(-f.y,f.x)+vec2(.55,0.)*sign(-f.y+.001)); vec3 side=vec3(sf.x,0.,sf.y); vec3 p=base+side*position.x*wd+vec3(ln.x*t*t,h*(t-.22*t*t*length(ln)/max(h,.01)),ln.y*t*t); vP=p; vec3 bn=normalize(vec3(-ln.x,h*1.1,-ln.y)); vN=normalize(mix(vec3(0.,1.,0.),bn+side*position.x*.4,.36)); 
  float hue=clamp(.5+(cl-.5)*1.5+(c2-.5)*.9+(ts-.8)*.5+(aB.w-.5)*.35,0.,1.); vC=mix(uGrassA,uGrassB,hue)*mix(.42,1.22,t); float dry=smoothstep(.55,.75,c3)*.55+step(.90,fract(aB.w*17.))*.5; vC=mix(vC,vec3(.40,.31,.145)*mix(.35,1.05,t),clamp(dry,0.,.75)); vA=mk.r*mix(.40,1.,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`.replace("uniform float uGH,uGS;","uniform float uGH,uGS,uGW;"),j_=qs+`in vec3 position; in vec4 aB; in vec2 aO; out vec3 vP; out vec3 vN; out vec3 vC; out float vA; uniform sampler2D uLeaf; uniform vec3 uLeafA,uLeafB; uniform float uGS,uLS;
void main(){ vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aB.xy-.5*uGS; if(hh.x>.5) k0=k0.yx; if(hh.y>.5) k0.x=-k0.x; if(hh.z>.5) k0.y=-k0.y; vec2 r=aO+.5*uGS+k0; float kr=fract(aB.z+hh.w); float d=textureLod(uLeaf,muv(r),0.).r; float keep=step(kr+.02,d); vec4 mk=texture(uMisc,muv(r)); float an=aB.w*39.+kr*17.; float q=fract(aB.w*7.3+hh.x);
  float sc=uLS*(.7+.6*q)*keep; vec3 p=position*sc; p.y=position.y*sc*(.25+.9*q)+position.z*sc*(q-.5)*.5; float c=cos(an),s=sin(an); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); float gy=textureLod(uHgt,muv(r),0.).r; vP=vec3(r.x,gy+.012+.05*mk.g*fract(q*5.),r.y)+p; for(int i=0;i<6;i++){ vec2 dd=r-uBend[i].xy; float l=length(dd); vP.y+=0.*l; }
  vN=normalize(vec3((q-.5)*.8+position.x*.5*c,1.,(kr-.5)*.8+position.x*.5*s)); vC=mix(uLeafA,uLeafB,clamp(fract(aB.w*3.7+hh.y)*1.2-.1,0.,1.))*(.45+.8*q); vC=mix(vC,vec3(.12,.06,.028),step(.72,fract(aB.w*11.))*.8); vA=mk.r; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,yd="in vec3 vP; in vec3 vN; in vec3 vC; in float vA; void main(){ Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.7; s.spec=.22; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),1.); }",tx=qs+"in vec3 position; out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",ex=qs.replace("muv(","muv2(")+`uniform sampler2D uWat; uniform sampler2DArray uG,uGn; uniform vec4 uWater,uFlow; uniform float uFoam; uniform vec4 uFall; uniform vec3 uWaterC,uWaterK; in vec3 vP;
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
  vec3 c=under*(1.-F)+env*F+spec; c=mix(c,fc,foam*.62); float a=smoothstep(0.,.06,dep); oCol=vec4(fog(c,vP),a); }`,ix="in vec3 position; in vec3 normal; in vec2 uv; out vec3 vP; out vec3 vN; out vec2 vU; void main(){ vP=position; vN=normal; vU=uv; float k=sin(uv.y*3.1-uTime*3.+uv.x*2.); vP+=normal*k*.02; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",nx=`uniform sampler2D uWat; uniform vec3 uWaterC; uniform float uFW; uniform vec4 uWater; float uvEdge(float x){ float n=texture(uNoise,vec2(x*.7,uTime*.03)).g; return smoothstep(.0,.28,x+n*.18-.05)*smoothstep(.0,.28,uFW-x+n*.18-.05); } in vec3 vP; in vec3 vN; in vec2 vU;
void main(){ vec3 N=normalize(vN); float st=1.-smoothstep(.35,.85,N.y); float sp=mix(.35,1.,st); float t=uTime; vec2 q=vec2(vU.x*.55,vU.y*.10); // uv in metres: x across, y down the flow
  float a=texture(uWat,q*vec2(1.,1.)+vec2(.0,-t*.17)).b, b=texture(uWat,q*vec2(2.3,1.6)+vec2(.37,-t*.29)).b, c2=texture(uNoise,vec2(vU.x*.9,vU.y*.05-t*.11)).g, d=texture(uNoise,vec2(vU.x*2.6+.4,vU.y*.09-t*.21)).b; float str=c2*.55+d*.45; float fine=texture(uNoise,vec2(vU.x*1.3+.2,vU.y*.021-t*.055)).r; float white=smoothstep(.26,.74,str*.8+fine*.24+.22*(a-.4)+.14*(b-.4)+st*.14-.04)*(.72+.28*b); float e=min(vU.x,1.)*0.; 
  float ed=uvEdge(vU.x); float al=clamp(mix(.62,.94,white),0.,1.)*ed; { float bn=texture(uNoise,vec2(vP.x*.55,uTime*.21)).g*.55+texture(uNoise,vec2(vP.x*1.7,uTime*.37)).b*.35; al*=smoothstep(.02,.16+.75*bn,vP.y-uWater.x); white=max(white,smoothstep(.95,.1,vP.y-uWater.x)); } vec3 n=normalize(N+vec3((a-.5)*.7,(b-.4)*.5,(c2-.5)*.4)); vec3 v=normalize(uCam-vP); float sh=shadowAt(vP,N)*cloudAt(vP.xz); vec3 amb=ambient(vec3(0.,1.,0.)); vec3 li=uSunCol*sh*(.35+.65*max(dot(n,uSunDir),0.))*.8+amb*1.05; vec3 body=uWaterC*2.2*(uSunCol*sh*.35+amb)+pow(1.-max(dot(n,v),0.),4.)*envCol(reflect(-v,n),.1)*.6; vec3 h=normalize(uSunDir+v); vec3 col=mix(body,vec3(.80,.86,.88)*li*.62,white)+uSunCol*sh*pow(max(dot(n,h),0.),90.)*.5; oCol=vec4(fog(col,vP),al); }`,Gr=`in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; in vec4 aM; 
#ifdef INST
in mat4 aX; in vec4 aT;
#endif
out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out vec3 vM; out float vE; out float vH;
void main(){ vec3 p=position,n=normal; vH=p.y; vE=0.;
#ifdef INST
  p=(aX*vec4(p,1.)).xyz; n=mat3(aX)*n; vE=aT.w; vC=vec4(color.rgb*aT.rgb,color.a);
#else
  vC=color;
#endif
  if(aM.w>0.&&aM.w<200.){ vec3 w=windAt(p); float k=aM.w/100.; p.xz+=w.xz*k*.42; p.z+=k*(.05*sin(uTime*2.3+p.x*3.1+p.y*2.)+.02*sin(uTime*5.1+p.x*7.)); p.y+=k*length(w.xz)*.05; }
  vP=p; vN=n; vU=uv; vM=aM.xyz; vE+=aM.w>=200.?(aM.w-199.)/55.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,cl=`uniform sampler2DArray uB,uBn; uniform sampler2D uSign,uMisc; uniform float uGlow; uniform vec4 uMap; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in vec3 vM; in float vE; in float vH;
void main(){ seeThrough(vP,1.02); vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.); vec3 a=vec3(1.); vec3 n=N; float r=vM.y/255.,ao=1.; float L=vM.x; if(L<31.5){ float pl=step(abs(L-2.),.4)*3.; vec4 c=texture(uB,vec3(vU,L),pl),q=texture(uBn,vec3(vU,L),pl); a=c.rgb*c.rgb; if(pl>0.) a*=.90+.20*texture(uNoise,vU*2.7).b; n=nmap(N,vP,vU,(q.rg*2.-1.)*.95); r=clamp(q.b*vM.y/128.,.12,1.); ao=q.a; } else if(L<33.5){ vec4 c=texture(uSign,vU); a=c.rgb*c.rgb; } else { vec2 nq=abs(N.y)>.45?vP.xz:abs(N.x)>.6?vP.zy:vP.xy; a*=1.+(texture(uNoise,nq*.55).b-.5)*.36+(texture(uNoise,nq*1.9+.37).g-.5)*.26; } a*=vC.rgb*2.; if(L>=33.5||L<31.5) a*=mix(1.,.86+.28*texture(uNoise,vec2(vP.x+vP.z,vP.y)*.13).g,1.);
  #ifndef INST
  float g=smoothstep(.55,.0,vP.y+(texture(uNoise,vP.xz*.6).g-.5)*.5); if(vM.x<31.5&&N.y<.6) a*=mix(vec3(1.),vec3(.62,.60,.52),g*.8); // rising damp and dirt
  #endif
  float wet=uWet*smoothstep(.2,.9,N.y); r=mix(r,.25,wet*.7); a*=1.-.35*wet;
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=max(r,.08); s.metal=vM.z/255.; s.ao=ao*vC.a; s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); if(vE>0.){ float fl=.86+.14*sin(uTime*9.+vP.x*3.+vP.z*2.)*sin(uTime*5.3+vP.z*4.); c+=a*vec3(1.,.60,.26)*vE*fl*uGlow; } oCol=vec4(fog(c,vP),gMark); }`,hl=class{constructor(t){this.e=t,this.scene=new Fi,this.sh=new Fi,this.scene.matrixWorldAutoUpdate=!1,this.sh.matrixWorldAutoUpdate=!1,this.groups=[],this.mats={},this.flora=t.flora}hAt(t,e){let i=this.map;if(!i)return 0;let n=(t+i.margin*us)/.4-.25,r=(e+i.margin*us)/.4-.25,a=Math.max(0,Math.min(this.nx-2,Math.floor(n))),l=Math.max(0,Math.min(this.ny-2,Math.floor(r))),c=Math.min(1,Math.max(0,n-a)),o=Math.min(1,Math.max(0,r-l)),u=this.wf,h=this.nx,f=l*h+a;return(u[f]*(1-c)+u[f+1]*c)*(1-o)+(u[f+h]*(1-c)+u[f+h+1]*c)*o}build(t){this.dispose(),this.pk=t;let e=this.map=t.meta.map,i=this.e;zt.uSeason.value.w=e.id==="spring"?1:0,zt.uShZ.value={castle:33.2*us,fortress:14*us}[e.id]||-1e9;let[n,r]=e.grid,[a,l]=e.fine;this.nx=n,this.ny=r;let c=t.arr(t.meta.hgt),[o,u]=e.hr,h=this.hf=new Float32Array(n*r);for(let R=0;R<h.length;R++)h[R]=o+c[R]/65535*(u-o);let f=t.arr(t.meta.wlk),[d,p]=e.wr,A=this.wf=new Float32Array(n*r);for(let R=0;R<A.length;R++)A[R]=d+f[R]/65535*(p-d);let m=-e.margin*us;zt.uMap.value.set(m,m,1/(a*.2),1/(l*.2));let g=new Uint16Array(n*r);for(let R=0;R<g.length;R++)g[R]=ra.toHalfFloat(h[R]);let _=(R,O,I,z,H)=>{let D=new Jn(R,O,I,z,H);return D.minFilter=D.magFilter=Ce,D.wrapS=D.wrapT=vi,D.needsUpdate=!0,this.tex.push(D),D};this.tex=[],zt.uHgt.value=_(g,n,r,Wi,ze),zt.uMisc.value=_(t.arr(t.meta.misc),n,r,Me,Gt),zt.uW0.value=_(t.arr(t.meta.w0),a,l,Me,Gt),zt.uW1.value=_(t.arr(t.meta.w1),a,l,Me,Gt);let y=[.3,.34,.42,.36,.34,.42,.32,.3,.36,.3,.32,.28],v=e.layers.map(R=>R);for(;v.length<8;)v.push(0);zt.uLay.value=new Int32Array(v),zt.uLayS.value=new Float32Array(v.map(R=>y[R]));let S=new Float32Array(n*r*3),M=new Int8Array(n*r*4);for(let R=0,O=0;R<r;R++)for(let I=0;I<n;I++,O++){S[O*3]=m+(I*2+.5)*.2,S[O*3+1]=h[O],S[O*3+2]=m+(R*2+.5)*.2;let z=h[R*n+Math.max(0,I-1)]-h[R*n+Math.min(n-1,I+1)],H=h[Math.max(0,R-1)*n+I]-h[Math.min(r-1,R+1)*n+I],D=127/Math.hypot(z,.8,H);M[O*4]=z*D,M[O*4+1]=.8*D,M[O*4+2]=H*D}let x=new be(S,3),w=new be(M,4,!0),N=this.m("terr",()=>Ue({v:V_,f:q_,u:zt,defs:"#define TQ "+i.Q.tq+`
`,shq:i.Q.shq})),B=this.m("terrD",()=>Ni({v:"in vec3 position; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }"})),F=48;for(let R=0;R<r-1;R+=F)for(let O=0;O<n-1;O+=F){let I=[],z=1e9,H=-1e9,D=Math.min(r-1,R+F),k=Math.min(n-1,O+F);for(let tt=R;tt<D;tt++)for(let lt=O;lt<k;lt++){let K=tt*n+lt;I.push(K,K+n,K+1,K+1,K+n,K+n+1),z=Math.min(z,h[K]),H=Math.max(H,h[K])}let U=new Ve;U.setAttribute("position",x),U.setAttribute("normal",w),U.setIndex(I);let q=new Ea(S[(R*n+O)*3],z,S[(R*n+O)*3+2]),W=new Ea(S[(D*n+k)*3],H,S[(D*n+k)*3+2]);U.boundingSphere=new on(q,W).getBoundingSphere(new ji),this.add(U,N,B)}for(let R of t.meta.static||[])this.add(t.geo(R),this.m("arch",()=>Ue({v:Gr,f:cl,u:zt,shq:i.Q.shq,side:de})),this.m("archD",()=>Ni({v:Gr,u:zt,side:de})),0,!1);this.hi=t.meta.hi?this.add(t.geo("hi"),this.m("archHi",()=>Ue({v:Gr,f:cl,u:zt,shq:i.Q.shq,side:Pi})),null,0,!1):null,this.hi&&(this.hi.visible=!1),this.buildFlora(t),zt.uLeaf.value=t.meta.leaf?_(t.arr(t.meta.leaf),n,r,Wi,Gt):null,this.buildGrass(),this.buildLitter(t),this.buildWater(t),this.buildFall(t)}m(t,e){return this.mats[t]||(this.mats[t]=e())}add(t,e,i,n=0,r=!0){let a=new fe(t,e);a.renderOrder=n,a.matrixAutoUpdate=!1,this.scene.add(a);let l=null;return i&&(l=new fe(t,i),l.matrixAutoUpdate=!1,this.sh.add(l)),this.groups.push({a,d:l,g:r?t:null}),a}buildFlora(t){this.sp=[];let e=this.flora,i={cedar:[[.92,.98,.92],[1.12,1.06,.8],.55],pine:[[.86,.98,.86],[1.12,1.08,.86],.45],momiji:[[1,1,1],[1.12,1.15,1],1],oak:[[.95,1,.9],[1.2,1.02,.85],.9],green:[[.9,1,.85],[1.15,1.1,.8],.8],sakura:[[1,.97,.98],[1.02,1,1],.7],bamboo:[[.95,1.02,.8],[1.15,1.08,.85],.9],shrub:[[.8,.9,.75],[1.15,1.05,.8],.6],azalea:[[.8,.95,.75],[1,1,.8],.5],fern:[[.7,.82,.55],[1.1,.95,.6],.8],susuki:[[1,.95,.85],[1.1,1.02,.9],.8],lily:[[1,1,1],[1.05,1,1],.6]};for(let n in t.meta.inst){let[r,a]=t.meta.inst[n],l=t.arr(r),c=n.replace(/\d+$/,""),o=[],u=this.e.q<2&&(this.e.q?/^(fern|lily|susuki)/:/^(fern|lily|susuki|rs)/).test(n),h=(m,g,_,y)=>{let v=new wi;for(let N in m.attributes)v.setAttribute(N,m.attributes[N]);v.setIndex(m.index);let S=new ei(new Float32Array(a*4),4),M=new ei(new Float32Array(a*4),4),x=new ei(new Float32Array(a),1);x.setUsage(ii),v.setAttribute("aF",x),S.setUsage(ii),M.setUsage(ii),v.setAttribute("aI0",S),v.setAttribute("aI1",M),v.instanceCount=0;let w=this.add(v,g,u?null:_);w.frustumCulled=!1,this.groups[this.groups.length-1].d&&(this.groups[this.groups.length-1].d.frustumCulled=!1),o.push({ig:v,b0:S,b1:M,b2:x})};if(/^(rk|rs|bo|rf|cl)/.test(n)){let m=e.geo(n);if(!m)continue;h(m,this.m("rock",()=>Ue({v:vd,f:Z_,u:zt,shq:this.e.Q.shq})),this.m("rockD",()=>Ni({v:vd,u:zt}))),this.sp.push({src:l,n:a,parts:o,r:m.userData.r,h:m.userData.h});continue}let f=e.geo(n+"_w"),d=e.geo(n+"_l"),p=(d||f).userData.h,A=i[c]||[[1,1,1],[1,1,1],.5];f&&h(f,this.m("wood"+n,()=>Ue({v:_d,f:J_,shq:this.e.Q.shq,u:Object.assign({uTree:{value:p},uBark:{value:f.userData.layer}},zt)})),this.m("woodD"+n,()=>Ni({v:xd(_d),u:{uTree:{value:p},uShZ:zt.uShZ}}))),d&&h(d,this.m("leaf"+n,()=>Ue({v:gd,f:X_,shq:this.e.Q.shq,side:de,a2c:!0,u:Object.assign({uTree:{value:p},uTintA:{value:new Ea(...A[0])},uTintB:{value:new Ea(...A[1])},uTrans:{value:A[2]},uSpr:{value:/^(shrub|azalea)/.test(n)?1:0}},zt)})),this.m("leafD"+n,()=>Ni({v:xd(gd),f:Y_,side:de,u:{uTree:{value:p},uFol:zt.uFol,uShZ:zt.uShZ}}))),this.sp.push({src:l,n:a,parts:o,r:(d||f).userData.r,h:p,tree:p>2||c==="bamboo",fd:new Float32Array(a),ix:new Int32Array(a),k:0,on:0})}this.lastC=null}cull(t,e,i){if(!i&&this.lastC&&this.lastC.distanceToSquared(e)<.64)return;this.lastC=(this.lastC||new Ea).copy(e);let n=new ji,r=mt.uSunDir.value;for(let a of this.sp){let l=0,c=a.src;for(let o=0;o<a.n;o++){let u=o*8,h=c[u+4],f=a.h*h*.5;n.center.set(c[u],c[u+1]+f,c[u+2]),n.radius=Math.hypot(f,a.r*h)+1;let d=t.intersectsSphere(n);if(!d){let p=Math.min(14,a.h*h/Math.max(.25,r.y));n.center.set(c[u]-r.x*p*.5,c[u+1]+f-r.y*p*.5,c[u+2]-r.z*p*.5),n.radius=p*.5+a.r*h,d=a.h>1.2&&t.intersectsSphere(n)}if(d){for(let p of a.parts){let A=p.b0.array,m=p.b1.array,g=l*4;A[g]=c[u],A[g+1]=c[u+1],A[g+2]=c[u+2],A[g+3]=c[u+3],m[g]=h,m[g+1]=c[u+5],m[g+2]=c[u+6],m[g+3]=c[u+7],a.fd&&(p.b2.array[l]=a.fd[o])}a.ix&&(a.ix[l]=o),l++}}a.k=l;for(let o of a.parts)o.ig.instanceCount=l,o.b0.clearUpdateRanges(),o.b1.clearUpdateRanges(),o.b0.addUpdateRange(0,l*4),o.b1.addUpdateRange(0,l*4),o.b0.needsUpdate=o.b1.needsUpdate=!0,a.fd&&(o.b2.needsUpdate=!0)}for(let a of[this.gr,this.lt]){if(!a)continue;let l=a.S,c=0,o=Math.round(e.x/l),u=Math.round(e.z/l),h=a.nx,f=a.nz;for(let d=-f;d<=f;d++)for(let p=-h;p<=h;p++){let A=(o+p)*l,m=(u+d)*l;if(n.center.set(A+l/2,this.hAt(A+l/2,m+l/2),m+l/2),n.radius=l,!!t.intersectsSphere(n)&&(a===this.gr?this.hasGrass(A,m,l):this.hasLeaf(A,m,l))&&(a.o.array[c*2]=A,a.o.array[c*2+1]=m,c++,c>=a.max))break}a.ig.instanceCount=c,a.o.needsUpdate=!0}}fade(t,e,i,n){for(let r of this.sp){if(!r.tree)continue;let a=0,l=r.src;for(let c=0;c<r.k;c++){let o=r.ix[c],u=o*8,h=l[u+4],f=r.h*h,d=r.r*h,p=l[u],A=l[u+1],m=l[u+2],g=0;for(let v=0;v<t.length;v+=4){let S=t[v],M=t[v+1],x=t[v+2],w=e.y-M,N=Math.max(.02,(A+f*.16-M)/w),B=Math.min(1,(A+f-M)/w);if(B<=N)continue;let F=S+(e.x-S)*N,R=x+(e.z-x)*N,O=(e.x-S)*(B-N),I=(e.z-x)*(B-N),z=Math.min(1,Math.max(0,((p-F)*O+(m-R)*I)/(O*O+I*I+1e-6))),H=Math.hypot(p-F-O*z,m-R-I*z),D=d*.98+.75+(r.fd[o]>.5?.55:0);if(H<D&&t[v+3]>.3){g=1;break}}let _=r.fd[o];if(_===g)continue;let y=n?g:_+(g-_)*(1-Math.exp(-i*(g>_?8:3.2)));Math.abs(y-g)<.004&&(y=g),r.fd[o]=y;for(let v of r.parts)v.b2.array[c]=y;a=1}if(a)for(let c of r.parts)c.b2.clearUpdateRanges(),c.b2.addUpdateRange(0,r.k),c.b2.needsUpdate=!0}}hasGrass(t,e,i){let n=this.pk.arr(this.pk.meta.misc),r=this.map,a=l=>Math.round((l+r.margin*us)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),u=a(e+l);if(o>=0&&u>=0&&o<this.nx&&u<this.ny&&n[(u*this.nx+o)*4+1]>12)return!0}return!1}hasLeaf(t,e,i){let n=this.leaf,r=this.map,a=l=>Math.round((l+r.margin*us)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),u=a(e+l);if(o>=0&&u>=0&&o<this.nx&&u<this.ny&&n[u*this.nx+o]>6)return!0}return!1}buildGrass(){let t=this.e.Q;if(!t.grass){this.gr=null;return}let e=2.4,i=9,n=Math.round(t.grass*e*e/i),r=2,a=[],l=[],c=[],o=[],u=7,h=()=>(u=u*16807%2147483647)/2147483647,f=0,d=[];for(let _=0;_<n;_++){let y=null,v=-1;for(let S=0;S<6;S++){let M=h()*e,x=h()*e,w=9;for(let N of d){let B=Math.min(Math.abs(M-N[0]),e-Math.abs(M-N[0])),F=Math.min(Math.abs(x-N[1]),e-Math.abs(x-N[1]));w=Math.min(w,B*B+F*F)}w>v&&(v=w,y=[M,x])}d.push(y)}for(let _ of d){let y=h(),v=.55+.55*h();for(let S=0;S<i;S++){let M=h()*6.283,x=Math.sqrt(h())*.115,w=Math.cos(M)*x,N=Math.sin(M)*x,B=h(),F=h(),R=(I,z)=>{a.push(I,z,0),l.push(w,N,B,F),c.push(_[0],_[1],y,v)};for(let I=0;I<r;I++){let z=I/r;R(-1,z),R(1,z)}R(0,1);for(let I=0;I<r-1;I++){let z=f+I*2;o.push(z,z+1,z+2,z+1,z+3,z+2)}let O=f+(r-1)*2;o.push(O,O+1,O+2),f+=r*2+1}}let p=new wi;p.setAttribute("position",new Te(a,3)),p.setAttribute("aB",new Te(l,4)),p.setAttribute("aK",new Te(c,4)),p.setIndex(o);let A=420,m=new ei(new Float32Array(A*2),2);m.setUsage(ii),p.setAttribute("aO",m),p.instanceCount=0;let g=this.add(p,this.m("grass",()=>Ue({v:$_,f:yd,side:de,shq:0,u:Object.assign({uGH:{value:.27},uGS:{value:e},uGW:{value:Math.min(1.9,Math.sqrt(170/t.grass))}},zt)})),null);g.frustumCulled=!1,this.gr={ig:p,o:m,S:e,nx:9,nz:9,max:A}}buildLitter(t){if(this.lt=null,!t.meta.leaf||!(this.leaf=t.arr(t.meta.leaf)).some(A=>A>8))return;let i=2.4,n=Math.round([34,60,95,120][this.e.q??2]*i*i),r=11,a=()=>(r=r*16807%2147483647)/2147483647,l=[],c=[],o=[],u=[[0,0,-1],[-.52,.16,-.1],[.52,.16,-.1],[0,.02,1]];for(let A=0;A<n;A++){let m=[a()*i,a()*i,a(),a()];for(let _ of u)l.push(..._),c.push(...m);let g=A*4;o.push(g,g+1,g+3,g,g+3,g+2)}let h=new wi;h.setAttribute("position",new Te(l,3)),h.setAttribute("aB",new Te(c,4)),h.setIndex(o);let f=420,d=new ei(new Float32Array(f*2),2);d.setUsage(ii),h.setAttribute("aO",d),h.instanceCount=0;let p=this.add(h,this.m("litter",()=>Ue({v:j_,f:yd,side:de,shq:0,u:Object.assign({uGS:{value:i},uLS:this.uLS=this.uLS||{value:.042}},zt)})),null);p.frustumCulled=!1,this.lt={ig:h,o:d,S:i,nx:9,nz:9,max:f}}buildWater(t){let e=t.arr(t.meta.misc),i=this.nx,n=this.ny,r=zt.uWater.value.x,a=-this.map.margin*us,l=[],c=[],o=new Int32Array(i*n).fill(-1),u=(d,p)=>{let A=p*i+d;return o[A]<0&&(o[A]=l.length/3,l.push(a+(d*2+.5)*.2,r,a+(p*2+.5)*.2)),o[A]},h=2;for(let d=0;d+h<n;d+=h)for(let p=0;p+h<i;p+=h){let A=0;for(let v=0;v<=h;v++)for(let S=0;S<=h;S++)e[((d+v)*i+p+S)*4+3]>6&&this.hf[(d+v)*i+p+S]<r+.05&&(A=1);if(!A)continue;let m=u(p,d),g=u(p+h,d),_=u(p,d+h),y=u(p+h,d+h);c.push(m,_,g,g,_,y)}if(this.water=null,this.uFoam=this.uFoam||{value:.35},!c.length)return;let f=new Ve;f.setAttribute("position",new Te(l,3)),f.setIndex(c),f.computeBoundingSphere(),this.uFlow=this.uFlow||{value:new Ut(0,1,.35,1)},this.water=this.add(f,this.m("water",()=>Ue({v:tx,f:ex,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,u:Object.assign({uFlow:this.uFlow,uFoam:this.uFoam},zt)})),null,2)}buildFall(t){this.fall=null,zt.uFall.value.w=0;let e=t.meta.fall;if(!e)return;let[i,n,r,a]=e,l=(r-i)/2,c=[],o=[],u=[],h=[],f=14,d=[];for(let y=n-7;y<n-1;y+=.6)d.push(y);for(let y=n-1;y<=a+.35;y+=.1)d.push(y);let p=d.length,A=0,m=zt.uWater.value.x,g=d.map(y=>{let v=0;for(let S=-2;S<=2;S++)v=Math.max(v===0?-9:v,this.hAt((i+r)/2+.35*Math.sin(y*.9)+S*l*.3,y));return v});for(let y=0;y<4;y++)for(let v=1;v<p-1;v++)g[v]=Math.max(g[v],(g[v-1]+g[v+1])/2);for(let y=0;y<p;y++){let v=d[y];y&&(A+=Math.hypot(v-d[y-1],g[y]-g[y-1]));let S=g[Math.max(0,y-1)],M=g[Math.min(p-1,y+1)],x=d[Math.min(p-1,y+1)]-d[Math.max(0,y-1)],w=Math.hypot(S-M,x),N=x/w,B=(S-M)/w,F=l*(.8+.16*Math.min(1,Math.max(0,(v-n)/(a-n))));for(let R=0;R<=f;R++){let O=R/f*2-1;c.push((i+r)/2+.35*Math.sin(v*.9)+O*F,Math.max(g[y]+.13*(1-O*O*.7),m+0),v+B*.05),o.push(O*.25,N,B),u.push((O+1)*l*.9,A)}}for(let y=0;y<p-1;y++)for(let v=0;v<f;v++){let S=y*(f+1)+v;h.push(S,S+f+1,S+1,S+1,S+f+1,S+f+2)}let _=new Ve;_.setAttribute("position",new Te(c,3)),_.setAttribute("normal",new Te(o,3)),_.setAttribute("uv",new Te(u,2)),_.setIndex(h),_.computeBoundingSphere(),this.add(_,this.m("fall",()=>Ue({v:ix,f:nx,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,side:de,u:Object.assign({uFW:{value:l*1.8}},zt)})),null,3),this.fall={x:(i+r)/2+.1,z:a+.05,w:l*.9,y:m,z0:n},zt.uFall.value.set(this.fall.x,this.fall.z,this.fall.w,1)}dispose(){for(let t of this.groups)if(this.scene.remove(t.a),t.d&&this.sh.remove(t.d),t.g){let e=t.g;e.isInstancedBufferGeometry&&(e.deleteAttribute("aI0"),e.deleteAttribute("aI1"),e.deleteAttribute("aF"))}this.groups=[];for(let t of this.tex||[])t.dispose();this.tex=[];for(let t in this.mats)this.mats[t].dispose();this.mats={},this.sp=[],this.gr=null}};var fs=X,Sd=[{name:"Low",px:960*540,msaa:0,sm:1024,shq:0,tq:0,grass:40,bloom:4,rays:0,ao:0,parts:.5},{name:"Medium",px:1280*720,msaa:4,sm:2048,shq:1,tq:0,grass:90,bloom:5,rays:10,ao:0,parts:.8},{name:"High",px:1920*1080,msaa:4,sm:2048,shq:1,tq:1,grass:170,bloom:6,rays:14,ao:1,parts:1},{name:"Ultra",px:3840*2160,msaa:4,sm:4096,shq:1,tq:1,grass:240,bloom:6,rays:24,ao:1,parts:1}],sx="precision highp float; in vec3 position; out vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ds=(s,t,e={})=>new cn(Object.assign({glslVersion:Nn,vertexShader:sx,fragmentShader:`precision highp float; precision highp sampler2D; precision highp sampler2DShadow; in vec2 vU; out vec4 oCol;
`+s,uniforms:t,depthTest:!1,depthWrite:!1},e)),ul=class{constructor(t,e,i="assets3d/"){this.base=i,this.q=e,this.Q=Sd[e];let n=this.r=new sl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});n.autoClear=!1,n.outputColorSpace=bn,n.info.autoReset=!1,n.shadowMap.enabled=!1,n.debug.checkShaderErrors=!!window.KG_DEV,this.cam=new xi(28,16/9,2,140),this.focus=new fs,this.ndcTmp=new fs,this.fr=new Tn,this.scam=new Er(-20,20,20,-20,1,90),this.tri=new fe(new Ve().setAttribute("position",new be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null),this.tri.frustumCulled=!1,this.fscene=new Fi,this.fscene.add(this.tri),this.fcam=new Ds,this.scale=1,this.pp={bloom:.55,bloomThr:1.1,expo:1,sat:1,contrast:1,tint:new fs(1,1,1),shadowTint:new fs(0,0,0),vig:.35,grain:.5,rays:1,dof:0,dofFocus:25,hurt:0,sneak:0,pause:0,fade:0,sharpen:.35,white:0},this.uNight={value:0},this.uKeep={value:new Ut},this.uZen={value:new Ot},this.uHz={value:new Ot},this.hook=[],this.sil=new Fi,this.sil.matrixWorldAutoUpdate=!1,this.extra=new Fi,this.extra.matrixWorldAutoUpdate=!1,this.extraSh=new Fi,this.extraSh.matrixWorldAutoUpdate=!1,this.fxs=new Fi,this.fxs.matrixWorldAutoUpdate=!1}async load(t=()=>{}){let e=this.kt=new On().setTranscoderPath("vendor/basis/").detectSupport(this.r);e.setWorkerLimit(3);let i=0,n=62,r=()=>t(++i/n),a=async(B,F={})=>{let R=await(await fetch(this.base+B)).blob(),O=await createImageBitmap(R,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),I=new ri(O);return I.wrapS=I.wrapT=F.clamp?vi:wn,I.generateMipmaps=!0,I.minFilter=ai,I.magFilter=Ce,I.anisotropy=F.an||1,I.flipY=!1,I.premultiplyAlpha=!1,I.needsUpdate=!0,r(),I},l=["moss","dirt","litter","leaves","mud","gravel","burn","flag","river","rock","cobble","tan"],c=["plankdark","hinoki","plaster","thatch","reed","tile","tatami","mosswall","castle","bark","sakura","bamboo","rock","boards","linen","cedar"],o=this.q===0?1:0,u=async(B,F,R)=>{let O=await Promise.all(F.map((D,k)=>e.loadAsync(`${this.base}tex/${B}${String(k).padStart(2,"0")}_${D}_${R}.ktx2`).then(U=>(r(),U)))),I=[],z=O[0].mipmaps.length;for(let D=o;D<z;D++){let k=O[0].mipmaps[D],U=k.data.byteLength,q=new Uint8Array(U*O.length);O.forEach((W,tt)=>{let lt=W.mipmaps[D].data;q.set(new Uint8Array(lt.buffer,lt.byteOffset,lt.byteLength),tt*U)}),I.push({data:q,width:k.width,height:k.height})}let H=new Ts(I,I[0].width,I[0].height,O.length,O[0].format,Gt);return H.wrapS=H.wrapT=wn,H.minFilter=ai,H.magFilter=Ce,H.anisotropy=this.q>0?4:1,H.needsUpdate=!0,O.forEach(D=>D.dispose()),H},[h,f,d,p,A,m,g,_,y,v,S,M,x,w,N]=await Promise.all([a("noise.png"),a("water.png",{an:4}),a("foliage_c.webp",{clamp:1,an:4}),a("foliage_n.webp",{clamp:1,an:2}),a("chardet.png"),a("signs.webp",{clamp:1,an:4}),cs(this.base+"props.kgp").catch(()=>null),cs(this.base+"flora.kgp"),cs(this.base+"clips.kgp"),cs(this.base+"chars.kgp").catch(()=>null),cs(this.base+"beasts.kgp"),u("g",l,"c"),u("g",l,"n"),u("b",c,"c"),u("b",c,"n")]);mt.uNoise.value=h,zt.uWat.value=f,zt.uFol.value=d,zt.uSign.value=m,this.props=g,zt.uFoln.value=p,zt.uG.value=M,zt.uGn.value=x,zt.uB.value=w,zt.uBn.value=N,this.flora=_,this.clips=y,this.chars=v,this.beasts=S,this.cdet=A,this.world=new hl(this),e.dispose()}setQ(t){this.q=t,this.Q=Sd[t],this.free(),this.resize(this.w,this.h,this.dpr),this.world&&this.world.pk&&this.world.build(this.world.pk)}free(){for(let t of["rt","rt1","rtShaft","rtShaft2","rtAO","rtAO2","shRT","rtD","rtD2"])this[t]&&(this[t].depthTexture&&this[t].depthTexture.dispose(),this[t].dispose(),this[t]=null);(this.bl||[]).forEach(t=>t.dispose()),this.bl=null}resize(t,e,i=1){this.w=t,this.h=e,this.dpr=i;let n=t*e*i*i,r=Math.min(1,Math.sqrt(this.Q.px/n))*this.scale,a=Math.max(64,Math.round(t*i*r)),l=Math.max(64,Math.round(e*i*r));this.r.setPixelRatio(1),this.r.setSize(a,l,!1),this.r.domElement.style.width=t+"px",this.r.domElement.style.height=e+"px",this.W=a,this.H=l,this.free();let c=ze,o={type:c,format:Me,minFilter:Ce,magFilter:Ce,depthBuffer:!1},u=new Vi(a,l,Ii);this.rt=new Ge(a,l,{...o,depthBuffer:!0,samples:this.Q.msaa,depthTexture:u}),this.bl=[];let h=a,f=l;for(let A=0;A<this.Q.bloom;A++)h=Math.max(2,h>>1),f=Math.max(2,f>>1),this.bl.push(new Ge(h,f,o));if(this.Q.rays&&(this.rtShaft=new Ge(a>>2,l>>2,o),this.rtShaft2=new Ge(a>>2,l>>2,o)),this.Q.ao){let A={...o,type:Gt,format:Me};this.rtAO=new Ge(a>>1,l>>1,A),this.rtAO2=new Ge(a>>1,l>>1,A)}this.rtD=new Ge(a>>1,l>>1,o),this.rtD2=new Ge(a>>1,l>>1,o);let d=this.Q.sm,p=new Vi(d,d,Ii);p.compareFunction=ma,p.minFilter=p.magFilter=Ce,this.shRT=new Ge(d,d,{depthTexture:p,depthBuffer:!0,minFilter:Ne,magFilter:Ne}),mt.uShadow.value=p,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),mt.uRes.value.set(a,l),this.initPost()}setCam(t,e,i,n,r){this.pitch=i;let a=this.cam,l=i*Math.PI/180,c=n*Math.PI/180;a.fov=r,a.position.set(t.x+Math.sin(c)*Math.cos(l)*e,t.y+Math.sin(l)*e,t.z+Math.cos(c)*Math.cos(l)*e),a.lookAt(t),a.near=Math.max(.3,e*.12),a.far=e*3.2+30,a.updateProjectionMatrix(),a.updateMatrixWorld(!0),this.focus.copy(t),this.dist=e,mt.uCam.value.copy(a.position),mt.uFog.value.z=e,this.fr.setFromProjectionMatrix(new me().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse))}project(t,e,i,n={}){let r=this.ndcTmp.set(t,e,i).project(this.cam);return n.x=r.x*.5+.5,n.y=.5-r.y*.5,n.z=r.z,n}fitShadow(){let t=mt.uSunDir.value,e=this.cam,i=[],n=new fs;for(let[m,g]of[[-1,-1],[1,-1],[-1,1],[1,1]]){n.set(m,g,.5).unproject(e).sub(e.position).normalize();let _=this.focus.y,y=n.y<-.05?(_-e.position.y)/n.y:this.dist*2;y=Math.min(y,this.dist*1.75),i.push(n.clone().multiplyScalar(y).add(e.position))}let r=new fs;i.forEach(m=>r.add(m)),r.multiplyScalar(.25);let a=0;i.forEach(m=>a=Math.max(a,m.distanceTo(r))),a=Math.ceil((a+2.5)*2)/2;let l=this.scam;l.up.set(0,0,-1),l.position.copy(r).addScaledVector(t,45),l.lookAt(r),l.updateMatrixWorld(!0);let c=2*a/this.Q.sm,o=r.clone().applyMatrix4(l.matrixWorldInverse),u=o.x-Math.round(o.x/c)*c,h=o.y-Math.round(o.y/c)*c,f=new me().extractRotation(l.matrixWorld),d=new fs(0,0,0).applyMatrix4(l.matrixWorldInverse),p=d.x-Math.round(d.x/c)*c,A=d.y-Math.round(d.y/c)*c;l.position.add(new fs(p,A,0).applyMatrix4(f)),l.left=l.bottom=-a,l.right=l.top=a,l.near=1,l.far=90,l.updateProjectionMatrix(),l.updateMatrixWorld(!0),mt.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0016,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),mt.uShP.value.x=1/this.Q.sm,mt.uShP.value.y=Math.max(.03,c*1.6)}initPost(){let t=this.pp,e={value:null},i={value:this.rt.depthTexture};this.mDown=ds("uniform sampler2D t; uniform vec2 px; uniform float thr; void main(){ vec3 a=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; vec3 b=texture(t,vU+px*vec2(-2.,0.)).rgb+texture(t,vU+px*vec2(2.,0.)).rgb+texture(t,vU+px*vec2(0.,2.)).rgb+texture(t,vU+px*vec2(0.,-2.)).rgb; vec3 c=a*.17+b*.05+texture(t,vU).rgb*.12; if(thr>0.){ c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); float k=max(l-thr*.5,0.); k=min(k,thr)*min(k,thr)/(2.*thr+1e-3); c*=max(k,l-thr)/max(l,1e-3); } oCol=vec4(c,1.); }",{t:e,px:{value:new $t},thr:{value:0}}),this.mUp=ds("uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture(t,vU).rgb*4.; c+=(texture(t,vU+px*vec2(-1.,0.)).rgb+texture(t,vU+px*vec2(1.,0.)).rgb+texture(t,vU+px*vec2(0.,1.)).rgb+texture(t,vU+px*vec2(0.,-1.)).rgb)*2.; c+=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; oCol=vec4(c/16.*k,1.); }",{t:e,px:{value:new $t},k:{value:1}},{blending:Ls,transparent:!0});let n={value:new me};this.mShaft=ds(`uniform sampler2D d; uniform highp sampler2DShadow uShadow; uniform mat4 inv,uShM; uniform vec3 uCam,uSunDir; uniform float uTime; uniform vec4 uWind,uCloud; uniform sampler2D uNoise; uniform float n0; uniform vec2 yr; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
      void main(){ float z=texture(d,vU).r; vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); vec3 e=q.xyz/q.w; vec3 dir=e-uCam; float L=length(dir); dir/=L; float t0=max(0.,(yr.y-uCam.y)/min(dir.y,-1e-3)); float t1=min(L,(yr.x-uCam.y)/min(dir.y,-1e-3)); float a=0.; float w=0.; float j=ign(gl_FragCoord.xy); if(t1>t0){ for(float i=0.;i<n0;i++){ float t=mix(t0,t1,(i+j)/n0); vec3 p=uCam+dir*t; vec3 c=(uShM*vec4(p,1.)).xyz; float s=(c.z<1.&&all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.))))?texture(uShadow,c):1.; vec2 cp=p.xz-uSunDir.xz*(p.y/uSunDir.y); s*=uCloud.w>0.?holesAt(cp)*1.5:1.; float dn=.35+1.3*texture(uNoise,p.xz*.045+vec2(p.y*.06,0.)-uWind.xy*uTime*.012).g; float hf=exp(-max(p.y,0.)*.10); a+=s*dn*hf; w+=1.; } a=a/w*(t1-t0); } oCol=vec4(a*.1); }`,{d:i,inv:n,uShadow:mt.uShadow,uShM:mt.uShM,uCam:mt.uCam,uSunDir:mt.uSunDir,uTime:mt.uTime,uWind:mt.uWind,uCloud:mt.uCloud,uNoise:mt.uNoise,n0:{value:this.Q.rays},yr:{value:new $t(0,9)}}),this.mBlur=ds("uniform sampler2D t; uniform vec2 px; void main(){ vec4 c=texture(t,vU)*.204; c+=(texture(t,vU+px*1.407)+texture(t,vU-px*1.407))*.304; c+=(texture(t,vU+px*3.294)+texture(t,vU-px*3.294))*.094; oCol=c; }",{t:e,px:{value:new $t}}),this.mAO=ds(`uniform sampler2D d; uniform mat4 inv,vp; uniform vec3 uCam; uniform vec2 px; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } vec3 wp(vec2 u){ vec4 q=inv*vec4(u*2.-1.,texture(d,u).r*2.-1.,1.); return q.xyz/q.w; }
      void main(){ vec3 p=wp(vU); vec3 a=wp(vU+vec2(px.x,0.))-p,a2=p-wp(vU-vec2(px.x,0.)),b=wp(vU+vec2(0.,px.y))-p,b2=p-wp(vU-vec2(0.,px.y)); if(dot(a2,a2)<dot(a,a)) a=a2; if(dot(b2,b2)<dot(b,b)) b=b2; vec3 n=normalize(cross(a,b)); float r0=.55; float D=distance(p,uCam); float rs=r0/(D*.5)*1.; float j=ign(gl_FragCoord.xy)*6.283; float o=0.; for(int i=0;i<10;i++){ float f=(float(i)+.5)/10.; float an=j+f*6.283*2.4; vec2 u=vU+vec2(cos(an),sin(an)*px.y/px.x)*rs*sqrt(f)*.5; vec3 v=wp(u)-p; float dd=dot(v,v); o+=max(0.,dot(v,n)/sqrt(dd+1e-4)-.12)*smoothstep(r0*r0*2.6,0.,dd); } o=1.-min(1.,o/10.*1.9); oCol=vec4(o,fract(D),0.,1.); }`,{d:i,inv:n,vp:{value:new me},uCam:mt.uCam,px:{value:new $t}}),this.mCoc=ds("uniform sampler2D t,d; uniform float n,f,foc,amt; void main(){ float z=texture(d,vU).r; float l=n*f/(f-z*(f-n)); float c=clamp((l-foc)/foc*amt,-1.,1.); vec3 k=min(texture(t,vU).rgb,vec3(12.)); oCol=vec4(k,c); }",{t:e,d:i,n:{value:1},f:{value:10},foc:{value:10},amt:{value:1}}),this.mBok=ds("uniform sampler2D t; uniform vec2 px; void main(){ vec4 a=texture(t,vU); float c0=a.a, k0=abs(c0), W=max(k0,.02), sp=0.; vec3 q=a.rgb*W; for(int i=1;i<30;i++){ float r=sqrt(float(i)/30.)*5.6; float an=float(i)*2.39996; vec4 s=texture(t,vU+vec2(cos(an),sin(an))*r*px); float ks=abs(s.a), bh=smoothstep(.0,.07,s.a-c0), w=mix(ks,min(ks,k0),bh); q+=s.rgb*w; W+=w; sp+=(1.-bh)*max(0.,-s.a); } float A=max(k0,sp/29.); oCol=vec4(q/W*A,A); }",{t:e,px:{value:new $t}});let r=this.uF={t:{value:null},b:{value:null},sh:{value:null},ao:{value:null},dof:{value:null},d:i,px:{value:new $t(1/this.W,1/this.H)},uTime:mt.uTime,uSunCol:mt.uSunCol,k:{value:new Ut},g:{value:new Ut},tint:{value:t.tint},stint:{value:t.shadowTint},k2:{value:new Ut},k3:{value:new Ut},n:{value:1},f:{value:10},foc:{value:new $t(10,0)},uHeroS:mt.uHeroS,uNear:mt.uNear};this.mFin=ds(`uniform sampler2D t,b,sh,ao,dof,d; uniform vec2 px; uniform float uTime,n,f; uniform vec2 foc; uniform vec3 uSunCol,tint,stint; uniform vec4 k,g,k2,k3,uHeroS; uniform float uNear;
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
        c+=(h12(gl_FragCoord.xy+fract(uTime)*vec2(191.,73.))-.5)*g.z*.035*(1.-l*.6); c=mix(c,vec3(0.),g.w); c=mix(c,vec3(1.),k3.y); oCol=vec4(clamp(c,0.,1.),1.); }`,r,{defines:Object.assign({},this.Q.rays?{RAYS:1}:{},this.Q.ao?{AO:1}:{})})}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.fscene,this.fcam)}mkSky(){let t=Ue({u:{uInv:{value:new me},uNight:this.uNight,uKeep:this.uKeep,uZen:this.uZen,uHz:this.uHz},v:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 a=uInv*vec4(position.xy,1.,1.); vD=a.xyz/a.w-uCam; gl_Position=vec4(position.xy,1.,1.); }",f:`in vec3 vD; uniform float uNight; uniform vec4 uKeep; uniform vec3 uZen, uHz;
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
        oCol=vec4(c,1.); }`,depthWrite:!1}),e=new Ve;e.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3)),this.skyM=new fe(e,t),this.skyM.frustumCulled=!1,this.skyS=new Fi,this.skyS.add(this.skyM)}render(t){let e=this.r,i=this.world,n=this.pp,r=this.Q;e.info.reset(),mt.uTime.value+=t,this.fitShadow(),i.cull(this.fr,this.focus,!1),e.setRenderTarget(this.shRT),e.setClearColor(16777215,1),e.clear(!0,!0,!1),e.render(i.sh,this.scam),e.render(this.extraSh,this.scam);let a=mt.uFogCol.value;e.setRenderTarget(this.rt),e.setClearColor(new Ot(a.r,a.g,a.b),1),e.clear(!0,!0,!1),e.render(this.extra,this.cam),e.render(i.scene,this.cam),this.pitch<34&&this.skyOn!==!1&&(this.skyS||this.mkSky(),this.skyM.material.uniforms.uInv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert(),e.render(this.skyS,this.cam)),e.render(this.sil,this.cam),e.render(this.fxs,this.cam);let l=this.mShaft.uniforms.inv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert(),c=this.rt.texture;if(r.rays&&n.rays>.001){this.mShaft.uniforms.yr.value.set(this.focus.y-1.2,this.focus.y+8),this.pass(this.mShaft,this.rtShaft);let m=this.mBlur.uniforms;m.t.value=this.rtShaft.texture,m.px.value.set(1/this.rtShaft.width,0),this.pass(this.mBlur,this.rtShaft2),m.t.value=this.rtShaft2.texture,m.px.value.set(0,1/this.rtShaft.height),this.pass(this.mBlur,this.rtShaft)}if(r.ao){let A=this.mAO.uniforms;A.inv.value.copy(l),A.px.value.set(1/this.W,1/this.H),this.pass(this.mAO,this.rtAO);let m=this.mBlur.uniforms;m.t.value=this.rtAO.texture,m.px.value.set(.8/this.rtAO.width,0),this.pass(this.mBlur,this.rtAO2),m.t.value=this.rtAO2.texture,m.px.value.set(0,.8/this.rtAO.height),this.pass(this.mBlur,this.rtAO)}if(n.dof>.01){let A=this.mCoc.uniforms;A.t.value=c,A.n.value=this.cam.near,A.f.value=this.cam.far,A.foc.value=n.dofFocus,A.amt.value=n.dof*3,this.pass(this.mCoc,this.rtD);let m=this.mBok.uniforms;m.t.value=this.rtD.texture,m.px.value.set(1/this.rtD.width,1/this.rtD.height).multiplyScalar(this.H/720),this.pass(this.mBok,this.rtD2)}let o=this.mDown.uniforms,u=this.mUp.uniforms,h=c,f=this.W,d=this.H;this.bl.forEach((A,m)=>{o.t.value=h,o.px.value.set(1/f,1/d),o.thr.value=m?0:n.bloomThr,this.pass(this.mDown,A),h=A.texture,f=A.width,d=A.height});for(let A=this.bl.length-1;A>0;A--)u.t.value=this.bl[A].texture,u.px.value.set(1/this.bl[A].width,1/this.bl[A].height),u.k.value=.9,this.pass(this.mUp,this.bl[A-1]);let p=this.uF;p.n.value=this.cam.near,p.f.value=this.cam.far,p.foc.value.set(n.dofFocus,n.dof*3),p.t.value=c,p.b.value=this.bl[0].texture,p.sh.value=this.rtShaft&&this.rtShaft.texture,p.ao.value=this.rtAO&&this.rtAO.texture,p.dof.value=this.rtD2.texture,p.px.value.set(1/this.W,1/this.H),p.k.value.set(n.expo,n.bloom/this.bl.length*2.2,n.vig,0),p.g.value.set(n.sat,n.contrast,n.grain,n.fade),p.k2.value.set(n.hurt,n.sneak,n.pause,n.rays*.03*(this.haze==null?1:this.haze)),p.k3.value.set(n.dof>.01?1:0,n.white,n.sharpen,.85),this.pass(this.mFin,null)}};var Xt=(s,t=1)=>{let e=new Ot(s);return e.multiplyScalar(t),e},kn=(s,t)=>{let e=s*Math.PI/180,i=t*Math.PI/180;return new X(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i))},fl={forest:{sun:kn(-98,42),sunC:Xt("#ffd9a6",6.2),sky:Xt("#9dbbe8",1.5),hor:Xt("#cfc8ba",1.05),gnd:Xt("#7a6242",.62),fog:Xt("#c9bfae",.62),fd:[.0035,.16,.8],cloud:.22,rays:.8,expo:1.12,sat:1.02,con:1.04,tint:[1.02,1,.97],st:[.01,.004,.018],wind:[.86,.5,.55],gA:"#2c3614",gB:"#7f8036",moss:[.075,.085,.03,.5],bloom:.5,vig:.38,flow:[0,1,.3,.8],rap:.1,foam:.3},grove:{sun:kn(128,46),sunC:Xt("#b9ccf2",2.5),sky:Xt("#5c78a6",1.12),hor:Xt("#5a7288",.78),gnd:Xt("#36423a",.6),fog:Xt("#3d5266",.34),fd:[.014,.18,.6],cloud:.35,rays:1.5,expo:1.35,sat:.95,con:1.05,tint:[.98,1,1.04],st:[0,.006,.014],wind:[.7,.7,.35],gA:"#16240f",gB:"#48602c",moss:[.05,.085,.03,.8],bloom:.75,vig:.45},village:{sun:kn(-122,30),sunC:Xt("#ffc496",5.4),sky:Xt("#98a6d2",2),hor:Xt("#bcaaa8",1.25),gnd:Xt("#66554a",.8),fog:Xt("#a39a9c",.55),fd:[.0075,.13,.6],cloud:.4,rays:.6,expo:1.34,sat:.95,con:1.07,tint:[1,.99,.98],st:[.012,.002,.016],wind:[.9,.3,.7],gA:"#262510",gB:"#6d6236",moss:[.075,.085,.035,.4],bloom:.6,vig:.45,flow:[1,.2,.15,.6],rap:0},town:{zen:Xt("#6d93c0",.72),hz:Xt("#f0dcc0",.92),sun:kn(-128,46),sunC:Xt("#ffe6c4",5.4),sky:Xt("#9cc0f0",1.55),hor:Xt("#dcdcd8",1.15),gnd:Xt("#8a7658",.66),fog:Xt("#c4d0d8",.72),fd:[.005,.12,.7],cloud:.32,rays:.5,expo:.95,sat:1.04,con:1.03,tint:[1,1,1],st:[0,.004,.014],wind:[.9,.35,.5],gA:"#2f3f14",gB:"#7f8a3a",moss:[.08,.1,.035,.45],bloom:.4,vig:.3,flow:[0,1,.1,.6],rap:0},pass:{sun:kn(112,50),sunC:Xt("#f4f4e6",3.6),sky:Xt("#aec4d2",1.45),hor:Xt("#b2c2c0",1.1),gnd:Xt("#5c6856",.6),fog:Xt("#a9bab9",.78),fd:[.011,.1,.9],cloud:.42,rays:1.1,expo:1.05,sat:.92,con:1.05,tint:[.97,1.01,1.01],st:[0,.008,.012],wind:[.5,.8,.5],gA:"#26361a",gB:"#667a3a",moss:[.06,.085,.03,.7],bloom:.5,vig:.36,flow:[-1,.05,.75,1.25],rap:.55,foam:.8},fortress:{keep:[-.17,.085,.15,1],sun:kn(-118,44),sunC:Xt("#bccbee",2.3),sky:Xt("#4c5f86",.74),hor:Xt("#565f74",.56),gnd:Xt("#302b2a",.42),fog:Xt("#2c3444",.3),fd:[.013,.15,.7],cloud:.4,rays:.9,expo:1.4,sat:.96,con:1.07,tint:[1,1,1.03],st:[0,.003,.012],wind:[.7,.6,.6],gA:"#1a2212",gB:"#4a5230",moss:[.05,.065,.03,.5],bloom:.8,vig:.46},castle:{keep:[.015,.165,.215,1],sun:kn(-115,42),sunC:Xt("#a8b6e6",1.1),sky:Xt("#7a6a78",1.15),hor:Xt("#8a6450",1),gnd:Xt("#4a2c20",.8),fog:Xt("#2a1c20",.28),fd:[.012,.2,.8],cloud:0,rays:.9,expo:1.35,sat:1,con:1.08,tint:[1.03,.99,.97],st:[.01,0,.01],wind:[.5,.5,.3],gA:"#1a1f12",gB:"#434a2c",moss:[.07,.08,.04,.4],bloom:.85,vig:.5},cave:{sun:kn(16,74),sunC:Xt("#cfe2ee",2.6),holes:8.2,sky:Xt("#587894",2.1),hor:Xt("#44586a",1.3),gnd:Xt("#2a2622",.5),fog:Xt("#101a24",.24),fd:[.03,.25,.6],cloud:0,rays:1.8,expo:2.12,sat:.95,con:1.06,tint:[.98,1,1.04],st:[0,.003,.01],wind:[.3,.3,.06],gA:"#141a10",gB:"#2c3420",moss:[.05,.07,.04,.25],bloom:.9,vig:.55,flow:[.3,.2,.05,.4],rap:0,wet:.6},spring:{zen:Xt("#6f9fd8",.95),hz:Xt("#ffe6d6",1.12),sun:kn(-115,42),sunC:Xt("#ffe4c4",5.6),sky:Xt("#a6c8f4",1.5),hor:Xt("#f0dce0",1.15),gnd:Xt("#7f8a58",.7),fog:Xt("#e6d6dc",.78),fd:[.007,.12,.8],cloud:.25,rays:.9,expo:1,sat:1.05,con:1,tint:[1.01,1,1],st:[.008,.002,.012],wind:[.9,.4,.45],gA:"#35501a",gB:"#8fae46",moss:[.09,.13,.04,.5],bloom:.55,vig:.26,flow:[1,.2,.2,.6],rap:0,leaf:[[.62,.36,.42],[.74,.58,.6],.021]}};function dl(s,t){mt.uSunDir.value.copy(s.sun),mt.uSunCol.value.copy(s.sunC),mt.uSky.value.copy(s.sky),mt.uHor.value.copy(s.hor),mt.uGnd.value.copy(s.gnd),mt.uFogCol.value.copy(s.fog),mt.uFog.value.set(s.fd[0],s.fd[1],0,s.fd[2]),mt.uCloud.value.set(s.holes||.05,s.cloud,0,s.holes?1:0),mt.uWind.value.set(...new $t(s.wind[0],s.wind[1]).normalize().toArray(),s.wind[2],0),mt.uWet.value=s.wet||0,zt.uGrassA.value.set(s.gA),zt.uGrassB.value.set(s.gB),zt.uMoss.value.set(...s.moss);let e=s.leaf||[[.3,.035,.012],[.42,.19,.03],.042];zt.uLeafA.value.setRGB(...e[0]),zt.uLeafB.value.setRGB(...e[1]),t.world.uLS&&(t.world.uLS.value=e[2]),zt.uWater.value.z=s.rap||0,t.uNight.value=s.sunC.b>s.sunC.r?1:0,t.skyOn=!s.holes,s.zen?(t.uZen.value.copy(s.zen),t.uHz.value.copy(s.hz)):(t.uZen.value.copy(s.sky).multiplyScalar(t.uNight.value?.3:.42),t.uHz.value.copy(s.fog).multiplyScalar(1.06)),t.uKeep.value.set(...s.keep||[0,0,0,0]);let i=t.pp;if(i.rays=s.rays,i.expo=s.expo,i.sat=s.sat,i.contrast=s.con,i.tint.set(...s.tint),i.shadowTint.set(...s.st),i.bloom=s.bloom,i.vig=s.vig,s.flow&&t.world.uFlow){let n=new $t(s.flow[0],s.flow[1]).normalize();t.world.uFlow.value.set(n.x,n.y,s.flow[2],s.flow[3]),t.world.uFoam&&(t.world.uFoam.value=s.foam==null?.3:s.foam)}}var{sin:rh,cos:ah,sqrt:zr,abs:cS,min:Hr,max:_l,PI:pl,atan2:hS,hypot:pn,exp:rx}=Math,Ki=(s,t,e)=>(e=Hr(1,_l(0,(e-s)/(t-s))),e*e*(3-2*e)),Oe=(s,t,e,i)=>t+(s-t)*rx(-e*i),ps=s=>(s=(s+pl)%(2*pl),s<0?s+pl:s-pl);function li(s,t,e,i,n,r){let a=e[i],l=e[i+1],c=e[i+2],o=e[i+3],u=n[r],h=n[r+1],f=n[r+2],d=n[r+3];s[t]=o*u+a*d+l*f-c*h,s[t+1]=o*h-a*f+l*d+c*u,s[t+2]=o*f+a*h-l*u+c*d,s[t+3]=o*d-a*u-l*h-c*f}function pi(s,t,e,i,n,r,a){let l=s[t],c=s[t+1],o=s[t+2],u=s[t+3],h=2*(c*n-o*i),f=2*(o*e-l*n),d=2*(l*i-c*e);r[a]=e+u*h+c*d-o*f,r[a+1]=i+u*f+o*h-l*d,r[a+2]=n+u*d+l*f-c*h}function ge(s,t,e,i){let n=rh(i/2),r=pn(s,t,e)||1;return[s/r*n,t/r*n,e/r*n,ah(i/2)]}function Al(s,t,e,i,n,r){let a=pn(s,t,e)||1,l=pn(i,n,r)||1;s/=a,t/=a,e/=a,i/=l,n/=l,r/=l;let c=s*i+t*n+e*r;if(c<-.9999){let p=0,A=-e,m=t;pn(A,m)<.1&&(p=e,A=0,m=-s);let g=pn(p,A,m);return[p/g,A/g,m/g,0]}let o=t*r-e*n,u=e*i-s*r,h=s*n-t*i,f=1+c,d=pn(o,u,h,f);return[o/d,u/d,h/d,f/d]}function oh(s,t,e){let i=s[0],n=s[1],r=s[2],a=t[0],l=t[1],c=t[2],o=e[0],u=e[1],h=e[2],f=i+l+h,d;return f>0?(d=.5/zr(f+1),[(c-u)*d,(o-r)*d,(n-a)*d,.25/d]):i>l&&i>h?(d=2*zr(1+i-l-h),[.25*d,(a+n)/d,(o+r)/d,(c-u)/d]):l>h?(d=2*zr(1+l-i-h),[(a+n)/d,.25*d,(u+c)/d,(o-r)/d]):(d=2*zr(1+h-i-l),[(o+r)/d,(u+c)/d,.25*d,(n-a)/d])}var wd=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],sh=s=>{let t=pn(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]};function Ca(s,t){let e=sh(s),i=t.slice(),n=i[0]*e[0]+i[1]*e[1]+i[2]*e[2];return i=sh([i[0]-e[0]*n,i[1]-e[1]*n,i[2]-e[2]*n]),oh(wd(e,i),e,i)}function lh(s,t,e,i,n,r,a){let l=n[r],c=n[r+1],o=n[r+2],u=n[r+3],h=e[i],f=e[i+1],d=e[i+2],p=e[i+3];h*l+f*c+d*o+p*u<0&&(l=-l,c=-c,o=-o,u=-u);let A=h+(l-h)*a,m=f+(c-f)*a,g=d+(o-d)*a,_=p+(u-p)*a,y=1/(zr(A*A+m*m+g*g+_*_)||1);s[t]=A*y,s[t+1]=m*y,s[t+2]=g*y,s[t+3]=_*y}var An=class{constructor(){this.q=new Float32Array(128),this.t=new Float32Array(3);for(let t=3;t<128;t+=4)this.q[t]=1}copy(t){return this.q.set(t.q),this.t.set(t.t),this}blend(t,e,i){if(e<=0)return this;for(let r=0;r<32;r++){let a=i?e*i[r]:e;a>0&&lh(this.q,r*4,this.q,r*4,t.q,r*4,a)}let n=i?e*i[0]:e;for(let r=0;r<3;r++)this.t[r]+=(t.t[r]-this.t[r])*n;return this}},ml=class{constructor(t){this.bn=t.meta.bones,this.par=t.meta.parent,this.hip=t.meta.hip,this.bi={},this.bn.forEach((i,n)=>this.bi[i]=n),this.c={};for(let i in t.meta.clips){let n=t.meta.clips[i],r=t.arr(n.q),a=t.arr(n.t),l=new Float32Array(r.length),c=new Float32Array(a.length);for(let o=0;o<l.length;o++)l[o]=r[o]/32767;for(let o=0;o<c.length;o++)c[o]=a[o]/1e4;this.c[i]={q:l,t:c,n:n.n,d:n.d,loop:n.loop}}let e=this.bi;this.mUp=new Float32Array(32);for(let i of this.bn)this.mUp[e[i]]=/thigh|calf|foot|ball|pelvis/.test(i)?0:i==="spine_01"?.45:i==="spine_02"?.8:1;this.mArmL=new Float32Array(32),this.mArmR=new Float32Array(32);for(let i of this.bn)/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_l$/.test(i)&&(this.mArmL[e[i]]=1),/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_r$/.test(i)&&(this.mArmR[e[i]]=1)}sample(t,e,i,n){let r=this.c[t];if(!r)throw new Error("clip "+t);let a;n!=null?a=(n-Math.floor(n))*(r.n-1):r.loop?a=(e/r.d%1+1)%1*(r.n-1):a=Hr(_l(0,e/r.d),1)*(r.n-1);let l=Hr(r.n-1,Math.floor(a)),c=Hr(r.n-1,l+1),o=a-l,u=l*32*4,h=c*32*4;for(let f=0;f<128;f+=4)lh(i.q,f,r.q,u+f,r.q,h+f,o);for(let f=0;f<3;f++)i.t[f]=r.t[l*3+f]*(1-o)+r.t[c*3+f]*o;return i}},gl=class{constructor(t,e){this.cl=t;let i=this.bi=t.bi;this.inv=new Float32Array(e.inv),this.leg=e.leg,this.ks=e.leg/t.hip,this.h=e.height,this.off=new Float32Array(96);let n=[],r=[];for(let a=0;a<32;a++){let l=this.inv,c=a*16,o=[l[c],l[c+1],l[c+2],l[c+4],l[c+5],l[c+6],l[c+8],l[c+9],l[c+10]],u=[l[c+12],l[c+13],l[c+14]];n.push(o),r.push([-(o[0]*u[0]+o[1]*u[1]+o[2]*u[2]),-(o[3]*u[0]+o[4]*u[1]+o[5]*u[2]),-(o[6]*u[0]+o[7]*u[1]+o[8]*u[2])])}this.P=r;for(let a=0;a<32;a++){let l=t.par[a],c=l<0?r[a]:[r[a][0]-r[l][0],r[a][1]-r[l][1],r[a][2]-r[l][2]];if(l<0){this.off.set(c,a*3);continue}let o=n[l];for(let u=0;u<3;u++)this.off[a*3+u]=o[u]*c[0]+o[3+u]*c[1]+o[6+u]*c[2]}this.len={};for(let a of"lr")this.len["a"+a]=pn(...this.off.subarray(i["lowerarm_"+a]*3,i["lowerarm_"+a]*3+3)),this.len["b"+a]=pn(...this.off.subarray(i["hand_"+a]*3,i["hand_"+a]*3+3))}};function Id(s,t){let e={},i=new Sa(t),n=new An;for(let r of["walk","jog","sprint","crwalk","formal","carry","push"]){let a=s.c[r];if(!a)continue;let l=60,c=0,o=0,u=[[],[]],h=[[],[]];for(let f=0;f<=l;f++)s.sample(r,0,n,f/l*.9999),i.solve(n,0,0,0,0),["ball_l","ball_r"].forEach((d,p)=>{u[p].push(i.pw[s.bi[d]*3+2]),h[p].push(i.pw[s.bi[d]*3+1])});for(let f of[0,1]){let d=Hr(...h[f]);for(let p=0;p<l;p++)if(h[f][p]<d+.035){let A=-(u[f][p+1]-u[f][p])*l/a.d;A>.2&&(c+=A,o++)}}e[r]=c/_l(1,o)/t.ks}return e}var Sa=class{constructor(t){this.rig=t,this.qw=new Float32Array(136),this.pw=new Float32Array(102),this.m=new Float32Array(408),this.qr=new Float32Array([0,0,0,1]),this.root=new Float32Array(3)}solve(t,e,i,n,r){let{par:a}=this.rig.cl,l=this.rig.off,c=this.qw,o=this.pw,u=this.qr;u[0]=0,u[1]=rh(r/2),u[2]=0,u[3]=ah(r/2),this.root[0]=e,this.root[1]=i,this.root[2]=n;let h=this.rig.ks;li(c,0,u,0,t.q,0),pi(u,0,l[0]+t.t[0]*h,l[1]+t.t[1]*h,l[2]+t.t[2]*h,o,0),o[0]+=e,o[1]+=i,o[2]+=n;for(let f=1;f<32;f++){let d=a[f];li(c,f*4,c,d*4,t.q,f*4),pi(c,d*4,l[f*3],l[f*3+1],l[f*3+2],o,f*3),o[f*3]+=o[d*3],o[f*3+1]+=o[d*3+1],o[f*3+2]+=o[d*3+2]}}sub(t,e){let{par:i}=this.rig.cl,n=this.rig.off,r=this.qw,a=this.pw;this._d||(this._d=new Uint8Array(32));let l=this._d;l.fill(0),l[e]=1;for(let c=e+1;c<32;c++){let o=i[c];l[o]&&(l[c]=1,li(r,c*4,r,o*4,t.q,c*4),pi(r,o*4,n[c*3],n[c*3+1],n[c*3+2],a,c*3),a[c*3]+=a[o*3],a[c*3+1]+=a[o*3+1],a[c*3+2]+=a[o*3+2])}}turn(t,e,i){let n=new Float32Array(4);li(n,0,i,0,this.qw,e*4),this.qw.set(n,e*4),this.sub(t,e)}armIK(t,e,i,n,r,a){if(r<=.001)return;let l=this.rig.bi,c=l["upperarm_"+e],o=l["lowerarm_"+e],u=l["hand_"+e],h=this.pw,f=this.qw,d=Md[e],p=new Float32Array(4),A=new Float32Array(4);li(p,0,n,0,d.qi,0),lh(A,0,f,u*4,p,0,r);let m=[0,0,0];pi(A,0,d.o[0],d.o[1],d.o[2],m,0);let g=[0,0,0];pi(f,u*4,d.o[0],d.o[1],d.o[2],g,0);let _=h[u*3]+(i[0]-m[0]-h[u*3])*r,y=h[u*3+1]+(i[1]-m[1]-h[u*3+1])*r,v=h[u*3+2]+(i[2]-m[2]-h[u*3+2])*r,S=[h[c*3],h[c*3+1],h[c*3+2]],M=this.rig.len["a"+e],x=this.rig.len["b"+e],w=[_-S[0],y-S[1],v-S[2]],N=pn(...w),B=(M+x)*.998;N>B&&(w=w.map(k=>k*B/N),N=B);let F=w.map(k=>k/(N||1)),R;a?(R=[0,0,0],pi(this.qr,0,a[0],a[1],a[2],R,0)):R=[h[o*3]-S[0],h[o*3+1]-S[1],h[o*3+2]-S[2]];let O=R[0]*F[0]+R[1]*F[1]+R[2]*F[2];R=sh([R[0]-F[0]*O,R[1]-F[1]*O,R[2]-F[2]*O]);let I=Hr(1,_l(-1,(M*M+N*N-x*x)/(2*M*N))),z=zr(1-I*I),H=[S[0]+(F[0]*I+R[0]*z)*M,S[1]+(F[1]*I+R[1]*z)*M,S[2]+(F[2]*I+R[2]*z)*M],D=Al(h[o*3]-S[0],h[o*3+1]-S[1],h[o*3+2]-S[2],H[0]-S[0],H[1]-S[1],H[2]-S[2]);this.turn(t,c,D),D=Al(h[u*3]-h[o*3],h[u*3+1]-h[o*3+1],h[u*3+2]-h[o*3+2],S[0]+w[0]-h[o*3],S[1]+w[1]-h[o*3+1],S[2]+w[2]-h[o*3+2]),this.turn(t,o,D),f.set(A,u*4),this.sub(t,u)}gripWorld(t,e,i){let n=this.rig.bi["hand_"+t],r=Md[t];li(i,0,this.qw,n*4,r.q,0),pi(this.qw,n*4,r.o[0],r.o[1],r.o[2],e,0),e[0]+=this.pw[n*3],e[1]+=this.pw[n*3+1],e[2]+=this.pw[n*3+2]}setExtra(t,e,i,n=1){this.qw.set(i,t*4),this.pw.set(e,t*3),Cd(this.m,t*12,i,0,e[0],e[1],e[2],n)}palette(){let t=this.m,e=this.rig.inv,i=ax;for(let n=0;n<32;n++){Cd(i,0,this.qw,n*4,this.pw[n*3],this.pw[n*3+1],this.pw[n*3+2],1);let r=n*16,a=n*12;for(let l=0;l<3;l++){let c=i[l*4],o=i[l*4+1],u=i[l*4+2],h=i[l*4+3];t[a+l*4]=c*e[r]+o*e[r+1]+u*e[r+2],t[a+l*4+1]=c*e[r+4]+o*e[r+5]+u*e[r+6],t[a+l*4+2]=c*e[r+8]+o*e[r+9]+u*e[r+10],t[a+l*4+3]=c*e[r+12]+o*e[r+13]+u*e[r+14]+h}}}attach(t,e,i,n){let r=this.m,a=e*12,l=[0,0,0];for(let d=0;d<3;d++)l[d]=r[a+d*4]*i[0]+r[a+d*4+1]*i[1]+r[a+d*4+2]*i[2]+r[a+d*4+3];let c=e*16,o=this.rig.inv,u=oh([o[c],o[c+1],o[c+2]],[o[c+4],o[c+5],o[c+6]],[o[c+8],o[c+9],o[c+10]]),h=new Float32Array(4),f=new Float32Array(4);li(h,0,this.qw,e*4,u,0),li(f,0,h,0,n,0),this.setExtra(t,l,f)}},ax=new Float32Array(12);function Cd(s,t,e,i,n,r,a,l){let c=e[i],o=e[i+1],u=e[i+2],h=e[i+3];s[t]=(1-2*(o*o+u*u))*l,s[t+1]=2*(c*o-u*h)*l,s[t+2]=2*(c*u+o*h)*l,s[t+3]=n,s[t+4]=2*(c*o+u*h)*l,s[t+5]=(1-2*(c*c+u*u))*l,s[t+6]=2*(o*u-c*h)*l,s[t+7]=r,s[t+8]=2*(c*u-o*h)*l,s[t+9]=2*(o*u+c*h)*l,s[t+10]=(1-2*(c*c+o*o))*l,s[t+11]=a}var Md=(()=>{let s=(t,e)=>{let i=ah(e),n=rh(e),r=[0,n,i],a=[0,i,-n],l=wd(r,a),c=new Float32Array(oh(l,r,a));return{o:[t*-.026,.092,.004],q:c,qi:new Float32Array([-c[0],-c[1],-c[2],c[3]])}};return{r:s(1,.3),l:s(-1,.1)}})();var{sin:ke,cos:mn,abs:Xs,min:mi,max:Oi,PI:hh,hypot:As,exp:ch,atan2:gS}=Math,yl=s=>{let t=new Ot(s);return[t.r,t.g,t.b]},ox=["c99a78","2b2f3a","333b4c","5a5e68","3a3230","6a665e","24242a","17120f","7a1c18","a8925e","2c241e","1c1c20","6a1a18","a8803c","7a7466","4a4238","c4c8cc","4a4a52","1c1c26","1a1416"];var Vr={ren:{m:"ren",w:"nin",sh:"nins",st:"one",scarf:"9c1f1a",pal:{19:"16161c"}},yuki:{m:"yuki",w:"nin",sh:"nins",st:"one",pal:{4:"8a8a94",18:"3a2238",19:"1a141c"}},yuki_mask:{m:"yuki_mask",w:"nin",sh:"nins",st:"one",scarf:"5a1a30",sl:.7,pal:{18:"3a2238",19:"1a141c"}},sota:{m:"sota",w:"kat",sh:"kats",st:"two",pal:{18:"24304a",19:"1c2438"}},gonbei:{m:"gonbei",w:"nin",sh:"nins",st:"one",pal:{}},villager:{m:"man"},villager2:{m:"man",pal:{1:"3c4a48",2:"5a7a70",3:"b0a890",4:"2a2a24",7:"2a2320"}},informant:{m:"man",pal:{1:"3a3844",2:"62607a",3:"9a96a4",4:"8a3a2c"}},woman:{m:"woman"},woman2:{m:"woman",pal:{2:"4c6288",3:"e0dcd0",4:"c89c58",8:"7a3a24",13:"a03c30"}},innkeep:{m:"woman",pal:{2:"6e3c62",3:"ece2d2",4:"e4cc92",8:"3a5a4a",13:"c8a050"}},oldwoman:{m:"oldwoman",hunch:.62},child:{m:"child"},merchant:{m:"merchant"},smith:{m:"smith",w:"hammer",st:"tool",pal:{19:"6a4a2c",17:"3a3a40"}},priest:{m:"priest"},monk_npc:{m:"pilgrim",w:"staff",st:"pole",pal:{17:"a08040",19:"5a3c22"}},magistrate:{m:"magistrate"},ashigaru:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gate_guard:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gunner:{m:"ashigaru",w:"gun",st:"gun",pal:{2:"5a4a34",1:"463a2c",12:"3a4a6a",16:"6a6c74",17:"8a6c34",19:"5a3420",18:"b8a070"}},bandit:{m:"bandit",w:"kat",st:"one",pal:{18:"3a2c1c",17:"4a3c28",16:"a8aaa8"}},looter:{m:"bandit",w:"kama",st:"one",pal:{1:"3e3c34",2:"5e5a48",3:"3c382e",8:"4a4a44",15:"3c382e",19:"4a3624",16:"a0a2a0"}},tozo:{m:"tozo",w:"kanabo",st:"great",pal:{16:"6c6a68",17:"4a4038",18:"5a2a1a",19:"2e2018"}},ronin:{m:"kasaman",w:"kat",sh:"kats",st:"two",pal:{18:"22222c",19:"141418"}},crow:{m:"crow",w:"nin",sh:"nins",st:"one",pal:{18:"14141a",19:"101014",16:"9aa0a8"}},crow2:{m:"crow2",w:"nin",sh:"nins",st:"one",pal:{18:"5a1212",19:"101014",16:"a8acb4"}},shadow:{m:"crow",w:"nin",st:"one",ghost:1,pal:{0:"4a4450",1:"0e0e16",2:"101018",3:"16161f",4:"26263a",5:"14141c",6:"0c0c12",11:"0c0c14",12:"2a2a44",14:"0e0e16",16:"8a90c0"}},samurai:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{18:"3a1414",19:"3a1010",17:"a8803c"}},oda_officer:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{1:"2c2240",2:"4a3660",3:"c8bcd0",11:"1c1c24",12:"5a4a8a",13:"b89a40",18:"2a2040",19:"1c1428"}},monk:{m:"monk",w:"naginata",st:"pole",pal:{18:"4a2a18",19:"2a140c",17:"8a6a34"}},hanzaki:{m:"hanzaki",w:"nodachi",st:"great",pal:{18:"3a1010",17:"6a6258",19:"18141a"}},gensai:{m:"gensai",w:"kat",sh:"kats",st:"two",pal:{18:"4a0f1a",17:"b8903e",19:"2a0810",16:"d8dce4"}},dead:{m:"man"}},lx=[[5,.5,.62,.7,0,.45,0],[5.5,.9,.95,.35,.5,.12,0],[4,.55,.62,.7,.6,.05,0],[4,.9,.72,.7,0,0,0],[3,.35,.42,1,0,0,0],[3,.45,.5,1,0,0,1],[6,1,.95,.4,0,.3,0],[6,.9,.55,.9,0,.1,0],[3,.8,.7,.6,0,0,0],[1,0,.16,1.2,0,0,0],[8,1,.85,.45,.2,0,0],[6,1,.95,.3,.5,.2,0]],Ys=`
#ifndef RIB
in vec3 position; in vec3 normal; in vec4 color; in vec4 aW; in uvec4 aJ; in uvec4 aM; uniform vec4 uB[${102}]; uniform vec3 uPal[20];
#else
in vec3 position; in vec3 normal; in vec4 color; uniform vec3 uRib; uniform float uRibM;
#endif
uniform vec4 uLag; out vec3 vP; out vec3 vN; out vec3 vL; out vec3 vBN; out vec4 vC; flat out int vM; 
void main(){
#ifndef RIB
  ivec4 j=ivec4(aJ)*3; vec4 r0=uB[j.x]*aW.x+uB[j.y]*aW.y+uB[j.z]*aW.z+uB[j.w]*aW.w, r1=uB[j.x+1]*aW.x+uB[j.y+1]*aW.y+uB[j.z+1]*aW.z+uB[j.w+1]*aW.w, r2=uB[j.x+2]*aW.x+uB[j.y+2]*aW.y+uB[j.z+2]*aW.z+uB[j.w+2]*aW.w;
  vec4 q=vec4(position,1.); vec3 p=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vec3 n=normalize(vec3(dot(r0.xyz,normal),dot(r1.xyz,normal),dot(r2.xyz,normal))); float s=float(aM.z)/255.;
  if(s>0.){ vec3 w=windAt(p); float f=sin(uTime*4.3+position.x*9.+position.y*7.+uB[0].w*3.)*.5+.5; vec3 o=uLag.xyz+vec3(w.x,0.,w.z)*(.05+.05*f); o.y=max(o.y,-.02); p+=o*s*uLag.w; }
  vL=position; vBN=normal; vec3 pc=uPal[int(aM.y)]; vC=vec4(pc*color.rgb*2.,color.a); vM=int(aM.x);
#else
  vec3 p=position,n=normal; vL=vec3(color.rg*2.,0.); vBN=vec3(0.,0.,1.); vC=vec4(uRib*color.b,color.a); vM=int(uRibM);
#endif
  vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#ifdef SIL
  vec4 sq=projectionMatrix*viewMatrix*vec4(p+normalize(uCam-p)*1.15,1.); gl_Position.z=sq.z/sq.w*gl_Position.w;
#endif
}`,Ks=(s,t)=>`float[12](${lx.map(e=>e[t].toFixed(3)).join(",")})`,Ah=`uniform sampler2DArray uDet; uniform vec4 uFx; uniform vec4 uRimC; in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vBN; in vec4 vC; flat in int vM;
const float DS[12]=${Ks("s",0)}; const float DN[12]=${Ks("n",1)}; const float DR[12]=${Ks("r",2)}; const float DK[12]=${Ks("k",3)}; const float DH[12]=${Ks("h",4)}; const float DT[12]=${Ks("t",5)}; const float DM[12]=${Ks("m",6)};
void main(){ vec3 N=normalize(vN); int m=vM; if(!gl_FrontFacing&&m!=11) N=-N; float L=float(m), S=DS[m]; vec3 w=pow(abs(vBN),vec3(4.)); w/=w.x+w.y+w.z+1e-4; vec4 a=texture(uDet,vec3(vL.zy*S,L)),b=texture(uDet,vec3(vL.xz*S,L)),c=texture(uDet,vec3(vL.xy*S,L)); vec4 d=a*w.x+b*w.y+c*w.z;
  vec3 dx=dFdx(vP),dy=dFdy(vP); float px=length(dx)+length(dy); float fade=smoothstep(.030,.004,px); vec2 t=(d.rg*2.-1.)*DN[m]*(.35+.65*fade); vec3 T=normalize(cross(N,abs(N.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))); vec3 n=normalize(N+T*t.x+cross(N,T)*t.y);
  vec3 alb=vC.rgb*mix(.92,d.b*1.9,.55); float big=texture(uNoise,vL.xy*.9+vL.zx*.37).g; if(m==1||m==2||m==3||m==10) alb*=.84+.34*big;
  Surf s=surf(); s.alb=alb; s.n=n; s.gn=N; s.metal=DM[m]; s.rough=clamp(DR[m]*mix(.8,1.2,d.a),.10,1.); s.spec=DK[m]; s.sheen=DH[m]; s.sss=DT[m]; s.sssc=m==0?vec3(1.3,.55,.35):vec3(1.); s.ao=vC.a; vec3 v=normalize(uCam-vP); vec3 col=shade(s,vP,v,1.); { float mx=max(col.r,max(col.g,col.b)); if(mx>.9) col*=(.9+1.3*(1.-exp(-(mx-.9)/1.3)))/mx; } // glints stay below what MSAA can smooth
  float rim=pow(1.-max(dot(n,v),0.),3.)*sat(n.y*.6+.55); col+=uRimC.rgb*rim*uRimC.w*(.25+alb)*vC.a; col+=(alb+.012)*(uSky*.5+uHor*.35+uSunCol*.035)*uRimC.w*.42*sat(.3+.7*dot(n,v))*vC.a; // figures carry a little light of their own, so they never sink into the shade
float nv=1.-max(dot(N,v),0.); if(uFx.x>0.){ col*=1.+uFx.x*1.1; col+=vec3(2.6,1.35,.62)*uFx.x*nv*nv*(.25+nv); } if(uFx.z>0.) col+=vec3(1.7,.13,.05)*uFx.z*(.035+nv*nv*nv*1.15); if(uFx.w>0.) col=mix(col,vec3(.25,.35,.9)*(.15+2.*pow(1.-max(dot(n,v),0.),2.)),uFx.w);
  oCol=vec4(fog(col,vP),min(1.,uFx.y)); }`;function cx(s){let t=s.image,e=12,i=t.width,n=document.createElement("canvas");n.width=i,n.height=i*e;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,i,i*e).data,l=new Is(new Uint8Array(a.buffer),i,i,e);return l.format=Me,l.type=Gt,l.wrapS=l.wrapT=wn,l.minFilter=ai,l.magFilter=Ce,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var bd={pole:{idle:[[-.34,.98,.1],[.03,1,.03],[0,0,1],0],walk:[[-.36,.92,.08],[.1,.93,.36],[0,0,1],0],run:[[-.33,.98,.02],[.2,.34,.92],[0,-1,0],0],stance:[[-.24,1.02,-.14],[.26,.12,1],[0,-1,0],.6],block:[[-.3,1.02,.34],[1,.42,.05],[0,0,1],.62],thrust:[[[-.3,1.12,-.44],[.2,.04,1],[0,-1,0],.62],[[-.06,1.22,.36],[.03,-.02,1],[0,-1,0],.42],[[-.18,1.1,.02],[.16,.06,1],[0,-1,0],.55]],sweep:[[[-.42,1.32,-.16],[-.92,.42,-.25],[-.2,0,1],.5],[[-.1,1.12,.4],[-.1,.02,1],[1,0,0],.48],[[.06,1.02,.24],[.96,-.1,.2],[0,0,-1],.42]],smash:[[[-.12,1.72,-.06],[.12,.62,-.72],[0,.7,.7],.45],[[-.06,1.18,.46],[.02,-.1,1],[0,-1,0],.42],[[-.08,.98,.4],[.06,-.3,1],[0,-1,0],.42]]},great:{idle:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],walk:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],run:[[-.42,.86,-.08],[-.32,-.22,-.92],[0,-1,0],0],stance:[[-.24,1.05,.22],[-.3,.92,.28],[0,-.2,1],-.2],block:[[-.32,1.22,.36],[1,.32,.12],[0,0,1],.52],thrust:[[[-.34,1.3,-.24],[.2,.05,1],[0,-1,0],-.18],[[-.05,1.28,.52],[.02,0,1],[0,-1,0],-.18],[[-.16,1.1,.24],[.1,.2,1],[0,-1,0],-.18]],sweep:[[[-.38,1.28,-.1],[-.82,.4,-.52],[-.3,0,1],-.2],[[-.06,1.12,.5],[-.12,.02,1],[1,0,0],-.2],[[.22,1.1,.26],[.9,.1,-.1],[0,0,-1],-.2]],smash:[[[-.1,1.92,-.04],[-.05,.42,-.92],[0,.92,.42],-.2],[[-.03,1.16,.54],[0,-.12,1],[0,-1,0],-.2],[[-.04,.92,.46],[0,-.42,1],[0,-1,0],-.2]]},gun:{idle:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],walk:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],run:[[-.3,.98,.1],[.62,.5,.6],[0,-1,0],.4],stance:[[-.2,1.16,.12],[.18,.2,1],[0,-1,0],.4],aim:[[-.105,1.45,.2],[.02,0,1],[0,-1,0],.42],kick:[[-.12,1.49,.08],[.02,.16,1],[0,-1,0],.42],reload:[[-.05,.92,.36],[.1,1,.1],[0,0,1],.62],block:[[-.3,1.1,.3],[1,.4,.1],[0,0,1],.45]},one:{stance:[[-.21,1.1,.27],[.42,.5,.76],[0,-.7,.7],0],run:[[-.36,.98,-.1],[-.42,.02,-.9],[0,-1,0],0]},two:{stance:[[-.07,1.02,.3],[.05,.56,.83],[0,-.83,.56],-.125],run:[[-.36,.98,-.06],[-.4,-.06,-.92],[0,-1,0],0],heavy:[[-.1,1.62,.06],[.05,.82,-.57],[0,.57,.82],-.125]},tool:{idle:[[-.3,.98,.14],[-.1,.35,.9],[0,-1,0],0]}},Td=(s,t,e)=>[0,1,2].map(i=>s[i].map((n,r)=>n+(t[i][r]-n)*e)).concat([s[3]&&t[3]?s[3]+(t[3]-s[3])*e:e<.5?s[3]:t[3]]),hx=(s,t)=>{if(t<=1)return[s[0],1];if(t<=2){let i=t-1;return[Td(s[0],s[1],i*i*(3-2*i)),1]}let e=mi(1,t-2);return[Td(s[1],s[2],1-(1-e)*(1-e)),1]},ux={A:["atkA",0,.19,.3,.43],B:["atkB",0,.17,.3,.53],C:["atkC",.28,.58,.72,1.25],T:["sdash",0,.25,.36,.8],H:["heavy",1.45,1.76,1.9,2.25],throw:["throw",0,.3,.4,.75],punch:["hook",0,.2,.3,.6]},wa=class{constructor(t){this.e=t,this.cl=new ml(t.clips),this.pk=t.chars,this.rigs={},this.det=cx(t.cdet),this.act=new Map,this.fs=null,this.free={},this.trailM=null,this.t=0}rig(t){return this.rigs[t]||(this.rigs[t]=new gl(this.cl,this.pk.meta.meshes[t]))}speeds(){return this.fs||(this.fs=Id(this.cl,this.rig("ren")))}geo(t){let e=this.pk.geo(t);if(e&&!e._i){for(let i of["aJ","aM"])e.attributes[i].gpuType=ss;e._i=1}return e}mats(t,e){let i=this.e.Q.shq,n=e?`#define RIB
`:"",r=Object.assign({},t,{uDet:{value:this.det},uHgt:zt.uHgt});return[Ue({v:n+Ys,f:Ah,u:r,shq:i,side:de}),Ni({v:n+Ys,u:r,side:de})]}get(t,e){let i=this.act.get(t);return i&&i.key!==e&&(this.drop(t),i=null),i||(i=new uh(this,e),this.act.set(t,i)),i.seen=this.t,i}drop(t){let e=this.act.get(t);e&&(e.dispose(),this.act.delete(t))}sweep(){for(let[t,e]of this.act)e.seen!==this.t&&this.drop(t);this.t++}clear(){for(let t of[...this.act.keys()])this.drop(t)}},_S=new An,xl=new An,Ma=new An,vl=new An,xS=new Float32Array(4),Ai=[0,0,0],uh=class{constructor(t,e){this.st=t,this.key=e;let i=this.L=Vr[e]||Vr.villager,n=this.cl=t.cl;this.rig=t.rig(i.m),this.sk=new Sa(this.rig),this.po=new An,this.snap=new An,this.fade=1,this.fadeD=.2,this.akey=null,this.ph=Math.random(),this.yaw=0,this.sp=0,this.x=null,this.lag=new Ut(0,0,0,1),this.lv=[0,0,0],this.lean=[0,0],this.look=0,this.up=0,this.ikL=0,this.hit=[0,0,0],this.sw=0,this.kp=null,this.vis=!0,this.rnd=Math.random()*10,this.trail=null,this.wipe=0;let r=ox.slice(),a=t.pk.meta.pal&&t.pk.meta.pal[i.m];a&&a.forEach((c,o)=>r[o]=c);for(let c in i.pal||{})r[c]=i.pal[c];this.palU={value:r.map(c=>new X(...yl("#"+c)))},this.u={uB:{value:this.sk.m},uPal:this.palU,uLag:{value:this.lag},uFx:{value:new Ut(0,1,0,i.ghost?.55:0)},uRimC:{value:new Ut(.85,.92,1,e==="ren"?1.7:.9)}},[this.m,this.md]=t.mats(this.u),this.objs=[];let l=this.mesh(t.geo(i.m));this.sil=new Qr(t.e,l[1].geometry,Ys,Object.assign({},this.u,{uHgt:zt.uHgt})),i.w&&this.setWeapon(i.w,i.sh),i.scarf&&(this.scarf=new fh(t,i.scarf,.17,.92*(i.sl||1),15,1,i.sl?1:2))}mesh(t){let e=this.st.e,i=new fe(t,this.m),n=new fe(t.l2||t,this.md);t.l1&&(i._lod=[t,t.l1]);for(let r of[i,n])r.matrixAutoUpdate=!1,r.frustumCulled=!1;return e.extra.add(i),e.extraSh.add(n),this.objs.push([i,n]),[i,n]}setWeapon(t,e,i){if(!(this.wn===t&&this.shn===e&&this.wp===i)){for(let n of[this.wo,this.so])n&&(this.st.e.extra.remove(n[0]),this.st.e.extraSh.remove(n[1]),this.objs.splice(this.objs.indexOf(n),1));if(this.wn=t,this.shn=e,this.wp=i,this.wo=t?this.mesh(this.st.geo("w_"+t)):null,e){let n=this.st.geo("w_"+e);if(!n._sh){let r=n.attributes.aJ;for(let a=0;a<r.count;a++)r.setX(a,33);n._sh=1}this.so=this.mesh(n)}else this.so=null;if(i)for(let n in i)this.palU.value[n].set(...yl(i[n]))}}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){this.sil.dispose();for(let[t,e]of this.objs)this.st.e.extra.remove(t),this.st.e.extraSh.remove(e);this.m.dispose(),this.md.dispose(),this.scarf&&this.scarf.dispose(),this.trail&&this.trail.dispose(),this.chain&&this.chain.dispose()}head(t,e,i,n,r=0){let a=this.sk,l=this.cl,c=l.bi,o=a.m;l.sample("idle",0,this.po),a.solve(this.po,0,0,0,n),a.turn(this.po,c.Head,ge(ke(n),0,mn(n),r));let u=c.Head,h=[a.pw[u*3],a.pw[u*3+1]-.035,a.pw[u*3+2]],f=d=>{for(let p=d;p>=0;p=l.par[p])if(p===u)return!0;return!1};a.palette();for(let d=0;d<o.length/12;d++){let p=d*12;if(d<l.par.length&&f(d))for(let A=0;A<3;A++)o[p+A*4+3]+=[t,e,i][A]-h[A];else for(let A=0;A<3;A++)o[p+A*4]=o[p+A*4+1]=o[p+A*4+2]=0,o[p+A*4+3]=[t,e-.02,i][A]}this.lag.w=.4,this.wo&&(this.wo[0].visible=this.wo[1].visible=!1),this.so&&(this.so[0].visible=this.so[1].visible=!1),this.pos=[t,e,i]}kick(t,e,i=1){this.hit[0]+=t*i,this.hit[1]+=e*i}update(t,e){let i=this.cl,n=this.po,r=this.rig,a=this.sk,l=this.L,c=this.st.speeds(),o=this.x==null||As(e.x-this.x,e.z-this.z0)>2.5;o&&(this.yaw=e.yaw,this.fade=1);let u=o||t<=0?0:(e.x-this.x)/t,h=o||t<=0?0:(e.z-this.z0)/t;this.x=e.x,this.z0=e.z;let f=As(u,h);this.sp=o?e.sp||0:Oe(this.sp,e.sp!=null?e.sp:f,14,t);let d=ps(e.yaw-this.yaw),p=e.turn||14,A=d*(1-ch(-p*t));this.yaw=ps(this.yaw+A);let m=t>0?A/t:0,g=r.ks,_=this.sp,y=e.act,v=y&&!y.upper;this.sneakK=Oe(this.sneakK||0,e.st==="sneak"?1:0,10,t),this.cbt=Oe(this.cbt||0,e.st==="combat"?1:0,9,t);let S=e.mvx!=null&&_>.3?(u*ke(this.yaw)+h*mn(this.yaw))/(f||1)<-.35:!1,M=0,x=v?y.k:"loco";if(x!==this.akey&&(this.snap.copy(n),this.fade=o||this.akey==null?1:0,this.fadeD=(v?y.fade:this.fo!=null?this.fo:.22)||.12,this.akey=x),v&&(this.fo=y.out),v)this.clipPose(y,n,e),y.ph&&(this.ph=y.ph);else{let pt=c.walk*g,ot=c.jog*g,Bt=c.sprint*g,te=i.c,Rt,kt,Vt;_<pt?(Rt=null,kt="walk",Vt=Ki(.12,pt*.75,_),M=_/pt/te.walk.d,_<pt*.8&&(M=Oi(M,.55/te.walk.d*Vt))):_<ot?(Rt="walk",kt="jog",Vt=Ki(pt*1.15,ot*.85,_),M=_/pt/te.walk.d*(1-Vt)+_/ot/te.jog.d*Vt):(Rt="jog",kt="sprint",Vt=Ki(ot*1.08,Bt*.92,_),M=_/ot/te.jog.d*(1-Vt)+_/Bt/te.sprint.d*Vt),M=mi(M,2.1),this.ph+=M*t*(S?-1:1);let Kt=e.idle||(this.cbt>.5?null:"idle");if(Rt==null?(this.idlePose(e,n,Kt),Vt>0&&n.blend(i.sample(kt,0,xl,this.ph),Vt)):(i.sample(Rt,0,n,this.ph),Vt>0&&n.blend(i.sample(kt,0,xl,this.ph),Vt),this.cbt>.02&&_<ot*1.1&&n.blend(this.stancePose(Ma),this.cbt*.55,i.mUp)),this.sneakK>.01){i.sample("cridle",this.st.t*0+mt.uTime.value,Ma);let Mt=Ki(.1,.8,_);Mt>0&&(this.phs=(this.phs||0)+_/(c.crwalk*g)/te.crwalk.d*t,Ma.blend(i.sample("crwalk",0,xl,this.phs),Mt)),n.blend(Ma,this.sneakK)}}if(this.fade=mi(1,this.fade+t/this.fadeD),this.fade<1){let pt=this.fade,ot=pt*pt*(3-2*pt);vl.copy(this.snap).blend(n,ot),n.copy(vl)}let w=y&&y.upper;this.up=Oe(this.up,w?1:0,22,t),w&&(this.lastUp=y),this.up>.01&&this.lastUp&&(this.clipPose(this.lastUp,vl,e),n.blend(vl,this.up,i.mUp));let N=i.bi,B=[ke(this.yaw),mn(this.yaw)],F=t>0?(u-this.lv[0])/t:0,R=t>0?(h-this.lv[2])/t:0;this.lv[0]=u,this.lv[2]=h;let O=Oi(-1,mi(1,(F*B[0]+R*B[1])/40));this.lean[0]=Oe(this.lean[0],v?0:O*.22+(e.pitch||0),9,t),this.lean[1]=Oe(this.lean[1],v?0:Oi(-.28,mi(.28,-m*_*.012)),9,t),this.hit[0]=Oe(this.hit[0],0,9,t),this.hit[1]=Oe(this.hit[1],0,9,t);let I=ke(mt.uTime.value*1.9+this.rnd)*(this.cbt*.012+(_<.2?.006:0)),z=this.hit[0]*B[1]-this.hit[1]*B[0],H=this.hit[0]*B[0]+this.hit[1]*B[1];a.solve(n,e.x,e.y,e.z,this.yaw+(e.spin||0));let D=[B[1],0,-B[0]],k=this.lean[0]+I+H*.5,U=this.lean[1]-z*.5;if(Xs(k)+Xs(U)>.002){let ot=ge(D[0],0,D[2],k*.5),Bt=ge(B[0],0,B[1],U*.5),te=new Float32Array(4);li(te,0,Bt,0,ot,0),a.turn(n,N.spine_01,te),a.turn(n,N.spine_02,te)}e.twist&&a.turn(n,N.spine_02,ge(0,1,0,e.twist));let q=l.hunch;if(q&&!v){let pt=(ot,Bt)=>a.turn(n,N[ot],ge(D[0],0,D[2],Bt));pt("spine_01",q*.35),pt("spine_02",q*.4),pt("spine_03",q*.35),pt("neck_01",-q*.35),pt("Head",-q*.4)}if(this.ease=Oe(this.ease||0,v||e.idle&&e.idle!=="idle"?0:(1-this.sneakK)*(1-this.cbt)*(1-Ki(.1,.9,_)),8,t),this.ease>.01){let pt=this.ease,ot=(Bt,te)=>a.turn(n,N[Bt],ge(B[0],0,B[1],te*pt));ot("thigh_l",-.085),ot("thigh_r",.085),ot("foot_l",.085),ot("foot_r",-.085),w||(ot("upperarm_l",-.16),ot("upperarm_r",.16))}let W=0;e.look!=null&&!(v&&!y.look)&&(W=ps(e.look-this.yaw),Xs(W)>2.2&&(W=0),W=Oi(-1.15,mi(1.15,W))),this.look=Oe(this.look,W,6,t),Xs(this.look)>.01&&(a.turn(n,N.spine_03,ge(0,1,0,this.look*.2)),a.turn(n,N.neck_01,ge(0,1,0,this.look*.3)),a.turn(n,N.Head,ge(0,1,0,this.look*.45))),this.weapon(t,e,_,v?y:w),a.palette(),this.sheath(e);let tt=[-u*.035,Xs(u)+Xs(h)>.5?.03:0,-h*.035],lt=this.lag;this.lgv||(this.lgv=[0,0,0]);let K=90,ct=11,yt=mi(t,.033);"xyz".split("").forEach((pt,ot)=>{this.lgv[ot]+=((tt[ot]-lt[pt])*K-this.lgv[ot]*ct)*yt,lt[pt]=Oi(-.3,mi(.3,lt[pt]+this.lgv[ot]*yt))}),o&&(lt.set(0,0,0,1),this.lgv=[0,0,0]),this.scarf&&this.scarf.step(t,a,u,h,this.yaw,o),this.fx(e,t),this.v=_,this.pos=[e.x,e.y,e.z]}stancePose(t){let e=this.cl,i=this.L.st;return e.sample(i==="two"||i==="one"?"atkA":"sidle",0,t),t}idlePose(t,e,i){let n=this.cl,r=mt.uTime.value+this.rnd;return this.cbt>.98&&!i?this.stancePose(e):(n.sample(i||"idle",r*(t.idleR||.85),e),this.cbt>.01&&!t.idle&&e.blend(this.stancePose(Ma),this.cbt),e)}clipPose(t,e,i){let n=this.cl;if(t.cut){let r=ux[t.cut],a=t.u,l=a<=1?r[1]+(r[2]-r[1])*Ki(0,1.15,a)*1.02:a<=2?r[2]+(r[3]-r[2])*(a-1):r[3]+(r[4]-r[3])*(1-(1-mi(1,a-2))**1.6);n.sample(r[0],mi(l,r[4]),e)}else n.sample(t.c,t.t||0,e,t.phase);return t.mix&&e.blend(n.sample(t.mix[0],t.mix[1],xl),t.mix[2],t.mix[3]?n.mUp:null),e}weapon(t,e,i,n){let r=this.L,a=this.sk,l=this.po,c=this.rig.bi,o=this.wP||(this.wP=[0,0,0]),u=this.wQ||(this.wQ=new Float32Array(4));if(!this.wn){this.wk=0;return}let h=r.st,f=this.rig.h/1.74,d=h==="one"||h==="two"?null:bd[h];if(d&&!(n&&n.free)){let p,A=11;n&&n.keys?([p]=hx(d[n.keys]||d.sweep||d.thrust,n.u),A=n.u>1&&n.u<2.4?60:16):n&&n.pose&&d[n.pose]?(p=d[n.pose],A=16):e.guard&&d.block?(p=d.block,A=20):e.st==="combat"&&d.stance?p=i>2.6?d.run:d.stance:p=i>2.4&&d.run?d.run:i>.4&&d.walk?d.walk:d.idle,e.poseP&&(p=e.poseP),(!this.kp||t<=0||this.kpj)&&(this.kp=[p[0].slice(),p[1].slice(),p[2].slice()],this.kpj=0);let m=1-ch(-A*t);for(let M=0;M<3;M++)for(let x=0;x<3;x++)this.kp[M][x]+=(p[M][x]-this.kp[M][x])*m;let g=i>.4?ke(this.ph*4*hh)*.018:ke(mt.uTime.value*1.9+this.rnd)*.006;this.gl=this.gl==null?p[3]:p[3]?(this.gl||p[3])+(p[3]-(this.gl||p[3]))*m:this.gl,this.ikL=Oe(this.ikL,p[3]&&!(n&&n.nol)?1:0,14,t);let _=this.kp,y=Ca(_[1],_[2]);li(u,0,a.qr,0,y,0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest();pi(a.qr,0,_[0][0]*f,_[0][1]*f+g+v*.8,_[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z;let S=e.held===0?0:1;a.armIK(l,"r",o,u,S,[-.45,-1,-.35]),a.gripWorld("r",o,u),this.gl&&this.ikL>.01&&(pi(u,0,0,this.gl*(h==="great"&&this.gl<0,1)*f,0,Ai,0),a.armIK(l,"l",[o[0]+Ai[0],o[1]+Ai[1],o[2]+Ai[2]],h==="gun"||h==="pole"&&this.gl>0?this.flip(u):u,this.ikL,[.5,-1,-.2]))}else{let p=bd[h],A=p&&e.out!==!1&&e.st==="combat"&&!n&&e.held!==0;if(this.kw=Oe(this.kw||0,A?1:0,A?9:30,t),this.kw>.01&&p){let g=i>2.6?p.run:e.high&&p.heavy?p.heavy:p.stance;this.kp||(this.kp=[g[0].slice(),g[1].slice(),g[2].slice()]);let _=1-ch(-10*t),y=this.kp;for(let M=0;M<3;M++)for(let x=0;x<3;x++)y[M][x]+=(g[M][x]-y[M][x])*_;li(u,0,a.qr,0,Ca(y[1],y[2]),0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest(),S=i>.4?ke(this.ph*4*hh)*.02:ke(mt.uTime.value*1.9+this.rnd)*.007;pi(a.qr,0,y[0][0]*f,y[0][1]*f+S+v*.8,y[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z,a.armIK(l,"r",o,u,this.kw,[-.6,-1,-.3])}a.gripWorld("r",o,u);let m=h==="two"&&e.out!==!1&&(e.st==="combat"||n)&&!(n&&n.nol)&&!(i>2.6&&!n);if(this.ikL=Oe(this.ikL,m?1:0,14,t),this.ikL>.01){pi(u,0,0,-.125,0,Ai,0);let g=c.upperarm_l*3,_=[o[0]+Ai[0],o[1]+Ai[1],o[2]+Ai[2]],y=As(_[0]-a.pw[g],_[1]-a.pw[g+1],_[2]-a.pw[g+2]),v=this.rig.len.al+this.rig.len.bl,S=this.ikL*(1-Ki(v*.92,v*1.12,y));a.armIK(l,"l",_,u,S,[.6,-1,0])}}if(this.lfK=Oe(this.lfK||0,e.lift?1:0,9,t),this.lfK>.02){let p=new Float32Array(4),A=new Float32Array(4),m=this.yaw,g=ke(m),_=mn(m),y=this.rig.h;for(let[v,S]of[["r",-1],["l",1]])a.gripWorld(v,o,A),li(p,0,ge(_,0,-g,-2.55),0,A,0),a.armIK(l,v,[e.x+g*.17+_*S*.12,e.y+y*1.12,e.z+_*.17-g*S*.12],p,this.lfK,[S*.7,-.4,.2])}if(e.touch>.01){let p=new Float32Array(4),A=new Float32Array(4),m=this.yaw+this.look,g=ke(m),_=mn(m),y=c.Head*3,v=[a.pw[y],a.pw[y+1],a.pw[y+2]];for(let[S,M]of[["r",-1],["l",1]])a.gripWorld(S,o,A),li(p,0,ge(_,0,-g,-.9),0,A,0),a.armIK(l,S,[v[0]+g*.115+_*M*.105,v[1]+.055,v[2]+_*.115-g*M*.105],p,e.touch,[M*.8,-1,.1])}if(this.drawn=e.out!==!1,this.wo){let p=!(e.out===!1&&!this.so)||!!d;this.wo[0].visible=this.wo[1].visible=p&&e.alpha!==0&&e.hideW!==!0,this.drawn&&a.setExtra(32,o,u)}}flip(t){let e=new Float32Array(4);return li(e,0,t,0,[0,1,0,0],0),e}restChest(){return this._rc||(this._rc=this.rig.P[this.rig.bi.spine_03][1])}sheath(t){if(!this.so)return;let e=this.sk,i=this.rig.h/1.74,n=this.shn==="nins",r=n?[.155*i,this.rig.leg+.1*i,.06*i]:[.165*i,this.rig.leg+.09*i,.09*i],a=new Float32Array(n?Ca([.3,-.42,-.86],[0,.9,-.45]):Ca([.26,-.34,-.9],[0,.93,-.36])),l=this.rig.bi.pelvis;if(e.attach(33,l,r,a),!this.drawn){let c=e.m;for(let o=0;o<12;o++)c[384+o]=c[396+o]}}bladeSeg(t){let e={nin:.6,kat:.76,nodachi:1.26,spear:1.3,naginata:1.44,kanabo:1.05,kama:.3,staff:1,tanto:.3}[this.wn]||.7,i={spear:.95,naginata:.92,kanabo:.45,kama:.2,staff:.5}[this.wn]||.12,n=this.wP,r=this.wQ;return pi(r,0,0,i,0,Ai,0),t[0]=n[0]+Ai[0],t[1]=n[1]+Ai[1],t[2]=n[2]+Ai[2],pi(r,0,0,e,this.wn==="kama"?.22:0,Ai,0),t[3]=n[0]+Ai[0],t[4]=n[1]+Ai[1],t[5]=n[2]+Ai[2],t}fx(t,e){let i=this.u.uFx.value;i.x=t.flash?mi(.75,t.flash):0,i.y=t.alpha==null?1:t.alpha,i.z=Oe(i.z,t.tele||0,18,e),i.w=this.L.ghost?.45:t.cold||0;for(let l of this.objs){let c=l[0].material;if(c&&c.uniforms&&c.uniforms.uFx){let o=c.uniforms.uFx.value.y<.999;c.transparent!==o&&(c.transparent=o,c.needsUpdate=!1)}}let n=i.y>.01,r=this.st.e.dist>(this.st.e.q>2?17:11)?1:0;for(let l of this.objs){if(l[0]._lod&&(l[0].geometry=l[0]._lod[r]),l===this.wo){l[0].visible=l[1].visible=l[0].visible&&n;continue}l[0].visible=l[1].visible=n}let a=this.u.uRimC.value;a.x=mt.uSky.value.r,a.y=mt.uSky.value.g,a.z=mt.uSky.value.b,a.w=t.rim||.7,t.trail?(this.trail||(this.trail=new dh(this.st,t.trail)),this.trail.col(t.trail),this.trail.push(this.bladeSeg(fx),e,!0)):this.trail&&this.trail.push(null,e,!1)}},fx=new Float32Array(6),dx=[["pelvis","spine_03",.185],["spine_03","Head",.135],["thigh_l","calf_l",.115],["thigh_r","calf_r",.115]],Ui=7,fh=class{constructor(t,e,i,n,r,a,l){this.st=t,this.n=r,this.w=i,this.seg=n/(r-1),this.T=l;let c=r*l;this.p=new Float32Array(c*3),this.o=new Float32Array(c*3),this.init=!1;let o=this.g=new Ve,u=c*Ui+48;this.pos=new be(new Float32Array(u*3),3),this.nor=new be(new Float32Array(u*3),3),this.pos.setUsage(ii),this.nor.setUsage(ii);let h=new Uint8Array(u*4),f=[];for(let A=0;A<l;A++)for(let m=0;m<r;m++)for(let g=0;g<Ui;g++){let _=(A*r+m)*Ui+g;h[_*4]=g*9,h[_*4+1]=m/r*255,h[_*4+2]=255*(g%(Ui-1)?1:.86),h[_*4+3]=235,m<r-1&&g<Ui-1&&f.push(_,_+1,_+Ui,_+1,_+Ui+1,_+Ui)}let d=c*Ui;for(let A=0;A<24;A++){for(let g of[0,1]){let _=d+A*2+g;h[_*4]=A*10,h[_*4+1]=g*40,h[_*4+2]=g?225:255,h[_*4+3]=g?190:230}let m=(A+1)%24;f.push(d+A*2,d+A*2+1,d+m*2,d+m*2,d+A*2+1,d+m*2+1)}o.setAttribute("position",this.pos),o.setAttribute("normal",this.nor),o.setAttribute("color",new be(h,4,!0)),o.setIndex(f);let p={uRib:{value:new X(...yl("#"+e))},uRibM:{value:a},uLag:{value:new Ut},uFx:{value:new Ut(0,1,0,0)},uRimC:{value:new Ut(1,.8,.7,.5)}};this.u=p,[this.m,this.md]=t.mats(p,!0),this.a=new fe(o,this.m),this.d=new fe(o,this.md);for(let A of[this.a,this.d])A.frustumCulled=!1,A.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d)}dispose(){this.st.e.extra.remove(this.a),this.st.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}step(t,e,i,n,r,a){let l=e.rig.bi,c=l.neck_01,o=e.pw,u=this.n,h=this.p,f=this.o,d=mi(.034,t)||0,p=[ke(r),mn(r)],A=[p[1],-p[0]],m=o[c*3],g=o[c*3+1]+.035,_=o[c*3+2],y=o[l.Head*3]-m,v=o[l.Head*3+2]-_;if(!this.init||a){this.init=!0;for(let O=0;O<this.T;O++)for(let I=0;I<u;I++){let z=(O*u+I)*3;h[z]=f[z]=m-p[0]*(.1+I*this.seg*.4)+A[0]*(O-.5)*.08,h[z+1]=f[z+1]=g-I*this.seg*.8,h[z+2]=f[z+2]=_-p[1]*(.1+I*this.seg*.4)+A[1]*(O-.5)*.08}}let S=mt.uWind.value,M=mt.uTime.value,x=this.st.e.world,w=d>.02?2:1,N=d/w;for(let O=0;O<w;O++)for(let I=0;I<this.T;I++){let z=this.T>1?I*2-1:.6;for(let H=0;H<u;H++){let D=(I*u+H)*3;if(H<1){h[D]=m-p[0]*.075+A[0]*z*.035,h[D+1]=g-.01,h[D+2]=_-p[1]*.075+A[1]*z*.035;continue}let k=1+.9*ke(M*6.1+H*.75+I*2.1)+.5*ke(M*9.7+H*1.3+I),U=Oi(0,S.x*p[0]+S.y*p[1])*.85,q=S.x-p[0]*U,W=S.y-p[1]*U,tt=q*S.z*5.2*k-p[0]*.6+A[0]*ke(M*5.3+H*.6+I*3)*2.2,lt=W*S.z*5.2*k-p[1]*.6+A[1]*ke(M*5.3+H*.6+I*3)*2.2,K=-6.8+1.6*ke(M*7.3+H*.8+I),ct=.955,yt=h[D],pt=h[D+1],ot=h[D+2];h[D]=yt+(yt-f[D])*ct+tt*N*N,h[D+1]=pt+(pt-f[D+1])*ct+K*N*N,h[D+2]=ot+(ot-f[D+2])*ct+lt*N*N,f[D]=yt,f[D+1]=pt,f[D+2]=ot}for(let H=0;H<5;H++)for(let D=1;D<u;D++){let k=(I*u+D)*3,U=k-3,q=h[k]-h[U],W=h[k+1]-h[U+1],tt=h[k+2]-h[U+2],lt=As(q,W,tt)||1e-5,K=(lt-this.seg)/lt;D===1?(h[k]-=q*K,h[k+1]-=W*K,h[k+2]-=tt*K):(h[k]-=q*K*.5,h[k+1]-=W*K*.5,h[k+2]-=tt*K*.5,h[U]+=q*K*.5,h[U+1]+=W*K*.5,h[U+2]+=tt*K*.5)}for(let H=1;H<u;H++){let D=(I*u+H)*3;for(let U=0;U<4;U++){let q=dx[U],W=l[q[0]]*3,tt=l[q[1]]*3,lt=o[tt]-o[W],K=o[tt+1]-o[W+1],ct=o[tt+2]-o[W+2],yt=mi(1,Oi(0,((h[D]-o[W])*lt+(h[D+1]-o[W+1])*K+(h[D+2]-o[W+2])*ct)/(lt*lt+K*K+ct*ct||1))),pt=o[W]+lt*yt,ot=o[W+1]+K*yt,Bt=o[W+2]+ct*yt,te=h[D]-pt,Rt=h[D+1]-ot,kt=h[D+2]-Bt,Vt=As(te,Rt,kt),Kt=q[2]*mi(1,.55+H*.16);if(Vt<Kt){let Mt=Kt/(Vt||1e-4);h[D]=pt+te*Mt,h[D+1]=ot+Rt*Mt,h[D+2]=Bt+kt*Mt}}{let U=(h[D]-m)*p[0]+(h[D+2]-_)*p[1],q=Xs((h[D]-m)*A[0]+(h[D+2]-_)*A[1]),W=-.1+Oi(0,q-.16)*1.6;if(U>W){let tt=(U-W)*mi(1,d*14/w);h[D]-=p[0]*tt,h[D+2]-=p[1]*tt}}let k=x.map?x.hAt(h[D],h[D+2])+.03:.03;h[D+1]<k&&(h[D+1]=k)}}let B=this.pos.array,F=this.nor.array;for(let O=0;O<this.T;O++)for(let I=0;I<u;I++){let z=(O*u+I)*3,H=(O*u+Oi(0,I-1))*3,D=(O*u+mi(u-1,I+1))*3,k=h[D]-h[H],U=h[D+1]-h[H+1],q=h[D+2]-h[H+2],W=As(k,U,q)||1;k/=W,U/=W,q/=W;let tt=.5*ke(M*2.1+I*.5+O*2)+I*.06,lt=A[0]*mn(tt)+p[0]*ke(tt)*.6,K=ke(tt)*.55,ct=A[1]*mn(tt)+p[1]*ke(tt)*.6,yt=lt*k+K*U+ct*q;lt-=k*yt,K-=U*yt,ct-=q*yt;let pt=As(lt,K,ct)||1,ot=this.w*.5*(I===0?.4:I===1?.62:.74+.34*I/u);lt/=pt,K/=pt,ct/=pt;let Bt=U*ct-q*K,te=q*lt-k*ct,Rt=k*K-U*lt,kt=As(Bt,te,Rt)||1,Vt=ot*(.13+.1*(1-I/u)),Kt=I*.42+O*1.9+M*1.1;for(let Mt=0;Mt<Ui;Mt++){let qt=Mt/(Ui-1)*2-1,re=((O*u+I)*Ui+Mt)*3,ee=Vt*ke(qt*4.3+Kt)+(1-qt*qt)*.014,we=(Vt*4.3*mn(qt*4.3+Kt)-qt*.028)/ot,le=qt*ot*(1-Vt*1.2),Re=I===u-1?qt*.035:0;B[re]=h[z]+lt*le+Bt/kt*ee+k*Re,B[re+1]=h[z+1]+K*le+te/kt*ee+U*Re,B[re+2]=h[z+2]+ct*le+Rt/kt*ee+q*Re,F[re]=Bt/kt-lt*we,F[re+1]=te/kt-K*we,F[re+2]=Rt/kt-ct*we}}let R=u*this.T*Ui;for(let O=0;O<24;O++){let I=O/24*hh*2,z=mn(I),H=ke(I),D=A[0]*H+p[0]*z,k=A[1]*H+p[1]*z,U=.088+.012*ke(O*2.6),q=Oi(0,z);for(let W of[0,1]){let tt=(R+O*2+W)*3,lt=g+(W?-.052-.035*q:.04-.012*q)+.006*ke(O*3.1+W),K=U*(W?1.16+.12*q:.92);B[tt]=m+y*(W?0:.35)+D*K+p[0]*.012,B[tt+1]=lt,B[tt+2]=_+v*(W?0:.35)+k*K+p[1]*.012,F[tt]=D,F[tt+1]=W?-.25:.45,F[tt+2]=k}}this.pos.needsUpdate=this.nor.needsUpdate=!0}},px="in vec3 position; in vec4 color; out vec4 vC; void main(){ vC=color; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Ax="in vec4 vC; uniform vec3 uC0,uC1,uC2; void main(){ float e=vC.r, a=vC.a; float ed=smoothstep(.72,1.,e); vec3 c=mix(uC0,uC1,smoothstep(0.,.85,e)); c=mix(c,uC2,ed*smoothstep(.25,1.,a)); float k=a*a*(.10+.75*e*e+1.6*ed*a); oCol=vec4(c*k,1.); }",dh=class{constructor(t,e){this.st=t,this.S=[];let i=this.M=96,n=this.g=new Ve;this.pos=new be(new Float32Array(i*2*3),3),this.col_=new be(new Float32Array(i*2*4),4),this.pos.setUsage(ii),this.col_.setUsage(ii),n.setAttribute("position",this.pos),n.setAttribute("color",this.col_);let r=[];for(let a=0;a<i-1;a++)r.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);n.setIndex(r),this.u={uC0:{value:new X},uC1:{value:new X},uC2:{value:new X}},this.m=Ue({v:px,f:Ax,u:this.u,transparent:!0,depthWrite:!1,blending:Ls,side:de}),this.o=new fe(n,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,t.e.fxs.add(this.o),this.life=.13,this.col(e)}col(t){this.c!==t&&(this.c=t,["uC0","uC1","uC2"].forEach((e,i)=>{let n=yl(t[i]),r=[1.2,1.7,2.6][i];this.u[e].value.set(n[0]*r,n[1]*r,n[2]*r)}))}dispose(){this.st.e.fxs.remove(this.o),this.g.dispose(),this.m.dispose()}push(t,e,i){let n=this.S;for(let h of n)h.t+=e;for(i&&t&&n.push({p:Float32Array.from(t),t:0,g:!this.on}),this.on=i;n.length&&n[0].t>this.life+.05;)n.shift();n.length>40&&n.shift();let r=this.pos.array,a=this.col_.array,l=0,c=this.M,o=5,u=(h,f,d,p,A)=>.5*(2*f+(d-h)*A+(2*h-5*f+4*d-p)*A*A+(3*f-h-3*d+p)*A*A*A);for(let h=0;h<n.length-1&&l<c-o;h++){if(n[h+1].g){l&&this.dup(r,a,l++);continue}let f=n[h>0&&!n[h].g?h-1:h],d=n[h],p=n[h+1],A=n[h+2<n.length&&!n[h+2].g?h+2:h+1];for(let m=0;m<o;m++){let g=m/o;for(let y=0;y<6;y++)r[l*6+y]=u(f.p[y],d.p[y],p.p[y],A.p[y],g);let _=Oi(0,1-(d.t+(p.t-d.t)*g)/this.life);a[l*8]=0,a[l*8+4]=1,a[l*8+3]=a[l*8+7]=_,l++}}if(n.length>1&&l<c){let h=n[n.length-1];for(let f=0;f<6;f++)r[l*6+f]=h.p[f];a[l*8]=0,a[l*8+4]=1,a[l*8+3]=a[l*8+7]=Oi(0,1-h.t/this.life),l++}this.g.setDrawRange(0,Oi(0,l-1)*6),this.pos.needsUpdate=this.col_.needsUpdate=!0,this.o.visible=l>1}dup(t,e,i){for(let n=0;n<6;n++)t[i*6+n]=t[(i-1)*6+n];for(let n=0;n<8;n++)e[i*8+n]=n%4===3?0:e[(i-1)*8+n]}};var mh=160,Bd=new me,mx=new zi,gx=new X,_x=new X,Rd=new an,Ia=class{constructor(t){this.e=t,this.k={};let e=t.Q.shq,i=`#define INST
`;this.m=Ue({v:i+Gr,f:i+cl,u:zt,shq:e,side:de}),this.md=Ni({v:i+Gr,u:zt,side:de})}set(t){let e=this.k[t];if(e)return e;let i=this.e.props.geo(t);if(!i)return this.k[t]={n:0,none:1};let n=new wi;for(let o in i.attributes)n.setAttribute(o,i.attributes[o]);n.setIndex(i.index);let r=new ei(new Float32Array(mh*16),16),a=new ei(new Float32Array(mh*4),4);r.setUsage(ii),a.setUsage(ii),n.setAttribute("aX",r),n.setAttribute("aT",a);let l=new fe(n,this.m),c=new fe(n,this.md);for(let o of[l,c])o.frustumCulled=!1,o.matrixAutoUpdate=!1;return this.e.extra.add(l),this.e.extraSh.add(c),this.k[t]={ig:n,X:r,T:a,a:l,b:c,n:0}}begin(){for(let t in this.k)this.k[t].n=0}add(t,e,i,n,r={}){let a=this.set(t);if(a.none||a.n>=mh)return;let l=a.n++;Rd.set(r.rx||0,r.ry||0,r.rz||0,"YXZ"),Bd.compose(_x.set(e,i,n),mx.setFromEuler(Rd),gx.setScalar(r.s||1)),Bd.toArray(a.X.array,l*16);let c=a.T.array,o=r.c;c[l*4]=o?o[0]:1,c[l*4+1]=o?o[1]:1,c[l*4+2]=o?o[2]:1,c[l*4+3]=r.e||0}end(){for(let t in this.k){let e=this.k[t];if(!e.none&&(e.ig.instanceCount=e.n,e.a.visible=e.b.visible=e.n>0,e.n))for(let i of[e.X,e.T])i.clearUpdateRanges(),i.addUpdateRange(0,e.n*i.itemSize),i.needsUpdate=!0}}dispose(){for(let t in this.k){let e=this.k[t];e.none||(this.e.extra.remove(e.a),this.e.extraSh.remove(e.b))}this.k={},this.m.dispose(),this.md.dispose()}},El=class{constructor(){this.s=Array.from({length:hs},()=>({id:null,k:0,L:null})),this.tr=[]}flash(t,e,i,n,r,a,l=1){this.tr.push({x:t,y:e,z:i,c:n,r,life:a,t:0,I:l})}reset(){for(let t of this.s)t.id=null,t.k=0,t.L=null;this.tr=[]}update(t,e,i,n){for(let u of e)u.d=Math.hypot(u.x-i.x,(u.z-i.z)*.85)-u.r*.5+(u.pri||0);e.sort((u,h)=>u.d-h.d),this.tr=this.tr.filter(u=>(u.t+=t)<u.life);let r=Math.min(3,this.tr.length),a=new Map;for(let u of e.slice(0,hs-r))a.set(u.id,u);for(let u of this.s)u.id!=null&&a.has(u.id)?(u.L=a.get(u.id),a.delete(u.id),u.k=Math.min(1,u.k+t*3)):u.id!=null&&(u.k-=t*5,u.k<=0&&(u.id=null,u.k=0));for(let[u,h]of a){let f=this.s.find(d=>d.id==null);if(!f)break;f.id=u,f.L=h,f.k=h.d<-2&&this.warm||this.warm?.02:1}this.warm=1;let l=0,c=mt.uPL.value,o=mt.uPC.value;for(let u of this.tr.slice(-r)){let h=1-u.t/u.life;c[l].set(u.x,u.y,u.z,u.r),o[l].set(u.c[0],u.c[1],u.c[2]).multiplyScalar(h*h*u.I),l++}for(let u of this.s){if(u.id==null||l>=hs)continue;let h=u.L,f=h.f?1-h.f*(.5+.5*Math.sin(n*11.3+h.x*5.1)*Math.sin(n*7.1+h.z*3.7))*.55-h.f*.12*Math.sin(n*23.7+h.x):1,d=h.f?.035:0;c[l].set(h.x+Math.sin(n*9+h.z)*d,h.y+Math.sin(n*13+h.x)*d,h.z+Math.cos(n*8+h.x)*d,h.r),o[l].set(h.c[0],h.c[1],h.c[2]).multiplyScalar(f*u.k*u.k),l++}mt.uPN.value=l}};var{sin:tn,cos:Qn,random:Ta,min:Sl,max:Cl,exp:xx,PI:ba,hypot:Dd,abs:vx,floor:Fd}=Math,at=(s,t)=>s+Ta()*(t-s),Be={GLOW:0,SMOKE:1,RING:2,SPARK:3,LEAF:4,FLAME:5,STAR:6,DROP:7,PETAL:8,LINE:9,FLARE:10},yx=`in vec3 position; in vec4 aP; in vec4 aV; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS; flat out float vW; out vec3 vN; out vec3 vL;
uniform vec4 uPL[8]; uniform vec3 uPC[8]; uniform int uPN;
void main(){ vec2 c=position.xy; vU=c; vS=vec2(aR.y,aR.z); vW=aP.w; vC=aC; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]), fw=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vec3 p; vN=fw;
  if(aR.w>.5&&aR.w<1.5){ vec3 d=aV.xyz; float L=max(length(d),1e-4); d/=L; vec3 s=normalize(cross(d,uCam-aP.xyz)); p=aP.xyz+s*c.x*aP.w+d*c.y*aV.w; } // stretched along its velocity
  else if(aR.w>1.5){ float a=aR.x,b=aR.x*1.7+aP.w*40.; mat3 A=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a)), B=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); mat3 M=A*B; p=aP.xyz+M*vec3(c.x*aP.w,0.,c.y*aV.w); vN=M*vec3(0.,1.,0.); } // tumbling leaf
  else { float a=aR.x; vec2 q=vec2(c.x*cos(a)-c.y*sin(a),c.x*sin(a)+c.y*cos(a)); p=aP.xyz+rt*q.x*aP.w+up*q.y*aV.w; }
  vP=p; vL=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-aP.xyz; float q=dot(d,d), r=uPL[i].w; if(q<r*r){ float k=q/(r*r); float at=1.-k*k; vL+=uPC[i]*at*at/(1.+q*.55); } }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Ex=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; flat in float vW; in vec3 vN; in vec3 vL; uniform sampler2D uHgt; uniform vec4 uMap;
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
  if(c.a<.002&&max(c.r,max(c.g,c.b))<.002) discard; oCol=c; }`,_h=class{constructor(t,e){this.max=e,this.n=0;let i=this.g=new wi;i.setAttribute("position",new Te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.A=["aP","aV","aC","aR"].map(n=>{let r=new ei(new Float32Array(e*4),4);return r.setUsage(ii),i.setAttribute(n,r),r}),this.m=Ue({v:yx,f:Ex,u:zt,transparent:!0,depthWrite:!1,side:de,shq:0}),this.m.blending=Ps,this.m.blendSrc=is,this.m.blendDst=Mr,this.m.blendEquation=Bn,this.o=new fe(i,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=6,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c,o=0,u=0,h=0,f=0,d=0,p=0){if(this.n>=this.max||l<=.003)return;let A=this.n++*4,[m,g,_,y]=this.A;m.array[A]=t,m.array[A+1]=e,m.array[A+2]=i,m.array[A+3]=n,g.array[A]=f,g.array[A+1]=d,g.array[A+2]=p,g.array[A+3]=r,_.array[A]=a[0],_.array[A+1]=a[1],_.array[A+2]=a[2],_.array[A+3]=l,y.array[A]=o,y.array[A+1]=c,y.array[A+2]=u,y.array[A+3]=h}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},Sx=`in vec3 position; in vec4 aP; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS;
void main(){ vec2 c=position.xy; vU=c; vC=aC; vS=aR.yz; float a=aR.x; vec2 q=vec2(c.x*cos(a)*aP.z+c.y*sin(a)*aP.w,-c.x*sin(a)*aP.z+c.y*cos(a)*aP.w); vec2 r=aP.xy+q; float y=textureLod(uHgt,(r-uMap.xy)*uMap.zw,0.).r; y=max(y,aR.w); vP=vec3(r.x,y+.022,r.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0004*gl_Position.w; }`,Cx=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; void main(){ int s=int(vS.x+.5); float r=length(vU); float a=0.; vec4 c; vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*shadowAt(vP,vec3(0.,1.,0.))*max(uSunDir.y,0.);
  if(s==0){ a=smoothstep(1.,.0,r); a=a*a*(3.-2.*a)*vC.a; c=vec4(0.,0.,0.,a); }
  else if(s==1){ float n=texture(uNoise,vU*.16+vS.y).g*.65+texture(uNoise,vU*.41+vS.y*2.).b*.45; a=smoothstep(.0,.14,1.-r-n*.95+.12); vec3 k=vC.rgb*li*(.6+.6*smoothstep(.0,.5,1.-r)); vec3 H=normalize(uSunDir+normalize(uCam-vP)); k+=uSunCol*pow(max(H.y,0.),60.)*.25*a; a*=vC.a; c=vec4(k*a,a); }
  else if(s==2){ float n=texture(uNoise,vU*.2+vS.y).g; a=smoothstep(1.,.35,r+(n-.5)*.9)*vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==3){ vec2 q=vU; float w=.30+.10*q.y; a=smoothstep(w+.12,w,abs(q.x-.05*q.y))*smoothstep(1.,.8,abs(q.y))*(1.-.7*smoothstep(.10,.03,abs(q.y+.18))); a*=vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==4){ float g=smoothstep(.07,.0,abs(r-.92))+.30*smoothstep(.3,.95,r)*step(r,.95); g*=.75+.25*sin(atan(vU.y,vU.x)*12.+uTime*5.); c=vec4(vC.rgb*g*vC.a,g*vC.a*.25); }
  else if(s==5){ float g=smoothstep(.12,.0,abs(r-.88))*step(r,1.); c=vec4(vC.rgb*g*vC.a,0.); }
  else if(s==6){ float g=smoothstep(1.,.3,abs(vU.x))*(.7+.3*sin(vU.y*60.-uTime*20.)); c=vec4(vC.rgb*g*vC.a,g*vC.a*.2); }
  else { float an=atan(vU.y,vU.x); float g=smoothstep(.10,.0,abs(r-.72))*(.5+.5*step(.0,sin(an*3.+uTime*2.))); c=vec4(vC.rgb*g*vC.a,0.); }
  oCol=c; }`,xh=class{constructor(t,e){this.max=e,this.n=0;let i=6,n=[],r=[];for(let l=0;l<=i;l++)for(let c=0;c<=i;c++)n.push(c/i*2-1,l/i*2-1,0);for(let l=0;l<i;l++)for(let c=0;c<i;c++){let o=l*(i+1)+c;r.push(o,o+i+1,o+1,o+1,o+i+1,o+i+2)}let a=this.g=new wi;a.setAttribute("position",new Te(n,3)),a.setIndex(r),this.A=["aP","aC","aR"].map(l=>{let c=new ei(new Float32Array(e*4),4);return c.setUsage(ii),a.setAttribute(l,c),c}),this.m=Ue({v:Sx,f:Cx,u:zt,transparent:!0,depthWrite:!1,side:de,shq:0}),this.m.blending=Ps,this.m.blendSrc=is,this.m.blendDst=Mr,this.o=new fe(a,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=1,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c=0,o=0,u=-99){if(this.n>=this.max||a<=.003)return;let h=this.n++*4,[f,d,p]=this.A;f.array[h]=t,f.array[h+1]=e,f.array[h+2]=i,f.array[h+3]=n,d.array[h]=r[0],d.array[h+1]=r[1],d.array[h+2]=r[2],d.array[h+3]=a,p.array[h]=c,p.array[h+1]=l,p.array[h+2]=o,p.array[h+3]=u}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},gh=s=>{let t=new Ot(s);return[t.r,t.g,t.b]},Ld={leaves:["#c8481c","#d8862a","#a83218","#d0a038","#8a8a34"].map(gh),petals:["#f4c8d4","#eab0c2","#fff0f4","#f2bccc"].map(gh),ash:["#8a8480","#6a6460"].map(gh)},Ba=class{constructor(t){this.e=t,this.l=[],this.Q=new _h(t,3200),this.D=new xh(t,520),this.acc={},this.max=1500}clear(){this.l.length=0}add(t){return this.l.length<this.max&&(t.t=t.t||0,t.s0=Ta(),this.l.push(t)),t}rate(t,e,i,n){let r=(this.acc[t]||0)+e*i;for(;r>=1;)n(),r--;this.acc[t]=r}sparks(t,e,i,n,r={}){let a=r.c||[3.2,2,.7];for(let l=0;l<n;l++){let c=at(0,2*ba),o=at(-.2,1.2),u=at(2,7)*(r.s||1);this.add({k:"spark",x:t,y:e,z:i,vx:Qn(c)*Qn(o)*u+(r.vx||0),vy:tn(o)*u+1,vz:tn(c)*Qn(o)*u+(r.vz||0),g:11,dr:1.4,w:at(.008,.018)*(r.w||1),len:at(.03,.055),c:a,life:at(.14,.42),bn:.45})}}blood(t,e,i,n,r,a){let l=Dd(r,a)||1;r/=l,a/=l;for(let c=0;c<n;c++){let o=at(1,5);this.add({k:"drop",x:t,y:e+at(-.15,.15),z:i,vx:r*o+at(-1.1,1.1),vy:at(.4,3.2),vz:a*o+at(-1.1,1.1),g:12,w:at(.012,.042),c:[.105,.004,.005],life:1.4,land:c%3===0})}for(let c=0;c<n/5;c++)this.add({k:"smoke",x:t,y:e,z:i,vx:r*at(.4,1.6),vy:at(.1,.6),vz:a*at(.4,1.6),dr:3,w:at(.1,.2),gr:1.6,c:[.13,.006,.007],a:.38,life:at(.25,.45)})}puff(t,e,i,n,r={}){for(let a=0;a<n;a++){let l=at(0,2*ba),c=at(.2,1)*(r.s||1);this.add({k:"smoke",x:t+at(-.1,.1),y:e+at(0,.12),z:i+at(-.1,.1),vx:Qn(l)*c+(r.vx||0),vy:at(.15,.7)*(r.up||1),vz:tn(l)*c+(r.vz||0),dr:2.6,w:at(.1,.22)*(r.w||1),gr:r.gr||1.5,c:r.c||[.42,.36,.28],a:(r.a||.34)*at(.6,1.1),life:at(.5,1.1)*(r.l||1),rot:at(0,6),rv:at(-.7,.7)})}}shard(t,e,i,n,r,a={}){for(let l=0;l<n;l++){let c=at(0,2*ba),o=at(.8,3.4);this.add({k:"shard",m:a.m||"splinter",x:t+at(-.2,.2),y:e+at(.1,.6),z:i+at(-.2,.2),vx:Qn(c)*o,vy:at(1.2,4.4),vz:tn(c)*o,g:12,rx:at(0,6),ry:at(0,6),wx:at(-14,14),wy:at(-10,10),sc:at(.6,1.25)*(a.s||1),c:r,life:at(2.2,4),bn:.3})}}boom(t,e,i){this.add({k:"flare",x:t,y:e+.5,z:i,w:3.4,c:[5,2.8,1],life:.16});for(let n=0;n<16;n++){let r=at(0,2*ba),a=at(1,4.4);this.add({k:"fire",x:t,y:e+at(.1,.6),z:i,vx:Qn(r)*a,vy:at(.6,3.2),vz:tn(r)*a,dr:4,w:at(.35,.75),c:[1.4,1,.8],life:at(.22,.5)})}this.sparks(t,e+.4,i,46,{s:1.7,w:1.4});for(let n=0;n<20;n++){let r=at(0,2*ba),a=at(.4,2.6);this.add({k:"smoke",x:t,y:e+at(.1,.8),z:i,vx:Qn(r)*a,vy:at(.5,2.2),vz:tn(r)*a,dr:2.2,w:at(.35,.8),gr:1.7,c:[.1,.09,.085],a:.55,life:at(1.1,2.6),rot:at(0,6),rv:at(-.5,.5)})}}fire(t,e,i,n,r,a,l=1){let c=this.e.Q.parts*l,o=0,u=String(t);for(let p=0;p<u.length;p++)o=(o*31+u.charCodeAt(p))%9973;let h=this.t0=performance.now()/1e3,f=(mt.uWind?mt.uWind.value.x:0)*.1,d=(mt.uWind?mt.uWind.value.z||mt.uWind.value.y:0)*.06;for(let p=0;p<4;p++){let A=(o*.377+p*.619)%1,m=(o*.731+p*.417)%1,g=.82+.18*tn(h*(5+3*A)+m*9),_=(p?.34+.22*A:.58)*r*g,y=(p?.17+.07*m:.25)*r,v=p?(A-.5)*.34*r:0,S=p?(m-.5)*.24*r:0;this.Q.add(e+v,i+_*.94,n+S,y,_,[1,1,1],1,Be.FLAME,0,(A+m*.5)%1,1,f,1,d)}this.rate(t+"e",3*c,a,()=>this.add({k:"ember",x:e,y:i+.2*r,z:n,vx:at(-.3,.3),vy:at(1,2.1),vz:at(-.3,.3),dr:.4,w:at(.01,.02),c:[3.4,1.1,.18],life:at(.8,1.9),fl:1.4,ph:at(0,6)})),this.rate(t+"s",1.6*c,a,()=>this.add({k:"smoke",x:e,y:i+.7*r,z:n,vx:0,vy:at(.6,1),vz:0,wd:.5,w:at(.13,.22)*r,gr:2.4,c:[.12,.11,.11],a:.22,life:at(1.6,2.6),rot:at(0,6),rv:at(-.4,.4),fi:.3}))}update(t){let e=mt.uWind.value,i=this.e.world;for(let n of this.l){if(n.t+=t,n.g&&!n.rest&&(n.vy-=n.g*t),n.dr){let r=xx(-n.dr*t);n.vx*=r,n.vy*=r,n.vz*=r}if(n.wd&&(n.vx+=(e.x*e.z*1.8*n.wd-n.vx*.4)*t,n.vz+=(e.y*e.z*1.8*n.wd-n.vz*.4)*t),!n.rest){if(n.fl){let r=n.t*2.3+n.ph;n.x+=tn(r)*n.fl*.3*t,n.z+=Qn(r*.83)*n.fl*.3*t,n.k==="leaf"&&(n.y+=Qn(r*2)*.22*t,n.rot+=t*n.rv*(.6+.5*tn(r)))}else n.rv&&(n.rot+=n.rv*t);if(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.wx&&(n.rx+=n.wx*t,n.ry+=n.wy*t),n.vy<0&&n.k!=="smoke"&&n.k!=="fly"){let a=(i.map?Cl(i.hAt(n.x,n.z),(n.k==="leaf"&&this.water!=null,-9)):0)+(n.k==="leaf"?.025:.02);n.y<a&&(n.y=a,n.k==="leaf"?(n.rest=1,n.flat=1,n.life=Sl(n.life,n.t+at(4,9))):n.k==="drop"?(n.land&&this.onDrop&&this.onDrop(n),n.t=n.life):n.k==="rain"?(n.t=n.life,Ta()<.35&&this.add({k:"ripple",x:n.x,y:a,z:n.z,w:.11,c:[.5,.55,.65],life:.28})):n.bn&&(n.vy*=-n.bn,n.vx*=.55,n.vz*=.55,n.wx&&(n.wx*=.5,n.wy*=.5),vx(n.vy)<.5&&(n.rest=1,n.vx=n.vy=n.vz=0)))}}}this.l.some(n=>n.t>=n.life)&&(this.l=this.l.filter(n=>n.t<n.life))}draw(t){let e=this.Q;for(let i of this.l){let n=i.t/i.life,r=Sl(1,(i.life-i.t)/(i.fo||.25*i.life)),a=Sl(1,i.t/(i.fi||.06));switch(i.k){case"spark":{let l=Dd(i.vx,i.vy,i.vz);e.add(i.x,i.y,i.z,i.w,Cl(i.w,l*i.len*.5),i.c,1-n*n,Be.SPARK,0,0,1,i.vx,i.vy+1e-4,i.vz);break}case"ember":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*(.6+.4*tn(i.t*17+i.ph))*1.6,Be.GLOW,0),e.add(i.x,i.y,i.z,i.w*4,i.w*4,i.c,a*r*.1,Be.GLOW,0);break;case"drop":e.add(i.x,i.y,i.z,i.w,i.w*1.6,i.c,1,Be.DROP,0,0,1,i.vx,i.vy+1e-4,i.vz);break;case"smoke":{let l=i.w*(1+(i.gr||1)*(1-(1-n)*(1-n)));e.add(i.x,i.y,i.z,l,l,i.c,i.a*a*(1-n)*(1-n*.3),Be.SMOKE,i.rot||0,i.s0);break}case"fire":{let l=i.w*(1-n*.45);e.add(i.x,i.y+l*.5,i.z,l,l*1.7,i.c,a*(1-n)*1.1,Be.FLAME,0,i.s0);break}case"leaf":e.add(i.x,i.y,i.z,i.w,i.w*1.35,i.c,a*r,i.sh||Be.LEAF,i.rest?i.rot*0+i.s0*.3:i.rot,i.s0,2);break;case"fly":{let l=Cl(0,tn(i.t*1.9+i.ph))*a*r;e.add(i.x,i.y,i.z,.028,.028,[2.6,3.4,.8],l*1.6,Be.GLOW),e.add(i.x,i.y,i.z,.24,.24,[.9,1.3,.3],l*.32,Be.GLOW);break}case"mote":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*i.a,Be.GLOW);break;case"mist":e.add(i.x,i.y,i.z,i.w,i.w*.55,i.c,i.a*a*r,Be.SMOKE,i.rot,i.s0);break;case"rain":e.add(i.x,i.y,i.z,.006,.28,[.35,.42,.5],.55,Be.SPARK,0,0,1,i.vx,i.vy,i.vz);break;case"ripple":this.D.add(i.x,i.z,i.w*(.3+n),i.w*(.3+n),i.c,(1-n)*.5,5);break;case"flare":e.add(i.x,i.y,i.z,i.w*(.5+n*.6),i.w*(.5+n*.6),i.c,(1-n)*(1-n),Be.FLARE,i.s0*6,i.s0);break;case"cut":{let l=1-(1-Sl(1,n*3.2))**3;e.add(i.x,i.y,i.z,i.w*(1-n)*1.4,i.L*l,i.c,(1-n)*(1-n)*1.3,Be.SPARK,0,0,1,i.dx,.35,i.dy);break}case"ring":e.add(i.x,i.y,i.z,i.w*(.15+.85*(1-(1-n)*(1-n))),i.w*(.15+.85*(1-(1-n)*(1-n))),i.c,1-n,Be.RING,0,.1*(1-n)+.02);break;case"gring":{let l=i.w*(.1+.9*(1-(1-n)**2.4));this.D.add(i.x,i.z,l,l,i.c,1-n,5);break}case"heal":e.add(i.x,i.y,i.z,.03,.1,i.c,a*r,Be.SPARK,0,0,0),e.add(i.x,i.y,i.z,.1,.1,i.c,a*r*.3,Be.GLOW);break;case"shard":t&&t.add(i.m,i.x,i.y,i.z,{rx:i.rx,ry:i.ry,s:i.sc*(r<1?r:1),c:i.c});break}}}weather(t,e,i,n,r){let a=this.e.Q.parts,l=mt.uWind.value,c=Cl(9,r*.55),o=()=>e.x+at(-c*1.25,c*1.25),u=()=>e.z+at(-c,c),h=l.x*l.z,f=l.y*l.z;if(t==="leaves"||t==="petals"){let d=Ld[t],p=t==="petals";this.rate(t,(p?15:8)*a,i,()=>this.add({k:"leaf",sh:p?Be.PETAL:Be.LEAF,x:o()-h*5,y:e.y+at(2.5,7.5),z:u()-f*5,vx:h*at(1.2,2.6),vy:-at(.5,.95),vz:f*at(1.2,2.6),fl:at(1.2,3),ph:at(0,6),rot:at(0,6),rv:at(1.5,4),w:p?at(.026,.04):at(.04,.068),c:d[Fd(Ta()*d.length)],life:16,fi:.6,fo:.8}))}t==="embers"&&(this.rate("wemb",15*a,i,()=>this.add({k:"ember",x:o(),y:e.y+at(0,2),z:u(),vx:h*1.2+at(-.3,.3),vy:at(.5,1.5),vz:f*1.2+at(-.3,.3),w:at(.011,.022),c:[3.2,1,.16],life:at(2.5,5),fl:2,ph:at(0,6),fi:.4})),this.rate("wash",12*a,i,()=>this.add({k:"leaf",x:o(),y:e.y+at(3,7),z:u(),vx:h*1.6,vy:-at(.3,.6),vz:f*1.6,fl:2.4,ph:at(0,6),rot:at(0,6),rv:at(2,5),w:at(.012,.028),c:Ld.ash[Fd(Ta()*2)],life:13,fi:.6}))),t==="fireflies"&&this.rate("fly",5*a,i,()=>{let d=o(),p=u();this.add({k:"fly",x:d,y:this.e.world.hAt(d,p)+at(.25,1.7),z:p,vx:at(-.3,.3),vy:at(-.05,.08),vz:at(-.3,.3),fl:1.6,ph:at(0,6),life:at(5,10),fi:1,fo:1.5})}),(t==="dust"||t==="fireflies")&&this.rate("dust",7*a,i,()=>this.add({k:"mote",x:o(),y:e.y+at(.3,3.5),z:u(),vx:at(-.1,.1),vy:at(-.05,.06),vz:at(-.1,.1),fl:.7,ph:at(0,6),w:at(.012,.024),c:[.9,.75,.5],a:.35,life:at(4,8),fi:1.5,fo:1.5})),t==="mist"&&this.rate("mist",1.1*a,i,()=>{let d=o()-h*6,p=u();this.add({k:"mist",x:d,y:this.e.world.hAt(d,p)+at(.4,1.6),z:p,vx:h*at(.5,1),vy:0,vz:f*at(.5,1),w:at(2.6,5.2),c:[.75,.82,.84],a:at(.05,.1),life:at(9,16),rot:at(-.2,.2),rv:at(-.03,.03),fi:3,fo:3})}),t==="rain"&&this.rate("rain",420*a,i,()=>{let d=at(3,9);this.add({k:"rain",x:o()+1,y:e.y+d,z:u(),vx:h*2.5,vy:-17,vz:f*2.5,life:1.2})})}};var{sin:Xe,cos:Ml,abs:Pd,min:Wr,max:ms,PI:Si,hypot:Mx,sqrt:vh,exp:wx,acos:DS}=Math,Ix=s=>{let t=new Ot("#"+s);return new X(t.r,t.g,t.b)},FS=new Float32Array(4),LS=new Float32Array(4);var Ti=(s,t)=>{let e=new Float32Array(4);return li(e,0,s,0,t,0),e},Js=(s,t)=>{let e=[0,0,0];return pi(s,0,t[0],t[1],t[2],e,0),e},en=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],qr=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Ra=s=>Mx(s[0],s[1],s[2]),bx={wolf:{curl:-.25,tail:.15},dog:{curl:.5,tail:.3},kuro:{side:.62,curl:1.42,tail:.4,base:1},boar:{curl:0,tail:.2,stiff:1}},wl=class{constructor(t,e){this.S=t,this.key=e;let i=t.e.beasts,n=this.g=i.geo(e);if(!n._i){for(let o of["aJ","aM"])n.attributes[o].gpuType=ss;n._i=1}let r=this.B=n.userData.rig;this.n=r.length,this.ix={},r.forEach((o,u)=>this.ix[o.r]=u),this.q=Array.from({length:this.n},()=>new Float32Array([0,0,0,1])),this.p=r.map(o=>o.h.slice()),this.m=new Float32Array(408),this.T=bx[e],this.H=n.userData.height;let a=i.meta.pal[e].slice();for(;a.length<20;)a.push("000000");this.u={uB:{value:this.m},uPal:{value:a.map(Ix)},uLag:{value:new Ut(0,0,0,1)},uFx:{value:new Ut(0,1,0,0)},uRimC:{value:new Ut(.8,.9,1,.8)},uDet:{value:t.st.det},uHgt:zt.uHgt};let l=t.e.Q.shq;this.mt=Ue({v:Ys,f:Ah,u:this.u,shq:l,side:de}),this.md=Ni({v:Ys,u:this.u,side:de}),this.a=new fe(n.l1||n,this.mt),this.d=new fe(n.l2||n,this.md);for(let o of[this.a,this.d])o.frustumCulled=!1,o.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d),this.sil=new Qr(t.e,n.l2||n,Ys,this.u),this.ph=Math.random(),this.yaw=null,this.sp=0,this.dk=0,this.sit=0,this.lk=0,this.vy=0,this.pit=0,this.rnd=Math.random()*9;let c=this.ix;this.legs=["fl","fr","hl","hr"].map(o=>{let u=[0,1,2,3,4].map(A=>c[o+A]).filter(A=>A!=null),h=c[o+4],f=[c[o+1],c[o+2],c[o+3]],d=h!=null?r[h].h:r[f[2]].t,p={k:o,front:o[0]==="f",root:c[o+0],ch:f,paw:h,toe:d,L:[Ra(en(r[f[1]].h,r[f[0]].h)),Ra(en(r[f[2]].h,r[f[1]].h)),Ra(en(d,r[f[2]].h))]};return p.reach=p.L[0]+p.L[1]+p.L[2],p})}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){let t=this.S.e;this.sil.dispose(),t.extra.remove(this.a),t.extraSh.remove(this.d),this.mt.dispose(),this.md.dispose()}set(t,e,i){this.q[t].set(e),this.p[t][0]=i[0],this.p[t][1]=i[1],this.p[t][2]=i[2]}child(t,e){let i=this.B,n=i[t].p,r=Js(this.q[n],en(i[t].h,i[n].h));this.set(t,e?Ti(this.q[n],e):this.q[n],qr(this.p[n],r))}update(t,e){let i=this.S,n=this.B,r=this.ix,a=this.T,l=i.e.world;(this.yaw==null||e.jump)&&(this.yaw=e.yaw,this.px=e.x,this.pz=e.z);let c=ps(e.yaw-this.yaw),o=c*(1-wx(-10*t));this.yaw=ps(this.yaw+o),this.wv=Oe(this.wv||0,t>0?o/t:0,9,t),this.sp=Oe(this.sp,e.sp||0,9,t);let u=this.sp,h=i.time+this.rnd;this.dk=Oe(this.dk,e.dead?1:0,7,t);let f=1-this.dk,d=this.legs[0].reach,p=u/vh(9.8*d),A=1-Ki(.35,.6,p),m=Ki(1.35,1.8,p),g=A*.95+(1-A-m)*.52+m*.42,_=A*.62+(1-A-m)*.46+m*.3,y=g*vh(d/.55)/(1+.12*ms(0,p-1.8)),v=Ki(.12,.5,u);this.ph=(this.ph+t/y*v)%1;let S=this.ph,M={hl:0,fl:.25*A+.5*(1-A-m)+.56*m,hr:.5*A+.5*(1-A-m)+.1*m,fr:.75*A+0+.66*m};M.fr<.2&&m<.5&&(M.fr=.75*A%1);let x=e.wind!=null&&!e.charge?e.wind:0,w=e.leap?e.bite:0;this.sit=Oe(this.sit,e.sit?1:0,4,t);let N=Xe(h*2.1)*.006*(1-v),B=v*(m*.055*Xe(S*2*Si+1.1)+(1-m)*.014*Xe(S*4*Si))-x*.13*this.H-(e.hurt?.05:0),F=0,R=v*m*.13*Xe(S*2*Si)+(e.hurt?.12:0)+(w?-.55+w*1:0)-x*.02+(e.dig?.12:0)-this.sit*.55,O=ms(-.22,Wr(.22,-this.wv*u*.02))+this.dk*(Si/2)*(this.rnd>4.5?1:-1),I=ge(0,1,0,this.yaw),z=Ti(Ti(I,ge(0,0,1,O)),ge(1,0,0,R)),H=n[r.hip].h,D=[0,H[1]*.92,0],k=[e.x,e.y+(H[1]*.92+B+N)*f+this.dk*.17*(this.H/.8)-this.sit*H[1]*.28,e.z],U=qr(k,Js(z,en(H,D))),q=v*m*.3*Ml(S*2*Si+.3)+x*.15,W=ms(-.35,Wr(.35,-this.wv*.05));this.set(r.hip,Ti(z,Ti(ge(1,0,0,q*.5),ge(0,1,0,W*-.6))),U);let tt=["sp1","sp2","sp3"].filter(Mt=>r[Mt]!=null);for(let Mt of tt)this.child(r[Mt],Ti(ge(1,0,0,-q/tt.length*1),ge(0,1,0,W*.6)));let lt=e.look!=null?ps(e.look-this.yaw):0;Pd(lt)>2&&(lt=0),this.lk=Oe(this.lk,ms(-1,Wr(1,lt)),5,t);let K=v*(1-m)*.05*Xe(S*4*Si)-v*m*.1*Xe(S*2*Si+.6),ct=Oe(this.low||0,e.dig?.85:e.alert?.42:e.sniff?.8:v*m*.35,6,t);this.low=ct;let yt=e.bite!=null?Xe(Wr(1,e.bite*1.2)*Si):0,pt=ct+K+x*.35-yt*.4-this.dk*.3;this.child(r.neck,Ti(ge(0,1,0,this.lk*.45+(e.idle2||0)),ge(1,0,0,pt*(a.stiff?.25:.75)))),this.child(r.head,Ti(ge(0,1,0,this.lk*.5),ge(1,0,0,-pt*.35+(e.dig?Xe(h*15)*.1:0)+yt*.3))),r.jaw!=null&&this.child(r.jaw,ge(1,0,0,yt*.55+(e.alert?.1+.05*Xe(h*9):.03+.05*v*(.5+.5*Xe(h*8))))),r.nose!=null&&this.child(r.nose);let ot=e.wag||0;for(let Mt=0;Mt<4;Mt++){let qt=r["ta"+Mt];if(qt==null)break;let re=(Mt===0?a.base||a.curl*.75:a.curl)*f+(v*.15-x*.2)*(Mt?.3:1);this.child(qt,Ti(Mt===0&&a.side?Ti(ge(0,0,1,a.side*f),ge(0,1,0,a.side*.5*f)):ge(0,0,1,0),Ti(ge(0,1,0,(Xe(h*(ot?13:1.7)-Mt*.7)*(a.tail*(ot?1.1:.35))+this.wv*.05)*f),ge(1,0,0,re+Xe(h*1.3-Mt)*.03))))}let Bt=[Xe(this.yaw),Ml(this.yaw)],te=Ml(this.yaw),Rt=Xe(this.yaw);for(let Mt of this.legs){let qt=Mt.ch;Mt.root!=null&&this.child(Mt.root);let re=n[qt[0]].p,ee=qr(this.p[re],Js(this.q[re],en(n[qt[0]].h,n[re].h))),we=((S+M[Mt.k])%1+1)%1,le=Wr(Mt.reach*.62,u*y*_*.5)*v,Re,_e,Le=0;if(we<_)Re=le*(1-2*we/_),_e=0;else{Le=(we-_)/(1-_);let Tt=Le*Le*(3-2*Le);Re=-le+2*le*Tt,_e=Xe(Le*Si)*Mt.reach*(.1+.1*m)*v}w&&(Re=(Mt.front?1:-1)*Mt.reach*.55*Xe(w*Si),_e=Mt.reach*.3*Xe(w*Si),Le=.6),e.dig&&Mt.front&&(Re=.05+.1*Xe(h*15+(Mt.k==="fl"?0:Si)),_e=.05+.05*Ml(h*15+(Mt.k==="fl"?0:Si)));let V=Mt.toe[0]*(1-.15*m),Ze=Mt.toe[2]+Re+(Mt.front?0:this.sit*.26),Ee=e.x+V*te+Ze*Rt,Se=e.z-V*Rt+Ze*te,vt=l.map?l.hAt(Ee,Se):0,Pe=e.y-l.hAt(e.x,e.z),Qt=[Ee,vt+ms(0,Pe)+Mt.toe[1]+_e,Se],Ht=this.q[re];if(this.dk>.01){let Tt=qr(ee,Js(Ht,[0,-Mt.reach*.8,(Mt.front?.1:-.05)*Mt.reach]));Tt[1]=ms(Tt[1],e.y+.05),Qt=Qt.map((Yt,Ct)=>Yt+(Tt[Ct]-Yt)*this.dk)}let b=Ti(I,ge(1,0,0,(Mt.front,1*(Xe(Le*Si)*(Mt.front?.9:.75)+(we<_?(we/_)**3*.45*v:0)+x*.15)))),E=this.dk>.3?Ht:b,Y=Js(E,en(Mt.toe,n[qt[2]].h)),ht=en(Qt,Y),st=en(ht,ee),ft=Ra(st),At=Mt.L[0],et=Mt.L[1],nt=(At+et)*.995;ft>nt&&(st=st.map(Tt=>Tt*nt/ft),ft=nt),ft=ms(ft,Pd(At-et)+.01);let gt=ms(-1,Wr(1,(At*At+ft*ft-et*et)/(2*At*ft))),L=vh(1-gt*gt),it=st.map(Tt=>Tt/ft),j=Js(Ht,[0,0,Mt.front?-1:1]),_t=j[0]*it[0]+j[1]*it[1]+j[2]*it[2],dt=[j[0]-it[0]*_t,j[1]-it[1]*_t,j[2]-it[2]*_t],xt=Ra(dt)||1,Pt=[0,1,2].map(Tt=>ee[Tt]+it[Tt]*At*gt+dt[Tt]/xt*At*L),ie=qr(ee,st),ut=(Tt,Yt,Ct,xe)=>{let He=Js(Ht,en(n[xe].h,n[Tt].h)),ki=en(Ct,Yt);this.set(Tt,Ti(Al(He[0],He[1],He[2],ki[0],ki[1],ki[2]),Ht),Yt)};ut(qt[0],ee,Pt,qt[1]),ut(qt[1],Pt,ie,qt[2]),this.set(qt[2],E,ie),Mt.paw!=null&&this.set(Mt.paw,this.dk>.3?Ht:Ti(I,ge(1,0,0,Xe(Le*Si)*.9)),qr(ie,Y))}let kt=this.m;for(let Mt=0;Mt<this.n;Mt++){let[qt,re,ee,we]=this.q[Mt],le=n[Mt].h,Re=this.p[Mt],_e=Mt*12,Le=1-2*(re*re+ee*ee),V=2*(qt*re-ee*we),Ze=2*(qt*ee+re*we),Ee=2*(qt*re+ee*we),Se=1-2*(qt*qt+ee*ee),vt=2*(re*ee-qt*we),Pe=2*(qt*ee-re*we),Qt=2*(re*ee+qt*we),Ht=1-2*(qt*qt+re*re);kt[_e]=Le,kt[_e+1]=V,kt[_e+2]=Ze,kt[_e+3]=Re[0]-(Le*le[0]+V*le[1]+Ze*le[2]),kt[_e+4]=Ee,kt[_e+5]=Se,kt[_e+6]=vt,kt[_e+7]=Re[1]-(Ee*le[0]+Se*le[1]+vt*le[2]),kt[_e+8]=Pe,kt[_e+9]=Qt,kt[_e+10]=Ht,kt[_e+11]=Re[2]-(Pe*le[0]+Qt*le[1]+Ht*le[2])}let Vt=this.u.uFx.value;Vt.x=e.flash||0,Vt.y=e.alpha==null?1:e.alpha,this.mt.transparent=Vt.y<.999,Vt.z=Oe(Vt.z,e.tele||0,18,t);let Kt=this.u.uRimC.value;Kt.x=mt.uSky.value.r,Kt.y=mt.uSky.value.g,Kt.z=mt.uSky.value.b,(this.key==="kuro"||this.pet)&&(Kt.w=G.mapId==="grove"?3.4:1.4),Bx(this)&&(this.a.geometry=i.e.dist>11?this.g.l1:this.g),this.a.visible=this.d.visible=Vt.y>.01,e.dead||(i.blob(e.x+Bt[0]*.02,e.z+Bt[1]*.02,.3*this.H/.8,.4),i.blob(e.x+Bt[0]*.4*this.H,e.z+Bt[1]*.4*this.H,.22*this.H/.8,.35),i.blob(e.x-Bt[0]*.4*this.H,e.z-Bt[1]*.4*this.H,.22*this.H/.8,.35))}},Nd="uniform float uScat; in vec3 position; in vec3 normal; in vec4 aA; in vec4 aB; out vec3 vN; out vec3 vP; void main(){ float t=uTime*aB.x+aB.y; vec2 c=aA.xz; float R=aA.w*(1.+uScat*2.6); vec3 ctr=vec3(c.x+cos(t)*R,aA.y+sin(t*1.7+aB.y)*1.1,c.y+sin(t)*R); float s=sign(aB.x); vec3 f=vec3(-sin(t)*s,0.,cos(t)*s); vec3 l=vec3(f.z,0.,-f.x); float gl=max(uScat,smoothstep(-.2,.35,sin(uTime*.7+aB.z*5.))); float fl=sin(uTime*(8.5+aB.z*1.5)+aB.z*9.)*gl; vec3 p=position; float ax=abs(p.x); p.y+=fl*ax*ax*1.25+(1.-gl)*ax*.12; p.z-=abs(fl)*ax*.10; p.y+=-fl*.03; float bk=.38*s; vec3 q=vec3(p.x*cos(bk)-p.y*sin(bk),p.x*sin(bk)+p.y*cos(bk),p.z); vP=ctr+l*q.x+vec3(0.,1.,0.)*q.y+f*q.z; vN=l*normal.x+vec3(0.,normal.y,0.)+f*normal.z; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Tx="in vec3 vN; in vec3 vP; void main(){ Surf s=surf(); s.alb=vec3(.012,.012,.016); s.n=normalize(vN); if(!gl_FrontFacing) s.n=-s.n; s.gn=s.n; s.rough=.38; s.spec=1.; vec3 v=normalize(uCam-vP); oCol=vec4(fog(shade(s,vP,v,1.),vP),1.); }",Bx=s=>s.g.l1,Il=class{constructor(t,e){let i=t.e,n=i.beasts.geo("raven"),r=new wi;r.setAttribute("position",n.attributes.position),r.setAttribute("normal",n.attributes.normal),r.setIndex(n.index);let a=new Float32Array(e.length*4),l=new Float32Array(e.length*4);e.forEach((c,o)=>{a.set([c.x,c.y,c.z,c.r],o*4),l.set([c.w,c.p,c.s,0],o*4)}),r.setAttribute("aA",new ei(a,4)),r.setAttribute("aB",new ei(l,4)),r.instanceCount=e.length,this.u=Object.assign({},zt,{uScat:{value:0}}),this.m=Ue({v:Nd,f:Tx,u:this.u,shq:0,side:de}),this.md=Ni({v:Nd,u:this.u,side:de}),this.a=new fe(r,this.m),this.d=new fe(r.l2||r,this.md),this.e=i,this.g=r;for(let c of[this.a,this.d])c.frustumCulled=!1,c.matrixAutoUpdate=!1;i.extra.add(this.a),i.extraSh.add(this.d)}dispose(){this.e.extra.remove(this.a),this.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}};function Ud(s){let{sin:t,cos:e,min:i,max:n,PI:r,round:a}=Math,l=f=>n(0,i(1,f)),c=(f,d,p,A,m,g,_)=>{ctx.fillStyle=_||"rgba(8,7,9,.62)",ctx.fillRect(f-p/2-.5,d-.5,p+1,A+1),ctx.fillStyle=g,ctx.fillRect(f-p/2,d,p*l(m),A)},o=(f,d,p,A)=>{ctx.save(),ctx.translate(f,d);let m=6.2,g=1.2+2.6*p;ctx.beginPath(),ctx.moveTo(-m,0),ctx.quadraticCurveTo(0,-g*1.9,m,0),ctx.quadraticCurveTo(0,g*1.9,-m,0),ctx.closePath(),ctx.fillStyle="rgba(8,7,9,.72)",ctx.fill(),ctx.save(),ctx.clip(),ctx.fillStyle=A?"#e2522e":"#e0b860",ctx.fillRect(-m,-g*2,m*2*p,g*4),ctx.fillStyle="#140c0a",ctx.beginPath(),ctx.arc(0,0,i(g*.85,2),0,r*2),ctx.fill(),ctx.restore(),ctx.lineWidth=.8,ctx.strokeStyle=A?"#ffb090":"#f2e2b8",ctx.stroke(),ctx.restore()},u=(f,d,p,A=1)=>{ctx.save(),ctx.translate(f,d),ctx.scale(A,A),ctx.beginPath(),ctx.moveTo(-1.7,-11),ctx.lineTo(1.7,-11),ctx.lineTo(.8,-3.2),ctx.lineTo(-.8,-3.2),ctx.closePath(),ctx.moveTo(1.4,-.6),ctx.arc(0,-.6,1.4,0,r*2),ctx.lineWidth=2,ctx.strokeStyle="rgba(8,7,9,.75)",ctx.lineJoin="round",ctx.stroke(),ctx.fillStyle=p,ctx.fill(),ctx.restore()},h=(f,d,p)=>{let A=.5+.5*t(p*26);ctx.save(),ctx.translate(f,d),ctx.rotate(r/4),ctx.fillStyle=`rgba(${150+70*A|0},16,10,.92)`,ctx.fillRect(-6.4,-6.4,12.8,12.8),ctx.strokeStyle="#ffd9c8",ctx.lineWidth=.7,ctx.strokeRect(-5.4,-5.4,10.8,10.8),ctx.restore(),text("\u5371",f,d-5.6,{size:10.5,bold:!0,align:"center",color:"#fff2ea",shadow:!1})};s.drawOverlay=function(){if(!this.ready||this.cur!==(G.map&&G.map.id))return;let f=(A,m,g)=>this.toScreen(A,m,g),d=this.time,p=[];for(let A of G.ents)!A.dead&&A.state==="search"&&A.lastSeen&&!p.some(m=>Math.hypot(m.x-A.lastSeen.x,m.y-A.lastSeen.y)<24)&&p.push(A.lastSeen);for(let A of p){if(Math.hypot(A.x-G.pl.x,A.y-G.pl.y)<20)continue;let[m,g]=f(A.x,A.y,.05),_=15+t(d*2.6)*1;ctx.save(),ctx.translate(m,g),ctx.scale(1,.74),ctx.rotate(d*.25),inkImg("enso",-_,-_,_*2,_*2,"#cfd8ea",.42),ctx.restore(),o(m,g,.5,!1)}for(let A of G.ents){if(A.dead)continue;let m=this.st.act.get("e"+this.idOf(A)),g=(m?m.rig.h:1.05)*(A.pose?.8:1)+(A.z||0)*.05,[_,y]=f(A.x,A.y,g+.3);if(!(_<-30||_>VW+30||y<-30||y>VH+30)){if(A.state==="alert")u(_,y,"#ff4a2c",1+.35*n(0,1-A.t*5));else if(A.state==="suspicious"||A.aware>.05&&!inCombat(A))o(_,y-5,l(A.aware),A.aware>.6);else if(A.state==="search")o(_,y-5,.55+.2*t(d*4),!1);else if(A.st.blind>0||A.st.stun>0||A.state==="broken")for(let v=0;v<3;v++){let S=d*5+v*2.1;ctx.globalAlpha=.55+.45*t(S),ctx.fillStyle="#ffe9a8";let M=_+e(S)*6,x=y-1+t(S)*1.8;ctx.beginPath(),ctx.moveTo(M,x-1.8),ctx.lineTo(M+.6,x-.6),ctx.lineTo(M+1.8,x),ctx.lineTo(M+.6,x+.6),ctx.lineTo(M,x+1.8),ctx.lineTo(M-.6,x+.6),ctx.lineTo(M-1.8,x),ctx.lineTo(M-.6,x-.6),ctx.fill(),ctx.globalAlpha=1}if(A.state==="wind"&&A.perilous&&h(_,y-12,A.t),A.marked>0&&!inCombat(A)&&(ctx.globalAlpha=i(1,A.marked),ctx.fillStyle="#e8d8a0",ctx.beginPath(),ctx.moveTo(_-3,y-15),ctx.lineTo(_+3,y-15),ctx.lineTo(_,y-10.5),ctx.fill(),ctx.globalAlpha=1),!A.boss){let[v,S]=f(A.x,A.y,g+.12);if(A.hp<A.maxhp&&c(v,S,22,1.8,A.hp/A.maxhp,"#c8402c"),A.posture>1){let M=l(A.posture/A.postureMax);ctx.fillStyle=A.state==="broken"?"#ff5a3c":M>.75?"#ffb040":"#d8a048",ctx.fillRect(v-11*M,S+3,22*M,1.1)}}if(G.dbTarget===A){let v=.5+.5*t(d*8),[S,M]=f(A.x,A.y,g*.62);ctx.save(),ctx.translate(S,M),ctx.rotate(d*.8),ctx.strokeStyle=`rgba(255,70,44,${.65+v*.35})`,ctx.lineWidth=1.3;for(let N=0;N<4;N++)ctx.beginPath(),ctx.arc(0,0,9+v*1.6,N*r/2+.25,N*r/2+1.2),ctx.stroke();ctx.restore(),ctx.fillStyle="#ff4a2c",ctx.beginPath(),ctx.arc(S,M,1.8,0,r*2),ctx.fill();let x=G.pl,w=x.y<A.y-2&&Math.abs(x.x-A.x)<34?f(x.x,x.y,2.05)[1]-6:1e4;UI.prompt3d={x:_,y:i(y-12,w),s:A.dbKind==="assassinate"?"Assassinate":"Deathblow",c:"#ff9a84"}}}}for(let A of G.fx)if(A.type==="num"){let m=A.t/A.life,g=1-(1-m)*(1-m),[_,y]=f(A.x,A.y+14,1.35),v=m<.12?1.35-m*2.9:1,S=A.s.length>4,M=S?0:A.side||0,x=(A.lane||0)>>(S?0:1);ctx.globalAlpha=l(1.7-m*1.7),text(A.s,_+M*(15+3*A.s.length+11*g),y+3-20*g+7*m*m-x*12-(S?6:0),{size:(A.big?13:9.5)*v,bold:!0,align:"center",color:A.col}),ctx.globalAlpha=1}this.itemHint&&this.itemHint(f)}}var{sin:ae,cos:ni,abs:Ci,min:jt,max:Mi,PI:Mh,hypot:pe,atan2:gi,exp:Sh,floor:Bi,sqrt:JS}=Math,wt=.1,We=1.6,wh=X,Rx=s=>{let t=new Ot(s);return[t.r,t.g,t.b]},Od={},yh=s=>Od[s]||(Od[s]=Rx(s)),Kr=(s,t)=>{let e=ae(s*127.1+t*311.7)*43758.5453;return e-Bi(e)},nn=(s,t,e,i)=>s+(t-s)*(1-Sh(-e*i));var Gn=s=>Mh/2-s,rt=(s,t)=>s+Math.random()*(t-s),Dx="CUXOVKL_t",kd="kagenuma_g3",T=window.R3={U:mt,T:1,ok:!1,active:!1,want3d:!0,q:2,lens:1,ready:!1,time:0,prog:0,cur:null,camK:{d:25,p:48,y:0,fov:28,fy:.9},ov:null,loadSettings(){let s={};try{s=JSON.parse(localStorage.getItem(kd)||"{}")||{}}catch{}let t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0;this.q=s.q!=null?s.q:t?1:2,this.lens=s.lens!=null?s.lens:1,this.auto=s.auto!==!1,this.man=!!s.man},saveSettings(){try{localStorage.setItem(kd,JSON.stringify({q:this.q,lens:this.lens,auto:this.auto,man:this.man}))}catch{}},init(){this.loadSettings();let s=document.getElementById("world");return this.e=new ul(s,this.q),this.ok=!0,!0},async load(s){let t=this.e;await t.load(e=>{this.prog=e,s&&s(e)}),this.resize(),this.st=new wa(t),this.pr=new Ia(t),this.lt=new El,this.ps=new Ba(t),this.packs={},t.world.uFlow=t.world.uFlow||{value:new Ut(0,1,.35,1)},this.ready=!0,this.active=!0,this.ps.onDrop=e=>{Math.random()<.8&&this.blots.push({x:e.x,z:e.z,s:rt(.05,.16),t:0,life:26,r:rt(0,6),k:Math.random()}),this.blots.length>90&&this.blots.shift()}},async loadPackFor(s){return this.packs[s]||(this.packs[s]=await cs(this.e.base+"maps/"+s+".kgp"))},async prepare(s){if(!this.ready)return;let t=await this.loadPackFor(s);if(this.cur===s&&this.e.world.pk===t){this.resetMap(s);return}for(let i in this.packs)i!==s&&delete this.packs[i];let e=this.e;this.st.clear(),dl(fl[s],e),e.world.build(t),dl(fl[s],e),this.cur=s,this.pk=t,this.ravens(s),this.resetMap(s)},ravens(s){this.rv&&(this.rv.dispose(),this.rv=null);let t=kx[s];if(!t||!this.e.beasts)return;let e=[];t.forEach(([i,n,r,a,l],c)=>{for(let o=0;o<l;o++){let u=a*(.8+.22*o),h=(c+o)%2?1:-1;e.push({x:i*1.6,y:r+o*.9+this.e.world.hAt(i*1.6,n*1.6),z:n*1.6,r:u,w:h*4.2/u,p:c*2.1+o*(.55+.2*c),s:(c*3+o)%5/5})}}),this.rv=new Il(this,e)},dropBeasts(){if(this.beasts){for(let s of this.beasts.values())s.dispose();this.beasts.clear()}},resetMap(s){this.ps.clear(),this.lt.reset(),this.blots=[],this.dropBeasts(),this.env=fl[s],this.applyLens(),this.cells=null,this.snap=!0,this.warmW=6,this.mem=new WeakMap,this.dying=[]},setQuality(s,t){if(this.q=clamp(s,0,3),this.man=!t,this.saveSettings(),!this.ready)return;let e=this.e;this.pr.dispose(),this.st.clear(),this.dropBeasts(),e.scale=1,e.setQ(this.q);for(let i of["Q","D"])e.fxs.remove(this.ps[i].o);this.pr=new Ia(e),this.ps=Object.assign(new Ba(e),{onDrop:this.ps.onDrop}),this.st=new wa(e),this.beasts=null,this.cur&&(dl(this.env,e),this.applyLens()),this.snap=!0},setLens(s){this.lens=clamp(s,0,2),this.saveSettings(),this.applyLens()},applyLens(){let s=this.env;if(!s||!this.e)return;let t=[{b:.55,v:.5,g:0,s:.5},{b:1,v:1,g:.45,s:.26},{b:1.35,v:1.2,g:1,s:.3}][this.lens],e=this.e.pp;e.bloom=s.bloom*t.b,e.vig=s.vig*t.v,e.grain=t.g,e.sharpen=t.s},resize(){if(!this.ok)return;let s=innerWidth,t=innerHeight;this.e.r&&(this.ready||this.prog>.5)&&this.e.resize(s,t,window.devicePixelRatio||1)},toScreen(s,t,e=0){let i=s*wt,n=t*wt,r=this.e.project(i,this.e.world.hAt(i,n)+e,n,Xd);return[(r.x*cv.width-OX)/SCALE,(r.y*cv.height-OY)/SCALE]}};T.idOf=s=>_s(s).id;var Xd={},Eh=new wh;T.titleCam=()=>{T.title=1,T.camO={d:8.6,p:8,y:-5,fy:1.72,x:G.pl.x*wt-1.9,z:G.pl.y*wt-.5,dof:.22,k:1},T.titleO=T.camO,T.snap=!0};var Fx=[[-2.7,-6.6,2.1],[-.9,-5.6,1.3],[.8,-6.9,2.3],[2.6,-5.7,1.6],[4.4,-7,2]];function Lx(s){T.wz0==null&&(T.wz0=mt.uWind.value.z),mt.uWind.value.z=1.25+.3*ae(T.time*.5);let t=G.pl.x*wt,e=G.pl.y*wt,i=T.e.world,n=T.camO;n.y=-5+1.6*ae(T.time*.11),n.x=t-1.9+.18*ae(T.time*.13+1),Fx.forEach(([r,a,l],c)=>{let o=t+r,u=e+a,h=i.hAt(o,u);T.ps.fire("tf"+c,o,h+.1,u,l,s,.8),T.glow(o,h+.7*l,u,2.2*l,[1.5,.62,.18],.3),T.LL.push({id:"tl"+c,x:o,y:h+1.5,z:u+.6,r:11,c:[6.5,2.7,.85],f:.5,pri:-9}),T.ps.rate("ts"+c,1.1,s,()=>T.ps.add({k:"smoke",x:o,y:h+1.4*l,z:u,vx:0,vy:rt(.8,1.5),vz:0,wd:.9,w:rt(.6,1.1),gr:2.8,c:[.09,.075,.07],a:.3,life:rt(4,7),ro:rt(-.4,.4)}))})}var Yd=()=>G.alpha==null?1:G.alpha,Tl=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.px:s.x,e=s._ox;return e==null||Ci(t-e)>24?t:e+(t-e)*Yd()},Bl=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.py:s.y,e=s._oy;return e==null||Ci(t-e)>24?t:e+(t-e)*Yd()},zn=(s,t)=>(t.x=Tl(s)*wt,t.z=Bl(s)*wt,t.y=T.e.world.hAt(t.x,t.z)+(s.z||0)*wt*.5,t),_s=s=>{let t=T.mem.get(s);return t||T.mem.set(s,t={id:++Px,t:0,n:0}),t},Px=0,Qd={nin:["nin","nins"],kat:["kat","kats"],kama:["kama",null],dark:["nin","nins"]};function Nx(s){let t=ITEMS[P.eq.weapon]||{},e=Qd[t.wt]||Qd.nin,i=t.trail||["#6a7888","#a0b0c0","#e8eef4"];if(T.wk!==P.eq.weapon||s._w!==P.eq.weapon){s._w=T.wk=P.eq.weapon;let n=t.col3||{};s.L.st="one",s.setWeapon(e[0],e[1],Object.assign({16:"#c4c8cc",17:"#4a4a52",18:"#1c1c26",19:"#16161c"},n))}return i}function $s(s){return s*s*(3-2*s)}function Ux(s){let t=G.pl,e=T.st.get("ren","ren"),i={};zn(t,i);let n=Nx(e),r=angOf(t);i.yaw=Gn(r);let a=(p,A)=>{i.act=Object.assign({k:p},A)},l=G.inFight||G.ents.some(p=>!p.dead&&inCombat(p)&&pe(p.x-t.x,p.y-t.y)<170);T.drawT=l||["attack","dash","spin","guard","deathblow","recoil","stagger"].includes(t.state)||t.charge>.1?3.2:Mi(0,(T.drawT||0)-s);let c=T.drawT>0&&P.eq.weapon;i.out=!!c,!c&&e.wn==="kama"&&(i.hideW=!0),i.st=t.sneak?"sneak":c?"combat":"relax",i.sp=t.state==="normal"||t.state==="guard"?pe(t.vx,t.vy)*wt:0,t.state==="normal"&&t.sneak&&c&&i.sp<.2&&(i.st="sneak"),i.mvx=t.vx,i.mvz=t.vy;let o=t.T1||.13,u=t.T2||.24,h=t.T3||.4,f=t.t;switch(t.state){case"normal":t.charge>.12?a("chg",{cut:"H",u:jt(.9,.35+t.charge),upper:1,fade:.15}):t.anim==="push"&&(a("push",{c:"push",t:e._pt=(e._pt||0)+s,fade:.15,nol:1}),i.out=!1);break;case"attack":if(t.thr){a("thr",{cut:"throw",u:.4+jt(2.4,(f-.1)/.1),fade:.05,nol:1,free:1});break}{let p=f<o?.25+.75*f/o:f<u?1+(f-o)/(u-o):2+(f-u)/(h-u+(t.combo===3?.24:.1));a("atk"+t.combo+(e._n=t.t<(e._lt||0)?(e._n||0)+1:e._n||0)%2,{cut:"ABC"[t.combo-1]||"A",u:p,fade:.055,out:.16}),p>.85&&p<2.35&&(i.trail=n)}break;case"recoil":a("rcl",{cut:"A",u:1.5-jt(1,f/.2)*.9,fade:.03,out:.14});break;case"dash":a("dash",{cut:"T",u:1+jt(1,f/.17)*.9,fade:.03}),i.trail=n;break;case"roll":{let p=t.rollD||.52;a("roll",{c:"roll",t:jt(1,f/p)*1.18,fade:.05,out:.14,nol:1}),i.yaw=Gn(gi(t.rollV[1],t.rollV[0])),i.turn=40,i.held=0;break}case"cast":a("cast",{c:"castI",t:.3+f*1.6,fade:.12,nol:1}),i.out=!1;break;case"spin":{let p=jt(1,f/.36);a("spin",{cut:"B",u:1.35+p*.5,fade:.05,out:.18}),i.spin=-$s(p)*Mh*2,i.yaw=Gn(gi(DV[t.spinDir||t.dir][1],DV[t.spinDir||t.dir][0])),i.trail=n;break}case"guard":a("blk",{c:"block",t:jt(.5,t.guardT*2.6),upper:1,fade:.06}),i.guard=1,i.sp=pe(t.vx,t.vy)*wt;break;case"hurt":a("hit",{c:"hit2",t:jt(.43,f*1.5),fade:.03,out:.14});break;case"stagger":a("stg",{c:"getup",t:.55+jt(.95,f*1.1),fade:.08,out:.2,nol:1});break;case"lift":a("lift",{c:"yes",t:0,mix:["aim",0,0],fade:.15,nol:1}),i.out=!1,i.lift=1;break;case"deathblow":{let p=f<.14?f/.14:f<.3?1+(f-.14)/.16:2+(f-.3)/.3;a("db",{cut:t.dbK==="assassinate"?"T":"C",u:p,fade:.05,out:.2}),p>.8&&p<2.3&&(i.trail=["#7a1018","#ff5a50","#fff0ea"]);break}case"dead":a("dead",{c:"death1",t:jt(2.38,f*1.15),fade:.1,nol:1});break}if(e._lt=t.t,t.poseA){let p=t.poseA;p.t+=s;let A=$s(jt(1,p.t/p.d));t.pose=p.c,t.poseT=p.a+(p.b-p.a)*A,p.end&&A>=1&&(t.poseA=t.pose=null,t.poseT=0)}if(t.state==="normal"&&!t.poseT){let p=gs();if(p&&p.name==="Ren"&&!p.think){let A=bl(p,"ren",1);A&&(i.act=A),i.pitch=Xr(p)}}t.poseT&&t.pose&&(a("st"+t.pose,{c:t.pose,t:t.poseT,fade:.25,nol:1}),i.out=!1),i.flash=t.flash>.78?.4:t.flash>0&&t.flash<.7?.22*(.5+.5*ae(t.flash*38)):0,i.alpha=t.smokeT>0?.42:1,i.cold=t.smokeT>0?.25:0,t.smokeT>.7&&T.ps.rate("smk",16*T.e.Q.parts,s,()=>T.ps.add({k:"smoke",x:i.x+rt(-.8,.8),y:i.y+rt(.1,1.1),z:i.z+rt(-.7,.7),vx:rt(-.3,.3),vy:rt(.05,.3),vz:rt(-.3,.3),wd:.35,w:rt(.45,.8),gr:.9,c:[.36,.355,.34],a:.3,life:rt(1,2),rot:rt(0,6),rv:rt(-.4,.4),fi:1})),t.poisonT>0&&(i.tele=0);let d=T.lookAt(t);if(d!=null&&(i.look=d),i.rim=Mi(i.rim||0,{grove:3.4,cave:1.7,castle:1.7,fortress:1.7}[G.mapId]||1.1),T.hs=i,e.update(s,i),T.ha=e,t.liftItem){let p=e.sk.pw,A=e.rig.bi,m=i.x,g=i.y+2.16+ae(T.time*3)*.02,_=i.z+.16;T.itemProp(t.liftItem,m,g,_,T.time*1.4,2),T.ps.rate("lift",14,s,()=>T.ps.add({k:"mote",x:m+rt(-.3,.3),y:g+rt(-.3,.3),z:_+rt(-.2,.2),vx:0,vy:.25,vz:0,w:rt(.012,.03),c:[2.4,1.7,.7],a:1,life:.8})),T.liftL={id:"lift",x:m,y:g+.2,z:_+.5,c:[2.4,1.7,.8],r:3.2,pri:-9}}else T.liftL=null}var Ox=[[/iron/,"p_iron"],[/gourd|sake|potion|medic|salve|balm/,"p_med"],[/horoku|bomb/,"p_bomb"],[/scroll|makimono|letter|map|order|seal/,"p_scroll"],[/kunai|shuriken|needle/,"p_kunai"],[/onigiri|hyoro|gedoku|herb|makib/,"p_misc"]];T.itemProp=(s,t,e,i,n,r)=>{let a=ITEMS[s]||{};if(a.type==="weapon"){T.pr.add(/kama/.test(s)?"w_kama":"w_show",t,e+.1,i,{ry:n});return}let l=a.type==="armor"?"p_cloth":a.type==="charm"?"p_charm":"p_scroll";for(let[c,o]of Ox)if(c.test(s)){l=o;break}T.pr.add(l,t,e-.1,i,{ry:n,s:{p_iron:1.15,p_cloth:1.1,p_charm:1.5}[l]||r})};T.lookAt=s=>{let t=null,e=60;for(let i of G.map.npcs)if(visibleNpc(i)){let n=pe(i.px-s.x,i.py-s.y);n<e&&(e=n,t=[i.px,i.py])}for(let i of G.ents)if(!i.dead){let n=pe(i.x-s.x,i.y-s.y)*.8;n<e+50&&n<110&&(e=n,t=[i.x,i.y])}return t?gi(t[0]-s.x,t[1]-s.y):null};var Gd={merchant:["arms","idle"],villager:["idle","arms"],villager2:["arms","idle"],informant:["arms"],woman:["idle","formal"],woman2:["formal","idle"],innkeep:["formal"],priest:["formal"],magistrate:["formal"],child:["idle"],oldwoman:["idle"],monk_npc:["idle"],gonbei:["arms","idle"]};function gs(){for(let s=UI.stack.length-1;s>=0;s--){let t=UI.stack[s];if(t instanceof Dialog)return t}return null}T.talker=gs;function Jd(s){let t=s&&s.por,e=null,i=1e9;if(t){for(let n of G.map.npcs)if(visibleNpc(n)&&n.spr===t){let r=pe(n.px-G.pl.x,n.py-G.pl.y);r<i&&(i=r,e=n)}}if(s&&!e&&s.name){let n=s.name.toLowerCase().split(" ").pop();for(let r of G.map.npcs)if(visibleNpc(r)&&(r.id.startsWith(n)||r.spr===n)){e=r;break}}if(s&&!e&&s.name&&s.name!=="Ren"){let n=s.name.toLowerCase();e=(G.party||[]).find(r=>!r.down&&(r.spr===t||r.kind===n))||null}return T.spk=e}var kx={village:[[12,9,6.5,6,2]],forest:[[22,6,7,6.5,2],[10,13,7.5,6,1]],town:[[33,6,7.5,6,2]],pass:[[12,24,6.5,6,2],[26,13,7.5,7,2]],fortress:[[14,24,6,5.5,3],[22,26,7.5,7,2]],castle:[[14,35,6,6,3]]},zd={ren:["talk",0,"no",0,"interact"],yuki:["no","talk",0,"interact"],yuki_mask:[0,"no",0,"talk"],gensai:["arms","no","arms","lantern","no"],sota:["no",0,"no"],magistrate:["no","interact",0],priest:["formal2","no","interact"],informant:["arms","no","arms","lantern"],merchant:["talk","interact","arms"],crow2:["arms","no"],samurai:["arms","no"],gonbei:["no","talk",0,"no"],"":["talk","no",0,"interact","talk"]},Hd={interact:1,lantern:1,no:.8};function bl(s,t,e){if(T.gD!==s&&(T.gD=s,T.gn=(T.gn||0)+1,T.g0=T.time),s.think||s.ch>=s.total()&&T.time-T.g0>2.2)return null;let i=zd[t]||zd[""],n=i[(T.gn+(s.name||"").length)%i.length];if(!n||n==="formal2")return null;let r=T.st.cl.c[n].d,a=T.time-T.g0;return{k:"g"+n,c:n,t:Hd[n]?jt(r*.8,a*Hd[n]):a*.9%r,fade:.38,out:.45,upper:e,look:1}}function Qx(s){if(!s._pl){let t=T.st.pk.meta.meshes["w_"+s.L.w],e=s.rig.h/1.74;s._pl=[[-.03,(t.c[1]+t.e+.015)/e,.36],[0,-1,.03],[0,0,1],-.17]}return s._pl}var Xr=s=>s&&!s.think&&s.ch<s.total()?.035*ae(T.time*5.1)*(.5+.5*ae(T.time*1.7)):0,Vd=s=>{let t=T.cv&&T.cv.shot;if(!t||T.camO)return!1;let e=T.e.cam.position,i=s.x*wt,n=s.y*wt,r=pe(i-e.x,n-e.z),a=pe(t.sp[0]-e.x,t.sp[2]-e.z);if(r>a-.3)return!1;let l=(t.sp[0]-e.x)/a,c=(t.sp[2]-e.z)/a,o=(i-e.x)*l+(n-e.z)*c;return o>-.8&&Ci((i-e.x)*c-(n-e.z)*l)<o*.5+.9};function Gx(s){let t=gs(),e=Jd(t);for(let n of G.map.npcs){if(!visibleNpc(n))continue;let r=n.px*wt,a=n.py*wt;if(pe(r-T.f.x,a-T.f.z)>30)continue;n.poseIf&&(n.pose=n.poseIf());let l=0;if(n.touch){let p=n.touch;p.t=(p.t||0)+s,l=$s(jt(1,p.t/p.d)),p.off&&(l=1-l,l<=0&&(n.touch=null))}if(Ch[n.spr]){T.beast("n"+_s(n).id,n.spr,n,s,{});continue}let c=T.st.get("n"+_s(n).id,n.spr),o={};zn(n,o);let u=DV[n.dir||"down"];o.yaw=Gn(gi(u[1],u[0])),o.turn=7,n===e&&t&&!n.mv&&pe(n.px-G.pl.x,n.py-G.pl.y)<60&&n.pose!=="dead"&&(o.yaw=gi(G.pl.x-n.px,G.pl.y-n.py));let h=Vr[n.spr]||{};o.st="relax",o.out=!h.sh;let f=Gd[n.spr]||["idle"],d=Kr(n.x0,n.y0);if(o.idle=f[Bi(d*f.length)],o.idleR=.7+d*.3,n.spr==="dead"||n.pose==="dead")o.act={k:"lie",c:d<.5?"death1":"death2",t:9},d>=.5&&(o.act.t=.83);else if(n.pose==="sit")o.act={k:"sit",c:"sit",t:T.time*.6%1.6},n.seat!==0&&T.pr.add("boulder",o.x-ae(c.yaw||o.yaw)*.16,o.y-.2,o.z-ni(c.yaw||o.yaw)*.16,{s:.4,ry:1.3}),n===e&&(o.pitch=Xr(t)*1.5);else if(n.pose==="kneel")o.act={k:"kneel",c:"kneel",t:2.4+.1*ae(T.time)};else if(n.poseA){let p=n.poseA;p.t=(p.t||0)+s;let A=$s(jt(1,p.t/p.d));o.act={k:"pa"+p.c,c:p.c,t:p.a+(p.b-p.a)*A,fade:.3,out:.4,upper:p.up==null?1:p.up,look:1},p.end&&A>=1&&(n.poseA=null)}else if(h.st==="great")o.poseP=Qx(c),n===e&&(o.pitch=Xr(t)*1.6);else if(n===e&&t){let p=bl(t,h.st==="pole"?"-":n.spr,1);p&&h.st!=="pole"&&(o.act=p),o.pitch=Xr(t)}o.touch=l,n.toRen&&(o.yaw=gi(G.pl.x-n.px,G.pl.y-n.py)),!n.mv&&pe(n.px-G.pl.x,n.py-G.pl.y)<62&&(o.look=gi(G.pl.x-n.px,G.pl.y-n.py)),c.update(s,o)}let i=T.cv&&T.cv.door;if(i&&i.spr!==void 0&&t&&t.por&&Vr[t.por]){i.spr=t.por;let n=T.st.get("door",t.por),r={};zn({x:i.px,y:i.py},r),r.yaw=gi(G.pl.x-i.px,G.pl.y-i.py),r.st="relax",r.out=!(Vr[t.por]||{}).sh,r.idle=(Gd[t.por]||["idle"])[0];let a=bl(t,t.por,1);a&&(r.act=a),r.pitch=Xr(t),n.update(s,r)}}var Ch={wolf:1,dog:1,boar:1,kuro:1},zx=["#8a3a34","#e89080","#fff4ec"],Hx=["#c01810","#ff4a30","#fff0e0"];T.beast=(s,t,e,i,n)=>{T.beasts||(T.beasts=new Map);let r=T.beasts.get(s);r||T.beasts.set(s,r=new wl(T,t)),r.seen=T.fr;let a=Object.assign({},n);zn(e,a),a.yaw==null&&(a.yaw=Gn(angOf(e))),r.update(i,a)};function Vx(s){for(let t of G.party||[]){let e={flash:t.flash>.66?.34:0};if(t.kind==="kuro"){e.dead=t.down,e.bite=t.atkT>0?1-t.atkT/.25:null,e.dig=G.digFound&&pe(t.vx,t.vy)<6,e.sp=pe(t.vx,t.vy)*wt,T.spk!==t&&Vd(t)&&(e.alpha=0),T.beast("kuro","kuro",t,s,e),t.atkT>0&&(t.atkT-=s);continue}let i=T.st.get("p"+t.kind,t.spr),n={};zn(t,n),n.yaw=Gn(angOf(t)),n.sp=pe(t.vx,t.vy)*wt;let r=t.state==="fight";n.st=r?"combat":G.pl.sneak?"sneak":"relax",n.out=r,n.flash=e.flash;let a=_s(t);if(t.atkT>0){a.at>0||a.n++,t.atkT-=s;let c=1-Mi(0,t.atkT)/.25;n.act={k:"a"+a.n%2,cut:"AB"[a.n%2],u:.8+c*2,fade:.05,out:.16},c<.75&&(n.trail=["#6a3a58","#e090b8","#fff0f8"])}if(a.at=t.atkT,t.down)n.act={k:"down",c:"kneel",t:jt(2.4,.4+t.t),nol:1};else if(T.spk===t){let c=gs();if(c){n.yaw=gi(G.pl.x-t.x,G.pl.y-t.y);let o=bl(c,t.spr,1);o&&(n.act=o),n.pitch=Xr(c)}}else Vd(t)&&(n.alpha=0);let l=T.lookAt(t);l!=null&&(n.look=l),i.update(s,n)}}function Wx(s){let t=T.eById||(T.eById=new Map);t.clear();for(let e of G.ents){let i=e.x*wt,n=e.y*wt;if(pe(i-T.f.x,n-T.f.z)>34)continue;let r=_s(e),a=e.state==="wind";t.set("e"+r.id,e);let l=a?jt(1,e.t/e.windT):e.state==="act"?1+jt(1,e.t/Mi(.1,e.actT)):e.state==="rec"?2+jt(1,e.t/jt(.6,e.recT)):0;if(a&&r.ps!=="wind"&&(r.n++,r.gl=0),a&&!r.gl&&e.move!=="shoot"&&!Ch[e.spr]&&e.t>e.windT*.45){r.gl=1;let y=T.st.get("e"+r.id,e.spr),v=y&&y.wP?y.bladeSeg([]):null;v&&T.ps.add({k:"flare",x:v[3],y:v[4],z:v[5],w:e.perilous?.85:.5,c:e.perilous?[4.5,.9,.4]:[2.6,2.7,3],life:.22})}r.ps=e.state;let c=a&&e.move!=="shoot"?e.perilous?.55+.35*ae(e.t*26):.28*l:0;if(Ch[e.spr]){T.beast("e"+r.id,e.spr,e,s,{sp:pe(e.vx,e.vy)*wt,flash:e.flash>0?.34:0,tele:c,alpha:e.alpha,dead:e.dead,dt:e.t,wind:a?l:null,bite:e.state==="act"?l-1:null,leap:e.move==="pounce"&&e.state==="act",charge:e.move==="charge"&&e.state==="act",hurt:e.state==="hurt"||e.state==="stagger"||e.st.stun>0,alert:inCombat(e)});continue}let o=T.st.get("e"+r.id,e.spr),u=o.L,h={};zn(e,h),h.yaw=Gn(angOf(e));let f=inCombat(e)||e.state==="broken";h.st=f?"combat":"relax",h.out=f||!u.sh,h.sp=pe(e.vx,e.vy)*wt,h.mvx=e.vx,h.mvz=e.vy,h.flash=e.flash>0?jt(1,e.flash/.14)*.34:0,h.alpha=e.alpha,h.tele=c;let d=u.st,p=d==="pole"||d==="great",A=(y,v)=>{h.act=Object.assign({k:y},v)},m=e.perilous?Hx:zx,g="AB"[r.n%2];if(pe(e.x-G.pl.x,e.y-G.pl.y)<130&&f&&(h.look=gi(G.pl.x-e.x,G.pl.y-e.y)),e.dead)r.dk||(r.dk=Math.random()<.6?"death1":"death2"),A("die",{c:r.dk,t:r.dk==="death1"?jt(2.38,e.t*1.5):jt(.83,e.t*.95),fade:.08,nol:1}),h.st="relax",h.out=!0;else if(l>0&&e.move){let y=e.move;if(d==="gun")y==="shoot"&&A(e.state==="rec"&&e.t>.25?"rld":"aim",e.state==="rec"&&e.t>.25?{c:"reload",t:jt(1.66,(e.t-.25)*1.4),pose:"reload",fade:.2}:{c:"aim",t:0,pose:e.state==="act"||e.state==="rec"?"kick":"aim",fade:.18});else switch(y){case"slash":p?A("m"+r.n%2,{cut:g,keys:"sweep",u:l,fade:.12,out:.2}):A("m"+r.n%2,{cut:g,u:l,fade:.1,out:.2});break;case"heavy":A("m"+r.n%2,{cut:"C",keys:"smash",u:l,fade:.14,out:.22});break;case"thrust":A("m"+r.n%2,{cut:"T",keys:"thrust",u:l,fade:.12,out:.2});break;case"spin":{A("m"+r.n%2,{cut:"B",keys:"sweep",u:l<1?l:l<2?1.5:l,fade:.12,out:.24}),l>=1&&l<2&&(h.spin=-(l-1)*Mh*2);break}case"leap":l<1?A("ls",{c:"njstart",t:.55*l,fade:.1}):l<2?A("li",{cut:"C",keys:"smash",u:l<1.55?.95:1+(l-1.55)/.45,fade:.1}):A("ll",{cut:"C",keys:"smash",u:l,fade:.05,out:.22});break;case"throw":case"fan":case"radial":A("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"powder":A("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"charge":case"pounce":break;default:A("m"+r.n%2,{cut:g,u:l,fade:.1})}l>.9&&l<2.3&&h.act&&h.act.cut&&h.act.cut!=="throw"&&(h.trail=m),d==="gun"&&(h.trail=null)}else if(e.state==="guard"||e.st.guard>0)A("blk",{c:"block",t:.5,upper:1,fade:.08}),h.guard=1;else if(e.state==="hurt")A("hit"+r.n%2,{c:r.n%2?"hit1":"hit2",t:jt(.4,e.t*1.4),fade:.03,out:.15});else if(e.st.stun>0||e.state==="stagger")A("stun",{c:"hit2",t:.2+.08*ae(T.time*7),fade:.1,out:.2});else if(e.state==="broken")A("brk",{c:"kneel",t:jt(2.3,.5+e.t*3.2),fade:.12,out:.25,nol:1});else if(e.state==="executed")A("exe",{c:"hit2",t:jt(.4,e.t),fade:.05});else if(e.state==="blind")A("bld",{c:"no",t:T.time*1.2%2.5,upper:1,fade:.2});else if(e.state==="dodge")A("dge",{c:"slideS",t:jt(.5,e.t*1.6),fade:.06,out:.14});else if(e.state==="suspicious"||e.state==="search"){let y=e.lastHeard||e.lastSeen;y&&(h.look=gi(y.x-e.x,y.y-e.y)+(e.state==="search"?ae(T.time*1.6+r.id)*.8:0)),h.st="relax"}e.dead&&!r.fell&&e.t>.5&&(r.fell=1,T.ps.puff(h.x,h.y+.08,h.z,7,{w:1.2,s:1.4,a:.22,c:T.dustC})),o.update(s,h),e.dead||T.blob(h.x,h.z,.36*o.rig.h/1.74,.42)}}T.blob=(s,t,e,i)=>T.ps.D.add(s,t,e,e*.9,[0,0,0],i,0);function qx(){let s=G.map,t=[];for(let e=0;e<s.h;e++)for(let i=0;i<s.w;i++){let n=s.grid[e][i];(Dx.includes(n)||n==="l"||n==="k")&&t.push([i,e,n])}T.cells=t,T.cellK=new Set(t.map(e=>e[0]+","+e[1]))}function Kx(s){let t=G.map,e=T.pr,i=T.e.world;T.cells||qx();for(let c in t.dyn)if(!T.cellK.has(c)){let[o,u]=c.split(",").map(Number);T.cells.push([o,u,t.grid[u][o]]),T.cellK.add(c)}let n=T.LL=[],r=t.id==="castle",a=G.pl;for(let c of T.pk.meta.lights||[])n.push({id:c[0]+"|"+c[2],x:c[0],y:c[1],z:c[2],r:c[3],c:[c[4],c[5],c[6]],f:c[7]?.35:0});for(let[c,o,u]of T.cells){let h=(c+.5)*We,f=(o+.5)*We;if((Ci(h-T.f.x)>24||Ci(f-T.f.z)>20)&&(u!=="t"||Ci(h-T.f.x)>32||Ci(f-T.f.z)>28))continue;let d=tileAt(c,o),p=i.hAt(h,f),A=Kr(c,o),m=c+","+o;if(u==="_"){let g=d==="O"||Bi(a.x/16)===c&&Bi((a.y-2)/16)===o,_=T.pl_||(T.pl_={});_[m]=nn(_[m]||0,g?1:0,12,s),e.add("plate",h,p-.055*_[m],f,{c:g?[1.25,1.15,.9]:null})}switch(d){case"k":{let g=c===13,_=T.st.get("head"+m,g?"child":["villager","smith","villager2","bandit"][c%4]);if(!_._hd){_._hd=1;for(let[y,v]of[[0,g?[.3,.24,.2]:[.17,.125,.1]],[7,[.012,.011,.012]]])_.palU.value[y].set(...v)}_.head(h+.03,p+(g?1.79:2.09),f+.01,(A-.5)*.5,(A-.5)*.24);break}case"C":{let g=G.flags["chest_"+t.id+"_"+m.replace(",","_")],_=T.op_||(T.op_={}),y=t.id+m;_[y]=g?jt(1,(_[y]==null?1:_[y])+s*2.2):0;let v=$s(_[y]);e.add("chest",h,p,f),e.add("chestlid",h,p+.52,f-.285,{rx:-v*1.95}),v>.02&&v<.98&&T.ps.rate("ch"+m,40,s,()=>T.ps.add({k:"mote",x:h+rt(-.35,.35),y:p+.55,z:f+rt(-.2,.2),vx:0,vy:rt(.4,1.1),vz:0,w:rt(.012,.03),c:[2.6,1.8,.7],a:1,life:rt(.5,1)}));break}case"U":e.add("pot"+Bi(A*3),h+(A-.5)*.25,p,f+(Kr(o,c)-.5)*.2,{ry:A*6,s:.92+Kr(c+3,o)*.2});break;case"X":A<.35?e.add("barrel",h,p,f,{ry:A*18}):e.add("crate",h,p,f,{ry:(A-.6)*.35});break;case"K":e.add("cracked",h,p,f);break;case"V":e.add("bars",h,p,f);break;case"O":{let g=h,_=f,y=0;for(let v of G.slides)if(v.tx===c&&v.ty===o){let S=$s(jt(1,v.t/.22));g=(v.fx+(v.tx-v.fx)*S+.5)*We,_=(v.fy+(v.ty-v.fy)*S+.5)*We,y=S,T.ps.rate("sl",40,s,()=>T.ps.puff(g+rt(-.6,.6),p+.05,_+.5,1,{s:.5,a:.3,c:T.dustC}))}e.add("boulder",g,p,_,{ry:A*6}),T.blob(g,_,.85,.5);break}case"L":case"l":{if(d==="L"&&e.add("toro",h,p,f),d==="l"||t.lit&&t.lit[m]){e.add("toroglow",h,p,f);let _=!t.dark;n.push({id:m,x:h,y:p+1.25,z:f+.25,r:_?2.4:5.5,c:_?[.5,.3,.12]:[2.6,1.4,.55],f:.3}),_||T.glow(h,p+1.16,f+.2,.5,[1.2,.66,.26],.5)}break}case"t":{let g=r?1.33:1.12;e.add(r?"shokudai":"kagari",h,p,f,{ry:A*6}),r?(T.ps.Q.add(h,p+g+.11,f,.045,.12+.012*ae(T.time*12+c),[.9,.9,.9],1.1,Be.FLAME,0,A),T.glow(h,p+g+.1,f,.55,[1.5,.72,.24],.55),n.push({id:m,x:h,y:p+1.62,z:f+.22,r:8.2,c:[5.2,2.5,.95],f:.35})):(T.ps.fire("f"+m,h,p+g,f,1,s),T.glow(h,p+g+.3,f,1.5,[1.5,.55,.14],.42),n.push({id:m,x:h,y:p+1.75,z:f+.3,r:t.dark?10.5:5,c:t.dark?[8.5,3.5,1.05]:[2.4,1,.3],f:1}));break}}}for(let c of G.gateAnims){let o=c.t/.7;o<1&&e.add("bars",(c.x+.5)*We,i.hAt((c.x+.5)*We,(c.y+.5)*We)+$s(o)*2.6,(c.y+.5)*We)}for(let c of T.pk.meta.emit||[]){if(Ci(c[0]-T.f.x)>26||Ci(c[2]-T.f.z)>24)continue;let[o,u,h,f,d]=c,p=T.e.Q.parts;if(f==="smoke")T.ps.rate("sm"+o,1.5*p,s,()=>T.ps.add({k:"smoke",x:o+rt(-d,d),y:u+.4,z:h+rt(-d,d)*.7,vx:0,vy:rt(.6,1.1),vz:0,wd:.7,w:rt(.5,.9),gr:2.6,c:[.1,.095,.095],a:.26,life:rt(4,7),rot:rt(0,6),rv:rt(-.2,.2),fi:1}));else{T.ps.rate("eb"+o+h,2.4*d*p,s,()=>T.ps.add({k:"ember",x:o+rt(-d,d),y:u,z:h+rt(-d,d)*.7,vx:0,vy:rt(.5,1.4),vz:0,wd:.5,w:rt(.01,.02),c:[3.2,1,.18],life:rt(1.5,3.4),fl:2,ph:rt(0,6),fi:.2}));let A=2;for(let m=0;m<A;m++){let g=Kr(o+m,h),_=Kr(h+m,o);T.ps.fire("rf"+o+h+m,o+(g-.5)*d*1.3,u+.02,h+(_-.5)*d*.8,.75+g*.5,s,.8),n.push({id:"rf"+o+h+m,x:o+(g-.5)*d*1.3,y:u+.7,z:h+(_-.5)*d*.8+.2,r:6.5,c:[4.6,1.7,.42],f:1})}}}let l=i.fall;if(l&&Ci(l.x-T.f.x)<24&&Ci(l.z-T.f.z)<20){let c=T.e.Q.parts;T.ps.rate("wf",34*c,s,()=>T.ps.add({k:"smoke",x:l.x+rt(-1,1)*l.w*.9,y:l.y+rt(.05,.3),z:l.z+rt(-.3,.5),vx:rt(-.25,.25),vy:rt(.25,.7),vz:rt(.2,.8),wd:.3,w:rt(.35,.7),gr:1.5,c:[.85,.92,.95],a:.24,life:rt(.9,1.9),rot:rt(0,6),rv:rt(-.4,.4),fi:1})),T.ps.rate("wd",70*c,s,()=>T.ps.add({k:"mote",x:l.x+rt(-1,1)*l.w*.85,y:l.y+.05,z:l.z+rt(-.15,.3),vx:rt(-.8,.8),vy:rt(1,2.6),vz:rt(.1,1.2),g:9,w:rt(.012,.028),c:[.9,1,1.05],a:.8,life:rt(.3,.55)}))}for(let c of G.picks){let o=zn(c,{});if(c.t>17&&Bi(c.t*8)%2)continue;let u={coin:"p_coin",heal:"p_med",ki:"p_gourd"}[c.kind]||"p_scroll",h=o.y+.16+(c.z||0)*.03+ae(T.time*3+c.x)*.03;e.add(u,o.x,h,o.z,{ry:T.time*2.2+c.x,s:c.kind==="coin"?.95:1.15}),T.blob(o.x,o.z,.16,.4),T.glow(o.x,h,o.z,.4,c.kind==="coin"?[.8,.55,.15]:c.kind==="ki"?[.25,.5,1.1]:[1,.3,.25],.28+.1*ae(T.time*4+c.x))}for(let c of G.bombs){let o=zn(c,{});e.add("p_bomb",o.x,o.y+.12,o.z,{s:1.7,c:c.t>1&&Bi(c.t*12)%2?[6,1.2,.5]:null}),T.blob(o.x,o.z,.24,.5),T.ps.rate("bmb",60,s,()=>T.ps.sparks(o.x,o.y+.42,o.z,1,{s:.35})),n.push({id:"b"+_s(c).id,x:o.x,y:o.y+.6,z:o.z,r:3,c:[3,1.6,.5],f:1,pri:-5})}for(let c of G.hazards){let o=_s(c);o.p||(o.p=Array.from({length:16},()=>[rt(-.95,.95),rt(-.8,.8),rt(0,6),rt(0,6)]));let u=zn(c,{});for(let h of o.p)e.add("caltrop",u.x+h[0],u.y+.03,u.z+h[1],{ry:h[2],rx:h[3]})}for(let c of G.proj){let o=c.x*wt,u=(c.y+8)*wt,h=i.hAt(o,u)+1.15,f=gi(c.vx,c.vy);c.kind==="star"?(e.add("star",o,h,u,{ry:c.t*42,rx:.25,s:1.35}),T.streak(o,h,u,c.vx*wt,c.vy*wt,.02,.5,[.5,.6,.8],.5)):c.kind==="kunai"||c.kind==="needle"?(e.add("kunai",o,h,u,{ry:f,s:1.4}),T.streak(o,h,u,c.vx*wt,c.vy*wt,.025,.8,c.kind==="needle"?[.4,1.2,.2]:[.6,.7,.9],.6)):c.kind==="bullet"?(T.streak(o,h+.1,u,c.vx*wt,c.vy*wt,.035,1.5,[3,1.9,.8],1),T.glow(o,h+.1,u,.22,[2.4,1.5,.6],1)):(e.add("kunai",o,h,u,{ry:f,s:1.1,c:[1.4,.5,.5]}),T.streak(o,h,u,c.vx*wt,c.vy*wt,.02,.4,[1.3,.2,.2],.6)),T.blob(o,u,.13,.3)}if(G.digFound){let c=G.digFound,o=(c[0]+.5)*We,u=(c[1]+.6)*We,h=i.hAt(o,u);T.ps.rate("dig",7,s,()=>T.ps.add({k:"mote",x:o+rt(-.4,.4),y:h+rt(.05,.3),z:u+rt(-.3,.3),vx:0,vy:rt(.2,.6),vz:0,w:rt(.015,.035),c:[2.4,1.8,.7],a:1,life:rt(.6,1.2)}))}}T.glow=(s,t,e,i,n,r)=>T.ps.Q.add(s,t,e,i,i,n,r,Be.GLOW);T.streak=(s,t,e,i,n,r,a,l,c)=>{let o=pe(i,n)||1;T.ps.Q.add(s-i/o*a,t,e-n/o*a,r,a,l,c,Be.SPARK,0,0,1,i,1e-4,n)};function Xx(s){let t=T.ps,e=T.e.world;for(let n of G.fx){let r=n.x*wt,a=n.y*wt,l=n.t/n.life;if(n.p3==null){n.p3=1;let c=e.hAt(r,a),o=(n.y+8)*wt,u=e.hAt(r,o);switch(n.type){case"spark":t.sparks(r,u+1.15,o,16,{}),t.add({k:"flare",x:r,y:u+1.15,z:o,w:.55,c:[3.4,2.4,1.2],life:.09}),T.lt.flash(r,u+1.4,o+.3,[6,4,1.8],4.5,.12);break;case"parry":t.sparks(r,u+1.25,o,44,{s:1.5,w:1.25}),t.add({k:"flare",x:r,y:u+1.25,z:o,w:1.5,c:[4,3.4,2.4],life:.13}),t.add({k:"ring",x:r,y:u+1.25,z:o,w:1.7,c:[1.6,1.5,1.2],life:.26}),T.lt.flash(r,u+1.5,o+.3,[14,11,7],7,.2);break;case"blood":{let h=e.hAt(r,(n.gy||n.y)*wt);Math.random()<.9&&t.blood(r,h+1.05,(n.gy||n.y)*wt,3,n.vx,n.vy+30);break}case"puff":{let h=yh(n.col||"#c8c8d0"),f=n.vx*wt,d=n.vy*wt;n.r<1?t.add({k:"leaf",x:r,y:c+.08,z:a,vx:f*.8,vy:rt(.8,1.8),vz:0,g:4,w:.035,c:h,life:.9,rot:rt(0,6),rv:5,fl:1,ph:0}):t.add({k:"smoke",x:r,y:c+(n.vy<-14?.5:.12),z:a+(n.vy<-14?.6:0),vx:f,vy:Mi(.1,-d*.7)+.15,vz:d*.25,dr:3,w:.07*n.r,gr:1.8,c:h.map(p=>p*.8),a:.32,life:n.life*1.7,rot:rt(0,6),rv:rt(-.8,.8)});break}case"boom":t.boom(r,c+.1,a+.5),T.lt.flash(r,c+1.4,a+.6,[40,20,7],15,.5),T.push=1;break;case"ring":t.add({k:"gring",x:r,y:c,z:a,w:n.r*wt*1.1,c:[1.1,.8,.5],life:.42});for(let h=0;h<22;h++){let f=h/22*6.283;t.puff(r+ni(f)*.6,c+.05,a+ae(f)*.6,1,{vx:ni(f)*4,vz:ae(f)*4,w:1.5,a:.34,c:T.dustC})}break;case"cloud":for(let h=0;h<46;h++){let f=rt(0,6.28),d=rt(.4,5.2);t.add({k:"smoke",x:r+ni(f)*.2,y:c+rt(.1,.7),z:a+ae(f)*.2,vx:ni(f)*d,vy:rt(.1,1.5),vz:ae(f)*d*.8,dr:3.4,wd:.3,w:rt(.4,.85),gr:1.3,c:[.4,.395,.38],a:.42,life:rt(1.4,3.6),rot:f,rv:rt(-.5,.5)})}t.add({k:"flare",x:r,y:c+.4,z:a,w:1.2,c:[2.2,1.8,1.3],life:.1}),T.lt.flash(r,c+1,a+.3,[7,6,4.5],6,.16);break;case"dust":for(let h=0;h<34;h++){let f=(n.a||0)+rt(-.5,.5),d=rt(3,13);t.add({k:"smoke",x:r,y:c+rt(.9,1.4),z:o,vx:ni(f)*d,vy:rt(-.2,.8),vz:ae(f)*d,dr:4.2,w:rt(.1,.24),gr:3.2,c:[.52,.42,.26],a:.5,life:rt(.6,1.5),rot:f,rv:rt(-1,1)})}break;case"camellia":{let h=190*T.e.Q.parts;for(let f=0;f<h;f++){let d=rt(0,6.28),p=rt(2,13),A=rt(.2,.9);t.add({k:"leaf",sh:Be.PETAL,x:r+ni(d)*A,y:c+rt(.3,1.9),z:a+ae(d)*A,vx:ni(d)*p-ae(d)*4,vy:rt(.4,4.5),vz:ae(d)*p+ni(d)*4,dr:1.9,g:1.4,fl:2,ph:rt(0,6),rot:rt(0,6),rv:4,w:rt(.06,.12),c:yh(f%5?"#b0101c":"#e8607a"),life:rt(2.5,5)})}t.add({k:"gring",x:r,y:c,z:a,w:9,c:[2.2,.22,.28],life:.55}),t.add({k:"flare",x:r,y:c+1.2,z:o,w:2.4,c:[5,1.2,1.2],life:.18}),T.lt.flash(r,c+2,a+.5,[26,5,5],14,.7);break}case"cut":{let h=n.a||0,f=1.9;for(let[d,p]of[[.6,.07],[-.75,.05]])t.add({k:"cut",x:r,y:u+1.05,z:o+.5,vx:0,vy:0,vz:0,dx:ni(h+d),dy:ae(h+d)*.8,w:p,L:f,c:[5,1.4,1.5],life:.3});break}case"mist":for(let h=0;h<18;h++){let f=rt(0,6.28);t.add({k:"smoke",x:r,y:c+rt(.3,1.4),z:o,vx:ni(f)*rt(1,4),vy:rt(0,.5),vz:ae(f)*rt(1,4),dr:3,w:rt(.3,.6),gr:2,c:[.65,.75,.95],a:.3,life:rt(.6,1.2),rot:f,rv:.4})}break;case"heal":for(let h=0;h<26;h++){let f=rt(0,6.28),d=rt(.2,.6);t.add({k:"heal",x:r+ni(f)*d,y:c+rt(0,.9),z:a+ae(f)*d,vx:0,vy:rt(.7,1.7),vz:0,c:[.5,1.9,.6],life:rt(.6,1.2)})}T.lt.flash(r,c+1.2,a+.4,[1.4,5,1.8],4,.8);break;case"ghost":{for(let h=0;h<2;h++)t.add({k:"smoke",x:r+rt(-.15,.15),y:c+rt(.4,1.3),z:a,vx:0,vy:.1,vz:0,w:rt(.18,.3),gr:1.2,c:[.3,.42,.75],a:.3,life:.35});break}case"petal":{let h=T.f.x+rt(-9,9),f=T.f.z+rt(-7,7);t.add({k:"leaf",sh:Be.PETAL,x:h,y:e.hAt(h,f)+rt(1,6),z:f,vx:rt(-1,1),vy:-rt(.7,1.6),vz:rt(-.6,.6),fl:2,ph:rt(0,6),rot:rt(0,6),rv:3,w:rt(.05,.085),c:yh(Math.random()<.6?"#c01830":"#e86080"),life:5});break}case"thrust":case"slash":break;case"spin":t.puff(r,c+.1,a+.6,6,{s:1.6,a:.22,c:T.dustC});break}}}let i=t.D;for(let n of G.decals){let r=n.x*wt,a=n.y*wt;if(Ci(r-T.f.x)>18||Ci(a-T.f.z)>15)continue;let l=clamp(jt(1,(n.life-n.t)/3),0,1)*(n.a||1);if(n.kind==="foot"){let c=_s(n);if(c.a==null){let f=[G.pl,...G.ents,...G.party||[]].reduce((d,p)=>pe(p.x-n.x,p.y-n.y)<pe(d.x-n.x,d.y-n.y)?p:d);c.a=gi(f.vx||0,f.vy||1)}let o=ni(c.a),u=ae(c.a),h=(n.side?1:-1)*.1;i.add(r+o*h,a-u*h,.062,.15,T.footC,l*.5,3,c.a)}else n.kind==="blood"&&!G.flags.noBlood?i.add(r,a,.09*(n.s||1)+.05,.08*(n.s||1)+.05,[.055,.005,.005],l*.9,1,n.x,n.y*.13):n.kind==="scorch"&&i.add(r,a,2.1,2,[.012,.01,.009],l*.85,2,n.x,n.y*.1)}for(let n of T.blots)n.t+=s,G.flags.noBlood||i.add(n.x,n.z,n.s,n.s,[.2,.012,.01],jt(1,(n.life-n.t)/5)*.9,1,n.r,n.k);T.blots=T.blots.filter(n=>n.t<n.life);for(let n of G.ents)if(!n.dead&&(n.move==="leap"&&(n.state==="wind"||n.state==="act")&&n.leapTo&&i.add(n.leapTo.x*wt,n.leapTo.y*wt,3.8,3.8,[1.8,.16,.08],.75,4),n.aim&&n.state==="wind")){let r=n.t>n.windT-.28,a=(n.aim.x-n.x)*wt,l=(n.aim.y+8-n.y)*wt,c=pe(a,l)||1,o=e.hAt(n.x*wt,n.y*wt)+1.4;t.Q.add(n.x*wt+a*.5,o,n.y*wt+l*.5,r?.035:.018,c*.5,r?[4,.25,.12]:[1.6,.18,.1],r?.8+.2*ae(T.time*50):.5,Be.LINE,0,0,1,a,1e-4,l),t.rate("fuse",26,s,()=>t.sparks(n.x*wt+a/c*.5,o+.06,n.y*wt+l/c*.5,1,{s:.25}))}}var Zd={T:7,P:6,h:5,b:6,v:4.5,H:4.5,R:5.2,c:5,"#":2.6,G:4.5,m:4,i:4.2,I:4.2};function Yx(s,t,e){let i=G.map,n=s/We,r=t/We,a=e;for(let l=1;l<7;l++)for(let c=-1;c<=1;c++){let o=(i.grid[Bi(r)+l]||[])[Bi(n+c)],u=Zd[o];if(!u)continue;let h=Mi(.6,(Bi(r)+l)*We-t),f=gi(u-1.2,h)*57.3;a=Mi(a,jt(58,f))}return a}var Jx={T:1.35,P:1.45,h:1.1,v:.7,b:.85,l:.45,t:.3,I:.5,i:.5,u:.9},Zs=57.2958;function Wd(s,t,e,i,n,r){let a=G.map,l=T.e.world,c=pe(i-s,n-t,r-e),o=Math.ceil(c/.3);for(let u=2;u<=o;u++){let h=u/o,f=s+(i-s)*h,d=t+(n-t)*h,p=e+(r-e)*h,A=Bi(f/We),m=Bi(p/We),g=(a.grid[m]||[])[A];if(d<l.hAt(f,p)+(u===o?.45:.12))return h;let _=Jx[g];if(_){if(pe(f-(A+.5)*We,p-(m+.5)*We)<_)return h}else{let y=Zd[g]||(g==="X"||g==="U"||g==="o"||g==="K"?1.2:g==="V"?2.6:0);if(y&&d<l.hAt(f,p)+y)return h}}return 1}var qd=s=>s===G.pl?[Tl(s)*wt,Bl(s)*wt]:s.px!=null?[s.px*wt,s.py*wt]:[s.x*wt,s.y*wt],Zx={up:"down",down:"up",left:"right",right:"left"},Kd={child:.62,kuro:.42,dog:.42},$x=s=>{let t=Kd[s.spr]||Kd[s.kind]||1;return s.pose==="dead"||s.spr==="dead"?.3:s.pose==="sit"||s.pose==="kneel"||s===G.pl&&s.pose?.62:t};function jx(s,t){let e=T.cv;if(!s||G.inFight)return e?(e.idle+=t,e.idle>(G.busy&&!G.inFight?1.5:.12)?(T.cv=null,null):e.shot):null;let i=s.name==="Ren",n=i?G.pl:Jd(s);if(!n&&s.por&&!i){let N=G.pl,B=DV[N.dir];if(e&&e.door)n=e.door;else{let F=Bi(N.x/16),R=Bi((N.y+2)/16),O=isSolidTile(tileAt(F-1,R))?1:-1;n=N.dir==="up"?{px:N.x+O*11,py:R*16+7,dir:O<0?"right":"left",spr:""}:{px:N.x+B[0]*15,py:N.y+B[1]*15-2,dir:Zx[N.dir],spr:""}}}if(!n)return e?(e.idle=0,e.t+=t,e.shot):null;let r=e||(T.cv={side:0,n:0,who:null,last:null,t:0,idle:0,shot:null});if(r.idle=0,r.t+=t,r.D===s)return r.shot;if(r.who===n&&r.shot&&r.think===!!s.think&&!r.wide&&(r.hold=(r.hold||0)+1)<4)return r.D=s,r.shot;let a=r.who===n&&r.shot;r.hold=0;let l=s.pages?s.pages.flat().join(" ").length:99,c=r.n>1&&(l<46||s.think||/[!?…—]|\.\.\./.test(s.pages?s.pages.flat().join(" "):"")&&l<90)&&r.lt!==1;r.lt=c?1:0;let o=!r.n++;r.D=s,r.think=!!s.think,r.t=0;let u=r.who;r.who=n,i||(r.last=n,n!==T.spk&&(r.door=n));let h=i?r.last:G.pl,[f,d]=qd(n),p=T.e.world,A=$x(n),m=p.hAt(f,d),g=f,_=d,y=0;h&&h!==n&&([g,_]=qd(h),y=pe(g-f,_-d));let v=y>.2?gi(g-f,_-d):tv(n),S=r.wide=o&&y>4.2,M=mt.uSunDir.value,x=pe(M.x,M.z)||1,w=null;for(let N of y>.2?[24,38,56,78,104]:[22,40,65,95,130])for(let B of[1,-1])for(let F of S?[jt(13,y*.9+5.5),y*.6+5]:A<.7?[5,4.2]:c?[3.3,3.7]:s.think?[5.4,4.5]:[6.5,5.4,4.5]){let R=v+B*N/Zs,O=(S||A<.7?13:c?5:8)/Zs,I=S?.5:y>.2?jt(c?.1:.32,(c?.22:.75)/y):0,z=f+(g-f)*I,H=d+(_-d)*I,D=(S?.9:c&&A>=.7?1.16:.74)*A+(A<.7?.1:0),k=z+ae(R)*ni(O)*F,U=H+ni(R)*ni(O)*F,q=p.hAt(z,H)+D+ae(O)*F;if(Wd(f,m+1.45*A,d,k,q,U)<1)continue;let tt=B*(i?1:-1),lt=-N*.01-(6.5-jt(6.5,F))*.12+.42*(ae(R)*M.x+ni(R)*M.z)/x+(r.side&&tt===r.side?.5:0);a&&Ci(((R*Zs-a.y)%360+540)%360-180)<26&&!(Ci(a.d-F)>2.4)&&(lt-=.7),y>.2&&!S&&(lt-=Mi(0,.82-y*ae(N/Zs))*.95),y>.2&&!r.door&&Wd(g,p.hAt(g,_)+1.2,_,k,q,U)<1&&(lt-=.35),(U>(G.map.h+2.5)*We||k<-3||U<-3||k>(G.map.w+2)*We)&&(lt-=.8),(!w||lt>w.sc)&&(w={sc:lt,side:tt,d:F,p:O*Zs,y:R*Zs,x:z,z:H,fy:D,sp:[f,m+1.4*A,d]})}return w&&(r.side=w.side,w.t=0),r.shot=w,r.cut=1,o&&(T.dip=1),w}var tv=s=>{let t=s===G.pl||s.ang!=null?angOf(s):null;if(t!=null)return Gn(t);let e=DV[s.dir||"down"];return Gn(gi(e[1],e[0]))};function ev(s){if(T.rv){let k=T.rv.u.uScat;k.value=nn(k.value,G.inFight||T.combatNear?1:0,G.inFight||T.combatNear?2.2:.25,s)}let t=G.pl,e=G.map,i=T.camK,n=T.e.world,r=gs(),a=Tl(t)*wt,l=Bl(t)*wt,c=innerWidth/innerHeight,o=G.inFight?19.2:T.combatNear?20.6:22.4,u=47,h=a,f=l,d=.95,p=0,A=4.2,m=0;if(G.bossBar&&!G.bossBar.dead){let k=G.bossBar,U=k.x*wt-a,q=k.y*wt-l,W=jt(1,7/(pe(U,q)||1));h+=U*.32*W,f+=q*.32*W,o=20.8}let g=T.cv&&T.cv.shot,_=T.camO?null:jx(r,s);if(g&&!T.cv&&!T.camO&&(T.snap=!0,T.dip=1),T.camO?T.hadO=1:T.hadO&&(T.hadO=0,_&&(T.snap=!0)),_){T.cv.cut&&(T.cv.cut=0,T.snap=!0);let k=jt(1,T.cv.t/9),U=k*(2-k);o=_.d*(1-.07*U),u=_.p,m=_.y+_.side*2.2*U,h=_.x,f=_.z,d=_.fy,p=_.d>8?.22:.46,A=9}else if(r&&!G.inFight){let k=T.spk;if(o=k||!r.name?13.5:15,p=.5,d=1.15,k){let U=k.px*wt-a,q=k.py*wt-l,W=pe(U,q),tt=W>9?9/W:1;h=a+U*tt/2,f=l+q*tt/2,o+=Mi(0,jt(6,W-4)*.8)}T.dk!==r&&(T.dk=r,T.dp=Yx(a,Mi(l,f),34)),u=T.dp,f+=(u-34)*.022,A=2.6}else G.busy&&!G.inFight&&!UI.stack.length?(o=21,u=44,A=2.2):(h+=(t.vx||0)*wt*.42,f+=(t.vy||0)*wt*.42);if(t.state==="deathblow"&&(o=15,u=42,A=9),t.liftItem&&(o=13,u=36,A=4,p=.6),T.camO){let k=T.camO;if(k.mv){k.t=(k.t||0)+s;let U=jt(1,k.t/(k.mv.s||10)),q=U*(1.6-.6*U),W={...k};for(let tt in k.mv)tt!=="s"&&(W[tt]=(k[tt]||0)+k.mv[tt]*q);k=W}k.d&&(o=k.d),k.p!=null&&(u=k.p),k.x!=null&&(h=k.x,f=k.z),k.fy&&(d=k.fy),k.y!=null&&(m=k.y),k.dof!=null&&(p=k.dof),A=k.k||2.5}c>1.9&&(o*=1-jt(.12,(c-1.9)*.3));let y=o*.249*c*.94,v=o*.43,S=o*.27,M=6.4,x=e.w*We,w=e.h*We,N=(k,U,q)=>U>q?(U+q)/2:jt(q,Mi(U,k));if(!_&&(!T.camO||T.camO.x==null)&&(h=N(h,y-M,x-y+M),f=N(f,v-M-1,w-S+M-1)),T.snap)_&&(mt.uNear.value=o*.3),i.d=o,i.p=u,i.x=h,i.z=f,i.fy=d,i.dof=p,i.y=m,i.h=n.hAt(h,f),T.snap=!1,T.sn1=!0;else{let k=1-Sh(-A*s),U=1-Sh(-2.4*s);i.d+=(o-i.d)*U*(A>5?2:1),i.p+=(u-i.p)*U*(A>5?2:1),i.y+=(m-i.y)*U,i.x+=(h-i.x)*k,i.z+=(f-i.z)*k,i.fy+=(d-i.fy)*U,i.dof+=(p-i.dof)*U,i.h=_||T.camO&&T.camO.x!=null?nn(i.h,n.hAt(h,f),3,s):nn(i.h,n.hAt(a,l),3,s)}let B=0,F=0;if(Shake.t>0){let k=T.time*46,U=Shake.mag*.022*jt(1,Shake.t*5);B=(ae(k*1.1)+ae(k*2.3+1))*U*.6,F=(ae(k*1.7+2)+ae(k*2.9))*U*.6}Eh.set(i.x+B,i.h+i.fy+F,i.z),T.f=T.f||new wh,T.f.copy(Eh);let R=T.e;R.setCam(Eh,i.d,i.p,i.y,i.fov),n.hi&&(n.hi.visible=i.p<27),R.pp.dof=T.q>0&&T.lens>0?i.dof*(T.lens>1?1.2:.8):0;{let k=r&&T.spk,U=R.cam.position,q=i.d;_?q=pe(U.x-_.sp[0],U.y-_.sp[1],U.z-_.sp[2]):k&&(q=pe(U.x-k.px*wt,U.y-1.3-n.hAt(k.px*wt,k.py*wt),U.z-k.py*wt)),i.ff=T.sn1?q:nn(i.ff||q,q,4,s),R.pp.dofFocus=i.ff}T.dip=Mi(0,(T.dip||0)-s*3.6),R.pp.fade=T.dip*T.dip,mt.uNear.value=nn(mt.uNear.value,_?i.d*.3:r&&!G.inFight?i.d*.46:3,5,s);let O=_?_.sp[0]:a,I=_?_.sp[2]:l,z=n.hAt(O,I);mt.uHero.value.set(O,z,I,1);let H=R.project(O,z+1,I,Xd);_?mt.uHeroS.value.set(H.x,1-H.y,.3*6.5/i.d,-1):mt.uHeroS.value.set(H.x,1-H.y,.17*25/i.d,nn(Mi(0,mt.uHeroS.value.w),G.pl.liftItem?0:1,G.pl.liftItem?20:6,s));{let k=T.camO&&T.camO.vista;R.haze=k?T.camO.haze||.3:1,(k||T.camO&&T.camO.x!=null&&i.d<5)&&(mt.uHeroS.value.set(-9,-9,.01,0),k||(mt.uNear.value=jt(mt.uNear.value,i.d*.28)))}let D=T.sn1;T.sn1&&(R.world.cull(R.fr,R.focus,!0),T.sn1=!1);{let k=T.fT=T.fT||[];if(k.length=0,!T.camO&&!_&&!T.title){k.push(O,z+1,I,1);for(let U of G.ents){if(U.dead||!U.spr||k.length>32)continue;let q=pe(U.x-G.pl.x,U.y-G.pl.y)*wt;if(q<13){let W=U.x*wt,tt=U.y*wt;k.push(W,n.hAt(W,tt)+1,tt,inCombat(U)?1:.85*jt(1,(13-q)/3))}}}n.fade(k,R.cam.position,s,D)}}T.render=function(s){if(G.mode==="map"&&this.title&&(this.title=0,T.wz0!=null&&(mt.uWind.value.z=T.wz0),this.camO===this.titleO&&(this.camO=null,this.snap=!0)),!this.ready||!G.map||this.cur!==G.map.id)return;let t=this.e;this.fr=(this.fr||0)+1;let e=jt(.05,s),i=e*(G.slowmo||1);this.time+=e,this.f=this.f||new wh(G.pl.x*wt,0,G.pl.y*wt),this.combatNear=G.ents.some(A=>!A.dead&&inCombat(A)&&pe(A.x-G.pl.x,A.y-G.pl.y)<150);let n=this.env;this.dustC=n.dust||[.34,.28,.2],this.footC=this.cur==="village"?[.05,.042,.04]:[.12,.08,.05],ev(e);let r=this.ps;r.Q.begin(),r.D.begin(),this.pr.begin();let a=!UI.stack.length||G.inFight||gs()||this.title,l=this.warmW>0?90:1;if(this.warmW>0){for(let A=0;A<l;A++)this.weather(.12),r.update(.12);this.warmW=0}Kx(a?e:0),this.title&&Lx(e),Ux(i),this.blob(this.hs.x,this.hs.z,.36,G.pl.state==="dead"?0:.45),Gx(e),Vx(i),Wx(i),Xx(i),a&&(this.weather(e),r.update(i)),r.draw(this.pr);{let A=(gs()||this.camO?0:1)/this.e.pp.expo,m=(g,_)=>{if(_.silh)if(g[0]==="e"){let y=this.eById&&this.eById.get(g),v=y&&!y.dead&&y.state!=="dead";_.silh(.5,.1,.07,v?A*(inCombat(y)?.85:.42):0)}else g==="ren"?_.silh(.2,.3,.52,A*.8):g[0]==="p"||g==="kuro"?_.silh(.42,.34,.2,A*.8):_.silh(.34,.32,.28,A*.55)};for(let[g,_]of this.st.act)m(g,_);if(this.beasts)for(let[g,_]of this.beasts)m(g,_)}if(this.st.sweep(),this.beasts)for(let[A,m]of this.beasts)m.seen!==this.fr&&(m.dispose(),this.beasts.delete(A));this.pr.end(),r.Q.end(),r.D.end();let c=this.LL;this.liftL&&c.push(this.liftL);{let A=this.cv&&this.cv.shot;if(A&&gs()&&A.sp&&!this.camO){let g=this.e.uNight.value>.5||G.map.dark>.3,_=(A.y+A.side*38)/Zs,y=2.5;this.keyK=(this.keyK||0)+(1-(this.keyK||0))*jt(1,e*5);let v=this.keyK*(g?1:.42);c.push({id:"key",x:A.sp[0]+ae(_)*y,y:A.sp[1]+1.1,z:A.sp[2]+ni(_)*y,r:5.2,c:g?[4.6*v,4.6*v,5.3*v]:[2.6*v,2.2*v,1.7*v],f:0,pri:-20})}else if(this.keyK=0,this.camO&&this.camO.key){let g=this.e.cam.position,_=this.f,y=pe(g.x-_.x,g.z-_.z)||1,v=(g.x-_.x)/y,S=(g.z-_.z)/y,M=this.camO.key;c.push({id:"key",x:_.x+v*1.5+S*1.3,y:_.y+1.2,z:_.z+S*1.5-v*1.3,r:4.5,c:[3.4*M,3.4*M,4*M],f:0,pri:-20})}}{let A=this.env.hero==null?.35:this.env.hero;G.map.dark<=.3&&A>0&&c.push({id:"hero",x:this.hs.x+.5,y:this.hs.y+2.7,z:this.hs.z+1.3,r:6,c:[1.25*A,1.15*A,1.05*A],f:0,pri:-20})}G.map.dark>.3&&c.push({id:"hero",x:this.hs.x+.4,y:this.hs.y+2.6,z:this.hs.z+1.1,r:7,c:G.map.id==="cave"?[.9,1.15,1.5]:G.map.id==="castle"?[1.1,.8,.6]:[.55,.65,.9],f:0,pri:-20}),this.lt.update(e,c,this.f,this.time);let o=mt.uBend.value,u=0,h=(A,m)=>{u<6&&o[u++].set(Tl(A)*wt,Bl(A)*wt,m,1)};h(G.pl,.85);for(let A of G.party||[])h(A,.7);for(let A of G.ents)pe(A.x-G.pl.x,A.y-G.pl.y)<150&&h(A,.8*(A.scale||1));for(;u<6;)o[u++].set(0,0,1,0);let f=t.pp,d=P.hp<maxHP()*.25&&G.pl.state!=="dead"?.3+.14*ae(G.time*4):0;f.hurt=nn(f.hurt,Mi(d,G.pl.flash>.5?(G.pl.flash-.5)*1.6:0,G.pl.state==="dead"?.8:0),10,e),f.sneak=nn(f.sneak,G.pl.sneak?1:0,5,e);let p=typeof PauseScreen<"u"&&UI.stack.some(A=>A instanceof PauseScreen&&!A.closing)?1:0;f.pause=nn(f.pause,p,12,e),f.pause<.01&&(f.pause=0),mt.uFlash.value=Flash.a>0?Flash.a*.25:0,t.render(e),this.adapt(s)};T.weather=function(s){let t=Parts.kind;t&&(this.ps.weather(t,this.f,s,G.map.dark,this.camK.d),mt.uWet.value=nn(mt.uWet.value,t==="rain"?1:this.env.wet||0,.4,s),t!=="dust"&&(G.map.id==="grove"||G.map.id==="pass")&&this.ps.weather("mist",this.f,s*.5,0,this.camK.d))};T.adapt=function(s){this.auto&&(this.avg=this.avg==null?s:this.avg+(s-this.avg)*.02,this.an=(this.an||0)+1,!(this.an<150)&&(this.avg>.0235&&this.e.scale>.62?(this.e.scale=Mi(.6,this.e.scale*.87),this.resize(),this.an=0,this.avg=1/60,this.snapCull=1):this.avg>.031&&this.e.scale<=.62&&this.q>0&&!this.man&&G.mode==="map"&&!G.inFight&&!G.busy&&!UI.stack.length&&(this.an=-300,this.avg=1/60,this.setQuality(this.q-1,!0))))};Ud(T);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
