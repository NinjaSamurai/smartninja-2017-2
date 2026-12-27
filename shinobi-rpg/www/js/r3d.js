(()=>{var Tu=0,bc=1,Bu=2;var Ca=1,Ru=2,Rr=3,zi=0,Bi=1,Ae=2,Hs=0,gs=1,Vs=2,Tc=3,Bc=4,Ws=5;var Hn=100,Du=101,Fu=102,Vo=103,Wo=104,qo=200,Sn=201,Lu=202,Pu=203,Rc=204,Dr=205,Nu=206,Uu=207,Ou=208,ku=209,Gu=210,Qu=211,zu=212,Hu=213,Vu=214,go=0,xo=1,vo=2,_r=3,_o=4,yo=5,yr=6,Eo=7,Dc=0,Wu=1,qu=2,Cn=0,Fc=1,Lc=2,Pc=3,Nc=4,Uc=5,Oc=6,kc=7;var Gc=300,xs=301,Fr=302,Ko=303,Xo=304,Yi=1e3,Ti=1001,So=1002,He=1003,Yo=1004;var wa=1005;var we=1006,Jo=1007;var hi=1008;var Wt=1009,Qc=1010,zc=1011,Vn=1012,vs=1013,Li=1014,di=1015,We=1016,Zo=1017,jo=1018,qs=1020,Lr=35902,Pr=35899,Hc=1021,Ks=1022,Re=1023,kn=1026,Wn=1027,Pi=1028,$o=1029,Ni=1030,tl=1031;var el=1033,_s=33776,qn=33777,Ma=33778,Kn=33779,Nr=35840,il=35841,ys=35842,Xs=35843,Ur=36196,Ys=37492,Js=37496,Or=37488,kr=37489,Zs=37490,Gr=37491,Xn=37808,nl=37809,sl=37810,rl=37811,Es=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,Ss=36492,Al=36494,Qr=36495,zr=36283,Hr=36284,js=36285,Vr=36286;var fa=2300,Co=2301,Ao=2302,_c=2303,yc=2400,Ec=2401,Sc=2402;var Ku=3200;var Vc=0,Xu=1,$i="",Xe="srgb",Gn="srgb-linear",Er="linear",Te="srgb";var mo=7680;var Yu=519,Ju=512,Zu=513,ju=514,Ia=515,$u=516,tf=517,Wc=518,qc=519,ef=35044,$e=35048;var Yn="300 es",Xi=2e3,da=2001;function kp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){let s=pa("canvas");return s.style.display="block",s}var ou={},Sr=null;function Kc(...s){let t="THREE."+s.shift();Sr?Sr("log",t,...s):console.log(t,...s)}function sf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=sf(s);let t="THREE."+s.shift();if(Sr)Sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=sf(s);let t="THREE."+s.shift();if(Sr)Sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ua(...s){let t=s.join(" ");t in ou||(ou[t]=!0,jt(...s))}function rf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var af={[go]:go,[vo]:yr,[_o]:_o,[_r]:yo,[xo]:xo,[yr]:vo,[Eo]:Eo,[yo]:_r},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,wo=180/Math.PI;function ba(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[s&255]+mi[s>>8&255]+mi[s>>16&255]+mi[s>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function Qp(s,t){return(s%t+t)%t}function tc(s,t,e){return(1-e)*s+e*t}function of(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zp(s,t){if(t.constructor===Float32Array)return s;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hp(s,t){if(t.constructor===Float32Array)return s;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var $t=$c,Ji=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,l){let c=i[n+0],o=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||c!==f||o!==d||h!==p){let A=c*f+o*d+h*p+u*g;A<0&&(f=-f,d=-d,p=-p,g=-g,A=-A);let m=1-l;if(A<.9995){let x=Math.acos(A),y=Math.sin(x);m=Math.sin(m*x)/y,l=Math.sin(l*x)/y,c=c*m+f*l,o=o*m+d*l,h=h*m+p*l,u=u*m+g*l}else{c=c*m+f*l,o=o*m+d*l,h=h*m+p*l,u=u*m+g*l;let x=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=x,o*=x,h*=x,u*=x}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let l=i[n],c=i[n+1],o=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*u+c*d-o*f,t[e+1]=c*p+h*f+o*u-l*d,t[e+2]=o*p+h*d+l*f-c*u,t[e+3]=h*p-l*u-c*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(i/2),h=l(n/2),u=l(r/2),f=c(i/2),d=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"YZX":this._x=f*h*u+o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u-f*d*p;break;case"XZY":this._x=f*h*u-o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u+f*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-o)*d,this._z=(a-n)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+o)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(r-o)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(a-n)/d,this._x=(r+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=i*h+a*l+n*o-r*c,this._y=n*h+a*c+r*l-i*o,this._z=r*h+a*o+i*c-n*l,this._w=a*h-i*l-n*c-r*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},th=class th{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*n-l*i),h=2*(l*e-r*n),u=2*(r*i-a*e);return this.x=e+c*o+a*u-l*h,this.y=i+c*h+l*o-r*u,this.z=n+c*u+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=n*c-r*l,this.y=r*a-i*c,this.z=i*l-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};th.prototype.isVector3=!0;var K=th,ec=new K,lu=new Ji,eh=class eh{constructor(t,e,i,n,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o)}set(t,e,i,n,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=n,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],g=n[0],A=n[3],m=n[6],x=n[1],y=n[4],v=n[7],E=n[2],S=n[5],_=n[8];return r[0]=a*g+l*x+c*E,r[3]=a*A+l*y+c*S,r[6]=a*m+l*v+c*_,r[1]=o*g+h*x+u*E,r[4]=o*A+h*y+u*S,r[7]=o*m+h*v+u*_,r[2]=f*g+d*x+p*E,r[5]=f*A+d*y+p*S,r[8]=f*m+d*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-i*r*h+i*l*c+n*r*o-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=h*a-l*o,f=l*c-h*r,d=o*r-a*c,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(n*o-h*i)*g,t[2]=(l*i-n*a)*g,t[3]=f*g,t[4]=(h*e-n*c)*g,t[5]=(n*r-l*e)*g,t[6]=d*g,t[7]=(i*c-o*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+t,-n*o,n*c,-n*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};eh.prototype.isMatrix3=!0;var ie=eh,ic=new ie,cu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let s={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Gn]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var he=Vp();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ar,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=pa("canvas")),ar.width=t.width,ar.height=t.height;let n=ar.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ba(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,l=n.length;a<l;a++)n[a].isDataTexture?r.push(nc(n[a].image)):r.push(nc(n[a]))}else r=nc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var qp=0,sc=new K,ii=class s extends gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ti,n=Ti,r=we,a=hi,l=Re,c=Wt,o=s.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ba(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Gc;ii.DEFAULT_ANISOTROPY=1;var ih=class ih{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,o=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],g=c[2],A=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+A)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(o+1)/2,v=(d+1)/2,E=(m+1)/2,S=(h+f)/4,_=(u+g)/4,C=(p+A)/4;return y>v&&y>E?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=S/i,r=_/i):v>E?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=C/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=C/r),this.set(i,n,r,e),this}let x=Math.sqrt((A-p)*(A-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(A-p)/x,this.y=(u-g)/x,this.z=(f-h)/x,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ih.prototype.isVector4=!0;var Ot=ih,Io=class extends gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ot(0,0,t,e),this.scissorTest=!1,this.viewport=new Ot(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Io{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Os=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wr=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ho=class Ho{constructor(t,e,i,n,r,a,l,c,o,h,u,f,d,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,l,c,o,h,u,f,d,p,g,A)}set(t,e,i,n,r,a,l,c,o,h,u,f,d,p,g,A){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(n),o=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=l*h,g=l*u;e[0]=c*h,e[4]=-c*u,e[8]=o,e[1]=d+p*o,e[5]=f-g*o,e[9]=-l*c,e[2]=g-f*o,e[6]=p+d*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=o*h,g=o*u;e[0]=f+g*l,e[4]=p*l-d,e[8]=a*o,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=g+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=o*h,g=o*u;e[0]=f-g*l,e[4]=-a*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=g-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=l*h,g=l*u;e[0]=c*h,e[4]=p*o-d,e[8]=f*o+g,e[1]=c*u,e[5]=g*o+f,e[9]=d*o-p,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*o,p=l*c,g=l*o;e[0]=c*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*c,d=a*o,p=l*c,g=l*o;e[0]=c*h,e[4]=-u,e[8]=o*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,Xp)}lookAt(t,e,i){let n=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),os.crossVectors(i,ki),os.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),os.crossVectors(i,ki)),os.normalize(),Xa.crossVectors(ki,os),n[0]=os.x,n[4]=Xa.x,n[8]=ki.x,n[1]=os.y,n[5]=Xa.y,n[9]=ki.y,n[2]=os.z,n[6]=Xa.z,n[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],g=i[6],A=i[10],m=i[14],x=i[3],y=i[7],v=i[11],E=i[15],S=n[0],_=n[4],C=n[8],F=n[12],T=n[1],D=n[5],L=n[9],R=n[13],I=n[2],U=n[6],V=n[10],H=n[14],O=n[3],Q=n[7],W=n[11],X=n[15];return r[0]=a*S+l*T+c*I+o*O,r[4]=a*_+l*D+c*U+o*Q,r[8]=a*C+l*L+c*V+o*W,r[12]=a*F+l*R+c*H+o*X,r[1]=h*S+u*T+f*I+d*O,r[5]=h*_+u*D+f*U+d*Q,r[9]=h*C+u*L+f*V+d*W,r[13]=h*F+u*R+f*H+d*X,r[2]=p*S+g*T+A*I+m*O,r[6]=p*_+g*D+A*U+m*Q,r[10]=p*C+g*L+A*V+m*W,r[14]=p*F+g*R+A*H+m*X,r[3]=x*S+y*T+v*I+E*O,r[7]=x*_+y*D+v*U+E*Q,r[11]=x*C+y*L+v*V+E*W,r[15]=x*F+y*R+v*H+E*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],A=t[11],m=t[15],x=c*d-o*f,y=l*d-o*u,v=l*f-c*u,E=a*d-o*h,S=a*f-c*h,_=a*u-l*h;return e*(g*x-A*y+m*v)-i*(p*x-A*E+m*S)+n*(p*y-g*E+m*_)-r*(p*v-g*S+A*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-i*(r*h-l*c)+n*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],A=t[14],m=t[15],x=e*l-i*a,y=e*c-n*a,v=e*o-r*a,E=i*c-n*l,S=i*o-r*l,_=n*o-r*c,C=h*g-u*p,F=h*A-f*p,T=h*m-d*p,D=u*A-f*g,L=u*m-d*g,R=f*m-d*A,I=x*R-y*L+v*D+E*T-S*F+_*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(l*R-c*L+o*D)*U,t[1]=(n*L-i*R-r*D)*U,t[2]=(g*_-A*S+m*E)*U,t[3]=(f*S-u*_-d*E)*U,t[4]=(c*T-a*R-o*F)*U,t[5]=(e*R-n*T+r*F)*U,t[6]=(A*v-p*_-m*y)*U,t[7]=(h*_-f*v+d*y)*U,t[8]=(a*L-l*T+o*C)*U,t[9]=(i*T-e*L-r*C)*U,t[10]=(p*S-g*v+m*x)*U,t[11]=(u*v-h*S-d*x)*U,t[12]=(l*F-a*D-c*C)*U,t[13]=(e*D-i*F+n*C)*U,t[14]=(g*y-p*E-A*x)*U,t[15]=(h*E-u*y+f*x)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+i,o*l-n*c,o*c+n*l,0,o*l+n*c,h*l+i,h*c-n*a,0,o*c-n*l,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,u=l+l,f=r*o,d=r*h,p=r*u,g=a*h,A=a*u,m=l*u,x=c*o,y=c*h,v=c*u,E=i.x,S=i.y,_=i.z;return n[0]=(1-(g+m))*E,n[1]=(d+v)*E,n[2]=(p-y)*E,n[3]=0,n[4]=(d-v)*S,n[5]=(1-(f+m))*S,n[6]=(A+x)*S,n[7]=0,n[8]=(p+y)*_,n[9]=(A-x)*_,n[10]=(1-(f+g))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(n[0],n[1],n[2]).length(),l=or.set(n[4],n[5],n[6]).length(),c=or.set(n[8],n[9],n[10]).length();r<0&&(a=-a),sn.copy(this);let o=1/a,h=1/l,u=1/c;return sn.elements[0]*=o,sn.elements[1]*=o,sn.elements[2]*=o,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,n,r,a,l=Xi,c=!1){let o=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,g;if(c)p=r/(a-r),g=a*r/(a-r);else if(l===Xi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===da)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,r,a,l=Xi,c=!1){let o=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,g;if(c)p=1/(a-r),g=a/(a-r);else if(l===Xi)p=-2/(a-r),g=-(a+r)/(a-r);else if(l===da)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ho.prototype.isMatrix4=!0;var de=Ho,or=new K,sn=new de,Kp=new K(0,0,0),Xp=new K(1,1,1),os=new K,Xa=new K,ki=new K,uu=new de,fu=new Ji,xn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],l=n[8],c=n[1],o=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,du=new K,lr=new Ji,Rn=new de,Ya=new K,oa=new K,Jp=new K,Zp=new Ji,pu=new K(1,0,0),Au=new K(0,1,0),mu=new K(0,0,1),gu={type:"added"},jp={type:"removed"},cr={type:"childadded",child:null},rc={type:"childremoved",child:null},Zi=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new K,e=new xn,i=new Ji,n=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(oa,Ya,this.up):Rn.lookAt(Ya,oa,this.up),this.quaternion.setFromRotationMatrix(Rn),n&&(Rn.extractRotation(n.matrixWorld),lr.setFromRotationMatrix(Rn),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),cr.child=t,this.dispatchEvent(cr),cr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(l=>({...l})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));n.material=l}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];n.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zi.DEFAULT_UP=new K(0,1,0);Zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=class extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let g of t.hand.values()){let A=e.getJointPose(g,i),m=this._getHandJoint(o,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;o.inputState.pinching&&f>d+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&f<=d-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent($p)))}return l!==null&&(l.visible=n!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Qp(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ac(a,r,t+1/3),this.g=ac(a,r,t),this.b=ac(a,r,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],l=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return he.workingToColorSpace(gi.copy(this),t),Math.round(xe(gi.r*255,0,255))*65536+Math.round(xe(gi.g*255,0,255))*256+Math.round(xe(gi.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(gi.copy(this),e);let i=gi.r,n=gi.g,r=gi.b,a=Math.max(i,n,r),l=Math.min(i,n,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=Xe){he.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,n=gi.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Ja);let i=tc(ls.h,Ja.h,e),n=tc(ls.s,Ja.s,e),r=tc(ls.l,Ja.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new Vt;Vt.NAMES=lf;var ln=class extends Zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new K,Dn=new K,oc=new K,Fn=new K,hr=new K,ur=new K,xu=new K,lc=new K,cc=new K,hc=new K,uc=new Ot,fc=new Ot,dc=new Ot,fs=class s{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),rn.subVectors(t,e),n.cross(rn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){rn.subVectors(n,e),Dn.subVectors(i,e),oc.subVectors(t,e);let a=rn.dot(rn),l=rn.dot(Dn),c=rn.dot(oc),o=Dn.dot(Dn),h=Dn.dot(oc),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(o*c-l*h)*f,p=(a*h-l*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,n,r,a,l,c){return this.getBarycoord(t,e,i,n,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(l,Fn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,i),dc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(fc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(t,e,i,n){return rn.subVectors(i,e),Dn.subVectors(t,e),rn.cross(Dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),rn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,l;hr.subVectors(n,i),ur.subVectors(r,i),lc.subVectors(t,i);let c=hr.dot(lc),o=ur.dot(lc);if(c<=0&&o<=0)return e.copy(i);cc.subVectors(t,n);let h=hr.dot(cc),u=ur.dot(cc);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(hr,a);hc.subVectors(t,r);let d=hr.dot(hc),p=ur.dot(hc);if(p>=0&&d<=p)return e.copy(r);let g=d*o-c*p;if(g<=0&&o>=0&&p<=0)return l=o/(o-p),e.copy(i).addScaledVector(ur,l);let A=h*p-d*u;if(A<=0&&u-h>=0&&d-p>=0)return xu.subVectors(r,n),l=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(xu,l);let m=1/(A+g+f);return a=g*m,l=f*m,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),ja.subVectors(this.max,la),fr.subVectors(t.a,la),dr.subVectors(t.b,la),pr.subVectors(t.c,la),cs.subVectors(dr,fr),hs.subVectors(pr,dr),Ls.subVectors(fr,pr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ls.z,Ls.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ls.z,0,-Ls.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ls.y,Ls.x,0];return!pc(e,fr,dr,pr,ja)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,fr,dr,pr,ja))?!1:($a.crossVectors(cs,hs),e=[$a.x,$a.y,$a.z],pc(e,fr,dr,pr,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new K,new K,new K,new K,new K,new K,new K,new K],an=new K,Za=new vn,fr=new K,dr=new K,pr=new K,cs=new K,hs=new K,Ls=new K,la=new K,ja=new K,$a=new K,Ps=new K;function pc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ps.fromArray(s,r);let l=n.x*Math.abs(Ps.x)+n.y*Math.abs(Ps.y)+n.z*Math.abs(Ps.z),c=t.dot(Ps),o=e.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var Un=tA();function tA(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):o<-14?(i[c]=1024>>-o-14,i[c|256]=1024>>-o-14|32768,n[c]=-o-1,n[c|256]=-o-1):o<=15?(i[c]=o+15<<10,i[c|256]=o+15<<10|32768,n[c]=13,n[c|256]=13):o<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:l}}function eA(s){Math.abs(s)>65504&&jt("DataUtils.toHalfFloat(): Value out of range."),s=xe(s,-65504,65504),Un.floatView[0]=s;let t=Un.uint32View[0],e=t>>23&511;return Un.baseTable[e]+((t&8388607)>>Un.shiftTable[e])}function iA(s){let t=s>>10;return Un.uint32View[0]=Un.mantissaTable[Un.offsetTable[t]+(s&1023)]+Un.exponentTable[t],Un.floatView[0]}var ma=class{static toHalfFloat(t){return eA(t)}static fromHalfFloat(t){return iA(t)}},Ze=new K,to=new $t,nA=0,Le=class extends gn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ef,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}};var ga=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xa=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},sA=new vn,ca=new K,Ac=new K,cn=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sA.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ca,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(Ac)),this.expandByPoint(ca.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rA=0,Ki=new de,mc=new Zi,Ar=new K,Gi=new vn,ha=new vn,ci=new K,Ke=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ki.makeRotationFromQuaternion(t),this.applyMatrix4(Ki),this}rotateX(t){return Ki.makeRotationX(t),this.applyMatrix4(Ki),this}rotateY(t){return Ki.makeRotationY(t),this.applyMatrix4(Ki),this}rotateZ(t){return Ki.makeRotationZ(t),this.applyMatrix4(Ki),this}translate(t,e,i){return Ki.makeTranslation(t,e,i),this.applyMatrix4(Ki),this}scale(t,e,i){return Ki.makeScale(t,e,i),this.applyMatrix4(Ki),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ha.setFromBufferAttribute(l),this.morphTargetsRelative?(ci.addVectors(Gi.min,ha.min),Gi.expandByPoint(ci),ci.addVectors(Gi.max,ha.max),Gi.expandByPoint(ci)):(Gi.expandByPoint(ha.min),Gi.expandByPoint(ha.max))}Gi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ci.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ci));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)ci.fromBufferAttribute(l,o),c&&(Ar.fromBufferAttribute(t,o),ci.add(Ar)),n=Math.max(n,i.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(i.count);for(let F=0;F<i.count;F++)l[F]=new K,c[F]=new K;let h=new K,u=new K,f=new K,d=new $t,p=new $t,g=new $t,A=new K,m=new K;function x(F,T,D){o[F]=o[T]=o[D]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(A.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),l[F].add(A),l[T].add(A),l[D].add(A),c[F].add(m),c[T].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let F=0,T=y.length;F<T;++F){let D=y[F],L=D.start,R=D.count;for(let I=L,U=L+R;I<U;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new K,E=new K,S=new K,_=new K;function C(F){S.fromBufferAttribute(n,F),_.copy(S);let T=l[F];v.copy(T),v.sub(S.multiplyScalar(S.dot(T))).normalize(),E.crossVectors(_,T);let L=E.dot(c[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,L)}for(let F=0,T=i.count;F<T;++F)o[F]&&C(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new K,r=new K,a=new K,l=new K,c=new K,o=new K,h=new K,u=new K;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),A=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,A),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),o.fromBufferAttribute(i,A),l.add(h),c.add(h),o.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(A,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),d=0,p=0;for(let g=0,A=c.length;g<A;g++){l.isInterleavedBufferAttribute?d=c[g]*l.data.stride+l.offset:d=c[g]*h;for(let m=0;m<h;m++)f[p++]=o[d++]}return new Le(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let l in n){let c=n[l],o=t(c,i);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],d=t(f,i);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let o=i[c];t.data.attributes[c]=o.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let h=n[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new K,aA=new K,oA=new ie,on=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gc.subVectors(i,e).cross(aA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(gc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||oA.getNormalMatrix(t),n=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lA=0,ks=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lA++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=gs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Dr,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pn=new K,xc=new K,eo=new K,io=new K,bo=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),io.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),l=io.dot(this.direction),c=-io.dot(eo),o=io.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-l,f=a*l-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;else f<=-p?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xc).addScaledVector(eo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(i=(t.min.x-f.x)*o,n=(t.max.x-f.x)*o):(i=(t.max.x-f.x)*o,n=(t.min.x-f.x)*o),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||l>n)||((l>i||i!==i)&&(i=l),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,g=e.y-a.y,A=e.z-a.z,m=i.x-a.x,x=i.y-a.y,y=i.z-a.z,v=Math.abs(c),E=Math.abs(o),S=Math.abs(h),_,C,F,T,D,L,R,I,U,V,H,O;if(v>=E&&v>=S?(F=c,L=u,U=p,O=m,c>=0?(_=o,C=h,T=f,D=d,R=g,I=A,V=x,H=y):(_=h,C=o,T=d,D=f,R=A,I=g,V=y,H=x)):E>=S?(F=o,L=f,U=g,O=x,o>=0?(_=h,C=c,T=d,D=u,R=A,I=p,V=y,H=m):(_=c,C=h,T=u,D=d,R=p,I=A,V=m,H=y)):(F=h,L=d,U=A,O=y,h>=0?(_=c,C=o,T=u,D=f,R=p,I=g,V=m,H=x):(_=o,C=c,T=f,D=u,R=g,I=p,V=x,H=m)),F===0)return null;let Q=_/F,W=C/F,X=1/F,lt=T-Q*L,ht=D-W*L,q=R-Q*U,rt=I-W*U,ut=V-Q*O,at=H-W*O,j=ut*rt-at*q,dt=lt*at-ht*ut,Ft=q*ht-rt*lt;if(n){if(j<0||dt<0||Ft<0)return null}else if((j<0||dt<0||Ft<0)&&(j>0||dt>0||Ft>0))return null;let Mt=j+dt+Ft;if(Mt===0)return null;let Lt=X*(j*L+dt*U+Ft*O);return(Mt>0?Lt<0:Lt>0)?null:this.at(Lt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vu=new de,Ns=new bo,no=new cn,_u=new K,so=new K,ro=new K,ao=new K,vc=new K,oo=new K,yu=new K,lo=new K,pe=class extends Zi{constructor(t=new Ke,e=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let l=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(r&&l){oo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],u=r[c];h!==0&&(vc.fromBufferAttribute(u,t),a?oo.addScaledVector(vc,h):oo.addScaledVector(vc.sub(e),h))}e.add(oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(no.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(no,_u)===null||Ns.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let A=f[p],m=a[A.materialIndex],x=Math.max(A.start,d.start),y=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let v=x,E=y;v<E;v+=3){let S=l.getX(v),_=l.getX(v+1),C=l.getX(v+2);n=co(this,m,t,i,o,h,u,S,_,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let x=l.getX(A),y=l.getX(A+1),v=l.getX(A+2);n=co(this,a,t,i,o,h,u,x,y,v),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let A=f[p],m=a[A.materialIndex],x=Math.max(A.start,d.start),y=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let v=x,E=y;v<E;v+=3){let S=v,_=v+1,C=v+2;n=co(this,m,t,i,o,h,u,S,_,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let x=A,y=A+1,v=A+2;n=co(this,a,t,i,o,h,u,x,y,v),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}}};function cA(s,t,e,i,n,r,a,l){let c;if(t.side===Bi?c=i.intersectTriangle(a,r,n,!0,l):c=i.intersectTriangle(n,r,a,t.side===zi,l),c===null)return null;lo.copy(l),lo.applyMatrix4(s.matrixWorld);let o=e.ray.origin.distanceTo(lo);return o<e.near||o>e.far?null:{distance:o,point:lo.clone(),object:s}}function co(s,t,e,i,n,r,a,l,c,o){s.getVertexPosition(l,so),s.getVertexPosition(c,ro),s.getVertexPosition(o,ao);let h=cA(s,t,e,i,so,ro,ao,yu);if(h){let u=new K;fs.getBarycoord(yu,so,ro,ao,u),n&&(h.uv=fs.getInterpolatedAttribute(n,l,c,o,u,new $t)),r&&(h.uv1=fs.getInterpolatedAttribute(r,l,c,o,u,new $t)),a&&(h.normal=fs.getInterpolatedAttribute(a,l,c,o,u,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new K,materialIndex:0};fs.getNormal(so,ro,ao,f.normal),h.face=f,h.barycoord=u}return h}var _n=class extends ii{constructor(t=null,e=1,i=1,n,r,a,l,c,o=He,h=He,u,f){super(null,a,l,c,o,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class extends Le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Us=new cn,hA=new $t(.5,.5),ho=new K,Qn=class{constructor(t=new on,e=new on,i=new on,n=new on,r=new on,a=new on){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi,i=!1){let n=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],A=r[10],m=r[11],x=r[12],y=r[13],v=r[14],E=r[15];if(n[0].setComponents(o-a,d-h,m-p,E-x).normalize(),n[1].setComponents(o+a,d+h,m+p,E+x).normalize(),n[2].setComponents(o+l,d+u,m+g,E+y).normalize(),n[3].setComponents(o-l,d-u,m-g,E-y).normalize(),i)n[4].setComponents(c,f,A,v).normalize(),n[5].setComponents(o-c,d-f,m-A,E-v).normalize();else if(n[4].setComponents(o-c,d-f,m-A,E-v).normalize(),e===Xi)n[5].setComponents(o+c,d+f,m+A,E+v).normalize();else if(e===da)n[5].setComponents(c,f,A,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=hA.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ho.x=n.normal.x>0?t.max.x:t.min.x,ho.y=n.normal.y>0?t.max.y:t.min.y,ho.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new de,Bo=class s{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qn),i[n].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Qn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ds=class extends ii{constructor(t=[],e,i,n,r,a,l,c,o,h,u,f){super(null,a,l,c,o,h,n,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Gs=class extends ds{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=Ti,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ir=class extends ds{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,xs),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},va=class extends ii{constructor(t=[],e=xs,i,n,r,a,l,c,o,h){super(t,e,i,n,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ji=class extends ii{constructor(t,e,i=Li,n,r,a,l=He,c=He,o,h=kn,u=1){if(h!==kn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,l,c,h,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends ji{constructor(t,e=Li,i=xs,n,r,a=He,l=He,c,o=kn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},br=class s extends Ke{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let l=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2));function p(g,A,m,x,y,v,E,S,_,C,F){let T=v/_,D=E/C,L=v/2,R=E/2,I=S/2,U=_+1,V=C+1,H=0,O=0,Q=new K;for(let W=0;W<V;W++){let X=W*D-R;for(let lt=0;lt<U;lt++){let ht=lt*T-L;Q[g]=ht*x,Q[A]=X*y,Q[m]=I,o.push(Q.x,Q.y,Q.z),Q[g]=0,Q[A]=0,Q[m]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(lt/_),u.push(1-W/C),H+=1}}for(let W=0;W<C;W++)for(let X=0;X<_;X++){let lt=f+X+U*W,ht=f+X+U*(W+1),q=f+(X+1)+U*(W+1),rt=f+(X+1)+U*W;c.push(lt,ht,rt),c.push(ht,q,rt),O+=6}l.addGroup(d,O,F),d+=O,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ea=class s extends Ke{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,l=Math.floor(i),c=Math.floor(n),o=l+1,h=c+1,u=t/l,f=e/c,d=[],p=[],g=[],A=[];for(let m=0;m<h;m++){let x=m*f-a;for(let y=0;y<o;y++){let v=y*u-r;p.push(v,-x,0),g.push(0,0,1),A.push(y/l),A.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<l;x++){let y=x+o*m,v=x+o*(m+1),E=x+1+o*(m+1),S=x+1+o*m;d.push(y,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function $s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Su(n))n.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Su(n[0])){let r=[];for(let a=0,l=n.length;a<l;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function vi(s){let t={};for(let e=0;e<s.length;e++){let i=$s(s[e]);for(let n in i)t[n]=i[n]}return t}function Su(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function uA(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Yc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var cf={clone:$s,merge:vi},fA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fA,this.fragmentShader=dA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=uA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(n.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new K().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},En=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function uo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ps=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends ps{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,l=n[r],c=n[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,l=2*e-i;break;case Sc:r=n.length-2,l=e+n[r]-n[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,c=2*i-e;break;case Sc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),g=p*p,A=g*p,m=-f*A+2*f*g-f*p,x=(1+f)*A+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-d)*A+(1.5+d)*g+.5*p,v=d*A-d*g;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+x*a[o+E]+y*a[c+E]+v*a[u+E];return r}},Lo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},Po=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends ps{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),g=1-p;for(let A=0;A!==l;++A)r[A]=a[o+A]*g+a[c+A]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let g=a[o+p],A=a[c+p],m=d*f+p*2,x=u[m],y=u[m+1],v=t*f+p*2,E=h[v],S=h[v+1],_=AA(i,e,x,E,n);r[p]=hf(_,g,y,S,A)}return r}};function hf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function pA(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function AA(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let l=hf(r,t,e,i,n)-s;if(Math.abs(l)<1e-10)break;let c=pA(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Qi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),uo(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;uo(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;uo(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(n!==void 0&&Gp(n))for(let l=0,c=n.length;l!==c;++l){let o=n[l];if(isNaN(o)){ee("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(n)c=!0;else{let u=l*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,c=a*i,o=0;o!==i;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function wu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Co;var As=class extends Qi{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=fa;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Qi{constructor(t,e,i,n){super(t,e,i,n)}};Uo.prototype.ValueTypeName="color";var Oo=class extends Qi{constructor(t,e,i,n){super(t,e,i,n)}};Oo.prototype.ValueTypeName="number";var ko=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-e)/(n-e),o=t*l;for(let h=o+l;o!==h;o+=4)Ji.slerpFlat(r,0,a,o-l,a,o,c);return r}},Sa=class extends Qi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Qi{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=fa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Qi{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="vector";var Cc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Mu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Mu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Mu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(t,e,i){let n=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,l),a===l&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Qo,Qs=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nn={},wc=class extends Error{constructor(t,e){super(t),this.response=e}},zs=class extends Qs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Cc.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Nn[t]!==void 0){Nn[t].push({onLoad:e,onProgress:i,onError:n});return}Nn[t]=[],Nn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(a).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=Nn[t],u=o.body.getReader(),f=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,A=new ReadableStream({start(m){x();function x(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{g+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let S=0,_=h.length;S<_;S++){let C=h[S];C.onProgress&&C.onProgress(E)}m.enqueue(v),x()}},y=>{m.error(y)})}}});return new Response(A)}else throw new wc(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return o.json();default:if(l==="")return o.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return o.arrayBuffer().then(p=>d.decode(p))}}}).then(o=>{Cc.add(`file:${t}`,o);let h=Nn[t];delete Nn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(o)}}).catch(o=>{let h=Nn[t];if(h===void 0)throw this.manager.itemError(t),o;delete Nn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fo=new K,po=new Ji,mn=new K,zn=class extends Zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(fo,po,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new K,Iu=new $t,bu=new $t,bi=class extends zn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,bu),e.subVectors(bu,Iu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($l*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/o,n*=a.width/c,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tr=class extends zn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,l=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xi=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,xr=1,Br=class extends Zi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bi(gr,xr,t,e);n.layers=this.layers,this.add(n);let r=new bi(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new bi(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new bi(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new bi(gr,xr,t,e);c.layers=this.layers,this.add(c);let o=new bi(gr,xr,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},zo=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",mA=new RegExp("["+Jc+"]","g"),Zc="[^"+Jc+"]",gA="[^"+Jc.replace("\\.","")+"]",xA=/((?:WC+[\/:])*)/.source.replace("WC",Zc),vA=/(WCOD+)?/.source.replace("WCOD",gA),_A=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),yA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),EA=new RegExp("^"+xA+vA+_A+yA+"$"),SA=["material","materials","bones","map"],Mc=class{constructor(t,e,i){let n=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mA,"")}static parseTrackName(t){let e=EA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);SA.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[n];if(a===void 0){let o=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Mc;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var nh=class nh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};nh.prototype.isMatrix2=!0;var Ic=nh;function jc(s,t,e,i){let n=CA(i);switch(e){case Hc:return s*t;case Pi:return s*t/n.components*n.byteLength;case $o:return s*t/n.components*n.byteLength;case Ni:return s*t*2/n.components*n.byteLength;case tl:return s*t*2/n.components*n.byteLength;case Ks:return s*t*3/n.components*n.byteLength;case Re:return s*t*4/n.components*n.byteLength;case el:return s*t*4/n.components*n.byteLength;case _s:case qn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Kn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:case Xs:return Math.max(s,16)*Math.max(t,8)/4;case Nr:case ys:return Math.max(s,8)*Math.max(t,8)/2;case Ur:case Ys:case Or:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Js:case Zs:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Es:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ss:case Al:case Qr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zr:case Hr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case js:case Vr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function CA(s){switch(s){case Wt:case Qc:return{byteLength:1,components:1};case Vn:case zc:case We:return{byteLength:2,components:1};case Zo:case jo:return{byteLength:2,components:4};case Li:case vs:case di:return{byteLength:4,components:1};case Lr:case Pr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function MA(s){let t=new WeakMap;function e(l,c){let o=l.array,h=l.usage,u=o.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,o,h),l.onUploadCallback();let d;if(o instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=s.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=s.SHORT;else if(o instanceof Uint32Array)d=s.UNSIGNED_INT;else if(o instanceof Int32Array)d=s.INT;else if(o instanceof Int8Array)d=s.BYTE;else if(o instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:f,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,o){let h=c.array,u=c.updateRanges;if(s.bindBuffer(o,l),u.length===0)s.bufferSubData(o,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];s.bufferSubData(o,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:n,remove:r,update:a}}var IA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bA=`#ifdef USE_ALPHAHASH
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
#endif`,TA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FA=`#ifdef USE_AOMAP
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
#endif`,LA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PA=`#ifdef USE_BATCHING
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
#endif`,NA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GA=`#ifdef USE_IRIDESCENCE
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
#endif`,QA=`#ifdef USE_BUMPMAP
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
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,KA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,XA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,YA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,JA=`#define PI 3.141592653589793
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
} // validated`,ZA=`vec3 transformedNormal = objectNormal;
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
#endif`,jA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$A=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,t0=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,s0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:IA,alphahash_pars_fragment:bA,alphamap_fragment:TA,alphamap_pars_fragment:BA,alphatest_fragment:RA,alphatest_pars_fragment:DA,aomap_fragment:FA,aomap_pars_fragment:LA,batching_pars_vertex:PA,batching_vertex:NA,begin_vertex:UA,beginnormal_vertex:OA,bsdfs:kA,iridescence_fragment:GA,bumpmap_pars_fragment:QA,clipping_planes_fragment:zA,clipping_planes_pars_fragment:HA,clipping_planes_pars_vertex:VA,clipping_planes_vertex:WA,color_fragment:qA,color_pars_fragment:KA,color_pars_vertex:XA,color_vertex:YA,common:JA,defaultnormal_vertex:ZA,displacementmap_pars_vertex:jA,displacementmap_vertex:$A,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:im,colorspace_pars_fragment:nm,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:_m,lights_phong_fragment:ym,lights_phong_pars_fragment:Em,lights_physical_fragment:Sm,lights_physical_pars_fragment:Cm,lights_fragment_begin:wm,lights_fragment_maps:Mm,lights_fragment_end:Im,lightprobes_pars_fragment:bm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Dm,map_fragment:Fm,map_pars_fragment:Lm,map_particle_fragment:Pm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Om,morphinstance_vertex:km,morphcolor_vertex:Gm,morphnormal_vertex:Qm,morphtarget_pars_vertex:zm,morphtarget_vertex:Hm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:qm,normal_pars_vertex:Km,normal_vertex:Xm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:$m,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ig,project_vertex:ng,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:Ag,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:Eg,uv_pars_vertex:Sg,uv_vertex:Cg,worldpos_vertex:wg,background_vert:Mg,background_frag:Ig,backgroundCube_vert:bg,backgroundCube_frag:Tg,cube_vert:Bg,cube_frag:Rg,depth_vert:Dg,depth_frag:Fg,distance_vert:Lg,distance_frag:Pg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Og,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Qg,meshlambert_vert:zg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:qg,meshnormal_frag:Kg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:Jg,meshphysical_frag:Zg,meshtoon_vert:jg,meshtoon_frag:$g,points_vert:t0,points_frag:e0,shadow_vert:i0,shadow_frag:n0,sprite_vert:s0,sprite_frag:r0},Tt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Mn={basic:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:vi([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:vi([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:vi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:vi([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:vi([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:vi([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:vi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:vi([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:vi([Tt.common,Tt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:vi([Tt.lights,Tt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Mn.physical={uniforms:vi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ml={r:0,b:0,g:0},a0=new de,Lf=new ie;Lf.set(-1,0,0,0,1,0,0,0,1);function o0(s,t,e,i,n,r){let a=new Vt(0),l=n===!0?0:1,c,o,h=null,u=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(x){let y=!1,v=d(x);v===null?A(a,l):v&&v.isColor&&(A(v,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){let v=d(y);v&&v.isCubeTexture?(o===void 0&&(o=new pe(new br(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:$s(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Lf),o.material.toneMapped=he.getTransfer(v.colorSpace)!==Te,(h!==v||u!==v.version||f!==s.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),o.layers.enableAll(),x.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pe(new Ea(2,2),new yn({name:"BackgroundMaterial",uniforms:$s(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function A(x,y){x.getRGB(ml,Yc(s)),e.buffers.color.setClear(ml.r,ml.g,ml.b,y,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,A(a,l)},render:p,addToRenderList:g,dispose:m}}function l0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function l(D,L,R,I,U){let V=!1,H=u(D,I,R,L);r!==H&&(r=H,o(r.object)),V=d(D,I,R,U),V&&p(D,I,R,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(D,L,R,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function o(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,L,R,I){let U=I.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let H=D.isInstancedMesh===!0?D.id:0,O=V[H];O===void 0&&(O={},V[H]=O);let Q=O[R.id];Q===void 0&&(Q={},O[R.id]=Q);let W=Q[U];return W===void 0&&(W=f(c()),Q[U]=W),W}function f(D){let L=[],R=[],I=[];for(let U=0;U<e;U++)L[U]=0,R[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,L,R,I){let U=r.attributes,V=L.attributes,H=0,O=R.getAttributes();for(let Q in O)if(O[Q].location>=0){let X=U[Q],lt=V[Q];if(lt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),X===void 0||X.attribute!==lt||lt&&X.data!==lt.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(D,L,R,I){let U={},V=L.attributes,H=0,O=R.getAttributes();for(let Q in O)if(O[Q].location>=0){let X=V[Q];X===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));let lt={};lt.attribute=X,X&&X.data&&(lt.data=X.data),U[Q]=lt,H++}r.attributes=U,r.attributesNum=H,r.index=I}function g(){let D=r.newAttributes;for(let L=0,R=D.length;L<R;L++)D[L]=0}function A(D){m(D,0)}function m(D,L){let R=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;R[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),U[D]!==L&&(s.vertexAttribDivisor(D,L),U[D]=L)}function x(){let D=r.newAttributes,L=r.enabledAttributes;for(let R=0,I=L.length;R<I;R++)L[R]!==D[R]&&(s.disableVertexAttribArray(R),L[R]=0)}function y(D,L,R,I,U,V,H){H===!0?s.vertexAttribIPointer(D,L,R,U,V):s.vertexAttribPointer(D,L,R,I,U,V)}function v(D,L,R,I){g();let U=I.attributes,V=R.getAttributes(),H=L.defaultAttributeValues;for(let O in V){let Q=V[O];if(Q.location>=0){let W=U[O];if(W===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let X=W.normalized,lt=W.itemSize,ht=t.get(W);if(ht===void 0)continue;let q=ht.buffer,rt=ht.type,ut=ht.bytesPerElement,at=rt===s.INT||rt===s.UNSIGNED_INT||W.gpuType===vs;if(W.isInterleavedBufferAttribute){let j=W.data,dt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Ft=W.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Mt=0;Mt<Q.locationSize;Mt++)m(Q.location+Mt,j.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<Q.locationSize;Mt++)A(Q.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Mt=0;Mt<Q.locationSize;Mt++)y(Q.location+Mt,lt/Q.locationSize,rt,X,dt*ut,(Ft+lt/Q.locationSize*Mt)*ut,at)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<Q.locationSize;j++)m(Q.location+j,W.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<Q.locationSize;j++)A(Q.location+j);s.bindBuffer(s.ARRAY_BUFFER,q);for(let j=0;j<Q.locationSize;j++)y(Q.location+j,lt/Q.locationSize,rt,X,lt*ut,lt/Q.locationSize*j*ut,at)}}else if(H!==void 0){let X=H[O];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(Q.location,X);break;case 3:s.vertexAttrib3fv(Q.location,X);break;case 4:s.vertexAttrib4fv(Q.location,X);break;default:s.vertexAttrib1fv(Q.location,X)}}}}x()}function E(){F();for(let D in i){let L=i[D];for(let R in L){let I=L[R];for(let U in I){let V=I[U];for(let H in V)h(V[H].object),delete V[H];delete I[U]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let L=i[D.id];for(let R in L){let I=L[R];for(let U in I){let V=I[U];for(let H in V)h(V[H].object),delete V[H];delete I[U]}}delete i[D.id]}function _(D){for(let L in i){let R=i[L];for(let I in R){let U=R[I];if(U[D.id]===void 0)continue;let V=U[D.id];for(let H in V)h(V[H].object),delete V[H];delete U[D.id]}}}function C(D){for(let L in i){let R=i[L],I=D.isInstancedMesh===!0?D.id:0,U=R[I];if(U!==void 0){for(let V in U){let H=U[V];for(let O in H)h(H[O].object),delete H[O];delete U[V]}delete R[I],Object.keys(R).length===0&&delete i[L]}}}function F(){T(),a=!0,r!==n&&(r=n,o(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:F,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:C,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:A,disableUnusedAttributes:x}}function c0(s,t,e){let i;function n(c){i=c}function r(c,o){s.drawArrays(i,c,o),e.update(o,i,1)}function a(c,o,h){h!==0&&(s.drawArraysInstanced(i,c,o,h),e.update(o,i,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,h);let f=0;for(let d=0;d<h;d++)f+=o[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function h0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==Re&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let C=_===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Wt&&_!==di&&!C&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(jt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),A=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:S}}function u0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new on,l=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,A=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!A)r?h(null):o();else{let x=r?0:i,y=x*4,v=m.clippingState||null;c.value=v,v=h(p,f,y,d);for(let E=0;E!==y;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,A=null;if(g!==0){if(A=c.value,p!==!0||A===null){let m=d+g*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(A===null||A.length<m)&&(A=new Float32Array(m));for(let y=0,v=d;y!==g;++y,v+=4)a.copy(u[y]).applyMatrix4(x,l),a.normal.toArray(A,v),A[v+3]=a.constant}c.value=A,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}var Ra=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new va(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new br(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bi,blending:Hs});r.uniforms.tEquirect.value=e;let a=new pe(n,r),l=e.minFilter;return e.minFilter===hi&&(e.minFilter=we),new Br(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ff=256,f0=3,d0=20,Pf=256,Nf=16,p0=3,A0=new K,m0=new Vt,xl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new pe(new br(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:l=A0}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(m0));let A=new Br(i,n,h);return A.position.copy(l),A.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,of(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Fr?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=df(t,!1,!1),i=Math.log2(t)-f0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xs||t.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g0(),this._integrationMaterial=x0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let a=0;a<=i;a++){let l=s.lodToRoughness(a,i);if(a>i-p0)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Pf*Math.pow(l,4)))+.5:0;n.roughness.value=l,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function df(s,t,e){return new Ra(s,{minFilter:hi,generateMipmaps:t,type:We,colorSpace:Gn,depthBuffer:e})}function Da(s,t,e){return new yn({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Bi,blending:Hs,depthTest:!1,depthWrite:!1})}function g0(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function x0(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function v0(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d0}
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
	`)}function pf(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Af(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ko||d===Xo)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Ra(p.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",o),l(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ko||d===Xo,g=d===xs||d===Fr;if(p||g){let A=e.get(f),m=A!==void 0?A.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new xl(s)),A=p?i.fromEquirectangular(f,A):i.fromCubemap(f,A),A.texture.pmremVersion=f.pmremVersion,e.set(f,A),A.texture;if(A!==void 0)return A.texture;{let x=f.image;return p&&x&&x.height>0||g&&x&&c(x)?(i===null&&(i=new xl(s)),A=p?i.fromEquirectangular(f):i.fromCubemap(f),A.texture.pmremVersion=f.pmremVersion,e.set(f,A),f.addEventListener("dispose",h),A.texture):null}}}return f}function l(f,d){return d===Ko?f.mapping=xs:d===Xo&&(f.mapping=Fr),f}function c(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function o(f){let d=f.target;d.removeEventListener("dispose",o);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function y0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ua("WebGLRenderer: "+i+" extension not supported."),n}}}function E0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let A in p.attributes)t.remove(p.attributes[A]);p.removeEventListener("dispose",l),delete n[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",l),n[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let A in g)t.update(g[A],s.ARRAY_BUFFER)}function u(p){let g=p.index,A=p.attributes.position,m=0;if(A===void 0)return;let x=g!==null?g.array.length:A.array.length/3-1,y=A.count>=65535?xa:ga,v=new y(Math.ceil(x/3)*6,1),E=v.array;if(g!==null){let _=g.array;m=g.version;for(let C=0,F=0;C<x;C+=3){let T=_[C+0],D=_[C+1],L=_[C+2];E[F++]=T,E[F++]=D,E[F++]=D,E[F++]=L,E[F++]=L,E[F++]=T}}else{m=A.version;for(let _=0,C=0;_<x;_+=3){let F=_+0,T=_+1,D=_+2;E[C++]=F,E[C++]=T,E[C++]=T,E[C++]=D,E[C++]=D,E[C++]=F}}v.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,v)}function f(p){let g=r.get(p);if(g){let A=p.index;A!==null&&g.version<A.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&c(g)}}return{get:o,update:h,getWireframeAttribute:f,dispose:d}}function S0(s,t,e){let i;function n(u){i=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function o(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let A=0;A<d;A++)g+=f[A];e.update(g,i,1)}this.setMode=n,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function C0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function w0(s,t,e){let i=new WeakMap,n=new Ot;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let F=function(){_.dispose(),i.delete(l),l.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,A=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=l.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*E*4*u),_=new Os(S,v,E,u);_.type=di,_.needsUpdate=!0;let C=y*4;for(let T=0;T<u;T++){let D=A[T],L=m[T],R=x[T],I=v*E*4*T;for(let U=0;U<D.count;U++){let V=U*C;d===!0&&(n.fromBufferAttribute(D,U),S[I+V+0]=n.x,S[I+V+1]=n.y,S[I+V+2]=n.z,S[I+V+3]=0),p===!0&&(n.fromBufferAttribute(L,U),S[I+V+4]=n.x,S[I+V+5]=n.y,S[I+V+6]=n.z,S[I+V+7]=0),g===!0&&(n.fromBufferAttribute(R,U),S[I+V+8]=n.x,S[I+V+9]=n.y,S[I+V+10]=n.z,S[I+V+11]=R.itemSize===4?n.w:1)}}f={count:u,texture:_,size:new $t(v,E)},i.set(l,f),l.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<o.length;g++)d+=o[g];let p=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",o)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function M0(s,t,e,i,n){let r=new WeakMap;function a(o){let h=n.render.frame,u=o.geometry,f=t.get(o,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,s.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var I0={[Fc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[Nc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function b0(s,t,e,i,n,r){let a=new Ue(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Ke;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let u=new En({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(h,u),d=new Tr(-1,1,1,-1,0,1),p=null,g=null,A=!1,m,x=null,y=[],v=!1;this.setSize=function(E,S){a.setSize(E,S),l!==null&&l.setSize(E,S),c!==null&&c.setSize(E,S);for(let _=0;_<y.length;_++){let C=y[_];C.setSize&&C.setSize(E,S)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let S=a.width,_=a.height;y.length>0&&l===null&&(l=new Ue(S,_,{type:We,depthBuffer:!1,stencilBuffer:!1}),c=new Ue(S,_,{type:We,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&y.some(F=>F.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&o===null&&(o=new ji(S,_),r===!0&&(o.format=Wn,o.type=qs)),a.dispose(),a.depthTexture=C?o:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let F=0;F<y.length;F++){let T=y[F];T.setSize&&T.setSize(S,_),C&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(o)}},this.begin=function(E,S){if(A||E.toneMapping===Cn&&y.length===0)return!1;if(x=S,S!==null){let _=S.width,C=S.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return v===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Cn,!0},this.hasRenderPass=function(){return v},this.end=function(E,S){E.toneMapping=m,A=!0;let _=a,C=l;for(let F=0;F<y.length;F++){let T=y[F];T.enabled!==!1&&(T.render(E,C,_,S),T.needsSwap!==!1&&(_=C,C=C===l?c:l))}if(p!==E.outputColorSpace||g!==E.toneMapping){p=E.outputColorSpace,g=E.toneMapping,u.defines={},he.getTransfer(p)===Te&&(u.defines.SRGB_TRANSFER="");let F=I0[g];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(x),E.render(f,d),x=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Uf=new ii,Of=new ji(1,1),kf=new _a(1),Gf=new Os,Qf=new wr,zf=new va,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),_f=new Float32Array(4);function qr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=mf[n];if(r===void 0&&(r=new Float32Array(n),mf[n]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function _l(s,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function T0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function R0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function F0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;_f.set(i),s.uniformMatrix2fv(this.addr,!1,_f),si(e,i)}}function L0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;vf.set(i),s.uniformMatrix3fv(this.addr,!1,vf),si(e,i)}}function P0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;xf.set(i),s.uniformMatrix4fv(this.addr,!1,xf),si(e,i)}}function N0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function k0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function G0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function yl(s){return s.version===0&&(s.compareFunction=qc,s.needsUpdate=!0),s}function V0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=yl(Of):r=Uf,e.setTexture2D(t||r,n)}function W0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Qf,n)}function q0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=yl(kf):r=zf,e.setTextureCube(t||r,n)}function K0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gf,n)}function X0(s){switch(s){case 5126:return T0;case 35664:return B0;case 35665:return R0;case 35666:return D0;case 35674:return F0;case 35675:return L0;case 35676:return P0;case 5124:case 35670:return N0;case 35667:case 35671:return U0;case 35668:case 35672:return O0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return Q0;case 36295:return z0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return K0}}function Y0(s,t){s.uniform1fv(this.addr,t)}function J0(s,t){let e=qr(t,this.size,2);s.uniform2fv(this.addr,e)}function Z0(s,t){let e=qr(t,this.size,3);s.uniform3fv(this.addr,e)}function j0(s,t){let e=qr(t,this.size,4);s.uniform4fv(this.addr,e)}function $0(s,t){let e=qr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tx(s,t){let e=qr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ex(s,t){let e=qr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ix(s,t){s.uniform1iv(this.addr,t)}function nx(s,t){s.uniform2iv(this.addr,t)}function sx(s,t){s.uniform3iv(this.addr,t)}function rx(s,t){s.uniform4iv(this.addr,t)}function ax(s,t){s.uniform1uiv(this.addr,t)}function ox(s,t){s.uniform2uiv(this.addr,t)}function lx(s,t){s.uniform3uiv(this.addr,t)}function cx(s,t){s.uniform4uiv(this.addr,t)}function hx(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=yl(Of):a=Uf;for(let l=0;l!==n;++l)e.setTexture2D(t[l]||a,r[l])}function ux(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Qf,r[a])}function fx(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=yl(kf):a=zf;for(let l=0;l!==n;++l)e.setTextureCube(t[l]||a,r[l])}function dx(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);ni(i,r)||(s.uniform1iv(this.addr,r),si(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function px(s){switch(s){case 5126:return Y0;case 35664:return J0;case 35665:return Z0;case 35666:return j0;case 35674:return $0;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return ix;case 35667:case 35671:return nx;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}},oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let l=n[r];l.setValue(t,e[l.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function yf(s,t){s.seq.push(t),s.map[t.id]=t}function Ax(s,t,e){let i=s.name,n=i.length;for(sh.lastIndex=0;;){let r=sh.exec(i),a=sh.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===n){yf(e,o===void 0?new ah(l,s,t):new oh(l,s,t));break}else{let u=e.map[l];u===void 0&&(u=new lh(l),yf(e,u)),e=u}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);Ax(l,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ef(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var mx=37297,gx=0;function xx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Sf=new ie;function vx(s){he._getMatrix(Sf,he.workingColorSpace,s);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Er:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xx(s.getShaderSource(t),l)}else return r}function _x(s,t){let e=vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Fc]:"Linear",[Lc]:"Reinhard",[Pc]:"Cineon",[Nc]:"ACESFilmic",[Oc]:"AgX",[kc]:"Neutral",[Uc]:"Custom"};function Ex(s,t){let e=yx[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new K;function Sx(){he.getLuminanceCoefficients(gl);let s=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function wx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function Ba(s){return s!==""}function wf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(s){return s.replace(Ix,bx)}function bx(s,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ch(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(Tx,Bx)}function Bx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function bf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Rx={[Ca]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Dx(s){return Rx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Fr]:"ENVMAP_MODE_REFRACTION"};function Lx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function Nx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Px[s.combine]||"ENVMAP_BLENDING_NONE"}function Ux(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Dx(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(e),u=Nx(e),f=Cx(e),d=wx(r),p=n.createProgram(),g,A,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ba).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ba).join(`
`),A.length>0&&(A+=`
`)):(g=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),A=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?le.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=ch(a),a=wf(a,e),a=Mf(a,e),l=ch(l),l=wf(l,e),l=Mf(l,e),a=If(a),l=If(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",e.glslVersion===Yn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let x=m+g+a,y=m+A+l,v=Ef(n,n.VERTEX_SHADER,x),E=Ef(n,n.FRAGMENT_SHADER,y);n.attachShader(p,v),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(T){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(v)||"",R=n.getShaderInfoLog(E)||"",I=D.trim(),U=L.trim(),V=R.trim(),H=!0,O=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,E);else{let Q=Cf(n,v,"vertex"),W=Cf(n,E,"fragment");ee("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+Q+`
`+W)}else I!==""?jt("WebGLProgram: Program Info Log:",I):(U===""||V==="")&&(O=!1);O&&(T.diagnostics={runnable:H,programLog:I,vertexShader:{log:U,prefix:g},fragmentShader:{log:V,prefix:A}})}n.deleteShader(v),n.deleteShader(E),_=new Wr(n,p),C=Mx(n,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=n.getProgramParameter(p,mx)),F},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var Ox=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uh(t),e.set(t,i)),i}},uh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function kx(s){return s===Ni||s===Zs||s===js}function Gx(s,t,e,i,n,r){let a=new Aa,l=new hh,c=new Set,o=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,C,F,T,D,L){let R=T.fog,I=D.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||U,V),O=f[_.type],Q=i.precision;_.precision!==null&&(Q=i.getMaxPrecision(_.precision),Q!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=W!==void 0?W.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let ht,q,rt,ut;if(O){let It=Mn[O];ht=It.vertexShader,q=It.fragmentShader}else{ht=_.vertexShader,q=_.fragmentShader;let It=l.getVertexShaderStage(_),Ie=l.getFragmentShaderStage(_);l.update(_,It,Ie),rt=It.id,ut=Ie.id}let at=s.getRenderTarget(),j=s.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,Mt=!!_.map,Lt=!!_.matcap,Qt=!!H,Pt=Qt&&H.isPMREMTexture===!0,Et=!!_.aoMap,Yt=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,Zt=!!_.normalMap,Se=!!_.displacementMap,ae=!!_.emissiveMap,ce=!!_.metalnessMap,oe=!!_.roughnessMap,ve=_.anisotropy>0,z=_.clearcoat>0,ke=_.diffuseRoughness>0,_e=_.dispersion>0,ye=_.retroreflectivity>0,St=_.iridescence>0,ze=_.sheen>0,qt=_.transmission>0,Xt=ve&&!!_.anisotropyMap,B=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,ft=ke&&!!_.diffuseRoughnessMap,st=St&&!!_.iridescenceMap,At=St&&!!_.iridescenceThicknessMap,xt=ze&&!!_.sheenColorMap,et=ze&&!!_.sheenRoughnessMap,nt=!!_.specularMap,vt=!!_.specularColorMap,N=!!_.specularIntensityMap,it=qt&&!!_.transmissionMap,tt=qt&&!!_.thicknessMap,_t=!!_.gradientMap,gt=!!_.alphaMap,yt=_.alphaTest>0,zt=!!_.alphaHash,se=!!_.extensions,pt=Cn;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pt=s.toneMapping);let Dt=Pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,te={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ht,fragmentShader:q,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:Lt,envMap:Qt,envMapMode:Qt&&H.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Dt.length-1:null,envMapSize:Pt?Dt[0].width:null,aoMap:Et,lightMap:Yt,bumpMap:ne,normalMap:Zt,displacementMap:Se,emissiveMap:ae,normalMapObjectSpace:Zt&&_.normalMapType===Xu,normalMapTangentSpace:Zt&&_.normalMapType===Vc,packedNormalMap:Zt&&_.normalMapType===Vc&&kx(_.normalMap.format),metalnessMap:ce,roughnessMap:oe,anisotropy:ve,anisotropyMap:Xt,clearcoat:z,clearcoatMap:B,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:ke,diffuseRoughnessMap:ft,dispersion:_e,retroreflection:ye,iridescence:St,iridescenceMap:st,iridescenceThicknessMap:At,sheen:ze,sheenColorMap:xt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:vt,specularIntensityMap:N,transmission:qt,transmissionMap:it,thicknessMap:tt,gradientMap:_t,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:gt,alphaTest:yt,alphaHash:zt,combine:_.combine,mapUv:Mt&&d(_.map.channel),aoMapUv:Et&&d(_.aoMap.channel),lightMapUv:Yt&&d(_.lightMap.channel),bumpMapUv:ne&&d(_.bumpMap.channel),normalMapUv:Zt&&d(_.normalMap.channel),displacementMapUv:Se&&d(_.displacementMap.channel),emissiveMapUv:ae&&d(_.emissiveMap.channel),metalnessMapUv:ce&&d(_.metalnessMap.channel),roughnessMapUv:oe&&d(_.roughnessMap.channel),anisotropyMapUv:Xt&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:At&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:vt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:gt&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Zt||ve),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Mt||gt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Zt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:lt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ae,flipSided:_.side===Bi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:se&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&_.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function g(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)C.push(F),C.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(A(C,_),m(C,_),C.push(s.outputColorSpace)),C.push(_.customProgramCacheKey),C.join()}function A(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapPMREM),_.push(C.envMapMaxLod),_.push(C.envMapSize),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.diffuseRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.numSunLights),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numSunLightShadows),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbes),_.push(C.numLightProbeGrids),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function m(_,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let C=f[_.type],F;if(C){let T=Mn[C];F=cf.clone(T.uniforms)}else F=_.uniforms;return F}function y(_,C){let F=h.get(C);return F!==void 0?++F.usedTimes:(F=new Ux(s,C,_,n),o.push(F),h.set(C,F)),F}function v(_){if(--_.usedTimes===0){let C=o.indexOf(_);o[C]=o[o.length-1],o.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:o,dispose:S}}function Qx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function n(a,l,c){s.get(a)[l]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function zx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Tf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,g,A,m){let x=s[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:A,group:m},s[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=g,x.renderOrder=f.renderOrder,x.z=A,x.group=m),t++,x}function c(f,d,p,g,A,m,x){x.reversedDepth===!0&&(A=-A);let y=l(f,d,p,g,A,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):e.push(y)}function o(f,d,p,g,A,m){let x=l(f,d,p,g,A,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||zx),i.length>1&&i.sort(d||Tf),n.length>1&&n.sort(d||Tf)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:o,finish:u,sort:h}}function Hx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Bf,s.set(i,[a])):n>=r.length?(a=new Bf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Vt};break;case"SpotLight":e={position:new K,direction:new K,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new K,halfWidth:new K,halfHeight:new K};break}return s[t.id]=e,e}}}function Wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var qx=0;function Kx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xx(s){let t=new Vx,e=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new K);let n=new K,r=new de,a=new de;function l(o){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,g=0,A=0,m=0,x=0,y=0,v=0,E=0,S=0,_=0,C=0,F=0,T=0;o.sort(Kx);for(let L=0,R=o.length;L<R;L++){let I=o[L],U=I.color,V=I.intensity,H=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ni?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(I.sh.coefficients[Q],V);T++}else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=O;let lt=W.getViewportCount();for(let ht=0;ht<lt;ht++)i.sunShadowMatrix[g+ht]=W.getMatrix(ht),i.sunShadowCascade[g+ht]=W._cascadeData[ht];g+=lt,p++}i.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.directionalShadow[A]=X,i.directionalShadowMap[A]=O,i.directionalShadowMatrix[A]=I.shadow.matrix,E++}i.directional[A]=Q,A++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(U).multiplyScalar(V),Q.distance=H,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,i.spot[x]=Q;let W=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,W.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[x]=W.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(U).multiplyScalar(V),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=Q,y++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=I.shadow.matrix,S++}i.point[m]=Q,m++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(V),Q.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[v]=Q,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==A||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==C||D.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=A,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+C-F,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=T,D.sunLength=d,D.directionalLength=A,D.pointLength=m,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=C,D.numLightProbes=T,i.version=qx++)}function c(o,h){let u=0,f=0,d=0,p=0,g=0,A=0,m=h.matrixWorldInverse;for(let x=0,y=o.length;x<y;x++){let v=o[x];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),f++}else if(v.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let E=i.hemi[A];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),A++}}}return{setup:l,setupView:c,state:i}}function Rf(s){let t=new Xx(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function l(u){i.push(u)}function c(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Yx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),l;return a===void 0?(l=new Rf(s),t.set(n,[l])):r>=a.length?(l=new Rf(s),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`,jx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],$x=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Df=new de,Ta=new K,rh=new K;function tv(s,t,e){let i=new Qn,n=new $t,r=new $t,a=new Ot,l=new Ro,c=new Do,o={},h=e.maxTextureSize,u={[zi]:Bi,[Bi]:zi,[Ae]:Ae},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Jx,fragmentShader:Zx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pe(p,f),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let m=this.type;this.render=function(S,_,C){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||S.length===0)return;this.type===Ru&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let F=s.getRenderTarget(),T=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Hs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=m!==this.type;R&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=S.length;I<U;I++){let V=S[I],H=V.shadow;if(H===void 0){jt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let O=H.getFrameExtents();n.multiply(O),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,H.mapSize.y=r.y));let Q=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Q,H.map===null||R===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Rr){if(V.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ue(n.x,n.y,{format:Ni,type:We,minFilter:we,magFilter:we,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new ji(n.x,n.y,di),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=kn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=He,H.map.depthTexture.magFilter=He}else V.isPointLight?(H.map=new Ra(n.x),H.map.depthTexture=new _a(n.x,Li)):(H.map=new Ue(n.x,n.y),H.map.depthTexture=new ji(n.x,n.y,Li)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=kn,this.type===Ca?(H.map.depthTexture.compareFunction=Q?Wc:Ia,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=He,H.map.depthTexture.magFilter=He);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,C);let X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:C.layers;for(let lt=0;lt<W;lt++){let ht=H.getCamera(lt);if(V.isPointLight){let q=H.camera,rt=H.matrix,ut=V.distance||q.far;ut!==q.far&&(q.far=ut,q.updateProjectionMatrix()),Ta.setFromMatrixPosition(V.matrixWorld),q.position.copy(Ta),rh.copy(q.position),rh.add(jx[lt]),q.up.copy($x[lt]),q.lookAt(rh),q.updateMatrixWorld(),rt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Df.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Df,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(H.map),s.clear());let q=H.getViewport(lt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}i=H.getFrustum(lt),v(_,C,ht,V,X,this.type)}H.isPointLightShadow!==!0&&this.type===Rr&&x(H,C),H.needsUpdate=!1}m=this.type,A.needsUpdate=!1,s.setRenderTarget(F,T,D)};function x(S,_){let C=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ue(n.x,n.y,{format:Ni,type:We}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,C,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,C,d,g,null)}function y(S,_,C,F){let T=null,D=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=C.isPointLight===!0?c:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,R=_.uuid,I=o[L];I===void 0&&(I={},o[L]=I);let U=I[R];U===void 0&&(U=T.clone(),I[R]=U,_.addEventListener("dispose",E)),T=U}if(T.visible=_.visible,T.wireframe=_.wireframe,F===Rr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=s.properties.get(T);L.light=C}return T}function v(S,_,C,F,T,D){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Rr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let I=t.update(S),U=S.material;if(Array.isArray(U)){let V=I.groups;for(let H=0,O=V.length;H<O;H++){let Q=V[H],W=U[Q.materialIndex];if(W&&W.visible){let X=y(S,W,F,D);S.onBeforeShadow(s,S,_,C,I,X,Q),s.renderBufferDirect(C,null,I,X,S,Q),S.onAfterShadow(s,S,_,C,I,X,Q)}}}else if(U.visible){let V=y(S,U,F,D);S.onBeforeShadow(s,S,_,C,I,V,null),s.renderBufferDirect(C,null,I,V,S,null),S.onAfterShadow(s,S,_,C,I,V,null)}}let R=S.children;for(let I=0,U=R.length;I<U;I++)v(R[I],_,C,F,T,D)}function E(S){S.target.removeEventListener("dispose",E);for(let C in o){let F=o[C],T=S.target.uuid;T in F&&(F[T].dispose(),delete F[T])}}}function ev(s,t){function e(){let N=!1,it=new Ot,tt=null,_t=new Ot(0,0,0,0);return{setMask:function(gt){tt!==gt&&!N&&(s.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){N=gt},setClear:function(gt,yt,zt,se,pt){pt===!0&&(gt*=se,yt*=se,zt*=se),it.set(gt,yt,zt,se),_t.equals(it)===!1&&(s.clearColor(gt,yt,zt,se),_t.copy(it))},reset:function(){N=!1,tt=null,_t.set(-1,0,0,0)}}}function i(){let N=!1,it=!1,tt=null,_t=null,gt=null;return{setReversed:function(yt){if(it!==yt){let zt=t.get("EXT_clip_control");yt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),it=yt;let se=gt;gt=null,this.setClear(se)}},getReversed:function(){return it},setTest:function(yt){yt?j(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(yt){tt!==yt&&!N&&(s.depthMask(yt),tt=yt)},setFunc:function(yt){if(it&&(yt=af[yt]),_t!==yt){switch(yt){case go:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case yr:s.depthFunc(s.GREATER);break;case Eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=yt}},setLocked:function(yt){N=yt},setClear:function(yt){gt!==yt&&(gt=yt,it&&(yt=1-yt),s.clearDepth(yt))},reset:function(){N=!1,tt=null,_t=null,gt=null,it=!1}}}function n(){let N=!1,it=null,tt=null,_t=null,gt=null,yt=null,zt=null,se=null,pt=null;return{setTest:function(Dt){N||(Dt?j(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Dt){it!==Dt&&!N&&(s.stencilMask(Dt),it=Dt)},setFunc:function(Dt,te,It){(tt!==Dt||_t!==te||gt!==It)&&(s.stencilFunc(Dt,te,It),tt=Dt,_t=te,gt=It)},setOp:function(Dt,te,It){(yt!==Dt||zt!==te||se!==It)&&(s.stencilOp(Dt,te,It),yt=Dt,zt=te,se=It)},setLocked:function(Dt){N=Dt},setClear:function(Dt){pt!==Dt&&(s.clearStencil(Dt),pt=Dt)},reset:function(){N=!1,it=null,tt=null,_t=null,gt=null,yt=null,zt=null,se=null,pt=null}}}let r=new e,a=new i,l=new n,c={},o=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],g=null,A=!1,m=null,x=null,y=null,v=null,E=null,S=null,_=null,C=new Vt(0,0,0),F=0,T=!1,D=null,L=null,R=null,I=null,U=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,O=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=O>=1):Q.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=O>=2);let W=null,X={},lt=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),q=new Ot().fromArray(lt),rt=new Ot().fromArray(ht);function ut(N,it,tt,_t){let gt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(N,yt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<tt;zt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(it+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return yt}let at={};at[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),j(s.DEPTH_TEST),a.setFunc(_r),ne(!1),Zt(bc),j(s.CULL_FACE),Et(Hs);function j(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function dt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ft(N,it){return f[N]!==it?(s.bindFramebuffer(N,it),f[N]=it,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=it),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Mt(N,it){let tt=p,_t=!1;if(N){tt=d.get(it),tt===void 0&&(tt=[],d.set(it,tt));let gt=N.textures;if(tt.length!==gt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,zt=gt.length;yt<zt;yt++)tt[yt]=s.COLOR_ATTACHMENT0+yt;tt.length=gt.length,_t=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(tt)}function Lt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let Qt={[Hn]:s.FUNC_ADD,[Du]:s.FUNC_SUBTRACT,[Fu]:s.FUNC_REVERSE_SUBTRACT};Qt[Vo]=s.MIN,Qt[Wo]=s.MAX;let Pt={[qo]:s.ZERO,[Sn]:s.ONE,[Lu]:s.SRC_COLOR,[Rc]:s.SRC_ALPHA,[Gu]:s.SRC_ALPHA_SATURATE,[Ou]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[Dr]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[Qu]:s.CONSTANT_COLOR,[zu]:s.ONE_MINUS_CONSTANT_COLOR,[Hu]:s.CONSTANT_ALPHA,[Vu]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(N,it,tt,_t,gt,yt,zt,se,pt,Dt){if(N===Hs){A===!0&&(dt(s.BLEND),A=!1);return}if(A===!1&&(j(s.BLEND),A=!0),N!==Ws){if(N!==m||Dt!==T){if((x!==Hn||E!==Hn)&&(s.blendEquation(s.FUNC_ADD),x=Hn,E=Hn),Dt)switch(N){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vs:s.blendFunc(s.ONE,s.ONE);break;case Tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tc:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}y=null,v=null,S=null,_=null,C.set(0,0,0),F=0,m=N,T=Dt}return}gt=gt||it,yt=yt||tt,zt=zt||_t,(it!==x||gt!==E)&&(s.blendEquationSeparate(Qt[it],Qt[gt]),x=it,E=gt),(tt!==y||_t!==v||yt!==S||zt!==_)&&(s.blendFuncSeparate(Pt[tt],Pt[_t],Pt[yt],Pt[zt]),y=tt,v=_t,S=yt,_=zt),(se.equals(C)===!1||pt!==F)&&(s.blendColor(se.r,se.g,se.b,pt),C.copy(se),F=pt),m=N,T=!1}function Yt(N,it){N.side===Ae?dt(s.CULL_FACE):j(s.CULL_FACE);let tt=N.side===Bi;it&&(tt=!tt),ne(tt),N.blending===gs&&N.transparent===!1?Et(Hs):Et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _t=N.stencilWrite;l.setTest(_t),_t&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function Zt(N){N!==Tu?(j(s.CULL_FACE),N!==L&&(N===bc?s.cullFace(s.BACK):N===Bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),L=N}function Se(N){N!==R&&(H&&s.lineWidth(N),R=N)}function ae(N,it,tt){N?(j(s.POLYGON_OFFSET_FILL),(I!==it||U!==tt)&&(I=it,U=tt,a.getReversed()&&(it=-it,tt=-tt),s.polygonOffset(it,tt))):dt(s.POLYGON_OFFSET_FILL)}function ce(N){N?j(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function oe(N){N===void 0&&(N=s.TEXTURE0+V-1),W!==N&&(s.activeTexture(N),W=N)}function ve(N,it,tt){tt===void 0&&(W===null?tt=s.TEXTURE0+V-1:tt=W);let _t=X[tt];_t===void 0&&(_t={type:void 0,texture:void 0},X[tt]=_t),(_t.type!==N||_t.texture!==it)&&(W!==tt&&(s.activeTexture(tt),W=tt),s.bindTexture(N,it||at[N]),_t.type=N,_t.texture=it)}function z(){let N=X[W];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ke(){try{s.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function _e(){try{s.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ye(){try{s.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function St(){try{s.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function qt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function Xt(){try{s.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function B(){try{s.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function w(){try{s.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Y(){try{s.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function ft(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function st(N,it){u[N]!==it&&(s.pixelStorei(N,it),u[N]=it)}function At(N){q.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function xt(N){rt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function et(N,it){let tt=o.get(it);tt===void 0&&(tt=new WeakMap,o.set(it,tt));let _t=tt.get(N);_t===void 0&&(_t=s.getUniformBlockIndex(it,N.name),s.uniformBlockBinding(it,_t,_t),tt.set(N,_t))}function nt(N,it,tt){let gt=o.get(it).get(N);c[gt]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,tt),c[gt]=tt)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,X={},f={},c={},d=new WeakMap,p=[],g=null,A=!1,m=null,x=null,y=null,v=null,E=null,S=null,_=null,C=new Vt(0,0,0),F=0,T=!1,D=null,L=null,R=null,I=null,U=null,q.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:j,disable:dt,bindFramebuffer:Ft,drawBuffers:Mt,useProgram:Lt,setBlending:Et,setMaterial:Yt,setFlipSided:ne,setCullFace:Zt,setLineWidth:Se,setPolygonOffset:ae,setScissorTest:ce,activeTexture:oe,bindTexture:ve,unbindTexture:z,compressedTexImage2D:ke,compressedTexImage3D:_e,texImage2D:w,texImage3D:Y,pixelStorei:st,getParameter:ft,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Xt,texStorage3D:B,texSubImage2D:ye,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:qt,scissor:At,viewport:xt,reset:vt}}function iv(s,t,e,i,n,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new $t,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(B=>p.delete(B)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,w){return A?new OffscreenCanvas(B,w):pa("canvas")}function x(B,w,Y){let ft=1,st=Xt(B);if((st.width>Y||st.height>Y)&&(ft=Y/Math.max(st.width,st.height)),ft<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let At=Math.floor(ft*st.width),xt=Math.floor(ft*st.height);f===void 0&&(f=m(At,xt));let et=w?m(At,xt):f;return et.width=At,et.height=xt,et.getContext("2d").drawImage(B,0,0,At,xt),jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+At+"x"+xt+")."),et}else return"data"in B&&jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),B;return B}function y(B){return B.generateMipmaps}function v(B){s.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(B,w,Y,ft,st,At=!1){if(B!==null){if(s[B]!==void 0)return s[B];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let xt;ft&&(xt=t.get("EXT_texture_norm16"),xt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===s.RED&&(Y===s.FLOAT&&(et=s.R32F),Y===s.HALF_FLOAT&&(et=s.R16F),Y===s.UNSIGNED_BYTE&&(et=s.R8),Y===s.UNSIGNED_SHORT&&xt&&(et=xt.R16_EXT),Y===s.SHORT&&xt&&(et=xt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.R8UI),Y===s.UNSIGNED_SHORT&&(et=s.R16UI),Y===s.UNSIGNED_INT&&(et=s.R32UI),Y===s.BYTE&&(et=s.R8I),Y===s.SHORT&&(et=s.R16I),Y===s.INT&&(et=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(et=s.RG32F),Y===s.HALF_FLOAT&&(et=s.RG16F),Y===s.UNSIGNED_BYTE&&(et=s.RG8),Y===s.UNSIGNED_SHORT&&xt&&(et=xt.RG16_EXT),Y===s.SHORT&&xt&&(et=xt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RG8UI),Y===s.UNSIGNED_SHORT&&(et=s.RG16UI),Y===s.UNSIGNED_INT&&(et=s.RG32UI),Y===s.BYTE&&(et=s.RG8I),Y===s.SHORT&&(et=s.RG16I),Y===s.INT&&(et=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGB16UI),Y===s.UNSIGNED_INT&&(et=s.RGB32UI),Y===s.BYTE&&(et=s.RGB8I),Y===s.SHORT&&(et=s.RGB16I),Y===s.INT&&(et=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),Y===s.UNSIGNED_INT&&(et=s.RGBA32UI),Y===s.BYTE&&(et=s.RGBA8I),Y===s.SHORT&&(et=s.RGBA16I),Y===s.INT&&(et=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&xt&&(et=xt.RGB16_EXT),Y===s.SHORT&&xt&&(et=xt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),w===s.RGBA){let nt=At?Er:he.getTransfer(st);Y===s.FLOAT&&(et=s.RGBA32F),Y===s.HALF_FLOAT&&(et=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(et=nt===Te?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&xt&&(et=xt.RGBA16_EXT),Y===s.SHORT&&xt&&(et=xt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(B,w){let Y;return B?w===null||w===Li||w===qs?Y=s.DEPTH24_STENCIL8:w===di?Y=s.DEPTH32F_STENCIL8:w===Vn&&(Y=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===qs?Y=s.DEPTH_COMPONENT24:w===di?Y=s.DEPTH_COMPONENT32F:w===Vn&&(Y=s.DEPTH_COMPONENT16),Y}function C(B,w){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==He&&B.minFilter!==we?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function F(B){let w=new WeakRef(B);i.get(B).__ref=w,p.add(w),g.register(B,w,w)}function T(B){let w=i.get(B).__ref;w!==void 0&&(p.delete(w),g.unregister(w))}function D(B){R(B.target)}function L(B){I(B.target)}function R(B){B.removeEventListener("dispose",D),T(B),V(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function I(B){B.removeEventListener("dispose",L),T(B),O(B)}function U(){for(let B of p){let w=B.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):R(w))}p.clear(),u.clear()}function V(B){let w=i.get(B);if(w.__webglInit===void 0)return;let Y=B.source,ft=d.get(Y);if(ft){let st=ft[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(B),Object.keys(ft).length===0&&d.delete(Y)}i.remove(B)}function H(B){let w=i.get(B);s.deleteTexture(w.__webglTexture);let Y=B.source,ft=d.get(Y);delete ft[w.__cacheKey],a.memory.textures--}function O(B){let w=i.get(B);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=B.depthTexture;if(Y&&Y.renderTarget===B&&R(Y),B.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let At=0;At<w.__webglFramebuffer[st].length;At++)s.deleteFramebuffer(w.__webglFramebuffer[st][At]);else s.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)s.deleteFramebuffer(w.__webglFramebuffer[st]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ft=B.textures;for(let st=0,At=ft.length;st<At;st++){let xt=i.get(ft[st]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ft[st])}i.remove(B)}let Q=0;function W(){Q=0}function X(){return Q}function lt(B){Q=B}function ht(){let B=Q;return B>=n.maxTextures&&jt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+n.maxTextures),Q+=1,B}function q(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.mipmapsAutoUpdate),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function rt(B,w){let Y=i.get(B);if(B.isVideoTexture&&ze(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let ft=B.image;if(ft===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(Y,B,w);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function ut(B,w){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){Yt(Y,B,w);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function at(B,w){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){Yt(Y,B,w);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function j(B,w){let Y=i.get(B);if(B.version>0&&Y.__version!==B.version){ne(Y,B,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}let dt={[Yi]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[So]:s.MIRRORED_REPEAT},Ft={[He]:s.NEAREST,[Yo]:s.NEAREST_MIPMAP_NEAREST,[wa]:s.NEAREST_MIPMAP_LINEAR,[we]:s.LINEAR,[Jo]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},Mt={[Ju]:s.NEVER,[qc]:s.ALWAYS,[Zu]:s.LESS,[Ia]:s.LEQUAL,[ju]:s.EQUAL,[Wc]:s.GEQUAL,[$u]:s.GREATER,[tf]:s.NOTEQUAL};function Lt(B,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===we||w.magFilter===Jo||w.magFilter===wa||w.magFilter===hi||w.minFilter===we||w.minFilter===Jo||w.minFilter===wa||w.minFilter===hi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,dt[w.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,dt[w.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,dt[w.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,Ft[w.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,Ft[w.minFilter]),w.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==wa&&w.minFilter!==hi||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(B,w){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",D),F(w));let ft=w.source,st=d.get(ft);st===void 0&&(st={},d.set(ft,st));let At=q(w);if(At!==B.__cacheKey){st[At]===void 0&&(st[At]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[At].usedTimes++;let xt=st[B.__cacheKey];xt!==void 0&&(st[B.__cacheKey].usedTimes--,xt.usedTimes===0&&H(w)),B.__cacheKey=At,B.__webglTexture=st[At].texture}return Y}function Pt(B,w,Y){return Math.floor(Math.floor(B/Y)/w)}function Et(B,w,Y,ft){let At=B.updateRanges;if(At.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,ft,w.data);else{At.sort((N,it)=>N.start-it.start);let xt=0;for(let N=1;N<At.length;N++){let it=At[xt],tt=At[N],_t=it.start+it.count,gt=Pt(tt.start,w.width,4),yt=Pt(it.start,w.width,4);tt.start<=_t+1&&gt===yt&&Pt(tt.start+tt.count-1,w.width,4)===gt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++xt,At[xt]=tt)}At.length=xt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let N=0,it=At.length;N<it;N++){let tt=At[N],_t=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),yt=_t%w.width,zt=Math.floor(_t/w.width),se=gt,pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,yt,zt,se,pt,Y,ft,w.data)}B.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function Yt(B,w,Y){let ft=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=s.TEXTURE_3D);let st=Qt(B,w),At=w.source;e.bindTexture(ft,B.__webglTexture,s.TEXTURE0+Y);let xt=i.get(At);if(At.version!==xt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pt=he.getPrimaries(he.workingColorSpace),Dt=w.colorSpace===$i?null:he.getPrimaries(w.colorSpace),te=w.colorSpace===$i||pt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=x(w.image,!1,n.maxTextureSize);nt=qt(w,nt);let vt=r.convert(w.format,w.colorSpace),N=r.convert(w.type),it=S(w.internalFormat,vt,N,w.normalized,w.colorSpace,w.isVideoTexture);Lt(ft,w);let tt,_t=w.mipmaps,gt=w.isVideoTexture!==!0,yt=xt.__version===void 0||st===!0,zt=At.dataReady,se=C(w,nt);if(w.isDepthTexture)it=_(w.format===Wn,w.type),yt&&(gt?e.texStorage2D(s.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,N,null));else if(w.isDataTexture)if(_t.length>0){gt&&yt&&e.texStorage2D(s.TEXTURE_2D,se,it,_t[0].width,_t[0].height);for(let pt=0,Dt=_t.length;pt<Dt;pt++)tt=_t[pt],gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,vt,N,tt.data):e.texImage2D(s.TEXTURE_2D,pt,it,tt.width,tt.height,0,vt,N,tt.data);w.generateMipmaps=!1}else gt?(yt&&e.texStorage2D(s.TEXTURE_2D,se,it,nt.width,nt.height),zt&&Et(w,nt,vt,N)):e.texImage2D(s.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,N,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,se,it,_t[0].width,_t[0].height,nt.depth);for(let pt=0,Dt=_t.length;pt<Dt;pt++)if(tt=_t[pt],w.format!==Re)if(vt!==null)if(gt){if(zt)if(w.layerUpdates.size>0){let te=jc(tt.width,tt.height,w.format,w.type);for(let It of w.layerUpdates){let Ie=tt.data.subarray(It*te/tt.data.BYTES_PER_ELEMENT,(It+1)*te/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,It,tt.width,tt.height,1,vt,Ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,nt.depth,vt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,it,tt.width,tt.height,nt.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,nt.depth,vt,N,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,it,tt.width,tt.height,nt.depth,0,vt,N,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&yt&&e.texStorage2D(s.TEXTURE_2D,se,it,_t[0].width,_t[0].height);for(let pt=0,Dt=_t.length;pt<Dt;pt++)tt=_t[pt],w.format!==Re?vt!==null?gt?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,it,tt.width,tt.height,0,tt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,tt.width,tt.height,vt,N,tt.data):e.texImage2D(s.TEXTURE_2D,pt,it,tt.width,tt.height,0,vt,N,tt.data)}else if(w.isDataArrayTexture)if(gt){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,se,it,nt.width,nt.height,nt.depth),zt)if(w.layerUpdates.size>0){let pt=jc(nt.width,nt.height,w.format,w.type);for(let Dt of w.layerUpdates){let te=nt.data.subarray(Dt*pt/nt.data.BYTES_PER_ELEMENT,(Dt+1)*pt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,nt.width,nt.height,1,vt,N,te)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,N,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,vt,N,nt.data);else if(w.isData3DTexture)gt?(yt&&e.texStorage3D(s.TEXTURE_3D,se,it,nt.width,nt.height,nt.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,N,nt.data)):e.texImage3D(s.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,vt,N,nt.data);else if(w.isFramebufferTexture){if(yt)if(gt)e.texStorage2D(s.TEXTURE_2D,se,it,nt.width,nt.height);else{let pt=nt.width,Dt=nt.height;for(let te=0;te<se;te++)e.texImage2D(s.TEXTURE_2D,te,it,pt,Dt,0,vt,N,null),pt>>=1,Dt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let pt=s.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),nt.parentNode!==pt){pt.appendChild(nt),u.add(w),pt.onpaint=Dt=>{let te=Dt.changedElements;for(let It of u)te.includes(It.image)&&(It.needsUpdate=!0)},pt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,nt);else{let te=s.RGBA,It=s.RGBA,Ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,te,It,Ie,nt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(gt&&yt){let pt=Xt(_t[0]);e.texStorage2D(s.TEXTURE_2D,se,it,pt.width,pt.height)}for(let pt=0,Dt=_t.length;pt<Dt;pt++)tt=_t[pt],gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,vt,N,tt):e.texImage2D(s.TEXTURE_2D,pt,it,vt,N,tt);w.generateMipmaps=!1}else if(gt){if(yt){let pt=Xt(nt);e.texStorage2D(s.TEXTURE_2D,se,it,pt.width,pt.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,N,nt)}else e.texImage2D(s.TEXTURE_2D,0,it,vt,N,nt);y(w)&&w.mipmapsAutoUpdate===!0&&v(ft),xt.__version=At.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ne(B,w,Y){if(w.image.length!==6)return;let ft=Qt(B,w),st=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+Y);let At=i.get(st);if(st.version!==At.__version||ft===!0){e.activeTexture(s.TEXTURE0+Y);let xt=he.getPrimaries(he.workingColorSpace),et=w.colorSpace===$i?null:he.getPrimaries(w.colorSpace),nt=w.colorSpace===$i||xt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,it=[];for(let It=0;It<6;It++)!vt&&!N?it[It]=x(w.image[It],!0,n.maxCubemapSize):it[It]=N?w.image[It].image:w.image[It],it[It]=qt(w,it[It]);let tt=it[0],_t=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),yt=S(w.internalFormat,_t,gt,w.normalized,w.colorSpace),zt=w.isVideoTexture!==!0,se=At.__version===void 0||ft===!0,pt=st.dataReady,Dt=C(w,tt);Lt(s.TEXTURE_CUBE_MAP,w);let te;if(w.isDepthTexture){if(yt=_(w.format===Wn,w.type),se)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let It=0;It<6;It++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,tt.width,tt.height,0,_t,gt,null)}else if(vt){zt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,yt,tt.width,tt.height);for(let It=0;It<6;It++){te=it[It].mipmaps;for(let Ie=0;Ie<te.length;Ie++){let qe=te[Ie];w.format!==Re?_t!==null?zt?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie,0,0,qe.width,qe.height,_t,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie,yt,qe.width,qe.height,0,qe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie,0,0,qe.width,qe.height,_t,gt,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie,yt,qe.width,qe.height,0,_t,gt,qe.data)}}}else{if(te=w.mipmaps,zt&&se){te.length>0&&Dt++;let It=Xt(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,yt,It.width,It.height)}for(let It=0;It<6;It++)if(N){zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,it[It].width,it[It].height,_t,gt,it[It].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,it[It].width,it[It].height,0,_t,gt,it[It].data);for(let Ie=0;Ie<te.length;Ie++){let qi=te[Ie].image[It].image;zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie+1,0,0,qi.width,qi.height,_t,gt,qi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie+1,yt,qi.width,qi.height,0,_t,gt,qi.data)}}else{zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,_t,gt,it[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,_t,gt,it[It]);for(let Ie=0;Ie<te.length;Ie++){let qe=te[Ie];zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie+1,0,0,_t,gt,qe.image[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ie+1,yt,_t,gt,qe.image[It])}}}y(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),At.__version=st.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function Zt(B,w,Y,ft,st,At){let xt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=S(Y.internalFormat,xt,et,Y.normalized,Y.colorSpace),vt=i.get(w),N=i.get(Y);if(N.__renderTarget=w,!vt.__hasExternalTextures){let it=Math.max(1,w.width>>At),tt=Math.max(1,w.height>>At);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,At,nt,it,tt,w.depth,0,xt,et,null):e.texImage2D(st,At,nt,it,tt,0,xt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,B),St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,st,N.__webglTexture,0,ye(w)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,st,N.__webglTexture,At),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(B,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,B),w.depthBuffer){let ft=w.depthTexture,st=ft&&ft.isDepthTexture?ft.type:null,At=_(w.stencilBuffer,st),xt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),At,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),At,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,At,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,B)}else{let ft=w.textures;for(let st=0;st<ft.length;st++){let At=ft[st],xt=r.convert(At.format,At.colorSpace),et=r.convert(At.type),nt=S(At.internalFormat,xt,et,At.normalized,At.colorSpace);St(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),nt,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),nt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,nt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ae(B,w,Y){let ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(w.depthTexture);st.__renderTarget=w;let At=ft?w.depthTexture.image[0]:w.depthTexture.image;(!st.__webglTexture||At.width!==w.width||At.height!==w.height)&&(At.width=w.width,At.height=w.height,w.depthTexture.needsUpdate=!0),ft?j(w.depthTexture,0):rt(w.depthTexture,0);let xt=st.__webglTexture,et=ye(w),nt=ft?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,vt=w.depthTexture.format===Wn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===kn)St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,nt,xt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,vt,nt,xt,0);else if(w.depthTexture.format===Wn)St(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,nt,xt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,vt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(B){let w=i.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let ft=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",st)};ft.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=ft}if(B.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ft=0;ft<6;ft++)ae(w.__webglFramebuffer[ft],B,ft);else B.texture.mipmaps.length>0?ae(w.__webglFramebuffer[0],B,0):ae(w.__webglFramebuffer,B,0);else if(Y){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=s.createRenderbuffer(),Se(w.__webglDepthbuffer[ft],B,!1);else{let st=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,At)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Se(w.__webglDepthbuffer,B,!1);else{let st=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,At)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(B,w,Y){let ft=i.get(B);w!==void 0&&Zt(ft.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ce(B)}function ve(B){let w=B.texture,Y=i.get(B),ft=i.get(w);B.addEventListener("dispose",L),F(B);let st=B.textures,At=B.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=w.version,a.memory.textures++),At){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=s.createFramebuffer()}else Y.__webglFramebuffer[et]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)Y.__webglFramebuffer[et]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(xt)for(let et=0,nt=st.length;et<nt;et++){let vt=i.get(st[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&St(B)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];Y.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let vt=r.convert(nt.format,nt.colorSpace),N=r.convert(nt.type),it=S(nt.internalFormat,vt,N,nt.normalized,nt.colorSpace,B.isXRRenderTarget===!0),tt=ye(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,it,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(At){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Zt(Y.__webglFramebuffer[et][nt],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Zt(Y.__webglFramebuffer[et],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);y(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let et=0,nt=st.length;et<nt;et++){let vt=st[et],N=i.get(vt),it=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(it=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,N.__webglTexture),Lt(it,vt),Zt(Y.__webglFramebuffer,B,vt,s.COLOR_ATTACHMENT0+et,it,0),y(vt)&&v(it)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(et=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ft.__webglTexture),Lt(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Zt(Y.__webglFramebuffer[nt],B,w,s.COLOR_ATTACHMENT0,et,nt);else Zt(Y.__webglFramebuffer,B,w,s.COLOR_ATTACHMENT0,et,0);y(w)?v(et):w.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&ce(B)}function z(B){let w=B.textures;for(let Y=0,ft=w.length;Y<ft;Y++){let st=w[Y];if(y(st)&&st.mipmapsAutoUpdate===!0){let At=E(B),xt=i.get(st).__webglTexture;e.bindTexture(At,xt),v(At),e.unbindTexture()}}}let ke=[];function _e(B){if(B.samples>0){if(St(B)===!1){let w=B.textures,Y=B.width,ft=B.height,st=s.COLOR_BUFFER_BIT,At=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(B),et=w.length>1;if(et)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let N=i.get(w[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,Y,ft,0,0,Y,ft,st,s.NEAREST),c===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+vt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&ke.push(At),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[vt]);let N=i.get(w[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let w=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ye(B){return Math.min(n.maxSamples,B.samples)}function St(B){let w=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(B){let w=a.render.frame;h.get(B)!==w&&(h.set(B,w),B.update())}function qt(B,w){let Y=B.colorSpace,ft=B.format,st=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==Gn&&Y!==$i&&(he.getTransfer(Y)===Te?(ft!==Re||st!==Wt)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),w}function Xt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(o.width=B.naturalWidth||B.width,o.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(o.width=B.displayWidth,o.height=B.displayHeight):(o.width=B.width,o.height=B.height),o}this.allocateTextureUnit=ht,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=lt,this.setTexture2D=rt,this.setTexture2DArray=ut,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=oe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=St,this.dispose=U}function nv(s,t){function e(i,n=$i){let r,a=he.getTransfer(n);if(i===Wt)return s.UNSIGNED_BYTE;if(i===Zo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Lr)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Pr)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return s.BYTE;if(i===zc)return s.SHORT;if(i===Vn)return s.UNSIGNED_SHORT;if(i===vs)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===We)return s.HALF_FLOAT;if(i===Hc)return s.ALPHA;if(i===Ks)return s.RGB;if(i===Re)return s.RGBA;if(i===kn)return s.DEPTH_COMPONENT;if(i===Wn)return s.DEPTH_STENCIL;if(i===Pi)return s.RED;if(i===$o)return s.RED_INTEGER;if(i===Ni)return s.RG;if(i===tl)return s.RG_INTEGER;if(i===el)return s.RGBA_INTEGER;if(i===_s||i===qn||i===Ma||i===Kn)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nr||i===il||i===ys||i===Xs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ys)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ur||i===Ys||i===Js||i===Or||i===kr||i===Zs||i===Gr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ur||i===Ys)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Js)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Or)return r.COMPRESSED_R11_EAC;if(i===kr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zs)return r.COMPRESSED_RG11_EAC;if(i===Gr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xn||i===nl||i===sl||i===rl||i===Es||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xn)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Es)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ss||i===Al||i===Qr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ss)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zr||i===Hr||i===js||i===Vr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ea(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends gn{constructor(t,e){super();let i=this,n=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",A=new fh,m={},x=e.getContextAttributes(),y=null,v=null,E=[],S=[],_=new $t,C=null,F=null,T=new bi;T.viewport=new Ot;let D=new bi;D.viewport=new Ot;let L=[T,D],R=new zo,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=E[q];return rt===void 0&&(rt=new Mr,E[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=E[q];return rt===void 0&&(rt=new Mr,E[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=E[q];return rt===void 0&&(rt=new Mr,E[q]=rt),rt.getHandSpace()};function V(q){let rt=S.indexOf(q.inputSource);if(rt===-1)return;let ut=E[rt];ut!==void 0&&(ut.update(q.inputSource,q.frame,o||a),ut.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",O);for(let q=0;q<E.length;q++){let rt=S[q];rt!==null&&(S[q]=null,E[q].disconnect(rt))}I=null,U=null,A.reset();for(let q in m)delete m[q];if(t.setRenderTarget(y),d=null,f=null,u=null,n=null,v=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(_.width,_.height,!1),F!==null){let q=F.camera;q.fov=F.fov,q.zoom=F.zoom,q.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(q){o=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",H),n.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,at=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=x.stencil?Wn:kn,at=x.stencil?qs:Li);let dt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ue(f.textureWidth,f.textureHeight,{format:Re,type:Wt,depthTexture:new ji(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,ut),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ue(d.framebufferWidth,d.framebufferHeight,{format:Re,type:Wt,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await n.requestReferenceSpace(l),ht.setContext(n),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function O(q){for(let rt=0;rt<q.removed.length;rt++){let ut=q.removed[rt],at=S.indexOf(ut);at>=0&&(S[at]=null,E[at].disconnect(ut))}for(let rt=0;rt<q.added.length;rt++){let ut=q.added[rt],at=S.indexOf(ut);if(at===-1){for(let dt=0;dt<E.length;dt++)if(dt>=S.length){S.push(ut),at=dt;break}else if(S[dt]===null){S[dt]=ut,at=dt;break}if(at===-1)break}let j=E[at];j&&j.connect(ut)}}function Q(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let rt=q.near,ut=q.far;A.texture!==null&&(A.depthNear>0&&(rt=A.depthNear),A.depthFar>0&&(ut=A.depthFar)),R.near=D.near=T.near=rt,R.far=D.far=T.far=ut,(I!==R.near||U!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,U=R.far),R.layers.mask=q.layers.mask|6,T.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;let at=q.parent,j=R.cameras;Q(R,at);for(let dt=0;dt<j.length;dt++)Q(j[dt],at);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),F===null&&q.isPerspectiveCamera&&(F={camera:q,fov:q.fov,zoom:q.zoom}),W(q,R,at)};function W(q,rt,ut){ut===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(ut.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let X=null;function lt(q,rt){if(h=rt.getViewerPose(o||a),p=rt,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;ut.length!==R.cameras.length&&(R.cameras.length=0,at=!0);for(let Mt=0;Mt<ut.length;Mt++){let Lt=ut[Mt],Qt=null;if(d!==null)Qt=d.getViewport(Lt);else{let Et=u.getViewSubImage(f,Lt);Qt=Et.viewport,Mt===0&&(t.setRenderTargetTextures(v,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(v))}let Pt=L[Mt];Pt===void 0&&(Pt=new bi,Pt.layers.enable(Mt),Pt.viewport=new Ot,L[Mt]=Pt),Pt.matrix.fromArray(Lt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Lt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Mt===0&&(R.matrix.copy(Pt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),at===!0&&R.cameras.push(Pt)}let j=n.enabledFeatures;if(j&&j.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Mt=u.getDepthInformation(ut[0]);Mt&&Mt.isValid&&Mt.texture&&A.init(Mt,n.renderState)}if(j&&j.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let Mt=0;Mt<ut.length;Mt++){let Lt=ut[Mt].camera;if(Lt){let Qt=m[Lt];Qt||(Qt=new ya,m[Lt]=Qt);let Pt=u.getCameraImage(Lt);Qt.sourceTexture=Pt}}}}for(let ut=0;ut<E.length;ut++){let at=S[ut],j=E[ut];at!==null&&j!==void 0&&j.update(at,rt,o||a)}X&&X(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let ht=new Ff;ht.setAnimationLoop(lt),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},av=new de,Hf=new ie;Hf.set(-1,0,0,0,1,0,0,0,1);function ov(s,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function i(A,m){m.color.getRGB(A.fogColor.value,Yc(s)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function n(A,m,x,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(A,m):m.isMeshLambertMaterial?(r(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(A,m),u(A,m)):m.isMeshPhongMaterial?(r(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(A,m),f(A,m),m.isMeshPhysicalMaterial&&d(A,m,v)):m.isMeshMatcapMaterial?(r(A,m),p(A,m)):m.isMeshDepthMaterial?r(A,m):m.isMeshDistanceMaterial?(r(A,m),g(A,m)):m.isMeshNormalMaterial?r(A,m):m.isLineBasicMaterial?(a(A,m),m.isLineDashedMaterial&&l(A,m)):m.isPointsMaterial?c(A,m,x,y):m.isSpriteMaterial?o(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===Bi&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===Bi&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,v=x.envMapRotation;y&&(A.envMap.value=y,A.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Hf),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function a(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function l(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function c(A,m,x,y){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*x,A.scale.value=y*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function u(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function f(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,x){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bi&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=x.texture,A.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let x=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(x.matrixWorld),A.nearDistance.value=x.shadow.camera.near,A.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function lv(s,t,e,i){let n={},r={};function a(x,y){let v=y.program;i.uniformBlockBinding(x,v,n[x.id])}function l(x,y){let v=n[x.id];v===void 0&&(p(x),v=c(x),n[x.id]=v,x.addEventListener("dispose",A));let E=y.program;i.updateUBOMapping(x,E);let S=t.render.frame;r[x.id]!==S&&(o(x),r[x.id]=S)}function c(x){let y=s.createBuffer(),v=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function o(x){let y=n[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,_=v.length;S<_;S++){let C=v[S];if(Array.isArray(C))for(let F=0,T=C.length;F<T;F++)h(C[F],S,F,E);else h(C,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,v,E){if(f(x,y,v,E)===!0){let S=x.__offset,_=x.value;if(Array.isArray(_)){let C=0;for(let F=0;F<_.length;F++){let T=_[F],D=g(T,!0);u(T,x.__data,C),C+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function u(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function f(x,y,v,E){let S=x.value,_=y+"_"+v;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let C=E[_],F=!1;for(let T=0;T<S.length;T++)d(S[T],C,T)===!0&&(F=!0);return F}return d(S,E,_)}function d(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let E=y[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let y=x.uniforms,v=0,E=16;for(let _=0,C=y.length;_<C;_++){let F=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,D=F.length;T<D;T++){let L=F[T],R=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(y[_])||Array.isArray(L.value),U=v;for(let H=0,O=R.length;H<O;H++){let Q=R[H],W=g(Q,I),X=v%E,lt=X%W.boundary,ht=X+lt;v+=lt,ht!==0&&E-ht<W.storage&&(v+=E-ht),H===0&&(U=v),v+=W.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((v-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let S=v%E;return S>0&&(v+=E-S),x.__size=v,x.__cache={},this}function g(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function A(x){let y=x.target;y.removeEventListener("dispose",A),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:l,dispose:m}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function uv(){return wn===null&&(wn=new _n(hv,16,16,Ni,We),wn.name="DFG_LUT",wn.minFilter=we,wn.magFilter=we,wn.wrapS=Ti,wn.wrapT=Ti,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var vl=class{constructor(t={}){let{canvas:e=nf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Wt}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=d,A=new Set([el,tl,$o]),m=new Set([Wt,Li,Vn,qs,Zo,jo]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,S=null,_=[],C=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,L=null,R=null,I=null,U=null;this._outputColorSpace=Xe;let V=0,H=0,O=null,Q=-1,W=null,X=new Ot,lt=new Ot,ht=null,q=new Vt(0),rt=0,ut=e.width,at=e.height,j=1,dt=null,Ft=null,Mt=new Ot(0,0,ut,at),Lt=new Ot(0,0,ut,at),Qt=!1,Pt=new Qn,Et=new Bo,Yt=!1,ne=!1,Zt=new de,Se=new K,ae=new Ot,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ve(){return O===null?j:1}let z=i;function ke(M,k){return e.getContext(M,k)}let _e,ye,St,ze,qt,Xt,B,w,Y,ft,st,At,xt,et,nt,vt,N,it,tt,_t,gt,yt,zt;try{let M={alpha:!0,depth:n,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){let k="webgl2";if(z=ke(k,M),z===null)throw ke(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(M){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ee("WebGLRenderer: "+M.message),M}function se(){_e=new y0(z),_e.init(),gt=new nv(z,_e),ye=new h0(z,_e,t,gt),St=new ev(z,_e),ye.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),R=z.createFramebuffer(),I=z.createFramebuffer(),U=z.createFramebuffer(),ze=new C0(z),qt=new Qx,Xt=new iv(z,_e,St,qt,ye,gt,ze),B=new _0(T),w=new MA(z),yt=new l0(z,w),Y=new E0(z,w,ze,yt),ft=new M0(z,Y,w,yt,ze),it=new w0(z,ye,Xt),nt=new u0(qt),st=new Gx(T,B,_e,ye,yt,nt),At=new ov(T,qt),xt=new Hx,et=new Yx(_e),N=new o0(T,B,St,ft,p,c),vt=new tv(T,ft,ye),zt=new lv(z,ze,ye,St),tt=new c0(z,_e,ze),_t=new S0(z,_e,ze),ze.programs=st.programs,T.capabilities=ye,T.extensions=_e,T.properties=qt,T.renderLists=xt,T.shadowMap=vt,T.state=St,T.info=ze}g!==Wt&&(F=new b0(g,e.width,e.height,l,n,r));let pt=new dh(T,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=_e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize(ut,at,!1))},this.getSize=function(M){return M.set(ut,at)},this.setSize=function(M,k,$=!0){if(pt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=M,at=k,e.width=Math.floor(M*j),e.height=Math.floor(k*j),$===!0&&(e.style.width=M+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(ut*j,at*j).floor()},this.setDrawingBufferSize=function(M,k,$){ut=M,at=k,j=$,e.width=Math.floor(M*$),e.height=Math.floor(k*$),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(g===Wt){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(X)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,k,$,J){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,k,$,J),St.viewport(X.copy(Mt).multiplyScalar(ve()).round())},this.getScissor=function(M){return M.copy(Lt)},this.setScissor=function(M,k,$,J){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,k,$,J),St.scissor(lt.copy(Lt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(M){St.setScissorTest(Qt=M)},this.setOpaqueSort=function(M){dt=M},this.setTransparentSort=function(M){Ft=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,$=!0){let J=0;if(M){let Z=!1;if(O!==null){let wt=O.texture.format;Z=A.has(wt)}if(Z){let wt=O.texture.type,Ut=m.has(wt),Ct=N.getClearColor(),Rt=N.getClearAlpha(),Ht=Ct.r,re=Ct.g,me=Ct.b;Ut?(x[0]=Ht,x[1]=re,x[2]=me,x[3]=Rt,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=Ht,y[1]=re,y[2]=me,y[3]=Rt,z.clearBufferiv(z.COLOR,0,y))}else J|=z.COLOR_BUFFER_BIT}k&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",It,!1),N.dispose(),xt.dispose(),et.dispose(),Xt.dispose(),qt.dispose(),B.dispose(),ft.dispose(),Y.dispose(),yt.dispose(),zt.dispose(),st.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Zh),pt.removeEventListener("sessionend",jh),Rs.stop()};function Dt(M){M.preventDefault(),Kc("WebGLRenderer: Context Lost."),D=!0}function te(){Kc("WebGLRenderer: Context Restored."),D=!1;let M=ze.autoReset,k=vt.enabled,$=vt.autoUpdate,J=vt.needsUpdate,Z=vt.type;se(),ze.autoReset=M,vt.enabled=k,vt.autoUpdate=$,vt.needsUpdate=J,vt.type=Z}function It(M){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ie(M){let k=M.target;k.removeEventListener("dispose",Ie),qe(k)}function qe(M){qi(M),qt.remove(M)}function qi(M){let k=qt.get(M).programs;k!==void 0&&(k.forEach(function($){st.releaseProgram($)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,$,J,Z,wt){k===null&&(k=ce);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=Np(M,k,$,J,Z);St.setMaterial(J,Ut);let Rt=$.index,Ht=1;if(J.wireframe===!0){if(Rt=Y.getWireframeAttribute($),Rt===void 0)return;Ht=2}let re=$.drawRange,me=$.attributes.position,kt=re.start*Ht,ge=(re.start+re.count)*Ht;wt!==null&&(kt=Math.max(kt,wt.start*Ht),ge=Math.min(ge,(wt.start+wt.count)*Ht)),Rt!==null?(kt=Math.max(kt,0),ge=Math.min(ge,Rt.count)):me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,me.count));let Je=ge-kt;if(Je<0||Je===1/0)return;yt.setup(Z,J,Ct,$,Rt);let Ge,Ne=tt;if(Rt!==null&&(Ge=w.get(Rt),Ne=_t,Ne.setIndex(Ge)),Z.isMesh)J.wireframe===!0?(St.setLineWidth(J.wireframeLinewidth*ve()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(Z.isLine){let pi=J.linewidth;pi===void 0&&(pi=1),St.setLineWidth(pi*ve()),Z.isLineSegments?Ne.setMode(z.LINES):Z.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else Z.isPoints?Ne.setMode(z.POINTS):Z.isSprite&&Ne.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let pi=Z._multiDrawStarts,Gt=Z._multiDrawCounts,Ii=Z._multiDrawCount,be=Rt?w.get(Rt).bytesPerElement:1,Ds=qt.get(J).currentProgram.getUniforms();for(let Ai=0;Ai<Ii;Ai++)Ds.setValue(z,"_gl_DrawID",Ai),Ne.render(pi[Ai]/be,Gt[Ai])}else if(Z.isInstancedMesh)Ne.renderInstances(kt,Je,Z.count);else if($.isInstancedBufferGeometry){let pi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Gt=Math.min($.instanceCount,pi);Ne.renderInstances(kt,Je,Gt)}else Ne.render(kt,Je)};function Jh(M,k,$,J){L!==null&&M.isNodeMaterial&&L.setObject(J,M),Yt===!0&&nt.setState(M,$,!1),M.transparent===!0&&M.side===Ae&&M.forceSinglePass===!1?(M.side=Bi,M.needsUpdate=!0,aa(M,k,J),M.side=zi,M.needsUpdate=!0,aa(M,k,J),M.side=Ae):aa(M,k,J)}this.compile=function(M,k,$=null){$===null&&($=M),L!==null&&L.renderStart(M,k,$),S=et.get($),S.init(k),C.push(S),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),M!==$&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),ne=this.localClippingEnabled,Yt=nt.init(this.clippingPlanes,ne),Yt===!0&&nt.setGlobalState(this.clippingPlanes,k),L!==null&&vt.render(S.state.shadowsArray,$,k);let J=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let wt=Z.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let Ct=wt[Ut];Jh(Ct,$,k,Z),J.add(Ct)}else Jh(wt,$,k,Z),J.add(wt)}),S=C.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(M,k,$=null){let J=this.compile(M,k,$);return new Promise(Z=>{function wt(){if(J.forEach(function(Ut){let Rt=qt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&J.delete(Ut)}),J.size===0){Z(M);return}setTimeout(wt,10)}_e.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Zl=null;function Lp(M){Zl&&Zl(M)}function Zh(){Rs.stop()}function jh(){Rs.start()}let Rs=new Ff;Rs.setAnimationLoop(Lp),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(M){Zl=M,pt.setAnimationLoop(M),M===null?Rs.stop():Rs.start()},pt.addEventListener("sessionstart",Zh),pt.addEventListener("sessionend",jh),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(M,k);let $=pt.enabled===!0&&pt.isPresenting===!0,J=F!==null&&(O===null||$)&&F.begin(T,O);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,k,O),S=et.get(M,C.length),S.init(k),S.state.textureUnits=Xt.getTextureUnits(),C.push(S),Zt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Et.setFromArrayCamera(k):Pt.setFromProjectionMatrix(Zt,Xi,k.reversedDepth),ne=this.localClippingEnabled,Yt=nt.init(this.clippingPlanes,ne),E=xt.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&jl(Ut,k,-1/0,T.sortObjects)}jl(M,k,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(dt,Ft),oe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,oe&&N.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&nt.beginShadows();let Z=S.state.shadowsArray;if(vt.render(Z,M,k),Yt===!0&&nt.endShadows(),(J&&F.hasRenderPass())===!1){let Ut=E.opaque,Ct=E.transmissive;if(S.setupLights(),k.isArrayCamera){let Rt=k.cameras;if(Ct.length>0)for(let Ht=0,re=Rt.length;Ht<re;Ht++){let me=Rt[Ht];tu(Ut,Ct,M,me)}oe&&N.render(M);for(let Ht=0,re=Rt.length;Ht<re;Ht++){let me=Rt[Ht];$h(E,M,me,me.viewport)}}else Ct.length>0&&tu(Ut,Ct,M,k),oe&&N.render(M),$h(E,M,k)}O!==null&&H===0&&(Xt.updateMultisampleRenderTarget(O),Xt.updateRenderTargetMipmap(O)),J&&F.end(T),M.isScene===!0&&M.onAfterRender(T,M,k),yt.resetDefaultState(),Q=-1,W=null,C.pop(),C.length>0?(S=C[C.length-1],Xt.setTextureUnits(S.state.textureUnits),Yt===!0&&nt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,L!==null&&L.renderEnd()};function jl(M,k,$,J){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ut=k.isArrayCamera?Et:Pt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){J&&ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Zt);let Ct=ft.update(M),Rt=M.material;Rt.visible&&E.push(M,Ct,Rt,$,ae.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=k.isArrayCamera?Et:Pt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let Ct=ft.update(M),Rt=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ae.copy(M.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ae.copy(Ct.boundingSphere.center)),ae.applyMatrix4(M.matrixWorld).applyMatrix4(Zt)),Array.isArray(Rt)){let Ht=Ct.groups;for(let re=0,me=Ht.length;re<me;re++){let kt=Ht[re],ge=Rt[kt.materialIndex];ge&&ge.visible&&E.push(M,Ct,ge,$,ae.z,kt,k)}}else Rt.visible&&E.push(M,Ct,Rt,$,ae.z,null,k)}}}let wt=M.children;for(let Ut=0,Ct=wt.length;Ut<Ct;Ut++)jl(wt[Ut],k,$,J)}function $h(M,k,$,J){let{opaque:Z,transmissive:wt,transparent:Ut}=M;S.setupLightsView($),Yt===!0&&nt.setGlobalState(T.clippingPlanes,$),J&&St.viewport(X.copy(J)),Z.length>0&&qa(Z,k,$),wt.length>0&&qa(wt,k,$),Ut.length>0&&qa(Ut,k,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function tu(M,k,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let kt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new Ue(1,1,{generateMipmaps:!0,type:kt?We:Wt,minFilter:hi,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let wt=S.state.transmissionRenderTarget[J.id],Ut=J.viewport||X;wt.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let Ct=T.getRenderTarget(),Rt=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(wt),T.getClearColor(q),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),oe&&N.render($);let re=T.toneMapping;T.toneMapping=Cn;let me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),Yt===!0&&nt.setGlobalState(T.clippingPlanes,J),qa(M,$,J),Xt.updateMultisampleRenderTarget(wt),Xt.updateRenderTargetMipmap(wt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Je=k.length;ge<Je;ge++){let Ge=k[ge],{object:Ne,geometry:pi,material:Gt,group:Ii}=Ge;if(Gt.side===Ae&&Ne.layers.test(J.layers)){let be=Gt.side;Gt.side=Bi,Gt.needsUpdate=!0,eu(Ne,$,J,pi,Gt,Ii),Gt.side=be,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(Xt.updateMultisampleRenderTarget(wt),Xt.updateRenderTargetMipmap(wt))}T.setRenderTarget(Ct,Rt,Ht),T.setClearColor(q,rt),me!==void 0&&(J.viewport=me),T.toneMapping=re}function qa(M,k,$){let J=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,wt=M.length;Z<wt;Z++){let Ut=M[Z],{object:Ct,geometry:Rt,group:Ht}=Ut,re=Ut.material;re.allowOverride===!0&&J!==null&&(re=J),Ct.layers.test($.layers)&&eu(Ct,k,$,Rt,re,Ht)}}function eu(M,k,$,J,Z,wt){L!==null&&Z.isNodeMaterial&&L.setObject(M,Z),M.onBeforeRender(T,k,$,J,Z,wt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(T,k,$,J,M,wt),Z.transparent===!0&&Z.side===Ae&&Z.forceSinglePass===!1?(Z.side=Bi,Z.needsUpdate=!0,T.renderBufferDirect($,k,J,Z,M,wt),Z.side=zi,Z.needsUpdate=!0,T.renderBufferDirect($,k,J,Z,M,wt),Z.side=Ae):T.renderBufferDirect($,k,J,Z,M,wt),M.onAfterRender(T,k,$,J,Z,wt)}function iu(M){let k=0;for(let $ of M)$.texture!==null&&k++;return k}function aa(M,k,$){k.isScene!==!0&&(k=ce);let J=qt.get(M),Z=S.state.lights,wt=S.state.shadowsArray,Ut=Z.state.version,Ct=st.getParameters(M,Z.state,wt,k,$,S.state.lightProbeGridArray),Rt=st.getProgramCacheKey(Ct),Ht=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let re=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=B.get(M.envMap||J.environment,re),J.envMapRotation=J.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Ht===void 0&&(M.addEventListener("dispose",Ie),Ht=new Map,J.programs=Ht,J.programVariants=new Map);let me=Ht.get(Rt);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===Ut)return su(M,Ct),me}else Ct.uniforms=st.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,$,Ct),M.onBeforeCompile(Ct,T),me=st.acquireProgram(Ct,Rt),Ht.set(Rt,me),J.uniforms=Ct.uniforms;let kt=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(kt.clippingPlanes=nt.uniform),su(M,Ct),J.needsLights=Op(M),J.lightsStateVersion=Ut,J.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.sunLights.value=Z.state.sun,kt.sunLightShadows.value=Z.state.sunShadow,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.sunShadowMatrix.value=Z.state.sunShadowMatrix,kt.sunShadowCascade.value=Z.state.sunShadowCascade,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=iu(S.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function Pp(M,k,$,J,Z){let wt=qt.get(M),Ut=wt.currentProgram.id+","+J+","+Z,Ct=wt.programVariants.get(Ut);return Ct===void 0?(Ct=aa(M,k,$),wt.programVariants.set(Ut,Ct)):(wt.currentProgram=Ct,wt.uniformsList=null,wt.outputColorSpace=J,wt.toneMapping=Z),Ct}function nu(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Wr.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function su(M,k){let $=qt.get(M);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Np(M,k,$,J,Z){k.isScene!==!0&&(k=ce),Xt.resetTextureUnits();let wt=k.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ct=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:he.workingColorSpace,Rt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ht=B.get(J.envMap||Ut,Rt),re=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,me=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!$.morphAttributes.position,ge=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color,Ge=Cn;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ge=T.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pi=Ne!==void 0?Ne.length:0,Gt=qt.get(J),Ii=S.state.lights;if(Yt===!0&&(ne===!0||M!==W)){let Ve=M===W&&J.id===Q;nt.setState(J,M,Ve)}let be=!1,Ds=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Ii.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Ht||J.fog===!0&&Gt.fog!==wt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==nt.numPlanes||Gt.numIntersection!==nt.numIntersection)||Gt.vertexAlphas!==re||Gt.vertexTangents!==me||Gt.morphTargets!==kt||Gt.morphNormals!==ge||Gt.morphColors!==Je||Gt.morphTargetsCount!==pi||Gt.numLightProbeGrids!==iu(S.state.lightProbeGridArray)?be=!0:(Gt.outputColorSpace!==Ct||Gt.toneMapping!==Ge)&&(Ds=!0):(be=!0,Gt.__version=J.version);let Ai=Gt.currentProgram;(be===!0||Ds===!0)&&(Ai=Ds===!0?Pp(J,k,Z,Ct,Ge):aa(J,k,Z),L&&J.isNodeMaterial&&L.onUpdateProgram(J,Ai,Gt));let Ka=!1,as=!1,Fs=!1,Ce=Ai.getUniforms(),fi=Gt.uniforms;if(St.useProgram(Ai.program)&&(Ka=!0,as=!0,Fs=!0),J.id!==Q&&(Q=J.id,as=!0),Ka||W!==M){St.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ce.setValue(z,"projectionMatrix",M.projectionMatrix),Ce.setValue(z,"viewMatrix",M.matrixWorldInverse);let li=Ce.map.cameraPosition;li!==void 0&&li.setValue(z,Se.setFromMatrixPosition(M.matrixWorld)),ye.logarithmicDepthBuffer&&Ce.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ce.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,as=!0,Fs=!0)}if(Gt.needsLights&&(Ii.state.sunShadowMap.length>0&&Ce.setValue(z,"sunShadowMap",Ii.state.sunShadowMap,Xt),Ii.state.directionalShadowMap.length>0&&Ce.setValue(z,"directionalShadowMap",Ii.state.directionalShadowMap,Xt),Ii.state.spotShadowMap.length>0&&Ce.setValue(z,"spotShadowMap",Ii.state.spotShadowMap,Xt),Ii.state.pointShadowMap.length>0&&Ce.setValue(z,"pointShadowMap",Ii.state.pointShadowMap,Xt)),Z.isSkinnedMesh){Ce.setOptional(z,Z,"bindMatrix"),Ce.setOptional(z,Z,"bindMatrixInverse");let Ve=Z.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ce.setValue(z,"boneTexture",Ve.boneTexture,Xt))}Z.isBatchedMesh&&(Ce.setOptional(z,Z,"batchingTexture"),Ce.setValue(z,"batchingTexture",Z._matricesTexture,Xt),Ce.setOptional(z,Z,"batchingIdTexture"),Ce.setValue(z,"batchingIdTexture",Z._indirectTexture,Xt),Ce.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ce.setValue(z,"batchingColorTexture",Z._colorsTexture,Xt));let nn=$.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&it.update(Z,$,Ai),(as||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,Ce.setValue(z,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(fi.envMapIntensity.value=k.environmentIntensity),fi.dfgLUT!==void 0&&(fi.dfgLUT.value=uv()),as){if(Ce.setValue(z,"toneMappingExposure",T.toneMappingExposure),Gt.needsLights&&Up(fi,Fs),wt&&J.fog===!0&&At.refreshFogUniforms(fi,wt),At.refreshMaterialUniforms(fi,J,j,at,S.state.transmissionRenderTarget[M.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ve=v,li=0;for(let Bn of S.state.lightProbeGridArray)Bn.texture!==null&&(Ve.textures[li]=Bn.texture,Ve.min[li]=Bn.boundingBox.min,Ve.max[li]=Bn.boundingBox.max,Ve.resolution[li]=Bn.resolution,li++);for(let Bn in Ve)Ve[Bn].length=li;fi.probesSH.value=Ve.textures,fi.probesMin.value=Ve.min,fi.probesMax.value=Ve.max,fi.probesResolution.value=Ve.resolution}Wr.upload(z,nu(Gt),fi,Xt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Wr.upload(z,nu(Gt),fi,Xt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ce.setValue(z,"center",Z.center),Ce.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Ce.setValue(z,"normalMatrix",Z.normalMatrix),Ce.setValue(z,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){let Ve=J.uniformsGroups;for(let li=0,Bn=Ve.length;li<Bn;li++){let au=Ve[li];zt.update(au,Ai),zt.bind(au,Ai)}}return Ai}function Up(M,k){M.ambientLightColor.needsUpdate=k,M.lightProbe.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function Op(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(M,k,$){let J=qt.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),qt.get(M.texture).__webglTexture=k,qt.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let $=qt.get(M);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,$=0){O=M,V=k,H=$;let J=null,Z=!1,wt=!1;if(M){let Ct=qt.get(M);if(Ct.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(z.FRAMEBUFFER,Ct.__webglFramebuffer),X.copy(M.viewport),lt.copy(M.scissor),ht=M.scissorTest,St.viewport(X),St.scissor(lt),St.setScissorTest(ht),Q=-1;return}else if(Ct.__webglFramebuffer===void 0)Xt.setupRenderTarget(M);else if(Ct.__hasExternalTextures)Xt.rebindTextures(M,qt.get(M.texture).__webglTexture,qt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let re=M.depthTexture;if(Ct.__boundDepthTexture!==re){if(re!==null&&qt.has(re)&&(M.width!==re.image.width||M.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(M)}}let Rt=M.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ht=qt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?J=Ht[k][$]:J=Ht[k],Z=!0):M.samples>0&&Xt.useMultisampledRTT(M)===!1?J=qt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[$]:J=Ht,X.copy(M.viewport),lt.copy(M.scissor),ht=M.scissorTest}else X.copy(Mt).multiplyScalar(j).floor(),lt.copy(Lt).multiplyScalar(j).floor(),ht=Qt;if($!==0&&(J=R),St.bindFramebuffer(z.FRAMEBUFFER,J)&&St.drawBuffers(M,J),St.viewport(X),St.scissor(lt),St.setScissorTest(ht),Z){let Ct=qt.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,$)}else if(wt){let Ct=k;for(let Rt=0;Rt<M.textures.length;Rt++){let Ht=qt.get(M.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Ht.__webglTexture,$,Ct)}}else if(M!==null&&$!==0){let Ct=qt.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,$)}Q=-1};function ru(M){let k=qt.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=ye.textureFormatReadable(M.format),k.__typeReadable=ye.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,$,J,Z,wt,Ut,Ct=0){if(!(M&&M.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){St.bindFramebuffer(z.FRAMEBUFFER,Rt);try{let Ht=M.textures[Ct],re=Ht.format,me=Ht.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let kt=ru(Ht);if(kt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-J&&$>=0&&$<=M.height-Z&&z.readPixels(k,$,J,Z,gt.convert(re),gt.convert(me),wt)}finally{let Ht=O!==null?qt.get(O).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(M,k,$,J,Z,wt,Ut,Ct=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=qt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(k>=0&&k<=M.width-J&&$>=0&&$<=M.height-Z){St.bindFramebuffer(z.FRAMEBUFFER,Rt);let Ht=M.textures[Ct],re=Ht.format,me=Ht.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);let kt=ru(Ht);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.bufferData(z.PIXEL_PACK_BUFFER,wt.byteLength,z.STREAM_READ),z.readPixels(k,$,J,Z,gt.convert(re),gt.convert(me),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Je=O!==null?qt.get(O).__webglFramebuffer:null;St.bindFramebuffer(z.FRAMEBUFFER,Je);let Ge=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rf(z,Ge,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ge),z.deleteSync(Ge),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,$=0){let J=Math.pow(2,-$),Z=Math.floor(M.image.width*J),wt=Math.floor(M.image.height*J),Ut=k!==null?k.x:0,Ct=k!==null?k.y:0;Xt.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ut,Ct,Z,wt),St.unbindTexture()},this.copyTextureToTexture=function(M,k,$=null,J=null,Z=0,wt=0){let Ut,Ct,Rt,Ht,re,me,kt,ge,Je,Ge=M.isCompressedTexture?M.mipmaps[wt]:M.image;if($!==null)Ut=$.max.x-$.min.x,Ct=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,re=$.min.y,me=$.isBox3?$.min.z:0;else{let Ce=Math.pow(2,-Z);Ut=Math.floor(Ge.width*Ce),Ct=Math.floor(Ge.height*Ce),M.isDataArrayTexture?Rt=Ge.depth:M.isData3DTexture?Rt=Math.floor(Ge.depth*Ce):Rt=1,Ht=0,re=0,me=0}J!==null?(kt=J.x,ge=J.y,Je=J.z):(kt=0,ge=0,Je=0);let Ne=gt.convert(k.format),pi=gt.convert(k.type),Gt;k.isData3DTexture?(Xt.setTexture3D(k,0),Gt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xt.setTexture2DArray(k,0),Gt=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(k,0),Gt=z.TEXTURE_2D),St.activeTexture(z.TEXTURE0),St.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),St.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),St.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Ii=St.getParameter(z.UNPACK_ROW_LENGTH),be=St.getParameter(z.UNPACK_IMAGE_HEIGHT),Ds=St.getParameter(z.UNPACK_SKIP_PIXELS),Ai=St.getParameter(z.UNPACK_SKIP_ROWS),Ka=St.getParameter(z.UNPACK_SKIP_IMAGES);St.pixelStorei(z.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),St.pixelStorei(z.UNPACK_SKIP_ROWS,re),St.pixelStorei(z.UNPACK_SKIP_IMAGES,me);let as=M.isDataArrayTexture||M.isData3DTexture,Fs=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let Ce=qt.get(M),fi=qt.get(k),nn=qt.get(Ce.__renderTarget),Ve=qt.get(fi.__renderTarget);St.bindFramebuffer(z.READ_FRAMEBUFFER,nn.__webglFramebuffer),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let li=0;li<Rt;li++)as&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(M).__webglTexture,Z,me+li),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(k).__webglTexture,wt,Je+li)),z.blitFramebuffer(Ht,re,Ht+Ut,re+Ct,kt,ge,kt+Ut,ge+Ct,z.DEPTH_BUFFER_BIT,z.NEAREST);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||qt.has(M)){let Ce=qt.get(M),fi=qt.get(k);St.bindFramebuffer(z.READ_FRAMEBUFFER,I),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let nn=0;nn<Rt;nn++)as?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.__webglTexture,Z,me+nn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,Z),Fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fi.__webglTexture,wt,Je+nn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fi.__webglTexture,wt),Z!==0?z.blitFramebuffer(Ht,re,Ht+Ut,re+Ct,kt,ge,kt+Ut,ge+Ct,z.COLOR_BUFFER_BIT,z.NEAREST):Fs?z.copyTexSubImage3D(Gt,wt,kt,ge,Je+nn,Ht,re,Ut,Ct):z.copyTexSubImage2D(Gt,wt,kt,ge,Ht,re,Ut,Ct);St.bindFramebuffer(z.READ_FRAMEBUFFER,null),St.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fs?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Gt,wt,kt,ge,Je,Ut,Ct,Rt,Ne,pi,Ge.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Gt,wt,kt,ge,Je,Ut,Ct,Rt,Ne,Ge.data):z.texSubImage3D(Gt,wt,kt,ge,Je,Ut,Ct,Rt,Ne,pi,Ge):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wt,kt,ge,Ut,Ct,Ne,pi,Ge.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wt,kt,ge,Ge.width,Ge.height,Ne,Ge.data):z.texSubImage2D(z.TEXTURE_2D,wt,kt,ge,Ut,Ct,Ne,pi,Ge);St.pixelStorei(z.UNPACK_ROW_LENGTH,Ii),St.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),St.pixelStorei(z.UNPACK_SKIP_PIXELS,Ds),St.pixelStorei(z.UNPACK_SKIP_ROWS,Ai),St.pixelStorei(z.UNPACK_SKIP_IMAGES,Ka),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Gt),St.unbindTexture()},this.initRenderTarget=function(M){qt.get(M).__webglFramebuffer===void 0&&Xt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xt.setTextureCube(M,0):M.isData3DTexture?Xt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xt.setTexture2DArray(M,0):Xt.setTexture2D(M,0),St.unbindTexture()},this.resetState=function(){V=0,H=0,O=null,St.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var El=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var tr=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},zS=new Uint8Array([0]),Ri=[171,75,84,88,32,50,48,187,13,10,26,10];function Vf(s){return new TextDecoder().decode(s)}function Wf(s){let t=new Uint8Array(s.buffer,s.byteOffset,Ri.length);if(t[0]!==Ri[0]||t[1]!==Ri[1]||t[2]!==Ri[2]||t[3]!==Ri[3]||t[4]!==Ri[4]||t[5]!==Ri[5]||t[6]!==Ri[6]||t[7]!==Ri[7]||t[8]!==Ri[8]||t[9]!==Ri[9]||t[10]!==Ri[10]||t[11]!==Ri[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new tr(s,Ri.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let r=n._nextUint32(),a=n._nextUint32(),l=n._nextUint32(),c=n._nextUint32(),o=n._nextUint64(),h=n._nextUint64(),u=3*Math.max(e.levelCount,1)*8,f=new tr(s,Ri.length+i,u,!0);for(let X=0,lt=Math.max(e.levelCount,1);X<lt;X++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let d=new tr(s,r,a,!0);d._skip(4);let p=d._nextUint16(),g=d._nextUint16(),A=d._nextUint16(),m=d._nextUint16(),x={vendorId:p,descriptorType:g,versionNumber:A,colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},y=(m/4-6)/4;for(let X=0;X<y;X++){let lt={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&lt.channelType?(lt.sampleLower=d._nextInt32(),lt.sampleUpper=d._nextInt32()):(lt.sampleLower=d._nextUint32(),lt.sampleUpper=d._nextUint32()),x.samples[X]=lt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(x);let v=new tr(s,l,c,!0);for(;v._offset<c;){let X=v._nextUint32(),lt=v._scan(X),ht=Vf(lt);if(e.keyValue[ht]=v._nextUint8Array(X-lt.byteLength-1),ht.match(/^ktx/i)){let q=Vf(e.keyValue[ht]);e.keyValue[ht]=q.substring(0,q.lastIndexOf("\0"))}v._skip(X%4?4-X%4:0)}if(h<=0)return e;let E=new tr(s,o,h,!0),S=E._nextUint16(),_=E._nextUint16(),C=E._nextUint32(),F=E._nextUint32(),T=E._nextUint32(),D=E._nextUint32(),L=[];for(let X=0,lt=Math.max(e.levelCount,1);X<lt;X++)L.push({imageFlags:E._nextUint32(),rgbSliceByteOffset:E._nextUint32(),rgbSliceByteLength:E._nextUint32(),alphaSliceByteOffset:E._nextUint32(),alphaSliceByteLength:E._nextUint32()});let R=o+E._offset,I=R+C,U=I+F,V=U+T,H=new Uint8Array(s.buffer,s.byteOffset+R,C),O=new Uint8Array(s.buffer,s.byteOffset+I,F),Q=new Uint8Array(s.buffer,s.byteOffset+U,T),W=new Uint8Array(s.buffer,s.byteOffset+V,D);return e.globalData={endpointCount:S,selectorCount:_,imageDescs:L,endpointsData:H,selectorsData:O,tablesData:Q,extendedData:W},e}var ph,Jn,mh,Ah={env:{emscripten_notify_memory_growth:function(s){mh=new Uint8Array(Jn.exports.memory.buffer)}}},Sl=class{init(){return ph||(ph=typeof fetch<"u"?fetch("data:application/wasm;base64,"+qf).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ah)).then(this._init):WebAssembly.instantiate(Buffer.from(qf,"base64"),Ah).then(this._init),ph)}_init(t){Jn=t.instance,Ah.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!Jn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let i=t.byteLength,n=Jn.exports.malloc(i);mh.set(t,n),e=e||Number(Jn.exports.ZSTD_findDecompressedSize(n,i));let r=Jn.exports.malloc(e),a=Jn.exports.ZSTD_decompress(r,e,n,i),l=mh.slice(r,r+a);return Jn.exports.free(n),Jn.exports.free(r),l}},qf="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var Kf="display-p3",Xf="display-p3-linear";var qS={...he.spaces[Xe],outputColorSpaceConfig:{drawingBufferColorSpace:Xe,toneMappingMode:"extended"}};var xv=new URL("../libs/basis/basis_transcoder.wasm",document.baseURI).toString(),vv=new URL("../libs/basis/basis_transcoder.js",document.baseURI).toString(),gh=new WeakMap,xh=0,vh,Zn=class s extends Qs{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new El,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new zs(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new zs(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(vv),n=e.loadAsync(xv)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([r,a])=>{let l=s.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let o=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return o.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),o})}),xh>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),xh++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new zs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(gh.has(t))return gh.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:r,width:a,height:l,format:c,type:o,dfdFlags:h}}=t;if(i==="error")return Promise.reject(n);let u;if(e.faceCount===6)u=new Ir(r,c,o);else{let f=r[0].mipmaps;u=e.layerCount>1?new Gs(f,a,l,e.layerCount,c,o):new ds(f,a,l,c,o)}return u.minFilter=r[0].mipmaps.length===1?we:hi,u.magFilter=we,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=Od(e),u.premultiplyAlpha=!!(h&1),u}async _createTexture(t,e={}){let i=Wf(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return Ev(i);let a=e,l=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,i));return gh.set(t,{promise:l}),l}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),xh--}};Zn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Zn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Zn.EngineFormat={RGBAFormat:Re,RGBA_ASTC_4x4_Format:Xn,RGB_BPTC_UNSIGNED_Format:Qr,RGBA_BPTC_Format:Ss,RGBA_ETC2_EAC_Format:Js,RGBA_PVRTC_4BPPV1_Format:ys,RGBA_S3TC_DXT5_Format:Kn,RGB_ETC1_Format:Ur,RGB_ETC2_Format:Ys,RGB_PVRTC_4BPPV1_Format:Nr,RGBA_S3TC_DXT1_Format:qn};Zn.EngineType={UnsignedByteType:Wt,HalfFloatType:We,FloatType:di};Zn.BasisWorker=function(){let s,t,e,i=_EngineFormat,n=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(p){let g=p.data;switch(g.type){case"init":s=g.config,l(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:A,buffers:m,width:x,height:y,hasAlpha:v,format:E,type:S,dfdFlags:_}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:A,width:x,height:y,hasAlpha:v,format:E,type:S,dfdFlags:_}},m)}catch(A){console.error(A),self.postMessage({type:"error",id:g.id,error:A.message})}});break}});function l(p){t=new Promise(g=>{e={wasmBinary:p,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(p){let g=new e.KTX2File(new Uint8Array(p));function A(){g.close(),g.delete()}if(!g.isValid())throw A(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=a.UASTC;else if(g.isETC1S())m=a.ETC1S;else if(g.isHDR())m=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let x=g.getWidth(),y=g.getHeight(),v=g.getLayers()||1,E=g.getLevels(),S=g.getFaces(),_=g.getHasAlpha(),C=g.getDFDFlags(),{transcoderFormat:F,engineFormat:T,engineType:D}=u(m,x,y,_);if(!x||!y||!E)throw A(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw A(),new Error("THREE.KTX2Loader: .startTranscoding failed");let L=[],R=[];for(let I=0;I<S;I++){let U=[];for(let V=0;V<E;V++){let H=[],O,Q;for(let X=0;X<v;X++){let lt=g.getImageLevelInfo(V,X,I);I===0&&V===0&&X===0&&(lt.origWidth%4!==0||lt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(O=lt.origWidth,Q=lt.origHeight):(O=lt.width,Q=lt.height);let ht=new Uint8Array(g.getImageTranscodedSizeInBytes(V,X,0,F)),q=g.transcodeImage(ht,V,X,I,F,0,-1,-1);if(D===n.HalfFloatType&&(ht=new Uint16Array(ht.buffer,ht.byteOffset,ht.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!q)throw A(),new Error("THREE.KTX2Loader: .transcodeImage failed.");H.push(ht)}let W=d(H);U.push({data:W,width:O,height:Q}),R.push(W.buffer)}L.push({mipmaps:U,width:x,height:y,format:T,type:D})}return A(),{faces:L,buffers:R,width:x,height:y,hasAlpha:_,dfdFlags:C,format:T,type:D}}let o=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[a.ETC1S]:o.filter(p=>p.basisFormat.includes(a.ETC1S)).sort((p,g)=>p.priorityETC1S-g.priorityETC1S),[a.UASTC]:o.filter(p=>p.basisFormat.includes(a.UASTC)).sort((p,g)=>p.priorityUASTC-g.priorityUASTC),[a.UASTC_HDR]:o.filter(p=>p.basisFormat.includes(a.UASTC_HDR)).sort((p,g)=>p.priorityHDR-g.priorityHDR)};function u(p,g,A,m){let x=h[p];for(let y=0;y<x.length;y++){let v=x[y];if(v.if&&!s[v.if]||!v.basisFormat.includes(p)||m&&v.transcoderFormat.length<2||v.needsPowerOfTwo&&!(f(g)&&f(A)))continue;let E=v.transcoderFormat[m?1:0],S=v.engineFormat[m?1:0],_=v.engineType[0];return{transcoderFormat:E,engineFormat:S,engineType:_}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(p){return p<=2?!0:(p&p-1)===0&&p!==0}function d(p){if(p.length===1)return p[0];let g=0;for(let x=0;x<p.length;x++){let y=p[x];g+=y.byteLength}let A=new Uint8Array(g),m=0;for(let x=0;x<p.length;x++){let y=p[x];A.set(y,m),m+=y.byteLength}return A}};var _v=new Set([Re,Ks,Ni,Pi]),yv=new Set([91]),_h={109:Re,103:Ni,100:Pi,97:Re,83:Ni,76:Pi,91:Re,43:Re,37:Re,22:Ni,16:Ni,15:Pi,9:Pi,123:Ks,122:Ks,152:Js,148:Ys,153:Or,154:kr,155:Zs,156:Gr,1000066e3:Xn,158:Xn,157:Xn,1000066004:Es,166:Es,165:Es,134:qn,133:qn,132:_s,131:_s,138:Kn,137:Kn,140:Hr,139:zr,142:Vr,141:js,146:Ss,145:Ss,1000054005:ys,1000054001:ys,1000054004:Xs,1000054e3:Xs},er={109:di,103:di,100:di,97:We,83:We,76:We,91:Vn,43:Wt,37:Wt,22:Wt,16:Wt,15:Wt,9:Wt,123:Lr,122:Pr,152:Wt,148:Wt,153:Wt,154:Wt,155:Wt,156:Wt,1000066e3:We,158:Wt,157:Wt,1000066004:We,166:Wt,165:Wt,134:Wt,133:Wt,132:Wt,131:Wt,138:Wt,137:Wt,140:Wt,139:Wt,142:Wt,141:Wt,146:Wt,145:Wt,1000054005:Wt,1000054001:Wt,1000054004:Wt,1000054e3:Wt};async function Ev(s){let{vkFormat:t}=s;if(_h[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);er[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;s.supercompressionScheme===2&&(vh||(vh=new Promise(async a=>{let l=new Sl;await l.init(),a(l)})),e=await vh);let i=[];for(let a=0;a<s.levels.length;a++){let l=Math.max(1,s.pixelWidth>>a),c=Math.max(1,s.pixelHeight>>a),o=s.pixelDepth?Math.max(1,s.pixelDepth>>a):0,h=s.levels[a],u;if(s.supercompressionScheme===0)u=h.levelData;else if(s.supercompressionScheme===2)u=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;er[t]===di?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):er[t]===We||er[t]===Vn?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):er[t]===Lr||er[t]===Pr?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,i.push({data:f,width:l,height:c,depth:o})}let n=s.levelCount===0||i.length>1,r;if(_v.has(_h[t]))r=s.pixelDepth===0?new _n(i[0].data,s.pixelWidth,s.pixelHeight):new wr(i[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=i,r.minFilter=n?Yo:He,r.magFilter=He,r.generateMipmaps=s.levelCount===0,r.normalized=yv.has(t);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let a=[];for(let l=0;l<6;l++){let c=[];for(let o of i){let h=o.data.length/6;c.push({data:o.data.subarray(l*h,(l+1)*h),width:o.width,height:o.height})}a.push({mipmaps:c,width:s.pixelWidth,height:s.pixelHeight})}r=new Ir(a)}else r=new ds(i,s.pixelWidth,s.pixelHeight);r.minFilter=n?hi:we,r.magFilter=we}return r.type=er[t],r.format=_h[t],r.colorSpace=Od(s),r.needsUpdate=!0,r}function Od(s){let t=s.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Xe:Gn:t.colorPrimaries===10?t.transferFunction===2?Kf:Xf:t.colorPrimaries===0?$i:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),$i)}var Sv={f4:Float32Array,i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array,u4:Uint32Array};async function Cs(s){let t=await fetch(s);if(!t.ok)throw new Error("load "+s+" "+t.status);return Cv(await t.arrayBuffer())}function Cv(s){let t=new DataView(s);if(t.getUint32(0,!1)!==1262964785)throw new Error("bad pack");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,r=c=>{let[o,h,u]=i.arrays[c];return new Sv[o](s,n+h,u)},a=c=>{let[,,,o,h]=i.arrays[c];return new Le(r(c),o,!!h)};return{meta:i,arr:r,attr:a,geo:c=>{let o=i.meshes[c];if(!o)return null;if(o._g)return o._g;let h=new Ke,u=r(o.p),f=new Float32Array(o.n*3);for(let p=0;p<o.n;p++)for(let g=0;g<3;g++)f[p*3+g]=o.c[g]+u[p*4+g]/32767*o.e;if(h.setAttribute("position",new Le(f,3)),o.no!=null&&h.setAttribute("normal",a(o.no)),o.uv!=null&&h.setAttribute("uv",a(o.uv)),o.co!=null&&h.setAttribute("color",a(o.co)),o.w!=null){h.setAttribute("aW",a(o.w));let p=a(o.j);p.normalized=!1,h.setAttribute("aJ",p)}if(o.m!=null){let p=a(o.m);p.normalized=!1,h.setAttribute("aM",p)}h.setIndex(new Le(r(o.i),1)),h.boundingSphere=new cn(new K(...o.c),o.e*1.8),h.userData=o,o._g=h;let d=p=>{if(p==null)return null;let g=new Ke;for(let A in h.attributes)g.setAttribute(A,h.attributes[A]);return g.setIndex(new Le(r(p),1)),g.boundingSphere=h.boundingSphere,g.userData=o,g};return h.l1=d(o.i1),h.l2=d(o.i2),h}}}var ws=8,mt={uTime:{value:0},uWind:{value:new Ot(.8,.6,.5,0)},uSunDir:{value:new K(.4,.8,.3)},uSunCol:{value:new Vt(3,2.8,2.4)},uSky:{value:new Vt(.4,.55,.8)},uHor:{value:new Vt(.6,.6,.6)},uGnd:{value:new Vt(.2,.17,.13)},uFogCol:{value:new Vt(.6,.65,.7)},uFog:{value:new Ot(.01,.12,0,.5)},uCloud:{value:new Ot(.05,.35,.02,.01)},uShadow:{value:null},uShM:{value:new de},uShP:{value:new Ot(1/2048,.035,1,0)},uPL:{value:Array.from({length:ws},()=>new Ot(0,-99,0,1))},uPC:{value:Array.from({length:ws},()=>new K)},uPN:{value:0},uCam:{value:new K},uHero:{value:new Ot(0,0,0,1)},uHeroS:{value:new Ot(0,0,.1,0)},uRes:{value:new $t(1,1)},uNoise:{value:null},uGust:{value:new Ot},uWet:{value:0},uBend:{value:Array.from({length:6},()=>new Ot(0,0,0,0))},uExpo:{value:1},uFlash:{value:0},uNear:{value:0}},Sh=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix; uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise; uniform vec4 uBend[6]; uniform vec4 uGust;
float gustAt(vec2 p){ float l=length(uGust.xy); if(l<.03) return 0.; float s=dot(p,uGust.xy)/l, n=textureLod(uNoise,p*.07,2.).g; float w=.5+.5*sin(s*.62+n*5.-uGust.z); return min(l,1.)*w*w*w*w; } // the guiding wind runs over the grass in bands, 10 m from crest to crest
vec3 windAt(vec3 p){ // shared wind field: slow gust fronts travelling with the wind + small turbulence
  vec2 d=uWind.xy; vec2 q=p.xz*.028-d*uTime*.075; float g=textureLod(uNoise,q,0.).r; float g2=textureLod(uNoise,p.xz*.11-d*uTime*.21,0.).g; float s=uWind.z*(.25+1.5*smoothstep(.35,.8,g))*(.6+.8*g2);
  return vec3(d.x*s+uGust.x*(.55+.9*g2), g2-.5, d.y*s+uGust.y*(.55+.9*g2)); }
`,wv=`precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise;
`,kd=`uniform vec3 uSunDir,uSunCol,uSky,uHor,uGnd,uFogCol; uniform vec4 uFog,uCloud,uShP,uHero,uHeroS; uniform sampler2DShadow uShadow; uniform mat4 uShM;
uniform vec4 uPL[${ws}]; uniform vec3 uPC[${ws}]; uniform int uPN; uniform vec2 uRes; uniform float uWet,uFlash;
`,Gd=`float sat(float x){return clamp(x,0.,1.);} 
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
`,Mv=`layout(location=0) out vec4 oCol;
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
`,Iv=wv+kd+Gd+Mv;function Oe(s){let t=Object.assign({},mt,s.u||{}),e=new En({glslVersion:Yn,uniforms:t,vertexShader:Sh+(s.vlit?`#define SHQ 0
`+kd+Gd:"")+s.v,fragmentShader:"#define SHQ "+(s.shq==null?1:s.shq)+`
`+(s.defs||"")+Iv+s.f,side:s.side==null?zi:s.side,transparent:!!s.transparent,depthWrite:s.depthWrite==null?!0:s.depthWrite,blending:s.blending==null?gs:s.blending,depthTest:s.depthTest==null?!0:s.depthTest});return s.a2c&&(e.alphaToCoverage=!0),s.premul&&(e.premultipliedAlpha=!0),s.poly&&(e.polygonOffset=!0,e.polygonOffsetFactor=s.poly,e.polygonOffsetUnits=s.poly),e}function bv(s,t,e,i){return new En({glslVersion:Yn,uniforms:Object.assign({},mt,t,{uSil:e}),vertexShader:`#define SIL 1
`+Sh+s,fragmentShader:"precision highp float; uniform vec4 uSil; uniform vec3 uCam; in vec3 vP; in vec3 vN; out vec4 oCol; void main(){ float nv=abs(dot(normalize(vN),normalize(uCam-vP))), k=smoothstep(.42,.74,1.-nv);"+(i?"vec3 t=uSil.rgb/max(max(uSil.r,uSil.g),uSil.b); oCol=vec4(mix(vec3(1.6),t*.27+.035,min(1.,uSil.w*1.25)*k),1.);":"oCol=vec4(uSil.rgb*uSil.w*k,0.);")+" }",side:Ae,transparent:!0,depthWrite:!1,depthFunc:yr,blending:Ws,blendEquation:i?Vo:Wo,blendSrc:Sn,blendDst:Sn})}var Kr=class{constructor(t,e,i,n){this.e=t,this.c={value:new Ot(0,0,0,0)},this.o=[1,0].map(r=>{let a=new pe(e,bv(i,n,this.c,r));return a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.renderOrder=1-r,a.visible=!1,t.sil.add(a),a})}set(t,e,i,n){this.c.value.set(t,e,i,n),this.o[0].visible=this.o[1].visible=n>.02}dispose(){for(let t of this.o)this.e.sil.remove(t),t.material.dispose()}};function Hi(s){return new En({glslVersion:Yn,uniforms:Object.assign({},mt,s.u||{}),vertexShader:`#define DEPTH 1
`+Sh+s.v,fragmentShader:`#define DEPTH 1
precision highp float; precision highp sampler2D; precision highp sampler2DArray; out vec4 oCol;
`+(s.f||"void main(){oCol=vec4(1.);}"),side:s.side==null?zi:s.side})}var jn=1.28,Ui=32,Vi=20,Cl={uC0:{value:null},uC1:{value:null},uCs:{value:new Ot(1/(jn*Ui),1/(jn*Vi),0,0)}},wl=class{constructor(t,e){this.e=t,this.tag=new Float64Array(Ui*Vi).fill(NaN);let i=this.g=new xi;i.setAttribute("position",new De([0,0,0,1,0,0,0,1,0,1,1,0],3)),i.setIndex([0,1,2,1,3,2]),this.at=new je(new Float32Array(Ui*Vi*4),4),this.at.setUsage($e),i.setAttribute("aB",this.at),i.instanceCount=0,this.m=Oe({v:`in vec3 position; in vec4 aB; out vec2 vX; void main(){ vX=(aB.zw+position.xy)*${jn.toFixed(2)}; vec2 u=(aB.xy+position.xy)/vec2(${Ui}.,${Vi}.); gl_Position=vec4(u*2.-1.,0.,1.); }`,f:e,u:Nt,defs:"#define TQ "+(t.q>0?1:0)+`
#define GK .8
`,shq:0,depthTest:!1,depthWrite:!1,side:Ae}),this.me=new pe(i,this.m),this.me.frustumCulled=!1,this.sc=new ln,this.sc.add(this.me),this.cam=new zn,this.v=new K,this.n=0}size(t){t=Math.min(this.e.Q.gpx,Math.max(32,Math.round(t/8)*8)),this.px!==t&&(this.px=t,this.rt&&this.rt.dispose(),this.rt=new Ue(t*Ui,t*Vi,{count:2,type:Wt,format:Re,minFilter:we,magFilter:we,wrapS:Yi,wrapT:Yi,depthBuffer:!1,generateMipmaps:!1}),Cl.uC0.value=this.rt.textures[0],Cl.uC1.value=this.rt.textures[1],this.clear())}clear(){this.tag.fill(NaN)}update(t,e){let i=t.position,n=this.v,r=1e9,a=-1e9,l=1e9,c=-1e9;for(let[v,E]of[[-1,-1],[1,-1],[-1,1],[1,1]]){n.set(v,E,.5).unproject(t).sub(i).normalize();let S=(e-1.2-i.y)/Math.min(-.08,n.y),_=i.x+n.x*S,C=i.z+n.z*S;r=Math.min(r,_),a=Math.max(a,_),l=Math.min(l,C),c=Math.max(c,C)}let o=Math.floor(r/jn),h=Math.floor(a/jn),u=Math.floor(l/jn),f=Math.floor(c/jn);if(h-o>=Ui){let v=o+h-Ui+1>>1;o=v,h=v+Ui-1}f-u>=Vi&&(u=f-Vi+1);let d=[],p=[],g=(v,E,S)=>{let _=(v%Ui+Ui)%Ui,C=(E%Vi+Vi)%Vi,F=C*Ui+_,T=v*4096+E;this.tag[F]!==T&&S.push([_,C,v,E,F,T])};for(let v=u;v<=f;v++)for(let E=o;E<=h;E++)g(E,v,d);if(!d.length){let v=h-o+3<=Ui,E=f-u+3<=Vi;if(v)for(let S of[o-1,h+1])for(let _=u;_<=f;_++)g(S,_,p);if(E)for(let S of[u-1,f+1])for(let _=o;_<=h;_++)g(_,S,p)}let A=d.length?d:p.slice(0,6);if(!A.length)return;let m=this.e.r,x=this.at.array,y=new Map;if(A.length>90)y.set(-1,A);else for(let v of A)y.has(v[0])||y.set(v[0],[]),y.get(v[0]).push(v);this.rt.scissorTest=!0;for(let[v,E]of y){let S=Vi,_=0;E.forEach((C,F)=>{x.set([C[0],C[1],C[2],C[3]],F*4),S=Math.min(S,C[1]),_=Math.max(_,C[1]),this.tag[C[4]]=C[5]}),v<0?this.rt.scissor.set(0,0,this.px*Ui,this.px*Vi):this.rt.scissor.set(v*this.px,S*this.px,this.px,(_-S+1)*this.px),this.at.needsUpdate=!0,this.g.instanceCount=E.length,m.setRenderTarget(this.rt),m.render(this.sc,this.cam),this.n+=E.length}}dispose(){this.rt&&this.rt.dispose(),this.m.dispose(),this.g.dispose(),this.rt=null,this.px=0}};var Ms=1.6,Fa=K,Nt={uRf:{value:[new Ot,new Ot]},uRk:{value:[new $t,new $t]},uWin:{value:0},uShZ:{value:-1e9},uHgt:{value:null},uMisc:{value:null},uMap:{value:new Ot},uG:{value:null},uGn:{value:null},uB:{value:null},uBn:{value:null},uFol:{value:null},uFoln:{value:null},uWat:{value:null},uSeason:{value:new Ot(1,1,1,0)},uGrassA:{value:new Vt("#2c3a14")},uGrassB:{value:new Vt("#8a8a3c")},uMoss:{value:new Ot(.16,.2,.07,.6)},uWater:{value:new Ot(-.2,0,0,1)},uWaterC:{value:new Vt("#0d2b2a")},uWaterK:{value:new K(3.2,1.6,1.5)},uLay:{value:new Int32Array(8)},uLayS:{value:new Float32Array(8)},uW0:{value:null},uW1:{value:null},uSign:{value:null},uFall:{value:new Ot(0,0,0,0)},uLeaf:{value:null},uLeafA:{value:new Vt(.3,.035,.012)},uLeafB:{value:new Vt(.42,.19,.03)},uGlow:{value:1.5}},Is=`uniform sampler2D uHgt,uMisc; uniform vec4 uMap; vec2 muv(vec2 p){return (p-uMap.xy)*uMap.zw;}
`,Tv=Is+"in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",qd=`uniform sampler2DArray uG,uGn; uniform sampler2D uW0,uW1; uniform int uLay[8]; uniform float uLayS[8];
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
`,Bv=Is.replace(/uniform sampler2D uHgt,uMisc; uniform vec4 uMap;/,"uniform sampler2D uMisc; uniform vec4 uMap;").replace("muv(","muv2(")+qd+`uniform vec4 uMoss,uWater; uniform vec3 uGrassA,uGrassB; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN;
void main(){ vec3 N=normalize(vN); vec3 a,t; float r,ao; ground(vP,N,a,t,r,ao); vec4 ms=texture(uMisc,muv2(vP.xz)); vec3 n=normalize(vec3(N.x+t.x*.9,N.y,N.z-t.y*.9)); // ground textures are laid on xz (v up = -z)
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat,steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao=mix(ao,mix(nx.w,nz.w,w.z),steep); }
  float macro=texture(uNoise,vP.xz*.021).g; float gm=ms.g*(1.-steep); { float cl=texture(uNoise,vP.xz*.09).g,c2=texture(uNoise,vP.xz*.31).b; vec3 gc=mix(uGrassA,uGrassB,clamp(.5+(cl-.5)*1.6+(c2-.5)*.9,0.,1.)); float lum=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(a*vec3(.80,.80,.72),gc*(.35+lum*5.),.62),smoothstep(.05,.5,gm)*.85); } a*=.74+.52*macro; float wet=max(smoothstep(.25,.0,vP.y-uWater.x)*ms.a*uWater.w,uWet*.8); wet=max(wet,smoothstep(.55,.12,ms.a)*0.); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=clamp(r*.92+.06,.2,1.); s.ao=ao*mix(.42,1.,ms.r); s.spec=mix(.6,1.,wet); vec3 v=normalize(uCam-vP); vec3 c=shade(s,vP,v,1.); oCol=vec4(fog(c,vP),1.); }`,Rv=Is+qd.replace("uniform sampler2D uW0","uniform vec4 uWater; uniform vec3 uGrassA,uGrassB; uniform sampler2D uW0").replaceAll("muv2(","muv(")+`layout(location=1) out vec4 oC2; in vec2 vX;
void main(){ vec3 P=vec3(vX.x,0.,vX.y); vec3 a,t; float r,ao; ground(P,vec3(0.,1.,0.),a,t,r,ao); vec2 uv=muv(vX); vec4 ms=texture(uMisc,uv); float macro=texture(uNoise,vX*.021).g; { float cl=texture(uNoise,vX*.09).g,c2=texture(uNoise,vX*.31).b; vec3 gc=mix(uGrassA,uGrassB,clamp(.5+(cl-.5)*1.6+(c2-.5)*.9,0.,1.)); float lum=dot(a,vec3(.35,.5,.15)); a=mix(a,mix(a*vec3(.80,.80,.72),gc*(.35+lum*5.),.62),smoothstep(.05,.5,ms.g)*.85); } a*=.74+.52*macro;
  float wet=smoothstep(.25,.0,texture(uHgt,uv).r-uWater.x)*ms.a*uWater.w; oCol=vec4(sqrt(clamp(a,0.,1.)),ao*mix(.42,1.,ms.r)); oC2=vec4(t.xy*.5+.5,clamp(r*.92+.06,.2,1.),wet); }`,Dv="in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec4 vG; void main(){ vP=position; vN=normal; vG=fogV(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Fv=`uniform sampler2D uC0,uC1; uniform vec4 uCs; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN; in vec4 vG;
void main(){ vec3 N=normalize(vN); vec2 uv=vP.xz*uCs.xy, dy=dFdy(uv)*.27; vec4 c=(texture(uC0,uv+dy)+texture(uC0,uv-dy))*.5, t=(texture(uC1,uv+dy)+texture(uC1,uv-dy))*.5; vec3 a=c.rgb*c.rgb; vec2 tn=t.xy*2.-1.; vec3 n=normalize(vec3(N.x+tn.x*.9,N.y,N.z-tn.y*.9)); float r=t.z,ao=c.a;
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat*(.74+.52*texture(uNoise,vP.xz*.021).g),steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao*=mix(1.,mix(nx.w,nz.w,w.z),steep); }
  float wet=max(t.a,uWet*.8); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao; s.spec=mix(.6,1.,wet); vec3 q=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(q*vG.a+vG.rgb,1.); }`,Kd=`in vec4 aI0; in vec4 aI1; in float aF; uniform float uTree; vec3 gRest;
vec3 place(vec3 p,out vec3 nrm,vec3 n,float sway){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 q=R*(p*aI1.x); nrm=R*n; q.xz+=q.y*aI1.zw; nrm.xz+=nrm.y*aI1.zw*.0; vec3 b=aI0.xyz; gRest=b+q; vec3 w=windAt(b+q*.35); float h=q.y/uTree; 
  vec3 o=vec3(w.x,0.,w.z)*h*h*.10*uTree; float ph=dot(b.xz,vec2(.7,1.3)); o+=sway*(vec3(w.x,-.35*abs(w.x),w.z)*.16+vec3(sin(uTime*3.1+ph+q.x*2.3),sin(uTime*3.9+q.z*2.1+ph),cos(uTime*2.7+q.y*1.9+ph))*(.012+.028*length(w.xz))); return b+q+o; }
`,Lv=`uniform vec4 uHero,uHeroS; uniform vec2 uRes;
`,Pv=`uniform float uNear;
float leafK(vec3 p,vec4 cp){ float dc=distance(uCam,p), dh=distance(uCam,uHero.xyz), k=0.; if(uNear>0.) k=smoothstep(uNear+min(1.8,uNear*.6),uNear,dc); if(uHeroS.w!=0.&&cp.w>0.){ vec2 q=(cp.xy/cp.w*.5+.5-uHeroS.xy)*vec2(uRes.x/uRes.y,1.);
  if(uHeroS.w<0.){ if(dc<dh-.7) k=max(k,smoothstep(1.,.55,length(q*vec2(1.25,.8))/uHeroS.z)); } else if(dc<dh-.9&&p.y>uHero.y+1.15){ q.y*=q.y<0.?1.7:.85; k=max(k,smoothstep(1.,.5,length(q)/uHeroS.z)*uHeroS.w*smoothstep(1.15,1.6,p.y-uHero.y)); } } return k; }
`,Qd=Kd+Pv+`in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; out float vH; flat out float vF; flat out float vK;
#ifndef DEPTH
out vec4 vG; out vec4 vL; uniform float uTrans; const float SPM=.10;
#endif
void main(){ vec3 n; vec3 p=place(position,n,normal,color.g*aI1.x); vF=aF; vP=p; vH=fract(color.b*3.7+aI0.x*7.31); vN=n; vU=uv; vC=vec3(color.r,aI1.y,position.y/uTree); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); vK=leafK(p,gl_Position);
#ifndef DEPTH
  vec3 N=normalize(n); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); vL=vec4(lamps(p,N,uTrans*.5),shadeSoft(gRest+uSunDir*.30,um*SPM)*cloudAt(gRest.xz)*mix(.55,1.,smoothstep(.25,.85,color.r))); vG=fogV(p);
#endif
}`,Nv=`uniform sampler2D uFol,uFoln; uniform vec4 uSeason; uniform float uSpr; uniform vec3 uTintA,uTintB; uniform float uTrans; in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC; in float vH; flat in float vF; flat in float vK; in vec4 vG; in vec4 vL;
void main(){ vec2 px=vU*vec2(textureSize(uFol,0)); if(vF>0.||vK>0.){ /* the crown thins out evenly, leaf by leaf, never bough by bough */ float h=fract(sin(dot(floor(px/11.),vec2(12.9898,78.233))+vH*17.)*43758.5453); if(h<max(vF,vK*1.05)*1.02) discard; } vec4 t=texture(uFol,vU); vec2 dx=dFdx(px),dy=dFdy(px); float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); float a=t.a*(1.+ml*.28); a=(a-.45)/max(fwidth(a),1e-4)+.5; if(a<.12) discard;
  vec4 nt=texture(uFoln,vU); vec3 N=normalize(vN); vec3 n=nmap(N,vP,vU,(nt.rg*2.-1.)*.8); vec3 v=normalize(uCam-vP); 
  vec3 alb=t.rgb*t.rgb*mix(uTintA,uTintB,vC.y); if(uSpr*uSeason.w>.5) alb=mix(alb,vec3(.50,1.,.22)*dot(alb,vec3(.4,.5,.1))*1.15,smoothstep(-.01,.03,alb.r-alb.g)); /* no autumn leaves in the spring epilogue */ Surf s=surf(); s.alb=alb; s.n=n; s.gn=N; s.rough=.62; s.spec=.55; s.ao=vC.r*mix(.55,1.,nt.b); s.sss=uTrans; s.sssc=vec3(1.05,1.0,.55); vec3 c=sunlit(s,v,vL.a)+alb*vL.rgb*mix(1.,s.ao,.5); oCol=vec4(c*vG.a+vG.rgb,clamp(a,0.,1.)); }`,Uv="uniform sampler2D uFol; in vec2 vU; void main(){ if(texture(uFol,vU).a<.42) discard; oCol=vec4(1.); }",zd=Kd+"in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out float vF; void main(){ vec3 n; vec3 p=place(position,n,normal,0.); vF=aF; vP=p; vN=n; vU=uv; vC=color; vC.a*=smoothstep(-.2,.55,position.y)*.5+.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",Hd=s=>"uniform float uShZ; "+s.replace(/\}\s*$/," if(aI0.z<uShZ) gl_Position=vec4(0.,0.,-9.,1.); }"),Ov=`uniform sampler2DArray uB,uBn; uniform float uBark; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in float vF;
void main(){ seeThrough(vP,.8); if(vF>0.){ float k=smoothstep(.1,.7,vF)*smoothstep(.0,.46,vP.y-uHero.y); if(k>0.){ gMark=0.; if(ign(gl_FragCoord.xy)<k) discard; } } vec3 N=normalize(vN); vec3 a; vec3 n=N; float r=.85,ao=1.; if(uBark<15.5){ vec4 c=texture(uB,vec3(vU,uBark)); vec4 q=texture(uBn,vec3(vU,uBark)); a=c.rgb*c.rgb; n=nmap(N,vP,vU,(q.rg*2.-1.)*1.2); r=q.b; ao=q.a; } else { float g=fract(vU.y*2.8); a=vec3(.75)*(1.-.5*smoothstep(.07,.0,abs(g-.5)))*(1.+.25*smoothstep(.0,.06,abs(g-.56)-.03)*0.); r=.42; }
  a*=vC.rgb*2.; float mo=smoothstep(.25,.9,texture(uNoise,vP.xz*.4+vP.y*.13).g+N.z*-.25+smoothstep(1.8,0.,vP.y)*.35-.35); a=mix(a,vec3(.055,.075,.022),mo*.7*step(uBark,15.5)); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*vC.a; s.spec=.7; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,Vd=Is+"in vec4 aI0; in vec4 aI1; in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec3 vL; flat out vec2 vK; flat out float vZ; out float vH; void main(){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); float a=aI1.z,b=aI1.w; mat3 X=mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(b),sin(b),0.,-sin(b),cos(b),0.,0.,0.,1.); vec3 q=R*X*(position*aI1.x); vP=aI0.xyz+q; vP.y-=aI1.x*.13*smoothstep(.40,.26,aI1.x); vZ=min(1.,aI1.x*1.5); vN=R*X*normal; vL=q; vK=vec2(aI1.y,aI0.x); vH=vP.y-textureLod(uHgt,muv(vP.xz),0.).r; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",kv=`uniform sampler2DArray uB,uBn; uniform sampler2D uMisc; uniform vec4 uMoss,uMap,uWater; in vec3 vP; in vec3 vN; in vec3 vL; flat in vec2 vK; flat in float vZ; in float vH;
void main(){ seeThrough(vP,.7); vec3 N=normalize(vN); vec3 w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=.55; vec3 p=vL+vK.y; float L=12.; vec4 cx=texture(uB,vec3(p.zy*S,L)),cy=texture(uB,vec3(p.xz*S,L)),cz=texture(uB,vec3(p.xy*S,L)); vec4 nx=texture(uBn,vec3(p.zy*S,L)),ny=texture(uBn,vec3(p.xz*S,L)),nz=texture(uBn,vec3(p.xy*S,L));
  vec3 a=cx.rgb*w.x+cy.rgb*w.y+cz.rgb*w.z; a*=a; a*=.85+.4*vK.x; vec3 n=normalize(N+(vec3(0.,nx.y*2.-1.,nx.x*2.-1.)*w.x+vec3(ny.x*2.-1.,0.,ny.y*2.-1.)*w.y+vec3(nz.x*2.-1.,nz.y*2.-1.,0.)*w.z)*1.0); float r=nx.z*w.x+ny.z*w.y+nz.z*w.z, ao=nx.w*w.x+ny.w*w.y+nz.w*w.z;
  float g=texture(uNoise,vP.xz*.17).g; float g2=texture(uNoise,vP.xz*.9+vP.y*.4).b; float m=smoothstep(.62,.95,N.y*.8+(g-.5)*1.7+(cy.a-.5)*.7+(g2-.5)*.9)*uMoss.w; a=mix(a,uMoss.rgb*(.35+1.0*g2)*(.7+.6*cy.a),m); r=mix(r,.95,m); n=normalize(mix(n,N,m*.4)); vec4 ms=texture(uMisc,(vP.xz-uMap.xy)*uMap.zw); float wet=smoothstep(.12,-.02,vP.y-uWater.x)*step(.05,ms.a)*uWater.w; a*=mix(1.,.45,wet); r=mix(r,.22,wet);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*mix(.35,1.,smoothstep(-.05*vZ,.45*vZ,vH))*mix(.45,1.,ms.r); s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),gMark); }`,Gv=Is+`in vec3 position; in vec4 aB; in vec4 aK; in vec2 aO; out vec3 vC; uniform vec3 uGrassA,uGrassB; uniform float uGH,uGS;
void main(){ vec3 vP,vN; float vA; // aB: blade offset from its tuft (xy), random z, w; aK: tuft centre, tuft random, tuft size
  vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aK.xy-.5*uGS,b0=aB.xy; if(hh.x>.5){ k0=k0.yx; b0=b0.yx; } if(hh.y>.5){ k0.x=-k0.x; b0.x=-b0.x; } if(hh.z>.5){ k0.y=-k0.y; b0.y=-b0.y; }
  vec2 kc=aO+.5*uGS+k0; vec4 mk=texture(uMisc,muv(kc)); float cl=textureLod(uNoise,kc*.09,0.).g, c2=textureLod(uNoise,kc*.31,0.).b, c3=textureLod(uNoise,kc*.047+.3,0.).g; float kr=fract(aK.z+hh.w); float dens=mk.g; float lush=smoothstep(.34,.66,cl*.6+c2*.4); float keep=step(kr*.92+.03,dens*(.66+.75*lush)); if(keep<.5){ vC=vec3(0.); gl_Position=vec4(0.,0.,-9.,1.); return; } float tall=mk.b;
  vec2 r=kc+b0*mix(.7,1.35,lush); float ts=aK.w; float h=uGH*mix((.42+.95*lush*ts)*(.62+.62*aB.w),2.3+.9*aB.w,tall*step(.5,fract(aB.z*37.)))*(.6+.4*dens)*keep; float y=textureLod(uHgt,muv(r),0.).r-.01; float t=position.y;
  float an=aB.z*39.+aB.w*13.; vec2 od=b0/(length(b0)+.03); vec2 f=normalize(od*.9+vec2(cos(an),sin(an))*.55+vec2(.35,.1)); vec3 base=vec3(r.x,y,r.y); vec3 w=windAt(base); float gb=gustAt(r); w.xz+=uGust.xy*gb*1.9; vec2 ln=f*(.30+.55*aB.w)*h+w.xz*h*(.60+.22*sin(uTime*4.3+an*3.+r.x))*.8; 
  for(int i=0;i<6;i++){ vec2 d=r-uBend[i].xy; float l=length(d); float k=uBend[i].w*smoothstep(uBend[i].z,uBend[i].z*.25,l); ln+=d/(l+.02)*k*h*1.1; h*=1.-.55*k; }
  float wd=(.0085+.0085*aB.w)*(1.-t*t*.9)*mix(1.,1.35,tall)*step(.001,h)*uGW; vec2 sf=normalize(vec2(-f.y,f.x)+vec2(.55,0.)*sign(-f.y+.001)); vec3 side=vec3(sf.x,0.,sf.y); vec3 p=base+side*position.x*wd+vec3(ln.x*t*t,h*(t-.22*t*t*length(ln)/max(h,.01)),ln.y*t*t); vP=p; vec3 bn=normalize(vec3(-ln.x,h*1.1,-ln.y)); vN=normalize(mix(vec3(0.,1.,0.),bn+side*position.x*.4,.36)); 
  float hue=clamp(.5+(cl-.5)*1.5+(c2-.5)*.9+(ts-.8)*.5+(aB.w-.5)*.35,0.,1.); vC=mix(uGrassA,uGrassB,hue)*mix(.42,1.22,t); float dry=smoothstep(.55,.75,c3)*.55+step(.90,fract(aB.w*17.))*.5; vC=mix(vC,vec3(.40,.31,.145)*mix(.35,1.05,t),clamp(dry,0.,.75)); vC=mix(vC,vC*1.5+vec3(.035,.04,.022),gb*t); vA=mk.r*mix(.40,1.,t); { Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.7; s.spec=.22; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); float sh=shadeSoft((base+vec3(0.,.10,0.)),um*.055)*cloudAt((base+vec3(0.,.10,0.)).xz); vec3 c=sunlit(s,normalize(uCam-vP),sh)+vC*lamps(vP,vec3(0.,1.,0.),.4)*mix(1.,vA,.5); vC=fog(c,vP); } gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`.replace("uniform float uGH,uGS;","uniform float uGH,uGS,uGW;"),Qv=Is+`in vec3 position; in vec4 aB; in vec2 aO; out vec3 vC; uniform sampler2D uLeaf; uniform vec3 uLeafA,uLeafB; uniform float uGS,uLS;
void main(){ vec3 vP,vN; float vA; vec4 hh=fract(sin(vec4(dot(aO,vec2(12.98,78.23)),dot(aO,vec2(39.34,11.13)),dot(aO,vec2(73.15,52.23)),dot(aO,vec2(9.15,83.15))))*43758.545); vec2 k0=aB.xy-.5*uGS; if(hh.x>.5) k0=k0.yx; if(hh.y>.5) k0.x=-k0.x; if(hh.z>.5) k0.y=-k0.y; vec2 r=aO+.5*uGS+k0; float kr=fract(aB.z+hh.w); float d=textureLod(uLeaf,muv(r),0.).r; float keep=step(kr+.02,d); if(keep<.5){ vC=vec3(0.); gl_Position=vec4(0.,0.,-9.,1.); return; } vec4 mk=texture(uMisc,muv(r)); float an=aB.w*39.+kr*17.; float q=fract(aB.w*7.3+hh.x);
  float sc=uLS*(.7+.6*q)*keep; vec3 p=position*sc; p.y=position.y*sc*(.25+.9*q)+position.z*sc*(q-.5)*.5; float c=cos(an),s=sin(an); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); float gy=textureLod(uHgt,muv(r),0.).r; vP=vec3(r.x,gy+.012+.05*mk.g*fract(q*5.),r.y)+p; for(int i=0;i<6;i++){ vec2 dd=r-uBend[i].xy; float l=length(dd); vP.y+=0.*l; }
  vN=normalize(vec3((q-.5)*.8+position.x*.5*c,1.,(kr-.5)*.8+position.x*.5*s)); vC=mix(uLeafA,uLeafB,clamp(fract(aB.w*3.7+hh.y)*1.2-.1,0.,1.))*(.45+.8*q); vC=mix(vC,vec3(.12,.06,.028),step(.72,fract(aB.w*11.))*.8); vA=mk.r; { Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.7; s.spec=.22; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); float um=length(vec3(uShM[0][0],uShM[1][0],uShM[2][0])); float sh=shadeSoft(vP,um*.055)*cloudAt(vP.xz); vec3 c=sunlit(s,normalize(uCam-vP),sh)+vC*lamps(vP,vec3(0.,1.,0.),.4)*mix(1.,vA,.5); vC=fog(c,vP); } gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Wd="in vec3 vC; void main(){ oCol=vec4(vC,1.); }",zv=Is+"in vec3 position; out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Hv=Is.replace("muv(","muv2(")+`uniform sampler2D uWat; uniform sampler2DArray uG,uGn; uniform vec4 uWater,uFlow; uniform float uFoam; uniform vec4 uFall; uniform vec3 uWaterC,uWaterK; in vec3 vP;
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
  vec3 c=under*(1.-F)+env*F+spec; c=mix(c,fc,foam*.62); float a=smoothstep(0.,.06,dep); oCol=vec4(fog(c,vP),a); }`,Vv="in vec3 position; in vec3 normal; in vec2 uv; out vec3 vP; out vec3 vN; out vec2 vU; void main(){ vP=position; vN=normal; vU=uv; float k=sin(uv.y*3.1-uTime*3.+uv.x*2.); vP+=normal*k*.02; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",Wv=`uniform sampler2D uWat; uniform vec3 uWaterC; uniform float uFW; uniform vec4 uWater; float uvEdge(float x){ float n=texture(uNoise,vec2(x*.7,uTime*.03)).g; return smoothstep(.0,.28,x+n*.18-.05)*smoothstep(.0,.28,uFW-x+n*.18-.05); } in vec3 vP; in vec3 vN; in vec2 vU;
void main(){ vec3 N=normalize(vN); float st=1.-smoothstep(.35,.85,N.y); float sp=mix(.35,1.,st); float t=uTime; vec2 q=vec2(vU.x*.55,vU.y*.10); // uv in metres: x across, y down the flow
  float a=texture(uWat,q*vec2(1.,1.)+vec2(.0,-t*.17)).b, b=texture(uWat,q*vec2(2.3,1.6)+vec2(.37,-t*.29)).b, c2=texture(uNoise,vec2(vU.x*.9,vU.y*.05-t*.11)).g, d=texture(uNoise,vec2(vU.x*2.6+.4,vU.y*.09-t*.21)).b; float str=c2*.55+d*.45; float fine=texture(uNoise,vec2(vU.x*1.3+.2,vU.y*.021-t*.055)).r; float white=smoothstep(.26,.74,str*.8+fine*.24+.22*(a-.4)+.14*(b-.4)+st*.14-.04)*(.72+.28*b); float e=min(vU.x,1.)*0.; 
  float ed=uvEdge(vU.x); float al=clamp(mix(.62,.94,white),0.,1.)*ed; { float bn=texture(uNoise,vec2(vP.x*.55,uTime*.21)).g*.55+texture(uNoise,vec2(vP.x*1.7,uTime*.37)).b*.35; al*=smoothstep(.02,.16+.75*bn,vP.y-uWater.x); white=max(white,smoothstep(.95,.1,vP.y-uWater.x)); } vec3 n=normalize(N+vec3((a-.5)*.7,(b-.4)*.5,(c2-.5)*.4)); vec3 v=normalize(uCam-vP); float sh=shadowAt(vP,N)*cloudAt(vP.xz); vec3 amb=ambient(vec3(0.,1.,0.)); vec3 li=uSunCol*sh*(.35+.65*max(dot(n,uSunDir),0.))*.8+amb*1.05; vec3 body=uWaterC*2.2*(uSunCol*sh*.35+amb)+pow(1.-max(dot(n,v),0.),4.)*envCol(reflect(-v,n),.1)*.6; vec3 h=normalize(uSunDir+v); vec3 col=mix(body,vec3(.80,.86,.88)*li*.62,white)+uSunCol*sh*pow(max(dot(n,h),0.),90.)*.5; oCol=vec4(fog(col,vP),al); }`,Xr=`in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; in vec4 aM; 
#ifdef INST
in mat4 aX; in vec4 aT;
#endif
uniform float uWin; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out vec3 vM; out float vE; out float vH;
void main(){ vec3 p=position,n=normal; vH=p.y; vE=0.;
#ifdef INST
  p=(aX*vec4(p,1.)).xyz; n=mat3(aX)*n; vE=aT.w; vC=vec4(color.rgb*aT.rgb,color.a);
#else
  vC=color;
#endif
  if(aM.w>0.&&aM.w<200.){ vec3 w=windAt(p); float k=aM.w/100.; p.xz+=w.xz*k*.42; p.z+=k*(.05*sin(uTime*2.3+p.x*3.1+p.y*2.)+.02*sin(uTime*5.1+p.x*7.)); p.y+=k*length(w.xz)*.05; }
  vP=p; vN=n; vU=uv; vM=aM.xyz; vE+=aM.w==200.?uWin:aM.w>200.?(aM.w-199.)/55.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Ml=`uniform sampler2DArray uB,uBn; uniform sampler2D uSign,uMisc; uniform float uGlow; uniform vec4 uMap; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in vec3 vM; in float vE; in float vH;
uniform vec4 uRf[2]; uniform vec2 uRk[2]; uniform float uWin;
void main(){ float lift=0.;
  #ifndef INST
  for(int i=0;i<2;i++) if(uRk[i].y>0.&&vP.x>uRf[i].x&&vP.z>uRf[i].y&&vP.x<uRf[i].z&&vP.z<uRf[i].w){ lift=uRk[i].y; if(vP.y>uRk[i].x&&ign(gl_FragCoord.xy)<lift*1.01) discard; } // the whole roof comes off the house he walks behind
  #endif
  if(lift<.5) seeThrough(vP,1.02); vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.); vec3 a=vec3(1.); vec3 n=N; float r=vM.y/255.,ao=1.; float L=vM.x; if(L<31.5){ float pl=step(abs(L-2.),.4)*3.; vec4 c=texture(uB,vec3(vU,L),pl),q=texture(uBn,vec3(vU,L),pl); a=c.rgb*c.rgb; if(pl>0.) a*=.90+.20*texture(uNoise,vU*2.7).b; n=nmap(N,vP,vU,(q.rg*2.-1.)*.95); r=clamp(q.b*vM.y/128.,.12,1.); ao=q.a; } else if(L<33.5){ vec4 c=texture(uSign,vU); a=c.rgb*c.rgb; } else { vec2 nq=abs(N.y)>.45?vP.xz:abs(N.x)>.6?vP.zy:vP.xy; a*=1.+(texture(uNoise,nq*.55).b-.5)*.36+(texture(uNoise,nq*1.9+.37).g-.5)*.26; } a*=vC.rgb*2.; if(L>=33.5||L<31.5) a*=mix(1.,.86+.28*texture(uNoise,vec2(vP.x+vP.z,vP.y)*.13).g,1.);
  #ifndef INST
  float g=smoothstep(.55,.0,vP.y+(texture(uNoise,vP.xz*.6).g-.5)*.5); if(vM.x<31.5&&N.y<.6) a*=mix(vec3(1.),vec3(.62,.60,.52),g*.8); // rising damp and dirt
  #endif
  float wet=uWet*smoothstep(.2,.9,N.y); r=mix(r,.25,wet*.7); a*=1.-.35*wet;
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=max(r,.08); s.metal=vM.z/255.; s.ao=ao*vC.a; s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); c+=a*(uHor*.55+uSky*.35+uSunCol*.05+vec3(1.,.56,.26)*uWin*1.9)*lift*ao*vC.a; if(vE>0.){ float fl=.86+.14*sin(uTime*9.+vP.x*3.+vP.z*2.)*sin(uTime*5.3+vP.z*4.); c+=a*vec3(1.,.60,.26)*vE*fl*uGlow; } oCol=vec4(fog(c,vP),gMark); }`,Il=class{constructor(t){this.e=t,this.scene=new Fi,this.shs=[0,1,2].map(()=>{let e=new ln;return e.matrixWorldAutoUpdate=!1,e.userData.n=0,e}),this.groups=[],this.mats={},this.flora=t.flora}hAt(t,e){let i=this.map;if(!i)return 0;let n=(t+i.margin*Ms)/.4-.25,r=(e+i.margin*Ms)/.4-.25,a=Math.max(0,Math.min(this.nx-2,Math.floor(n))),l=Math.max(0,Math.min(this.ny-2,Math.floor(r))),c=Math.min(1,Math.max(0,n-a)),o=Math.min(1,Math.max(0,r-l)),h=this.wf,u=this.nx,f=l*u+a;return(h[f]*(1-c)+h[f+1]*c)*(1-o)+(h[f+u]*(1-c)+h[f+u+1]*c)*o}build(t){this.dispose(),this.pk=t;let e=this.map=t.meta.map,i=this.e;Nt.uSeason.value.w=e.id==="spring"?1:0,Nt.uShZ.value={castle:33.2*Ms,fortress:14*Ms}[e.id]||-1e9,mt.uShP.value.w=Nt.uShZ.value,this.rfI=null;for(let R of Nt.uRk.value)R.set(0,0);let[n,r]=e.grid,[a,l]=e.fine;this.nx=n,this.ny=r;let c=t.arr(t.meta.hgt),[o,h]=e.hr,u=this.hf=new Float32Array(n*r);for(let R=0;R<u.length;R++)u[R]=o+c[R]/65535*(h-o);let f=t.arr(t.meta.wlk),[d,p]=e.wr,g=this.wf=new Float32Array(n*r);for(let R=0;R<g.length;R++)g[R]=d+f[R]/65535*(p-d);let A=-e.margin*Ms;Nt.uMap.value.set(A,A,1/(a*.2),1/(l*.2));let m=new Uint16Array(n*r);for(let R=0;R<m.length;R++)m[R]=ma.toHalfFloat(u[R]);let x=(R,I,U,V,H)=>{let O=new _n(R,I,U,V,H);return O.minFilter=O.magFilter=we,O.wrapS=O.wrapT=Ti,O.needsUpdate=!0,this.tex.push(O),O};this.tex=[],Nt.uHgt.value=x(m,n,r,Pi,We),Nt.uMisc.value=x(t.arr(t.meta.misc),n,r,Re,Wt),Nt.uW0.value=x(t.arr(t.meta.w0),a,l,Re,Wt),Nt.uW1.value=x(t.arr(t.meta.w1),a,l,Re,Wt);let y=[.3,.34,.42,.36,.34,.42,.32,.3,.36,.3,.32,.28],v=e.layers.map(R=>R);for(;v.length<8;)v.push(0);Nt.uLay.value=new Int32Array(v),Nt.uLayS.value=new Float32Array(v.map(R=>y[R]));let E=new Float32Array(n*r*3),S=new Int8Array(n*r*4);for(let R=0,I=0;R<r;R++)for(let U=0;U<n;U++,I++){E[I*3]=A+(U*2+.5)*.2,E[I*3+1]=u[I],E[I*3+2]=A+(R*2+.5)*.2;let V=u[R*n+Math.max(0,U-1)]-u[R*n+Math.min(n-1,U+1)],H=u[Math.max(0,R-1)*n+U]-u[Math.min(r-1,R+1)*n+U],O=127/Math.hypot(V,.8,H);S[I*4]=V*O,S[I*4+1]=.8*O,S[I*4+2]=H*O}let _=new Le(E,3),C=new Le(S,4,!0),F=this.m("terr",()=>Oe({v:Tv,f:Bv,u:Nt,defs:"#define TQ "+i.Q.tq+`
#define GK 1.
`,shq:i.Q.shq})),T=this.m("terrD",()=>Hi({v:"in vec3 position; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }"})),D=48;this.tg=[],this.tm=F,this.tc=this.m("terrC",()=>Oe({v:Dv,f:Fv,vlit:!0,u:Object.assign({},Nt,Cl),shq:i.Q.shq})),this.gc||(this.gc=new wl(i,Rv)),this.gc.clear();for(let R=0;R<r-1;R+=D)for(let I=0;I<n-1;I+=D){let U=[],V=1e9,H=-1e9,O=Math.min(r-1,R+D),Q=Math.min(n-1,I+D);for(let ht=R;ht<O;ht++)for(let q=I;q<Q;q++){let rt=ht*n+q;U.push(rt,rt+n,rt+1,rt+1,rt+n,rt+n+1),V=Math.min(V,u[rt]),H=Math.max(H,u[rt])}let W=new Ke;W.setAttribute("position",_),W.setAttribute("normal",C),W.setIndex(U);let X=new Fa(E[(R*n+I)*3],V,E[(R*n+I)*3+2]),lt=new Fa(E[(O*n+Q)*3],H,E[(O*n+Q)*3+2]);W.boundingSphere=new vn(X,lt).getBoundingSphere(new cn),this.tg.push(this.add(W,F,T,1))}for(let R of t.meta.static||[])this.add(t.geo(R),this.m("arch",()=>Oe({v:Xr,f:Ml,u:Nt,shq:i.Q.shq,side:Ae})),this.m("archD",()=>Hi({v:Xr,u:Nt,side:Ae})),-3,!1);this.hi=t.meta.hi?this.add(t.geo("hi"),this.m("archHi",()=>Oe({v:Xr,f:Ml,u:Nt,shq:i.Q.shq,side:zi})),null,0,!1):null,this.hi&&(this.hi.visible=!1),this.buildFlora(t),Nt.uLeaf.value=t.meta.leaf?x(t.arr(t.meta.leaf),n,r,Pi,Wt):null,this.buildGrass(),this.buildLitter(t),this.buildWater(t),this.buildFall(t),this.shs.forEach(R=>{R.userData.n=0}),this.shNew=!0;let L=R=>{let I=R.d.geometry,U=(I.index?I.index.count:0)/3,V=I.getAttribute("aI0");return V?U*Math.min(V.count,14):U*.5};for(let R of this.groups.filter(I=>I.d).sort((I,U)=>L(U)-L(I))){let I=this.shs.reduce((U,V)=>U.userData.n<=V.userData.n?U:V);I.add(R.d),I.userData.n+=L(R)}}ground(t){if(this.gOn!==t){this.gOn=t;for(let e of this.tg)e.material=t?this.tc:this.tm}}m(t,e){return this.mats[t]||(this.mats[t]=e())}add(t,e,i,n=0,r=!0){let a=new pe(t,e);a.renderOrder=n,a.matrixAutoUpdate=!1,this.scene.add(a);let l=null;return i&&(l=new pe(t,i),l.matrixAutoUpdate=!1),this.groups.push({a,d:l,g:r?t:null}),a}buildFlora(t){this.sp=[];let e=this.flora,i=r=>{if(r.userData.srt)return r;r.userData.srt=1;let a=r.index,l=r.attributes.position;if(!a)return r;let c=a.count/3,o=new Float32Array(c),h=Array.from({length:c},(f,d)=>d);for(let f=0;f<c;f++){let d=0,p=0,g=0;for(let A=0;A<3;A++){let m=a.getX(f*3+A);p+=l.getX(m),d+=l.getY(m),g+=l.getZ(m)}o[f]=d+.6*Math.hypot(p,g)}h.sort((f,d)=>o[d]-o[f]);let u=new a.array.constructor(a.count);return h.forEach((f,d)=>{for(let p=0;p<3;p++)u[d*3+p]=a.array[f*3+p]}),r.setIndex(new Le(u,1)),r},n={cedar:[[.92,.98,.92],[1.12,1.06,.8],.55],pine:[[.86,.98,.86],[1.12,1.08,.86],.45],momiji:[[1,1,1],[1.12,1.15,1],1],oak:[[.95,1,.9],[1.2,1.02,.85],.9],green:[[.9,1,.85],[1.15,1.1,.8],.8],sakura:[[1,.97,.98],[1.02,1,1],.7],bamboo:[[.95,1.02,.8],[1.15,1.08,.85],.9],shrub:[[.8,.9,.75],[1.15,1.05,.8],.6],azalea:[[.8,.95,.75],[1,1,.8],.5],fern:[[.7,.82,.55],[1.1,.95,.6],.8],susuki:[[1,.95,.85],[1.1,1.02,.9],.8],lily:[[1,1,1],[1.05,1,1],.6]};for(let r in t.meta.inst){let[a,l]=t.meta.inst[r],c=(x=>{let y=Array.from({length:l},(E,S)=>S).sort((E,S)=>x[S*8+2]-x[E*8+2]),v=new Float32Array(l*8);return y.forEach((E,S)=>v.set(x.subarray(E*8,E*8+8),S*8)),v})(t.arr(a)),o=r.replace(/\d+$/,""),h=[],u=this.e.q<2&&(this.e.q?/^(fern|lily|susuki)/:/^(fern|lily|susuki|rs)/).test(r),f=(x,y,v,E)=>{let S=new xi;for(let D in x.attributes)S.setAttribute(D,x.attributes[D]);S.setIndex(x.index);let _=new je(new Float32Array(l*4),4),C=new je(new Float32Array(l*4),4),F=new je(new Float32Array(l),1);F.setUsage($e),S.setAttribute("aF",F),_.setUsage($e),C.setUsage($e),S.setAttribute("aI0",_),S.setAttribute("aI1",C),S.instanceCount=0;let T=this.add(S,y,u?null:v);T.frustumCulled=!1,this.groups[this.groups.length-1].d&&(this.groups[this.groups.length-1].d.frustumCulled=!1),h.push({ig:S,b0:_,b1:C,b2:F})};if(/^(rk|rs|bo|rf|cl)/.test(r)){let x=e.geo(r);if(!x)continue;f(x,this.m("rock",()=>Oe({v:Vd,f:kv,u:Nt,shq:this.e.Q.shq})),this.m("rockD",()=>Hi({v:Vd,u:Nt}))),this.sp.push({src:c,n:l,parts:h,r:x.userData.r,h:x.userData.h});continue}let d=e.geo(r+"_w"),p=e.geo(r+"_l"),g=p&&i(p),A=(g||d).userData.h,m=n[o]||[[1,1,1],[1,1,1],.5];d&&f(d,this.m("wood"+r,()=>Oe({v:zd,f:Ov,shq:this.e.Q.shq,u:Object.assign({uTree:{value:A},uBark:{value:d.userData.layer}},Nt)})),this.m("woodD"+r,()=>Hi({v:Hd(zd),u:{uTree:{value:A},uShZ:Nt.uShZ}}))),g&&f(g,this.m("leaf"+r,()=>Oe({v:Qd,f:Nv,vlit:!0,shq:this.e.Q.shq,side:Ae,a2c:!0,u:Object.assign({uTree:{value:A},uTintA:{value:new Fa(...m[0])},uTintB:{value:new Fa(...m[1])},uTrans:{value:m[2]},uSpr:{value:/^(shrub|azalea)/.test(r)?1:0}},Nt)})),this.m("leafD"+r,()=>Hi({v:Lv+Hd(Qd),f:Uv,side:Ae,u:{uTree:{value:A},uFol:Nt.uFol,uShZ:Nt.uShZ}}))),this.sp.push({src:c,n:l,parts:h,r:(g||d).userData.r,h:A,tree:A>2||o==="bamboo",fd:new Float32Array(l),ix:new Int32Array(l),k:0,on:0})}this.lastC=null}cull(t,e,i){if(!i&&this.lastC&&this.lastC.distanceToSquared(e)<.64)return;this.lastC=(this.lastC||new Fa).copy(e);let n=new cn,r=mt.uSunDir.value,a=this.lane,l=a?a[2]-a[0]:0,c=a?a[3]-a[1]:0,o=l*l+c*c+1e-6;for(let h of this.sp){let u=0,f=h.src;for(let d=0;d<h.n;d++){let p=d*8,g=f[p+4];if(a&&!h.tree&&h.h*g>.45){let x=Math.min(1,Math.max(0,((f[p]-a[0])*l+(f[p+2]-a[1])*c)/o));if(Math.hypot(f[p]-a[0]-l*x,f[p+2]-a[1]-c*x)<.35+.15*x+h.r*g*.8+(h.h*g>1?.55*Math.min(1,x*3):0))continue}let A=h.h*g*.5;n.center.set(f[p],f[p+1]+A,f[p+2]),n.radius=Math.hypot(A,h.r*g)+1;let m=t.intersectsSphere(n);if(!m){let x=Math.min(14,h.h*g/Math.max(.25,r.y));n.center.set(f[p]-r.x*x*.5,f[p+1]+A-r.y*x*.5,f[p+2]-r.z*x*.5),n.radius=x*.5+h.r*g,m=h.h>1.2&&t.intersectsSphere(n)}if(m){for(let x of h.parts){let y=x.b0.array,v=x.b1.array,E=u*4;y[E]=f[p],y[E+1]=f[p+1],y[E+2]=f[p+2],y[E+3]=f[p+3],v[E]=g,v[E+1]=f[p+5],v[E+2]=f[p+6],v[E+3]=f[p+7],h.fd&&(x.b2.array[u]=h.fd[d])}h.ix&&(h.ix[u]=d),u++}}h.k=u;for(let d of h.parts)d.ig.instanceCount=u,d.b0.clearUpdateRanges(),d.b1.clearUpdateRanges(),d.b0.addUpdateRange(0,u*4),d.b1.addUpdateRange(0,u*4),d.b0.needsUpdate=d.b1.needsUpdate=!0,h.fd&&(d.b2.needsUpdate=!0)}for(let h of[this.gr,this.lt]){if(!h)continue;let u=h.S,f=0,d=Math.round(e.x/u),p=Math.round(e.z/u),g=h.nx,A=h.nz;for(let m=-A;m<=A;m++)for(let x=-g;x<=g;x++){let y=(d+x)*u,v=(p+m)*u;if(n.center.set(y+u/2,this.hAt(y+u/2,v+u/2),v+u/2),n.radius=u,!!t.intersectsSphere(n)&&(h===this.gr?this.hasGrass(y,v,u):this.hasLeaf(y,v,u))&&(h.o.array[f*2]=y,h.o.array[f*2+1]=v,f++,f>=h.max))break}h.ig.instanceCount=f,h.o.needsUpdate=!0}}lift(t,e,i,n,r,a,l){let c=this.pk&&this.pk.meta.roofs;if(!c)return;let o=Nt.uRf.value,h=Nt.uRk.value,u=-1;if(t)for(let f=0;f<c.length&&u<0;f++){let d=c[f],p=d[4]+1.9;for(let[g,A,m,x,y,v]of[[d[0]+.5,d[1]+.5,d[2]-.5,d[3]-.5,d[4]+1.25,p],[d[0]+1.1,d[1]+1.1,d[2]-1.1,d[3]-1.1,0,d[4]+1.4]]){let E=0,S=1,_=(C,F,T,D)=>{if(Math.abs(F)<1e-6){(C<T||C>D)&&(E=2);return}let L=(T-C)/F,R=(D-C)/F;E=Math.max(E,Math.min(L,R)),S=Math.min(S,Math.max(L,R))};if(_(e,r.x-e,g,m),_(i,r.y-i,y,v),_(n,r.z-n,A,x),E<=S){u=f;break}}}u<0?this.rfT=Math.max(0,(this.rfT||0)-a):this.rfT=.35;for(let f=0;f<2;f++){let d=this.rfI&&this.rfI[f],p=d!=null&&d>=0&&(d===u||u<0&&this.rfT>0&&d===this.rfH)?1:0,g=h[f].y+(p?1:-1)*a*4.5;g=l?p:Math.min(1,Math.max(0,g)),h[f].y=g}if(this.rfI=this.rfI||[-1,-1],u>=0&&(this.rfH=u,!this.rfI.includes(u))){let f=h[0].y<=h[1].y?0:1,d=c[u];this.rfI[f]=u,o[f].set(d[0],d[1],d[2],d[3]),h[f].set(d[4],l?1:0)}}fade(t,e,i,n){for(let r of this.sp){if(!r.tree)continue;let a=0,l=r.src;for(let c=0;c<r.k;c++){let o=r.ix[c],h=o*8,u=l[h+4],f=r.h*u,d=r.r*u,p=l[h],g=l[h+1],A=l[h+2],m=0;for(let v=0;v<t.length;v+=4){let E=t[v],S=t[v+1],_=t[v+2],C=e.y-S,F=Math.max(.02,(g+f*.16-S)/C),T=Math.min(1,(g+f-S)/C);if(T<=F)continue;let D=E+(e.x-E)*F,L=_+(e.z-_)*F,R=(e.x-E)*(T-F),I=(e.z-_)*(T-F),U=Math.min(1,Math.max(0,((p-D)*R+(A-L)*I)/(R*R+I*I+1e-6))),V=Math.hypot(p-D-R*U,A-L-I*U),H=d*.98+.75+(r.fd[o]>.5?.55:0);if(V<H&&t[v+3]>.3){m=1;break}}let x=r.fd[o];if(x===m)continue;let y=n?m:x+(m-x)*(1-Math.exp(-i*(m>x?8:3.2)));Math.abs(y-m)<.004&&(y=m),r.fd[o]=y;for(let v of r.parts)v.b2.array[c]=y;a=1}if(a)for(let c of r.parts)c.b2.clearUpdateRanges(),c.b2.addUpdateRange(0,r.k),c.b2.needsUpdate=!0}}hasGrass(t,e,i){let n=this.pk.arr(this.pk.meta.misc),r=this.map,a=l=>Math.round((l+r.margin*Ms)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),h=a(e+l);if(o>=0&&h>=0&&o<this.nx&&h<this.ny&&n[(h*this.nx+o)*4+1]>12)return!0}return!1}hasLeaf(t,e,i){let n=this.leaf,r=this.map,a=l=>Math.round((l+r.margin*Ms)/.4);for(let l=0;l<=i;l+=.8)for(let c=0;c<=i;c+=.8){let o=a(t+c),h=a(e+l);if(o>=0&&h>=0&&o<this.nx&&h<this.ny&&n[h*this.nx+o]>6)return!0}return!1}buildGrass(){let t=this.e.Q;if(!t.grass){this.gr=null;return}let e=2.4,i=9,n=Math.round(t.grass*e*e/i),r=2,a=[],l=[],c=[],o=[],h=7,u=()=>(h=h*16807%2147483647)/2147483647,f=0,d=[];for(let x=0;x<n;x++){let y=null,v=-1;for(let E=0;E<6;E++){let S=u()*e,_=u()*e,C=9;for(let F of d){let T=Math.min(Math.abs(S-F[0]),e-Math.abs(S-F[0])),D=Math.min(Math.abs(_-F[1]),e-Math.abs(_-F[1]));C=Math.min(C,T*T+D*D)}C>v&&(v=C,y=[S,_])}d.push(y)}for(let x of d){let y=u(),v=.55+.55*u();for(let E=0;E<i;E++){let S=u()*6.283,_=Math.sqrt(u())*.115,C=Math.cos(S)*_,F=Math.sin(S)*_,T=u(),D=u(),L=(I,U)=>{a.push(I,U,0),l.push(C,F,T,D),c.push(x[0],x[1],y,v)};for(let I=0;I<r;I++){let U=I/r;L(-1,U),L(1,U)}L(0,1);for(let I=0;I<r-1;I++){let U=f+I*2;o.push(U,U+1,U+2,U+1,U+3,U+2)}let R=f+(r-1)*2;o.push(R,R+1,R+2),f+=r*2+1}}let p=new xi;p.setAttribute("position",new De(a,3)),p.setAttribute("aB",new De(l,4)),p.setAttribute("aK",new De(c,4)),p.setIndex(o);let g=420,A=new je(new Float32Array(g*2),2);A.setUsage($e),p.setAttribute("aO",A),p.instanceCount=0;let m=this.add(p,this.m("grass",()=>Oe({v:Gv,f:Wd,vlit:!0,side:Ae,shq:0,u:Object.assign({uGH:{value:.27},uGS:{value:e},uGW:{value:Math.min(1.9,Math.sqrt(170/t.grass))}},Nt)})),null);m.frustumCulled=!1,this.gr={ig:p,o:A,S:e,nx:9,nz:9,max:g}}buildLitter(t){if(this.lt=null,!t.meta.leaf||!(this.leaf=t.arr(t.meta.leaf)).some(g=>g>8))return;let i=2.4,n=Math.round([34,60,95,120][this.e.q??2]*i*i),r=11,a=()=>(r=r*16807%2147483647)/2147483647,l=[],c=[],o=[],h=[[0,0,-1],[-.52,.16,-.1],[.52,.16,-.1],[0,.02,1]];for(let g=0;g<n;g++){let A=[a()*i,a()*i,a(),a()];for(let x of h)l.push(...x),c.push(...A);let m=g*4;o.push(m,m+1,m+3,m,m+3,m+2)}let u=new xi;u.setAttribute("position",new De(l,3)),u.setAttribute("aB",new De(c,4)),u.setIndex(o);let f=420,d=new je(new Float32Array(f*2),2);d.setUsage($e),u.setAttribute("aO",d),u.instanceCount=0;let p=this.add(u,this.m("litter",()=>Oe({v:Qv,f:Wd,vlit:!0,side:Ae,shq:0,u:Object.assign({uGS:{value:i},uLS:this.uLS=this.uLS||{value:.042}},Nt)})),null);p.frustumCulled=!1,this.lt={ig:u,o:d,S:i,nx:9,nz:9,max:f}}buildWater(t){let e=t.arr(t.meta.misc),i=this.nx,n=this.ny,r=Nt.uWater.value.x,a=-this.map.margin*Ms,l=[],c=[],o=new Int32Array(i*n).fill(-1),h=(d,p)=>{let g=p*i+d;return o[g]<0&&(o[g]=l.length/3,l.push(a+(d*2+.5)*.2,r,a+(p*2+.5)*.2)),o[g]},u=2;for(let d=0;d+u<n;d+=u)for(let p=0;p+u<i;p+=u){let g=0;for(let v=0;v<=u;v++)for(let E=0;E<=u;E++)e[((d+v)*i+p+E)*4+3]>6&&this.hf[(d+v)*i+p+E]<r+.05&&(g=1);if(!g)continue;let A=h(p,d),m=h(p+u,d),x=h(p,d+u),y=h(p+u,d+u);c.push(A,x,m,m,x,y)}if(this.water=null,this.uFoam=this.uFoam||{value:.35},!c.length)return;let f=new Ke;f.setAttribute("position",new De(l,3)),f.setIndex(c),f.computeBoundingSphere(),this.uFlow=this.uFlow||{value:new Ot(0,1,.35,1)},this.water=this.add(f,this.m("water",()=>Oe({v:zv,f:Hv,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,u:Object.assign({uFlow:this.uFlow,uFoam:this.uFoam},Nt)})),null,2)}buildFall(t){this.fall=null,Nt.uFall.value.w=0;let e=t.meta.fall;if(!e)return;let[i,n,r,a]=e,l=(r-i)/2,c=[],o=[],h=[],u=[],f=14,d=[];for(let y=n-7;y<n-1;y+=.6)d.push(y);for(let y=n-1;y<=a+.35;y+=.1)d.push(y);let p=d.length,g=0,A=Nt.uWater.value.x,m=d.map(y=>{let v=0;for(let E=-2;E<=2;E++)v=Math.max(v===0?-9:v,this.hAt((i+r)/2+.35*Math.sin(y*.9)+E*l*.3,y));return v});for(let y=0;y<4;y++)for(let v=1;v<p-1;v++)m[v]=Math.max(m[v],(m[v-1]+m[v+1])/2);for(let y=0;y<p;y++){let v=d[y];y&&(g+=Math.hypot(v-d[y-1],m[y]-m[y-1]));let E=m[Math.max(0,y-1)],S=m[Math.min(p-1,y+1)],_=d[Math.min(p-1,y+1)]-d[Math.max(0,y-1)],C=Math.hypot(E-S,_),F=_/C,T=(E-S)/C,D=l*(.8+.16*Math.min(1,Math.max(0,(v-n)/(a-n))));for(let L=0;L<=f;L++){let R=L/f*2-1;c.push((i+r)/2+.35*Math.sin(v*.9)+R*D,Math.max(m[y]+.13*(1-R*R*.7),A+0),v+T*.05),o.push(R*.25,F,T),h.push((R+1)*l*.9,g)}}for(let y=0;y<p-1;y++)for(let v=0;v<f;v++){let E=y*(f+1)+v;u.push(E,E+f+1,E+1,E+1,E+f+1,E+f+2)}let x=new Ke;x.setAttribute("position",new De(c,3)),x.setAttribute("normal",new De(o,3)),x.setAttribute("uv",new De(h,2)),x.setIndex(u),x.computeBoundingSphere(),this.add(x,this.m("fall",()=>Oe({v:Vv,f:Wv,transparent:!0,depthWrite:!1,shq:this.e.Q.shq,side:Ae,u:Object.assign({uFW:{value:l*1.8}},Nt)})),null,3),this.fall={x:(i+r)/2+.1,z:a+.05,w:l*.9,y:A,z0:n},Nt.uFall.value.set(this.fall.x,this.fall.z,this.fall.w,1)}dispose(){this.gOn=null;for(let t of this.groups)if(this.scene.remove(t.a),t.d&&t.d.removeFromParent(),t.g){let e=t.g;e.isInstancedBufferGeometry&&(e.deleteAttribute("aI0"),e.deleteAttribute("aI1"),e.deleteAttribute("aF"))}this.groups=[];for(let t of this.tex||[])t.dispose();this.tex=[];for(let t in this.mats)this.mats[t].dispose();this.mats={},this.sp=[],this.gr=null}};var In=K,Xd=[{name:"Low",px:960*540,msaa:0,sm:1024,shq:0,tq:0,gpx:56,grass:40,bloom:4,rays:0,ao:0,parts:.5},{name:"Medium",px:1280*720,taa:1,msaa:4,sm:2048,shq:1,tq:0,gpx:88,grass:90,bloom:5,rays:10,ao:0,parts:.8},{name:"High",px:1920*1080,taa:1,msaa:4,sm:2048,shq:1,tq:1,gpx:128,grass:170,bloom:6,rays:14,ao:1,parts:1},{name:"Ultra",px:"ontouchstart"in window?2560*1440:3840*2160,taa:1,msaa:4,sm:4096,shq:1,tq:1,gpx:152,grass:240,bloom:6,rays:24,ao:1,parts:1}],qv="precision highp float; in vec3 position; out vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",$n=(s,t,e={})=>new En(Object.assign({glslVersion:Yn,vertexShader:qv,fragmentShader:`precision highp float; precision highp sampler2D; precision highp sampler2DShadow; in vec2 vU; out vec4 oCol;
`+s,uniforms:t,depthTest:!1,depthWrite:!1},e)),Yd=.7,Kv=.88,Ch=window.TT=window.TT||{},bl=class{constructor(t,e,i="assets3d/"){this.base=i,this.q=e,this.Q=Xd[e];let n=this.r=new vl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});n.autoClear=!1,n.outputColorSpace=Gn,n.info.autoReset=!1,n.shadowMap.enabled=!1,n.debug.checkShaderErrors=!!window.KG_DEV;let r=this.gl=n.getContext();this.att=[r.COLOR_ATTACHMENT0],this.att2=[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT],this.cam=new bi(28,16/9,2,140),this.focus=new In,this.ndcTmp=new In,this.fr=new Qn,this.scam=new Tr(-20,20,20,-20,1,90),this.scamN=this.scam.clone(),this.shF={f:new In(1e9,0,0),d:0,p:0,i:0},this.tri=new pe(new Ke().setAttribute("position",new Le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null),this.tri.frustumCulled=!1,this.fscene=new ln,this.fscene.add(this.tri),this.fcam=new zn,this.scale=1,this.pp={bloom:.55,bloomThr:1.1,expo:1,sat:1,contrast:1,tint:new In(1,1,1),shadowTint:new In(0,0,0),vig:.35,grain:.5,rays:1,dof:0,dofFocus:25,hurt:0,sneak:0,pause:0,fade:0,sharpen:.35,white:0},this.uNight={value:0},this.uKeep={value:new Ot},this.uZen={value:new Vt},this.uHz={value:new Vt},this.hook=[],this.sil=new Fi,this.sil.renderOrder=2,this.extra=new Fi,this.extraSh=new ln,this.extraSh.matrixWorldAutoUpdate=!1,this.fxs=new Fi,this.fxs.renderOrder=3,this.root=new ln,this.root.matrixWorldAutoUpdate=!1,this.root.add(this.extra,this.sil,this.fxs)}async load(t=()=>{}){let e=this.kt=new Zn().setTranscoderPath("vendor/basis/").detectSupport(this.r);e.setWorkerLimit(3);let i=0,n=62,r=()=>t(++i/n),a=async(T,D={})=>{let L=await(await fetch(this.base+T)).blob(),R=await createImageBitmap(L,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),I=new ii(R);return I.wrapS=I.wrapT=D.clamp?Ti:Yi,I.generateMipmaps=!0,I.minFilter=hi,I.magFilter=we,I.anisotropy=D.an||1,I.flipY=!1,I.premultiplyAlpha=!1,I.needsUpdate=!0,r(),I},l=["moss","dirt","litter","leaves","mud","gravel","burn","flag","river","rock","cobble","tan"],c=["plankdark","hinoki","plaster","thatch","reed","tile","tatami","mosswall","castle","bark","sakura","bamboo","rock","boards","linen","cedar"],o=this.q===0?1:0,h=async(T,D,L)=>{let R=await Promise.all(D.map((H,O)=>e.loadAsync(`${this.base}tex/${T}${String(O).padStart(2,"0")}_${H}_${L}.ktx2`).then(Q=>(r(),Q)))),I=[],U=R[0].mipmaps.length;for(let H=o;H<U;H++){let O=R[0].mipmaps[H],Q=O.data.byteLength,W=new Uint8Array(Q*R.length);R.forEach((X,lt)=>{let ht=X.mipmaps[H].data;W.set(new Uint8Array(ht.buffer,ht.byteOffset,ht.byteLength),lt*Q)}),I.push({data:W,width:O.width,height:O.height})}let V=new Gs(I,I[0].width,I[0].height,R.length,R[0].format,Wt);return V.wrapS=V.wrapT=Yi,V.minFilter=hi,V.magFilter=we,V.anisotropy=this.q>0?4:1,V.needsUpdate=!0,R.forEach(H=>H.dispose()),V},[u,f,d,p,g,A,m,x,y,v,E,S,_,C,F]=await Promise.all([a("noise.png"),a("water.png",{an:4}),a("foliage_c.webp",{clamp:1,an:4}),a("foliage_n.webp",{clamp:1,an:2}),a("chardet.png"),a("signs.webp",{clamp:1,an:4}),Cs(this.base+"props.kgp").catch(()=>null),Cs(this.base+"flora.kgp"),Cs(this.base+"clips.kgp"),Cs(this.base+"chars.kgp").catch(()=>null),Cs(this.base+"beasts.kgp"),h("g",l,"c"),h("g",l,"n"),h("b",c,"c"),h("b",c,"n")]);mt.uNoise.value=u,Nt.uWat.value=f,Nt.uFol.value=d,Nt.uSign.value=A,this.props=m,Nt.uFoln.value=p,Nt.uG.value=S,Nt.uGn.value=_,Nt.uB.value=C,Nt.uBn.value=F,this.flora=x,this.clips=y,this.chars=v,this.beasts=E,this.cdet=g,this.world=new Il(this),this.root.add(this.world.scene),e.dispose()}setQ(t){this.world&&this.world.gc&&(this.world.gc.dispose(),this.world.gc=null),this.q=t,this.Q=Xd[t],this.free(!0),this.mFin=null,this.resize(this.w,this.h,this.dpr),this.world&&this.world.pk&&this.world.build(this.world.pk)}free(t){for(let e of["rt","hA","hB","rtShaft","rtShaft2","rtAO","rtAO2","rtD","rtD2"].concat(t?["shRT","shA","shB"]:[]))this[e]&&(this[e].depthTexture&&this[e].depthTexture.dispose(),this[e].dispose(),this[e]=null);(this.bl||[]).forEach(e=>e.dispose()),this.bl=null}resize(t,e,i=1){this.w=t,this.h=e,this.dpr=i;let n=t*e*i*i,r=Math.min(1,Math.sqrt(this.Q.px/n))*this.scale,a=Math.max(64,Math.round(t*i*r)),l=Math.max(64,Math.round(e*i*r));this.r.setPixelRatio(1),this.r.setSize(a,l,!1),this.r.domElement.style.width=t+"px",this.r.domElement.style.height=e+"px",this.W=a,this.H=l,this.free();let c=We,o={type:c,format:Re,minFilter:we,magFilter:we,depthBuffer:!1},h=new ji(a,l,Li);this.rt=new Ue(a,l,{...o,depthBuffer:!0,samples:this.Q.msaa,depthTexture:h}),this.bl=[];let u=a,f=l;for(let d=0;d<this.Q.bloom;d++)u=Math.max(2,u>>1),f=Math.max(2,f>>1),this.bl.push(new Ue(u,f,o));if(this.hOk=0,this.Q.taa&&(this.hA=new Ue(a,l,o),this.hB=new Ue(a,l,o)),this.Q.rays&&(this.rtShaft=new Ue(a>>2,l>>2,o),this.rtShaft2=new Ue(a>>2,l>>2,o)),this.Q.ao){let d={...o,type:Wt,format:Re};this.rtAO=new Ue(a>>1,l>>1,d),this.rtAO2=new Ue(a>>1,l>>1,d)}if(this.rtD=new Ue(a>>1,l>>1,o),this.rtD2=new Ue(a>>1,l>>1,o),!this.shRT){let d=this.Q.sm,p=A=>{let m=new ji(d,d,Li);return A&&(m.compareFunction=Ia,m.minFilter=m.magFilter=we),new Ue(d,d,{depthTexture:m,depthBuffer:!0,format:Pi,type:Wt,minFilter:He,magFilter:He})};this.shRT=p(1),this.shA=p(0),this.shB=p(0),this.shF.f.set(1e9,0,0);let g=this.shRT.depthTexture;mt.uShadow.value=g}this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),mt.uRes.value.set(a,l),this.mFin||this.initPost(),this.uD.value=h,this.uF.px.value.set(1/a,1/l)}setCam(t,e,i,n,r){this.pitch=i,this.yaw=n;let a=this.cam,l=i*Math.PI/180,c=n*Math.PI/180;a.fov=r,a.position.set(t.x+Math.sin(c)*Math.cos(l)*e,t.y+Math.sin(l)*e,t.z+Math.cos(c)*Math.cos(l)*e),a.lookAt(t),a.near=Math.max(.3,e*.12),a.far=e*3.2+30,a.updateProjectionMatrix(),a.updateMatrixWorld(!0),this.focus.copy(t),this.dist=e,mt.uCam.value.copy(a.position),mt.uFog.value.z=e,this.fr.setFromProjectionMatrix(new de().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse))}project(t,e,i,n={}){let r=this.ndcTmp.set(t,e,i).project(this.cam);return n.x=r.x*.5+.5,n.y=.5-r.y*.5,n.z=r.z,n}fitShadow(t){let e=mt.uSunDir.value,i=this.cam,n=[],r=new In;for(let[A,m]of[[-1,-1],[1,-1],[-1,1],[1,1]]){r.set(A,m,.5).unproject(i).sub(i.position).normalize();let x=this.focus.y,y=r.y<-.05?(x-i.position.y)/r.y:this.dist*2;y=Math.min(y,this.dist*1.75),n.push(r.clone().multiplyScalar(y).add(i.position))}let a=new In;n.forEach(A=>a.add(A)),a.multiplyScalar(.25);let l=0;n.forEach(A=>l=Math.max(l,A.distanceTo(a))),l=Math.ceil((l+2.5)*2)/2,t.up.set(0,0,-1),t.position.copy(a).addScaledVector(e,45),t.lookAt(a),t.updateMatrixWorld(!0);let c=2*l/this.Q.sm,o=a.clone().applyMatrix4(t.matrixWorldInverse),h=o.x-Math.round(o.x/c)*c,u=o.y-Math.round(o.y/c)*c,f=new de().extractRotation(t.matrixWorld),d=new In(0,0,0).applyMatrix4(t.matrixWorldInverse),p=d.x-Math.round(d.x/c)*c,g=d.y-Math.round(d.y/c)*c;t.position.add(new In(p,g,0).applyMatrix4(f)),t.left=t.bottom=-l,t.right=t.top=l,t.near=1,t.far=90,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),t.userData.m=(t.userData.m||new de).set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0016,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),t.userData.px=c}shadows(){let t=this.r,e=this.world,i=this.shF,n=t.getContext(),r=()=>{mt.uShM.value.copy(this.scam.userData.m),mt.uShP.value.x=1/this.Q.sm,mt.uShP.value.y=Math.max(.03,this.scam.userData.px*1.6)},a=()=>{i.f.copy(this.focus),i.d=this.dist,i.p=this.pitch,i.y=this.yaw};if(t.setClearColor(16777215,1),i.f.distanceToSquared(this.focus)>6||Math.abs(i.d-this.dist)>2.5||Math.abs(i.p-this.pitch)>5||Math.abs(i.y-this.yaw)>5||e.shNew){e.shNew=!1,this.fitShadow(this.scam),t.setRenderTarget(this.shA),t.clear(!0,!0,!1);for(let h of e.shs)t.render(h,this.scam);r(),a(),i.i=0}else i.i===0&&(this.fitShadow(this.scamN),a()),t.setRenderTarget(this.shB),i.i===0&&t.clear(!0,!0,!1),t.render(e.shs[i.i],this.scamN),++i.i===e.shs.length&&(i.i=0,[this.shA,this.shB]=[this.shB,this.shA],[this.scam,this.scamN]=[this.scamN,this.scam],r());t.setRenderTarget(this.shRT);let l=this.Q.sm,c=t.properties,o=t.state;o.bindFramebuffer(n.READ_FRAMEBUFFER,c.get(this.shA).__webglFramebuffer),o.bindFramebuffer(n.DRAW_FRAMEBUFFER,c.get(this.shRT).__webglFramebuffer),n.blitFramebuffer(0,0,l,l,0,0,l,l,n.DEPTH_BUFFER_BIT,n.NEAREST),o.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.setRenderTarget(this.shRT),t.render(this.extraSh,this.scam)}initPost(){let t=this.pp,e={value:null},i=this.uD={value:null};this.mDown=$n("uniform sampler2D t; uniform vec2 px; uniform float thr; void main(){ vec3 a=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; vec3 b=texture(t,vU+px*vec2(-2.,0.)).rgb+texture(t,vU+px*vec2(2.,0.)).rgb+texture(t,vU+px*vec2(0.,2.)).rgb+texture(t,vU+px*vec2(0.,-2.)).rgb; vec3 c=a*.17+b*.05+texture(t,vU).rgb*.12; if(thr>0.){ c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); float k=max(l-thr*.5,0.); k=min(k,thr)*min(k,thr)/(2.*thr+1e-3); c*=max(k,l-thr)/max(l,1e-3); } oCol=vec4(c,1.); }",{t:e,px:{value:new $t},thr:{value:0}}),this.mUp=$n("uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture(t,vU).rgb*4.; c+=(texture(t,vU+px*vec2(-1.,0.)).rgb+texture(t,vU+px*vec2(1.,0.)).rgb+texture(t,vU+px*vec2(0.,1.)).rgb+texture(t,vU+px*vec2(0.,-1.)).rgb)*2.; c+=texture(t,vU+px*vec2(-1.,-1.)).rgb+texture(t,vU+px*vec2(1.,-1.)).rgb+texture(t,vU+px*vec2(-1.,1.)).rgb+texture(t,vU+px).rgb; oCol=vec4(c/16.*k,1.); }",{t:e,px:{value:new $t},k:{value:1}},{blending:Vs,transparent:!0});let n={value:new de};this.mShaft=$n(`uniform sampler2D d; uniform highp sampler2DShadow uShadow; uniform mat4 inv,uShM; uniform vec3 uCam,uSunDir; uniform float uTime; uniform vec4 uWind,uCloud; uniform sampler2D uNoise; uniform float n0; uniform vec2 yr; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
      void main(){ float z=texture(d,vU).r; vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); vec3 e=q.xyz/q.w; vec3 dir=e-uCam; float L=length(dir); dir/=L; float t0=max(0.,(yr.y-uCam.y)/min(dir.y,-1e-3)); float t1=min(L,(yr.x-uCam.y)/min(dir.y,-1e-3)); float a=0.; float w=0.; float j=ign(gl_FragCoord.xy); if(t1>t0){ for(float i=0.;i<n0;i++){ float t=mix(t0,t1,(i+j)/n0); vec3 p=uCam+dir*t; vec3 c=(uShM*vec4(p,1.)).xyz; float s=(c.z<1.&&all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.))))?texture(uShadow,c):1.; vec2 cp=p.xz-uSunDir.xz*(p.y/uSunDir.y); s*=uCloud.w>0.?holesAt(cp)*1.5:1.; float dn=.35+1.3*texture(uNoise,p.xz*.045+vec2(p.y*.06,0.)-uWind.xy*uTime*.012).g; float hf=exp(-max(p.y,0.)*.10); a+=s*dn*hf; w+=1.; } a=a/w*(t1-t0); } oCol=vec4(a*.1); }`,{d:i,inv:n,uShadow:mt.uShadow,uShM:mt.uShM,uCam:mt.uCam,uSunDir:mt.uSunDir,uTime:mt.uTime,uWind:mt.uWind,uCloud:mt.uCloud,uNoise:mt.uNoise,n0:{value:this.Q.rays},yr:{value:new $t(0,9)}}),this.mBlur=$n("uniform sampler2D t; uniform vec2 px; void main(){ vec4 c=texture(t,vU)*.204; c+=(texture(t,vU+px*1.407)+texture(t,vU-px*1.407))*.304; c+=(texture(t,vU+px*3.294)+texture(t,vU-px*3.294))*.094; oCol=c; }",{t:e,px:{value:new $t}}),this.mAO=$n(`uniform sampler2D d; uniform mat4 inv,vp; uniform vec3 uCam; uniform vec2 px; float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } vec3 wp(vec2 u){ vec4 q=inv*vec4(u*2.-1.,texture(d,u).r*2.-1.,1.); return q.xyz/q.w; }
      void main(){ vec3 p=wp(vU); vec3 a=wp(vU+vec2(px.x,0.))-p,a2=p-wp(vU-vec2(px.x,0.)),b=wp(vU+vec2(0.,px.y))-p,b2=p-wp(vU-vec2(0.,px.y)); if(dot(a2,a2)<dot(a,a)) a=a2; if(dot(b2,b2)<dot(b,b)) b=b2; vec3 n=normalize(cross(a,b)); float r0=.55; float D=distance(p,uCam); float rs=r0/(D*.5)*1.; float j=ign(gl_FragCoord.xy)*6.283; float o=0.; for(int i=0;i<10;i++){ float f=(float(i)+.5)/10.; float an=j+f*6.283*2.4; vec2 u=vU+vec2(cos(an),sin(an)*px.y/px.x)*rs*sqrt(f)*.5; vec3 v=wp(u)-p; float dd=dot(v,v); o+=max(0.,dot(v,n)/sqrt(dd+1e-4)-.12)*smoothstep(r0*r0*2.6,0.,dd); } o=1.-min(1.,o/10.*1.9); oCol=vec4(o,fract(D),0.,1.); }`,{d:i,inv:n,vp:{value:new de},uCam:mt.uCam,px:{value:new $t}}),this.mCoc=$n("uniform sampler2D t,d; uniform float n,f,foc,amt; void main(){ float z=texture(d,vU).r; float l=n*f/(f-z*(f-n)); float c=clamp((l-foc)/foc*amt,-1.,1.); vec3 k=min(texture(t,vU).rgb,vec3(12.)); oCol=vec4(k,c); }",{t:e,d:i,n:{value:1},f:{value:10},foc:{value:10},amt:{value:1}}),this.mBok=$n("uniform sampler2D t; uniform vec2 px; void main(){ vec4 a=texture(t,vU); float c0=a.a, k0=abs(c0), W=max(k0,.02), sp=0.; vec3 q=a.rgb*W; for(int i=1;i<30;i++){ float r=sqrt(float(i)/30.)*5.6; float an=float(i)*2.39996; vec4 s=texture(t,vU+vec2(cos(an),sin(an))*r*px); float ks=abs(s.a), bh=smoothstep(.0,.07,s.a-c0), w=mix(ks,min(ks,k0),bh); q+=s.rgb*w; W+=w; sp+=(1.-bh)*max(0.,-s.a); } float A=max(k0,sp/29.); oCol=vec4(q/W*A,A); }",{t:e,px:{value:new $t}}),this.uT={t:e,h:{value:null},d:i,inv:{value:new de},vp0:{value:new de},px:{value:new $t},jit:{value:new $t},k:{value:0}},this.mTaa=$n(`uniform sampler2D t,h,d; uniform mat4 inv,vp0; uniform vec2 px,jit; uniform float k;
      vec3 en(vec3 c){ c=clamp(c,vec3(0.),vec3(200.)); c=c/(1.+max(c.r,max(c.g,c.b))); return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 de(vec3 y){ vec3 c=vec3(y.x+y.y-y.z,y.x+y.z,y.x-y.y-y.z); c=max(c,0.); return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
      vec3 hist(vec2 u){ vec2 p=u/px, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f); vec2 w=w1+w2, q=(c+w2/w)*px, a=(c-1.)*px, b=(c+2.)*px; float s=w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y; return max((texture(h,vec2(q.x,a.y)).rgb*(w.x*w0.y)+texture(h,vec2(a.x,q.y)).rgb*(w0.x*w.y)+texture(h,q).rgb*(w.x*w.y)+texture(h,vec2(b.x,q.y)).rgb*(w3.x*w.y)+texture(h,vec2(q.x,b.y)).rgb*(w.x*w3.y))/s,0.); }
      void main(){ ivec2 I=ivec2(gl_FragCoord.xy), M=textureSize(t,0)-1; vec4 c0=texelFetch(t,I,0); vec3 m1=vec3(0.),m2=m1,a=m1; float W=0.,mk=c0.a;
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec4 s=texelFetch(t,clamp(I+ivec2(x,y),ivec2(0),M),0); vec3 e=en(s.rgb); m1+=e; m2+=e*e; vec2 o=vec2(x,y)-jit; float w=exp(-FW*dot(o,o)); a+=e*w; W+=w; mk=max(mk,s.a); }
        a/=W; m1/=9.; vec3 sd=sqrt(max(m2/9.-m1*m1,0.)); float z=texelFetch(d,I,0).r; z=min(z,min(min(texelFetch(d,clamp(I+ivec2(1,1),ivec2(0),M),0).r,texelFetch(d,clamp(I-ivec2(1,1),ivec2(0),M),0).r),min(texelFetch(d,clamp(I+ivec2(1,-1),ivec2(0),M),0).r,texelFetch(d,clamp(I+ivec2(-1,1),ivec2(0),M),0).r)));
        vec4 q=inv*vec4(vU*2.-1.,z*2.-1.,1.); q=vp0*vec4(q.xyz/q.w,1.); vec2 u=q.xy/q.w*.5+.5; float mv=length((u-vU)/px); float dyn=smoothstep(T0,T0+.3,mk)*mix(.35,1.,smoothstep(.1,.6,mv)); float b=k; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) b=0.; 
        if(b<=0.){ oCol=vec4(de(a),c0.a); return; } vec3 e=en(hist(u)); if(!(e.x>=0.&&e.x<=1.)) e=a; vec3 g=sd*GAM+.002; vec3 v=(e-m1)/g; float n=max(abs(v.x),max(abs(v.y),abs(v.z))); if(n>1.) e=m1+(e-m1)/n; b*=1.-dyn; oCol=vec4(de(mix(a,e,b)),c0.a); }`,this.uT,{defines:{FW:(Ch.f||7).toFixed(2),T0:(Ch.t||1.5).toFixed(2),GAM:(Ch.g||1.15).toFixed(2)}});let r=this.uF={t:{value:null},b:{value:null},sh:{value:null},ao:{value:null},dof:{value:null},d:i,px:{value:new $t(1/this.W,1/this.H)},uTime:mt.uTime,uSunCol:mt.uSunCol,k:{value:new Ot},g:{value:new Ot},tint:{value:t.tint},stint:{value:t.shadowTint},k2:{value:new Ot},k3:{value:new Ot},n:{value:1},f:{value:10},foc:{value:new $t(10,0)},uHeroS:mt.uHeroS,uNear:mt.uNear};this.mFin=$n(`uniform sampler2D t,b,sh,ao,dof,d; uniform vec2 px; uniform float uTime,n,f; uniform vec2 foc; uniform vec3 uSunCol,tint,stint; uniform vec4 k,g,k2,k3,uHeroS; uniform float uNear;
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
        c+=(h12(gl_FragCoord.xy+fract(uTime)*vec2(191.,73.))-.5)*g.z*.035*(1.-l*.6); c=mix(c,vec3(0.),g.w); c=mix(c,vec3(1.),k3.y); oCol=vec4(clamp(c,0.,1.),1.); }`,r,{defines:Object.assign({},this.Q.rays?{RAYS:1}:{},this.Q.ao?{AO:1}:{})})}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),e&&t!==this.mUp&&this.gl.invalidateFramebuffer(this.gl.FRAMEBUFFER,this.att),this.r.render(this.fscene,this.fcam)}drop(t,e){let i=this.gl,n=this.r.properties.get(t),r=e&&n.__webglMultisampledFramebuffer;r&&(this.r.state.bindFramebuffer(i.READ_FRAMEBUFFER,r),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,this.att2),this.r.state.bindFramebuffer(i.READ_FRAMEBUFFER,null))}mkSky(){let t=Oe({u:{uInv:{value:new de},uNight:this.uNight,uKeep:this.uKeep,uZen:this.uZen,uHz:this.uHz},v:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 a=uInv*vec4(position.xy,1.,1.); vD=a.xyz/a.w-uCam; gl_Position=vec4(position.xy,1.,1.); }",f:`in vec3 vD; uniform float uNight; uniform vec4 uKeep; uniform vec3 uZen, uHz;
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
        oCol=vec4(c,1.); }`,depthWrite:!1}),e=new Ke;e.setAttribute("position",new De([-1,-1,0,3,-1,0,-1,3,0],3)),this.skyM=new pe(e,t),this.skyM.frustumCulled=!1,this.skyS=new Fi,this.skyS.renderOrder=1,this.skyS.add(this.skyM),this.root.add(this.skyS)}render(t){let e=this.r,i=this.world,n=this.pp,r=this.Q;e.info.reset(),mt.uTime.value+=t,i.cull(this.fr,this.focus,!1);{let A=this.pitch>32&&this.dist>12.5;i.ground(A),A&&(i.gc.size(this.H/this.scale/(2*22.4*Math.tan(14*Math.PI/180))*jn),i.gc.update(this.cam,this.focus.y))}this.shadows();let a=mt.uFogCol.value;e.setRenderTarget(this.rt),e.setClearColor(new Vt(a.r,a.g,a.b),1),e.clear(!0,!0,!1);let l=this.pitch<34&&this.skyOn!==!1;l&&(this.skyS||this.mkSky(),this.skyM.material.uniforms.uInv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert()),this.skyS&&(this.skyS.visible=l);{let A=this.taa=r.taa&&!this.noT,m=this.cam,x=m.projectionMatrix.elements;if(this.vp=this.vp||new de,this.vp.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),A){let y=this.jn=((this.jn||0)+1)%8,v=(_,C)=>{let F=1,T=0;for(_++;_>0;_=Math.floor(_/C))F/=C,T+=F*(_%C);return T-.5},E=v(y,2)*(window.TT.j??Yd),S=v(y,3)*(window.TT.j??Yd);this.uT.jit.value.set(E,S),x[8]-=E*2/this.W,x[9]-=S*2/this.H}e.render(this.root,m),A&&(x[8]+=this.uT.jit.value.x*2/this.W,x[9]+=this.uT.jit.value.y*2/this.H)}this.drop(this.rt,1);let c=this.mShaft.uniforms.inv.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse).invert(),o=this.rt.texture;if(this.taa){let A=this.uT,m=!this.vp0||this.cut||this.focus.distanceToSquared(this.f0)>4||Math.abs(this.d0-this.dist)>3;this.cut=!1,this.vp0||(this.vp0=new de,this.f0=new In),A.t.value=o,A.h.value=this.hA.texture,A.inv.value.copy(c),A.vp0.value.copy(this.vp0),A.px.value.set(1/this.W,1/this.H),A.k.value=m||!this.hOk?0:window.TT.k??Kv,this.pass(this.mTaa,this.hB),[this.hA,this.hB]=[this.hB,this.hA],o=this.hA.texture,this.hOk=1,this.vp0.copy(this.vp),this.f0.copy(this.focus),this.d0=this.dist}if(r.rays&&n.rays>.001){this.mShaft.uniforms.yr.value.set(this.focus.y-1.2,this.focus.y+8),this.pass(this.mShaft,this.rtShaft);let m=this.mBlur.uniforms;m.t.value=this.rtShaft.texture,m.px.value.set(1/this.rtShaft.width,0),this.pass(this.mBlur,this.rtShaft2),m.t.value=this.rtShaft2.texture,m.px.value.set(0,1/this.rtShaft.height),this.pass(this.mBlur,this.rtShaft)}if(r.ao){let A=this.mAO.uniforms;A.inv.value.copy(c),A.px.value.set(1/this.W,1/this.H),this.pass(this.mAO,this.rtAO);let m=this.mBlur.uniforms;m.t.value=this.rtAO.texture,m.px.value.set(.8/this.rtAO.width,0),this.pass(this.mBlur,this.rtAO2),m.t.value=this.rtAO2.texture,m.px.value.set(0,.8/this.rtAO.height),this.pass(this.mBlur,this.rtAO)}if(n.dof>.01){let A=this.mCoc.uniforms;A.t.value=o,A.n.value=this.cam.near,A.f.value=this.cam.far,A.foc.value=n.dofFocus,A.amt.value=n.dof*3,this.pass(this.mCoc,this.rtD);let m=this.mBok.uniforms;m.t.value=this.rtD.texture,m.px.value.set(1/this.rtD.width,1/this.rtD.height).multiplyScalar(this.H/720),this.pass(this.mBok,this.rtD2)}let h=this.mDown.uniforms,u=this.mUp.uniforms,f=o,d=this.W,p=this.H;this.bl.forEach((A,m)=>{h.t.value=f,h.px.value.set(1/d,1/p),h.thr.value=m?0:n.bloomThr,this.pass(this.mDown,A),f=A.texture,d=A.width,p=A.height});for(let A=this.bl.length-1;A>0;A--)u.t.value=this.bl[A].texture,u.px.value.set(1/this.bl[A].width,1/this.bl[A].height),u.k.value=.9,this.pass(this.mUp,this.bl[A-1]);let g=this.uF;g.n.value=this.cam.near,g.f.value=this.cam.far,g.foc.value.set(n.dofFocus,n.dof*3),g.t.value=o,g.b.value=this.bl[0].texture,g.sh.value=this.rtShaft&&this.rtShaft.texture,g.ao.value=this.rtAO&&this.rtAO.texture,g.dof.value=this.rtD2.texture,g.px.value.set(1/this.W,1/this.H),g.k.value.set(n.expo,n.bloom/this.bl.length*2.2,n.vig,0),g.g.value.set(n.sat,n.contrast,n.grain,n.fade),g.k2.value.set(n.hurt,n.sneak,n.pause,n.rays*.03*(this.haze==null?1:this.haze)),g.k3.value.set(n.dof>.01?1:0,n.white,n.sharpen*(this.taa?1.4:1),.85),this.pass(this.mFin,null)}};var Bt=(s,t=1)=>{let e=new Vt(s);return e.multiplyScalar(t),e},un=(s,t)=>{let e=s*Math.PI/180,i=t*Math.PI/180;return new K(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i))},Xv={forest:{sun:un(-98,42),sunC:Bt("#ffd9a6",6.2),sky:Bt("#9dbbe8",1.5),hor:Bt("#cfc8ba",1.05),gnd:Bt("#7a6242",.62),fog:Bt("#c9bfae",.62),fd:[.0035,.16,.8],cloud:.22,rays:.8,expo:1.12,sat:1.02,con:1.04,tint:[1.02,1,.97],st:[.01,.004,.018],wind:[.86,.5,.55],gA:"#2c3614",gB:"#7f8036",moss:[.075,.085,.03,.5],bloom:.5,vig:.38,flow:[0,1,.3,.8],rap:.1,foam:.3},grove:{sun:un(128,46),sunC:Bt("#b9ccf2",2.5),sky:Bt("#5c78a6",1.12),hor:Bt("#5a7288",.78),gnd:Bt("#36423a",.6),fog:Bt("#3d5266",.34),fd:[.014,.18,.6],cloud:.35,rays:1.5,expo:1.35,sat:.95,con:1.05,tint:[.98,1,1.04],st:[0,.006,.014],wind:[.7,.7,.35],gA:"#16240f",gB:"#48602c",moss:[.05,.085,.03,.8],bloom:.75,vig:.45},village:{sun:un(-122,30),sunC:Bt("#ffc496",5.4),sky:Bt("#98a6d2",2),hor:Bt("#bcaaa8",1.25),gnd:Bt("#66554a",.8),fog:Bt("#a39a9c",.55),fd:[.0075,.13,.6],cloud:.4,rays:.6,expo:1.34,sat:.95,con:1.07,tint:[1,.99,.98],st:[.012,.002,.016],wind:[.9,.3,.7],gA:"#262510",gB:"#6d6236",moss:[.075,.085,.035,.4],bloom:.6,vig:.45,flow:[1,.2,.15,.6],rap:0},town:{zen:Bt("#6d93c0",.72),hz:Bt("#f0dcc0",.92),sun:un(-128,46),sunC:Bt("#ffe6c4",5.4),sky:Bt("#9cc0f0",1.55),hor:Bt("#dcdcd8",1.15),gnd:Bt("#8a7658",.66),fog:Bt("#c4d0d8",.72),fd:[.005,.12,.7],cloud:.32,rays:.5,expo:.95,sat:1.04,con:1.03,tint:[1,1,1],st:[0,.004,.014],wind:[.9,.35,.5],gA:"#2f3f14",gB:"#7f8a3a",moss:[.08,.1,.035,.45],bloom:.4,vig:.3,flow:[0,1,.1,.6],rap:0},pass:{sun:un(112,50),sunC:Bt("#fbe9c8",5.2),sky:Bt("#a4bfd8",1.45),hor:Bt("#b8c4c0",1.08),gnd:Bt("#606a50",.6),fog:Bt("#a9bab9",.74),fd:[.0065,.1,.9],cloud:.24,rays:1.1,expo:1.05,sat:.99,con:1.06,tint:[.985,1.01,1],st:[0,.008,.012],wind:[.5,.8,.5],gA:"#2f3a18",gB:"#8a8638",moss:[.075,.088,.03,.5],bloom:.5,vig:.36,flow:[-1,.05,.75,1.25],rap:.55,foam:.8},fortress:{keep:[-.17,.085,.15,1],sun:un(-118,44),sunC:Bt("#bccbee",2.3),sky:Bt("#4c5f86",.74),hor:Bt("#565f74",.56),gnd:Bt("#302b2a",.42),fog:Bt("#2c3444",.3),fd:[.013,.15,.7],cloud:.4,rays:.9,expo:1.4,sat:.96,con:1.07,tint:[1,1,1.03],st:[0,.003,.012],wind:[.7,.6,.6],gA:"#1a2212",gB:"#4a5230",moss:[.05,.065,.03,.5],bloom:.8,vig:.46},castle:{keep:[.015,.165,.215,1],sun:un(-115,42),sunC:Bt("#a8b6e6",1.1),sky:Bt("#7a6a78",1.15),hor:Bt("#8a6450",1),gnd:Bt("#4a2c20",.8),fog:Bt("#2a1c20",.28),fd:[.012,.2,.8],cloud:0,rays:.9,expo:1.35,sat:1,con:1.08,tint:[1.03,.99,.97],st:[.01,0,.01],wind:[.5,.5,.3],gA:"#1a1f12",gB:"#434a2c",moss:[.07,.08,.04,.4],bloom:.85,vig:.5},cave:{sun:un(16,74),sunC:Bt("#cfe2ee",2.6),holes:8.2,sky:Bt("#587894",2.1),hor:Bt("#44586a",1.3),gnd:Bt("#2a2622",.5),fog:Bt("#101a24",.24),fd:[.03,.25,.6],cloud:0,rays:1.8,expo:2.12,sat:.95,con:1.06,tint:[.98,1,1.04],st:[0,.003,.01],wind:[.3,.3,.06],gA:"#141a10",gB:"#2c3420",moss:[.05,.07,.04,.25],bloom:.9,vig:.55,flow:[.3,.2,.05,.4],rap:0,wet:.6},otogi:{zen:Bt("#5f86b4",.8),hz:Bt("#e9dccb",.98),sun:un(-104,34),sunC:Bt("#ffe0b8",5.2),sky:Bt("#9ab6dc",1.5),hor:Bt("#cfcac2",1.08),gnd:Bt("#77694f",.62),fog:Bt("#bcc4cc",.72),fd:[.0085,.11,.8],cloud:.34,rays:.8,expo:1.06,sat:.96,con:1.05,tint:[1.01,1,.99],st:[.004,.004,.016],wind:[.95,.3,.85],gA:"#3a3a1a",gB:"#94834a",moss:[.075,.085,.035,.5],bloom:.5,vig:.36,flow:[0,1,.2,.6],rap:0},spring:{zen:Bt("#6f9fd8",.95),hz:Bt("#ffe6d6",1.12),sun:un(-115,42),sunC:Bt("#ffe4c4",5.6),sky:Bt("#a6c8f4",1.5),hor:Bt("#f0dce0",1.15),gnd:Bt("#7f8a58",.7),fog:Bt("#e6d6dc",.78),fd:[.007,.12,.8],cloud:.25,rays:.9,expo:1,sat:1.05,con:1,tint:[1.01,1,1],st:[.008,.002,.012],wind:[.9,.4,.45],gA:"#35501a",gB:"#8fae46",moss:[.09,.13,.04,.5],bloom:.55,vig:.26,flow:[1,.2,.2,.6],rap:0,leaf:[[.62,.36,.42],[.74,.58,.6],.021]}};var Jd=(s,t,e)=>new Vt().copy(s).lerp(t,e),Yv={dawn:{az:82,el:27,sunC:Bt("#ffcf9e",4.5),sky:Bt("#92a8d6",1.35),hor:Bt("#d8bfb4",1.05),fog:Bt("#c9b8b4",.6),zen:Bt("#51699c",.7),hz:Bt("#f3c6a0",1),fdk:1.75,expo:1.12,sat:.98,con:1.03,tint:[1.02,1,.98],st:[.01,.003,.02],rays:1.25,bloom:.62,vig:.4,k:.72},dusk:{az:-84,el:24,sunC:Bt("#ffb482",4.7),sky:Bt("#8089bc",1.35),hor:Bt("#c4a09c",1),fog:Bt("#a08088",.5),zen:Bt("#3c4a80",.55),hz:Bt("#f0a070",1),fdk:1.25,expo:1.17,sat:.97,con:1.05,tint:[1.01,.995,.985],st:[.01,.002,.024],rays:1,bloom:.64,vig:.44,k:.74},night:{az:118,el:47,sunC:Bt("#a9bdf0",1.95),sky:Bt("#4a6296",.92),hor:Bt("#485f7e",.66),fog:Bt("#2d3c56",.3),zen:Bt("#141e38",.52),hz:Bt("#4a6088",.42),fdk:1.2,expo:1.42,sat:.92,con:1.05,tint:[.97,1,1.05],st:[0,.005,.016],rays:1,bloom:.8,vig:.46,k:1,night:1}},wh={};function Zd(s,t){let e=Xv[s],i=t&&t!=="day"?Yv[t]:null;if(!i||!e)return e;let n=s+t;if(wh[n])return wh[n];let r=Object.assign({},e);r.sun=un(i.az,i.el);for(let a of["sunC","sky","hor","fog","zen","hz"]){let l=e[a]||(a==="zen"?Jd(e.sky,e.sky,0).multiplyScalar(.42):a==="hz"?e.fog:e.sky);r[a]=Jd(l,i[a],i.k)}r.gnd=e.gnd.clone().multiplyScalar(i.night?.62:.92),r.fd=[e.fd[0]*i.fdk,e.fd[1],e.fd[2]],r.expo=i.expo*(e.expo>1.2?1.05:1);for(let a of["sat","con","tint","st","rays","bloom","vig"])r[a]=i[a];return r.cloud=e.cloud*(i.night?.8:1),r.hero=i.night?.6:e.hero,r.part=t,wh[n]=r}function La(s,t){mt.uSunDir.value.copy(s.sun),mt.uSunCol.value.copy(s.sunC),mt.uSky.value.copy(s.sky),mt.uHor.value.copy(s.hor),mt.uGnd.value.copy(s.gnd),mt.uFogCol.value.copy(s.fog),mt.uFog.value.set(s.fd[0],s.fd[1],0,s.fd[2]),mt.uCloud.value.set(s.holes||.05,s.cloud,0,s.holes?1:0),mt.uWind.value.set(...new $t(s.wind[0],s.wind[1]).normalize().toArray(),s.wind[2],0),mt.uWet.value=s.wet||0,Nt.uWin.value=s.part==="night"?.85:s.part==="dusk"?.42:s.part==="dawn"?.12:0,Nt.uGrassA.value.set(s.gA),Nt.uGrassB.value.set(s.gB),Nt.uMoss.value.set(...s.moss);let e=s.leaf||[[.3,.035,.012],[.42,.19,.03],.042];Nt.uLeafA.value.setRGB(...e[0]),Nt.uLeafB.value.setRGB(...e[1]),t.world.uLS&&(t.world.uLS.value=e[2]),Nt.uWater.value.z=s.rap||0,t.uNight.value=s.sunC.b>s.sunC.r?1:0,t.skyOn=!s.holes,s.zen?(t.uZen.value.copy(s.zen),t.uHz.value.copy(s.hz)):(t.uZen.value.copy(s.sky).multiplyScalar(t.uNight.value?.3:.42),t.uHz.value.copy(s.fog).multiplyScalar(1.06)),t.uKeep.value.set(...s.keep||[0,0,0,0]);let i=t.pp;if(i.rays=s.rays,i.expo=s.expo,i.sat=s.sat,i.contrast=s.con,i.tint.set(...s.tint),i.shadowTint.set(...s.st),i.bloom=s.bloom,i.vig=s.vig,s.flow&&t.world.uFlow){let n=new $t(s.flow[0],s.flow[1]).normalize();t.world.uFlow.value.set(n.x,n.y,s.flow[2],s.flow[3]),t.world.uFoam&&(t.world.uFoam.value=s.foam==null?.3:s.foam)}}var{sin:_i,cos:ts,random:Na,min:Pa,max:Tl,exp:Jv,PI:ir,hypot:jd,abs:Zv,floor:$d}=Math,ct=(s,t)=>s+Na()*(t-s),Ee={GLOW:0,SMOKE:1,RING:2,SPARK:3,LEAF:4,FLAME:5,STAR:6,DROP:7,PETAL:8,LINE:9,FLARE:10},jv=`in vec3 position; in vec4 aP; in vec4 aV; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS; flat out float vW; out vec3 vN; out vec3 vL;
uniform vec4 uPL[8]; uniform vec3 uPC[8]; uniform int uPN;
void main(){ vec2 c=position.xy; vU=c; vS=vec2(aR.y,aR.z); vW=aP.w; vC=aC; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]), fw=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vec3 p; vN=fw;
  if(aR.w>.5&&aR.w<1.5){ vec3 d=aV.xyz; float L=max(length(d),1e-4); d/=L; vec3 s=normalize(cross(d,uCam-aP.xyz)); p=aP.xyz+s*c.x*aP.w+d*c.y*aV.w; } // stretched along its velocity
  else if(aR.w>1.5){ float a=aR.x,b=aR.x*1.7+aP.w*40.; mat3 A=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a)), B=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); mat3 M=A*B; p=aP.xyz+M*vec3(c.x*aP.w,0.,c.y*aV.w); vN=M*vec3(0.,1.,0.); } // tumbling leaf
  else { float a=aR.x; vec2 q=vec2(c.x*cos(a)-c.y*sin(a),c.x*sin(a)+c.y*cos(a)); p=aP.xyz+rt*q.x*aP.w+up*q.y*aV.w; }
  vP=p; vL=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-aP.xyz; float q=dot(d,d), r=uPL[i].w; if(q<r*r){ float k=q/(r*r); float at=1.-k*k; vL+=uPC[i]*at*at/(1.+q*.55); } }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,$v=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; flat in float vW; in vec3 vN; in vec3 vL; uniform sampler2D uHgt; uniform vec4 uMap;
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
  if(c.a<.002&&max(c.r,max(c.g,c.b))<.002) discard; oCol=c; }`,Ih=class{constructor(t,e){this.max=e,this.n=0;let i=this.g=new xi;i.setAttribute("position",new De([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.A=["aP","aV","aC","aR"].map(n=>{let r=new je(new Float32Array(e*4),4);return r.setUsage($e),i.setAttribute(n,r),r}),this.m=Oe({v:jv,f:$v,u:Nt,transparent:!0,depthWrite:!1,side:Ae,shq:0}),this.m.blending=Ws,this.m.blendSrc=Sn,this.m.blendDst=Dr,this.m.blendSrcAlpha=this.m.blendDstAlpha=Sn,this.m.blendEquation=Hn,this.o=new pe(i,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=6,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c,o=0,h=0,u=0,f=0,d=0,p=0){if(this.n>=this.max||l<=.003)return;let g=this.n++*4,[A,m,x,y]=this.A;A.array[g]=t,A.array[g+1]=e,A.array[g+2]=i,A.array[g+3]=n,m.array[g]=f,m.array[g+1]=d,m.array[g+2]=p,m.array[g+3]=r,x.array[g]=a[0],x.array[g+1]=a[1],x.array[g+2]=a[2],x.array[g+3]=l,y.array[g]=o,y.array[g+1]=c,y.array[g+2]=h,y.array[g+3]=u}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},t1=`in vec3 position; in vec4 aP; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS;
void main(){ vec2 c=position.xy; vU=c; vC=aC; vS=aR.yz; float a=aR.x; vec2 q=vec2(c.x*cos(a)*aP.z+c.y*sin(a)*aP.w,-c.x*sin(a)*aP.z+c.y*cos(a)*aP.w); vec2 r=aP.xy+q; float y=textureLod(uHgt,(r-uMap.xy)*uMap.zw,0.).r; y=max(y,aR.w); vP=vec3(r.x,y+.022,r.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0004*gl_Position.w; }`,e1=`in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; void main(){ int s=int(vS.x+.5); float r=length(vU); float a=0.; vec4 c; vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*shadowAt(vP,vec3(0.,1.,0.))*max(uSunDir.y,0.);
  if(s==0){ a=smoothstep(1.,.0,r); a=a*a*(3.-2.*a)*vC.a; c=vec4(0.,0.,0.,a); }
  else if(s==1){ float n=texture(uNoise,vU*.16+vS.y).g*.65+texture(uNoise,vU*.41+vS.y*2.).b*.45; a=smoothstep(.0,.14,1.-r-n*.95+.12); vec3 k=vC.rgb*li*(.6+.6*smoothstep(.0,.5,1.-r)); vec3 H=normalize(uSunDir+normalize(uCam-vP)); k+=uSunCol*pow(max(H.y,0.),60.)*.25*a; a*=vC.a; c=vec4(k*a,a); }
  else if(s==2){ float n=texture(uNoise,vU*.2+vS.y).g; a=smoothstep(1.,.35,r+(n-.5)*.9)*vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==3){ vec2 q=vU; float w=.30+.10*q.y; a=smoothstep(w+.12,w,abs(q.x-.05*q.y))*smoothstep(1.,.8,abs(q.y))*(1.-.7*smoothstep(.10,.03,abs(q.y+.18))); a*=vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==4){ float g=smoothstep(.07,.0,abs(r-.92))+.30*smoothstep(.3,.95,r)*step(r,.95); g*=.75+.25*sin(atan(vU.y,vU.x)*12.+uTime*5.); c=vec4(vC.rgb*g*vC.a,g*vC.a*.25); }
  else if(s==5){ float g=smoothstep(.12,.0,abs(r-.88))*step(r,1.); c=vec4(vC.rgb*g*vC.a,0.); }
  else if(s==6){ float g=smoothstep(1.,.3,abs(vU.x))*(.7+.3*sin(vU.y*60.-uTime*20.)); c=vec4(vC.rgb*g*vC.a,g*vC.a*.2); }
  else { float an=atan(vU.y,vU.x); float g=smoothstep(.10,.0,abs(r-.72))*(.5+.5*step(.0,sin(an*3.+uTime*2.))); c=vec4(vC.rgb*g*vC.a,0.); }
  oCol=c; }`,bh=class{constructor(t,e){this.max=e,this.n=0;let i=6,n=[],r=[];for(let l=0;l<=i;l++)for(let c=0;c<=i;c++)n.push(c/i*2-1,l/i*2-1,0);for(let l=0;l<i;l++)for(let c=0;c<i;c++){let o=l*(i+1)+c;r.push(o,o+i+1,o+1,o+1,o+i+1,o+i+2)}let a=this.g=new xi;a.setAttribute("position",new De(n,3)),a.setIndex(r),this.A=["aP","aC","aR"].map(l=>{let c=new je(new Float32Array(e*4),4);return c.setUsage($e),a.setAttribute(l,c),c}),this.m=Oe({v:t1,f:e1,u:Nt,transparent:!0,depthWrite:!1,side:Ae,shq:0}),this.m.blending=Ws,this.m.blendSrc=Sn,this.m.blendDst=Dr,this.m.blendSrcAlpha=qo,this.m.blendDstAlpha=Sn,this.o=new pe(a,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,this.o.renderOrder=1,t.fxs.add(this.o)}begin(){this.n=0}add(t,e,i,n,r,a,l,c=0,o=0,h=-99){if(this.n>=this.max||a<=.003)return;let u=this.n++*4,[f,d,p]=this.A;f.array[u]=t,f.array[u+1]=e,f.array[u+2]=i,f.array[u+3]=n,d.array[u]=r[0],d.array[u+1]=r[1],d.array[u+2]=r[2],d.array[u+3]=a,p.array[u]=c,p.array[u+1]=l,p.array[u+2]=o,p.array[u+3]=h}end(){this.g.instanceCount=this.n,this.o.visible=this.n>0;for(let t of this.A)t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},Mh=s=>{let t=new Vt(s);return[t.r,t.g,t.b]},Bl={leaves:["#c8481c","#d8862a","#a83218","#d0a038","#8a8a34"].map(Mh),petals:["#f4c8d4","#eab0c2","#fff0f4","#f2bccc"].map(Mh),ash:["#8a8480","#6a6460"].map(Mh)},Ua=class{constructor(t){this.e=t,this.l=[],this.Q=new Ih(t,3200),this.D=new bh(t,520),this.acc={},this.max=1500}clear(){this.l.length=0}add(t){return this.l.length<this.max&&(t.t=t.t||0,t.s0=Na(),this.l.push(t)),t}rate(t,e,i,n){let r=(this.acc[t]||0)+e*i;for(;r>=1;)n(),r--;this.acc[t]=r}sparks(t,e,i,n,r={}){let a=r.c||[3.2,2,.7];for(let l=0;l<n;l++){let c=ct(0,2*ir),o=ct(-.2,1.2),h=ct(2,7)*(r.s||1);this.add({k:"spark",x:t,y:e,z:i,vx:ts(c)*ts(o)*h+(r.vx||0),vy:_i(o)*h+1,vz:_i(c)*ts(o)*h+(r.vz||0),g:11,dr:1.4,w:ct(.008,.018)*(r.w||1),len:ct(.03,.055),c:a,life:ct(.14,.42),bn:.45})}}blood(t,e,i,n,r,a){let l=jd(r,a)||1;r/=l,a/=l;for(let c=0;c<n;c++){let o=ct(1,5);this.add({k:"drop",x:t,y:e+ct(-.15,.15),z:i,vx:r*o+ct(-1.1,1.1),vy:ct(.4,3.2),vz:a*o+ct(-1.1,1.1),g:12,w:ct(.012,.042),c:[.105,.004,.005],life:1.4,land:c%3===0})}for(let c=0;c<n/5;c++)this.add({k:"smoke",x:t,y:e,z:i,vx:r*ct(.4,1.6),vy:ct(.1,.6),vz:a*ct(.4,1.6),dr:3,w:ct(.1,.2),gr:1.6,c:[.13,.006,.007],a:.38,life:ct(.25,.45)})}puff(t,e,i,n,r={}){for(let a=0;a<n;a++){let l=ct(0,2*ir),c=ct(.2,1)*(r.s||1);this.add({k:"smoke",x:t+ct(-.1,.1),y:e+ct(0,.12),z:i+ct(-.1,.1),vx:ts(l)*c+(r.vx||0),vy:ct(.15,.7)*(r.up||1),vz:_i(l)*c+(r.vz||0),dr:2.6,w:ct(.1,.22)*(r.w||1),gr:r.gr||1.5,c:r.c||[.42,.36,.28],a:(r.a||.34)*ct(.6,1.1),life:ct(.5,1.1)*(r.l||1),rot:ct(0,6),rv:ct(-.7,.7)})}}shard(t,e,i,n,r,a={}){for(let l=0;l<n;l++){let c=ct(0,2*ir),o=ct(.8,3.4);this.add({k:"shard",m:a.m||"splinter",x:t+ct(-.2,.2),y:e+ct(.1,.6),z:i+ct(-.2,.2),vx:ts(c)*o,vy:ct(1.2,4.4),vz:_i(c)*o,g:12,rx:ct(0,6),ry:ct(0,6),wx:ct(-14,14),wy:ct(-10,10),sc:ct(.6,1.25)*(a.s||1),c:r,life:ct(2.2,4),bn:.3})}}boom(t,e,i){this.add({k:"flare",x:t,y:e+.5,z:i,w:3.4,c:[5,2.8,1],life:.16});for(let n=0;n<16;n++){let r=ct(0,2*ir),a=ct(1,4.4);this.add({k:"fire",x:t,y:e+ct(.1,.6),z:i,vx:ts(r)*a,vy:ct(.6,3.2),vz:_i(r)*a,dr:4,w:ct(.35,.75),c:[1.4,1,.8],life:ct(.22,.5)})}this.sparks(t,e+.4,i,46,{s:1.7,w:1.4});for(let n=0;n<20;n++){let r=ct(0,2*ir),a=ct(.4,2.6);this.add({k:"smoke",x:t,y:e+ct(.1,.8),z:i,vx:ts(r)*a,vy:ct(.5,2.2),vz:_i(r)*a,dr:2.2,w:ct(.35,.8),gr:1.7,c:[.1,.09,.085],a:.55,life:ct(1.1,2.6),rot:ct(0,6),rv:ct(-.5,.5)})}}fire(t,e,i,n,r,a,l=1){let c=this.e.Q.parts*l,o=0,h=String(t);for(let p=0;p<h.length;p++)o=(o*31+h.charCodeAt(p))%9973;let u=this.t0=performance.now()/1e3,f=(mt.uWind?mt.uWind.value.x:0)*.1,d=(mt.uWind?mt.uWind.value.z||mt.uWind.value.y:0)*.06;for(let p=0;p<4;p++){let g=(o*.377+p*.619)%1,A=(o*.731+p*.417)%1,m=.82+.18*_i(u*(5+3*g)+A*9),x=(p?.34+.22*g:.58)*r*m,y=(p?.17+.07*A:.25)*r,v=p?(g-.5)*.34*r:0,E=p?(A-.5)*.24*r:0;this.Q.add(e+v,i+x*.94,n+E,y,x,[1,1,1],1,Ee.FLAME,0,(g+A*.5)%1,1,f,1,d)}this.rate(t+"e",3*c,a,()=>this.add({k:"ember",x:e,y:i+.2*r,z:n,vx:ct(-.3,.3),vy:ct(1,2.1),vz:ct(-.3,.3),dr:.4,w:ct(.01,.02),c:[3.4,1.1,.18],life:ct(.8,1.9),fl:1.4,ph:ct(0,6)})),this.rate(t+"s",1.6*c,a,()=>this.add({k:"smoke",x:e,y:i+.7*r,z:n,vx:0,vy:ct(.6,1),vz:0,wd:.5,w:ct(.13,.22)*r,gr:2.4,c:[.12,.11,.11],a:.22,life:ct(1.6,2.6),rot:ct(0,6),rv:ct(-.4,.4),fi:.3}))}update(t){let e=mt.uWind.value,i=this.e.world;for(let n of this.l){if(n.t+=t,n.g&&!n.rest&&(n.vy-=n.g*t),n.dr){let r=Jv(-n.dr*t);n.vx*=r,n.vy*=r,n.vz*=r}if(n.wd&&(n.vx+=(e.x*e.z*1.8*n.wd-n.vx*.4)*t,n.vz+=(e.y*e.z*1.8*n.wd-n.vz*.4)*t),!n.rest){if(n.fl){let r=n.t*2.3+n.ph;n.x+=_i(r)*n.fl*.3*t,n.z+=ts(r*.83)*n.fl*.3*t,n.k==="leaf"&&(n.y+=ts(r*2)*.22*t,n.rot+=t*n.rv*(.6+.5*_i(r)))}else n.rv&&(n.rot+=n.rv*t);if(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.wx&&(n.rx+=n.wx*t,n.ry+=n.wy*t),n.vy<0&&n.k!=="smoke"&&n.k!=="fly"){let a=(i.map?Tl(i.hAt(n.x,n.z),(n.k==="leaf"&&this.water!=null,-9)):0)+(n.k==="leaf"?.025:.02);n.y<a&&(n.y=a,n.k==="leaf"?(n.rest=1,n.flat=1,n.life=Pa(n.life,n.t+ct(4,9))):n.k==="drop"?(n.land&&this.onDrop&&this.onDrop(n),n.t=n.life):n.k==="rain"?(n.t=n.life,Na()<.35&&this.add({k:"ripple",x:n.x,y:a,z:n.z,w:.11,c:[.5,.55,.65],life:.28})):n.bn&&(n.vy*=-n.bn,n.vx*=.55,n.vz*=.55,n.wx&&(n.wx*=.5,n.wy*=.5),Zv(n.vy)<.5&&(n.rest=1,n.vx=n.vy=n.vz=0)))}}}this.l.some(n=>n.t>=n.life)&&(this.l=this.l.filter(n=>n.t<n.life))}draw(t){let e=this.Q;for(let i of this.l){let n=i.t/i.life,r=Pa(1,(i.life-i.t)/(i.fo||.25*i.life)),a=Pa(1,i.t/(i.fi||.06));switch(i.k){case"spark":{let l=jd(i.vx,i.vy,i.vz);e.add(i.x,i.y,i.z,i.w,Tl(i.w,l*i.len*.5),i.c,1-n*n,Ee.SPARK,0,0,1,i.vx,i.vy+1e-4,i.vz);break}case"ember":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*(.6+.4*_i(i.t*17+i.ph))*1.6,Ee.GLOW,0),e.add(i.x,i.y,i.z,i.w*4,i.w*4,i.c,a*r*.1,Ee.GLOW,0);break;case"drop":e.add(i.x,i.y,i.z,i.w,i.w*1.6,i.c,1,Ee.DROP,0,0,1,i.vx,i.vy+1e-4,i.vz);break;case"smoke":{let l=i.w*(1+(i.gr||1)*(1-(1-n)*(1-n)));e.add(i.x,i.y,i.z,l,l,i.c,i.a*a*(1-n)*(1-n*.3),Ee.SMOKE,i.rot||0,i.s0);break}case"fire":{let l=i.w*(1-n*.45);e.add(i.x,i.y+l*.5,i.z,l,l*1.7,i.c,a*(1-n)*1.1,Ee.FLAME,0,i.s0);break}case"leaf":e.add(i.x,i.y,i.z,i.w,i.w*1.35,i.c,a*r,i.sh||Ee.LEAF,i.rest?i.rot*0+i.s0*.3:i.rot,i.s0,2);break;case"fly":{let l=Tl(0,_i(i.t*1.9+i.ph))*a*r;e.add(i.x,i.y,i.z,.028,.028,[2.6,3.4,.8],l*1.6,Ee.GLOW),e.add(i.x,i.y,i.z,.24,.24,[.9,1.3,.3],l*.32,Ee.GLOW);break}case"mote":e.add(i.x,i.y,i.z,i.w,i.w,i.c,a*r*i.a,Ee.GLOW);break;case"mist":e.add(i.x,i.y,i.z,i.w,i.w*.55,i.c,i.a*a*r,Ee.SMOKE,i.rot,i.s0);break;case"rain":e.add(i.x,i.y,i.z,.006,.28,[.35,.42,.5],.55,Ee.SPARK,0,0,1,i.vx,i.vy,i.vz);break;case"ripple":this.D.add(i.x,i.z,i.w*(.3+n),i.w*(.3+n),i.c,(1-n)*.5,5);break;case"flare":e.add(i.x,i.y,i.z,i.w*(.5+n*.6),i.w*(.5+n*.6),i.c,(1-n)*(1-n),Ee.FLARE,i.s0*6,i.s0);break;case"cut":{let l=1-(1-Pa(1,n*3.2))**3;e.add(i.x,i.y,i.z,i.w*(1-n)*1.4,i.L*l,i.c,(1-n)*(1-n)*1.3,Ee.SPARK,0,0,1,i.dx,.35,i.dy);break}case"wind":{let o=-i.dz,h=i.dx,u=p=>{let g=p*1.35+i.ph,A=_i(g)*.2+_i(g*.43+1)*.26;return[i.ox+i.dx*p+o*A,i.y+_i(g*.7)*.1,i.oz+i.dz*p+h*A]},f=n*4.6*1.55,d=_i(Pa(1,n*1.05)*ir);for(let p=0;p<11;p++){let g=f-4.6*(p+1)/11,A=f-4.6*p/11;if(g<0)continue;let m=u(g),x=u(A),y=x[0]-m[0],v=x[1]-m[1],E=x[2]-m[2],S=Math.hypot(y,v,E)||1,_=_i((p+.6)/11*ir);e.add((m[0]+x[0])/2,(m[1]+x[1])/2,(m[2]+x[2])/2,i.w*(.45+.55*_),S*.62,i.c,d*_*.62,Ee.LINE,0,0,1,y/S,v/S,E/S)}break}case"ring":e.add(i.x,i.y,i.z,i.w*(.15+.85*(1-(1-n)*(1-n))),i.w*(.15+.85*(1-(1-n)*(1-n))),i.c,1-n,Ee.RING,0,.1*(1-n)+.02);break;case"gring":{let l=i.w*(.1+.9*(1-(1-n)**2.4));this.D.add(i.x,i.z,l,l,i.c,1-n,5);break}case"heal":e.add(i.x,i.y,i.z,.03,.1,i.c,a*r,Ee.SPARK,0,0,0),e.add(i.x,i.y,i.z,.1,.1,i.c,a*r*.3,Ee.GLOW);break;case"shard":t&&t.add(i.m,i.x,i.y,i.z,{rx:i.rx,ry:i.ry,s:i.sc*(r<1?r:1),c:i.c});break}}}weather(t,e,i,n,r){let a=this.e.Q.parts,l=mt.uWind.value,c=Tl(9,r*.55),o=()=>e.x+ct(-c*1.25,c*1.25),h=()=>e.z+ct(-c,c),u=l.x*l.z,f=l.y*l.z;if(t==="leaves"||t==="petals"){let d=Bl[t],p=t==="petals";this.rate(t,(p?15:8)*a,i,()=>this.add({k:"leaf",sh:p?Ee.PETAL:Ee.LEAF,x:o()-u*5,y:e.y+ct(2.5,7.5),z:h()-f*5,vx:u*ct(1.2,2.6),vy:-ct(.5,.95),vz:f*ct(1.2,2.6),fl:ct(1.2,3),ph:ct(0,6),rot:ct(0,6),rv:ct(1.5,4),w:p?ct(.026,.04):ct(.04,.068),c:d[$d(Na()*d.length)],life:16,fi:.6,fo:.8}))}t==="embers"&&(this.rate("wemb",15*a,i,()=>this.add({k:"ember",x:o(),y:e.y+ct(0,2),z:h(),vx:u*1.2+ct(-.3,.3),vy:ct(.5,1.5),vz:f*1.2+ct(-.3,.3),w:ct(.011,.022),c:[3.2,1,.16],life:ct(2.5,5),fl:2,ph:ct(0,6),fi:.4})),this.rate("wash",12*a,i,()=>this.add({k:"leaf",x:o(),y:e.y+ct(3,7),z:h(),vx:u*1.6,vy:-ct(.3,.6),vz:f*1.6,fl:2.4,ph:ct(0,6),rot:ct(0,6),rv:ct(2,5),w:ct(.012,.028),c:Bl.ash[$d(Na()*2)],life:13,fi:.6}))),t==="fireflies"&&this.rate("fly",5*a,i,()=>{let d=o(),p=h();this.add({k:"fly",x:d,y:this.e.world.hAt(d,p)+ct(.25,1.7),z:p,vx:ct(-.3,.3),vy:ct(-.05,.08),vz:ct(-.3,.3),fl:1.6,ph:ct(0,6),life:ct(5,10),fi:1,fo:1.5})}),(t==="dust"||t==="fireflies")&&this.rate("dust",7*a,i,()=>this.add({k:"mote",x:o(),y:e.y+ct(.3,3.5),z:h(),vx:ct(-.1,.1),vy:ct(-.05,.06),vz:ct(-.1,.1),fl:.7,ph:ct(0,6),w:ct(.012,.024),c:[.9,.75,.5],a:.35,life:ct(4,8),fi:1.5,fo:1.5})),t==="mist"&&this.rate("mist",1.1*a,i,()=>{let d=o()-u*6,p=h();this.add({k:"mist",x:d,y:this.e.world.hAt(d,p)+ct(.4,1.6),z:p,vx:u*ct(.5,1),vy:0,vz:f*ct(.5,1),w:ct(2.6,5.2),c:[.75,.82,.84],a:ct(.05,.1),life:ct(9,16),rot:ct(-.2,.2),rv:ct(-.03,.03),fi:3,fo:3})}),t==="rain"&&this.rate("rain",420*a,i,()=>{let d=ct(3,9);this.add({k:"rain",x:o()+1,y:e.y+d,z:h(),vx:u*2.5,vy:-17,vz:f*2.5,life:1.2})})}};var{sin:Wi,cos:i1,abs:tp,min:Th,max:EC,PI:Oa,hypot:n1,atan2:s1,exp:r1,floor:Rh}=Math,ep=1.6,Jr=.1,Fe=(s,t)=>s+Math.random()*(t-s),Rl=(s,t)=>{let e=Wi(s*127.1+t*311.7)*43758.5453;return e-Rh(e)};var Bh={rag(s,t,e,i,n,r,a){let l=mt.uWind.value,c=mt.uGust.value,o=s1(l.x+c.x*2,l.y+c.y*2),h=Th(1.1,.25+l.z*.5+n1(c.x,c.y)*.5),u=Wi(s.time*2.3+r*6)*.5+Wi(s.time*5.1+r*9)*.22;s.pr.add("rag",e,i,n,{ry:r*6});let f=i1(r*6),d=Wi(r*6),p=.098*f-.004*d,g=-.098*d-.004*f;s.pr.add("ragc",e+p,i+1.43,n+g,{ry:o,rx:-h*(.75+.3*u),rz:.12*u})},bar(s,t,e,i,n){s.pr.add("bar",e,i,n,{ry:.16})},glint(s,t,e,i,n,r){let a=(s.time*.55+r)%1.4;if(a<.5){let l=Wi(a*2*Oa);s.ps.Q.add(e,i+.14,n,.16*l,.16*l,[2.2,1.9,1.2],l*.9,Ee.FLARE,a*2),s.glow(e,i+.12,n,.34,[1.2,.95,.5],.28*l)}},prints(s,t,e,i,n){let r=s.ps.D,a=[.05,.034,.024];for(let l=0;l<30;l++){let c=Rl(l,3),o=n+1.1-Rh(l/5)*.62-Rl(l,1)*.3,h=e+(l%5-2)*.46+(Rl(l,2)-.5)*.3;for(let u of[-1,1])r.add(h+u*.085,o-(u>0?.28:0)+(c-.5)*.1,.055,.135,a,.62,3,Oa+(c-.5)*.3)}for(let l=0;l<9;l++){let c=l/8,o=e+2.35-c*1.5+Wi(c*5)*.1,h=n-2.6+c*1.9;r.add(o,h,.062,l%2?.24:.14,[.04,.026,.018],.85,3,.66),l>5&&r.add(o+.16,h+.02,.062,.14,[.04,.026,.018],.85,3,.66)}for(let l=0;l<7;l++){let c=e+2-l*.34,o=n+.5-l*.1;r.add(c,o+l%2*.15,.055,.13,[.04,.026,.018],.8,3,-1.8),r.add(c+.12,o+.06+l%2*.12,.034,.04,[.036,.024,.018],.9,1,l,2)}},pit(s,t,e,i,n){s.pr.add("pit",e,i,n,{ry:.08})},mound(s,t,e,i,n,r){s.pr.add("mound",e,i,n,{ry:(r-.5)*.16,s:t.s||1})},hearth(s,t,e,i,n,r,a){s.pr.add("hearth",e,i,n,{ry:r*6}),s.ps.fire("hm"+r,e,i+.14,n,.55,a),s.glow(e,i+.45,n,1,[1.5,.55,.14],.34),s.LL.push({id:"hm"+r,x:e,y:i+.85,z:n+.3,r:6.5,c:s.dim?[5.4,2.5,.85]:[2.6,1.2,.42],f:.4,pri:-3})},lamp(s,t,e,i,n,r){if(!s.dim)return;let a=s.env.part==="night"?1:.6,l=.94+.06*Wi(s.time*7+r*20)*Wi(s.time*3.1+r*9),c=i+2.02;s.ps.Q.add(e,c,n+.19,.15,.235,[2.3,1.42,.62],.8*a*l,Ee.GLOW,1),s.glow(e,c,n+.1,.95,[1.4,.74,.28],.42*a*l),s.LL.push({id:"lp"+r,x:e,y:c-.25,z:n+.35,r:8.5,c:[11*a,6*a,2.3*a],f:.12,pri:-1})},cat(s,t,e,i,n){let r=Wi(s.time*1.9)*.012,a=Wi(s.time*.9)+Wi(s.time*2.3)*.5;s.pr.add("cat",e,i,n,{ry:.35,s:1+r}),s.pr.add("cattail",e-.06,i+.03,n-.16,{ry:.35+.28*a}),s.blob(e,n,.24,.42)},biwa(s,t,e,i,n){s.pr.add("bundle",e-.75,i,n-.1,{ry:-.5})},cloth(s,t,e,i,n){s.pr.add("laundry",e,i,n,{ry:-.12})},rice(s,t,e,i,n,r){s.pr.add("riceleaf",e,i,n,{ry:r*6}),s.pr.add("riceheap",e,i+.004,n,{ry:r*9,c:t.c.map(a=>a*1.22)}),s.blob(e,n,.26,.3)},kiln(s,t,e,i,n,r,a){s.pr.add("kiln",e,i,n),s.ps.rate("kl"+r,2.6*s.e.Q.parts,a,()=>s.ps.add({k:"smoke",x:e+Fe(-.06,.06),y:i+1.35,z:n-1.02,vx:0,vy:Fe(.7,1.1),vz:0,wd:.8,w:Fe(.2,.34),gr:3.4,c:[.42,.42,.44],a:.3,life:Fe(3.5,6),rot:Fe(0,6),rv:Fe(-.3,.3),fi:.5})),s.glow(e,i+.16,n+1.4,.42,[1.5,.5,.12],.3+.06*Wi(s.time*6)),s.dim&&s.LL.push({id:"kl"+r,x:e,y:i+.5,z:n+1.9,r:4,c:[2.6,1,.3],f:.4,pri:-2})},bench(s,t,e,i,n){s.pr.add("bench",e,i,n,{ry:.05})},slip(s,t,e,i,n,r){s.pr.add("slip",e,i+(t.h||0),n,{ry:.5+r}),Bh.glint(s,t,e,i+(t.h||0),n,r)},offer(s,t,e,i,n){s.pr.add("offer",e,i,n,{ry:Oa})},shrine(s,t,e,i,n){s.pr.add("shrine",e,i,n,{ry:Oa})},jizo(s,t,e,i,n){s.pr.add("jizo",e,i,n)},camstone(s,t,e,i,n){s.pr.add("camstone",e,i,n,{ry:.3})},desk(s,t,e,i,n){s.pr.add("desk",e,i,n)},nails(s,t,e,i,n,r){s.pr.add("nails",e,i,n);let a=(s.time*.4+r)%1;a<.3&&s.ps.Q.add(e+(r>.5?.15:-.15),i+.012,n+.1,.05,.05,[1.6,1.5,1.3],Wi(a/.3*Oa)*.5,Ee.FLARE,1)},bowl(s,t,e,i,n){s.pr.add("cbowl",e,i+(t.h||0),n)},cache(s,t,e,i,n){s.pr.add("cache",e,i,n,{ry:.3})},smoke(s,t,e,i,n,r,a){s.ps.rate("sk"+r,1.8*s.e.Q.parts,a,()=>s.ps.add({k:"smoke",x:e+Fe(-.1,.1),y:i+(t.h||0),z:n,vx:0,vy:Fe(.6,1),vz:0,wd:.9,w:Fe(.22,.36),gr:3.4,c:[.55,.56,.6],a:.24,life:Fe(4,7),rot:Fe(0,6),rv:Fe(-.3,.3),fi:.8}))}};function ip(s,t){let e=typeof MARKS<"u"&&MARKS[G.map.id];if(s.dim=!!(s.env.part&&s.env.part!=="day")||G.map.dark>.3,G.campfire&&Bh.hearth(s,null,G.campfire.x*Jr,s.e.world.hAt(G.campfire.x*Jr,G.campfire.y*Jr),G.campfire.y*Jr,.37,t),!!e)for(let i of e){let n=i.x,r=i.y;if(i.pos){if(i.cond&&!i.cond())continue;[n,r]=i.pos()}let a=n*ep,l=r*ep;if(tp(a-s.f.x)>25||tp(l-s.f.z)>21||i.cond&&!i.cond())continue;let c=Bh[i.k];c&&c(s,i,a,s.e.world.hAt(a,l),l,Rl(n,r),t)}}var Yr={x:0,y:0};function np(s,t){let e=typeof Lead<"u"?Lead:null,i=e&&e.d,n=i?Th(1,(5-e.on)*1.2)*Th(1,e.on*.8):0,r=1-r1(-2.2*t),a=mt.uGust.value;if(Yr.x+=((i?i[0]*n:0)-Yr.x)*r,Yr.y+=((i?i[1]*n:0)-Yr.y)*r,a.x=Yr.x*1.15,a.y=Yr.y*1.15,a.z=(a.z+t*5.4)%(Math.PI*200),!i||n<.15)return;let l=G.pl.x*Jr,c=G.pl.y*Jr,o=s.e.world,h=s.e.Q.parts,u=-i[1],f=i[0],d=Parts.kind==="petals"?"petals":Parts.kind==="embers"?"ash":"leaves",p=Bl[d];s.ps.rate("gleaf",44*h*n,t,()=>{let g=Fe(-6,2.5),A=Fe(-1,1)*1.9,m=l+i[0]*g+u*A,x=c+i[1]*g+f*A;s.ps.add({k:"leaf",sh:d==="petals"?Ee.PETAL:Ee.LEAF,x:m,y:o.hAt(m,x)+Fe(.35,1.9),z:x,vx:i[0]*Fe(5.5,8),vy:Fe(-.1,.35),vz:i[1]*Fe(5.5,8),fl:1.6,ph:Fe(0,6),rot:Fe(0,6),rv:Fe(2,5),w:Fe(.075,.125),c:p[Rh(Math.random()*p.length)].map(y=>y*1.5),life:Fe(1.6,2.6),fi:.25,fo:.7})}),s.ps.rate("gline",5.6*n,t,()=>{let g=Fe(-3.5,1),A=Fe(-1,1)*3.6,m=l+i[0]*g+u*A,x=c+i[1]*g+f*A;s.ps.add({k:"wind",x:m,y:o.hAt(m,x)+Fe(.6,2),z:x,ox:m,oz:x,ph:Fe(0,6),dx:i[0],dz:i[1],vx:0,vy:0,vz:0,w:Fe(.022,.075),c:s.dim?[.62,.7,.86]:[1.15,1.12,1.02],life:Fe(1,1.5)})})}var{sin:Zr,cos:jr,sqrt:$r,abs:a1,min:ta,max:ka,PI:Dl,atan2:CC,hypot:bn,exp:o1}=Math,tn=(s,t,e)=>(e=ta(1,ka(0,(e-s)/(t-s))),e*e*(3-2*e)),Be=(s,t,e,i)=>t+(s-t)*o1(-e*i),Tn=s=>(s=(s+Dl)%(2*Dl),s<0?s+Dl:s-Dl);function ri(s,t,e,i,n,r){let a=e[i],l=e[i+1],c=e[i+2],o=e[i+3],h=n[r],u=n[r+1],f=n[r+2],d=n[r+3];s[t]=o*h+a*d+l*f-c*u,s[t+1]=o*u-a*f+l*d+c*h,s[t+2]=o*f+a*u-l*h+c*d,s[t+3]=o*d-a*h-l*u-c*f}function yi(s,t,e,i,n,r,a){let l=s[t],c=s[t+1],o=s[t+2],h=s[t+3],u=2*(c*n-o*i),f=2*(o*e-l*n),d=2*(l*i-c*e);r[a]=e+h*u+c*d-o*f,r[a+1]=i+h*f+o*u-l*d,r[a+2]=n+h*d+l*f-c*u}function ue(s,t,e,i){let n=Zr(i/2),r=bn(s,t,e)||1;return[s/r*n,t/r*n,e/r*n,jr(i/2)]}function Fl(s,t,e,i,n,r){let a=bn(s,t,e)||1,l=bn(i,n,r)||1;s/=a,t/=a,e/=a,i/=l,n/=l,r/=l;let c=s*i+t*n+e*r;if(c<-.9999){let p=0,g=-e,A=t;bn(g,A)<.1&&(p=e,g=0,A=-s);let m=bn(p,g,A);return[p/m,g/m,A/m,0]}let o=t*r-e*n,h=e*i-s*r,u=s*n-t*i,f=1+c,d=bn(o,h,u,f);return[o/d,h/d,u/d,f/d]}function Fh(s,t,e){let i=s[0],n=s[1],r=s[2],a=t[0],l=t[1],c=t[2],o=e[0],h=e[1],u=e[2],f=i+l+u,d;return f>0?(d=.5/$r(f+1),[(c-h)*d,(o-r)*d,(n-a)*d,.25/d]):i>l&&i>u?(d=2*$r(1+i-l-u),[.25*d,(a+n)/d,(o+r)/d,(c-h)/d]):l>u?(d=2*$r(1+l-i-u),[(a+n)/d,.25*d,(h+c)/d,(o-r)/d]):(d=2*$r(1+u-i-l),[(o+r)/d,(h+c)/d,.25*d,(n-a)/d])}var ap=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Dh=s=>{let t=bn(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]};function Qa(s,t){let e=Dh(s),i=t.slice(),n=i[0]*e[0]+i[1]*e[1]+i[2]*e[2];return i=Dh([i[0]-e[0]*n,i[1]-e[1]*n,i[2]-e[2]*n]),Fh(ap(e,i),e,i)}function Lh(s,t,e,i,n,r,a){let l=n[r],c=n[r+1],o=n[r+2],h=n[r+3],u=e[i],f=e[i+1],d=e[i+2],p=e[i+3];u*l+f*c+d*o+p*h<0&&(l=-l,c=-c,o=-o,h=-h);let g=u+(l-u)*a,A=f+(c-f)*a,m=d+(o-d)*a,x=p+(h-p)*a,y=1/($r(g*g+A*A+m*m+x*x)||1);s[t]=g*y,s[t+1]=A*y,s[t+2]=m*y,s[t+3]=x*y}var fn=class{constructor(){this.q=new Float32Array(128),this.t=new Float32Array(3);for(let t=3;t<128;t+=4)this.q[t]=1}copy(t){return this.q.set(t.q),this.t.set(t.t),this}blend(t,e,i){if(e<=0)return this;for(let r=0;r<32;r++){let a=i?e*i[r]:e;a>0&&Lh(this.q,r*4,this.q,r*4,t.q,r*4,a)}let n=i?e*i[0]:e;for(let r=0;r<3;r++)this.t[r]+=(t.t[r]-this.t[r])*n;return this}},Ll=class{constructor(t){this.bn=t.meta.bones,this.par=t.meta.parent,this.hip=t.meta.hip,this.bi={},this.bn.forEach((i,n)=>this.bi[i]=n),this.c={};for(let i in t.meta.clips){let n=t.meta.clips[i],r=t.arr(n.q),a=t.arr(n.t),l=new Float32Array(r.length),c=new Float32Array(a.length);for(let o=0;o<l.length;o++)l[o]=r[o]/32767;for(let o=0;o<c.length;o++)c[o]=a[o]/1e4;this.c[i]={q:l,t:c,n:n.n,d:n.d,loop:n.loop}}let e=this.bi;this.mUp=new Float32Array(32);for(let i of this.bn)this.mUp[e[i]]=/thigh|calf|foot|ball|pelvis/.test(i)?0:i==="spine_01"?.45:i==="spine_02"?.8:1;this.mArmL=new Float32Array(32),this.mArmR=new Float32Array(32);for(let i of this.bn)/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_l$/.test(i)&&(this.mArmL[e[i]]=1),/(clavicle|upperarm|lowerarm|hand|thumb|middle).*_r$/.test(i)&&(this.mArmR[e[i]]=1)}sample(t,e,i,n){let r=this.c[t];if(!r)throw new Error("clip "+t);let a;n!=null?a=(n-Math.floor(n))*(r.n-1):r.loop?a=(e/r.d%1+1)%1*(r.n-1):a=ta(ka(0,e/r.d),1)*(r.n-1);let l=ta(r.n-1,Math.floor(a)),c=ta(r.n-1,l+1),o=a-l,h=l*32*4,u=c*32*4;for(let f=0;f<128;f+=4)Lh(i.q,f,r.q,h+f,r.q,u+f,o);for(let f=0;f<3;f++)i.t[f]=r.t[l*3+f]*(1-o)+r.t[c*3+f]*o;return i}},Pl=class{constructor(t,e){this.cl=t;let i=this.bi=t.bi;this.inv=new Float32Array(e.inv),this.leg=e.leg,this.ks=e.leg/t.hip,this.h=e.height,this.off=new Float32Array(96);let n=[],r=[];for(let a=0;a<32;a++){let l=this.inv,c=a*16,o=[l[c],l[c+1],l[c+2],l[c+4],l[c+5],l[c+6],l[c+8],l[c+9],l[c+10]],h=[l[c+12],l[c+13],l[c+14]];n.push(o),r.push([-(o[0]*h[0]+o[1]*h[1]+o[2]*h[2]),-(o[3]*h[0]+o[4]*h[1]+o[5]*h[2]),-(o[6]*h[0]+o[7]*h[1]+o[8]*h[2])])}this.P=r;for(let a=0;a<32;a++){let l=t.par[a],c=l<0?r[a]:[r[a][0]-r[l][0],r[a][1]-r[l][1],r[a][2]-r[l][2]];if(l<0){this.off.set(c,a*3);continue}let o=n[l];for(let h=0;h<3;h++)this.off[a*3+h]=o[h]*c[0]+o[3+h]*c[1]+o[6+h]*c[2]}this.len={};for(let a of"lr")this.len["a"+a]=bn(...this.off.subarray(i["lowerarm_"+a]*3,i["lowerarm_"+a]*3+3)),this.len["b"+a]=bn(...this.off.subarray(i["hand_"+a]*3,i["hand_"+a]*3+3))}};function op(s,t){let e={},i=new Ga(t),n=new fn;for(let r of["walk","jog","sprint","crwalk","formal","carry","push"]){let a=s.c[r];if(!a)continue;let l=60,c=0,o=0,h=[[],[]],u=[[],[]];for(let f=0;f<=l;f++)s.sample(r,0,n,f/l*.9999),i.solve(n,0,0,0,0),["ball_l","ball_r"].forEach((d,p)=>{h[p].push(i.pw[s.bi[d]*3+2]),u[p].push(i.pw[s.bi[d]*3+1])});for(let f of[0,1]){let d=ta(...u[f]);for(let p=0;p<l;p++)if(u[f][p]<d+.035){let g=-(h[f][p+1]-h[f][p])*l/a.d;g>.2&&(c+=g,o++)}}e[r]=c/ka(1,o)/t.ks}return e}var Ga=class{constructor(t){this.rig=t,this.qw=new Float32Array(168),this.pw=new Float32Array(126),this.m=new Float32Array(504),this.qr=new Float32Array([0,0,0,1]),this.root=new Float32Array(3)}solve(t,e,i,n,r){let{par:a}=this.rig.cl,l=this.rig.off,c=this.qw,o=this.pw,h=this.qr;h[0]=0,h[1]=Zr(r/2),h[2]=0,h[3]=jr(r/2),this.root[0]=e,this.root[1]=i,this.root[2]=n;let u=this.rig.ks;ri(c,0,h,0,t.q,0),yi(h,0,l[0]+t.t[0]*u,l[1]+t.t[1]*u,l[2]+t.t[2]*u,o,0),o[0]+=e,o[1]+=i,o[2]+=n;for(let f=1;f<32;f++){let d=a[f];ri(c,f*4,c,d*4,t.q,f*4),yi(c,d*4,l[f*3],l[f*3+1],l[f*3+2],o,f*3),o[f*3]+=o[d*3],o[f*3+1]+=o[d*3+1],o[f*3+2]+=o[d*3+2]}}sub(t,e){let{par:i}=this.rig.cl,n=this.rig.off,r=this.qw,a=this.pw;this._d||(this._d=new Uint8Array(32));let l=this._d;l.fill(0),l[e]=1;for(let c=e+1;c<32;c++){let o=i[c];l[o]&&(l[c]=1,ri(r,c*4,r,o*4,t.q,c*4),yi(r,o*4,n[c*3],n[c*3+1],n[c*3+2],a,c*3),a[c*3]+=a[o*3],a[c*3+1]+=a[o*3+1],a[c*3+2]+=a[o*3+2])}}turn(t,e,i){let n=new Float32Array(4);ri(n,0,i,0,this.qw,e*4),this.qw.set(n,e*4),this.sub(t,e)}armIK(t,e,i,n,r,a){if(r<=.001)return;let l=this.rig.bi,c=l["upperarm_"+e],o=l["lowerarm_"+e],h=l["hand_"+e],u=this.pw,f=this.qw,d=rp[e],p=new Float32Array(4),g=new Float32Array(4);ri(p,0,n,0,d.qi,0),Lh(g,0,f,h*4,p,0,r);let A=[0,0,0];yi(g,0,d.o[0],d.o[1],d.o[2],A,0);let m=[0,0,0];yi(f,h*4,d.o[0],d.o[1],d.o[2],m,0);let x=u[h*3]+(i[0]-A[0]-u[h*3])*r,y=u[h*3+1]+(i[1]-A[1]-u[h*3+1])*r,v=u[h*3+2]+(i[2]-A[2]-u[h*3+2])*r,E=[u[c*3],u[c*3+1],u[c*3+2]],S=this.rig.len["a"+e],_=this.rig.len["b"+e],C=[x-E[0],y-E[1],v-E[2]],F=bn(...C),T=(S+_)*.998;F>T&&(C=C.map(O=>O*T/F),F=T);let D=C.map(O=>O/(F||1)),L;a?(L=[0,0,0],yi(this.qr,0,a[0],a[1],a[2],L,0)):L=[u[o*3]-E[0],u[o*3+1]-E[1],u[o*3+2]-E[2]];let R=L[0]*D[0]+L[1]*D[1]+L[2]*D[2];L=Dh([L[0]-D[0]*R,L[1]-D[1]*R,L[2]-D[2]*R]);let I=ta(1,ka(-1,(S*S+F*F-_*_)/(2*S*F))),U=$r(1-I*I),V=[E[0]+(D[0]*I+L[0]*U)*S,E[1]+(D[1]*I+L[1]*U)*S,E[2]+(D[2]*I+L[2]*U)*S],H=Fl(u[o*3]-E[0],u[o*3+1]-E[1],u[o*3+2]-E[2],V[0]-E[0],V[1]-E[1],V[2]-E[2]);this.turn(t,c,H),H=Fl(u[h*3]-u[o*3],u[h*3+1]-u[o*3+1],u[h*3+2]-u[o*3+2],E[0]+C[0]-u[o*3],E[1]+C[1]-u[o*3+1],E[2]+C[2]-u[o*3+2]),this.turn(t,o,H),f.set(g,h*4),this.sub(t,h)}gripWorld(t,e,i){let n=this.rig.bi["hand_"+t],r=rp[t];ri(i,0,this.qw,n*4,r.q,0),yi(this.qw,n*4,r.o[0],r.o[1],r.o[2],e,0),e[0]+=this.pw[n*3],e[1]+=this.pw[n*3+1],e[2]+=this.pw[n*3+2]}setExtra(t,e,i,n=1){this.qw.set(i,t*4),this.pw.set(e,t*3),sp(this.m,t*12,i,0,e[0],e[1],e[2],n)}palette(){let t=this.m,e=this.rig.inv,i=l1;for(let n=0;n<32;n++){sp(i,0,this.qw,n*4,this.pw[n*3],this.pw[n*3+1],this.pw[n*3+2],1);let r=n*16,a=n*12;for(let l=0;l<3;l++){let c=i[l*4],o=i[l*4+1],h=i[l*4+2],u=i[l*4+3];t[a+l*4]=c*e[r]+o*e[r+1]+h*e[r+2],t[a+l*4+1]=c*e[r+4]+o*e[r+5]+h*e[r+6],t[a+l*4+2]=c*e[r+8]+o*e[r+9]+h*e[r+10],t[a+l*4+3]=c*e[r+12]+o*e[r+13]+h*e[r+14]+u}}}face(t,e,i){let n=this.m,r=t*12;if(!e||!i){for(let m=34;m<42;m++)for(let x=0;x<12;x++)n[m*12+x]=n[r+x];return}let a=(m,x,y,v,E,S,_,C,F,T,D,L,R)=>{let I=m*12;for(let U=0;U<3;U++){let V=n[r+U*4],H=n[r+U*4+1],O=n[r+U*4+2];n[I+U*4]=V*x+H*E+O*C,n[I+U*4+1]=V*y+H*S+O*F,n[I+U*4+2]=V*v+H*_+O*T,n[I+U*4+3]=V*D+H*L+O*R+n[r+U*4+3]}},l=(m,x,y,v)=>a(m,x,0,0,0,1,0,0,0,1,0,y,v),c=e.jaw,o=c[2]*i.jaw,h=jr(o),u=Zr(o);a(34,1,0,0,0,h,-u,0,u,h,0,c[0]-h*c[0]+u*c[1],c[1]-u*c[0]-h*c[1]),l(35,1,e.lidU[0]*i.lu,e.lidU[1]*i.lu),l(36,1,e.lidD[0]*i.ld,0),l(37,1-.1*ka(0,-i.bi),e.browI[0]*i.bi,0),l(38,1,e.browO[0]*i.bo,0),l(39,1+e.mouth[0]*i.mo,e.mouth[1]*i.mo,e.mouth[2]*a1(i.mo));let f=jr(i.ey),d=Zr(i.ey),p=jr(i.ep),g=Zr(i.ep),A=e.eye;for(let m=0;m<2;m++){let x=A[m*3],y=A[m*3+1],v=A[m*3+2],E=f,S=d*g,_=d*p,C=p,F=-g,T=-d,D=f*g,L=f*p;a(40+m,E,S,_,0,C,F,T,D,L,x-E*x-S*y-_*v,y-C*y-F*v,v-T*x-D*y-L*v)}}attach(t,e,i,n){let r=this.m,a=e*12,l=[0,0,0];for(let d=0;d<3;d++)l[d]=r[a+d*4]*i[0]+r[a+d*4+1]*i[1]+r[a+d*4+2]*i[2]+r[a+d*4+3];let c=e*16,o=this.rig.inv,h=Fh([o[c],o[c+1],o[c+2]],[o[c+4],o[c+5],o[c+6]],[o[c+8],o[c+9],o[c+10]]),u=new Float32Array(4),f=new Float32Array(4);ri(u,0,this.qw,e*4,h,0),ri(f,0,u,0,n,0),this.setExtra(t,l,f)}},l1=new Float32Array(12);function sp(s,t,e,i,n,r,a,l){let c=e[i],o=e[i+1],h=e[i+2],u=e[i+3];s[t]=(1-2*(o*o+h*h))*l,s[t+1]=2*(c*o-h*u)*l,s[t+2]=2*(c*h+o*u)*l,s[t+3]=n,s[t+4]=2*(c*o+h*u)*l,s[t+5]=(1-2*(c*c+h*h))*l,s[t+6]=2*(o*h-c*u)*l,s[t+7]=r,s[t+8]=2*(c*h-o*u)*l,s[t+9]=2*(o*h+c*u)*l,s[t+10]=(1-2*(c*c+o*o))*l,s[t+11]=a}var rp=(()=>{let s=(t,e)=>{let i=jr(e),n=Zr(e),r=[0,n,i],a=[0,i,-n],l=ap(r,a),c=new Float32Array(Fh(l,r,a));return{o:[t*-.026,.092,.004],q:c,qi:new Float32Array([-c[0],-c[1],-c[2],c[3]])}};return{r:s(1,.3),l:s(-1,.1)}})();var{sin:Pe,cos:dn,abs:bs,min:ti,max:Ci,PI:lp,hypot:Si,exp:Ph,atan2:dp}=Math,Ol=s=>{let t=new Vt(s);return[t.r,t.g,t.b]},c1=["c99a78","2b2f3a","333b4c","5a5e68","3a3230","6a665e","24242a","17120f","7a1c18","a8925e","2c241e","1c1c20","6a1a18","a8803c","7a7466","4a4238","c4c8cc","4a4a52","1c1c26","1a1416"];var ea={ren:{m:"ren",w:"nin",sh:"nins",st:"one",scarf:"9c1f1a",pal:{12:"9c1f1a",19:"16161c"}},yuki:{m:"yuki",w:"nin",sh:"nins",st:"one",pal:{4:"8a8a94",18:"3a2238",19:"1a141c"}},yuki_mask:{m:"yuki_mask",w:"nin",sh:"nins",st:"one",scarf:"5a1a30",sl:.7,pal:{12:"5a1a30",18:"3a2238",19:"1a141c"}},sota:{m:"sota",w:"kat",sh:"kats",st:"two",pal:{18:"24304a",19:"1c2438"}},gonbei:{m:"gonbei"},villager:{m:"man"},villager2:{m:"man",pal:{1:"3c4a48",2:"5a7a70",3:"b0a890",4:"2a2a24",7:"2a2320"}},informant:{m:"man",pal:{1:"3a3844",2:"62607a",3:"9a96a4",4:"8a3a2c"}},woman:{m:"woman"},woman2:{m:"haru",pal:{2:"4a5c78",3:"c8c0ac",4:"7a5a34",5:"8c8674"}},innkeep:{m:"innkeep"},haru:{m:"haru"},mother:{m:"mother"},miko:{m:"miko"},clerk:{m:"clerk"},hoshi:{m:"hoshi",blind:1},kasafoe:{m:"pilgrim",w:"nin",st:"one",pal:{18:"5a3c22",19:"3a2414",16:"c0c4ca"}},gunboy:{m:"youth",w:"gun",st:"gun",pal:{16:"6a6c74",17:"8a6c34",19:"5a3420",18:"b8a070"}},oldwoman:{m:"oldwoman",hunch:.62},child:{m:"child"},merchant:{m:"merchant"},smith:{m:"smith",w:"hammer",st:"tool",pal:{15:"6e4e34",19:"6a4a2c",17:"3a3a40"}},priest:{m:"priest"},monk_npc:{m:"pilgrim",w:"staff",st:"pole",pal:{17:"a08040",19:"5a3c22"}},magistrate:{m:"magistrate"},ashigaru:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gate_guard:{m:"ashigaru",w:"spear",st:"pole",pal:{18:"7c2a22",19:"3a1a12",17:"4a4640"}},gunner:{m:"ashigaru",w:"gun",st:"gun",pal:{2:"5a4a34",1:"463a2c",12:"3a4a6a",16:"6a6c74",17:"8a6c34",19:"5a3420",18:"b8a070"}},bandit:{m:"bandit",w:"kat",st:"one",pal:{18:"3a2c1c",17:"4a3c28",16:"a8aaa8"}},looter:{m:"bandit",w:"kama",st:"one",pal:{1:"3e3c34",2:"5e5a48",3:"3c382e",8:"4a4a44",15:"3c382e",19:"4a3624",16:"a0a2a0"}},tozo:{m:"tozo",w:"kanabo",st:"great",pal:{16:"6c6a68",17:"4a4038",18:"5a2a1a",19:"2e2018"}},ronin:{m:"kasaman",w:"kat",sh:"kats",st:"two",pal:{18:"22222c",19:"141418"}},crow:{m:"crow",w:"nin",sh:"nins",st:"one",pal:{18:"14141a",19:"101014",16:"9aa0a8"}},crow2:{m:"crow2",w:"nin",sh:"nins",st:"one",pal:{18:"5a1212",19:"101014",16:"a8acb4"}},shadow:{m:"crow",w:"nin",st:"one",ghost:1,pal:{0:"4a4450",1:"0e0e16",2:"101018",3:"16161f",4:"26263a",5:"14141c",6:"0c0c12",11:"0c0c14",12:"2a2a44",14:"0e0e16",16:"8a90c0"}},samurai:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{18:"3a1414",19:"3a1010",17:"a8803c"}},oda_officer:{m:"samurai",w:"kat",sh:"kats",st:"two",pal:{1:"2c2240",2:"4a3660",3:"c8bcd0",11:"1c1c24",12:"5a4a8a",13:"b89a40",18:"2a2040",19:"1c1428"}},monk:{m:"monk",w:"naginata",st:"pole",pal:{18:"4a2a18",19:"2a140c",17:"8a6a34"}},hanzaki:{m:"hanzaki",w:"nodachi",st:"great",pal:{18:"3a1010",17:"6a6258",19:"18141a"}},gensai:{m:"gensai",w:"kat",sh:"kats",st:"two",pal:{18:"4a0f1a",17:"b8903e",19:"2a0810",16:"d8dce4"}},dead:{m:"man"},sweeper:{m:"woman",w:"broom",st:"tool",pal:{1:"5a4636",2:"7d6448",3:"b8a88a",4:"3c4a5a",5:"8a7a62",18:"a8905a",19:"8a6a3c"}},chopper:{m:"man",w:"axe",st:"tool",pal:{1:"4a3a2a",2:"7a6042",3:"a89a7c",4:"3a3026",7:"2c241c",16:"8a8c8e",19:"7a5a38"}},reaper:{m:"haru",w:"kama",pal:{2:"56684c",3:"c4b890",4:"8a4a34",5:"9a9070",16:"a8aaa8",19:"6a4a2c"}},reaper2:{m:"man",w:"kama",pal:{1:"4c4636",2:"6e6a4e",3:"b4a684",4:"4a5a62",7:"3a2e22",16:"a8aaa8",19:"6a4a2c"}},porter:{m:"man",pal:{1:"3a4656",2:"4c6078",3:"a8a08c",4:"7a3a2a",7:"241e1a"}},porter2:{m:"man",pal:{1:"5a4a3a",2:"8a5c3c",3:"b0a48c",4:"2e3c34",7:"2a221c"}},seller:{m:"oldwoman",hunch:.8,pal:{1:"54463c",2:"6a5a66",3:"b8ac98",4:"4a4a3a"}},buyer:{m:"woman",pal:{1:"4a5a50",2:"8a4038",3:"c8b896",4:"3a3a4a",5:"a08c6a"}}},h1={woman:1,haru:1,mother:1,innkeep:1,miko:1,clerk:1,hoshi:1,merchant:1,priest:1,oldwoman:1,magistrate:1,pilgrim:1},u1={woman:1,oldwoman:1,haru:1,mother:1,innkeep:1,miko:1},f1=[[5,.5,.62,.7,0,.45,0],[11,.8,.95,.35,.5,.12,0],[7,.55,.62,.7,.6,.05,0],[4,.9,.72,.7,0,0,0],[3,.35,.42,1,0,0,0],[3,.45,.5,1,0,0,1],[6,1,.95,.4,0,.3,0],[6,.9,.55,.9,0,.1,0],[3,.8,.7,.6,0,0,0],[1,0,.16,1.2,0,0,0],[8,1,.85,.45,.2,0,0],[6,1,.95,.2,.16,.2,0]],sr=`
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
}`,nr=(s,t)=>`float[12](${f1.map(e=>e[t].toFixed(3)).join(",")})`,Gh=`uniform sampler2DArray uDet; uniform sampler2D uFace; in vec3 vF; flat in int vK; uniform vec4 uFx; uniform vec4 uRimC; in vec3 vP; in vec3 vN; in vec3 vL; in vec3 vBN; in vec4 vC; flat in int vM;
const float DS[12]=${nr("s",0)}; const float DN[12]=${nr("n",1)}; const float DR[12]=${nr("r",2)}; const float DK[12]=${nr("k",3)}; const float DH[12]=${nr("h",4)}; const float DT[12]=${nr("t",5)}; const float DM[12]=${nr("m",6)};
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
  oCol=vec4(fog(col,vP),uFx.y<.98?uFx.y:2.); }`;function d1(s){let t=s.image,e=12,i=t.width,n=document.createElement("canvas");n.width=i,n.height=i*e;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0);let a=r.getImageData(0,0,i,i*e).data,l=new Os(new Uint8Array(a.buffer),i,i,e);return l.format=Re,l.type=Wt,l.wrapS=l.wrapT=Yi,l.minFilter=hi,l.magFilter=we,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var cp={pole:{idle:[[-.34,.895,.1],[.03,1,.03],[0,0,1],0],walk:[[-.36,.92,.08],[.1,.93,.36],[0,0,1],0],run:[[-.33,.98,.02],[.2,.34,.92],[0,-1,0],0],stance:[[-.24,1.02,-.14],[.26,.12,1],[0,-1,0],.6],block:[[-.3,1.02,.34],[1,.42,.05],[0,0,1],.62],thrust:[[[-.3,1.12,-.44],[.2,.04,1],[0,-1,0],.62],[[-.06,1.22,.36],[.03,-.02,1],[0,-1,0],.42],[[-.18,1.1,.02],[.16,.06,1],[0,-1,0],.55]],sweep:[[[-.42,1.32,-.16],[-.92,.42,-.25],[-.2,0,1],.5],[[-.1,1.12,.4],[-.1,.02,1],[1,0,0],.48],[[.06,1.02,.24],[.96,-.1,.2],[0,0,-1],.42]],smash:[[[-.12,1.72,-.06],[.12,.62,-.72],[0,.7,.7],.45],[[-.06,1.18,.46],[.02,-.1,1],[0,-1,0],.42],[[-.08,.98,.4],[.06,-.3,1],[0,-1,0],.42]]},great:{idle:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],walk:[[-.3,1.12,.2],[-.25,.72,-.68],[0,.7,-.7],0],run:[[-.42,.86,-.08],[-.32,-.22,-.92],[0,-1,0],0],stance:[[-.24,1.05,.22],[-.3,.92,.28],[0,-.2,1],-.2],block:[[-.32,1.22,.36],[1,.32,.12],[0,0,1],.52],thrust:[[[-.34,1.3,-.24],[.2,.05,1],[0,-1,0],-.18],[[-.05,1.28,.52],[.02,0,1],[0,-1,0],-.18],[[-.16,1.1,.24],[.1,.2,1],[0,-1,0],-.18]],sweep:[[[-.38,1.28,-.1],[-.82,.4,-.52],[-.3,0,1],-.2],[[-.06,1.12,.5],[-.12,.02,1],[1,0,0],-.2],[[.22,1.1,.26],[.9,.1,-.1],[0,0,-1],-.2]],smash:[[[-.1,1.92,-.04],[-.05,.42,-.92],[0,.92,.42],-.2],[[-.03,1.16,.54],[0,-.12,1],[0,-1,0],-.2],[[-.04,.92,.46],[0,-.42,1],[0,-1,0],-.2]]},gun:{idle:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],walk:[[-.2,1.02,.22],[-.1,.82,-.56],[0,.56,.82],0],run:[[-.3,.98,.1],[.62,.5,.6],[0,-1,0],.4],stance:[[-.2,1.16,.12],[.18,.2,1],[0,-1,0],.4],aim:[[-.105,1.45,.2],[.02,0,1],[0,-1,0],.42],kick:[[-.12,1.49,.08],[.02,.16,1],[0,-1,0],.42],reload:[[-.05,.92,.36],[.1,1,.1],[0,0,1],.62],block:[[-.3,1.1,.3],[1,.4,.1],[0,0,1],.45]},one:{stance:[[-.21,1.1,.27],[.42,.5,.76],[0,-.7,.7],0],run:[[-.36,.98,-.1],[-.42,.02,-.9],[0,-1,0],0]},two:{stance:[[-.07,1.02,.3],[.05,.56,.83],[0,-.83,.56],-.125],run:[[-.36,.98,-.06],[-.4,-.06,-.92],[0,-1,0],0],heavy:[[-.1,1.62,.06],[.05,.82,-.57],[0,.57,.82],-.125]},tool:{idle:[[-.3,.98,.14],[-.1,.35,.9],[0,-1,0],0]}},hp=(s,t,e)=>[0,1,2].map(i=>s[i].map((n,r)=>n+(t[i][r]-n)*e)).concat([s[3]&&t[3]?s[3]+(t[3]-s[3])*e:e<.5?s[3]:t[3]]),p1=(s,t)=>{if(t<=1)return[s[0],1];if(t<=2){let i=t-1;return[hp(s[0],s[1],i*i*(3-2*i)),1]}let e=ti(1,t-2);return[hp(s[1],s[2],1-(1-e)*(1-e)),1]},A1={A:["atkA",0,.19,.3,.43],B:["atkB",0,.17,.3,.53],C:["atkC",.28,.58,.72,1.25],T:["sdash",0,.25,.36,.8],H:["heavy",1.45,1.76,1.9,2.25],throw:["throw",0,.3,.4,.75],punch:["hook",0,.2,.3,.6]};function up(){let s=new _n(new Uint8Array([188,188,188,255]),1,1);return s.colorSpace=Xe,s.needsUpdate=!0,s}var Ha=class{constructor(t){this.e=t,this.cl=new Ll(t.clips),this.pk=t.chars,this.rigs={},this.det=d1(t.cdet),this.act=new Map,this.fs=null,this.free={},this.trailM=null,this.t=0}face(t){let e=this.faces||(this.faces=new Map),i=e.get(t);return i||(e.set(t,i={u:{value:this.plain||(this.plain=up())},n:0}),this.pk.meta.meshes[t]&&this.pk.meta.meshes[t].fm&&(i.p=fetch(this.e.base+"faces/"+t+".webp").then(n=>n.blob()).then(n=>createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none",...this.e.q===0?{resizeWidth:512,resizeHeight:512}:{}})).then(n=>{if(i.off)return n.close();let r=new ii(n);r.colorSpace=Xe,r.flipY=!1,r.generateMipmaps=!0,r.minFilter=hi,r.anisotropy=this.e.q>1?4:1,r.needsUpdate=!0,i.u.value=i.t=r}).catch(()=>0))),i.n++,i}freeFaces(){for(let[t,e]of this.faces||[])e.n<=0&&(e.off=1,e.t&&(e.t.dispose(),e.t.image.close&&e.t.image.close()),this.faces.delete(t))}rig(t){return this.rigs[t]||(this.rigs[t]=new Pl(this.cl,this.pk.meta.meshes[t]))}speeds(){return this.fs||(this.fs=op(this.cl,this.rig("ren")))}geo(t){let e=this.pk.geo(t);if(e&&!e._i){for(let i of["aJ","aM"])e.attributes[i].gpuType=vs;e._i=1}return e}mats(t,e){let i=this.e.Q.shq,n=e?`#define RIB
`:"",r=Object.assign({},t,{uDet:{value:this.det},uTie:t.uTie||{value:new K(0,1.6,-.1)},uFace:t.uFace||{value:this.plain||(this.plain=up())},uHgt:Nt.uHgt});return[Oe({v:n+sr,f:Gh,u:r,shq:i,side:Ae}),Hi({v:n+sr,u:r,side:Ae})]}get(t,e){let i=this.act.get(t);return i&&i.key!==e&&(this.drop(t),i=null),i||(i=new Nh(this,e),this.act.set(t,i)),i.seen=this.t,i}drop(t){let e=this.act.get(t);e&&(e.dispose(),this.act.delete(t))}sweep(){for(let[t,e]of this.act)e.seen!==this.t&&this.drop(t);this.t++}clear(){for(let t of[...this.act.keys()])this.drop(t);this.freeFaces()}},fp={calm:{jaw:0,lu:.07,ld:.05,bi:0,bo:0,mo:.04},warm:{jaw:0,lu:.13,ld:.42,bi:.18,bo:.15,mo:.55},grim:{jaw:0,lu:.16,ld:.28,bi:-.75,bo:.1,mo:-.18},anger:{jaw:.05,lu:.08,ld:.42,bi:-1.15,bo:.25,mo:-.3,blink:2},shout:{jaw:.75,lu:.02,ld:.5,bi:-1.2,bo:.3,mo:-.2,blink:3},shock:{jaw:.3,lu:-.24,ld:-.1,bi:.95,bo:.85,mo:-.1,blink:2},sad:{jaw:0,lu:.26,ld:.14,bi:1,bo:-.45,mo:-.42,ep:.07},doubt:{jaw:0,lu:.12,ld:.18,bi:.25,bo:.75,mo:-.1},think:{jaw:0,lu:.22,ld:.1,bi:-.25,bo:.05,mo:-.06,ep:.1},pain:{jaw:.35,lu:.7,ld:.75,bi:-.6,bo:-.2,mo:.12,shut:1},down:{jaw:.16,lu:.74,ld:.25,bi:.45,bo:-.2,mo:-.25,shut:1},dead:{jaw:.24,lu:.9,ld:0,bi:.15,bo:-.1,mo:-.15,shut:1}},m1={jaw:0,lu:.07,ld:0,bi:0,bo:0,mo:0,ey:0,ep:0},RC=new fn,Nl=new fn,za=new fn,Ul=new fn,g1=new fn,DC=new Float32Array(4),Ei=[0,0,0],Nh=class{constructor(t,e){this.st=t,this.key=e;let i=this.L=ea[e]||ea.villager,n=this.cl=t.cl;this.rig=t.rig(i.m),this.sk=new Ga(this.rig),this.po=new fn,this.snap=new fn,this.fade=1,this.fadeD=.2,this.akey=null,this.ph=Math.random(),this.yaw=0,this.sp=0,this.x=null,this.lag=new Ot(0,0,0,1),this.lv=[0,0,0],this.lean=[0,0],this.look=0,this.up=0,this.ikL=0,this.hit=[0,0,0],this.sw=0,this.kp=null,this.vis=!0,this.rnd=Math.random()*10,this.trail=null,this.wipe=0;let r=c1.slice(),a=t.pk.meta.pal&&t.pk.meta.pal[i.m];a&&a.forEach((o,h)=>r[h]=o);for(let o in i.pal||{})r[o]=i.pal[o];this.palU={value:r.map(o=>new K(...Ol("#"+o)))},this.face_=t.face(i.m),this.fm=t.pk.meta.meshes[i.m].fm,this.fc={jaw:0,lu:.06,ld:0,bi:0,bo:0,mo:0,ey:0,ep:0},this.ft={b:Math.random()*4+1,s:0,x:0,y:0,sx:0,sy:0,k:0};let l=this.fm?this.fm.eye:[0,1.55,.08];this.u={uFace:this.face_.u,uTie:{value:new K(0,l[1]+.085,l[2]-.165)},uB:{value:this.sk.m},uPal:this.palU,uLag:{value:this.lag},uFx:{value:new Ot(0,1,0,i.ghost?.55:0)},uRimC:{value:new Ot(.85,.92,1,e==="ren"?1.7:.9)}},[this.m,this.md]=t.mats(this.u),this.objs=[];let c=this.mesh(t.geo(i.m));this.sil=new Kr(t.e,c[1].geometry,sr,Object.assign({},this.u,{uHgt:Nt.uHgt})),i.w&&this.setWeapon(i.w,i.sh),i.scarf&&(this.scarf=new Uh(t,i.scarf,.17,.92*(i.sl||1),15,1,i.sl?1:2,this.fm&&this.fm.knot,i.sh?i.sh==="nins"?.62:.78:0))}mesh(t){let e=this.st.e,i=new pe(t,this.m),n=new pe(t.l2||t,this.md);t.l1&&(i._lod=[t,t.l1]);for(let r of[i,n])r.matrixAutoUpdate=!1,r.frustumCulled=!1;return e.extra.add(i),e.extraSh.add(n),this.objs.push([i,n]),[i,n]}setWeapon(t,e,i){if(!(this.wn===t&&this.shn===e&&this.wp===i)){for(let n of[this.wo,this.so])n&&(this.st.e.extra.remove(n[0]),this.st.e.extraSh.remove(n[1]),this.objs.splice(this.objs.indexOf(n),1));if(this.wn=t,this.shn=e,this.wp=i,this.wo=t?this.mesh(this.st.geo("w_"+t)):null,e){let n=this.st.geo("w_"+e);if(!n._sh){let r=n.attributes.aJ;for(let a=0;a<r.count;a++)r.setX(a,33);n._sh=1}this.so=this.mesh(n)}else this.so=null;if(i)for(let n in i)this.palU.value[n].set(...Ol(i[n]))}}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){this.face_.n--,this.sil.dispose();for(let[t,e]of this.objs)this.st.e.extra.remove(t),this.st.e.extraSh.remove(e);this.m.dispose(),this.md.dispose(),this.scarf&&this.scarf.dispose(),this.trail&&this.trail.dispose(),this.chain&&this.chain.dispose()}head(t,e,i,n,r=0){let a=this.sk,l=this.cl,c=l.bi,o=a.m;l.sample("idle",0,this.po),a.solve(this.po,0,0,0,n),a.turn(this.po,c.Head,ue(Pe(n),0,dn(n),r));let h=c.Head,u=[a.pw[h*3],a.pw[h*3+1]-.035,a.pw[h*3+2]],f=d=>{for(let p=d;p>=0;p=l.par[p])if(p===h)return!0;return!1};a.palette();for(let d=0;d<o.length/12;d++){let p=d*12;if(d<l.par.length&&f(d))for(let g=0;g<3;g++)o[p+g*4+3]+=[t,e,i][g]-u[g];else for(let g=0;g<3;g++)o[p+g*4]=o[p+g*4+1]=o[p+g*4+2]=0,o[p+g*4+3]=[t,e-.02,i][g]}a.face(h,this.fm,this.fm&&{jaw:.35,lu:.92,ld:.1,bi:.3,bo:-.2,mo:-.2,ey:0,ep:0}),this.lag.w=.4,this.wo&&(this.wo[0].visible=this.wo[1].visible=!1),this.so&&(this.so[0].visible=this.so[1].visible=!1),this.pos=[t,e,i]}kick(t,e,i=1){this.hit[0]+=t*i,this.hit[1]+=e*i}update(t,e){let i=this.cl,n=this.po,r=this.rig,a=this.sk,l=this.L,c=this.st.speeds(),o=this.x==null||Si(e.x-this.x,e.z-this.z0)>2.5;o&&(this.yaw=e.yaw,this.fade=1);let h=o||t<=0?0:(e.x-this.x)/t,u=o||t<=0?0:(e.z-this.z0)/t;this.x=e.x,this.z0=e.z;let f=Si(h,u);this.sp=o?e.sp||0:Be(this.sp,e.sp!=null?e.sp:f,14,t);let d=Tn(e.yaw-this.yaw),p=e.turn||14,g=d*(1-Ph(-p*t));this.yaw=Tn(this.yaw+g);let A=t>0?g/t:0,m=r.ks,x=this.sp,y=e.act,v=y&&!y.upper;this.sneakK=Be(this.sneakK||0,e.st==="sneak"?1:0,10,t),this.cbt=Be(this.cbt||0,e.st==="combat"?1:0,9,t);let E=e.mvx!=null&&x>.3?(h*Pe(this.yaw)+u*dn(this.yaw))/(f||1)<-.35:!1,S=0,_=v?y.k:"loco";if(_!==this.akey&&(this.snap.copy(n),this.fade=o||this.akey==null?1:0,this.fadeD=(v?y.fade:this.fo!=null?this.fo:.22)||.12,this.akey=_),v&&(this.fo=y.out),v)this.clipPose(y,n,e),y.ph&&(this.ph=y.ph);else{let at=c.walk*m,j=c.jog*m,dt=c.sprint*m,Ft=i.c,Mt,Lt,Qt;x<at?(Mt=null,Lt="walk",Qt=tn(.12,at*.75,x),S=x/at/Ft.walk.d,x<at*.8&&(S=Ci(S,.55/Ft.walk.d*Qt))):x<j?(Mt="walk",Lt="jog",Qt=tn(at*1.15,j*.85,x),S=x/at/Ft.walk.d*(1-Qt)+x/j/Ft.jog.d*Qt):(Mt="jog",Lt="sprint",Qt=tn(j*1.08,dt*.92,x),S=x/j/Ft.jog.d*(1-Qt)+x/dt/Ft.sprint.d*Qt),S=ti(S,2.1),this.ph+=S*t*(E?-1:1);let Pt=e.idle||(this.cbt>.5?null:"idle");if(Mt==null?(this.idlePose(e,n,Pt),Qt>0&&n.blend(i.sample(Lt,0,Nl,this.ph),Qt)):(i.sample(Mt,0,n,this.ph),Qt>0&&n.blend(i.sample(Lt,0,Nl,this.ph),Qt),this.cbt>.02&&x<j*1.1&&n.blend(this.stancePose(za),this.cbt*.55,i.mUp)),this.sneakK>.01){i.sample("cridle",this.st.t*0+mt.uTime.value,za);let Et=tn(.1,.8,x);Et>0&&(this.phs=(this.phs||0)+x/(c.crwalk*m)/Ft.crwalk.d*t,za.blend(i.sample("crwalk",0,Nl,this.phs),Et)),n.blend(za,this.sneakK)}}if(this.fade=ti(1,this.fade+t/this.fadeD),this.fade<1){let at=this.fade,j=at*at*(3-2*at);Ul.copy(this.snap).blend(n,j),n.copy(Ul)}let C=y&&y.upper;this.up=Be(this.up,C?1:0,22,t),C&&(this.lastUp=y),this.up>.01&&this.lastUp&&(this.clipPose(this.lastUp,Ul,e),n.blend(Ul,this.up,i.mUp));let F=i.bi,T=[Pe(this.yaw),dn(this.yaw)],D=t>0?(h-this.lv[0])/t:0,L=t>0?(u-this.lv[2])/t:0;this.lv[0]=h,this.lv[2]=u;let R=Ci(-1,ti(1,(D*T[0]+L*T[1])/40));this.lean[0]=Be(this.lean[0],v?0:R*.22+(e.pitch||0),9,t),this.lean[1]=Be(this.lean[1],v?0:Ci(-.28,ti(.28,-A*x*.012)),9,t),this.hit[0]=Be(this.hit[0],0,9,t),this.hit[1]=Be(this.hit[1],0,9,t);let I=Pe(mt.uTime.value*1.9+this.rnd)*(this.cbt*.012+(x<.2?.006:0)),U=this.hit[0]*T[1]-this.hit[1]*T[0],V=this.hit[0]*T[0]+this.hit[1]*T[1];a.solve(n,e.x,e.y,e.z,this.yaw+(e.spin||0));let H=[T[1],0,-T[0]],O=this.lean[0]+I+V*.5,Q=this.lean[1]-U*.5;if(bs(O)+bs(Q)>.002){let j=ue(H[0],0,H[2],O*.5),dt=ue(T[0],0,T[1],Q*.5),Ft=new Float32Array(4);ri(Ft,0,dt,0,j,0),a.turn(n,F.spine_01,Ft),a.turn(n,F.spine_02,Ft)}e.twist&&a.turn(n,F.spine_02,ue(0,1,0,e.twist));let W=l.hunch;if(W&&!v){let at=(j,dt)=>a.turn(n,F[j],ue(H[0],0,H[2],dt));at("spine_01",W*.35),at("spine_02",W*.4),at("spine_03",W*.35),at("neck_01",-W*.35),at("Head",-W*.4)}if(h1[l.m]&&!v&&e.idle!=="arms"&&(this.ab=Be(this.ab||0,x<.3&&e.idle!=="formal"?1:0,6,t),this.ab>.01)){let at=.17*this.ab,j=[Pe(this.yaw),0,dn(this.yaw)];a.turn(n,F.upperarm_r,ue(j[0],0,j[2],-at)),a.turn(n,F.upperarm_l,ue(j[0],0,j[2],at))}if(u1[l.m]&&!v&&(this.robe=Be(this.robe||0,e.idle==="formal"&&x<.3?1:0,6,t),this.robe>.01)){let at=this.robe,j=[-.1,.22];a.turn(n,F.upperarm_r,ue(H[0],0,H[2],j[0]*at)),a.turn(n,F.lowerarm_r,ue(0,1,0,j[1]*at))}if(this.ease=Be(this.ease||0,v||e.idle&&e.idle!=="idle"?0:(1-this.sneakK)*(1-this.cbt)*(1-tn(.1,.9,x)),8,t),this.ease>.01){let at=this.ease,j=(dt,Ft)=>a.turn(n,F[dt],ue(T[0],0,T[1],Ft*at));j("thigh_l",-.085),j("thigh_r",.085),j("foot_l",.085),j("foot_r",-.085),C||(j("upperarm_l",-.16),j("upperarm_r",.16))}let X=0;e.look!=null&&!(v&&!y.look)&&(X=Tn(e.look-this.yaw),bs(X)>2.2&&(X=0),X=Ci(-1.15,ti(1.15,X))),this.look=Be(this.look,X,6,t),bs(this.look)>.01&&(a.turn(n,F.spine_03,ue(0,1,0,this.look*.2)),a.turn(n,F.neck_01,ue(0,1,0,this.look*.3)),a.turn(n,F.Head,ue(0,1,0,this.look*.45))),this.weapon(t,e,x,v?y:C),a.palette(),this.facial(t,e,X),this.sheath(e);let lt=[-h*.035,bs(h)+bs(u)>.5?.03:0,-u*.035],ht=this.lag;this.lgv||(this.lgv=[0,0,0]);let q=90,rt=11,ut=ti(t,.033);"xyz".split("").forEach((at,j)=>{this.lgv[j]+=((lt[j]-ht[at])*q-this.lgv[j]*rt)*ut,ht[at]=Ci(-.3,ti(.3,ht[at]+this.lgv[j]*ut))}),o&&(ht.set(0,0,0,1),this.lgv=[0,0,0]),this.scarf&&this.scarf.step(t,a,h,u,this.yaw,o),this.fx(e,t),this.v=x,this.pos=[e.x,e.y,e.z]}facial(t,e,i){let n=this.cl.bi.Head,r=this.fm,a=this.st.e;if(!r)return this.sk.face(n);if(a.dist>15&&!a.near)return this.sk.face(n,r,m1);let l=this.fc,c=this.ft,o=fp[e.mood]||fp.calm,h=(m,x,y)=>{l[m]=t>0?Be(l[m],x,y,t):x};c.b-=t;let u=0;c.b<.17&&(u=c.b>.1?(.17-c.b)/.07:c.b>.06?1:Ci(0,c.b/.06)),c.b<=0&&(c.b=Math.random()<.16?.3:(1.6+Math.random()*4.2)*(o.blink||1)),c.s-=t,c.s<=0&&(c.s=.5+Math.random()*2.2,c.sx=(Math.random()-.5)*.2,c.sy=(Math.random()-.5)*.09);let f=e.look!=null?Ci(-.42,ti(.42,i-this.look*.95)):0,d=e.look!=null?.35:1;c.x=Be(c.x,f+c.sx*d,26,t),c.y=Be(c.y,(o.ep||0)+c.sy*d,26,t),l.ey=c.x,l.ep=c.y,c.k+=t*(e.talk?1:0);let p=e.talk||0,g=p*Ci(0,.42+.36*Pe(c.k*23)+.3*Pe(c.k*14.3+1)+.22*Pe(c.k*37)),A=p*.3*Pe(c.k*9.1+2);h("jaw",o.jaw+g*.42,p?26:12),h("ld",o.ld,10),h("bi",o.bi+p*.25*Pe(c.k*3.1),9),h("bo",o.bo+p*.22*Ci(0,Pe(c.k*2.3)),9),h("mo",o.mo+A,p?16:7),h("lu0",o.lu+Ci(0,c.y)*.9,12),l.lu=this.L.blind?1:l.lu0+(1.02-l.lu0)*(o.shut?0:u),this.sk.face(n,r,l)}stancePose(t){let e=this.cl,i=this.L.st;return e.sample(i==="two"||i==="one"?"atkA":"sidle",0,t),t}idlePose(t,e,i){let n=this.cl,r=mt.uTime.value+this.rnd;if(this.cbt>.98&&!i)return this.stancePose(e);let a=i||"idle";return a!==this.idn&&(this.idp=this.idn,this.idn=a,this.idk=this.idp?1:0),n.sample(a,r*(t.idleR||.85),e),this.idk>.002&&(this.idk=Be(this.idk,0,2.6,.016),this.idp!=="stance"&&e.blend(n.sample(this.idp,r*(t.idleR||.85),g1),this.idk)),this.cbt>.01&&!t.idle&&e.blend(this.stancePose(za),this.cbt),e}clipPose(t,e,i){let n=this.cl;if(t.cut){let r=A1[t.cut],a=t.u,l=a<=1?r[1]+(r[2]-r[1])*tn(0,1.15,a)*1.02:a<=2?r[2]+(r[3]-r[2])*(a-1):r[3]+(r[4]-r[3])*(1-(1-ti(1,a-2))**1.6);n.sample(r[0],ti(l,r[4]),e)}else n.sample(t.c,t.t||0,e,t.phase);return t.mix&&e.blend(n.sample(t.mix[0],t.mix[1],Nl),t.mix[2],t.mix[3]?n.mUp:null),e}weapon(t,e,i,n){let r=this.L,a=this.sk,l=this.po,c=this.rig.bi,o=this.wP||(this.wP=[0,0,0]),h=this.wQ||(this.wQ=new Float32Array(4));if(this.hoK=Be(this.hoK||0,e.hold?1:0,6,t),e.hold&&(this.ho=e.hold),this.hoK>.01&&this.ho){let p=new Float32Array(4),g=new Float32Array(4),A=this.yaw,m=Pe(A),x=dn(A),y=this.rig.h/1.74;for(let[v,E,S]of[["r",this.ho.r,-1],["l",this.ho.l,1]])E&&(a.gripWorld(v,o,g),ri(p,0,ue(x,0,-m,E[3]),0,g,0),E[4]&&ri(p,0,ue(0,1,0,E[4]),0,p.slice(),0),a.armIK(l,v,[e.x+(x*E[0]+m*E[2])*y,e.y+E[1]*y,e.z+(-m*E[0]+x*E[2])*y],p,this.hoK,[S*.7,-1,-.3]))}if(!this.wn){this.wk=0;return}let u=r.st,f=this.rig.h/1.74,d=u==="one"||u==="two"?null:cp[u];if(d&&!(n&&n.free)){let p,g=11;n&&n.keys?([p]=p1(d[n.keys]||d.sweep||d.thrust,n.u),g=n.u>1&&n.u<2.4?60:16):n&&n.pose&&d[n.pose]?(p=d[n.pose],g=16):e.guard&&d.block?(p=d.block,g=20):e.st==="combat"&&d.stance?p=i>2.6?d.run:d.stance:p=i>2.4&&d.run?d.run:i>.4&&d.walk?d.walk:d.idle,e.poseP&&(p=e.poseP,e.poseF&&(g=e.poseF)),(!this.kp||t<=0||this.kpj)&&(this.kp=[p[0].slice(),p[1].slice(),p[2].slice()],this.kpj=0);let A=1-Ph(-g*t);for(let S=0;S<3;S++)for(let _=0;_<3;_++)this.kp[S][_]+=(p[S][_]-this.kp[S][_])*A;let m=i>.4?Pe(this.ph*4*lp)*.018:Pe(mt.uTime.value*1.9+this.rnd)*.006;this.gl=this.gl==null?p[3]:p[3]?(this.gl||p[3])+(p[3]-(this.gl||p[3]))*A:this.gl,this.ikL=Be(this.ikL,p[3]&&!(n&&n.nol)?1:0,14,t);let x=this.kp,y=Qa(x[1],x[2]);ri(h,0,a.qr,0,y,0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest();yi(a.qr,0,x[0][0]*f,x[0][1]*f+m+v*.8,x[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z;let E=e.held===0?0:1;a.armIK(l,"r",o,h,E,[-.45,-1,-.35]),a.gripWorld("r",o,h),this.gl&&this.ikL>.01&&(yi(h,0,0,this.gl*(u==="great"&&this.gl<0,1)*f,0,Ei,0),a.armIK(l,"l",[o[0]+Ei[0],o[1]+Ei[1],o[2]+Ei[2]],u==="gun"||u==="pole"&&this.gl>0?this.flip(h):h,this.ikL,[.5,-1,-.2]))}else{let p=cp[u],g=p&&e.out!==!1&&e.st==="combat"&&!n&&e.held!==0;if(this.kw=Be(this.kw||0,g?1:0,g?9:30,t),this.kw>.01&&p){let m=i>2.6?p.run:e.high&&p.heavy?p.heavy:p.stance;this.kp||(this.kp=[m[0].slice(),m[1].slice(),m[2].slice()]);let x=1-Ph(-10*t),y=this.kp;for(let S=0;S<3;S++)for(let _=0;_<3;_++)y[S][_]+=(m[S][_]-y[S][_])*x;ri(h,0,a.qr,0,Qa(y[1],y[2]),0);let v=a.pw[c.spine_03*3+1]-e.y-this.restChest(),E=i>.4?Pe(this.ph*4*lp)*.02:Pe(mt.uTime.value*1.9+this.rnd)*.007;yi(a.qr,0,y[0][0]*f,y[0][1]*f+E+v*.8,y[0][2]*f,o,0),o[0]+=e.x,o[1]+=e.y,o[2]+=e.z,a.armIK(l,"r",o,h,this.kw,[-.6,-1,-.3])}a.gripWorld("r",o,h);let A=u==="two"&&e.out!==!1&&(e.st==="combat"||n)&&!(n&&n.nol)&&!(i>2.6&&!n);if(this.ikL=Be(this.ikL,A?1:0,14,t),this.ikL>.01){yi(h,0,0,-.125,0,Ei,0);let m=c.upperarm_l*3,x=[o[0]+Ei[0],o[1]+Ei[1],o[2]+Ei[2]],y=Si(x[0]-a.pw[m],x[1]-a.pw[m+1],x[2]-a.pw[m+2]),v=this.rig.len.al+this.rig.len.bl,E=this.ikL*(1-tn(v*.92,v*1.12,y));a.armIK(l,"l",x,h,E,[.6,-1,0])}}if(this.lfK=Be(this.lfK||0,e.lift?1:0,9,t),this.lfK>.02){let p=new Float32Array(4),g=new Float32Array(4),A=this.yaw,m=Pe(A),x=dn(A),y=this.rig.h;for(let[v,E]of[["r",-1],["l",1]])a.gripWorld(v,o,g),ri(p,0,ue(x,0,-m,-2.55),0,g,0),a.armIK(l,v,[e.x+m*.17+x*E*.12,e.y+y*1.12,e.z+x*.17-m*E*.12],p,this.lfK,[E*.7,-.4,.2])}if(e.touch>.01){let p=new Float32Array(4),g=new Float32Array(4),A=this.yaw+this.look,m=Pe(A),x=dn(A),y=c.Head*3,v=[a.pw[y],a.pw[y+1],a.pw[y+2]];for(let[E,S]of[["r",-1],["l",1]])a.gripWorld(E,o,g),ri(p,0,ue(x,0,-m,-.9),0,g,0),a.armIK(l,E,[v[0]+m*.115+x*S*.105,v[1]+.055,v[2]+x*.115-m*S*.105],p,e.touch,[S*.8,-1,.1])}if(this.drawn=e.out!==!1,this.wo){let p=!(e.out===!1&&!this.so)||!!d;this.wo[0].visible=this.wo[1].visible=p&&e.alpha!==0&&e.hideW!==!0,this.drawn&&a.setExtra(32,o,h)}}flip(t){let e=new Float32Array(4);return ri(e,0,t,0,[0,1,0,0],0),e}restChest(){return this._rc||(this._rc=this.rig.P[this.rig.bi.spine_03][1])}sheath(t){if(!this.so)return;let e=this.sk,i=this.rig.h/1.74,n=this.shn==="nins",r=n?[.155*i,this.rig.leg+.1*i,.06*i]:[.165*i,this.rig.leg+.09*i,.09*i],a=new Float32Array(n?Qa([.3,-.42,-.86],[0,.9,-.45]):Qa([.26,-.34,-.9],[0,.93,-.36])),l=this.rig.bi.pelvis;if(e.attach(33,l,r,a),!this.drawn){let c=e.m;for(let o=0;o<12;o++)c[384+o]=c[396+o]}}bladeSeg(t){let e={nin:.6,kat:.76,nodachi:1.26,spear:1.3,naginata:1.44,kanabo:1.05,kama:.3,staff:1,tanto:.3}[this.wn]||.7,i={spear:.95,naginata:.92,kanabo:.45,kama:.2,staff:.5}[this.wn]||.12,n=this.wP,r=this.wQ;return yi(r,0,0,i,0,Ei,0),t[0]=n[0]+Ei[0],t[1]=n[1]+Ei[1],t[2]=n[2]+Ei[2],yi(r,0,0,e,this.wn==="kama"?.22:0,Ei,0),t[3]=n[0]+Ei[0],t[4]=n[1]+Ei[1],t[5]=n[2]+Ei[2],t}fx(t,e){let i=this.u.uFx.value;i.x=t.flash?ti(.75,t.flash):0,i.y=t.alpha==null?1:t.alpha,i.z=Be(i.z,t.tele||0,18,e),i.w=this.L.ghost?.45:t.cold||0;for(let l of this.objs){let c=l[0].material;if(c&&c.uniforms&&c.uniforms.uFx){let o=c.uniforms.uFx.value.y<.999;c.transparent!==o&&(c.transparent=o,c.needsUpdate=!1)}}let n=i.y>.01,r=this.st.e.dist>(this.st.e.q>2?17:11)?1:0;for(let l of this.objs){if(l[0]._lod&&(l[0].geometry=l[0]._lod[r]),l===this.wo){l[0].visible=l[1].visible=l[0].visible&&n;continue}l[0].visible=l[1].visible=n}let a=this.u.uRimC.value;a.x=mt.uSky.value.r,a.y=mt.uSky.value.g,a.z=mt.uSky.value.b,a.w=t.rim||.7,t.trail?(this.trail||(this.trail=new Oh(this.st,t.trail)),this.trail.col(t.trail),this.trail.push(this.bladeSeg(x1),e,!0,t.x,t.z)):this.trail&&this.trail.push(null,e,!1)}},x1=new Float32Array(6),pp=[["pelvis","spine_03",.168],["spine_03","neck_01",.15],["upperarm_l","upperarm_r",.098],["neck_01","Head",.1],["thigh_l","calf_l",.108],["thigh_r","calf_r",.108],["calf_l","foot_l",.07],["calf_r","foot_r",.07],["upperarm_l","lowerarm_l",.068],["upperarm_r","lowerarm_r",.068]],en=7,ai=new Float32Array((pp.length+1)*7),Uh=class{constructor(t,e,i,n,r,a,l,c,o){this.st=t,this.n=r,this.w=i,this.seg=n/(r-1),this.T=l,this.kn=c||[0,1.47,-.12],this.sh=o;let h=r*l;this.p=new Float32Array(h*3),this.o=new Float32Array(h*3),this.cn=new Float32Array(h*4),this.init=!1,this.a=null;let u=this.R=2*r-1,f=this.g=new Ke,d=u*l*en;this.pos=new Le(new Float32Array(d*3),3),this.nor=new Le(new Float32Array(d*3),3),this.pos.setUsage($e),this.nor.setUsage($e);let p=new Uint8Array(d*4),g=[];for(let m=0;m<l;m++)for(let x=0;x<u;x++)for(let y=0;y<en;y++){let v=(m*u+x)*en+y;p[v*4]=8+y/(en-1)*i*127,p[v*4+1]=x/u*n*127+m*90,p[v*4+2]=x===u-2?178:y%(en-1)?255:214,p[v*4+3]=150+100*ti(1,x/5),x<u-1&&y<en-1&&g.push(v,v+1,v+en,v+1,v+en+1,v+en)}f.setAttribute("position",this.pos),f.setAttribute("normal",this.nor),f.setAttribute("color",new Le(p,4,!0)),f.setIndex(g);let A={uRib:{value:new K(...Ol("#"+e))},uRibM:{value:a},uLag:{value:new Ot},uFx:{value:new Ot(0,1,0,0)},uRimC:{value:new Ot(1,.8,.7,.5)}};this.u=A,[this.m,this.md]=t.mats(A,!0),this.a=new pe(f,this.m),this.d=new pe(f,this.md);for(let m of[this.a,this.d])m.frustumCulled=!1,m.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d)}dispose(){this.st.e.extra.remove(this.a),this.st.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}capsules(t){let e=t.rig.bi,i=t.pw,n=t.rig.h/1.74,r=0;for(let a of pp){let l=e[a[0]]*3,c=e[a[1]]*3,o=r++*7;for(let h=0;h<3;h++)ai[o+h]=i[l+h],ai[o+3+h]=i[c+h];ai[o+6]=a[2]*n}if(this.sh){let a=t.m,l=396,c=r++*7;for(let o=0;o<3;o++)ai[c+o]=a[l+o*4+3]-a[l+o*4+1]*.16,ai[c+3+o]=a[l+o*4+3]+a[l+o*4+1]*this.sh;ai[c+6]=.045}return r}step(t,e,i,n,r,a){let l=e.rig.bi.neck_01*12,c=e.m,o=this.kn,h=this.n,u=this.p,f=this.o,d=this.cn,p=this.T,g=ti(.034,t)||0,A=ht=>c[l+ht*4]*o[0]+c[l+ht*4+1]*o[1]+c[l+ht*4+2]*o[2]+c[l+ht*4+3],m=A(0),x=A(1),y=A(2),v=-c[l+2],E=-c[l+6],S=-c[l+10],_=Si(v,E,S)||1;v/=_,E/=_,S/=_;let C=c[l],F=c[l+4],T=c[l+8];_=Si(C,F,T)||1,C/=_,F/=_,T/=_,_=Si(v,S)||1;let D=v/_,L=S/_,R=dp(D,L);if(!this.init||a||Si(m-this.ax,y-this.az)>1.2){this.init=!0;for(let ht=0;ht<p;ht++)for(let q=0;q<h;q++){let rt=(ht*h+q)*3,ut=p>1?ht*2-1:0;u[rt]=f[rt]=m+D*(.02+q*this.seg*.3)+C*ut*.05,u[rt+1]=f[rt+1]=x-q*this.seg*.92,u[rt+2]=f[rt+2]=y+L*(.02+q*this.seg*.3)+T*ut*.05}}else{let ht=Tn(R-this.hd),q=m-this.ax,rt=x-this.ay,ut=y-this.az;if(bs(ht)>1e-4||rt||q||ut)for(let at=0;at<p;at++)for(let j=1;j<h;j++){let dt=j/(h-1),Ft=.92-.5*dt,Mt=.3*(1-dt)*(1-dt),Lt=dn(ht*Ft),Qt=Pe(ht*Ft);for(let Pt of[u,f]){let Et=(at*h+j)*3,Yt=Pt[Et]-this.ax,ne=Pt[Et+2]-this.az;Pt[Et]=this.ax+Yt*Lt+ne*Qt+q*Mt,Pt[Et+1]+=rt*Mt,Pt[Et+2]=this.az-Yt*Qt+ne*Lt+ut*Mt}}}this.ax=m,this.ay=x,this.az=y,this.hd=R;let I=this.capsules(e),U=this.seg,V=mt.uWind.value,H=mt.uTime.value,O=this.st.e.world,Q=g>.02?2:1,W=g/Q,X=ti(1,Si(i,n)/3);for(let ht=0;ht<p*h;ht++)d[ht*4+3]*=Math.exp(-g*9);let lt=-(V.x*D+V.y*L);for(let ht=0;ht<Q;ht++)for(let q=0;q<p;q++){let rt=p>1?q*2-1:0;u[q*h*3]=m+C*rt*.018+v*.012,u[q*h*3+1]=x+F*rt*.018-.006,u[q*h*3+2]=y+T*rt*.018+S*.012;for(let ut=1;ut<h;ut++){let at=(q*h+ut)*3,j=ut/h,dt=1+.8*Pe(H*5.3+ut*.62+q*2.1)+.4*Pe(H*8.9+ut*1.1+q),Ft=V.z*(lt>0?2.6:4.4)*dt,Mt=Ci(0,lt)*.9,Lt=V.x+D*Mt,Qt=V.y+L*Mt,Pt=(1.1+2.2*X)*Pe(H*(4.6+4*X)-ut*.72+q*2.7)*j,Et=Lt*Ft+D*.5+C*Pt,Yt=Qt*Ft+L*.5+T*Pt,ne=-7.6+1.3*Pe(H*6.1+ut*.8+q)*(.35+X),Zt=u[at],Se=u[at+1],ae=u[at+2],ce=.956;u[at]=Zt+(Zt-f[at])*ce+Et*W*W,u[at+1]=Se+(Se-f[at+1])*ce+ne*W*W,u[at+2]=ae+(ae-f[at+2])*ce+Yt*W*W,f[at]=Zt,f[at+1]=Se,f[at+2]=ae}for(let ut=0;ut<6;ut++){for(let at=1;at<h;at++){let j=(q*h+at)*3,dt=j-3,Ft=u[j]-u[dt],Mt=u[j+1]-u[dt+1],Lt=u[j+2]-u[dt+2],Qt=Si(Ft,Mt,Lt)||1e-5,Pt=(Qt-U)/Qt,Et=at===1?1:.5;if(u[j]-=Ft*Pt*Et,u[j+1]-=Mt*Pt*Et,u[j+2]-=Lt*Pt*Et,at>1&&(u[dt]+=Ft*Pt*.5,u[dt+1]+=Mt*Pt*.5,u[dt+2]+=Lt*Pt*.5),at>1){let Yt=j-6,ne=u[j]-u[Yt],Zt=u[j+1]-u[Yt+1],Se=u[j+2]-u[Yt+2],ae=Si(ne,Zt,Se)||1e-5;if(ae<U*1.55){let ce=(ae-U*1.55)/ae*.35;u[j]-=ne*ce,u[j+1]-=Zt*ce,u[j+2]-=Se*ce}}}ut%2&&this.collide(q,I,m,y,D,L,C,T,O)}}if(p>1)for(let ht=2;ht<h;ht++){let q=ht*3,rt=(h+ht)*3,ut=u[rt]-u[q],at=u[rt+1]-u[q+1],j=u[rt+2]-u[q+2],dt=Si(ut,at,j),Ft=.035+.045*ti(1,ht/5);if(dt<Ft){dt<.004&&(ut=C*.01,at=0,j=T*.01);let Mt=(Ft-dt)/(dt||.01)*.25;u[q]-=ut*Mt,u[q+2]-=j*Mt,u[rt]+=ut*Mt,u[rt+2]+=j*Mt}}this.skin(C,F,T,v,E,S,H),this.pos.needsUpdate=this.nor.needsUpdate=!0}collide(t,e,i,n,r,a,l,c,o){let h=this.p,u=this.n,f=this.cn;for(let d=1;d<u;d++){let p=(t*u+d)*3,g=(t*u+d)*4;for(let v=0;v<e;v++){let E=v*7,S=ai[E+3]-ai[E],_=ai[E+4]-ai[E+1],C=ai[E+5]-ai[E+2],F=ti(1,Ci(0,((h[p]-ai[E])*S+(h[p+1]-ai[E+1])*_+(h[p+2]-ai[E+2])*C)/(S*S+_*_+C*C||1))),T=h[p]-ai[E]-S*F,D=h[p+1]-ai[E+1]-_*F,L=h[p+2]-ai[E+2]-C*F,R=Si(T,D,L)||1e-4,I=ai[E+6]*(v<4?ti(1,.62+d*.13):1)+.012;if(R<I+.05){let U=R<I?1:1-(R-I)/.05;if(U>f[g+3]&&(f[g]=T/R,f[g+1]=D/R,f[g+2]=L/R,f[g+3]=U),R<I){let V=I/R-1;h[p]+=T*V,h[p+1]+=D*V,h[p+2]+=L*V}}}let A=-(h[p]-i)*r-(h[p+2]-n)*a,m=bs((h[p]-i)*l+(h[p+2]-n)*c),x=-.01+Ci(0,m-.2)*1.2;if(A>x){let v=(A-x)*.34;h[p]+=r*v,h[p+2]+=a*v}let y=o.map?o.hAt(h[p],h[p+2])+.025:.025;h[p+1]<y&&(h[p+1]=y,f[g]=0,f[g+1]=1,f[g+2]=0,f[g+3]=1)}}skin(t,e,i,n,r,a,l){let c=this.p,o=this.n,h=this.R,u=this.pos.array,f=this.nor.array,d=this.cn;for(let p=0;p<this.T;p++){let g=(y,v)=>c[(p*o+(y<0?0:y>=o?o-1:y))*3+v],A=0,m=0,x=0;for(let y=0;y<h;y++){let v=y>>1,E=y&1,S=E?v+1:v,_=E?(9*(g(v,0)+g(v+1,0))-g(v-1,0)-g(v+2,0))/16:g(v,0),C=E?(9*(g(v,1)+g(v+1,1))-g(v-1,1)-g(v+2,1))/16:g(v,1),F=E?(9*(g(v,2)+g(v+1,2))-g(v-1,2)-g(v+2,2))/16:g(v,2),T=E?v:v-1,D=v+1,L=g(D,0)-g(T,0),R=g(D,1)-g(T,1),I=g(D,2)-g(T,2),U=Si(L,R,I)||1;L/=U,R/=U,I/=U;let V=y/2,H=.55*Pe(l*2.1+V*.5+p*2)+V*.05,O=(p*o+v)*4,Q=(p*o+S)*4,W=d[O+3],X=d[Q+3],lt=ti(1,(W+X)*.5),ht=d[O]*W+d[Q]*X,q=d[O+1]*W+d[Q+1]*X,rt=d[O+2]*W+d[Q+2]*X,ut=dn(H),at=Pe(H)*.6,j=t*ut+n*at,dt=e*ut+Pe(H)*.5,Ft=i*ut+a*at;if(lt>.02){let ce=R*rt-I*q,oe=I*ht-L*rt,ve=L*q-R*ht,z=Si(ce,oe,ve);if(z>1e-4){let ke=(ce*j+oe*dt+ve*Ft<0?-1:1)/z*lt;j=j*(1-lt)+ce*ke,dt=dt*(1-lt)+oe*ke,Ft=Ft*(1-lt)+ve*ke}}y&&(j=j*.55+A*.45,dt=dt*.55+m*.45,Ft=Ft*.55+x*.45);let Mt=j*L+dt*R+Ft*I;j-=L*Mt,dt-=R*Mt,Ft-=I*Mt,U=Si(j,dt,Ft)||1,j/=U,dt/=U,Ft/=U,A=j,m=dt,x=Ft;let Lt=R*Ft-I*dt,Qt=I*j-L*Ft,Pt=L*dt-R*j,Et=-1;Lt*ht+Qt*q+Pt*rt<0&&(Lt=-Lt,Qt=-Qt,Pt=-Pt,Et=1);let Yt=ti(1,V/3),ne=this.w*.5*(.34+.46*Yt*(2-Yt)+.26*V/o),Zt=ne*(.2-.09*V/o)*(1-.55*lt),Se=V*.42+p*1.9+l*1.1,ae=.008+.01*lt;for(let ce=0;ce<en;ce++){let oe=ce/(en-1)*2-1,ve=((p*h+y)*en+ce)*3,z=Zt*Pe(oe*4.3+Se)+ae,ke=Zt*4.3*dn(oe*4.3+Se)/ne,_e=oe*ne*(1-Zt/ne*.8),ye=y===h-1?oe*.022:0;u[ve]=_+j*_e+Lt*z+L*ye,u[ve+1]=C+dt*_e+Qt*z+R*ye,u[ve+2]=F+Ft*_e+Pt*z+I*ye,f[ve]=(Lt-j*ke)*Et,f[ve+1]=(Qt-dt*ke)*Et,f[ve+2]=(Pt-Ft*ke)*Et}}}}},v1="in vec3 position; in vec4 color; out vec4 vC; void main(){ vC=color; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",_1="in vec4 vC; uniform vec3 uC0,uC1,uC2; void main(){ float e=vC.r, a=vC.a; float ed=smoothstep(.72,1.,e); vec3 c=mix(uC0,uC1,smoothstep(0.,.85,e)); c=mix(c,uC2,ed*smoothstep(.25,1.,a)); float k=a*a*(.55*e*e+.95*ed*a)*(1.-smoothstep(.97,1.,e)*.6); oCol=vec4(c*k,1.); }",Oh=class{constructor(t,e){this.st=t,this.S=[];let i=this.M=160,n=this.g=new Ke;this.pos=new Le(new Float32Array(i*2*3),3),this.col_=new Le(new Float32Array(i*2*4),4),this.pos.setUsage($e),this.col_.setUsage($e),n.setAttribute("position",this.pos),n.setAttribute("color",this.col_);let r=[];for(let a=0;a<i-1;a++)r.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);n.setIndex(r),this.u={uC0:{value:new K},uC1:{value:new K},uC2:{value:new K}},this.m=Oe({v:v1,f:_1,u:this.u,transparent:!0,depthWrite:!1,blending:Vs,side:Ae}),this.o=new pe(n,this.m),this.o.frustumCulled=!1,this.o.matrixAutoUpdate=!1,t.e.fxs.add(this.o),this.life=.13,this.col(e)}col(t){this.c!==t&&(this.c=t,["uC0","uC1","uC2"].forEach((e,i)=>{let n=Ol(t[i]),r=[1.2,1.7,2.6][i];this.u[e].value.set(n[0]*r,n[1]*r,n[2]*r)}))}dispose(){this.st.e.fxs.remove(this.o),this.g.dispose(),this.m.dispose()}push(t,e,i,n=0,r=0){let a=this.S;for(let g of a)g.t+=e;if(i&&t){let g=new Float32Array(8),A=!this.on;for(let m=0;m<2;m++){let x=m?1:.42,y=t[0]+(t[3]-t[0])*x-n,v=t[1]+(t[4]-t[1])*x,E=t[2]+(t[5]-t[2])*x-r,S=dp(y,E);!A&&this.la&&(S=this.la[m]+Tn(S-this.la[m])),(this.la||(this.la=[0,0]))[m]=S,g[m*3]=S,g[m*3+1]=v,g[m*3+2]=Si(y,E)}g[6]=n,g[7]=r,a.push({p:g,t:0,g:A})}for(this.on=i;a.length&&a[0].t>this.life+.05;)a.shift();a.length>40&&a.shift();let l=this.pos.array,c=this.col_.array,o=0,h=this.M,u=9,f=this.q||(this.q=new Float32Array(8)),d=g=>{for(let A=0;A<2;A++){let m=o*6+A*3;l[m]=f[6]+Pe(f[A*3])*f[A*3+2],l[m+1]=f[A*3+1],l[m+2]=f[7]+dn(f[A*3])*f[A*3+2]}c[o*8]=0,c[o*8+4]=1,c[o*8+3]=c[o*8+7]=g,o++},p=(g,A,m,x,y)=>.5*(2*A+(m-g)*y+(2*g-5*A+4*m-x)*y*y+(3*A-g-3*m+x)*y*y*y);for(let g=0;g<a.length-1&&o<h-u;g++){if(a[g+1].g){o&&this.dup(l,c,o++);continue}let A=a[g>0&&!a[g].g?g-1:g],m=a[g],x=a[g+1],y=a[g+2<a.length&&!a[g+2].g?g+2:g+1];for(let v=0;v<u;v++){let E=v/u;for(let S=0;S<8;S++)f[S]=p(A.p[S],m.p[S],x.p[S],y.p[S],E);d(Ci(0,1-(m.t+(x.t-m.t)*E)/this.life))}}a.length>1&&o<h&&(f.set(a[a.length-1].p),d(Ci(0,1-a[a.length-1].t/this.life))),this.g.setDrawRange(0,Ci(0,o-1)*6),this.pos.needsUpdate=this.col_.needsUpdate=!0,this.o.visible=o>1}dup(t,e,i){for(let n=0;n<6;n++)t[i*6+n]=t[(i-1)*6+n];for(let n=0;n<8;n++)e[i*8+n]=n%4===3?0:e[(i-1)*8+n]}};var Qh=160,Ap=new de,y1=new Ji,E1=new K,S1=new K,mp=new xn,Va=class{constructor(t){this.e=t,this.k={};let e=t.Q.shq,i=`#define INST
`;this.m=Oe({v:i+Xr,f:i+Ml,u:Nt,shq:e,side:Ae}),this.md=Hi({v:i+Xr,u:Nt,side:Ae})}set(t){let e=this.k[t];if(e)return e;let i=this.e.props.geo(t);if(!i)return this.k[t]={n:0,none:1};let n=new xi;for(let o in i.attributes)n.setAttribute(o,i.attributes[o]);n.setIndex(i.index);let r=new je(new Float32Array(Qh*16),16),a=new je(new Float32Array(Qh*4),4);r.setUsage($e),a.setUsage($e),n.setAttribute("aX",r),n.setAttribute("aT",a);let l=new pe(n,this.m),c=new pe(n,this.md);for(let o of[l,c])o.frustumCulled=!1,o.matrixAutoUpdate=!1;return this.e.extra.add(l),this.e.extraSh.add(c),this.k[t]={ig:n,X:r,T:a,a:l,b:c,n:0}}begin(){for(let t in this.k)this.k[t].n=0}add(t,e,i,n,r={}){let a=this.set(t);if(a.none||a.n>=Qh)return;let l=a.n++;mp.set(r.rx||0,r.ry||0,r.rz||0,"YXZ"),Ap.compose(S1.set(e,i,n),y1.setFromEuler(mp),E1.setScalar(r.s||1)),Ap.toArray(a.X.array,l*16);let c=a.T.array,o=r.c;c[l*4]=o?o[0]:1,c[l*4+1]=o?o[1]:1,c[l*4+2]=o?o[2]:1,c[l*4+3]=r.e||0}end(){for(let t in this.k){let e=this.k[t];if(!e.none&&(e.ig.instanceCount=e.n,e.a.visible=e.b.visible=e.n>0,e.n))for(let i of[e.X,e.T])i.clearUpdateRanges(),i.addUpdateRange(0,e.n*i.itemSize),i.needsUpdate=!0}}dispose(){for(let t in this.k){let e=this.k[t];e.none||(this.e.extra.remove(e.a),this.e.extraSh.remove(e.b))}this.k={},this.m.dispose(),this.md.dispose()}},kl=class{constructor(){this.s=Array.from({length:ws},()=>({id:null,k:0,L:null})),this.tr=[]}flash(t,e,i,n,r,a,l=1){this.tr.push({x:t,y:e,z:i,c:n,r,life:a,t:0,I:l})}reset(){for(let t of this.s)t.id=null,t.k=0,t.L=null;this.tr=[]}update(t,e,i,n){for(let h of e)h.d=Math.hypot(h.x-i.x,(h.z-i.z)*.85)-h.r*.5+(h.pri||0);e.sort((h,u)=>h.d-u.d),this.tr=this.tr.filter(h=>(h.t+=t)<h.life);let r=Math.min(3,this.tr.length),a=new Map;for(let h of e.slice(0,ws-r))a.set(h.id,h);for(let h of this.s)h.id!=null&&a.has(h.id)?(h.L=a.get(h.id),a.delete(h.id),h.k=Math.min(1,h.k+t*3)):h.id!=null&&(h.k-=t*5,h.k<=0&&(h.id=null,h.k=0));for(let[h,u]of a){let f=this.s.find(d=>d.id==null);if(!f)break;f.id=h,f.L=u,f.k=u.d<-2&&this.warm||this.warm?.02:1}this.warm=1;let l=0,c=mt.uPL.value,o=mt.uPC.value;for(let h of this.tr.slice(-r)){let u=1-h.t/h.life;c[l].set(h.x,h.y,h.z,h.r),o[l].set(h.c[0],h.c[1],h.c[2]).multiplyScalar(u*u*h.I),l++}for(let h of this.s){if(h.id==null||l>=ws)continue;let u=h.L,f=u.f?1-u.f*(.5+.5*Math.sin(n*11.3+u.x*5.1)*Math.sin(n*7.1+u.z*3.7))*.55-u.f*.12*Math.sin(n*23.7+u.x):1,d=u.f?.035:0;c[l].set(u.x+Math.sin(n*9+u.z)*d,u.y+Math.sin(n*13+u.x)*d,u.z+Math.cos(n*8+u.x)*d,u.r),o[l].set(u.c[0],u.c[1],u.c[2]).multiplyScalar(f*h.k*h.k),l++}mt.uPN.value=l}};var{sin:ei,cos:Gl,abs:gp,min:ia,max:Ts,PI:Di,hypot:C1,sqrt:zh,exp:w1,acos:zC}=Math,M1=s=>{let t=new Vt("#"+s);return new K(t.r,t.g,t.b)},HC=new Float32Array(4),VC=new Float32Array(4);var Oi=(s,t)=>{let e=new Float32Array(4);return ri(e,0,s,0,t,0),e},rr=(s,t)=>{let e=[0,0,0];return yi(s,0,t[0],t[1],t[2],e,0),e},pn=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],na=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Wa=s=>C1(s[0],s[1],s[2]),I1={wolf:{curl:-.25,tail:.15},dog:{curl:.5,tail:.3},kuro:{side:.62,curl:1.42,tail:.4,base:1},boar:{curl:0,tail:.2,stiff:1}},Ql=class{constructor(t,e){this.S=t,this.key=e;let i=t.e.beasts,n=this.g=i.geo(e);if(!n._i){for(let o of["aJ","aM"])n.attributes[o].gpuType=vs;n._i=1}let r=this.B=n.userData.rig;this.n=r.length,this.ix={},r.forEach((o,h)=>this.ix[o.r]=h),this.q=Array.from({length:this.n},()=>new Float32Array([0,0,0,1])),this.p=r.map(o=>o.h.slice()),this.m=new Float32Array(504),this.T=I1[e],this.H=n.userData.height;let a=i.meta.pal[e].slice();for(;a.length<20;)a.push("000000");this.u={uB:{value:this.m},uPal:{value:a.map(M1)},uLag:{value:new Ot(0,0,0,1)},uFx:{value:new Ot(0,1,0,0)},uRimC:{value:new Ot(.8,.9,1,.8)},uDet:{value:t.st.det},uHgt:Nt.uHgt};let l=t.e.Q.shq;this.mt=Oe({v:sr,f:Gh,u:this.u,shq:l,side:Ae}),this.md=Hi({v:sr,u:this.u,side:Ae}),this.a=new pe(n.l1||n,this.mt),this.d=new pe(n.l2||n,this.md);for(let o of[this.a,this.d])o.frustumCulled=!1,o.matrixAutoUpdate=!1;t.e.extra.add(this.a),t.e.extraSh.add(this.d),this.sil=new Kr(t.e,n.l2||n,sr,this.u),this.ph=Math.random(),this.yaw=null,this.sp=0,this.dk=0,this.sit=0,this.lk=0,this.vy=0,this.pit=0,this.rnd=Math.random()*9;let c=this.ix;this.legs=["fl","fr","hl","hr"].map(o=>{let h=[0,1,2,3,4].map(g=>c[o+g]).filter(g=>g!=null),u=c[o+4],f=[c[o+1],c[o+2],c[o+3]],d=u!=null?r[u].h:r[f[2]].t,p={k:o,front:o[0]==="f",root:c[o+0],ch:f,paw:u,toe:d,L:[Wa(pn(r[f[1]].h,r[f[0]].h)),Wa(pn(r[f[2]].h,r[f[1]].h)),Wa(pn(d,r[f[2]].h))]};return p.reach=p.L[0]+p.L[1]+p.L[2],p})}silh(t,e,i,n){this.sil.set(t,e,i,this.u.uFx.value.y>.5?n:0)}dispose(){let t=this.S.e;this.sil.dispose(),t.extra.remove(this.a),t.extraSh.remove(this.d),this.mt.dispose(),this.md.dispose()}set(t,e,i){this.q[t].set(e),this.p[t][0]=i[0],this.p[t][1]=i[1],this.p[t][2]=i[2]}child(t,e){let i=this.B,n=i[t].p,r=rr(this.q[n],pn(i[t].h,i[n].h));this.set(t,e?Oi(this.q[n],e):this.q[n],na(this.p[n],r))}update(t,e){let i=this.S,n=this.B,r=this.ix,a=this.T,l=i.e.world;(this.yaw==null||e.jump)&&(this.yaw=e.yaw,this.px=e.x,this.pz=e.z);let c=Tn(e.yaw-this.yaw),o=c*(1-w1(-10*t));this.yaw=Tn(this.yaw+o),this.wv=Be(this.wv||0,t>0?o/t:0,9,t),this.sp=Be(this.sp,e.sp||0,9,t);let h=this.sp,u=i.time+this.rnd;this.dk=Be(this.dk,e.dead?1:0,7,t);let f=1-this.dk,d=this.legs[0].reach,p=h/zh(9.8*d),g=1-tn(.35,.6,p),A=tn(1.35,1.8,p),m=g*.95+(1-g-A)*.52+A*.42,x=g*.62+(1-g-A)*.46+A*.3,y=m*zh(d/.55)/(1+.12*Ts(0,p-1.8)),v=tn(.12,.5,h);this.ph=(this.ph+t/y*v)%1;let E=this.ph,S={hl:0,fl:.25*g+.5*(1-g-A)+.56*A,hr:.5*g+.5*(1-g-A)+.1*A,fr:.75*g+0+.66*A};S.fr<.2&&A<.5&&(S.fr=.75*g%1);let _=e.wind!=null&&!e.charge?e.wind:0,C=e.leap?e.bite:0;this.sit=Be(this.sit,e.sit?1:0,4,t);let F=ei(u*2.1)*.006*(1-v),T=v*(A*.055*ei(E*2*Di+1.1)+(1-A)*.014*ei(E*4*Di))-_*.13*this.H-(e.hurt?.05:0),D=0,L=v*A*.13*ei(E*2*Di)+(e.hurt?.12:0)+(C?-.55+C*1:0)-_*.02+(e.dig?.12:0)-this.sit*.55,R=Ts(-.22,ia(.22,-this.wv*h*.02))+this.dk*(Di/2)*(this.rnd>4.5?1:-1),I=ue(0,1,0,this.yaw),U=Oi(Oi(I,ue(0,0,1,R)),ue(1,0,0,L)),V=n[r.hip].h,H=[0,V[1]*.92,0],O=[e.x,e.y+(V[1]*.92+T+F)*f+this.dk*.17*(this.H/.8)-this.sit*V[1]*.28,e.z],Q=na(O,rr(U,pn(V,H))),W=v*A*.3*Gl(E*2*Di+.3)+_*.15,X=Ts(-.35,ia(.35,-this.wv*.05));this.set(r.hip,Oi(U,Oi(ue(1,0,0,W*.5),ue(0,1,0,X*-.6))),Q);let lt=["sp1","sp2","sp3"].filter(Et=>r[Et]!=null);for(let Et of lt)this.child(r[Et],Oi(ue(1,0,0,-W/lt.length*1),ue(0,1,0,X*.6)));let ht=e.look!=null?Tn(e.look-this.yaw):0;gp(ht)>2&&(ht=0),this.lk=Be(this.lk,Ts(-1,ia(1,ht)),5,t);let q=v*(1-A)*.05*ei(E*4*Di)-v*A*.1*ei(E*2*Di+.6),rt=Be(this.low||0,e.dig?.85:e.alert?.42:e.sniff?.8:v*A*.35,6,t);this.low=rt;let ut=e.bite!=null?ei(ia(1,e.bite*1.2)*Di):0,at=rt+q+_*.35-ut*.4-this.dk*.3;this.child(r.neck,Oi(ue(0,1,0,this.lk*.45+(e.idle2||0)),ue(1,0,0,at*(a.stiff?.25:.75)))),this.child(r.head,Oi(ue(0,1,0,this.lk*.5),ue(1,0,0,-at*.35+(e.dig?ei(u*15)*.1:0)+ut*.3))),r.jaw!=null&&this.child(r.jaw,ue(1,0,0,ut*.55+(e.alert?.1+.05*ei(u*9):.03+.05*v*(.5+.5*ei(u*8))))),r.nose!=null&&this.child(r.nose);let j=e.wag||0;for(let Et=0;Et<4;Et++){let Yt=r["ta"+Et];if(Yt==null)break;let ne=(Et===0?a.base||a.curl*.75:a.curl)*f+(v*.15-_*.2)*(Et?.3:1);this.child(Yt,Oi(Et===0&&a.side?Oi(ue(0,0,1,a.side*f),ue(0,1,0,a.side*.5*f)):ue(0,0,1,0),Oi(ue(0,1,0,(ei(u*(j?13:1.7)-Et*.7)*(a.tail*(j?1.1:.35))+this.wv*.05)*f),ue(1,0,0,ne+ei(u*1.3-Et)*.03))))}let dt=[ei(this.yaw),Gl(this.yaw)],Ft=Gl(this.yaw),Mt=ei(this.yaw);for(let Et of this.legs){let Yt=Et.ch;Et.root!=null&&this.child(Et.root);let ne=n[Yt[0]].p,Zt=na(this.p[ne],rr(this.q[ne],pn(n[Yt[0]].h,n[ne].h))),Se=((E+S[Et.k])%1+1)%1,ae=ia(Et.reach*.62,h*y*x*.5)*v,ce,oe,ve=0;if(Se<x)ce=ae*(1-2*Se/x),oe=0;else{ve=(Se-x)/(1-x);let Dt=ve*ve*(3-2*ve);ce=-ae+2*ae*Dt,oe=ei(ve*Di)*Et.reach*(.1+.1*A)*v}C&&(ce=(Et.front?1:-1)*Et.reach*.55*ei(C*Di),oe=Et.reach*.3*ei(C*Di),ve=.6),e.dig&&Et.front&&(ce=.05+.1*ei(u*15+(Et.k==="fl"?0:Di)),oe=.05+.05*Gl(u*15+(Et.k==="fl"?0:Di)));let z=Et.toe[0]*(1-.15*A),ke=Et.toe[2]+ce+(Et.front?0:this.sit*.26),_e=e.x+z*Ft+ke*Mt,ye=e.z-z*Mt+ke*Ft,St=l.map?l.hAt(_e,ye):0,ze=e.y-l.hAt(e.x,e.z),qt=[_e,St+Ts(0,ze)+Et.toe[1]+oe,ye],Xt=this.q[ne];if(this.dk>.01){let Dt=na(Zt,rr(Xt,[0,-Et.reach*.8,(Et.front?.1:-.05)*Et.reach]));Dt[1]=Ts(Dt[1],e.y+.05),qt=qt.map((te,It)=>te+(Dt[It]-te)*this.dk)}let B=Oi(I,ue(1,0,0,(Et.front,1*(ei(ve*Di)*(Et.front?.9:.75)+(Se<x?(Se/x)**3*.45*v:0)+_*.15)))),w=this.dk>.3?Xt:B,Y=rr(w,pn(Et.toe,n[Yt[2]].h)),ft=pn(qt,Y),st=pn(ft,Zt),At=Wa(st),xt=Et.L[0],et=Et.L[1],nt=(xt+et)*.995;At>nt&&(st=st.map(Dt=>Dt*nt/At),At=nt),At=Ts(At,gp(xt-et)+.01);let vt=Ts(-1,ia(1,(xt*xt+At*At-et*et)/(2*xt*At))),N=zh(1-vt*vt),it=st.map(Dt=>Dt/At),tt=rr(Xt,[0,0,Et.front?-1:1]),_t=tt[0]*it[0]+tt[1]*it[1]+tt[2]*it[2],gt=[tt[0]-it[0]*_t,tt[1]-it[1]*_t,tt[2]-it[2]*_t],yt=Wa(gt)||1,zt=[0,1,2].map(Dt=>Zt[Dt]+it[Dt]*xt*vt+gt[Dt]/yt*xt*N),se=na(Zt,st),pt=(Dt,te,It,Ie)=>{let qe=rr(Xt,pn(n[Ie].h,n[Dt].h)),qi=pn(It,te);this.set(Dt,Oi(Fl(qe[0],qe[1],qe[2],qi[0],qi[1],qi[2]),Xt),te)};pt(Yt[0],Zt,zt,Yt[1]),pt(Yt[1],zt,se,Yt[2]),this.set(Yt[2],w,se),Et.paw!=null&&this.set(Et.paw,this.dk>.3?Xt:Oi(I,ue(1,0,0,ei(ve*Di)*.9)),na(se,Y))}let Lt=this.m;for(let Et=0;Et<this.n;Et++){let[Yt,ne,Zt,Se]=this.q[Et],ae=n[Et].h,ce=this.p[Et],oe=Et*12,ve=1-2*(ne*ne+Zt*Zt),z=2*(Yt*ne-Zt*Se),ke=2*(Yt*Zt+ne*Se),_e=2*(Yt*ne+Zt*Se),ye=1-2*(Yt*Yt+Zt*Zt),St=2*(ne*Zt-Yt*Se),ze=2*(Yt*Zt-ne*Se),qt=2*(ne*Zt+Yt*Se),Xt=1-2*(Yt*Yt+ne*ne);Lt[oe]=ve,Lt[oe+1]=z,Lt[oe+2]=ke,Lt[oe+3]=ce[0]-(ve*ae[0]+z*ae[1]+ke*ae[2]),Lt[oe+4]=_e,Lt[oe+5]=ye,Lt[oe+6]=St,Lt[oe+7]=ce[1]-(_e*ae[0]+ye*ae[1]+St*ae[2]),Lt[oe+8]=ze,Lt[oe+9]=qt,Lt[oe+10]=Xt,Lt[oe+11]=ce[2]-(ze*ae[0]+qt*ae[1]+Xt*ae[2])}let Qt=this.u.uFx.value;Qt.x=e.flash||0,Qt.y=e.alpha==null?1:e.alpha,this.mt.transparent=Qt.y<.999,Qt.z=Be(Qt.z,e.tele||0,18,t);let Pt=this.u.uRimC.value;Pt.x=mt.uSky.value.r,Pt.y=mt.uSky.value.g,Pt.z=mt.uSky.value.b,(this.key==="kuro"||this.pet)&&(Pt.w=G.mapId==="grove"?3.4:1.4),T1(this)&&(this.a.geometry=i.e.dist>11?this.g.l1:this.g),this.a.visible=this.d.visible=Qt.y>.01,e.dead||(i.blob(e.x+dt[0]*.02,e.z+dt[1]*.02,.3*this.H/.8,.4),i.blob(e.x+dt[0]*.4*this.H,e.z+dt[1]*.4*this.H,.22*this.H/.8,.35),i.blob(e.x-dt[0]*.4*this.H,e.z-dt[1]*.4*this.H,.22*this.H/.8,.35))}},xp="uniform float uScat; in vec3 position; in vec3 normal; in vec4 aA; in vec4 aB; out vec3 vN; out vec3 vP; void main(){ float t=uTime*aB.x+aB.y; vec2 c=aA.xz; float R=aA.w*(1.+uScat*2.6); vec3 ctr=vec3(c.x+cos(t)*R,aA.y+sin(t*1.7+aB.y)*1.1,c.y+sin(t)*R); float s=sign(aB.x); vec3 f=vec3(-sin(t)*s,0.,cos(t)*s); vec3 l=vec3(f.z,0.,-f.x); float gl=max(uScat,smoothstep(-.2,.35,sin(uTime*.7+aB.z*5.))); float fl=sin(uTime*(8.5+aB.z*1.5)+aB.z*9.)*gl; vec3 p=position; float ax=abs(p.x); p.y+=fl*ax*ax*1.25+(1.-gl)*ax*.12; p.z-=abs(fl)*ax*.10; p.y+=-fl*.03; float bk=.38*s; vec3 q=vec3(p.x*cos(bk)-p.y*sin(bk),p.x*sin(bk)+p.y*cos(bk),p.z); vP=ctr+l*q.x+vec3(0.,1.,0.)*q.y+f*q.z; vN=l*normal.x+vec3(0.,normal.y,0.)+f*normal.z; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",b1="in vec3 vN; in vec3 vP; void main(){ Surf s=surf(); s.alb=vec3(.012,.012,.016); s.n=normalize(vN); if(!gl_FrontFacing) s.n=-s.n; s.gn=s.n; s.rough=.38; s.spec=1.; vec3 v=normalize(uCam-vP); oCol=vec4(fog(shade(s,vP,v,1.),vP),2.); }",T1=s=>s.g.l1,zl=class{constructor(t,e){let i=t.e,n=i.beasts.geo("raven"),r=new xi;r.setAttribute("position",n.attributes.position),r.setAttribute("normal",n.attributes.normal),r.setIndex(n.index);let a=new Float32Array(e.length*4),l=new Float32Array(e.length*4);e.forEach((c,o)=>{a.set([c.x,c.y,c.z,c.r],o*4),l.set([c.w,c.p,c.s,0],o*4)}),r.setAttribute("aA",new je(a,4)),r.setAttribute("aB",new je(l,4)),r.instanceCount=e.length,this.u=Object.assign({},Nt,{uScat:{value:0}}),this.m=Oe({v:xp,f:b1,u:this.u,shq:0,side:Ae}),this.md=Hi({v:xp,u:this.u,side:Ae}),this.a=new pe(r,this.m),this.d=new pe(r.l2||r,this.md),this.e=i,this.g=r;for(let c of[this.a,this.d])c.frustumCulled=!1,c.matrixAutoUpdate=!1;i.extra.add(this.a),i.extraSh.add(this.d)}dispose(){this.e.extra.remove(this.a),this.e.extraSh.remove(this.d),this.g.dispose(),this.m.dispose(),this.md.dispose()}};function vp(s){let{sin:t,cos:e,min:i,max:n,PI:r,round:a}=Math,l=d=>n(0,i(1,d)),c=(d,p)=>p<46&&(d<200||d>VW-150),o=(d,p,g,A,m,x,y)=>{ctx.fillStyle=y||"rgba(8,7,9,.62)",ctx.fillRect(d-g/2-.5,p-.5,g+1,A+1),ctx.fillStyle=x,ctx.fillRect(d-g/2,p,g*l(m),A)},h=(d,p,g,A)=>{ctx.save(),ctx.translate(d,p);let m=6.2,x=1.2+2.6*g;ctx.beginPath(),ctx.moveTo(-m,0),ctx.quadraticCurveTo(0,-x*1.9,m,0),ctx.quadraticCurveTo(0,x*1.9,-m,0),ctx.closePath(),ctx.fillStyle="rgba(8,7,9,.72)",ctx.fill(),ctx.save(),ctx.clip(),ctx.fillStyle=A?"#e2522e":"#e0b860",ctx.fillRect(-m,-x*2,m*2*g,x*4),ctx.fillStyle="#140c0a",ctx.beginPath(),ctx.arc(0,0,i(x*.85,2),0,r*2),ctx.fill(),ctx.restore(),ctx.lineWidth=.8,ctx.strokeStyle=A?"#ffb090":"#f2e2b8",ctx.stroke(),ctx.restore()},u=(d,p,g,A=1)=>{ctx.save(),ctx.translate(d,p),ctx.scale(A,A),ctx.beginPath(),ctx.moveTo(-1.7,-11),ctx.lineTo(1.7,-11),ctx.lineTo(.8,-3.2),ctx.lineTo(-.8,-3.2),ctx.closePath(),ctx.moveTo(1.4,-.6),ctx.arc(0,-.6,1.4,0,r*2),ctx.lineWidth=2,ctx.strokeStyle="rgba(8,7,9,.75)",ctx.lineJoin="round",ctx.stroke(),ctx.fillStyle=g,ctx.fill(),ctx.restore()},f=(d,p,g)=>{let A=.5+.5*t(g*26);ctx.save(),ctx.translate(d,p),ctx.rotate(r/4),ctx.fillStyle=`rgba(${150+70*A|0},16,10,.92)`,ctx.fillRect(-6.4,-6.4,12.8,12.8),ctx.strokeStyle="#ffd9c8",ctx.lineWidth=.7,ctx.strokeRect(-5.4,-5.4,10.8,10.8),ctx.restore(),text("\u5371",d,p-5.6,{size:10.5,bold:!0,align:"center",color:"#fff2ea",shadow:!1})};s.drawOverlay=function(){if(!this.ready||this.cur!==(G.map&&G.map.id))return;let d=(A,m,x)=>this.toScreen(A,m,x),p=this.time,g=[];for(let A of G.ents)!A.dead&&A.state==="search"&&A.lastSeen&&!g.some(m=>Math.hypot(m.x-A.lastSeen.x,m.y-A.lastSeen.y)<24)&&g.push(A.lastSeen);for(let A of g){if(Math.hypot(A.x-G.pl.x,A.y-G.pl.y)<20)continue;let[m,x]=d(A.x,A.y,.05),y=15+t(p*2.6)*1;ctx.save(),ctx.translate(m,x),ctx.scale(1,.74),ctx.rotate(p*.25),inkImg("enso",-y,-y,y*2,y*2,"#cfd8ea",.42),ctx.restore(),h(m,x,.5,!1)}for(let A of G.ents){if(A.dead)continue;let m=this.st.act.get("e"+this.idOf(A)),x=(m?m.rig.h:1.05)*(A.pose?.8:1)+(A.z||0)*.05,[y,v]=d(A.x,A.y,x+.3);if(!(y<-30||y>VW+30||v<-30||v>VH+30||c(y,v))){if(A.state==="alert")u(y,v,"#ff4a2c",1+.35*n(0,1-A.t*5));else if(A.state==="suspicious"||A.aware>.05&&!inCombat(A))h(y,v-5,l(A.aware),A.aware>.6);else if(A.state==="search")h(y,v-5,.55+.2*t(p*4),!1);else if(A.st.blind>0||A.st.stun>0||A.state==="broken")for(let E=0;E<3;E++){let S=p*5+E*2.1;ctx.globalAlpha=.55+.45*t(S),ctx.fillStyle="#ffe9a8";let _=y+e(S)*6,C=v-1+t(S)*1.8;ctx.beginPath(),ctx.moveTo(_,C-1.8),ctx.lineTo(_+.6,C-.6),ctx.lineTo(_+1.8,C),ctx.lineTo(_+.6,C+.6),ctx.lineTo(_,C+1.8),ctx.lineTo(_-.6,C+.6),ctx.lineTo(_-1.8,C),ctx.lineTo(_-.6,C-.6),ctx.fill(),ctx.globalAlpha=1}if(A.state==="wind"&&A.perilous&&f(y,v-12,A.t),A.marked>0&&!inCombat(A)&&(ctx.globalAlpha=i(1,A.marked),ctx.fillStyle="#e8d8a0",ctx.beginPath(),ctx.moveTo(y-3,v-15),ctx.lineTo(y+3,v-15),ctx.lineTo(y,v-10.5),ctx.fill(),ctx.globalAlpha=1),!A.boss){let[E,S]=d(A.x,A.y,x+.12);if(A.hp<A.maxhp&&o(E,S,22,1.8,A.hp/A.maxhp,"#c8402c"),A.posture>1){let _=l(A.posture/A.postureMax);ctx.fillStyle=A.state==="broken"?"#ff5a3c":_>.75?"#ffb040":"#d8a048",ctx.fillRect(E-11*_,S+3,22*_,1.1)}}if(G.dbTarget===A){let E=.5+.5*t(p*8),[S,_]=d(A.x,A.y,x*.62);ctx.save(),ctx.translate(S,_),ctx.rotate(p*.8),ctx.strokeStyle=`rgba(255,70,44,${.65+E*.35})`,ctx.lineWidth=1.3;for(let T=0;T<4;T++)ctx.beginPath(),ctx.arc(0,0,9+E*1.6,T*r/2+.25,T*r/2+1.2),ctx.stroke();ctx.restore(),ctx.fillStyle="#ff4a2c",ctx.beginPath(),ctx.arc(S,_,1.8,0,r*2),ctx.fill();let C=G.pl,F=C.y<A.y-2&&Math.abs(C.x-A.x)<34?d(C.x,C.y,2.05)[1]-6:1e4;UI.prompt3d={x:y,y:i(v-12,F),s:A.dbKind==="assassinate"?"Assassinate":"Deathblow",c:"#ff9a84"}}}}for(let A of G.fx)if(A.type==="num"){let m=A.t/A.life,x=1-(1-m)*(1-m),[y,v]=d(A.x,A.y+14,1.35),E=m<.12?1.35-m*2.9:1,S=A.s.length>4,_=S?0:A.side||0,C=(A.lane||0)>>(S?0:1);ctx.globalAlpha=l(1.7-m*1.7),text(A.s,y+_*(15+3*A.s.length+11*x),v+3-20*x+7*m*m-C*12-(S?6:0),{size:(A.big?13:9.5)*E,bold:!0,align:"center",color:A.col}),ctx.globalAlpha=1}this.itemHint&&this.itemHint(d)}}var B1=[6.0606060606060606,6.944444444444445,8.333333333333334,11.11111111111111,16.666666666666668],Hl=class{constructor(t){this.o=t,this.mode=0,this.floor=.7,this.reset()}reset(t){this.b=[],this.last=null,this.disp=t?this.disp:0,this.div=t?this.div:1,this.k=t?this.k:1,this.bad=this.good=0,this.wait=40,this.ceil=t?this.ceil:1,this.upAt=-1,this.n=0}tick(t,e){let i=this.last==null?0:t-this.last;if(this.last=t,this.n++,i>0&&i<120&&e)this.wait>0?this.wait--:(this.b.push(i),this.b.length>=90&&(this.judge(this.b.sort((n,r)=>n-r)),this.b=[]));else if(!e&&(this.b.length=0,i>5&&i<40&&(this.idle=this.idle||[],this.idle.push(i),this.idle.length>=60))){let n=this.idle.sort((r,a)=>r-a)[12];(!this.hint||n<this.hint)&&(this.hint=Math.max(1e3/170,n)),this.idle=[]}return this.div>1&&this.n%this.div!==0}judge(t){let e=t[Math.floor(t.length*.08)];for(let r of B1)if(Math.abs(e-r)<r*.13){e=r;break}e=Math.min(e,1e3/60,this.hint||99),!this.disp||e<this.disp*.87?this.disp=e:e>this.disp*1.2?(this.slowN=(this.slowN||0)+1,this.slowN>4&&(this.disp=e,this.slowN=0)):this.slowN=0;let i=this.disp,n=t.filter(r=>r>i*1.45).length/t.length;this.mode===1&&i<12.5?this.div=Math.max(1,Math.round(16.6/i)):this.mode===2&&(this.div=1),n>.09?(this.good=0,(++this.bad>=2||n>.5)&&(this.bad=0,this.down(i))):(this.bad=0,n<.025&&++this.good>=9&&(this.good=0,this.up()))}set(t){this.k=t,this.wait=24,this.o.scale(t)}down(t){this.upAt>=0&&this.n-this.upAt<700&&(this.ceil=this.k*.93,this.upAt=-1);let e=this.div===1&&t<12.5&&this.mode===0;if(e&&this.k<=.87){this.div=Math.max(2,Math.round(16.6/t)),this.ceil=1,this.set(1);return}this.k>this.floor+.01?this.set(Math.max(this.floor,this.k*(e?.93:.89))):this.o.slower()}up(){this.k>=this.ceil-.01||(this.upAt=this.n,this.set(Math.min(this.ceil,this.k*1.08)))}};var{sin:Kt,cos:Me,abs:ui,min:Jt,max:oi,PI:Xl,hypot:fe,atan2:wi,exp:Vh,floor:Mi,sqrt:hw}=Math,bt=.1,Ye=1.6,Kh=K,R1=s=>{let t=new Vt(s);return[t.r,t.g,t.b]},_p={},Vl=s=>_p[s]||(_p[s]=R1(s)),sa=(s,t)=>{let e=Kt(s*127.1+t*311.7)*43758.5453;return e-Mi(e)},An=(s,t,e,i)=>s+(t-s)*(1-Vh(-e*i));var es=s=>Xl/2-s,ot=(s,t)=>s+Math.random()*(t-s),D1="CUXOVKL_t",yp="kagenuma_g3",b=window.R3={U:mt,T:1,ok:!1,active:!1,want3d:!0,q:2,lens:1,ready:!1,time:0,prog:0,cur:null,camK:{d:25,p:48,y:0,fov:28,fy:.9},ov:null,loadSettings(){let s={};try{s=JSON.parse(localStorage.getItem(yp)||"{}")||{}}catch{}let t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0;this.q=s.q!=null?s.q:t?1:2,this.lens=s.lens!=null?s.lens:1,this.auto=s.auto!==!1,this.man=!!s.man},saveSettings(){try{localStorage.setItem(yp,JSON.stringify({q:this.q,lens:this.lens,auto:this.auto,man:this.man}))}catch{}},init(){this.loadSettings();let s=document.getElementById("world");return this.e=new bl(s,this.q),this.ok=!0,!0},async load(s){let t=this.e;await t.load(e=>{this.prog=e,s&&s(e)}),this.resize(),this.st=new Ha(t),this.pr=new Va(t),this.lt=new kl,this.ps=new Ua(t),this.packs={},t.world.uFlow=t.world.uFlow||{value:new Ot(0,1,.35,1)},this.ready=!0,this.active=!0,this.ps.onDrop=e=>{Math.random()<.8&&this.blots.push({x:e.x,z:e.z,s:ot(.05,.16),t:0,life:26,r:ot(0,6),k:Math.random()}),this.blots.length>90&&this.blots.shift()}},async loadPackFor(s){return this.packs[s]||(this.packs[s]=await Cs(this.e.base+"maps/"+s+".kgp"))},async prepare(s){if(!this.ready)return;let t=await this.loadPackFor(s),e=this.envFor(s);if(this.cur===s&&this.e.world.pk===t){La(e,this.e),this.resetMap(s);return}for(let n in this.packs)n!==s&&delete this.packs[n];let i=this.e;this.st.clear(),La(e,i),i.world.build(t),La(e,i),this.cur=s,this.pk=t,this.ravens(s),this.resetMap(s)},envFor(s){return Zd(s,typeof skyNow=="function"?skyNow(s):null)},ravens(s){this.rv&&(this.rv.dispose(),this.rv=null);let t=Q1[s];if(!t||!this.e.beasts)return;let e=[];t.forEach(([i,n,r,a,l],c)=>{for(let o=0;o<l;o++){let h=a*(.8+.22*o),u=(c+o)%2?1:-1;e.push({x:i*1.6,y:r+o*.9+this.e.world.hAt(i*1.6,n*1.6),z:n*1.6,r:h,w:u*4.2/h,p:c*2.1+o*(.55+.2*c),s:(c*3+o)%5/5})}}),this.rv=new zl(this,e)},dropBeasts(){if(this.beasts){for(let s of this.beasts.values())s.dispose();this.beasts.clear()}},resetMap(s){this.ps.clear(),this.lt.reset(),this.blots=[],this.dropBeasts(),this.env=this.envFor(s),this.applyLens(),this.cells=null,this.snap=!0,this.warmW=6,this.mem=new WeakMap,this.dying=[]},setQuality(s,t){if(this.q=clamp(s,0,3),this.man=!t,this.saveSettings(),!this.ready)return;let e=this.e;this.pr.dispose(),this.st.clear(),this.dropBeasts(),e.scale=1;{let i=this.pace.mode;this.pace.reset(),this.pace.mode=i,this.pace.floor=[.6,.7,.72,.6][this.q]}e.setQ(this.q);for(let i of["Q","D"])e.fxs.remove(this.ps[i].o);this.pr=new Va(e),this.ps=Object.assign(new Ua(e),{onDrop:this.ps.onDrop}),this.st=new Ha(e),this.beasts=null,this.cur&&(La(this.env,e),this.applyLens()),this.snap=!0},setLens(s){this.lens=clamp(s,0,2),this.saveSettings(),this.applyLens()},applyLens(){let s=this.env;if(!s||!this.e)return;let t=[{b:.55,v:.5,g:0,s:.5},{b:1,v:1,g:.45,s:.26},{b:1.35,v:1.2,g:1,s:.3}][this.lens],e=this.e.pp;e.bloom=s.bloom*t.b,e.vig=s.vig*t.v,e.grain=t.g,e.sharpen=t.s},resize(){if(!this.ok)return;let s=innerWidth,t=innerHeight;this.e.r&&(this.ready||this.prog>.5)&&this.e.resize(s,t,window.devicePixelRatio||1)},toScreen(s,t,e=0){let i=s*bt,n=t*bt,r=this.e.project(i,this.e.world.hAt(i,n)+e,n,Bp);return[(r.x*cv.width-OX)/SCALE,(r.y*cv.height-OY)/SCALE]}};b.idOf=s=>ns(s).id;var Bp={},Hh=new Kh;b.titleCam=()=>{b.title=1,b.camO={d:8.6,p:8,y:-5,fy:1.72,x:G.pl.x*bt-1.9,z:G.pl.y*bt-.5,dof:.22,k:1},b.titleO=b.camO,b.snap=!0};var F1=[[-2.7,-6.6,2.1],[-.9,-5.6,1.3],[.8,-6.9,2.3],[2.6,-5.7,1.6],[4.4,-7,2]];function L1(s){b.wz0==null&&(b.wz0=mt.uWind.value.z),mt.uWind.value.z=1.25+.3*Kt(b.time*.5);let t=G.pl.x*bt,e=G.pl.y*bt,i=b.e.world,n=b.camO;n.y=-5+1.6*Kt(b.time*.11),n.x=t-1.9+.18*Kt(b.time*.13+1),F1.forEach(([r,a,l],c)=>{let o=t+r,h=e+a,u=i.hAt(o,h);b.ps.fire("tf"+c,o,u+.1,h,l,s,.8),b.glow(o,u+.7*l,h,2.2*l,[1.5,.62,.18],.3),b.LL.push({id:"tl"+c,x:o,y:u+1.5,z:h+.6,r:11,c:[6.5,2.7,.85],f:.5,pri:-9}),b.ps.rate("ts"+c,1.1,s,()=>b.ps.add({k:"smoke",x:o,y:u+1.4*l,z:h,vx:0,vy:ot(.8,1.5),vz:0,wd:.9,w:ot(.6,1.1),gr:2.8,c:[.09,.075,.07],a:.3,life:ot(4,7),ro:ot(-.4,.4)}))})}var Rp=()=>G.alpha==null?1:G.alpha,Yl=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.px:s.x,e=s._ox;return e==null||ui(t-e)>24?t:e+(t-e)*Rp()},Jl=s=>{let t=s.px!=null&&s.isPlayer==null&&s.spr&&s.x0!=null?s.py:s.y,e=s._oy;return e==null||ui(t-e)>24?t:e+(t-e)*Rp()},is=(s,t)=>(t.x=Yl(s)*bt,t.z=Jl(s)*bt,t.y=b.e.world.hAt(t.x,t.z)+(s.z||0)*bt*.5,t),ns=s=>{let t=b.mem.get(s);return t||b.mem.set(s,t={id:++P1,t:0,n:0}),t},P1=0,Ep={nin:["nin","nins"],kat:["kat","kats"],kama:["kama",null],dark:["nin","nins"]};function N1(s){let t=ITEMS[P.eq.weapon]||{},e=Ep[t.wt]||Ep.nin,i=t.trail||["#6a7888","#a0b0c0","#e8eef4"];if(b.wk!==P.eq.weapon||s._w!==P.eq.weapon){s._w=b.wk=P.eq.weapon;let n=t.col3||{};s.L.st="one",s.setWeapon(e[0],e[1],Object.assign({16:"#c4c8cc",17:"#4a4a52",18:"#1c1c26",19:"#16161c"},n))}return i}function ss(s){return s*s*(3-2*s)}function U1(s){let t=G.pl,e=b.st.get("ren","ren"),i={};is(t,i);let n=N1(e),r=angOf(t);i.yaw=es(r);let a=(p,g)=>{i.act=Object.assign({k:p},g)},l=G.inFight||G.ents.some(p=>!p.dead&&inCombat(p)&&fe(p.x-t.x,p.y-t.y)<170);b.drawT=l||["attack","dash","spin","guard","deathblow","recoil","stagger"].includes(t.state)||t.charge>.1?3.2:oi(0,(b.drawT||0)-s);let c=b.drawT>0&&P.eq.weapon;i.out=!!c,!c&&e.wn==="kama"&&(i.hideW=!0),i.st=t.sneak?"sneak":c?"combat":"relax",i.sp=t.state==="normal"||t.state==="guard"?fe(t.vx,t.vy)*bt:0,t.state==="normal"&&t.sneak&&c&&i.sp<.2&&(i.st="sneak"),i.mvx=t.vx,i.mvz=t.vy;let o=t.T1||.13,h=t.T2||.24,u=t.T3||.4,f=t.t;switch(t.state){case"normal":t.charge>.12?a("chg",{cut:"H",u:Jt(.9,.35+t.charge),upper:1,fade:.15}):t.anim==="push"&&(a("push",{c:"push",t:e._pt=(e._pt||0)+s,fade:.15,nol:1}),i.out=!1);break;case"attack":if(t.thr){a("thr",{cut:"throw",u:.4+Jt(2.4,(f-.1)/.1),fade:.05,nol:1,free:1});break}{let p=f<o?.25+.75*f/o:f<h?1+(f-o)/(h-o):2+(f-h)/(u-h+(t.combo===3?.24:.1));a("atk"+t.combo+(e._n=t.t<(e._lt||0)?(e._n||0)+1:e._n||0)%2,{cut:"ABC"[t.combo-1]||"A",u:p,fade:.055,out:.16}),p>.85&&p<2.35&&(i.trail=n)}break;case"recoil":a("rcl",{cut:"A",u:1.5-Jt(1,f/.2)*.9,fade:.03,out:.14});break;case"dash":a("dash",{cut:"T",u:1+Jt(1,f/.17)*.9,fade:.03}),i.trail=n;break;case"roll":{let p=t.rollD||.52;a("roll",{c:"roll",t:Jt(1,f/p)*1.18,fade:.05,out:.14,nol:1}),i.yaw=es(wi(t.rollV[1],t.rollV[0])),i.turn=40,i.held=0;break}case"cast":a("cast",{c:"castI",t:.3+f*1.6,fade:.12,nol:1}),i.out=!1;break;case"spin":{let p=Jt(1,f/.36);a("spin",{cut:"B",u:1.35+p*.5,fade:.05,out:.18}),i.spin=-ss(p)*Xl*2,i.yaw=es(wi(DV[t.spinDir||t.dir][1],DV[t.spinDir||t.dir][0])),i.trail=n;break}case"guard":a("blk",{c:"block",t:Jt(.5,t.guardT*2.6),upper:1,fade:.06}),i.guard=1,i.sp=fe(t.vx,t.vy)*bt;break;case"hurt":a("hit",{c:"hit2",t:Jt(.43,f*1.5),fade:.03,out:.14});break;case"stagger":a("stg",{c:"getup",t:.55+Jt(.95,f*1.1),fade:.08,out:.2,nol:1});break;case"lift":a("lift",{c:"yes",t:0,mix:["aim",0,0],fade:.15,nol:1}),i.out=!1,i.lift=1;break;case"deathblow":{let p=f<.14?f/.14:f<.3?1+(f-.14)/.16:2+(f-.3)/.3;a("db",{cut:t.dbK==="assassinate"?"T":"C",u:p,fade:.05,out:.2}),p>.8&&p<2.3&&(i.trail=["#7a1018","#ff5a50","#fff0ea"]);break}case"dead":a("dead",{c:"death1",t:Jt(2.38,f*1.15),fade:.1,nol:1});break}if(e._lt=t.t,t.poseA){let p=t.poseA;p.t+=s;let g=ss(Jt(1,p.t/p.d));t.pose=p.c,t.poseT=p.a+(p.b-p.a)*g,p.end&&g>=1&&(t.poseA=t.pose=null,t.poseT=0)}{let p=rs();i.mood=t.state==="dead"?"dead":t.state==="hurt"||t.state==="stagger"?"pain":t.state==="deathblow"?"shout":t.state==="cast"?"think":c?t.state==="attack"||t.state==="spin"?"anger":"grim":"calm",p&&p.name==="Ren"?ql(i,p,"ren"):p&&p.name&&b.cv&&(i.mood=p.mood==="sad"?"sad":p.mood==="shock"?"doubt":"calm")}if(t.state==="normal"&&!t.poseT){let p=rs();if(p&&p.name==="Ren"&&!p.think){let g=Kl(p,"ren",1);g&&(i.act=g),i.pitch=ra(p)}}t.poseT&&t.pose&&(a("st"+t.pose,{c:t.pose,t:t.poseT,fade:.25,nol:1}),i.out=!1),i.flash=t.flash>.78?.4:t.flash>0&&t.flash<.7?.13*(.5+.5*Kt(t.flash*38)):0,i.alpha=t.smokeT>0?.42:1,i.cold=t.smokeT>0?.25:0,t.smokeT>.7&&b.ps.rate("smk",16*b.e.Q.parts,s,()=>b.ps.add({k:"smoke",x:i.x+ot(-.8,.8),y:i.y+ot(.1,1.1),z:i.z+ot(-.7,.7),vx:ot(-.3,.3),vy:ot(.05,.3),vz:ot(-.3,.3),wd:.35,w:ot(.45,.8),gr:.9,c:[.36,.355,.34],a:.3,life:ot(1,2),rot:ot(0,6),rv:ot(-.4,.4),fi:1})),t.poisonT>0&&(i.tele=0);let d=b.lookAt(t);if(d!=null&&(i.look=d),i.rim=oi(i.rim||0,{grove:3.4,cave:1.7,castle:1.7,fortress:1.7}[G.mapId]||1.1),b.hs=i,e.update(s,i),b.ha=e,t.liftItem){let p=e.sk.pw,g=e.rig.bi,A=i.x,m=i.y+2.16+Kt(b.time*3)*.02,x=i.z+.16;b.itemProp(t.liftItem,A,m,x,b.time*1.4,2),b.ps.rate("lift",14,s,()=>b.ps.add({k:"mote",x:A+ot(-.3,.3),y:m+ot(-.3,.3),z:x+ot(-.2,.2),vx:0,vy:.25,vz:0,w:ot(.012,.03),c:[2.4,1.7,.7],a:1,life:.8})),b.liftL={id:"lift",x:A,y:m+.2,z:x+.5,c:[2.4,1.7,.8],r:3.2,pri:-9}}else b.liftL=null}var O1=[[/iron/,"p_iron"],[/gourd|sake|potion|medic|salve|balm/,"p_med"],[/horoku|bomb/,"p_bomb"],[/scroll|makimono|letter|map|order|seal/,"p_scroll"],[/kunai|shuriken|needle/,"p_kunai"],[/onigiri|hyoro|gedoku|herb|makib/,"p_misc"]];b.itemProp=(s,t,e,i,n,r)=>{let a=ITEMS[s]||{};if(a.type==="weapon"){b.pr.add(/kama/.test(s)?"w_kama":"w_show",t,e+.1,i,{ry:n});return}let l=a.type==="armor"?"p_cloth":a.type==="charm"?"p_charm":"p_scroll";for(let[c,o]of O1)if(c.test(s)){l=o;break}b.pr.add(l,t,e-.1,i,{ry:n,s:{p_iron:1.15,p_cloth:1.1,p_charm:1.5}[l]||r})};b.lookAt=s=>{let t=null,e=60;for(let i of G.map.npcs)if(visibleNpc(i)){let n=fe(i.px-s.x,i.py-s.y);n<e&&(e=n,t=[i.px,i.py])}for(let i of G.ents)if(!i.dead){let n=fe(i.x-s.x,i.y-s.y)*.8;n<e+50&&n<110&&(e=n,t=[i.x,i.y])}return t?wi(t[0]-s.x,t[1]-s.y):null};var Sp={merchant:["arms","idle"],villager:["idle","arms"],villager2:["arms","idle"],informant:["arms"],woman:["idle","formal"],woman2:["formal","idle"],haru:["idle","formal"],mother:["idle"],miko:["formal"],clerk:["formal","idle"],innkeep:["formal","idle"],priest:["formal"],magistrate:["formal"],child:["idle"],oldwoman:["idle"],monk_npc:["idle"],gonbei:["arms","idle"]};function rs(){for(let s=UI.stack.length-1;s>=0;s--){let t=UI.stack[s];if(t instanceof Dialog)return t}return null}b.talker=rs;function Dp(s){let t=s&&s.por,e=null,i=1e9;{let n=G.talkN;if(n&&s&&s.name&&(n.as===s.name||n.spr===t)&&G.map.npcs.includes(n)&&visibleNpc(n))return b.spk=n}if(s&&s.name){for(let n of G.map.npcs)if(n.as===s.name&&visibleNpc(n)){let r=fe(n.px-G.pl.x,n.py-G.pl.y)-(n===G.talkN?40:0);r<i&&(i=r,e=n)}}if(t&&!e){for(let n of G.map.npcs)if(visibleNpc(n)&&n.spr===t){let r=fe(n.px-G.pl.x,n.py-G.pl.y);r<i&&(i=r,e=n)}}if(s&&!e&&s.name){let n=s.name.toLowerCase().split(" ").pop();for(let r of G.map.npcs)if(visibleNpc(r)&&(r.id.startsWith(n)||r.spr===n)){e=r;break}}if(s&&!e&&s.name&&s.name!=="Ren"){let n=s.name.toLowerCase();e=(G.party||[]).find(r=>!r.down&&(r.spr===t||r.kind===n))||null}return b.spk=e}var Xh={ren:"calm",yuki:"calm",yuki_mask:"grim",sota:"calm",gonbei:"warm",woman:"warm",haru:"sad",mother:"sad",woman2:"sad",miko:"calm",clerk:"calm",hoshi:"warm",gunboy:"sad",innkeep:"warm",oldwoman:"warm",merchant:"warm",child:"warm",priest:"calm",smith:"calm",monk_npc:"calm",gensai:"grim",magistrate:"grim",crow2:"grim",samurai:"grim",ashigaru:"grim",gate_guard:"grim",bandit:"grim",tozo:"anger",hanzaki:"anger"},k1={gensai:1,magistrate:1,crow:1,crow2:1,samurai:1,oda_officer:1,ashigaru:1,gate_guard:1,gunner:1,bandit:1,looter:1,tozo:1,ronin:1,monk:1,hanzaki:1};function G1(s,t){if(s.mk===s.pi&&s.ms===t)return s.mood;s.mk=s.pi,s.ms=t;let e=(s.pages[s.pi]||[]).join(" "),i=k1[t],n=Xh[t]||"calm";return/[A-Z]{4,}[^a-z]*!|!!/.test(e)?n="shout":/!/.test(e)?n=i?"anger":/\b(thank|good|ha|welcome|glad|look)\b/i.test(e)?"warm":"shock":/\b(dead|died|buried|grave|graves|ashes|burned|cried|weep|tears|sorry|forgive|alone|lost|mother|father|goodbye|last time|too late)\b/i.test(e)?n=i?"grim":"sad":/\b(kill|blood|traitor|coward|liar|fool|knife|blade)\b/i.test(e)?n="grim":/\b(ha|heh|laugh|laughed|smile|joke|thank you|thanks|welcome|friend|rice|sake|supper|lucky)\b/i.test(e)?n=i?"doubt":"warm":/\?\s*$/.test(e)?n="doubt":(/…|\.\.\./.test(e)||s.think)&&(n="think"),s.mood=n}var ql=(s,t,e)=>{s.mood=G1(t,e),s.talk=t.think||t.ch>=t.total()?0:1},Q1={village:[[12,9,6.5,6,2]],forest:[[22,6,7,6.5,2],[10,13,7.5,6,1]],town:[[33,6,7.5,6,2]],pass:[[12,24,6.5,6,2],[26,13,7.5,7,2]],fortress:[[14,24,6,5.5,3],[22,26,7.5,7,2]],castle:[[14,35,6,6,3]]},Cp={ren:["talk",0,"no",0,"interact"],yuki:["no","talk",0,"interact"],yuki_mask:[0,"no",0,"talk"],gensai:["arms","no","arms","lantern","no"],sota:["no",0,"no"],magistrate:["no","interact",0],priest:["formal2","no","interact"],informant:["arms","no","arms","lantern"],merchant:["talk","interact","arms"],crow2:["arms","no"],samurai:["arms","no"],gonbei:["no","talk",0,"no"],"":["talk","no",0,"interact","talk"]},wp={interact:1,lantern:1,no:.8};function Kl(s,t,e){if(b.gD!==s&&(b.gD=s,b.gn=(b.gn||0)+1,b.g0=b.time),s.think||s.ch>=s.total()&&b.time-b.g0>2.2)return null;let i=Cp[t]||Cp[""],n=i[(b.gn+(s.name||"").length)%i.length];if(!n||n==="formal2")return null;let r=b.st.cl.c[n].d,a=b.time-b.g0;return{k:"g"+n,c:n,mix:n==="interact"?["idle",b.time*.8%2,.52]:n==="talk"?["idle",b.time*.8%2,.3]:null,t:wp[n]?Jt(r*.8,a*wp[n]):a*.9%r,fade:.38,out:.45,upper:e,look:1}}function z1(s){if(!s._pl){let t=b.st.pk.meta.meshes["w_"+s.L.w],e=s.rig.h/1.74;s._pl=[[-.03,(t.c[1]+t.e+.015)/e,.36],[0,-1,.03],[0,0,1],-.17]}return s._pl}var ra=s=>s&&!s.think&&s.ch<s.total()?.035*Kt(b.time*5.1)*(.5+.5*Kt(b.time*1.7)):0,Wh=s=>{let t=b.cv&&b.cv.shot;if(!t||b.camO)return!1;let e=b.e.cam.position,i=s.x*bt,n=s.y*bt,r=fe(i-e.x,n-e.z),a=fe(t.sp[0]-e.x,t.sp[2]-e.z);if(r>a-.3)return!1;let l=(t.sp[0]-e.x)/a,c=(t.sp[2]-e.z)/a,o=(i-e.x)*l+(n-e.z)*c;return o>-.8&&ui((i-e.x)*c-(n-e.z)*l)<o*.5+.9},Yh={lute:{p:"biwa",at:[-.22,.52,.2],rx:-.12,rz:-.8,r:[-.13,.65,.3,-1,.5],l:[.27,1,.16,-1.7]},basket:{p:"basket",at:[0,.94,.31],r:[-.25,.97,.28,-1.25],l:[.25,.97,.28,-1.25]}},H1={hoshi:"lute",mother:"basket"};Yh.bale={p:"bale",at:[0,1.03,.37],r:[-.2,.9,.33,-1.55],l:[.2,.9,.33,-1.55]};Yh.yoke={p:"yoke",at:[-.17,1.455,.02],r:[-.17,1.44,.3,-1.75,.2],sw:1};var V1={sweep(s,t,e){let i=e*2.1,n=Kt(i)+.25*Kt(i*2+.6),r=-.16-.1*n,a=.3,l=.8+.03*Me(i*2),c=-.05+.46*n,o=.66+.1*Me(i),h=fe(r-c,l,a-o);if(t.poseP=[[r,l,a],[(r-c)/h,l/h,(a-o)/h],[0,0,1],.4],t.pitch=.22,Me(i)>.55&&b.fr%7===0){let u=t.x+Kt(t.yaw)*o+Me(t.yaw)*c,f=t.z+Me(t.yaw)*o-Kt(t.yaw)*c;b.ps.puff(u,t.y+.06,f,1,{w:.3,s:.5,a:.1,c:b.dustC})}},chop(s,t,e){let n=e%3.8,r=Mi(e/3.8),a=[[-.22,.92,.26],[-.05,.45,.89],[0,-.89,.45],-.2],l=[[-.05,1.6,.06],[-.02,.5,-.86],[0,.86,.5],-.2],c=[[-.03,.6,.42],[0,-.12,.99],[0,-.99,-.12],-.2],o=ss(Jt(1,oi(0,(n-.7)/.75))),h=Jt(1,oi(0,(n-1.75)/.13)),u=ss(Jt(1,oi(0,(n-2.5)/.7))),f=(x,y,v)=>[0,1,2].map(E=>x[E].map((S,_)=>S+(y[E][_]-S)*v)).concat([-.2]);t.poseP=u>0?f(c,a,u):h>0?f(l,c,h*h):f(a,l,o),t.poseF=h>0&&u===0?30:9,t.pitch=-.1*o*(1-h)+.52*h*(1-u)+.08;let d=t.x+Kt(t.yaw)*.86,p=t.z+Me(t.yaw)*.86,g=t.y+.425,A=oi(0,n-1.84),m=x=>Kt(r*12.99+x*78.2)*43758.5%1;if(A>0&&s.cut!==r){s.cut=r,b.ps.puff(d,g+.08,p,3,{w:.22,s:.7,a:.16,c:[.55,.42,.26]});let x=fe(G.pl.x-s.px,G.pl.y-s.py);x<120&&!UI.stack.length&&Snd.sfx("wood",{v:.5*(1-x/130)})}for(let x of[-1,1]){let y=Jt(1,A*2.4),v=x*(.3+.16*Math.abs(m(x)))*y,E=A>0?oi(-.36,.55*A-4.9*A*A):0,S=x*Jt(1.57,A*6),_=n<.35?n/.35:1;b.pr.add("half",d+Kt(t.yaw+1.57)*v,g+E,p+Me(t.yaw+1.57)*v,{ry:t.yaw+1.57+(x>0?0:Xl),rx:Math.abs(S)*.98,s:_})}},reap(s,t,e){t.act={k:"reap",c:"harvest",t:e*.8%2.5,free:1,fade:.3}},chat(s,t,e){(Mi(e/3.6)%2?1:0)===(s.turn||0)?t.act={k:"chat",c:"talk",t:e%2.93,upper:1,fade:.4,out:.5,look:1}:t.pitch=.05*Kt(e*2.2)}};function W1(s){let t=rs(),e=Dp(t);for(let n of G.map.npcs){if(!visibleNpc(n))continue;let r=n.px*bt,a=n.py*bt;if(fe(r-b.f.x,a-b.f.z)>30||t&&n!==e&&n.pose!=="dead"&&Wh({x:n.px,y:n.py}))continue;n.poseIf&&(n.pose=n.poseIf());let l=0;if(n.touch){let g=n.touch;g.t=(g.t||0)+s,l=ss(Jt(1,g.t/g.d)),g.off&&(l=1-l,l<=0&&(n.touch=null))}if(qh[n.spr]){b.beast("n"+ns(n).id,n.spr,n,s,{});continue}let c=b.st.get("n"+ns(n).id,n.spr),o={};is(n,o),n.roof&&(o.y+=n.roof);let h=DV[n.dir||"down"];o.yaw=es(wi(h[1],h[0])),o.turn=7;let u=Yh[n.hold||H1[n.spr]];u&&n.pose!=="dead"&&(o.hold=u),n===e&&t&&!n.mv&&fe(n.px-G.pl.x,n.py-G.pl.y)<60&&n.pose!=="dead"&&(o.yaw=wi(G.pl.x-n.px,G.pl.y-n.py));let f=ea[n.spr]||{};o.st="relax",o.out=!f.sh;let d=Sp[n.spr]||["idle"],p=sa(n.x0+ns(n).id*3.7,n.y0);if(o.idle=d[Mi(p*7+b.time/(9+p*8))%d.length],o.idleR=.7+p*.3,o.mood=n===e&&t?null:Xh[n.spr],n===e&&t&&ql(o,t,n.spr),n.spr==="dead"||n.pose==="dead")o.hideW=!0,o.mood="dead",o.talk=0,o.act={k:"lie",c:p<.5?"death1":"death2",t:9},p>=.5&&(o.act.t=.83);else if(n.pose==="sit")o.act={k:"sit",c:"sit",t:b.time*.6%1.6},n.seat!==0&&b.pr.add("boulder",o.x-Kt(c.yaw||o.yaw)*.16,o.y-.2,o.z-Me(c.yaw||o.yaw)*.16,{s:.4,ry:1.3}),n===e&&(o.pitch=ra(t)*1.5);else if(n.pose==="kneel")o.act={k:"kneel",c:"kneel",t:2.4+.1*Kt(b.time)};else if(n.poseA){let g=n.poseA;g.t=(g.t||0)+s;let A=ss(Jt(1,g.t/g.d));o.act={k:"pa"+g.c,c:g.c,t:g.a+(g.b-g.a)*A,fade:.3,out:.4,upper:g.up==null?1:g.up,look:1},g.end&&A>=1&&(n.poseA=null)}else if(f.st==="great")o.poseP=z1(c),n===e&&(o.pitch=ra(t)*1.6);else if(n===e&&t){let g=u?null:Kl(t,f.st==="pole"?"-":n.spr,1);g&&f.st!=="pole"&&(o.act=g),o.pitch=ra(t)}if(n.job&&!n.mv&&!(n===e&&t)&&V1[n.job](n,o,b.time+p*20),o.touch=l,n.toRen&&(o.yaw=wi(G.pl.x-n.px,G.pl.y-n.py)),!n.mv&&fe(n.px-G.pl.x,n.py-G.pl.y)<62&&(o.look=wi(G.pl.x-n.px,G.pl.y-n.py)),c.update(s,o),o.hold){let g=o.hold,A=c.yaw,m=c.rig.h/1.74,x=g.at[0]*m,y=g.at[2]*m,v=g.sw&&n.mv?Kt((n.af||0)*1.1):0;b.pr.add(g.p,o.x+Me(A)*x+Kt(A)*y,o.y+(g.at[1]+v*.016)*m,o.z-Kt(A)*x+Me(A)*y,{ry:A,rx:(g.rx||0)+v*.012,rz:g.rz||0,s:m})}}let i=b.cv&&b.cv.door;if(i&&i.spr!==void 0&&t&&t.por&&ea[t.por]){i.spr=t.por;let n=b.st.get("door",t.por),r={};is({x:i.px,y:i.py},r),r.yaw=wi(G.pl.x-i.px,G.pl.y-i.py),r.st="relax",r.out=!(ea[t.por]||{}).sh,r.idle=(Sp[t.por]||["idle"])[0],ql(r,t,t.por);let a=Kl(t,t.por,1);a&&(r.act=a),r.pitch=ra(t),n.update(s,r)}}var qh={wolf:1,dog:1,boar:1,kuro:1},q1=["#8a3a34","#e89080","#fff4ec"],K1=["#c01810","#ff4a30","#fff0e0"];b.beast=(s,t,e,i,n)=>{b.beasts||(b.beasts=new Map);let r=b.beasts.get(s);r||b.beasts.set(s,r=new Ql(b,t)),r.seen=b.fr;let a=Object.assign({},n);is(e,a),a.yaw==null&&(a.yaw=es(angOf(e))),r.update(i,a)};function X1(s){for(let t of G.party||[]){let e={flash:t.flash>.66?.34:0};if(t.kind==="kuro"){e.dead=t.down,e.bite=t.atkT>0?1-t.atkT/.25:null,e.dig=G.digFound&&fe(t.vx,t.vy)<6,e.sp=fe(t.vx,t.vy)*bt,b.spk!==t&&Wh(t)&&(e.alpha=0),b.beast("kuro","kuro",t,s,e),t.atkT>0&&(t.atkT-=s);continue}let i=b.st.get("p"+t.kind,t.spr),n={};is(t,n),n.yaw=es(angOf(t)),n.sp=fe(t.vx,t.vy)*bt;let r=t.state==="fight";n.st=r?"combat":G.pl.sneak?"sneak":"relax",n.out=r,n.flash=e.flash;let a=ns(t);if(t.atkT>0){a.at>0||a.n++,t.atkT-=s;let c=1-oi(0,t.atkT)/.25;n.act={k:"a"+a.n%2,cut:"AB"[a.n%2],u:.8+c*2,fade:.05,out:.16},c<.75&&(n.trail=["#6a3a58","#e090b8","#fff0f8"])}if(a.at=t.atkT,n.mood=t.down?"pain":r?"grim":Xh[t.spr],t.down)n.act={k:"down",c:"kneel",t:Jt(2.4,.4+t.t),nol:1};else if(b.spk===t){let c=rs();if(c){ql(n,c,t.spr),n.yaw=wi(G.pl.x-t.x,G.pl.y-t.y);let o=Kl(c,t.spr,1);o&&(n.act=o),n.pitch=ra(c)}}else Wh(t)&&(n.alpha=0);let l=b.lookAt(t);l!=null&&(n.look=l),i.update(s,n)}}function Y1(s){let t=b.eById||(b.eById=new Map);t.clear();for(let e of G.ents){let i=e.x*bt,n=e.y*bt;if(fe(i-b.f.x,n-b.f.z)>34)continue;let r=ns(e),a=e.state==="wind";t.set("e"+r.id,e);let l=a?Jt(1,e.t/e.windT):e.state==="act"?1+Jt(1,e.t/oi(.1,e.actT)):e.state==="rec"?2+Jt(1,e.t/Jt(.6,e.recT)):0;if(a&&r.ps!=="wind"&&(r.n++,r.gl=0),a&&!r.gl&&e.move!=="shoot"&&!qh[e.spr]&&e.t>e.windT*.14){r.gl=1;let y=b.st.get("e"+r.id,e.spr),v=y&&y.wP?y.bladeSeg([]):null;v&&b.ps.add({k:"flare",x:v[3],y:v[4],z:v[5],w:e.perilous?1:.72,c:e.perilous?[4.5,.9,.4]:[2.6,2.7,3],life:.26})}r.ps=e.state;let c=a&&e.move!=="shoot"?e.perilous?.55+.35*Kt(e.t*26):.28*l:0;if(qh[e.spr]){b.beast("e"+r.id,e.spr,e,s,{sp:fe(e.vx,e.vy)*bt,flash:e.flash>0?.34:0,tele:c,alpha:e.alpha,dead:e.dead,dt:e.t,wind:a?l:null,bite:e.state==="act"?l-1:null,leap:e.move==="pounce"&&e.state==="act",charge:e.move==="charge"&&e.state==="act",hurt:e.state==="hurt"||e.state==="stagger"||e.st.stun>0,alert:inCombat(e)});continue}let o=b.st.get("e"+r.id,e.spr),h=o.L,u={};is(e,u),u.yaw=es(angOf(e));let f=inCombat(e)||e.state==="broken";u.rim=r.rm=r.rm==null?.8:r.rm+((f&&!e.dead?2.3:.8)-r.rm)*Jt(1,s*4),u.st=f?"combat":"relax",u.out=f||!h.sh,u.sp=fe(e.vx,e.vy)*bt,u.mvx=e.vx,u.mvz=e.vy,u.flash=e.flash>0?Jt(1,e.flash/.14)*.34:0,u.alpha=e.alpha,u.tele=c;let d=h.st,p=d==="pole"||d==="great",g=(y,v)=>{u.act=Object.assign({k:y},v)},A=e.perilous?K1:q1,m="AB"[r.n%2];if(fe(e.x-G.pl.x,e.y-G.pl.y)<130&&f&&(u.look=wi(G.pl.x-e.x,G.pl.y-e.y)),u.mood=e.dead?"dead":e.state==="hurt"||e.state==="stagger"||e.state==="broken"||e.state==="executed"||e.st.stun>0?"pain":l>=1&&l<2.2?"shout":f?"anger":"calm",e.dead)r.dk||(r.dk=Math.random()<.6?"death1":"death2"),g("die",{c:r.dk,t:r.dk==="death1"?Jt(2.38,e.t*1.5):Jt(.83,e.t*.95),fade:.08,nol:1}),u.st="relax",u.out=!0;else if(l>0&&e.move){let y=e.move;if(d==="gun")y==="shoot"&&g(e.state==="rec"&&e.t>.25?"rld":"aim",e.state==="rec"&&e.t>.25?{c:"reload",t:Jt(1.66,(e.t-.25)*1.4),pose:"reload",fade:.2}:{c:"aim",t:0,pose:e.state==="act"||e.state==="rec"?"kick":"aim",fade:.18});else switch(y){case"slash":p?g("m"+r.n%2,{cut:m,keys:"sweep",u:l,fade:.12,out:.2}):g("m"+r.n%2,{cut:m,u:l,fade:.1,out:.2});break;case"heavy":g("m"+r.n%2,{cut:"C",keys:"smash",u:l,fade:.14,out:.22});break;case"thrust":g("m"+r.n%2,{cut:"T",keys:"thrust",u:l,fade:.12,out:.2});break;case"spin":{g("m"+r.n%2,{cut:"B",keys:"sweep",u:l<1?l:l<2?1.5:l,fade:.12,out:.24}),l>=1&&l<2&&(u.spin=-(l-1)*Xl*2);break}case"leap":l<1?g("ls",{c:"njstart",t:.55*l,fade:.1}):l<2?g("li",{cut:"C",keys:"smash",u:l<1.55?.95:1+(l-1.55)/.45,fade:.1}):g("ll",{cut:"C",keys:"smash",u:l,fade:.05,out:.22});break;case"throw":case"fan":case"radial":g("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"powder":g("m"+r.n%2,{cut:"throw",u:l,fade:.1,nol:1,free:1,out:.2});break;case"charge":case"pounce":break;default:g("m"+r.n%2,{cut:m,u:l,fade:.1})}l>.9&&l<2.3&&u.act&&u.act.cut&&u.act.cut!=="throw"&&(u.trail=A),d==="gun"&&(u.trail=null)}else if(e.state==="guard"||e.st.guard>0)g("blk",{c:"block",t:.5,upper:1,fade:.08}),u.guard=1;else if(e.state==="hurt")g("hit"+r.n%2,{c:r.n%2?"hit1":"hit2",t:Jt(.4,e.t*1.4),fade:.03,out:.15});else if(e.st.stun>0||e.state==="stagger")g("stun",{c:"hit2",t:.2+.08*Kt(b.time*7),fade:.1,out:.2});else if(e.state==="broken")g("brk",{c:"kneel",t:Jt(2.3,.5+e.t*3.2),fade:.12,out:.25,nol:1});else if(e.state==="executed")g("exe",{c:"hit2",t:Jt(.4,e.t),fade:.05});else if(e.state==="blind")g("bld",{c:"no",t:b.time*1.2%2.5,upper:1,fade:.2});else if(e.state==="dodge")g("dge",{c:"slideS",t:Jt(.5,e.t*1.6),fade:.06,out:.14});else if(e.state==="suspicious"||e.state==="search"){let y=e.lastHeard||e.lastSeen;y&&(u.look=wi(y.x-e.x,y.y-e.y)+(e.state==="search"?Kt(b.time*1.6+r.id)*.8:0)),u.st="relax"}e.dead&&!r.fell&&e.t>.5&&(r.fell=1,b.ps.puff(u.x,u.y+.08,u.z,7,{w:1.2,s:1.4,a:.22,c:b.dustC})),o.update(s,u),e.dead||b.blob(u.x,u.z,.36*o.rig.h/1.74,.42)}}b.blob=(s,t,e,i)=>b.ps.D.add(s,t,e,e*.9,[0,0,0],i,0);function J1(){let s=G.map,t=[];for(let e=0;e<s.h;e++)for(let i=0;i<s.w;i++){let n=s.grid[e][i];(D1.includes(n)||n==="l"||n==="k")&&t.push([i,e,n])}b.cells=t,b.cellK=new Set(t.map(e=>e[0]+","+e[1]))}function Z1(s){let t=G.map,e=b.pr,i=b.e.world;b.cells||J1();for(let c in t.dyn)if(!b.cellK.has(c)){let[o,h]=c.split(",").map(Number);b.cells.push([o,h,t.grid[h][o]]),b.cellK.add(c)}let n=b.LL=[],r=t.id==="castle",a=G.pl;for(let c of b.pk.meta.lights||[])n.push({id:c[0]+"|"+c[2],x:c[0],y:c[1],z:c[2],r:c[3],c:[c[4],c[5],c[6]],f:c[7]?.35:0});for(let[c,o,h]of b.cells){let u=(c+.5)*Ye,f=(o+.5)*Ye;if((ui(u-b.f.x)>24||ui(f-b.f.z)>20)&&(h!=="t"||ui(u-b.f.x)>32||ui(f-b.f.z)>28))continue;let d=tileAt(c,o),p=i.hAt(u,f),g=sa(c,o),A=c+","+o;if(h==="_"){let m=d==="O"||Mi(a.x/16)===c&&Mi((a.y-2)/16)===o,x=b.pl_||(b.pl_={});x[A]=An(x[A]||0,m?1:0,12,s),e.add("plate",u,p-.055*x[A],f,{c:m?[1.25,1.15,.9]:null})}switch(d){case"k":{if(G.flags["bk_"+c])break;let m=c===13,x=b.st.get("head"+A,m?"child":["villager","smith","villager2","bandit"][c%4]);if(!x._hd){x._hd=1;for(let[y,v]of[[0,m?[.3,.24,.2]:[.17,.125,.1]],[7,[.012,.011,.012]]])x.palU.value[y].set(...v)}x.head(u+.03,p+(m?1.79:2.09),f+.01,(g-.5)*.5,(g-.5)*.24);break}case"C":{let m=G.flags["chest_"+t.id+"_"+A.replace(",","_")],x=b.op_||(b.op_={}),y=t.id+A;x[y]=m?Jt(1,(x[y]==null?1:x[y])+s*2.2):0;let v=ss(x[y]);e.add("chest",u,p,f),e.add("chestlid",u,p+.52,f-.285,{rx:-v*1.95}),v>.02&&v<.98&&b.ps.rate("ch"+A,40,s,()=>b.ps.add({k:"mote",x:u+ot(-.35,.35),y:p+.55,z:f+ot(-.2,.2),vx:0,vy:ot(.4,1.1),vz:0,w:ot(.012,.03),c:[2.6,1.8,.7],a:1,life:ot(.5,1)}));break}case"U":e.add("pot"+Mi(g*3),u+(g-.5)*.25,p,f+(sa(o,c)-.5)*.2,{ry:g*6,s:.92+sa(c+3,o)*.2});break;case"X":g<.35?e.add("barrel",u,p,f,{ry:g*18}):e.add("crate",u,p,f,{ry:(g-.6)*.35});break;case"K":e.add("cracked",u,p,f);break;case"V":e.add("bars",u,p,f);break;case"O":{let m=u,x=f,y=0;for(let v of G.slides)if(v.tx===c&&v.ty===o){let E=ss(Jt(1,v.t/.22));m=(v.fx+(v.tx-v.fx)*E+.5)*Ye,x=(v.fy+(v.ty-v.fy)*E+.5)*Ye,y=E,b.ps.rate("sl",40,s,()=>b.ps.puff(m+ot(-.6,.6),p+.05,x+.5,1,{s:.5,a:.3,c:b.dustC}))}e.add("boulder",m,p,x,{ry:g*6}),b.blob(m,x,.85,.5);break}case"L":case"l":{if(d==="L"&&e.add("toro",u,p,f),d==="l"||t.lit&&t.lit[A]){e.add("toroglow",u,p,f);let x=!t.dark;n.push({id:A,x:u,y:p+1.25,z:f+.25,r:x?2.4:5.5,c:x?[.5,.3,.12]:[2.6,1.4,.55],f:.3}),x||b.glow(u,p+1.16,f+.2,.5,[1.2,.66,.26],.5)}break}case"t":{let m=r?1.33:1.12;e.add(r?"shokudai":"kagari",u,p,f,{ry:g*6}),r?(b.ps.Q.add(u,p+m+.11,f,.045,.12+.012*Kt(b.time*12+c),[.9,.9,.9],1.1,Ee.FLAME,0,g),b.glow(u,p+m+.1,f,.55,[1.5,.72,.24],.55),n.push({id:A,x:u,y:p+1.62,z:f+.22,r:8.2,c:[5.2,2.5,.95],f:.35})):(b.ps.fire("f"+A,u,p+m,f,1,s),b.glow(u,p+m+.3,f,1.5,[1.5,.55,.14],.42),n.push({id:A,x:u,y:p+1.75,z:f+.3,r:t.dark?10.5:5,c:t.dark?[8.5,3.5,1.05]:[2.4,1,.3],f:1}));break}}}ip(b,s);for(let c of G.gateAnims){let o=c.t/.7;o<1&&e.add("bars",(c.x+.5)*Ye,i.hAt((c.x+.5)*Ye,(c.y+.5)*Ye)+ss(o)*2.6,(c.y+.5)*Ye)}for(let c of b.pk.meta.emit||[]){if(ui(c[0]-b.f.x)>26||ui(c[2]-b.f.z)>24)continue;let[o,h,u,f,d]=c,p=b.e.Q.parts;if(f==="smoke")b.ps.rate("sm"+o,1.5*p,s,()=>b.ps.add({k:"smoke",x:o+ot(-d,d),y:h+.4,z:u+ot(-d,d)*.7,vx:0,vy:ot(.6,1.1),vz:0,wd:.7,w:ot(.5,.9),gr:2.6,c:[.1,.095,.095],a:.26,life:ot(4,7),rot:ot(0,6),rv:ot(-.2,.2),fi:1}));else{b.ps.rate("eb"+o+u,2.4*d*p,s,()=>b.ps.add({k:"ember",x:o+ot(-d,d),y:h,z:u+ot(-d,d)*.7,vx:0,vy:ot(.5,1.4),vz:0,wd:.5,w:ot(.01,.02),c:[3.2,1,.18],life:ot(1.5,3.4),fl:2,ph:ot(0,6),fi:.2}));let g=2;for(let A=0;A<g;A++){let m=sa(o+A,u),x=sa(u+A,o);b.ps.fire("rf"+o+u+A,o+(m-.5)*d*1.3,h+.02,u+(x-.5)*d*.8,.75+m*.5,s,.8),n.push({id:"rf"+o+u+A,x:o+(m-.5)*d*1.3,y:h+.7,z:u+(x-.5)*d*.8+.2,r:6.5,c:[4.6,1.7,.42],f:1})}}}let l=i.fall;if(l&&ui(l.x-b.f.x)<24&&ui(l.z-b.f.z)<20){let c=b.e.Q.parts;b.ps.rate("wf",34*c,s,()=>b.ps.add({k:"smoke",x:l.x+ot(-1,1)*l.w*.9,y:l.y+ot(.05,.3),z:l.z+ot(-.3,.5),vx:ot(-.25,.25),vy:ot(.25,.7),vz:ot(.2,.8),wd:.3,w:ot(.35,.7),gr:1.5,c:[.85,.92,.95],a:.24,life:ot(.9,1.9),rot:ot(0,6),rv:ot(-.4,.4),fi:1})),b.ps.rate("wd",70*c,s,()=>b.ps.add({k:"mote",x:l.x+ot(-1,1)*l.w*.85,y:l.y+.05,z:l.z+ot(-.15,.3),vx:ot(-.8,.8),vy:ot(1,2.6),vz:ot(.1,1.2),g:9,w:ot(.012,.028),c:[.9,1,1.05],a:.8,life:ot(.3,.55)}))}for(let c of G.picks){let o=is(c,{});if(c.t>17&&Mi(c.t*8)%2)continue;let h={coin:"p_coin",heal:"p_med",ki:"p_gourd"}[c.kind]||"p_scroll",u=o.y+.16+(c.z||0)*.03+Kt(b.time*3+c.x)*.03;e.add(h,o.x,u,o.z,{ry:b.time*2.2+c.x,s:c.kind==="coin"?.95:1.15}),b.blob(o.x,o.z,.16,.4),b.glow(o.x,u,o.z,.4,c.kind==="coin"?[.8,.55,.15]:c.kind==="ki"?[.25,.5,1.1]:[1,.3,.25],.28+.1*Kt(b.time*4+c.x))}for(let c of G.bombs){let o=is(c,{});e.add("p_bomb",o.x,o.y+.12,o.z,{s:1.7,c:c.t>1&&Mi(c.t*12)%2?[6,1.2,.5]:null}),b.blob(o.x,o.z,.24,.5),b.ps.rate("bmb",60,s,()=>b.ps.sparks(o.x,o.y+.42,o.z,1,{s:.35})),n.push({id:"b"+ns(c).id,x:o.x,y:o.y+.6,z:o.z,r:3,c:[3,1.6,.5],f:1,pri:-5})}for(let c of G.hazards){let o=ns(c);o.p||(o.p=Array.from({length:16},()=>[ot(-.95,.95),ot(-.8,.8),ot(0,6),ot(0,6)]));let h=is(c,{});for(let u of o.p)e.add("caltrop",h.x+u[0],h.y+.03,h.z+u[1],{ry:u[2],rx:u[3]})}for(let c of G.proj){let o=c.x*bt,h=(c.y+8)*bt,u=i.hAt(o,h)+1.15,f=wi(c.vx,c.vy);c.kind==="star"?(e.add("star",o,u,h,{ry:c.t*42,rx:.25,s:1.35}),b.streak(o,u,h,c.vx*bt,c.vy*bt,.02,.5,[.5,.6,.8],.5)):c.kind==="kunai"||c.kind==="needle"?(e.add("kunai",o,u,h,{ry:f,s:1.4}),b.streak(o,u,h,c.vx*bt,c.vy*bt,.025,.8,c.kind==="needle"?[.4,1.2,.2]:[.6,.7,.9],.6)):c.kind==="bullet"?(b.streak(o,u+.1,h,c.vx*bt,c.vy*bt,.035,1.5,[3,1.9,.8],1),b.glow(o,u+.1,h,.22,[2.4,1.5,.6],1)):(e.add("kunai",o,u,h,{ry:f,s:1.1,c:[1.4,.5,.5]}),b.streak(o,u,h,c.vx*bt,c.vy*bt,.02,.4,[1.3,.2,.2],.6)),b.blob(o,h,.13,.3)}if(G.digFound){let c=G.digFound,o=(c[0]+.5)*Ye,h=(c[1]+.6)*Ye,u=i.hAt(o,h);b.ps.rate("dig",7,s,()=>b.ps.add({k:"mote",x:o+ot(-.4,.4),y:u+ot(.05,.3),z:h+ot(-.3,.3),vx:0,vy:ot(.2,.6),vz:0,w:ot(.015,.035),c:[2.4,1.8,.7],a:1,life:ot(.6,1.2)}))}}b.glow=(s,t,e,i,n,r)=>b.ps.Q.add(s,t,e,i,i,n,r,Ee.GLOW);b.streak=(s,t,e,i,n,r,a,l,c)=>{let o=fe(i,n)||1;b.ps.Q.add(s-i/o*a,t,e-n/o*a,r,a,l,c,Ee.SPARK,0,0,1,i,1e-4,n)};function j1(s){let t=b.ps,e=b.e.world;for(let n of G.fx){let r=n.x*bt,a=n.y*bt,l=n.t/n.life;if(n.p3==null){n.p3=1;let c=e.hAt(r,a),o=(n.y+8)*bt,h=e.hAt(r,o);switch(n.type){case"spark":t.sparks(r,h+1.15,o,16,{}),t.add({k:"flare",x:r,y:h+1.15,z:o,w:.55,c:[3.4,2.4,1.2],life:.09}),b.lt.flash(r,h+1.4,o+.3,[6,4,1.8],4.5,.12);break;case"parry":t.sparks(r,h+1.25,o,44,{s:1.5,w:1.25}),t.add({k:"flare",x:r,y:h+1.25,z:o,w:1.5,c:[4,3.4,2.4],life:.13}),t.add({k:"ring",x:r,y:h+1.25,z:o,w:1.7,c:[1.6,1.5,1.2],life:.26}),b.lt.flash(r,h+1.5,o+.3,[14,11,7],7,.2);break;case"blood":{let u=e.hAt(r,(n.gy||n.y)*bt);Math.random()<.9&&t.blood(r,u+1.05,(n.gy||n.y)*bt,3,n.vx,n.vy+30);break}case"puff":{let u=Vl(n.col||"#c8c8d0"),f=n.vx*bt,d=n.vy*bt;n.r<1?t.add({k:"leaf",x:r,y:c+.08,z:a,vx:f*.8,vy:ot(.8,1.8),vz:0,g:4,w:.035,c:u,life:.9,rot:ot(0,6),rv:5,fl:1,ph:0}):t.add({k:"smoke",x:r,y:c+(n.vy<-14?.5:.12),z:a+(n.vy<-14?.6:0),vx:f,vy:oi(.1,-d*.7)+.15,vz:d*.25,dr:3,w:.07*n.r,gr:1.8,c:u.map(p=>p*.8),a:.32,life:n.life*1.7,rot:ot(0,6),rv:ot(-.8,.8)});break}case"boom":t.boom(r,c+.1,a+.5),b.lt.flash(r,c+1.4,a+.6,[40,20,7],15,.5),b.push=1;break;case"ring":t.add({k:"gring",x:r,y:c,z:a,w:n.r*bt*1.1,c:[1.1,.8,.5],life:.42});for(let u=0;u<22;u++){let f=u/22*6.283;t.puff(r+Me(f)*.6,c+.05,a+Kt(f)*.6,1,{vx:Me(f)*4,vz:Kt(f)*4,w:1.5,a:.34,c:b.dustC})}break;case"cloud":for(let u=0;u<46;u++){let f=ot(0,6.28),d=ot(.4,5.2);t.add({k:"smoke",x:r+Me(f)*.2,y:c+ot(.1,.7),z:a+Kt(f)*.2,vx:Me(f)*d,vy:ot(.1,1.5),vz:Kt(f)*d*.8,dr:3.4,wd:.3,w:ot(.4,.85),gr:1.3,c:[.4,.395,.38],a:.42,life:ot(1.4,3.6),rot:f,rv:ot(-.5,.5)})}t.add({k:"flare",x:r,y:c+.4,z:a,w:1.2,c:[2.2,1.8,1.3],life:.1}),b.lt.flash(r,c+1,a+.3,[7,6,4.5],6,.16);break;case"dust":for(let u=0;u<34;u++){let f=(n.a||0)+ot(-.5,.5),d=ot(3,13);t.add({k:"smoke",x:r,y:c+ot(.9,1.4),z:o,vx:Me(f)*d,vy:ot(-.2,.8),vz:Kt(f)*d,dr:4.2,w:ot(.1,.24),gr:3.2,c:[.52,.42,.26],a:.5,life:ot(.6,1.5),rot:f,rv:ot(-1,1)})}break;case"camellia":{let u=190*b.e.Q.parts;for(let f=0;f<u;f++){let d=ot(0,6.28),p=ot(2,13),g=ot(.2,.9);t.add({k:"leaf",sh:Ee.PETAL,x:r+Me(d)*g,y:c+ot(.3,1.9),z:a+Kt(d)*g,vx:Me(d)*p-Kt(d)*4,vy:ot(.4,4.5),vz:Kt(d)*p+Me(d)*4,dr:1.9,g:1.4,fl:2,ph:ot(0,6),rot:ot(0,6),rv:4,w:ot(.06,.12),c:Vl(f%5?"#b0101c":"#e8607a"),life:ot(2.5,5)})}t.add({k:"gring",x:r,y:c,z:a,w:9,c:[2.2,.22,.28],life:.55}),t.add({k:"flare",x:r,y:c+1.2,z:o,w:2.4,c:[5,1.2,1.2],life:.18}),b.lt.flash(r,c+2,a+.5,[26,5,5],14,.7);break}case"cut":{let u=n.a||0,f=1.9;for(let[d,p]of[[.6,.07],[-.75,.05]])t.add({k:"cut",x:r,y:h+1.05,z:o+.5,vx:0,vy:0,vz:0,dx:Me(u+d),dy:Kt(u+d)*.8,w:p,L:f,c:[5,1.4,1.5],life:.3});break}case"splinter":t.shard(r,h+1,o,16,Vl("#8a6a44")),t.puff(r,h+.1,o,3,{s:1.1,a:.2,c:b.dustC});break;case"mist":for(let u=0;u<18;u++){let f=ot(0,6.28);t.add({k:"smoke",x:r,y:c+ot(.3,1.4),z:o,vx:Me(f)*ot(1,4),vy:ot(0,.5),vz:Kt(f)*ot(1,4),dr:3,w:ot(.3,.6),gr:2,c:[.65,.75,.95],a:.3,life:ot(.6,1.2),rot:f,rv:.4})}break;case"heal":for(let u=0;u<26;u++){let f=ot(0,6.28),d=ot(.2,.6);t.add({k:"heal",x:r+Me(f)*d,y:c+ot(0,.9),z:a+Kt(f)*d,vx:0,vy:ot(.7,1.7),vz:0,c:[.5,1.9,.6],life:ot(.6,1.2)})}b.lt.flash(r,c+1.2,a+.4,[1.4,5,1.8],4,.8);break;case"ghost":{for(let u=0;u<2;u++)t.add({k:"smoke",x:r+ot(-.15,.15),y:c+ot(.4,1.3),z:a,vx:0,vy:.1,vz:0,w:ot(.18,.3),gr:1.2,c:[.3,.42,.75],a:.3,life:.35});break}case"petal":{let u=b.f.x+ot(-9,9),f=b.f.z+ot(-7,7);t.add({k:"leaf",sh:Ee.PETAL,x:u,y:e.hAt(u,f)+ot(1,6),z:f,vx:ot(-1,1),vy:-ot(.7,1.6),vz:ot(-.6,.6),fl:2,ph:ot(0,6),rot:ot(0,6),rv:3,w:ot(.05,.085),c:Vl(Math.random()<.6?"#c01830":"#e86080"),life:5});break}case"thrust":case"slash":break;case"spin":t.puff(r,c+.1,a+.6,6,{s:1.6,a:.22,c:b.dustC});break}}}let i=t.D;for(let n of G.decals){let r=n.x*bt,a=n.y*bt;if(ui(r-b.f.x)>18||ui(a-b.f.z)>15)continue;let l=clamp(Jt(1,(n.life-n.t)/3),0,1)*(n.a||1);if(n.kind==="foot"){let c=ns(n);if(c.a==null){let f=[G.pl,...G.ents,...G.party||[]].reduce((d,p)=>fe(p.x-n.x,p.y-n.y)<fe(d.x-n.x,d.y-n.y)?p:d);c.a=wi(f.vx||0,f.vy||1)}let o=Me(c.a),h=Kt(c.a),u=(n.side?1:-1)*.1;i.add(r+o*u,a-h*u,.062,.15,b.footC,l*.5,3,c.a)}else n.kind==="blood"&&!G.flags.noBlood?i.add(r,a,.09*(n.s||1)+.05,.08*(n.s||1)+.05,[.055,.005,.005],l*.9,1,n.x,n.y*.13):n.kind==="scorch"&&i.add(r,a,2.1,2,[.012,.01,.009],l*.85,2,n.x,n.y*.1)}for(let n of b.blots)n.t+=s,G.flags.noBlood||i.add(n.x,n.z,n.s,n.s,[.2,.012,.01],Jt(1,(n.life-n.t)/5)*.9,1,n.r,n.k);b.blots=b.blots.filter(n=>n.t<n.life);for(let n of G.ents)if(!n.dead&&(n.move==="leap"&&(n.state==="wind"||n.state==="act")&&n.leapTo&&i.add(n.leapTo.x*bt,n.leapTo.y*bt,3.8,3.8,[1.8,.16,.08],.75,4),n.aim&&n.state==="wind")){let r=n.t>n.windT-.28,a=(n.aim.x-n.x)*bt,l=(n.aim.y+8-n.y)*bt,c=fe(a,l)||1,o=e.hAt(n.x*bt,n.y*bt)+1.4;t.Q.add(n.x*bt+a*.5,o,n.y*bt+l*.5,r?.035:.018,c*.5,r?[4,.25,.12]:[1.6,.18,.1],r?.8+.2*Kt(b.time*50):.5,Ee.LINE,0,0,1,a,1e-4,l),t.rate("fuse",26,s,()=>t.sparks(n.x*bt+a/c*.5,o+.06,n.y*bt+l/c*.5,1,{s:.25}))}}var Fp={T:7,P:6,h:5,b:6,v:4.5,H:4.5,R:5.2,c:5,"#":2.6,G:4.5,m:4,i:4.2,I:4.2};function $1(s,t,e){let i=G.map,n=s/Ye,r=t/Ye,a=e;for(let l=1;l<7;l++)for(let c=-1;c<=1;c++){let o=(i.grid[Mi(r)+l]||[])[Mi(n+c)],h=Fp[o];if(!h)continue;let u=oi(.6,(Mi(r)+l)*Ye-t),f=wi(h-1.2,u)*57.3;a=oi(a,Jt(58,f))}return a}var t_={T:1.35,P:1.45,h:1.1,v:.7,b:.85,l:.45,t:.3,I:.5,i:.5,u:.9},Bs=57.2958;function Mp(s,t,e,i,n,r){let a=G.map,l=b.e.world,c=fe(i-s,n-t,r-e),o=Math.ceil(c/.3);for(let h=2;h<=o;h++){let u=h/o,f=s+(i-s)*u,d=t+(n-t)*u,p=e+(r-e)*u,g=Mi(f/Ye),A=Mi(p/Ye),m=(a.grid[A]||[])[g];if(d<l.hAt(f,p)+(h===o?.45:.12))return u;let x=t_[m];if(x){if(fe(f-(g+.5)*Ye,p-(A+.5)*Ye)<x)return u}else{let y=Fp[m]||(m==="X"||m==="U"||m==="o"||m==="K"?1.2:m==="V"?2.6:0);if(y&&d<l.hAt(f,p)+y)return u}}return 1}var Ip=s=>s===G.pl?[Yl(s)*bt,Jl(s)*bt]:s.px!=null?[s.px*bt,s.py*bt]:[s.x*bt,s.y*bt],e_={up:"down",down:"up",left:"right",right:"left"},i_={hanzaki:.34,priest:.2,samurai:.1,monk:.1},bp={child:.62,gunboy:.9,kuro:.42,dog:.42},Wl=s=>{let t=bp[s.spr]||bp[s.kind]||1;return s.pose==="dead"||s.spr==="dead"?.3:s.pose==="sit"||s.pose==="kneel"||s===G.pl&&s.pose?.62:t},Tp=Math.tan(14/Bs);function n_(s,t){let e=b.cv;if(!s||G.inFight)return e?(e.idle+=t,e.idle>(G.busy&&!G.inFight?1.5:.12)?(b.cv=null,null):e.shot):null;let i=s.name==="Ren",n=i?G.pl:Dp(s),r=e&&e.who&&e.shot&&ui(Wl(e.who)-e.hs)>.1;if(!n&&r&&(n=e.who,i=n===G.pl),!n&&s.por&&!i){let T=G.pl,D=DV[T.dir];if(e&&e.door)n=e.door;else{let L=Mi(T.x/16),R=Mi((T.y+2)/16),I=isSolidTile(tileAt(L-1,R))?1:-1;n=T.dir==="up"?{px:T.x+I*11,py:R*16+7,dir:I<0?"right":"left",spr:""}:{px:T.x+D[0]*15,py:T.y+D[1]*15-2,dir:e_[T.dir],spr:""}}}if(!n)return e?(e.idle=0,e.t+=t,e.shot):null;let a=e||(b.cv={side:0,n:0,who:null,last:null,t:0,idle:0,shot:null});if(a.idle=0,a.t+=t,a.D===s&&!r)return a.shot;if(a.who===n&&!r&&a.shot&&a.think===!!s.think&&!a.wide&&(a.hold=(a.hold||0)+1)<4)return a.D=s,a.shot;let l=a.who===n&&a.shot;a.hold=0;let c=s.pages?s.pages.flat().join(" ").length:99,o=a.n>1&&(c<46||s.think||/[!?…—]|\.\.\./.test(s.pages?s.pages.flat().join(" "):"")&&c<90)&&a.lt!==1;a.lt=o?1:0;let h=!a.n++;a.D=s,a.think=!!s.think,a.t=0,a.who=n,a.hs=Wl(n),i||(a.last=n,n!==b.spk&&!r&&(a.door=n));let u=i?a.last:G.pl,[f,d]=Ip(n),p=b.e.world,g=Wl(n),A=p.hAt(f,d),m=f,x=d,y=0;u&&u!==n&&([m,x]=Ip(u),y=fe(m-f,x-d));let v=y>.2?wi(m-f,x-d):s_(n),E=a.wide=h&&y>4.2,S=mt.uSunDir.value,_=fe(S.x,S.z)||1,C=null,F=i_[n.spr]||0;for(let T of y>.2?[24,38,56,78,104]:[22,40,65,95,130])for(let D of[1,-1])for(let L of E?[Jt(13,y*.9+5.5),y*.6+5]:g<.4?[4.6,4]:g<.7?h?[6.2,5.4,4.6]:[3,3.4,4]:o?[2.5,2.9,3.5]:h?[5.6,4.8,4.2]:[3.15,3.6,4.3]){let R=L;L=E?R:R*(1+F*.75);let I=v+D*T/Bs,U=(E?13:g<.7?12:o?4:h?8:5)/Bs,V=E?.5:y>.2?Jt(h?.32:o?.05:.09,(h?.75:.14)/y):0,H=f+(m-f)*V,O=d+(x-d)*V,Q=(E?.9:g<.4?1:h?g<.7?1.38:.92:g<.7?n.pose&&n.pose!=="sit"?1:1.36:o?1.34:1.27)*g+(E?0:F*.42),W=H+Kt(I)*Me(U)*L,X=O+Me(I)*Me(U)*L,lt=p.hAt(H,O)+Q+Kt(U)*L;if(Mp(f,A+1.45*g,d,W,lt,X)<1)continue;let q=D*(i?1:-1),rt=-T*.01-(h?6.5-Jt(6.5,L):ui(R-(o?2.5:3.1)))*.12+.42*(Kt(I)*S.x+Me(I)*S.z)/_+(a.side&&q===a.side?.5:0);if(l&&ui(((I*Bs-l.y)%360+540)%360-180)<26&&!(ui(l.d-L)>2.4)&&(rt-=.7),y>.2&&!E&&(rt-=oi(0,(h?.82:1.02)-y*Kt(T/Bs))*.95),y>.2&&!a.door&&Mp(m,p.hAt(m,x)+1.2,x,W,lt,X)<1&&(rt-=.35),(X>(G.map.h+2.5)*Ye||W<-3||X<-3||W>(G.map.w+2)*Ye)&&(rt-=.8),y>.2&&!E){let ut=m-W,at=p.hAt(m,x)+1.72*Wl(u)-lt,j=x-X,dt=[-Kt(I)*Me(U),-Kt(U),-Me(I)*Me(U)],Ft=ut*dt[0]+at*dt[1]+j*dt[2];if(Ft>.3){let Mt=(ut*Me(I)-j*Kt(I))/Ft,Lt=(ut*-Kt(I)*Kt(U)+at*Me(U)+j*-Me(I)*Kt(U))/Ft;ui(Mt)<Tp*innerWidth/innerHeight+.16/Ft&&Lt>Tp-.03&&(rt-=h?.55:.3)}}(!C||rt>C.sc)&&(C={sc:rt,side:q,d:L,p:U*Bs,y:I*Bs,x:H,z:O,fy:Q,sp:[f,A+1.4*g,d]})}return C&&(a.side=C.side,C.t=0),a.shot=C,a.cut=1,h&&(b.dip=1),C}var s_=s=>{let t=s===G.pl||s.ang!=null?angOf(s):null;if(t!=null)return es(t);let e=DV[s.dir||"down"];return es(wi(e[1],e[0]))};function r_(s){if(b.rv){let O=b.rv.u.uScat;O.value=An(O.value,G.inFight||b.combatNear?1:0,G.inFight||b.combatNear?2.2:.25,s)}let t=G.pl,e=G.map,i=b.camK,n=b.e.world,r=rs(),a=Yl(t)*bt,l=Jl(t)*bt,c=innerWidth/innerHeight,o=G.inFight?19.2:b.combatNear?20.6:22.4,h=47,u=a,f=l,d=.95,p=0,g=4.2,A=0;if(G.bossBar&&!G.bossBar.dead){let O=G.bossBar,Q=O.x*bt-a,W=O.y*bt-l,X=Jt(1,7/(fe(Q,W)||1));u+=Q*.32*X,f+=W*.32*X,o=20.8}let m=b.cv&&b.cv.shot,x=b.camO?null:n_(r,s);if(m&&!b.cv&&!b.camO&&(b.snap=!0,b.dip=1),b.camO?b.hadO=1:b.hadO&&(b.hadO=0,x&&(b.snap=!0)),x){b.cv.cut&&(b.cv.cut=0,b.snap=!0);let O=Jt(1,b.cv.t/9),Q=O*(2-O);o=x.d*(1-.07*Q),h=x.p,A=x.y+x.side*2.2*Q,u=x.x,f=x.z,d=x.fy,p=x.d>8?.22:.46,g=9}else if(r&&!G.inFight){let O=b.spk;if(o=O||!r.name?13.5:15,p=.5,d=1.15,O){let Q=O.px*bt-a,W=O.py*bt-l,X=fe(Q,W),lt=X>9?9/X:1;u=a+Q*lt/2,f=l+W*lt/2,o+=oi(0,Jt(6,X-4)*.8)}b.dk!==r&&(b.dk=r,b.dp=$1(a,oi(l,f),34)),h=b.dp,f+=(h-34)*.022,g=2.6}else G.busy&&!G.inFight&&!UI.stack.length?(o=21,h=44,g=2.2):(u+=(t.vx||0)*bt*.42,f+=(t.vy||0)*bt*.42);if(t.state==="deathblow"&&(o=15,h=42,g=9),t.liftItem&&(o=13,h=36,g=4,p=.6),b.camO){let O=b.camO;if(O.mv){O.t=(O.t||0)+s;let Q=Jt(1,O.t/(O.mv.s||10)),W=Q*(1.6-.6*Q),X={...O};for(let lt in O.mv)lt!=="s"&&(X[lt]=(O[lt]||0)+O.mv[lt]*W);O=X}O.d&&(o=O.d),O.p!=null&&(h=O.p),O.x!=null&&(u=O.x,f=O.z),O.fy&&(d=O.fy),O.y!=null&&(A=O.y),O.dof!=null&&(p=O.dof),g=O.k||2.5}c>1.9&&(o*=1-Jt(.12,(c-1.9)*.3));let y=o*.249*c*.94,v=o*.43,E=o*.27,S=6.4,_=e.w*Ye,C=e.h*Ye,F=(O,Q,W)=>Q>W?(Q+W)/2:Jt(W,oi(Q,O));if(!x&&(!b.camO||b.camO.x==null)&&(u=F(u,y-S,_-y+S),f=F(f,v-S-1,C-E+S-1)),b.snap)x&&(mt.uNear.value=o*.3),i.d=o,i.p=h,i.x=u,i.z=f,i.fy=d,i.dof=p,i.y=A,i.h=n.hAt(u,f),b.snap=!1,b.sn1=!0;else{let O=1-Vh(-g*s),Q=1-Vh(-2.4*s);i.d+=(o-i.d)*Q*(g>5?2:1),i.p+=(h-i.p)*Q*(g>5?2:1),i.y+=(A-i.y)*Q,i.x+=(u-i.x)*O,i.z+=(f-i.z)*O,i.fy+=(d-i.fy)*Q,i.dof+=(p-i.dof)*Q,i.h=x||b.camO&&b.camO.x!=null?An(i.h,n.hAt(u,f),3,s):An(i.h,n.hAt(a,l),3,s)}let T=0,D=0;if(Shake.t>0){let O=b.time*46,Q=Shake.mag*.022*Jt(1,Shake.t*5);T=(Kt(O*1.1)+Kt(O*2.3+1))*Q*.6,D=(Kt(O*1.7+2)+Kt(O*2.9))*Q*.6}Hh.set(i.x+T,i.h+i.fy+D,i.z),b.f=b.f||new Kh,b.f.copy(Hh);let L=b.e;L.setCam(Hh,i.d,i.p,i.y,i.fov),n.hi&&(n.hi.visible=i.p<27),L.pp.dof=b.q>0&&b.lens>0?i.dof*(b.lens>1?1.2:.8):0;{let O=r&&b.spk,Q=L.cam.position,W=i.d;x?W=fe(Q.x-x.sp[0],Q.y-x.sp[1],Q.z-x.sp[2]):O&&(W=fe(Q.x-O.px*bt,Q.y-1.3-n.hAt(O.px*bt,O.py*bt),Q.z-O.py*bt)),i.ff=b.sn1?W:An(i.ff||W,W,4,s),L.pp.dofFocus=i.ff}b.dip=oi(0,(b.dip||0)-s*3.6),L.pp.fade=b.dip*b.dip,mt.uNear.value=An(mt.uNear.value,x?i.d*.3:r&&!G.inFight?i.d*.46:3,5,s);let R=x?x.sp[0]:a,I=x?x.sp[2]:l,U=n.hAt(R,I);mt.uHero.value.set(R,U,I,1);let V=L.project(R,U+1,I,Bp);x?mt.uHeroS.value.set(V.x,1-V.y,.3*6.5/i.d,-1):mt.uHeroS.value.set(V.x,1-V.y,.17*25/i.d,An(oi(0,mt.uHeroS.value.w),G.pl.liftItem?0:1,G.pl.liftItem?20:6,s));{let O=b.camO&&b.camO.vista;L.haze=O?b.camO.haze||.3:1,(O||b.camO&&b.camO.x!=null&&i.d<5)&&(mt.uHeroS.value.set(-9,-9,.01,0),O||(mt.uNear.value=Jt(mt.uNear.value,i.d*.28)))}let H=b.sn1;if(b.sn1){let O=L.cam.position,Q=x?x.sp[0]-O.x:0,W=x?x.sp[2]-O.z:0,X=fe(Q,W)||1;n.lane=x&&x.d<9?[O.x,O.z,O.x+Q*(1-.25/X),O.z+W*(1-.25/X)]:null,L.world.cull(L.fr,L.focus,!0),b.sn1=!1}{let O=b.fT=b.fT||[];if(O.length=0,!b.camO&&!x&&!b.title){O.push(R,U+1,I,1);for(let Q of G.ents){if(Q.dead||!Q.spr||O.length>32)continue;let W=fe(Q.x-G.pl.x,Q.y-G.pl.y)*bt;if(W<13){let X=Q.x*bt,lt=Q.y*bt;O.push(X,n.hAt(X,lt)+1,lt,inCombat(Q)?1:.85*Jt(1,(13-W)/3))}}}n.fade(O,L.cam.position,s,H),n.lift(O.length>0,R,U+1,I,L.cam.position,s,H)}}b.render=function(s){if(G.mode==="map"&&this.title&&(this.title=0,b.wz0!=null&&(mt.uWind.value.z=b.wz0),this.camO===this.titleO&&(this.camO=null,this.snap=!0)),!this.ready||!G.map||this.cur!==G.map.id)return;let t=this.e;this.fr=(this.fr||0)+1;let e=Jt(.05,s),i=e*(G.slowmo||1);this.time+=e,this.f=this.f||new Kh(G.pl.x*bt,0,G.pl.y*bt),this.combatNear=G.ents.some(g=>!g.dead&&inCombat(g)&&fe(g.x-G.pl.x,g.y-G.pl.y)<150);let n=this.env;this.dustC=n.dust||[.34,.28,.2],this.footC=this.cur==="village"?[.05,.042,.04]:[.12,.08,.05],r_(e);let r=this.ps;r.Q.begin(),r.D.begin(),this.pr.begin(),np(this,e);let a=!UI.stack.length||G.inFight||rs()||this.title,l=this.warmW>0?90:1;if(this.warmW>0){for(let g=0;g<l;g++)this.weather(.12),r.update(.12);this.warmW=0}Z1(a?e:0),this.title&&L1(e),U1(i),this.blob(this.hs.x,this.hs.z,.36,G.pl.state==="dead"?0:.45),W1(e),X1(i),Y1(i),j1(i),a&&(this.weather(e),r.update(i)),r.draw(this.pr);{let g=(rs()||this.camO?0:b.dim?.55:1)/this.e.pp.expo,A=(m,x)=>{if(x.silh)if(m[0]==="e"){let y=this.eById&&this.eById.get(m),v=y&&!y.dead&&y.state!=="dead";x.silh(.62,.12,.08,v&&inCombat(y)?g:0)}else x.silh(.24,.36,.62,m==="ren"?g:0)};for(let[m,x]of this.st.act)A(m,x);if(this.beasts)for(let[m,x]of this.beasts)A(m,x)}if(this.st.sweep(),this.beasts)for(let[g,A]of this.beasts)A.seen!==this.fr&&(A.dispose(),this.beasts.delete(g));this.pr.end(),r.Q.end(),r.D.end();let c=this.LL;this.liftL&&c.push(this.liftL);{let g=this.cv&&this.cv.shot;if(g&&rs()&&g.sp&&!this.camO){let m=this.e.uNight.value>.5||G.map.dark>.3,x=(g.y+g.side*38)/Bs,y=2.5;this.keyK=(this.keyK||0)+(1-(this.keyK||0))*Jt(1,e*5);let v=this.keyK*(m?1:.42);c.push({id:"key",x:g.sp[0]+Kt(x)*y,y:g.sp[1]+1.1,z:g.sp[2]+Me(x)*y,r:5.2,c:m?[4.6*v,4.6*v,5.3*v]:[2.6*v,2.2*v,1.7*v],f:0,pri:-20})}else if(this.keyK=0,this.camO&&this.camO.key){let m=this.e.cam.position,x=this.f,y=fe(m.x-x.x,m.z-x.z)||1,v=(m.x-x.x)/y,E=(m.z-x.z)/y,S=this.camO.key;c.push({id:"key",x:x.x+v*1.5+E*1.3,y:x.y+1.2,z:x.z+E*1.5-v*1.3,r:4.5,c:[3.4*S,3.4*S,4*S],f:0,pri:-20})}}{let g=this.env.hero==null?.35:this.env.hero;G.map.dark<=.3&&g>0&&c.push({id:"hero",x:this.hs.x+.5,y:this.hs.y+2.7,z:this.hs.z+1.3,r:6,c:[1.25*g,1.15*g,1.05*g],f:0,pri:-20})}G.map.dark>.3&&c.push({id:"hero",x:this.hs.x+.4,y:this.hs.y+2.6,z:this.hs.z+1.1,r:7,c:G.map.id==="cave"?[.9,1.15,1.5]:G.map.id==="castle"?[1.1,.8,.6]:[.55,.65,.9],f:0,pri:-20}),this.lt.update(e,c,this.f,this.time);let o=mt.uBend.value,h=0,u=(g,A)=>{h<6&&o[h++].set(Yl(g)*bt,Jl(g)*bt,A,1)};u(G.pl,.85);for(let g of G.party||[])u(g,.7);for(let g of G.ents)fe(g.x-G.pl.x,g.y-G.pl.y)<150&&u(g,.8*(g.scale||1));for(;h<6;)o[h++].set(0,0,1,0);let f=t.pp,d=P.hp<maxHP()*.25&&G.pl.state!=="dead"?.3+.14*Kt(G.time*4):0;f.hurt=An(f.hurt,oi(d,G.pl.flash>.5?(G.pl.flash-.5)*1.6:0,G.pl.state==="dead"?.8:0),10,e),f.sneak=An(f.sneak,G.pl.sneak?1:0,5,e);let p=typeof PauseScreen<"u"&&UI.stack.some(g=>g instanceof PauseScreen&&!g.closing)?1:0;f.pause=An(f.pause,p,12,e),f.pause<.01&&(f.pause=0),mt.uFlash.value=Flash.a>0?Flash.a*.25:0,t.render(e)};b.weather=function(s){let t=Parts.kind;t&&(this.ps.weather(t,this.f,s,G.map.dark,this.camK.d),mt.uWet.value=An(mt.uWet.value,t==="rain"?1:this.env.wet||0,.4,s),t!=="dust"&&(G.map.id==="grove"||G.map.id==="pass")&&this.ps.weather("mist",this.f,s*.5,0,this.camK.d))};b.pace=new Hl({scale:s=>{!b.auto||!b.ready||(b.e.scale=s,b.resize())},slower:()=>{b.auto&&!b.man&&b.q>0&&b.live()&&b.setQuality(b.q-1,!0)}});b.live=()=>b.ready&&G.mode==="map"&&!G.busy&&!UI.stack.length&&!(Fade.a>0);b.tick=s=>b.pace.tick(s,b.live());b.setFps=s=>{b.pace.mode=s,b.pace.reset(),b.e&&(b.e.scale=1,b.resize());try{window.KGHost&&window.KGHost.setHz(s===1?60:0)}catch{}};vp(b);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
