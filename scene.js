(()=>{var $c=0,Nl=1,Kc=2;var Nr=1,jc=2,zn=3,Pn=0,Yt=1,vn=2,ti=0,Ri=1,Gi=2,Fl=3,Ol=4,Qc=5,pi=100,eh=101,th=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,Mo=204,So=205,lh=206,ch=207,hh=208,uh=209,fh=210,dh=211,ph=212,mh=213,gh=214,$o=0,Ko=1,jo=2,Ii=3,Qo=4,ea=5,ta=6,na=7,ia=0,_h=1,xh=2,ni=0,vh=1,yh=2,Mh=3,Sh=4,bh=5,wh=6,Th=7;var Bl=300,Wi=301,Xi=302,Ns=303,sa=304,Fr=306,Pi=1e3,di=1001,bo=1002,an=1003,Eh=1004;var Or=1005;var fn=1006,ra=1007;var vi=1008;var Un=1009,kl=1010,zl=1011,Fs=1012,oa=1013,yi=1014,Nn=1015,Os=1016,aa=1017,la=1018,Bs=1020,Vl=35902,Hl=35899,Gl=1021,Wl=1022,yn=1023,vs=1026,ks=1027,ca=1028,ha=1029,Xl=1030,ua=1031;var fa=1033,Br=33776,kr=33777,zr=33778,Vr=33779,da=35840,pa=35841,ma=35842,ga=35843,_a=36196,xa=37492,va=37496,ya=37808,Ma=37809,Sa=37810,ba=37811,wa=37812,Ta=37813,Ea=37814,Aa=37815,Ca=37816,Ra=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Ua=36492,Na=36494,Fa=36495,Oa=36283,Ba=36284,ka=36285,za=36286;var cr=2300,wo=2301,vo=2302,wl=2400,Tl=2401,El=2402;var Ah=3200,Ch=3201;var Va=0,Rh=1,ii="",Vt="srgb",Li="srgb-linear",hr="linear",Et="srgb";var Ai=7680;var Al=519,Ih=512,Ph=513,Lh=514,ql=515,Dh=516,Uh=517,Nh=518,Fh=519,To=35044;var Yl="300 es",In=2e3,ur=2001;var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vc=1234567,rr=Math.PI/180,ys=180/Math.PI;function On(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Zl(i,e){return(i%e+e)%e}function Du(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uu(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Nu(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Fu(i,e=1){return e-Math.abs(Zl(i,e*2)-e)}function Ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ku(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zu(i,e){return i+Math.random()*(e-i)}function Vu(i){return i*(.5-Math.random())}function Hu(i){i!==void 0&&(vc=i);let e=vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gu(i){return i*rr}function Wu(i){return i*ys}function Xu(i){return(i&i-1)===0&&i!==0}function qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zs={DEG2RAD:rr,RAD2DEG:ys,generateUUID:On,clamp:_t,euclideanModulo:Zl,mapLinear:Du,inverseLerp:Uu,lerp:or,damp:Nu,pingpong:Fu,smoothstep:Ou,smootherstep:Bu,randInt:ku,randFloat:zu,randFloatSpread:Vu,seededRandom:Hu,degToRad:Gu,radToDeg:Wu,isPowerOfTwo:Xu,ceilPowerOfTwo:qu,floorPowerOfTwo:Yu,setQuaternionFromProperEuler:Zu,normalize:wt,denormalize:Rn},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],v=r[o+2],S=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=v,e[t+3]=S;return}if(f!==S||c!==p||l!==d||u!==v){let g=1-a,m=c*p+l*d+u*v+f*S,C=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let L=Math.sqrt(E),R=Math.atan2(L,m*C);g=Math.sin(g*R)/L,a=Math.sin(a*R)/L}let b=a*C;if(c=c*g+p*b,l=l*g+d*b,u=u*g+v*b,f=f*g+S*b,g===1-a){let L=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=L,l*=L,u*=L,f*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+u*f+c*d-l*p,e[t+1]=c*v+u*p+l*f-a*d,e[t+2]=l*v+u*d+a*p-c*f,e[t+3]=u*v-a*f-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*d*v,this._y=l*d*f-p*u*v,this._z=l*u*v+p*d*f,this._w=l*u*f-p*d*v;break;case"YXZ":this._x=p*u*f+l*d*v,this._y=l*d*f-p*u*v,this._z=l*u*v-p*d*f,this._w=l*u*f+p*d*v;break;case"ZXY":this._x=p*u*f-l*d*v,this._y=l*d*f+p*u*v,this._z=l*u*v+p*d*f,this._w=l*u*f-p*d*v;break;case"ZYX":this._x=p*u*f-l*d*v,this._y=l*d*f+p*u*v,this._z=l*u*v-p*d*f,this._w=l*u*f+p*d*v;break;case"YZX":this._x=p*u*f+l*d*v,this._y=l*d*f+p*u*v,this._z=l*u*v-p*d*f,this._w=l*u*f-p*d*v;break;case"XZY":this._x=p*u*f-l*d*v,this._y=l*d*f-p*u*v,this._z=l*u*v+p*d*f,this._w=l*u*f+p*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ka.copy(this).projectOnVector(e),this.sub(Ka)}reflect(e){return this.sub(Ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new O,yc=new Ln,dt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],d=n[5],v=n[8],S=s[0],g=s[3],m=s[6],C=s[1],E=s[4],b=s[7],L=s[2],R=s[5],U=s[8];return r[0]=o*S+a*C+c*L,r[3]=o*g+a*E+c*R,r[6]=o*m+a*b+c*U,r[1]=l*S+u*C+f*L,r[4]=l*g+u*E+f*R,r[7]=l*m+u*b+f*U,r[2]=p*S+d*C+v*L,r[5]=p*g+d*E+v*R,r[8]=p*m+d*b+v*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,p=a*c-u*r,d=l*r-o*c,v=t*f+n*p+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=f*S,e[1]=(s*l-u*n)*S,e[2]=(a*n-s*o)*S,e[3]=p*S,e[4]=(u*t-s*c)*S,e[5]=(s*r-a*t)*S,e[6]=d*S,e[7]=(n*c-l*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ja.makeScale(e,t)),this}rotate(e){return this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ja=new dt;function Jl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=Ms("canvas");return i.style.display="block",i}var Mc={};function Ss(i){i in Mc||(Mc[i]=!0,console.warn(i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sc=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var Mt=Ju();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=Ms("canvas")),es.width=e.width,es.height=e.height;let s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$u=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ku=0,el=new O,Qt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=fn,o=vi,a=yn,c=Un,l=i.DEFAULT_ANISOTROPY,u=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=On(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Bl;Qt.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],p=c[1],d=c[5],v=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+S)<.1&&Math.abs(v+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,b=(d+1)/2,L=(m+1)/2,R=(u+p)/4,U=(f+S)/4,z=(v+g)/4;return E>b&&E>L?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=U/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=z/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=U/r,s=z/r),this.set(n,s,r,t),this}let C=Math.sqrt((g-v)*(g-v)+(f-S)*(f-S)+(p-u)*(p-u));return Math.abs(C)<.001&&(C=1),this.x=(g-v)/C,this.y=(f-S)/C,this.z=(p-u)/C,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Zr.subVectors(this.max,Zs),ts.subVectors(e.a,Zs),ns.subVectors(e.b,Zs),is.subVectors(e.c,Zs),ai.subVectors(ns,ts),li.subVectors(is,ns),bi.subVectors(ts,is);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-bi.z,bi.y,ai.z,0,-ai.x,li.z,0,-li.x,bi.z,0,-bi.x,-ai.y,ai.x,0,-li.y,li.x,0,-bi.y,bi.x,0];return!tl(t,ts,ns,is,Zr)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,ts,ns,is,Zr))?!1:(Jr.crossVectors(ai,li),t=[Jr.x,Jr.y,Jr.z],tl(t,ts,ns,is,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new O,new O,new O,new O,new O,new O,new O,new O],En=new O,Yr=new dn,ts=new O,ns=new O,is=new O,ai=new O,li=new O,bi=new O,Zs=new O,Zr=new O,Jr=new O,wi=new O;function tl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ju=new dn,Js=new O,nl=new O,mi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ju.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(nl)),this.expandByPoint(Js.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gn=new O,il=new O,$r=new O,ci=new O,sl=new O,Kr=new O,rl=new O,dr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(il);let r=e.distanceTo(t)*.5,o=-this.direction.dot($r),a=ci.dot(this.direction),c=-ci.dot($r),l=ci.lengthSq(),u=Math.abs(1-o*o),f,p,d,v;if(u>0)if(f=o*c-a,p=o*a-c,v=r*u,f>=0)if(p>=-v)if(p<=v){let S=1/u;f*=S,p*=S,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-v?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=v?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(il).addScaledVector($r,p),d}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,s,r){sl.subVectors(t,e),Kr.subVectors(n,e),rl.crossVectors(sl,Kr);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);let c=a*this.direction.dot(Kr.crossVectors(ci,Kr));if(c<0)return null;let l=a*this.direction.dot(sl.cross(ci));if(l<0||c+l>o)return null;let u=-a*ci.dot(rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,p,d,v,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,p,d,v,S,g)}set(e,t,n,s,r,o,a,c,l,u,f,p,d,v,S,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=p,m[3]=d,m[7]=v,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*f,v=a*u,S=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+v*l,t[5]=p-S*l,t[9]=-a*c,t[2]=S-p*l,t[6]=v+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*f,v=l*u,S=l*f;t[0]=p+S*a,t[4]=v*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=S+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*f,v=l*u,S=l*f;t[0]=p-S*a,t[4]=-o*f,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=S-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*f,v=a*u,S=a*f;t[0]=c*u,t[4]=v*l-d,t[8]=p*l+S,t[1]=c*f,t[5]=S*l+p,t[9]=d*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,v=a*c,S=a*l;t[0]=c*u,t[4]=S-p*f,t[8]=v*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+v,t[10]=p-S*f}else if(e.order==="XZY"){let p=o*c,d=o*l,v=a*c,S=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=p*f+S,t[5]=o*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=a*u,t[10]=S*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,ef)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),hi.crossVectors(n,hn),hi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),hi.crossVectors(n,hn)),hi.normalize(),jr.crossVectors(hn,hi),s[0]=hi.x,s[4]=jr.x,s[8]=hn.x,s[1]=hi.y,s[5]=jr.y,s[9]=hn.y,s[2]=hi.z,s[6]=jr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],d=n[13],v=n[2],S=n[6],g=n[10],m=n[14],C=n[3],E=n[7],b=n[11],L=n[15],R=s[0],U=s[4],z=s[8],A=s[12],w=s[1],N=s[5],Z=s[9],K=s[13],$=s[2],ne=s[6],oe=s[10],Y=s[14],V=s[3],ie=s[7],_e=s[11],q=s[15];return r[0]=o*R+a*w+c*$+l*V,r[4]=o*U+a*N+c*ne+l*ie,r[8]=o*z+a*Z+c*oe+l*_e,r[12]=o*A+a*K+c*Y+l*q,r[1]=u*R+f*w+p*$+d*V,r[5]=u*U+f*N+p*ne+d*ie,r[9]=u*z+f*Z+p*oe+d*_e,r[13]=u*A+f*K+p*Y+d*q,r[2]=v*R+S*w+g*$+m*V,r[6]=v*U+S*N+g*ne+m*ie,r[10]=v*z+S*Z+g*oe+m*_e,r[14]=v*A+S*K+g*Y+m*q,r[3]=C*R+E*w+b*$+L*V,r[7]=C*U+E*N+b*ne+L*ie,r[11]=C*z+E*Z+b*oe+L*_e,r[15]=C*A+E*K+b*Y+L*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],p=e[10],d=e[14],v=e[3],S=e[7],g=e[11],m=e[15];return v*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*d-n*c*d)+S*(+t*c*d-t*l*p+r*o*p-s*o*d+s*l*u-r*c*u)+g*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-t*c*f+t*a*p+s*o*f-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],p=e[10],d=e[11],v=e[12],S=e[13],g=e[14],m=e[15],C=f*g*l-S*p*l+S*c*d-a*g*d-f*c*m+a*p*m,E=v*p*l-u*g*l-v*c*d+o*g*d+u*c*m-o*p*m,b=u*S*l-v*f*l+v*a*d-o*S*d-u*a*m+o*f*m,L=v*f*c-u*S*c-v*a*p+o*S*p+u*a*g-o*f*g,R=t*C+n*E+s*b+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=C*U,e[1]=(S*p*r-f*g*r-S*s*d+n*g*d+f*s*m-n*p*m)*U,e[2]=(a*g*r-S*c*r+S*s*l-n*g*l-a*s*m+n*c*m)*U,e[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*d-n*c*d)*U,e[4]=E*U,e[5]=(u*g*r-v*p*r+v*s*d-t*g*d-u*s*m+t*p*m)*U,e[6]=(v*c*r-o*g*r-v*s*l+t*g*l+o*s*m-t*c*m)*U,e[7]=(o*p*r-u*c*r+u*s*l-t*p*l-o*s*d+t*c*d)*U,e[8]=b*U,e[9]=(v*f*r-u*S*r-v*n*d+t*S*d+u*n*m-t*f*m)*U,e[10]=(o*S*r-v*a*r+v*n*l-t*S*l-o*n*m+t*a*m)*U,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*U,e[12]=L*U,e[13]=(u*S*s-v*f*s+v*n*p-t*S*p-u*n*g+t*f*g)*U,e[14]=(v*a*s-o*S*s-v*n*c+t*S*c+o*n*g-t*a*g)*U,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*p+t*a*p)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,p=r*l,d=r*u,v=r*f,S=o*u,g=o*f,m=a*f,C=c*l,E=c*u,b=c*f,L=n.x,R=n.y,U=n.z;return s[0]=(1-(S+m))*L,s[1]=(d+b)*L,s[2]=(v-E)*L,s[3]=0,s[4]=(d-b)*R,s[5]=(1-(p+m))*R,s[6]=(g+C)*R,s[7]=0,s[8]=(v+E)*U,s[9]=(g-C)*U,s[10]=(1-(p+S))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,u=1/o,f=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),v,S;if(c)v=r/(o-r),S=o*r/(o-r);else if(a===In)v=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ur)v=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),v,S;if(c)v=1/(o-r),S=o/(o-r);else if(a===In)v=-2/(o-r),S=-(o+r)/(o-r);else if(a===ur)v=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new O,An=new bt,Qu=new O(0,0,0),ef=new O(1,1,1),hi=new O,jr=new O,hn=new O,wc=new bt,Tc=new Ln,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,Ec=new O,rs=new Ln,Wn=new bt,Qr=new O,$s=new O,nf=new O,sf=new Ln,Ac=new O(1,0,0),Cc=new O(0,1,0),Rc=new O(0,0,1),Ic={type:"added"},rf={type:"removed"},os={type:"childadded",child:null},ol={type:"childremoved",child:null},Bt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ln,n=new Ln,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Cc,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Cc,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt($s,Qr,this.up):Wn.lookAt(Qr,$s,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Wn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ic),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ic),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new O(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new O,Xn=new O,al=new O,qn=new O,as=new O,ls=new O,Pc=new O,ll=new O,cl=new O,hl=new O,ul=new Tt,fl=new Tt,dl=new Tt,Yn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Xn.subVectors(n,t),al.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(Xn),c=Cn.dot(al),l=Xn.dot(Xn),u=Xn.dot(al),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*u)*p,v=(o*u-a*c)*p;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ul.setScalar(0),fl.setScalar(0),dl.setScalar(0),ul.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(fl,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Xn.subVectors(e,t),Cn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Cn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),ll.subVectors(e,n);let c=as.dot(ll),l=ls.dot(ll);if(c<=0&&l<=0)return t.copy(n);cl.subVectors(e,s);let u=as.dot(cl),f=ls.dot(cl);if(u>=0&&f<=u)return t.copy(s);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(as,o);hl.subVectors(e,r);let d=as.dot(hl),v=ls.dot(hl);if(v>=0&&d<=v)return t.copy(r);let S=d*l-c*v;if(S<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(ls,a);let g=u*v-d*f;if(g<=0&&f-u>=0&&d-v>=0)return Pc.subVectors(r,s),a=(f-u)/(f-u+(d-v)),t.copy(s).addScaledVector(Pc,a);let m=1/(g+S+p);return o=S*m,a=p*m,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},eo={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Zl(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pl(o,r,e+1/3),this.g=pl(o,r,e),this.b=pl(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Mt.workingToColorSpace(jt.copy(this),e),Math.round(_t(jt.r*255,0,255))*65536+Math.round(_t(jt.g*255,0,255))*256+Math.round(_t(jt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Vt){Mt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(eo);let n=or(ui.h,eo.h,t),s=or(ui.s,eo.s,t),r=or(ui.l,eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ht;ht.NAMES=kh;var of=0,kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=On(),this.name="",this.type="Material",this.blending=Ri,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new O,to=new Ue,af=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==To&&(e.usage=this.usage),e}};var pr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mr=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},lf=0,_n=new bt,ml=new Bt,cs=new O,un=new dn,Ks=new dn,Xt=new O,Pt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(un.min,Ks.min),un.expandByPoint(Xt),Xt.addVectors(un.max,Ks.max),un.expandByPoint(Xt)):(un.expandByPoint(Ks.min),un.expandByPoint(Ks.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xt.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(e,l),Xt.add(cs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new O,c[z]=new O;let l=new O,u=new O,f=new O,p=new Ue,d=new Ue,v=new Ue,S=new O,g=new O;function m(z,A,w){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),p.fromBufferAttribute(r,z),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,w),u.sub(l),f.sub(l),d.sub(p),v.sub(p);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(S.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(N),a[z].add(S),a[A].add(S),a[w].add(S),c[z].add(g),c[A].add(g),c[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,A=C.length;z<A;++z){let w=C[z],N=w.start,Z=w.count;for(let K=N,$=N+Z;K<$;K+=3)m(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let E=new O,b=new O,L=new O,R=new O;function U(z){L.fromBufferAttribute(s,z),R.copy(L);let A=a[z];E.copy(A),E.sub(L.multiplyScalar(L.dot(A))).normalize(),b.crossVectors(R,A);let N=b.dot(c[z])<0?-1:1;o.setXYZW(z,E.x,E.y,E.z,N)}for(let z=0,A=C.length;z<A;++z){let w=C[z],N=w.start,Z=w.count;for(let K=N,$=N+Z;K<$;K+=3)U(e.getX(K+0)),U(e.getX(K+1)),U(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let p=0,d=e.count;p<d;p+=3){let v=e.getX(p+0),S=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),d=0,v=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?d=c[S]*a.data.stride+a.offset:d=c[S]*u;for(let m=0;m<u;m++)p[v++]=l[d++]}return new Ot(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],d=e(p,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new bt,Ti=new dr,no=new mi,Dc=new O,io=new O,so=new O,ro=new O,gl=new O,oo=new O,Uc=new O,ao=new O,vt=class extends Bt{constructor(e=new Pt,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(gl.fromBufferAttribute(f,e),o?oo.addScaledVector(gl,u):oo.addScaledVector(gl.sub(t),u))}t.add(oo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(no.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(no,Dc)===null||Ti.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Lc.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=p.length;v<S;v++){let g=p[v],m=o[g.materialIndex],C=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=C,L=E;b<L;b+=3){let R=a.getX(b),U=a.getX(b+1),z=a.getX(b+2);s=lo(this,m,e,n,l,u,f,R,U,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let g=v,m=S;g<m;g+=3){let C=a.getX(g),E=a.getX(g+1),b=a.getX(g+2);s=lo(this,o,e,n,l,u,f,C,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,S=p.length;v<S;v++){let g=p[v],m=o[g.materialIndex],C=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=C,L=E;b<L;b+=3){let R=b,U=b+1,z=b+2;s=lo(this,m,e,n,l,u,f,R,U,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(c.count,d.start+d.count);for(let g=v,m=S;g<m;g+=3){let C=g,E=g+1,b=g+2;s=lo(this,o,e,n,l,u,f,C,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cf(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pn,a),c===null)return null;ao.copy(a),ao.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ao);return l<t.near||l>t.far?null:{distance:l,point:ao.clone(),object:i}}function lo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,io),i.getVertexPosition(c,so),i.getVertexPosition(l,ro);let u=cf(i,e,t,n,io,so,ro,Uc);if(u){let f=new O;Yn.getBarycoord(Uc,io,so,ro,f),s&&(u.uv=Yn.getInterpolatedAttribute(s,a,c,l,f,new Ue)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,a,c,l,f,new Ue)),o&&(u.normal=Yn.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new O,materialIndex:0};Yn.getNormal(io,so,ro,p.normal),u.face=p,u.barycoord=f}return u}var cn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,d=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2));function v(S,g,m,C,E,b,L,R,U,z,A){let w=b/U,N=L/z,Z=b/2,K=L/2,$=R/2,ne=U+1,oe=z+1,Y=0,V=0,ie=new O;for(let _e=0;_e<oe;_e++){let q=_e*N-K;for(let ye=0;ye<ne;ye++){let Ve=ye*w-Z;ie[S]=Ve*C,ie[g]=q*E,ie[m]=$,l.push(ie.x,ie.y,ie.z),ie[S]=0,ie[g]=0,ie[m]=R>0?1:-1,u.push(ie.x,ie.y,ie.z),f.push(ye/U),f.push(1-_e/z),Y+=1}}for(let _e=0;_e<z;_e++)for(let q=0;q<U;q++){let ye=p+q+ne*_e,Ve=p+q+ne*(_e+1),et=p+(q+1)+ne*(_e+1),ze=p+(q+1)+ne*_e;c.push(ye,Ve,ze),c.push(Ve,et,ze),V+=6}a.addGroup(d,V,A),d+=V,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var zh={clone:qi,merge:en},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new O,Nc=new Ue,Fc=new Ue,Dt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Fc),t.subVectors(Fc,Nc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,Ro=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(hs,us,e,t);s.layers=this.layers,this.add(s);let r=new Dt(hs,us,e,t);r.layers=this.layers,this.add(r);let o=new Dt(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new Dt(hs,us,e,t);a.layers=this.layers,this.add(a);let c=new Dt(hs,us,e,t);c.layers=this.layers,this.add(c);let l=new Dt(hs,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},_r=class extends Qt{constructor(e=[],t=Wi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ti});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=fn),new Ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Nt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&p>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(df)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var qt=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=To,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new O,Es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$n=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,js=new O,ds=new O,ps=new O,ms=new Ue,Qs=new Ue,Vh=new bt,co=new O,er=new O,ho=new O,Oc=new Ue,_l=new Ue,Bc=new Ue,gi=class extends Bt{constructor(e=new $n){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Es(n,3,0,!1)),fs.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=fs,this.material=e,this.center=new Ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Vh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;uo(co.set(-.5,-.5,0),ps,o,ds,s,r),uo(er.set(.5,-.5,0),ps,o,ds,s,r),uo(ho.set(.5,.5,0),ps,o,ds,s,r),Oc.set(0,0),_l.set(1,0),Bc.set(1,1);let a=e.ray.intersectTriangle(co,er,ho,!1,js);if(a===null&&(uo(er.set(-.5,.5,0),ps,o,ds,s,r),_l.set(0,1),a=e.ray.intersectTriangle(co,ho,er,!1,js),a===null))return;let c=e.ray.origin.distanceTo(js);c<e.near||c>e.far||t.push({distance:c,point:js.clone(),uv:Yn.getInterpolation(js,co,er,ho,Oc,_l,Bc,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function uo(i,e,t,n,s,r){ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*ms.x-s*ms.y,Qs.y=s*ms.x+r*ms.y):Qs.copy(ms),i.copy(e),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Vh)}var Po=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=an,u=an,f,p){super(null,o,a,c,l,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new bt,kc=new bt,fo=[],zc=new dn,pf=new bt,tr=new vt,nr=new mi,vr=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),zc.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),nr.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),kc.multiplyMatrices(n,gs),tr.matrixWorld=kc,tr.raycast(e,fo);for(let o=0,a=fo.length;o<a;o++){let c=fo[o];c.instanceId=r,c.object=this,t.push(c)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,ca,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xl=new O,mf=new O,gf=new dt,Fn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xl.subVectors(n,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gf.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new mi,_f=new Ue(.5,.5),po=new O,Cs=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],p=r[6],d=r[7],v=r[8],S=r[9],g=r[10],m=r[11],C=r[12],E=r[13],b=r[14],L=r[15];if(s[0].setComponents(l-o,d-u,m-v,L-C).normalize(),s[1].setComponents(l+o,d+u,m+v,L+C).normalize(),s[2].setComponents(l+a,d+f,m+S,L+E).normalize(),s[3].setComponents(l-a,d-f,m-S,L-E).normalize(),n)s[4].setComponents(c,p,g,b).normalize(),s[5].setComponents(l-c,d-p,m-g,L-b).normalize();else if(s[4].setComponents(l-c,d-p,m-g,L-b).normalize(),t===In)s[5].setComponents(l+c,d+p,m+g,L+b).normalize();else if(t===ur)s[5].setComponents(c,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=_f.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kn=class extends Qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yr=class extends Qt{constructor(e,t,n=yi,s,r,o,a=an,c=an,l,u=vs,f=1){if(u!==vs&&u!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Di=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],d=[],v=0,S=[],g=n/2,m=0;C(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(d,2));function C(){let b=new O,L=new O,R=0,U=(t-e)/n;for(let z=0;z<=r;z++){let A=[],w=z/r,N=w*(t-e)+e;for(let Z=0;Z<=s;Z++){let K=Z/s,$=K*c+a,ne=Math.sin($),oe=Math.cos($);L.x=N*ne,L.y=-w*n+g,L.z=N*oe,f.push(L.x,L.y,L.z),b.set(ne,U,oe).normalize(),p.push(b.x,b.y,b.z),d.push(K,1-w),A.push(v++)}S.push(A)}for(let z=0;z<s;z++)for(let A=0;A<r;A++){let w=S[A][z],N=S[A+1][z],Z=S[A+1][z+1],K=S[A][z+1];(e>0||A!==0)&&(u.push(w,N,K),R+=3),(t>0||A!==r-1)&&(u.push(N,Z,K),R+=3)}l.addGroup(m,R,0),m+=R}function E(b){let L=v,R=new Ue,U=new O,z=0,A=b===!0?e:t,w=b===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,g*w,0),p.push(0,w,0),d.push(.5,.5),v++;let N=v;for(let Z=0;Z<=s;Z++){let $=Z/s*c+a,ne=Math.cos($),oe=Math.sin($);U.x=A*oe,U.y=g*w,U.z=A*ne,f.push(U.x,U.y,U.z),p.push(0,w,0),R.x=ne*.5+.5,R.y=oe*.5*w+.5,d.push(R.x,R.y),v++}for(let Z=0;Z<s;Z++){let K=L+Z,$=N+Z;b===!0?u.push($,$+1,K):u.push($+1,$,K),z+=3}l.addGroup(m,z,b===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ue:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new bt;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*f+this.aX,l=p*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Rs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var mo=new O,vl=new Kl,yl=new Kl,Ml=new Kl,Ui=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),vl.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,v,S,g),yl.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,v,S,g),Ml.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),yl.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),Ml.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(vl.calc(c),yl.calc(c),Ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function xf(i,e){let t=1-i;return t*t*e}function vf(i,e){return 2*(1-i)*i*e}function yf(i,e){return i*i*e}function ar(i,e,t,n){return xf(i,e)+vf(i,t)+yf(i,n)}function Mf(i,e){let t=1-i;return t*t*t*e}function Sf(i,e){let t=1-i;return 3*t*t*i*e}function bf(i,e){return 3*(1-i)*i*i*e}function wf(i,e){return i*i*i*e}function lr(i,e,t,n,s){return Mf(i,e)+Sf(i,t)+bf(i,n)+wf(i,s)}var Sr=class extends mn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends mn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(e,s.x,r.x,o.x,a.x),lr(e,s.y,r.y,o.y,a.y),lr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends mn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends mn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends mn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends mn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Vc(a,c.x,l.x,u.x,f.x),Vc(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Ui,CubicBezierCurve:Sr,CubicBezierCurve3:Do,EllipseCurve:Rs,LineCurve:br,LineCurve3:Uo,QuadraticBezierCurve:wr,QuadraticBezierCurve3:Tr,SplineCurve:Er}),Fo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new No[s.type]().fromJSON(s))}return this}},Ni=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new br(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Sr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Er(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Rs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends Ni{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ni().fromJSON(s))}return this}};function Tf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=If(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let p=t;p<s;p+=t){let d=i[p],v=i[p+1];d<a&&(a=d),v<c&&(c=v),d>u&&(u=d),v>f&&(f=v)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ar(r,o,t,a,c,l,0),o}function Hh(i,e,t,n,s){let r;if(s===Vf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hc(o/n|0,i[o],i[o+1],r);return r&&Is(r,r.next)&&(Rr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Is(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Nf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Af(i,n,s,r):Ef(i)){e.push(c.i,i.i,l.i),Rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cf(Oi(i),e),Ar(i,e,t,n,s,r,2)):o===2&&Rf(i,e,t,n,s,r):Ar(Oi(i),e,t,n,s,r,1);break}}}function Ef(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=p&&v.y>=f&&v.y<=d&&sr(s,a,r,c,o,l,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Af(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),v=Math.min(u,f,p),S=Math.max(a,c,l),g=Math.max(u,f,p),m=Cl(d,v,e,t,n),C=Cl(S,g,e,t,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=m&&b&&b.z<=C;){if(E.x>=d&&E.x<=S&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&sr(a,u,c,f,l,p,E.x,E.y)&&Ut(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=d&&b.x<=S&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&sr(a,u,c,f,l,p,b.x,b.y)&&Ut(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=S&&E.y>=v&&E.y<=g&&E!==s&&E!==o&&sr(a,u,c,f,l,p,E.x,E.y)&&Ut(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=C;){if(b.x>=d&&b.x<=S&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&sr(a,u,c,f,l,p,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Is(n,s)&&Wh(n,t,t.next,s)&&Cr(n,s)&&Cr(s,n)&&(e.push(n.i,t.i,s.i),Rr(t),Rr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function Rf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bf(o,a)){let c=Xh(o,a);o=Oi(o,o.next),c=Oi(c,c.next),Ar(o,e,t,n,s,r,0),Ar(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function If(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Hh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Of(l))}s.sort(Pf);for(let r=0;r<s.length;r++)t=Lf(s[r],t);return t}function Pf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lf(i,e){let t=Df(i,e);if(!t)return e;let n=Xh(t,i);return Oi(n,n.next),Oi(t,t.next)}function Df(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Is(i,t))return t;do{if(Is(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Gh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Cr(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Uf(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Uf(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Nf(i,e,t,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ff(s)}function Ff(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Cl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Of(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Gh(i,e,t,n,s,r,o,a)}function Bf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kf(i,e)&&(Cr(i,e)&&Cr(e,i)&&zf(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Is(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Is(i,e){return i.x===e.x&&i.y===e.y}function Wh(i,e,t,n){let s=_o(Ut(i,e,t)),r=_o(Ut(i,e,n)),o=_o(Ut(t,n,i)),a=_o(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&go(i,t,e)||r===0&&go(i,n,e)||o===0&&go(t,i,n)||a===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _o(i){return i>0?1:i<0?-1:0}function kf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function zf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xh(i,e){let t=Rl(i.i,i.x,i.y),n=Rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hc(i,e,t,n){let s=Rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Il=class{static triangulate(e,t,n=2){return Tf(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gc(e),Wc(n,e);let o=e.length;t.forEach(Gc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Wc(n,t[c]);let a=Il.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ps=class i extends Pt{constructor(e=new Fi([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:Hf,E,b=!1,L,R,U,z;m&&(E=m.getSpacedPoints(u),b=!0,p=!1,L=m.computeFrenetFrames(u,!1),R=new O,U=new O,z=new O),p||(g=0,d=0,v=0,S=0);let A=a.extractPoints(l),w=A.shape,N=A.holes;if(!Ci.isClockWise(w)){w=w.reverse();for(let ce=0,he=N.length;ce<he;ce++){let J=N[ce];Ci.isClockWise(J)&&(N[ce]=J.reverse())}}function K(ce){let J=10000000000000001e-36,Q=ce[0];for(let Ie=1;Ie<=ce.length;Ie++){let be=Ie%ce.length,we=ce[be],tt=we.x-Q.x,He=we.y-Q.y,I=tt*tt+He*He,T=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(Q.x),Math.abs(Q.y)),ee=J*T*T;if(I<=ee){ce.splice(be,1),Ie--;continue}Q=we}}K(w),N.forEach(K);let $=N.length,ne=w;for(let ce=0;ce<$;ce++){let he=N[ce];w=w.concat(he)}function oe(ce,he,J){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(he,J)}let Y=w.length;function V(ce,he,J){let Q,Ie,be,we=ce.x-he.x,tt=ce.y-he.y,He=J.x-ce.x,I=J.y-ce.y,T=we*we+tt*tt,ee=we*I-tt*He;if(Math.abs(ee)>Number.EPSILON){let le=Math.sqrt(T),de=Math.sqrt(He*He+I*I),ae=he.x-tt/le,We=he.y+we/le,Se=J.x-I/de,Le=J.y+He/de,Fe=((Se-ae)*I-(Le-We)*He)/(we*I-tt*He);Q=ae+we*Fe-ce.x,Ie=We+tt*Fe-ce.y;let ve=Q*Q+Ie*Ie;if(ve<=2)return new Ue(Q,Ie);be=Math.sqrt(ve/2)}else{let le=!1;we>Number.EPSILON?He>Number.EPSILON&&(le=!0):we<-Number.EPSILON?He<-Number.EPSILON&&(le=!0):Math.sign(tt)===Math.sign(I)&&(le=!0),le?(Q=-tt,Ie=we,be=Math.sqrt(T)):(Q=we,Ie=tt,be=Math.sqrt(T/2))}return new Ue(Q/be,Ie/be)}let ie=[];for(let ce=0,he=ne.length,J=he-1,Q=ce+1;ce<he;ce++,J++,Q++)J===he&&(J=0),Q===he&&(Q=0),ie[ce]=V(ne[ce],ne[J],ne[Q]);let _e=[],q,ye=ie.concat();for(let ce=0,he=$;ce<he;ce++){let J=N[ce];q=[];for(let Q=0,Ie=J.length,be=Ie-1,we=Q+1;Q<Ie;Q++,be++,we++)be===Ie&&(be=0),we===Ie&&(we=0),q[Q]=V(J[Q],J[be],J[we]);_e.push(q),ye=ye.concat(q)}let Ve;if(g===0)Ve=Ci.triangulateShape(ne,N);else{let ce=[],he=[];for(let J=0;J<g;J++){let Q=J/g,Ie=d*Math.cos(Q*Math.PI/2),be=v*Math.sin(Q*Math.PI/2)+S;for(let we=0,tt=ne.length;we<tt;we++){let He=oe(ne[we],ie[we],be);pe(He.x,He.y,-Ie),Q===0&&ce.push(He)}for(let we=0,tt=$;we<tt;we++){let He=N[we];q=_e[we];let I=[];for(let T=0,ee=He.length;T<ee;T++){let le=oe(He[T],q[T],be);pe(le.x,le.y,-Ie),Q===0&&I.push(le)}Q===0&&he.push(I)}}Ve=Ci.triangulateShape(ce,he)}let et=Ve.length,ze=v+S;for(let ce=0;ce<Y;ce++){let he=p?oe(w[ce],ye[ce],ze):w[ce];b?(U.copy(L.normals[0]).multiplyScalar(he.x),R.copy(L.binormals[0]).multiplyScalar(he.y),z.copy(E[0]).add(U).add(R),pe(z.x,z.y,z.z)):pe(he.x,he.y,0)}for(let ce=1;ce<=u;ce++)for(let he=0;he<Y;he++){let J=p?oe(w[he],ye[he],ze):w[he];b?(U.copy(L.normals[ce]).multiplyScalar(J.x),R.copy(L.binormals[ce]).multiplyScalar(J.y),z.copy(E[ce]).add(U).add(R),pe(z.x,z.y,z.z)):pe(J.x,J.y,f/u*ce)}for(let ce=g-1;ce>=0;ce--){let he=ce/g,J=d*Math.cos(he*Math.PI/2),Q=v*Math.sin(he*Math.PI/2)+S;for(let Ie=0,be=ne.length;Ie<be;Ie++){let we=oe(ne[Ie],ie[Ie],Q);pe(we.x,we.y,f+J)}for(let Ie=0,be=N.length;Ie<be;Ie++){let we=N[Ie];q=_e[Ie];for(let tt=0,He=we.length;tt<He;tt++){let I=oe(we[tt],q[tt],Q);b?pe(I.x,I.y+E[u-1].y,E[u-1].x+J):pe(I.x,I.y,f+J)}}}W(),j();function W(){let ce=s.length/3;if(p){let he=0,J=Y*he;for(let Q=0;Q<et;Q++){let Ie=Ve[Q];fe(Ie[2]+J,Ie[1]+J,Ie[0]+J)}he=u+g*2,J=Y*he;for(let Q=0;Q<et;Q++){let Ie=Ve[Q];fe(Ie[0]+J,Ie[1]+J,Ie[2]+J)}}else{for(let he=0;he<et;he++){let J=Ve[he];fe(J[2],J[1],J[0])}for(let he=0;he<et;he++){let J=Ve[he];fe(J[0]+Y*u,J[1]+Y*u,J[2]+Y*u)}}n.addGroup(ce,s.length/3-ce,0)}function j(){let ce=s.length/3,he=0;me(ne,he),he+=ne.length;for(let J=0,Q=N.length;J<Q;J++){let Ie=N[J];me(Ie,he),he+=Ie.length}n.addGroup(ce,s.length/3-ce,1)}function me(ce,he){let J=ce.length;for(;--J>=0;){let Q=J,Ie=J-1;Ie<0&&(Ie=ce.length-1);for(let be=0,we=u+g*2;be<we;be++){let tt=Y*be,He=Y*(be+1),I=he+Q+tt,T=he+Ie+tt,ee=he+Ie+He,le=he+Q+He;De(I,T,ee,le)}}}function pe(ce,he,J){c.push(ce),c.push(he),c.push(J)}function fe(ce,he,J){ot(ce),ot(he),ot(J);let Q=s.length/3,Ie=C.generateTopUV(n,s,Q-3,Q-2,Q-1);F(Ie[0]),F(Ie[1]),F(Ie[2])}function De(ce,he,J,Q){ot(ce),ot(he),ot(Q),ot(he),ot(J),ot(Q);let Ie=s.length/3,be=C.generateSideWallUV(n,s,Ie-6,Ie-3,Ie-2,Ie-1);F(be[0]),F(be[1]),F(be[3]),F(be[1]),F(be[2]),F(be[3])}function ot(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function F(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new No[s.type]().fromJSON(s)),new i(n,e.options)}},Hf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ue(r,o),new Ue(a,c),new Ue(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],p=e[s*3],d=e[s*3+1],v=e[s*3+2],S=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ue(o,1-c),new Ue(l,1-f),new Ue(p,1-v),new Ue(S,1-m)]:[new Ue(a,1-c),new Ue(u,1-f),new Ue(d,1-v),new Ue(g,1-m)]}};function Gf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class i extends Pt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new O,p=new Ue,d=new O,v=new O,S=new O,g=0,m=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:g=e[C+1].x-e[C].x,m=e[C+1].y-e[C].y,d.x=m*1,d.y=-g,d.z=m*0,S.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(S.x,S.y,S.z);break;default:g=e[C+1].x-e[C].x,m=e[C+1].y-e[C].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),c.push(d.x,d.y,d.z),S.copy(v)}for(let C=0;C<=t;C++){let E=n+C*u*s,b=Math.sin(E),L=Math.cos(E);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*b,f.y=e[R].y,f.z=e[R].x*L,o.push(f.x,f.y,f.z),p.x=C/t,p.y=R/(e.length-1),a.push(p.x,p.y);let U=c[3*R+0]*b,z=c[3*R+1],A=c[3*R+0]*L;l.push(U,z,A)}}for(let C=0;C<t;C++)for(let E=0;E<e.length-1;E++){let b=E+C*e.length,L=b,R=b+e.length,U=b+e.length+1,z=b+1;r.push(L,R,z),r.push(U,z,R)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var jn=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,p=t/c,d=[],v=[],S=[],g=[];for(let m=0;m<u;m++){let C=m*p-o;for(let E=0;E<l;E++){let b=E*f-r;v.push(b,-C,0),S.push(0,0,1),g.push(E/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let C=0;C<a;C++){let E=C+l*m,b=C+l*(m+1),L=C+1+l*(m+1),R=C+1+l*m;d.push(E,b,R),d.push(b,L,R)}this.setIndex(d),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pr=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new O,p=new O,d=[],v=[],S=[],g=[];for(let m=0;m<=n;m++){let C=[],E=m/n,b=0;m===0&&o===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){let R=L/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+E*a),v.push(f.x,f.y,f.z),p.copy(f).normalize(),S.push(p.x,p.y,p.z),g.push(R+b,1-E),C.push(l++)}u.push(C)}for(let m=0;m<n;m++)for(let C=0;C<t;C++){let E=u[m][C+1],b=u[m][C],L=u[m+1][C],R=u[m+1][C+1];(m!==0||o>0)&&d.push(E,b,R),(m!==n-1||c<Math.PI)&&d.push(b,L,R)}this.setIndex(d),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new O,f=new O,p=new O;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let S=v/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(S),f.y=(e+t*Math.cos(g))*Math.sin(S),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),l.push(v/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let S=(s+1)*d+v-1,g=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,C=(s+1)*d+v;o.push(S,g,C),o.push(g,m,C)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ls=class i extends Pt{constructor(e=new Tr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Ue,u=new O,f=[],p=[],d=[],v=[];S(),this.setIndex(v),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(d,2));function S(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),C(),m()}function g(E){u=e.getPointAt(E/t,u);let b=o.normals[E],L=o.binormals[E];for(let R=0;R<=s;R++){let U=R/s*Math.PI*2,z=Math.sin(U),A=-Math.cos(U);c.x=A*b.x+z*L.x,c.y=A*b.y+z*L.y,c.z=A*b.z+z*L.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let b=1;b<=s;b++){let L=(s+1)*(E-1)+(b-1),R=(s+1)*E+(b-1),U=(s+1)*E+b,z=(s+1)*(E-1)+b;v.push(L,R,z),v.push(R,U,z)}}function C(){for(let E=0;E<=t;E++)for(let b=0;b<=s;b++)l.x=E/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xn=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lr=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,a=2*t-n;break;case El:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,c=2*n-t;break;case El:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),S=v*v,g=S*v,m=-p*g+2*p*S-p*v,C=(1+p)*g+(-1.5-2*p)*S+(-.5+p)*v+1,E=(-1-d)*g+(1.5+d)*S+.5*v,b=d*g-d*S;for(let L=0;L!==a;++L)r[L]=m*o[u+L]+C*o[l+L]+E*o[c+L]+b*o[f+L];return r}},zo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*u;return r}},Vo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Wf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,p=f-n,d=f+n;for(let v=0;v!==n;++v){let S=t[f+v];if(S!==t[p+v]||S!==t[d+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=wo;var _i=class extends gn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=cr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var Go=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="number";var Wo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Dr=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends gn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=cr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="vector";var yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],v=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qh=new qo,Ds=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=new WeakMap,Yo=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=_s.get(o);f===void 0&&(f=[],_s.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Ms("img");function c(){u(),t&&t(this);let f=_s.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),yo.remove(`image:${e}`);let p=_s.get(this)||[];for(let d=0;d<p.length;d++){let v=p[d];v.onError&&v.onError(f)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var zi=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,o=new Yo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Us=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vi=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sl=new bt,Xc=new O,qc=new O,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yc=new bt,ir=new O,bl=new O,Pl=class extends Zo{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(ir),bl.copy(n.position),bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bl),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}},Hi=class extends Us{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qn=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends Zo{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ei=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jo=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jl="\\[\\]\\.:\\/",Xf=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",qf="[^"+jl.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Zf=/(WCOD+)?/.source.replace("WCOD",qf),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Kf=new RegExp("^"+Yf+Zf+Jf+$f+"$"),jf=["material","materials","bones","map"],Dl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xf,"")}static parseTrackName(e){let t=Kf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Dl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vg=new Float32Array(1);var Zc=new bt,Ur=class{constructor(e,t,n=0,s=1/0){this.ray=new dr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zc),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(Jc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(Jc),n}};function Jc(i,e){return i.distance-e.distance}function Ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ul(r[o],e,t,!0)}}function ec(i,e,t,n){let s=Qf(n);switch(t){case Gl:return i*e;case ca:return i*e/s.components*s.byteLength;case ha:return i*e/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case ua:return i*e*2/s.components*s.byteLength;case Wl:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case fa:return i*e*4/s.components*s.byteLength;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(e,8)/4;case da:case ma:return Math.max(i,8)*Math.max(e,8)/2;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Na:case Fa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ka:case za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(i){switch(i){case Un:case kl:return{byteLength:1,components:1};case Fs:case zl:case Os:return{byteLength:2,components:1};case aa:case la:return{byteLength:2,components:4};case yi:case oa:case Nn:return{byteLength:4,components:1};case Vl:case Hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sd(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,v)=>d.start-v.start);let p=0;for(let d=1;d<f.length;d++){let v=f[p],S=f[d];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++p,f[p]=S)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let S=f[d];i.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Kd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ip=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Gp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Em=`#define PHONG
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
}`,Am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:rd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:vd,clipping_planes_fragment:yd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:bd,color_fragment:wd,color_pars_fragment:Td,color_pars_vertex:Ed,color_vertex:Ad,common:Cd,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Pd,displacementmap_vertex:Ld,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ud,colorspace_fragment:Nd,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:kd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Kd,envmap_vertex:Vd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:$d,lights_toon_fragment:jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:dp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:bp,normal_pars_fragment:wp,normal_pars_vertex:Tp,normal_vertex:Ep,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Lp,packing:Dp,premultiplied_alpha_fragment:Up,project_vertex:Np,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Kp,transmission_fragment:jp,transmission_pars_fragment:Qp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:dm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:bm,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Em,meshphong_frag:Am,meshphysical_vert:Cm,meshphysical_frag:Rm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Lm,points_frag:Dm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Fm,sprite_frag:Om},Xe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Vn={basic:{uniforms:en([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:en([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:en([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:en([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:en([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:en([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:en([Xe.points,Xe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:en([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:en([Xe.common,Xe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:en([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:en([Xe.sprite,Xe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:en([Xe.common,Xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:en([Xe.lights,Xe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Vn.physical={uniforms:en([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Ha={r:0,b:0,g:0},Yi=new ln,Bm=new bt;function km(i,e,t,n,s,r,o){let a=new ht(0),c=r===!0?0:1,l,u,f=null,p=0,d=null;function v(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function S(E){let b=!1,L=v(E);L===null?m(a,c):L&&L.isColor&&(m(L,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,b){let L=v(b);L&&(L.isCubeTexture||L.mapping===Fr)?(u===void 0&&(u=new vt(new cn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:qi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Yi.copy(b.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Yi)),u.material.toneMapped=Mt.getTransfer(L.colorSpace)!==Et,(f!==L||p!==L.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=L,p=L.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new vt(new jn(2,2),new pn({name:"BackgroundMaterial",uniforms:qi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(L.colorSpace)!==Et,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=L,p=L.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,b){E.getRGB(Ha,$l(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,b,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,m(a,c)},render:S,addToRenderList:g,dispose:C}}function zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,N,Z,K,$){let ne=!1,oe=f(K,Z,N);r!==oe&&(r=oe,l(r.object)),ne=d(w,K,Z,$),ne&&v(w,K,Z,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,b(w,N,Z,K),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,N,Z){let K=Z.wireframe===!0,$=n[w.id];$===void 0&&($={},n[w.id]=$);let ne=$[N.id];ne===void 0&&(ne={},$[N.id]=ne);let oe=ne[K];return oe===void 0&&(oe=p(c()),ne[K]=oe),oe}function p(w){let N=[],Z=[],K=[];for(let $=0;$<t;$++)N[$]=0,Z[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Z,attributeDivisors:K,object:w,attributes:{},index:null}}function d(w,N,Z,K){let $=r.attributes,ne=N.attributes,oe=0,Y=Z.getAttributes();for(let V in Y)if(Y[V].location>=0){let _e=$[V],q=ne[V];if(q===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),_e===void 0||_e.attribute!==q||q&&_e.data!==q.data)return!0;oe++}return r.attributesNum!==oe||r.index!==K}function v(w,N,Z,K){let $={},ne=N.attributes,oe=0,Y=Z.getAttributes();for(let V in Y)if(Y[V].location>=0){let _e=ne[V];_e===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(_e=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(_e=w.instanceColor));let q={};q.attribute=_e,_e&&_e.data&&(q.data=_e.data),$[V]=q,oe++}r.attributes=$,r.attributesNum=oe,r.index=K}function S(){let w=r.newAttributes;for(let N=0,Z=w.length;N<Z;N++)w[N]=0}function g(w){m(w,0)}function m(w,N){let Z=r.newAttributes,K=r.enabledAttributes,$=r.attributeDivisors;Z[w]=1,K[w]===0&&(i.enableVertexAttribArray(w),K[w]=1),$[w]!==N&&(i.vertexAttribDivisor(w,N),$[w]=N)}function C(){let w=r.newAttributes,N=r.enabledAttributes;for(let Z=0,K=N.length;Z<K;Z++)N[Z]!==w[Z]&&(i.disableVertexAttribArray(Z),N[Z]=0)}function E(w,N,Z,K,$,ne,oe){oe===!0?i.vertexAttribIPointer(w,N,Z,$,ne):i.vertexAttribPointer(w,N,Z,K,$,ne)}function b(w,N,Z,K){S();let $=K.attributes,ne=Z.getAttributes(),oe=N.defaultAttributeValues;for(let Y in ne){let V=ne[Y];if(V.location>=0){let ie=$[Y];if(ie===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let _e=ie.normalized,q=ie.itemSize,ye=e.get(ie);if(ye===void 0)continue;let Ve=ye.buffer,et=ye.type,ze=ye.bytesPerElement,W=et===i.INT||et===i.UNSIGNED_INT||ie.gpuType===oa;if(ie.isInterleavedBufferAttribute){let j=ie.data,me=j.stride,pe=ie.offset;if(j.isInstancedInterleavedBuffer){for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe,j.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<V.locationSize;fe++)g(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let fe=0;fe<V.locationSize;fe++)E(V.location+fe,q/V.locationSize,et,_e,me*ze,(pe+q/V.locationSize*fe)*ze,W)}else{if(ie.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)m(V.location+j,ie.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let j=0;j<V.locationSize;j++)g(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let j=0;j<V.locationSize;j++)E(V.location+j,q/V.locationSize,et,_e,q*ze,q/V.locationSize*j*ze,W)}}else if(oe!==void 0){let _e=oe[Y];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(V.location,_e);break;case 3:i.vertexAttrib3fv(V.location,_e);break;case 4:i.vertexAttrib4fv(V.location,_e);break;default:i.vertexAttrib1fv(V.location,_e)}}}}C()}function L(){z();for(let w in n){let N=n[w];for(let Z in N){let K=N[Z];for(let $ in K)u(K[$].object),delete K[$];delete N[Z]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let Z in N){let K=N[Z];for(let $ in K)u(K[$].object),delete K[$];delete N[Z]}delete n[w.id]}function U(w){for(let N in n){let Z=n[N];if(Z[w.id]===void 0)continue;let K=Z[w.id];for(let $ in K)u(K[$].object),delete K[$];delete Z[w.id]}}function z(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:S,enableAttribute:g,disableUnusedAttributes:C}}function Vm(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];t.update(d,n,1)}function c(l,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],u[v],p[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,f);let v=0;for(let S=0;S<f;S++)v+=u[S]*p[S];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==yn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let z=U===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Un&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Nn&&!z)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:L,maxSamples:R}}function Gm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let v=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):l();else{let C=r?0:n,E=C*4,b=m.clippingState||null;c.value=b,b=u(v,p,E,d);for(let L=0;L!==E;++L)b[L]=t[L];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,v){let S=f!==null?f.length:0,g=null;if(S!==0){if(g=c.value,v!==!0||g===null){let m=d+S*4,C=p.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,b=d;E!==S;++E,b+=4)o.copy(f[E]).applyMatrix4(C,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}function Wm(i){let e=new WeakMap;function t(o,a){return a===Ns?o.mapping=Wi:a===sa&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ns||a===sa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Io(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hs=4,Yh=[.125,.215,.35,.446,.526,.582],$i=20,tc=new Qn,Zh=new ht,nc=null,ic=0,sc=0,rc=!1,Ji=(1+Math.sqrt(5))/2,Vs=1/Ji,Jh=[new O(-Ji,Vs,0),new O(Ji,Vs,0),new O(-Vs,0,Ji),new O(Vs,0,Ji),new O(0,Ji,-Vs),new O(0,Ji,Vs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Xm=new O,Mi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xm}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,e.scissorTest=!1,Ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Os,format:yn,colorSpace:Li,depthBuffer:!1},s=$h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(r)),this._blurMaterial=Ym(r,e,t)}return s}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,n,s,r){let c=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Zh),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let S=new Dn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new vt(new cn,S),m=!1,C=e.background;C?C.isColor&&(S.color.copy(C),e.background=null,m=!0):(S.color.copy(Zh),m=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[E],r.y,r.z)):b===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[E]));let L=this._cubeSize;Ga(s,b*L,E>2?L:0,L,L),f.setRenderTarget(s),m&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ga(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new vt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),S=r/v,g=isFinite(r)?1+Math.floor(u*S):$i;g>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);let m=[],C=0;for(let U=0;U<$i;++U){let z=U/S,A=Math.exp(-z*z/2);m.push(A),U===0?C+=A:U<g&&(C+=2*A)}for(let U=0;U<m.length;U++)m[U]=m[U]/C;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:E}=this;p.dTheta.value=v,p.mipInt.value=E-n;let b=this._sizeLods[s],L=3*b*(s>E-Hs?s-E+Hs:0),R=4*(this._cubeSize-b);Ga(t,L,R,3*b,2*b),c.setRenderTarget(t),c.render(f,tc)}};function qm(i){let e=[],t=[],n=[],s=i,r=i-Hs+1+Yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hs?c=Yh[o-i+Hs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,S=3,g=2,m=1,C=new Float32Array(S*v*d),E=new Float32Array(g*v*d),b=new Float32Array(m*v*d);for(let R=0;R<d;R++){let U=R%3*2/3-1,z=R>2?0:-1,A=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];C.set(A,S*v*R),E.set(p,g*v*R);let w=[R,R,R,R,R,R];b.set(w,m*v*R)}let L=new Pt;L.setAttribute("position",new Ot(C,S)),L.setAttribute("uv",new Ot(E,g)),L.setAttribute("faceIndex",new Ot(b,m)),e.push(L),s>Hs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $h(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ga(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ym(i,e,t){let n=new Float32Array($i),s=new O(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Kh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function jh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function mc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ns||c===sa,u=c===Wi||c===Xi;if(l||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Mi(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Mi(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,e,t,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,v=f.attributes.position,S=0;if(d!==null){let C=d.array;S=d.version;for(let E=0,b=C.length;E<b;E+=3){let L=C[E+0],R=C[E+1],U=C[E+2];p.push(L,R,R,U,U,L)}}else if(v!==void 0){let C=v.array;S=v.version;for(let E=0,b=C.length/3-1;E<b;E+=3){let L=E+0,R=E+1,U=E+2;p.push(L,R,R,U,U,L)}}else return;let g=new(Jl(p)?mr:pr)(p,1);g.version=S;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Km(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,p*o,v),t.update(d,n,v))}function u(p,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,v);let g=0;for(let m=0;m<v;m++)g+=d[m];t.update(g,n,1)}function f(p,d,v,S){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)l(p[m]/o,d[m],S[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,S,0,v);let m=0;for(let C=0;C<v;C++)m+=d[C]*S[C];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let A=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;d===!0&&(E=1),v===!0&&(E=2),S===!0&&(E=3);let b=a.attributes.position.count*E,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let R=new Float32Array(b*L*4*f),U=new fr(R,b,L,f);U.type=Nn,U.needsUpdate=!0;let z=E*4;for(let w=0;w<f;w++){let N=g[w],Z=m[w],K=C[w],$=b*L*4*w;for(let ne=0;ne<N.count;ne++){let oe=ne*z;d===!0&&(s.fromBufferAttribute(N,ne),R[$+oe+0]=s.x,R[$+oe+1]=s.y,R[$+oe+2]=s.z,R[$+oe+3]=0),v===!0&&(s.fromBufferAttribute(Z,ne),R[$+oe+4]=s.x,R[$+oe+5]=s.y,R[$+oe+6]=s.z,R[$+oe+7]=0),S===!0&&(s.fromBufferAttribute(K,ne),R[$+oe+8]=s.x,R[$+oe+9]=s.y,R[$+oe+10]=s.z,R[$+oe+11]=K.itemSize===4?s.w:1)}}p={count:f,texture:U,size:new Ue(b,L)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<l.length;S++)d+=l[S];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function e0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var _u=new Qt,Qh=new yr(1,1),xu=new fr,vu=new Co,yu=new _r,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xa(i,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Gt(t,n)}}function o0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Gt(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Gt(t,n)}}function l0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function f0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=ql,r=Qh):r=_u,t.setTexture2D(e||r,s)}function _0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vu,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yu,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xu,s)}function y0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return d0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(i,e){i.uniform1fv(this.addr,e)}function S0(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function b0(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function w0(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function T0(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E0(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A0(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C0(i,e){i.uniform1iv(this.addr,e)}function R0(i,e){i.uniform2iv(this.addr,e)}function I0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function L0(i,e){i.uniform1uiv(this.addr,e)}function D0(i,e){i.uniform2uiv(this.addr,e)}function U0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function F0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_u,r[o])}function O0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vu,r[o])}function B0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yu,r[o])}function k0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xu,r[o])}function z0(i){switch(i){case 5126:return M0;case 35664:return S0;case 35665:return b0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return I0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return k0}}var ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function ru(i,e){i.seq.push(e),i.map[e.id]=e}function V0(i,e,t){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),o=oc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ru(t,l===void 0?new ac(a,i,e):new lc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new cc(a),ru(t,f)),t=f}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);V0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H0=37297,G0=0;function W0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var au=new dt;function X0(i){Mt._getMatrix(au,Mt.workingColorSpace,i);let e=`mat3( ${au.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+W0(i.getShaderSource(e),a)}else return r}function q0(i,e){let t=X0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y0(i,e){let t;switch(e){case vh:t="Linear";break;case yh:t="Reinhard";break;case Mh:t="Cineon";break;case Sh:t="ACESFilmic";break;case wh:t="AgX";break;case Th:t="Neutral";break;case bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wa=new O;function Z0(){Mt.getLuminanceCoefficients(Wa);let i=Wa.x.toFixed(4),e=Wa.y.toFixed(4),t=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function $0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function cu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(j0,eg)}var Q0=new Map;function eg(i,e){let t=gt[e];if(t===void 0){let n=Q0.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ig(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xi&&(e="ENVMAP_MODE_REFRACTION"),e}function og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ia:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case xh:e="ENVMAP_BLENDING_ADD";break}return e}function ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ig(t),l=sg(t),u=rg(t),f=og(t),p=ag(t),d=J0(t),v=$0(r),S=s.createProgram(),g,m,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Hr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Hr).join(`
`),m.length>0&&(m+=`
`)):(g=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?gt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=hc(o),o=cu(o,t),o=hu(o,t),a=hc(a),a=cu(a,t),a=hu(a,t),o=uu(o),a=uu(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=C+g+o,b=C+m+a,L=ou(s,s.VERTEX_SHADER,E),R=ou(s,s.FRAGMENT_SHADER,b);s.attachShader(S,L),s.attachShader(S,R),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function U(N){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(S)||"",K=s.getShaderInfoLog(L)||"",$=s.getShaderInfoLog(R)||"",ne=Z.trim(),oe=K.trim(),Y=$.trim(),V=!0,ie=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,L,R);else{let _e=lu(s,L,"vertex"),q=lu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+ne+`
`+_e+`
`+q)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(oe===""||Y==="")&&(ie=!1);ie&&(N.diagnostics={runnable:V,programLog:ne,vertexShader:{log:oe,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(L),s.deleteShader(R),z=new Gs(s,S),A=K0(s,S)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,H0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G0++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=L,this.fragmentShader=R,this}var cg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function hg(i,e,t,n,s,r,o){let a=new ws,c=new uc,l=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,w,N,Z,K){let $=Z.fog,ne=K.geometry,oe=A.isMeshStandardMaterial?Z.environment:null,Y=(A.isMeshStandardMaterial?t:e).get(A.envMap||oe),V=Y&&Y.mapping===Fr?Y.image.height:null,ie=v[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let _e=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,q=_e!==void 0?_e.length:0,ye=0;ne.morphAttributes.position!==void 0&&(ye=1),ne.morphAttributes.normal!==void 0&&(ye=2),ne.morphAttributes.color!==void 0&&(ye=3);let Ve,et,ze,W;if(ie){let _=Vn[ie];Ve=_.vertexShader,et=_.fragmentShader}else Ve=A.vertexShader,et=A.fragmentShader,c.update(A),ze=c.getVertexShaderID(A),W=c.getFragmentShaderID(A);let j=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),pe=K.isInstancedMesh===!0,fe=K.isBatchedMesh===!0,De=!!A.map,ot=!!A.matcap,F=!!Y,ce=!!A.aoMap,he=!!A.lightMap,J=!!A.bumpMap,Q=!!A.normalMap,Ie=!!A.displacementMap,be=!!A.emissiveMap,we=!!A.metalnessMap,tt=!!A.roughnessMap,He=A.anisotropy>0,I=A.clearcoat>0,T=A.dispersion>0,ee=A.iridescence>0,le=A.sheen>0,de=A.transmission>0,ae=He&&!!A.anisotropyMap,We=I&&!!A.clearcoatMap,Se=I&&!!A.clearcoatNormalMap,Le=I&&!!A.clearcoatRoughnessMap,Fe=ee&&!!A.iridescenceMap,ve=ee&&!!A.iridescenceThicknessMap,Be=le&&!!A.sheenColorMap,Ye=le&&!!A.sheenRoughnessMap,Je=!!A.specularMap,ke=!!A.specularColorMap,rt=!!A.specularIntensityMap,X=de&&!!A.transmissionMap,Pe=de&&!!A.thicknessMap,Ne=!!A.gradientMap,qe=!!A.alphaMap,Ee=A.alphaTest>0,ge=!!A.alphaHash,$e=!!A.extensions,h=ni;A.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=i.toneMapping);let x={shaderID:ie,shaderType:A.type,shaderName:A.name,vertexShader:Ve,fragmentShader:et,defines:A.defines,customVertexShaderID:ze,customFragmentShaderID:W,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:fe,batchingColor:fe&&K._colorsTexture!==null,instancing:pe,instancingColor:pe&&K.instanceColor!==null,instancingMorph:pe&&K.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Li,alphaToCoverage:!!A.alphaToCoverage,map:De,matcap:ot,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:V,aoMap:ce,lightMap:he,bumpMap:J,normalMap:Q,displacementMap:p&&Ie,emissiveMap:be,normalMapObjectSpace:Q&&A.normalMapType===Rh,normalMapTangentSpace:Q&&A.normalMapType===Va,metalnessMap:we,roughnessMap:tt,anisotropy:He,anisotropyMap:ae,clearcoat:I,clearcoatMap:We,clearcoatNormalMap:Se,clearcoatRoughnessMap:Le,dispersion:T,iridescence:ee,iridescenceMap:Fe,iridescenceThicknessMap:ve,sheen:le,sheenColorMap:Be,sheenRoughnessMap:Ye,specularMap:Je,specularColorMap:ke,specularIntensityMap:rt,transmission:de,transmissionMap:X,thicknessMap:Pe,gradientMap:Ne,opaque:A.transparent===!1&&A.blending===Ri&&A.alphaToCoverage===!1,alphaMap:qe,alphaTest:Ee,alphaHash:ge,combine:A.combine,mapUv:De&&S(A.map.channel),aoMapUv:ce&&S(A.aoMap.channel),lightMapUv:he&&S(A.lightMap.channel),bumpMapUv:J&&S(A.bumpMap.channel),normalMapUv:Q&&S(A.normalMap.channel),displacementMapUv:Ie&&S(A.displacementMap.channel),emissiveMapUv:be&&S(A.emissiveMap.channel),metalnessMapUv:we&&S(A.metalnessMap.channel),roughnessMapUv:tt&&S(A.roughnessMap.channel),anisotropyMapUv:ae&&S(A.anisotropyMap.channel),clearcoatMapUv:We&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Se&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&S(A.sheenRoughnessMap.channel),specularMapUv:Je&&S(A.specularMap.channel),specularColorMapUv:ke&&S(A.specularColorMap.channel),specularIntensityMapUv:rt&&S(A.specularIntensityMap.channel),transmissionMapUv:X&&S(A.transmissionMap.channel),thicknessMapUv:Pe&&S(A.thicknessMap.channel),alphaMapUv:qe&&S(A.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Q||He),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ne.attributes.uv&&(De||qe),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:K.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ye,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:h,decodeVideoTexture:De&&A.map.isVideoTexture===!0&&Mt.getTransfer(A.map.colorSpace)===Et,decodeVideoTextureEmissive:be&&A.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(A.emissiveMap.colorSpace)===Et,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===vn,flipSided:A.side===Yt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:$e&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&A.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return x.vertexUv1s=l.has(1),x.vertexUv2s=l.has(2),x.vertexUv3s=l.has(3),l.clear(),x}function m(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)w.push(N),w.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(C(w,A),E(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function C(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function E(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function b(A){let w=v[A.type],N;if(w){let Z=Vn[w];N=zh.clone(Z.uniforms)}else N=A.uniforms;return N}function L(A,w){let N;for(let Z=0,K=u.length;Z<K;Z++){let $=u[Z];if($.cacheKey===w){N=$,++N.usedTimes;break}}return N===void 0&&(N=new lg(i,w,A,r),u.push(N)),N}function R(A){if(--A.usedTimes===0){let w=u.indexOf(A);u[w]=u[u.length-1],u.pop(),A.destroy()}}function U(A){c.remove(A)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:L,releaseProgram:R,releaseShaderCache:U,programs:u,dispose:z}}function ug(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function du(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,d,v,S,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:d,groupOrder:v,renderOrder:f.renderOrder,z:S,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=d,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=S,m.group=g),e++,m}function a(f,p,d,v,S,g){let m=o(f,p,d,v,S,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(f,p,d,v,S,g){let m=o(f,p,d,v,S,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,p){t.length>1&&t.sort(f||fg),n.length>1&&n.sort(p||du),s.length>1&&s.sort(p||du)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pu,i.set(n,[o])):s>=r.length?(o=new pu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ht};break;case"SpotLight":t={position:new O,direction:new O,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new pg,t=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new bt,o=new bt;function a(l){let u=0,f=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,v=0,S=0,g=0,m=0,C=0,E=0,b=0,L=0,R=0,U=0;l.sort(_g);for(let A=0,w=l.length;A<w;A++){let N=l[A],Z=N.color,K=N.intensity,$=N.distance,ne=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=Z.r*K,f+=Z.g*K,p+=Z.b*K;else if(N.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(N.sh.coefficients[oe],K);U++}else if(N.isDirectionalLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,V=t.get(N);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=ne,n.directionalShadowMatrix[d]=N.shadow.matrix,C++}n.directional[d]=oe,d++}else if(N.isSpotLight){let oe=e.get(N);oe.position.setFromMatrixPosition(N.matrixWorld),oe.color.copy(Z).multiplyScalar(K),oe.distance=$,oe.coneCos=Math.cos(N.angle),oe.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),oe.decay=N.decay,n.spot[S]=oe;let Y=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,Y.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[S]=Y.matrix,N.castShadow){let V=t.get(N);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[S]=V,n.spotShadowMap[S]=ne,b++}S++}else if(N.isRectAreaLight){let oe=e.get(N);oe.color.copy(Z).multiplyScalar(K),oe.halfWidth.set(N.width*.5,0,0),oe.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=oe,g++}else if(N.isPointLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),oe.distance=N.distance,oe.decay=N.decay,N.castShadow){let Y=N.shadow,V=t.get(N);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=ne,n.pointShadowMatrix[v]=N.shadow.matrix,E++}n.point[v]=oe,v++}else if(N.isHemisphereLight){let oe=e.get(N);oe.skyColor.copy(N.color).multiplyScalar(K),oe.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[m]=oe,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==d||z.pointLength!==v||z.spotLength!==S||z.rectAreaLength!==g||z.hemiLength!==m||z.numDirectionalShadows!==C||z.numPointShadows!==E||z.numSpotShadows!==b||z.numSpotMaps!==L||z.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=S,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=U,z.directionalLength=d,z.pointLength=v,z.spotLength=S,z.rectAreaLength=g,z.hemiLength=m,z.numDirectionalShadows=C,z.numPointShadows=E,z.numSpotShadows=b,z.numSpotMaps=L,z.numLightProbes=U,n.version=gg++)}function c(l,u){let f=0,p=0,d=0,v=0,S=0,g=u.matrixWorldInverse;for(let m=0,C=l.length;m<C;m++){let E=l[m];if(E.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(E.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(E.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let b=n.hemi[S];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),S++}}}return{setup:a,setupView:c,state:n}}function mu(i){let e=new xg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mu(i),e.set(s,[a])):r>=o.length?(a=new mu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sg(i,e,t){let n=new Cs,s=new Ue,r=new Ue,o=new Tt,a=new Oo({depthPacking:Ch}),c=new Bo,l={},u=t.maxTextureSize,f={[Pn]:Yt,[Yt]:Pn,[vn]:vn},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:yg,fragmentShader:Mg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let v=new Pt;v.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new vt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let m=this.type;this.render=function(R,U,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ti),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let K=m!==zn&&this.type===zn,$=m===zn&&this.type!==zn;for(let ne=0,oe=R.length;ne<oe;ne++){let Y=R[ne],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||K===!0||$===!0){let q=this.type!==zn?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new Bn(s.x,s.y,q),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let _e=V.getViewportCount();for(let q=0;q<_e;q++){let ye=V.getViewport(q);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),Z.viewport(o),V.updateMatrices(Y,q),n=V.getFrustum(),b(U,z,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===zn&&C(V,z),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,N)};function C(R,U){let z=e.update(S);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Bn(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,z,p,S,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,z,d,S,null)}function E(R,U,z,A){let w=null,N=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)w=N;else if(w=z.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let Z=w.uuid,K=U.uuid,$=l[Z];$===void 0&&($={},l[Z]=$);let ne=$[K];ne===void 0&&(ne=w.clone(),$[K]=ne,U.addEventListener("dispose",L)),w=ne}if(w.visible=U.visible,w.wireframe=U.wireframe,A===zn?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:f[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Z=i.properties.get(w);Z.light=z}return w}function b(R,U,z,A,w){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===zn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let K=e.update(R),$=R.material;if(Array.isArray($)){let ne=K.groups;for(let oe=0,Y=ne.length;oe<Y;oe++){let V=ne[oe],ie=$[V.materialIndex];if(ie&&ie.visible){let _e=E(R,ie,A,w);R.onBeforeShadow(i,R,U,z,K,_e,V),i.renderBufferDirect(z,null,K,_e,R,V),R.onAfterShadow(i,R,U,z,K,_e,V)}}}else if($.visible){let ne=E(R,$,A,w);R.onBeforeShadow(i,R,U,z,K,ne,null),i.renderBufferDirect(z,null,K,ne,R,null),R.onAfterShadow(i,R,U,z,K,ne,null)}}let Z=R.children;for(let K=0,$=Z.length;K<$;K++)b(Z[K],U,z,A,w)}function L(R){R.target.removeEventListener("dispose",L);for(let z in l){let A=l[z],w=R.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var bg={[$o]:Ko,[jo]:ta,[Qo]:na,[Ii]:ea,[Ko]:$o,[ta]:jo,[na]:Qo,[ea]:Ii};function wg(i,e){function t(){let X=!1,Pe=new Tt,Ne=null,qe=new Tt(0,0,0,0);return{setMask:function(Ee){Ne!==Ee&&!X&&(i.colorMask(Ee,Ee,Ee,Ee),Ne=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,ge,$e,h,x){x===!0&&(Ee*=h,ge*=h,$e*=h),Pe.set(Ee,ge,$e,h),qe.equals(Pe)===!1&&(i.clearColor(Ee,ge,$e,h),qe.copy(Pe))},reset:function(){X=!1,Ne=null,qe.set(-1,0,0,0)}}}function n(){let X=!1,Pe=!1,Ne=null,qe=null,Ee=null;return{setReversed:function(ge){if(Pe!==ge){let $e=e.get("EXT_clip_control");ge?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Pe=ge;let h=Ee;Ee=null,this.setClear(h)}},getReversed:function(){return Pe},setTest:function(ge){ge?j(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ge){Ne!==ge&&!X&&(i.depthMask(ge),Ne=ge)},setFunc:function(ge){if(Pe&&(ge=bg[ge]),qe!==ge){switch(ge){case $o:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qe=ge}},setLocked:function(ge){X=ge},setClear:function(ge){Ee!==ge&&(Pe&&(ge=1-ge),i.clearDepth(ge),Ee=ge)},reset:function(){X=!1,Ne=null,qe=null,Ee=null,Pe=!1}}}function s(){let X=!1,Pe=null,Ne=null,qe=null,Ee=null,ge=null,$e=null,h=null,x=null;return{setTest:function(_){X||(_?j(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(_){Pe!==_&&!X&&(i.stencilMask(_),Pe=_)},setFunc:function(_,y,P){(Ne!==_||qe!==y||Ee!==P)&&(i.stencilFunc(_,y,P),Ne=_,qe=y,Ee=P)},setOp:function(_,y,P){(ge!==_||$e!==y||h!==P)&&(i.stencilOp(_,y,P),ge=_,$e=y,h=P)},setLocked:function(_){X=_},setClear:function(_){x!==_&&(i.clearStencil(_),x=_)},reset:function(){X=!1,Pe=null,Ne=null,qe=null,Ee=null,ge=null,$e=null,h=null,x=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},p=new WeakMap,d=[],v=null,S=!1,g=null,m=null,C=null,E=null,b=null,L=null,R=null,U=new ht(0,0,0),z=0,A=!1,w=null,N=null,Z=null,K=null,$=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),oe=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),oe=Y>=2);let ie=null,_e={},q=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ve=new Tt().fromArray(q),et=new Tt().fromArray(ye);function ze(X,Pe,Ne,qe){let Ee=new Uint8Array(4),ge=i.createTexture();i.bindTexture(X,ge),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Ne;$e++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,qe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Pe+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return ge}let W={};W[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Ii),J(!1),Q(Nl),j(i.CULL_FACE),ce(ti);function j(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function me(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function pe(X,Pe){return f[X]!==Pe?(i.bindFramebuffer(X,Pe),f[X]=Pe,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pe),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function fe(X,Pe){let Ne=d,qe=!1;if(X){Ne=p.get(Pe),Ne===void 0&&(Ne=[],p.set(Pe,Ne));let Ee=X.textures;if(Ne.length!==Ee.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,$e=Ee.length;ge<$e;ge++)Ne[ge]=i.COLOR_ATTACHMENT0+ge;Ne.length=Ee.length,qe=!0}}else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,qe=!0);qe&&i.drawBuffers(Ne)}function De(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let ot={[pi]:i.FUNC_ADD,[eh]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};ot[nh]=i.MIN,ot[ih]=i.MAX;let F={[sh]:i.ZERO,[rh]:i.ONE,[oh]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(X,Pe,Ne,qe,Ee,ge,$e,h,x,_){if(X===ti){S===!0&&(me(i.BLEND),S=!1);return}if(S===!1&&(j(i.BLEND),S=!0),X!==Qc){if(X!==g||_!==A){if((m!==pi||b!==pi)&&(i.blendEquation(i.FUNC_ADD),m=pi,b=pi),_)switch(X){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}C=null,E=null,L=null,R=null,U.set(0,0,0),z=0,g=X,A=_}return}Ee=Ee||Pe,ge=ge||Ne,$e=$e||qe,(Pe!==m||Ee!==b)&&(i.blendEquationSeparate(ot[Pe],ot[Ee]),m=Pe,b=Ee),(Ne!==C||qe!==E||ge!==L||$e!==R)&&(i.blendFuncSeparate(F[Ne],F[qe],F[ge],F[$e]),C=Ne,E=qe,L=ge,R=$e),(h.equals(U)===!1||x!==z)&&(i.blendColor(h.r,h.g,h.b,x),U.copy(h),z=x),g=X,A=!1}function he(X,Pe){X.side===vn?me(i.CULL_FACE):j(i.CULL_FACE);let Ne=X.side===Yt;Pe&&(Ne=!Ne),J(Ne),X.blending===Ri&&X.transparent===!1?ce(ti):ce(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let qe=X.stencilWrite;a.setTest(qe),qe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),be(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function Q(X){X!==$c?(j(i.CULL_FACE),X!==N&&(X===Nl?i.cullFace(i.BACK):X===Kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),N=X}function Ie(X){X!==Z&&(oe&&i.lineWidth(X),Z=X)}function be(X,Pe,Ne){X?(j(i.POLYGON_OFFSET_FILL),(K!==Pe||$!==Ne)&&(i.polygonOffset(Pe,Ne),K=Pe,$=Ne)):me(i.POLYGON_OFFSET_FILL)}function we(X){X?j(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function tt(X){X===void 0&&(X=i.TEXTURE0+ne-1),ie!==X&&(i.activeTexture(X),ie=X)}function He(X,Pe,Ne){Ne===void 0&&(ie===null?Ne=i.TEXTURE0+ne-1:Ne=ie);let qe=_e[Ne];qe===void 0&&(qe={type:void 0,texture:void 0},_e[Ne]=qe),(qe.type!==X||qe.texture!==Pe)&&(ie!==Ne&&(i.activeTexture(Ne),ie=Ne),i.bindTexture(X,Pe||W[X]),qe.type=X,qe.texture=Pe)}function I(){let X=_e[ie];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(X){Ve.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Ve.copy(X))}function Ye(X){et.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),et.copy(X))}function Je(X,Pe){let Ne=l.get(Pe);Ne===void 0&&(Ne=new WeakMap,l.set(Pe,Ne));let qe=Ne.get(X);qe===void 0&&(qe=i.getUniformBlockIndex(Pe,X.name),Ne.set(X,qe))}function ke(X,Pe){let qe=l.get(Pe).get(X);c.get(Pe)!==qe&&(i.uniformBlockBinding(Pe,qe,X.__bindingPointIndex),c.set(Pe,qe))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ie=null,_e={},f={},p=new WeakMap,d=[],v=null,S=!1,g=null,m=null,C=null,E=null,b=null,L=null,R=null,U=new ht(0,0,0),z=0,A=!1,w=null,N=null,Z=null,K=null,$=null,Ve.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:me,bindFramebuffer:pe,drawBuffers:fe,useProgram:De,setBlending:ce,setMaterial:he,setFlipSided:J,setCullFace:Q,setLineWidth:Ie,setPolygonOffset:be,setScissorTest:we,activeTexture:tt,bindTexture:He,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:ee,texImage2D:Fe,texImage3D:ve,updateUBOMapping:Je,uniformBlockBinding:ke,texStorage2D:Se,texStorage3D:Le,texSubImage2D:le,texSubImage3D:de,compressedTexSubImage2D:ae,compressedTexSubImage3D:We,scissor:Be,viewport:Ye,reset:rt}}function Tg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,T){return d?new OffscreenCanvas(I,T):Ms("canvas")}function S(I,T,ee){let le=1,de=He(I);if((de.width>ee||de.height>ee)&&(le=ee/Math.max(de.width,de.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(le*de.width),We=Math.floor(le*de.height);f===void 0&&(f=v(ae,We));let Se=T?v(ae,We):f;return Se.width=ae,Se.height=We,Se.getContext("2d").drawImage(I,0,0,ae,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+We+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,T,ee,le,de=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=T;if(T===i.RED&&(ee===i.FLOAT&&(ae=i.R32F),ee===i.HALF_FLOAT&&(ae=i.R16F),ee===i.UNSIGNED_BYTE&&(ae=i.R8)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.R8UI),ee===i.UNSIGNED_SHORT&&(ae=i.R16UI),ee===i.UNSIGNED_INT&&(ae=i.R32UI),ee===i.BYTE&&(ae=i.R8I),ee===i.SHORT&&(ae=i.R16I),ee===i.INT&&(ae=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(ae=i.RG32F),ee===i.HALF_FLOAT&&(ae=i.RG16F),ee===i.UNSIGNED_BYTE&&(ae=i.RG8)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ee===i.UNSIGNED_INT&&(ae=i.RG32UI),ee===i.BYTE&&(ae=i.RG8I),ee===i.SHORT&&(ae=i.RG16I),ee===i.INT&&(ae=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ee===i.UNSIGNED_INT&&(ae=i.RGB32UI),ee===i.BYTE&&(ae=i.RGB8I),ee===i.SHORT&&(ae=i.RGB16I),ee===i.INT&&(ae=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ee===i.BYTE&&(ae=i.RGBA8I),ee===i.SHORT&&(ae=i.RGBA16I),ee===i.INT&&(ae=i.RGBA32I)),T===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),T===i.RGBA){let We=de?hr:Mt.getTransfer(le);ee===i.FLOAT&&(ae=i.RGBA32F),ee===i.HALF_FLOAT&&(ae=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ae=We===Et?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(I,T){let ee;return I?T===null||T===yi||T===Bs?ee=i.DEPTH24_STENCIL8:T===Nn?ee=i.DEPTH32F_STENCIL8:T===Fs&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Bs?ee=i.DEPTH_COMPONENT24:T===Nn?ee=i.DEPTH_COMPONENT32F:T===Fs&&(ee=i.DEPTH_COMPONENT16),ee}function L(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=I.target;T.removeEventListener("dispose",R),z(T),T.isVideoTexture&&u.delete(T)}function U(I){let T=I.target;T.removeEventListener("dispose",U),w(T)}function z(I){let T=n.get(I);if(T.__webglInit===void 0)return;let ee=I.source,le=p.get(ee);if(le){let de=le[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(I),Object.keys(le).length===0&&p.delete(ee)}n.remove(I)}function A(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let ee=I.source,le=p.get(ee);delete le[T.__cacheKey],o.memory.textures--}function w(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let de=0;de<T.__webglFramebuffer[le].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[le][de]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=I.textures;for(let le=0,de=ee.length;le<de;le++){let ae=n.get(ee[le]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(ee[le])}n.remove(I)}let N=0;function Z(){N=0}function K(){let I=N;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function $(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ne(I,T){let ee=n.get(I);if(I.isVideoTexture&&we(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ee,I,T);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function oe(I,T){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){W(ee,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){W(ee,I,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function V(I,T){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){j(ee,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}let ie={[Pi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},_e={[an]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},q={[Ih]:i.NEVER,[Fh]:i.ALWAYS,[Ph]:i.LESS,[ql]:i.LEQUAL,[Lh]:i.EQUAL,[Nh]:i.GEQUAL,[Dh]:i.GREATER,[Uh]:i.NOTEQUAL};function ye(I,T){if(T.type===Nn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===ra||T.magFilter===Or||T.magFilter===vi||T.minFilter===fn||T.minFilter===ra||T.minFilter===Or||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ie[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ie[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ie[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_e[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_e[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==Or&&T.minFilter!==vi||T.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ve(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));let le=T.source,de=p.get(le);de===void 0&&(de={},p.set(le,de));let ae=$(T);if(ae!==I.__cacheKey){de[ae]===void 0&&(de[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[ae].usedTimes++;let We=de[I.__cacheKey];We!==void 0&&(de[I.__cacheKey].usedTimes--,We.usedTimes===0&&A(T)),I.__cacheKey=ae,I.__webglTexture=de[ae].texture}return ee}function et(I,T,ee){return Math.floor(Math.floor(I/ee)/T)}function ze(I,T,ee,le){let ae=I.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ee,le,T.data);else{ae.sort((ve,Be)=>ve.start-Be.start);let We=0;for(let ve=1;ve<ae.length;ve++){let Be=ae[We],Ye=ae[ve],Je=Be.start+Be.count,ke=et(Ye.start,T.width,4),rt=et(Be.start,T.width,4);Ye.start<=Je+1&&ke===rt&&et(Ye.start+Ye.count-1,T.width,4)===ke?Be.count=Math.max(Be.count,Ye.start+Ye.count-Be.start):(++We,ae[We]=Ye)}ae.length=We+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ve=0,Be=ae.length;ve<Be;ve++){let Ye=ae[ve],Je=Math.floor(Ye.start/4),ke=Math.ceil(Ye.count/4),rt=Je%T.width,X=Math.floor(Je/T.width),Pe=ke,Ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,rt,X,Pe,Ne,ee,le,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function W(I,T,ee){let le=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=i.TEXTURE_3D);let de=Ve(I,T),ae=T.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+ee);let We=n.get(ae);if(ae.version!==We.__version||de===!0){t.activeTexture(i.TEXTURE0+ee);let Se=Mt.getPrimaries(Mt.workingColorSpace),Le=T.colorSpace===ii?null:Mt.getPrimaries(T.colorSpace),Fe=T.colorSpace===ii||Se===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ve=S(T.image,!1,s.maxTextureSize);ve=tt(T,ve);let Be=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),Je=E(T.internalFormat,Be,Ye,T.colorSpace,T.isVideoTexture);ye(le,T);let ke,rt=T.mipmaps,X=T.isVideoTexture!==!0,Pe=We.__version===void 0||de===!0,Ne=ae.dataReady,qe=L(T,ve);if(T.isDepthTexture)Je=b(T.format===ks,T.type),Pe&&(X?t.texStorage2D(i.TEXTURE_2D,1,Je,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Je,ve.width,ve.height,0,Be,Ye,null));else if(T.isDataTexture)if(rt.length>0){X&&Pe&&t.texStorage2D(i.TEXTURE_2D,qe,Je,rt[0].width,rt[0].height);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)ke=rt[Ee],X?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ke.width,ke.height,Be,Ye,ke.data):t.texImage2D(i.TEXTURE_2D,Ee,Je,ke.width,ke.height,0,Be,Ye,ke.data);T.generateMipmaps=!1}else X?(Pe&&t.texStorage2D(i.TEXTURE_2D,qe,Je,ve.width,ve.height),Ne&&ze(T,ve,Be,Ye)):t.texImage2D(i.TEXTURE_2D,0,Je,ve.width,ve.height,0,Be,Ye,ve.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Je,rt[0].width,rt[0].height,ve.depth);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)if(ke=rt[Ee],T.format!==yn)if(Be!==null)if(X){if(Ne)if(T.layerUpdates.size>0){let $e=ec(ke.width,ke.height,T.format,T.type);for(let h of T.layerUpdates){let x=ke.data.subarray(h*$e/ke.data.BYTES_PER_ELEMENT,(h+1)*$e/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,h,ke.width,ke.height,1,Be,x)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,ke.width,ke.height,ve.depth,Be,ke.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,Je,ke.width,ke.height,ve.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,ke.width,ke.height,ve.depth,Be,Ye,ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,Je,ke.width,ke.height,ve.depth,0,Be,Ye,ke.data)}else{X&&Pe&&t.texStorage2D(i.TEXTURE_2D,qe,Je,rt[0].width,rt[0].height);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)ke=rt[Ee],T.format!==yn?Be!==null?X?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,ke.width,ke.height,Be,ke.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,Je,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ke.width,ke.height,Be,Ye,ke.data):t.texImage2D(i.TEXTURE_2D,Ee,Je,ke.width,ke.height,0,Be,Ye,ke.data)}else if(T.isDataArrayTexture)if(X){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Je,ve.width,ve.height,ve.depth),Ne)if(T.layerUpdates.size>0){let Ee=ec(ve.width,ve.height,T.format,T.type);for(let ge of T.layerUpdates){let $e=ve.data.subarray(ge*Ee/ve.data.BYTES_PER_ELEMENT,(ge+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ve.width,ve.height,1,Be,Ye,$e)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Be,Ye,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,ve.width,ve.height,ve.depth,0,Be,Ye,ve.data);else if(T.isData3DTexture)X?(Pe&&t.texStorage3D(i.TEXTURE_3D,qe,Je,ve.width,ve.height,ve.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Be,Ye,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Je,ve.width,ve.height,ve.depth,0,Be,Ye,ve.data);else if(T.isFramebufferTexture){if(Pe)if(X)t.texStorage2D(i.TEXTURE_2D,qe,Je,ve.width,ve.height);else{let Ee=ve.width,ge=ve.height;for(let $e=0;$e<qe;$e++)t.texImage2D(i.TEXTURE_2D,$e,Je,Ee,ge,0,Be,Ye,null),Ee>>=1,ge>>=1}}else if(rt.length>0){if(X&&Pe){let Ee=He(rt[0]);t.texStorage2D(i.TEXTURE_2D,qe,Je,Ee.width,Ee.height)}for(let Ee=0,ge=rt.length;Ee<ge;Ee++)ke=rt[Ee],X?Ne&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Be,Ye,ke):t.texImage2D(i.TEXTURE_2D,Ee,Je,Be,Ye,ke);T.generateMipmaps=!1}else if(X){if(Pe){let Ee=He(ve);t.texStorage2D(i.TEXTURE_2D,qe,Je,Ee.width,Ee.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,Ye,ve)}else t.texImage2D(i.TEXTURE_2D,0,Je,Be,Ye,ve);g(T)&&m(le),We.__version=ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function j(I,T,ee){if(T.image.length!==6)return;let le=Ve(I,T),de=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ee);let ae=n.get(de);if(de.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+ee);let We=Mt.getPrimaries(Mt.workingColorSpace),Se=T.colorSpace===ii?null:Mt.getPrimaries(T.colorSpace),Le=T.colorSpace===ii||We===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Fe=T.isCompressedTexture||T.image[0].isCompressedTexture,ve=T.image[0]&&T.image[0].isDataTexture,Be=[];for(let ge=0;ge<6;ge++)!Fe&&!ve?Be[ge]=S(T.image[ge],!0,s.maxCubemapSize):Be[ge]=ve?T.image[ge].image:T.image[ge],Be[ge]=tt(T,Be[ge]);let Ye=Be[0],Je=r.convert(T.format,T.colorSpace),ke=r.convert(T.type),rt=E(T.internalFormat,Je,ke,T.colorSpace),X=T.isVideoTexture!==!0,Pe=ae.__version===void 0||le===!0,Ne=de.dataReady,qe=L(T,Ye);ye(i.TEXTURE_CUBE_MAP,T);let Ee;if(Fe){X&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,rt,Ye.width,Ye.height);for(let ge=0;ge<6;ge++){Ee=Be[ge].mipmaps;for(let $e=0;$e<Ee.length;$e++){let h=Ee[$e];T.format!==yn?Je!==null?X?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,h.width,h.height,Je,h.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,rt,h.width,h.height,0,h.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,0,0,h.width,h.height,Je,ke,h.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e,rt,h.width,h.height,0,Je,ke,h.data)}}}else{if(Ee=T.mipmaps,X&&Pe){Ee.length>0&&qe++;let ge=He(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,rt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ve){X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Be[ge].width,Be[ge].height,Je,ke,Be[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,Be[ge].width,Be[ge].height,0,Je,ke,Be[ge].data);for(let $e=0;$e<Ee.length;$e++){let x=Ee[$e].image[ge].image;X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,x.width,x.height,Je,ke,x.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,rt,x.width,x.height,0,Je,ke,x.data)}}else{X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Je,ke,Be[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,Je,ke,Be[ge]);for(let $e=0;$e<Ee.length;$e++){let h=Ee[$e];X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,0,0,Je,ke,h.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,$e+1,rt,Je,ke,h.image[ge])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),ae.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function me(I,T,ee,le,de,ae){let We=r.convert(ee.format,ee.colorSpace),Se=r.convert(ee.type),Le=E(ee.internalFormat,We,Se,ee.colorSpace),Fe=n.get(T),ve=n.get(ee);if(ve.__renderTarget=T,!Fe.__hasExternalTextures){let Be=Math.max(1,T.width>>ae),Ye=Math.max(1,T.height>>ae);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ae,Le,Be,Ye,T.depth,0,We,Se,null):t.texImage2D(de,ae,Le,Be,Ye,0,We,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,de,ve.__webglTexture,0,Ie(T)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,de,ve.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(I,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let le=T.depthTexture,de=le&&le.isDepthTexture?le.type:null,ae=b(T.stencilBuffer,de),We=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=Ie(T);be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ae,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,I)}else{let le=T.textures;for(let de=0;de<le.length;de++){let ae=le[de],We=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Le=E(ae.internalFormat,We,Se,ae.colorSpace),Fe=Ie(T);ee&&be(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Le,T.width,T.height):be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(T.depthTexture);le.__renderTarget=T,(!le.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ne(T.depthTexture,0);let de=le.__webglTexture,ae=Ie(T);if(T.depthTexture.format===vs)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(T.depthTexture.format===ks)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function De(I){let T=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",de)};le.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=le}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let le=I.texture.mipmaps;le&&le.length>0?fe(T.__webglFramebuffer[0],I):fe(T.__webglFramebuffer,I)}else if(ee){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[le],I,!1);else{let de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}else{let le=I.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,I,!1);else{let de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,T,ee){let le=n.get(I);T!==void 0&&me(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&De(I)}function F(I){let T=I.texture,ee=n.get(I),le=n.get(T);I.addEventListener("dispose",U);let de=I.textures,ae=I.isWebGLCubeRenderTarget===!0,We=de.length>1;if(We||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=T.version,o.memory.textures++),ae){ee.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[Se]=[];for(let Le=0;Le<T.mipmaps.length;Le++)ee.__webglFramebuffer[Se][Le]=i.createFramebuffer()}else ee.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Se=0;Se<T.mipmaps.length;Se++)ee.__webglFramebuffer[Se]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(We)for(let Se=0,Le=de.length;Se<Le;Se++){let Fe=n.get(de[Se]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&be(I)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){let Le=de[Se];ee.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Se]);let Fe=r.convert(Le.format,Le.colorSpace),ve=r.convert(Le.type),Be=E(Le.internalFormat,Fe,ve,Le.colorSpace,I.isXRRenderTarget===!0),Ye=Ie(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Be,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ye(i.TEXTURE_CUBE_MAP,T);for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)me(ee.__webglFramebuffer[Se][Le],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le);else me(ee.__webglFramebuffer[Se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Se=0,Le=de.length;Se<Le;Se++){let Fe=de[Se],ve=n.get(Fe),Be=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,ve.__webglTexture),ye(Be,Fe),me(ee.__webglFramebuffer,I,Fe,i.COLOR_ATTACHMENT0+Se,Be,0),g(Fe)&&m(Be)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,le.__webglTexture),ye(Se,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)me(ee.__webglFramebuffer[Le],I,T,i.COLOR_ATTACHMENT0,Se,Le);else me(ee.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Se,0);g(T)&&m(Se),t.unbindTexture()}I.depthBuffer&&De(I)}function ce(I){let T=I.textures;for(let ee=0,le=T.length;ee<le;ee++){let de=T[ee];if(g(de)){let ae=C(I),We=n.get(de).__webglTexture;t.bindTexture(ae,We),m(ae),t.unbindTexture()}}}let he=[],J=[];function Q(I){if(I.samples>0){if(be(I)===!1){let T=I.textures,ee=I.width,le=I.height,de=i.COLOR_BUFFER_BIT,ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(I),Se=T.length>1;if(Se)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);let Le=I.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);let ve=n.get(T[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,ee,le,0,0,ee,le,de,i.NEAREST),c===!0&&(he.length=0,J.length=0,he.push(i.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(ae),J.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);let ve=n.get(T[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(I){return Math.min(s.maxSamples,I.samples)}function be(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function tt(I,T){let ee=I.colorSpace,le=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Li&&ee!==ii&&(Mt.getTransfer(ee)===Et?(le!==yn||de!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=Z,this.setTexture2D=ne,this.setTexture2DArray=oe,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=ot,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be}function Eg(i,e){function t(n,s=ii){let r,o=Mt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===la)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return i.BYTE;if(n===zl)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===oa)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===Wl)return i.RGB;if(n===yn)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===ca)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===Xl)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Vr)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===xa||n===va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===xa)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===ka||n===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Ag,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,d=null,v=null,S=typeof XRWebGLBinding<"u",g=new dc,m={},C=t.getContextAttributes(),E=null,b=null,L=[],R=[],U=new Ue,z=null,A=new Dt;A.viewport=new Tt;let w=new Dt;w.viewport=new Tt;let N=[A,w],Z=new Jo,K=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=L[W];return j===void 0&&(j=new Ts,L[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=L[W];return j===void 0&&(j=new Ts,L[W]=j),j.getGripSpace()},this.getHand=function(W){let j=L[W];return j===void 0&&(j=new Ts,L[W]=j),j.getHandSpace()};function ne(W){let j=R.indexOf(W.inputSource);if(j===-1)return;let me=L[j];me!==void 0&&(me.update(W.inputSource,W.frame,l||o),me.dispatchEvent({type:W.type,data:W.inputSource}))}function oe(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<L.length;W++){let j=R[W];j!==null&&(R[W]=null,L[W].disconnect(j))}K=null,$=null,g.reset();for(let W in m)delete m[W];e.setRenderTarget(E),d=null,p=null,f=null,s=null,b=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",Y),C.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(U),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,pe=null,fe=null;C.depth&&(fe=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=C.stencil?ks:vs,pe=C.stencil?Bs:yi);let De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(De),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Bn(p.textureWidth,p.textureHeight,{format:yn,type:Un,depthTexture:new yr(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let me={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Bn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(W){for(let j=0;j<W.removed.length;j++){let me=W.removed[j],pe=R.indexOf(me);pe>=0&&(R[pe]=null,L[pe].disconnect(me))}for(let j=0;j<W.added.length;j++){let me=W.added[j],pe=R.indexOf(me);if(pe===-1){for(let De=0;De<L.length;De++)if(De>=R.length){R.push(me),pe=De;break}else if(R[De]===null){R[De]=me,pe=De;break}if(pe===-1)break}let fe=L[pe];fe&&fe.connect(me)}}let V=new O,ie=new O;function _e(W,j,me){V.setFromMatrixPosition(j.matrixWorld),ie.setFromMatrixPosition(me.matrixWorld);let pe=V.distanceTo(ie),fe=j.projectionMatrix.elements,De=me.projectionMatrix.elements,ot=fe[14]/(fe[10]-1),F=fe[14]/(fe[10]+1),ce=(fe[9]+1)/fe[5],he=(fe[9]-1)/fe[5],J=(fe[8]-1)/fe[0],Q=(De[8]+1)/De[0],Ie=ot*J,be=ot*Q,we=pe/(-J+Q),tt=we*-J;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(tt),W.translateZ(we),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),fe[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let He=ot+we,I=F+we,T=Ie-tt,ee=be+(pe-tt),le=ce*F/I*He,de=he*F/I*He;W.projectionMatrix.makePerspective(T,ee,le,de,He,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,me=W.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(me=g.depthFar)),Z.near=w.near=A.near=j,Z.far=w.far=A.far=me,(K!==Z.near||$!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),K=Z.near,$=Z.far),Z.layers.mask=W.layers.mask|6,A.layers.mask=Z.layers.mask&3,w.layers.mask=Z.layers.mask&5;let pe=W.parent,fe=Z.cameras;q(Z,pe);for(let De=0;De<fe.length;De++)q(fe[De],pe);fe.length===2?_e(Z,A,w):Z.projectionMatrix.copy(A.projectionMatrix),ye(W,Z,pe)};function ye(W,j,me){me===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ys*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(W){return m[W]};let Ve=null;function et(W,j){if(u=j.getViewerPose(l||o),v=j,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let pe=!1;me.length!==Z.cameras.length&&(Z.cameras.length=0,pe=!0);for(let F=0;F<me.length;F++){let ce=me[F],he=null;if(d!==null)he=d.getViewport(ce);else{let Q=f.getViewSubImage(p,ce);he=Q.viewport,F===0&&(e.setRenderTargetTextures(b,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(b))}let J=N[F];J===void 0&&(J=new Dt,J.layers.enable(F),J.viewport=new Tt,N[F]=J),J.matrix.fromArray(ce.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ce.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(he.x,he.y,he.width,he.height),F===0&&(Z.matrix.copy(J.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),pe===!0&&Z.cameras.push(J)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let F=f.getDepthInformation(me[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(fe&&fe.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let F=0;F<me.length;F++){let ce=me[F].camera;if(ce){let he=m[ce];he||(he=new Mr,m[ce]=he);let J=f.getCameraImage(ce);he.sourceTexture=J}}}}for(let me=0;me<L.length;me++){let pe=R[me],fe=L[me];pe!==null&&fe!==void 0&&fe.update(pe,j,l||o)}Ve&&Ve(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let ze=new gu;ze.setAnimationLoop(et),this.setAnimationLoop=function(W){Ve=W},this.dispose=function(){}}},Zi=new ln,Rg=new bt;function Ig(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$l(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,C,E,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,C,E):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let C=e.get(m),E=C.envMap,b=C.envMapRotation;E&&(g.envMap.value=E,Zi.copy(b),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),g.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Zi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,C,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*C,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,C){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let C=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,E){let b=E.program;n.uniformBlockBinding(C,b)}function l(C,E){let b=s[C.id];b===void 0&&(v(C),b=u(C),s[C.id]=b,C.addEventListener("dispose",g));let L=E.program;n.updateUBOMapping(C,L);let R=e.render.frame;r[C.id]!==R&&(p(C),r[C.id]=R)}function u(C){let E=f();C.__bindingPointIndex=E;let b=i.createBuffer(),L=C.__size,R=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let E=s[C.id],b=C.uniforms,L=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,U=b.length;R<U;R++){let z=Array.isArray(b[R])?b[R]:[b[R]];for(let A=0,w=z.length;A<w;A++){let N=z[A];if(d(N,R,A,L)===!0){let Z=N.__offset,K=Array.isArray(N.value)?N.value:[N.value],$=0;for(let ne=0;ne<K.length;ne++){let oe=K[ne],Y=S(oe);typeof oe=="number"||typeof oe=="boolean"?(N.__data[0]=oe,i.bufferSubData(i.UNIFORM_BUFFER,Z+$,N.__data)):oe.isMatrix3?(N.__data[0]=oe.elements[0],N.__data[1]=oe.elements[1],N.__data[2]=oe.elements[2],N.__data[3]=0,N.__data[4]=oe.elements[3],N.__data[5]=oe.elements[4],N.__data[6]=oe.elements[5],N.__data[7]=0,N.__data[8]=oe.elements[6],N.__data[9]=oe.elements[7],N.__data[10]=oe.elements[8],N.__data[11]=0):(oe.toArray(N.__data,$),$+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(C,E,b,L){let R=C.value,U=E+"_"+b;if(L[U]===void 0)return typeof R=="number"||typeof R=="boolean"?L[U]=R:L[U]=R.clone(),!0;{let z=L[U];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return L[U]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function v(C){let E=C.uniforms,b=0,L=16;for(let U=0,z=E.length;U<z;U++){let A=Array.isArray(E[U])?E[U]:[E[U]];for(let w=0,N=A.length;w<N;w++){let Z=A[w],K=Array.isArray(Z.value)?Z.value:[Z.value];for(let $=0,ne=K.length;$<ne;$++){let oe=K[$],Y=S(oe),V=b%L,ie=V%Y.boundary,_e=V+ie;b+=ie,_e!==0&&L-_e<Y.storage&&(b+=L-_e),Z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=b,b+=Y.storage}}}let R=b%L;return R>0&&(b+=L-R),C.__size=b,C.__cache={},this}function S(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function g(C){let E=C.target;E.removeEventListener("dispose",g);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Mn=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),S=new Int32Array(4),g=null,m=null,C=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1;this._outputColorSpace=Vt;let R=0,U=0,z=null,A=-1,w=null,N=new Tt,Z=new Tt,K=null,$=new ht(0),ne=0,oe=t.width,Y=t.height,V=1,ie=null,_e=null,q=new Tt(0,0,oe,Y),ye=new Tt(0,0,oe,Y),Ve=!1,et=new Cs,ze=!1,W=!1,j=new bt,me=new O,pe=new Tt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function ot(){return z===null?V:1}let F=n;function ce(M,D){return t.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let D="webgl2";if(F=ce(D,M),F===null)throw ce(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let he,J,Q,Ie,be,we,tt,He,I,T,ee,le,de,ae,We,Se,Le,Fe,ve,Be,Ye,Je,ke,rt;function X(){he=new Jm(F),he.init(),Je=new Eg(F,he),J=new Hm(F,he,e,Je),Q=new wg(F,he),J.reversedDepthBuffer&&p&&Q.buffers.depth.setReversed(!0),Ie=new jm(F),be=new ug,we=new Tg(F,he,Q,be,J,Je,Ie),tt=new Wm(b),He=new Zm(b),I=new sd(F),ke=new zm(F,I),T=new $m(F,I,Ie,ke),ee=new e0(F,T,I,Ie),ve=new Qm(F,J,we),Se=new Gm(be),le=new hg(b,tt,He,he,J,ke,Se),de=new Ig(b,be),ae=new dg,We=new vg(he),Fe=new km(b,tt,He,Q,ee,d,c),Le=new Sg(b,ee,J),rt=new Pg(F,Ie,J,Q),Be=new Vm(F,he,Ie),Ye=new Km(F,he,Ie),Ie.programs=le.programs,b.capabilities=J,b.extensions=he,b.properties=be,b.renderLists=ae,b.shadowMap=Le,b.state=Q,b.info=Ie}X();let Pe=new pc(b,F);this.xr=Pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=he.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=he.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(M){M!==void 0&&(V=M,this.setSize(oe,Y,!1))},this.getSize=function(M){return M.set(oe,Y)},this.setSize=function(M,D,k=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=M,Y=D,t.width=Math.floor(M*V),t.height=Math.floor(D*V),k===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(oe*V,Y*V).floor()},this.setDrawingBufferSize=function(M,D,k){oe=M,Y=D,V=k,t.width=Math.floor(M*k),t.height=Math.floor(D*k),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(N)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,D,k,H){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,D,k,H),Q.viewport(N.copy(q).multiplyScalar(V).round())},this.getScissor=function(M){return M.copy(ye)},this.setScissor=function(M,D,k,H){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,D,k,H),Q.scissor(Z.copy(ye).multiplyScalar(V).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(M){Q.setScissorTest(Ve=M)},this.setOpaqueSort=function(M){ie=M},this.setTransparentSort=function(M){_e=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,k=!0){let H=0;if(M){let B=!1;if(z!==null){let ue=z.texture.format;B=ue===fa||ue===ua||ue===ha}if(B){let ue=z.texture.type,Ae=ue===Un||ue===yi||ue===Fs||ue===Bs||ue===aa||ue===la,Ge=Fe.getClearColor(),Te=Fe.getClearAlpha(),nt=Ge.r,je=Ge.g,Oe=Ge.b;Ae?(v[0]=nt,v[1]=je,v[2]=Oe,v[3]=Te,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=nt,S[1]=je,S[2]=Oe,S[3]=Te,F.clearBufferiv(F.COLOR,0,S))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT),k&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Fe.dispose(),ae.dispose(),We.dispose(),be.dispose(),tt.dispose(),He.dispose(),ee.dispose(),ke.dispose(),rt.dispose(),le.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",P),Pe.removeEventListener("sessionend",G),re.stop()};function Ne(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function qe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let M=Ie.autoReset,D=Le.enabled,k=Le.autoUpdate,H=Le.needsUpdate,B=Le.type;X(),Ie.autoReset=M,Le.enabled=D,Le.autoUpdate=k,Le.needsUpdate=H,Le.type=B}function Ee(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ge(M){let D=M.target;D.removeEventListener("dispose",ge),$e(D)}function $e(M){h(M),be.remove(M)}function h(M){let D=be.get(M).programs;D!==void 0&&(D.forEach(function(k){le.releaseProgram(k)}),M.isShaderMaterial&&le.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,k,H,B,ue){D===null&&(D=fe);let Ae=B.isMesh&&B.matrixWorld.determinant()<0,Ge=st(M,D,k,H,B);Q.setMaterial(H,Ae);let Te=k.index,nt=1;if(H.wireframe===!0){if(Te=T.getWireframeAttribute(k),Te===void 0)return;nt=2}let je=k.drawRange,Oe=k.attributes.position,it=je.start*nt,ut=(je.start+je.count)*nt;ue!==null&&(it=Math.max(it,ue.start*nt),ut=Math.min(ut,(ue.start+ue.count)*nt)),Te!==null?(it=Math.max(it,0),ut=Math.min(ut,Te.count)):Oe!=null&&(it=Math.max(it,0),ut=Math.min(ut,Oe.count));let xt=ut-it;if(xt<0||xt===1/0)return;ke.setup(B,H,Ge,k,Te);let mt,lt=Be;if(Te!==null&&(mt=I.get(Te),lt=Ye,lt.setIndex(mt)),B.isMesh)H.wireframe===!0?(Q.setLineWidth(H.wireframeLinewidth*ot()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(B.isLine){let Qe=H.linewidth;Qe===void 0&&(Qe=1),Q.setLineWidth(Qe*ot()),B.isLineSegments?lt.setMode(F.LINES):B.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else B.isPoints?lt.setMode(F.POINTS):B.isSprite&&lt.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Qe=B._multiDrawStarts,at=B._multiDrawCounts,ft=B._multiDrawCount,Lt=Te?I.get(Te).bytesPerElement:1,$t=be.get(H).currentProgram.getUniforms();for(let Rt=0;Rt<ft;Rt++)$t.setValue(F,"_gl_DrawID",Rt),lt.render(Qe[Rt]/Lt,at[Rt])}else if(B.isInstancedMesh)lt.renderInstances(it,xt,B.count);else if(k.isInstancedBufferGeometry){let Qe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,at=Math.min(k.instanceCount,Qe);lt.renderInstances(it,xt,at)}else lt.render(it,xt)};function x(M,D,k){M.transparent===!0&&M.side===vn&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,Ze(M,D,k),M.side=Pn,M.needsUpdate=!0,Ze(M,D,k),M.side=vn):Ze(M,D,k)}this.compile=function(M,D,k=null){k===null&&(k=M),m=We.get(k),m.init(D),E.push(m),k.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),M!==k&&M.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let H=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ue=B.material;if(ue)if(Array.isArray(ue))for(let Ae=0;Ae<ue.length;Ae++){let Ge=ue[Ae];x(Ge,k,B),H.add(Ge)}else x(ue,k,B),H.add(ue)}),m=E.pop(),H},this.compileAsync=function(M,D,k=null){let H=this.compile(M,D,k);return new Promise(B=>{function ue(){if(H.forEach(function(Ae){be.get(Ae).currentProgram.isReady()&&H.delete(Ae)}),H.size===0){B(M);return}setTimeout(ue,10)}he.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let _=null;function y(M){_&&_(M)}function P(){re.stop()}function G(){re.start()}let re=new gu;re.setAnimationLoop(y),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(M){_=M,Pe.setAnimationLoop(M),M===null?re.stop():re.start()},Pe.addEventListener("sessionstart",P),Pe.addEventListener("sessionend",G),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(D),D=Pe.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,D,z),m=We.get(M,E.length),m.init(D),E.push(m),j.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),et.setFromProjectionMatrix(j,In,D.reversedDepth),W=this.localClippingEnabled,ze=Se.init(this.clippingPlanes,W),g=ae.get(M,C.length),g.init(),C.push(g),Pe.enabled===!0&&Pe.isPresenting===!0){let ue=b.xr.getDepthSensingMesh();ue!==null&&te(ue,D,-1/0,b.sortObjects)}te(M,D,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ie,_e),De=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,De&&Fe.addToRenderList(g,M),this.info.render.frame++,ze===!0&&Se.beginShadows();let k=m.state.shadowsArray;Le.render(k,M,D),ze===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,B=g.transmissive;if(m.setupLights(),D.isArrayCamera){let ue=D.cameras;if(B.length>0)for(let Ae=0,Ge=ue.length;Ae<Ge;Ae++){let Te=ue[Ae];Ce(H,B,M,Te)}De&&Fe.render(M);for(let Ae=0,Ge=ue.length;Ae<Ge;Ae++){let Te=ue[Ae];se(g,M,Te,Te.viewport)}}else B.length>0&&Ce(H,B,M,D),De&&Fe.render(M),se(g,M,D);z!==null&&U===0&&(we.updateMultisampleRenderTarget(z),we.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(b,M,D),ke.resetDefaultState(),A=-1,w=null,E.pop(),E.length>0?(m=E[E.length-1],ze===!0&&Se.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function te(M,D,k,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||et.intersectsSprite(M)){H&&pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(j);let Ae=ee.update(M),Ge=M.material;Ge.visible&&g.push(M,Ae,Ge,k,pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||et.intersectsObject(M))){let Ae=ee.update(M),Ge=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),pe.copy(M.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),pe.copy(Ae.boundingSphere.center)),pe.applyMatrix4(M.matrixWorld).applyMatrix4(j)),Array.isArray(Ge)){let Te=Ae.groups;for(let nt=0,je=Te.length;nt<je;nt++){let Oe=Te[nt],it=Ge[Oe.materialIndex];it&&it.visible&&g.push(M,Ae,it,k,pe.z,Oe)}}else Ge.visible&&g.push(M,Ae,Ge,k,pe.z,null)}}let ue=M.children;for(let Ae=0,Ge=ue.length;Ae<Ge;Ae++)te(ue[Ae],D,k,H)}function se(M,D,k,H){let B=M.opaque,ue=M.transmissive,Ae=M.transparent;m.setupLightsView(k),ze===!0&&Se.setGlobalState(b.clippingPlanes,k),H&&Q.viewport(N.copy(H)),B.length>0&&Re(B,D,k),ue.length>0&&Re(ue,D,k),Ae.length>0&&Re(Ae,D,k),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ce(M,D,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new Bn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Os:Un,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let ue=m.state.transmissionRenderTarget[H.id],Ae=H.viewport||N;ue.setSize(Ae.z*b.transmissionResolutionScale,Ae.w*b.transmissionResolutionScale);let Ge=b.getRenderTarget(),Te=b.getActiveCubeFace(),nt=b.getActiveMipmapLevel();b.setRenderTarget(ue),b.getClearColor($),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),De&&Fe.render(k);let je=b.toneMapping;b.toneMapping=ni;let Oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ze===!0&&Se.setGlobalState(b.clippingPlanes,H),Re(M,k,H),we.updateMultisampleRenderTarget(ue),we.updateRenderTargetMipmap(ue),he.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ut=0,xt=D.length;ut<xt;ut++){let mt=D[ut],lt=mt.object,Qe=mt.geometry,at=mt.material,ft=mt.group;if(at.side===vn&&lt.layers.test(H.layers)){let Lt=at.side;at.side=Yt,at.needsUpdate=!0,xe(lt,k,H,Qe,at,ft),at.side=Lt,at.needsUpdate=!0,it=!0}}it===!0&&(we.updateMultisampleRenderTarget(ue),we.updateRenderTargetMipmap(ue))}b.setRenderTarget(Ge,Te,nt),b.setClearColor($,ne),Oe!==void 0&&(H.viewport=Oe),b.toneMapping=je}function Re(M,D,k){let H=D.isScene===!0?D.overrideMaterial:null;for(let B=0,ue=M.length;B<ue;B++){let Ae=M[B],Ge=Ae.object,Te=Ae.geometry,nt=Ae.group,je=Ae.material;je.allowOverride===!0&&H!==null&&(je=H),Ge.layers.test(k.layers)&&xe(Ge,D,k,Te,je,nt)}}function xe(M,D,k,H,B,ue){M.onBeforeRender(b,D,k,H,B,ue),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(b,D,k,H,M,ue),B.transparent===!0&&B.side===vn&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,b.renderBufferDirect(k,D,H,B,M,ue),B.side=Pn,B.needsUpdate=!0,b.renderBufferDirect(k,D,H,B,M,ue),B.side=vn):b.renderBufferDirect(k,D,H,B,M,ue),M.onAfterRender(b,D,k,H,B,ue)}function Ze(M,D,k){D.isScene!==!0&&(D=fe);let H=be.get(M),B=m.state.lights,ue=m.state.shadowsArray,Ae=B.state.version,Ge=le.getParameters(M,B.state,ue,D,k),Te=le.getProgramCacheKey(Ge),nt=H.programs;H.environment=M.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(M.isMeshStandardMaterial?He:tt).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,nt===void 0&&(M.addEventListener("dispose",ge),nt=new Map,H.programs=nt);let je=nt.get(Te);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===Ae)return ct(M,Ge),je}else Ge.uniforms=le.getUniforms(M),M.onBeforeCompile(Ge,b),je=le.acquireProgram(Ge,Te),nt.set(Te,je),H.uniforms=Ge.uniforms;let Oe=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Oe.clippingPlanes=Se.uniform),ct(M,Ge),H.needsLights=Ft(M),H.lightsStateVersion=Ae,H.needsLights&&(Oe.ambientLightColor.value=B.state.ambient,Oe.lightProbe.value=B.state.probe,Oe.directionalLights.value=B.state.directional,Oe.directionalLightShadows.value=B.state.directionalShadow,Oe.spotLights.value=B.state.spot,Oe.spotLightShadows.value=B.state.spotShadow,Oe.rectAreaLights.value=B.state.rectArea,Oe.ltc_1.value=B.state.rectAreaLTC1,Oe.ltc_2.value=B.state.rectAreaLTC2,Oe.pointLights.value=B.state.point,Oe.pointLightShadows.value=B.state.pointShadow,Oe.hemisphereLights.value=B.state.hemi,Oe.directionalShadowMap.value=B.state.directionalShadowMap,Oe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Oe.spotShadowMap.value=B.state.spotShadowMap,Oe.spotLightMatrix.value=B.state.spotLightMatrix,Oe.spotLightMap.value=B.state.spotLightMap,Oe.pointShadowMap.value=B.state.pointShadowMap,Oe.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=je,H.uniformsList=null,je}function Ke(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Gs.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function ct(M,D){let k=be.get(M);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function st(M,D,k,H,B){D.isScene!==!0&&(D=fe),we.resetTextureUnits();let ue=D.fog,Ae=H.isMeshStandardMaterial?D.environment:null,Ge=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Li,Te=(H.isMeshStandardMaterial?He:tt).get(H.envMap||Ae),nt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,je=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!k.morphAttributes.position,it=!!k.morphAttributes.normal,ut=!!k.morphAttributes.color,xt=ni;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(xt=b.toneMapping);let mt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=mt!==void 0?mt.length:0,Qe=be.get(H),at=m.state.lights;if(ze===!0&&(W===!0||M!==w)){let Wt=M===w&&H.id===A;Se.setState(H,M,Wt)}let ft=!1;H.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==at.state.version||Qe.outputColorSpace!==Ge||B.isBatchedMesh&&Qe.batching===!1||!B.isBatchedMesh&&Qe.batching===!0||B.isBatchedMesh&&Qe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Qe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Qe.instancing===!1||!B.isInstancedMesh&&Qe.instancing===!0||B.isSkinnedMesh&&Qe.skinning===!1||!B.isSkinnedMesh&&Qe.skinning===!0||B.isInstancedMesh&&Qe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Qe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Qe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Qe.instancingMorph===!1&&B.morphTexture!==null||Qe.envMap!==Te||H.fog===!0&&Qe.fog!==ue||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Se.numPlanes||Qe.numIntersection!==Se.numIntersection)||Qe.vertexAlphas!==nt||Qe.vertexTangents!==je||Qe.morphTargets!==Oe||Qe.morphNormals!==it||Qe.morphColors!==ut||Qe.toneMapping!==xt||Qe.morphTargetsCount!==lt)&&(ft=!0):(ft=!0,Qe.__version=H.version);let Lt=Qe.currentProgram;ft===!0&&(Lt=Ze(H,D,B));let $t=!1,Rt=!1,Tn=!1,Ct=Lt.getUniforms(),kt=Qe.uniforms;if(Q.useProgram(Lt.program)&&($t=!0,Rt=!0,Tn=!0),H.id!==A&&(A=H.id,Rt=!0),$t||w!==M){Q.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ct.setValue(F,"projectionMatrix",M.projectionMatrix),Ct.setValue(F,"viewMatrix",M.matrixWorldInverse);let on=Ct.map.cameraPosition;on!==void 0&&on.setValue(F,me.setFromMatrixPosition(M.matrixWorld)),J.logarithmicDepthBuffer&&Ct.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ct.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,Rt=!0,Tn=!0)}if(B.isSkinnedMesh){Ct.setOptional(F,B,"bindMatrix"),Ct.setOptional(F,B,"bindMatrixInverse");let Wt=B.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ct.setValue(F,"boneTexture",Wt.boneTexture,we))}B.isBatchedMesh&&(Ct.setOptional(F,B,"batchingTexture"),Ct.setValue(F,"batchingTexture",B._matricesTexture,we),Ct.setOptional(F,B,"batchingIdTexture"),Ct.setValue(F,"batchingIdTexture",B._indirectTexture,we),Ct.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&Ct.setValue(F,"batchingColorTexture",B._colorsTexture,we));let sn=k.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ve.update(B,k,Lt),(Rt||Qe.receiveShadow!==B.receiveShadow)&&(Qe.receiveShadow=B.receiveShadow,Ct.setValue(F,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(kt.envMap.value=Te,kt.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(kt.envMapIntensity.value=D.environmentIntensity),Rt&&(Ct.setValue(F,"toneMappingExposure",b.toneMappingExposure),Qe.needsLights&&At(kt,Tn),ue&&H.fog===!0&&de.refreshFogUniforms(kt,ue),de.refreshMaterialUniforms(kt,H,V,Y,m.state.transmissionRenderTarget[M.id]),Gs.upload(F,Ke(Qe),kt,we)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gs.upload(F,Ke(Qe),kt,we),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ct.setValue(F,"center",B.center),Ct.setValue(F,"modelViewMatrix",B.modelViewMatrix),Ct.setValue(F,"normalMatrix",B.normalMatrix),Ct.setValue(F,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Wt=H.uniformsGroups;for(let on=0,$a=Wt.length;on<$a;on++){let Si=Wt[on];rt.update(Si,Lt),rt.bind(Si,Lt)}}return Lt}function At(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Ft(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,D,k){let H=be.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),be.get(M.texture).__webglTexture=D,be.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let k=be.get(M);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0};let Jt=F.createFramebuffer();this.setRenderTarget=function(M,D=0,k=0){z=M,R=D,U=k;let H=!0,B=null,ue=!1,Ae=!1;if(M){let Te=be.get(M);if(Te.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)we.setupRenderTarget(M);else if(Te.__hasExternalTextures)we.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(Te.__boundDepthTexture!==Oe){if(Oe!==null&&be.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(M)}}let nt=M.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ae=!0);let je=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(je[D])?B=je[D][k]:B=je[D],ue=!0):M.samples>0&&we.useMultisampledRTT(M)===!1?B=be.get(M).__webglMultisampledFramebuffer:Array.isArray(je)?B=je[k]:B=je,N.copy(M.viewport),Z.copy(M.scissor),K=M.scissorTest}else N.copy(q).multiplyScalar(V).floor(),Z.copy(ye).multiplyScalar(V).floor(),K=Ve;if(k!==0&&(B=Jt),Q.bindFramebuffer(F.FRAMEBUFFER,B)&&H&&Q.drawBuffers(M,B),Q.viewport(N),Q.scissor(Z),Q.setScissorTest(K),ue){let Te=be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,k)}else if(Ae){let Te=D;for(let nt=0;nt<M.textures.length;nt++){let je=be.get(M.textures[nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+nt,je.__webglTexture,k,Te)}}else if(M!==null&&k!==0){let Te=be.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,k)}A=-1},this.readRenderTargetPixels=function(M,D,k,H,B,ue,Ae,Ge=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae]),Te){Q.bindFramebuffer(F.FRAMEBUFFER,Te);try{let nt=M.textures[Ge],je=nt.format,Oe=nt.type;if(!J.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&k>=0&&k<=M.height-B&&(M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(D,k,H,B,Je.convert(je),Je.convert(Oe),ue))}finally{let nt=z!==null?be.get(z).__webglFramebuffer:null;Q.bindFramebuffer(F.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(M,D,k,H,B,ue,Ae,Ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae]),Te)if(D>=0&&D<=M.width-H&&k>=0&&k<=M.height-B){Q.bindFramebuffer(F.FRAMEBUFFER,Te);let nt=M.textures[Ge],je=nt.format,Oe=nt.type;if(!J.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(D,k,H,B,Je.convert(je),Je.convert(Oe),0);let ut=z!==null?be.get(z).__webglFramebuffer:null;Q.bindFramebuffer(F.FRAMEBUFFER,ut);let xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bh(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.deleteBuffer(it),F.deleteSync(xt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,k=0){let H=Math.pow(2,-k),B=Math.floor(M.image.width*H),ue=Math.floor(M.image.height*H),Ae=D!==null?D.x:0,Ge=D!==null?D.y:0;we.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,Ae,Ge,B,ue),Q.unbindTexture()};let bn=F.createFramebuffer(),wn=F.createFramebuffer();this.copyTextureToTexture=function(M,D,k=null,H=null,B=0,ue=null){ue===null&&(B!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Ae,Ge,Te,nt,je,Oe,it,ut,xt,mt=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(k!==null)Ae=k.max.x-k.min.x,Ge=k.max.y-k.min.y,Te=k.isBox3?k.max.z-k.min.z:1,nt=k.min.x,je=k.min.y,Oe=k.isBox3?k.min.z:0;else{let sn=Math.pow(2,-B);Ae=Math.floor(mt.width*sn),Ge=Math.floor(mt.height*sn),M.isDataArrayTexture?Te=mt.depth:M.isData3DTexture?Te=Math.floor(mt.depth*sn):Te=1,nt=0,je=0,Oe=0}H!==null?(it=H.x,ut=H.y,xt=H.z):(it=0,ut=0,xt=0);let lt=Je.convert(D.format),Qe=Je.convert(D.type),at;D.isData3DTexture?(we.setTexture3D(D,0),at=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(we.setTexture2DArray(D,0),at=F.TEXTURE_2D_ARRAY):(we.setTexture2D(D,0),at=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let ft=F.getParameter(F.UNPACK_ROW_LENGTH),Lt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$t=F.getParameter(F.UNPACK_SKIP_PIXELS),Rt=F.getParameter(F.UNPACK_SKIP_ROWS),Tn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,nt),F.pixelStorei(F.UNPACK_SKIP_ROWS,je),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let Ct=M.isDataArrayTexture||M.isData3DTexture,kt=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let sn=be.get(M),Wt=be.get(D),on=be.get(sn.__renderTarget),$a=be.get(Wt.__renderTarget);Q.bindFramebuffer(F.READ_FRAMEBUFFER,on.__webglFramebuffer),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,$a.__webglFramebuffer);for(let Si=0;Si<Te;Si++)Ct&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.get(M).__webglTexture,B,Oe+Si),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.get(D).__webglTexture,ue,xt+Si)),F.blitFramebuffer(nt,je,Ae,Ge,it,ut,Ae,Ge,F.DEPTH_BUFFER_BIT,F.NEAREST);Q.bindFramebuffer(F.READ_FRAMEBUFFER,null),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||be.has(M)){let sn=be.get(M),Wt=be.get(D);Q.bindFramebuffer(F.READ_FRAMEBUFFER,bn),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,wn);for(let on=0;on<Te;on++)Ct?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,B,Oe+on):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,B),kt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.__webglTexture,ue,xt+on):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wt.__webglTexture,ue),B!==0?F.blitFramebuffer(nt,je,Ae,Ge,it,ut,Ae,Ge,F.COLOR_BUFFER_BIT,F.NEAREST):kt?F.copyTexSubImage3D(at,ue,it,ut,xt+on,nt,je,Ae,Ge):F.copyTexSubImage2D(at,ue,it,ut,nt,je,Ae,Ge);Q.bindFramebuffer(F.READ_FRAMEBUFFER,null),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kt?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(at,ue,it,ut,xt,Ae,Ge,Te,lt,Qe,mt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(at,ue,it,ut,xt,Ae,Ge,Te,lt,mt.data):F.texSubImage3D(at,ue,it,ut,xt,Ae,Ge,Te,lt,Qe,mt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,it,ut,Ae,Ge,lt,Qe,mt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,it,ut,mt.width,mt.height,lt,mt.data):F.texSubImage2D(F.TEXTURE_2D,ue,it,ut,Ae,Ge,lt,Qe,mt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),F.pixelStorei(F.UNPACK_SKIP_ROWS,Rt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tn),ue===0&&D.generateMipmaps&&F.generateMipmap(at),Q.unbindTexture()},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&we.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?we.setTextureCube(M,0):M.isData3DTexture?we.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?we.setTexture2DArray(M,0):we.setTexture2D(M,0),Q.unbindTexture()},this.resetState=function(){R=0,U=0,z=null,Q.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Zt=Math.PI,Lg=Zt*2,{sin:St,cos:tn,min:ri,max:gc,abs:qa,pow:Mu}=Math,oi=i=>ri(1,gc(0,i)),Gr=i=>(i=oi(i),i*i*(3-2*i)),nn=(i,e,t)=>i+(e-i)*t,Wr=i=>1-Math.pow(1-oi(i),3),Dg=`
 varying vec3 vNorm,vPos,vLocal,vTangent;
 varying vec2 vUV;
 uniform float time;
 void main(){
   vUV=uv; vLocal=position;vec3 p=position;
   vNorm=normalMatrix*normal;vTangent=normalMatrix*vec3(-position.y,position.x,0.);
   vec4 vp=modelViewMatrix*vec4(p,1.);
   vPos=vp.xyz;
   gl_Position=projectionMatrix*vp;
 }
`,Xr=`
 varying vec2 vUV;varying vec3 vNorm,vPos,vLocal;
 uniform sampler2D ink;
 uniform float time, power, alpha, mode, edge, glint;
 float hash(vec2 p){
   vec3 p3=fract(vec3(p.xyx)*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float band(float a,float b,float w){return 1.-smoothstep(0.,w,abs(a-b));}
 vec3 spectrum(float k){return .565+.435*cos(vec3(0.,-2.094,2.094)+k*6.283);}
 vec3 metal(vec3 r){
   float y=.5+.5*r.y+.11*sin(5.*r.x+2.7*r.z)+.043*sin(6.*r.z+3.*r.x);
   vec3 env=mix(vec3(.026,.05,.12),vec3(.48,.65,.92),clamp(y,0.,1.));
   env+=band(y,.77,.13)*.64+band(y,.2,.17)*.72;
   env*=1.-.94*band(y,.479,.106);
   env+=band(y,.535,.026)*1.5+band(y,.28,.018)*.61;
   env+=vec3(.49,.76,1.)*pow(max(0.,dot(r,normalize(vec3(-.84,.22,.62)))),9.)*1.6;
   env+=vec3(.72,.83,1.)*pow(max(0.,dot(r,normalize(vec3(.81,-.32,.56)))),20.)*2.;
   return env;
 }
`,Ug=Xr+`
varying vec3 vTangent;
void main(){
 vec3 n=normalize(vNorm), r=reflect(normalize(vPos),n);
 float radius=length(vLocal.xy);
 vec2 tangent=normalize(vec2(-vLocal.y,vLocal.x));
 vec3 normalView=normalize(vTangent);
 float delta=dot(normalView,normalize(vec3(.44,.67,.35)-normalize(vPos)));
 float bright=pow(abs(cos(3.14*delta)),3.);
 float grating=sin(radius*993.)*.031+.96;
 float stripe=sin(delta*3.5+radius*.42+r.x*2.)*.22+.5;
 vec3 ir=spectrum(delta*1.14+r.y*.7+radius*.24);
 vec3 steel=metal(r)*.59+.25;
 vec3 color=steel*mix(vec3(.85,.94,1.),ir*1.36,.74*bright+.21)*grating;
 if(mode<8.) {
  vec3 printInk=texture2D(ink,vUV).rgb;
  color=printInk*(.97+.19*steel)+ir*(.09+.32*bright)*stripe + band(radius,.925,.022)*.09;
 }
 color+=pow(bright,9.)*vec3(.39,.54,.67)*.52+band(radius,.952,.004)*.54;
 gl_FragColor=vec4(color,1.);
}`,Ng=Xr+`
void main(){
 vec3 n=normalize(vNorm);vec3 v=normalize(-vPos);
 vec3 r=reflect(-v,n);
 vec2 p=vUV; vec3 col=texture2D(ink,p).rgb;
 float luma=dot(col,vec3(.24,.57,.19));
 float depth=min(min(p.x,1.-p.x),min(p.y,1.-p.y)*1.46);
 vec2 q=vec2(p.x*1.2,p.y*1.62);float a=dot(q,vec2(.72,.45))+r.x*.62+r.y*.36;
 float sweep=band(a,glint,.33);
 float fres=pow(max(0.,1.-abs(dot(v,n))),2.);
 float line=sin((p.x+p.y*.92)*390.)*.5+.5;
 float rad=length((p-.5)*vec2(.68,1.));
 float grain=hash(floor(q*633.));
 float shift=1.05*a+.33*sin(p.y*6.4+p.x*4.+r.y*2.)+.07*sin(p.x*27.-p.y*9.);
 vec3 rainbow=spectrum(shift+.33);if(mode==1.) rainbow=mix(rainbow,vec3(.39,.68,1.),.43);
 float facet=floor((p.x+p.y)*35.)*.08+floor((p.x-p.y)*41.)*.07;
 float tiles=.66+.34*sin(facet*6.28+r.y*9.+r.x*7.);
 float grain2=hash(floor(p*vec2(65.,94.)));
 vec2 star=abs(fract(p*vec2(11.,16.))-.5);
 float stars=max(0.,.86-length(star)*6.-2.1*pow(star.x*star.y,.3));
 vec3 shine=metal(r);float bright=band(r.x*.5+r.y*.58+p.x*.47+p.y*.7,.68,.36);
 vec3 finalColor;
 if(mode<1.5){ // two sides of the holographic card
   float mask=mode<.5?1.-.86*(1.-smoothstep(.2,.48,length((p-vec2(.54,.727))*vec2(1.,1.16)))):1.;
   float trim=1.-smoothstep(.023,.055,depth);
   float power2=(.177+.32*bright+.61*sweep+.51*fres)*(.133+.32*luma+trim*.54+smoothstep(.155,.47,rad)*.48);
   float shineMask=pow(.5+.5*cos(30.*a+facet*1.8+r.x*5.),7.);
   vec3 refl=rainbow*(.51+.33*line+.31*tiles+grain*.27)+.14*spectrum(shift+facet);
   vec3 diffraction=refl*power2+stars*(.13+.82*bright)*mix(vec3(1.),rainbow,.35);
   diffraction+=.49*(rainbow+.25)*smoothstep(.942,1.,grain2)*shineMask*band(length(fract(p*vec2(65.,94.))-.5),0.,.56);
   diffraction+=.21*sweep+.06*bright+.16*shine*trim;
   col*=vec3(.92,.983,1.04)*(1.-.16*bright*mask);
   finalColor=col+diffraction*mask*power*(1.-.49*luma)+vec3(.69,.85,1.)*fres*.21;
   finalColor+=.046*(grain-.5);
 }else{// metallized wrapper
   float banded=smoothstep(.419,.435,abs(p.y-.5));
   float rim=smoothstep(.39,.495,abs(p.x-.5));
   float highlights=pow(max(0.,dot(r,normalize(vec3(.29,.62,.92)))),22.)+.75*pow(max(0.,dot(r,normalize(vec3(-.5,-.4,.74)))),13.);
   float silver=smoothstep(.24,.92,luma)*(1.-.8*smoothstep(.1,.45,col.b-col.r));
   float enamel=max(max(banded,rim)*.71,silver);
   float crinkle=smoothstep(.12,.79,length(r.xy));
   finalColor=col*(.91+.25*shine)+.17*highlights*(.19+crinkle)+.038*shine;
   finalColor=mix(finalColor,shine*(.68+.46*luma),enamel*mix(.24,.63,max(banded,rim)));
   finalColor+=vec3(.59,.83,1.)*(sweep*.106+pow(sweep,4.)*.066+highlights*crinkle*.29);
   finalColor*=1.-.17*banded;finalColor+=rainbow*(.061+.15*sweep)*(.09+silver+rim*.43)+.038*(grain-.5);
   float tearLight=band(p.y,.895,.009);
   finalColor+=vec3(.55,.88,1.)*tearLight*edge;
 }
 gl_FragColor=vec4(finalColor*alpha,1.);
}`,Fg=Xr+`
void main(){
 vec3 n=normalize(vNorm);vec3 v=normalize(-vPos);
 vec3 r=reflect(-v,n);vec2 p=vUV;float d=abs(dot(v,n));
 vec3 base=texture2D(ink,p).rgb;
 float scales=hash(floor(p*810.))-.43;
 float sheen=.5+.5*sin(p.x*10.+r.x*3.4+r.y*2.7+p.y*5.2);
 float wave=pow(.5+.5*cos(p.x*7.+p.y*4.+r.y*5.-r.x*2.-time*.42),5.);
 float f=pow(1.-d,2.);float isBlue=smoothstep(.1,.74,base.b);
 vec3 col=base*vec3(.85,1.,1.14)*(.82+.24*sheen+.16*scales);
 col+=isBlue*(vec3(.16,.29,.35)*wave+vec3(.0,.08,.102)*sheen+f*vec3(.35,.03,.07));
 col+=vec3(.71,.96,1.)*pow(max(0.,dot(r,normalize(vec3(-.29,.3,.86)))),12.)*.31*isBlue;
 col+=metal(r)*.079+.12*f;
 if(!gl_FrontFacing)col=col.bgr*vec3(.22,.38,.49)+.11*base;
 gl_FragColor=vec4(col*alpha,1.);
}`,Og=Xr+`
 void main(){
 vec3 v=normalize(-vPos),n=normalize(vNorm);
 vec3 r=reflect(-v,n);float fres=pow(1.-abs(dot(v,n)),3.);
 vec3 c=metal(r);
 if(mode==4.)c=c*vec3(.092,.127,.225)+pow(max(0.,dot(r,normalize(vec3(-.25,.4,1.)))),12.)*.55+.08*fres;
 else if(mode==5.)c=c*vec3(.44,.67,.91)+.28*spectrum(r.x*.98+r.y*.41);
 else c+=fres*.17;
 gl_FragColor=vec4(c*alpha,1.);
}`,Bg=Xr+`
void main(){
 vec3 n=normalize(vNorm),r=reflect(normalize(vPos),n);
 vec3 h=metal(r);
 float fres=pow(max(0.,1.-abs(dot(n,normalize(vPos)))),2.);
 float stripe=band(r.y+.35*r.x,.28,.18);
 vec3 tint=mode==10.?vec3(.28,.568,.844):mode==11.?vec3(.998,.49,.79):mode==12.?vec3(.048,.089,.177):vec3(.011,.026,.067);
 vec3 c=tint*(.57+.33*n.z+.13*h)+h*(mode<12.?.168:.076)+(.125+.21*fres)*stripe+.36*fres;
 if(mode==14.) c=vec3(.42,.93,1.)+.1*cos(time*3.);
 if(mode>=15.){
  vec4 inkColor=texture2D(ink,vUV);
  if(inkColor.a<.45)discard;
  c=inkColor.rgb;
  if(mode==15.) c=c*(1.+.081*band(vUV.y,fract(time*.19),.16))+h*.056+.12*stripe;
 }
 gl_FragColor=vec4(c,1.);
}`;function Ya(i){let[e,t,n,s]=i,r=Uint8Array.from(atob(s),a=>a.charCodeAt(0)),o=new Pt;return o.setAttribute("position",new Ot(Float32Array.from(new Int16Array(r.buffer,0,n*3),a=>a/14e3),3)),o.setAttribute("normal",new Ot(new Int16Array(r.buffer,6*n,n*3),3,!0)),o.setAttribute("uv",new Ot(new Uint16Array(r.buffer,12*n,n*2),2,!0)),o.setIndex(new Ot(new Uint16Array(r.buffer,16*n),1)),{geo:o,kind:t,id:e}}function Su(i,e,t){let n=new vt(i,e);return t.add(n),n}function si(i){let e=new Nt;return i.add(e),e}var kg=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Xs(i){return i.getBoundingClientRect()}async function bu(i){let e=document.getElementById("stage"),t=document.getElementById("object"),n=document.getElementById("sky"),s=new qt,r=new Dt(42,1,.1,65);r.position.z=10;let o=new Mn({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0});o.setClearColor(0,0),o.sortObjects=!0;let a={},c={};for(let M of window.ARCHIVE_SHAPES){let D=Ya(M);c[D.id]=D}window.ARCHIVE_SHAPES=null;let l=new zi;await Promise.all(["pack","card","card2","card3","back","upper","lower","thumb2","thumb3"].map(async M=>{let D=await l.loadAsync(window.ART[M]);D.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),a[M]=D}));let u={value:0},f={value:-1},p={value:0};function d(M,D,k=1,H=1){return new pn({side:M===3||M>=4?vn:Pn,vertexShader:Dg,fragmentShader:M<3?Ng:M===3?Fg:Og,uniforms:{time:u,mode:{value:M},ink:{value:a[D]||a.back},alpha:{value:k},power:{value:H},glint:f,edge:p}})}let v=d(4),S=d(6),g=d(5),m=[d(3,"upper"),d(3,"lower")];function C(M,D,k){let H=Su(c[M].geo,D,k);return H.name=M,H}function E(M){let D=si(M),k=[];for(let H of["foreL","foreR","hindL","hindR"]){let B=H.endsWith("L")?-1:1,ue=H[0]==="h",Ae=C(H,m[ue?1:0],D);Ae.position.set(.022*B,ue?-.001:.022,ue?-.004:.009),Ae.rotation.z=(ue?.09:-.066)*B,C(H+"Ribs",v,Ae),k.push({w:Ae,side:B,back:ue})}return C("chitin",v,D),C("filaments",S,D),D.beat=(H,B,ue=1)=>{for(let{w:Ae,side:Ge,back:Te}of k)Ae.rotation.y=-Ge*((.195+.13*St(H*1.84-(Te?.3:0)))*ue+(Te?.86:1)*B),Ae.rotation.x=(Te?.045:-.014)+.08*B,Ae.rotation.z=Ge*((Te?.07:-.068)+.037*B)},D}function b(M,D,k=1,H=!1){let B=si(M),ue=d(H?1:0,H?"back":D===1?"card":"card"+D,k,H?.78:1),Ae=d(H?0:1,H?"thumb"+D:"back",k,H?.63:1.04);C("front",ue,B),C("back",Ae,B);let Ge=C("rim",H?d(5,null,k):g,B);if(!H&&D===2){let Te=E(B);Te.scale.setScalar(.91),Te.position.set(0,.13,.107),B.butterfly=Te}if(!H&&D===3){let Te=C("orbit",S,B);Te.scale.setScalar(.79),Te.position.set(0,.155,.316),B.orbit=Te}return B.light=Te=>{ue.uniforms.alpha.value=Ae.uniforms.alpha.value=Ge.material.uniforms.alpha.value=Te},B}let L=si(s),R=si(L),U=si(L),z=d(2,"pack");C("bagA",z,R),C("bagB",z,R);let A=["sealA","sealB"].map(M=>{let D=C(M,z,U);return D.heroes=D.geometry.attributes.position.array.slice(),D.frustumCulled=!1,D}),w=E(s),N=[1,2,3,4].map(M=>b(s,M));for(let M of window.CD_SHAPES){let D=Ya(M);c[D.id]=D}window.CD_SHAPES=null;let Z=si(s),K=E(Z),$=C("orbit",S,Z),ne=si(Z),oe=d(7),Y=d(8);oe.fragmentShader=Y.fragmentShader=Ug;for(let[M,D]of Object.entries({press:oe,pits:Y,outside:S,polycarbonate:g}))C(M,D,ne);for(let M=0;M<6;M++)C("rim"+M,S,ne);let V=!1,ie=0,_e=!1,q=si(Z),ye=si(q),Ve=new O(1.59,-.49,0);ye.position.copy(Ve);function et(){if(!window.POCKET)return;let M={silver:S};for(let[D,k]of Object.entries({ice:10,rose:11,rubber:12,night:13,light:14,lcd:15,serial:16,keyA:16,keyB:16,brandline:16})){let H=M[D]=d(k);if(H.fragmentShader=Bg,k>=15){let B=l.load(window.ART[D]);B.anisotropy=a.card.anisotropy,H.uniforms.ink.value=B}}for(let D of window.POCKET){let k=Ya(D),H=/^(Link |Halo|Starlight)/.test(k.id),B=Su(k.geo,M[k.kind],H?ye:q);H&&B.position.sub(Ve),B.name=k.id}window.POCKET=null}let ze=!1,W=Array.from({length:6},(M,D)=>b(s,2+D%2,.53,!0)),j=Array.from({length:5},()=>C("orbit",d(6,null,.85),s)),me,pe,fe,De,ot=0,F=0,ce="pack",he=.12,J=-.16,Q=0,Ie=0,be=0,we=0,tt=0,He=0,I=0,T=0,ee=0,le=0,de=!1,ae=!1,We=!1,Se=-1,Le=!1,Fe=0,ve=0,Be=0,Ye=1,Je=0,ke=0,rt,X=0,Pe=0,Ne=matchMedia("(prefers-reduced-motion: reduce)").matches,qe="",Ee=()=>ce==="home",ge=()=>ce==="tearing";function $e(){let M=innerWidth,D=innerHeight,k=Math.min(devicePixelRatio||1,M>1900?1.22:1.67,Math.sqrt(334e4/(M*D)));me=M,pe=D,r.aspect=M/D,r.updateProjectionMatrix(),fe=20*Math.tan(21*Zt/180)/pe,ot!==k&&o.setPixelRatio(k),ot=k,o.setSize(M,D,!1),De=Xs(t)}$e(),addEventListener("resize",$e),new ResizeObserver(()=>De=Xs(t)).observe(t),addEventListener("scroll",()=>{De=Xs(t)},{passive:!0});function h(M,D,k,H,B){let ue=fe*(1-H/10);M.position.set((D-me*.5)*ue,(pe*.5-k)*ue,H),M.scale.setScalar(B*ue)}let x,_,y=0,P,G,re,te=!1,se=1;function Ce(M,D=1){if(se=D,te=!1,M==="home"&&!re&&(re=l.load(window.ART.student),re.anisotropy=a.card.anisotropy),N[0].children[1].material.uniforms.ink.value=M==="home"?re:a.back,D>3&&y!==D&&(D===38&&!x&&(x=l.load(window.ART.reverse38),x.anisotropy=a.card.anisotropy),D===37&&!_&&(_=l.load(window.ART.reverse37),_.anisotropy=a.card.anisotropy),N[3].children[1].material.uniforms.ink.value=D===38?x:D===37?_:a.back,y=D,P?.dispose(),G?.dispose(),P=l.load(window.ART["thumb"+D]),P.anisotropy=a.card.anisotropy,N[3].children[0].material.uniforms.ink.value=P,G=window.ART["pack"+D]?l.load(window.ART["pack"+D]):null),z.uniforms.ink.value=D>3&&G?G:a.pack,M==="pack"&&Ft(),V=D===32&&M==="model",_e=D===34&&M==="model",_e&&et(),V&&oe.uniforms.ink.value===a.back&&(oe.uniforms.ink.value=l.load(window.ART.disc)),Pe++,ce=M,F=Math.min(D,4)-1,Le=M==="card",de=!1,ae=!1,ve=Be=we=be=tt=He=I=T=0,Q=Ie=0,Se=-1,We=!1,p.value=0,ze=!1,ke=Je,De=Xs(t),R.position.set(0,0,0),U.position.set(0,0,0),L.visible=!1,w.visible=!1,N.forEach(k=>k.visible=!1),M==="off"){for(let k of At)k.hidden=!0;o.clear(),e.hidden=!0;return}e.hidden=!1,$e(),rt||(rt=requestAnimationFrame(wn))}function Re(){ce==="pack"&&(de=!1,ce="tearing",Fe=ve,Be=1,Se=performance.now()/1e3,i.start(),rt||(rt=requestAnimationFrame(wn)))}function xe(){if(_e&&document.body.dataset.view==="arcade"&&tn(tt)*tn(He)>.15)return i.play();Ze()}function Ze(){if(ce==="pack")return Re();["home","card","detail","model"].includes(ce)&&(we=(Math.round(we/Zt)+1)*Zt,be=0,I=0,T=0,i.flip())}function Ke(M,D){for(let k of A){let H=k.geometry.attributes.position,B=H.array,ue=k.heroes;for(let Ae=0;Ae<B.length;Ae+=3){let Ge=ue[Ae],Te=ue[Ae+1],nt=ue[Ae+2],je=gc(0,ri(1.3,(M*2.35-(Ge*D+1))*.88)),Oe=Gr(je);B[Ae]=Ge+.115*D*Oe*St(3.1*je),B[Ae+1]=Te+Oe*(.26+.034*tn(6.6*Ge+7*M))+(Te-1.3)*(tn(1.85*Oe)-1),B[Ae+2]=nt+Oe*.19+St(Oe*1.85)*(Te-1.3)+.036*St(Ge*12)*Oe}H.needsUpdate=!0}}let ct=-1,st={i:-1,active:-1,px:0,py:0},At=[...document.querySelectorAll(".drifter")];for(let[M,D]of At.entries())D.onpointerenter=()=>st.i=M,D.onpointerleave=()=>st.i=-1,D.onpointerdown=k=>{D.setPointerCapture(k.pointerId),st.active=M,st.px=k.clientX,st.py=k.clientY,W[M].drag=!1,W[M].target=null},D.onpointermove=k=>{if(st.active!==M)return;let H=W[M],B=k.clientX-st.px,ue=k.clientY-st.py;qa(B)+qa(ue)>4&&(H.drag=!0),H.extraY=(H.extraY||0)+B*.019,H.extraX=(H.extraX||0)+ue*.015,st.px=k.clientX,st.py=k.clientY},D.onlostpointercapture=()=>{st.active=-1},D.onclick=k=>{let H=W[M];(!H.drag||!k.detail)&&(H.target=(Math.round((H.extraY||0)/Zt)+1)*Zt)};function Ft(){let M=i.pins();for(let[D,k]of W.entries()){let H=M[D];if(k.pin===H)continue;k.pin=H,k.added?.dispose();let B="thumb"+(H||2+D%2);k.added=H&&!a[B]?l.load(window.ART[B]):null,k.children[1].material.uniforms.ink.value=k.added||a[B],k.extraY=H?Zt:0,k.target=k.extraY}}function Jt(M,D,k,H){let B=me/pe,ue=B<.86||k&&me<=850,Ae=ri(pe,me*.85),Ge=ri(1,B/1.53),Te=ue?[[.018,.27,.25,-.29,.44,.49,-2],[.99,.64,.26,.33,-.53,.39,-2.8],[.058,.78,.13,.34,.7,-.31,-5],[.93,.16,.135,-.19,-.74,-.45,-4]]:[[.162,.397,.328,-.16,.52,.33,-2.9],[.858,.57,.356,.16,-.47,-.37,-2.4],[.293,.763,.202,.16,-.74,-.45,-4.6],[.704,.222,.193,-.19,.69,.43,-4.9],[-.03,.82,.345,.33,.47,-.37,-4],[1.032,.176,.33,-.22,-.54,.56,-4]];k&&(Te=ue?[[.22,.252,.24,-.09,.36,.31,-2.9],[.745,.244,.25,.19,-.31,-.23,-3]]:[[.648,.479,.472,-.09,.31,.234,-2.9],[.869,.528,.486,.19,-.34,-.277,-2.25]]);let nt=H?.28:k?.88:nn(1,.54,D);for(let[Oe,it]of W.entries()){let ut=Te[Oe];it.visible=!!ut&&!(k&&ue)&&!_e;let xt=At[Oe];if(xt&&(xt.hidden=!it.visible||k||H),!it.visible)continue;let[mt,lt,Qe,at,ft,Lt,$t]=ut,Rt=M*.49+Oe*1.9,Tn=(st.i===Oe||st.active===Oe)&&!k;it.u=nn(it.u||0,Tn?1:0,.14);let Ct=it.u,kt=(ue?pe*Qe:ri(pe,me*.77)*Qe)*(1+Ct*.21);!k&&!ue&&B<1.28&&(mt+=mt>.5?.055:-.055);let sn=mt*me+tn(Rt)*9+he*($t*6)+(k?De.x+De.width/2-me*.75:0)+(k?0:(mt<.5?-1:1)*D*36),Wt=lt*pe+(k?De.y+De.height/2-pe*.5:0)+St(Rt)*13+J*($t*4.4);h(it,sn,Wt,$t,kt/2.92),it.rotation.set(at+.1*St(Rt*.81)-J*.108+(it.extraX||0),ft+.173*tn(Rt)+he*.12+(it.extraY||0),Lt+.062*St(Rt),"YXZ"),st.active!==Oe&&(it.extraY=nn(it.extraY||0,it.target??Math.round((it.extraY||0)/Zt)*Zt,.115),it.extraX=nn(it.extraX||0,0,.07)),it.light(((Oe<2?.53:Oe<4?.38:.23)+(it.pin?.16:0)+Ct*.41)*nt*(V?.24:1)),xt&&!(k||H)&&(xt.style.cssText="width:"+kt*.65+"px;height:"+kt+"px;transform:translate(-50%,-50%) translate("+sn+"px,"+Wt+"px) rotate("+-Lt+"rad)")}let je=ue?[[.14,.55,.066,.01],[.89,.34,.074,.32],[.29,.106,.039,-.2]]:[[.266,.24,.103,-.24],[.742,.757,.138,.3],[.08,.61,.056,-.34],[.921,.33,.06,.36],[.336,.596,.039,.2]];for(let[Oe,it]of j.entries()){let ut=je[Oe];if(it.visible=!!ut&&!V&&!_e&&(!k||!ue&&Oe<2),!it.visible)continue;let xt=M*.75+Oe*5,[mt,lt,Qe,at]=ut;k&&(mt=Oe===0?.578:.94,lt=Oe===0?.237:.76),h(it,me*mt+9*St(xt)+he*24,pe*lt+(k?De.y+De.height/2-pe*.5:0)+8*tn(xt)+J*19,1-.49*Oe,Ae*Qe*.58),it.rotation.set(.15*St(xt),.36*tn(xt*.6)+.16*he,at+.14*St(xt*.34)),it.material.uniforms.alpha.value=.87*nt}}function bn(M){let D=M*.001,k=ri(.053,gc(.001,D-X));X=D,Je+=k;let H=Ne?0:Je;u.value=H;let B=Se>0?(D-Se)*(Ne?7:1):0,ue=ge(),Ae=ce==="pack"||ue,Ge=ue?Gr((B-.32)/.72):ce==="card"?1:0,Te=Je-ke;Ee()&&(De=Xs(t));let nt=De,je=nt.height,Oe=nt.left+nt.width*.5,it=nt.top+je*.5;if(!je)return;Jt(H,Ge,Ee(),ce==="detail"||ce==="model"),f.value=ue?nn(-1,2.7,oi((B-.8)/1.62)):-.75+H*.44%4.5,L.visible=Ae&&B<1.58;let ut=Gr((B-.32)/1.15),xt=Wr(oi((B-.38)/.43)),mt=St(H*1.48);if(ue?ve=nn(Fe,1,Wr(B/.41)):ve=nn(ve,Be,.235),qa(ve-ct)>5e-4&&(Ke(ve,Ye),ct=ve),L.visible){p.value=ve;let Qe=-.054+he*.082+.054*St(H*.71);if(h(L,Oe-10*ve*Ye,it+mt*6,0,je/3.3),L.rotation.set(.008+.059*tn(H*.81)+J*.121,.068+St(H*.72)*.099+he*.26,Qe-.071*ve*Ye,"YXZ"),!ue){let ft=Tn=>new O(Tn,1.31,.048).multiplyScalar(L.scale.x).applyQuaternion(L.quaternion).add(L.position).project(r),Lt=ft(-1),$t=ft(1),Rt=document.getElementById("tearline");Rt.style.top=pe*(.5-(Lt.y+$t.y)*.25)-nt.top+"px",Rt.style.transform="translateY(-50%) rotate("+Math.atan2((Lt.y-$t.y)*pe,($t.x-Lt.x)*me)+"rad)"}R.position.set(.36*ut*Ye,-5.7*Mu(ut,1.42),.63*ut),R.rotation.set(.61*ut,.79*ut,.33*ut*Ye);let at=oi((B-.31)/.93);U.position.set(Ye*2.96*at,3.55*at-2*at*at,1.1*at),U.rotation.set(-1.06*at,at,1.28*Ye*at)}w.visible=Ae&&B<2.8;let lt=oi((B-.24)/2.55);if(w.visible){let Qe=new O(0,.015,.201).applyQuaternion(L.quaternion).multiplyScalar(L.scale.x).add(L.position),at=Gr(lt*3.59);w.position.copy(Qe),w.position.z+=at*2.86+St(Zt*lt)*.62-1.92*Gr((lt-.72)/.28),w.position.x+=(-Ye*(.77*St(lt*6.22)+4.67*Mu(lt,1.92))+.417*St(lt*14))*fe*je*.34,w.position.y+=fe*je*(.73*lt+.061*St(11*lt)+lt*lt*.38),w.scale.setScalar(L.scale.x*(.934-.57*lt+.126*St(lt*9.4))),w.quaternion.copy(L.quaternion),w.rotateZ(-.35*St(14*lt)+Ye*.59*lt),w.rotateX(-.56*at+.23*St(lt*14)),w.rotateY(.49*at*St(lt*8)),w.beat(H,at*(.48+.65*St(55*lt)),1-.66*at)}if(Z.visible=ce==="model",Z.visible){q.visible=_e,ne.visible=V,V&&(ie=nn(ie,i.playing()&&!Ne&&!de?.74:0,1-Math.exp(-k*3)),ne.rotation.z-=k*ie),K.visible=F===1,$.visible=F===2;let Qe=We&&!de;tt=nn(tt,be+(Qe?Ie*.18:.06*tn(H*.64)),1-Math.exp(-k*12)),He=nn(He,we+(Qe?Q*.25:.16*St(.7*H)),1-Math.exp(-k*12));let at=(V?ri(nt.width,je)*1.13:ri(me*.8,je*1.14))*(.82+.18*Wr(Te/.52))/(F===1?1.91:2.4);_e&&(at=ri(nt.width*.247,je*.409)*(.91+.09*Wr(Te/.42)),ye.rotation.z=-.048+(Ne?0:.098*St(1.9*H))-.16*St(tt+He),ye.rotation.x=.066*St(H*1.4)+.18*St(tt)),h(Z,Oe,it+4*mt,0,at),Z.rotation.set(tt+(V?.14:_e?.1:0),He+(V?-.15:_e?-.24:0),(_e?.198:-.066)+.038*St(.7*H),"YXZ"),K.beat(H,ze||Ne?.11:.29+.29*St(2.9*H)+.06*St(5.8*H),ze?0:1)}for(let[Qe,at]of N.entries()){if(at.visible=!Z.visible&&Qe===F&&(!Ae||ue&&B>.34),!at.visible)continue;let ft=ue?kg(oi((B-.44)/1.38)):1,Lt=ue?Wr(oi((B-.5)/1.59)):1,$t=ue?nn(-1.75,0,ft):0,Rt=We&&!de?1:0;de||(be=nn(be,0,1-Math.exp(-k*5.5)),we=nn(we,Math.round(we/Zt)*Zt,1-Math.exp(-k*5.1))),tt=nn(tt,be+(Rt?Ie*.35:-.045+.063*tn(.93*H)),1-Math.exp(-k*11.7)),He=nn(He,we+(Rt?Q*.49:-.164+.129*St(.94*H)+.087*he),1-Math.exp(-k*11.7));let Tn=ue?-je*.148*xt*(1-ft):0,Ct=ue?nn(.8,.927,ft):ce==="card"?.927:1;if(h(at,Oe,it+Tn+5.8*mt,$t,je/2.92*Ct),at.rotation.set(tt+.38*(1-Lt),He-Lg*(1-Lt),.018+.023*tn(.65*H)+(Ee()?-.107:.031)-.21*(1-ft),"YXZ"),Ee()){let kt=tn(He)*tn(tt)<0;kt!==te&&(te=kt,i.sideOfCard(kt))}at.butterfly&&at.butterfly.beat(H,.16*St(1.43*H)),at.orbit&&(at.orbit.rotation.y=.27*St(H))}ue&&B>.49&&!Le&&(Le=!0,i.burst()),ue&&B>2.8&&(ce="card",i.show(),De=Xs(t)),o.render(s,r)}function wn(M){rt=0,!(ce==="off"||document.hidden)&&(bn(M),rt=requestAnimationFrame(wn))}if(addEventListener("visibilitychange",()=>{!document.hidden&&!rt&&ce!=="off"&&(rt=requestAnimationFrame(wn))}),o.getContext().isContextLost())throw Error("WebGL context unavailable");return e.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(rt);let M=ce;ce="off",de=!1,i.lostGraphics(M,se,tn(He)*tn(tt)<0&&M!=="tearing")},{once:!0}),t.onpointerdown=M=>{ge()||M.button>0||de||(de=!0,t.setPointerCapture(M.pointerId),ae=!1,ee=M.clientX,le=M.clientY,I=we,T=be,Ye=M.clientX>De.x+De.width*.5?-1:1,i.touch())},addEventListener("pointermove",M=>{if(he=(M.clientX/me-.5)*2,J=(M.clientY/pe-.5)*2,Q=(M.clientX-De.x)/De.width*2-1,Ie=(M.clientY-De.top)/De.height*2-1,!de||!t.hasPointerCapture(M.pointerId))return;let D=M.clientX-ee,k=M.clientY-le;Math.hypot(D,k)>6&&(ae=!0),ae&&(ce==="pack"?(qa(D)>10&&(Ye=D<0?-1:1),Be=oi(Math.hypot(D,k*.74)/(De.width*.9)),Be>.82&&Re()):(we=I+D/De.width*Zt*1.26,be=T+k/De.height*Zt*1.18))}),t.onpointerup=M=>{de&&(de=!1,ce==="pack"?Be>.31||!ae?Re():Be=0:ae||xe())},t.onlostpointercapture=()=>{de=!1,Be=0},t.onpointerenter=()=>We=!0,t.onpointerleave=()=>We=!1,t.onclick=M=>{M.detail||xe()},t.onkeydown=M=>{M.key.startsWith("Arrow")&&(M.preventDefault(),ce==="pack"?Re():M.key==="ArrowRight"||M.key==="ArrowLeft"?we+=M.key==="ArrowRight"?Zt:-Zt:be=M.key==="ArrowUp"?-.83:.83)},addEventListener("keydown",M=>{M.key==="Escape"&&(we=be=0)}),{change:Ce,open:Re,flip:Ze,reverse(){we=He=Zt,te=ce==="home"},roomParts(){et(),oe.uniforms.ink.value===a.back&&(oe.uniforms.ink.value=l.load(window.ART.disc));let M=E(new Nt),D=ne.clone(),k=q.clone();return D.visible=k.visible=!0,{readMesh:Ya,clock:u,butterfly:M,disc:D,pocket:k,orbit:new vt(c.orbit.geo,S),card:b}},pause(){return ze=!ze,ze}}}var Ys=class extends qt{constructor(){super();let e=new cn;e.deleteAttribute("uv");let t=new xn({side:Yt}),n=new xn,s=new Hi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new vt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new vr(e,n,6),a=new Bt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new vt(e,qs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new vt(e,qs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new vt(e,qs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new vt(e,qs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new vt(e,qs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new vt(e,qs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qs(i){return new Lr({color:0,emissive:16777215,emissiveIntensity:i})}function _c(i){if(!i)return()=>{};let e=document.createElement("canvas"),t;try{t=new Mn({canvas:e,alpha:!0,antialias:!0})}catch{return()=>{}}t.setSize(416,600,!1),t.setClearColor(0,0);let n=new qt,s=new Dt(33,416/600,.1,30),r=new Nt,o=new Mi(t),a=new Ys,c=o.fromScene(a,.04);n.environment=c.texture,a.dispose(),o.dispose(),s.position.z=8.85;let l=[12023605,16176529,5382671,8392227],u=window.keyMesh[4];if(!u)return t.dispose(),c.dispose(),()=>{};function f([K,$]){let ne=new Pt;return ne.setAttribute("position",new yt(K.map(oe=>oe*1e-4),3)),ne.setIndex($),ne.computeVertexNormals(),ne}window.keyMesh.slice(0,4).forEach((K,$)=>{let ne=new xn({color:l[$],metalness:$===3?.24:.87,roughness:$===3?.22:.29,envMapIntensity:1.75});r.add(new vt(f(K),ne))});let p=()=>i.dataset.cottage||"12",d=new vt(f(u[p()]),r.children[1].material);r.add(d),r.children.forEach(K=>K.position.y=-.16),n.add(r);for(let[K,$,ne,oe,Y]of[[5,2,7,16767900,3],[-4,3,2,16777198,4],[1,-4,-1,9483519,2]]){let V=new ei(oe,Y);V.position.set(K,$,ne),n.add(V)}i.prepend(e),i.classList.add("modeled");let v=0,S=0,g,m,C=!1;function E(){r.rotation.set(S,v,-.29),t.render(n,s)}function b(){d.geometry.dispose(),d.geometry=f(u[p()]),E()}function L(K){K.button!==0||!K.isPrimary||(cancelAnimationFrame(m),C=!1,g=[K.clientX,K.clientY,v,S],i.setPointerCapture(K.pointerId))}function R(K){if(!g||!K.isPrimary)return;let $=K.clientX-g[0],ne=K.clientY-g[1];Math.hypot($,ne)>5&&(C=!0),v=g[2]+$*.028,S=Math.min(.93,Math.max(-.93,g[3]+ne*.014)),E()}function U(){g=null}function z(K){if(K.detail&&C){C=!1,K.stopImmediatePropagation();return}cancelAnimationFrame(m);let $=v,ne=S,oe=performance.now(),Y=Math.PI*2,V=i.dataset.cottage?Y-Math.atan2(Math.sin(v),Math.cos(v)):Math.PI;function ie(){let _e=matchMedia("(prefers-reduced-motion: reduce)").matches?1:Math.min(1,(performance.now()-oe)/620),q=.5-.5*Math.cos(_e*Math.PI);v=$+V*q,S=ne*(1-q),E(),_e<1&&(m=requestAnimationFrame(ie))}ie()}function A(){i.classList.remove("modeled"),e.hidden=!0,cancelAnimationFrame(m)}function w(){e.hidden=!1,i.classList.add("modeled"),E()}let N=new AbortController,Z={signal:N.signal};for(let[K,$]of Object.entries({pointerdown:L,pointermove:R,pointerup:U,pointercancel:U,lostpointercapture:U,cottagechange:b}))i.addEventListener(K,$,Z);return i.addEventListener("click",z,{capture:!0,signal:N.signal}),e.addEventListener("webglcontextlost",A,Z),e.addEventListener("webglcontextrestored",w,Z),E(),()=>{N.abort(),cancelAnimationFrame(m);let K=new Set(r.children.map($=>$.material));r.children.forEach($=>$.geometry.dispose()),K.forEach($=>$.dispose()),c.dispose(),t.dispose(),t.forceContextLoss(),e.remove(),i.classList.remove("modeled")}}function Tu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Pt,l=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(let u in r){let f=wu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let S=0;S<o[u].length;++S)d.push(o[u][S][p]);let v=wu(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function wu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ot(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let p=0,d=u.count;p<d;p++)for(let v=0;v<t;v++){let S=u.getComponent(p,v);a.setComponent(p+f,v,S)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var zg=[[8577279,4554495,11856639,9288447],[16746456,9650687,16762858,11505385],[5767135,226952,11730936,6872001]];function Eu(i){let e=new Mn({antialias:!0,alpha:!0,powerPreference:"low-power"}),t=e.domElement,n=new qt,s=new Qn(-2.51,2.51,1.95,-1.95,.1,40),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=0,a=!0,c=0,l=0,u=0,f,p=[],d,v={},S={},g={},m=[],C={},E=new zi,b=new Ys,L=new Mi(e);n.environment=L.fromScene(b,.02).texture,n.environmentIntensity=.46,b.dispose(),L.dispose(),e.shadowMap.enabled=!0,e.shadowMap.type=Nr,e.shadowMap.autoUpdate=!1;let R=(W,j=!1)=>{if(!C[W]){let me=C[W]=E.load(ART[W],()=>a=!0);j&&(me.colorSpace=Vt),me.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy())}return C[W]};for(let[W,j,me,pe]of[["ice",7188476,.5,.24],["black",2108488,.56,.27],["wall",2438485,.5,.33],["china",11914734,.41,.25],["metal",14083071,.96,.16],["blush",16745659,.4,.21],["pearl",15267327,.23,.21],["deep",659489,.28,.31]])v[W]=new xn({color:j,metalness:me,roughness:pe});v.line=new Dn({color:12316671});for(let W of["crt","tape"])v[W]=new Dn({map:R(W,!0)});for(let W of window.STUDIO_SHAPES){let{id:j,kind:me,geo:pe}=i.readMesh(W),fe=j.split(" \u2022 ")[0];((S[fe]??={})[me]??=[]).push(pe)}window.STUDIO_SHAPES=null;for(let[W,j]of Object.entries(S)){let me=g[W]=new Nt;for(let[pe,fe]of Object.entries(j)){let De=new vt(Tu(fe),v[pe]);De.castShadow=pe!=="line",De.receiveShadow=!0,me.add(De),fe.forEach(ot=>ot.dispose())}}n.add(g.Room);let U=new ei(16775935,1.56);U.position.set(-2.1,4,4),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),Object.assign(U.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:.1,far:16}),U.shadow.normalBias=.006,U.shadow.bias=-2e-4,n.add(U,new Vi(12376319,4609925,.47));let z=[[-1.42,.8,.42],[1.41,.84,.42],[0,-.8,1.5]].map(W=>{let j=new Hi(8900351,1.72,3,1.5);return j.position.set(...W),n.add(j),j}),A=document.createElement("canvas");A.width=A.height=128;let w=A.getContext("2d"),N=w.createRadialGradient(64,64,2,64,64,64);N.addColorStop(0,"#ffffff"),N.addColorStop(.24,"#ffffff70"),N.addColorStop(1,"#ffffff00"),w.fillStyle=N,w.fillRect(0,0,128,128);let Z=new $n({map:new Kn(A),blending:Gi,opacity:.46,depthWrite:!1}),K=new Dn({map:Z.map,transparent:!0,opacity:.95,depthWrite:!1,color:66330});function $(W,j,me,pe,fe){let De=new vt(new jn(pe,fe),K);return De.rotation.x=-Math.PI*.5,De.position.set(W,j,me),n.add(De),De}$(0,-1.211,.74,2.26,.78),$(0,-1.211,.31,2.95,1.24);for(let W=0;W<4;W++)$(W%2?1.566:-1.566,W<2?-.432:-1.152,.065,.855,.68);for(let W=-3;W<=3;W++){let j=new gi(Z);j.scale.setScalar(.29),j.position.set(W*.599,1.18,-.34),n.add(j)}let ne=[];for(let W=0;W<34;W++){let j=new vt(new cn(.021,1,.008),v.line);j.position.set((W-16.5)*.032,-.76,.46),n.add(j),ne.push(j)}let oe=new Uint8Array(128);for(let W=0;W<10;W++){let j=new Nt;if(n.add(j),m.push(j),W<6){j.position.set((W-2.5)*.599,.731,-.354);let me=i.card(j,1,.96);me.scale.setScalar(.259),j.card=me,me.children[0].material.uniforms.power.value=.7,j.rotation.z=[.063,-.043,.03,-.057,.05,-.056][W]}else j.position.set(W%2?1.562:-1.562,W<8?-.426:-1.152,.061)}g.Disc=i.disc,g.Star=i.orbit,g.Butterfly=i.butterfly,g.Pocket=i.pocket;let Y={Disc:[.306,.33],Star:[.303,.33],Butterfly:[.33,.342],Pocket:[.177,.367],Tape:[1,.014],Mimi:[1,.004],Lune:[1,.002]},V=new Bt;V.position.set(0,-.394,.47),n.add(V);function ie(W,j){for(let ot of Object.keys(C))ot.startsWith("thumb")&&!W.includes(+ot.slice(5))&&(C[ot].dispose(),delete C[ot]);let[me,pe,fe,De]=zg[j];v.ice.color.setHex(De),v.line.color.setHex(fe),Z.color.setHex(me),z[0].color.setHex(me),z[1].color.setHex(pe),z[2].color.setHex(pe);for(let ot of m.slice(6))ot.clear();for(let[ot,F]of m.entries()){let ce=W[ot];if(ot<6){let he=F.card.children[0].material.uniforms;he.ink.value=R(ce?"thumb"+ce:"back"),he.alpha.value=ce?1:.53}else if(ce&&g[ce]){let he=g[ce],[J,Q]=Y[ce];he.visible=!0,he.scale.setScalar(J),he.position.set(0,Q,0),he.rotation.set(-.04,ot%2?-.23:.22,ce==="Pocket"?.16:0,"YXZ"),F.add(he)}}a=!0,e.shadowMap.needsUpdate=!0}function _e(){let W=f.clientWidth,j=f.clientHeight;if(!W||!j)return;let me=Math.min(2,Math.max(1.25,devicePixelRatio),Math.sqrt(176e4/(W*j)));e.setSize(Math.round(W*me),Math.round(j*me),!1);let pe=Math.max(2.42,1.908*W/j);s.right=pe,s.left=-pe,s.top=pe*j/W,s.bottom=-s.top,s.updateProjectionMatrix(),ye(),a=!0}let q=new O;function ye(){s.position.set(Math.sin(u)*10,1.94,Math.cos(u)*10),s.lookAt(0,-.04,0),s.updateMatrixWorld();for(let[W,j]of[...m,V].entries())q.copy(j.position),W>=6&&W<10&&(q.y+=.31),q.project(s),p[W].style.left=(q.x+1)*50+"%",p[W].style.top=(1-q.y)*50+"%"}function Ve(W){if(!f||(o=requestAnimationFrame(Ve),document.hidden||W-c<32)||(Math.abs(u-l)>5e-4&&(u=r?l:u+(l-u)*.16,ye(),a=!0),!a&&r))return;a=!1;let j=r?0:W*.001;c=W,i.clock.value=j;for(let me=0;me<6;me++)m[me].rotation.y=.14*Math.sin(j*.85+me*1.6);i.butterfly.beat(j,r?.1:.22+.18*Math.sin(j*3),r?0:.55),i.orbit.rotation.y=.27*Math.sin(j),i.disc.rotation.z=j*(f.fm.playing?-.82:-.08),f.fm.playing&&!r?f.fm.display(oe):oe.fill(0),ne.forEach((me,pe)=>{let fe=.008+.135*oe[pe*2]/255;me.scale.y=fe,me.position.y=-.777+fe/2}),e.render(n,s)}function et(){f&&(cancelAnimationFrame(o),d?.disconnect(),t.remove(),p=[],f=null)}function ze(W,j,me){et(),f=W,f.fm=me,p=j,f.prepend(t),u=l=0,d=new ResizeObserver(_e),d.observe(f),_e(),o=requestAnimationFrame(Ve)}return{show:ze,leave:et,fill:ie,rotate(W){l=W*.28,a=!0}}}var qr=new O;function Sn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qr.copy(e),qr[n]=0,qr.normalize();let l=.5*o/(o+a),u=1-qr.angleTo(i)/c;return Math.sign(qr[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ji=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,v=f.length/6,S=new O,g=.5/o;for(let m=0,C=0;m<f.length;m+=3,C+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=u.x*Math.sign(c.x)+l.x*r,f[m+1]=u.y*Math.sign(c.y)+l.y*r,f[m+2]=u.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/v)){case 0:S.set(1,0,0),d[C+0]=Sn(S,l,"z","y",r,n),d[C+1]=1-Sn(S,l,"y","z",r,t);break;case 1:S.set(-1,0,0),d[C+0]=1-Sn(S,l,"z","y",r,n),d[C+1]=1-Sn(S,l,"y","z",r,t);break;case 2:S.set(0,1,0),d[C+0]=1-Sn(S,l,"x","z",r,e),d[C+1]=Sn(S,l,"z","x",r,n);break;case 3:S.set(0,-1,0),d[C+0]=1-Sn(S,l,"x","z",r,e),d[C+1]=1-Sn(S,l,"z","x",r,n);break;case 4:S.set(0,0,1),d[C+0]=1-Sn(S,l,"x","y",r,e),d[C+1]=1-Sn(S,l,"y","x",r,t);break;case 5:S.set(0,0,-1),d[C+0]=Sn(S,l,"x","y",r,e),d[C+1]=1-Sn(S,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Qi=Math.PI;function Au(i){let e=new Mn({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));let t=new qt,n=new Qn(-4,4,3,-3,.05,60),s=[],r=new Map,o=[];function a(Y,V=0,ie=0,_e=0){let q=new Nt;return q.position.set(V,ie,_e),Y.add(q),q}let c=a(t),l=a(c),u=a(c),f=a(c),p=a(c),d=document.createElement("canvas");d.width=512,d.height=256;let v=d.getContext("2d"),S=v.createLinearGradient(0,0,0,256);["#1b2b3f","#9daab4","#fefbde","#394251","#0d1722","#bb9a75","#222737"].forEach((Y,V)=>S.addColorStop(V/6,Y)),v.fillStyle=S,v.fillRect(0,0,512,256);for(let Y=0;Y<6;Y++)v.fillStyle=Y%2?"#faf8e6":"#111722",v.fillRect(Y*85,30,36,142);let g=new Kn(d);g.mapping=Ns,g.colorSpace=Vt,t.environment=g;function m(Y,V=.29,ie=.84){let _e=new xn({color:Y,roughness:V,metalness:ie});return s.push(_e),_e}let C=m(5464691),E=m(1647409,.48,.55),b=m(13620959,.23),L=m(14388546,.28),R=m(8924198,.4,.5),U=m(16761454,.3,.2);function z(Y,V,ie,_e,q,ye,Ve){let et=Y+V.join(",");r.has(et)||r.set(et,Y==="round"?new ji(...V,2,.028):Y==="cyl"?new Di(...V):new Bi(...V));let ze=new vt(r.get(et),ie);return _e.add(ze),ze.position.set(q,ye,Ve),ze}let A=(Y,V,ie,_e,q,ye,Ve,et)=>z("round",[q,ye,Ve],et,Y,V,ie,_e);function w(Y,V,ie,_e,q,ye,Ve,et="y",ze=32){let W=z("cyl",[q,q,ye,ze],Ve,Y,V,ie,_e);return et==="x"&&(W.rotation.z=Qi/2),et==="z"&&(W.rotation.x=Qi/2),W}function N(Y,V,ie,_e,q,ye,Ve){let et=z("ring",[q,ye,8,48],Ve,Y,V,ie,_e);return et.rotation.y=Qi/2,et}function Z(Y,V,ie,_e,q="z"){w(Y,V,ie,_e,.082,.08,b,q,6)}A(l,0,-1.04,0,5.25,.25,1.62,E),A(l,0,-.896,0,5.42,.09,1.72,L);for(let Y of[-1,1])A(l,Y*2.56,-.39,0,.14,1.04,1.39,C),w(l,Y*2.56,0,0,.39,.2,C,"x"),w(l,Y*2.56,0,0,.25,.24,L,"x"),A(l,Y*2.15,-1.24,0,.57,.17,1.86,C),A(u,0,2.44,Y*.59,5.15,.12,.13,b);A(u,0,2.63,0,5.18,.32,1.34,R),A(u,0,2.83,0,4.96,.14,1.1,E);for(let Y=0;Y<5;Y++)A(u,0,2.93,Y*.19-.38,4.47,.05,.06,b);A(p,0,1.38,-.72,5.09,2.08,.12,C);for(let Y=0;Y<5;Y++){let V=-2.4+Y*1.2;A(p,V,1.65,0,.105,1.49,1.25,C),A(p,V,1.59,.66,.075,1.54,.12,b);for(let ie of[-.68,.68])Z(u,V,2.65,ie);w(f,V,0,0,.165,.54,b,"x")}let K=[];for(let Y=0;Y<4;Y++){let V=1.2*Y-1.8,ie=Y===0||Y===3?1:-1,_e=a(c,V),q=a(c,V);for(let ze of[-1,1]){let W=V+ze*.327;A(f,W,.09*ie,0,.157,.97,.4,C),w(f,W,-.26*ie,0,.353,.16,C,"x"),w(f,W,.465*ie,0,.223,.171,L,"x")}w(f,V,.465*ie,0,.14,.56,b,"x"),w(_e,0,0,0,.474,.53,b);for(let ze=0;ze<3;ze++)w(_e,0,.245-.066*ze,0,.48,.032,ze===2?L:E);w(_e,0,-.048,0,.092,.97,C,"z"),w(_e,0,-.048,0,.06,.98,E,"z"),A(q,0,.74,0,.23,1.48,.21,b);for(let ze of[-1,1])A(q,0,.74,.1*ze,.32,1.38,.05,C);w(q,0,0,0,.248,.42,L,"x"),w(q,0,0,0,.19,.44,C,"x"),w(q,0,1.48,0,.16,.34,L,"x"),w(u,V,2.32,0,.115,.26,b),w(u,V,2.18,0,.068,.12,L);let ye=U.clone();s.push(ye);let Ve=A(u,V,2.64,.681,.83,.116,.045,ye);o.push(Ve);let et=w(c,V,2.28,0,.32,.11,ye);K.push({piston:_e,rod:q,flame:et,m:ye})}w(f,-2.862,0,0,.792,.19,C,"x");for(let Y=0;Y<40;Y++){let V=Y*Qi/20;A(f,-2.862,.807*Math.cos(V),.807*Math.sin(V),.16,.09,.078,b).rotation.x=V}w(f,-2.989,0,0,.61,.112,E,"x"),N(f,-3.06,0,0,.55,.033,L);for(let Y=0;Y<8;Y++)Z(f,-3.08,.385*Math.cos(Y*Qi/4),.385*Math.sin(Y*Qi/4),"x");for(let Y=0;Y<3;Y++)w(f,2.73+.105*Y,0,0,.595,.068,Y===1?L:C,"x");w(f,3.04,0,0,.19,.14,b,"x",6),t.add(new Vi(16774119,6584729,1.4));for(let[Y,V,ie,_e,q]of[[4,7,5,16773081,2.5],[-5,4,-4,12643071,3],[-4,-3,3,16761744,1.25]]){let ye=new ei(_e,q);ye.position.set(Y,V,ie),t.add(ye)}let $=0,ne=0;function oe({phase:Y,ticks:V,yaw:ie,tilt:_e,split:q,zoom:ye}){let Ve=i.clientWidth,et=i.clientHeight;if(!Ve||!et)return;(Ve!==$||et!==ne)&&(e.setSize(Ve,et,!1),$=Ve,ne=et);let ze=Math.max(2.94+q*.91,3.94*et/Ve)/ye;n.top=ze,n.bottom=-ze,n.right=ze*Ve/et,n.left=-n.right,n.updateProjectionMatrix(),n.position.set(13*Math.sin(ie)*Math.cos(_e),.84+q*.43+13*Math.sin(_e),13*Math.cos(ie)*Math.cos(_e)),n.lookAt(0,.84+q*.43,0),f.rotation.x=Y,u.position.y=q*1.23,p.position.z=-q*1.53,l.position.y=-q*.49,K.forEach(({piston:W,rod:j,m:me,flame:pe},fe)=>{let De=Y+(fe===0||fe===3?0:Qi),ot=.465*Math.sin(De),F=.465*Math.cos(De);j.position.set(1.2*fe-1.8,F,ot),j.rotation.x=-Math.asin(ot/1.48),W.position.y=F+Math.sqrt(1.48**2-ot*ot)+q*.43,me.emissive.setHex(V[fe]?16747051:0),me.emissiveIntensity=V[fe]?2.3:0,me.color.setHex(V[fe]?16773042:2496538),pe.visible=V[fe]&&q<.12}),e.render(t,n)}return{paint:oe,dispose(){e.setAnimationLoop(null),g.dispose(),r.forEach(Y=>Y.dispose()),s.forEach(Y=>Y.dispose()),e.dispose()}}}var xc=[["\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","Living room",-5,-1,.8,3.9,-1.34,3.26,-.38],["\u041A\u0443\u0445\u043D\u044F","Kitchen",.8,-1,5,3.9,1.22,3.28,.45],["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0410\u0440\u043C\u0430\u0440\u043E\u0441\u0430","Armaros\u2019s room",-5,-5,0,-1,-1.12,-1.52,-.65],["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u041A\u0438\u0440\u0438\u043E\u043D\u0430","Kirion\u2019s room",0,-5,5,-1,1.08,-1.55,.61],["\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","Entrance hall",-2.2,3.9,2.2,6,0,4.34,-2.43],["\u041F\u043E\u0441\u0442\u0438\u0440\u043E\u0447\u043D\u0430\u044F","Laundry",-5,3.9,-2.2,6,-2.65,4.97,-1.52],["\u0412\u0430\u043D\u043D\u0430\u044F","Bathroom",2.2,3.9,5,6,2.6,4.96,1.98],["\u0413\u0430\u0440\u0430\u0436","Garage",5,-.6,9.3,6,5.65,3.22,.55]],Cu=[[-5,-5,5,-5],[-5,-5,-5,6],[-5,6,9.3,6],[5,-5,5,2.14],[5,3.36,5,6],[5,-.6,9.3,-.6],[9.3,-.6,9.3,6],[0,-5,0,-1],[-5,-1,-1.72,-1],[-.52,-1,.52,-1],[1.72,-1,5,-1],[-5,3.9,-1.08,3.9],[1.08,3.9,5,3.9],...[-2.2,2.2].flatMap(i=>[[i,3.9,i,4.41],[i,5.48,i,6]])],Ru=[[-1.12,-1,1.2,0],[1.12,-1,1.2,0],[0,3.9,2.16,0],[-2.2,4.945,1.07,1],[2.2,4.945,1.07,1],[5,2.75,1.22,1]],Za=(i,e)=>Math.max(0,xc.findIndex(([,,t,n,s,r])=>i>=t&&e>=n&&i<=s&&e<=r)),Ja=[[0,"\u0412\u0442\u043E\u0440\u043E\u0439 \u0433\u0435\u0439\u043C\u043F\u0430\u0434","Player two","\u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0438\u0433\u0440\u0443 \u043D\u0430 \u0434\u0432\u043E\u0438\u0445. \u041A\u0438\u0440\u0438\u043E\u043D\u0443 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0443\u0441\u043B\u044B\u0448\u0430\u0442\u044C \xAB\u0441\u043F\u043E\u0440\u0438\u043C\xBB, \u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0447\u0430\u0441 \u0443 \u043E\u0431\u043E\u0438\u0445 \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442. \u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043E\u0434\u0438\u043D \u0441\u0447\u0438\u0442\u0430\u043B \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043D\u0435\u0432\u044B\u043D\u043E\u0441\u0438\u043C\u044B\u043C \u0437\u0430\u043D\u0443\u0434\u043E\u0439, \u0430 \u0432\u0442\u043E\u0440\u043E\u0439 \u0431\u044B\u043B \u0443\u0432\u0435\u0440\u0435\u043D, \u0447\u0442\u043E \u0435\u0433\u043E \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0432\u043E\u043E\u0431\u0449\u0435 \u043D\u0435 \u0447\u0438\u0442\u0430\u043B \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439. \u041E\u043D\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u0442\u0430 \u043B\u0435\u0442.","Armaros picks a two-player game. All Kirion needs to hear is \u201CI bet you\u201D and there goes the next hour. One used to think the other was an insufferable know-it-all. The other was convinced his partner had never read a manual. They\u2019ve known each other for over a century."],[0,"\u041F\u0443\u043B\u044C\u0442","Remote control","\u041D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435 \u043F\u0430\u0443\u0437\u0430. \u041F\u043E\u0440\u043E\u0439 \u0435\u0451 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0441\u0442\u0430\u0432\u0438\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0443\u0441\u043F\u0435\u043B \u0432\u044B\u0441\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F \u043E \u0440\u0435\u0448\u0435\u043D\u0438\u044F\u0445 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F. \u0410 \u0435\u0441\u043B\u0438 \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0441\u0435\u0440\u0438\u0438 \u043E\u043D \u0432\u0434\u0440\u0443\u0433 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043B \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C, \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0434\u0438\u0432\u0430\u043D. \u0421\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0443\u0436\u0435 \u0441\u043F\u0438\u0442.","The show is on pause. Sometimes it takes a while for Armaros to finish explaining what he thinks of the lead\u2019s decisions. If he suddenly stops commenting halfway through an episode, look over at the sofa. He\u2019s probably asleep."],[0,"\u041F\u043E\u0434\u0443\u0448\u043A\u0430","Cushion","\u0422\u043E\u043B\u044C\u043A\u043E \u0434\u043E\u043C\u0430, \u043A\u043E\u0433\u0434\u0430 \u0437\u0430 \u0434\u0432\u0435\u0440\u044C\u044E \u043D\u0435\u0442 \u0447\u0443\u0436\u0438\u0445, \u043E\u0431\u0430 \u043C\u043E\u0433\u0443\u0442 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043C\u0430\u0441\u043A\u0438\u0440\u043E\u0432\u043A\u0443. \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0447\u0443\u0442\u044C \u0441\u0434\u0432\u0438\u0433\u0430\u0435\u0442 \u043F\u043E\u0434\u0443\u0448\u043A\u0443, \u043C\u0435\u043D\u044F\u0435\u0442 \u0443\u0433\u043E\u043B \u043F\u043B\u0435\u0447\u0430. \u0422\u0430\u043A \u043E\u043D \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0430\u0440\u044B\u0435 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043A\u0440\u044B\u043B\u044C\u0435\u0432 \u0441\u043D\u043E\u0432\u0430 \u0434\u0430\u044E\u0442 \u043E \u0441\u0435\u0431\u0435 \u0437\u043D\u0430\u0442\u044C.","At home, once the last guest has gone, both can let their disguises go. Armaros shifts a cushion and adjusts the angle of his shoulder. It\u2019s how he gets comfortable when the old damage to his wings starts to ache."],[1,"\u041F\u0430\u0440\u0430 \u043A\u0440\u0443\u0436\u0435\u043A","Two mugs","\u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u043E\u0441\u0438\u0434\u0435\u0442\u044C \u043D\u0430 \u043A\u0443\u0445\u043D\u0435 \u0434\u043E \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0439 \u043D\u043E\u0447\u0438. \u0427\u0430\u0439 \u0443\u0441\u043F\u0435\u0432\u0430\u0435\u0442 \u043E\u0441\u0442\u044B\u0442\u044C, \u0447\u0430\u0439\u043D\u0438\u043A \u0441\u043D\u043E\u0432\u0430 \u0437\u0430\u043A\u0438\u043F\u0430\u0435\u0442, \u0430 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440 \u0443\u0436\u0435 \u0432 \u0442\u0440\u0435\u0442\u0438\u0439 \u0440\u0430\u0437 \u0441\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0441 \u0447\u0435\u0433\u043E-\u0442\u043E \u0432\u0430\u0436\u043D\u043E\u0433\u043E \u043D\u0430 \u043F\u043E\u043B\u043D\u0443\u044E \u0435\u0440\u0443\u043D\u0434\u0443. \u0420\u0430\u0434\u0438 \u0442\u0430\u043A\u043E\u0433\u043E \u0432\u0435\u0447\u0435\u0440\u0430 \u0435\u043C\u0443 \u0438 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0442\u043E\u043B.","Armaros can sit here well past midnight. The tea goes cold, the kettle boils again, and for the third time the conversation veers from something important to complete nonsense. These evenings are why he loves a big table."],[1,"\u041A\u0430\u0441\u0442\u0440\u044E\u043B\u044F","Cooking pot","\u0415\u0441\u043B\u0438 \u041A\u0438\u0440\u0438\u043E\u043D \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0437\u0434\u043D\u043E, \u043D\u0430 \u0434\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0435\u0449\u0451 \u043F\u043E\u0440\u0446\u0438\u044F. \u0413\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0443\u043C\u0435\u044E\u0442 \u043E\u0431\u0430. \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043E\u0445\u043E\u0442\u043D\u043E \u043F\u0440\u043E\u0431\u0443\u0435\u0442 \u043D\u043E\u0432\u044B\u0435 \u0431\u043B\u044E\u0434\u0430, \u043D\u043E \u0432\u0438\u0448\u043D\u044E \u0438 \u043F\u0435\u0447\u0451\u043D\u043A\u0443 \u0438\u0437 \u0441\u0432\u043E\u0435\u0433\u043E \u043C\u0435\u043D\u044E \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u043B \u0431\u044B \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430.","If Kirion comes home late, there\u2019ll be a portion left for him. They both cook. Armaros will happily try something new, though he\u2019d gladly strike cherries and liver off the menu for good."],[1,"\u0414\u0432\u0430 \u0440\u0443\u043B\u0435\u0442\u0430","Two sponge rolls","\u0417\u0430 \u043E\u0434\u043D\u0443 \u043D\u043E\u0447\u044C \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043A\u0430\u043A-\u0442\u043E \u0441\u044A\u0435\u043B \u0437\u0430 \u0438\u0433\u0440\u043E\u0439 \u0441\u0440\u0430\u0437\u0443 \u0434\u0432\u0430 \u0431\u0438\u0441\u043A\u0432\u0438\u0442\u043D\u044B\u0445 \u0440\u0443\u043B\u0435\u0442\u0430. \u0417\u0430\u043C\u0435\u0442\u0438\u043B, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u044A\u0435\u043B, \u043A\u043E\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u0451\u0440\u0442\u043A\u0438. \u0422\u0435\u043F\u0435\u0440\u044C \u043F\u043E\u043D\u044F\u0442\u043D\u043E, \u043F\u043E\u0447\u0435\u043C\u0443 \u041A\u0438\u0440\u0438\u043E\u043D \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0437\u0430\u043F\u0430\u0441\u044B \u0441\u043B\u0430\u0434\u043A\u043E\u0433\u043E.","Armaros once got through two whole sponge rolls during a night of gaming. He noticed how much he\u2019d eaten when there was nothing left but wrappers. Which explains why Kirion never counts on emergency dessert reserves."],[2,"\u041D\u0430\u0443\u0448\u043D\u0438\u043A\u0438","Headphones","\u0411\u044B\u0432\u0430\u0435\u0442, \u0432 \u043F\u0435\u0441\u043D\u0435 \u0435\u043C\u0443 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u0432\u0441\u0435\u0433\u043E \u043E\u0434\u0438\u043D \u0433\u0438\u0442\u0430\u0440\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434. \u041E\u043D \u0431\u0443\u0434\u0435\u0442 \u0433\u043E\u043D\u044F\u0442\u044C \u044D\u0442\u043E\u0442 \u043A\u0443\u0441\u043E\u043A \u0441\u043D\u043E\u0432\u0430 \u0438 \u0441\u043D\u043E\u0432\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0442\u0430\u043A \u0436\u0435 \u0446\u0435\u043F\u043B\u044F\u0435\u0442 \u0433\u043E\u043B\u043E\u0441. \u0415\u0441\u043B\u0438 \u0443\u0436 \u0432\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0441\u0430\u043C\u043E\u043C\u0443, \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043E\u0431\u044B\u0447\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442 \u0440\u043E\u043A.","Sometimes it\u2019s a single guitar transition that catches him. He\u2019ll loop that bit over and over. Sometimes it\u2019s a voice. Given the choice, Armaros usually puts on rock."],[2,"\u0411\u0443\u0434\u0438\u043B\u044C\u043D\u0438\u043A","Alarm clock","\u041F\u0435\u0440\u0435\u0434 \u0441\u043C\u0435\u043D\u043E\u0439 \u043E\u043D \u0432\u0441\u0442\u0430\u043D\u0435\u0442 \u0432\u043E\u0432\u0440\u0435\u043C\u044F. \u0410 \u0432 \u0432\u044B\u0445\u043E\u0434\u043D\u043E\u0439 \xAB\u0435\u0449\u0451 \u043F\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442\xBB \u043B\u0435\u0433\u043A\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u0441\u044F \u0434\u043E \u043E\u0431\u0435\u0434\u0430. \u041F\u043E\u0441\u043B\u0435 \u0441\u0442\u043E\u043B\u044C\u043A\u0438\u0445 \u043B\u0435\u0442 \u0441\u043B\u0443\u0436\u0431\u044B \u043E\u0434\u043D\u0430 \u0438\u0437 \u0435\u0433\u043E \u043B\u044E\u0431\u0438\u043C\u044B\u0445 \u0437\u0435\u043C\u043D\u044B\u0445 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439 \u2014 \u0441\u0430\u043C\u043E\u043C\u0443 \u0440\u0435\u0448\u0430\u0442\u044C, \u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0441\u0442\u0430\u0432\u0430\u0442\u044C.","He\u2019ll be up on time for work. On a day off, \u201Cfive more minutes\u201D can easily stretch to noon. After so many years in service, one of his favourite things about Earth is deciding when to get up."],[2,"\u0417\u0430\u043A\u0440\u044B\u0442\u044B\u0439 \u0444\u0443\u0442\u043B\u044F\u0440","Closed care kit","\u0417\u0434\u0435\u0441\u044C \u043E\u043D \u0445\u0440\u0430\u043D\u0438\u0442 \u0432\u0441\u0451 \u0434\u043B\u044F \u0443\u0445\u043E\u0434\u0430 \u0437\u0430 \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438. \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043E\u0431\u044B\u0447\u043D\u043E \u0441\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0430\u043C, \u0437\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0439 \u0434\u0432\u0435\u0440\u044C\u044E. \u0415\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u043C\u043E\u0447\u044C, \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043D\u0435\u0441\u0442\u0438 \u043D\u0443\u0436\u043D\u043E\u0435 \u0438 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0439. \u041A \u043A\u0440\u044B\u043B\u044C\u044F\u043C \u0438 \u043D\u0438\u043C\u0431\u0443 \u0431\u0435\u0437 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043D\u0435 \u043F\u0440\u0438\u043A\u0430\u0441\u0430\u044E\u0442\u0441\u044F.","This is where he keeps his wing supplies. He usually takes care of them himself behind a closed door. To help, bring what he asks for and put it within reach. Never touch his wings or halo without permission."],[2,"\u0422\u0435\u043B\u0435\u0444\u043E\u043D","Phone","\u0420\u044F\u0434\u043E\u043C \u0441\u0442\u043E\u0438\u0442 \u0446\u0435\u043B\u044B\u0439 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440, \u0430 \u0438\u0433\u0440\u0430\u0435\u0442 \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0447\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430. \u0422\u0430\u043A \u043F\u0440\u043E\u0449\u0435 \u0437\u0430\u0431\u0440\u0430\u0442\u044C\u0441\u044F \u0441 \u043D\u043E\u0433\u0430\u043C\u0438 \u043D\u0430 \u0434\u0438\u0432\u0430\u043D, \u0432\u0437\u044F\u0442\u044C \u0447\u0430\u0439 \u0438 \u043F\u0440\u043E\u043F\u0430\u0441\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u0443 \u0447\u0430\u0441\u043E\u0432. \u0418\u043B\u0438 \u0434\u043E \u0442\u0435\u0445 \u043F\u043E\u0440, \u043F\u043E\u043A\u0430 \u043F\u043E\u0434 \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u043D\u0435 \u0437\u0430\u0448\u0443\u0440\u0448\u0438\u0442 \u043F\u0443\u0441\u0442\u0430\u044F \u043E\u0431\u0451\u0440\u0442\u043A\u0430.","There\u2019s a whole computer right here, yet Armaros does most of his gaming on his phone. It\u2019s easier to curl up on the sofa with tea and disappear for a couple of hours. Or until his fingers find an empty wrapper."],[3,"\u041C\u0443\u043B\u044C\u0442\u0438\u043C\u0435\u0442\u0440","Multimeter","\u041D\u0430 \u041D\u0435\u0431\u0435\u0441\u0430\u0445 \u041A\u0438\u0440\u0438\u043E\u043D \u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0441 \u0430\u0432\u0430\u0440\u0438\u0439\u043D\u044B\u043C\u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C\u0438 \u0438 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u043C\u0438 \u0448\u043B\u044E\u0437\u0430\u043C\u0438. \u0412 \u0425\u0430\u043B\u044C\u043D\u0432\u0438\u043A\u0435 \u0443 \u043D\u0435\u0433\u043E \u043F\u043E\u0434 \u0440\u0443\u043A\u0430\u043C\u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u0430\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430. \u041A\u043E\u0433\u0434\u0430 \u0447\u0442\u043E-\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0438\u0434\u0451\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u043A\u043E\u0441\u044F\u043A, \u043F\u0435\u0440\u0432\u044B\u0439 \u0431\u0430\u043B\u0430\u0433\u0443\u0440 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443.","Kirion used to work on emergency systems and protective gateways in Heaven. Here in Halnvik he handles automotive electronics. When something actually goes wrong, the loudest joker in the shop can focus in a heartbeat."],[3,"\u041F\u043B\u0430\u0442\u0430 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435","Circuit board","\u041A\u0438\u0440\u0438\u043E\u043D \u043E\u0431\u043E\u0436\u0430\u0435\u0442 \u043F\u0435\u0440\u0435\u0434\u0435\u043B\u044B\u0432\u0430\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0443. \u0418\u043D\u043E\u0433\u0434\u0430 \u0435\u043C\u0443 \u043F\u0440\u043E\u0441\u0442\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E, \u0447\u0442\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F. \u0412 \u043F\u0435\u0440\u0432\u044B\u0435 \u0433\u043E\u0434\u044B \u0441\u043B\u0443\u0436\u0431\u044B \u0435\u0433\u043E \u0432\u043E\u043B\u044C\u043D\u043E\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0441 \u043F\u043E\u0440\u044F\u0434\u043A\u043E\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u0434\u043E\u0432\u043E\u0434\u0438\u043B\u043E \u0410\u0440\u043C\u0430\u0440\u043E\u0441\u0430 \u0434\u043E \u0431\u0435\u043B\u043E\u0433\u043E \u043A\u0430\u043B\u0435\u043D\u0438\u044F. \u041F\u043E\u0437\u0436\u0435 \u043E\u043D\u0438 \u0441\u0430\u043C\u0438 \u0441\u0442\u0430\u043B\u0438 \u0432\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0430 \u0432 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0438.","Kirion loves modifying equipment. Sometimes he just wants to see what happens. His improvisation used to drive Armaros up the wall in their early years of service. Later, they started requesting each other as partners."],[4,"\u041A\u043B\u044E\u0447\u0438 \u043E\u0442 \u0434\u043E\u043C\u0430","House keys","\u0414\u043E\u043C \u043E\u043D\u0438 \u0441\u043D\u0438\u043C\u0430\u044E\u0442. \u041F\u043B\u0430\u0442\u0443 \u0437\u0430 \u0436\u0438\u043B\u044C\u0451, \u0441\u0447\u0435\u0442\u0430 \u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0434\u0435\u043B\u044F\u0442, \u0430 \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u043C\u0438\u0441\u044F \u0434\u0435\u043D\u044C\u0433\u0430\u043C\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440\u044F\u0436\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C. \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0445\u043E\u0447\u0435\u0442 \u043A\u043E\u0433\u0434\u0430-\u043D\u0438\u0431\u0443\u0434\u044C \u043A\u0443\u043F\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0434\u043E\u043C \u0441 \u0433\u0430\u0440\u0430\u0436\u043E\u043C. \u041F\u043E\u043A\u0430 \u0435\u043C\u0443 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0434\u043E\u0440\u043E\u0433\u043E, \u0447\u0442\u043E \u044D\u0442\u043E\u0442 \u043E\u043D\u0438 \u0432\u044B\u0431\u0440\u0430\u043B\u0438 \u0432\u0434\u0432\u043E\u0451\u043C.","They rent this house. They split rent, bills and groceries, then each spends his own money. Armaros would love to buy a house with a garage one day. For now, what matters is that they chose this one together."],[4,"\u041F\u0440\u043E\u0435\u0437\u0434\u043D\u043E\u0439","Transit pass","\u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043C\u043E\u0436\u0435\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0443\u043B\u0438\u0446\u044B \u0438\u0437-\u0437\u0430 \u043D\u0435\u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043C\u0430\u0448\u0438\u043D\u044B. \u041E\u0431\u044A\u044F\u0441\u043D\u044F\u0442\u044C, \u0447\u0435\u043C \u0445\u043E\u0440\u043E\u0448 \u0435\u0451 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C, \u043E\u043D, \u0441\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0443\u0436\u0435 \u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435. \u0421\u0432\u043E\u0435\u0433\u043E \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u0443 \u043D\u0435\u0433\u043E \u043D\u0435\u0442. \u0414\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043E\u043D \u0438\u0434\u0451\u0442 \u043F\u0435\u0448\u043A\u043E\u043C \u0438\u043B\u0438 \u0435\u0434\u0435\u0442 \u043D\u0430 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0435.","An unusual car can stop Armaros in his tracks. He\u2019ll probably still be explaining the engine by the time he gets to the bus stop. He doesn\u2019t own a vehicle. He walks or takes public transit to work."],[5,"\u0420\u0430\u0431\u043E\u0447\u0430\u044F \u043E\u0434\u0435\u0436\u0434\u0430","Work clothes","\u0421 \u043F\u043E\u0440\u043E\u0433\u0430 \u043E\u0431\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043F\u043E\u0441\u043B\u0435 \u0441\u043C\u0435\u043D\u044B \u0432\u0440\u044F\u0434 \u043B\u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442 \u0432\u0435\u0449\u0438 \u0438\u0437 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0432 \u0441\u0442\u0438\u0440\u043A\u0443 \u0438 \u043E\u0442\u043C\u043E\u0435\u0442\u0441\u044F \u0441\u0430\u043C. \u0417\u0430\u0442\u043E \u043F\u043E\u0442\u043E\u043C \u0443\u0436\u0435 \u043D\u0438\u0447\u0442\u043E \u043D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u043E\u0431\u043D\u0438\u043C\u0430\u0442\u044C\u0441\u044F \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E.","Don\u2019t expect a hug at the door after a shift. First Armaros gets the garage clothes into the wash and scrubs up himself. After that you can have all the hugs you like."],[6,"\u0421\u0442\u043E\u043F\u043A\u0430 \u043F\u043E\u043B\u043E\u0442\u0435\u043D\u0435\u0446","Folded towels","\u0417\u0430 \u0447\u0438\u0441\u0442\u043E\u0442\u0443 \u043E\u043D \u043F\u0440\u0438\u0432\u044B\u043A \u043E\u0442\u0432\u0435\u0447\u0430\u0442\u044C \u0435\u0449\u0451 \u043D\u0430 \u0441\u043B\u0443\u0436\u0431\u0435. \u041D\u043E \u0435\u0441\u0442\u044C \u0438 \u0434\u0440\u0443\u0433\u0430\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430, \u043F\u043E \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u041A\u0438\u0440\u0438\u043E\u043D \u043F\u043E\u0440\u043E\u0439 \u0441\u0442\u0443\u0447\u0438\u0442 \u0432 \u044D\u0442\u0443 \u0434\u0432\u0435\u0440\u044C. \u0412 \u0442\u0451\u043F\u043B\u043E\u0439 \u0432\u0430\u043D\u043D\u0435 \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0437\u0430\u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u043E\u0434\u0438\u0442 \u0434\u0432\u0430 \u0447\u0430\u0441\u0430. \u0410 \u0432\u0430\u043D\u043D\u0430\u044F \u0443 \u043D\u0438\u0445 \u043E\u0434\u043D\u0430.","He learned to be meticulous about hygiene in service. But there\u2019s another reason Kirion occasionally has to knock on this door. Armaros can happily spend two hours soaking in warm water. They only have one bathroom."],[7,"\u042F\u0449\u0438\u043A \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432","Toolbox","\u0423 \u0410\u0440\u043C\u0430\u0440\u043E\u0441\u0430 \u0435\u0441\u0442\u044C \u0441\u043B\u0430\u0431\u043E\u0441\u0442\u044C \u043A \u0445\u043E\u0440\u043E\u0448\u0435\u043C\u0443 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0443. \u0418\u043D\u043E\u0433\u0434\u0430 \u043E\u043D \u043F\u043E\u043A\u0443\u043F\u0430\u0435\u0442 \u043E\u0447\u0435\u0440\u0435\u0434\u043D\u0443\u044E \u0448\u0442\u0443\u043A\u0443 \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u043E\u0442\u043E\u043C\u0443, \u0447\u0442\u043E \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u043B\u0430\u0441\u044C. \u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u044B \u0443\u0436\u0435 \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u044B, \u0430 \u0437\u0430 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0442\u0435\u043F\u0435\u0440\u044C \u043D\u0438\u043A\u043E\u043C\u0443 \u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u043E\u0442\u0447\u0438\u0442\u044B\u0432\u0430\u0442\u044C\u0441\u044F.","Armaros has a weakness for good tools. Sometimes he buys one simply because he likes it. The bills are covered, and these days he owes nobody an explanation for the rest."],[7,"\u0423\u0437\u0435\u043B \u043D\u0430 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0435","Workbench assembly","\u0412 HOLM GARAGE \u0437\u0430 \u0441\u0442\u0435\u043D\u043E\u0439 \u0431\u043E\u043A\u0441\u0430 \u0436\u0434\u0443\u0442 \u043A\u043B\u0438\u0435\u043D\u0442\u044B. \u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u043B\u0435\u0436\u0430\u0442\u044C \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u0432\u0435\u0447\u0435\u0440\u0430. \u0410\u0440\u043C\u0430\u0440\u043E\u0441 \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0442 \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C \u0438\u0437 \u043B\u044E\u0431\u043E\u043F\u044B\u0442\u0441\u0442\u0432\u0430 \u0438 \u0441\u0430\u043C \u0440\u0435\u0448\u0430\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0440\u044B\u0432.","At HOLM GARAGE customers are waiting outside the bay. Here an unfinished project can sit until the next free evening. Armaros takes a mechanism apart out of curiosity and decides for himself when to take a break."]];var pt=Math.PI,Me=pt/2;function Iu(){let i={tv:new O(-3.39,1.37,-.781),game:new O(-3.44,.555,-.453),tea:new O(3.21,.945,1.42),pantry:new O(3.774,.466,-.24),lind:new O(-3.95,1.24,-1.741),dahl:new O(3.95,1.24,-1.741),wash:new O(-3.94,.49,4.994),linen:new O(-4.207,1.922,4.994),bath:new O(4.58,.81,4.3),gear:new O(8.215,.953,.2)},e=[],t={},n=[],s=new qt,r=[],o=[],a={},c=new Map,l=new Map,u=[new Map],f=412,p=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;function d(h,x,_,y,P=!1){let G=document.createElement("canvas");G.width=x,G.height=_,y(G.getContext("2d"),x,_);let re=new Kn(G);re.colorSpace=Vt,P&&(re.wrapS=re.wrapT=Pi,re.anisotropy=4),a[h]=re}d("wood",512,512,h=>{h.fillStyle="#563a2c",h.fillRect(0,0,512,512);for(let x=0;x<12;x++){let _=42.666666666666664,y=_*x;h.fillStyle="hsl("+(26+p()*5)+" 32% "+(42+p()*14)+"%)",h.fillRect(0,y,512,_-1);for(let P=0;P<68;P++)h.fillStyle=P%3?"#46231a13":"#ffdfb124",h.fillRect(p()*512,y+p()*_,p()*256,.5+p());h.fillStyle="#543c31",h.fillRect(p()*512,y,1,_)}},!0),d("wall",256,256,h=>{h.fillStyle="#ededed",h.fillRect(0,0,256,256);for(let x=0;x<21e3;x++)h.fillStyle="#29190311",h.fillRect(p()*256,p()*256,1,1)},!0),d("tile",256,256,h=>{h.fillStyle="#898681",h.fillRect(0,0,256,256);for(let x=0;x<4;x++)for(let _=0;_<4;_++)h.fillStyle=p()<.4?"#dfdcd6":"#f1ece8",h.fillRect(x*64+1,_*64+1,62,62)},!0),d("grain",768,256,(h,x,_)=>{h.fillStyle="#ffedd9",h.fillRect(0,0,x,_);for(let P=0;P<620;P++){let G=p()*_,re=p()*6;h.strokeStyle=P%4?"#5c240913":"#fff9cf59",h.lineWidth=.2+p()*1.25,h.beginPath();for(let te=0;te<=x;te+=6)h.lineTo(te,G+3*y(te/x*6.283+G*.03)+1.4*y(te/x*25.133+re)+6*Math.exp(-((te-352)**2/8500+(G-130)**2/210)));h.stroke()}function y(P){return Math.sin(P)}},!0),d("cloth",256,256,(h,x,_)=>{h.fillStyle="#f9f4e9",h.fillRect(0,0,x,_);for(let y=0;y<256;y+=3){h.fillStyle="#58342222",h.fillRect(0,y,x,1);for(let P=0;P<256;P+=3)h.fillStyle=p()<.5?"#5d403523":"#ffedd680",h.fillRect(P,y,1,3)}},!0),d("throw",512,512,(h,x,_)=>{h.fillStyle="#b85631",h.fillRect(0,0,x,_);for(let y=0;y<512;y+=8)for(let P=0;P<512;P+=8)h.strokeStyle=p()<.5?"#f5b39744":"#75312355",h.lineWidth=2,h.beginPath(),h.moveTo(P,y),h.lineTo(P+4,y+4),h.lineTo(P+8,y),h.stroke();for(let[y,P]of[[15,4],[25,2],[49,3],[57,8],[66,2],[477,6],[489,3]])h.fillStyle="#e2b783",h.fillRect(0,y,x,P);for(let y=0;y<26;y++)h.fillStyle="#ffdbab",h.save(),h.translate(y*20+5,37),h.rotate(pt/4),h.fillRect(-4,-4,8,8),h.restore()});for(let h=0;h<6;h++)d("spine"+h,128,512,(x,_,y)=>{x.fillStyle=[P(),"#98412f","#283041","#9c643f","#ddcba4","#6e2636"][h],x.fillRect(0,0,_,y);function P(){return"#28524f"}x.fillStyle=h===4?"#543625":"#f1cb88";for(let G of[20,26,81,390,461,475])x.fillRect(4,G,120,G===81?7:2);x.textAlign="center",x.font="19px Georgia",x.fillText("0"+(h+1),64,434),x.translate(64,230),x.rotate(-Me),x.font="bold 30px Georgia",x.fillText(["HALNVIK","NORD","ATLAS","LYS","VINTER","FJORD"][h],0,9)});d("rug",512,384,(h,x,_)=>{h.fillStyle="#934538",h.fillRect(0,0,x,_);for(let y=0;y<4;y++)h.lineWidth=y===2?9:2,h.strokeStyle=y===2?"#383844":"#f3bf80",h.strokeRect(5+y*7,5+y*7,x-10-y*14,_-10-y*14);h.translate(x/2,_/2);for(let y=-5;y<=5;y++)for(let P=-4;P<=4;P++)h.save(),h.translate(y*41,P*36),h.rotate(pt/4),h.strokeStyle=(y+P)%2?"#ebaf79":"#462936",h.lineWidth=3,h.strokeRect(-8,-8,16,16),h.restore();for(let[y,P]of[[103,"#efc68b"],[99,"#343644"],[81,"#d78962"],[70,"#81382b"],[56,"#e1ba7d"],[42,"#303541"]]){h.fillStyle=P,h.beginPath();for(let G=0;G<16;G++){let re=G*pt/8,te=G%2?y*.7:y;h.lineTo(Math.cos(re)*te*1.23,Math.sin(re)*te)}h.closePath(),h.fill()}}),d("shade",128,128,h=>{let x=h.createRadialGradient(64,64,3,64,64,64);x.addColorStop(0,"#000c"),x.addColorStop(.55,"#0006"),x.addColorStop(1,"#0000"),h.fillStyle=x,h.fillRect(0,0,128,128)}),d("glow",128,128,h=>{let x=h.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#fffada"),x.addColorStop(.18,"#ffb04062"),x.addColorStop(1,"#ffc25200"),h.fillStyle=x,h.fillRect(0,0,128,128)});function v(h,x,_){d(h,1024,640,(y,P,G)=>{let re=y.createLinearGradient(0,0,0,G);x.forEach((te,se)=>re.addColorStop(se/(x.length-1),te)),y.fillStyle=re,y.fillRect(0,0,P,G);for(let te=0;te<350;te++)y.fillStyle="#f9ffffa8",y.fillRect(p()*P,p()*340,1+p()*2,2);y.fillStyle="#ffedcd",y.beginPath(),y.arc(_?650:315,147,_?67:32,0,pt*2),y.fill();for(let te=0;te<3;te++){y.fillStyle=["#7e839e","#455572","#26334b"][te],y.beginPath(),y.moveTo(0,G);for(let se=0;se<P+45;se+=40)y.lineTo(se,245+85*te+Math.cos(se*.012+te)*60+p()*48);y.lineTo(P+45,G),y.fill()}if(!_)for(let te=-1;te<17;te++){let se=te*68,Ce=310+p()*120;y.fillStyle="#202e42",y.fillRect(se,Ce,66,300),y.fillStyle="#b8cddd",y.fillRect(se-2,Ce-5,70,6);for(let Re=0;Re<4;Re++)for(let xe=0;xe<6;xe++)y.fillStyle=p()<.35?"#ffcd81":"#374d68",y.fillRect(se+6+15*Re,Ce+8+23*xe,7,12)}for(let te=0;te<35;te++){let se=p()*P,Ce=310+p()*270,Re=p()*36+20;for(let xe=0;xe<5;xe++)y.fillStyle="#152438",y.beginPath(),y.moveTo(se,Ce+Re*xe*.57-Re),y.lineTo(se+Re*(.4+xe*.19),Ce+Re*xe*.65),y.lineTo(se-Re*(.4+xe*.19),Ce+Re*xe*.65),y.fill()}if(!_){y.fillStyle="#bacde3",y.fillRect(0,561,P,79);for(let te=0;te<28;te++){let se=te*39;y.fillStyle="#50404a",y.fillRect(se,507,34,72),y.fillStyle="#d2e0ed",y.fillRect(se-1,502,36,9)}for(let te=0;te<1700;te++)y.fillStyle="#fff9",y.fillRect(p()*P,p()*G,p()*4,3)}})}v("view",["#0a1a39","#526ca5","#dba99e","#7288ac"],0),v("print",["#15283d","#ca7657","#ffdb95"],1),d("screen",640,360,(h,x,_)=>{h.drawImage(a.print.image,0,0,x,_),h.fillStyle="#080b21a8",h.fillRect(0,0,x,_),h.fillStyle="#f8e9d8",h.font="44px Georgia",h.fillText("H A L N V I K",39,244),h.font="16px monospace",h.fillText("\u2161    00:31:08     /     00:48:00",42,295),h.fillRect(42,315,346,4),h.fillStyle="#ffffff33",h.fillRect(388,315,198,4)}),d("schematic",512,336,(h,x,_)=>{h.fillStyle="#102536",h.fillRect(0,0,x,_),h.strokeStyle="#356075";for(let y=0;y<512;y+=24)h.strokeRect(y,0,1,_),h.strokeRect(0,y,x,1);h.strokeStyle="#9ddbde",h.lineWidth=2;for(let y=0;y<7;y++)h.beginPath(),h.arc(184,170,22+y*16,.22*y,6.1),h.stroke(),h.strokeRect(348,48+y*37,p()*104,11);h.fillStyle="#e8ca85",h.font="20px monospace",h.fillText("HOLM  /  04",28,42)}),d("clock",256,128,h=>{h.fillStyle="#100e0d",h.fillRect(0,0,256,128),h.fillStyle="#ff9964",h.font="bold 72px monospace",h.fillText("22:17",17,88)});let S="#a26944",g="#643d2a",m="#242431",C="#33313a",E="#deac63",b="#ffedd2",L="#a6adb7",R="#39615d",U="#ab5336",z=[[-4.53,1.53,2.54],[-2.2,2.46,1.1],[3,1.97,1.95],[3.58,1.63,-.52],[-2.43,1.16,-4.47],[-.65,1.51,-4.42],[2.43,1.14,-4.47],[1,1.53,-4.4],[.05,2.29,5],[-3.4,2.24,5],[3.9,2.2,5],[7.12,2.24,2.58],[7.22,1.77,.04]],A=new bt,w=new O,N=new O,Z=new ht,K=new O,$=new O,ne=new Ln,oe=new ln,Y=u[0];function V(h,x,_,y,P,G,re,te,se,Ce=0,Re=0,xe=0){let Ze=l.get(h);Ze||(Ze=x(),l.set(h,Ze));let[Ke,ct]=F(se).split(":"),st=Ke[0]==="!";Z.set(st?Ke.slice(1):Ke),ct=ct||"solid";let At=Y===u[0]&&ct!=="shade"?ct+"@"+Za(_,P):ct;Y.has(At)||Y.set(At,{pos:[],uv:[],rgb:[],ix:[],ranges:[]});let{pos:Ft,uv:Jt,rgb:bn,ix:wn,ranges:M}=Y.get(At),D=Ft.length/3,k=Y===u[0]&&ct!=="shade"?new dn:null,H=wn.length;A.compose(K.set(_,y,P),ne.setFromEuler(oe.set(Ce,Re,xe,"YXZ")),$.set(G,re,te));let{position:B,normal:ue,uv:Ae}=Ze.attributes,Ge=a[ct]?.wrapS===Pi;for(let Te=0;Te<B.count;Te++){w.fromBufferAttribute(B,Te).applyMatrix4(A),N.fromBufferAttribute(ue,Te).divide($).applyQuaternion(ne).normalize(),Ft.push(w.x,w.y,w.z),k?.expandByPoint(w),ct==="cloth"?Jt.push((Math.abs(N.x)>.65?w.z:w.x)*3.35,(Math.abs(N.y)>.65?w.z:w.y)*3.35):Ge?Jt.push((Math.abs(N.x)>.65?w.z:w.x)*.59,(Math.abs(N.y)>.65?w.z:w.y)*.59):Jt.push(Ae.getX(Te),Ae.getY(Te));let nt=.22+.109*N.y+.06*N.x+.044*N.z,je=0,Oe=0;if(!st){for(let[it,ut,xt]of z){let mt=it-w.x,lt=ut-w.y,Qe=xt-w.z,at=mt*mt+lt*lt+Qe*Qe;at<17&&(je+=Math.max(0,.14+(N.x*mt+N.y*lt+N.z*Qe)/Math.sqrt(at+.01))*Math.max(0,1/(.61+at)-.057)*1.65)}Oe=Math.max(0,1-(w.z+5)/3,1-(w.x+5)/3)*(.24+.27*Math.abs(N.y)),(Ke===E||Ke===L)&&(je+=.65*Math.pow(Math.max(0,.39*N.x+.87*N.y+.29*N.z),9)+.25*Math.pow(Math.max(0,-.83*N.x+.24*N.y+.5*N.z),8)),nt*=1-.42*Math.exp(-Math.max(0,w.y)*5)}bn.push(Z.r*(st?1:nt+je+Oe*.42),Z.g*(st?1:nt*.95+je*.66+Oe*.9),Z.b*(st?1:nt*1.06+je*.36+Oe*1.8))}if(Ze.index)for(let Te of Ze.index.array)wn.push(D+Te);else for(let Te=0;Te<B.count;Te++)wn.push(D+Te);k&&M.push({bounds:k,first:H,end:wn.length})}function ie(h,x,_,y,P,G,re,te=0,se=0,Ce=0){let Re=[y,P,G].map(xe=>xe>1.3?Math.ceil(xe*2.7):1);V("b"+Re,()=>new cn(1,1,1,...Re),h,x,_,y,P,G,re,se,te,Ce)}function _e(h,x,_,y,P,G,re,te=0,se=0,Ce=0){V("s",()=>new ji(1,1,1,2,.14),h,x,_,y,P,G,re,se,te,Ce)}function q(h,x,_,y,P,G,re=0,te=0,se=1){V("t"+se+":"+(y<.023),()=>new Di(se,1,1,y<.023?12:32),h,x,_,y,P,y,G,re,0,te)}function ye(h,x,_,y,P,G=0,re=0,te=.11){V("r"+te,()=>new Bi(1,te,7,28),h,x,_,y,y,y,P,G,re)}function Ve(h,x,_,y,P,G,re=0,te=0){V("p",()=>new jn,h,x,_,y,P,1,G,te,re)}let et=(h,x,_,y)=>r.push([h-_/2,x-y/2,h+_/2,x+y/2]),ze=(h,x,_,y,P=.019)=>Ve(h,P,x,_*1.55,y*1.5,"!#fff:shade",0,-Me),W=(h,x,_,y)=>{et(h,x,_,y),ze(h,x,_,y),ze(h,x,_*.82,y*.82,.018)};function j(h,x,_,y,P){Y=new Map,u.push(Y),P(x,_,y),o[h]={group:Y,pos:new O(x,_,y)},Y=u[0]}function me(h,x,_,y){let P=new gi(new $n({map:a.glow,transparent:!0,opacity:.43,depthWrite:!1,blending:Gi}));P.position.set(h,x,_),P.scale.setScalar(y),s.add(P)}let{sin:pe,cos:fe,pow:De,abs:ot}=Math,F=h=>[S,g,"#704d38"].includes(h)?h+":grain":h;function ce(h,x,_,y=!1,P=!1){let G=[],re=[],te=[],se=P?h:h+1;for(let Re=0;Re<=x;Re++)for(let xe=0;xe<se;xe++){if(G.push(..._(xe/h,Re/x,xe,Re)),re.push(xe/h,1-Re/x),Re===x||xe===h)continue;let Ze=Re*se+xe,Ke=Re*se+(xe+1)%se;y?te.push(Ze,Ze+se,Ke,Ke,Ze+se,Ke+se):te.push(Ze,Ke,Ze+se,Ke,Ke+se,Ze+se)}let Ce=new Pt;return Ce.setAttribute("position",new yt(G,3)),Ce.setAttribute("uv",new yt(re,2)),Ce.setIndex(te),Ce.computeVertexNormals(),Ce}function he(h,x,_,y,P,G=0,re=0,te=0,se=5){V("section"+se+":"+y,()=>ce(4*(se+1),y.length-1,(Ce,Re,xe,Ze)=>{let[Ke,ct,st,At]=y[Ze],Ft=Math.floor(xe/(se+1)),Jt=(Ft+xe%(se+1)/se)*Me;return[(Ft===0||Ft===3?1:-1)*(Ke/2-st)+fe(Jt)*st,At,(Ft<2?1:-1)*(ct/2-st)+pe(Jt)*st]},!0,!0),h,x,_,1,1,1,F(P),re,G,te)}function J(h,x,_,y,P,G,re,te,se=0,Ce=0,Re=0,xe=Math.min(.006,P*.18,re*.55)){let Ze=P/2,Ke=Math.max(1e-5,re-xe),ct=y-2*xe,st=G-2*xe;he(h,x,_,[[0,0,0,-Ze],[ct,st,Ke,-Ze],[ct+xe*1.53,st+xe*1.53,re-.235*xe,-Ze+.32*xe],[y,G,re,-Ze+xe],[y,G,re,Ze-xe],[ct+xe*1.53,st+xe*1.53,re-.235*xe,Ze-.32*xe],[ct,st,Ke,Ze],[0,0,0,Ze]],te,se,Ce,Re,re>.021?5:2)}function Q(h,x,_,y,P,G,re,te=0,se=.005){se=Math.min(y*.23,G*.23,P*.23,se),V("plank"+[y,P,G,se],()=>new ji(y,P,G,1,se),h,x,_,1,1,1,F(re),0,te)}function Ie(h,x,_,y,P,G,re,te=0,se=0,Ce=0){V("oval",()=>new Pr(1,16,10),h,x,_,y/2,P/2,G/2,re,se,te,Ce)}function be(h,x,_,y,P,G,re=0,te=0,se=0){V("seam"+y+":"+P,()=>new Ls(new Ui(y.map(Ce=>new O(...Ce)),!0),Math.max(32,y.length*2),P,6,!0),h,x,_,1,1,1,G,te,re,se)}function we(h,x,_,y,P,G,re,te=0,se=0,Ce=0){let Re=(Ze,Ke)=>Math.sign(Ze)*De(ot(Ze),Ke),xe=Ze=>[Re(fe(Ze),.34),Re(pe(Ze),.34)];V("cushion",()=>ce(44,18,(Ze,Ke)=>{let ct=Ze*pt*2,st=(Ke-.5)*pt,[At,Ft]=xe(ct),Jt=De(Math.max(0,fe(st)),.48),bn=.016*fe(ct*14+Ke*3)*De(fe(st),5);return[.5*At*Jt*(1+bn),.5*Re(pe(st),.66)*(1-.05*At*At*Ft*Ft),.5*Ft*Jt*(1+bn)]},!0,!0),h,x,_,y,P,G,re,se,te,Ce),be(h,x,_,Array.from({length:52},(Ze,Ke)=>{let ct=Ke*pt/26,[st,At]=xe(ct),Ft=.5*(1+.016*fe(ct*14+1.5));return[st*y*Ft,0,At*G*Ft]}),.0035,"#c7ae8a",te,se,Ce)}function tt(h,x,_,y,P,G,re,te,se=0){for(let Ce of[!1,!0])V("fabric"+h+Ce,()=>ce(P,G,re,Ce),x,_,y,1,1,1,te,0,se)}function He(h,x,_,y,P,G,re,te,se,Ce=0){let Re=Me*re,xe=P+Re+G,Ze=(Ke,ct)=>{let st=ct*xe,At=zs.clamp((st-P)/re,0,Me),Ft=Ke-.5,bn=(.009*fe(Ke*34+ct*2)+.004*pe(Ke*55-ct*5)+.01*fe(Ke*15))*(.51+.45*ct)+.023;return[Ft*y+.007*pe(ct*10+Ke*5),bn*fe(At)-re*(1-fe(At))-Math.max(0,st-P-Re),Math.min(st,P)+(re+bn)*pe(At)]};tt(se,h,x,_,48,54,Ze,te,Ce);for(let Ke of[0,1])Le(h,x,_,Array.from({length:26},(ct,st)=>{let[At,Ft,Jt]=Ze(Ke,st/25);return[At*fe(Ce),Ft,Jt*fe(Ce)]}),.004,"#dcac78");for(let Ke=0;Ke<27;Ke++){let[ct,st,At]=Ze((Ke+.5)/27,1);Le(h+ct*fe(Ce),x+st,_+At*fe(Ce),[[0,0,0],[.003,-.026,.004],[.006*pe(Ke*3),-.059-.008*pe(Ke),.01]],.0036,"#edc79d")}}function I(h,x,_,y,P=1,G=!1){let re=te=>G?[h+te,x,_]:[h,x+te,_];for(let te of[-1,1])q(...re(te*y/2),.016,.016,E,Me);Le(h,x,_,[-1,-.95,-.78,0,.78,.95,1].map(te=>[G?te*y/2:0,G?0:te*y/2,P*(ot(te)===1?.003:ot(te)>.9?.03:.039)]),.009,E)}function T(h,x,_,y=.42){let P=y<0;Se(h,x,_,[[.184,.001],[.184,.013],[.176,.025],[.144,.149],[.097,.193],[.074,.201],[.07,.221],[.041,.225],[0,.225]],P?"#35534e":"!#ffdda0"),Se(h,x,_,[[0,.047],[.118,.032],[.174,.003],[.184,.001]],"!#ffe5ae"),ye(h,x+.008,_,.183,E,Me,0,.026),q(h,x+.237,_,.037,.036,E),P?(q(h,(x+3.112)/2,_,.006,2.86-x-.252,m),q(h,2.84,_,.073,.04,m)):(q(h,x-y/2,_,.012,y,E),Se(h,x-y,_,[[0,0],[.13,0],[.13,.019],[.077,.025],[.028,.051],[.016,.087],[0,.088]],R)),Ie(h,x+.025,_,.115,.141,.115,"!#fff0c1"),me(h,x,.76)}function ee(h,x,_,y=1){Se(h,x,_,[[0,0],[.084,0],[.095,.012],[.107,.046],[.125,.206],[.134,.212],[.134,.233],[.13,.239],[.117,.239],[.112,.21],[0,.21]].map(([G,re])=>[G*y,re*y]),"#ba6749"),q(h,x+.216*y,_,.112*y,.01,"#402a24");for(let G=0;G<15;G++){let re=G*2.4,te=y*(.47-G*.017),se=y*(.05+G*.016),Ce=(Re,xe)=>{let Ze=Re*2-1;return[.06*y*De(pe(pt*xe),.78)*Ze,te*(xe+.38*pe(pt*xe)*G/14)-.013*y*ot(Ze)*pe(pt*xe),.02*y+se*xe*xe+.013*y*Ze*Ze*pe(pt*xe)]};tt("leaf"+y+":"+G,h,x+.212*y,_,4,10,Ce,["#457d58","#87a057","#275842","#4d8053"][G%4],re)}ze(h,_,.29*y,.28*y,x+.001)}function le(h,x,_,y,P=0,G=.061){for(let re=0;re<y;re++){let te=.214+p()*.082,se=G-.004,Ce=.164+p()*.033,Re=[R,U,C,S,b,"#7f3535"][re%6],xe=(ct,st)=>h+fe(P)*(re*G+ct)+pe(P)*st,Ze=(ct,st)=>_-pe(P)*(re*G+ct)+fe(P)*st,Ke=x+te/2;ie(xe(0,0),Ke,Ze(0,0),se-.009,te-.009,Ce-.012,"#e4d0aa",P);for(let ct of[-1,1])ie(xe(ct*(se/2-.002),0),Ke,Ze(ct*(se/2-.002),0),.004,te,Ce,Re,P);Q(xe(0,Ce/2),Ke,Ze(0,Ce/2),se,te,.014,Re,P,.002),Ve(xe(0,Ce/2+.0074),Ke,Ze(0,Ce/2+.0074),se-.004,te-.005,"#fff:spine"+re%6,P)}}function de(h,x,_,y,P,G=g){W(h,x,_,y);let re=_<.8?.033:.052;J(h,P-re/2,x,_,re,y,.028,G),J(h,P-re-.012,x,_-.058,.024,y-.058,.019,g);for(let te of[-1,1])for(let se of[-1,1]){let Ce=h+te*(_/2-.076),Re=x+se*(y/2-.076),xe=P-re-.024;he(Ce,0,Re,[[.038,.038,.006,0],[.044,.044,.008,.047],[.067,.067,.01,xe-.058],[.068,.068,.011,xe]],G===C?m:g),q(Ce,.02,Re,.031,.04,E),ze(Ce,Re,.161,.16)}}function ae(h,x,_,y,P,G=g){W(h,x,_,y);let re=x+y/2,te=P+.03;J(h,.048,x,_-.108,.096,y-.082,.024,"#392820"),Q(h,P/2+.042,x-.013,_,P-.084,y-.026,G),J(h,P+.007,x,_+.034,.046,y+.042,.019,S);for(let se of[-1,1]){let Ce=h+se*_*.247;if(Q(Ce,P/2+.045,re-.011,_*.49-.004,P-.108,.029,G),_>1)for(let Re=0;Re<36;Re++)Q(Ce+(Re-17.5)*.0325,P/2+.045,re+.009,.024,P-.162,.013,"#85533b:grain");I(h+se*.056,P*.61,re+.018,.117)}}function We(h,x,_,y,P,G,re=0){ie(h,x,_,y+.1,P+.1,.054,g,re),ie(h+.035*Math.sin(re),x,_+.035*Math.cos(re),y+.042,P+.042,.025,b,re),Ve(h+.05*Math.sin(re),x,_+.05*Math.cos(re),y,P,"!#fff:"+G,re)}function Se(h,x,_,y,P){V("profile"+y,()=>new Ir(y.map(([G,re])=>new Ue(G,re)),36),h,x,_,1,1,1,P)}function Le(h,x,_,y,P,G){V("arc"+y+":"+P,()=>new Ls(new Ui(y.map(re=>new O(...re))),Math.min(52,Math.max(12,y.length*2)),P,8,!1),h,x,_,1,1,1,G)}function Fe(h,x,_,y,P){let G=Y;Y=new Map,P(),n.push({name:h,x,y:_,z:y,g:Y}),Y=G}function ve(h,x,_,y,P=1){Se(h,x,_,[[0,.003],[.044,.003],[.052,0],[.056,.002],[.062,.012],[.064,.03],[.067,.14-.005],[.066,.14-.001],[.064,.14],[.061,.14],[.059,.14-.003],[.056,.03],[.052,.018],[.045,.014],[0,.014]],y),Le(h,x,_,[[.061*P,.112,0],[.088*P,.115,0],[.107*P,.101,0],[.106*P,.066,0],[.084*P,.043,0],[.059*P,.041,0]],.0095,y),ye(h,x+.13,_,.0667,E,Me,0,.017),ye(h,x+.023,_,.0636,E,Me,0,.019)}function Be(h,x,_){Se(h,x,_,[[0,0],[.092,0],[.111,.009],[.123,.042],[.126,.102],[.119,.174],[.099,.213],[.089,.227],[0,.227]],R);for(let[y,P]of[[.016,.115],[.039,.122],[.189,.113]])ye(h,x+y,_,P,E,Me,0,.013);Se(h,x,_,[[0,.221],[.097,.221],[.098,.235],[.091,.241],[.052,.256],[0,.26]],m),Se(h,x,_,[[0,.256],[.017,.256],[.018,.266],[.028,.276],[.026,.288],[0,.291]],E),Le(h,x,_,[[.095,.197,0],[.154,.218,0],[.191,.191,0],[.184,.102,0],[.151,.074,0],[.109,.064,0]],.016,g),Le(h,x,_,[[-.091,.066,0],[-.145,.093,0],[-.17,.169,0],[-.197,.209,0],[-.226,.215,0]],.022,R),q(h-.226,x+.215,_,.022,.011,E,0,Me),q(h-.232,x+.215,_,.016,.005,m,0,Me)}function Ye(h,x,_,y){Se(h,x,_,[[0,0],[.066,0],[.076,.007],[.079,.024],[.079,.188],[.072,.201],[.06,.205],[.06,.21],[0,.21]],[R,U,b,"#534537"][y%4]),q(h,x+.22,_,.07,.025,S),ye(h,x+.209,_,.069,E,Me,0,.022),q(h,x+.111,_+.079,.031,.003,b,Me),ye(h,x+.111,_+.081,.028,E,0,0,.06)}function Je(h,x,_,y,P,G,re){Fe(h,0,0,0,()=>{let te=_-G*.488;ie(x,P/2,te,y,P,.052,g);for(let se of[.083,P-.045,P*.43])ie(x,se,_-G*.259,y-.096,.067,.454,S);for(let se of[-1,1]){let Ce=x+se*(y/2-.015),Re=x+se*y*.25;ie(x+se*(y/2-.024),P/2,_-G*.256,.048,P,.448,g);let xe=h+se;e.push([h,xe,se*G]),Fe(xe,Ce,0,_,()=>{Q(Re,P/2,_,y*.48,P-.031,.043,re);let Ze=h==="pantry"?"#345652":"#704d38";Q(Re,P/2,_+.024*G,y*.48-.086,P-.142,.012,Ze),I(x+se*.075,P*.54,_+.032*G,.166,G)})}if(h==="pantry")for(let se=0;se<2;se++)for(let Ce=0;Ce<5;Ce++){let Re=x-.421+Ce*.208,xe=(se?P*.43:.083)+.034,Ze=_-.211;Ye(Re,xe,Ze,Ce)}else{for(let se=0;se<5;se++)for(let Ce of[-1,1])rt(x+Ce*.344,.197+.161*se,_+.256,.53,.161,.36,[R,"#d7c8aa",C,U][(se+(G+Ce+2))%4]+":cloth");q(x,P-.16,_+.256,.021,y-.093,E,0,Me);for(let se=0;se<5;se++){let Ce=x-.51+se*.253,Re=P-.44,xe=_+.256,Ze=(h==="lind"?["#e3d4c3","#43545b","#ecd2a2","#856658",C]:[C,R,"#506b8b","#e2c197","#983f28"])[se]+":cloth";Le(Ce,P-.16,xe,[[0,.003,.032],[0,.034,.013],[0,.02,-.029],[0,-.013,-.024],[0,-.045,0],[0,-.165,0]],.009,E),Le(Ce,P-.27,xe,[[0,-.065,-.151],[0,0,0],[0,-.065,.151]],.013,g),he(Ce,Re,xe,[[0,0,0,-.644],[.139,.374,.047,-.644],[.144,.378,.048,-.595],[.127,.349,.052,-.247],[.162,.373,.063,.029],[.14,.296,.055,.084],[.104,.15,.046,.16],[.09,.144,.04,.183],[.073,.123,.032,.18],[.065,.104,.032,.117],[0,0,0,.117]],Ze,.08);for(let Ke of[-1,1])he(Ce+.024,Re-.253,xe+Ke*.174,[[0,0,0,-.326],[.109,.073,.03,-.324],[.113,.079,.03,-.295],[.124,.097,.038,.251],[.115,.091,.032,.311],[0,0,0,.34]],Ze,.08,0,-.052);Le(Ce,Re,xe,[[.064,.09,-.056],[.087,.006,-.077],[.075,-.348,-.065],[.083,-.634,-.066]],.004,g);for(let Ke=0;Ke<4;Ke++)q(Ce+.075,Re-.055-Ke*.114,xe-.081,.009,.009,E,0,Me)}}})}function ke(h,x,_,y){let P=(te,se)=>h+fe(y)*te+pe(y)*se,G=(te,se)=>x-pe(y)*te+fe(y)*se;Ve(P(0,.09),1.61,G(0,.09),_,1.66,"!#fff:view",y);for(let te of[-.5,0,.5])Q(P(te*_,.114),1.61,G(te*_,.114),.051,1.73,.074,m,y);for(let te of[.78,2.46,2.05])Q(P(0,.12),te,G(0,.12),_+.09,.048,.095,m,y);Q(P(0,.137),.749,G(0,.137),_+.24,.052,.134,S,y);let re=.315;Le(h,2.628,x,[-1,0,1].map(te=>[P((_/2+.312)*te,re)-h,0,G((_/2+.312)*te,re)-x]),.013,E);for(let te of[-1,1]){let se=te*(_/2+.287);Ie(P(se,re),2.628,G(se,re),.056,.056,.056,E);for(let Re=0;Re<7;Re++){let xe=te*(_/2+.201-Re*.072);ye(P(xe,re),2.61,G(xe,re),.03,E,0,y+Me,.122)}let Ce=(Re,xe)=>[te*(_/2+.235-Re*(.5+.064*xe)),2.582-xe*(y===0?1.751:2.511)+.009*pe(Re*37)*xe,re+(.042+.018*xe)*fe(Re*14*pt+xe*.45)];tt("curtain"+[te,_,y],h,0,x,84,20,Ce,"#977d71:cloth",y)}}ie(0,-.055,.5,10,.11,11,"#fff:wood"),ie(7.15,-.055,2.7,4.3,.11,6.6,"#75797b:tile"),ie(0,2.91,.5,10,.1,11,"#e5d7c6:wall"),ie(7.15,2.91,2.7,4.3,.1,6.6,"#706864:wall");for(let h of[-3.6,3.6])ie(h,.003,4.95,2.8,.005,2.1,"#b1b8bb:tile");Cu.forEach(([h,x,_,y],P)=>{let G=Math.abs(_-h)||.14,re=Math.abs(y-x)||.14,te=(h+_)/2,se=(x+y)/2;et(te,se,G,re),ie(te,1.43,se,G,2.86,re,P===8||P===7?"#596767:wall":P===10?"#6c7774:wall":P===6||P===5?"#68645e:wall":"#e9d7c1:wall"),ie(te,.067,se,G+.034,.134,re+.034,g),ie(te,2.8,se,G+.048,.12,re+.048,g)});for(let[h,x,_,y]of Ru){ie(h,2.56,x,_,.61,.144,"#decebd:wall",y*Me),ie(h,2.24,x,_+.16,.095,.222,S,y*Me);for(let P of[-1,1])ie(h+P*(1-y)*_/2,1.1,x+P*y*_/2,.095,2.22,.222,g,y*Me)}for(let h of[-.92,1.17,3.79])ie(0,2.76,h,10,.17,.14,g);ke(-5,.99,1.94,Me),ke(-1.36,-5,1.65,0),ke(1.36,-5,1.65,0),ke(5,.975,1.437,-Me),T(-2.2,2.29,1.1,-1),T(3,1.92,1.92,-1),T(.05,2.24,5,-1),T(-3.4,2.33,5,-1),T(3.9,2.28,5,-1),Ve(-3,.014,1.46,3.46,2.76,"#fff:rug",0,-Me),ae(-3.37,-.61,2.68,.56,.47),Fe("tv",0,0,0,()=>{J(-3.39,1.37,-.834,1.965,.083,1.143,.029,C,0,Me),J(-3.39,1.37,-.79,1.953,.011,1.13,.021,"#10151f",0,Me),Ve(-3.39,1.37,-.783,1.91,1.085,"!#fff:screen");for(let h=0;h<32;h++)q(-3.52+h*.008,.816,-.783,.0018,.003,"#53525a",Me);Ie(-2.486,.816,-.783,.01,.006,.003,"!#e68449"),Q(-3.39,1.37,-.898,.76,.35,.064,m)}),ee(-4.52,.5,-.61,.74),le(-2.55,.5,-.54,5),Fe("game",0,0,0,()=>{J(-3.44,.516,-.584,.484,.032,.221,.039,"#101018"),he(-3.44,.53,-.584,[[0,0,0,0],[.52,.253,.061,0],[.561,.266,.053,.013],[.559,.267,.05,.034],[.514,.24,.048,.045],[.548,.26,.05,.052],[.565,.271,.05,.064],[.558,.27,.042,.075],[.526,.244,.04,.081],[0,0,0,.081]],m),ye(-3.44+.162,.612,-.584,.057,"#707282",Me,0,.036);for(let _=0;_<15;_++)ie(-3.44-.199+_*.017,.612,-.584,.006,.002,.142,"#0e1119");ie(-3.44-.094,.551,-.449,.246,.007,.004,"#090911"),ie(-3.44-.05,.59,-.449,.29,.003,.004,"!#7cdbf5"),q(-3.44+.192,.552,-.448,.008,.004,"!#83e3f1",Me)}),ze(-3.44,-.584,.65,.31,.501),W(-3.13,2.77,2.51,1.03),J(-3.13,.127,2.78,2.477,.11,.953,.064,g);for(let h of[-1,1])for(let x of[-1,1])q(-3.13+1.094*h,.05,2.78+.402*x,.035,.1,g,0,0,1.4);J(-3.13,.264,2.78,2.52,.21,1,.095,"#263f43:cloth",0,0,0,.033);for(let h=-1;h<=1;h++){let x=-3.13+h*.705;we(x,.742,3.101,.706,.283,.768,"#486468:cloth",0,1.42),J(x,.47,2.61,.697,.21,.76,.071,"#668082:cloth",0,0,0,.038)}for(let h of[-1,1])J(-3.13+h*1.17,.54,2.78,.218,.545,1.02,.087,"#39565c:cloth",0,0,0,.045);j(2,-2.43,.796,2.776,(h,x,_)=>we(h,x,_,.525,.209,.484,"#d08b4c:cloth",-.21,1.29,.135)),we(-3.84,.805,2.75,.528,.201,.49,"#ecd8b9:cloth",.16,1.25,-.13),He(-3.21,.576,2.846,.606,.563,.339,.069,"#fff:throw","sofa",pt),de(-3.05,1.344,1.39,.69,.47,S);for(let h of[0,1]){let x=-3.52+h*.45,_=1.35,y=()=>{V("controller",()=>{let G=new Fi;G.moveTo(0,.073);for(let se of[1,-1])se===1?(G.bezierCurveTo(.075,.073,.128,.09,.148,.023),G.bezierCurveTo(.168,-.05,.183,-.128,.136,-.135),G.bezierCurveTo(.101,-.136,.09,-.049,.045,-.049),G.lineTo(-.045,-.049)):(G.bezierCurveTo(-.09,-.049,-.101,-.136,-.136,-.135),G.bezierCurveTo(-.183,-.128,-.168,-.05,-.148,.023),G.bezierCurveTo(-.128,.09,-.075,.073,0,.073));let re=new Ps(G,{depth:.027,bevelSegments:5,bevelThickness:.023,bevelSize:.013,curveSegments:12}),te=re.attributes.position;for(let se=0;se<te.count;se++)te.setZ(se,te.getZ(se)-.027*De(Math.max(0,-te.getY(se)/.148),2));return re.computeVertexNormals(),re},x,.52,_,1,1,1,h?b:"#373648",-Me);for(let G of[-1,1])Se(x+G*.052,.567,_+.035,[[.031,0],[.03,.007],[.013,.014],[.013,.026],[.024,.029],[.024,.037],[.016,.039],[0,.036]],m),ye(x+G*.052,.607,_+.035,.019,"#514f54",Me,0,.058),J(x+G*.089,.541,_-.085,.073,.025,.037,.012,C);for(let G of[0,Me,pt,pt+Me])J(x-.098+pe(G)*.016,.574,_-.02+fe(G)*.016,.016,.011,.025,.004,m,G);J(x,.572,_-.031,.082,.009,.057,.013,C),ie(x,.577,_-.054,.041,.002,.004,"!#73cdeb");for(let G=0;G<4;G++)q(x+.099+pe(G*Me)*.022,.574,_-.02+fe(G*Me)*.022,.009,.014,[U,R,E,"#5478df"][G])};h?j(0,x,.55,_,y):y()}j(1,-2.58,.5,1.36,(h,x,_)=>{J(h,x-.009,_,.095,.042,.265,.022,m),J(h,x+.014,_,.09,.007,.26,.019,"#404049"),q(h,x+.023,_-.101,.011,.008,U),ye(h,x+.028,_-.101,.006,b,Me),ye(h,x+.022,_-.045,.029,"#676e77",Me,0,.25),q(h,x+.025,_-.045,.018,.009,"#b7b2ab");for(let y=0;y<4;y++)for(let P of[-1,0,1])_e(h+.027*P,x+.023,_+.015+y*.027,.019,.008,.015,y===3?[R,S,U][P+1]:L)}),T(-4.54,1.52,2.67,1.47),q(-4.54,.025,2.67,.155,.05,m),ee(-4.367,0,1.884,1.03),et(-4.431,2.29,.553,1.16),de(3,1.92,1.28,1.75,.79,S),J(3,.7965,1.92,.52,.013,1.742,.011,"#d89877:cloth");for(let h of[.843,2.997]){de(3,h,.48,.46,.452,g);let x=h+(h<1?-.216:.216);for(let _ of[-1,1])Q(3+_*.21,.727,x,.038,.563,.036,g);for(let _=-2;_<=2;_++)Q(3+_*.073,.729,x,.032,.396,.019,S);J(3,.958,x,.486,.106,.054,.021,g),we(3,.494,h,.462,.093,.396,"#8e925d:cloth")}j(3,2.69,.874,1.79,()=>{ve(2.62,.7905,1.618,R,-1),ve(2.628,.7905,1.92,b,1)}),Fe("tea",2.62,.812,1.618,()=>{q(2.62,.812,1.618,.057,.003,"#6a280b"),ye(2.62,.814,1.618,.054,"#d18535",Me,0,.019),Le(2.62,.814,1.618,[[.016,0,-.041],[.03,0,-.032],[.039,0,-.021]],.0019,"#ffb866")}),j(5,3.06,.87,2.38,(h,x,_)=>{Se(h,.803,_,[[0,0],[.144,0],[.17,.006],[.226,.027],[.224,.033],[.208,.032],[.158,.017],[0,.017]],b),ye(h,.836,_,.217,E,Me,0,.01);for(let y of[-1,1]){J(h+y*.083,.901,_,.161,.165,.161,.073,"#a7552e",0,Me,0,.014);for(let P=0;P<32;P++)Ie(h+y*.083+.04*pe(P*37),.981+p()*.003,_+.061*pe(P*2.7),.006,.004,.006,b);for(let P of[-1,1])Le(h+y*.083,.901,_+P*.083,Array.from({length:45},(G,re)=>[re*.00154*Math.sin(re*.41),re*.00154*Math.cos(re*.41),0]),.0057,"#ffdea4")}}),Fe("kettle",3.21,.803,1.42,()=>Be(3.21,.803,1.42)),Fe("pour",0,0,0,()=>q(0,0,0,.0065,1,"!#ffc973")),W(3.12,-.592,2.52,.645),V("worktop",()=>{let h=new Fi;h.moveTo(-.537,-.319),h.lineTo(1.997,-.319),h.lineTo(1.997,.353),h.lineTo(-.537,.353),h.closePath();let x=new Ni;return x.moveTo(-.301,-.125),x.absarc(-.241,-.125,.06,pt,pt*1.5),x.lineTo(.241,-.185),x.absarc(.241,-.125,.06,-Me,0),x.lineTo(.301,.125),x.absarc(.241,.125,.06,0,Me),x.lineTo(-.241,.185),x.absarc(-.241,.125,.06,Me,pt),x.closePath(),h.holes.push(x),new Ps(h,{depth:.059,bevelSize:.003,bevelThickness:.004,bevelSegments:3})},2.37,.866,-.568,1,1,1,S+":grain",-Me),Q(2.518,.343,-.594,1.31,.642,.615,R);for(let h of[1.894,3.136])Q(h,.763,-.594,.062,.197,.615,R);Q(2.518,.837,-.318,1.311,.046,.044,R);for(let h of[2.192,2.842])Q(h,.462,-.29,.643,.795,.041,R),I(h,.727,-.266,.193,1,!0);Je("pantry",3.774,-.289,1.177,.847,1,R);for(let h=0;h<2;h++)Q(3.12,1.48+h*.55,-.726,2.437,.045,.388,S);for(let h=0;h<9;h++)ve(2.12+h*.231,1.5025,-.666,[R,b,U][h%3]);ee(4.05,2.0525,-.686,.689),le(2.04,2.0525,-.694,10);for(let h=0;h<3;h++)Ye(2.89+h*.259,2.0525,-.685,h);ie(3.11,1.451,-.589,2.336,.013,.024,"!#ffdf95"),he(2.37,0,-.568,[[.59,.369,.057,.893],[.595,.369,.055,.929],[.652,.418,.078,.931],[.658,.424,.08,.936],[.648,.414,.075,.94],[.593,.36,.056,.94],[.574,.339,.054,.935],[.563,.328,.05,.916],[.536,.309,.06,.773],[.513,.294,.069,.749],[.455,.245,.079,.739],[0,0,0,.733]],"#b2c2c6",0,0,0,10),q(2.37,.737,-.568,.049,.004,"#46565c"),ye(2.37,.74,-.568,.045,L,Me,0,.062);for(let h=0;h<8;h++)q(2.37+.027*pe(h*pt/4),.739,-.568+.027*fe(h*pt/4),.005,.002,m);Le(2.37,.94,-.831,[[0,0,0],[0,.209,0],[0,.277,.047],[0,.281,.188],[0,.244,.25],[0,.186,.25]],.017,L),Se(2.37,.929,-.831,[[.042,0],[.042,.016],[.029,.026],[.028,.105],[.02,.112],[0,.112]],L),q(2.37,1.122,-.581,.022,.038,L),q(2.37,1.102,-.581,.017,.004,C),Le(2.37,1.007,-.831,[[.01,0,0],[.045,0,0],[.052,.014,0],[.052,.115,0]],.009,L),J(3.61,.94,-.563,.695,.022,.48,.023,"#171c24");for(let h of[.166,.189])ye(3.57,.951,-.562,h,"#76818a",Me,0,.006);for(let h=0;h<4;h++)q(3.859,.952,-.697+.079*h,.012,.002,h===2?"!#ff6640":L);j(4,3.57,1.077,-.562,(h,x,_)=>{Se(h,.951,_,[[0,0],[.143,0],[.163,.006],[.177,.027],[.18,.041],[.18,.197],[.19,.205],[.19,.219],[.171,.221],[0,.221]],U),ye(h,1.166,_,.187,E,Me,0,.019),Se(h,1.17,_,[[0,0],[.187,0],[.19,.006],[.186,.014],[.14,.033],[.04,.05],[0,.05]],"#b4b6b0"),Le(h,1.211,_,[[-.067,0,0],[-.055,.047,0],[0,.05,0],[.055,.047,0],[.067,0,0]],.012,m);for(let y of[-1,1])Le(h,1.105,_,[[.173*y,0,-.069],[.227*y,.003,-.062],[.235*y,.014,0],[.227*y,.003,.062],[.173*y,0,.069]],.014,m)}),W(4.648,-.514,.518,.674),J(4.648,.969,-.545,.518,1.925,.647,.04,"#79968c");for(let[h,x]of[[.558,.304],[1.33,1.263]])J(4.648,x,-.19,.518,h,.079,.039,"#c2d1bd",0,0,0,.016),I(4.465,x,-.148,h*.54);for(let h=0;h<3;h++)ie(4.538+h*.126,1.672-h*.044,-.147,.108,.13,.004,b,0,0,.15-h*.14),q(4.54+h*.126,1.707-h*.044,-.138,.014,.017,[R,E,U][h],Me);We(3.33,1.68,3.8,1.34,.83,"print",pt);for(let h of[-1,1]){let x=3.65*h,_=-3.695,y=h===1?"#406673:cloth":"#986247:cloth";W(x,_,1.83,2.23),J(x,.114,_,1.63,.222,2.035,.068,"#352423"),J(x,.291,_,1.871,.226,2.227,.079,g),J(x,.403,_,1.887,.04,2.243,.083,S),J(x,.838,-4.829,1.861,.143,1.069,.095,g,0,Me);for(let te=0;te<7;te++)J(x+(te-3)*.243,1.046,-4.749,.238,.063,.563,.052,y,0,Me);J(x,.556,_,1.829,.269,2.125,.103,"#ede2cc:cloth",0,0,0,.048);for(let te of[-1,1])we(x+te*.414,.779,-4.447,.796,.201,.45,"#fff2dc:cloth",te*.045,.098);let P=(te,se)=>{let Ce=2*te-1,Re=Math.max(0,ot(Ce)-.86)/.14,xe=Math.max(0,se-.89)/.11,Ze=De(ot(fe(pt*te*9)),22)+De(ot(fe(pt*se*7)),24);return[Ce*1.028-Math.sign(Ce)*.062*Re*Re,.085-.211*Re*Re-.171*xe*xe+.101*Re*xe+.01*pe(11*te+5*se)-.013*Ze+.008*fe(36*te+3*se),-4.178+1.795*se-.138*xe*xe]};tt("duvet",x,.697,0,126,98,P,y),we(x,.78,-4.151,1.825,.121,.211,"#eee0ca:cloth");for(let te of[0,1])Le(x,.697,0,Array.from({length:42},(se,Ce)=>P(te,Ce/41)),.006,"#e1c4a4");We(x,1.965,-4.903,1.27,.726,h===1?"schematic":"print"),ae(2.396*h,-4.487,.504,.626,.55),T(2.431*h,1.03,-4.411,.45),de(1.134*h,-4.42,1.739,.657,.775,S);let G=1.206*h;J(G,1.27,-4.575,.981,.055,.585,.027,m,0,Me),Ve(G,1.27,-4.546,.927,.532,h===1?"!#fff:schematic":"!#b4d2ec:print"),Q(G,1.027,-4.635,.079,.486,.069,C),J(G,.787,-4.665,.314,.024,.195,.026,C),J(1.047*h,.789,-4.422,.444,.028,.157,.012,m);for(let te=0;te<4;te++)for(let se=0;se<12;se++)te===3&&se>=4&&se<8||J(1.047*h-.198+se*.036,.81,-4.478+te*.037,.031,.014,.032,.004,se%4?"#736961":R);J(1.047*h,.81,-4.367,.139,.014,.032,.005,b),Ie(1.408*h,.796,-4.375,.088,.055,.136,C);let re=h*.675;W(re,-3.69,.574,.58),we(re,.488,-3.69,.555,.147,.557,"#353444:cloth"),Q(re,.671,-3.381,.094,.544,.041,m),we(re,.886,-3.462,.515,.122,.69,"#423f49:cloth",0,1.437),q(re,.25,-3.69,.034,.347,L);for(let te=0;te<5;te++){let se=te*2*pt/5;Le(re,.149,-3.69,[[0,0,0],[.103*fe(se),-.021,.103*pe(se)],[.267*fe(se),-.068,.267*pe(se)]],.023,m),Ie(re+.267*fe(se),.049,-3.69+.267*pe(se),.071,.098,.092,C,se)}Je(h<0?"lind":"dahl",3.95*h,-1.689,1.53,2.27,-1,g),W(3.95*h,-1.401,1.53,.574),Ve(1.53*h,.012,-2.61,1.59,2.502,"#b3c9cc:rug",0,-Me),ee(2.49*h,0,-1.49,1.36),et(2.49*h,-1.49,.42,.42),T(2.62*h,2.33,-2.751,-1)}j(6,-1.799,.934,-4.33,(h,x,_)=>{for(let y of[-1,1])Le(h,x,_,Array.from({length:15},(P,G)=>[.139*fe(G*pt/14),.012+.155*pe(G*pt/14),y*.021]),.009,C);Le(h,x,_,Array.from({length:12},(y,P)=>[.123*fe(P*pt/11),.014+.133*pe(P*pt/11),0]),.019,"#49362d");for(let y of[-1,1])Q(h+y*.141,x-.013,_,.028,.087,.048,E),q(h+y*.129,x-.077,_,.082,.036,m,0,Me),ye(h+y*.101,x-.077,_,.062,C,0,Me,.294),q(h+y*.152,x-.077,_,.064,.019,E,0,Me),q(h+y*.163,x-.077,_,.051,.01,R,0,Me)}),j(7,-2.402,.668,-4.265,(h,x,_)=>{J(h,x,_,.299,.126,.163,.032,g,0,Me),Ve(h,x,_+.064,.258,.122,"!#fff:clock");for(let y of[-1,1])q(h+y*.11,.584,_,.018,.009,m),q(h+y*.083,x+.082,_,.013,.008,E)}),de(-.34,-2.266,.466,.64,.754),j(8,-.34,.858,-2.266,(h,x,_)=>{J(h,x-.04,_,.351,.127,.456,.034,"#44605a"),J(h,x+.028,_,.351,.009,.456,.035,E),J(h,x+.068,_,.351,.071,.456,.034,"#588075"),Q(h,x+.026,_+.237,.065,.067,.021,E),q(h,x+.026,_+.252,.011,.014,m,Me);for(let y of[-1,1])Q(h+.135*y,x+.027,_-.232,.048,.051,.018,E);ie(h,x+.105,_,.145,.004,.046,b);for(let y of[-1,1])ie(h,x+.105,_+y*.048,.046,.004,.05,b)}),le(-.673,.775,-4.49,7),j(9,-1.296,.785,-4.204,(h,x,_)=>{J(h,x,_,.172,.02,.096,.014,"#242630"),Ve(h,x+.0105,_,.15,.08,"!#b7d6df:schematic",0,-Me),q(h-.078,x+.011,_,.004,.002,L),Q(h+.021,x,_+.048,.033,.005,.003,L)}),d("meter",256,96,h=>{h.fillStyle="#b8c5a5",h.fillRect(0,0,256,96),h.fillStyle="#27332c",h.font="bold 64px monospace",h.fillText("12.6",16,74),h.font="26px monospace",h.fillText("V",208,36)}),j(10,1.804,.819,-4.347,(h,x,_)=>{J(h,x,_,.164,.088,.295,.021,"#f8ae31"),J(h,x+.047,_,.146,.011,.268,.012,m),Ve(h,x+.053,_-.078,.114,.058,"!#fff:meter",0,-Me),q(h,x+.061,_+.022,.045,.02,C),Q(h,x+.077,_+.022,.015,.013,.065,L,.68);for(let y=0;y<12;y++)ie(h+.054*fe(y*pt/6),x+.054,_+.022+.054*pe(y*pt/6),.007,.002,.003,b,y*pt/-6);for(let y of[-1,1]){let P=y===1?U:m;Le(h,x,_,[[y*.041,.053,.105],[y*.047,.057,.168],[y*.129,-.025,.161],[y*.124,-.031,.076],[y*.115,-.031,.025]],.004,P),q(h+y*.115,x-.03,_-.019,.014,.102,P,Me),q(h+y*.115,x-.03,_-.102,.004,.066,L,Me)}}),j(11,.563,.795,-4.226,(h,x,_)=>{J(h,x,_,.412,.012,.193,.011,"#246652");for(let y of[-1,1])for(let P of[-1,1])q(h+y*.181,x-.009,_+P*.079,.009,.023,E);for(let y=0;y<10;y++){let P=h-.157+y*.034;ie(P,x+.007,_,.002,.001,.137,E),q(P,x+.016,_-.074,.01,.019,L),Q(P,x+.013,_+.064,.021,.011,.018,y%3?m:L)}J(h,x+.019,_,.113,.023,.082,.005,m);for(let y of[-1,1])for(let P=-5;P<=5;P++)ie(h+P*.009,x+.011,_+.045*y,.004,.007,.013,L)}),Q(0,1.148,5.882,1.286,2.284,.085,"#6b412d:grain");for(let h of[-1,1])Q(h*.672,1.176,5.842,.091,2.351,.145,g),Q(h*.547,1.15,5.819,.105,2.263,.043,S);Q(0,2.345,5.842,1.44,.093,.149,g);for(let h of[.109,1.047,2.181])Q(0,h,5.819,1.015,.141,.04,S);for(let[h,x]of[[.581,.761],[1.618,.967]]){J(0,h,5.832,.965,.027,x,.016,"#885337:grain",0,Me);for(let _ of[-1,1])Q(.472*_,h,5.812,.023,x,.018,S)}q(0,1.594,5.798,.027,.046,E,Me),q(0,1.594,5.771,.014,.009,m,Me),J(.546,1.05,5.79,.084,.026,.267,.029,"#946839",0,Me),q(.546,1.107,5.762,.035,.042,E,Me),Le(.546,1.107,5.762,[[0,0,0],[0,0,-.045],[-.027,0,-.059],[-.181,0,-.059],[-.194,0,-.041]],.016,E),q(.546,.993,5.775,.021,.011,m,Me),de(-1.431,5.672,1.23,.433,.824),j(12,-1.486,.835,5.722,(h,x,_)=>{ye(h,x,_,.073,E,Me,0,.065);for(let y of[-1,1]){let P=h+.059*y;ye(P,x-.004,_-.052,.026,L,Me,0,.138),ye(P,x-.002,_-.08,.018,y===1?E:L,Me,0,.31),Q(P,x-.006,_-.139,.013,.008,.091,L);for(let G=0;G<3;G++)Q(P+.008,x-.006,_-.176+G*.012,.025-.005*(G%2),.008,.007,L)}}),d("pass",400,240,h=>{h.fillStyle="#175659",h.fillRect(0,0,400,240),h.fillStyle="#dfaf64",h.fillRect(0,153,400,23),h.fillStyle="#ffefd7",h.font="bold 41px Georgia",h.fillText("HALNVIK",25,73),h.font="24px monospace",h.fillText("TRANSIT",27,118);for(let x=0;x<53;x++)h.fillRect(25+3*x,193,1+p(),27);for(let x=1;x<=3;x++)h.beginPath(),h.arc(338,73,x*13,-.98,1),h.strokeStyle="#ffe2a6",h.lineWidth=4,h.stroke()}),j(13,-1.035,.827,5.557,(h,x,_)=>{J(h,x,_,.196,.006,.121,.009,R),Ve(h,x+.0035,_,.19,.114,"!#fff:pass",pt,-Me)}),Ve(0,.015,5.146,1.47,.944,"#fff:rug",0,-Me),We(-1.382,1.566,5.903,.993,.681,"view",pt),ee(1.46,0,5.31,1.61),et(1.46,5.31,.45,.45),ie(1.524,1.86,5.84,1.159,.156,.138,S);for(let h=0;h<5;h++)q(1.096+h*.21,1.84,5.73,.022,.15,E,Me);Fe("wash",0,0,0,()=>{J(-4.466,.508,4.994,.817,1.016,1.24,.047,"#d7e0da"),W(-4.466,4.994,.817,1.24),J(-4.466,1.029,4.994,.832,.028,1.254,.033,"#f1e9db"),q(-4.045,.47,4.994,.332,.05,m,0,Me),ye(-4.005,.47,4.994,.315,L,0,Me,.105),ye(-3.992,.47,4.994,.276,C,0,Me,.084),J(-4.042,.897,4.994,.045,.147,1.166,.021,"#a8b1b2"),Q(-4.014,.899,4.869,.017,.106,.54,m),q(-4.003,.898,5.257,.064,.043,C,0,Me),q(-3.979,.898,5.257,.056,.025,L,0,Me),ie(-3.965,.931,5.257,.005,.033,.006,m);for(let h=0;h<5;h++)ie(-4.053,.145+.014*h,5.405,.009,.006,.236,C)});function rt(h,x,_,y,P,G,re){J(h,x,_,y,P,G,.044,re,0,0,0,.028),Le(h,x,_,[[-y*.38,0,G*.5],[-y*.26,-.006,G*.5],[y*.38,0,G*.5]],.0033,"#b99a72")}j(14,-4.301,1.173,4.99,(h,x,_)=>{for(let y=0;y<3;y++)rt(h,x-.086+y*.087,_,.421,.087,.52,[R,C,"#455878"][y]+":cloth")});for(let h=0;h<3;h++){Q(-3.291,1.18+h*.424,4.137,1.256,.042,.224,S);for(let x=0;x<5;x++)Ye(-3.765+x*.229,1.201+h*.424,4.138,x+h)}W(4.396,4.986,.914,1.78),Fe("bath",0,0,0,()=>{he(4.396,0,4.986,[[0,0,0,.009],[.728,1.52,.177,.009],[.773,1.612,.21,.067],[.899,1.779,.236,.552],[.914,1.79,.24,.601],[.907,1.777,.238,.622],[.87,1.75,.232,.628],[.806,1.66,.22,.624],[.764,1.61,.216,.606],[.743,1.594,.208,.565],[.713,1.534,.202,.374],[.667,1.499,.196,.31],[.598,1.415,.178,.277],[0,0,0,.277]],"#e4edeb",0,0,0,12),q(4.54,.278,4.469,.052,.003,L),ye(4.54,.281,4.469,.037,m,Me,0,.159)}),Fe("water",4.396,.281,4.986,()=>J(4.396,.281,4.986,.733,.008,1.573,.207,"#79c1c7")),Fe("tap",0,0,0,()=>q(0,0,0,.011,1,"!#aceaf0")),Fe("faucet",0,0,0,()=>{Le(4.58,.611,4.16,[[0,0,0],[0,.209,0],[0,.271,.056],[0,.265,.182],[0,.216,.213]],.023,E),q(4.58,.641,4.16,.037,.069,E),q(4.58,.836,4.373,.028,.022,E);for(let h of[-1,1])q(4.58+h*.086,.635,4.16,.024,.049,E),q(4.58+h*.086,.665,4.16,.031,.023,b)}),ie(4.63,.994,5.755,.48,.052,.203,S);for(let h=0;h<3;h++){let x=4.463+h*.153;Se(x,1.02,5.74,[[0,0],[.051,0],[.059,.011],[.059,.162+h*.014],[.054,.185+h*.014],[.026,.206+h*.014],[.026,.229+h*.014],[0,.229+h*.014]],[b,R,U][h]),q(x,1.264+h*.014,5.74,.03,.032,E),ye(x,1.089,5.74,.0592,E,Me,0,.027)}ie(2.88,1.853,4.047,1.04,.034,.054,E),tt("hangingTowel",2.96,1.854,4.047,46,34,(h,x)=>[(h-.5)*.546,-x*.803+.013*fe(22*h),.031+.009*pe(h*27)+.013*pe(4*x)],"#427575:cloth");for(let h of[2.4,3.36])q(h,1.853,4.013,.028,.091,E,Me);ie(4.912,1.43,4.95,.034,2.58,1.939,"#789b99:tile"),de(3.424,5.68,.88,.405,.793),j(15,3.43,.963,5.673,(h,x,_)=>{for(let y=-1;y<=1;y++)rt(h,x-.006+y*.109,_,.526,.109,.328,(y===0?R:b)+":cloth")}),We(3.398,1.657,5.903,.76,.55,"print",pt),Fe("buttons",0,0,0,()=>{for(let h=0;h<6;h++)q(-3.998,.895,4.671+h*.074,.018,.02,h===3?"!#ffbe87":b,0,Me)}),Fe("linen",0,0,0,()=>{Q(-4.873,1.927,4.994,.075,.71,1.242,R);for(let h of[1.587,1.927,2.267])Q(-4.55,h,4.994,.589,.034,1.236,S);for(let h of[-1,1]){Q(-4.533,1.927,4.994+h*.613,.601,.636,.037,R);for(let _=0;_<2;_++)for(let y=0;y<2;y++)rt(-4.548,1.656+_*.34+y*.104,4.994+h*.283,.395,.103,.453,(y?b:R)+":cloth");let x="linen"+h;e.push(["linen",x,-h]),Fe(x,-4.203,1.927,4.994+h*.603,()=>{let _=4.994+h*.309;Q(-4.205,1.927,_,.043,.663,.605,R),Q(-4.181,1.927,_,.015,.565,.514,S),Le(-4.177,1.927,4.994+h*.089,[[0,-.077,0],[.041,-.06,0],[.041,.06,0],[0,.077,0]],.009,E)})}}),Fe("drum",-3.969,.49,4.994,()=>{for(let h=0;h<7;h++)_e(-3.963,.49+.168*Math.cos(h*.9),4.994+.168*Math.sin(h*.9),.048,.173,.181,[R,"#59515f","#858b92","#3a4969"][h%4]+":cloth",0,.9*h);ye(-3.928,.49,4.994,.261,"#777d84",0,Me,.038)});for(let h=0;h<2;h++)Q(-4.732,1.385+h*.535,-3.63,.346,.056,1.86,g),le(-4.71,1.413+h*.535,-2.86,15,Me,.11);ie(4.893,1.63,-3.29,.043,1.124,2.067,g);for(let h=0;h<6;h++){ie(4.855,1.593+h%3*.094,-4.085+h*.307,.017,.444,.269,b,0,(p()-.5)*.24),q(4.839,1.767+h%3*.094,-4.085+h*.307,.025,.017,U,0,Me);for(let x=0;x<4;x++)ie(4.84,1.54+h%3*.094+x*.05,-4.085+h*.307,.008,.009,.087+p()*.098,g)}for(let h=0;h<3;h++){q(1.61,.064+h*.128,-4.322,.064,.47,"#d7c299",0,Me),ye(1.61,.064+h*.128,-4.322,.066,U,0,Me);for(let x of[-1,1])q(1.61+x*.236,.064+h*.128,-4.322,.036,.004,g,0,Me),ye(1.61+x*.238,.064+h*.128,-4.322,.046,b,0,Me,.045)}for(let h=0;h<2;h++)ze(-3.52+h*.45,1.35,.34,.23,.475);ze(-2.578,1.36,.129,.288,.475),ze(3.057,2.38,.49,.5,.807),ze(2.62,1.618,.155,.16,.791),ze(2.628,1.92,.16,.16,.791),ze(3.2,1.42,.34,.35,.805),ze(-1.804,-4.33,.363,.245,.782),ze(-2.4,-4.246,.4,.19,.587),ze(6.09,.063,.99,.66,.892),ze(7.531,.037,.89,.643,.892);for(let h=0;h<5;h++)Le(1.096+h*.21,1.84,5.705,[[0,0,.074],[0,-.057,0],[0,-.149,0],[0,-.147,-.046],[0,-.108,-.052]],.009,E);Fe("gear",0,0,0,()=>{J(8.215,.913,.2,.208,.068,.207,.026,"#47444a"),q(8.215,.955,.2,.063,.029,m),q(8.215,.979,.2,.048,.03,U),Le(8.215,.915,.2,[[0,0,-.09],[0,0,-.33],[-.144,-.015,-.421],[-.435,0,-.421]],.009,m)}),ie(7.14,1.19,5.854,3.68,2.38,.118,C);for(let h=0;h<11;h++)ie(7.14,.116+h*.208,5.776,3.5,.191,.041,"#647075");de(7.134,.064,3.774,.928,.879,S),ie(7.125,1.724,-.473,3.591,1.419,.061,"#88513a");for(let h=0;h<13;h++)for(let x=0;x<37;x++)q(5.47+x*.091,1.161+h*.09,-.437,.011,.015,C,Me);for(let h=0;h<8;h++){let x=5.725+h*.153;Q(x,1.665,-.393,.037,.164+h*.053,.022,L),q(x,1.793+h*.026,-.426,.015,.082,E,Me),ye(x,1.793+h*.026,-.393,.047,L,0,0,.31),ye(x,1.539-h*.026,-.393,.049,L,0,0,.31)}for(let h=0;h<6;h++)q(8.017+h*.133,1.614,-.38,.016,.427,L),Se(8.017+h*.133,1.776,-.38,[[0,0],[.043,0],[.042,.022],[.031,.055],[.042,.151],[.04,.201],[.023,.216],[0,.218]],h%2?m:U);Q(8.344,1.816,-.4,.849,.023,.141,C),ie(7.12,2.368,-.257,3.48,.083,.237,"!#ffeda1"),me(7.12,2.24,-.19,1.73),ie(7.12,2.698,2.72,2.47,.125,.325,"!#e6f4ff"),j(16,6.097,1.064,.067,(h,x,_)=>{J(h,x-.068,_,.796,.233,.409,.024,"#973428"),J(h,x+.057,_,.803,.018,.411,.025,m),he(h,x,_,[[0,0,0,.066],[.802,.413,.023,.066],[.8,.41,.023,.131],[.773,.396,.026,.149],[.72,.321,.035,.181],[.708,.312,.032,.186],[0,0,0,.186]],"#bc4530");for(let y of[-1,1]){let P=h+.259*y;Q(P,x+.042,_+.211,.069,.119,.022,L),Q(P,x+.013,_+.225,.05,.066,.015,C),q(P,x+.064,_+.232,.012,.087,L,0,Me);for(let G of[-1,1])q(P+G*.019,x+.087,_+.225,.005,.006,m,Me)}Le(h,x+.186,_,[[-.156,0,0],[-.149,.074,0],[-.117,.094,0],[.117,.094,0],[.149,.074,0],[.156,0,0]],.017,m),q(h,x+.281,_,.026,.233,C,0,Me)});for(let h of[7.28,7.78]){J(h,.917,.037,.122,.076,.527,.018,m);for(let x of[-1,1])q(h,.986,.037+.183*x,.044,.116,L,0,Me)}j(17,7.531,1.224,.037,(h,x,_)=>{for(let y of[-1,1]){q(h+y*.254,x,_,.228,.033,m,0,Me),q(h+y*.276,x,_,.195,.015,L,0,Me),ye(h+y*.286,x,_,.176,C,0,Me,.039),q(h+y*.291,x,_,.102,.018,C,0,Me);for(let P=0;P<8;P++){let G=pt*P/4;q(h+y*.294,x+.146*fe(G),_+.146*pe(G),.014,.026,E,0,Me)}}q(h,x,_,.24,.51,"#646977",0,Me);for(let y=0;y<8;y++)q(h-.219+y*.062,x,_,.253,.023,L,0,Me);q(h,x,_,.074,.876,E,0,Me);for(let y of[-1,1])q(h+y*.438,x,_,.049,.004,m,0,Me),ye(h+y*.441,x,_,.063,L,0,Me,.057);for(let y=0;y<16;y++)ie(h+.31,x+.198*Math.sin(y*pt/8),_+.198*Math.cos(y*pt/8),.065,.047,.112,m,0,-y*pt/8);q(h+.307,x,_,.195,.058,"#514f4c",0,Me),ye(h+.34,x,_,.162,L,0,Me,.051),ye(h+.342,x,_,.102,m,0,Me,.078);for(let y=0;y<6;y++)q(h+.349,x+.131*Math.sin(y*pt/3),_+.131*Math.cos(y*pt/3),.014,.028,E,0,Me)}),W(8.86,3,.62,3.34);for(let h of[-1,1])for(let x of[-1,1])Q(8.86+h*.286,1.23,3+x*1.65,.042,2.46,.048,m);for(let h=0;h<5;h++){Q(8.86,.376+h*.493,3,.627,.068,3.33,C);for(let x=0;x<3;x++){let y=.584+h*.493,P=1.96+1.04*x;J(8.869,y,P,.503,.348,.917,.029,[R,S,g,C][(x+h)%4]),J(8.869,y+.17,P,.532,.034,.956,.035,"#5b5147"),Q(8.869-.259,y+.051,P,.022,.045,.243,m),Q(8.869-.26,y-.038,P,.022,.064,.145,b)}}for(let h=0;h<4;h++){let x=.009+h*.207;Se(5.75,x,5.112,[[.207,.002],[.324,.002],[.379,.014],[.411,.033],[.422,.057],[.422,.146],[.413,.174],[.386,.191],[.336,.201],[.207,.201],[.202,.184],[.202,.018],[.207,.002]],m);for(let _=0;_<3;_++)ye(5.75,x+.062+_*.038,5.112,.421,"#121219",Me,0,.011);ye(5.75,x+.2,5.112,.307,C,Me,0,.021)}et(5.75,5.112,.89,.89);function X(h){let x=new Nt;for(let[_,y]of h){let P=_.split("@")[0],G=new Pt;for(let[re,te,se]of[["position",y.pos,3],["color",y.rgb,3],["uv",y.uv,2]])G.setAttribute(re,new yt(te,se));G.setIndex(y.ix),c.has(P)||c.set(P,new Dn({vertexColors:!0,map:a[P]||null,opacity:P==="shade"?.66:1,transparent:P==="shade",depthWrite:P!=="shade"})),y.ranges.length&&(G.userData.ranges=y.ranges),x.add(new vt(G,c.get(P)))}return h.clear(),s.add(x),x}X(u[0]);for(let{name:h,x,y:_,z:y,g:P}of n){let G=new Nt;s.add(G),G.position.set(x,_,y);let re=X(P);G.add(re),re.position.set(-x,-_,-y),t[h]=G}t.water.visible=t.tea.visible=t.pour.visible=t.tap.visible=!1;for(let h of o){h.node=X(h.group);let x=new dn().setFromObject(h.node);h.center=x.getCenter(new O),h.size=x.getSize(new O).length()}for(let h of l.values())h.dispose();let Pe=t.tea.children[0].children[0];Pe.material=Pe.material.clone();let Ne=Pe.material.color;o[3].node.add(t.tea);let qe=new Nt;qe.position.set(7.531,1.224,.037),s.add(qe),qe.attach(o[17].node);let Ee=[];d("steam",64,64,h=>{let x=h.createRadialGradient(32,32,1,32,32,31);x.addColorStop(0,"#fff9e0ac"),x.addColorStop(1,"#ffffff00"),h.fillStyle=x,h.fillRect(0,0,64,64)});for(let h=0;h<14;h++){let x=new gi(new $n({map:a.steam,transparent:!0,opacity:.22,depthWrite:!1}));x.visible=!1,s.add(x),Ee.push(x)}let ge=new O;function $e(h,x){let{tv:_,hot:y,tilt:P,fill:G,flow:re,bath:te,running:se,angle:Ce,motor:Re}=h;a.screen.image!==_.panel&&(a.screen.image=_.panel,a.screen.generateMipmaps=!1,a.screen.minFilter=fn),h.frame!==a.screen.userData.frame&&(a.screen.needsUpdate=!0,a.screen.userData.frame=h.frame);for(let[Ke,ct,st]of e)t[ct].rotation.y=st*h[Ke]*1.51;t.drum.rotation.x=Ce,qe.rotation.x=Re,t.water.visible=te>.01,t.water.position.y=.285+te*.27,t.water.scale.set(.818+.182*te,1,.889+.111*te),t.tap.visible=se,t.tap.scale.y=.827-t.water.position.y,t.tap.position.set(4.58,(t.water.position.y+.827)/2,4.373);let xe=t.kettle;xe.rotation.z=P*.91,ge.set(-.232,.215,0).applyQuaternion(xe.quaternion),xe.position.set(3.21+P*(2.62-ge.x-3.21),.803+.212*P+.124*Math.sin(P*pt),1.42+.198*P),ge.add(xe.position),Ne.setRGB(...[[1,1,1],[.48,2.9,1.22],[1.14,1.69,1.05]][h.blend]);let Ze=.812+.089*G;t.tea.visible=G>.004,t.tea.position.y=Ze,t.tea.scale.x=t.tea.scale.z=.967+.061*G,t.pour.visible=re,t.pour.position.set(ge.x,(ge.y+Ze)/2,ge.z),t.pour.scale.y=Math.max(.001,ge.y-Ze),Ee.forEach((Ke,ct)=>{let st=(x*.78+ct*.149)%1,At=.052+st*.109;Ke.visible=y||G>.2,Ke.visible&&(G>.2&&!re?Ke.position.set(2.62,.92,1.618):Ke.position.copy(ge),Ke.position.x+=Math.sin(x*2.7+ct)*st*.059,Ke.position.y+=st*.294,Ke.scale.set(At*.73,At,1),Ke.material.opacity=(1-st)*.56)})}return{scene:s,anchors:i,objects:o,colliders:r,moving:t,animate:$e,dispose(){s.traverse(h=>{h.isMesh&&h.geometry.dispose(),h.isSprite&&h.material.dispose()}),Pe.material.dispose();for(let h of c.values())h.dispose();for(let h of Object.values(a))h.dispose()}}}function Pu(i,e,t){let n=new Ur,s=new Ue,r=[],o=new Map,a=i.moving,c=t.parentElement.querySelector(".hvAim"),l=new Map,u=[],f=[],p=null;function d(R,U,...z){let A=[];for(let w of z)w.traverse(N=>{if(!N.isMesh)return;let Z=N.material,K=Z.clone();K.color.copy(Z.color).multiplyScalar(1.32).add(new ht(.085,.052,.022)),r.push(N),l.set(N,{key:R,area:U}),A.push({m:N,base:Z,bright:K})});o.set(R,A)}i.objects.forEach((R,U)=>d(U,Ja[U][0],R.node)),d("tv",0,a.tv),d("game",0,a.game),d("tea",1,a.kettle);for(let[R,U]of[["linen",5],["pantry",1],["lind",2],["dahl",3]])d(R,U,a[R],a[R+"-1"],a[R+"1"]);d("gear",7,a.gear),d("wash",5,a.wash,a.drum,a.buttons),d("bath",6,a.bath,a.water,a.tap,a.faucet),i.scene.traverse(R=>{if(!R.isMesh||l.has(R)||R.material.transparent)return;let U=R.geometry;U.userData.ranges?f.push(U):u.push(R)});let v=new O,S=new O,g=new O,m=new O;function C(){for(let R of f){let U=R.attributes.position,z=R.index.array;for(let{bounds:A,first:w,end:N}of R.userData.ranges)if(n.ray.intersectBox(A,m)&&!(!A.containsPoint(e.position)&&m.distanceTo(e.position)>n.far)){for(let Z=w;Z<N;Z+=3)if(v.fromBufferAttribute(U,z[Z]),S.fromBufferAttribute(U,z[Z+1]),g.fromBufferAttribute(U,z[Z+2]),n.ray.intersectTriangle(v,S,g,!0,m)&&m.distanceTo(e.position)<n.far)return!0}}return!1}function E(R){if(p!==R){for(let{m:U,base:z}of o.get(p)||[])U.material=z;for(let{m:U,bright:z}of o.get(R)||[])U.material=z;p=R,t.classList.toggle("hit",R!=null),c?.classList.toggle("ready",R!=null)}}function b(R,U,z,A=!1){let w=t.clientWidth,N=t.clientHeight,Z=r.filter(ne=>{let oe=l.get(ne).area;if(z!==oe&&!(oe<2&&z<2))return!1;for(let Y=ne;Y;Y=Y.parent)if(!Y.visible)return!1;return!0}),K=(ne,oe)=>{n.setFromCamera(s.set(2*ne/w-1,1-2*oe/N),e),n.far=6.7;let Y=n.intersectObjects(Z,!1)[0];return!Y||(n.far=Y.distance-.009,C()||n.intersectObjects(u,!1).length)?null:l.get(Y.object).key},$=K(R,U);if($==null&&A){for(let ne of[6,13])for(let[oe,Y]of[[0,1],[0,-1],[1,0],[-1,0]])if($=K(R+oe*ne,U+Y*ne),$!=null)return $}return $}function L(R){return n.ray.origin.copy(e.position),n.ray.direction.subVectors(R,e.position),n.far=n.ray.direction.length()-.018,n.ray.direction.normalize(),C()}return{obscured:L,pick:b,set:E,get active(){return p},dispose(){E(null);for(let R of o.values())for(let{bright:U}of R)U.dispose()}}}function Lu({canvas:i,stick:e,knob:t,points:n,targets:s=[],markers:r=[],onUse:o,onRoom:a,onFind:c,onPlan:l,onLost:u}){let f=new Mn({canvas:i,antialias:!0,alpha:!1,powerPreference:"low-power"}),p=Iu(),d=new Dt(63,1,.028,40),v=new qt;v.background=new ht("#26201e");let S=new Dt(34,1,.005,30),g=new Nt;v.add(g);let m=new Set,C=new AbortController,E=C.signal,b=(_,y,P)=>_.addEventListener(y,P,{signal:E}),L,R,U=-1,z,A,w,N,Z=0,K=0,$=-1,ne=!1,oe=0,Y=0,V=!0,ie=!1,_e={tv:[-3.39,1.37,.72,-3.39,1.37,-.78,2.13,1.28],tea:[2.46,1.61,2.56,2.89,1.015,1.68,1.24,1.14],pantry:[3.77,.91,.887,3.77,.48,-.22,1.77,1.34],lind:[-3.91,1.44,-3.48,-3.91,1.16,-1.7,2.28,2.54],dahl:[3.91,1.44,-3.48,3.91,1.16,-1.7,2.28,2.54],linen:[-2.84,1.79,4.994,-4.2,1.935,4.994,1.94,1.16],wash:[-2.85,.89,4.994,-4.04,.55,4.994,1.66,1.27],bath:[3.11,1.91,5.25,4.37,.47,4.94,2.36,1.78],gear:[8.54,1.67,1.17,7.53,1.14,.035,1.58,1.04]};_e.game=_e.tv;let q="",ye=0,Ve=0,et=0,ze=0,W=0,j=0,me=new Dt(45,1,.024,32),pe=new O,fe=Pu(p,d,i),De=i.parentElement,ot=.75,F=null,ce=!1,he=-1/0,J=!1,Q=()=>document.pointerLockElement===i,Ie=()=>!ie&&!ne&&!q&&$<0,be=matchMedia("(display-mode: fullscreen)"),we=()=>document.fullscreenElement===De||be.matches||window.fullScreen===!0,tt=!1,He=!1,I=()=>Q()||He&&Ie();function T(){!He||!Ie()||(De.classList.add("isLocked"),We())}function ee(){let _=we();tt!==_&&(tt=He=_,tt?T():ae())}function le(_){return _.code!=="F11"&&_.key!=="F11"?!1:_.repeat?(_.preventDefault(),!0):(document.fullscreenElement===De?(_.preventDefault(),He=!1,ae(),document.exitFullscreen().catch(()=>{})):!we()&&document.fullscreenEnabled&&De.requestFullscreen&&(_.preventDefault(),He=!0,T(),De.requestFullscreen().catch(()=>{!ie&&!we()&&(He=!1,ae())})),!0)}b(document,"fullscreenchange",ee),b(be,"change",ee),b(window,"resize",ee);function de(){F=null,fe.set(null),V=!0}function ae(){J=!1,Q()&&document.exitPointerLock(),De.classList.remove("isLocked"),de(),X()}function We(){if(!(!Ie()||J||Q()||!i.requestPointerLock)){J=!0,X();try{i.requestPointerLock()?.catch(()=>{J=!1})}catch{J=!1}}}b(document,"pointerlockerror",()=>{J=!1}),b(document,"pointerlockchange",()=>{if(Q()){if(!J||!Ie()){ae();return}J=!1,De.classList.add("isLocked")}else De.classList.contains("isLocked")&&(He=!1),he=performance.now(),De.classList.remove("isLocked");de(),X()});function Se(_,y,P=!1){let G=(P?.0048:.00255)*ot;z+=_*G,A=zs.clamp(A-y*G,-1.34,1.25),V=!0}b(document,"mousemove",_=>{I()&&Ie()&&(Q()||_.target===i)&&Se(_.movementX,_.movementY)});let Le=p.objects.map((_,y)=>({key:y,r:Ja[y][0],pos:_.center,el:n[y]}));s.forEach(({k:_,r:y},P)=>Le.push({key:_,r:y,pos:p.anchors[_],el:r[P]}));let Fe=new O,ve=null;function Be(){let _=i.clientWidth,y=i.clientHeight,P=[];ve=null;for(let G of Le){let{el:re,r:te,pos:se}=G;if(te!==U&&!(te<2&&U<2)){re.hidden=!0;continue}Fe.copy(se).project(d);let Ce=(Fe.x+1)*_/2,Re=(1-Fe.y)*y/2;if(Fe.z<0||Fe.z>1||Ce<14||Ce>_-14||Re<66||Re>y-15||fe.obscured(se)){re.hidden=!0;continue}G.left=Ce,G.top=Re,G.compact=!1;for(let xe of P)Math.hypot(xe.left-Ce,xe.top-Re)<44&&(G.compact=xe.compact=!0);P.push(G)}for(let{el:G,key:re,left:te,top:se,compact:Ce}of P)G.style.transform="translate("+te+"px,"+se+"px) translate(-50%,-50%)",G.classList.toggle("compact",Ce),G.hidden=!1,Math.hypot(te-_/2,se-y/2)<=(Ce?12:18)&&(ve=re)}function Ye(_,y,P=!1){return _==null&&ve!=null?ve:fe.pick(_??i.clientWidth/2,y??i.clientHeight/2,U,P)}function Je(_){_!=null&&(ae(),typeof _=="number"?c(_):o(_))}function ke(){return Le.find(({el:_})=>!_.hidden&&_.matches(":hover,:focus-visible"))?.key}function rt(){ce=!1;let _=I()?Ye():F?Ye(...F):null;for(let y of Le)y.el.classList.toggle("aimed",y.key===_);return _!==fe.active?(fe.set(_),!0):!1}function X(){m.clear(),ye=Ve=et=ze=W=j=0,w=null,N=null,Z=K=0,t.style.transform=""}function Pe(){let _=i.clientWidth,y=i.clientHeight;!_||!y||(f.setPixelRatio(Math.min(1.7,devicePixelRatio,Math.sqrt(235e4/(_*y)))),f.setSize(_,y,!1),d.aspect=S.aspect=_/y,d.fov=Math.max(57,Math.min(80,76-12*d.aspect)),d.updateProjectionMatrix(),S.updateProjectionMatrix(),V=!0)}let Ne=new ResizeObserver(Pe);Ne.observe(i);function qe(_){U=-1,[L,R,z]=xc[_].slice(6),A=_===4?-.28:_===6?-.37:_===5?-.29:-.185,V=!0,X(),ge()}function Ee(_,y){return!p.colliders.some(([P,G,re,te])=>_>P-.175&&_<re+.175&&y>G-.175&&y<te+.175)}function ge(){if(q){let[y,P,G,re,te,se,Ce,Re]=_e[q];me.position.set(y,P,G),me.lookAt(re,te,se);let xe=me.position.distanceTo(pe.set(re,te,se));me.aspect=d.aspect,me.fov=360/Math.PI*Math.atan(Math.max(Ce/me.aspect,Re)*.5/xe),me.updateProjectionMatrix(),f.render(p.scene,me);return}if($>=0){let y=p.objects[$],P=y.size*1.89/Math.min(1,S.aspect);S.position.set(0,0,P),f.render(v,S);return}d.rotation.set(A,-z,0,"YXZ"),d.position.set(L,1.56,R),d.updateMatrixWorld();let _=Za(L,R);U!==_&&(U=_,a(U)),l(L,R,z),p.scene.updateMatrixWorld(),Be(),rt(),f.render(p.scene,d)}function $e(_){if(ie)return;oe=requestAnimationFrame($e);let y=Math.min(.055,(_-Y)/1e3);if(Y=_,ne||document.hidden)return;let P=Re=>Number(m.has(Re));if(q){V&&(V=!1,ge());return}let G=1-Math.exp(-y*12),re=1-Math.exp(-y*18),te=(Re,xe)=>Math.abs(xe-Re)<.002?xe:Re+(xe-Re)*G;et=te(et,P("ArrowRight")-P("ArrowLeft")),ze=te(ze,P("ArrowUp")-P("ArrowDown"));let se=et*y*1.17+W*re,Ce=ze*y*.94+j*re;if(W=Math.abs(W)<25e-5?0:W*(1-re),j=Math.abs(j)<25e-5?0:j*(1-re),(se||Ce)&&($<0?(z+=se,A=zs.clamp(A+Ce,-1.34,1.25)):(g.rotation.y+=se,g.rotation.x+=Ce),V=!0),$===-1){let Re=Z+P("KeyD")-P("KeyA"),xe=-K+P("KeyW")-P("KeyS"),Ze=Math.max(1,Math.hypot(Re,xe));if(ye=te(ye,Re/Ze),Ve=te(Ve,xe/Ze),ye||Ve){let Ke=y*1.63,ct=L+(ye*Math.cos(z)+Ve*Math.sin(z))*Ke,st=R+(ye*Math.sin(z)-Ve*Math.cos(z))*Ke;Ee(ct,R)&&(L=ct),Ee(L,st)&&(R=st),V=!0}}V?(V=!1,ge()):ce&&$<0&&rt()&&f.render(p.scene,d)}function h(_){if($=_,X(),V=!0,g.clear(),$<0)return;let y=p.objects[$],P=y.node.clone();P.position.copy(y.center).negate(),g.add(P),g.rotation.set([1,9,11,12,13].includes($)?1.21:$===3?.79:.48,$===3?1.13:-.38,0,"XYZ")}b(window,"blur",()=>{He=!1,ae()}),b(window,"keydown",_=>{if(!(_.metaKey||_.altKey||_.ctrlKey||le(_)||q||ne)){if(_.code==="KeyM"&&$<0&&!_.repeat){_.preventDefault(),I()?(He=!1,ae()):(He=tt,We());return}if(_.code==="Escape"&&I()){_.preventDefault(),He=!1,ae();return}He&&!Q()&&!_.repeat&&$<0&&We(),["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(_.code)&&(m.add(_.code),_.preventDefault()),_.code==="KeyE"&&!_.repeat&&$<0&&(_.preventDefault(),Je(I()?Ye():ke()??fe.active??Ye()))}}),b(window,"keyup",_=>m.delete(_.code)),b(i,"pointerdown",_=>{if(!(q||w||ne||_.button!==0)){if(I()){$<0&&Je(Ye());return}w={x:_.clientX,y:_.clientY,id:_.pointerId,moved:0},i.setPointerCapture(_.pointerId)}}),b(i,"pointermove",_=>{if(I()||ne||q)return;if(!w){_.pointerType==="mouse"&&$<0&&(F=[_.offsetX,_.offsetY],ce=!0);return}if(w.id!==_.pointerId)return;let y=_.clientX-w.x,P=_.clientY-w.y;w.x=_.clientX,w.y=_.clientY,w.moved+=Math.hypot(y,P),$>=0?(W+=y*.008,j+=P*.008,V=!0):(F=null,Se(y,P,_.pointerType!=="mouse"))}),b(i,"pointerleave",()=>{Q()||(F=null,ce=!0)}),b(i,"pointerup",_=>{if(w?.id!==_.pointerId)return;let y=w.moved;if(w=null,y>6||!Ie()||Q())return;let P=i.getBoundingClientRect(),G=Ye(_.clientX-P.left,_.clientY-P.top,_.pointerType!=="mouse");G!=null&&Je(G)}),b(i,"lostpointercapture",()=>w=null);function x(_){if(N!==_.pointerId)return;let y=e.getBoundingClientRect(),P=_.clientX-y.left-y.width/2,G=_.clientY-y.top-y.height/2,re=Math.max(y.width*.32,Math.hypot(P,G)),te=Math.hypot(P,G)/re,se=Math.max(0,(te-.11)/.89)**1.37/Math.max(.01,te);Z=P/re*se,K=G/re*se,t.style.transform="translate("+P/re*y.width*.32+"px,"+G/re*y.width*.32+"px)"}return b(e,"pointerdown",_=>{N==null&&(N=_.pointerId,e.setPointerCapture(N),x(_))}),b(e,"pointermove",x),b(e,"lostpointercapture",()=>{N=null,Z=K=0,t.style.transform=""}),b(i,"webglcontextlost",u),Pe(),qe(0),ee(),oe=requestAnimationFrame($e),{teleport:qe,inspect:h,resume:T,capture(){He=tt,We()},release:ae,speed(_){ot=_},escape(){return I()?(He=!1,ae(),!0):performance.now()-he<180},use(_){X(),q=_,Pe(),V=!0},paint(_){p.animate(_),V=!0},freeze(_){ne=_,X(),V=!0},dispose(){ie=!0,He=!1,ae(),document.fullscreenElement===De&&document.exitFullscreen().catch(()=>{}),fe.dispose(),cancelAnimationFrame(oe),C.abort(),Ne.disconnect(),p.dispose(),f.dispose(),f.forceContextLoss()}}}window.archiveGraphics={walk:Lu,rig:Au,makeStage:bu,brassKey:_c,den:Eu};})();
