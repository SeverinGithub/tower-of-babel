(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ed="188",Hx=0,U0=1,Vx=2,Yo=1,Wx=2,Ho=3,Jr=0,ui=1,Vn=2,Hr=0,Ko=1,jc=2,F0=3,O0=4,Xx=5,Ga=100,$x=101,Zx=102,qx=103,Yx=104,Kx=200,Jx=201,Qx=202,jx=203,qm=204,Ym=205,ev=206,tv=207,nv=208,iv=209,sv=210,rv=211,av=212,ov=213,lv=214,cf=0,hf=1,uf=2,cl=3,ff=4,df=5,pf=6,mf=7,Ch=0,cv=1,hv=2,Hs=0,Km=1,Jm=2,Qm=3,jm=4,eg=5,tg=6,ng=7,ig=300,Mr=301,Qr=302,Cc=303,Pc=304,qa=1e3,Us=1001,gf=1002,dn=1003,Yh=1004,z0=1005,Xn=1006,uv=1007,yr=1008,wi=1009,sg=1010,rg=1011,hl=1012,Td=1013,xs=1014,xi=1015,qi=1016,Ad=1017,Rd=1018,Ya=1020,ag=35902,og=35899,lg=1021,cg=1022,fs=1023,qs=1026,ks=1027,Cd=1028,Pd=1029,jr=1030,Ld=1031,Id=1033,Lc=33776,Ic=33777,kc=33778,Dc=33779,xf=35840,vf=35841,_f=35842,Mf=35843,yf=36196,Sf=37492,bf=37496,wf=37488,Ef=37489,eh=37490,Tf=37491,Af=37808,Rf=37809,Cf=37810,Pf=37811,Lf=37812,If=37813,kf=37814,Df=37815,Nf=37816,Uf=37817,Ff=37818,Of=37819,zf=37820,Bf=37821,Gf=36492,Hf=36494,Vf=36495,Wf=36283,Xf=36284,th=36285,$f=36286,fv=3200,nh=0,dv=1,pr="",On="srgb",ih="srgb-linear",sh="linear",Nt="srgb",Kh=7680,pv=519,mv=512,gv=513,xv=514,hg=515,vv=516,_v=517,ug=518,fg=519,dg=35044,Mv=35048,B0="300 es",Xi=2e3,ul=2001;function yv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sv(){const n=rh("canvas");return n.style.display="block",n}const G0={};function ah(...n){const e="THREE."+n.shift();console.log(e,...n)}function pg(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=pg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=pg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fs(...n){const e=n.join(" ");e in G0||(G0[e]=!0,je(...n))}function bv(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const wv={[cf]:cf,[uf]:pf,[ff]:ff,[cl]:df,[hf]:hf,[pf]:uf,[mf]:mf,[df]:cl};class la{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let H0=1234567;const Jo=Math.PI/180,fl=180/Math.PI;function js(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function kd(n,e){return(n%e+e)%e}function Ev(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Tv(n,e,t){return n!==e?(t-n)/(e-n):0}function Qo(n,e,t){return(1-t)*n+t*e}function Av(n,e,t,i){return Qo(n,e,1-Math.exp(-t*i))}function Rv(n,e=1){return e-Math.abs(kd(n,e*2)-e)}function Cv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Iv(n,e){return n+Math.random()*(e-n)}function kv(n){return n*(.5-Math.random())}function Dv(n){n!==void 0&&(H0=n);let e=H0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nv(n){return n*Jo}function Uv(n){return n*fl}function Fv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ov(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function oh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zv(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Bv={DEG2RAD:Jo,RAD2DEG:fl,generateUUID:js,clamp:ft,euclideanModulo:kd,mapLinear:Ev,inverseLerp:Tv,lerp:Qo,damp:Av,pingpong:Rv,smoothstep:Cv,smootherstep:Pv,randInt:Lv,randFloat:Iv,randFloatSpread:kv,seededRandom:Dv,degToRad:Nv,radToDeg:Uv,isPowerOfTwo:Fv,ceilPowerOfTwo:Ov,floorPowerOfTwo:oh,setQuaternionFromProperEuler:zv,normalize:Nd,denormalize:Dd};class ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ys{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const _=Math.acos(g),E=Math.sin(_);m=Math.sin(m*_)/E,o=Math.sin(o*_)/E,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(V0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(V0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jh=new L,V0=new ys;class at{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],E=s[4],M=s[7],T=s[2],w=s[5],v=s[8];return r[0]=a*x+o*_+l*T,r[3]=a*g+o*E+l*w,r[6]=a*m+o*M+l*v,r[1]=c*x+h*_+u*T,r[4]=c*g+h*E+u*w,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+p*T,r[5]=f*g+d*E+p*w,r[8]=f*m+d*M+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qh=new at,W0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gv(){const n={enabled:!0,workingColorSpace:ih,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=$a(s.r),s.g=$a(s.g),s.b=$a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pr?sh:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ih]:{primaries:e,whitePoint:i,transfer:sh,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}const bt=Gv();function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ma;class Hv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ma===void 0&&(ma=rh("canvas")),ma.width=e.width,ma.height=e.height;const s=ma.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ma}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rh("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vv=0;class Ud{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Wv=0;const eu=new L;class ei extends la{constructor(e=ei.DEFAULT_IMAGE,t=ei.DEFAULT_MAPPING,i=Us,s=Us,r=Xn,a=yr,o=fs,l=wi,c=ei.DEFAULT_ANISOTROPY,h=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=js(),this.name="",this.source=new Ud(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qa:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case gf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qa:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case gf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=ig;ei.DEFAULT_ANISOTROPY=1;class on{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ft(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(d+1)/2,T=(m+1)/2,w=(h+f)/4,v=(u+x)/4,S=(p+g)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=v/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xv extends la{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ud(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends Xv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fd extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $v extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Rt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zv,e,qv)}lookAt(e,t,i){const s=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),nr.crossVectors(i,Mi),nr.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),nr.crossVectors(i,Mi)),nr.normalize(),Nl.crossVectors(Mi,nr),s[0]=nr.x,s[4]=Nl.x,s[8]=Mi.x,s[1]=nr.y,s[5]=Nl.y,s[9]=Mi.y,s[2]=nr.z,s[6]=Nl.z,s[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],E=i[7],M=i[11],T=i[15],w=s[0],v=s[4],S=s[8],C=s[12],R=s[1],N=s[5],U=s[9],D=s[13],F=s[2],H=s[6],$=s[10],G=s[14],j=s[3],W=s[7],te=s[11],xe=s[15];return r[0]=a*w+o*R+l*F+c*j,r[4]=a*v+o*N+l*H+c*W,r[8]=a*S+o*U+l*$+c*te,r[12]=a*C+o*D+l*G+c*xe,r[1]=h*w+u*R+f*F+d*j,r[5]=h*v+u*N+f*H+d*W,r[9]=h*S+u*U+f*$+d*te,r[13]=h*C+u*D+f*G+d*xe,r[2]=p*w+x*R+g*F+m*j,r[6]=p*v+x*N+g*H+m*W,r[10]=p*S+x*U+g*$+m*te,r[14]=p*C+x*D+g*G+m*xe,r[3]=_*w+E*R+M*F+T*j,r[7]=_*v+E*N+M*H+T*W,r[11]=_*S+E*U+M*$+T*te,r[15]=_*C+E*D+M*G+T*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*d-c*f,E=o*d-c*u,M=o*f-l*u,T=a*d-c*h,w=a*f-l*h,v=a*u-o*h;return t*(x*_-g*E+m*M)-i*(p*_-g*T+m*w)+s*(p*E-x*T+m*v)-r*(p*M-x*w+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-i*a,E=t*l-s*a,M=t*c-r*a,T=i*l-s*o,w=i*c-r*o,v=s*c-r*l,S=h*x-u*p,C=h*g-f*p,R=h*m-d*p,N=u*g-f*x,U=u*m-d*x,D=f*m-d*g,F=_*D-E*U+M*N+T*R-w*C+v*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/F;return e[0]=(o*D-l*U+c*N)*H,e[1]=(s*U-i*D-r*N)*H,e[2]=(x*v-g*w+m*T)*H,e[3]=(f*w-u*v-d*T)*H,e[4]=(l*R-a*D-c*C)*H,e[5]=(t*D-s*R+r*C)*H,e[6]=(g*M-p*v-m*E)*H,e[7]=(h*v-f*M+d*E)*H,e[8]=(a*U-o*R+c*S)*H,e[9]=(i*R-t*U-r*S)*H,e[10]=(p*w-x*M+m*_)*H,e[11]=(u*M-h*w-d*_)*H,e[12]=(o*C-a*N-l*S)*H,e[13]=(t*N-i*C+s*S)*H,e[14]=(x*E-p*T-g*_)*H,e[15]=(h*T-u*E+f*_)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,_=l*c,E=l*h,M=l*u,T=i.x,w=i.y,v=i.z;return s[0]=(1-(x+m))*T,s[1]=(d+M)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+E)*v,s[9]=(g-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ga.set(s[0],s[1],s[2]).length();const o=ga.set(s[4],s[5],s[6]).length(),l=ga.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zi.copy(this);const c=1/a,h=1/o,u=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,t.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Xi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Xi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ul)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xi,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Xi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ul)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ga=new L,zi=new Rt,Zv=new L(0,0,0),qv=new L(1,1,1),nr=new L,Nl=new L,Mi=new L,$0=new Rt,Z0=new ys;class vs{constructor(e=0,t=0,i=0,s=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $0.makeRotationFromQuaternion(e),this.setFromRotationMatrix($0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";class mg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yv=0;const q0=new L,xa=new ys,ws=new Rt,Ul=new L,yo=new L,Kv=new L,Jv=new ys,Y0=new L(1,0,0),K0=new L(0,1,0),J0=new L(0,0,1),Q0={type:"added"},Qv={type:"removed"},va={type:"childadded",child:null},tu={type:"childremoved",child:null};let nu=!0,iu=!0;class qt extends la{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new L,t=new vs,i=new ys,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new at}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new mg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(Y0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(J0,e)}translateOnAxis(e,t){return q0.copy(e).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Y0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(J0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(yo,Ul,this.up):ws.lookAt(Ul,yo,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),xa.setFromRotationMatrix(ws),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q0),va.child=e,this.dispatchEvent(va),va.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qv),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q0),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,Kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}}qt.DEFAULT_UP=new L(0,1,0);class Vt extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jv={type:"move"};class su{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ru(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=kd(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ru(a,r,e+1/3),this.g=ru(a,r,e),this.b=ru(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){const i=gg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return bt.workingToColorSpace(Jn.copy(this),e),Math.round(ft(Jn.r*255,0,255))*65536+Math.round(ft(Jn.g*255,0,255))*256+Math.round(ft(Jn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Jn.copy(this),t);const i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=On){bt.workingToColorSpace(Jn.copy(this),e);const t=Jn.r,i=Jn.g,s=Jn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Cr),Bi.s===0&&(Bi.h=Cr.h),Cr.s===0&&(Cr.h=Bi.h);const i=Qo(Bi.h,Cr.h,t),s=Qo(Bi.s,Cr.s,t),r=Qo(Bi.l,Cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new Le;Le.NAMES=gg;class Od{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new Od(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xg extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gi=new L,Es=new L,au=new L,Ts=new L,_a=new L,Ma=new L,j0=new L,ou=new L,lu=new L,cu=new L,hu=new on,uu=new on,fu=new on;class Ds{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gi.subVectors(e,t),s.cross(Gi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gi.subVectors(s,t),Es.subVectors(i,t),au.subVectors(e,t);const a=Gi.dot(Gi),o=Gi.dot(Es),l=Gi.dot(au),c=Es.dot(Es),h=Es.dot(au),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(a,Ts.y),l.addScaledVector(o,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(e,t,i,s){return Gi.subVectors(i,t),Es.subVectors(e,t),Gi.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Gi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ds.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ds.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Ds.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Ds.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ds.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;_a.subVectors(s,i),Ma.subVectors(r,i),ou.subVectors(e,i);const l=_a.dot(ou),c=Ma.dot(ou);if(l<=0&&c<=0)return t.copy(i);lu.subVectors(e,s);const h=_a.dot(lu),u=Ma.dot(lu);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(_a,a);cu.subVectors(e,r);const d=_a.dot(cu),p=Ma.dot(cu);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ma,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return j0.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(j0,o);const m=1/(g+x+f);return a=x*m,o=f*m,t.copy(i).addScaledVector(_a,a).addScaledVector(Ma,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class er{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(So),Ol.subVectors(this.max,So),ya.subVectors(e.a,So),Sa.subVectors(e.b,So),ba.subVectors(e.c,So),!du(e_,ya,Sa,ba,Ol)))return!1;ir.subVectors(Sa,ya),sr.subVectors(ba,Sa),Pr.subVectors(ya,ba);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Pr.z,Pr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Pr.z,0,-Pr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Pr.y,Pr.x,0];return du(t,ya,Sa,ba,Ol)?(zl.crossVectors(ir,sr),t=[zl.x,zl.y,zl.z],du(t,ya,Sa,ba,Ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const As=[new L,new L,new L,new L,new L,new L,new L,new L],Hi=new L,Fl=new er,ya=new L,Sa=new L,ba=new L,ir=new L,sr=new L,Pr=new L,So=new L,Ol=new L,zl=new L,Lr=new L,e_=[1,0,0,0,1,0,0,0,1];function du(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Lr.fromArray(n,r);const o=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yn=new L,Bl=new ne;let t_=0;class Zn extends la{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dg,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?Ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}}class vg extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _g extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const n_=new er,bo=new L,pu=new L;class co{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):n_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);const t=bo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(pu)),this.expandByPoint(bo.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let i_=0;const Ri=new Rt,mu=new qt,wa=new L,yi=new er,wo=new er,es=new L,Gl=new L,Hl=new L;class mn extends la{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yv(e)?_g:vg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,yi.min),Hl.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Hl)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Gl.addVectors(yi.min,wo.min),Hl.addVectors(yi.max,wo.max),yi.expandByPoint(Gl),yi.expandByPoint(Hl)):(yi.expandByPoint(wo.min),yi.expandByPoint(wo.max))}yi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)es.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(es));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)es.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(e,c),es.add(wa)),s=Math.max(s,i.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;const h=new L,u=new L,f=new L,d=new ne,p=new ne,x=new ne,g=new L,m=new L;function _(C,R,N){c[C]=c[R]=c[N]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[C].add(g),o[R].add(g),o[N].add(g),l[C].add(m),l[R].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){const N=E[C],U=N.start,D=N.count;for(let F=U,H=Math.min(e.count,U+D);F<H;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new L,T=new L,w=new L,v=new L;function S(C){w.fromBufferAttribute(s,C),v.copy(w);const R=o[C];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,R);const U=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)es.fromBufferAttribute(e,t),es.normalize(),e.setXYZ(t,es.x,es.y,es.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Zn(f,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class s_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dg,this.updateRanges=[],this.version=0,this.uuid=js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ep(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const si=new L;class lh{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ah("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new lh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ah("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}}const gu=new L,r_=new L,a_=new at;class cr{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=gu.subVectors(i,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||a_.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let o_=0;class ca extends la{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Ko,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qm,this.blendDst=Ym,this.blendEquation=Ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kh,this.stencilZFail=Kh,this.stencilZPass=Kh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zd extends ca{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ea;const Eo=new L,Ta=new L,Aa=new L,Ra=new ne,To=new ne,Mg=new Rt,Vl=new L,Ao=new L,Wl=new L,tp=new ne,xu=new ne,np=new ne;class yg extends qt{constructor(e=new zd){if(super(),this.isSprite=!0,this.type="Sprite",Ea===void 0){Ea=new mn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new s_(t,5);Ea.setIndex([0,1,2,0,2,3]),Ea.setAttribute("position",new lh(i,3,0,!1)),Ea.setAttribute("uv",new lh(i,2,3,!1))}this.geometry=Ea,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),Mg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Xl(Vl.set(-.5,-.5,0),Aa,a,Ta,s,r),Xl(Ao.set(.5,-.5,0),Aa,a,Ta,s,r),Xl(Wl.set(.5,.5,0),Aa,a,Ta,s,r),tp.set(0,0),xu.set(1,0),np.set(1,1);let o=e.ray.intersectTriangle(Vl,Ao,Wl,!1,Eo);if(o===null&&(Xl(Ao.set(-.5,.5,0),Aa,a,Ta,s,r),xu.set(0,1),o=e.ray.intersectTriangle(Vl,Wl,Ao,!1,Eo),o===null))return;const l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:Ds.getInterpolation(Eo,Vl,Ao,Wl,tp,xu,np,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Xl(n,e,t,i,s,r){Ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(To.x=r*Ra.x-s*Ra.y,To.y=s*Ra.x+r*Ra.y):To.copy(Ra),n.copy(e),n.x+=To.x,n.y+=To.y,n.applyMatrix4(Mg)}const Rs=new L,vu=new L,$l=new L,Zl=new L;class l_{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vu.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(vu);const r=e.distanceTo(t)*.5,a=-this.direction.dot($l),o=Zl.dot(this.direction),l=-Zl.dot($l),c=Zl.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector($l,f),d}intersectSphere(e,t){if(e.radius<0)return null;Rs.subVectors(e.center,this.origin);const i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,_=i.y-a.y,E=i.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h);let v,S,C,R,N,U,D,F,H,$,G,j;if(M>=T&&M>=w?(C=l,U=u,H=p,j=m,l>=0?(v=c,S=h,R=f,N=d,D=x,F=g,$=_,G=E):(v=h,S=c,R=d,N=f,D=g,F=x,$=E,G=_)):T>=w?(C=c,U=f,H=x,j=_,c>=0?(v=h,S=l,R=d,N=u,D=g,F=p,$=E,G=m):(v=l,S=h,R=u,N=d,D=p,F=g,$=m,G=E)):(C=h,U=d,H=g,j=E,h>=0?(v=l,S=c,R=u,N=f,D=p,F=x,$=m,G=_):(v=c,S=l,R=f,N=u,D=x,F=p,$=_,G=m)),C===0)return null;const W=v/C,te=S/C,xe=1/C,Pe=R-W*U,tt=N-te*U,Z=D-W*H,be=F-te*H,ke=$-W*j,Ve=G-te*j,we=ke*be-Ve*Z,We=Pe*Ve-tt*ke,Yt=Z*tt-be*Pe;if(s){if(we<0||We<0||Yt<0)return null}else if((we<0||We<0||Yt<0)&&(we>0||We>0||Yt>0))return null;const Ze=we+We+Yt;if(Ze===0)return null;const pt=xe*(we*U+We*H+Yt*j);return(Ze>0?pt<0:pt>0)?null:this.at(pt/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wn extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ip=new Rt,Ir=new l_,ql=new co,sp=new L,Yl=new L,Kl=new L,Jl=new L,rp=new L,ap=new L,op=new L,Ql=new ne,jl=new ne,ec=new ne,_u=new on,tc=new on,lp=new L,nc=new L;class et extends qt{constructor(e=new mn,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){tc.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(_u.fromBufferAttribute(a[c],t),o?tc.addScaledVector(_u,u):tc.addScaledVector(_u.sub(i),u))}i.add(tc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(ql.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(ql,sp)===null||Ir.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=E;M<T;M+=3){const w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=ic(this,m,e,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const _=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=ic(this,a,e,i,c,h,u,_,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=E;M<T;M+=3){const w=M,v=M+1,S=M+2;s=ic(this,m,e,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const _=g,E=g+1,M=g+2;s=ic(this,a,e,i,c,h,u,_,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function c_(n,e,t,i,s,r,a,o){let l;if(e.side===ui?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Jr,o),l===null)return null;nc.copy(o),nc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(nc);return c<t.near||c>t.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Yl),n.getVertexAttribute("position",l,Kl),n.getVertexAttribute("position",c,Jl);const h=c_(n,e,t,i,Yl,Kl,Jl,lp);if(h){const u=new L;Ds.getBarycoord(lp,Yl,Kl,Jl,u),s&&(n.getVertexAttribute("uv",o,Ql),n.getVertexAttribute("uv",l,jl),n.getVertexAttribute("uv",c,ec),h.uv=new ne().addScaledVector(Ql,u.x).addScaledVector(jl,u.y).addScaledVector(ec,u.z)),r&&(n.getVertexAttribute("uv1",o,Ql),n.getVertexAttribute("uv1",l,jl),n.getVertexAttribute("uv1",c,ec),h.uv1=new ne().addScaledVector(Ql,u.x).addScaledVector(jl,u.y).addScaledVector(ec,u.z)),a&&(n.getVertexAttribute("normal",o,rp),n.getVertexAttribute("normal",l,ap),n.getVertexAttribute("normal",c,op),h.normal=new L().addScaledVector(rp,u.x).addScaledVector(ap,u.y).addScaledVector(op,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};Ds.getNormal(Yl,Kl,Jl,f.normal),h.face=f,h.barycoord=u}return h}class Sg extends ei{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dn,h=dn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cp extends Zn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ca=new Rt,hp=new Rt,sc=[],up=new er,h_=new Rt,Ro=new et,Co=new co;class $t extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),up.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(up)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Co.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),hp.multiplyMatrices(i,Ca),Ro.matrixWorld=hp,Ro.raycast(e,sc);for(let a=0,o=sc.length;a<o;a++){const l=sc[a];l.instanceId=r,l.object=this,t.push(l)}sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sg(new Float32Array(s*this.count),s,this.count,Cd,xi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const kr=new co,u_=new ne(.5,.5),rc=new L;class dl{constructor(e=new cr,t=new cr,i=new cr,s=new cr,r=new cr,a=new cr){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,m-p,T-_).normalize(),s[1].setComponents(c+a,d+h,m+p,T+_).normalize(),s[2].setComponents(c+o,d+u,m+x,T+E).normalize(),s[3].setComponents(c-o,d-u,m-x,T-E).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,m-g,T-M).normalize();else if(s[4].setComponents(c-l,d-f,m-g,T-M).normalize(),t===Xi)s[5].setComponents(c+l,d+f,m+g,T+M).normalize();else if(t===ul)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);const t=u_.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fp=new Rt;class Bd{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dl),i[s].setFromProjectionMatrix(fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dl),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Bd().copy(this)}}class bg extends ei{constructor(e=[],t=Mr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ho extends ei{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ea extends ei{constructor(e,t,i=xs,s,r,a,o=dn,l=dn,c,h=qs,u=1){if(h!==qs&&h!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ud(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wg extends ea{constructor(e,t=xs,i=Mr,s,r,a=dn,o=dn,l,c=qs){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eg extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zn extends mn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(x,g,m,_,E,M,T,w,v,S,C){const R=M/v,N=T/S,U=M/2,D=T/2,F=w/2,H=v+1,$=S+1;let G=0,j=0;const W=new L;for(let te=0;te<$;te++){const xe=te*N-D;for(let Pe=0;Pe<H;Pe++){const tt=Pe*R-U;W[x]=tt*_,W[g]=xe*E,W[m]=F,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Pe/v),u.push(1-te/S),G+=1}}for(let te=0;te<S;te++)for(let xe=0;xe<v;xe++){const Pe=f+xe+H*te,tt=f+xe+H*(te+1),Z=f+(xe+1)+H*(te+1),be=f+(xe+1)+H*te;l.push(Pe,tt,be),l.push(tt,Z,be),j+=6}o.addGroup(d,j,C),d+=j,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ta extends mn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,x=s+1,g=new L,m=new L;for(let _=0;_<=p;_++){let E=0,M=0,T=0,w=0;if(_<=i){const C=_/i,R=C*Math.PI/2;M=-h-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),E=C*u}else if(_<=i+r){const C=(_-i)/r;M=-h+C*t,T=e,w=0,E=u+C*f}else{const C=(_-i-r)/i,R=C*Math.PI/2;M=h+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),E=u+f+C*u}const v=Math.max(0,Math.min(1,E/d));let S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let C=0;C<=s;C++){const R=C/s,N=R*Math.PI*2,U=Math.sin(N),D=Math.cos(N);m.x=-T*D,m.y=M,m.z=T*U,o.push(m.x,m.y,m.z),g.set(-T*D,w,T*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,v)}if(_>0){const C=(_-1)*x;for(let R=0;R<s;R++){const N=C+R,U=C+R+1,D=_*x+R,F=_*x+R+1;a.push(N,U,D),a.push(U,F,D)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class El extends mn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dt extends mn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=i/2;let m=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function _(){const M=new L,T=new L;let w=0;const v=(t-e)/i;for(let S=0;S<=r;S++){const C=[],R=S/r,N=R*(t-e)+e;for(let U=0;U<=s;U++){const D=U/s,F=D*l+o,H=Math.sin(F),$=Math.cos(F);T.x=N*H,T.y=-R*i+g,T.z=N*$,u.push(T.x,T.y,T.z),M.set(H,v,$).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-R),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const R=x[C][S],N=x[C+1][S],U=x[C+1][S+1],D=x[C][S+1];(e>0||C!==0)&&(h.push(R,N,D),w+=3),(t>0||C!==r-1)&&(h.push(N,U,D),w+=3)}c.addGroup(m,w,0),m+=w}function E(M){const T=p,w=new ne,v=new L;let S=0;const C=M===!0?e:t,R=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;const N=p;for(let U=0;U<=s;U++){const F=U/s*l+o,H=Math.cos(F),$=Math.sin(F);v.x=C*$,v.y=g*R,v.z=C*H,u.push(v.x,v.y,v.z),f.push(0,R,0),w.x=H*.5+.5,w.y=$*.5*R+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){const D=T+U,F=N+U;M===!0?h.push(F,F+1,D):h.push(F+1,F,D),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ha extends dt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ha(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lh extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new L,M=new L,T=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],M),d(t[w+2],T),l(E,M,T,_)}function l(_,E,M,T){const w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];const C=_.clone().lerp(M,S/w),R=E.clone().lerp(M,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?v[S][U]=C:v[S][U]=C.clone().lerp(R,U/N)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const R=Math.floor(C/2);C%2===0?(f(v[S][R+1]),f(v[S+1][R]),f(v[S][R])):(f(v[S][R+1]),f(v[S+1][R+1]),f(v[S+1][R]))}}function c(_){const E=new L;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){const _=new L;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const M=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(M,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const E=a[_+0],M=a[_+2],T=a[_+4],w=Math.max(E,M,T),v=Math.min(E,M,T);w>.9&&v<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,E){const M=_*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function p(){const _=new L,E=new L,M=new L,T=new L,w=new ne,v=new ne,S=new ne;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(_).add(E).add(M).divideScalar(3);const N=g(T);x(w,R+0,_,N),x(v,R+2,E,N),x(S,R+4,M,N)}}function x(_,E,M,T){T<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lh(e.vertices,e.indices,e.radius,e.detail)}}class Ss{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new L,s=[],r=[],a=[],o=new L,l=new Rt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Gd extends Ss{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class f_ extends Gd{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Hd(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const dp=new L,pp=new L,Mu=new Hd,yu=new Hd,Su=new Hd;class d_ extends Ss{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Mu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),yu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Su.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Su.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Mu.calc(l),yu.calc(l),Su.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mp(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function p_(n,e){const t=1-n;return t*t*e}function m_(n,e){return 2*(1-n)*n*e}function g_(n,e){return n*n*e}function jo(n,e,t,i){return p_(n,e)+m_(n,t)+g_(n,i)}function x_(n,e){const t=1-n;return t*t*t*e}function v_(n,e){const t=1-n;return 3*t*t*n*e}function __(n,e){return 3*(1-n)*n*n*e}function M_(n,e){return n*n*n*e}function el(n,e,t,i,s){return x_(n,e)+v_(n,t)+__(n,i)+M_(n,s)}class Tg extends Ss{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(el(e,s.x,r.x,a.x,o.x),el(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class y_ extends Ss{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(el(e,s.x,r.x,a.x,o.x),el(e,s.y,r.y,a.y,o.y),el(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ag extends Ss{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class S_ extends Ss{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rg extends Ss{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jo(e,s.x,r.x,a.x),jo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b_ extends Ss{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jo(e,s.x,r.x,a.x),jo(e,s.y,r.y,a.y),jo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cg extends Ss{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mp(o,l.x,c.x,h.x,u.x),mp(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ne().fromArray(s))}return this}}var Zf=Object.freeze({__proto__:null,ArcCurve:f_,CatmullRomCurve3:d_,CubicBezierCurve:Tg,CubicBezierCurve3:y_,EllipseCurve:Gd,LineCurve:Ag,LineCurve3:S_,QuadraticBezierCurve:Rg,QuadraticBezierCurve3:b_,SplineCurve:Cg});class w_ extends Ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Zf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class gp extends w_{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Ag(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Rg(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Tg(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Cg(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Gd(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tl extends gp{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new gp().fromJSON(s))}return this}}function E_(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Pg(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=P_(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){const d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return pl(r,a,t,o,l,c,0),a}function Pg(n,e,t,i,s){let r;if(s===G_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=xp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=xp(a/i|0,n[a],n[a+1],r);return r&&Ka(r,r.next)&&(gl(r),r=r.next),r}function na(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ka(t,t.next)||ln(t.prev,t,t.next)===0)){if(gl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function pl(n,e,t,i,s,r,a){if(!n)return;!a&&r&&N_(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?A_(n,i,s,r):T_(n)){e.push(l.i,n.i,c.i),gl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=R_(na(n),e),pl(n,e,t,i,s,r,2)):a===2&&C_(n,e,t,i,s,r):pl(na(n),e,t,i,s,r,1);break}}}function T_(n){const e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Vo(s,o,r,l,a,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function A_(n,e,t,i){const s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=qf(d,p,e,t,i),_=qf(x,g,e,t,i);let E=n.prevZ,M=n.nextZ;for(;E&&E.z>=m&&M&&M.z<=_;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Vo(o,h,l,u,c,f,E.x,E.y)&&ln(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Vo(o,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Vo(o,h,l,u,c,f,E.x,E.y)&&ln(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Vo(o,h,l,u,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function R_(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Ka(i,s)&&Ig(i,t,t.next,s)&&ml(i,s)&&ml(s,i)&&(e.push(i.i,t.i,s.i),gl(t),gl(t.next),t=n=s),t=t.next}while(t!==n);return na(t)}function C_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O_(a,o)){let l=kg(a,o);a=na(a,a.next),l=na(l,l.next),pl(a,e,t,i,s,r,0),pl(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function P_(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Pg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(F_(c))}s.sort(L_);for(let r=0;r<s.length;r++)t=I_(s[r],t);return t}function L_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function I_(n,e){const t=k_(n,e);if(!t)return e;const i=kg(t,n);return na(i,i.next),na(t,t.next)}function k_(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(Ka(n,t))return t;do{if(Ka(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Lg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);ml(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&D_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function D_(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function N_(n,e,t,i){let s=n;do s.z===0&&(s.z=qf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U_(s)}function U_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function qf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function F_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Vo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Lg(n,e,t,i,s,r,a,o)}function O_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!z_(n,e)&&(ml(n,e)&&ml(e,n)&&B_(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||Ka(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ka(n,e){return n.x===e.x&&n.y===e.y}function Ig(n,e,t,i){const s=oc(ln(n,e,t)),r=oc(ln(n,e,i)),a=oc(ln(t,i,n)),o=oc(ln(t,i,e));return!!(s!==r&&a!==o||s===0&&ac(n,t,e)||r===0&&ac(n,i,e)||a===0&&ac(t,n,i)||o===0&&ac(t,e,i))}function ac(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oc(n){return n>0?1:n<0?-1:0}function z_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ig(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ml(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function B_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kg(n,e){const t=Yf(n.i,n.x,n.y),i=Yf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function xp(n,e,t,i){const s=Yf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class H_{static triangulate(e,t,i=2){return E_(e,t,i)}}class Os{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Os.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];vp(e),_p(i,e);let a=e.length;t.forEach(vp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_p(i,t[l]);const o=H_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function vp(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _p(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ih extends mn{constructor(e=new Tl([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:V_;let E,M=!1,T,w,v,S;if(m){E=m.getSpacedPoints(h),M=!0,f=!1;const Q=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,Q),w=new L,v=new L,S=new L}f||(g=0,d=0,p=0,x=0);const C=o.extractPoints(c);let R=C.shape;const N=C.holes;!Os.isClockWise(R)&&(R=R.reverse());for(let Q=0,me=N.length;Q<me;Q++){const ce=N[Q];Os.isClockWise(ce)&&(N[Q]=ce.reverse())}function D(Q){const ce=10000000000000001e-36;let Ie=Q[0];for(let ye=1;ye<=Q.length;ye++){const it=ye%Q.length,Be=Q[it],xt=Be.x-Ie.x,yt=Be.y-Ie.y,Ct=xt*xt+yt*yt,k=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),_n=ce*k*k;if(Ct<=_n){Q.splice(it,1),ye--;continue}Ie=Be}}D(R),N.forEach(D);const F=N.length,H=R;for(let Q=0;Q<F;Q++){const me=N[Q];R=R.concat(me)}function $(Q,me,ce){return me||At("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(me,ce)}const G=R.length;function j(Q,me,ce){let Ie,ye,it;const Be=Q.x-me.x,xt=Q.y-me.y,yt=ce.x-Q.x,Ct=ce.y-Q.y,k=Be*Be+xt*xt,_n=Be*Ct-xt*yt;if(Math.abs(_n)>Number.EPSILON){const vt=Math.sqrt(k),zt=Math.sqrt(yt*yt+Ct*Ct),fe=me.x-xt/vt,un=me.y+Be/vt,qe=ce.x-Ct/zt,Qe=ce.y+yt/zt,A=((qe-fe)*Ct-(Qe-un)*yt)/(Be*Ct-xt*yt);Ie=fe+Be*A-Q.x,ye=un+xt*A-Q.y;const y=Ie*Ie+ye*ye;if(y<=2)return new ne(Ie,ye);it=Math.sqrt(y/2)}else{let vt=!1;Be>Number.EPSILON?yt>Number.EPSILON&&(vt=!0):Be<-Number.EPSILON?yt<-Number.EPSILON&&(vt=!0):Math.sign(xt)===Math.sign(Ct)&&(vt=!0),vt?(Ie=-xt,ye=Be,it=Math.sqrt(k)):(Ie=Be,ye=xt,it=Math.sqrt(k/2))}return new ne(Ie/it,ye/it)}const W=[];for(let Q=0,me=H.length,ce=me-1,Ie=Q+1;Q<me;Q++,ce++,Ie++)ce===me&&(ce=0),Ie===me&&(Ie=0),W[Q]=j(H[Q],H[ce],H[Ie]);const te=[];let xe,Pe=W.concat();for(let Q=0,me=F;Q<me;Q++){const ce=N[Q];xe=[];for(let Ie=0,ye=ce.length,it=ye-1,Be=Ie+1;Ie<ye;Ie++,it++,Be++)it===ye&&(it=0),Be===ye&&(Be=0),xe[Ie]=j(ce[Ie],ce[it],ce[Be]);te.push(xe),Pe=Pe.concat(xe)}let tt;if(g===0)tt=Os.triangulateShape(H,N);else{const Q=[],me=[];for(let ce=0;ce<g;ce++){const Ie=ce/g,ye=d*Math.cos(Ie*Math.PI/2),it=p*Math.sin(Ie*Math.PI/2)+x;for(let Be=0,xt=H.length;Be<xt;Be++){const yt=$(H[Be],W[Be],it);We(yt.x,yt.y,-ye),Ie===0&&Q.push(yt)}for(let Be=0,xt=F;Be<xt;Be++){const yt=N[Be];xe=te[Be];const Ct=[];for(let k=0,_n=yt.length;k<_n;k++){const vt=$(yt[k],xe[k],it);We(vt.x,vt.y,-ye),Ie===0&&Ct.push(vt)}Ie===0&&me.push(Ct)}}tt=Os.triangulateShape(Q,me)}const Z=tt.length,be=p+x;for(let Q=0;Q<G;Q++){const me=f?$(R[Q],Pe[Q],be):R[Q];M?(v.copy(T.normals[0]).multiplyScalar(me.x),w.copy(T.binormals[0]).multiplyScalar(me.y),S.copy(E[0]).add(v).add(w),We(S.x,S.y,S.z)):We(me.x,me.y,0)}for(let Q=1;Q<=h;Q++)for(let me=0;me<G;me++){const ce=f?$(R[me],Pe[me],be):R[me];M?(v.copy(T.normals[Q]).multiplyScalar(ce.x),w.copy(T.binormals[Q]).multiplyScalar(ce.y),S.copy(E[Q]).add(v).add(w),We(S.x,S.y,S.z)):We(ce.x,ce.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){const me=Q/g,ce=d*Math.cos(me*Math.PI/2),Ie=p*Math.sin(me*Math.PI/2)+x;for(let ye=0,it=H.length;ye<it;ye++){const Be=$(H[ye],W[ye],Ie);We(Be.x,Be.y,u+ce)}for(let ye=0,it=N.length;ye<it;ye++){const Be=N[ye];xe=te[ye];for(let xt=0,yt=Be.length;xt<yt;xt++){const Ct=$(Be[xt],xe[xt],Ie);M?We(Ct.x,Ct.y+E[h-1].y,E[h-1].x+ce):We(Ct.x,Ct.y,u+ce)}}}ke(),Ve();function ke(){const Q=s.length/3;if(f){let me=0,ce=G*me;for(let Ie=0;Ie<Z;Ie++){const ye=tt[Ie];Yt(ye[2]+ce,ye[1]+ce,ye[0]+ce)}me=h+g*2,ce=G*me;for(let Ie=0;Ie<Z;Ie++){const ye=tt[Ie];Yt(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let me=0;me<Z;me++){const ce=tt[me];Yt(ce[2],ce[1],ce[0])}for(let me=0;me<Z;me++){const ce=tt[me];Yt(ce[0]+G*h,ce[1]+G*h,ce[2]+G*h)}}i.addGroup(Q,s.length/3-Q,0)}function Ve(){const Q=s.length/3;let me=0;we(H,me),me+=H.length;for(let ce=0,Ie=N.length;ce<Ie;ce++){const ye=N[ce];we(ye,me),me+=ye.length}i.addGroup(Q,s.length/3-Q,1)}function we(Q,me){let ce=Q.length;for(;--ce>=0;){const Ie=ce;let ye=ce-1;ye<0&&(ye=Q.length-1);for(let it=0,Be=h+g*2;it<Be;it++){const xt=G*it,yt=G*(it+1),Ct=me+Ie+xt,k=me+ye+xt,_n=me+ye+yt,vt=me+Ie+yt;Ze(Ct,k,_n,vt)}}}function We(Q,me,ce){l.push(Q),l.push(me),l.push(ce)}function Yt(Q,me,ce){pt(Q),pt(me),pt(ce);const Ie=s.length/3,ye=_.generateTopUV(i,s,Ie-3,Ie-2,Ie-1);wt(ye[0]),wt(ye[1]),wt(ye[2])}function Ze(Q,me,ce,Ie){pt(Q),pt(me),pt(Ie),pt(me),pt(ce),pt(Ie);const ye=s.length/3,it=_.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);wt(it[0]),wt(it[1]),wt(it[3]),wt(it[1]),wt(it[2]),wt(it[3])}function pt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function wt(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return W_(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zf[s.type]().fromJSON(s)),new Ih(i,e.options)}}const V_={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-u),new ne(f,1-p),new ne(x,1-m)]:[new ne(o,1-l),new ne(h,1-u),new ne(d,1-p),new ne(g,1-m)]}};function W_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ys extends Lh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ys(e.radius,e.detail)}}class Ws extends mn{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new L,f=new ne,d=new L,p=new L,x=new L;let g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){const E=i+_*h*s,M=Math.sin(E),T=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*T,a.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),o.push(f.x,f.y);const v=l[3*w+0]*M,S=l[3*w+1],C=l[3*w+0]*T;c.push(v,S,C)}}for(let _=0;_<t;_++)for(let E=0;E<e.length-1;E++){const M=E+_*e.length,T=M,w=M+e.length,v=M+e.length+1,S=M+1;r.push(T,w,S),r.push(v,S,w)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.points,e.segments,e.phiStart,e.phiLength)}}class Vd extends Lh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vd(e.radius,e.detail)}}class Ti extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const _=m*f-a;for(let E=0;E<c;E++){const M=E*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const E=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),w=_+1+c*m;d.push(E,M,w),d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class kh extends mn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new L,p=new ne;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const m=r+g/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){const g=x*(i+1);for(let m=0;m<i;m++){const _=m+g,E=_,M=_+i+1,T=_+i+2,w=_+1;o.push(E,M,w),o.push(M,T,w)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wd extends mn{constructor(e=new Tl([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;Os.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){const _=p[g];Os.isClockWise(_)===!0&&(p[g]=_.reverse())}const x=Os.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){const _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){const _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){const _=x[g],E=_[0]+u,M=_[1]+u,T=_[2]+u;i.push(E,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return X_(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new Wd(i,e.curveSegments)}}function X_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class Qt extends mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const _=[],E=m/i,M=a+E*o,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T);let v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=s+C*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+v,1-E),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){const E=h[m][_+1],M=h[m][_],T=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&d.push(E,M,w),(m!==i-1||l<Math.PI)&&d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wn extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let x=0;x<=i;x++){const g=a+x/i*o;for(let m=0;m<=s;m++){const _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,E=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ja(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Mp(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ri(n){const e={};for(let t=0;t<n.length;t++){const i=Ja(n[t]);for(const s in i)e[s]=i[s]}return e}function Mp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const Z_={clone:Ja,merge:ri};var q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ks extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q_,this.fragmentShader=Y_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ja(e.uniforms),this.uniformsGroups=$_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new on().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class K_ extends Ks{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class J_ extends ca{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dh extends ca{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q_ extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class j_ extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ng extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ug extends Ng{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bu=new Rt,yp=new L,Sp=new L;class eM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ul||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const lc=new L,cc=new ys,ts=new L;class Fg extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,cc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(lc,cc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const rr=new L,bp=new ne,wp=new ne;class Ii extends Fg{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,bp,wp),t.subVectors(wp,bp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xd extends Fg{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tM extends eM{constructor(){super(new Xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Og extends Ng{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new tM}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Pa=-90,La=1;class $d extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ii(Pa,La,e,t);s.layers=this.layers,this.add(s);const r=new Ii(Pa,La,e,t);r.layers=this.layers,this.add(r);const a=new Ii(Pa,La,e,t);a.layers=this.layers,this.add(a);const o=new Ii(Pa,La,e,t);o.layers=this.layers,this.add(o);const l=new Ii(Pa,La,e,t);l.layers=this.layers,this.add(l);const c=new Ii(Pa,La,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class nM extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ep(n,e,t,i){const s=iM(i);switch(t){case lg:return n*e;case Cd:return n*e/s.components*s.byteLength;case Pd:return n*e/s.components*s.byteLength;case jr:return n*e*2/s.components*s.byteLength;case Ld:return n*e*2/s.components*s.byteLength;case cg:return n*e*3/s.components*s.byteLength;case fs:return n*e*4/s.components*s.byteLength;case Id:return n*e*4/s.components*s.byteLength;case Lc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vf:case Mf:return Math.max(n,16)*Math.max(e,8)/4;case xf:case _f:return Math.max(n,8)*Math.max(e,8)/2;case yf:case Sf:case wf:case Ef:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bf:case eh:case Tf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case If:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Df:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Of:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gf:case Hf:case Vf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wf:case Xf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case th:case $f:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iM(n){switch(n){case wi:case sg:return{byteLength:1,components:1};case hl:case rg:case qi:return{byteLength:2,components:1};case Ad:case Rd:return{byteLength:2,components:4};case xs:case Td:case xi:return{byteLength:4,components:1};case ag:case og:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ed}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ed);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sM(n){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){const u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){const x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){const g=f[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,oM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uM=`#ifdef USE_AOMAP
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
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dM=`#ifdef USE_BATCHING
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
#endif`,pM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,_M=`#ifdef USE_BUMPMAP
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
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RM=`#define PI 3.141592653589793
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
} // validated`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DM="gl_FragColor = linearToOutputTexel( gl_FragColor );",NM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UM=`#ifdef USE_ENVMAP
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
#endif`,FM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,OM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XM=`#ifdef USE_GRADIENTMAP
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
}`,$M=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,KM=`#ifdef USE_ANISOTROPY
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
#endif`,JM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ny=`uniform sampler2D dfgLUT;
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rS=`uniform sampler2D t2D;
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
}`,aS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oS=`uniform float backgroundBlurriness;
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`#include <common>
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
}`,uS=`#if DEPTH_PACKING == 3200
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
}`,fS=`#define DISTANCE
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
}`,dS=`#define DISTANCE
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`uniform float scale;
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
}`,xS=`uniform vec3 diffuse;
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
}`,vS=`#include <common>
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
}`,_S=`uniform vec3 diffuse;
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
}`,MS=`#define LAMBERT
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
}`,yS=`#define LAMBERT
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
}`,SS=`#define MATCAP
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
}`,bS=`#define MATCAP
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
}`,wS=`#define NORMAL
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
}`,ES=`#define NORMAL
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
}`,TS=`#define PHONG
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
}`,AS=`#define PHONG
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
}`,RS=`#define STANDARD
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
}`,CS=`#define STANDARD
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
}`,PS=`#define TOON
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
}`,LS=`#define TOON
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
}`,IS=`uniform float size;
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
}`,kS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,NS=`uniform vec3 color;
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
}`,US=`uniform float rotation;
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
}`,FS=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:rM,alphahash_pars_fragment:aM,alphamap_fragment:oM,alphamap_pars_fragment:lM,alphatest_fragment:cM,alphatest_pars_fragment:hM,aomap_fragment:uM,aomap_pars_fragment:fM,batching_pars_vertex:dM,batching_vertex:pM,begin_vertex:mM,beginnormal_vertex:gM,bsdfs:xM,iridescence_fragment:vM,bumpmap_pars_fragment:_M,clipping_planes_fragment:MM,clipping_planes_pars_fragment:yM,clipping_planes_pars_vertex:SM,clipping_planes_vertex:bM,color_fragment:wM,color_pars_fragment:EM,color_pars_vertex:TM,color_vertex:AM,common:RM,defaultnormal_vertex:CM,displacementmap_pars_vertex:PM,displacementmap_vertex:LM,emissivemap_fragment:IM,emissivemap_pars_fragment:kM,colorspace_fragment:DM,colorspace_pars_fragment:NM,envmap_fragment:UM,envmap_common_pars_fragment:FM,envmap_pars_fragment:OM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:KM,envmap_vertex:BM,fog_vertex:GM,fog_pars_vertex:HM,fog_fragment:VM,fog_pars_fragment:WM,gradientmap_pars_fragment:XM,lightmap_pars_fragment:$M,lights_lambert_fragment:ZM,lights_lambert_pars_fragment:qM,lights_pars_begin:YM,lights_toon_fragment:JM,lights_toon_pars_fragment:QM,lights_phong_fragment:jM,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:ay,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:vy,morphnormal_vertex:_y,morphtarget_pars_vertex:My,morphtarget_vertex:yy,normal_fragment_begin:Sy,normal_fragment_maps:by,normal_pars_fragment:wy,normal_pars_vertex:Ey,normal_vertex:Ty,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Ly,opaque_fragment:Iy,packing:ky,premultiplied_alpha_fragment:Dy,project_vertex:Ny,dithering_fragment:Uy,dithering_pars_fragment:Fy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:Gy,shadowmap_vertex:Hy,shadowmask_pars_fragment:Vy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:$y,skinnormal_vertex:Zy,specularmap_fragment:qy,specularmap_pars_fragment:Yy,tonemapping_fragment:Ky,tonemapping_pars_fragment:Jy,transmission_fragment:Qy,transmission_pars_fragment:jy,uv_pars_fragment:eS,uv_pars_vertex:tS,uv_vertex:nS,worldpos_vertex:iS,background_vert:sS,background_frag:rS,backgroundCube_vert:aS,backgroundCube_frag:oS,cube_vert:lS,cube_frag:cS,depth_vert:hS,depth_frag:uS,distance_vert:fS,distance_frag:dS,equirect_vert:pS,equirect_frag:mS,linedashed_vert:gS,linedashed_frag:xS,meshbasic_vert:vS,meshbasic_frag:_S,meshlambert_vert:MS,meshlambert_frag:yS,meshmatcap_vert:SS,meshmatcap_frag:bS,meshnormal_vert:wS,meshnormal_frag:ES,meshphong_vert:TS,meshphong_frag:AS,meshphysical_vert:RS,meshphysical_frag:CS,meshtoon_vert:PS,meshtoon_frag:LS,points_vert:IS,points_frag:kS,shadow_vert:DS,shadow_frag:NS,sprite_vert:US,sprite_frag:FS};class Zd extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bg(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new Ks({name:"CubemapFromEquirect",uniforms:Ja(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Hr});r.uniforms.tEquirect.value=t;const a=new et(s,r),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=Xn),new $d(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Bg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $d(1,10,null),this._boxMesh=new et(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Mr||e.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ch(n,e,t){return new Zd(n,{minFilter:yr,generateMipmaps:e,type:qi,colorSpace:ih,depthBuffer:t})}function uo(n,e,t){return new Ks({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:ui,blending:Hr,depthTest:!1,depthWrite:!1})}function Tp(n){return uo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(n){return uo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const OS=256,Rp=256,zS=512;class BS{constructor(e){this._cubeMapGenerator=new Bg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oh(6/r),16),OS),o=Math.min(2*a,Rp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ch(a,!1,!1),i.texture.minFilter=Xn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=GS());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Mr||e.mapping===Qr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oh(s),Rp),zS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function GS(){return uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},as={basic:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ri([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ri([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ri([Ae.points,Ae.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ri([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ri([Ae.common,Ae.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ri([Ae.sprite,Ae.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:ri([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:ri([Ae.lights,Ae.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};as.physical={uniforms:ri([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const hc={r:0,b:0,g:0},HS=new Rt,Gg=new at;Gg.set(-1,0,0,0,1,0,0,0,1);function VS(n,e,t,i,s,r){const a=new Le(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const v=w.mapping;(v===Mr||v===Qr||v===Cc||v===Pc)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=e.get(w)}return w}function g(T){const w=T.background;let v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));const S=T.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){const C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new BS(n)),v.renderTarget=p.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let w=!1;const v=x(T);v===null?E(a,o):v&&v.isColor&&(E(v,1),w=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,w){const v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new et(new zn(1,1,1),new Ks({name:"BackgroundCubeMaterial",uniforms:Ja(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(HS.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gg),c.material.toneMapped=bt.getTransfer(v.colorSpace)!==Nt,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new et(new Ti(2,2),new Ks({name:"BackgroundMaterial",uniforms:Ja(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,w){T.getRGB(hc,Dg(n)),t.buffers.color.setClear(hc.r,hc.g,hc.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:m,addToRenderList:_,dispose:M}}function WS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(N,U,D,F,H){let $=!1;const G=u(N,F,D,U);r!==G&&(r=G,c(r.object)),$=d(N,F,D,H),$&&p(N,F,D,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(N,U,D,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,U,D,F){const H=F.wireframe===!0;let $=i[U.id];$===void 0&&($={},i[U.id]=$);const G=N.isInstancedMesh===!0?N.id:0;let j=$[G];j===void 0&&(j={},$[G]=j);let W=j[D.id];W===void 0&&(W={},j[D.id]=W);let te=W[H];return te===void 0&&(te=f(l()),W[H]=te),te}function f(N){const U=[],D=[],F=[];for(let H=0;H<t;H++)U[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:F,object:N,attributes:{},index:null}}function d(N,U,D,F){const H=r.attributes,$=U.attributes;let G=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){const xe=H[W];let Pe=$[W];if(Pe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Pe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Pe=N.instanceColor)),xe===void 0||xe.attribute!==Pe||Pe&&xe.data!==Pe.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(N,U,D,F){const H={},$=U.attributes;let G=0;const j=D.getAttributes();for(const W in j)if(j[W].location>=0){let xe=$[W];xe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor));const Pe={};Pe.attribute=xe,xe&&xe.data&&(Pe.data=xe.data),H[W]=Pe,G++}r.attributes=H,r.attributesNum=G,r.index=F}function x(){const N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function g(N){m(N,0)}function m(N,U){const D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,F[N]===0&&(n.enableVertexAttribArray(N),F[N]=1),H[N]!==U&&(n.vertexAttribDivisor(N,U),H[N]=U)}function _(){const N=r.newAttributes,U=r.enabledAttributes;for(let D=0,F=U.length;D<F;D++)U[D]!==N[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function E(N,U,D,F,H,$,G){G===!0?n.vertexAttribIPointer(N,U,D,H,$):n.vertexAttribPointer(N,U,D,F,H,$)}function M(N,U,D,F){x();const H=F.attributes,$=D.getAttributes(),G=U.defaultAttributeValues;for(const j in $){const W=$[j];if(W.location>=0){let te=H[j];if(te===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){const xe=te.normalized,Pe=te.itemSize,tt=e.get(te);if(tt===void 0)continue;const Z=tt.buffer,be=tt.type,ke=tt.bytesPerElement,Ve=be===n.INT||be===n.UNSIGNED_INT||te.gpuType===Td;if(te.isInterleavedBufferAttribute){const we=te.data,We=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Yt=te.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ze=0;Ze<W.locationSize;Ze++)m(W.location+Ze,we.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ze=0;Ze<W.locationSize;Ze++)g(W.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ze=0;Ze<W.locationSize;Ze++)E(W.location+Ze,Pe/W.locationSize,be,xe,We*ke,(Yt+Pe/W.locationSize*Ze)*ke,Ve)}else{if(te.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)m(W.location+we,te.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let we=0;we<W.locationSize;we++)E(W.location+we,Pe/W.locationSize,be,xe,Pe*ke,Pe/W.locationSize*we*ke,Ve)}}else if(G!==void 0){const xe=G[j];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(W.location,xe);break;case 3:n.vertexAttrib3fv(W.location,xe);break;case 4:n.vertexAttrib4fv(W.location,xe);break;default:n.vertexAttrib1fv(W.location,xe)}}}}_()}function T(){C();for(const N in i){const U=i[N];for(const D in U){const F=U[D];for(const H in F){const $=F[H];for(const G in $)h($[G].object),delete $[G];delete F[H]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const D in U){const F=U[D];for(const H in F){const $=F[H];for(const G in $)h($[G].object),delete $[G];delete F[H]}}delete i[N.id]}function v(N){for(const U in i){const D=i[U];for(const F in D){const H=D[F];if(H[N.id]===void 0)continue;const $=H[N.id];for(const G in $)h($[G].object),delete $[G];delete H[N.id]}}}function S(N){for(const U in i){const D=i[U],F=N.isInstancedMesh===!0?N.id:0,H=D[F];if(H!==void 0){for(const $ in H){const G=H[$];for(const j in G)h(G[j].object),delete G[j];delete H[$]}delete D[F],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function XS(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $S(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==fs&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==wi&&v!==xi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function ZS(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new cr,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:i,E=_*4;let M=m.clippingState||null;l.value=M,M=h(p,f,E,d);for(let T=0;T!==E;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=d;E!==x;++E,M+=4)a.copy(u[E]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const Cp=256,qS=3,YS=20,Hg=256,Vg=16,KS=3,JS=new L,QS=new Le;class hh{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=JS}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(QS));const g=new $d(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cp,oh(e))}_fromTexture(e,t){e.mapping===Mr||e.mapping===Qr?this._setSize(e.image.length===0?Cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ch(e,!1,!1),i=Math.log2(e)-qS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ch(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jS(),this._integrationMaterial=eb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vg);for(let a=0;a<=i;a++){const o=hh.lodToRoughness(a,i);if(a>i-KS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Hg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tb());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function jS(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hg}u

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
	`)}function eb(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vg}},`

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
	`)}function tb(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YS}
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
	`)}function nb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Cc||d===Pc)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Zd(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Cc||d===Pc,x=d===Mr||d===Qr;if(p||x){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new hh(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new hh(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Cc?f.mapping=Mr:d===Pc&&(f.mapping=Qr),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ib(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Fs("WebGLRenderer: "+i+" extension not supported."),s}}}function sb(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const _=x!==null?x.count:g.count-1,E=g.count>=65535?_g:vg,M=new E(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){const v=x.array;m=x.version;for(let S=0,C=0;S<_;S+=3){const R=v[S+0],N=v[S+1],U=v[S+2];T[C++]=R,T[C++]=N,T[C++]=N,T[C++]=U,T[C++]=U,T[C++]=R}}else{m=g.version;for(let v=0,S=0;v<_;v+=3){const C=v+0,R=v+1,N=v+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=C}}M.version=m;const w=r.get(p);w&&e.remove(w),r.set(p,M)}function f(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function rb(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ab(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:At("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ob(n,e,t){const i=new WeakMap,s=new on;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*T*4*u),v=new Fd(w,M,T,u);v.type=xi,v.needsUpdate=!0;const S=E*4;for(let R=0;R<u;R++){const N=g[R],U=m[R],D=_[R],F=M*T*4*R;for(let H=0;H<N.count;H++){const $=H*S;d===!0&&(s.fromBufferAttribute(N,H),w[F+$+0]=s.x,w[F+$+1]=s.y,w[F+$+2]=s.z,w[F+$+3]=0),p===!0&&(s.fromBufferAttribute(U,H),w[F+$+4]=s.x,w[F+$+5]=s.y,w[F+$+6]=s.z,w[F+$+7]=0),x===!0&&(s.fromBufferAttribute(D,H),w[F+$+8]=s.x,w[F+$+9]=s.y,w[F+$+10]=s.z,w[F+$+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ne(M,T)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function lb(n,e,t,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const cb={[Km]:"LINEAR_TONE_MAPPING",[Jm]:"REINHARD_TONE_MAPPING",[Qm]:"CINEON_TONE_MAPPING",[jm]:"ACES_FILMIC_TONE_MAPPING",[tg]:"AGX_TONE_MAPPING",[ng]:"NEUTRAL_TONE_MAPPING",[eg]:"CUSTOM_TONE_MAPPING"};function hb(n,e,t,i,s,r){const a=new $i(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new mn;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const u=new K_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new et(h,u),d=new Xd(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,_=null,E=[],M=!1,T=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<E.length;S++){const C=E[S];C.setSize&&C.setSize(w,v)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;const v=a.width,S=a.height;E.length>0&&o===null&&(o=new $i(v,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new $i(v,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ea(v,S),r===!0&&(c.format=ks,c.type=Ya)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){const N=E[R];N.setSize&&N.setSize(v,S),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===Hs&&E.length===0)return!1;if(_=v,v!==null){const S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Hs,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;const v=performance.now(),S=(v-T)/1e3;T=v;let C=a,R=o;for(let N=0;N<E.length;N++){const U=E[N];U.enabled!==!1&&(U.render(w,R,C,S),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},bt.getTransfer(p)===Nt&&(u.defines.SRGB_TRANSFER="");const N=cb[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(_),w.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Wg=new ei,Xg=new ea(1,1),$g=new wg(1),Zg=new Fd,qg=new $v,Yg=new bg,Pp=[],Lp=[],Ip=new Float32Array(16),kp=new Float32Array(9),Dp=new Float32Array(4);function fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nh(n,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ub(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2fv(this.addr,e),Nn(t,e)}}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;n.uniform3fv(this.addr,e),Nn(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4fv(this.addr,e),Nn(t,e)}}function mb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;Dp.set(i),n.uniformMatrix2fv(this.addr,!1,Dp),Nn(t,i)}}function gb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;kp.set(i),n.uniformMatrix3fv(this.addr,!1,kp),Nn(t,i)}}function xb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;Ip.set(i),n.uniformMatrix4fv(this.addr,!1,Ip),Nn(t,i)}}function vb(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2iv(this.addr,e),Nn(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3iv(this.addr,e),Nn(t,e)}}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4iv(this.addr,e),Nn(t,e)}}function Sb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2uiv(this.addr,e),Nn(t,e)}}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3uiv(this.addr,e),Nn(t,e)}}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4uiv(this.addr,e),Nn(t,e)}}function Uh(n){return n.version===0&&(n.compareFunction=fg,n.needsUpdate=!0),n}function Tb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uh(Xg):r=Wg,t.setTexture2D(e||r,s)}function Ab(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||qg,s)}function Rb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uh($g):r=Yg,t.setTextureCube(e||r,s)}function Cb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zg,s)}function Pb(n){switch(n){case 5126:return ub;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return Mb;case 35669:case 35673:return yb;case 5125:return Sb;case 36294:return bb;case 36295:return wb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}function Lb(n,e){n.uniform1fv(this.addr,e)}function Ib(n,e){const t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function kb(n,e){const t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function Db(n,e){const t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function Nb(n,e){const t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ub(n,e){const t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fb(n,e){const t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ob(n,e){n.uniform1iv(this.addr,e)}function zb(n,e){n.uniform2iv(this.addr,e)}function Bb(n,e){n.uniform3iv(this.addr,e)}function Gb(n,e){n.uniform4iv(this.addr,e)}function Hb(n,e){n.uniform1uiv(this.addr,e)}function Vb(n,e){n.uniform2uiv(this.addr,e)}function Wb(n,e){n.uniform3uiv(this.addr,e)}function Xb(n,e){n.uniform4uiv(this.addr,e)}function $b(n,e,t){const i=this.cache,s=e.length,r=Nh(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uh(Xg):a=Wg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zb(n,e,t){const i=this.cache,s=e.length,r=Nh(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qg,r[a])}function qb(n,e,t){const i=this.cache,s=e.length,r=Nh(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uh($g):a=Yg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Yb(n,e,t){const i=this.cache,s=e.length,r=Nh(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zg,r[a])}function Kb(n){switch(n){case 5126:return Lb;case 35664:return Ib;case 35665:return kb;case 35666:return Db;case 35674:return Nb;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return zb;case 35668:case 35672:return Bb;case 35669:case 35673:return Gb;case 5125:return Hb;case 36294:return Vb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}class Jb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pb(t.type)}}class Qb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kb(t.type)}}class jb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const wu=/(\w+)(\])?(\[|\.)?/g;function Np(n,e){n.seq.push(e),n.map[e.id]=e}function e2(n,e,t){const i=n.name,s=i.length;for(wu.lastIndex=0;;){const r=wu.exec(i),a=wu.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Np(t,c===void 0?new Jb(o,n,e):new Qb(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new jb(o),Np(t,u)),t=u}}}class Nc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);e2(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Up(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const t2=37297;let n2=0;function i2(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Fp=new at;function s2(n){bt._getMatrix(Fp,bt.workingColorSpace,n);const e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case sh:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Op(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+i2(n.getShaderSource(e),o)}else return r}function r2(n,e){const t=s2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const a2={[Km]:"Linear",[Jm]:"Reinhard",[Qm]:"Cineon",[jm]:"ACESFilmic",[tg]:"AgX",[ng]:"Neutral",[eg]:"Custom"};function o2(n,e){const t=a2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const uc=new L;function l2(){bt.getLuminanceCoefficients(uc);const n=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function h2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wo(n){return n!==""}function zp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const f2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(n){return n.replace(f2,d2)}function d2(n,e){const t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kf(t)}const p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(p2,m2)}function m2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const g2={[Yo]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function x2(n){return g2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const v2={[Qr]:"ENVMAP_MODE_REFRACTION"};function _2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const M2={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[cv]:"ENVMAP_BLENDING_MIX",[hv]:"ENVMAP_BLENDING_ADD"};function y2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":M2[n.combine]||"ENVMAP_BLENDING_NONE"}function S2(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=x2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_2(t),u=y2(t),f=c2(t),d=h2(r),p=s.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(x=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?lt.tonemapping_pars_fragment:"",t.toneMapping!==Hs?o2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,r2("linearToOutputTexel",t.outputColorSpace),l2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),a=Kf(a),a=zp(a,t),a=Bp(a,t),o=Kf(o),o=zp(o,t),o=Bp(o,t),a=Gp(a),o=Gp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===B0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===B0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=m+x+a,E=m+g+o,M=Up(s,s.VERTEX_SHADER,_),T=Up(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(T)||"",F=N.trim(),H=U.trim(),$=D.trim();let G=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,T);else{const W=Op(s,M,"vertex"),te=Op(s,T,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+te)}else F!==""?je("WebGLProgram: Program Info Log:",F):(H===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:G,programLog:F,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(T),v=new Nc(s,p),S=u2(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,t2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let b2=0;class w2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new E2(e),t.set(e,i)),i}}class E2{constructor(e){this.id=b2++,this.code=e,this.usedTimes=0}}function T2(n){return n===jr||n===eh||n===th}function A2(n,e,t,i,s,r){const a=new mg,o=new w2,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,R,N,U){const D=R.fog,F=N.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||H,$),j=f[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xe=te!==void 0?te.length:0;let Pe=0;F.morphAttributes.position!==void 0&&(Pe=1),F.morphAttributes.normal!==void 0&&(Pe=2),F.morphAttributes.color!==void 0&&(Pe=3);let tt,Z,be,ke;if(j){const Te=as[j];tt=Te.vertexShader,Z=Te.fragmentShader}else{tt=v.vertexShader,Z=v.fragmentShader;const Te=o.getVertexShaderStage(v),ut=o.getFragmentShaderStage(v);o.update(v,Te,ut),be=Te.id,ke=ut.id}const Ve=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),We=N.isInstancedMesh===!0,Yt=N.isBatchedMesh===!0,Ze=!!v.map,pt=!!v.matcap,wt=!!G,Q=wt&&G.isPMREMTexture===!0,me=!!v.aoMap,ce=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,it=!!v.displacementMap,Be=!!v.emissiveMap,xt=!!v.metalnessMap,yt=!!v.roughnessMap,Ct=v.anisotropy>0,k=v.clearcoat>0,_n=v.diffuseRoughness>0,vt=v.dispersion>0,zt=v.retroreflectivity>0,fe=v.iridescence>0,un=v.sheen>0,qe=v.transmission>0,Qe=Ct&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,y=k&&!!v.clearcoatNormalMap,O=k&&!!v.clearcoatRoughnessMap,se=_n&&!!v.diffuseRoughnessMap,J=fe&&!!v.iridescenceMap,de=fe&&!!v.iridescenceThicknessMap,ve=un&&!!v.sheenColorMap,q=un&&!!v.sheenRoughnessMap,Y=!!v.specularMap,ge=!!v.specularColorMap,De=!!v.specularIntensityMap,P=qe&&!!v.transmissionMap,X=qe&&!!v.thicknessMap,re=!!v.gradientMap,le=!!v.alphaMap,Se=v.alphaTest>0,Ee=!!v.alphaHash,Ye=!!v.extensions;let ae=Hs;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ae=n.toneMapping);const ot=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:Z,defines:v.defines,customVertexShaderID:be,customFragmentShaderID:ke,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Yt,batchingColor:Yt&&N._colorsTexture!==null,instancing:We,instancingColor:We&&N.instanceColor!==null,instancingMorph:We&&N.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:pt,envMap:wt,envMapMode:wt&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?ot.length-1:null,envMapSize:Q?ot[0].width:null,aoMap:me,lightMap:ce,bumpMap:Ie,normalMap:ye,displacementMap:it,emissiveMap:Be,normalMapObjectSpace:ye&&v.normalMapType===dv,normalMapTangentSpace:ye&&v.normalMapType===nh,packedNormalMap:ye&&v.normalMapType===nh&&T2(v.normalMap.format),metalnessMap:xt,roughnessMap:yt,anisotropy:Ct,anisotropyMap:Qe,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:_n,diffuseRoughnessMap:se,dispersion:vt,retroreflection:zt,iridescence:fe,iridescenceMap:J,iridescenceThicknessMap:de,sheen:un,sheenColorMap:ve,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ge,specularIntensityMap:De,transmission:qe,transmissionMap:P,thicknessMap:X,gradientMap:re,opaque:v.transparent===!1&&v.blending===Ko&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:Se,alphaHash:Ee,combine:v.combine,mapUv:Ze&&d(v.map.channel),aoMapUv:me&&d(v.aoMap.channel),lightMapUv:ce&&d(v.lightMap.channel),bumpMapUv:Ie&&d(v.bumpMap.channel),normalMapUv:ye&&d(v.normalMap.channel),displacementMapUv:it&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:xt&&d(v.metalnessMap.channel),roughnessMapUv:yt&&d(v.roughnessMap.channel),anisotropyMapUv:Qe&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(v.sheenRoughnessMap.channel),specularMapUv:Y&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:De&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:X&&d(v.thicknessMap.channel),alphaMapUv:le&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ye||Ct),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ze||le),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vn,flipSided:v.side===ui,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||Yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=f[v.type];let C;if(S){const R=as[S];C=Z_.clone(R.uniforms)}else C=v.uniforms;return C}function E(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new S2(n,S,v,s),c.push(C),h.set(S,C)),C}function M(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function R2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function C2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wp(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);const E=o(f,d,p,x,g,m);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(f,d,p,x,g,m){const _=o(f,d,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||C2),i.length>1&&i.sort(d||Vp),s.length>1&&s.sort(d||Vp)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function P2(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Wp,n.set(i,[a])):s>=r.length?(a=new Wp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function L2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function I2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k2=0;function D2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N2(n){const e=new L2,t=I2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Rt,a=new Rt;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,g=0,m=0,_=0,E=0,M=0,T=0,w=0,v=0,S=0,C=0;c.sort(D2);for(let N=0,U=c.length;N<U;N++){const D=c[N],F=D.color,H=D.intensity,$=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===jr?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*H,u+=F.g*H,f+=F.b*H;else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=G;const xe=W.getViewportCount();for(let Pe=0;Pe<xe;Pe++)i.sunShadowMatrix[x+Pe]=W.getMatrix(Pe),i.sunShadowCascade[x+Pe]=W._cascadeData[Pe];x+=xe,p++}i.sun[d]=j,d++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=D.shadow.matrix,T++}i.directional[g]=j,g++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(H),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[_]=j;const W=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=W.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=G,v++}_++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=j,E++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,te.shadowCameraNear=W.camera.near,te.shadowCameraFar=W.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=j,m++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(H),j.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[M]=j,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=S,i.version=k2++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const M=c[_];if(M.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Xp(n){const e=new N2(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U2(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Xp(n),e.set(s,[o])):r>=a.length?(o=new Xp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`,z2=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],B2=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$p=new Rt,Po=new L,Eu=new L;function G2(n,e,t){let i=new dl;const s=new ne,r=new ne,a=new on,o=new Q_,l=new j_,c={},h=t.maxTextureSize,u={[Jr]:ui,[ui]:Jr,[Vn]:Vn},f=new Ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:F2,fragmentShader:O2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new mn;p.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new et(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let m=this.type;this.render=function(w,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Wx&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Hr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==this.type;D&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=w.length;F<H;F++){const $=w[F],G=$.shadow;if(G===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));const W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ho){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $i(s.x,s.y,{format:jr,type:qi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new ea(s.x,s.y,xi),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=qs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn}else $.isPointLight?(G.map=new Zd(s.x),G.map.depthTexture=new wg(s.x,xs)):(G.map=new $i(s.x,s.y),G.map.depthTexture=new ea(s.x,s.y,xs)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=qs,this.type===Yo?(G.map.depthTexture.compareFunction=W?ug:hg,G.map.depthTexture.minFilter=Xn,G.map.depthTexture.magFilter=Xn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);const xe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Pe=0;Pe<te;Pe++){const tt=G.getCamera(Pe);if($.isPointLight){const Z=G.camera,be=G.matrix,ke=$.distance||Z.far;ke!==Z.far&&(Z.far=ke,Z.updateProjectionMatrix()),Po.setFromMatrixPosition($.matrixWorld),Z.position.copy(Po),Eu.copy(Z.position),Eu.add(z2[Pe]),Z.up.copy(B2[Pe]),Z.lookAt(Eu),Z.updateMatrixWorld(),be.makeTranslation(-Po.x,-Po.y,-Po.z),$p.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix($p,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(G.map),n.clear());const Z=G.getViewport(Pe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=G.getFrustum(Pe),M(v,S,tt,$,xe,this.type)}G.isPointLightShadow!==!0&&this.type===Ho&&_(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,N)};function _(w,v){const S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new $i(s.x,s.y,{format:jr,type:qi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function E(w,v,S,C){let R=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=R.uuid,D=v.uuid;let F=c[U];F===void 0&&(F={},c[U]=F);let H=F[D];H===void 0&&(H=R.clone(),F[D]=H,v.addEventListener("dispose",T)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,C===Ho?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=S}return R}function M(w,v,S,C,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ho)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const F=e.update(w),H=w.material;if(Array.isArray(H)){const $=F.groups;for(let G=0,j=$.length;G<j;G++){const W=$[G],te=H[W.materialIndex];if(te&&te.visible){const xe=E(w,te,C,N);w.onBeforeShadow(n,w,v,S,F,xe,W),n.renderBufferDirect(S,null,F,xe,w,W),w.onAfterShadow(n,w,v,S,F,xe,W)}}}else if(H.visible){const $=E(w,H,C,N);w.onBeforeShadow(n,w,v,S,F,$,null),n.renderBufferDirect(S,null,F,$,w,null),w.onAfterShadow(n,w,v,S,F,$,null)}}const D=w.children;for(let F=0,H=D.length;F<H;F++)M(D[F],v,S,C,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(const S in c){const C=c[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function H2(n,e){function t(){let P=!1;const X=new on;let re=null;const le=new on(0,0,0,0);return{setMask:function(Se){re!==Se&&!P&&(n.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){P=Se},setClear:function(Se,Ee,Ye,ae,ot){ot===!0&&(Se*=ae,Ee*=ae,Ye*=ae),X.set(Se,Ee,Ye,ae),le.equals(X)===!1&&(n.clearColor(Se,Ee,Ye,ae),le.copy(X))},reset:function(){P=!1,re=null,le.set(-1,0,0,0)}}}function i(){let P=!1,X=!1,re=null,le=null,Se=null;return{setReversed:function(Ee){if(X!==Ee){const Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),X=Ee;const ae=Se;Se=null,this.setClear(ae)}},getReversed:function(){return X},setTest:function(Ee){Ee?we(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!P&&(n.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(X&&(Ee=wv[Ee]),le!==Ee){switch(Ee){case cf:n.depthFunc(n.NEVER);break;case hf:n.depthFunc(n.ALWAYS);break;case uf:n.depthFunc(n.LESS);break;case cl:n.depthFunc(n.LEQUAL);break;case ff:n.depthFunc(n.EQUAL);break;case df:n.depthFunc(n.GEQUAL);break;case pf:n.depthFunc(n.GREATER);break;case mf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,X&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){P=!1,re=null,le=null,Se=null,X=!1}}}function s(){let P=!1,X=null,re=null,le=null,Se=null,Ee=null,Ye=null,ae=null,ot=null;return{setTest:function(Oe){P||(Oe?we(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Oe){X!==Oe&&!P&&(n.stencilMask(Oe),X=Oe)},setFunc:function(Oe,Te,ut){(re!==Oe||le!==Te||Se!==ut)&&(n.stencilFunc(Oe,Te,ut),re=Oe,le=Te,Se=ut)},setOp:function(Oe,Te,ut){(Ee!==Oe||Ye!==Te||ae!==ut)&&(n.stencilOp(Oe,Te,ut),Ee=Oe,Ye=Te,ae=ut)},setLocked:function(Oe){P=Oe},setClear:function(Oe){ot!==Oe&&(n.clearStencil(Oe),ot=Oe)},reset:function(){P=!1,X=null,re=null,le=null,Se=null,Ee=null,Ye=null,ae=null,ot=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new Le(0,0,0),C=0,R=!1,N=null,U=null,D=null,F=null,H=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let te=null,xe={};const Pe=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),Z=new on().fromArray(Pe),be=new on().fromArray(tt);function ke(P,X,re,le){const Se=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(P,Ee),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<re;Ye++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(X+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ee}const Ve={};Ve[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(cl),ye(!1),it(U0),we(n.CULL_FACE),ce(Hr);function we(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function We(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Yt(P,X){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[P]===X?!1:(n.bindFramebuffer(P,X),f[P]=X,!0)}function Ze(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function pt(P,X){let re=p,le=!1;if(P){re=d.get(X),re===void 0&&(re=[],d.set(X,re));const Se=P.textures;if(re.length!==Se.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Se.length;Ee<Ye;Ee++)re[Ee]=n.COLOR_ATTACHMENT0+Ee;re.length=Se.length,le=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,le=!0);le&&n.drawBuffers(re)}function wt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}const Q={[Ga]:n.FUNC_ADD,[$x]:n.FUNC_SUBTRACT,[Zx]:n.FUNC_REVERSE_SUBTRACT};Q[qx]=n.MIN,Q[Yx]=n.MAX;const me={[Kx]:n.ZERO,[Jx]:n.ONE,[Qx]:n.SRC_COLOR,[qm]:n.SRC_ALPHA,[sv]:n.SRC_ALPHA_SATURATE,[nv]:n.DST_COLOR,[ev]:n.DST_ALPHA,[jx]:n.ONE_MINUS_SRC_COLOR,[Ym]:n.ONE_MINUS_SRC_ALPHA,[iv]:n.ONE_MINUS_DST_COLOR,[tv]:n.ONE_MINUS_DST_ALPHA,[rv]:n.CONSTANT_COLOR,[av]:n.ONE_MINUS_CONSTANT_COLOR,[ov]:n.CONSTANT_ALPHA,[lv]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(P,X,re,le,Se,Ee,Ye,ae,ot,Oe){if(P===Hr){g===!0&&(We(n.BLEND),g=!1);return}if(g===!1&&(we(n.BLEND),g=!0),P!==Xx){if(P!==m||Oe!==R){if((_!==Ga||T!==Ga)&&(n.blendEquation(n.FUNC_ADD),_=Ga,T=Ga),Oe)switch(P){case Ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case F0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case O0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",P);break}else switch(P){case Ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case F0:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O0:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",P);break}E=null,M=null,w=null,v=null,S.set(0,0,0),C=0,m=P,R=Oe}return}Se=Se||X,Ee=Ee||re,Ye=Ye||le,(X!==_||Se!==T)&&(n.blendEquationSeparate(Q[X],Q[Se]),_=X,T=Se),(re!==E||le!==M||Ee!==w||Ye!==v)&&(n.blendFuncSeparate(me[re],me[le],me[Ee],me[Ye]),E=re,M=le,w=Ee,v=Ye),(ae.equals(S)===!1||ot!==C)&&(n.blendColor(ae.r,ae.g,ae.b,ot),S.copy(ae),C=ot),m=P,R=!1}function Ie(P,X){P.side===Vn?We(n.CULL_FACE):we(n.CULL_FACE);let re=P.side===ui;X&&(re=!re),ye(re),P.blending===Ko&&P.transparent===!1?ce(Hr):ce(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const le=P.stencilWrite;o.setTest(le),le&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function it(P){P!==Hx?(we(n.CULL_FACE),P!==U&&(P===U0?n.cullFace(n.BACK):P===Vx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),U=P}function Be(P){P!==D&&(G&&n.lineWidth(P),D=P)}function xt(P,X,re){P?(we(n.POLYGON_OFFSET_FILL),(F!==X||H!==re)&&(F=X,H=re,a.getReversed()&&(X=-X,re=-re),n.polygonOffset(X,re))):We(n.POLYGON_OFFSET_FILL)}function yt(P){P?we(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Ct(P){P===void 0&&(P=n.TEXTURE0+$-1),te!==P&&(n.activeTexture(P),te=P)}function k(P,X,re){re===void 0&&(te===null?re=n.TEXTURE0+$-1:re=te);let le=xe[re];le===void 0&&(le={type:void 0,texture:void 0},xe[re]=le),(le.type!==P||le.texture!==X)&&(te!==re&&(n.activeTexture(re),te=re),n.bindTexture(P,X||Ve[P]),le.type=P,le.texture=X)}function _n(){const P=xe[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(P){At("WebGLState:",P)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(P){At("WebGLState:",P)}}function fe(){try{n.texSubImage2D(...arguments)}catch(P){At("WebGLState:",P)}}function un(){try{n.texSubImage3D(...arguments)}catch(P){At("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(P){At("WebGLState:",P)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){At("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){At("WebGLState:",P)}}function y(){try{n.texStorage3D(...arguments)}catch(P){At("WebGLState:",P)}}function O(){try{n.texImage2D(...arguments)}catch(P){At("WebGLState:",P)}}function se(){try{n.texImage3D(...arguments)}catch(P){At("WebGLState:",P)}}function J(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function de(P,X){u[P]!==X&&(n.pixelStorei(P,X),u[P]=X)}function ve(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function q(P){be.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function Y(P,X){let re=c.get(X);re===void 0&&(re=new WeakMap,c.set(X,re));let le=re.get(P);le===void 0&&(le=n.getUniformBlockIndex(X,P.name),n.uniformBlockBinding(X,le,le),re.set(P,le))}function ge(P,X,re){const Se=c.get(X).get(P);l[Se]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,re),l[Se]=re)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,xe={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,E=null,M=null,T=null,w=null,v=null,S=new Le(0,0,0),C=0,R=!1,N=null,U=null,D=null,F=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:We,bindFramebuffer:Yt,getBoundFramebuffer:Ze,drawBuffers:pt,useProgram:wt,setBlending:ce,setMaterial:Ie,setFlipSided:ye,setCullFace:it,setLineWidth:Be,setPolygonOffset:xt,setScissorTest:yt,activeTexture:Ct,bindTexture:k,unbindTexture:_n,compressedTexImage2D:vt,compressedTexImage3D:zt,texImage2D:O,texImage3D:se,pixelStorei:de,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ge,texStorage2D:A,texStorage3D:y,texSubImage2D:fe,texSubImage3D:un,compressedTexSubImage2D:qe,compressedTexSubImage3D:Qe,scissor:ve,viewport:q,reset:De}}function V2(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):rh("canvas")}function _(A,y,O){let se=1;const J=Qe(A);if((J.width>O||J.height>O)&&(se=O/Math.max(J.width,J.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const de=Math.floor(se*J.width),ve=Math.floor(se*J.height);f===void 0&&(f=m(de,ve));const q=y?m(de,ve):f;return q.width=de,q.height=ve,q.getContext("2d").drawImage(A,0,0,de,ve),je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+de+"x"+ve+")."),q}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function E(A){return A.type===xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,y,O,se,J,de=!1){if(A!==null){if(n[A]!==void 0)return n[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8),O===n.UNSIGNED_SHORT&&ve&&(q=ve.R16_EXT),O===n.SHORT&&ve&&(q=ve.R16_SNORM_EXT)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),y===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8),O===n.UNSIGNED_SHORT&&ve&&(q=ve.RG16_EXT),O===n.SHORT&&ve&&(q=ve.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),y===n.RGB&&(O===n.UNSIGNED_SHORT&&ve&&(q=ve.RGB16_EXT),O===n.SHORT&&ve&&(q=ve.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),y===n.RGBA){const Y=de?sh:bt.getTransfer(J);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Y===Nt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ve&&(q=ve.RGBA16_EXT),O===n.SHORT&&ve&&(q=ve.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(A,y){let O;return A?y===null||y===xs||y===Ya?O=n.DEPTH24_STENCIL8:y===xi?O=n.DEPTH32F_STENCIL8:y===hl&&(O=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xs||y===Ya?O=n.DEPTH_COMPONENT24:y===xi?O=n.DEPTH_COMPONENT32F:y===hl&&(O=n.DEPTH_COMPONENT16),O}function S(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==Xn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){const y=new WeakRef(A);i.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){const y=i.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function N(A){D(A.target)}function U(A){F(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",U),R(A),j(A)}function H(){for(const A of p){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):D(y))}p.clear(),u.clear()}function $(A){const y=i.get(A);if(y.__webglInit===void 0)return;const O=A.source,se=d.get(O);if(se){const J=se[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(A),Object.keys(se).length===0&&d.delete(O)}i.remove(A)}function G(A){const y=i.get(A);n.deleteTexture(y.__webglTexture);const O=A.source,se=d.get(O);delete se[y.__cacheKey],a.memory.textures--}function j(A){const y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const O=A.depthTexture;if(O&&O.renderTarget===A&&D(O),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let de=0;de<y.__webglFramebuffer[J].length;de++)n.deleteFramebuffer(y.__webglFramebuffer[J][de]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const se=A.textures;for(let J=0,de=se.length;J<de;J++){const ve=i.get(se[J]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(se[J])}i.remove(A)}let W=0;function te(){W=0}function xe(){return W}function Pe(A){W=A}function tt(){const A=W;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Z(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function be(A,y){const O=i.get(A);if(A.isVideoTexture&&un(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const se=A.image;if(se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function ke(A,y){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ce(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function Ve(A,y){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ce(O,A,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function we(A,y){const O=i.get(A);if(A.version>0&&O.__version!==A.version){Ie(O,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const We={[qa]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[gf]:n.MIRRORED_REPEAT},Yt={[dn]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[z0]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[uv]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},Ze={[mv]:n.NEVER,[fg]:n.ALWAYS,[gv]:n.LESS,[hg]:n.LEQUAL,[xv]:n.EQUAL,[ug]:n.GEQUAL,[vv]:n.GREATER,[_v]:n.NOTEQUAL};function pt(A,y){let O=y.magFilter,se=y.minFilter;if(y.type===xi&&y.format!==qs&&y.format!==ks&&e.has("OES_texture_float_linear")===!1&&((O!==dn||se!==dn&&se!==Yh)&&Fs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=dn,se=se!==dn&&se!==Xn&&y.mipmaps.length>0?Yh:dn),n.texParameteri(A,n.TEXTURE_WRAP_S,We[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,We[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,We[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Yt[O]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Yt[se]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===dn||y.minFilter!==z0&&y.minFilter!==yr||y.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function wt(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),C(y));const se=y.source;let J=d.get(se);J===void 0&&(J={},d.set(se,J));const de=Z(y);if(de!==A.__cacheKey){J[de]===void 0&&(J[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[de].usedTimes++;const ve=J[A.__cacheKey];ve!==void 0&&(J[A.__cacheKey].usedTimes--,ve.usedTimes===0&&G(y)),A.__cacheKey=de,A.__webglTexture=J[de].texture}return O}function Q(A,y,O){return Math.floor(Math.floor(A/O)/y)}function me(A,y,O,se){const de=A.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,se,y.data);else{de.sort((De,P)=>De.start-P.start);let ve=0;for(let De=1;De<de.length;De++){const P=de[ve],X=de[De],re=P.start+P.count,le=Q(X.start,y.width,4),Se=Q(P.start,y.width,4);X.start<=re+1&&le===Se&&Q(X.start+X.count-1,y.width,4)===le?P.count=Math.max(P.count,X.start+X.count-P.start):(++ve,de[ve]=X)}de.length=ve+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let De=0,P=de.length;De<P;De++){const X=de[De],re=Math.floor(X.start/4),le=Math.ceil(X.count/4),Se=re%y.width,Ee=Math.floor(re/y.width),Ye=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ee,Ye,ae,O,se,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function ce(A,y,O){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);const J=wt(A,y),de=y.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+O);const ve=i.get(de);if(de.version!==ve.__version||J===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=bt.getPrimaries(bt.workingColorSpace),ot=y.colorSpace===pr?null:bt.getPrimaries(y.colorSpace),Oe=y.colorSpace===pr||ae===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=_(y.image,!1,s.maxTextureSize);Y=qe(y,Y);const ge=r.convert(y.format,y.colorSpace),De=r.convert(y.type);let P=w(y.internalFormat,ge,De,y.normalized,y.colorSpace,y.isVideoTexture);pt(se,y);let X;const re=y.mipmaps,le=y.isVideoTexture!==!0,Se=ve.__version===void 0||J===!0,Ee=de.dataReady,Ye=S(y,Y);if(y.isDepthTexture)P=v(y.format===ks,y.type),Se&&(le?t.texStorage2D(n.TEXTURE_2D,1,P,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,ge,De,null));else if(y.isDataTexture)if(re.length>0){le&&Se&&t.texStorage2D(n.TEXTURE_2D,Ye,P,re[0].width,re[0].height);for(let ae=0,ot=re.length;ae<ot;ae++)X=re[ae],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,ge,De,X.data):t.texImage2D(n.TEXTURE_2D,ae,P,X.width,X.height,0,ge,De,X.data);y.generateMipmaps=!1}else le?(Se&&t.texStorage2D(n.TEXTURE_2D,Ye,P,Y.width,Y.height),Ee&&me(y,Y,ge,De)):t.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,ge,De,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,P,re[0].width,re[0].height,Y.depth);for(let ae=0,ot=re.length;ae<ot;ae++)if(X=re[ae],y.format!==fs)if(ge!==null)if(le){if(Ee)if(y.layerUpdates.size>0){const Oe=Ep(X.width,X.height,y.format,y.type);for(const Te of y.layerUpdates){const ut=X.data.subarray(Te*Oe/X.data.BYTES_PER_ELEMENT,(Te+1)*Oe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Te,X.width,X.height,1,ge,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,Y.depth,ge,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,P,X.width,X.height,Y.depth,0,X.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,Y.depth,ge,De,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,P,X.width,X.height,Y.depth,0,ge,De,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&Se&&t.texStorage2D(n.TEXTURE_2D,Ye,P,re[0].width,re[0].height);for(let ae=0,ot=re.length;ae<ot;ae++)X=re[ae],y.format!==fs?ge!==null?le?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,ge,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,P,X.width,X.height,0,X.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,ge,De,X.data):t.texImage2D(n.TEXTURE_2D,ae,P,X.width,X.height,0,ge,De,X.data)}else if(y.isDataArrayTexture)if(le){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,P,Y.width,Y.height,Y.depth),Ee)if(y.layerUpdates.size>0){const ae=Ep(Y.width,Y.height,y.format,y.type);for(const ot of y.layerUpdates){const Oe=Y.data.subarray(ot*ae/Y.data.BYTES_PER_ELEMENT,(ot+1)*ae/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,Y.width,Y.height,1,ge,De,Oe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ge,De,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Y.width,Y.height,Y.depth,0,ge,De,Y.data);else if(y.isData3DTexture)le?(Se&&t.texStorage3D(n.TEXTURE_3D,Ye,P,Y.width,Y.height,Y.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ge,De,Y.data)):t.texImage3D(n.TEXTURE_3D,0,P,Y.width,Y.height,Y.depth,0,ge,De,Y.data);else if(y.isFramebufferTexture){if(Se)if(le)t.texStorage2D(n.TEXTURE_2D,Ye,P,Y.width,Y.height);else{let ae=Y.width,ot=Y.height;for(let Oe=0;Oe<Ye;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,P,ae,ot,0,ge,De,null),ae>>=1,ot>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ae){ae.appendChild(Y),u.add(y),ae.onpaint=ut=>{const Mn=ut.changedElements;for(const Fi of u)Mn.includes(Fi.image)&&(Fi.needsUpdate=!0)},ae.requestPaint();return}let ot;try{ot=ae.getElementImageDefaultSize(Y)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;ae.requestPaint();return}const Oe=Math.ceil(ot.width),Te=Math.ceil(ot.height);if(Oe===0||Te===0)return;(Se||A.__width!==Oe||A.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Oe,A.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Oe,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&Se){const ae=Qe(re[0]);t.texStorage2D(n.TEXTURE_2D,Ye,P,ae.width,ae.height)}for(let ae=0,ot=re.length;ae<ot;ae++)X=re[ae],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ge,De,X):t.texImage2D(n.TEXTURE_2D,ae,P,ge,De,X);y.generateMipmaps=!1}else if(le){if(Se){const ae=Qe(Y);t.texStorage2D(n.TEXTURE_2D,Ye,P,ae.width,ae.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,De,Y)}else t.texImage2D(n.TEXTURE_2D,0,P,ge,De,Y);E(y)&&y.mipmapsAutoUpdate===!0&&M(se),ve.__version=de.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ie(A,y,O){if(y.image.length!==6)return;const se=wt(A,y),J=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const de=i.get(J);if(J.version!==de.__version||se===!0){t.activeTexture(n.TEXTURE0+O);const ve=bt.getPrimaries(bt.workingColorSpace),q=y.colorSpace===pr?null:bt.getPrimaries(y.colorSpace),Y=y.colorSpace===pr||ve===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const ge=y.isCompressedTexture||y.image[0].isCompressedTexture,De=y.image[0]&&y.image[0].isDataTexture,P=[];for(let Te=0;Te<6;Te++)!ge&&!De?P[Te]=_(y.image[Te],!0,s.maxCubemapSize):P[Te]=De?y.image[Te].image:y.image[Te],P[Te]=qe(y,P[Te]);const X=P[0],re=r.convert(y.format,y.colorSpace),le=r.convert(y.type);let Se=w(y.internalFormat,re,le,y.normalized,y.colorSpace);const Ee=y.isVideoTexture!==!0,Ye=de.__version===void 0||se===!0,ae=J.dataReady;let ot=S(y,X);pt(n.TEXTURE_CUBE_MAP,y);let Oe;if(y.isDepthTexture){if(Se=v(y.format===ks,y.type),Ye)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,X.width,X.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,X.width,X.height,0,re,le,null)}else if(ge){Ee&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Se,X.width,X.height);for(let Te=0;Te<6;Te++){Oe=P[Te].mipmaps;for(let ut=0;ut<Oe.length;ut++){const Mn=Oe[ut];y.format!==fs?re!==null?Ee?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut,0,0,Mn.width,Mn.height,re,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut,Se,Mn.width,Mn.height,0,Mn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut,0,0,Mn.width,Mn.height,re,le,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut,Se,Mn.width,Mn.height,0,re,le,Mn.data)}}}else{if(Oe=y.mipmaps,Ee&&Ye){Oe.length>0&&ot++;const Te=Qe(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(De){Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,P[Te].width,P[Te].height,re,le,P[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,P[Te].width,P[Te].height,0,re,le,P[Te].data);for(let ut=0;ut<Oe.length;ut++){const Fi=Oe[ut].image[Te].image;Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut+1,0,0,Fi.width,Fi.height,re,le,Fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut+1,Se,Fi.width,Fi.height,0,re,le,Fi.data)}}else{Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,le,P[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,re,le,P[Te]);for(let ut=0;ut<Oe.length;ut++){const Mn=Oe[ut];Ee?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut+1,0,0,re,le,Mn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ut+1,Se,re,le,Mn.image[Te])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),de.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ye(A,y,O,se,J,de){const ve=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=w(O.internalFormat,ve,q,O.normalized,O.colorSpace),ge=i.get(y),De=i.get(O);if(De.__renderTarget=y,!ge.__hasExternalTextures){const P=Math.max(1,y.width>>de),X=Math.max(1,y.height>>de);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,de,Y,P,X,y.depth,0,ve,q,null):t.texImage2D(J,de,Y,P,X,0,ve,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),fe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,J,De.__webglTexture,0,zt(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,J,De.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(A,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){const se=y.depthTexture,J=se&&se.isDepthTexture?se.type:null,de=v(y.stencilBuffer,J),ve=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(y),de,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(y),de,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,de,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,A)}else{const se=y.textures;for(let J=0;J<se.length;J++){const de=se[J],ve=r.convert(de.format,de.colorSpace),q=r.convert(de.type),Y=w(de.internalFormat,ve,q,de.normalized,de.colorSpace);fe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(y),Y,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(y),Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(A,y,O){const se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(y.depthTexture);J.__renderTarget=y;const de=se?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||de.width!==y.width||de.height!==y.height)&&(de.width=y.width,de.height=y.height,y.depthTexture.needsUpdate=!0),se?we(y.depthTexture,0):be(y.depthTexture,0);const ve=J.__webglTexture,q=zt(y),Y=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ge=y.depthTexture.format===ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===qs)fe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Y,ve,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Y,ve,0);else if(y.depthTexture.format===ks)fe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Y,ve,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Y,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(A){const y=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const se=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",J)};se.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=se}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let se=0;se<6;se++)Be(y.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Be(y.__webglFramebuffer[0],A,0):Be(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),it(y.__webglDepthbuffer[se],A,!1);else{const J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),it(y.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(A,y,O){const se=i.get(A);y!==void 0&&ye(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&xt(A)}function Ct(A){const y=A.texture,O=i.get(A),se=i.get(y);A.addEventListener("dispose",U),C(A);const J=A.textures,de=A.isWebGLCubeRenderTarget===!0,ve=J.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,a.memory.textures++),de){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ve)for(let q=0,Y=J.length;q<Y;q++){const ge=i.get(J[q]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&fe(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){const Y=J[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const ge=r.convert(Y.format,Y.colorSpace),De=r.convert(Y.type),P=w(Y.internalFormat,ge,De,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=zt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),it(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),pt(n.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)ye(O.__webglFramebuffer[q][Y],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ye(O.__webglFramebuffer[q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let q=0,Y=J.length;q<Y;q++){const ge=J[q],De=i.get(ge);let P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,De.__webglTexture),pt(P,ge),ye(O.__webglFramebuffer,A,ge,n.COLOR_ATTACHMENT0+q,P,0),E(ge)&&M(P)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,se.__webglTexture),pt(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)ye(O.__webglFramebuffer[Y],A,y,n.COLOR_ATTACHMENT0,q,Y);else ye(O.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,q,0);E(y)?M(q):y.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&xt(A)}function k(A){const y=A.textures;for(let O=0,se=y.length;O<se;O++){const J=y[O];if(E(J)&&J.mipmapsAutoUpdate===!0){const de=T(A),ve=i.get(J).__webglTexture;t.bindTexture(de,ve),M(de),t.unbindTexture()}}}const _n=[];function vt(A){if(A.samples>0){if(fe(A)===!1){const y=A.textures,O=A.width,se=A.height;let J=n.COLOR_BUFFER_BIT;const de=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(A),q=y.length>1;if(q)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const De=i.get(y[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,O,se,0,0,O,se,J,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_n.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const De=i.get(y[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function zt(A){return Math.min(s.maxSamples,A.samples)}function fe(A){const y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function un(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function qe(A,y){const O=A.colorSpace,se=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==ih&&O!==pr&&(bt.getTransfer(O)===Nt?(se!==fs||J!==wi)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",O)),y}function Qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=te,this.getTextureUnits=xe,this.setTextureUnits=Pe,this.setTexture2D=be,this.setTexture2DArray=ke,this.setTexture3D=Ve,this.setTextureCube=we,this.rebindTextures=yt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=fe,this.dispose=H}function W2(n,e){function t(i,s=pr){let r;const a=bt.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===Ad)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ag)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===og)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sg)return n.BYTE;if(i===rg)return n.SHORT;if(i===hl)return n.UNSIGNED_SHORT;if(i===Td)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===qi)return n.HALF_FLOAT;if(i===lg)return n.ALPHA;if(i===cg)return n.RGB;if(i===fs)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Cd)return n.RED;if(i===Pd)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===Ld)return n.RG_INTEGER;if(i===Id)return n.RGBA_INTEGER;if(i===Lc||i===Ic||i===kc||i===Dc)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xf||i===vf||i===_f||i===Mf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_f)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yf||i===Sf||i===bf||i===wf||i===Ef||i===eh||i===Tf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yf||i===Sf)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wf)return r.COMPRESSED_R11_EAC;if(i===Ef)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eh)return r.COMPRESSED_RG11_EAC;if(i===Tf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Af||i===Rf||i===Cf||i===Pf||i===Lf||i===If||i===kf||i===Df||i===Nf||i===Uf||i===Ff||i===Of||i===zf||i===Bf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Af)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===If)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Df)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ff)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Of)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bf)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gf||i===Hf||i===Vf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gf)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wf||i===Xf||i===th||i===$f)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$f)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ya?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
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

}`;class Z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Eg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ks({vertexShader:X2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q2 extends la{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Z2,m={},_=t.getContextAttributes();let E=null,M=null;const T=[],w=[],v=new ne;let S=null,C=null;const R=new Ii;R.viewport=new on;const N=new Ii;N.viewport=new on;const U=[R,N],D=new nM;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let be=T[Z];return be===void 0&&(be=new su,T[Z]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Z){let be=T[Z];return be===void 0&&(be=new su,T[Z]=be),be.getGripSpace()},this.getHand=function(Z){let be=T[Z];return be===void 0&&(be=new su,T[Z]=be),be.getHandSpace()};function $(Z){const be=w.indexOf(Z.inputSource);if(be===-1)return;const ke=T[be];ke!==void 0&&(ke.update(Z.inputSource,Z.frame,c||a),ke.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){const be=w[Z];be!==null&&(w[Z]=null,T[Z].disconnect(be))}F=null,H=null,g.reset();for(const Z in m)delete m[Z];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ve=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=_.stencil?ks:qs,Ve=_.stencil?Ya:xs);const We={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new $i(f.textureWidth,f.textureHeight,{format:fs,type:wi,depthTexture:new ea(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ke={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new $i(d.framebufferWidth,d.framebufferHeight,{format:fs,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Z){for(let be=0;be<Z.removed.length;be++){const ke=Z.removed[be],Ve=w.indexOf(ke);Ve>=0&&(w[Ve]=null,T[Ve].disconnect(ke))}for(let be=0;be<Z.added.length;be++){const ke=Z.added[be];let Ve=w.indexOf(ke);if(Ve===-1){for(let We=0;We<T.length;We++)if(We>=w.length){w.push(ke),Ve=We;break}else if(w[We]===null){w[We]=ke,Ve=We;break}if(Ve===-1)break}const we=T[Ve];we&&we.connect(ke)}}function W(Z,be){be===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(be.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let be=Z.near,ke=Z.far;g.texture!==null&&(g.depthNear>0&&(be=g.depthNear),g.depthFar>0&&(ke=g.depthFar)),D.near=N.near=R.near=be,D.far=N.far=R.far=ke,(F!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,H=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const Ve=Z.parent,we=D.cameras;W(D,Ve);for(let We=0;We<we.length;We++)W(we[We],Ve);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,D,Ve)};function te(Z,be,ke){ke===null?Z.matrix.copy(be.matrixWorld):(Z.matrix.copy(ke.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(be.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(be.projectionMatrix),Z.projectionMatrixInverse.copy(be.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let xe=null;function Pe(Z,be){if(h=be.getViewerPose(c||a),p=be,h!==null){const ke=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ve=!1;ke.length!==D.cameras.length&&(D.cameras.length=0,Ve=!0);for(let Ze=0;Ze<ke.length;Ze++){const pt=ke[Ze];let wt=null;if(d!==null)wt=d.getViewport(pt);else{const me=u.getViewSubImage(f,pt);wt=me.viewport,Ze===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let Q=U[Ze];Q===void 0&&(Q=new Ii,Q.layers.enable(Ze),Q.viewport=new on,U[Ze]=Q),Q.matrix.fromArray(pt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(pt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(wt.x,wt.y,wt.width,wt.height),Ze===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ve===!0&&D.cameras.push(Q)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Ze=u.getDepthInformation(ke[0]);Ze&&Ze.isValid&&Ze.texture&&g.init(Ze,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Ze=0;Ze<ke.length;Ze++){const pt=ke[Ze].camera;if(pt){let wt=m[pt];wt||(wt=new Eg,m[pt]=wt);const Q=u.getCameraImage(pt);wt.sourceTexture=Q}}}}for(let ke=0;ke<T.length;ke++){const Ve=w[ke],we=T[ke];Ve!==null&&we!==void 0&&we.update(Ve,be,c||a)}xe&&xe(Z,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),p=null}const tt=new zg;tt.setAnimationLoop(Pe),this.setAnimationLoop=function(Z){xe=Z},this.dispose=function(){}}}const Y2=new Rt,Kg=new at;Kg.set(-1,0,0,0,1,0,0,0,1);function K2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Dg(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ui&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ui&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),E=_.envMap,M=_.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ui&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J2(n,e,t,i){let s={},r={};function a(_,E){const M=E.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,E){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));const T=E.program;i.updateUBOMapping(_,T);const w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const E=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(_){const E=s[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,v=M.length;w<v;w++){const S=M[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],w,C,T);else h(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,E,M,T){if(f(_,E,M,T)===!0){const w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){const R=v[C],N=x(R,!0);u(R,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function f(_,E,M,T){const w=_.value,v=E+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);const S=T[v];let C=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(C=!0);return C}return d(w,T,v)}function d(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{const T=E[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const E=_.uniforms;let M=0;const T=16;for(let v=0,S=E.length;v<S;v++){const C=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,N=C.length;R<N;R++){const U=C[R],D=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(E[v])||Array.isArray(U.value);let H=M;for(let G=0,j=D.length;G<j;G++){const W=D[G],te=x(W,F),xe=M%T,Pe=xe%te.boundary,tt=xe+Pe;M+=Pe,tt!==0&&T-tt<te.storage&&(M+=T-tt),G===0&&(H=M),M+=te.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function x(_,E){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){const E=_.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}const Q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ns=null;function j2(){return ns===null&&(ns=new Sg(Q2,16,16,jr,qi),ns.name="DFG_LUT",ns.minFilter=Xn,ns.magFilter=Xn,ns.wrapS=Us,ns.wrapT=Us,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}class Jg{constructor(e={}){const{canvas:t=Sv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=wi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,g=new Set([Id,Ld,Pd]),m=new Set([wi,xs,hl,Ya,Ad,Rd]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const v=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,D=null,F=null,H=null;this._outputColorSpace=On;let $=0,G=0,j=null,W=-1,te=null;const xe=new on,Pe=new on;let tt=null;const Z=new Le(0);let be=0,ke=t.width,Ve=t.height,we=1,We=null,Yt=null;const Ze=new on(0,0,ke,Ve),pt=new on(0,0,ke,Ve);let wt=!1;const Q=new dl,me=new Bd;let ce=!1,Ie=!1;const ye=new Rt,it=new L,Be=new on,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Ct(){return j===null?we:1}let k=i;function _n(b,I){return t.getContext(b,I)}let vt,zt,fe,un,qe,Qe,A,y,O,se,J,de,ve,q,Y,ge,De,P,X,re,le,Se,Ee;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ed}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){const I="webgl2";if(k=_n(I,b),k===null)throw _n(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(b){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),At("WebGLRenderer: "+b.message),b}function Ye(){vt=new ib(k),vt.init(),le=new W2(k,vt),zt=new $S(k,vt,e,le),fe=new H2(k,vt),zt.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),D=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),un=new ab(k),qe=new R2,Qe=new V2(k,vt,fe,qe,zt,le,un),A=new nb(R),y=new sM(k),Se=new WS(k,y),O=new sb(k,y,un,Se),se=new lb(k,O,y,Se,un),P=new ob(k,zt,Qe),Y=new ZS(qe),J=new A2(R,A,vt,zt,Se,Y),de=new K2(R,qe),ve=new P2,q=new U2(vt),De=new VS(R,A,fe,se,p,l),ge=new G2(R,se,zt),Ee=new J2(k,un,zt,fe),X=new XS(k,vt,un),re=new rb(k,vt,un),un.programs=J.programs,R.capabilities=zt,R.extensions=vt,R.properties=qe,R.renderLists=ve,R.shadowMap=ge,R.state=fe,R.info=un}x!==wi&&(C=new hb(x,t.width,t.height,o,s,r));const ae=new q2(R,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b===void 0||b===we||(we=b,this.setSize(ke,Ve,!1))},this.getSize=function(b){return b.set(ke,Ve)},this.setSize=function(b,I,V=!0){if(ae.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=b,Ve=I,t.width=Math.floor(b*we),t.height=Math.floor(I*we),V===!0&&(t.style.width=b+"px",t.style.height=I+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(ke*we,Ve*we).floor()},this.setDrawingBufferSize=function(b,I,V){ke=b,Ve=I,we=V,t.width=Math.floor(b*V),t.height=Math.floor(I*V),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(x===wi){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xe)},this.getViewport=function(b){return b.copy(Ze)},this.setViewport=function(b,I,V,z){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,I,V,z),fe.viewport(xe.copy(Ze).multiplyScalar(Ct()).round())},this.getScissor=function(b){return b.copy(pt)},this.setScissor=function(b,I,V,z){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,I,V,z),fe.scissor(Pe.copy(pt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(b){fe.setScissorTest(wt=b)},this.setOpaqueSort=function(b){We=b},this.setTransparentSort=function(b){Yt=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,V=!0){let z=0;if(b){let B=!1;if(j!==null){const _e=j.texture.format;B=g.has(_e)}if(B){const _e=j.texture.type,Ne=m.has(_e),Me=De.getClearColor(),Re=De.getClearAlpha(),He=Me.r,Je=Me.g,St=Me.b;Ne?(_[0]=He,_[1]=Je,_[2]=St,_[3]=Re,k.clearBufferuiv(k.COLOR,0,_)):(E[0]=He,E[1]=Je,E[2]=St,E[3]=Re,k.clearBufferiv(k.COLOR,0,E))}else z|=k.COLOR_BUFFER_BIT}I&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),De.dispose(),ve.dispose(),q.dispose(),Qe.dispose(),qe.dispose(),A.dispose(),se.dispose(),O.dispose(),Se.dispose(),Ee.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",T0),ae.removeEventListener("sessionend",A0),Tr.stop()};function ot(b){b.preventDefault(),ah("WebGLRenderer: Context Lost."),N=!0}function Oe(){ah("WebGLRenderer: Context Restored."),N=!1;const b=un.autoReset,I=ge.enabled,V=ge.autoUpdate,z=ge.needsUpdate,B=ge.type;Ye(),un.autoReset=b,ge.enabled=I,ge.autoUpdate=V,ge.needsUpdate=z,ge.type=B}function Te(b){At("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ut(b){const I=b.target;I.removeEventListener("dispose",ut),Mn(I)}function Mn(b){Fi(b),qe.remove(b)}function Fi(b){const I=qe.get(b).programs;I!==void 0&&(I.forEach(function(V){J.releaseProgram(V)}),(b.isShaderMaterial||b.isNodeMaterial)&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,V,z,B,_e){I===null&&(I=xt);const Ne=B.isMesh&&B.matrixWorld.determinantAffine()<0,Me=zx(b,I,V,z,B);fe.setMaterial(z,Ne);let Re=V.index,He=1;if(z.wireframe===!0){if(Re=O.getWireframeAttribute(V),Re===void 0)return;He=2}const Je=V.drawRange,St=V.attributes.position;let Fe=Je.start*He,_t=(Je.start+Je.count)*He;_e!==null&&(Fe=Math.max(Fe,_e.start*He),_t=Math.min(_t,(_e.start+_e.count)*He)),Re!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Re.count)):St!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,St.count));const fn=_t-Fe;if(fn<0||fn===1/0)return;Se.setup(B,z,Me,V,Re);let Wt,Bt=X;if(Re!==null&&(Wt=y.get(Re),Bt=re,Bt.setIndex(Wt)),B.isMesh)z.wireframe===!0?(fe.setLineWidth(z.wireframeLinewidth*Ct()),Bt.setMode(k.LINES)):Bt.setMode(k.TRIANGLES);else if(B.isLine){let qn=z.linewidth;qn===void 0&&(qn=1),fe.setLineWidth(qn*Ct()),B.isLineSegments?Bt.setMode(k.LINES):B.isLineLoop?Bt.setMode(k.LINE_LOOP):Bt.setMode(k.LINE_STRIP)}else B.isPoints?Bt.setMode(k.POINTS):B.isSprite&&Bt.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const qn=B._multiDrawStarts,Ue=B._multiDrawCounts,ii=B._multiDrawCount,Lt=Re?y.get(Re).bytesPerElement:1,Ar=qe.get(z).currentProgram.getUniforms();for(let Yn=0;Yn<ii;Yn++)Ar.setValue(k,"_gl_DrawID",Yn),Bt.render(qn[Yn]/Lt,Ue[Yn])}else if(B.isInstancedMesh)Bt.renderInstances(Fe,fn,B.count);else if(V.isInstancedBufferGeometry){const qn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ue=Math.min(V.instanceCount,qn);Bt.renderInstances(Fe,fn,Ue)}else Bt.render(Fe,fn)};function E0(b,I,V,z){U!==null&&b.isNodeMaterial&&U.setObject(z,b),ce===!0&&Y.setState(b,V,!1),b.transparent===!0&&b.side===Vn&&b.forceSinglePass===!1?(b.side=ui,b.needsUpdate=!0,Mo(b,I,z),b.side=Jr,b.needsUpdate=!0,Mo(b,I,z),b.side=Vn):Mo(b,I,z)}this.compile=function(b,I,V=null){V===null&&(V=b),U!==null&&U.renderStart(b,I,V),w=q.get(V),w.init(I),S.push(w),V.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),b!==V&&b.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,ce=Y.init(this.clippingPlanes,Ie),ce===!0&&Y.setGlobalState(this.clippingPlanes,I),U!==null&&ge.render(w.state.shadowsArray,V,I);const z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const _e=B.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){const Me=_e[Ne];E0(Me,V,I,B),z.add(Me)}else E0(_e,V,I,B),z.add(_e)}),w=S.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(b,I,V=null){const z=this.compile(b,I,V);return new Promise(B=>{function _e(){if(z.forEach(function(Ne){const Re=qe.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&z.delete(Ne)}),z.size===0){B(b);return}setTimeout(_e,10)}vt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Zh=null;function Fx(b){Zh&&Zh(b)}function T0(){Tr.stop()}function A0(){Tr.start()}const Tr=new zg;Tr.setAnimationLoop(Fx),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(b){Zh=b,ae.setAnimationLoop(b),b===null?Tr.stop():Tr.start()},ae.addEventListener("sessionstart",T0),ae.addEventListener("sessionend",A0),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(b,I);const V=ae.enabled===!0&&ae.isPresenting===!0,z=C!==null&&(j===null||V)&&C.begin(R,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,j),w=q.get(b,S.length),w.init(I),w.state.textureUnits=Qe.getTextureUnits(),S.push(w),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?me.setFromArrayCamera(I):Q.setFromProjectionMatrix(ye,Xi,I.reversedDepth),Ie=this.localClippingEnabled,ce=Y.init(this.clippingPlanes,Ie),T=ve.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Ne=R.xr.getDepthSensingMesh();Ne!==null&&qh(Ne,I,-1/0,R.sortObjects)}qh(b,I,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(We,Yt),yt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,yt&&De.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Y.beginShadows();const B=w.state.shadowsArray;if(ge.render(B,b,I),ce===!0&&Y.endShadows(),(z&&C.hasRenderPass())===!1){const Ne=T.opaque,Me=T.transmissive;if(w.setupLights(),I.isArrayCamera){const Re=I.cameras;if(Me.length>0)for(let He=0,Je=Re.length;He<Je;He++){const St=Re[He];C0(Ne,Me,b,St)}yt&&De.render(b);for(let He=0,Je=Re.length;He<Je;He++){const St=Re[He];R0(T,b,St,St.viewport)}}else Me.length>0&&C0(Ne,Me,b,I),yt&&De.render(b),R0(T,b,I)}j!==null&&G===0&&(Qe.updateMultisampleRenderTarget(j),Qe.updateRenderTargetMipmap(j)),z&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),Se.resetDefaultState(),W=-1,te=null,S.pop(),S.length>0?(w=S[S.length-1],Qe.setTextureUnits(w.state.textureUnits),ce===!0&&Y.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function qh(b,I,V,z){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Ne=I.isArrayCamera?me:Q;if(!b.frustumCulled||b.intersectsFrustum(Ne)){z&&Be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);const Me=se.update(b),Re=b.material;Re.visible&&T.push(b,Me,Re,V,Be.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){const Ne=I.isArrayCamera?me:Q;if(!b.frustumCulled||b.intersectsFrustum(Ne)){const Me=se.update(b),Re=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Be.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Be.copy(Me.boundingSphere.center)),Be.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(Re)){const He=Me.groups;for(let Je=0,St=He.length;Je<St;Je++){const Fe=He[Je],_t=Re[Fe.materialIndex];_t&&_t.visible&&T.push(b,Me,_t,V,Be.z,Fe,I)}}else Re.visible&&T.push(b,Me,Re,V,Be.z,null,I)}}}const _e=b.children;for(let Ne=0,Me=_e.length;Ne<Me;Ne++)qh(_e[Ne],I,V,z)}function R0(b,I,V,z){const{opaque:B,transmissive:_e,transparent:Ne}=b;w.setupLightsView(V),ce===!0&&Y.setGlobalState(R.clippingPlanes,V),z&&fe.viewport(xe.copy(z)),B.length>0&&kl(B,I,V),_e.length>0&&kl(_e,I,V),Ne.length>0&&kl(Ne,I,V),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function C0(b,I,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const Fe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new $i(1,1,{generateMipmaps:!0,type:Fe?qi:wi,minFilter:yr,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const _e=w.state.transmissionRenderTarget[z.id],Ne=z.viewport||xe;_e.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);const Me=R.getRenderTarget(),Re=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(Z),be=R.getClearAlpha(),be<1&&R.setClearColor(16777215,.5),R.clear(),yt&&De.render(V);const Je=R.toneMapping;R.toneMapping=Hs;const St=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ce===!0&&Y.setGlobalState(R.clippingPlanes,z),kl(b,V,z),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,fn=I.length;_t<fn;_t++){const Wt=I[_t],{object:Bt,geometry:qn,material:Ue,group:ii}=Wt;if(Ue.side===Vn&&Bt.layers.test(z.layers)){const Lt=Ue.side;Ue.side=ui,Ue.needsUpdate=!0,P0(Bt,V,z,qn,Ue,ii),Ue.side=Lt,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e))}R.setRenderTarget(Me,Re,He),R.setClearColor(Z,be),St!==void 0&&(z.viewport=St),R.toneMapping=Je}function kl(b,I,V){const z=I.isScene===!0?I.overrideMaterial:null;for(let B=0,_e=b.length;B<_e;B++){const Ne=b[B],{object:Me,geometry:Re,group:He}=Ne;let Je=Ne.material;Je.allowOverride===!0&&z!==null&&(Je=z),Me.layers.test(V.layers)&&P0(Me,I,V,Re,Je,He)}}function P0(b,I,V,z,B,_e){U!==null&&B.isNodeMaterial&&U.setObject(b,B),b.onBeforeRender(R,I,V,z,B,_e),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(R,I,V,z,b,_e),B.transparent===!0&&B.side===Vn&&B.forceSinglePass===!1?(B.side=ui,B.needsUpdate=!0,R.renderBufferDirect(V,I,z,B,b,_e),B.side=Jr,B.needsUpdate=!0,R.renderBufferDirect(V,I,z,B,b,_e),B.side=Vn):R.renderBufferDirect(V,I,z,B,b,_e),b.onAfterRender(R,I,V,z,B,_e)}function L0(b){let I=0;for(const V of b)V.texture!==null&&I++;return I}function Mo(b,I,V){I.isScene!==!0&&(I=xt);const z=qe.get(b),B=w.state.lights,_e=w.state.shadowsArray,Ne=B.state.version,Me=J.getParameters(b,B.state,_e,I,V,w.state.lightProbeGridArray),Re=J.getProgramCacheKey(Me);let He=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;const Je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",ut),He=new Map,z.programs=He,z.programVariants=new Map);let St=He.get(Re);if(St!==void 0){if(z.currentProgram===St&&z.lightsStateVersion===Ne)return k0(b,Me),St}else Me.uniforms=J.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,V,Me),b.onBeforeCompile(Me,R),St=J.acquireProgram(Me,Re),He.set(Re,St),z.uniforms=Me.uniforms;const Fe=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=Y.uniform),k0(b,Me),z.needsLights=Gx(b),z.lightsStateVersion=Ne,z.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.sunLights.value=B.state.sun,Fe.sunLightShadows.value=B.state.sunShadow,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.sunShadowMatrix.value=B.state.sunShadowMatrix,Fe.sunShadowCascade.value=B.state.sunShadowCascade,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),z.numLightProbeGrids=L0(w.state.lightProbeGridArray),z.currentProgram=St,z.uniformsList=null,St}function Ox(b,I,V,z,B){const _e=qe.get(b),Ne=_e.currentProgram.id+","+z+","+B;let Me=_e.programVariants.get(Ne);return Me===void 0?(Me=Mo(b,I,V),_e.programVariants.set(Ne,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=B),Me}function I0(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=Nc.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function k0(b,I){const V=qe.get(b);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function zx(b,I,V,z,B){I.isScene!==!0&&(I=xt),Qe.resetTextureUnits();const _e=I.fog,Ne=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,Me=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bt.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,He=A.get(z.envMap||Ne,Re),Je=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,St=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!V.morphAttributes.position,_t=!!V.morphAttributes.normal,fn=!!V.morphAttributes.color;let Wt=Hs;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Wt=R.toneMapping);const Bt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qn=Bt!==void 0?Bt.length:0,Ue=qe.get(z),ii=w.state.lights;if(ce===!0&&(Ie===!0||b!==te)){const Kt=b===te&&z.id===W;Y.setState(z,b,Kt)}let Lt=!1,Ar=!1;z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ii.state.version||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==He||z.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Y.numPlanes||Ue.numIntersection!==Y.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==St||Ue.morphTargets!==Fe||Ue.morphNormals!==_t||Ue.morphColors!==fn||Ue.morphTargetsCount!==qn||Ue.numLightProbeGrids!==L0(w.state.lightProbeGridArray)?Lt=!0:(Ue.outputColorSpace!==Me||Ue.toneMapping!==Wt)&&(Ar=!0):(Lt=!0,Ue.__version=z.version);let Yn=Ue.currentProgram;(Lt===!0||Ar===!0)&&(Yn=Ar===!0?Ox(z,I,B,Me,Wt):Mo(z,I,B),U&&z.isNodeMaterial&&U.onUpdateProgram(z,Yn,Ue));let Dl=!1,tr=!1,Rr=!1;const Tt=Yn.getUniforms(),Un=Ue.uniforms;if(fe.useProgram(Yn.program)&&(Dl=!0,tr=!0,Rr=!0),z.id!==W&&(W=z.id,tr=!0),Dl||te!==b){fe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Tt.setValue(k,"projectionMatrix",b.projectionMatrix),Tt.setValue(k,"viewMatrix",b.matrixWorldInverse);const Tn=Tt.map.cameraPosition;Tn!==void 0&&Tn.setValue(k,it.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,tr=!0,Rr=!0)}if(Ue.needsLights&&(ii.state.sunShadowMap.length>0&&Tt.setValue(k,"sunShadowMap",ii.state.sunShadowMap,Qe),ii.state.directionalShadowMap.length>0&&Tt.setValue(k,"directionalShadowMap",ii.state.directionalShadowMap,Qe),ii.state.spotShadowMap.length>0&&Tt.setValue(k,"spotShadowMap",ii.state.spotShadowMap,Qe),ii.state.pointShadowMap.length>0&&Tt.setValue(k,"pointShadowMap",ii.state.pointShadowMap,Qe)),B.isSkinnedMesh){Tt.setOptional(k,B,"bindMatrix"),Tt.setOptional(k,B,"bindMatrixInverse");const Kt=B.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Tt.setValue(k,"boneTexture",Kt.boneTexture,Qe))}B.isBatchedMesh&&(Tt.setOptional(k,B,"batchingTexture"),Tt.setValue(k,"batchingTexture",B._matricesTexture,Qe),Tt.setOptional(k,B,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",B._indirectTexture,Qe),Tt.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",B._colorsTexture,Qe));const Oi=V.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&P.update(B,V,Yn),(tr||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Tt.setValue(k,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(Un.envMapIntensity.value=I.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=j2()),tr){if(Tt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&Bx(Un,Rr),_e&&z.fog===!0&&de.refreshFogUniforms(Un,_e),de.refreshMaterialUniforms(Un,z,we,Ve,w.state.transmissionRenderTarget[b.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Kt=M;let Tn=0;for(const ji of w.state.lightProbeGridArray)ji.texture!==null&&(Kt.textures[Tn]=ji.texture,Kt.min[Tn]=ji.boundingBox.min,Kt.max[Tn]=ji.boundingBox.max,Kt.resolution[Tn]=ji.resolution,Kt.intensity[Tn]=ji.intensity,Tn++);for(const ji in Kt)Kt[ji].length=Tn;Un.probesSH.value=Kt.textures,Un.probesMin.value=Kt.min,Un.probesMax.value=Kt.max,Un.probesResolution.value=Kt.resolution,Un.probesIntensity.value=Kt.intensity}Nc.upload(k,I0(Ue),Un,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Nc.upload(k,I0(Ue),Un,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Tt.setValue(k,"center",B.center),Tt.setValue(k,"modelViewMatrix",B.modelViewMatrix),Tt.setValue(k,"normalMatrix",B.normalMatrix),Tt.setValue(k,"modelMatrix",B.matrixWorld),z.uniformsGroups!==void 0){const Kt=z.uniformsGroups;for(let Tn=0,ji=Kt.length;Tn<ji;Tn++){const N0=Kt[Tn];Ee.update(N0,Yn),Ee.bind(N0,Yn)}}return Yn}function Bx(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Gx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,I,V){const z=qe.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qe.get(b.texture).__webglTexture=I,qe.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){const V=qe.get(b);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,V=0){j=b,$=I,G=V;let z=null,B=!1,_e=!1;if(b){const Me=qe.get(b);if(Me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),xe.copy(b.viewport),Pe.copy(b.scissor),tt=b.scissorTest,fe.viewport(xe),fe.scissor(Pe),fe.setScissorTest(tt),W=-1;return}else if(Me.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Me.__hasExternalTextures)Qe.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Je=b.depthTexture;if(Me.__boundDepthTexture!==Je){if(Je!==null&&qe.has(Je)&&(b.width!==Je.image.width||b.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}const Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);const He=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[I])?z=He[I][V]:z=He[I],B=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?z=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[V]:z=He,xe.copy(b.viewport),Pe.copy(b.scissor),tt=b.scissorTest}else xe.copy(Ze).multiplyScalar(we).round(),Pe.copy(pt).multiplyScalar(we).round(),tt=wt;if(V!==0&&(z=D),fe.bindFramebuffer(k.FRAMEBUFFER,z)&&fe.drawBuffers(b,z),fe.viewport(xe),fe.scissor(Pe),fe.setScissorTest(tt),B){const Me=qe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,Me.__webglTexture,V)}else if(_e){const Me=I;for(let Re=0;Re<b.textures.length;Re++){const He=qe.get(b.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,He.__webglTexture,V,Me)}}else if(b!==null&&V!==0){const Me=qe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,V)}W=-1};function D0(b){const I=qe.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=zt.textureFormatReadable(b.format),I.__typeReadable=zt.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,V,z,B,_e,Ne,Me=0){if(!(b&&b.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re){const He=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Re);try{const Je=b.textures[Me],St=Je.format,Fe=Je.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const _t=D0(Je);if(_t.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-z&&V>=0&&V<=b.height-B&&k.readPixels(I,V,z,B,le.convert(St),le.convert(Fe),_e)}finally{fe.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,I,V,z,B,_e,Ne,Me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re)if(I>=0&&I<=b.width-z&&V>=0&&V<=b.height-B){const He=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Re);const Je=b.textures[Me],St=Je.format,Fe=Je.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const _t=D0(Je);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(I,V,z,B,le.convert(St),le.convert(Fe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(k.READ_FRAMEBUFFER,He);const Wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bv(k,Wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fn),k.deleteSync(Wt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,V=0){const z=Math.pow(2,-V),B=Math.floor(b.image.width*z),_e=Math.floor(b.image.height*z),Ne=I!==null?I.x:0,Me=I!==null?I.y:0;Qe.setTexture2D(b,0),fe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,Ne,Me,B,_e),fe.unbindTexture()},this.copyTextureToTexture=function(b,I,V=null,z=null,B=0,_e=0){let Ne,Me,Re,He,Je,St,Fe,_t,fn;const Wt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(V!==null)Ne=V.max.x-V.min.x,Me=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,He=V.min.x,Je=V.min.y,St=V.isBox3?V.min.z:0;else{const Tt=Math.pow(2,-B);Ne=Math.floor(b.width*Tt),Me=Math.floor(b.height*Tt),b.isDataArrayTexture?Re=Wt.depth:b.isData3DTexture?Re=Math.floor(Wt.depth*Tt):Re=1,He=0,Je=0,St=0}z!==null?(Fe=z.x,_t=z.y,fn=z.z):(Fe=0,_t=0,fn=0);const Bt=le.convert(I.format),qn=le.convert(I.type);let Ue;I.isData3DTexture?(Qe.setTexture3D(I,0),Ue=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Qe.setTexture2DArray(I,0),Ue=k.TEXTURE_2D_ARRAY):(Qe.setTexture2D(I,0),Ue=k.TEXTURE_2D),fe.activeTexture(k.TEXTURE0),fe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),fe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),fe.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);const ii=fe.getParameter(k.UNPACK_ROW_LENGTH),Lt=fe.getParameter(k.UNPACK_IMAGE_HEIGHT),Ar=fe.getParameter(k.UNPACK_SKIP_PIXELS),Yn=fe.getParameter(k.UNPACK_SKIP_ROWS),Dl=fe.getParameter(k.UNPACK_SKIP_IMAGES);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Wt.width),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wt.height),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,He),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,St);const tr=b.isDataArrayTexture||b.isData3DTexture,Rr=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){const Tt=qe.get(b),Un=qe.get(I),Oi=qe.get(Tt.__renderTarget),Kt=qe.get(Un.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Oi.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Tn=0;Tn<Re;Tn++)tr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,B,St+Tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.get(I).__webglTexture,_e,fn+Tn)),k.blitFramebuffer(He,Je,He+Ne,Je+Me,Fe,_t,Fe+Ne,_t+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||qe.has(b)){const Tt=qe.get(b),Un=qe.get(I);fe.bindFramebuffer(k.READ_FRAMEBUFFER,F),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Oi=0;Oi<Re;Oi++)tr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,B,St+Oi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,B),Rr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Un.__webglTexture,_e,fn+Oi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Un.__webglTexture,_e),B!==0?k.blitFramebuffer(He,Je,He+Ne,Je+Me,Fe,_t,Fe+Ne,_t+Me,k.COLOR_BUFFER_BIT,k.NEAREST):Rr?k.copyTexSubImage3D(Ue,_e,Fe,_t,fn+Oi,He,Je,Ne,Me):k.copyTexSubImage2D(Ue,_e,Fe,_t,He,Je,Ne,Me);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rr?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Ue,_e,Fe,_t,fn,Ne,Me,Re,Bt,qn,Wt.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(Ue,_e,Fe,_t,fn,Wt.width,Wt.height,Re,Bt,Wt.data):k.texSubImage3D(Ue,_e,Fe,_t,fn,Ne,Me,Re,Bt,qn,Wt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Fe,_t,Ne,Me,Bt,qn,Wt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Fe,_t,Wt.width,Wt.height,Bt,Wt.data):k.texSubImage2D(k.TEXTURE_2D,_e,Fe,_t,Ne,Me,Bt,qn,Wt);fe.pixelStorei(k.UNPACK_ROW_LENGTH,ii),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ar),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Yn),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,Dl),_e===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&k.generateMipmap(Ue),fe.unbindTexture()},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){$=0,G=0,j=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}const Zp=["clay","haul","belts","power","refine","gold","tower","monuments","rest"],ew=n=>n,gt=ew({clayPile:{cat:"clay",base:100,growth:1.2,max:30,unlock:400,eye:.5,clay:36e3,levels:!0},oven:{cat:"clay",base:900,growth:1.35,max:20,unlock:800,eye:1,range:3.6,dry:3,levels:!0},mudWheel:{cat:"clay",base:500,growth:1.25,max:16,unlock:1500,eye:1.5,river:!0,range:7,interval:1.1,drive:"boost",stress:4,levels:!0},press:{cat:"clay",base:2400,growth:1.3,max:16,unlock:2e3,eye:1.2,clay:36e3,capacity:60,interval:.7,drive:"self",levels:!0},bellows:{cat:"clay",base:900,growth:1.25,max:16,unlock:3600,eye:.8,range:5,dry:2,drive:"shaft",stress:4,levels:!0},dredge:{cat:"clay",base:3e3,growth:1.5,max:16,unlock:6e3,eye:1.6,river:!0,range:10,interval:.3,drive:"shaft",stress:10,levels:!0},walkway:{cat:"haul",base:20,growth:1.05,max:60,unlock:100,eye:.1,flat:!0},cart:{cat:"haul",base:60,growth:1.3,max:16,unlock:250,eye:.6,capacity:30,levels:!0},loader:{cat:"haul",base:120,growth:1.2,max:30,unlock:350,eye:1,range:5,interval:1,batch:4,drive:"self",levels:!0},store:{cat:"haul",base:300,growth:1.4,max:16,unlock:500,eye:1.2,range:8,capacity:800,interval:.25,levels:!0},quay:{cat:"haul",base:1200,growth:1,max:1,unlock:2e3,eye:.6,river:!0},merger:{cat:"belts",base:40,growth:1,unlock:600,eye:.5,capacity:8},splitter:{cat:"belts",base:40,growth:1,unlock:600,eye:.5,capacity:8},sorter:{cat:"belts",base:90,growth:1,unlock:1200,eye:.6,capacity:8},stacker:{cat:"belts",base:90,growth:1,unlock:1200,eye:.6,capacity:32,batch:16},shaft:{cat:"power",base:10,growth:1,unlock:2500,eye:.7,link:2.6,ports:2},gearbox:{cat:"power",base:30,growth:1,unlock:2500,eye:.7,link:2.6,ports:5},crank:{cat:"power",base:120,growth:1.05,max:16,unlock:2500,eye:.9,drive:"hand",power:64,link:1.6,ports:1},treadwheel:{cat:"power",base:700,growth:1.1,max:16,unlock:2800,eye:1.5,drive:"hand",power:320,link:2.4,ports:2},cogs:{cat:"power",base:80,growth:1,unlock:3200,eye:.8,link:2.6,ports:2},waterWheel:{cat:"power",base:1600,growth:1.1,max:16,unlock:3500,eye:1.5,river:!0,drive:"self",power:256,link:2.6,ports:2},polishStone:{cat:"refine",base:80,growth:1.2,max:20,unlock:300,eye:.8,drive:"hand",interval:.8,capacity:30,levels:!0},polishWheel:{cat:"refine",base:900,growth:1.35,max:16,unlock:1500,eye:1,drive:"boost",stress:4,interval:1.4,capacity:60,levels:!0},scribe:{cat:"refine",base:900,growth:1.35,max:16,unlock:1500,eye:.8,drive:"hand",interval:2,capacity:30,levels:!0},glazeKiln:{cat:"refine",base:2e3,growth:1.4,max:16,unlock:2600,eye:1.2,drive:"boost",stress:4,interval:2.2,capacity:60,levels:!0},sealPress:{cat:"refine",base:4e3,growth:1.35,max:16,unlock:6e3,eye:1.2,drive:"shaft",stress:12,interval:.9,capacity:60,levels:!0},coffer:{cat:"gold",base:150,growth:1.2,max:20,unlock:5e3,eye:.5,capacity:500},sieve:{cat:"gold",base:250,growth:1.25,max:16,unlock:5e3,eye:.7,river:!0,drive:"hand",clay:14400,interval:.6,batch:1,levels:!0},crucible:{cat:"gold",base:1500,growth:1.4,max:16,unlock:5e3,eye:1,drive:"hand",interval:1.6,capacity:60,levels:!0},cradle:{cat:"gold",base:2500,growth:1.4,max:16,unlock:9200,eye:1,drive:"shaft",stress:6,clay:36e3,interval:.5,batch:2,levels:!0},table:{cat:"tower",base:400,growth:1.25,max:4,unlock:0,eye:.8},chisel:{cat:"tower",base:150,growth:1,max:1,unlock:300,eye:.8},lift:{cat:"tower",base:200,growth:1.15,max:16,unlock:800,eye:1.4,range:26,capacity:40,interval:1.6,batch:1,levels:!0},gate:{cat:"monuments",base:300,growth:1,max:1,unlock:500,eye:1.5},procession:{cat:"monuments",base:800,growth:1,max:1,unlock:1500,eye:.8},gardens:{cat:"monuments",base:1500,growth:1,max:1,unlock:3e3,eye:1.5},lion:{cat:"monuments",base:3e3,growth:1,max:1,unlock:6e3,eye:1.5},ziggurat:{cat:"monuments",base:6e3,growth:1,max:1,unlock:1e4,eye:1.5},awning:{cat:"rest",base:60,growth:1.3,max:16,unlock:150,eye:1.4},hearth:{cat:"rest",base:150,growth:1.4,max:6,unlock:250,eye:.7},jar:{cat:"rest",base:90,growth:1.3,max:16,unlock:250,eye:.7},drum:{cat:"rest",base:60,growth:1.25,max:6,unlock:200,eye:.8},goat:{cat:"rest",base:150,growth:2,max:3,unlock:250,eye:.6},horn:{cat:"rest",base:350,growth:1,max:1,unlock:500,eye:1.2},flinger:{cat:"haul",base:120,growth:1.2,max:16,unlock:800,eye:.6},catapult:{cat:"tower",base:700,growth:1.4,max:16,unlock:1e3,eye:1,range:40,capacity:60,interval:5,batch:4,levels:!0},trebuchet:{cat:"tower",base:1e3,growth:1.4,max:16,unlock:1200,eye:1.4,range:75,capacity:120,interval:8,batch:10,levels:!0},storks:{cat:"tower",base:2e3,growth:1.4,max:16,unlock:3e3,eye:1.5,range:110,capacity:60,interval:1.4,batch:1,levels:!0}}),po=Object.keys(gt),ni=n=>Object.hasOwn(gt,n),Uc={max:3,cost:.8,growth:2.2,gain:.5},Qa={value:[1,2,5,30],points:[10,25,60,300],carved:2,carvedPoints:250,kinds:8},fc={rpm:16,cogs:8,maxRpm:32},ls={base:200,cost:[20,16,12],hotCost:[15,12,9],hot:85,hand:12,bellows:20,loss:4,handMax:75},Jf={reach:2,speed:.9},tw={speed:1.8},ms={throw:1.8,storks:4,lift:1.4,liftLayer:26,player:2.4,reload:2},Qf={gate:.25,procession:.12,gardens:.25,lion:.15,ziggurat:3,gain:.35,maxFactor:12},Xs={jar:{time:150,speed:.15},hearth:{time:240,carry:3,cost:8},awning:.04,awnings:5,goat:.08},nw={drum:{time:25,factor:1.3,wait:40},horn:{time:50,factor:1.6,wait:150}},Cs={cycle:300,stay:150,offers:[{give:"shekel",cost:500,get:"gold",amount:60},{give:"gold",cost:30,get:"shekel",amount:1100},{give:"shekel",cost:300,get:"pep",amount:180},{give:"shekel",cost:900,get:"glazed",amount:40},{give:"shekel",cost:350,get:"polished",amount:60}]},ja=["strength","speed","bowl","arms","breath","gear","lore","spells"],Fh={...gt,mold:{base:5,growth:1.048},strength:{base:25,growth:1.5},speed:{base:30,growth:1.6,max:10},bowl:{base:40,growth:1,max:1},arms:{base:60,growth:4,max:4},breath:{base:50,growth:6,max:3},gear:{base:80,growth:4,max:4},lore:{base:200,growth:3,max:5},spells:{base:600,growth:3,max:3},fan:{base:60,growth:1.25},crate:{base:90,growth:1.25},hopper:{base:130,growth:1.3},golem:{base:160,growth:1.1},bench:{base:0,growth:1,max:0},treadmill:{base:0,growth:1,max:0},stall:{base:0,growth:1,max:0},belt:{base:3,growth:1}},tl=.5,eo={arms:.6,breath:.6,gear:.25,lore:.15,spells:.15},Ot={perMold:600,scoop:600,bowlCapacity:1200,bigScoop:3e3,bigCapacity:6e3},_i={bricks:1,dryTime:16,blowFactor:3,width:1.94,depth:.94,start:{xs:[-2.5,.5,3.5],zs:[23,25,27]}},Zt={carry:1,walk:3.2,run:5.2,speedPerLevel:.08,reach:5.5,reachUp:2.6,jump:9.4,gravity:16,height:1.7,radius:.3,stepUp:.68},jf={radius:5.5,bonus:1},Za={radius:6,capacity:60,interval:.5},xl={radius:7.5,interval:.5,minZ:22},Al={carry:8,speed:6,patience:4,placeTime:.35},nn={speed:3,gap:.45,width:.7,snap:1.5,maxStep:1.1,maxPieces:400,pickup:4,playerPickup:3,lookAhead:40},Vr={x:7,z:27.5,rot:Math.PI},pn={maxLevel:10,xpBase:100,xpGrowth:1.5,xp:{perfect:12,good:6,miss:0},perfect:.035,good:.1,targetRange:[.25,.75],needle:.7,needlePerCombo:.04,maxNeedle:1.5,factorPerCombo:.1,maxFactor:2,rest:.5,missRest:.6},nl={x:10.5,z:26,rot:Vr.rot},cn={maxLevel:10,speedPerLevel:.1,xpBase:40,xpGrowth:1.5,fast:4,maxSpeed:8,xp:{slow:1,fast:2},kick:.65},Tu={every:200,duration:90,factor:30},qd=n=>4+Math.floor(n/5),tn={bankZ:29.5,waterZ:32,halfWidth:85,minZ:-170,towerMargin:1.6},mr=0,Or=1,Xo=2,Wi=3,ci=(n,e,t,i,s="brick")=>({io:n,ware:s,x:t,z:i,side:e}),Pt=(n,e)=>({size:[n,e]}),Ia=(n,e,t)=>({size:[n,e],trays:[1,1],ports:[ci("in",Wi,0,t),ci("out",Or,n-1,t)]}),dc=(n,e,t)=>({size:[n,e],trays:[1,0],ports:[ci("in",Wi,0,t)]}),qp=(n,e)=>({size:[n,n],ports:e.flatMap(t=>[ci("in",Wi,0,t),ci("out",Or,n-1,t)])}),pc=(...n)=>({size:[1,1],ports:n.map(([e,t])=>ci(e,t,0,0))}),Lo=(n,e)=>{const t=Math.floor(n/2),i=Math.floor(e/2);return{size:[n,e],ports:[ci("in",mr,t,e-1),ci("in",Or,n-1,i),ci("in",Xo,t,0),ci("in",Wi,0,i)]}},Bn={mold:Pt(2,1),fan:Pt(1,1),hopper:Pt(2,2),golem:Pt(1,1),bench:Pt(3,2),treadmill:Pt(2,3),belt:Pt(1,1),stall:Pt(5,3),crate:qp(2,[0,1]),oven:Pt(2,2),mudWheel:Pt(3,2),bellows:Pt(1,2),dredge:Pt(4,3),clayPile:{size:[2,2],ports:[ci("in",mr,0,1,"clay")]},press:{size:[4,2],trays:[1,1],ports:[ci("in",Wi,0,1,"clay"),ci("out",Or,3,1)]},walkway:Pt(2,2),cart:Pt(1,2),loader:Pt(1,1),store:qp(4,[1,2]),quay:Pt(3,4),merger:pc(["in",Xo],["in",Wi],["in",Or],["out",mr]),splitter:pc(["in",Xo],["out",mr],["out",Wi],["out",Or]),sorter:pc(["in",Xo],["out",mr],["out",Wi],["out",Or]),stacker:pc(["in",Xo],["out",mr]),shaft:Pt(1,1),gearbox:Pt(1,1),crank:Pt(2,1),treadwheel:Pt(3,2),cogs:Pt(1,1),waterWheel:Pt(3,2),polishStone:Ia(3,1,0),polishWheel:Ia(4,1,0),scribe:Ia(4,2,1),glazeKiln:Ia(5,3,1),sealPress:Ia(4,2,1),crucible:Ia(4,2,1),coffer:Pt(1,1),sieve:{size:[2,1],ports:[ci("in",Wi,0,0,"clay")]},cradle:{size:[3,2],ports:[ci("in",Wi,0,1,"clay")]},table:Pt(2,1),chisel:Pt(2,1),lift:dc(3,2,1),gate:Lo(11,4),procession:Lo(7,15),gardens:Lo(12,9),lion:Lo(5,15),ziggurat:Lo(13,13),awning:Pt(3,3),hearth:Pt(2,2),jar:Pt(1,1),drum:Pt(1,1),goat:Pt(1,2),horn:Pt(1,2),flinger:Pt(2,2),catapult:dc(3,3,1),trebuchet:dc(4,3,1),storks:dc(3,2,1)},Yd={golem:.4,cart:.8},jt=2.5,zs=3,Qg=Math.PI*2,vi={z:-72,baseRadius:54,terraceWidth:6,layersPerTurn:9,turns:7},Kd=n=>n*Qg+Math.PI/2;function Jd(n,e){const t=(Math.atan2(e,n)-Math.PI/2)/Qg;return t-Math.floor(t)}const to=(n,e,t)=>Math.hypot(e,t-n.z),no=(n,e)=>Math.max(0,n.baseRadius-n.terraceWidth*(e+.5));function il(n,e){const t=no(n,e),i=Kd(e);return{x:Math.cos(i)*t,z:Math.sin(i)*t+n.z}}function jg(n){const{baseRadius:e,terraceWidth:t,layersPerTurn:i,turns:s}=n,r=i*s,a=Math.ceil(e/zs),o=2*a+1,l=[],c=[];for(let h=0;h<r;h++){c.push(l.length);for(let u=0;u<o*o;u++){const f=(u%o-a)*zs,d=(Math.floor(u/o)-a)*zs,p=Math.hypot(f,d),x=Jd(f,d),g=(h+.5)/i-x,m=Math.max(0,Math.floor(g)+1);p>zs&&p>e-t*(m+x)||l.push({id:l.length,layer:h,slot:u,x:f,z:d+n.z})}}return c.push(l.length),{params:n,layers:r,grid:o,blocks:l,layerStart:c}}const vl=n=>(Math.round(n/(Math.PI/2))%4+4)%4,e1=n=>vl(n)*(Math.PI/2),Yi=n=>Math.round(n)+0,Yp=(n,e)=>e%2?Yi(n):Math.round(n-.5)+.5,ia=n=>n in Yd;function Sr({kind:n,rot:e}){const{size:t}=Bn[n];return vl(e)%2?[t[1],t[0]]:t}const io=n=>Yd[n]??Math.max(...Bn[n].size)/2;function Rl(n,e,t,i){const s=e1(i),[r,a]=Sr({kind:n,rot:s});return{x:Yp(e,r),z:Yp(t,a),rot:s}}function Cl(n,e,t){if(ia(n.kind))return Math.max(0,Math.hypot(n.x-e,n.z-t)-Yd[n.kind]);const[i,s]=Sr(n);return Math.hypot(Math.max(0,Math.abs(e-n.x)-i/2),Math.max(0,Math.abs(t-n.z)-s/2))}const t1=(n,e,t)=>Cl(n,e,t)<.01;function n1(n,e){const[t,i]=Sr(n),[s,r]=Sr(e);return Math.max(Math.abs(n.x-e.x)-(t+s)/2,Math.abs(n.z-e.z)-(i+r)/2)}function vr(n){const{ports:e,size:[t,i]}=Bn[n.kind];if(!e)return[];const s=vl(n.rot),r=[0,1,0,-1][s],a=[1,0,-1,0][s];return e.map(o=>{const l=o.x-(t-1)/2,c=o.z-(i-1)/2,h=(o.side+s)%4,u=n.x+l*a+c*r+0,f=n.z-l*r+c*a+0;return{port:o,x:u,z:f,outX:u+[0,1,0,-1][h],outZ:f+[1,0,-1,0][h],angle:h*(Math.PI/2)}})}function Oh(n,e,t,i){return!Bn[n.kind].ports||Cl(n,t,i)>.6?null:vr(n).find(s=>s.port.io===e&&s.port.ware==="brick"&&Math.abs(s.outX-t)<.1&&Math.abs(s.outZ-i)<.1)??null}function i1(n,e,t,i,s){let r=null,a=s;for(const o of n.machines)if(!(!Bn[o.kind].ports||Cl(o,t,i)>s+1))for(const l of vr(o)){const c=Math.min(Math.hypot(l.outX-t,l.outZ-i),Math.hypot(l.x-t,l.z-i));l.port.io===e&&l.port.ware==="brick"&&c<a&&(a=c,r={m:o,port:l})}return r}const sa=5,zh=.7,iw=.25,uh=5,Wr=1.2,Qd=n=>-zh/n.layersPerTurn,jd=(n,e)=>(e-iw)/n.layersPerTurn,e0=(n,e)=>(e-.45)/n.layersPerTurn,Kp=(n,e)=>(e/sa-zh)/n.layersPerTurn,s1=n=>(n+1)/sa*jt;function r1(n,e,t,i,s=1/0){if(e===0)return null;const r=i-n.z,a=Math.hypot(t,r);if(a>n.baseRadius+Wr)return null;const o=Jd(t,r),l=(n.baseRadius-a)/n.terraceWidth-.5-o;let c=null;for(let h=Math.floor(l)-1;h<=Math.ceil(l)+1;h++){const u=h+o,f=a-no(n,u);if(u<Qd(n)||u>jd(n,e)||f>Wr||f<-uh)continue;const d=Math.min(e,u*n.layersPerTurn+zh+1/sa)*jt;d<=s&&(!c||d>c.y)&&(c={s:u,y:d})}return c}function sw(n,e,t,i,s=1/0){if(e===0)return 0;const r=t,a=i-n.z,o=Math.hypot(r,a);if(o>n.baseRadius+Wr)return 0;const l=Jd(r,a),c=jd(n,e);let h=0;const u=(n.baseRadius-o)/n.terraceWidth-.5-l;for(let f=Math.floor(u)-1;f<=Math.ceil(u)+1;f++){const d=f+l;if(d<Qd(n)||d>c)continue;const p=o-no(n,d);if(p>Wr||p<-uh)continue;const x=Math.min(e*sa-1,Math.floor((d*n.layersPerTurn+zh)*sa+1e-9)),g=s1(x);g<=s&&g>h&&(h=g)}return h}const Bs=n=>n%4,so=n=>n>=4,Js=n=>Qa.value[Bs(n)]*(so(n)?Qa.carved:1),rw=n=>Qa.points[Bs(n)]+(so(n)?Qa.carvedPoints:0),Wa=Array.from({length:Qa.kinds},(n,e)=>e).sort((n,e)=>Js(n)-Js(e)),fh=n=>n.fine?n.fine.reduce((e,t)=>e+t,0):0;function Pl(n,e){return n.fine&&fh(n)>n.bricks&&delete n.fine,e===0?n.bricks-fh(n):n.fine?.[e-1]??0}function fi(n,e,t=1){n.fine&&fh(n)>n.bricks&&delete n.fine,n.bricks+=t,e>0&&((n.fine??=new Array(Qa.kinds-1).fill(0))[e-1]+=t)}function Ui(n,e,t=1){e>0&&n.fine&&(n.fine[e-1]-=t),n.bricks-=t,n.fine&&fh(n)===0&&delete n.fine}function kn(n,e=()=>!0){for(let t=Wa.length-1;t>=0;t--)if(Pl(n,Wa[t])>0&&e(Wa[t]))return Wa[t];return-1}function Xr(n,e,t,i){let s=0;for(;s<t;){const r=kn(n,i);if(r<0)break;const a=Math.min(t-s,Pl(n,r));Ui(n,r,a),fi(e,r,a),s+=a}return s}function gi(n,e){const t=[];for(const i of Wa)for(let s=Pl(n,i);s>0&&t.length<e;s--)t.push(i);return t}const aw=["gate","procession","gardens","lion","ziggurat"],bs=n=>aw.includes(n),ki=1;function gn(n,e,t,i=0,s=0,r=0,a=()=>!0){const o=[];for(let l=0;l<e;l++)for(let c=0;c<n;c++)for(let h=0;h<t;h++){const u=[i+c-(n-1)/2,s+l,r+h-(t-1)/2];a(...u)&&o.push(u)}return o}const ow={gate:()=>[...gn(5,8,2,0,0,0,(n,e)=>!(Math.abs(n)<=(e>4?0:1)&&e<6)),...gn(3,10,4,-4),...gn(3,10,4,4),...[-4,4].flatMap(n=>gn(3,1,4,n,10,0,(e,t,i)=>Math.abs(e-n)===1&&Math.abs(i)>1)),...gn(5,1,2,0,8,0,n=>n%2===0)],procession:()=>[...gn(7,1,15),...[-3,3].flatMap(n=>[...gn(1,3,15,n,1),...gn(1,1,15,n,4,0,(e,t,i)=>i%2===0)])],gardens:()=>[...gn(12,2,9),...gn(9,2,7,0,2,-1),...gn(6,2,5,0,4,-2),...gn(3,1,3,0,6,-3)],lion:()=>[...gn(5,2,11),...[-1,1].flatMap(n=>[...gn(1,3,1,n,2,-3),...gn(1,3,1,n,2,2)]),...gn(3,3,8,0,5,-.5),...gn(5,5,2,0,5,3.5),...gn(3,3,2,0,6,5.5),...gn(1,1,3,0,7,-6),...gn(1,2,1,0,8,-7)],ziggurat:()=>[13,11,9,7,5,3].flatMap((n,e)=>gn(n,e===5?2:1,n,0,e))},Jp=new Map;function mo(n){let e=Jp.get(n);return e||Jp.set(n,e=[...new Map(ow[n]().map(t=>[t.join(),t])).values()].sort((t,i)=>t[1]-i[1])),e}function a1(n){if(!bs(n.kind)||n.bricks<mo(n.kind).length)return 0;const e=Wa.reduce((t,i)=>t+Js(i)*Pl(n,i),0)/n.bricks;return Math.max(1,Math.min(Qf.maxFactor,1+(e-1)*Qf.gain))}function Er(n,e){for(const t of n.machines)if(t.kind===e)return Qf[e]*a1(t);return 0}const go=n=>1+(n.level??0)*Uc.gain,Ai=n=>n.kind==="crate"?Za.capacity:bs(n.kind)?mo(n.kind).length:Math.round((gt[n.kind].capacity??0)*(n.kind==="store"||n.kind==="cart"?go(n):1)),o1=n=>n==="merger"||n==="splitter"||n==="sorter"||n==="stacker",xo=n=>o1(n.kind),ra=n=>n.kind==="lift"||n.kind==="catapult"||n.kind==="trebuchet"||n.kind==="storks",Ji=n=>n.kind==="crate"||n.kind==="store",l1={polishStone:n=>Bs(n)===0,polishWheel:n=>Bs(n)===0,glazeKiln:n=>Bs(n)===1,scribe:n=>!so(n),sealPress:n=>!so(n),crucible:n=>Bs(n)<3};function lw(n,e){switch(n){case"polishStone":case"polishWheel":case"glazeKiln":return e+1;case"scribe":case"sealPress":return e+4;case"crucible":return so(e)?7:3;default:return e}}const br=n=>n.kind in l1,t0=n=>n.kind==="mold"?n:n.kind==="press"?n.out:null,c1=n=>Ji(n)||xo(n)||br(n)||ra(n)||ni(n.kind)&&bs(n.kind),h1=n=>Ji(n)||xo(n)||br(n)||n.kind==="press";function ds(n,e){const t=n.kind==="crate"?void 0:l1[n.kind];return t&&!t(e)?!1:n.kind==="sorter"?Pl(n,e)<gt.sorter.capacity:n.bricks<Ai(n)}function ed(n,e){fi(n,e),n.kind==="stacker"&&(n.heat=0)}const Qp=(n,e)=>e.path[1]<1?Oh(n,"out",e.path[0],e.path[2]):null;function cw(n,e,t){if(Ji(e)||e.kind==="merger")return kn(e);if(e.kind==="splitter")return t&&e.note===t.id&&e.timer<.4&&n.machines.filter(i=>i.kind==="belt"&&Qp(e,i)).length>1?-1:kn(e);if(e.kind==="sorter"){if(!t)return-1;const i=Qp(e,t)?.port.side===mr;return kn(e,s=>Bs(s)===e.note===i)}return e.kind==="stacker"?e.on?kn(e):-1:kn(e.out)}function hw(n,e,t){Ji(n)||xo(n)?Ui(n,e):Ui(n.out,e),n.kind==="splitter"&&(n.timer=0,n.note=t?.id??0)}const ti=n=>n.path.length/3-1,Sn=(n,e)=>({x:n[e*3],y:n[e*3+1],z:n[e*3+2]}),Ki=n=>Sn(n.path,ti(n));function dh(n,e,t,i){let s=0,r=1/0;for(let a=0;a<n.path.length;a+=3){const o=Math.hypot(n.path[a]-e,n.path[a+1]-t,n.path[a+2]-i);o<r&&(r=o,s=a/3)}return{at:s,dist:r}}function ro(n,e,t,i){const{tower:s}=n,{params:r}=s.blueprint;if(t>tn.waterZ-1.4||t<tn.minZ||Math.abs(e)>tn.halfWidth)return null;const a=r1(r,s.activeLayer,e,t,i+nn.maxStep),o=a?a.y:s.footprint(e,t,.4)?null:0;return o===null||Math.abs(o-i)>nn.maxStep||s.blocked(e,t,o+.3,o+1)?null:o}function aa(n,e,t,i,s){const r=a=>{for(let o=0;o<a.length;o+=3)if(Math.abs(a[o+1]-t)<1.5&&Math.abs(a[o]-e)<.5&&Math.abs(a[o+2]-i)<.5)return!0;return!1};return r(s)?!1:n.machines.every(a=>a.kind==="belt"?!r(a.path):ia(a.kind)||t>1||!t1(a,e,i))}const _l=(n,e,t,i,s=null)=>n.machines.find(r=>r.kind==="belt"&&r!==s&&r.path[0]===e&&r.path[2]===i&&Math.abs(r.path[1]-t)<.5&&!Bh(n,r.path).length);function uw(n,e){let t=null,i=nn.snap;for(const l of n.machines){if(l.kind!=="belt")continue;const c=Ki(l),h=Math.hypot(c.x-e.x,c.y-e.y,c.z-e.z);h<i&&(t=l,i=h)}const s=e.y<1?i1(n,"out",e.x,e.z,i):null;if(s&&aa(n,s.port.outX,0,s.port.outZ,[]))return{from:null,path:[s.port.outX,0,s.port.outZ]};if(t){const l=Ki(t);return{from:t,path:[l.x,l.y,l.z]}}const r=Yi(e.x),a=Yi(e.z),o=ro(n,r,a,e.y);return o!==null&&aa(n,r,o,a,[])?{from:null,path:[r,o,a]}:null}function fw(n,e){const t=e.y<1?i1(n,"in",e.x,e.z,nn.snap):null;return t?{x:t.port.outX,z:t.port.outZ}:{x:Yi(e.x),z:Yi(e.z)}}function dw(n,e,t,i,s=null){const r=Yi(t.x),a=Yi(t.z);for(let o=0;o<40;o++){const l=e.length,c=e[l-3],h=e[l-2],u=e[l-1],f=r-c,d=a-u;if(f===0&&d===0)return!0;for(let m=l-6;m>=0&&m>l-60;m-=3)if(e[m]===r&&e[m+2]===a)return e.length=m+3,!0;if(l/3>i||l>3&&_l(n,c,h,u,s))return!1;const p=f!==0&&(d===0||(l>=6?e[l-6]!==c:Math.abs(f)>=Math.abs(d))),x=(m,_)=>{if(m===0&&_===0)return!1;const E=ro(n,c+m,u+_,h);return E===null||!(c+m===r&&u+_===a&&_l(n,r,E,a,s))&&!aa(n,c+m,E,u+_,e)?!1:(e.push(c+m,E,u+_),!0)},g=[[Math.sign(f),0],[0,Math.sign(d)]];if(p||g.reverse(),!g.some(([m,_])=>x(m,_)))return!1}return!0}function pw(n,e,t){const i=t.length/2-1;if(!Number.isInteger(i)||i<1||i>nn.maxPieces||!t.every(Number.isInteger))return null;const s=e&&Ki(e);if(s&&(s.x!==t[0]||s.z!==t[1]))return null;const r=[];for(let a=0;a<t.length;a+=2){const o=t[a],l=t[a+1],c=r.length;if(c===0&&s){r.push(s.x,s.y,s.z);continue}if(c>0&&Math.abs(o-r[c-3])+Math.abs(l-r[c-1])!==1)return null;const h=ro(n,o,l,c>0?r[c-2]:n.tower.surface(o,l));if(h===null||!(aa(n,o,h,l,r)||c>0&&a===t.length-2&&_l(n,o,h,l,e)))return null;r.push(o,h,l)}return r}const u1=n=>(n.length/3-1)*Fh.belt.base,Bh=(n,e)=>{const t=Sn(e,0);return t.y<1?n.machines.filter(h1).filter(i=>Oh(i,"out",t.x,t.z)):[]},Gh=(n,e)=>{const t=Ki(e);return t.y<1?n.machines.filter(c1).filter(i=>Oh(i,"in",t.x,t.z)):[]},mw=(n,e)=>Gh(n,e).length>0;function f1(n,e){let t=ti(n);const{items:i}=n,s=nn.speed*e;for(let r=0;r<i.length;r++)i[r]=Math.max(i[r],Math.min(t,i[r]+s)),t=i[r]-nn.gap}function gw(n,e,t){f1(e,t);const{items:i,wares:s}=e;if(i.length&&i[0]>=ti(e)){const a=s[0]??0,o=Gh(n,e).find(l=>ds(l,a));o&&(i.shift(),s.shift(),ed(o,a),e.rev++)}if(i.length&&i[i.length-1]<nn.gap)return;const r=nn.gap/nn.speed;if(!(e.path.length===3&&Math.floor(n.time/r)===Math.floor((n.time-t)/r)))for(const a of Bh(n,e.path)){const o=cw(n,a,e);if(!(o<0)){hw(a,o,e),i.push(0),s.push(o),e.rev++;return}}}const td=(n,e,t)=>n.items.reduce((i,s)=>i+ +(s>=e&&s<=t),0);function d1(n,e,t,i,s){const r=n.items.findIndex(o=>o<=t);if(r<0)return 0;let a=0;for(;a<i&&r+a<n.items.length&&n.items[r+a]>=e;)a++;if(a>0){n.items.splice(r,a);for(const o of n.wares.splice(r,a))fi(s,o);n.rev++}return a}function p1(n){const e=ti(n);let t=e,i=e;for(const s of n.items){if(s<t-.02)break;i=s,t=s-nn.gap}return i}class xw{constructor(e){this.blueprint=e,this.placed=new Uint8Array(e.blocks.length),this.kinds=new Uint8Array(e.blocks.length);const t=e.grid**2;this.columns=t,this.tops=new Uint8Array(t),this.lookup=new Int32Array(t*e.layers).fill(-1);for(const i of e.blocks)this.lookup[i.layer*t+i.slot]=i.id}placed;kinds;tally=new Array(8).fill(0);count=0;activeLayer=0;activeCount=0;lookup;columns;tops;get finished(){return this.activeLayer>=this.blueprint.layers}layerSize(e){const t=this.blueprint.layerStart;return e<this.blueprint.layers?t[e+1]-t[e]:0}canPlace(e){const t=this.blueprint.blocks[e];return!!t&&t.layer===this.activeLayer&&!this.placed[e]}place(e,t=0){const i=this.blueprint.blocks[e];return this.placed[e]=1,this.kinds[e]=t,this.tally[t]++,this.count++,this.activeCount++,this.tops[i.slot]=Math.max(this.tops[i.slot],i.layer+1),this.activeCount<this.layerSize(this.activeLayer)?!1:(this.activeLayer++,this.activeCount=0,!0)}swap(e,t){this.tally[this.kinds[e]]--,this.tally[t]++,this.kinds[e]=t}blockAt(e,t,i){const s=this.column(e,i),r=Math.floor(t/jt);return s>=0&&this.solid(s,r)?this.blueprint.blocks[this.lookup[r*this.columns+s]]:null}nearestFree(e,t,i=1/0,s){if(this.finished)return null;const{layerStart:r,blocks:a}=this.blueprint;let o=null,l=i*i;for(let c=r[this.activeLayer];c<r[this.activeLayer+1];c++){if(this.placed[c]||s?.(c))continue;const h=a[c],u=(h.x-e)**2+(h.z-t)**2;u<=l&&(l=u,o=h)}return o}column(e,t){const{grid:i,params:s}=this.blueprint,r=(i-1)/2,a=Math.round(e/zs+r),o=Math.round((t-s.z)/zs+r);return a<0||o<0||a>=i||o>=i?-1:o*i+a}footprint(e,t,i){return[-i,i].some(s=>[-i,i].some(r=>{const a=this.column(e+s,t+r);return a>=0&&this.lookup[a]>=0}))}stair(e,t,i){return sw(this.blueprint.params,this.activeLayer,e,t,i)}surface(e,t){const i=this.column(e,t);return Math.max(i<0?0:this.tops[i]*jt,this.stair(e,t))}solid(e,t){if(t<0||t>=this.blueprint.layers)return!1;const i=this.lookup[t*this.columns+e];return i>=0&&this.placed[i]===1}ground(e,t,i,s){const r=this.column(e,t),a=this.stair(e,t,i+s);if(r<0)return a;let o=Math.min(this.tops[r],Math.floor((i+s)/jt+1e-6));for(;o>0&&!this.solid(r,o-1);)o--;return Math.max(o*jt,a)}blocked(e,t,i,s){const r=this.stair(e,t);if(r>i&&r-1.5*jt<s)return!0;const a=this.column(e,t);if(a<0)return!1;const o=Math.min(this.tops[a]-1,Math.floor((s-1e-6)/jt));for(let l=Math.max(0,Math.floor(i/jt+1e-6));l<=o;l++)if(this.solid(a,l))return!0;return!1}}const m1=["strength","speed","skill"],Zi={average:3,gain:.1,hand:.4,handPerPoint:.1,carryPerPoint:1,speedPerPoint:.08,placePerPoint:.15},en=(n,e=1)=>({stat:n,slots:e}),ua={fan:en("speed"),hopper:en("strength"),oven:en("skill"),bellows:en("strength"),mudWheel:en("strength"),dredge:en("strength",2),press:en("strength",2),crate:en("speed"),store:en("speed",2),loader:en("speed"),crank:en("strength"),treadwheel:en("speed",2),polishStone:en("skill"),polishWheel:en("skill"),scribe:en("skill"),glazeKiln:en("skill",2),sealPress:en("strength",2),sieve:en("skill"),cradle:en("skill"),crucible:en("skill"),lift:en("strength"),catapult:en("strength"),trebuchet:en("strength",2),storks:en("skill")},Fc={x:-9,z:28,rot:Math.PI},li={places:4,interval:300,top:.98,gap:1.1,front:.75},jp=["blue","orange","red","gold"],Au={blue:{weight:45,min:1,max:3},orange:{weight:30,min:2,max:4},red:{weight:18,min:3,max:5},gold:{weight:7,min:4,max:5}},vw=n=>{const e=n.strength+n.speed+n.skill;return e<=7?"blue":e<=10?"orange":e<=13?"red":"gold"},nd=["Adad","Belu","Dudu","Enlu","Gimil","Habil","Iddin","Ilu","Kubi","Kuri","Lipit","Mannu","Nabi","Nuri","Puzu","Rimu","Sabu","Silli","Tabu","Ubar","Warad","Zuzu"],g1=n=>nd[n%nd.length];function vo(n){return{id:n,x:0,y:0,z:20,vy:0,grounded:!0,yaw:Math.PI,pitch:-.12,clay:0,bricks:0,blowing:null,training:{level:0,xp:0},lift:null,tempo:{level:0,xp:0},run:null,ride:null,boost:{jar:0,hearth:0},fly:null}}function hi(n,e,t,i,s,r){const{x:a,z:o,rot:l}=Rl(e,t,i,s),c={id:n,x:a,z:o,rot:l,paid:r};switch(e){case"mold":return{...c,kind:e,clay:0,dry:0,bricks:0};case"fan":return{...c,kind:e};case"crate":return{...c,kind:e,bricks:0,timer:0};case"bench":case"treadmill":return{...c,kind:e};case"belt":return{...c,kind:e,path:[a,0,o],items:[],wares:[],rev:0,pathRev:0};case"hopper":return{...c,kind:e,timer:0};case"golem":return{...c,kind:e,phase:"fetch",bricks:0,ramp:0,target:null,timer:0,stats:{strength:Zi.average,speed:Zi.average,skill:Zi.average},sort:"orange",name:g1(n),job:null};case"stall":return{...c,kind:e,offers:[],next:0};default:return{...c,kind:e,bricks:0,out:{bricks:0},clay:0,timer:0,heat:0,speed:0,on:!1,note:0,air:[]}}}function n0(n){return{seed:n,time:0,shekel:0,tower:new xw(jg(vi)),players:{},upgrades:Object.fromEntries(ja.map(e=>[e,0])),machines:[],nextId:1,star:null,gold:0,pep:{until:0,factor:1},stats:{scoops:0,filled:0,blown:0,taken:0,placedByHand:0,placedByGolems:0,placedByMachines:0,bought:0,built:0,earned:0,stars:0},finishedAt:null,events:[],recent:[]}}function _w(n=1){const e=n0(n);e.players.p1=vo("p1");for(const t of _i.start.zs)for(const i of _i.start.xs)e.machines.push(hi(e.nextId++,"mold",i,t,0,0));return e.machines.push(hi(e.nextId++,"bench",Vr.x,Vr.z,Vr.rot,0)),e.machines.push(hi(e.nextId++,"treadmill",nl.x,nl.z,nl.rot,0)),e.machines.push(hi(e.nextId++,"stall",Fc.x,Fc.z,Fc.rot,0)),e}function Oc(n){n.seed=n.seed+1831565813|0;let e=n.seed;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(n,e,t,i){const{path:s,items:r,wares:a,paid:o}=e,l=ti(e),c=o/Math.max(1,l),h=a.filter((p,x)=>r[x]>t-1&&r[x]<i+1),u=(p,x)=>{const g=r.map((m,_)=>_).filter(m=>r[m]>=p&&r[m]<=x);return{path:s.slice(p*3,(x+1)*3),items:g.map(m=>r[m]-p),wares:g.map(m=>a[m]??0),paid:Math.floor(c*(x-p))}},f=t>0?u(0,t-1):null,d=i<l?u(i+1,l):null;if(d){const p=hi(n.nextId++,"belt",d.path[0],d.path[2],0,0);n.machines.push(Object.assign(p,d,{rev:1,pathRev:1}))}return f?Object.assign(e,f,{rev:e.rev+1,pathRev:e.pathRev+1}):n.machines=n.machines.filter(p=>p!==e),{refund:Math.floor((o-(f?.paid??0)-(d?.paid??0))*tl),loose:h}}function Mw(n,e,t,i){if(!o1(e))return null;for(const s of n.machines){if(s.kind!=="belt")continue;const r=ti(s);for(let a=0;a<=r;a++){const o=Sn(s.path,a);if(o.x!==t||o.z!==i||o.y>.1)continue;const l=a>0?Sn(s.path,a-1):null,c=a<r?Sn(s.path,a+1):null;if(!l&&!c||!l&&Bh(n,s.path).length||!c&&Gh(n,s).length||(l?.y??0)>.9||(c?.y??0)>.9)return null;const h=l&&Math.atan2(o.x-l.x,o.z-l.z),u=c&&Math.atan2(c.x-o.x,c.z-o.z);return e==="stacker"&&h!==null&&u!==null&&h!==u?null:{belt:s,at:a,rot:e==="merger"?u??h:h??u}}}return null}function yw(n,e,t){const i=ti(e);e.path.push(...t.path.slice(3)),e.items=[...t.items.map(s=>s+i),...e.items],e.wares=[...t.wares,...e.wares],e.paid+=t.paid,n.machines=n.machines.filter(s=>s!==t)}const i0=n=>n-Zi.average,x1=n=>Al.carry+i0(n.stats.strength)*Zi.carryPerPoint,v1=n=>1+i0(n.stats.speed)*Zi.speedPerPoint,Sw=n=>Al.placeTime/(1+i0(n.stats.skill)*Zi.placePerPoint),id=n=>ua[n.kind]?.slots??0,fa=(n,e)=>ua[e.kind]?n.machines.filter(t=>t.kind==="golem"&&t.job===e.id):[],s0=n=>n.job!==null&&n.phase==="fetch"&&n.timer>=1,_1=(n,e,t)=>fa(n,e).reduce((i,s)=>i+(s0(s)?t(s.stats[ua[e.kind].stat]):0),0),_s=(n,e)=>_1(n,e,t=>t*Zi.gain),M1=(n,e)=>_1(n,e,t=>Zi.hand+t*Zi.handPerPoint);function y1(n,e){const t=(e-(id(n)-1)/2)*.9,i=Bn[n.kind].size[1]/2+.45,s=Math.sin(n.rot),r=Math.cos(n.rot);return{x:n.x+t*r+i*s,z:n.z-t*s+i*r}}function bw(n,e){const t=ua[e.kind];if(!t||fa(n,e).length>=t.slots)return!1;const i=n.machines.filter(a=>a.kind==="golem"&&a.job===null),s=a=>Math.hypot(a.x-e.x,a.z-e.z),r=i.sort((a,o)=>o.stats[t.stat]-a.stats[t.stat]||s(a)-s(o))[0];return r?(Object.assign(r,{job:e.id,timer:0}),!0):!1}function ww(n,e){const t=fa(n,e).at(-1);return t&&Object.assign(t,{job:null,timer:0}),!!t}function S1(n,e=[]){let t=Oc(n)*jp.reduce((l,c)=>l+Au[c].weight,0);const i=jp.find(l=>(t-=Au[l].weight)<0)??"blue",{min:s,max:r}=Au[i],a=Object.fromEntries(m1.map(l=>[l,s+Math.floor(Oc(n)*(r-s+1))])),o=nd.filter(l=>!e.includes(l));return{id:n.nextId++,sort:i,name:o[Math.floor(Oc(n)*o.length)],stats:a}}function Ew(n,e){if(n.time<e.next)return;const t=[];for(;t.length<li.places;)t.push(S1(n,t.map(i=>i.name)));e.offers=t,e.next=n.time+li.interval}const b1=(n,{stats:e})=>Math.round(oo(n,"golem")*(e.strength+e.speed+e.skill)/(3*Zi.average));function r0(n,e,t=0){const i=(e-(li.places-1)/2)*li.gap,s=li.front+t,r=Math.sin(n.rot),a=Math.cos(n.rot);return{x:n.x+i*a+s*r,z:n.z-i*r+s*a}}function Tw(n,e,t,i){const s=t.offers.findIndex(h=>h?.id===i),r=t.offers[s];if(!r)return!1;const a=b1(n,r);if(n.shekel<a)return!1;n.shekel-=a,t.offers[s]=null;const{x:o,z:l}=r0(t,s,Bn.stall.size[1]/2-li.front+.6),c=hi(r.id,"golem",0,0,t.rot,a);return n.machines.push(Object.assign(c,{x:o,z:l,stats:r.stats,sort:r.sort,name:r.name})),n.stats.bought++,n.events.push({type:"buy",x:o,z:l},{type:"hire",name:r.name,by:e.id}),!0}const ph=n=>Math.round(pn.xpBase*pn.xpGrowth**n),w1=n=>Math.min(pn.maxFactor,1+pn.factorPerCombo*n),Aw=n=>Math.min(pn.maxNeedle,pn.needle+pn.needlePerCombo*n);function E1(n,e){const[t,i]=pn.targetRange,s=Math.sin(n*12.9898+e*78.233)*43758.5453;return t+(s-Math.floor(s))*(i-t)}const Rw=n=>({machineId:n,pos:0,dir:1,target:E1(n,0),rep:0,combo:0,rest:0,last:null});function Cw(n){const e=Math.abs(n.pos-n.target);return e<=pn.perfect?"perfect":e<=pn.good?"good":"miss"}function Pw(n,e){const t=n.lift;t&&(t.rest=Math.max(0,t.rest-e),t.pos+=t.dir*Aw(t.combo)*e,t.pos>1&&(t.pos=2-t.pos,t.dir=-1),t.pos<0&&(t.pos=-t.pos,t.dir=1))}function Lw(n,e,t){const i=e.lift;if(!i)return!1;i.pos=t;const s=Cw(i);i.target=E1(i.machineId,++i.rep),i.combo=s==="miss"?0:i.combo+1,i.last=s,i.rest=s==="miss"?pn.missRest:pn.rest;const r=Math.round(pn.xp[s]*w1(i.combo)*(1+n.upgrades.gear*eo.gear));n.events.push({type:"lift",quality:s,combo:i.combo,xp:r,by:e.id});const a=e.training;for(a.xp+=r;a.level<pn.maxLevel&&a.xp>=ph(a.level);)a.xp-=ph(a.level),a.level++,n.events.push({type:"strengthUp",level:a.level,by:e.id});return a.level>=pn.maxLevel&&(a.xp=0,e.lift=null),!0}const mh=n=>Math.round(cn.xpBase*cn.xpGrowth**n),Iw=n=>({machineId:n,speed:0});function kw(n,e){n.run&&(n.run.speed*=Math.exp(-.9*e))}const T1=(n,e)=>cn.xp[e?"fast":"slow"]*(1+n.upgrades.gear*eo.gear);function Dw(n,e,t){const i=e.run;if(!i)return!1;i.speed=Math.min(cn.maxSpeed,t+cn.kick);const s=i.speed>=cn.fast;n.events.push({type:"stride",fast:s,by:e.id});const r=e.tempo;for(r.xp+=T1(n,s);r.level<cn.maxLevel&&r.xp>=mh(r.level);)r.xp-=mh(r.level),r.level++,n.events.push({type:"tempoUp",level:r.level,by:e.id});return r.level>=cn.maxLevel&&(r.xp=0,e.run=null),!0}function A1(n){const e=gt[n.kind];return e.link?{link:e.link,ports:e.ports}:e.stress?{link:Math.max(1.6,io(n.kind)+.6),ports:1}:null}const tm=n=>!gt[n.kind].stress,R1=n=>n.machines.filter(e=>ni(e.kind)&&A1(e)!==null);function C1(n){const e=n.map(o=>A1(o)),t=e.map(o=>o.ports),i=n.map((o,l)=>l),s=o=>i[o]===o?o:i[o]=s(i[o]),r=[];for(let o=0;o<n.length;o++)for(let l=o+1;l<n.length;l++){if(!tm(n[o])&&!tm(n[l]))continue;const c=Math.hypot(n[o].x-n[l].x,n[o].z-n[l].z);c<=e[o].link+e[l].link&&r.push([c,o,l])}const a=[];for(const[,o,l]of r.sort((c,h)=>c[0]-h[0]))t[o]===0||t[l]===0||s(o)===s(l)||(t[o]--,t[l]--,i[s(o)]=s(l),a.push([n[o],n[l]]));return a}function P1(n,e){const t=R1(n),i=new Map(t.map(s=>[s,[s]]));for(const[s,r]of C1(t)){const a=i.get(s),o=i.get(r);for(const l of o)a.push(l),i.set(l,a)}return[...new Set(i.values())].map(s=>{const r=h=>s.reduce((u,f)=>u+h(f),0),a=r(h=>gt[h.kind].power&&e(h)?gt[h.kind].power*(1+_s(n,h)):0),o=Math.min(fc.maxRpm,fc.rpm+fc.cogs*r(h=>+(h.kind==="cogs"))),l=r(h=>gt[h.kind].stress??0)*o,c=a===0?0:o/fc.rpm*Math.min(1,a/Math.max(1,l));return{members:s,rpm:o,load:l,capacity:a,speed:c}})}const ao=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),sd=(n,e)=>n.machines.reduce((t,i)=>t+ +(i.kind===e),0),Ml=n=>ni(n.kind),_o=n=>gt[n.kind].range??0,ps=n=>ls.base+sd(n,"coffer")*gt.coffer.capacity;function L1(n){const e=1+Math.min(Xs.awnings,sd(n,"awning"))*Xs.awning+sd(n,"goat")*Xs.goat+n.upgrades.spells*eo.spells;return Al.speed*e*(1+Er(n,"procession"))*(n.time<n.pep.until?n.pep.factor:1)}function Nw(n,e){let t=1;for(const i of n.machines){if(i.kind==="fan"){ao(i,e)<=jf.radius&&(t+=jf.bonus*(1+_s(n,i)));continue}if(!Ml(i))continue;const{dry:s,range:r,drive:a}=gt[i.kind];s&&ao(i,e)<=r&&(t+=s*go(i)*(1+_s(n,i))*(a==="shaft"?Math.min(2,i.speed):1))}return t*=(1+Er(n,"gate"))*(1+n.upgrades.lore*eo.lore),Object.values(n.players).some(i=>i.blowing===e.id)&&(t*=_i.blowFactor+n.upgrades.breath*eo.breath),t}function a0(n,e){return Number(Object.values(n.players).some(t=>t.blowing===e.id))+M1(n,e)}function Io(n,e){const{drive:t,cat:i}=gt[e.kind];return(t==="hand"?a0(n,e):(t==="shaft"?e.speed:t==="boost"?1+e.speed*.75:1)*(1+_s(n,e)))*go(e)*(i==="refine"||i==="gold"?1+Er(n,"gardens"):1)}function wr(n){if(n.kind==="mold")return n.bricks>0?0:Ot.perMold-n.clay;if(!Ml(n))return 0;const e=gt[n.kind].clay??0;return Math.max(0,Math.round(e*(n.kind==="clayPile"?go(n):1))-n.clay)}function Fr(n,e,t){n.timer+=e*t;const{interval:i}=gt[n.kind];return n.timer<i?!1:(n.timer=Math.min(i,n.timer-i),!0)}function Uw(n,e){const t=n.machines.filter(s=>s!==e&&ao(s,e)<=_o(e)&&wr(s)>0),i=t.find(s=>s.kind!=="clayPile")??t[0];return i&&(i.clay+=Math.min(Ot.perMold,wr(i))),!!i}function Fw(n,e,t,i){const s=e.kind==="crucible";s&&Ow(n,e,t);const r=l=>(e.heat>=ls.hot?ls.hotCost:ls.cost)[Bs(l)],a=e.out.bricks>=Ai(e)?-1:kn(e,s?l=>n.gold>=r(l):void 0),o=s?Math.min(1,e.heat/50)*go(e)*(1+_s(n,e))*(1+Er(n,"gardens")):i;e.on=a>=0&&o>0,!(!e.on||!Fr(e,t,o))&&(s&&(n.gold-=r(a)),Ui(e,a),fi(e.out,lw(e.kind,a)))}function Ow(n,e,t){const i=a0(n,e);n.machines.some(r=>r.kind==="bellows"&&r.speed>0&&ao(r,e)<=_o(r))?e.heat=Math.min(100,e.heat+ls.bellows*t):i>0&&e.heat<ls.handMax?e.heat=Math.min(ls.handMax,e.heat+ls.hand*i*t):e.heat=Math.max(0,e.heat-ls.loss*t)}function zw(n,e){const t=n.machines.filter(a=>ao(a,e)<=_o(e)),i=t.filter(Ji),s=t.filter(a=>br(a)||ra(a));let r=gt[e.kind].batch;for(const a of t){const o=br(a)?a.out:t0(a);for(;r>0&&o&&o.bricks>0;){const l=kn(o),c=s.find(h=>h!==a&&!ra(h)&&ds(h,l))??i.find(h=>ds(h,l));if(!c)break;Ui(o,l),ed(c,l),r--}}for(const a of s)for(;r>0&&!(a.bricks>=Math.min(12,Ai(a)));){const o=i.find(c=>kn(c,h=>ds(a,h))>=0);if(!o)break;const l=kn(o,c=>ds(a,c));Ui(o,l),ed(a,l),r--}return r<gt[e.kind].batch}const Bw={storks:"stork",lift:"lift",catapult:"arc",trebuchet:"arc"},Gw=n=>n==="storks"?ms.storks:n==="lift"?ms.lift:ms.throw;function Hw(n,e,t,i){const{tower:s}=n;for(const a of e.air)a.t-=t;for(const a of e.air.filter(o=>o.t<=0))e.air.splice(e.air.indexOf(a),1),i.delete(a.block),Ll(n,a.block,"machine",a.kind)?n.stats.placedByMachines++:fi(e,a.kind);if(e.bricks<gt[e.kind].batch*2)for(const a of n.machines){if(!Ji(a)||a.bricks===0||n1(a,e)>ms.reload)continue;const o=kn(a);Ui(a,o),fi(e,o);break}const r=e.bricks>0&&!s.finished&&!(e.kind==="lift"&&s.activeLayer>=ms.liftLayer);if(e.on=r,!r){e.timer=Math.min(e.timer,gt[e.kind].interval);return}if(Fr(e,t,go(e)*(1+_s(n,e))))for(let a=0;a<gt[e.kind].batch&&e.bricks>0;a++){const o=s.nearestFree(e.x,e.z,_o(e),c=>i.has(c)||c===n.star?.blockId);if(!o){e.on=a>0;return}const l=kn(e);Ui(e,l),i.add(o.id),e.air.push({block:o.id,t:Gw(e.kind)+a*.08,kind:l}),n.events.push({type:"throw",x:e.x,z:e.z,blockId:o.id,kind:l,style:Bw[e.kind]})}}const Vw=(n,e)=>!n.tower.finished&&(e.kind==="lift"&&n.tower.activeLayer>=ms.liftLayer||!n.tower.nearestFree(e.x,e.z,_o(e)));function Ww(n){const e=t=>gt[t.kind].drive==="self"||a0(n,t)>0;for(const t of P1(n,e))for(const i of t.members)i.speed=t.speed,gt[i.kind].power&&(i.on=e(i))}function Xw(n,e,t,i){if(ra(e)){Hw(n,e,t,i);return}if(br(e)){Fw(n,e,t,e.kind==="crucible"?1:Io(n,e));return}if(xo(e)){if(e.timer+=t,e.kind!=="stacker")return;e.heat+=t,(e.bricks>=gt.stacker.batch||e.bricks>0&&e.heat>8)&&(e.on=!0),e.bricks===0&&(e.on=!1);return}switch(e.kind){case"press":e.on=e.clay>=Ot.perMold&&e.out.bricks<Ai(e),e.on&&Fr(e,t,Io(n,e))&&(e.clay-=Ot.perMold,fi(e.out,0));return;case"mudWheel":case"dredge":{const s=Io(n,e);s>0&&Fr(e,t,s)?e.on=Uw(n,e):s===0&&(e.on=!1);return}case"sieve":case"cradle":{const s=Io(n,e);if(e.on=e.clay>=Ot.perMold&&s>0&&n.gold<ps(n),!e.on||!Fr(e,t,s))return;e.clay-=Ot.perMold,n.gold=Math.min(ps(n),n.gold+gt[e.kind].batch);return}case"loader":{const s=Io(n,e);s>0&&Fr(e,t,s)?e.on=zw(n,e):s===0&&(e.on=!1);return}case"store":{if(!Fr(e,t,1+_s(n,e))||e.bricks>=Ai(e))return;for(const s of n.machines){const r=t0(s);if(!(!r||r.bricks===0||ao(s,e)>_o(e))){Ui(r,0),fi(e,0);return}}return}default:return}}const $r=n=>Zt.reach+n.upgrades.arms*eo.arms,I1=n=>gt[n.kind].levels&&(n.level??0)<Uc.max?Math.round(gt[n.kind].base*Uc.cost*Uc.growth**(n.level??0)):null;function o0(n,e){const t=Math.floor(n.time/Cs.cycle),i=n.time%Cs.cycle;if(i>Cs.stay)return{wait:Cs.cycle-i,offer:null};if(e.note===t+1)return{wait:Cs.cycle-i,offer:null};const s=Cs.offers[(t*7+3)%Cs.offers.length],r=1+n.tower.count/4e3;return{wait:Cs.stay-i,offer:{...s,cost:Math.round(s.cost*(s.give==="shekel"?r:1)),amount:Math.round(s.amount*(s.get==="pep"?1:r))}}}function k1(n,e,t){const i=e.bricks>=$s(n,e);if(e.clay>0&&wr(t)>0)return"clayIn";if(t.kind==="clayPile")return t.clay>0&&e.bricks===0&&e.clay<Qs(n)?"clayOut":null;if(bs(t.kind)||ra(t))return kn(e,s=>ds(t,s))>=0?"bricksIn":null;if(br(t))return kn(e,s=>ds(t,s))>=0?"bricksIn":t.out.bricks>0&&!i?"bricksOut":null;if(t.kind==="press")return t.out.bricks>0&&!i?"bricksOut":null;if(t.kind==="store")return t.bricks>0&&!i?"bricksOut":null;if(xo(t))return t.kind==="sorter"?"use":null;switch(t.kind){case"cart":return Object.values(n.players).some(s=>s.ride===t.id&&s!==e)?null:"use";case"drum":case"horn":return t.note<=n.time?"use":null;case"jar":case"flinger":return"use";case"hearth":return n.shekel>=Xs.hearth.cost?"use":null;case"quay":{const{offer:s}=o0(n,t);return s&&(s.give==="gold"?n.gold:n.shekel)>=s.cost?"use":null}default:return null}}function yl(n,e){const t=n.machines.find(i=>i.id===e.ride);e.ride=null,t?.kind==="cart"&&Xr(e,t,Math.max(0,e.bricks-N1(n,e)))}function D1(n,e){const{tower:t}=n,{x:i,z:s}=il(vi,t.activeLayer===0?0:e0(vi,t.activeLayer));e.ride!==null&&yl(n,e),e.fly={from:[e.x,e.y,e.z],to:[i,t.surface(i,s),s],t:0}}function $w(n,e,t){const i=k1(n,e,t);if(!i)return!1;const s=()=>(n.events.push({type:"use",kind:t.kind,x:t.x,z:t.z,by:e.id}),!0);switch(i){case"clayIn":{const r=Math.min(e.clay,wr(t));return e.clay-=r,t.clay+=r,n.events.push({type:"fill",x:t.x,z:t.z,by:e.id}),!0}case"clayOut":{const r=Math.min(t.clay,Qs(n)-e.clay);return e.clay+=r,t.clay-=r,n.events.push({type:"scoop",x:t.x,z:t.z,by:e.id}),!0}case"bricksIn":{const r=t.bricks;return Xr(e,t,Ai(t)-t.bricks,a=>ds(t,a)),bs(t.kind)&&r<t.bricks&&t.bricks===mo(t.kind).length&&n.events.push({type:"monument",kind:t.kind}),n.events.push({type:"take",x:t.x,z:t.z,by:e.id}),!0}case"bricksOut":{const r=t.kind==="store"?t:t.out;return e.clay=0,n.stats.taken+=Xr(r,e,$s(n,e)-e.bricks),n.events.push({type:"take",x:t.x,z:t.z,by:e.id}),!0}}switch(t.kind){case"sorter":return t.note=(t.note+1)%4,s();case"cart":return e.ride===t.id?(yl(n,e),s()):(e.ride!==null&&yl(n,e),e.ride=t.id,Xr(t,e,t.bricks),e.bricks>0&&(e.clay=0),s());case"drum":case"horn":{const r=nw[t.kind],a=n.time<n.pep.until?n.pep.factor:1;return n.pep={until:Math.max(n.pep.until,n.time+r.time),factor:Math.max(a,r.factor)},t.note=n.time+r.wait,s()}case"jar":return e.boost.jar=n.time+Xs.jar.time,s();case"hearth":return n.shekel-=Xs.hearth.cost,e.boost.hearth=n.time+Xs.hearth.time,s();case"flinger":return D1(n,e),s();case"quay":return Zw(n,e,t)&&s();default:return!1}}function Zw(n,e,t){const{offer:i}=o0(n,t);if(!i||i.get==="gold"&&n.gold>=ps(n))return!1;if(i.get==="polished"||i.get==="glazed"){const s=n.machines.filter(r=>Ji(r)&&Ai(r)-r.bricks>=i.amount)[0];if(!s)return!1;fi(s,i.get==="polished"?1:2,i.amount)}return i.give==="gold"?n.gold-=i.cost:n.shekel-=i.cost,i.get==="gold"&&(n.gold=Math.min(ps(n),n.gold+i.amount)),i.get==="shekel"&&(n.shekel+=i.amount),i.get==="pep"&&(n.pep={until:n.time+i.amount,factor:Math.max(1.4,n.time<n.pep.until?n.pep.factor:1)}),t.note=Math.floor(n.time/Cs.cycle)+1,!0}function qw(n,e,t){const i=Xr(e,t,Ai(t)-t.bricks);return i>0&&n.events.push({type:"take",x:t.x,z:t.z,by:e.id}),i>0}function Yw(n,e,t){const i=n.tower.blueprint.blocks[t],s=kn(e);return!i||!n.tower.placed[t]||s<0||!n.machines.some(r=>r.kind==="chisel")||Js(s)<=Js(n.tower.kinds[t])?!1:(e.bricks--,s>0&&e.fine[s-1]--,n.tower.swap(t,s),n.events.push({type:"swap",blockId:t,kind:s,by:e.id}),!0)}function Kw(n){const{tally:e,count:t}=n.tower,i=e.reduce((a,o,l)=>a+o*rw(l),0),s=t?n.stats.placedByHand/t:0,r=t?(e[3]+e[7])/t:0;return{points:i,hand:s,golden:r,total:Math.round(i*(1+r)*(s>=.9?1.15:1))}}const N1=(n,e)=>Zt.carry+n.upgrades.strength+e.training.level+(n.time<e.boost.hearth?Xs.hearth.carry:0)+Math.floor(Er(n,"ziggurat"));function $s(n,e){const t=e.ride===null?void 0:n.machines.find(i=>i.id===e.ride);return N1(n,e)+(t?.kind==="cart"?Ai(t):0)}const zc=n=>ni(n)?gt[n].unlock:0,l0=(n,e)=>!!n.unlockAll||n.tower.count>=zc(e),Qs=n=>n.upgrades.bowl?Ot.bigCapacity:Ot.bowlCapacity;function U1(n,e){return e in n.upgrades?n.upgrades[e]:n.machines.filter(t=>t.kind===e&&t.paid>0).length}const Zr=n=>(n.kind==="bench"||n.kind==="treadmill"||n.kind==="stall")&&n.paid===0,F1=n=>Zr(n)||bs(n.kind)&&n.bricks>0;function oo(n,e){const t=Fh[e],i=U1(n,e);return t.max!==void 0&&i>=t.max?null:Math.round(t.base*t.growth**i)}const mc=(n,e,t,i)=>Math.hypot(n.x-e,n.z-t)<=i,Jw=(n,e,t)=>t.kind==="belt"?dh(t,e.x,e.y,e.z).dist<=$r(n)+1:Cl(t,e.x,e.z)<=$r(n)+.5,O1=n=>ni(n.kind)&&gt[n.kind].drive==="hand",Qw=n=>n>=tn.bankZ;function Hh(n,e,t,i,s=0,r=0){if(e==="golem"||e==="belt")return!1;const a={kind:e,...Rl(e,t,i,s)},{x:o,z:l}=a,[c,h]=Sr(a),{params:u}=n.tower.blueprint,f=Math.max(0,Math.abs(o)-c/2),d=u.z+Math.max(0,Math.abs(l-u.z)-h/2);return to(u,f,d)<u.baseRadius+tn.towerMargin||l+h/2>tn.waterZ-1||l-h/2<tn.minZ||Math.abs(o)+c/2>tn.halfWidth||e==="hopper"&&l<xl.minZ||ni(e)&&gt[e].river&&l<xl.minZ+3?!1:n.machines.every(p=>{if(ia(p.kind))return!0;if(p.kind!=="belt")return n1(p,a)>=r;for(let x=0;x<p.path.length;x+=3)if(p.path[x+1]<1.5&&t1(a,p.path[x],p.path[x+2]))return!1;return!0})}function z1(n,e,t,i,s){const r=Rl(e,t,i,s),a=Mw(n,e,r.x,r.z);return{...r,rot:a?.rot??r.rot,swap:a,ok:a!==null||Hh(n,e,r.x,r.z,r.rot)}}function Ll(n,e,t,i=0){const{tower:s}=n;if(!s.canPlace(e))return!1;const r=n.star?.blockId===e,a=Math.round(qd(s.activeLayer)*Js(i)*(r?Tu.factor:1)*(1+Er(n,"lion")));r&&(n.star=null,n.stats.stars++);const o=s.activeLayer,l=s.place(e,i);if(n.shekel+=a,n.stats.earned+=a,n.recent.push(n.time),n.events.push({type:"place",blockId:e,value:a,star:r,by:t,kind:i}),l&&n.events.push({type:"layer",layer:o}),s.finished)n.finishedAt=n.time,n.events.push({type:"finished"});else if(s.count%Tu.every===0){const c=s.blueprint.layerStart[s.activeLayer],h=[];for(let f=0;f<s.layerSize(s.activeLayer);f++)s.placed[c+f]||h.push(c+f);const u=h[Math.floor(Oc(n)*h.length)];n.star={blockId:u,until:n.time+Tu.duration},n.events.push({type:"star",blockId:u})}return!0}function c0(n,e){const t=n.players[e.playerId];if(!t)return!1;const i="machineId"in e?n.machines.find(s=>s.id===e.machineId):void 0;if(i&&!Jw(n,t,i))return!1;switch(e.type){case"scoop":return!Qw(t.z+Zt.reach)||t.bricks>0||t.clay>=Qs(n)?!1:(t.clay=Math.min(Qs(n),t.clay+(n.upgrades.bowl?Ot.bigScoop:Ot.scoop)),n.stats.scoops++,n.events.push({type:"scoop",x:t.x-Math.sin(t.yaw),z:t.z-Math.cos(t.yaw)*1.2,by:t.id}),!0);case"fillMold":{if(i?.kind!=="mold"||i.bricks>0||t.clay===0)return!1;const s=Math.min(t.clay,Ot.perMold-i.clay);return s<=0?!1:(t.clay-=s,i.clay+=s,i.clay===Ot.perMold&&n.stats.filled++,n.events.push({type:"fill",x:i.x,z:i.z,by:t.id}),!0)}case"blow":{const s=i?.kind==="mold"&&i.clay===Ot.perMold||i!==void 0&&O1(i);return t.blowing=s?i.id:null,s}case"takeBricks":{if(i?.kind==="belt"){const{at:r}=dh(i,t.x,t.y,t.z),a=d1(i,r-nn.playerPickup,r+nn.playerPickup,$s(n,t)-t.bricks,t);return a<=0?!1:(t.clay=0,n.stats.taken+=a,n.events.push({type:"take",x:t.x,z:t.z,by:t.id}),!0)}if(i?.kind!=="mold"&&i?.kind!=="crate")return!1;const s=Math.min(i.bricks,$s(n,t)-t.bricks);return s<=0?!1:(t.clay=0,Xr(i,t,s),n.stats.taken+=s,n.events.push({type:"take",x:i.x,z:i.z,by:t.id}),!0)}case"placeBlock":{const s=n.tower.blueprint.blocks[e.blockId];if(!s||t.bricks<=0||!mc(t,s.x,s.z,$r(n))||Math.abs(s.layer*jt-t.y)>Zt.reachUp)return!1;const r=kn(t);return Ll(n,e.blockId,t.id,r)?(Ui(t,r),n.stats.placedByHand++,!0):!1}case"buyUpgrade":{const s=oo(n,e.kind);return s===null||n.shekel<s?!1:(n.shekel-=s,n.upgrades[e.kind]++,n.stats.bought++,n.events.push({type:"buy",x:t.x,z:t.z}),!0)}case"build":{const s=oo(n,e.kind);if(s===null||n.shekel<s||!l0(n,e.kind))return!1;const r=z1(n,e.kind,e.x,e.z,e.rot);if(!r.ok)return!1;n.shekel-=s;const a=hi(n.nextId++,e.kind,r.x,r.z,r.rot,s);if(r.swap){const{refund:c,loose:h}=em(n,r.swap.belt,r.swap.at,r.swap.at);n.shekel+=c;for(const u of h)fi(a,u)}n.machines.push(a),n.stats.bought++,n.stats.built++;const{x:o,z:l}=n.machines.at(-1);return n.events.push({type:"buy",x:o,z:l}),!0}case"layBelt":{const s=e.from===null?null:n.machines.find(u=>u.id===e.from&&u.kind==="belt"),r=s===void 0?null:pw(n,s,e.points);if(!r)return!1;const a=r.length,o=u1(r);if(n.shekel<o||!mc(t,r[a-3],r[a-1],14))return!1;let l=s;l?l.path.push(...r.slice(3)):(l=hi(n.nextId++,"belt",r[0],r[2],0,0),l.path=r,n.machines.push(l),n.stats.built++);const c=Ki(l),h=_l(n,c.x,c.y,c.z,l);return h&&yw(n,l,h),l.rev++,l.pathRev++,l.paid+=o,n.shekel-=o,n.stats.bought++,n.events.push({type:"buy",x:r[a-3],z:r[a-1]}),!0}case"removeBelt":{if(i?.kind!=="belt")return!1;const s=ti(i),{at:r}=e;if(r!==null&&(!Number.isInteger(r)||r<0||r>s))return!1;const a=(r??dh(i,t.x,t.y,t.z).at)*3,o=i.path[a],l=i.path[a+2];if(!mc(t,o,l,$r(n)+2))return!1;const{refund:c,loose:h}=em(n,i,r??0,r??s);if(n.shekel+=c,t.clay===0)for(const u of h.slice(0,Math.max(0,$s(n,t)-t.bricks)))fi(t,u);return n.events.push({type:"remove",x:o,z:l}),!0}case"assign":return!!i&&bw(n,i);case"dismiss":return!!i&&ww(n,i);case"hire":return i?.kind==="stall"&&Tw(n,t,i,e.offerId);case"startTraining":return!i||i.kind!=="bench"&&i.kind!=="treadmill"||t.lift||t.run||(i.kind==="bench"?t.training.level>=pn.maxLevel:t.tempo.level>=cn.maxLevel)||Object.values(n.players).some(s=>(s.lift??s.run)?.machineId===i.id)?!1:(t.blowing=null,t.ride!==null&&yl(n,t),i.kind==="bench"?t.lift=Rw(i.id):t.run=Iw(i.id),!0);case"lift":return Lw(n,t,e.pos);case"stride":return Dw(n,t,e.speed);case"stopTraining":return!t.lift&&!t.run?!1:(t.lift=t.run=null,!0);case"use":return!!i&&ni(i.kind)&&$w(n,t,i);case"store":return!!i&&Ji(i)&&qw(n,t,i);case"improve":{if(!i||!ni(i.kind))return!1;const s=I1(i);return s===null||n.shekel<s?!1:(n.shekel-=s,i.paid+=s,i.level=(i.level??0)+1,n.events.push({type:"buy",x:i.x,z:i.z}),!0)}case"swapBlock":{const s=n.tower.blueprint.blocks[e.blockId];return!s||!mc(t,s.x,s.z,$r(n)+1.5)||Math.abs((s.layer+.5)*jt-t.y)>5?!1:Yw(n,t,e.blockId)}case"remove":{if(!i||i.kind==="belt"||F1(i))return!1;for(const s of Object.values(n.players))s.ride===i.id&&yl(n,s);for(const s of Object.values(n.players))s.lift?.machineId===i.id&&(s.lift=null),s.run?.machineId===i.id&&(s.run=null);for(const s of fa(n,i))Object.assign(s,{job:null,timer:0});return n.shekel+=Math.floor(i.paid*tl),n.machines=n.machines.filter(s=>s!==i),n.events.push({type:"remove",x:i.x,z:i.z}),!0}}}const jw=999999999;function rd(n,e){e.money&&(n.shekel=jw),e.gold&&(n.gold=ps(n)),n.unlockAll=e.unlock}function eE(n,e){const{layerStart:t,layers:i}=n.tower.blueprint,s=Math.min(i,n.tower.activeLayer+e);for(let r=t[n.tower.activeLayer];r<t[s];r++)Ll(n,r,"admin")}function tE(n,e,t){e.clay=e.bricks=0,delete e.fine,fi(e,t,$s(n,e))}function nE(n){for(const e of ja)n.upgrades[e]=Math.max(n.upgrades[e],Fh[e].max??10)}function iE(n){for(const e of n.machines){if(e.kind==="mold"){e.bricks===0&&(e.clay=e.dry=0,e.bricks=_i.bricks);continue}if(wr(e)>0&&(e.clay+=wr(e)),!Ji(e)&&!(Ml(e)&&(br(e)||ra(e))))continue;const t=ds(e,0)?0:1;ds(e,t)&&fi(e,t,Ai(e)-e.bricks)}}function sE(n){const e=[];for(let r=6;r<tn.waterZ;r++)for(let a=0;a<tn.halfWidth;a++)e.push([a,r],[-a,r]);const t=r=>Bn[r].size[0]*Bn[r].size[1];let i=0;const s=[...po].sort((r,a)=>t(a)-t(r));for(const r of[...s,"fan","hopper","crate"]){if(n.machines.some(l=>l.kind===r))continue;const a=ni(r)&&gt[r].river,o=e.find(([l,c])=>(a||Math.hypot(l,c-20)>9)&&Hh(n,r,l,c,0,1));o&&(n.machines.push(hi(n.nextId++,r,o[0],o[1],0,1)),i++)}return i}function rE(n,e){for(let t=0;t<e;t++){const i=hi(n.nextId++,"golem",t%5*1.2-2.4,18+Math.floor(t/5)*1.2,0,1),{sort:s,name:r,stats:a}=S1(n);n.machines.push(Object.assign(i,{sort:s,name:r,stats:a}))}}function aE(n,e,t){const{tower:i}=n,{x:s,z:r}=t?il(vi,e0(vi,i.activeLayer)):{x:0,z:20};Object.assign(e,{x:s,z:r,y:t?i.surface(s,r)+.05:0,vy:0,fly:null})}const gs=n=>n<1e3?`${n} g`:`${(n/1e3).toLocaleString("de-DE",{maximumFractionDigits:1})} kg`,Gs={mold:{name:"Form",text:`Macht aus ${gs(Ot.perMold)} Lehm einen Ziegel.`},strength:{name:"Kraft",text:"Einen Ziegel mehr tragen."},speed:{name:"Tempo",text:"8 % schneller laufen."},bowl:{name:"Großer Eimer",text:`Fasst ${gs(Ot.bigCapacity)} Lehm statt ${gs(Ot.bowlCapacity)}. Das reicht für ${Ot.bigCapacity/Ot.perMold} Formen.`},fan:{name:"Palmwedel-Fächer",text:"Formen im Umkreis trocknen doppelt so schnell."},crate:{name:"Ziegelkiste",text:"Sammelt fertige Ziegel aus Formen im Umkreis."},hopper:{name:"Lehmtrichter",text:"Füllt Formen im Umkreis. Nur in Ufernähe."},bench:{name:"Hantelbank",text:"Trainiere hier Kraft. Jede Stufe trägt einen Ziegel mehr."},treadmill:{name:"Laufband",text:`Trainiere hier Tempo. Jede Stufe macht dich ${Math.round(cn.speedPerLevel*100)} % schneller.`},belt:{name:"Förderband",text:"Fährt Ziegel vom orangen Ausgang zum blauen Eingang oder auf den Turm. Preis pro Meter."},stall:{name:"Schafti-Laden",text:"Hier kaufst du Schaftis."},golem:{name:"Schafti",text:"Trägt Ziegel auf den Turm. Mit C holst du ihn an eine Maschine."},arms:{name:"Lange Arme",text:"Weiter greifen und setzen."},breath:{name:"Kräftige Lunge",text:"Pusten trocknet noch schneller."},gear:{name:"Turnzeug",text:"25 % mehr XP beim Trainieren."},lore:{name:"Trockenkunde",text:"Alle Formen trocknen 15 % schneller."},spells:{name:"Lehmzauber",text:"Alle Schaftis laufen 15 % schneller."},clayPile:{name:"Lehmhaufen",text:"Lagert Lehm. Hier kannst du auch weit weg vom Fluss schöpfen."},oven:{name:"Trockenofen",text:"Formen dicht daneben trocknen viermal so schnell."},mudWheel:{name:"Schöpfwerk",text:"Holt Lehm aus dem Fluss und verteilt ihn. Mit Welle schneller."},press:{name:"Ziegelpresse",text:"Macht aus Lehm sofort Ziegel, ohne Form und ohne Trocknen."},bellows:{name:"Blasebalg",text:"Braucht eine Welle. Trocknet Formen und bringt den Schmelztiegel zum Glühen."},dredge:{name:"Lehmbagger",text:"Braucht eine Welle. Versorgt eine ganze Fabrik mit Lehm."},walkway:{name:"Laufteppich",text:"Wer darauf geht, ist fast doppelt so schnell."},cart:{name:"Karren",text:"Schiebe 30 Ziegel zusätzlich vor dir her."},loader:{name:"Verlader",text:"Bringt Ziegel vom Lager in Maschinen und Fertiges zurück."},store:{name:"Lagerhaus",text:"Platz für 800 Ziegel. Sammelt fertige Ziegel im Umkreis ein."},quay:{name:"Anleger",text:"Hier macht ein Händler im Rundboot fest und bietet Tauschgeschäfte an."},merger:{name:"Zusammenführung",text:"Macht aus bis zu drei Bändern eins. Einfach auf ein Band setzen."},splitter:{name:"Verteiler",text:"Macht aus einem Band bis zu drei, immer reihum. Einfach auf ein Band setzen."},sorter:{name:"Sortierer",text:"Vorn kommt eine Ziegelart heraus, an den Seiten der Rest."},stacker:{name:"Stapler",text:"Sammelt 16 Ziegel und schickt sie als ganze Ladung weiter."},shaft:{name:"Welle",text:"Leitet Drehung weiter. Stell sie zwischen Rad und Maschine."},gearbox:{name:"Getriebe",text:"Wie eine Welle, aber mit fünf Anschlüssen."},crank:{name:"Handkurbel",text:"Kleiner Antrieb. Jemand muss kurbeln."},treadwheel:{name:"Tretrad",text:"Kräftiger Antrieb. Jemand muss darin laufen."},cogs:{name:"Zahnräder",text:"Das Netz dreht schneller und wird dabei stärker belastet."},waterWheel:{name:"Wasserrad",text:"Dreht sich von allein im Fluss."},polishStone:{name:"Schleifstein",text:"Von Hand polieren: Ziegel zahlen das Doppelte."},polishWheel:{name:"Schleifrad",text:"Poliert von allein. Mit Welle schneller."},scribe:{name:"Schreiberbank",text:"Von Hand beschriften: noch einmal doppelt so viel wert."},glazeKiln:{name:"Glasurofen",text:"Brennt polierte Ziegel blau: fünffacher Wert."},sealPress:{name:"Rollsiegel-Presse",text:"Braucht eine Welle. Beschriftet Ziegel am laufenden Band."},coffer:{name:"Goldtruhe",text:"Platz für 500 weitere Goldsplitter."},sieve:{name:"Goldsieb",text:"Lehm hinein, von Hand rütteln, Goldsplitter heraus."},crucible:{name:"Schmelztiegel",text:"Vergoldet Ziegel: 30-facher Wert. Je besser der Ziegel und je heißer, desto weniger Gold."},cradle:{name:"Goldwiege",text:"Braucht eine Welle. Wäscht Gold ohne Handarbeit."},table:{name:"Architektentisch",text:"Zeigt, wie viele Punkte der Turm gerade wert ist."},chisel:{name:"Steinmetzbank",text:"Mit ihr tauschst du gesetzte Blöcke gegen bessere aus."},lift:{name:"Lastenaufzug",text:"Zieht Ziegel am Turm hoch und setzt sie. Reicht bis Schicht 26."},gate:{name:"Ischtar-Tor",text:"Fertig gebaut: Alles trocknet schneller."},procession:{name:"Prozessionsstraße",text:"Fertig gebaut: Alle laufen schneller."},gardens:{name:"Hängende Gärten",text:"Fertig gebaut: Veredeln und Gold laufen schneller."},lion:{name:"Löwe von Babylon",text:"Fertig gebaut: Jeder Block zahlt mehr."},ziggurat:{name:"Zikkurat",text:"Fertig gebaut: Alle tragen mehr Ziegel."},awning:{name:"Sonnensegel",text:"Schatten für alle: Schaftis laufen 4 % schneller."},hearth:{name:"Garküche",text:"Ein Teller Linsen: vier Minuten lang drei Ziegel mehr tragen."},jar:{name:"Wasserkrug",text:"Kühles Wasser: eine Weile 15 % schneller."},drum:{name:"Trommel",text:"Schwung für alle Schaftis, 25 Sekunden lang."},goat:{name:"Ziege",text:"Gute Laune: Schaftis laufen 8 % schneller."},horn:{name:"Widderhorn",text:"Lauter als jede Trommel: 50 Sekunden lang viel Schwung."},flinger:{name:"Spielerschleuder",text:"Schießt dich hinauf zur aktuellen Schicht."},catapult:{name:"Katapult",text:"Schießt vier Ziegel auf einmal. Muss nah am Turm stehen."},trebuchet:{name:"Ziegel-Trebuchet",text:"Schleudert zehn Ziegel im hohen Bogen auf den Turm."},storks:{name:"Storchennest",text:"Störche tragen Ziegel in jede Höhe."}},nm={recent:"Zuletzt",clay:"Lehm und Formen",haul:"Transport",belts:"Förderbänder",power:"Antrieb",refine:"Veredeln",gold:"Gold",tower:"Turm",monuments:"Monumente",rest:"Stärken",self:"Du selbst"},oE=["einfach","poliert","glasiert","golden"],Ru=n=>n>=60?`${Math.ceil(n/60)} min`:`${Math.ceil(n)} s`,gc=n=>`+${Math.round(n*100)} %`,Xe={clayIn:"Lehm einfüllen",clayOut:"Lehm nehmen",bricksIn:"Ziegel hineinlegen",bricksOut:"Ziegel nehmen",work:"Rechtsklick halten: arbeiten",workVerb:{crank:"Rechtsklick halten: kurbeln",treadwheel:"Rechtsklick halten: laufen",crucible:"Rechtsklick halten: anheizen"},use:{sorter:"Ziegelart ändern",cart:"Karren schieben",drum:"Trommeln",horn:"Ins Horn stoßen",jar:"Wasser trinken",hearth:"Essen (8 Schekel)",flinger:"Abheben",quay:"Handel annehmen"},store:"E: Ziegel hineinlegen",dismount:"E: abstellen",improve:(n,e)=>`U: Ausbau auf Stufe ${n} (${e})`,level:n=>`Stufe ${n}`,swap:"Block austauschen",stock:(n,e)=>`${n} von ${e} Ziegeln`,inOut:(n,e)=>`${n} warten · ${e} fertig`,clay:(n,e)=>`Lehm: ${gs(n)} von ${gs(e)}`,drying:n=>`Trocknet: ${n} %`,gold:(n,e)=>`Gold: ${n} von ${e}`,heat:n=>`Hitze: ${n} %`,noGold:"Zu wenig Gold",still:"Steht still: keine Drehung",needsHand:"Hier muss jemand arbeiten",power:(n,e,t)=>`${t} Umdrehungen · Belastung ${n} von ${e}`,overload:"überlastet",noSource:"Kein Antrieb angeschlossen",sorter:n=>`Vorn: ${oE[n]} · an den Seiten: der Rest`,empty:"Leer: Ziegel hineinlegen oder ein Lager daneben stellen",tooFar:"Kommt nicht mehr bis zur aktuellen Schicht",takes:{polishStone:"Nimmt einfache Ziegel",polishWheel:"Nimmt einfache Ziegel",glazeKiln:"Nimmt nur polierte Ziegel",scribe:"Nimmt alles ohne Schrift",sealPress:"Nimmt alles ohne Schrift",crucible:"Nimmt alles außer Gold"},wait:n=>`Wieder bereit in ${Ru(n)}`,boat:n=>`Das Rundboot kommt in ${Ru(n)}`,offer:(n,e,t)=>`${n} gegen ${e} · legt ab in ${Ru(t)}`,goods:{shekel:n=>`${n} Schekel`,gold:n=>`${n} Goldsplitter`,pep:n=>`${n} s Schwung für alle Schaftis`,polished:n=>`${n} polierte Ziegel ins Lager`,glazed:n=>`${n} glasierte Ziegel ins Lager`},score:(n,e,t)=>`Wertung: ${n} Punkte · ${e} % von Hand · ${t} % golden`,monument:(n,e)=>`${n} von ${e} Blöcken`,blessing:(n,e)=>({gate:`Segen: ${gc(e)} Trocknen`,procession:`Segen: ${gc(e)} Lauftempo`,gardens:`Segen: ${gc(e)} Veredeln`,lion:`Segen: ${gc(e)} Schekel pro Block`,ziggurat:`Segen: +${Math.floor(e)} Ziegel tragen`})[n],monumentDone:n=>`${n} steht! Der Segen wirkt für alle.`,locked:n=>`ab ${n} Blöcken`,search:"Suchen … [F]",nothing:"Nichts gefunden.",noRecent:"Hier erscheint, was du zuletzt gebaut hast.",toast:{jar:"Erfrischt: 15 % schneller",hearth:"Satt: drei Ziegel mehr tragen",drum:"Die Trommel gibt den Takt vor!",horn:"Das Widderhorn dröhnt über die Ebene!",quay:"Handel abgeschlossen"}},ad={dig:"Lehm holen",form:"Ziegel formen",dry:"Trocknen",refine:"Veredeln",gold:"Gold waschen",store:"Lagern",move:"Transport",power:"Antrieb",place:"Am Turm setzen",bless:"Segen",boost:"Stärkung",train:"Training",tool:"Werkzeug"},B1={hopper:"Fluss → Lehm in Formen",mudWheel:"Fluss → Lehm",dredge:"Fluss → Lehm",mold:"Lehm → Ziegel",press:"Lehm → Ziegel",polishStone:"einfach → poliert",polishWheel:"einfach → poliert",glazeKiln:"poliert → glasiert",crucible:"Ziegel + Gold → golden",scribe:"Ziegel → beschriftet",sealPress:"Ziegel → beschriftet",sieve:"Lehm → Gold",cradle:"Lehm → Gold",crate:"Ziegel ↔ Ziegel",store:"Ziegel ↔ Ziegel",clayPile:"Lehm ↔ Lehm",merger:"3 Bänder → 1",splitter:"1 Band → 3",sorter:"nach Art trennen",stacker:"einzeln → im Stapel",loader:"Lager ↔ Maschinen",crank:"Handarbeit → Drehung",treadwheel:"Handarbeit → Drehung",waterWheel:"Fluss → Drehung",lift:"Ziegel → Turm",catapult:"Ziegel → Turm",trebuchet:"Ziegel → Turm",storks:"Ziegel → Turm"},im={strength:"Kraft",speed:"Tempo",skill:"Geschick"},Li={stats:n=>`Kraft ${n.strength} · Tempo ${n.speed} · Geschick ${n.skill}`,carries:"Trägt Ziegel zum Turm",worksAt:n=>`Arbeitet hier: ${n}`,state:(n,e,t,i)=>`Schaftis: ${n} von ${e} · ${im[t]} ${i.length?i.join(" und "):"zählt"}`,gain:n=>`+${Math.round(n*100)} % Tempo`,hands:n=>`${Math.round(n*100)} % Handarbeit`,call:"C: Schafti holen",send:"V: wegschicken",none:"Kein freier Schafti da: neue gibt es im Laden am Fluss",slots:(n,e)=>`${n===1?"1 Schafti":`${n} Schaftis`} (${im[e]})`},lE={blue:"Blauer",orange:"Oranger",red:"Roter",gold:"Goldener"},hr={sign:"SCHAFTI-LADEN",buy:(n,e)=>`${n} kaufen: ${Dt(e)} Schekel`,sort:n=>`${lE[n]} Schafti`,short:n=>`Dir fehlen ${Dt(n)} Schekel`,look:"Schau einen Schafti an, um ihn zu kaufen",soldOut:"Alle verkauft",next:n=>`Neue Schaftis in ${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,hired:n=>`${n} arbeitet jetzt für euch`},Ps={color:{in:"Blau",out:"Orange",clay:"Braun"},clay:"Lehm hinein",sorted:"Eingestellte Art heraus",rest:"Rest heraus",into:(n="Ziegel")=>`${n} hinein`,from:(n="Ziegel")=>`${n} heraus`,takes:{polishStone:"Einfache Ziegel",polishWheel:"Einfache Ziegel",glazeKiln:"Polierte Ziegel",scribe:"Unbeschriftete Ziegel",sealPress:"Unbeschriftete Ziegel"},gives:{polishStone:"Polierte Ziegel",polishWheel:"Polierte Ziegel",glazeKiln:"Glasierte Ziegel",scribe:"Beschriftete Ziegel",sealPress:"Beschriftete Ziegel",crucible:"Goldene Ziegel"},size:(n,e)=>`${n} × ${e} Felder`},sn={title:"Admin-Panel",close:"P schließt das Panel",key:"Admin",play:"Weiterspielen",open:"Admin-Welt",leave:"Zum normalen Spiel",endless:"Ohne Grenzen",money:"Unendlich Geld",gold:"Unendlich Gold",unlock:"Alles freigeschaltet",speed:"Tempo der Fabrik",tower:"Turm",layer:"1 Schicht füllen",layers:"5 Schichten füllen",up:"Nach oben",down:"Zum Fluss",hands:"Hände füllen",bricks:["Einfach","Poliert","Glasiert","Golden"],carved:"Golden, beschriftet",factory:"Fabrik",buildAll:"Alle Gebäude aufstellen",golems:"10 Schaftis",supply:"Alle Maschinen füllen",upgrades:"Alle Upgrades",built:n=>n?`${n} Gebäude aufgestellt`:"Es steht schon alles"},ee={title:"How They Built the Tower of Babel",subtitle:"Ein Topf Lehm. Ein Fluss. 23.034 Blöcke.",resume:"Weiterbauen",paused:"Pause",newGame:"Neues Spiel",newGameSure:"Wirklich? Der Turm ist dann weg.",coop:{title:"Gemeinsam spielen",name:"Dein Name",namePlaceholder:"Baumeister",host:"Spiel hosten",hostInfo:"Du öffnest deinen Turm für bis zu 7 Mitspieler. Sie treten mit einem Code bei.",opening:"Öffne das Spiel …",stop:"Hosten beenden",stopSure:"Wirklich? Alle anderen fliegen raus.",join:"Beitreten",codeLabel:"Code vom Host",code:"Code für Mitspieler",copy:"Code kopieren",copyLink:"Link kopieren",copied:"Kopiert",players:"Im Spiel",leave:"Spiel verlassen",connecting:n=>`Verbinde mit ${n} …`,cancel:"Abbrechen",joined:n=>`${n} baut jetzt mit`,left:n=>`${n} ist gegangen`,guestSave:"Der Spielstand liegt beim Host. Dein eigener Turm bleibt unverändert.",errors:{version:"Der Host spielt eine andere Fassung. Bringt beide das Spiel auf denselben Stand.",full:"Das Spiel ist voll.",missing:"Unter diesem Code läuft gerade kein Spiel.",network:"Die Verbindung kam nicht zustande. Manche Netzwerke lassen das nicht zu.",lost:"Die Verbindung zum Host ist weg."}},settings:"Einstellungen",controls:"Steuerung",mainMenu:"Hauptmenü",back:"Zurück",volume:"Lautstärke",look:"Mausempfindlichkeit",progress:(n,e,t,i)=>`Schicht ${n} von ${e} · ${t} Blöcke · ${i}`,blocks:"Ziegel",layer:(n,e,t,i,s,r)=>`Schicht ${n} von ${e} · ${Dt(t)} / ${Dt(i)} · Ziegel im Wert von ${s} · ${sm(r)} hoch`,layerDone:(n,e)=>`Alle ${n} Schichten stehen · ${sm(e)} hoch`,perMinute:"pro Minute",carrying:"Ziegel",clay:"Lehm",shop:"Baumenü",shopHint:"Q schließt das Menü",upgrades:"Du selbst",machines:"Bauen",soldOut:"Maximal",owned:n=>`${n} vorhanden`,actions:{scoop:"Lehm schöpfen",fill:"Form füllen",take:"Ziegel nehmen",place:"Ziegel setzen",train:"Trainieren",run:"Loslaufen",beltStart:"Maustaste halten und Band ziehen · Rechtsklick: abbrechen",beltExtend:"Maustaste halten: Band verlängern",beltDraw:(n,e)=>`${n} m · ${e} Schekel · loslassen: bauen`,blow:"Rechtsklick halten: trocken pusten",build:"Klick: bauen · R: um 90° drehen · Rechtsklick: abbrechen"},info:{drying:n=>`Trocknet: ${n} %`,clayNeeded:(n,e)=>`Lehm: ${gs(n)} von ${gs(e)}`,crate:(n,e)=>`${n} von ${e} Ziegeln`,full:"Du trägst schon alles, was geht",handsFull:"Erst die Ziegel verbauen",bowlFull:"Mehr Lehm passt nicht hinein",fan:"Trocknet alles im Umkreis",hopper:"Füllt Formen im Umkreis",remove:n=>`X: abreißen (+${n})`,tooLow:"Weiter oben geht es weiter: die Treppe hinauf",belt:(n,e)=>e?`Stau · ${n} Ziegel auf dem Band`:`${n} Ziegel auf dem Band`,beltRemove:n=>`X: dieses Feld abreißen · Umschalt+X: ganzes Band (+${n})`,hubSwap:"Ersetzt das Förderband an dieser Stelle",beltClose:"Verbindet beide Bänder",beltBlocked:"Hier geht es nicht weiter",beltCrate:"Beginnt an einem Ausgang",beltNoCrate:"Hier kommt nichts heraus: Beginne an einem orangen Pfeil",beltInto:"Endet an einem Eingang",beltJoin:"Verlängert das vorhandene Band",beltMoney:"Für mehr reicht das Geld nicht",noSpot:"Alle Plätze der Schicht sind belegt"},training:{title:"Hanteltraining",keys:"<kbd>Leertaste</kbd> wenn die Nadel im Gold ist · <kbd>Rechtsklick</kbd> aufstehen",combo:n=>`Combo ×${n}`,factor:n=>`×${n.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} XP`,level:(n,e,t)=>`Kraft ${n} · ${e} / ${t} XP`,result:{perfect:"Perfekt!",good:"Gut!",miss:"Daneben!"},levelUp:"Stärker!",levelUpText:(n,e)=>`Stufe ${n} · du trägst jetzt ${e} Ziegel`,info:(n,e)=>`Kraft ${n} von ${e}`,max:"Stärker geht es nicht"},treadmill:{title:"Laufband",keys:"<kbd>W</kbd> oder <kbd>S</kbd> tippen · <kbd>Leertaste</kbd> oder <kbd>Q</kbd> absteigen",speed:n=>`${n.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} m/s`,slow:"Tipp W, so schnell du kannst!",fast:"Volles Tempo!",gain:n=>`+${n.toLocaleString("de-DE",{maximumFractionDigits:1})} XP`,level:(n,e,t)=>`Tempo ${n} · ${Math.floor(e)} / ${t} XP`,levelUp:"Schneller!",levelUpText:(n,e)=>`Stufe ${n} · du läufst jetzt ${e} % schneller`,info:(n,e)=>`Tempo ${n} von ${e}`,max:"Schneller geht es nicht"},hints:{scoop:"Geh ans Lehmufer am Fluss und schöpfe Lehm. Linke Maustaste, zweimal.",fill:`Bring den Lehm in die Holzformen. In jede passen genau ${gs(Ot.perMold)}.`,blow:"Schau auf die Form und halte die rechte Maustaste. Pusten trocknet schneller.",take:"Fertig! Nimm den Ziegel mit der linken Maustaste.",place:"Dreh dich um: Trag ihn zur blauen Blaupause und halte die linke Maustaste.",buy:"Du hast genug für eine neue Form. Q öffnet das Baumenü."},toast:{layer:n=>`Schicht ${n} steht!`,star:"Sternziegel! 90 Sekunden lang ist ein Platz 30-mal so viel wert.",starHit:n=>`Sternziegel getroffen: +${n}`,saveBroken:"Der alte Spielstand ließ sich nicht laden. Er liegt als Kopie im Browser."},finish:{title:"Der Turm steht.",time:"Spielzeit",byHand:"Von Hand gesetzt",byGolems:"Von Schaftis gesetzt",byMachines:"Von Maschinen gesetzt",earned:"Schekel verdient",stars:"Sternziegel",go:"Oben umsehen"},keys:[["WASD","laufen, auf dem Laufband W tippen"],["Shift","rennen"],["Leertaste","springen, Hantel drücken, vom Laufband absteigen"],["Linksklick","schöpfen, füllen, nehmen, setzen, Schaftis kaufen"],["Rechtsklick","trocken pusten, an Maschinen arbeiten, vom Trainingsgerät aufstehen"],["Q","Baumenü"],["B","ganzen Turm zeigen"],["X","Maschine oder Bandfeld abreißen, gedrückt halten für mehrere Felder"],["Umschalt+X","ganzes Band abreißen"],["C / V","Schafti an die Maschine holen / wegschicken"],["U","Maschine ausbauen"],["E","Ziegel einlagern, Karren abstellen"],["Esc","Pause"]]},Dt=n=>Math.floor(n).toLocaleString("de-DE"),sm=n=>`${n.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} m`,$o={hopper:"dig",mudWheel:"dig",dredge:"dig",mold:"form",press:"form",fan:"dry",oven:"dry",bellows:"dry",polishStone:"refine",polishWheel:"refine",scribe:"refine",glazeKiln:"refine",sealPress:"refine",crucible:"refine",sieve:"gold",cradle:"gold",clayPile:"store",crate:"store",store:"store",coffer:"store",belt:"move",merger:"move",splitter:"move",sorter:"move",stacker:"move",loader:"move",cart:"move",walkway:"move",flinger:"move",golem:"move",crank:"power",treadwheel:"power",waterWheel:"power",shaft:"power",gearbox:"power",cogs:"power",lift:"place",catapult:"place",trebuchet:"place",storks:"place",gate:"bless",procession:"bless",gardens:"bless",lion:"bless",ziggurat:"bless",awning:"boost",hearth:"boost",jar:"boost",drum:"boost",goat:"boost",horn:"boost",bench:"train",treadmill:"train",stall:"tool",table:"tool",chisel:"tool",quay:"tool"},cE=n=>[`${Gs[n.kind].name}: ${ad[$o[n.kind]]}`,B1[n.kind]].filter(Boolean).join(" · ");function hE(n,e){if(e.kind==="golem"){const c=e.job===null?void 0:n.machines.find(h=>h.id===e.job);return`${e.name} · ${Li.stats(e.stats)}
${c?Li.worksAt(Gs[c.kind].name):Li.carries}`}const t=ua[e.kind];if(!t)return null;const i=fa(n,e),s=i.length,r=ni(e.kind)&&gt[e.kind].drive==="hand",a=r?M1(n,e):_s(n,e),o=n.machines.some(c=>c.kind==="golem"&&c.job===null),l=[s<t.slots?o?Li.call:Li.none:null,s>0?Li.send:null];return[Li.state(s,t.slots,t.stat,i.map(c=>c.stats[t.stat])),a>0?r?Li.hands(a):Li.gain(a):null,...l].filter(Boolean).join(" · ")}function uE(n,e,t){let i=null,s=.62;return n.offers.forEach((r,a)=>{if(!r)return;const{x:o,z:l}=r0(n,a),c=o-e.x,h=li.top+.65-e.y,u=l-e.z,f=c*t.x+h*t.y+u*t.z,d=Math.sqrt(Math.max(0,c*c+h*h+u*u-f*f));f>0&&d<s&&(i=a,s=d)}),i}function fE(n,e,t,i,s,r){const a=uE(t,i,s),o=a===null?null:t.offers[a],l=hr.next(Math.max(0,t.next-n.time));if(!o){r.info=`${t.offers.some(Boolean)?hr.look:hr.soldOut}
${l}`;return}const c=b1(n,o),h=c-n.shekel;r.action=hr.buy(o.name,c),h<=0&&(r.command={type:"hire",playerId:e.id,machineId:t.id,offerId:o.id}),r.info=[`${hr.sort(o.sort)} · ${Li.stats(o.stats)}`,h>0?hr.short(h):null,l].filter(Boolean).join(`
`)}function dE(n,e){const t=gt[e.kind];if(bs(e.kind)){const i=mo(e.kind).length;return e.bricks<i?Xe.monument(e.bricks,i):Xe.blessing(e.kind,Er(n,e.kind))}if(ra(e))return Vw(n,e)?Xe.tooFar:e.bricks===0&&e.air.length===0?Xe.empty:Xe.stock(e.bricks,Ai(e));if(br(e)){if(e.bricks===0&&e.out.bricks===0)return`${Xe.takes[e.kind]}${e.kind==="crucible"?` · ${Xe.gold(Dt(n.gold),Dt(ps(n)))}`:""}`;const i=e.on?null:e.kind==="crucible"&&e.bricks>0?e.heat<5?Xe.needsHand:n.gold<ls.cost[0]?Xe.noGold:null:t.drive==="shaft"&&e.speed===0?Xe.still:t.drive==="hand"&&e.bricks>0?Xe.needsHand:null;return[Xe.inOut(e.bricks,e.out.bricks),e.kind==="crucible"?`${Xe.heat(Math.round(e.heat))} · ${Xe.gold(Dt(n.gold),Dt(ps(n)))}`:null,i].filter(Boolean).join(" · ")}if(t.power||t.link){const i=P1(n,s=>s.on).find(s=>s.members.some(r=>r.id===e.id));return!i||i.capacity===0?t.drive==="hand"?Xe.needsHand:Xe.noSource:Xe.power(Math.round(i.load),i.capacity,i.rpm)+(i.load>i.capacity?` · ${Xe.overload}`:"")}if(t.drive==="shaft"&&e.speed===0)return Xe.still;switch(e.kind){case"press":return`${Xe.clay(e.clay,t.clay)} · ${Xe.inOut(0,e.out.bricks)}`;case"clayPile":return Xe.clay(e.clay,Math.round(t.clay*(1+(e.level??0)*.5)));case"sieve":case"cradle":return`${Xe.clay(e.clay,t.clay)} · ${Xe.gold(Dt(n.gold),Dt(ps(n)))}`;case"coffer":return Xe.gold(Dt(n.gold),Dt(ps(n)));case"store":case"cart":return Xe.stock(e.bricks,Ai(e));case"sorter":return Xe.sorter(e.note);case"drum":case"horn":return e.note>n.time?Xe.wait(e.note-n.time):null;case"table":{const i=Kw(n);return Xe.score(Dt(i.total),Math.round(i.hand*100),Math.round(i.golden*100))}case"quay":{const{wait:i,offer:s}=o0(n,e);return s?Xe.offer(Xe.goods[s.give](Dt(s.cost)),Xe.goods[s.get](Dt(s.amount)),i):Xe.boat(i)}default:return xo(e)?Xe.stock(e.bricks,t.capacity):null}}function pE(n,e,t,i,s){const r=e.id,a=t.id;i.machine=t;const o=k1(n,e,t);if(o&&(i.action=o==="use"?Xe.use[t.kind]??null:Xe[o],i.command={type:"use",playerId:r,machineId:a}),O1(t)){i.canBlow=!0;const u=Xe.workVerb[t.kind]??Xe.work;i.action=i.action?`${i.action} · ${u}`:u}t.kind==="crucible"&&(i.progress=t.heat/100);const l=I1(t),c=[dE(n,t),t.level?Xe.level(t.level):null].filter(Boolean).join(" · "),h=[Ji(t)&&e.bricks>0?Xe.store:null,l===null?null:Xe.improve((t.level??0)+1,Dt(l)),F1(t)?null:s].filter(Boolean).join(" · ");i.info=[c,h].filter(Boolean).join(`
`),i.improve=l!==null&&n.shekel>=l}function mE(n,e,t,i,s){const r=kn(e);if(r<=0||!n.machines.some(a=>a.kind==="chisel"))return null;for(let a=.3;a<s;a+=.15){const o=n.tower.blockAt(t.x+i.x*a,t.y+i.y*a,t.z+i.z*a);if(o)return Js(n.tower.kinds[o.id])<Js(r)?o:null}return null}function gh(n,e,t,i){const s=e.y===0?-1:(t-n.y)/e.y;return s>0&&s<=i?{x:n.x+e.x*s,z:n.z+e.z*s}:null}function gE(n,e,t,i,s){const r=n.x-t.x,a=n.z-t.z,o=e.x*e.x+e.z*e.z,l=r*e.x+a*e.z,c=r*r+a*a-i*i,h=l*l-o*c;if(o<1e-6)return c<=0&&e.y<0&&n.y>0?n.y-Math.min(s,n.y):null;if(h<0)return null;const u=Math.max(0,(-l-Math.sqrt(h))/o),f=(-l+Math.sqrt(h))/o;if(f<0)return null;let d=u,p=f;if(Math.abs(e.y)>1e-6){const x=-n.y/e.y,g=(s-n.y)/e.y;d=Math.max(d,Math.min(x,g)),p=Math.min(p,Math.max(x,g))}else if(n.y>s)return null;return d<=p?d:null}function rm(n,e,t,i){const[s,r]=Sr(t);let a=0,o=1/0;for(const[l,c,h,u]of[[n.x,e.x,t.x-s/2,t.x+s/2],[n.y,e.y,0,i],[n.z,e.z,t.z-r/2,t.z+r/2]]){if(Math.abs(c)<1e-6){if(l<h||l>u)return null;continue}const f=(h-l)/c,d=(u-l)/c;a=Math.max(a,Math.min(f,d)),o=Math.min(o,Math.max(f,d))}return a<=o?a:null}const xE={crate:1.1,hopper:3.1,fan:2.3,bench:1.5,treadmill:1.5,stall:3};function vE(n,e,t,i){let s=null,r=$r(n);for(const a of n.machines){if(a.kind==="belt"){for(let d=0;d<a.path.length;d+=3){const p=a.path[d]-t.x,x=a.path[d+1]+.35-t.y,g=a.path[d+2]-t.z,m=p*i.x+x*i.y+g*i.z;m<0||m>r||p*p+x*x+g*g-m*m<.3&&(s={m:a,piece:d/3},r=m)}continue}if(a.id===e.ride||a.kind==="golem"&&s0(a))continue;if(a.kind==="mold"){const d=gh(t,i,.3,r);if(!d)continue;const p=d.x-a.x,x=d.z-a.z,g=Math.cos(a.rot),m=Math.sin(a.rot);if(Math.abs(p*g-x*m)>_i.width/2+.15||Math.abs(p*m+x*g)>_i.depth/2+.15)continue;s={m:a,piece:0},r=(.3-t.y)/i.y;continue}if(ni(a.kind)){const d=gt[a.kind].eye+.7,p=ia(a.kind)?gE(t,i,a,io(a.kind),d):rm(t,i,a,d);p!==null&&p<r&&(s={m:a,piece:0},r=p);continue}if(a.kind!=="golem"){const d=rm(t,i,a,xE[a.kind]);d!==null&&d<r&&(s={m:a,piece:0},r=d);continue}const o=n.tower.surface(a.x,a.z)+.6,l=io("golem"),c=a.x-t.x,h=o-t.y,u=a.z-t.z,f=c*i.x+h*i.y+u*i.z;f<0||f>r||c*c+h*h+u*u-f*f<l*l&&(s={m:a,piece:0},r=f)}return s}function _E(n,e,t,i){const s=ME(n,e,t,i),r=s.machine;return r&&s.placeId===null&&r.kind!=="mold"&&!Zr(r)&&(s.info=[cE(r),s.info,hE(n,r)].filter(Boolean).join(`
`)),s}function ME(n,e,t,i){const s={machine:null,action:null,info:null,progress:null,command:null,canBlow:!1,placeId:null,piece:0,improve:!1},{tower:r}=n,a=e.id,o=vE(n,e,t,i),l=o?.m,c=e.bricks>=$s(n,e);if(l?.kind==="belt"){s.machine=l,s.piece=o.piece;const d=ti(l),{at:p}=dh(l,e.x,e.y,e.z);if(!c&&td(l,p-nn.playerPickup,p+nn.playerPickup)>0&&(s.action=ee.actions.take,s.command={type:"takeBricks",playerId:a,machineId:l.id}),s.info=`${ee.info.belt(l.items.length,d-p1(l)>5)} · ${ee.info.beltRemove(Math.floor(l.paid*tl))}`,!c)return s}if(l&&ni(l.kind))return pE(n,e,l,s,ee.info.remove(Math.floor(l.paid*tl))),s;if(l&&l.kind!=="belt"&&!(l.kind==="golem"&&e.bricks>0)){if(s.machine=l,l.kind==="mold")l.bricks>0?c?s.info=ee.info.full:(s.action=ee.actions.take,s.command={type:"takeBricks",playerId:a,machineId:l.id}):l.clay===Ot.perMold?(s.canBlow=!0,s.action=ee.actions.blow,s.info=ee.info.drying(Math.floor(l.dry*100)),s.progress=l.dry):(s.info=ee.info.clayNeeded(l.clay,Ot.perMold),e.clay>0&&(s.action=ee.actions.fill,s.command={type:"fillMold",playerId:a,machineId:l.id}));else if(l.kind==="crate")s.info=ee.info.crate(l.bricks,Za.capacity),l.bricks>0&&!c&&(s.action=ee.actions.take,s.command={type:"takeBricks",playerId:a,machineId:l.id}),e.bricks>0&&(s.info+=` · ${Xe.store}`);else if(l.kind==="fan")s.info=ee.info.fan;else if(l.kind==="hopper")s.info=ee.info.hopper;else if(l.kind==="stall")fE(n,e,l,t,i,s);else if(l.kind==="bench"){const{level:p}=e.training;p>=pn.maxLevel?s.info=ee.training.max:(s.info=ee.training.info(p,pn.maxLevel),s.action=ee.actions.train,s.command={type:"startTraining",playerId:a,machineId:l.id})}else if(l.kind==="treadmill"){const{level:p}=e.tempo;p>=cn.maxLevel?s.info=ee.treadmill.max:(s.info=ee.treadmill.info(p,cn.maxLevel),s.action=ee.actions.run,s.command={type:"startTraining",playerId:a,machineId:l.id})}if(Zr(l))return s;const d=ee.info.remove(Math.floor(l.paid*tl));return s.info=s.info?`${s.info} · ${d}`:d,s}const h=$r(n),u=mE(n,e,t,i,h);if(u)return s.placeId=u.id,s.action=Xe.swap,s.command={type:"swapBlock",playerId:a,blockId:u.id},s;if(e.bricks>0&&!r.finished){const d=r.activeLayer*jt,p=Math.hypot(i.x,i.z)||1,g=gh(t,i,d+.1,9)??{x:e.x+i.x/p*3,z:e.z+i.z/p*3},m=g.x-e.x,_=g.z-e.z,E=Math.hypot(m,_),M=E>h-.6?(h-.6)/E:1,T=e.x+m*M,w=e.z+_*M,v=to(r.blueprint.params,T,w)<r.blueprint.params.baseRadius+1;if(Math.abs(d-e.y)<=Zt.reachUp){const S=r.nearestFree(T,w,3.5);if(S&&Math.hypot(S.x-e.x,S.z-e.z)<=h)return s.placeId=S.id,s.action=ee.actions.place,s.command={type:"placeBlock",playerId:a,blockId:S.id},s}else v&&d>e.y&&(s.info=ee.info.tooLow)}const f=gh(t,i,0,Zt.reach+1.5);return f&&f.z>=tn.bankZ&&(e.bricks>0?s.info=ee.info.handsFull:e.clay>=Qs(n)?s.info=ee.info.bowlFull:(s.action=ee.actions.scoop,s.command={type:"scoop",playerId:a})),s}function yE(n,e,t,i){let s={x:e.x,y:e.y,z:e.z};for(let r=.4;r<=i;r+=.2){s={x:e.x+t.x*r,y:e.y+t.y*r,z:e.z+t.z*r};const a=n.tower.surface(s.x,s.z);if(s.y<=a)return{x:s.x,y:a,z:s.z}}return{...s,y:n.tower.surface(s.x,s.z)}}class SE{draft=null;path=null;ok=!1;action="";info="";get drawing(){return this.draft!==null}cancel(){this.draft=null,this.path=null}update(e,t,i,s,r,a){const o=yE(e,i,s,9);if(!this.draft){const p=uw(e,o);return this.ok=p!==null,this.path=p?.path??[o.x,o.y,o.z],this.action=p?.from?ee.actions.beltExtend:ee.actions.beltStart,this.info=p?p.from?ee.info.beltJoin:Bh(e,p.path).length?ee.info.beltCrate:ee.info.beltNoCrate:ee.info.beltBlocked,r&&p&&(this.draft=p),null}const{path:l,from:c}=this.draft;if(!a){this.cancel();const p=[];for(let x=0;x<l.length;x+=3)p.push(l[x],l[x+2]);return l.length>=6?{type:"layBelt",playerId:t,from:c?.id??null,points:p}:null}const h=Math.floor(e.shekel/Fh.belt.base);this.ok=dw(e,l,fw(e,o),Math.min(nn.maxPieces,h),c),this.path=l,this.action=ee.actions.beltDraw(l.length/3-1,Dt(u1(l))),this.info=this.ok?"":l.length/3>h?ee.info.beltMoney:ee.info.beltBlocked;const[u,f,d]=l.slice(-3);return this.ok&&Gh(e,{path:l}).length?this.info=ee.info.beltInto:this.ok&&l.length>3&&_l(e,u,f,d,c)&&(this.info=ee.info.beltClose),null}}class bE{constructor(e){this.el=e,addEventListener("keydown",t=>{!this.active&&!["KeyQ","KeyP","Escape"].includes(t.code)||(["Space","Tab"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))}),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.release()),e.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("mousedown",t=>{this.active&&(document.pointerLockElement!==e&&this.lock(),this.set(t.button,!0),this.pressed.add(t.button===0?"Left":"Right"))}),addEventListener("mouseup",t=>this.set(t.button,!1)),addEventListener("mousemove",t=>{this.active&&(this.dx+=t.movementX,this.dy+=t.movementY)}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===null&&this.active&&this.onUnlock()})}keys=new Set;mouse={left:!1,right:!1};pressed=new Set;dx=0;dy=0;active=!1;onUnlock=()=>{};onLook=()=>{};set(e,t){e===0&&(this.mouse.left=t),e===2&&(this.mouse.right=t)}lock(){try{Promise.resolve(this.el.requestPointerLock()).catch(()=>{})}catch{}}release(){this.keys.clear(),this.mouse.left=this.mouse.right=!1}enable(){this.active=!0,this.pressed.clear(),this.dx=this.dy=0,this.lock()}disable(){this.active=!1,this.release(),document.pointerLockElement&&document.exitPointerLock()}hit(e){return this.pressed.delete(e)}endFrame(){this.pressed.clear()}look(){const e={x:this.dx,y:this.dy};return this.dx=this.dy=0,e}}function wE(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new mn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const p=am(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function am(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?xi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Zn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const EE=new Float64Array(1);new Int32Array(EE.buffer);const os=["plain","wood","stone","clay","cloth","rope","metal","leaf","glaze","straw","fire","fur","sand","mud","pot","brick","block","block2","block3","doodle"],sl=n=>os.indexOf(n),Vh=new Map,Qi=(n,...e)=>{for(const t of e)Vh.set(t,n)};Qi("wood",10119740,7292966,13081187,9067571,11895632,8607537,12158544,13212258,9069112,10252356,11040326);Qi("stone",13876112,11047798,13481612,12165756,9402968,13209180,14262896);Qi("clay",12089420,10247480,9066038,13605478);Qi("mud",8210990,8210988,9591098,7225126);Qi("pot",12871482,12614216);Qi("glaze",2785200,3108751,6272726);Qi("rope",14204294);Qi("metal",12158271,15775282,14721067);Qi("cloth",13193021,3112897,4168536,8080304,2923672,13658778,6122362,16050900,15918796,15259316);Qi("leaf",8826943,10273874,7313973);Qi("fire",16747050);const h0={wood:.9,stone:1.5,clay:1.1,cloth:.8,rope:.24,metal:.8,straw:.7,fur:.6,mud:1.2,plain:1.4,leaf:.9},G1=new Set(["pot","fire","brick","block","block2","block3","doodle"]),Gt=(n,e=0,t=0)=>{const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)};function TE(n,e){const t=n.attributes.uv,i=n.attributes.position.count;if(!t){n.setAttribute("uv",new Zn(new Float32Array(i*2),2));return}if(n.userData.mapped||G1.has(e))return;const s=h0[e]??1,r=n.parameters??{},a=l=>Math.max(1,Math.round(l/s)),o=(l,c,h)=>t.setXY(l,c,h);switch(n.type){case"BoxGeometry":{const{width:l,height:c,depth:h}=r,u=Math.max(l,c,h),f=[[h,c],[h,c],[l,h],[l,h],[l,c],[l,c]];if(i!==24)break;for(let d=0;d<i;d++){const[p,x]=f[Math.floor(d/4)],g=t.getX(d)*p/s,m=t.getY(d)*x/s;p===u&&x!==u?o(d,m,g):o(d,g,m)}break}case"CylinderGeometry":case"ConeGeometry":{const l=Math.max(r.radiusTop??0,r.radiusBottom??r.radius??0),c=n.groups[0],h=new Uint8Array(i);for(let u=c.start;u<c.start+c.count;u++){const f=n.index.getX(u);h[f]||(h[f]=1,o(f,t.getX(f)*a(2*Math.PI*l),t.getY(f)*r.height/s))}for(let u=0;u<i;u++)h[u]||o(u,t.getX(u)*2*l/s,t.getY(u)*2*l/s);break}case"TorusGeometry":for(let l=0;l<i;l++)o(l,t.getY(l)*a(2*Math.PI*r.tube),t.getX(l)*a(r.arc*r.radius));break;case"SphereGeometry":case"IcosahedronGeometry":case"CapsuleGeometry":for(let l=0;l<i;l++)o(l,t.getX(l)*a(2*Math.PI*r.radius),t.getY(l)*a(Math.PI*r.radius));break}}function K(n,e,t=Vh.get(e)??"plain"){TE(n,t),n.computeBoundingBox();const i=n.boundingBox.min,s=G1.has(t)?0:Gt(i.x,i.y,i.z),r=n.attributes.edge,a=n.index?n.toNonIndexed():n,o=new Le(e),l=a.attributes.position.count,c=new Float32Array(l*3),h=new Float32Array(l).fill(sl(t)),u=a.attributes.uv;for(let f=0;f<l;f++){const d=r?1+.16*a.attributes.edge.getX(f):1;c[f*3]=o.r*d,c[f*3+1]=o.g*d,c[f*3+2]=o.b*d,s&&u.setXY(f,u.getX(f)+s,u.getY(f)+s*7.3)}return a.setAttribute("color",new Zn(c,3)),a.setAttribute("aLayer",new Zn(h,1)),a.deleteAttribute("edge"),a.clearGroups(),a}const mt=n=>wE(n);function u0(n,e,t,i=.03,s=0,r=1){const a=[n,e,t],o=Math.min(i,Math.min(n,e,t)*.24),l=Math.max(n,e,t),c=[],h=[],u=[],f=(m,_)=>(Gt(m[0]+n*3,m[1]+e*5+_,m[2]+t*7)-.5)*2*Math.min(s,a[_]*.12),d=(m,_)=>a.map((E,M)=>m[M]*(E/2-(M===_?0:o))+f(m,M)),p=(m,_,E)=>{const[M,T]=_===0?[2,1]:_===1?[0,2]:[0,1],w=m[M]/r,v=m[T]/r;c.push(...m),a[M]===l&&a[T]!==l?h.push(v,w):h.push(w,v),u.push(E)},x=(m,_,E,M)=>{const[T,w,v]=m,S=[0,1,2].map(U=>w[U]-T[U]),C=[0,1,2].map(U=>v[U]-T[U]),N=(S[1]*C[2]-S[2]*C[1])*_[0]+(S[2]*C[0]-S[0]*C[2])*_[1]+(S[0]*C[1]-S[1]*C[0])*_[2]>0?m:[...m].reverse();for(let U=1;U+1<N.length;U++)for(const D of[N[0],N[U],N[U+1]])p(D,E,M)};for(let m=0;m<3;m++){const _=(m+1)%3,E=(m+2)%3,M=(T,w,v)=>{const S=[0,0,0];return S[m]=T,S[_]=w,S[E]=v,S};for(const T of[-1,1]){x([[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,v])=>d(M(T,w,v),m)),M(T,0,0),m,0);for(const w of[-1,1]){const v=M(-1,T,w),S=M(1,T,w);x([d(v,_),d(S,_),d(S,E),d(v,E)],M(0,T,w),_,1)}}}for(const m of[-1,1])for(const _ of[-1,1])for(const E of[-1,1]){const M=[m,_,E];x([d(M,0),d(M,1),d(M,2)],M,1,1)}const g=new mn;return g.setAttribute("position",new nt(c,3)),g.setAttribute("uv",new nt(h,2)),g.setAttribute("edge",new nt(u,1)),g.computeVertexNormals(),g.userData.mapped=!0,g}function oe(n,e,t,i,s,r,a,o=Vh.get(a)??"plain"){return Math.min(n,e,t)<.045?K(new zn(n,e,t).translate(i,s,r),a,o):K(u0(n,e,t,.03,0,h0[o]??1).translate(i,s,r),a,o)}const pe=(n,e,t,i,s,r,a,o=Vh.get(a)??"plain")=>K(u0(n,e,t,.035,.028,h0[o]??1).translate(i,s,r),a,o);function da(n,e,t,i=16777215){const s=u0(n,e,t,.028),r=s.attributes.position,a=s.attributes.normal,o=s.attributes.uv;for(let l=0;l<r.count;l++){const c=Math.abs(a.getX(l)),h=Math.abs(a.getY(l)),u=Math.abs(a.getZ(l));o.setXY(l,(c>h&&c>u?r.getZ(l)/t:r.getX(l)/n)+.5,(h>=c&&h>=u?r.getZ(l)/t:r.getY(l)/e)+.5)}return K(s,i,"brick")}const Ce=10119740,he=7292966,Ge=13081187,Ht=14204294,Fn=13876112,In=11047798,Ni=8210990,Is=12871482,oi=2785200,Vi=13193021,st=15775282,rt=12158271,H1=8826943,Et=16050900,Bc=16747050,jn=3876117,Cu=6272726,ur=12614216,AE=3108751,RE=8080304,ct=(n,e,t,i,s,r,a,o=12,l)=>K(new dt(n,e,t,o).translate(i,s,r),a,l),Ut=(n,e,t,i,s,r,a=14,o)=>K(new dt(n,n,e,a).rotateZ(Math.PI/2).translate(t,i,s),r,o),an=(n,e,t,i,s,r,a=14,o)=>K(new dt(n,n,e,a).rotateX(Math.PI/2).translate(t,i,s),r,o),$e=(n,e,t,i,s,r=1,a=1,o=1,l)=>K(new Qt(n,14,10).scale(r,a,o).translate(e,t,i),s,l),cs=(n,e,t,i,s,r,a=12,o)=>K(new ha(n,e,a).translate(t,i,s),r,o),bi=(n,e,t,i,s,r,a)=>K(new wn(n,e,6,20).rotateX(Math.PI/2).translate(t,i,s),r,a),CE=(n,e,t,i,s=0)=>n.map(r=>r.rotateY(s).translate(e,t,i));function xh(n,e,t){const i=new L(...e),s=new L(...t),r=s.clone().sub(i).normalize();return n.applyQuaternion(new ys().setFromUnitVectors(new L(0,1,0),r)).translate(...i.add(s).multiplyScalar(.5).toArray())}const f0=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2]),Si=(n,e,t,i)=>xh(pe(t,f0(n,e),t,0,0,0,i),n,e),Ke=(n,e,t,i=Ce)=>{const s=f0(n,e);return[xh(ct(t*.88,t,s,0,0,0,i,9),n,e),xh(ct(t*.72,t*.72,s+.016,0,0,0,Ge,9),n,e)]},Qn=(n,e,t=.025)=>xh(ct(t,t,f0(n,e),0,0,0,Ht,6),n,e),rn=(n,e,t,i,s=3)=>Array.from({length:s},(r,a)=>K(new wn(n,.03,5,10).rotateX(Math.PI/2+(a%2?.12:-.1)).translate(e,t+(a-(s-1)/2)*.052,i),Ht)),oa=(n,e=.032,t=rt)=>n.map(([i,s,r])=>K(new Ys(e,0).translate(i,s,r),t)),Gc=(n,e,t,i=.08,s=he,r=!0)=>[-n,n].flatMap(a=>[-e,e].flatMap(o=>[...Ke([a*1.03,0,o*1.03],[a,t,o],i,s),...r?rn(i*.98,a,t-.16,o):[]])),or=(n,e,t,i=.12,s=he)=>[-n,n].flatMap(r=>[-e,e].map(a=>pe(i,t,i,r,t/2,a,s))),Cn=(n,e,t,i,s,r,a,o=[Ce,Ge,Ce,he])=>Array.from({length:a},(l,c)=>pe(n/a-.018,e,t-Gt(c,n,t)*.05,i+((c+.5)/a-.5)*n,s+(Gt(c,t)-.5)*.014,r,o[c%o.length]));function is(n,e,t,i=In){const s=[oe(n-.12,t-.02,e-.12,0,(t-.02)/2,0,i)],r=Math.max(2,Math.round(n/.42)),a=Math.max(1,Math.round(e/.42));for(let o=0;o<r;o++)for(const l of[-1,1])s.push(pe(n/r-.02,t,.2,((o+.5)/r-.5)*n,t/2,l*(e/2-.1),Gt(o,l,n)<.5?i:Fn));for(let o=0;o<a;o++)for(const l of[-1,1])s.push(pe(.2,t,(e-.4)/a-.02,l*(n/2-.1),t/2,((o+.5)/a-.5)*(e-.4),Gt(o,l,e)<.5?Fn:i));return s}const Ha=(n,e,t,i=e*.4)=>Array.from({length:t},(s,r)=>{const a=r/t*Math.PI*2,o=e*(.82+Gt(r,n)*.36);return K(new Ys(o,1).scale(1.05,.8,.9).rotateY(r*1.7).translate(Math.cos(a)*n,i,Math.sin(a)*n),r%3?In:Fn)});function od(n,e,t,i,s,r,a=0,o=0){const l=[],c=2*Math.PI*n/t-.02;for(let h=0;h<t;h++){const u=(h+a)/t*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(u),Math.cos(u)))<o)continue;const d=new Le(r).multiplyScalar(.84+Gt(h,e,n)*.3).getHex();l.push(pe(c,i-.018,s,0,e,n-s/2,d,"clay").rotateY(u))}return l}const ss=(n,e,t,i=Is,s=0)=>K(new Ws([[.01,0],[.55,0],[.86,.32],[1,.75],[.96,1.1],[.76,1.48],[.45,1.72],[.44,1.86],[.64,1.98],[.62,2.06],[.4,2.02],[.36,1.8]].map(([r,a])=>new ne(r*n,a*n)),16).translate(e,s,t),i,i===st?"metal":i===oi?"glaze":"pot"),ko=(n,e,t,i,s=Ce)=>[oe(n-.02,.08,t-.02,0,i,0,he),...[-1,1].flatMap(r=>[...[0,1].map(a=>pe(n,e/2-.012,.08,0,i+(a+.5)*e/2,r*t/2,a?s:Ge)),...[0,1].map(a=>pe(.08,e/2-.012,t,r*n/2,i+(a+.5)*e/2,0,a?s:Ge)),...[-1,1].map(a=>pe(.13,e+.07,.13,r*n/2,i+e/2,a*t/2,he)),...oa([-1,1].map(a=>[a*(n/2-.15),i+e*.72,r*(t/2+.045)]))])],zr=(n,e,t,i,s)=>[K(new Qt(n,9,8).scale(1,.75,1).translate(t,i+n*.6,s),Bc),cs(n*.86,e,t+n*.12,i+n*.7+e/2,s,Bc,8),cs(n*.5,e*.6,t-n*.6,i+n*.5+e*.3,s+n*.2,Bc,7)],Gn=(n,e,t,i,s,r=.35,a=jn)=>[-1,1].flatMap(o=>{const l=o<0?i:i*.86;return[$e(l,n+o*s,e,t,16777215,1,1.08,.7),$e(l*.44,n+o*s-o*l*.22,e-l*.08,t+l*.56,1839628,1,1,.6),K(new zn(l*2.3,l*.5,l*.6).rotateZ(o*r).translate(n+o*s,e+l*1.25,t+l*.35),a,"plain")]});function lr(n,e,t,i=[Vi,Et,oi,st]){const s=o=>[n[0]+(e[0]-n[0])*o,n[1]+(e[1]-n[1])*o-Math.sin(o*Math.PI)*.14,n[2]+(e[2]-n[2])*o],r=-Math.atan2(e[2]-n[2],e[0]-n[0]),a=[];for(let o=0;o<t;o++){const[l,c,h]=s((o+.5)/t);a.push(Qn(s(o/t),s((o+1)/t),.014),K(new ha(.1,.2,3).rotateX(Math.PI).rotateY(Math.PI/2).scale(1,1,.16).rotateY(r).translate(l,c-.11,h),i[o%i.length],"cloth"))}return a}const Pu=(n,e,t,i,s=st)=>[0,1,2,3].map(r=>K(new Vd(n,0).scale(1,.24,.2).rotateZ(r*Math.PI/4).translate(e,t,i),s,"metal")),xc=(n,e,t,i=.3)=>[pe(i,.2,.16,n,e-.12,t,he),an(.13,.18,n,e,t,rt)];function Lu(n,e,t,i=Ce,s=!1){const r=[an(.12,e+.5,0,0,0,he,8),an(.27,e*.5,0,0,0,Ce,10),...[-1,1].flatMap(l=>[an(.21,.12,0,0,l*e/2,rt,12),an(.15,.06,0,0,l*(e/2+.25),Ge,8)])],a=10,o=2*n*.88*Math.tan(Math.PI/a)+.05;for(const l of[-1,1])for(let c=0;c<a;c++){const h=c/a*Math.PI*2;r.push(pe(o,.17,.1,0,n*.88,l*e/2,c%2?i:Ge).rotateZ(h),...oa([[o/2,n*.9,l*(e/2+.06)]],.035).map(u=>u.rotateZ(h))),c%2===0&&r.push(pe(.1,n*.84,.09,0,n*.44,l*e/2,he).rotateZ(h))}for(let l=0;l<t;l++){const c=l/t*Math.PI*2;s?r.push(K(new dt(.2,.13,.36,10).rotateZ(1.25).translate(0,n*.94,0),Is,"pot").rotateZ(c),an(.04,e,0,n*.88,0,he,6).rotateZ(c)):r.push(pe(.07,n*.3,e-.06,0,n*.88,0,l%3?Ge:Ce).rotateZ(c))}return r}function vh(n,e,t,i){const s=[an(n,t,0,0,0,i,20),an(n*.78,t+.02,0,0,0,he,18),an(n*.32,t+.07,0,0,0,rt)];for(let r=0;r<4;r++)s.push(oe(n*.18,n*1.7,t+.035,0,0,0,i).rotateZ(r*Math.PI/4));for(let r=0;r<e;r++)s.push(pe(n*.24,n*.34,t*.9,0,n*1.08,0,Ge).rotateZ(r/e*Math.PI*2));return s}const Hc=10119740,Zo=7292966,ld=14204294,PE=13481612,LE=12871482,V1=12155214,Ls=-.35,om=1.45,Do=(n,e,t,i,s=14)=>K(new dt(n,n,e,s).rotateZ(Math.PI/2).translate(t,0,0),i),IE=()=>mt([oe(.5,.1,1.35,0,.45,.2,Hc),oe(.44,.08,1.27,0,.53,.2,13193021),...[-.4,0,.4].map(n=>oe(.46,.05,.05,0,.545,.2+n,ld)),oe(.4,.4,.1,0,.2,.75,Zo),oe(.4,.4,.1,0,.2,-.2,Zo),...[-.66,.66].flatMap(n=>[...Ke([n,.05,Ls],[n,1.4,Ls],.08,Zo),...rn(.085,n,.55,Ls,4),pe(.2,.1,.8,n,.05,Ls,Hc),oe(.15,.09,.15,n,1,Ls,ld),oe(.13,.16,.05,n,1.45,Ls-.09,Zo)]),oe(1.32,.1,.09,0,.3,Ls,Hc),K(new Ws([[.01,0],[.1,0],[.17,.14],[.15,.27],[.07,.34],[.1,.4],[.07,.4]].map(([n,e])=>new ne(n,e)),14).translate(.8,0,.5),LE)]),kE=()=>mt([Do(.035,2.15,0,Zo),...[-1,1].flatMap(n=>[Do(.36,.13,n*.9,PE,22),Do(.27,.1,n*1,Hc,18),Do(.12,.13,n*1.01,12158271),Do(.07,.07,n*.81,ld)])]),DE=()=>K(new Qt(.075,14,10).scale(1.15,.95,1),V1),NE=()=>K(new dt(.042,.055,1,10),V1),vc={up:1.46,down:1.12,z:-.02},Iu={x:.24,y:.78,z:-.06},lm=.36,cm=.37,UE=new L(0,1,0);class d0{root=new Vt;static shared=null;bar=new Vt;arms=new Vt;pieces;fists=[];shoulder=new L;elbow=new L;hand=new L;along=new L;held=0;last=0;constructor(e){const t=d0.shared??={bar:kE(),fist:DE(),arm:NE()},i=new et(t.bar,e);i.castShadow=!0,this.bar.add(i),this.pieces=[0,1,2,3].map(()=>new et(t.arm,e)),this.arms.add(...this.pieces);for(const s of[-1,1]){const r=new et(t.fist,e);r.position.set(s*lm,0,.01),this.bar.add(r),this.fists.push(r)}this.root.add(this.bar,this.arms),this.update(null,0)}update(e,t){const i=Math.max(0,Math.min(.1,t-this.last));this.last=t,this.held=e?Math.min(1,this.held+i/W1):Math.max(0,this.held-i/.3);const s=cd((this.held-.6)/.4);let r=vc.up+Math.sin(t*2.4)*.006,a=0;if(e&&e.rest>0&&e.last){const o=e.last==="miss",l=1-e.rest/(o?pn.missRest:pn.rest);r-=(1-Math.cos(l*Math.PI*2))/2*(vc.up-vc.down)*(o?.45:1),o&&(a=Math.sin(l*22)*(1-l)*.09)}this.bar.position.set(0,om+(r-om)*s,Ls+(vc.z-Ls)*s),this.bar.rotation.z=a*s,this.arms.visible=e!==null&&this.held>.6;for(const o of this.fists)o.visible=this.arms.visible;this.arms.visible&&this.poseArms()}poseArms(){const{shoulder:e,elbow:t,hand:i,along:s}=this;[-1,1].forEach((r,a)=>{e.set(r*Iu.x,Iu.y,Iu.z),i.set(r*lm,0,0).applyEuler(this.bar.rotation).add(this.bar.position),s.subVectors(i,e);const o=s.length(),l=Math.sqrt(Math.max(0,cm*cm-o*o/4));s.divideScalar(o),t.set(r,0,0).addScaledVector(s,-r*s.x).normalize().multiplyScalar(l).add(e).addScaledVector(s,o/2),this.between(this.pieces[a*2],e,t),this.between(this.pieces[a*2+1],t,i)})}between(e,t,i){const s=this.along.subVectors(i,t),r=s.length();e.position.addVectors(t,i).multiplyScalar(.5),e.scale.set(1,r,1),e.quaternion.setFromUnitVectors(UE,s.divideScalar(r))}}const cd=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},W1=.9,ka={y:1.3,z:.5,pitch:-.1},ku={y:.86,z:-.32,pitch:.88},hm=new L;function FE(n,e,t){const i=cd(t/.55),s=cd((t-.45)/.55),r=ka.z+(ku.z-ka.z)*s;hm.set(e.x+Math.sin(e.rot)*r,ka.y+(ku.y-ka.y)*s,e.z+Math.cos(e.rot)*r),n.position.lerp(hm,i);const a=e.rot+Math.PI;n.rotation.y+=Math.atan2(Math.sin(a-n.rotation.y),Math.cos(a-n.rotation.y))*i,n.rotation.x+=(ka.pitch+(ku.pitch-ka.pitch)*s-n.rotation.x)*i}const OE=n=>({x:n.x+Math.sin(n.rot)*1.04,y:0,z:n.z+Math.cos(n.rot)*1.04,yaw:n.rot+Math.PI}),zE=.78,ie=512,Ln=Math.PI*2,Vc=170,Du=1/((Vc/255+.055)/1.055)**2.4,Ft=n=>`rgba(104,66,28,${n*.42})`,An=n=>`rgba(255,244,212,${n*.5})`;function p0(n){let e=n*7919+13;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rn(n,e,t,i,s){for(const r of[-ie,0,ie])for(const a of[-ie,0,ie])e+r+i<0||e+r-i>ie||t+a+i<0||t+a-i>ie||(n.save(),n.translate(e+r,t+a),s(),n.restore())}function mi(n,e,t,i,s){for(let r=0;r<t;r++){const a=i*(.5+e()),o=e(),l=s*(.4+e()*.6),c=o<.36?"132,96,44":o<.72?"255,248,224":o<.9?"214,160,84":"150,146,128";Rn(n,e()*ie,e()*ie,a,()=>{const h=n.createRadialGradient(0,0,0,0,0,a);h.addColorStop(0,`rgba(${c},${l})`),h.addColorStop(.6,`rgba(${c},${l*.6})`),h.addColorStop(1,`rgba(${c},0)`),n.fillStyle=h,n.fillRect(-a,-a,2*a,2*a)})}}function vn(n,e,t,i){const s=[],r=[];e.forEach(([a,o],l)=>{const[c,h]=e[Math.max(0,l-1)],[u,f]=e[Math.min(e.length-1,l+1)],d=Math.hypot(u-c,f-h)||1,p=t*.5*Math.sin(Math.PI*(.08+.84*(l/(e.length-1)))),x=-(f-h)/d*p,g=(u-c)/d*p;s.push([a+x,o+g]),r.unshift([a-x,o-g])}),n.fillStyle=i,n.beginPath(),[...s,...r].forEach(([a,o],l)=>l?n.lineTo(a,o):n.moveTo(a,o)),n.closePath(),n.fill()}function Wc(n,e,t,i,s,r,a){const o=[[0,0]];let l=r;for(let u=0,f=0,d=0;u<6;u++)l+=(e()-.5)*1.3,f+=Math.cos(l)*s/6,d+=Math.sin(l)*s/6,o.push([f,d]);const c=o[3],h=l+1.1;Rn(n,t,i,s,()=>{n.save(),n.translate(1.8,2),vn(n,o,a,An(.55)),n.restore(),vn(n,o,a,Ft(.8)),vn(n,[c,[c[0]+Math.cos(h)*s*.13,c[1]+Math.sin(h)*s*.13],[c[0]+Math.cos(h+.4)*s*.26,c[1]+Math.sin(h+.4)*s*.26]],a*.7,Ft(.7))})}function Xc(n,e,t,i,s=.5){for(let r=0;r<t;r++){const a=1+e()*i,o=e()<.6,l=e()*ie,c=e()*ie,h=e()*Ln;Rn(n,l,c,a*2,()=>{n.rotate(h),n.fillStyle=o?Ft(s):An(.5),n.beginPath(),n.ellipse(0,0,a*1.4,a,0,0,Ln),n.fill()})}}const Da=(n,e,t,i=9)=>{const s=n()*Ln,r=1+n()*1.5;return Array.from({length:i},(a,o)=>[Math.sin(s+o/(i-1)*Ln*r*.5)*t,o/(i-1)*e])};function No(n,e,t){mi(n,e,12,260,.2),mi(n,e,14,110,.12);for(let i=0;i<7;i++){const s=40+e()*90,r=Array.from({length:22},(a,o)=>{const l=o/22*Ln,c=s*(.78+.16*Math.sin(l*3+i)+e()*.1);return[Math.cos(l)*c,Math.sin(l)*c]});n.save(),n.translate(e()*ie,e()*ie),n.filter="blur(20px)",n.beginPath(),r.forEach(([a,o],l)=>l?n.lineTo(a,o):n.moveTo(a,o)),n.closePath(),n.fillStyle=i%2?"rgba(150,108,46,.1)":"rgba(255,250,232,.13)",n.fill(),n.lineWidth=5,n.strokeStyle="rgba(140,98,40,.1)",n.stroke(),n.restore()}Xc(n,e,70,1.6,.3),e()<.6&&Wc(n,e,100+e()*300,100+e()*300,60+e()*70,e()*Ln,3);for(let i=0;i<4;i++){n.save(),n.translate(ie/2,ie/2),n.rotate(i*Math.PI/2),n.translate(-ie/2,-ie/2);const s=n.createLinearGradient(0,0,0,46);s.addColorStop(0,i===0?"rgba(255,246,214,.3)":"rgba(140,96,36,.2)"),s.addColorStop(1,"rgba(140,96,36,0)"),n.fillStyle=s,n.fillRect(0,0,ie,46),n.fillStyle="rgba(96,60,22,.5)",n.beginPath(),n.moveTo(0,0),n.lineTo(ie,0);for(let r=20;r>=0;r--)n.lineTo(r/20*ie,t*(.25+e()*.75));n.closePath(),n.fill(),n.restore()}}function BE(n){const e=(t,i)=>{n.strokeStyle=i,n.lineWidth=t,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(168,190),n.arc(140,190,28,0,Ln),n.moveTo(140,218),n.lineTo(138,300),n.lineTo(112,352),n.moveTo(138,300),n.lineTo(168,350),n.moveTo(138,240),n.lineTo(96,202),n.lineTo(92,140),n.moveTo(138,240),n.lineTo(184,200),n.lineTo(188,140),n.rect(76,96,128,42),n.moveTo(128,196),n.quadraticCurveTo(140,210,153,195),n.moveTo(300,310),n.quadraticCurveTo(350,280,402,306),n.quadraticCurveTo(410,350,396,360),n.lineTo(306,360),n.quadraticCurveTo(290,340,300,310);for(const s of[314,332,376,392])n.moveTo(s,360),n.lineTo(s-2,402);n.moveTo(398,312),n.lineTo(424,276),n.lineTo(456,288),n.lineTo(446,306),n.lineTo(408,322),n.moveTo(424,276),n.quadraticCurveTo(414,244,392,246),n.moveTo(434,278),n.quadraticCurveTo(430,244,410,234),n.moveTo(446,306),n.lineTo(440,330);for(let s=0;s<4;s++)n.moveTo(300+s*20,120),n.lineTo(296+s*20,182);n.moveTo(286,170),n.lineTo(372,130),n.moveTo(392,120),n.lineTo(388,182),n.moveTo(412,122),n.lineTo(410,180),n.stroke()};n.save(),n.translate(2.5,3),e(8,An(.6)),n.restore(),e(8,Ft(.85)),n.fillStyle=Ft(.9);for(const[t,i]of[[131,184],[149,184],[436,288]])n.beginPath(),n.arc(t,i,4.5,0,Ln),n.fill()}const GE={plain(n,e){mi(n,e,20,150,.14)},wood(n,e){mi(n,e,18,150,.2);for(let t=0;t<26;t++){const i=260+e()*300,s=14+e()*34,r=Da(e,i,5),a=e()<.5?Ft(.2):An(.26);Rn(n,e()*ie,e()*ie,i,()=>vn(n,r,s,a))}for(let t=0;t<20;t++){const i=120+e()*300,s=1.5+e()*2.5,r=Da(e,i,5);Rn(n,e()*ie,e()*ie,i,()=>vn(n,r,s,Ft(.6)))}},stone(n,e){mi(n,e,26,150,.26);for(let t=0;t<16;t++){const i=160+e()*260,s=10+e()*26,r=Da(e,i,9),a=e()<.5;Rn(n,e()*ie,e()*ie,i,()=>{n.rotate(-Math.PI/2),vn(n,r,s,a?An(.3):Ft(.2))})}Xc(n,e,60,2,.4);for(let t=0;t<3;t++)Wc(n,e,e()*ie,e()*ie,90+e()*90,e()*Ln,4)},clay(n,e){mi(n,e,30,90,.26);for(let t=0;t<26;t++){const i=e()*ie,s=e()*ie,r=40+e()*60,a=e()*Ln;Rn(n,i,s,r+20,()=>{for(let o=0;o<3;o++)n.strokeStyle=o%2?An(.26):Ft(.17),n.lineWidth=5,n.lineCap="round",n.beginPath(),n.arc(0,0,r-o*9,a,a+1),n.stroke()})}Xc(n,e,60,3,.4);for(let t=0;t<4;t++)Wc(n,e,e()*ie,e()*ie,70+e()*90,e()*Ln,5)},cloth(n,e){mi(n,e,20,100,.18);const t=ie/32;for(let i=0;i<32;i++)for(let s=0;s<32;s++)n.fillStyle=(s+i)%2?Ft(.1+e()*.08):An(.1+e()*.12),(s+i)%2?n.fillRect(s*t+1,i*t+t*.25,t-2,t*.6):n.fillRect(s*t+t*.25,i*t+1,t*.6,t-2);for(let i=0;i<9;i++){const s=160+e()*200,r=Da(e,s,16);Rn(n,e()*ie,e()*ie,s,()=>{vn(n,r,15,Ft(.13)),n.translate(11,0),vn(n,r,9,An(.18))})}n.save(),n.translate(330,160),n.rotate(.2),n.fillStyle="rgba(255,238,200,.3)",n.fillRect(-46,-40,92,80),n.strokeStyle=Ft(.7),n.lineWidth=4,n.setLineDash([13,9]),n.strokeRect(-46,-40,92,80),n.restore()},rope(n,e){for(let t=-2;t<6;t++)for(let i=0;i<2;i++){const s=t*ie/4;n.fillStyle=Ft(.75),n.beginPath(),n.moveTo(0,s),n.lineTo(ie,s+ie/2),n.lineTo(ie,s+ie/2+26),n.lineTo(0,s+26),n.fill(),n.fillStyle=An(.2),n.beginPath(),n.moveTo(0,s+36),n.lineTo(ie,s+ie/2+36),n.lineTo(ie,s+ie/2+66),n.lineTo(0,s+66),n.fill()}for(let t=0;t<60;t++){const i=e()*ie,s=e()*ie;Rn(n,i,s,120,()=>{n.rotate(-1.107),vn(n,Da(e,60+e()*50,2),5,Ft(.28))})}},metal(n,e){mi(n,e,20,100,.22);for(let t=0;t<70;t++){const i=14+e()*24;Rn(n,e()*ie,e()*ie,i+4,()=>{n.strokeStyle=An(.4),n.lineWidth=4,n.beginPath(),n.arc(0,0,i,.4,2.3),n.stroke(),n.strokeStyle=Ft(.26),n.beginPath(),n.arc(0,0,i,3.5,5.5),n.stroke()})}for(let t=0;t<9;t++){const i=[[0,0],[30,-22],[60+e()*50,-50]];Rn(n,e()*ie,e()*ie,130,()=>{vn(n,i,5,An(.7)),n.translate(2,3),vn(n,i,3,Ft(.4))})}for(let t=0;t<5;t++){const i=16+e()*20;Rn(n,e()*ie,e()*ie,i,()=>{n.fillStyle="rgba(70,150,120,.32)",n.beginPath(),n.ellipse(0,0,i,i*.6,e(),0,Ln),n.fill()})}},leaf(n,e){mi(n,e,16,90,.2);for(let t=0;t<16;t++){const i=t*ie/16;for(const s of[-1,1])vn(n,[[ie/2,i],[ie/2+s*110,i-34],[ie/2+s*250,i-84]],9,Ft(.42)),vn(n,[[ie/2,i+9],[ie/2+s*110,i-24],[ie/2+s*250,i-74]],8,An(.32))}n.fillStyle=Ft(.55),n.fillRect(ie/2-7,0,14,ie),n.fillStyle=An(.7),n.fillRect(ie/2-3,0,6,ie)},glaze(n,e){mi(n,e,26,100,.24);for(let t=0;t<22;t++){const i=[[0,0]];let s=e()*Ln;for(let r=0;r<4;r++){s+=(e()-.5)*1.8;const a=i[i.length-1];i.push([a[0]+Math.cos(s)*34,a[1]+Math.sin(s)*34])}Rn(n,e()*ie,e()*ie,140,()=>vn(n,i,3.4,Ft(.36)))}for(let t=0;t<12;t++){const i=12+e()*26;Rn(n,e()*ie,e()*ie,i*2,()=>{n.rotate(-.6),n.fillStyle=An(.6),n.beginPath(),n.ellipse(0,0,i,i*.26,0,0,Ln),n.fill()})}},straw(n,e){n.fillStyle=Ft(.3),n.fillRect(0,0,ie,ie);for(let t=0;t<260;t++){const i=70+e()*120,s=(e()-.5)*.5,r=[[0,0],[2,i/2],[0,i]],a=e();Rn(n,e()*ie,e()*ie,i,()=>{n.rotate(s),vn(n,r,14,Ft(.55)),vn(n,r,9,a<.5?"rgba(196,182,150,1)":a<.8?"rgba(226,212,170,1)":"rgba(158,140,110,1)")})}},fire(n){const e=n.createLinearGradient(0,0,0,ie);e.addColorStop(0,"#a04a30"),e.addColorStop(.5,"#c08a60"),e.addColorStop(1,"#f4f0a8"),n.fillStyle=e,n.fillRect(0,0,ie,ie);const t=(i,s,r,a)=>{n.fillStyle=a,n.beginPath(),n.moveTo(i-s,ie),n.bezierCurveTo(i-s*1.2,ie-r*.5,i+s*.4,ie-r*.5,i-s*.1,ie-r),n.bezierCurveTo(i+s*1.3,ie-r*.6,i+s*.9,ie-r*.3,i+s,ie),n.fill()};for(let i=0;i<=4;i++)t(i*128,72,430-i%2*90,"#d8903c");for(let i=0;i<=4;i++)t(i*128,48,280-i%2*60,"#fff08a")},fur(n,e){mi(n,e,20,90,.2);for(let t=0;t<110;t++){const i=11+e()*15,s=e()*Ln;Rn(n,e()*ie,e()*ie,i+4,()=>{n.rotate(s),n.lineCap="round",n.lineWidth=5,n.strokeStyle=An(.5),n.beginPath(),n.arc(2,3,i,0,4),n.stroke(),n.lineWidth=3.6,n.strokeStyle=Ft(.42),n.beginPath(),n.arc(0,0,i,0,4),n.arc(0,0,i*.45,4,7),n.stroke()})}},sand(n,e){mi(n,e,22,170,.12);for(let t=0;t<20;t++){const i=160+e()*240,s=Da(e,i,10),r=Math.PI/2+(e()-.5)*.24,a=5+e()*9;Rn(n,e()*ie,e()*ie,i,()=>{n.rotate(r),vn(n,s,a,Ft(.14)),n.translate(-a,0),vn(n,s,a,An(.22))})}Xc(n,e,60,1,.2)},mud(n,e){mi(n,e,30,90,.34);for(let t=0;t<24;t++){const i=18+e()*40,s=e()*Ln;Rn(n,e()*ie,e()*ie,i+6,()=>{n.rotate(s),n.lineCap="round",n.lineWidth=7,n.strokeStyle=Ft(.3),n.beginPath(),n.ellipse(0,0,i,i*.6,0,0,3.6),n.stroke(),n.lineWidth=4,n.strokeStyle=An(.42),n.beginPath(),n.ellipse(3,5,i*.86,i*.5,0,3.4,5.2),n.stroke()})}for(let t=0;t<14;t++){const i=4+e()*7;Rn(n,e()*ie,e()*ie,i+4,()=>{n.strokeStyle=Ft(.55),n.lineWidth=2.6,n.beginPath(),n.arc(0,0,i,0,Ln),n.stroke(),n.fillStyle=An(.8),n.beginPath(),n.arc(-i*.3,-i*.4,i*.3,0,Ln),n.fill()})}},pot(n,e){mi(n,e,22,90,.24);for(let i=0;i<40;i++)n.fillStyle=e()<.5?Ft(.1):An(.12),n.fillRect(0,e()*ie,ie,2+e()*5);const t=(i,s,r)=>{n.fillStyle=r,n.fillRect(0,i,ie,s)};t(150,8,Ft(.75)),t(262,8,Ft(.75)),t(164,92,"rgba(255,232,188,.62)"),t(330,14,"rgba(60,96,124,.75)"),n.lineWidth=13,n.lineJoin="round",n.strokeStyle="rgba(66,34,22,.85)",n.beginPath();for(let i=0;i<=16;i++)n.lineTo(i*ie/16,i%2?180:240);n.stroke();for(let i=0;i<3;i++)Wc(n,e,e()*ie,e()*ie,90,e()*Ln,5)},brick(n,e){No(n,e,7)},block(n,e){No(n,e,5)},block2(n,e){No(n,e,5)},block3(n,e){No(n,e,5)},doodle(n,e){No(n,e,5),BE(n)}};let Ci=null;function HE(){if(Ci)return Ci;const n=document.createElement("canvas");n.width=n.height=ie;const e=n.getContext("2d",{willReadFrequently:!0}),t=ie*ie*4,i=new Uint8Array(t*os.length);return os.forEach((s,r)=>{e.setTransform(1,0,0,1,0,0),e.fillStyle=`rgb(${Vc},${Vc},${Vc})`,e.fillRect(0,0,ie,ie),GE[s](e,p0(r+1));const a=e.getImageData(0,0,ie,ie).data,o=ie*4;for(let l=0;l<ie;l++)i.set(a.subarray((ie-1-l)*o,(ie-l)*o),r*t+l*o)}),Ci=new Fd(i,ie,ie,os.length),Ci.colorSpace=On,Ci.wrapS=Ci.wrapT=qa,Ci.minFilter=yr,Ci.magFilter=Xn,Ci.generateMipmaps=!0,Ci.anisotropy=8,Ci.needsUpdate=!0,Ci}const VE={metal:1,glaze:.9,mud:.18,pot:.3,leaf:.2},WE={wood:[1.5,1.36,.74],stone:[1.02,1.02,.94],clay:[1.12,1.08,.8],rope:[1.05,1,.8],straw:[1.1,1.02,.7],mud:[1.3,1.25,1],pot:[1.12,1.1,.8],glaze:[1.1,1.2,.86],leaf:[1.12,1.02,.9]},X1={value:0},XE=n=>{X1.value=n},fr=n=>n.toFixed(4),$E=`
attribute float aLayer;
varying vec2 vTex;
flat varying float vLayer;
#ifdef COMIC_GROUND
  attribute float aWet;
  varying float vWet;
#endif
#include <common>`,ZE=`
#include <uv_vertex>
vTex = uv;
vLayer = aLayer;
#ifdef COMIC_GROUND
  vWet = aWet;
#endif
#if defined( COMIC_BLOCKS ) && defined( USE_INSTANCING )
  // Jeder Turmblock bekommt nach seinem Platz eins der Bilder, gespiegelt oder nicht. Selten sind es Kritzeleien.
  uvec3 cell = uvec3( ivec3( floor( instanceMatrix[ 3 ].xyz * 2. + 0.5 ) ) + 4096 );
  uint seed = ( cell.x * 73856093u ) ^ ( cell.y * 19349663u ) ^ ( cell.z * 83492791u );
  seed = ( seed ^ ( seed >> 15 ) ) * 2246822519u;
  seed = ( seed ^ ( seed >> 13 ) ) * 3266489917u;
  float pick = float( ( seed ^ ( seed >> 16 ) ) & 65535u ) / 65536.;
  vLayer += pick > 0.988 ? 3. : floor( pick * 3. );
  if ( fract( pick * 57. ) > 0.5 && pick <= 0.988 ) vTex.x = 1. - vTex.x;
#endif`,qE=`
uniform sampler2DArray comicMap;
uniform float comicTime;
varying vec2 vTex;
flat varying float vLayer;
#ifdef COMIC_GROUND
  varying float vWet;
#endif
const float GLOSS[ ${os.length} ] = float[ ${os.length} ]( ${os.map(n=>fr(VE[n]??0)).join(", ")} );
const vec3 GRADE[ ${os.length} ] = vec3[ ${os.length} ]( ${os.map(n=>`vec3( ${(WE[n]??[1,1,1]).map(fr).join(", ")} )`).join(", ")} );
/** Flächen zur Sonne sind fast gleich hell, abgewandte fallen weich ab. */
float comicRamp( float d ) { return smoothstep( -0.05, 0.62, d ); }
#include <common>`,YE=`
#ifdef COMIC_GROUND
  // Zwei Maßstäbe übereinander, damit man die Kachel aus der Ferne nicht sieht
  vec4 texel = texture( comicMap, vec3( vTex, ${fr(sl("sand"))} ) );
  vec3 wide = texture( comicMap, vec3( vTex.yx * 0.083 + 0.37, ${fr(sl("sand"))} ) ).rgb;
  // In der Ferne zählen nur noch die großen Flecken
  texel.rgb = mix( texel.rgb, vec3( ${fr(1/Du)} ), smoothstep( 15., 80., length( vViewPosition ) ) );
  texel = mix( texel, texture( comicMap, vec3( vTex * 1.3, ${fr(sl("mud"))} ) ), vWet );
  texel.rgb *= mix( vec3( 1. ), wide * ${fr(Du)}, 0.45 );
#else
  vec4 texel = texture( comicMap, vec3( vTex, vLayer ) );
#endif
diffuseColor.rgb *= texel.rgb * ${fr(Du)} * GRADE[ int( vLayer + 0.5 ) ];`,KE=`
{
  float full = max( 0.02, dot( diffuseColor.rgb, vec3( 0.33 ) ) );
  float lit = clamp( dot( reflectedLight.directDiffuse, vec3( 0.33 ) ) / full, 0., 1. );
  // Schatten bleiben warm, nur etwas grauer
  float dark = 1. - smoothstep( 0.03, 0.45, lit );
  outgoingLight *= mix( vec3( 1. ), vec3( 1., 0.95, 1.06 ), dark );
  int kind = int( vLayer + 0.5 );
  float gloss = GLOSS[ kind ];
  vec3 eye = normalize( vViewPosition );
  #if NUM_DIR_LIGHTS > 0
    if ( gloss > 0. ) {
      float shine = dot( normal, normalize( directionalLights[ 0 ].direction + eye ) );
      outgoingLight += gloss * lit * vec3( 1., 0.95, 0.8 ) * ( 0.34 * smoothstep( 0.95, 0.995, shine ) + 0.12 * smoothstep( 0.75, 0.97, shine ) );
    }
  #endif
  outgoingLight += diffuseColor.rgb * 0.12 * smoothstep( 0.5, 1., 1. - abs( dot( normal, eye ) ) ) * ( 1. - dark * 0.6 );
  if ( kind == ${sl("fire")} ) outgoingLight = diffuseColor.rgb * ( 1.5 + 0.22 * sin( comicTime * 11. + vTex.x * 9. ) + 0.12 * sin( comicTime * 23. ) );
}
#include <opaque_fragment>`;function hn({use:n,...e}={}){const t=new Dh({vertexColors:!0,...e});return t.defines=n==="blocks"?{COMIC_BLOCKS:""}:n==="ground"?{COMIC_GROUND:""}:{},t.onBeforeCompile=i=>{i.uniforms.comicMap={value:HE()},i.uniforms.comicTime=X1,i.vertexShader=i.vertexShader.replace("#include <common>",$E).replace("#include <uv_vertex>",ZE),i.fragmentShader=i.fragmentShader.replace("#include <common>",qE).replace("#include <lights_lambert_pars_fragment>",lt.lights_lambert_pars_fragment.replace("saturate( dot( geometryNormal, directLight.direction ) )","comicRamp( dot( geometryNormal, directLight.direction ) )")).replace("#include <map_fragment>",YE).replace("#include <opaque_fragment>",KE)},t}const um={minX:-34,maxX:34,minZ:-11,maxZ:28.6},fm=9,JE=.13,QE=3,jE=.5,e3=1.5,Nu=8,Pi=(n,e,t)=>Math.max(e,Math.min(t,n)),di=(n,e)=>1-Math.exp(-n*e),dm=n=>n-Math.PI*2*Math.round(n/(Math.PI*2));class t3{constructor(e,t,i=Math.random){this.rnd=i;for(let s=0;s<e;s++){this.flocks.push({mode:"ground",x:(s-(e-1)/2)*17,z:9+s%2*7,timer:this.range(20,60),cx:0,angle:0,radius:20,turn:1,height:10});for(let r=0;r<t;r++){const a={flock:s,state:"idle",x:0,y:0,z:0,heading:this.range(-3,3),speed:0,vy:0,timer:this.range(0,2),alarm:null,goalX:0,goalZ:0,hurry:!1,offX:this.range(-2.6,2.6),offY:this.range(-1.2,1.2),offZ:this.range(-2.6,2.6),size:this.range(.92,1.1),steps:0,flap:this.range(0,6),amp:0,open:0,beat:0,gliding:!1,pitch:0,roll:0,peck:0,look:0,lookGoal:0},o=this.spotNear(a);a.x=o.x,a.z=o.z,this.birds.push(a)}}}birds=[];flocks=[];threats=[];obstacles=[];onTakeoff=()=>{};update(e,t,i){this.threats=t,this.obstacles=i,this.flocks.forEach((s,r)=>this.updateFlock(s,r,e));for(const s of this.birds)s.alarm!==null&&(s.alarm-=e)<=0&&this.takeOff(s),s.state==="takeoff"||s.state==="fly"||s.state==="land"?this.updateAir(s,e):this.updateGround(s,e)}range(e,t){return e+(t-e)*this.rnd()}clear(e,t,i){const s=um;return e<s.minX||e>s.maxX||t<s.minZ||t>s.maxZ?!1:!this.obstacles.some(r=>Math.hypot(r.x-e,r.z-t)<r.r+i)}spotNear(e){const t=this.flocks[e.flock];for(let i=0;i<16;i++){const s=this.range(0,Math.PI*2),r=QE*Math.sqrt(this.rnd()),a=t.x+Math.cos(s)*r,o=t.z+Math.sin(s)*r;if(!this.clear(a,o,.35))continue;if(!this.birds.some(c=>c!==e&&c.flock===e.flock&&Math.hypot((c.state==="land"?c.goalX:c.x)-a,(c.state==="land"?c.goalZ:c.z)-o)<.6)||i>11)return{x:a,z:o}}return{x:t.x,z:t.z}}findHome(e){const t=um,i=this.threats.filter(a=>a.player);let s=null,r=1/0;for(let a=0,o=0;a<40&&o<5;a++){const l=this.range(t.minX+4,t.maxX-4),c=this.range(t.minZ+3,t.maxZ-3);if(!this.clear(l,c,1.6)||this.threats.some(f=>Math.hypot(f.x-l,f.z-c)<(f.player?9.5:5))||this.flocks.some(f=>f!==e&&Math.hypot(f.x-l,f.z-c)<8))continue;o++;const h=Math.min(...i.map(f=>Math.hypot(f.x-l,f.z-c))),u=i.length?Math.abs(h-14):0;u<r&&(r=u,s={x:l,z:c})}return s}updateFlock(e,t,i){if(e.timer-=i,e.mode==="ground"){e.timer<=0&&this.scatter(e,t,1.2);return}e.angle+=e.turn*(Nu/e.radius)*i;const s=this.birds.filter(r=>r.flock===t);if(e.mode==="air"&&e.timer<=0){const r=s.every(a=>a.state==="fly")?this.findHome(e):null;if(!r){e.timer=1.5;return}e.x=r.x,e.z=r.z,e.mode="landing";for(const a of s){const o=this.spotNear(a);a.goalX=o.x,a.goalZ=o.z,a.state="land"}}else e.mode==="landing"&&(this.threats.some(r=>Math.hypot(r.x-e.x,r.z-e.z)<r.fly+1.5)?this.scatter(e,t,.3):s.every(r=>r.state!=="land")&&(e.mode="ground",e.timer=this.range(30,80)))}scatter(e,t,i){e.mode!=="air"&&(e.mode="air",e.timer=this.range(8,16),e.cx=Pi(e.x*.5+this.range(-8,8),-16,16),e.radius=this.range(14,19),e.height=this.range(9,16),e.turn=this.rnd()<.5?1:-1,e.angle=Math.atan2(e.z-fm,e.x-e.cx)+e.turn*.6);for(const s of this.birds)s.flock===t&&(s.state==="land"?s.state="fly":s.state!=="fly"&&s.state!=="takeoff"&&(s.alarm=Math.min(s.alarm??1/0,this.range(.05,i))))}takeOff(e){if(e.alarm=null,e.state==="takeoff"||e.state==="fly"||e.state==="land")return;const t=this.nearestThreat(e),i=t&&t.d<8?Math.atan2(e.x-t.x,e.z-t.z)+this.range(-.5,.5):e.heading;e.goalX=e.x+Math.sin(i)*5,e.goalZ=e.z+Math.cos(i)*5,e.state="takeoff",e.timer=0,e.flap=Math.PI/2,this.onTakeoff(e)}nearestThreat(e){let t=null;for(const i of this.threats){const s=Math.hypot(i.x-e.x,i.z-e.z);(!t||s-i.fly<t.d-t.fly)&&(t={...i,d:s})}return t}updateGround(e,t){const i=this.flocks[e.flock],s=this.nearestThreat(e);if(s&&s.d<s.fly||!this.clear(e.x,e.z,0))e.alarm===null&&(this.scatter(i,e.flock,.55),e.alarm=.03);else if(s&&s.d<s.fly*1.8&&!e.hurry){const o=Math.atan2(e.x-s.x,e.z-s.z)+this.range(-.6,.6);this.walkTo(e,e.x+Math.sin(o)*1.8,e.z+Math.cos(o)*1.8,!0)}e.timer-=t;let r=0;if(e.state==="walk"){const o=e.goalX-e.x,l=e.goalZ-e.z,c=Math.hypot(o,l),h=dm(Math.atan2(o,l)-e.heading);e.heading+=Pi(h,-1,1)*Math.min(1,(e.hurry?9:5)*t),r=(e.hurry?e3:jE)*Pi(1.3-Math.abs(h),.15,1),(c<.12||e.timer<=0)&&this.rest(e)}else e.timer<=0&&this.decide(e);if(e.speed+=(r-e.speed)*di(10,t),e.speed>.01){const o=e.x+Math.sin(e.heading)*e.speed*t,l=e.z+Math.cos(e.heading)*e.speed*t,c=this.birds.some(h=>h!==e&&h.y<.3&&Math.hypot(h.x-o,h.z-l)<.38&&Math.hypot(h.x-o,h.z-l)<Math.hypot(h.x-e.x,h.z-e.z));this.clear(o,l,.12)&&!c?(e.x=o,e.z=l,e.steps+=e.speed*t/JE):(e.speed=0,e.state==="walk"&&this.rest(e))}const a=e.state==="peck"?Pi(Math.sin(e.timer*9)*1.6+.5,.25,1):0;e.peck+=(a-e.peck)*di(18,t),e.look+=(e.lookGoal-e.look)*di(22,t),e.pitch+=(0-e.pitch)*di(12,t),e.roll+=(0-e.roll)*di(12,t),e.open+=(0-e.open)*di(9,t),e.amp+=(0-e.amp)*di(12,t),e.flap+=t*30*e.amp}walkTo(e,t,i,s){e.state="walk",e.goalX=t,e.goalZ=i,e.hurry=s,e.timer=s?1.6:6,e.lookGoal=0}rest(e){e.state="idle",e.hurry=!1,e.timer=this.range(.3,1.2)}decide(e){e.hurry=!1,e.lookGoal=0;const t=this.rnd();if(t<.4){e.state="peck",e.timer=this.range(.8,2.6);return}if(t<.75){const i=this.spotNear(e);this.walkTo(e,i.x,i.z,!1);return}e.state="idle",e.timer=this.range(.4,1.5),e.lookGoal=this.range(-1.2,1.2)}updateAir(e,t){const i=this.flocks[e.flock];e.timer+=t,e.peck+=(0-e.peck)*di(18,t),e.look+=(0-e.look)*di(10,t);let s=e.goalX,r=e.goalZ,a,o,l=2.2,c=!0,h;if(e.state==="takeoff")a=5.5,o=3.6,l=5,h=-.65,e.timer>.9&&(e.state="fly");else if(e.state==="fly"){const p=Math.cos(i.angle),x=Math.sin(i.angle);s=i.cx+p*i.radius+e.offX,r=fm+x*i.radius+e.offZ,a=Pi(Math.hypot(s-e.x,r-e.z)*1.2,5.5,11),o=Pi((i.height+e.offY-e.y)*.9,-2.5,3),(e.beat-=t)<=0&&(e.gliding=!e.gliding,e.beat=e.gliding?this.range(.5,1.6):this.range(.6,1.8)),c=!e.gliding||o>1,h=-o*.1}else{const p=Math.hypot(s-e.x,r-e.z);a=Pi(p*.95,.5,Nu),o=Pi((Math.max(0,p-.35)*.42-e.y)*2.2,-3.2,1.5),l=p<6?5:2.6;const x=Pi(1-p/4.5,0,1);if(c=x>.05||o>0,h=.12-x*.95,p<.4&&e.y<.08){this.touchDown(e);return}}const u=dm(Math.atan2(s-e.x,r-e.z)-e.heading),f=Pi(u*3,-l,l);e.heading+=f*t,e.speed+=Pi(a-e.speed,-9*t,7*t),e.vy+=(o-e.vy)*di(e.state==="takeoff"?9:4,t),e.x+=Math.sin(e.heading)*e.speed*t,e.z+=Math.cos(e.heading)*e.speed*t,e.y=Math.max(0,e.y+e.vy*t),e.pitch+=(h-e.pitch)*di(6,t),e.roll+=(-f*Pi(e.speed/Nu,0,1)*.42-e.roll)*di(5,t),e.open+=(1-e.open)*di(16,t);const d=e.state!=="fly";e.amp+=((c?d?1:.72:0)-e.amp)*di(9,t),e.flap+=t*Math.PI*2*(d?7.5:5)*(.25+.75*e.amp)}touchDown(e){e.y=0,e.vy=0,e.speed=Math.min(e.speed,.5),e.state="idle",e.timer=this.range(.5,1.5),e.hurry=!1}}const n3=12045284,i3=13491176,Uu="#e9ecea",Uo=4096,pm=1024;function s3(){const n=document.createElement("canvas"),e=p0(41);n.width=Uo,n.height=pm;const t=n.getContext("2d"),i=(r,a,o,l)=>{for(const c of[-Uo,0,Uo])t.save(),t.translate(r+c,pm*(1-a/90)),t.scale(1/Math.cos(a*Math.PI/180),1),t.rotate(o),l(),t.restore()};t.fillStyle=Uu;for(let r=0;r<34;r++){const a=190+e()*560,o=(e()-.3)*46,l=3.5+e()**2*11,c=26,h=Array.from({length:c},(f,d)=>{const p=d/(c-1);return[p*a,Math.sin(p*Math.PI*.8)*o+(e()-.5)*1.6]}),u=e()<.4?h.slice(12).map(([f,d])=>[f+30,d+11]):null;i(r/34*Uo+e()*90,5+e()*50,.03+e()*.13,()=>{vn(t,h,l,Uu),u&&vn(t,u,l*.5,Uu)})}for(let r=0;r<13;r++){const a=45+e()*70,o=a*(.3+e()*.3),l=Array.from({length:150},()=>{const h=e()*6.283,u=Math.sqrt(e());return[Math.cos(h)*u*a,Math.sin(h)*u*o,(1.05-u)*o*.6+2+e()**2*9]}),c=Array.from({length:7},()=>{const h=e()*6.283;return[Math.cos(h)*a*1.25,Math.sin(h)*o*1.5,1.5+e()*4]});i((r+e()*.7)/13*Uo,9+e()*42,0,()=>{for(const[h,u,f]of[...l,...c])t.beginPath(),t.ellipse(h,u,f*1.2,f,0,0,6.3),t.fill()})}const s=new ho(n);return s.wrapS=qa,s.generateMipmaps=!1,s.minFilter=Xn,s.colorSpace=On,s}function r3(){return new et(new Qt(850,32,20),new Ks({side:ui,depthWrite:!1,uniforms:{top:{value:new Le(n3)},low:{value:new Le(i3)},clouds:{value:s3()}},vertexShader:"varying vec3 dir; void main(){ dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`
      uniform vec3 top, low; uniform sampler2D clouds; varying vec3 dir;
      void main() {
        vec3 d = normalize( dir );
        vec4 cloud = texture2D( clouds, vec2( atan( d.z, d.x ) / 6.2831853 + 0.5, asin( clamp( d.y, 0., 1. ) ) / 1.5707963 ) );
        gl_FragColor = vec4( mix( mix( low, top, smoothstep( 0., 0.7, d.y ) ), cloud.rgb, cloud.a * 0.92 ), 1. );
        #include <colorspace_fragment>
      }`}))}const a3=14539979,$c=(n,e)=>Math.sin(n*.045+1.3)*Math.cos(e*.038)+.5*Math.sin(n*.11-e*.07)+.25*Math.sin(e*.21+n*.05),xr=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},_r=66;function hd(n,e){const t=Math.max(Math.abs(n)-95,-e-180,e-_r-6),i=xr(0,60,t)*(5+6*$c(n,e))+xr(0,10,t)*.5,s=xr(tn.waterZ,tn.waterZ+2.5,e)*(1-xr(_r-3,_r,e));return Math.max(0,i)*(1-s)-s*1.6}function o3(){const e=new Ti(2,2,150,150).rotateX(-Math.PI/2),t=e.attributes.position,i=new Float32Array(t.count*3),s=new Float32Array(t.count),r=e.attributes.uv,a=new Le(11773304),o=new Le(12695448),l=new Le(9396792),c=new Le(11117909),h=new Le,u=d=>62*d+260*d**5;for(let d=0;d<t.count;d++){const p=u(t.getX(d)),x=u(t.getZ(d));t.setXYZ(d,p,hd(p,x),x);const g=$c(p*3,x*3)*.3+.5;h.copy(a).lerp(o,Math.min(1,Math.max(0,g))),h.lerp(c,.55*xr(26,29,x+$c(p*4,x)*1.5)*(1-xr(29,30,x))),s[d]=xr(tn.bankZ-.8,tn.bankZ+.3,x+$c(p*5,x*5)*.3)*(1-xr(_r,_r+4,x)),h.lerp(l,s[d]),h.toArray(i,d*3),r.setXY(d,p/5,x/5)}e.setAttribute("color",new Zn(i,3)),e.setAttribute("aWet",new Zn(s,1)),e.setAttribute("aLayer",new Zn(new Float32Array(t.count),1)),e.computeVertexNormals();const f=new et(e,hn({use:"ground"}));return f.receiveShadow=!0,f}function l3(){const e=document.createElement("canvas"),t=p0(17);e.width=e.height=512;const i=e.getContext("2d");i.fillStyle="#6fb3b4",i.fillRect(0,0,512,512);const s=(a,o,l)=>{for(const c of[-512,0,512])for(const h of[-512,0,512])i.save(),i.translate(a+c,o+h),l(),i.restore()};for(let a=0;a<60;a++){const o=50+t()*100,l=8+t()*18,c=t()*512,h=t()*512;i.fillStyle=a%2?"rgba(62,142,156,.2)":"rgba(160,214,200,.2)",s(c,h,()=>{i.beginPath(),i.ellipse(0,0,o,l,0,0,7),i.fill()})}for(let a=0;a<34;a++){const o=40+t()*90,l=2+t()*4,c=t()*512,h=t()*512,u=2.5+t()*3,f=Array.from({length:12},(d,p)=>[p/11*o,Math.sin(p*.6)*l]);s(c,h,()=>vn(i,f,u,"rgba(233,240,228,.75)"))}const r=new ho(e);return r.wrapS=r.wrapT=qa,r.repeat.set(58,4),r.colorSpace=On,r.anisotropy=8,r}function c3(){const n=[];let e=0;for(let i=0;i<6;i++)n.push(K(new dt(.16-i*.012,.21-i*.012,.95,7).translate(e,.45+i*.9,0),i%2?9069112:10252356)),n.push(K(new dt(.25-i*.012,.18-i*.012,.16,7).translate(e,.86+i*.9,0),7292966)),e+=.05*i;for(let i=0;i<5;i++)n.push(K(new Qt(.13,8,6).scale(1,1.25,1).translate(e+Math.cos(i*1.3)*.22,5.15-i%2*.16,Math.sin(i*1.3)*.22),10768426));for(let i=0;i<9;i++){const s=new Ti(2.7,.7,7,2),r=s.attributes.position,a=s.attributes.uv;for(let o=0;o<r.count;o++){const l=(r.getX(o)+1.35)/2.7,c=r.getY(o);r.setXYZ(o,l*2.6,.5*l-1.7*l*l-Math.abs(c)*.45,c*(1-l*l)*1.2),a.setXY(o,c/.7+.5,l*1.6)}s.rotateY(i/9*Math.PI*2+.2).translate(e,5.45,0),n.push(K(s,i%2?7313973:8826943))}const t=mt(n);return t.computeVertexNormals(),t}const ud=[[-17,27.5],[-20,24],[18,28],[23,26],[30,28.5],[-31,27],[-40,28],[41,27],[-12,69],[6,71],[19,68],[-34,70],[38,72],[-55,26],[56,27],[-52,-14],[54,-10]];class h3{scene=new xg;sun=new Og(16771517,2.35);sky=r3();water;constructor(){const{scene:e}=this;e.fog=new Od(a3,90,680),e.add(new Ug(16183524,14926988,2.1));const{sun:t}=this;t.position.set(-230,330,110),t.target.position.set(0,0,-70),e.add(t.target),t.castShadow=!0,t.shadow.mapSize.set(4096,4096);const i=t.shadow.camera;i.left=-165,i.right=165,i.top=165,i.bottom=-130,i.near=5,i.far=750,t.shadow.bias=-6e-4,t.shadow.normalBias=.12,e.add(t),e.add(this.sky,o3()),this.water=l3();const s=new et(new Ti(700,_r-tn.waterZ+4).rotateX(-Math.PI/2),new J_({map:this.water,transparent:!0,opacity:.9,shininess:30,specular:6708292}));s.position.set(0,-.28,(_r+tn.waterZ)/2),s.receiveShadow=!0,e.add(s),this.addPlants(),this.addMesas(),this.addClayMounds(),this.addClutter()}addPlants(){const e=new $t(c3(),hn({side:Vn}),ud.length),t=new qt;ud.forEach(([i,s],r)=>{t.position.set(i,hd(i,s)-.1,s),t.rotation.y=r*2.1,t.scale.setScalar(.85+r*7%5*.1),t.updateMatrix(),e.setMatrixAt(r,t.matrix)}),e.castShadow=!0,e.frustumCulled=!1,this.scene.add(e)}addClayMounds(){const e=[];for(let i=0;i<46;i++){const s=-44+i*1.95+Math.sin(i*7.3)*.7,r=.45+Math.abs(Math.sin(i*3.1))*.55;e.push(K(new Qt(r,16,10).scale(1.2,.36,.9).rotateY(i).translate(s,0,31+Math.sin(i*5.7)*.7),i%3?8210988:9591098))}const t=new et(mt(e),hn());t.castShadow=t.receiveShadow=!0,this.scene.add(t)}addMesas(){const e=[],t=[11770482,12757632,10849382,13284748];for(const[i,s,r,a]of[[-150,-120,26,30],[-105,-165,16,20],[140,-140,32,24],[175,-60,18,34],[-190,20,22,22],[90,190,30,20],[-80,200,24,26]]){const l=a*1.3/6;for(let c=0;c<6;c++){const h=r*(1-.09*c)*(.93+Gt(i,c)*.14),u=new dt(h*.93,h,l*1.02,11),f=u.attributes.uv;for(let d=0;d<f.count;d++)f.setXY(d,f.getX(d)*9,f.getY(d)*.7);u.userData.mapped=!0,e.push(K(u.rotateY(Gt(s,c)).translate(i+Gt(c,i)*2,(c+.5)*l,s),t[c%4],"stone"))}}this.scene.add(new et(mt(e),hn({flatShading:!0})))}addClutter(){const e=new qt,t=(h,u,f,d)=>{const p=new $t(h,u,f);for(let x=0;x<f;x++){const[g,m,_]=d(x);e.position.set(g,hd(g,m)-.02,m),e.rotation.y=Gt(x,11)*6.3,e.scale.setScalar(_),e.updateMatrix(),p.setMatrixAt(x,e.matrix)}p.frustumCulled=!1,p.receiveShadow=!0,this.scene.add(p)},i=hn(),s=hn({side:Vn}),r=(h,u,f,d,p)=>{const x=new Ti(u,h,1,3).translate(0,h/2,0),g=x.attributes.position;for(let m=0;m<g.count;m++){const _=g.getY(m)/h;g.setX(m,g.getX(m)*(1-_*.9)),g.setZ(m,f*_*_)}return x.computeVertexNormals(),K(x.rotateY(d),p,"leaf")},a=mt([[0,0,.13],[.2,.08,.08],[-.12,.17,.06]].map(([h,u,f])=>K(new Ys(f,1).scale(1.25,.6,1).translate(h,f*.4,u),11047798))),o=mt(Array.from({length:7},(h,u)=>r(.26+u%3*.09,.07,.13+u%2*.08,u*.9,u%2?10134615:8826943))),l=mt([...Array.from({length:8},(h,u)=>r(1.3+u%3*.35,.09,.3+u%2*.25,u*.8,u%2?7313973:8826943)),...[0,1,2].flatMap(h=>[K(new dt(.014,.02,1.7,5).translate(Math.cos(h*2)*.12,.85,Math.sin(h*2)*.12),7313973),K(new ta(.05,.2,3,7).translate(Math.cos(h*2)*.12,1.72,Math.sin(h*2)*.12),7292966)])]),c=h=>[(Gt(h,1)-.5)*170,-40+Gt(h,2)*68];t(a,i,260,h=>[...c(h),.5+Gt(h,3)]),t(o,s,240,h=>[...c(h+500),.6+Gt(h,4)*.7]),t(l,s,90,h=>{const u=h%3===0;return[u?(Gt(h,5)-.5)*150:(h%2?1:-1)*(46+Gt(h,5)*40),u?_r-1-Gt(h,6)*1.5:tn.waterZ+Gt(h,6)*1.2,.7+Gt(h,7)*.5]})}update(e){XE(e),this.sky.rotation.y=e*.0012,this.water.offset.set(e*.012,Math.sin(e*.3)*.01)}}const fd=16248024,Wh=15325370,m0=11047802,u3=3895997,Zc=15238700,mm=2827296,f3=3,d3=6,p3=1.35,gm=.2,Fu=new L(.06,.045,.06),dd=.24,Ou=new L(0,.05,.12),Na=new L(.04,.15,0);function Sl(n,e,t=0){const i=new Tl(n.map(([s,r])=>new ne(s,r)));return K(new Ih(i,{depth:.012,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,t,0),e)}const _h=(n,e,t,i,s,r,a,o,l=1)=>K(new Ys(n,l).scale(e,t,i).translate(s,r,a),o);function m3(){return mt([_h(.1,.92,.92,1.75,0,0,0,fd),_h(.07,.95,.9,.8,0,-.005,.115,u3),Sl([[-.03,-.12],[.03,-.12],[.065,-.31],[0,-.325],[-.065,-.31]],Wh,.025),Sl([[-.064,-.3],[.064,-.3],[.068,-.325],[0,-.34],[-.068,-.325]],m0,.024)])}function g3(){return mt([K(new dt(.036,.058,.12,7).rotateX(.35).translate(0,.035,.012),fd),_h(.052,1,1,1.1,0,.105,.04,fd),K(new ha(.02,.065,5).rotateX(Math.PI/2+.15).translate(0,.097,.12),Zc),oe(.012,.018,.018,.048,.118,.06,mm),oe(.012,.018,.018,-.048,.118,.06,mm)])}function x3(){const n=e=>[_h(.1,.22,.6,1.5,e*.088,.022,-.02,Wh),K(new ha(.036,.17,5).scale(.45,1,1).rotateX(-Math.PI/2).translate(e*.07,.03,-.2),m0)];return mt([...n(1),...n(-1)])}const v3=()=>Sl([[0,.055],[dd,.075],[dd,-.1],[0,-.12]],Wh),_3=()=>mt([Sl([[0,.075],[.13,.045],[.13,-.085],[0,-.1]],Wh),Sl([[.13,.045],[.29,-.06],[.27,-.1],[.13,-.085]],m0)]),M3=()=>mt([oe(.013,.15,.013,0,-.075,0,Zc),oe(.012,.01,.06,0,-.145,.025,Zc),oe(.045,.01,.014,0,-.145,.012,Zc)]);function y3(n){const e=n-Math.floor(n),t=.68;if(e<t)return .044*(1-2*e/t);const i=(e-t)/(1-t);return .044*(2*i*i*(3-2*i)-1)}class S3{group=new Vt;flocks=new t3(f3,d3);body;head;folded;inner;outer;leg;obstacles=[];obstacleAge=1/0;lastSeen=new Map;constructor(){const e=this.flocks.birds.length,t=hn({flatShading:!0,side:Vn}),i=(s,r,a=!0)=>{const o=new $t(s,t,r);return o.instanceMatrix.setUsage(Mv),o.castShadow=a,o.frustumCulled=!1,this.group.add(o),o};this.body=i(m3(),e),this.head=i(g3(),e),this.folded=i(x3(),e,!1),this.inner=i(v3(),e*2),this.outer=i(_3(),e*2),this.leg=i(M3(),e*2,!1)}update(e,t){if(!(t<=0)){(this.obstacleAge+=t)>.4&&(this.obstacleAge=0,this.obstacles=this.findObstacles(e)),this.flocks.update(t,this.findThreats(e,t),this.obstacles),this.flocks.birds.forEach((i,s)=>this.pose(i,s));for(const i of[this.body,this.head,this.folded,this.inner,this.outer,this.leg])i.instanceMatrix.needsUpdate=!0}}findObstacles(e){const t=ud.map(([i,s])=>({x:i,z:s,r:.4}));for(const i of e.machines)if(i.kind!=="golem"){if(i.kind!=="belt"){t.push({x:i.x,z:i.z,r:io(i.kind)});continue}for(let s=0;s<i.path.length;s+=3)i.path[s+1]<1&&t.push({x:i.path[s],z:i.path[s+2],r:.55})}return t}findThreats(e,t){const i=[];for(const s of Object.values(e.players)){const r=this.lastSeen.get(s.id)??{x:s.x,z:s.z,speed:0},a=Math.min(10,Math.hypot(s.x-r.x,s.z-r.z)/t),o=r.speed+(a-r.speed)*(1-Math.exp(-t*6));this.lastSeen.set(s.id,{x:s.x,z:s.z,speed:o}),s.y<4&&i.push({x:s.x,z:s.z,fly:1.7+o*.42,player:!0})}for(const s of e.machines)s.kind==="golem"&&i.push({x:s.x,z:s.z,fly:1.1,player:!1});return i}root=new Rt;trunk=new Rt;part=new Rt;tmp=new Rt;euler=new vs;quat=new ys;pos=new L;scl=new L;local(e,t,i,s,r,a,o=1,l=1,c=1){return this.quat.setFromEuler(this.euler.set(s,r,a,"YXZ")),this.tmp.compose(this.pos.set(e,t,i),this.quat,this.scl.set(o,l,c))}pose(e,t){const{root:i,trunk:s,part:r}=this,a=e.y>0||e.state==="takeoff"?1:0,o=p3*e.size,l=Math.sin(e.flap);i.copy(this.local(e.x,e.y,e.z,0,e.heading,0,o,o,o));const c=Math.sin(e.steps*Math.PI)*.07*Math.min(1,e.speed*2)*(1-a),h=-l*.025*e.amp*e.open;s.multiplyMatrices(i,this.local(0,gm+h-e.peck*.02,0,e.pitch-.12*(1-a)+e.peck*.85,0,e.roll+c)),this.body.setMatrixAt(t,s);const u=a?0:y3(e.steps)*Math.min(1,e.speed*3);r.multiplyMatrices(s,this.local(Ou.x,Ou.y-.015*a,Ou.z+u,e.peck*1.05+a*(.4-e.pitch*.6),e.look,0)),this.head.setMatrixAt(t,r);const f=Math.max(.001,1-e.open);r.multiplyMatrices(s,this.local(0,0,0,0,0,0,f,f,f)),this.folded.setMatrixAt(t,r);const d=Math.max(.001,e.open),p=.14+l*.95*e.amp,x=-.08+Math.sin(e.flap-1.1)*.6*e.amp,g=Math.cos(e.flap)*.25*e.amp;for(const m of[1,-1]){const _=m>0?t*2:t*2+1;r.multiplyMatrices(s,this.local(m*Fu.x,Fu.y,Fu.z,0,0,0,m*d,d,d)),r.multiply(this.local(0,0,0,g,0,p)),this.inner.setMatrixAt(_,r),r.multiply(this.local(dd,0,0,0,.12,x)),this.outer.setMatrixAt(_,r);const E=e.state==="land"?Math.max(0,-e.pitch)*1.4:0,M=Math.sin(e.steps*Math.PI)*m,T=Math.max(0,Math.cos(e.steps*Math.PI)*m)*Math.min(1,e.speed*3)*.025;a?r.multiplyMatrices(s,this.local(m*Na.x,Na.y-gm,Na.z,1.35*e.open*(1-Math.min(1,E*1.2))-E*.5,0,0)):r.multiplyMatrices(i,this.local(m*Na.x,Na.y+T,Na.z,-M*.5*Math.min(1,e.speed*3),0,0)),this.leg.setMatrixAt(_,r)}}}const b3=new Xd(-1,1,1,-1,0,1);class w3 extends mn{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const E3=new w3;class T3{constructor(e){this._mesh=new et(E3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const A3=`
uniform sampler2D tColor, tDepth;
uniform vec2 pixel;
uniform float near, far, thick, slope, haze;
varying vec2 vUv;
/** Kehrwert der Entfernung. Auf jeder ebenen Fläche ändert er sich im Bild gleichmäßig, deshalb bleibt sie ohne Linien. */
float closeness( vec2 at ) { return max( 1e-7, far / ( far - near ) - texture2D( tDepth, at ).r ); }
/** Weiches Leuchten aus einer stark verkleinerten Fassung des Bildes. */
vec3 glow( float lod, float r ) {
  vec2 s = pixel * exp2( lod ) * r, w = vec2( s.x * 1.5, 0. ), h = vec2( 0., s.y * 1.5 );
  return 0.125 * ( textureLod( tColor, vUv + w, lod ).rgb + textureLod( tColor, vUv - w, lod ).rgb + textureLod( tColor, vUv + h, lod ).rgb + textureLod( tColor, vUv - h, lod ).rgb
    + textureLod( tColor, vUv + s, lod ).rgb + textureLod( tColor, vUv - s, lod ).rgb
    + textureLod( tColor, vUv + vec2( s.x, -s.y ), lod ).rgb + textureLod( tColor, vUv + vec2( -s.x, s.y ), lod ).rgb );
}
/** Dunkelt Winkel ab, in denen beide Nachbarn näher liegen als die Mitte. */
float corner( float c, float z, vec2 dir, float reach ) {
  float size = clamp( reach / ( z * slope ), 1.5, 26. );
  vec2 s = dir * pixel * size;
  float a = closeness( vUv + s ) - c, b = closeness( vUv - s ) - c, unit = c * size * slope;
  // Ein großer Sprung ist ein Umriss und kein Winkel, dort gäbe es sonst kastige Ränder
  return smoothstep( 0.15, 1.3, ( a + b ) / unit ) * ( 1. - smoothstep( 1.6, 3., max( abs( a ), abs( b ) ) / unit ) );
}
void main() {
  vec4 color = texture2D( tColor, vUv );
  vec2 x = vec2( pixel.x * thick, 0. ), y = vec2( 0., pixel.y * thick );
  float c = closeness( vUv ), l = closeness( vUv - x ), r = closeness( vUv + x ), u = closeness( vUv + y ), d = closeness( vUv - y );
  float top = max( c, max( max( l, r ), max( u, d ) ) );
  float bend = ( abs( l + r - 2. * c ) + abs( u + d - 2. * c ) ) / top;
  float dist = far * near / ( ( far - near ) * top );
  // Umrisse, wo dahinter etwas anderes liegt, und feinere Linien an Kanten
  float outline = smoothstep( 0.03, 0.09, bend ) * mix( 1., 0.45, smoothstep( 20., 110., dist ) ) * ( 1. - smoothstep( 180., 420., dist ) );
  float crease = smoothstep( 0.55, 1.5, bend / ( slope * thick ) ) * 0.5 * ( 1. - smoothstep( 8., 30., dist ) );
  float ink = max( outline * 0.34, crease * 0.3 );
  color.rgb = mix( color.rgb, color.rgb * vec3( 0.34, 0.25, 0.2 ), ink );
  color.a = max( color.a, ink );
  float z = far * near / ( ( far - near ) * c ), near_by = 1. - smoothstep( 50., 150., z );
  if ( near_by > 0. ) {
    float shade = 0.;
    for ( int i = 0; i < 2; i ++ ) {
      float reach = i == 0 ? 0.1 : 0.28;
      shade += corner( c, z, vec2( 1., 0. ), reach ) + corner( c, z, vec2( 0., 1. ), reach ) + corner( c, z, vec2( 0.7, 0.7 ), reach ) + corner( c, z, vec2( 0.7, -0.7 ), reach );
    }
    color.rgb *= mix( vec3( 1. ), vec3( 0.6, 0.52, 0.46 ), min( 1., shade * 0.24 ) * near_by );
  }
  if ( haze > 0. ) color.rgb = mix( color.rgb, 0.5 * ( glow( 3., 1. ) + glow( 5., 1. ) ) * vec3( 1.04, 1.01, 0.93 ), haze );
  // Schwarz gibt es nicht, und helle Stellen laufen weich aus
  color.rgb = color.rgb * 0.985 + vec3( 0.012, 0.008, 0.004 ) * color.a;
  vec3 over = max( vec3( 0. ), color.rgb - 0.7 );
  color.rgb = min( color.rgb, vec3( 0.7 ) ) + 0.3 * over / ( over + 0.3 );
  gl_FragColor = color;
  float grey = dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
  gl_FragColor.rgb = max( vec3( 0. ), mix( vec3( grey ), gl_FragColor.rgb, 1.06 ) );
  #include <colorspace_fragment>
}`;class $1{constructor(e,t=.16){this.renderer=e,this.target=new $i(1,1,{type:qi,samples:4,depthTexture:new ea(1,1,xi),generateMipmaps:t>0,minFilter:t>0?yr:Xn}),this.uniforms={tColor:{value:this.target.texture},tDepth:{value:this.target.depthTexture},pixel:{value:new ne},near:{value:.1},far:{value:1e3},thick:{value:1},slope:{value:.001},haze:{value:t}},this.quad=new T3(new Ks({uniforms:this.uniforms,fragmentShader:A3,depthTest:!1,depthWrite:!1,transparent:!0,blending:Hr,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }"})),e.info.autoReset=!1}target;quad;uniforms;resize(){const e=this.renderer.getDrawingBufferSize(new ne);this.target.setSize(e.x,e.y),this.uniforms.pixel.value.set(1/e.x,1/e.y),this.uniforms.thick.value=Math.max(1,e.y/1100)}render(e,t){const{renderer:i,uniforms:s}=this;s.near.value=t.near,s.far.value=t.far,s.slope.value=2*Math.tan(Bv.degToRad(t.fov/2))*s.pixel.value.y,i.info.reset(),i.setRenderTarget(this.target),i.render(e,t),i.setRenderTarget(null),this.quad.render(i)}dispose(){this.target.depthTexture?.dispose(),this.target.dispose(),this.quad.material.dispose(),this.quad.dispose()}}const _c=240;class R3{group=new Vt;mesh=new $t(new Ys(1,0),new Dh({transparent:!0,opacity:.8}),_c);parts=Array.from({length:_c},()=>({p:new L,v:new L,life:0,max:1,size:0,g:0}));next=0;wave=new et(new kh(.86,1,64).rotateX(-Math.PI/2),new Wn({color:16767091,transparent:!0,side:Vn,depthWrite:!1,blending:jc}));waveT=1;o=new qt;constructor(){this.mesh.frustumCulled=!1,this.wave.visible=!1,this.wave.position.z=vi.z;for(let e=0;e<_c;e++)this.mesh.setColorAt(e,new Le(16777215));this.group.add(this.mesh,this.wave)}burst(e,t,i,s,r,a=1,o=.1,l=1.5){const c=new Le(r);for(let h=0;h<s;h++){const u=this.parts[this.next],f=Math.random()*6.283,d=.35+Math.random()*.25;u.p.set(e+Math.cos(f)*d*a,t+Math.random()*.1,i+Math.sin(f)*d*a),u.v.set(Math.cos(f)*a*1.3,.5+Math.random()*1.1,Math.sin(f)*a*1.3),u.life=u.max=.35+Math.random()*.35,u.size=o*(.6+Math.random()*.8),u.g=l,this.mesh.setColorAt(this.next,c),this.next=(this.next+1)%_c}this.mesh.instanceColor.needsUpdate=!0}layerWave(e){this.waveT=0,this.wave.position.y=e+.1}update(e){this.parts.forEach((t,i)=>{t.life=Math.max(0,t.life-e),t.v.y-=t.g*e,t.v.multiplyScalar(1-2.5*e),t.p.addScaledVector(t.v,e),this.o.position.copy(t.p),this.o.scale.setScalar(t.size*Math.sqrt(t.life/t.max)),this.o.updateMatrix(),this.mesh.setMatrixAt(i,this.o.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.waveT=Math.min(1,this.waveT+e/1.3),this.wave.visible=this.waveT<1,this.wave.scale.setScalar(1+this.waveT*(vi.baseRadius+16)),this.wave.material.opacity=(1-this.waveT)*.8}}const C3=Array.from({length:5},(n,e)=>new Le().setHSL(.105+e*.005,.52,.53+e*.017)),P3=[13346652,15392696,3120292,16754975].map(n=>new Le(n)),L3=new Le(.78,.66,.62),xm=new Map;function Ms(n,e=0){if(n===0)return C3[e*7%5];let t=xm.get(n);return t||xm.set(n,t=P3[Bs(n)].clone().multiply(so(n)?L3:new Le(1,1,1))),t}const zu=160,I3=()=>mt([K(new Qt(.3,10,8).scale(.8,.8,1.7),16050900),oe(2.1,.05,.45,0,.12,0,16777215),oe(.7,.06,.3,1.1,.12,-.1,2759184),oe(.7,.06,.3,-1.1,.12,-.1,2759184),oe(.07,.07,.55,0,.12,.7,16050900),oe(.05,.05,.35,0,.12,1.1,13193021)]);class k3{group=new Vt;bricks=new $t(da(.9,.7,.9),hn(),zu);birds=new $t(I3(),hn(),zu);list=[];o=new qt;p=new L;constructor(){for(const e of[this.bricks,this.birds])e.frustumCulled=!1,e.castShadow=!0,e.count=0,this.group.add(e)}add(e,t,i,s,r){this.list.length>=zu&&this.list.shift();const a=r==="stork"?ms.storks:r==="lift"?ms.lift:ms.throw;this.list.push({from:new L(e,r==="arc"?3:3.2,t),to:new L(i.x,(i.layer+1)*jt,i.z),t:0,time:a,style:r,kind:s})}at(e,t){const{p:i}=this,s=e.from.distanceTo(e.to);return e.style==="lift"?(i.copy(e.from).setY(e.from.y+(e.to.y+1.5-e.from.y)*Math.min(1,t*1.6)),i.lerp(e.to,Math.max(0,t*2.5-1.5))):(i.lerpVectors(e.from,e.to,t),i.y+=Math.sin(t*Math.PI)*(e.style==="stork"?5:6+s*.3),i)}update(e){for(const t of this.list)t.t+=e/t.time;this.list=this.list.filter(t=>t.t<1),this.bricks.count=this.birds.count=0,this.list.forEach((t,i)=>{const{o:s}=this;s.position.copy(this.at(t,t.t));const{x:r,y:a,z:o}=s.position;if(t.style==="stork"){const l=.75+Math.sin(t.t*60)*.25;s.rotation.set(0,Math.atan2(t.to.x-t.from.x,t.to.z-t.from.z),Math.sin(t.t*60)*.12),s.scale.set(l,1,1),s.position.y+=.9,s.updateMatrix(),this.birds.setMatrixAt(this.birds.count++,s.matrix)}s.position.set(r,a,o),s.scale.setScalar(1),t.style==="arc"?s.rotation.set(t.t*9+i,t.t*5,0):s.rotation.set(0,0,0),s.updateMatrix(),this.bricks.setColorAt(this.bricks.count,Ms(t.kind)),this.bricks.setMatrixAt(this.bricks.count++,s.matrix)});for(const t of[this.bricks,this.birds])t.instanceMatrix.needsUpdate=!0;this.bricks.instanceColor&&(this.bricks.instanceColor.needsUpdate=!0)}}function D3(){const n=[K(new dt(.26,.26,.03,18).translate(0,.02,0),7292966)],e=18,t=Math.atan2(.1,.44);for(let i=0;i<e;i++)n.push(K(new zn(.118,.45,.03).rotateX(t).translate(0,.225,.31).rotateY(i/e*Math.PI*2),[10119740,9067571,11040326][i%3]));for(const i of[.1,.35]){const s=.279+i/.44*.1;n.push(K(new dt(s+.008,s,.04,24,1,!0).translate(0,i,0),12158271))}return mt(n)}const N3=n=>mt([K(new Qt(.062,12,10).scale(.75,1.15,1.05),12155214),...[0,1,2].map(e=>K(new ta(.021,.05,3,8).rotateZ(n*1.1).translate(-n*.03,.045-e*.043,-.055+e*.006),12878938)),K(new ta(.023,.045,3,8).rotateZ(n*.5).translate(-n*.02,.085,.01),12878938),K(new dt(.042,.075,.8,12).translate(0,-.42,0).rotateX(-.42).rotateZ(n*.2).translate(0,-.01,.01),12155214),K(new wn(.054,.013,6,14).rotateX(Math.PI/2).translate(0,-.12,0).rotateX(-.42).rotateZ(n*.2),15775282)]);class U3{group=new Vt;bowl=new Vt;pot=new Vt;bucket=new Vt;clay;stack=new Vt;hands=[];bricks;kick=0;bob=0;shown=0;constructor(){const e=hn({side:Vn}),t=[[.05,0],[.16,.03],[.24,.12],[.27,.2],[.24,.2],[.2,.12],[.02,.05]].map(([i,s])=>new ne(i,s));this.pot.add(new et(mt([K(new Ws(t,20),12614216)]),e)),this.bucket.add(new et(D3(),e)),this.bowl.add(this.pot,this.bucket),this.clay=new et(K(new Qt(.21,14,6,0,6.3,0,1.4).scale(1,.5,1),7225126),e),this.bowl.add(this.clay),this.bricks=Array.from({length:8},(i,s)=>da(.36,.2,.3,Ms(s,1).getHex()));for(let i=0;i<24;i++){const s=new et(this.bricks[0],e);s.position.set(Math.sin(i*2.3)*.012,i*.205,Math.cos(i*1.7)*.01),s.rotation.y=Math.sin(i*5.1)*.07,this.stack.add(s)}for(const i of[-1,1]){const s=new et(N3(i),e);s.position.x=i,this.hands.push(s),this.group.add(s)}this.group.add(this.bowl,this.stack)}bump(e=1){this.kick=Math.min(1.4,this.kick+e)}update(e,t,i,s,r,a){this.kick*=Math.exp(-t*11),i&&e.grounded&&(this.bob+=t*9),this.shown+=(e.bricks-this.shown)*Math.min(1,t*16);const o=e.bricks>0;this.stack.visible=o,this.bowl.visible=!o;const l=gi(e,24);this.stack.children.forEach((d,p)=>{d.visible=p<l.length,d.geometry=this.bricks[l[p]??0]}),this.clay.visible=s>0,this.pot.visible=!r,this.bucket.visible=r,this.clay.position.y=r?.06+s*.3:.06+s*.11,this.clay.scale.setScalar(r?1.2+s*.42:.7+s*.35);const c=o?.46:.34,h=o?-.5:-.47;this.group.scale.setScalar(o?.66:.62),this.group.position.set(c+Math.sin(this.bob*.5)*.012,h+Math.abs(Math.sin(this.bob*.5))*.018-this.kick*.05-(a?.12:0),-.82-this.kick*.13),this.group.rotation.x=-this.kick*.14;const u=o?.2:r?.38:.25,f=o?0:r?.24:.1;this.hands[0].position.set(-u,f,.05),this.hands[1].position.set(u,f,.05)}}const Fo=4e3,Mc=9e3,vm=400,Hn=.34,F3=34,O3=5,Z1=()=>mt([...[-1,1].flatMap(n=>[oe(.09,.15,1.02,n*.34,Hn-.02,0,Ce),oe(.08,Hn,.08,n*.34,Hn/2-.05,0,he),K(new Ys(.035,0).translate(n*.39,Hn-.02,.24),rt),K(new Ys(.035,0).translate(n*.39,Hn-.02,-.24),rt)]),...[-.25,.25].map(n=>K(new dt(.05,.05,.62,7).rotateZ(Math.PI/2).translate(0,Hn-.075,n),Ge)),oe(.62,.06,.06,0,.12,0,he)]);function pd(n,e,t,i,s,r){const a=new Tl;return a.absarc(0,0,e,Math.PI/2,Math.PI,!1),a.absarc(0,0,n,Math.PI,Math.PI/2,!0),K(new Ih(a,{depth:t,bevelEnabled:!1,curveSegments:8}).rotateX(-Math.PI/2).scale(1,1,-1).translate(.5,i-t/2,-.5),s,r)}function q1(n){for(const e of Object.keys(n.attributes)){const t=n.attributes[e],i=t.array,s=t.itemSize;for(let r=0;r<t.count;r+=3)for(let a=0;a<s;a++)[i[(r+1)*s+a],i[(r+2)*s+a]]=[i[(r+2)*s+a],i[(r+1)*s+a]]}return n}const z3=()=>mt([q1(mt([pd(.135,.205,.13,Hn-.02,Ce),pd(.795,.865,.13,Hn-.02,Ce)])),oe(.06,Hn,.06,-.07,Hn/2-.05,.07,he),oe(.06,Hn,.06,.37,Hn/2-.05,-.37,he)]),B3=()=>mt([1,-1].map(n=>K(new zn(.3,.012,.075).rotateY(n*.55).translate(n*.115,0,0),14860419))),Bu=new Le(5981744),G3=new Le(12730150),Gu=new Le(1,1,1),H3=new Le(2.6,.45,.4);class V3{group=new Vt;frames;surface=new $t(K(new zn(.6,.05,1.01),16777215,"cloth"),hn(),Fo);bendFrames;bendSurface;tiles=[];slats=new $t(B3(),hn(),vm);bricks=new $t(da(.4,.26,.36),hn(),Mc);draft;o=new qt;shown=new Uint8Array(Mc);recolor=!1;built="";jams="";constructor(){this.frames=new $t(Z1(),hn(),Fo),this.draft=new $t(new zn(.92,.12,.92),new Wn({transparent:!0,opacity:.65}),nn.maxPieces+1),this.bendFrames=new $t(z3(),this.frames.material,Fo);const e=q1(pd(.2,.8,.05,Hn,16777215,"cloth"));this.bendSurface=new $t(e,this.surface.material,Fo);for(const t of[this.frames,this.surface,this.bendFrames,this.bendSurface,this.slats,this.bricks,this.draft])t.frustumCulled=!1,t.count=0,t.receiveShadow=!0,this.group.add(t);this.o.rotation.order="YXZ";for(let t=0;t<Mc;t++)this.bricks.setColorAt(t,Ms(0,t));this.surface.setColorAt(0,Bu),this.frames.setColorAt(0,Gu),this.bendSurface.setColorAt(0,Bu),this.bendFrames.setColorAt(0,Gu)}put(e,t,i){const s=e.length/3-1,r=Math.round(t),a=this.o.position;let o,l,c;if(r>0&&r<s){const h=Sn(e,r-1),u=Sn(e,r),f=Sn(e,r+1),d=t-r+.5,p=1-d,x=m=>p*p*(h[m]+u[m])/2+2*p*d*u[m]+d*d*(u[m]+f[m])/2,g=m=>p*(u[m]-h[m])+d*(f[m]-u[m]);a.set(x("x"),x("y")+i,x("z")),[o,l,c]=[g("x"),g("y"),g("z")]}else{const h=Math.max(0,Math.min(s-1,Math.floor(t))),u=t-h,f=Sn(e,h),d=Sn(e,Math.min(s,h+1));[o,l,c]=[d.x-f.x,d.y-f.y,d.z-f.z],a.set(f.x+o*u,f.y+l*u+i,f.z+c*u)}return this.o.rotation.set(-Math.atan2(l,Math.hypot(o,c)),Math.atan2(o,c),0),this.o.updateMatrix(),this.o.matrix}update(e,t,i){const s=e.machines.filter(h=>h.kind==="belt"),r=`${e.machines.reduce((h,u)=>h+(u.kind==="golem"?0:u.id),0)}/${s.map(h=>`${h.id}:${h.pathRev}`).join()}`;r!==this.built&&(this.built=r,this.jams="",this.place(e,s));const a=s.map(h=>{const u=p1(h);return ti(h)-u>O3?Math.floor(u):-1}),o=a.join();o!==this.jams&&(this.jams=o,this.color(a));let l=0,c=0;s.forEach((h,u)=>{h.items.forEach((p,x)=>{if(l>=Mc)return;const g=h.wares[x]??0;this.shown[l]!==g&&(this.shown[l]=g,this.bricks.setColorAt(l,Ms(g,l)),this.recolor=!0),this.bricks.setMatrixAt(l++,this.put(h.path,p,Hn+.17))});const f=ti(h),d=a[u]<0?f:a[u];for(let p=0;p<f&&c<vm;p++){const x=p*3;if(Math.abs(h.path[x]-t.x)+Math.abs(h.path[x+2]-t.z)>F3||Math.abs(h.path[x+1]-t.y)>12)continue;const g=p+(p<d?i*nn.speed%1:.5);g<=f&&this.slats.setMatrixAt(c++,this.put(h.path,g,Hn+.035))}}),this.recolor&&(this.recolor=!1,this.bricks.instanceColor.needsUpdate=!0),this.bricks.count=l,this.slats.count=c;for(const[h,u]of[[this.bricks,l],[this.slats,c]])h.instanceMatrix.clearUpdateRanges(),h.instanceMatrix.addUpdateRange(0,u*16),h.instanceMatrix.needsUpdate=u>0}place(e,t){this.tiles=[];let i=0,s=0;t.forEach((r,a)=>{const o=ti(r),l=Sn(r.path,0),c=Ki(r),h=x=>{const g=Sn(r.path,x),m=Sn(r.path,x+1);return Math.atan2(m.x-g.x,m.z-g.z)},u=(x,g)=>{if(g.y>=1)return null;for(const m of e.machines)if(m.kind!=="belt"){const _=Oh(m,x,g.x,g.z);if(_)return _.angle}return null},f=u("out",l),d=u("in",c),p=o===0?f??(d===null?0:d+Math.PI):null;for(let x=0;x<=o&&i+s<Fo;x++){const g=x>0?h(x-1):f??p??h(0),m=x<o?h(x):d===null?p??h(o-1):d+Math.PI,_=(vl(m)-vl(g)+4)%4,E=Sn(r.path,x),{o:M}=this,T=_===1||_===3,w=Sn(r.path,Math.max(0,x-1)).y,v=Sn(r.path,Math.min(o,x+1)).y,S=(v-w)/2;M.position.set(E.x,(w+2*E.y+v)/4,E.z),M.scale.set(1,1,T?1:Math.hypot(1,S)),M.rotation.set(T?0:-Math.atan(S),_===3?g+Math.PI/2:g,0),M.updateMatrix();const C=T?s++:i++;(T?this.bendFrames:this.frames).setMatrixAt(C,M.matrix),T||(M.position.y+=Hn,M.updateMatrix()),(T?this.bendSurface:this.surface).setMatrixAt(C,M.matrix),this.tiles.push({belt:a,at:x,bend:T,i:C})}}),this.o.scale.setScalar(1),this.frames.count=this.surface.count=i,this.bendFrames.count=this.bendSurface.count=s;for(const r of[this.frames,this.surface,this.bendFrames,this.bendSurface])r.instanceMatrix.needsUpdate=!0}color(e){for(const{belt:t,at:i,bend:s,i:r}of this.tiles){const a=e[t]>=0&&i>=e[t];(s?this.bendSurface:this.surface).setColorAt(r,a?G3:Bu),(s?this.bendFrames:this.frames).setColorAt(r,a?H3:Gu)}for(const t of[this.frames,this.surface,this.bendFrames,this.bendSurface])t.instanceColor.needsUpdate=!0}preview(e,t){if(this.draft.count=0,!!e){this.o.rotation.set(0,0,0);for(let i=0;i<e.length;i+=3)this.o.position.set(e[i],e[i+1]+Hn,e[i+2]),this.o.updateMatrix(),this.draft.setMatrixAt(this.draft.count++,this.o.matrix);this.draft.material.color.set(t?10216298:16734789),this.draft.instanceMatrix.needsUpdate=!0}}}const Y1={blue:3105496,orange:15759902,red:13644077,gold:16760878},Mh=.34,rl=.72,yh=.12,al=.27,Hu=200,Vu=(n,e,t,i,s,r=1,a=1,o=1)=>K(new Qt(n,9,6).scale(r,a,o).translate(e,t,i),s),Ua=(n,e,t,i,s,r)=>K(new wn(n,e,5,16).rotateX(Math.PI/2).translate(t,i,s),r);function K1(n){return{skin:[$e(.235,0,1,0,n,1,.96,.96,"clay"),K(new ta(.2,.24,5,14).scale(1,1,.86).translate(0,.6,0),n,"clay")],gear:[...[-1,1].flatMap(e=>[Vu(.075,e*.1,1.02,.185,16777215,1,1.08,.6),Vu(.043,e*.1+.016,1.015,.224,1511693,1,1,.5),Vu(.014,e*.1+.032,1.036,.243,16777215)]),K(new wn(.06,.012,5,9,Math.PI*.9).rotateZ(Math.PI+.25).translate(.01,.93,.215),1511693,"plain"),K(new Qt(.25,16,8,0,Math.PI*2,0,Math.PI*.42).translate(0,1.02,0),Et),ct(.13,.19,.13,0,1.28,0,Et,14),Ua(.243,.026,0,1.1,0,Ht),Ua(.135,.02,0,1.34,0,st),oe(.34,.26,.05,0,.94,-.225,Et),Ua(.165,.035,0,.77,0,st),Ua(.2,.028,0,.72,0,st),ct(.21,.27,.23,0,.42,0,Et,16),Ua(.215,.028,0,.53,0,Ht),...Array.from({length:14},(e,t)=>{const i=t/14*Math.PI*2;return ct(.022,.03,.09,Math.sin(i)*.262,.29,Math.cos(i)*.262,t%2?Ht:Et,5)})],leg:[ct(.09,.09,.28,0,-.14,0,n,10,"clay"),oe(.19,.1,.27,0,-.29,.035,5521455,"plain")],arm:[K(new ta(.062,.2,3,9).translate(0,-.12,0),n,"clay"),$e(.075,0,-.27,0,n,1,1,1,"clay")],tool:[ct(.026,.03,.56,0,.12,0,he,7),oe(.27,.15,.15,0,.38,0,In),Ua(.045,.018,0,.27,0,Ht)].map(e=>e.rotateX(.5).translate(0,-.27,.05))}}function W3(){const n=K1(Y1.orange),e=(t,i,s)=>t.map(r=>r.clone().translate(i,s,0));return mt([...n.skin,...n.gear,...e(n.leg,-yh,Mh),...e(n.leg,yh,Mh),...e(n.arm,-al,rl),...e(n.arm,al,rl),...e(n.tool,al,rl)])}class X3{group=new Vt;meshes={};root=new qt;joint=new qt;m=new Rt;colors=Object.fromEntries(Object.entries(Y1).map(([e,t])=>[e,new Le(t)]));constructor(e){for(const[t,i]of Object.entries(K1(16777215))){const s=new $t(mt(i),e,t==="leg"||t==="arm"?Hu*2:Hu);s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,t!=="gear"&&t!=="tool"&&s.setColorAt(0,this.colors.blue),this.meshes[t]=s,this.group.add(s)}}begin(){for(const e of Object.values(this.meshes))e.count=0}put(e,t,i){const s=this.meshes[e],r=s.count++;s.setMatrixAt(r,t),i&&s.setColorAt(r,i)}limb(e,t,i,s,r,a){this.joint.position.set(t,i,0),this.joint.rotation.set(s,0,r),this.joint.updateMatrix(),this.put(e,this.m.multiplyMatrices(this.root.matrix,this.joint.matrix),a)}add(e,t,i,s,r,{step:a=0,nod:o=0,sway:l=0,swing:c=0,loaded:h=!1}={}){if(this.meshes.skin.count>=Hu)return;const u=this.colors[r];this.root.position.set(e,t,i),this.root.rotation.set(o,s,l,"YXZ"),this.root.updateMatrix(),this.put("skin",this.root.matrix,u),this.put("gear",this.root.matrix),this.limb("leg",-yh,Mh,a,0,u),this.limb("leg",yh,Mh,-a,0,u),this.limb("arm",-al,rl,h?Math.PI:-a*.8,h?-.25:-.28,u),this.limb("arm",al,rl,h?Math.PI:a*.5-c*1.5,h?.25:.28,u),h||this.put("tool",this.m)}end(){for(const e of Object.values(this.meshes))e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}}const Wu=4.7,Ur=li.front;function $3(){const n=[];n.push(...Cn(Wu,.09,1.1,0,li.top-.11,Ur,5,[he,Ce]),oe(Wu-.2,.8,.8,0,.42,Ur,Ce));for(let i=0;i<8;i++)n.push(oe(.5,.62,.05,(i-3.5)*.56,.42,Ur+.42,i%2?Et:oi,"glaze"));for(const i of[.09,.76])n.push(oe(Wu-.18,.05,.08,0,i,Ur+.43,rt));for(let i=0;i<li.places;i++){const s=(i-(li.places-1)/2)*li.gap;n.push(ct(.38,.41,.06,s,li.top-.035,Ur,i%2?oi:Et,20),bi(.39,.022,s,li.top-.02,Ur,st))}for(const i of[-1,1])n.push(...Ke([i*2.35,0,1.36],[i*2.35,3,1.36],.08),...Ke([i*2.35,0,-1.3],[i*2.35,2.75,-1.3],.08)),n.push(...rn(.09,i*2.35,2.75,1.36,4));const e=10,t=4.94/e;for(let i=0;i<e;i++){const s=(i-(e-1)/2)*t,r=i%2?Et:oi;n.push(oe(t,.05,2.9,0,0,0,r,"cloth").rotateX(.09).translate(s,2.95,0)),n.push(oe(t,.24,.05,s,2.7,1.45,r,"cloth"),ct(t/2,t/2,.05,0,0,0,r,16,"cloth").rotateX(Math.PI/2).translate(s,2.58,1.45))}for(let i=0;i<16;i++)n.push(pe(.28,2.5,.07,(i-7.5)*.29,1.25,-1.36,i%3?Ge:Ce));for(const i of[1.35,1.95]){n.push(pe(4.3,.06,.34,0,i,-1.15,he));for(let s=0;s<9;s++){const r=-1.9+s*.475,a=[oi,Is,Et][(s+(i>1.5?1:0))%3];n.push(ct(.12,.08,.22,r,i+.14,-1.13,a,9),ct(.045,.1,.1,r,i+.3,-1.13,a,9),ct(.06,.06,.03,r,i+.36,-1.13,st,9))}}return mt(n)}function Z3(){const n=document.createElement("canvas"),e=n.getContext("2d");n.width=768,n.height=128,e.fillStyle="#f7e9cb",e.fillRect(0,0,768,128),e.strokeStyle="#3b2515",e.lineWidth=10,e.strokeRect(9,9,750,110),e.fillStyle="#3b2515",e.textAlign="center",e.textBaseline="middle",e.font="900 76px system-ui, sans-serif",e.fillText(hr.sign,384,69,710);const t=new ho(n);return t.colorSpace=On,t.anisotropy=8,t}function q3(){const n=new et(new Ti(2.4,.4),new Dh({map:Z3()}));return n.position.set(0,.42,Ur+.47),n}function Y3(n,e,t){n.offers.forEach((i,s)=>{if(!i)return;const{x:r,z:a}=r0(n,s),o=t*1.6+s*1.7;e.add(r,li.top,a,n.rot+Math.sin(o*.4)*.2,i.sort,{step:Math.sin(o)*.05,sway:Math.sin(o)*.025})})}const Fa=10119740,Dr=7292966,qc=14204294,Xu=13481612,K3=3108751,J1=14721067,J3=12155214,Q1=.24,dr={y:1.12,z:-.78},Ei={y:1.24,z:-.93,r:.3},Yc=.15,md=Yc*2,_m=.9,Oo=(n,e,t,i,s,r)=>K(new dt(n,n,e,14).rotateZ(Math.PI/2).translate(t,i,s),r),Mm=(n,e,t,i)=>K(new dt(n,n,e,32).rotateX(Math.PI/2).translate(0,Ei.y,t),i),j1=n=>Math.PI*(.5-Math.min(1,n/cn.maxSpeed))*1.3;function Q3(){const n=[];for(let e=0;e<=cn.maxSpeed;e++){const t=e>=cn.fast;n.push(K(new zn(.018,t?.07:.05,.012).translate(0,Ei.r-.075,0).rotateZ(j1(e)).translate(0,Ei.y,Ei.z+.055),t?J1:qc))}return n}const j3=()=>mt([...[-1,1].flatMap(n=>[oe(.13,.2,2.3,n*.46,.18,0,Fa),oe(.2,.08,.26,n*.46,.04,.95,Dr),oe(.2,.08,.26,n*.46,.04,-.95,Dr),Oo(.075,.06,n*.55,.18,1,Xu),Oo(.075,.06,n*.55,.18,-1,Xu),...Ke([n*.46,.2,-.9],[n*.46,1.25,-.9],.06,Dr),...rn(.062,n*.46,.85,-.9),oe(.07,.07,.62,n*.46,1.02,-.62,Fa),oe(.12,.12,.12,n*.46,1.02,-.9,qc),oe(.06,.55,.06,n*.46,.75,-.36,Dr),oe(.06,.28,.06,n*.46,.36,-.36,Dr)]),oe(.8,.09,1.9,0,.13,0,Dr),oe(1.05,.13,.42,0,.25,-1.02,Fa),oe(1.05,.13,.42,0,.25,1.02,Fa),Oo(.04,1,0,dr.y,dr.z,Fa),Oo(.05,.13,.2,dr.y,dr.z,qc),Oo(.05,.13,-.2,dr.y,dr.z,qc),oe(.1,.4,.06,0,.98,Ei.z-.03,Dr),oe(.92,.08,.08,0,.84,-.9,Fa),Mm(Ei.r+.04,.06,Ei.z,Xu),Mm(Ei.r,.07,Ei.z+.01,K3),...Q3()]),eT=()=>{const n=[];for(let e=0;e<Math.round((_m*2+md)/Yc);e++)n.push(oe(.76,.045,Yc-.025,0,Q1-.02,-_m-md+(e+.5)*Yc,e%2?12158544:13212258));return mt(n)},tT=()=>mt([K(new zn(.028,Ei.r-.09,.014).translate(0,(Ei.r-.09)/2,0),14707023),K(new dt(.04,.04,.03,14).rotateX(Math.PI/2),J1)]),nT=()=>K(new Qt(.07,14,10).scale(1.15,.95,1),J3);class g0{root=new Vt;static shared=null;slats;needle;fists;speed=0;way=0;constructor(e){const t=g0.shared??={slats:eT(),needle:tT(),fist:nT()};this.slats=new et(t.slats,e),this.slats.receiveShadow=!0,this.needle=new et(t.needle,e),this.needle.position.set(0,Ei.y,Ei.z+.07),this.fists=[-1,1].map(()=>new et(t.fist,e)),this.root.add(this.slats,this.needle,...this.fists),this.update(null,0)}update(e,t){this.speed+=((e?.speed??0)-this.speed)*Math.min(1,t*(e?14:3)),this.way+=this.speed*t,this.slats.position.z=this.way%md,this.needle.rotation.z=j1(this.speed),this.fists.forEach((i,s)=>{const r=s?1:-1;i.visible=e!==null,i.position.set(r*.33,dr.y+.015+Math.sin(this.way*gd+s*Math.PI)*.008,dr.z+.01)})}}const gd=2.2,ym=new L,yc={y:1.74,z:.12,pitch:-.27};function iT(n,e,t,i,s){const r=t*t*(3-2*t),a=Math.min(1,s/cn.fast),o=Math.sin(i*gd)*.02*a,l=Math.abs(Math.cos(i*gd))*.045*a;ym.set(e.x+Math.sin(e.rot)*yc.z+Math.cos(e.rot)*o,yc.y+l,e.z+Math.cos(e.rot)*yc.z-Math.sin(e.rot)*o),n.position.lerp(ym,r),n.rotation.y+=Math.atan2(Math.sin(e.rot-n.rotation.y),Math.cos(e.rot-n.rotation.y))*r,n.rotation.x+=(yc.pitch-n.rotation.x)*r}const sT=n=>({x:n.x+Math.sin(n.rot)*.1,y:Q1,z:n.z+Math.cos(n.rot)*.1,yaw:n.rot});function rT(){const n=_i.width,e=_i.depth,t=.13,i=.44,s=.1+i/2,r=[];for(const a of[-.5,.5])r.push(pe(.18,.09,e+.04,a,.045,0,he));r.push(...Cn(n-.1,.05,e-.14,0,.105,0,5));for(const a of[-1,1]){for(const[o,l]of[[-i/4,Ce],[i/4,Ge]])r.push(pe(n-.04,i/2-.014,t,0,s+o,a*(e/2-t/2),l),pe(t,i/2-.014,e-2*t,a*(n/2-t/2),s+o,0,l));r.push(K(new wn(.15,.036,6,12,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(a*(n/2+.02),s+.1,0),Ht));for(const o of[-.15,.15])r.push($e(.055,a*(n/2+.01),s+.11,o,Ht));for(const o of[-1,1]){const l=a*(n/2-.08),c=o*(e/2-.08);r.push(pe(.19,i+.09,.19,l,.1+(i+.09)/2,c,he)),r.push(oe(.32,.09,.025,a*(n/2-.15),s,o*(e/2+.016),rt),oe(.025,.09,.32,a*(n/2+.016),s,o*(e/2-.15),rt)),r.push(...oa([[a*(n/2-.24),s,o*(e/2+.03)],[a*(n/2-.08),s,o*(e/2+.03)]]))}}return r}const ex=()=>mt([...[0,1,2,3].flatMap(n=>{const e=new Qt(.5,10,8).scale(.38,1,.055),t=e.attributes.position,i=e.attributes.uv;for(let s=0;s<t.count;s++)i.setXY(s,t.getX(s)/.38+.5,t.getY(s)+.5);return e.userData.mapped=!0,[K(e.rotateY(.45).translate(0,.56,0).rotateZ(n*Math.PI/2),n%2?H1:10273874),oe(.05,.42,.05,0,.22,0,he).rotateZ(n*Math.PI/2)]}),an(.12,.12,0,0,0,rt),$e(.075,0,0,.08,st,1,1,.7)]);function aT(n){switch(n){case"mold":return mt(rT());case"fan":return mt([...Ke([0,.1,0],[0,1.95,0],.11,Ce),...rn(.11,0,1.6,0,4),pe(.86,.12,.18,0,.09,0,he),pe(.18,.12,.86,0,.1,0,he),...[[.34,0],[-.34,0],[0,.34],[0,-.34]].map(([e,t])=>Si([e,.14,t],[0,.62,0],.07,Ce)),an(.15,.32,0,1.9,.04,he),an(.17,.05,0,1.9,.17,rt),...Gn(0,2.13,.06,.07,.1,-.3)]);case"crate":return mt([...Cn(1.5,.1,1.5,0,.08,0,6,[he,Ce]),...[-1,1].flatMap(e=>[.27,.56].flatMap((t,i)=>[pe(1.5,.23,.08,0,t,e*.72,i?Ge:Ce),pe(.08,.23,1.5,e*.72,t,0,i?Ce:Ge)])),...[-.72,.72].flatMap(e=>[-.72,.72].flatMap(t=>[pe(.17,.8,.17,e,.42,t,he),oe(.185,.07,.185,e,.68,t,rt)])),...oa([-.5,0,.5].flatMap(e=>[[e,.56,.77],[e,.27,.77],[e,.56,-.77],[e,.27,-.77]])),K(new El(.13,12).translate(.1,.42,.769),ur,"clay")]);case"hopper":{const e=(t,i,s)=>K(new dt(t,.27,.95,4,1,!0).scale(s?-1:1,1,1).rotateY(Math.PI/4).translate(0,1.95,0),i);return mt([e(1,Ce,!1),e(.96,he,!0),K(new dt(.88,.8,.08,4).rotateY(Math.PI/4).translate(0,2.22,0),Ni),$e(.42,0,2.27,0,Ni,1.1,.42,1),...[-1,1].flatMap(t=>[pe(1.52,.13,.1,0,2.42,t*.71,Ge),pe(.1,.13,1.52,t*.71,2.42,0,Ge)]),ct(.19,.14,.5,0,1.27,0,rt,10),bi(.17,.035,0,1.03,0,st),...Gc(.6,.6,2.3,.08),...[-1,1].flatMap(t=>[pe(1.2,.1,.09,0,.75,t*.62,Ce),pe(.09,.1,1.2,t*.62,.75,0,Ce)]),...Gn(0,2.1,.6,.12,.2,-.25),$e(.09,0,.96,0,Ni,1,1.3,1),...lr([-.66,2.32,.76],[.66,2.32,.76],5),$e(.2,.05,.05,0,Ni,1.3,.35,1.1),$e(.13,-.5,.06,.45,In,1,.7,1),$e(.1,.52,.05,.4,Fn,1,.7,1)])}case"bench":return IE();case"treadmill":return j3();case"belt":return Z1();case"golem":return W3();case"stall":return $3()}}const Sm={in:3117024,out:16095775,clay:8210990},Va=n=>n.ware==="clay"?Sm.clay:Sm[n.io],oT=12165756,lT=9402968,cT=new Set(["golem","stall","cart","belt","mold","walkway","gate","procession","gardens","lion","ziggurat"]),bm=new Set(["walkway"]),hT=new Set(["golem","stall","belt","mold","fan","bench","treadmill","cart","gate","procession","gardens","lion","ziggurat"]),uT={sx:1,sy:1,sz:1,x:0,z:0};function tx(n,e){if(hT.has(n))return uT;const{size:[t,i],trays:[s,r]=[0,0]}=Bn[n],a=bm.has(n)?0:.08,o=e.getSize(new L),l=e.getCenter(new L),c=(t-s-r-a)/o.x,h=(i-a)/o.z,u=Math.min(c,h,1.35),[f,d,p]=bm.has(n)?[c,1,h]:[u,u,u];return{sx:f,sy:d,sz:p,x:(s-r)/2-l.x*f,z:-l.z*p}}const nx=(n,e)=>n.scale(e.sx,e.sy,e.sz).translate(e.x,0,e.z);function ix(n){if(cT.has(n))return[];const{size:[e,t],ports:i=[],trays:s=[0,0]}=Bn[n],r=[oe(e-.02,.04,t-.02,0,.02,0,lT)];for(let a=0;a<e;a++)for(let o=0;o<t;o++){const l=new Le(oT).multiplyScalar(.88+Gt(a,o,e)*.24).getHex();r.push(oe(.93,.05,.93,a-(e-1)/2,.041,o-(t-1)/2,l,"stone"))}for(const a of i){if(!s[a.side===Wi?0:1])continue;const o=a.x-(e-1)/2,l=a.z-(t-1)/2;r.push(oe(.9,.1,.9,o,.09,l,10119740),oe(.78,.03,.78,o,.145,l,Va(a),"cloth"));for(const c of[-.41,.41])for(const h of[-.41,.41])r.push(oe(.1,.13,.1,o+c,.11,l+h,7292966))}return r}function fT(n,e){return e.computeBoundingBox(),mt([nx(e,tx(n,e.boundingBox)),...ix(n)])}function wm(n,e,t,i){const s=[...Ha(n*.9,.17,14,.09),ct(n*.84,n*.9,.2,0,.1,0,In,16),ct(n*.66,n*.8,e*.74,0,e*.4,0,jn,14,"clay")],r=7,a=e*1.02/r;for(let u=0;u<r;u++){const f=u/(r-1),d=n*.92*Math.sqrt(1-(f*.86)**2.4);s.push(...od(d,.2+a*(u+.5),Math.max(7,Math.round(d*13)),a,.2,t,u%2*.5,u<3?.5:0))}const o=.2+e*1.02,l=n*.86;s.push($e(n*.6,0,o-n*.3,0,t,1,.62,1,"clay"),ct(.16,.24,.5,0,o+.16,0,ur,10,"clay"),ct(.23,.2,.12,0,o+.43,0,In,10),ct(.14,.14,.02,0,o+.495,0,jn,10));const c=n*.42,h=.2+a*1.3;s.push(K(new wn(c,.085,7,16,Math.PI).scale(1,1.05,1).translate(0,h-a*.6,l),Fn),oe(c*2.3,.13,.26,0,.24,l,Fn)),s.push(K(new El(c,14,0,Math.PI).translate(0,h-a*.6,l-.05),jn,"plain"),...zr(c*.42,a*1.5,0,.26,l-.02),...zr(c*.3,a*.9,-c*.5,.26,l),...zr(c*.3,a*.8,c*.52,.26,l));for(const u of[-.5,.45])s.push(oe(c*.32,.12,.07,u*c,h-a*.6+c*.76,l+.04,Et,"plain"));return[...s,...Gn(0,.2+a*4.35,n*.74,n*.15,n*.24,i,t===oi?st:jn)]}const zo=(n,e)=>[oe(.13,.05,.26,0,.35,.22,e,"metal").rotateY(n),K(new dt(.19,.19,.05,3).translate(0,.35,.42),e,"metal").rotateY(n)],Sc=n=>[...or(.5,.5,.26,.17),pe(1.18,.13,1.18,0,.21,0,he),ct(.54,.54,.07,0,.3,0,Ge,20),bi(.53,.035,0,.31,0,Ht),...oa([-.5,.5].flatMap(e=>[-.5,.5].map(t=>[e,.29,t])),.05),...n],Em=(n,e,t,i=3)=>Array.from({length:i},(s,r)=>{const a=1-r/(i+.6);return K(new dt(.62*a,.74*a,.24,4,1).rotateY(Math.PI/4).scale(n,1,e).translate(0,t+r*.19,0),r%2?13610602:14729854,"straw")});function dT(n,e,t){const i=new L(...n),s=new L(...e).sub(i);return new dt(t*.86,t,s.length()*1.25,9).translate(0,s.length()/2,0).applyQuaternion(new ys().setFromUnitVectors(new L(0,1,0),s.normalize())).translate(...n)}const $u=(n,e,t,i,s=.4)=>$e(n,e,t,i,Ni,1,s,1),pT=(n,e,t=0)=>[$e(.19,n,t+.16,e,Ht,1,.95,.85,"cloth"),cs(.09,.14,n,t+.38,e,Ht,8,"cloth").rotateX(0),bi(.055,.02,n,t+.33,e,Vi,"cloth")],mT={clayPile:()=>[ct(1,1.08,.12,0,.06,0,Ni,18),...Ha(.98,.17,13,.1),$u(.55,.05,.12,0,.25),...Ke([-.72,.1,-.5],[-.95,1.05,-.62],.035,Ge),pe(.24,.3,.05,-.68,.16,-.47,rt).rotateX(0)],oven:()=>wm(1,1.35,ur,.38),mudWheel:()=>[...Cn(1.9,.12,1.7,0,.07,0,6),...[-1,1].flatMap(n=>[...Ke([-.82,.1,n*.72],[.06,1.62,n*.72],.085,he),...Ke([.82,.1,n*.72],[-.06,1.62,n*.72],.085,he),pe(1.1,.1,.1,0,.62,n*.72,Ce),...xc(0,1.5,n*.72),...rn(.11,0,1.68,n*.72)]),pe(1.3,.07,.4,-.85,1.92,0,Ge),pe(1.3,.17,.06,-.85,1.99,.2,Ce),pe(1.3,.17,.06,-.85,1.99,-.2,Ce),oe(1.2,.05,.3,-.85,1.97,0,Ni),...Ke([-1.3,.1,0],[-1.3,1.9,0],.07,he)],press:()=>[...is(1.9,1.5,.3),...[-.76,.76].flatMap(n=>[pe(.26,2.1,.32,n,1.3,0,he),oe(.3,.09,.36,n,.85,0,rt),oe(.3,.09,.36,n,1.75,0,rt),...oa([[n,.85,.2],[n,1.75,.2]],.045)]),pe(1.96,.34,.5,0,2.3,0,Ce),...rn(.3,-.5,2.3,0).map(n=>n),...[0,1,2,3,4].map(n=>bi(.13,.04,0,1.55+n*.13,0,rt)),ct(.12,.12,.9,0,1.75,0,Fn),pe(1.1,.24,.86,0,1.28,0,Ce),...[-.4,-.2,0,.2,.4].map(n=>oe(.17,.13,.08,n,1.12,.38,Et,"plain")),...Gn(0,1.48,.42,.13,.22,.4),...ko(1.14,.34,.94,.4),oe(1.04,.1,.84,0,.58,0,Ni),...[-.4,-.2,0,.2,.4].map(n=>oe(.17,.12,.08,n,.8,.44,Et,"plain")),K(new dt(.62,.26,.5,4,1).rotateY(Math.PI/4).translate(0,2.7,0),Ge),$u(.42,0,2.94,0,.45)],bellows:()=>[...Cn(1.1,.1,1.3,0,.32,0,4),...or(.45,.56,.32,.15),...[0,1,2,3].map(n=>bi(.44,.1,0,.47+n*.13,-.05,n%2?11025456:Vi,"cloth")),ct(.44,.44,.5,0,.66,-.05,8006178,16,"cloth"),$e(.42,0,1.02,-.05,14256742,1.08,.72,1,"clay"),...[-1,1].map(n=>$e(.17,n*.3,.98,.24,14715504,1,.9,.9,"clay")),...Gn(0,1.17,.24,.085,.13,-.3),bi(.42,.03,0,1,-.05,Ht),K(new dt(.07,.15,.55,12).rotateX(Math.PI/2).translate(0,.92,.62),rt),K(new wn(.085,.03,6,14).translate(0,.92,.9),st),...Ke([-.4,1.28,-.35],[.4,1.28,-.35],.045,Ge)],dredge:()=>[...[-.88,-.44,0,.44,.88].flatMap(n=>Ke([-1.5,.22,n],[1.42,.22,n],.21,n%.88?Ce:Ge)),...[-1,.9].map(n=>pe(.16,.09,2.1,n,.46,0,he)),...[-1,.9].flatMap(n=>[-.66,.66].map(e=>K(new wn(.24,.035,5,12).rotateY(Math.PI/2).translate(n+.14,.24,e),Ht))),...Cn(1.1,.9,1,-.8,.92,0,5,[Ce,he,Ge]),oe(.36,.55,.05,-.8,.82,.52,jn),...CE(Em(1.05,1.05,0,3),-.8,1.48,0),...[-1,1].flatMap(n=>[...Ke([.1,.45,n*.55],[1.12,1.45,n*.55],.075,he),...Ke([1.35,.4,n*.55],[1.08,1.45,n*.55],.075,he),...xc(1.1,1.3,n*.55,.26)]),...Ke([-.1,.4,-.8],[-.1,2.3,-.8],.05,he),...lr([-.1,2.25,-.8],[1.1,1.55,-.6],5),ss(.17,.2,.75,Is,.42)],walkway:()=>[...[-.6,-.2,.2,.6].flatMap((n,e)=>[pe(1.48,.06,.5,0,.035,n*1.3,e%2?Ge:Ce)]),oe(1.04,.022,2.08,0,.078,0,Vi),...[-1,1].map(n=>oe(.07,.026,2.08,n*.47,.08,0,st,"cloth")),...[-.66,0,.66].map(n=>K(new ha(.27,.42,3).rotateX(Math.PI/2).scale(1,.05,1).translate(0,.095,n),st,"cloth"))],cart:()=>[...ko(1.1,.34,1.3,.42),Ut(.06,1.42,0,.32,0,he,8),...[-.64,.64].flatMap(n=>[Ut(.32,.09,n,.32,0,Ce,16),K(new wn(.31,.035,6,18).rotateY(Math.PI/2).translate(n,.32,0),he),Ut(.09,.15,n,.32,0,rt),oe(.1,.56,.07,n,.32,0,Ge),oe(.1,.07,.56,n,.32,0,Ge)]),...[-.42,.42].flatMap(n=>Ke([n,.52,.58],[n,.95,1.2],.04,Ge)),...Ke([-.5,.95,1.2],[.5,.95,1.2],.04,Ce),...[-.28,.28].map(n=>Ut(.052,.2,n,.95,1.2,Ht,8)),...Gn(0,.64,-.7,.09,.17,-.2).map(n=>n.translate(0,0,.7).rotateY(Math.PI).translate(0,0,-.7))],loader:()=>[ct(.4,.5,.2,0,.1,0,In,10),...Ha(.4,.12,9,.08),...Ke([0,.1,0],[0,1.58,0],.13,he),...rn(.13,0,.55,0,4),Ut(.12,.14,0,1.55,0,rt),...[0,2.1,4.2].map(n=>Si([Math.cos(n)*.36,.16,Math.sin(n)*.36],[0,.85,0],.07,Ce))],store:()=>[...is(3.44,3.44,.2),...Cn(3,.06,3,0,.2,0,8),pe(2.8,.42,.18,0,.42,-1.52,Fn),...[-1.52,1.52].map(n=>pe(.18,.42,.9,n,.42,-1.05,Fn)),...Gc(1.5,1.5,2.5,.12,Ce),...[-1,1].flatMap(n=>[pe(3.4,.16,.14,0,2.5,n*1.5,he),pe(.14,.16,3.4,n*1.5,2.52,0,he)]),...Em(3.35,3.35,2.7,4),cs(.2,.34,0,3.55,0,st,8,"metal"),pe(1.3,.42,.08,0,2.2,1.6,Ge),oe(.4,.22,.08,0,2.2,1.65,ur,"brick"),Qn([-.5,2.5,1.55],[-.5,2.4,1.6]),Qn([.5,2.5,1.55],[.5,2.4,1.6]),...lr([-1.5,2.4,1.62],[-.65,2.4,1.62],3),...lr([.65,2.4,1.62],[1.5,2.4,1.62],3)],quay:()=>[...Array.from({length:9},(n,e)=>pe(2.06+Gt(e)*.08,.1,.36,(Gt(e,3)-.5)*.05,.47,-1.2+e*.4,[Ce,Ge,Ce,he][e%4])),...[-.8,.8].map(n=>pe(.14,.14,3.5,n,.36,.4,he)),...[-.98,.98].flatMap(n=>[-1.1,.4,1.9].flatMap(e=>[...Ke([n,-.3,e],[n,1.05,e],.11,he),...rn(.11,n,.72,e)])),...[-1.1,.4].flatMap(n=>[Qn([-.98,.9,n],[-.98,.72,n+.75],.035),Qn([-.98,.72,n+.75],[-.98,.9,n+1.5],.035)]),...Ke([-.98,1,-1.1],[-.98,2.75,-1.1],.06,he),K(new zn(.8,.52,.04,6,1,1).translate(-.55,2.4,-1.1),oi,"cloth"),...Pu(.18,-.55,2.4,-1.06),ss(.2,.72,-.8,Is,.52),ss(.15,.42,-.95,oi,.52),...pT(.75,.1,.5)],merger:()=>Sc(zo(0,st)),splitter:()=>Sc([...zo(-Math.PI/2,st),...zo(0,st),...zo(Math.PI/2,st)]),sorter:()=>Sc([...Ke([-.42,.25,-.42],[-.42,1.2,-.42],.045,he),...Ke([.42,.25,-.42],[.42,1.2,-.42],.045,he),pe(1.05,.34,.08,0,1.2,-.42,Ge),...[Fn,oi,st].map((n,e)=>oe(.22,.19,.07,(e-1)*.3,1.2,-.36,n)),...zo(0,st)]),stacker:()=>Sc([...[-.46,.46].flatMap(n=>[...Ke([n,.25,-.2],[n,1.38,-.2],.05,Ce),...Ke([n,.25,.2],[n,1.38,.2],.05,Ce)]),pe(1.12,.11,.6,0,1.4,0,he),Ut(.1,.5,0,1.52,0,rt),Qn([0,1.5,.1],[0,1.2,.1])]),shaft:()=>[pe(.4,.12,.4,0,.06,0,In),...Ke([0,.1,0],[0,.68,0],.075,he),...rn(.08,0,.5,0),pe(.3,.2,.28,0,.77,0,Ce),...[-1,1].map(n=>an(.09,.05,0,.78,n*.15,rt)),oe(.32,.04,.3,0,.89,0,rt)],gearbox:()=>[pe(.6,.12,.6,0,.06,0,In),...Cn(.52,.72,.52,0,.48,0,3,[Ce,Ge,Ce]),pe(.62,.1,.62,0,.88,0,he),...[-1,1].flatMap(n=>[-1,1].map(e=>pe(.09,.76,.09,n*.26,.48,e*.26,he))),...vh(.17,8,.05,st).map(n=>n.translate(-.05,.55,.28)),...vh(.09,6,.05,rt).map(n=>n.translate(.15,.35,.28)),...Gn(0,1,.1,.075,.11,-.25)],crank:()=>[...is(.9,.7,.14),...[-.32,.32].flatMap(n=>[pe(.14,.86,.34,n,.5,0,he),Ut(.12,.17,n,.8,0,rt),Si([n,.12,.3],[n,.6,.12],.08,Ce)]),Ut(.17,.5,0,.8,0,Ce),...[-.12,-.04,.04,.12].map(n=>Ut(.195,.06,n,.8,0,Ht,12))],treadwheel:()=>[...Cn(2.6,.13,1.6,0,.07,0,8),...[-1,1].flatMap(n=>[...Ke([-1.12,.1,n*.76],[.07,1.75,n*.76],.1,he),...Ke([1.12,.1,n*.76],[-.07,1.75,n*.76],.1,he),...rn(.13,0,1.78,n*.76),...xc(0,1.6,n*.76)]),...Ke([1.15,.12,.66],[1.2,2.75,.5],.05,he),...Ke([1.2,2.7,.5],[.7,2.95,0],.035,Ge),Qn([.72,2.94,0],[.72,2.68,0],.014),$e(.16,.72,2.58,0,14922083,1,.34,1,"clay")],cogs:()=>[...is(.9,.6,.12),...[-.35,.35].flatMap(n=>[pe(.12,.86,.26,n,.52,-.16,he),...rn(.11,n,.75,-.16,2)]),pe(.86,.1,.14,0,.75,-.2,Ce)],waterWheel:()=>[...is(2.7,1.9,.16),oe(2.2,.06,1,0,.17,0,Cu),...[-1,1].flatMap(n=>[...Ke([-1.04,.1,n*.84],[.06,1.86,n*.84],.1,he),...Ke([1.04,.1,n*.84],[-.06,1.86,n*.84],.1,he),pe(1.2,.11,.1,0,.75,n*.84,Ce),...rn(.13,0,1.92,n*.84),...xc(0,1.7,n*.84)]),$e(.13,.78,.24,.3,st,1.35,.8,1,"clay"),$e(.085,.92,.38,.3,st,1,1,1,"clay"),cs(.035,.1,0,0,0,Is,6).rotateZ(-Math.PI/2).translate(1.03,.37,.3)],polishStone:()=>[...or(.45,.32,.58,.15),...Cn(1.2,.1,.9,0,.61,0,4),pe(.95,.08,.08,0,.25,.32,Ce),$e(.42,-.06,.74,0,In,1.05,.42,.8),$e(.33,-.06,.85,0,Fn,1,.22,.75),ss(.12,.47,-.25,oi,.66),oe(.24,.05,.2,.42,.68,.25,Et).rotateY(.1)],polishWheel:()=>[...is(1.8,1.1,.16),...ko(1.5,.3,.8,.22),oe(1.4,.05,.72,0,.42,0,Cu),...[-1,1].flatMap(n=>[pe(.2,1.06,.16,0,.66,n*.5,he),Si([.5,.2,n*.5],[0,.85,n*.5],.09,Ce),an(.15,.18,0,1.1,n*.5,rt)]),...[-.62,-.72].map((n,e)=>$e(.05,n,.5+e*.05,.1,Et))],scribe:()=>[...or(.65,.34,.65,.13),...Cn(1.6,.1,.95,0,.7,0,5),pe(1.2,.09,.09,0,.3,0,Ce),pe(.5,.12,.4,-.12,.81,.02,Fn,"clay"),...Array.from({length:9},(n,e)=>cs(.022,.09,0,0,0,jn,3,"plain").rotateX(e%2?Math.PI/2:1.2).rotateY(e).translate(-.28+e%3*.15,.875,-.09+Math.floor(e/3)*.1)),ss(.09,.58,-.2,oi,.75),...Ke([.58,.85,-.2],[.68,1.18,-.28],.018,Ge),...[0,1,2].map(n=>pe(.34,.07,.26,-.58,.79+n*.075,-.24,n%2?Fn:ur,"clay")),...Ke([-.3,.32,.75],[.3,.32,.75],.17,Ge),...Gn(.48,.86,.25,.05,.075,-.4)],glazeKiln:()=>[...wm(1.2,1.6,oi,-.12),...[0,1,2,3,4,5,6].flatMap(n=>{const e=.9+n*.75;return Pu(.16,0,0,0).map(t=>t.translate(0,1.02,1.12).rotateY(e))})],sealPress:()=>[...is(1.8,1.4,.3),...[-.78,.78].flatMap(n=>[pe(.24,1.9,.52,n,1.2,0,Ce),oe(.28,.1,.56,n,.7,0,rt),oe(.28,.1,.56,n,1.6,0,rt),Ut(.17,.3,n,1.15,0,rt)]),pe(1.94,.26,.74,0,2.18,0,he),...Pu(.2,0,2.2,.38),...Cn(1.2,.16,1.1,0,.55,0,5),...or(.5,.45,.5,.12),...[-1,1].flatMap(n=>[$e(.13,n*.78,2.4,0,st,1,1,1,"metal")])],coffer:()=>[...Cn(1.06,.46,.66,0,.29,0,5,[Ce,he]),Ut(.35,1.08,0,.55,0,Ce,16),...[-.44,0,.44].flatMap(n=>[Ut(.37,.09,n,.55,0,st,16),oe(.09,.5,.72,n,.29,0,st)]),...[-1,1].flatMap(n=>[-1,1].map(e=>$e(.08,n*.48,.05,e*.28,rt))),oe(.24,.26,.08,0,.5,.39,rt),$e(.035,0,.53,.44,jn,1,1,.5),oe(.03,.09,.02,0,.47,.435,jn),...[[.42,.36],[-.3,.38]].map(([n,e])=>ct(.06,.06,.025,n,.02,e,st,10))],sieve:()=>[...Gc(.6,.42,.62,.07),...ko(1.4,.2,1.06,.6),...Array.from({length:6},(n,e)=>Ut(.013,1.3,0,.66,(e-2.5)*.16,Ht,5)),...Array.from({length:8},(n,e)=>an(.013,.96,(e-3.5)*.16,.66,0,Ht,5)),ss(.15,0,.12,st,.02),...[0,1,2,3].map(n=>$e(.035,.24+n*.05,.03,.2-n%2*.12,st))],crucible:()=>[...od(1,.13,13,.24,.32,ur),...od(.93,.36,12,.22,.26,ur,.5),ct(.72,.78,.4,0,.22,0,jn,14),...[0,1,2,3,4,5,6].flatMap(n=>zr(.13,.4,Math.cos(n*.9)*.76,.34,Math.sin(n*.9)*.76)),K(new Ws([[.01,0],[.45,.02],[.66,.3],[.7,.62],[.78,.72],[.74,.8],[.62,.74],[.6,.6]].map(([n,e])=>new ne(n,e)),18).translate(0,.46,0),5917252,"metal"),ct(.63,.63,.05,0,1.13,0,st,18),...[[.2,.1,.12],[-.24,.16,.09],[0,-.26,.1]].map(([n,e,t])=>$e(t,n,1.15,e,st,1,.6,1)),...Gn(0,.94,.68,.11,.2,.3),...[-1,1].map(n=>K(new wn(.16,.045,6,12).translate(n*.86,1,0),rt))],cradle:()=>[...ko(1.9,.4,1,.55),...[-.7,.7].flatMap(n=>[K(new wn(.6,.075,6,16,Math.PI).rotateY(Math.PI/2).rotateX(Math.PI).translate(n,.67,0),he),pe(.12,.5,.9,n,.42,0,Ce)]),K(new dt(.48,.22,.42,4).rotateY(Math.PI/4).translate(-.5,1.24,0),Ge),$u(.32,-.5,1.45,0,.4),...Ke([.8,.8,-.42],[.8,1.55,-.42],.04,Ge),ss(.19,1.13,.36,st),...Gn(.25,.8,.54,.08,.15,-.35)],table:()=>[...or(.7,.45,.8,.14),...Cn(1.7,.1,1.15,0,.84,0,6),pe(1.5,.09,.09,0,.35,0,Ce),oe(1.05,.02,.8,-.15,.905,0,Et),...[-1,1].map(n=>an(.045,.82,-.15+n*.53,.93,0,Et,8)),...[0,1,2,3].map(n=>ct(.24-n*.055,.26-n*.055,.15,-.15+n*.012,.99+n*.15,0,n%2?Fn:ur,10,"clay")),...lr([-.12,1.75,0],[-.02,1.7,0],1),ss(.07,.6,-.3,oi,.89),...Ke([.45,.93,.35],[.75,.93,-.05],.025,Ge)],chisel:()=>[...is(1.3,.8,.26),pe(1.1,.24,.6,0,.38,0,In),pe(.72,.42,.5,-.15,.72,0,Fn),...Gn(-.15,.78,.26,.09,.15,-.5),oe(.2,.04,.03,-.15,.62,.255,jn,"plain"),Si([.3,.7,.08],[.52,1.08,.08],.06,rt),...Ke([.42,.55,-.2],[.62,.55,.28],.035,Ge),Ut(.1,.28,.62,.58,.28,he,10),...[0,1,2,3].map(n=>oe(.09,.06,.08,.3+Gt(n)*.3,.52,.12-n*.1,Fn))],lift:()=>[...is(1.7,1.7,.2),...Gc(.68,.68,4.2,.085,he,!1),...[1.3,2.6,3.9].flatMap(n=>[-1,1].flatMap(e=>[pe(1.5,.1,.09,0,n,e*.68,Ce),pe(.09,.1,1.5,e*.68,n,0,Ce),...rn(.095,e*.69,n,.69,2),...rn(.095,e*.69,n,-.69,2)])),...[.3,1.6,2.9].flatMap((n,e)=>[-1,1].map(t=>Si([(e%2?1:-1)*.68,n,t*.68],[(e%2?-1:1)*.68,n+.95,t*.68],.07,Ge))),...Cn(1.7,.13,1.7,0,4.28,0,5),Ut(.26,.16,0,4.62,0,Ce,16),Ut(.29,.05,.1,4.62,0,rt,16),Ut(.29,.05,-.1,4.62,0,rt,16),...[-.24,.24].map(n=>pe(.1,.5,.2,n,4.55,0,he)),Qn([0,4.6,.26],[0,.95,.26],.03),Qn([0,4.6,-.26],[0,.3,-.26],.03),...Cn(1,.09,1,0,.42,0,4),...[-.44,.44].flatMap(n=>[Qn([n,.44,.44],[0,.98,.26],.02),Qn([n,.44,-.44],[0,.98,.26],.02)]),...lr([-.75,4.2,.78],[.75,4.2,.78],5)],awning:()=>[...[-1.2,1.2].flatMap(n=>[...Ke([n,0,-1],[n,2.45,-1],.065,he),...Ke([n,0,1],[n,2.1,1],.065,he),...rn(.07,n,1.95,1),...rn(.07,n,2.3,-1),$e(.09,n,2.52,-1,st,1,1,1,"metal")]),...[0,1,2,3,4].flatMap(n=>{const e=(n-2)*.55,t=n%2?Et:Vi;return[...[0,1,2,3].map(i=>{const s=[2.44,2.24,2.13,2.11][i],r=[2.24,2.13,2.11,2.1][i];return K(new zn(.55,.035,.62).rotateX(Math.atan2(s-r,.6)).translate(e,(s+r)/2,-.9+i*.6),t,"cloth")}),K(new dt(.275,.275,.03,12,1,!1,0,Math.PI).rotateZ(-Math.PI/2).rotateY(-Math.PI/2).rotateZ(0).translate(e,2.09,1.2),t,"cloth")]}),...Cn(1.9,.1,.8,0,.34,0,6),...or(.82,.3,.32,.12),oe(1.7,.1,.68,.05,.43,0,Et),$e(.24,-.72,.56,0,RE,.8,.5,1.2),ss(.15,1,.62,oi)],hearth:()=>[...Ha(.7,.2,11,.13),ct(.62,.66,.12,0,.06,0,jn,14),...[0,1,2].flatMap(n=>Ke([Math.cos(n*2.1)*.5,.18,Math.sin(n*2.1)*.5],[-Math.cos(n*2.1)*.35,.26,-Math.sin(n*2.1)*.35],.075,he)),...zr(.2,.42,0,.24,0),...zr(.14,.32,.24,.22,.12),...zr(.14,.3,-.22,.22,.14),...[.5,2.6,4.7].flatMap(n=>Ke([Math.cos(n)*.76,.05,Math.sin(n)*.76],[Math.cos(n)*-.08,1.78,Math.sin(n)*-.08],.045,he)),...rn(.09,0,1.6,0),Qn([0,1.6,0],[0,1.18,0]),K(new Ws([[.01,0],[.26,.02],[.41,.2],[.36,.38],[.43,.43],[.4,.46],[.33,.4]].map(([n,e])=>new ne(n,e)),16).translate(0,.72,0),4865080,"metal"),ct(.35,.35,.03,0,1.12,0,Is,16),...[[.12,.08],[-.14,.05],[.02,-.16]].map(([n,e])=>$e(.07,n,1.15,e,15311434,1,.7,1)),...Ke([.1,1.05,.1],[.42,1.6,.25],.025,Ge)],jar:()=>[...Ha(.34,.12,8,.07),ct(.36,.4,.14,0,.07,0,In,12),ss(.42,0,0,Is,.14),ct(.17,.17,.02,0,.96,0,Cu),...[-1,1].map(n=>K(new wn(.12,.035,6,12).translate(n*.32,.78,0),Is,"clay")),...Ke([.05,.9,0],[.24,1.3,.05],.022,Ge),$e(.06,.02,.98,.02,Ge,1,.6,1)],drum:()=>[K(new Ws([[.42,0],[.5,.1],[.56,.45],[.6,.86]].map(([n,e])=>new ne(n,e)),20).translate(0,.06,0),Vi,"cloth"),ct(.4,.44,.1,0,.05,0,he,16),bi(.6,.05,0,.88,0,Ht),bi(.47,.045,0,.13,0,Ht),ct(.59,.59,.07,0,.91,0,Et,20,"fur"),...Array.from({length:16},(n,e)=>{const t=e/16*Math.PI*2,i=(e+(e%2?1:-1))/16*Math.PI*2;return Qn([Math.cos(t)*.62,.86,Math.sin(t)*.62],[Math.cos(i)*.5,.15,Math.sin(i)*.5],.017)}),...Ke([-.42,1,-.1],[.24,1,.2],.03,Ge),$e(.085,.26,1,.21,Vi),...Ke([-.3,1.05,.28],[.3,1.02,-.22],.03,Ge),$e(.085,.32,1.02,-.24,Vi),...Gn(0,.6,.54,.09,.16,.2)],goat:()=>[$e(.36,0,.72,0,Et,.9,.9,1.35,"fur"),$e(.2,0,.92,-.22,Et,1.2,.8,1.2,"fur"),...[-.17,.17].flatMap(n=>[-.3,.3].flatMap(e=>[ct(.075,.05,.4,n,.3,e,Et,8,"fur"),ct(.06,.07,.12,n,.06,e,jn,8)])),ct(.15,.2,.36,0,0,0,Et,10,"fur").rotateX(.5).translate(0,.98,.42),$e(.19,0,1.16,.55,Et,.9,1,1.2,"fur"),$e(.12,0,1.08,.76,Ge,1.05,.8,1,"plain"),...[-.04,.04].map(n=>$e(.018,n,1.12,.87,jn)),...Gn(0,1.25,.7,.075,.09,-.35),...[-.1,.02].map(n=>K(new dt(.01,.01,.3,5).rotateZ(1.2+n).translate(.16,1.02+n*.3,.84),st,"straw")),...[-1,1].flatMap(n=>[...[0,1,2,3,4].map(e=>{const t=i=>[n*(.08+i*.045),1.3+Math.sin(i*.62)*.2,.5-i*.075];return K(dT(t(e),t(e+1),.062-e*.01),he)}),$e(.09,n*.25,1.17,.46,Ge,1.5,.45,.8,"fur")]),cs(.075,.26,0,0,0,Et,8,"fur").rotateX(Math.PI).translate(0,.88,.74),bi(.2,.03,0,.98,.42,Vi,"cloth"),$e(.07,0,.86,.6,st,1,1.1,1,"metal"),$e(.1,0,.92,-.5,Et,.8,1.2,1,"fur")],horn:()=>[...is(1.1,1.1,.2),...[-.22,.22].flatMap(n=>[...Ke([n,.15,.1],[-n*.5,1.28,.02],.065,he)]),...rn(.11,0,1.08,.04),...Array.from({length:12},(n,e)=>{const t=e*.21,i=.07+e*.019;return K(new dt(i+.01,i,.2,12).rotateX(Math.PI/2-Math.cos(t)*.9).translate(0,1+Math.sin(t)*.62,-.72+e*.122),e%4===3?st:Ge,e%4===3?"metal":"plain")}),K(new dt(.4,.26,.26,16).rotateX(Math.PI/2+.62).translate(0,1.4,.75),st),K(new wn(.4,.045,6,18).rotateX(.62).translate(0,1.325,.856),rt),K(new El(.37,18).rotateX(.62).translate(0,1.32,.865),jn),...lr([-.02,1.3,-.5],[.02,1.42,.3],3)],flinger:()=>[...Cn(1.5,.12,1.5,0,.18,0,5),...or(.62,.62,.2,.2),...Ke([0,.2,-.5],[0,.86,-.5],.17,Ce),...rn(.18,0,.7,-.5),...[0,1,2,3,4].map(n=>{const e=[.9,.86,.76,.62,.5,.42],t=-.72+n*.29;return Si([0,e[n],t],[0,e[n+1],t+.31],.15-n*.008,n%2?Ce:he)}),K(new dt(.42,.3,.2,14,1).translate(0,.5,.74),Ht,"straw"),bi(.42,.045,0,.6,.74,Ht),...[.32,.2,.09].map((n,e)=>ct(n,n,.012,0,.606+e*.008,.74,e%2?Et:Vi,16)),...[-.8,-.3,.3,.8].map(n=>K(new Ti(.24,.75).rotateX(-.5).translate(0,.3,-.12).rotateX(-.5).rotateZ(n).translate(0,.86,-.66),H1)),Qn([-.6,.24,.3],[0,.6,.4]),Qn([.6,.24,.3],[0,.6,.4])],catapult:()=>[...[-.5,.5].map(n=>pe(.2,.22,2.4,n,.46,0,Ce)),...[-.95,0,.95].map(n=>pe(1.2,.15,.2,0,.46,n,he)),...[-.68,.68].flatMap(n=>[-.8,.8].flatMap(e=>[Ut(.38,.11,n,.38,e,Ce,16),K(new wn(.36,.045,6,18).rotateY(Math.PI/2).translate(n,.38,e),he),Ut(.1,.17,n,.38,e,rt),oe(.13,.64,.09,n,.38,e,Ge),oe(.13,.09,.64,n,.38,e,Ge)])),...[-.5,.5].flatMap(n=>[pe(.17,1.25,.24,n,1.1,-.2,he),Si([n,.55,.65],[n,1.45,-.12],.11,Ce),...oa([[n*1.2,1.5,-.2],[n*1.2,.7,-.2]],.05)]),Ut(.12,1.24,0,1.68,-.2,Ce),...[-.18,-.06,.06,.18].map(n=>Ut(.17,.09,n,1.68,-.2,Ht,12)),...[-.3,-.18,.18,.3].map(n=>Ut(.13,.08,n,.75,-.6,Ht,12)),...Gn(0,.6,1.1,.13,.26,.5)],trebuchet:()=>[...[-.95,0,.95].map(n=>pe(2.4,.2,.26,0,.12,n,Ce)),...[-.8,.8].flatMap(n=>[pe(.26,.22,3,n,.18,0,he),...Ke([n,.2,-1.25],[n,3.12,.06],.13,Ce),...Ke([n,.2,1.25],[n,3.12,-.06],.13,Ce),pe(.12,.13,1.35,n,1.5,0,he),Si([n*1.35,.2,0],[n,1.5,0],.11,Ge),...rn(.17,n,3,0,4),Ut(.16,.2,n,3,0,rt)]),Ut(.1,1.9,0,3,0,he,10),...lr([-.8,2.75,.1],[.8,2.75,.1],5),...[0,1,2].map(n=>$e(.19,-.35+n*.36,.38,-1.05,In)),$e(.19,-.17,.66,-1.05,Fn)],storks:()=>[...Ha(1,.2,13,.12),ct(.95,1.05,.16,0,.08,0,In,14),...Ke([0,.1,0],[.04,2.95,0],.22,he),...rn(.21,.02,1.9,0,5),...[.6,2.7,4.8].map(n=>Si([Math.cos(n)*.75,.15,Math.sin(n)*.75],[0,1.2,0],.11,Ce)),...Array.from({length:6},(n,e)=>oe(.6,.06,.09,0,.75+e*.36,.2,Ge)),ct(.8,.5,.2,0,2.95,0,Ce,16),...[0,1,2].map(n=>bi(.68+n*.05,.11,0,3.04+n*.12,0,13280867,"straw")),...Array.from({length:14},(n,e)=>{const t=e*.45;return Si([Math.cos(t)*.6,3.05+Gt(e)*.2,Math.sin(t)*.6],[Math.cos(t+.7)*.98,3.12+Gt(e,2)*.3,Math.sin(t+.7)*.98],.035,e%2?Ge:he)}),...[-.3,.32].flatMap((n,e)=>{const t=3.46+e*.08;return[$e(.22,n,t,0,Et,.85,.85,1.5,"fur"),$e(.16,n,t-.02,-.26,jn,.9,.6,1.3),ct(.045,.07,.42,n,t+.26,.24,Et,8,"fur"),$e(.105,n,t+.5,.27,Et,1,1,1.1,"fur"),cs(.045,.42,0,0,0,Bc,7,"plain").rotateX(Math.PI/2+.12).translate(n,t+.47,.56),...Gn(n,t+.55,.33,.04,.06,e?.4:-.4)]}),...[0,1].map(n=>$e(.1,-.05+n*.16,3.28,.35,Et,.85,1.15,.85,"plain"))]},sx=n=>{const{size:[e,t]}=Bn[n];return mt(bs(n)?[oe(e,.06,t,0,.03,0,In),...[-1,1].flatMap(i=>[-1,1].map(s=>oe(.4,.3,.4,i*(e/2-.2),.15,s*(t/2-.2),st,"stone")))]:mT[n]())},Tm=new Map;function x0(n){let e=Tm.get(n);if(!e){const t=sx(n),i=ax(n),s=new er;t.computeBoundingBox(),s.copy(t.boundingBox),i&&!i.swing&&(i.geo.computeBoundingBox(),s.union(i.geo.boundingBox.clone().translate(new L(...i.at)))),Tm.set(n,e=tx(n,s))}return e}const gT=n=>mt([nx(sx(n),x0(n)),...ix(n)]);function rx(n){const e=ax(n),t=x0(n);return e?{...e,geo:e.geo.scale(t.sx,t.sy,t.sz),at:[e.at[0]*t.sx+t.x,e.at[1]*t.sy,e.at[2]*t.sz+t.z]}:null}function ax(n){const e=(t,i,s,r,a,o)=>({geo:mt(t),at:i,axis:s,rate:r,by:a,swing:o});switch(n){case"mudWheel":return e(Lu(1.35,.9,8,Ce,!0),[0,1.5,0],"z",1.2,"on");case"waterWheel":return e(Lu(1.6,1.2,12),[0,1.7,0],"z",.9,"always");case"treadwheel":return e(Lu(1.45,1.1,16,Ge),[0,1.6,0],"z",2,"on");case"dredge":return e([an(.35,.9,0,0,0,he),an(.12,1.2,0,0,0,rt),...[0,1,2,3,4,5].flatMap(t=>[pe(.36,.42,.8,0,.62,0,Ge).rotateZ(t*1.05),...[-.28,0,.28].map(i=>cs(.08,.24,.12,.93,i,Et,6,"plain").rotateZ(t*1.05))])],[1.1,1.3,0],"z",2.5,"speed");case"crank":return e([Ut(.055,.9,.2,0,0,rt),pe(.09,.5,.1,.6,.2,0,he),Ut(.065,.32,.77,.4,0,Ge),$e(.075,.94,.4,0,Vi)],[0,.8,0],"x",5,"on");case"cogs":return e([...vh(.42,12,.14,Ce),...vh(.22,8,.14,st).map(t=>t.translate(0,0,.2))],[0,.75,.05],"z",4,"speed");case"polishWheel":return e([an(.62,.3,0,0,0,Fn,24),an(.46,.33,0,0,0,In,20),an(.1,1.24,0,0,0,he),an(.2,.4,0,0,0,rt),...[0,1,2].map(t=>oe(.8,.09,.345,0,0,0,Ce).rotateZ(t*1.047))],[0,1.1,0],"z",5,"on");case"sealPress":return e([Ut(.36,1.14,0,0,0,AE,20),...[-.5,.5].map(t=>Ut(.4,.1,t,0,0,st,20)),...Array.from({length:24},(t,i)=>cs(.06,.2,0,0,0,Et,3,"plain").rotateZ(i%2?Math.PI/2:.4).translate((i%4-1.5)*.23,.36,0).rotateX(Math.floor(i/4)*1.05))],[0,1.15,0],"x",3,"on");case"loader":return e([pe(.13,.13,1.6,0,0,.5,Ce),...rn(.1,0,0,0),Qn([0,0,1.2],[0,-.22,1.2]),K(new dt(.25,.18,.28,12).translate(0,-.36,1.2),Ht,"straw"),bi(.25,.03,0,-.22,1.2,Ht),pe(.32,.32,.32,0,0,-.35,In),...Gn(0,.1,1.28,.07,.09,.2)],[0,1.65,0],"y",1.6,"on",1.2);case"catapult":return e([Si([0,0,.1],[0,.35,1.7],.15,Ge),...[.5,.65,.8].map(t=>an(.115,.07,0,t*.22,t,Ht,10)),K(new Ws([[.01,0],[.24,.03],[.38,.24],[.34,.26],[.2,.09],[.01,.07]].map(([t,i])=>new ne(t,i)),14).translate(0,.35,1.7),he),$e(.2,0,.55,1.7,In)],[0,.75,-.6],"x",1.2,"on",-.45);case"trebuchet":return e([Si([0,.6,-1.1],[0,-1.6,2.9],.2,Ge),...[.1,.35,.6].map(t=>pe(.25,.13,.25,0,.6-2.2*t,-1.1+4*t,he)),...Cn(.95,.85,.9,0,.2,-1.4,4,[Ce,he]),oe(1,.1,.95,0,.45,-1.4,rt),oe(1,.1,.95,0,0,-1.4,rt),...[0,1,2,3].map(t=>$e(.21,t%2*.4-.2,.68,-1.6+Math.floor(t/2)*.4,In)),...Gn(0,.25,-.93,.12,.2,.45),K(new dt(.42,.24,.24,14).translate(0,-1.6,2.9),Ht,"straw")],[0,3,0],"x",.8,"on",-.35);case"sieve":return e([oe(1.2,.08,.9,0,0,0,Ni),...[0,1,2,3,4].map(t=>$e(.12,(t-2)*.22,.04,t%2*.3-.15,t===3?st:Ni,1,.6,1))],[0,.78,0],"z",9,"on",.08);case"cradle":return e([oe(1.75,.1,.85,0,0,0,Ni),...[0,1,2,3,4,5].map(t=>$e(.13,(t-2.5)*.28,.05,t%2*.36-.18,t%3?Ni:st,1,.55,1))],[0,.85,0],"x",5,"on",.12);default:return null}}const Am=208;let Bo=null;function xT(n){if(Bo)return Bo;Bo=new Map;const e=new Jg({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});e.setSize(Am,Am,!1);const t=new xg,i=new Ii(28,1,1,300),s=new Og(16771517,2.35);s.position.set(-3,6,4),t.add(new Ug(16183524,14926988,2.1),s);const r=new $1(e,0),a=hn();r.resize();const o=da(ki*.94,ki*.94,ki*.94,13870438),l=ex(),c=new er,h=new co;for(const u of["mold","fan","crate","hopper","golem","bench","treadmill","belt",...po]){const f=new Vt,d=n(u);if(!d)continue;f.add(new et(d,a));const p=u in{mold:1,fan:1,crate:1,hopper:1,golem:1,bench:1,treadmill:1,belt:1}?null:rx(u);if(p){const x=new et(p.geo,a);x.position.set(...p.at),f.add(x)}if(u==="fan"){const x=new et(l,a);x.position.set(0,1.9,.26),f.add(x)}if(bs(u))for(const[x,g,m]of mo(u)){const _=new et(o,a);_.position.set(x*ki,(g+.5)*ki,m*ki),f.add(_)}t.add(f),c.setFromObject(f).getBoundingSphere(h),i.position.copy(h.center).add(new L(.62,.5,.95).normalize().multiplyScalar(h.radius*4.1)),i.lookAt(h.center),r.render(t,i),Bo.set(u,e.domElement.toDataURL()),t.remove(f),p?.geo.dispose()}return o.dispose(),l.dispose(),a.dispose(),r.dispose(),e.dispose(),e.forceContextLoss(),Bo}function ox(n,e){return e.ware==="clay"?Ps.clay:n==="sorter"&&e.io==="out"?e.side===mr?Ps.sorted:Ps.rest:e.io==="in"?Ps.into(Ps.takes[n]):Ps.from(Ps.gives[n])}function vT(n){const{size:[e,t],ports:i=[]}=Bn[n],s=ua[n];return[Ps.size(e,t),...new Set(i.map(r=>`${Ps.color[r.ware==="clay"?"clay":r.io]}: ${ox(n,r)}`)),...s?[Li.slots(s.slots,s.stat)]:[]].join(" · ")}const Zu=600,qu=4,Sh=24,Rm=.042,_T=.035,MT=.46,Cm=()=>{const n=new Tl([[-.12,-.36],[.12,-.36],[.12,0],[.32,0],[0,.38],[-.32,0],[-.12,0]].map(([e,t])=>new ne(e,t)));return new Wd(n).rotateX(-Math.PI/2).rotateY(Math.PI)};function yT(){const e=1024/Sh,t=document.createElement("canvas");t.width=t.height=1024;const i=t.getContext("2d");i.strokeStyle="#fff",i.lineWidth=2;for(let a=0;a<=Sh;a++)i.beginPath(),i.moveTo(a*e,0),i.lineTo(a*e,1024),i.moveTo(0,a*e),i.lineTo(1024,a*e),i.stroke();const s=i.createRadialGradient(1024/2,1024/2,1024*.12,1024/2,1024/2,1024/2);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-in",i.fillStyle=s,i.fillRect(0,0,1024,1024);const r=new ho(t);return r.anisotropy=8,r}function ST(n,e){const t=document.createElement("canvas"),i=t.getContext("2d"),s="700 44px system-ui, sans-serif";i.font=s,t.width=Math.ceil(i.measureText(n).width)+56,t.height=76,i.fillStyle=`#${e.toString(16).padStart(6,"0")}`,i.beginPath(),i.roundRect(0,0,t.width,t.height,22),i.fill(),i.font=s,i.fillStyle="#fff",i.textBaseline="middle",i.fillText(n,28,40);const r=new ho(t);return r.colorSpace=On,{map:r,ratio:t.width/t.height}}class bT{group=new Vt;chutes=new $t(oe(.74,.3,.14,0,0,0,16777215,"wood"),hn(),Zu);arrows=new $t(Cm(),new Wn({side:Vn}),Zu);cells=new $t(new Ti(.94,.94).rotateX(-Math.PI/2),new Wn({transparent:!0,opacity:.45,depthWrite:!1}),Zu);ghosts=new $t(Cm(),new Wn({side:Vn}),8);base=new et(new Ti(1,1).rotateX(-Math.PI/2),new Wn({transparent:!0,opacity:.4,depthWrite:!1}));grid=new et(new Ti(Sh,Sh).rotateX(-Math.PI/2),new Wn({map:yT(),transparent:!0,opacity:.75,depthWrite:!1}));labels=[];textures=new Map;o=new qt;color=new Le;key=NaN;open=[];constructor(){for(const e of[this.chutes,this.arrows,this.cells,this.ghosts])e.frustumCulled=!1,e.count=0,e.setColorAt(0,this.color),this.group.add(e);for(let e=0;e<qu;e++){const t=new yg(new zd({depthTest:!1,sizeAttenuation:!1}));t.renderOrder=10,this.labels.push(t),this.group.add(t)}this.group.add(this.base,this.grid)}put(e,t,i,s,r,a){e.count>=e.instanceMatrix.count||(this.o.position.set(t,i,s),this.o.rotation.set(0,r,0),this.o.updateMatrix(),e.setMatrixAt(e.count,this.o.matrix),e.setColorAt(e.count++,this.color.set(a)))}send(e){e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}arrow(e,t,i){this.put(e,t.outX,i,t.outZ,t.angle+(t.port.io==="in"?Math.PI:0),Va(t.port))}update(e,t,i){let s=17;for(const a of e.machines)a.kind!=="golem"&&(s=Math.imul(s,31)+a.id*7+a.x*26+a.z*194+a.rot*50+(a.kind==="belt"?a.pathRev:0)|0);s!==this.key&&(this.key=s,this.rebuild(e)),this.grid.visible=t!==null,this.cells.count=this.ghosts.count=0;const r=t?.pose??null;if(this.base.visible=r!==null,t){this.grid.position.set(Math.round(t.at.x)+.5,.03,Math.round(t.at.z)+.5);for(const{port:a}of this.open)(a.port.ware==="clay"?t.find:t.find&&t.find!==a.port.io)||this.put(this.cells,a.outX,.032,a.outZ,0,Va(a.port));this.send(this.cells)}if(r){const[a,o]=Sr(r);this.base.position.set(r.x,.04,r.z),this.base.scale.set(a,1,o),this.base.material.color.set(t.ok?8377166:16730677);for(const l of vr(r))this.arrow(this.ghosts,l,.06);this.send(this.ghosts)}this.label(r??(t?null:i))}rebuild(e){this.chutes.count=this.arrows.count=0,this.open=[];const t={in:new Set,out:new Set},i=new Set;for(const s of e.machines){if(s.kind!=="belt")continue;const r=Sn(s.path,0),a=Ki(s);r.y<1&&t.out.add(`${r.x},${r.z}`),a.y<1&&t.in.add(`${a.x},${a.z}`);for(let o=0;o<s.path.length;o+=3)s.path[o+1]<1&&i.add(`${s.path[o]},${s.path[o+2]}`)}for(const s of e.machines)for(const r of vr(s)){this.put(this.chutes,r.x+Math.sin(r.angle)*.46,.19,r.z+Math.cos(r.angle)*.46,r.angle,Va(r.port));const a=`${r.outX},${r.outZ}`;if(r.port.ware==="brick"&&t[r.port.io].has(a))continue;const o=i.has(a)?MT:_T;this.open.push({port:r,y:o}),this.arrow(this.arrows,r,o)}this.send(this.chutes),this.send(this.arrows)}label(e){let t=0;const i=new Set;for(const s of e?vr(e):[]){const r=`${s.port.io}${s.port.side}`;if(i.has(r)||t>=qu)continue;i.add(r);const a=ox(e.kind,s.port),o=`${a}/${Va(s.port)}`;let l=this.textures.get(o);l||this.textures.set(o,l=ST(a,Va(s.port)));const c=this.labels[t++];c.visible=!0,c.material.map!==l.map&&(c.material.map=l.map,c.material.needsUpdate=!0),c.position.set(s.outX,nn.width+.15*(t%2),s.outZ),c.scale.set(Rm*l.ratio,Rm,1)}for(;t<qu;t++)this.labels[t].visible=!1}}const Yu=800,wT=()=>mt([oe(.76,.03,.62,0,.02,0,8080304),oe(.64,.02,.5,0,.04,0,15259316),...[-.13,.13].map(n=>K(new Qt(.08,8,6).scale(1,.15,1.5).translate(n,.05,0),8080304))]);class ET{group=new Vt;mats;ghosts;o=new qt;key="";constructor(e,t){this.mats=new $t(wT(),t,Yu),this.ghosts=new $t(e,new Wn({color:11897824,transparent:!0,opacity:.2,depthWrite:!1}),Yu);for(const i of[this.mats,this.ghosts])i.frustumCulled=!1,i.count=0,this.group.add(i);this.mats.receiveShadow=!0}update(e){let t="";for(const i of e.machines)i.kind==="golem"?i.job!==null&&(t+=`${i.id}>${i.job},`):id(i)&&(t+=`${i.id},`);if(t!==this.key){this.key=t,this.mats.count=this.ghosts.count=0;for(const i of e.machines){const s=id(i),r=s?fa(e,i).length:0;for(let a=0;a<s&&this.mats.count<Yu;a++){const{x:o,z:l}=y1(i,a);this.o.position.set(o,0,l),this.o.rotation.set(0,i.rot+Math.PI,0),this.o.updateMatrix(),this.mats.setMatrixAt(this.mats.count++,this.o.matrix),a>=r&&this.ghosts.setMatrixAt(this.ghosts.count++,this.o.matrix)}}this.mats.instanceMatrix.needsUpdate=this.ghosts.instanceMatrix.needsUpdate=!0}}}const Ku=600;class TT{constructor(e){this.material=e,this.links=new $t(K(new dt(.08,.08,1,4),9067571),e,Ku),this.links.frustumCulled=!1,this.links.castShadow=!0,this.links.count=0,this.group.add(this.links)}group=new Vt;movers=new Map;extras=new Map;links;o=new qt;cell=da(ki*.97,ki*.97,ki*.97);solid=hn();plan=new Wn({color:4892904,transparent:!0,opacity:.34,depthWrite:!1});depth=new Wn({colorWrite:!1,transparent:!0});layout="";net=[];turn=0;create(e,t){const i={shown:""};this.movers.has(e.kind)||this.movers.set(e.kind,rx(e.kind));const s=this.movers.get(e.kind);if(s){const r=new et(s.geo,this.material);r.position.set(...s.at),r.castShadow=!0,t.add(r),i.mover={mesh:r,def:s,turn:0}}if(bs(e.kind)){const r=mo(e.kind);i.cells=new $t(this.cell,this.solid,r.length),i.ghost=new $t(this.cell,this.plan,r.length),r.forEach(([o,l,c],h)=>{this.o.position.set(o*ki,(l+.5)*ki+.06,c*ki),this.o.rotation.set(0,0,0),this.o.scale.setScalar(1),this.o.updateMatrix(),i.cells.setMatrixAt(h,this.o.matrix),this.o.scale.setScalar(.96),this.o.updateMatrix(),i.ghost.setMatrixAt(h,this.o.matrix),i.cells.setColorAt(h,Ms(0))}),i.cells.castShadow=i.cells.receiveShadow=!0;const a=new $t(this.cell,this.depth,r.length);a.instanceMatrix=i.ghost.instanceMatrix,a.renderOrder=-1,i.ghost.add(a),t.add(i.cells,i.ghost)}this.extras.set(e.id,i)}remove(e){const t=this.extras.get(e);t?.cells?.dispose(),t?.ghost?.dispose(),this.extras.delete(e)}update(e,t,i,s,r){const a=this.extras.get(t.id);if(a.mover){const{mesh:p,def:x}=a.mover,g=x.by==="always"?1:x.by==="on"?Number(t.on):t.speed;a.mover.turn+=s*x.rate*g,p.rotation[x.axis]=x.swing?Math.sin(a.mover.turn)*x.swing:a.mover.turn}if(a.cells){const p=`${t.bricks}/${t.fine?.join()??""}`;p!==a.shown&&(a.shown=p,gi(t,t.bricks).forEach((x,g)=>a.cells.setColorAt(g,Ms(x,g))),a.cells.count=t.bricks,a.cells.instanceColor.needsUpdate=!0,a.ghost.visible=a1(t)===0);return}const o=Math.sin(t.rot),l=Math.cos(t.rot),c=(p,x,g,m)=>r(t.x+p*l+g*o,i+x,t.z-p*o+g*l,t.rot,m);if(t.kind==="store"){const p=Math.min(96,Math.ceil(t.bricks/gt.store.capacity*96)),x=gi(t,t.bricks),g=x.length/Math.max(1,p);for(let m=0;m<p;m++)c((m%6-2.5)*.5,.38+Math.floor(m/36)*.27,(Math.floor(m%36/6)-2.5)*.5,x[Math.floor(m*g)]);return}if(t.kind==="cart"){const p=Object.values(e.players).find(x=>x.ride===t.id);gi(p??t,18).forEach((x,g)=>c((g%3-1)*.33,.6+Math.floor(g/9)*.26,(Math.floor(g%9/3)-1)*.42,x));return}if(t.kind==="clayPile"){const p=Math.min(12,Math.ceil(t.clay/(Ot.perMold*5)));for(let x=0;x<p;x++)c(Math.cos(x*2.4)*(.62-x*.045),.2+x*.05,Math.sin(x*2.4)*(.62-x*.045),-1);return}if(t.kind==="stacker"||t.kind==="merger"||t.kind==="splitter"||t.kind==="sorter"){gi(t,8).forEach((p,x)=>c(0,.46+x*.1,0,p));return}const{size:[h,u],ports:f,trays:d}=Bn[t.kind];for(const p of d?f:[]){const x=p.x-(h-1)/2,g=p.z-(u-1)/2;(p.io==="out"?gi(t.out,12):p.ware==="clay"?new Array(Math.ceil(t.clay/gt[t.kind].clay*8)).fill(-1):gi(t,12)).forEach((_,E)=>c(x+E%2*.42-.21,.3+Math.floor(E/4)*.27,g+Math.floor(E/2)%2*.42-.21,_))}}updateLinks(e,t){const i=R1(e),s=i.map(c=>c.id).join();(s!==this.layout||this.net.some(c=>!i.includes(c.a)||!i.includes(c.b)))&&(this.layout=s,this.net=C1(i).map(([c,h])=>({a:c,b:h}))),this.turn+=t;const r=new L,a=new L,o=new L(0,1,0),l=new ys;this.links.count=Math.min(Ku,this.net.length),this.net.slice(0,Ku).forEach(({a:c,b:h},u)=>{r.set(c.x,Pm(c),c.z),a.set(h.x,Pm(h),h.z).sub(r);const f=a.length();this.o.position.copy(r).addScaledVector(a,.5),this.o.quaternion.setFromUnitVectors(o,a.normalize()).multiply(l.setFromAxisAngle(o,this.turn*4*c.speed)),this.o.scale.set(1,f,1),this.o.updateMatrix(),this.links.setMatrixAt(u,this.o.matrix)}),this.links.instanceMatrix.needsUpdate=!0}}const Pm=n=>(n.kind==="waterWheel"?1.7:n.kind==="treadwheel"?1.6:.78)*x0(n.kind).sy,Lm=n=>ni(n.kind),Im=new Le(8210990),Ju=4e3;function AT(n,e){return Object.values(n.players).find(t=>t.ride===e)?.y??1e3}class RT{group=new Vt;belts=new V3;stations;crew;material=hn();geometries=new Map;views=new Map;clayGeo=oe(_i.width-.26,.34,_i.depth-.26,0,0,0,16777215,"clay");bladeGeo=ex();bricks=new $t(da(.4,.26,.4),hn(),Ju);crowd=new X3(this.material);golemY=new Map;o=new qt;wet=new Le(7225126);dry=new Le(13605478);constructor(){this.stations=new TT(this.material),this.group.add(this.belts.group,this.stations.group);for(const e of po)this.geometries.set(e,gT(e));for(const e of["mold","fan","crate","hopper","golem","bench","treadmill","belt","stall"])this.geometries.set(e,fT(e,aT(e)));this.crew=new ET(this.geometries.get("golem"),this.material),this.bricks.castShadow=this.bricks.receiveShadow=!0,this.bricks.frustumCulled=!1,this.bricks.count=0,this.group.add(this.crew.group,this.crowd.group,this.bricks);for(let e=0;e<Ju;e++)this.bricks.setColorAt(e,Im)}geometry(e){return this.geometries.get(e)}create(e){const t=new Vt,i=new et(this.geometries.get(e.kind),this.material);i.castShadow=i.receiveShadow=!0,t.add(i),t.position.set(e.x,0,e.z),t.rotation.y=e.rot;const s={root:t};return e.kind==="mold"&&(s.clay=new et(this.clayGeo,hn()),s.clay.receiveShadow=!0,t.add(s.clay)),e.kind==="fan"&&(s.blade=new et(this.bladeGeo,this.material),s.blade.position.set(0,1.9,.26),s.blade.castShadow=!0,t.add(s.blade)),e.kind==="bench"&&(s.barbell=new d0(this.material),t.add(s.barbell.root)),e.kind==="treadmill"&&(s.treadmill=new g0(this.material),t.add(s.treadmill.root)),e.kind==="stall"&&t.add(q3()),Lm(e)&&this.stations.create(e,t),this.group.add(t),this.views.set(e.id,s),s}brick=(e,t,i,s,r=0)=>{if(this.bricks.count>=Ju)return;const{o:a}=this;a.position.set(e,t,i),a.rotation.set(0,s,0),a.scale.setScalar(1),a.updateMatrix(),this.bricks.setColorAt(this.bricks.count,r<0?Im:Ms(r,this.bricks.count)),this.bricks.setMatrixAt(this.bricks.count++,a.matrix)};update(e,t,i){this.bricks.count=0,this.crowd.begin();const s=new Set;for(const r of e.machines){if(s.add(r.id),r.kind==="belt")continue;if(r.kind==="golem"){this.drawGolem(e,r,t,i);continue}const a=this.views.get(r.id)??this.create(r);if(r.kind==="stall"&&Y3(r,this.crowd,i),a.treadmill&&a.treadmill.update(Object.values(e.players).find(o=>o.run?.machineId===r.id)?.run??null,t),r.kind==="mold"){const o=a.clay,l=r.bricks>0,c=l?1:r.clay/Ot.perMold;if(o.visible=c>0,c>0){const h=l?.92:1;o.scale.set(h,c,h),o.position.y=.13+.17*c,o.material.color.lerpColors(this.wet,this.dry,l?1:r.dry)}}else if(r.kind==="fan")a.blade.rotation.z=i*7;else if(r.kind==="bench"){const o=Object.values(e.players).find(l=>l.lift?.machineId===r.id);a.barbell.update(o?.lift??null,i)}else if(Lm(r)){const o=r.kind==="cart",l=o?e.tower.ground(r.x,r.z,AT(e,r.id),1):0;o&&(a.root.position.set(r.x,l,r.z),a.root.rotation.y=r.rot),this.stations.update(e,r,l,t,this.brick)}else if(r.kind==="crate"){const o=gi(r,r.bricks);for(let l=0;l<r.bricks;l++){const c=l%4-1.5,h=Math.floor(l/4)%4-1.5;this.brick(r.x+c*.43,.3+Math.floor(l/16)*.27,r.z+h*.43,0,o[l])}}}for(const[r,a]of this.views)s.has(r)||(this.group.remove(a.root),a.clay?.material.dispose(),this.stations.remove(r),this.views.delete(r));for(const r of this.golemY.keys())s.has(r)||this.golemY.delete(r);this.stations.updateLinks(e,t),this.crew.update(e),this.crowd.end(),this.bricks.instanceMatrix.needsUpdate=!0,this.bricks.instanceMatrix.clearUpdateRanges(),this.bricks.instanceMatrix.addUpdateRange(0,this.bricks.count*16),this.bricks.instanceColor.clearUpdateRanges(),this.bricks.instanceColor.addUpdateRange(0,this.bricks.count*3),this.bricks.instanceColor.needsUpdate=!0}drawGolem(e,t,i,s){const r=e.tower.surface(t.x,t.z);let a=this.golemY.get(t.id)??r;const o=r-a;a=Math.abs(o)<.01?r:a+o*Math.min(1,i*(o>0?14:7)),this.golemY.set(t.id,a);const l=!(t.phase==="place"||t.phase==="search"||t.phase==="fetch"&&t.timer>0),c=s*11+t.id*1.7,h=s0(t),u=l?Math.abs(Math.sin(c))*.12:0;this.crowd.add(t.x,a+u,t.z,t.rot,t.sort,{step:l?Math.sin(c)*.6:0,sway:l?Math.sin(c)*.06:Math.sin(s*2+t.id)*.02,nod:h?.1+Math.sin(c*.7)*.08:0,swing:h||t.phase==="place"?.5+Math.sin(c*.7)*.5:0,loaded:t.bricks>0}),gi(t,t.bricks).forEach((f,d)=>this.brick(t.x,a+u+1.52+d*.27,t.z,t.rot+Math.sin(c*.5+d)*.05,f))}}class CT{ctx=null;master=null;noise=null;streak=0;lastPlace=0;busy=0;foot=!1;volume=.6;start(){if(!this.ctx){this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.noise=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);const e=this.noise.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}this.ctx.resume(),this.setVolume(this.volume)}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e*e)}tone(e,t,i,s="sine",r=0,a=1){if(!this.ctx||!this.master)return;const o=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(e*a,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.006),c.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(c).connect(this.master),l.start(o),l.stop(o+t+.02)}hiss(e,t,i,s,r=0){if(!this.ctx||!this.master||!this.noise)return;const a=this.ctx.currentTime+r,o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.noise,l.type="bandpass",l.frequency.value=e,l.Q.value=t,c.gain.setValueAtTime(s,a),c.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()*.5),o.stop(a+i)}scoop(){this.hiss(500,1.2,.22,.7),this.tone(150,.16,.25,"sine",0,.6)}fill(){this.hiss(320,1,.28,.8),this.tone(110,.2,.35,"sine",0,.55)}take(){this.hiss(1400,2,.07,.5),this.tone(260,.08,.25,"triangle")}blow(){this.hiss(900,.6,.35,.16)}buy(){[660,880,1320].forEach((e,t)=>this.tone(e,.16,.16,"triangle",t*.06))}deny(){this.tone(170,.14,.2,"square",0,.8)}remove(){this.hiss(400,1,.25,.6)}star(){[784,988,1175,1568].forEach((e,t)=>this.tone(e,.5,.12,"sine",t*.09))}flutter(e){for(let t=0;t<6;t++)this.hiss(700+Math.random()*500,.9,.07,.2*e*(1-t/7),t*.09)}lift(e,t){if(this.hiss(260,.8,.3,.3),e==="miss"){this.tone(120,.25,.4,"sine",0,.6);return}const i=330*2**(Math.min(12,t)/12);this.tone(i,.18,.14,"triangle"),e==="perfect"&&this.tone(i*1.5,.26,.12,"triangle",.07)}work(){this.hiss(1300,1.4,.16,.28),this.tone(210,.07,.16,"triangle",.05,.8)}whoosh(e){this.hiss(420,.7,.45,.5*e),this.tone(95,.2,.4*e,"sine",0,.6)}call(e){e==="drum"&&[0,.22,.44,.55,.66].forEach(t=>this.tone(96,.24,.6,"sine",t,.5)),e==="horn"&&[147,220,294].forEach((t,i)=>this.tone(t,1.8,.1,"sawtooth",i*.12,1.03))}stride(e){this.foot=!this.foot,this.hiss(this.foot?420:520,1.2,.07,.35),this.tone(this.foot?105:125,.09,.3,"sine",0,.6),e&&this.tone(this.foot?523:659,.07,.04,"triangle",.01)}place(e){const t=performance.now();if(!(e<1&&t-this.busy<60)){if(this.busy=t,e===1){this.streak=t-this.lastPlace<900?Math.min(14,this.streak+1):0,this.lastPlace=t;const s=[0,2,4,7,9][this.streak%5]+12*Math.floor(this.streak/5);this.tone(392*2**(s/12),.12,.1,"triangle",.02)}this.hiss(1900,1.5,.05,.9*e),this.tone(180,.1,.5*e,"sine",0,.5)}}layer(){[262,330,392,523,659].forEach((e,t)=>this.tone(e,1.1,.13,"triangle",t*.1)),this.tone(65,1.2,.5,"sine",0,.7)}finish(){[262,392,523,659,784,1047,1319].forEach((e,t)=>this.tone(e,2.4,.13,"triangle",t*.18))}}const PT=.03,LT=.1,IT=.24,km=1.35*jt;function lx(n=LT){const e=jt/2,t=(u,f)=>{const d=zs/2-PT-u;return[[-d,f,-d],[d,f,-d],[d,f,d],[-d,f,d]]},i=t(0,-e),s=t(0,e-n),r=t(n,e),a=[],o=(u,f,d,p)=>a.push(...u,...f,...d,...u,...d,...p);for(let u=0;u<4;u++){const f=(u+1)%4;o(i[u],s[u],s[f],i[f]),o(s[u],r[u],r[f],s[f])}o(r[0],r[3],r[2],r[1]),o(i[0],i[1],i[2],i[3]);const l=new mn;l.setAttribute("position",new nt(a,3)),l.computeVertexNormals();const c=l.attributes.normal,h=[];for(let u=0;u<a.length/3;u++){const[f,d,p]=a.slice(u*3,u*3+3),x=Math.abs(c.getY(u))>.95,g=Math.abs(c.getX(u))>Math.abs(c.getZ(u));h.push((g&&!x?p:f)/zs+.5,x?p/zs+.5:d/jt+.5)}return l.setAttribute("uv",new nt(h,2)),K(l,16777215,"block")}function kT(){const n=lx(.2),e=n.attributes.position.count,t=n.attributes.normal,i=new Float32Array(e*3),s=new Le(2066136),r=new Le(16777215);for(let a=0;a<e;a++)(t.getY(a)>.1&&t.getY(a)<.95?r:s).toArray(i,a*3);return n.setAttribute("color",new Zn(i,3)),n}function DT(){const n=new zn(1,1,1),e=n.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*1.3,e.getY(t)*(Math.floor(t/4)===2||Math.floor(t/4)===3?1.3:2.2));return n.userData.mapped=!0,K(n,12098662,"stone")}function Qu(n){let e=Math.imul(n^n>>>15^1540483477,2246822507);return e=Math.imul(e^e>>>13,3266489909),((e^e>>>16)>>>0)/4294967296}const NT=n=>1+2.2*(n-1)**3+1.2*(n-1)**2;class UT{group=new Vt;solid;ghost;full;stairs;ghostMaterial=new Wn({vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1});fullMaterial=new Dh({color:10149119,transparent:!0,opacity:.28});ghostIndex=new Map;solidIndex=new Map;pops=[];cursor;starBeam;starCell;o=new qt;shownLayer=-1;bp;constructor(e){this.bp=e.tower.blueprint;const{blocks:t,grid:i}=this.bp,s=lx(),r=(o,l,c=s)=>{const h=new $t(c,l,o);return h.count=0,h.frustumCulled=!1,this.group.add(h),h};this.solid=r(t.length,hn({use:"blocks"})),this.ghost=r(i*i,this.ghostMaterial,kT()),this.full=r(t.length,this.fullMaterial),this.full.visible=!1,this.stairs=r(1600,hn(),DT());for(const o of[this.solid,this.stairs])o.castShadow=o.receiveShadow=!0;for(const o of t)this.full.setMatrixAt(this.full.count++,this.matrix(o,e.tower.placed[o.id]?0:1)),e.tower.placed[o.id]&&this.append(o,!1,!1,e.tower.kinds[o.id]);this.cursor=new et(s,new Wn({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}));const a={color:16762163,transparent:!0,depthWrite:!1,blending:jc};this.starCell=new et(s,new Wn({...a,opacity:.8})),this.starBeam=new et(new dt(.8,1.2,90,10,1,!0).translate(0,45,0),new Wn({...a,opacity:.35,side:Vn})),this.group.add(this.cursor,this.starCell,this.starBeam)}matrix(e,t=1,i=0){const{o:s}=this;return s.position.set(e.x,(e.layer+.5)*jt+i,e.z),s.rotation.y=0,s.scale.setScalar(t),s.updateMatrix(),s.matrix}append(e,t,i=!1,s=0){const r=this.solid,a=r.count++;this.solidIndex.set(e.id,a);const o=Qu(e.id),l=Qu(e.id+5e4),c=Qu(e.id+1e5),h=i?new Le(16761390):s>0?Ms(s).clone().multiplyScalar(.92+o*.12):new Le().setHSL(.104+o*.028,.4+l*.2,.5+c*.13);r.setColorAt(a,h),r.setMatrixAt(a,this.matrix(e,t?.5:1)),this.upload(r,a),r.instanceColor.addUpdateRange(a*3,3),r.instanceColor.needsUpdate=!0,t&&this.pops.push({block:e,index:a,t:0})}upload(e,t){e.instanceMatrix.addUpdateRange(t*16,16),e.instanceMatrix.needsUpdate=!0}recolor(e,t){const i=this.solidIndex.get(e);i!==void 0&&(this.solid.setColorAt(i,Ms(t)),this.solid.instanceColor.addUpdateRange(i*3,3),this.solid.instanceColor.needsUpdate=!0)}addBlock(e,t,i=0){this.append(this.bp.blocks[e],!0,t,i),this.full.setMatrixAt(e,this.matrix(this.bp.blocks[e],0)),this.full.instanceMatrix.needsUpdate=!0;const s=this.ghostIndex.get(e);s!==void 0&&(this.ghost.setMatrixAt(s,this.matrix(this.bp.blocks[e],0)),this.upload(this.ghost,s))}rebuildGhost(e){this.ghostIndex.clear();const t=this.ghost;t.count=0;const{layerStart:i,blocks:s}=this.bp,r=e.tower.activeLayer;if(r<this.bp.layers)for(let a=i[r];a<i[r+1];a++){const o=s[a];this.ghostIndex.set(a,t.count),t.setMatrixAt(t.count++,this.matrix(o,e.tower.placed[a]?0:1))}t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.needsUpdate=!0}rebuildStairs(e){const{o:t,stairs:i}=this,{params:s}=this.bp;i.count=0;const r=uh+Wr;for(let a=0;a<e*sa;a++){const o=Kp(s,a),l=a===e*sa-1?jd(s,e):Kp(s,a+1),c=(l-o)*Math.PI*2*(no(s,o)+Wr),h=Math.max(1,Math.ceil(c/2.2));for(let u=0;u<h;u++){const f=o+(u+.5)/h*(l-o),d=Kd(f),p=no(s,f)+(Wr-uh)/2;t.position.set(Math.cos(d)*p,s1(a)-.02-km/2,Math.sin(d)*p+s.z),t.rotation.y=-d,t.scale.set(r,km,c/h+.04),t.updateMatrix(),i.setMatrixAt(i.count++,t.matrix)}}i.instanceMatrix.needsUpdate=!0}update(e,t,i,s,r){this.shownLayer!==e.tower.activeLayer&&(this.shownLayer=e.tower.activeLayer,this.rebuildGhost(e),this.rebuildStairs(e.tower.activeLayer));for(let o=this.pops.length-1;o>=0;o--){const l=this.pops[o];l.t=Math.min(1,l.t+t/IT);const c=this.solid;c.setMatrixAt(l.index,this.matrix(l.block,.5+.5*NT(l.t),(1-l.t)**2*.7)),this.upload(c,l.index),l.t===1&&this.pops.splice(o,1)}this.ghostMaterial.opacity=.42+Math.sin(i*2.4)*.08,this.full.visible=r,this.highlight(this.cursor,s,1.01);const a=e.star?.blockId??null;if(this.highlight(this.starCell,a,1.02+Math.sin(i*6)*.03),this.starBeam.visible=a!==null,a!==null){const o=this.bp.blocks[a];this.starBeam.position.set(o.x,o.layer*jt,o.z),this.starBeam.rotation.y=i}}highlight(e,t,i){if(e.visible=t!==null,t===null)return;const s=this.bp.blocks[t];e.position.set(s.x,(s.layer+.5)*jt,s.z),e.scale.setScalar(i)}afterRender(){for(const e of[this.solid,this.ghost])e.instanceMatrix.clearUpdateRanges(),e.instanceColor?.clearUpdateRanges()}}const Dm=[13193021,3112897,4168536,8080304,14721067,2923672,13658778,6122362],cx=12155214,ju=24;function FT(n){return mt([K(new dt(.24,.4,1.05,16).translate(0,.62,0),n,"cloth"),...[.16,.34].map((t,i)=>K(new dt(.4-i*.055,.44-i*.055,.13,16).translate(0,t,0),15918796,"straw")),K(new wn(.305,.045,6,18).rotateX(Math.PI/2).translate(0,.72,0),15775282),K(new zn(.13,.98,.05).rotateX(-.14).rotateZ(.42).translate(0,.76,-.33),15918796),K(new Qt(.27,16,12).translate(0,1.38,0),cx),K(new Qt(.28,16,8,0,Math.PI*2,0,Math.PI*.45).translate(0,1.44,.02),15918796),...[[.28,1.5,.055],[.24,1.57,.05]].map(([t,i,s],r)=>K(new wn(t,s,6,18).rotateX(Math.PI/2+(r?.12:-.1)).translate(0,i,.02),r?15918796:n,"cloth")),K(new Qt(.05,8,6).translate(0,1.55,-.26),15775282),...[-.1,.1].flatMap(t=>[K(new Qt(.075,10,8).translate(t,1.4,-.215),16777215),K(new Qt(.036,8,6).translate(t*.9,1.395,-.275),1839628),K(new zn(.15,.035,.05).rotateZ(t*1.8).translate(t,1.485,-.25),3810328,"plain")]),K(new Qt(.06,10,8).scale(1,1.1,1.2).translate(0,1.33,-.285),13206872),...[0,1,2].flatMap(t=>Array.from({length:5-t},(i,s)=>{const r=s-(4-t)/2;return K(new Qt(.068,8,6).translate(r*.085,1.235-t*.085,-.235+Math.abs(r)*.035+t*.012),3810328,"fur")})),...[-1,1].map(t=>K(new Qt(.12,8,6).scale(1,.55,1.4).translate(t*.15,.06,-.06),9066038))])}const OT=()=>mt([-1,1].flatMap(n=>[K(new Qt(.09,10,8).translate(n*.34,.95,-.26),cx),K(new wn(.075,.022,5,12).translate(n*.34,.95,-.19),15775282)])),ef='48px "Lilita One", "Arial Rounded MT Bold", ui-rounded, "Trebuchet MS", system-ui, sans-serif';function zT(n){const e=document.createElement("canvas");e.width=512,e.height=96;const t=e.getContext("2d"),i=()=>{t.clearRect(0,0,e.width,e.height),t.font=ef,t.textAlign="center",t.textBaseline="middle";const a=Math.min(500,t.measureText(n).width+48),o=(l,c,h,u)=>{t.fillStyle=u,t.beginPath(),t.roundRect(256-a/2+h,l,a-2*h,c,10),t.fill()};o(4,90,0,"#3b2515"),o(8,82,4,"#9a7b5b"),o(8,72,4,"#f0dcbb"),o(12,64,8,"#dfc09a"),t.fillStyle="#472a16",t.fillText(n,256,45,470)};i();const s=new ho(e);s.colorSpace=On,document.fonts.check(ef)||document.fonts.load(ef).then(()=>{i(),s.needsUpdate=!0},()=>{});const r=new yg(new zd({map:s,transparent:!0,depthTest:!1,sizeAttenuation:!1,fog:!1}));return r.scale.set(.24,.045,1),r.center.set(.5,0),r.renderOrder=10,r}class BT{group=new Vt;views=new Map;material=hn();hands=OT();bricks=Array.from({length:8},(e,t)=>da(.4,.22,.34,Ms(t,1).getHex()));create(e,t){const i=new Vt,s=new et(FT(Dm[(Number(e.slice(1))||0)%Dm.length]),this.material);s.castShadow=!0;const r=new et(this.hands,this.material);r.castShadow=!0,s.add(r);const a=Array.from({length:ju},(c,h)=>{const u=new et(this.bricks[0],this.material);return u.position.set(0,1.05+h*.225,-.46),u.rotation.y=Math.sin(h*5.1)*.07,u.castShadow=!0,u}),o=zT(t);i.add(s,o,...a),this.group.add(i);const l={root:i,stack:a,tag:o,name:t,body:s,hands:r,walk:0,lie:0};return this.views.set(e,l),l}remove(e,t){this.group.remove(t.root),t.body.geometry.dispose(),t.tag.material.map.dispose(),t.tag.material.dispose(),this.views.delete(e)}update(e,t,i,s){for(const r of Object.values(e.players)){if(r.id===t)continue;const a=i.get(r.id)??"";let o=this.views.get(r.id);o&&o.name!==a&&(this.remove(r.id,o),o=void 0),o||(o=this.create(r.id,a),o.root.position.set(r.x,r.y,r.z),o.root.rotation.y=r.yaw);const l=r.lift&&e.machines.find(M=>M.id===r.lift.machineId),c=r.run&&e.machines.find(M=>M.id===r.run.machineId),h=l?OE(l):c?sT(c):r,{position:u,rotation:f}=o.root,d=Math.min(1,s*12),p=h.x-u.x,x=h.y-u.y,g=h.z-u.z,m=Math.hypot(p,x,g)>12;u.set(...m?[h.x,h.y,h.z]:[u.x+p*d,u.y+x*d,u.z+g*d]),f.y+=Math.atan2(Math.sin(h.yaw-f.y),Math.cos(h.yaw-f.y))*d;const _=!l&&Math.hypot(p,g)>.05||(r.run?.speed??0)>.5;o.walk+=_?s*11:0,o.body.position.y=_?Math.abs(Math.sin(o.walk))*.09:0,o.body.rotation.z=_?Math.sin(o.walk)*.05:0,o.lie+=((l?1:0)-o.lie)*Math.min(1,s*7),o.body.rotation.x=o.lie*Math.PI/2,o.body.position.y+=o.lie*zE,o.body.scale.z=1-o.lie*.25,o.hands.visible=!l;const E=gi(r,ju);o.stack.forEach((M,T)=>{M.visible=!l&&T<E.length,M.geometry=this.bricks[E[T]??0]}),o.tag.position.y=Math.max(1.95,1.2+Math.min(r.bricks,ju)*.225)}for(const[r,a]of this.views)e.players[r]||this.remove(r,a)}}const GT=[22,24.5,27].flatMap(n=>[-2.5,0,2.5].map(e=>({x:e,z:n}))),HT=_i.start.zs.flatMap(n=>_i.start.xs.map(e=>({x:e,z:n})));function hx(n,e,t,i,s){const r=(a,o)=>Hh(n,e,t+a,i+o,s);for(let a=0;a<=90;a++){let o=null,l=1/0;for(let c=-a;c<=a;c++)for(const[h,u]of[[c,-a],[c,a],[-a,c],[a,c]]){const f=Math.hypot(h,u);f<l&&r(h,u)&&(o={x:t+h,z:i+u},l=f)}if(o)return Rl(e,o.x,o.z,s)}return null}function v0(n,e){for(const t of e){const i=n.machines.find(s=>Ji(s)&&s.bricks<Ai(s));i?fi(i,t):n.shekel+=qd(n.tower.activeLayer)*Js(t)}}const tf=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z)<=2.5+Math.max(0,Math.max(...Bn[n.kind].size)/2-1);function VT(n,e,t,i){const s=new Map,r=u=>`${u.x},${u.z},${Math.round(u.y/3)}`,a=new Map,o=6;for(let u=0;u<i.length;u+=3){const f=Yi(i[u]),d=Yi(i[u+2]),p=Math.round(i[u+1]/3);for(let x=-o;x<=o;x++)for(let g=-o;g<=o;g++)for(let m=-1;m<=1;m++){const _=`${f+x},${d+g},${p+m}`,E=Math.hypot(x,g)+Math.abs(m)*.1;E<(a.get(_)??1/0)&&a.set(_,E)}}const l=[],c=(u,f,d,p,x)=>{const g=r(u),m=s.get(g);if(m&&m.cost<=f)return;const _={...u,cost:f,from:d,dx:p,dz:x};s.set(g,_),(l[Math.floor(f*10)]??=[]).push(_)};for(const u of e)c(u,0,null,0,0);const h=new Set(t.map(r));for(let u=0;u<l.length;u++)for(const f of l[u]??[])if(s.get(r(f))===f){if(f.from&&h.has(r(f))){const d=[];for(let p=f;p;p=p.from)d.unshift(p.x,p.y,p.z);return d}for(const[d,p]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=f.x+d,g=f.z+p,m=ro(n,x,g,f.y);if(m===null)continue;const _=a.get(r({x,y:m,z:g}));_===void 0||!aa(n,x,m,g,[])||c({x,y:m,z:g},f.cost+1+_*.3+(f.from&&(f.dx!==d||f.dz!==p)?.2:0),f,d,p)}}return null}function WT(n,e){let t=n.rot,i=1/0;for(let s=0;e.length&&s<4;s++){const r=n.rot+s*(Math.PI/2),a=vr({kind:n.kind,...Rl(n.kind,n.x,n.z,r)}),o=e.reduce((l,c)=>l+Math.min(...a.filter(h=>h.port.io===c.io).map(h=>Math.hypot(h.outX-c.at.x,h.outZ-c.at.z))),0);o<i-.01&&(i=o,t=r)}return t}function XT(n,e,t,i){const s=Sn(e.path,0),r=Ki(e),a=ti(e),o=(_,E)=>_.flatMap(vr).filter(M=>M.port.io===E&&M.port.ware==="brick").map(M=>({x:M.outX,y:0,z:M.outZ})).filter(M=>ro(n,M.x,M.z,0)!==null&&aa(n,M.x,0,M.z,[])),l=_=>{const E=[];for(let M=0;M<=2&&!E.length;M++)for(let T=-M;T<=M;T++)for(let w=-M;w<=M;w++){const v=Yi(_.x)+T,S=Yi(_.z)+w,C=ro(n,v,S,_.y+.2);C!==null&&Math.abs(C-_.y)<1.2&&aa(n,v,C,S,[])&&E.push({x:v,y:C,z:S})}return E},c=o(t,"out"),h=o(i,"in"),u=[...c.flatMap(_=>[_.x,_.y,_.z]),...e.path,...h.flatMap(_=>[_.x,_.y,_.z])],f=VT(n,c.length?c:l(s),h.length?h:l(r),u);if(!f||f.length<6)return!1;const d=f.length/3-1,p=[],x=[],g=[];let m=d;return e.items.forEach((_,E)=>{const M=Math.min(m,_/a*d);if(M<0){g.push(e.wares[E]??0);return}p.push(M),x.push(e.wares[E]??0),m=M-nn.gap}),Object.assign(e,{path:f,items:p,wares:x,x:f[0],z:f[2],rev:e.rev+1,pathRev:e.pathRev+1}),v0(n,g),!0}function $T(n){const e=n.machines,t=e.filter(h=>h.kind==="belt"),i=t.map(h=>{const u=Sn(h.path,0),f=Ki(h),d=ti(h)>=1;return{sources:u.y<1?e.filter(p=>h1(p)&&tf(p,u)):[],sinks:d&&f.y<1?e.filter(p=>c1(p)&&tf(p,f)&&!tf(p,u)):[]}}),s=h=>t.flatMap((u,f)=>[...i[f].sources.includes(h)?[{io:"out",at:Sn(u.path,0)}]:[],...i[f].sinks.includes(h)?[{io:"in",at:Ki(u)}]:[]]),r=h=>Bn[h.kind].size[0]*Bn[h.kind].size[1],a=h=>Zr(h)?1e3:r(h)+(s(h).length?500:0),o=new Set(e.filter(h=>ia(h.kind))),l=Object.assign(hi(-1,"belt",0,0,0,0),{path:[]});n.machines=[...o,l];const c=[];for(const h of e.filter(u=>u.kind!=="belt"&&!ia(u.kind)).sort((u,f)=>a(f)-a(u)||u.id-f.id)){const u=h.kind==="mold"&&h.paid===0?GT.findIndex(x=>Math.hypot(x.x-h.x,x.z-h.z)<.1):-1,f=u>=0?HT[u]:Zr(h)?h.kind==="bench"?Vr:nl:h,d=s(h),p=hx(n,h.kind,f.x,f.z,Zr(h)?Vr.rot:WT(h,d));if(p){Object.assign(h,p),n.machines.push(h),o.add(h);for(const x of vr(h))d.some(g=>g.io===x.port.io)&&l.path.push(x.outX,0,x.outZ);continue}n.shekel+=h.paid,"bricks"in h&&c.push(...gi(h,h.bricks)),"out"in h&&c.push(...gi(h.out,h.out.bricks))}n.machines=n.machines.filter(h=>h!==l),t.forEach((h,u)=>{const f=d=>d.filter(p=>o.has(p));if(XT(n,h,f(i[u].sources),f(i[u].sinks))){n.machines.push(h),o.add(h);return}n.shekel+=h.paid,c.push(...h.items.map((d,p)=>h.wares[p]??0))}),n.machines=e.filter(h=>o.has(h)),v0(n,c)}const ux=13;function ZT(n){const e=[];let t=n.length;for(;t>0&&n[t-1]===0;)t--;for(let i=0;i<t;){let s=1;for(;i+s<t&&n[i+s]===n[i];)s++;e.push(`${n[i]}x${s}`),i+=s}return e.join(" ")}function qT(n,e){const t=new Uint8Array(e);let i=0;for(const s of n?n.split(" "):[]){const[r,a]=s.split("x").map(Number);t.fill(r,i,i+a),i+=a}return t}function fx(n){const{tower:e}=n,t=e.blueprint.layerStart[e.activeLayer],i=[];for(let r=0;r<e.layerSize(e.activeLayer);r++)e.placed[t+r]&&i.push(r);const s={version:ux,seed:n.seed,time:n.time,shekel:n.shekel,layers:e.activeLayer,active:i,kinds:ZT(e.kinds),gold:n.gold,pep:n.pep,players:n.players,upgrades:n.upgrades,machines:n.machines,nextId:n.nextId,star:n.star,stats:n.stats,finishedAt:n.finishedAt};return JSON.stringify(s)}const YT=[438,410,383,358,334,312,287,266,244,224,203,186,168,153,134,120,106,92,81,69,61,51,43,35,28,22,17,12,9,6,3,2];function KT(n){const{layerStart:e}=jg(vi),t=YT.slice(0,n.layers).reduce((r,a)=>r+a,0)+n.active.length;let i=0;for(;e[i+1]<=t;)i++;const s=Array.from({length:t-e[i]},(r,a)=>a);return{...n,version:2,layers:i,active:s,star:null,finishedAt:null}}function JT(n){const e=vo(""),t=Object.fromEntries(Object.entries(n.players).map(([r,a])=>[r,{...a,x:e.x,y:e.y,z:e.z,vy:0,grounded:!0}]));let{shekel:i}=n;const s=n.machines.filter(r=>r.kind==="golem"?(Object.assign(r,{x:0,z:e.z,phase:"fetch",target:null,ramp:0,timer:0}),!0):to(vi,r.x,r.z)>vi.baseRadius+3?!0:(i+=r.paid,!1));return{...n,version:3,players:t,machines:s,shekel:i}}function QT(n){const{training:e,lift:t}=vo(""),i=Object.fromEntries(Object.entries(n.players).map(([s,r])=>[s,{...r,training:{...e},lift:t}]));return{...n,version:4,players:i}}function jT(n){const e=n0(0),t=Object.fromEntries(Object.entries(n.players).map(([s,r])=>[s,{...vo(s),...r}])),i=n.machines.map(s=>s.kind==="belt"?{...s,wares:s.items.map(()=>0)}:s);return{...n,players:t,machines:i,kinds:"",gold:0,pep:e.pep,upgrades:{...e.upgrades,...n.upgrades},stats:{...e.stats,...n.stats}}}function eA(n){const e=Object.fromEntries(Object.entries(n.players).map(([i,s])=>{const{pace:r,...a}=s,o=Math.floor(r.xp/ph(r.level)*mh(r.level));return[i,{...a,lift:null,tempo:{level:r.level,xp:o},run:null}]})),t=n.machines.map(i=>i.kind==="treadmill"?{...hi(i.id,"treadmill",0,0,0,Math.max(1,i.paid)),x:i.x,z:i.z,rot:i.rot}:ni(i.kind)?{...i,clay:i.clay*Ot.perMold}:i);return{...n,players:e,machines:t}}function nf(n,e,t){const i=n.machines.find(o=>o.kind===e&&Zr(o)),s=i?.id??n.nextId++;n.machines=n.machines.filter(o=>o!==i);const{x:r,z:a}=hx(n,e,t.x,t.z,t.rot)??t;n.machines.push(hi(s,e,r,a,t.rot,0))}function tA(n){for(const e of Object.values(n.players))e.clay=Math.min(Qs(n),e.clay*Ot.perMold);for(const e of n.machines.filter(t=>t.kind==="mold")){const{clay:t,bricks:i,paid:s}=e,r=[[0,2.4],[0,-2.4]];for(let o=2;o<=40;o++)for(let l=0;l<o*6;l++)r.push([Math.cos(l/(o*6)*Math.PI*2)*o,Math.sin(l/(o*6)*Math.PI*2)*o]);const a=[e];for(const[o,l]of r){if(a.length===3)break;const c=e.x+Math.cos(e.rot)*o+Math.sin(e.rot)*l,h=e.z-Math.sin(e.rot)*o+Math.cos(e.rot)*l;if(!Hh(n,"mold",c,h,e.rot))continue;const u=hi(n.nextId++,"mold",c,h,e.rot,0);u.dry=e.dry,a.push(u),n.machines.push(u)}a.forEach((o,l)=>{o.clay=l<t?Ot.perMold:0,o.bricks=l<i?1:0,o.paid=Math.floor(s/3)+(l<s%3?1:0)})}}function nA(n){let{shekel:e}=n;const t=[],i=hi(0,"golem",0,0,0,0),s=n.machines.filter(o=>{if(o.kind in Bn)return!0;const{paid:l,bricks:c,fine:h,out:u}=o;return e+=l,t.push(...gi({bricks:c,fine:h},c),...gi(u,u.bricks)),!1}).map(o=>o.kind==="golem"?{...o,stats:{...i.stats},job:null}:o),r=o=>s.some(l=>l.id===o),a=Object.fromEntries(Object.entries(n.players).map(([o,l])=>{const{outfit:c,...h}=l;return[o,{...h,boost:{jar:h.boost.jar,hearth:h.boost.hearth},ride:r(h.ride??void 0)?h.ride:null,run:r(h.run?.machineId)?h.run:null}]}));return{save:{...n,version:12,shekel:e,machines:s,players:a},loose:t}}function dx(n){let e=JSON.parse(n);e.version===1&&(e=KT(e)),e.version===2&&(e=JT(e)),e.version===3&&(e=QT(e)),e.version===4&&(e={...e,version:5});const t=e.version===5||e.version===6;t&&(e={...e,version:7});const{version:i}=e,s=i===8&&e.kinds!==void 0,r=i===7||s,a=i===7||i===8;i>=7&&i<=9&&(e={...s?eA(e):jT(e),version:10});const o=e.version===10;o&&(e={...e,version:11});let l=[];e.version===11&&({save:e,loose:l}=nA(e));const c=e.version===12;if(c&&(e={...e,version:13,machines:e.machines.map(p=>p.kind==="golem"?{...p,sort:vw(p.stats),name:g1(p.id)}:p)}),e.version!==ux)throw new Error(`Unbekannte Version des Spielstands: ${e.version}`);const h=e,u=n0(h.seed),{layerStart:f}=u.tower.blueprint,d=qT(h.kinds,u.tower.kinds.length);for(let p=0;p<f[h.layers];p++)u.tower.place(p,d[p]);for(const p of h.active)u.tower.place(f[h.layers]+p,d[f[h.layers]+p]);return Object.assign(u,{time:h.time,shekel:h.shekel,gold:h.gold,pep:h.pep,players:h.players,upgrades:h.upgrades,machines:h.machines,nextId:h.nextId,star:h.star,stats:h.stats,finishedAt:h.finishedAt}),o&&$T(u),v0(u,l),t&&nf(u,"bench",Vr),r&&nf(u,"treadmill",nl),a&&tA(u),c&&nf(u,"stall",Fc),u}const px=10,iA=8,sA=({fine:n,tempo:e,run:t,ride:i,boost:s})=>({fine:n,tempo:e,run:t,ride:i,boost:s}),rs=n=>Math.round(n*100)/100;function rA(n){const e=[n.id,n.kind,rs(n.x),rs(n.z),rs(n.rot),n.paid];return n.kind==="mold"&&e.push(n.clay,rs(n.dry),n.bricks),n.kind==="crate"&&e.push(n.bricks,bc(n.fine)),n.kind==="belt"&&e.push(n.path.map(rs).join(" "),n.items.map(rs).join(" "),n.rev,n.pathRev,n.wares.join("")),n.kind==="golem"&&e.push(n.phase,n.bricks,rs(n.timer),bc(n.fine),n.job??0,m1.map(t=>n.stats[t]).join(" "),n.sort,n.name),n.kind==="stall"&&e.push(rs(n.next),JSON.stringify(n.offers)),aA(n)&&e.push(n.bricks,bc(n.fine),n.out.bricks,bc(n.out.fine),n.clay,Math.round(n.heat),rs(n.speed),Number(n.on),rs(n.note),n.level??0),e}const bc=n=>n?n.join(" "):"",wc=n=>n?{fine:Kc(n)}:{},aA=n=>po.includes(n.kind),Kc=n=>n?String(n).split(" ").map(Number):[];function oA(n){const[e,t,i,s,r,a,o,l,c,h,u,f,d,p,x,g]=n,m={id:e,x:i,z:s,rot:r,paid:a};switch(t){case"mold":return{...m,kind:t,clay:o,dry:l,bricks:c};case"crate":return{...m,kind:t,bricks:o,...wc(l),timer:0};case"golem":{const[_,E,M]=Kc(f);return{...m,kind:t,phase:o,bricks:l,timer:c,ramp:0,target:null,...wc(h),job:u||null,stats:{strength:_,speed:E,skill:M},sort:d,name:p}}case"belt":return{...m,kind:t,path:Kc(o),items:Kc(l),rev:c,pathRev:h,wares:[...String(u??"")].map(Number)};case"hopper":return{...m,kind:t,timer:0};case"stall":return{...m,kind:t,next:o,offers:JSON.parse(l)};case"fan":case"bench":case"treadmill":return{...m,kind:t};default:return{...m,kind:t,bricks:o,...wc(l),out:{bricks:c,...wc(h)},clay:u,heat:f,speed:d,on:p===1,note:x,level:g,timer:0,air:[]}}}const pi=n=>typeof n=="number"&&Number.isFinite(n),Xa=(n,e,t)=>Math.max(e,Math.min(t,n)),lA=["mold","fan","crate","hopper",...po];function xd(n){return(typeof n=="string"?[...n.replace(/[\p{C}\s]+/gu," ").trim()].slice(0,16).join(""):"")||"Baumeister"}function cA(n){if(!Array.isArray(n)||n.length!==5||!n.every(pi))return null;const[e,t,i,s,r]=n;return[Xa(e,-85,tn.halfWidth),Xa(t,0,400),Xa(i,tn.minZ,tn.waterZ+1),s,Xa(r,-1.5,1.5)]}function hA(n,e){if(typeof n!="object"||n===null)return null;const t=n;switch(t.type){case"scoop":return{type:"scoop",playerId:e};case"layBelt":return(t.from===null||pi(t.from))&&Array.isArray(t.points)&&t.points.length<=(nn.maxPieces+1)*2&&t.points.every(pi)?{type:"layBelt",playerId:e,from:t.from,points:t.points}:null;case"removeBelt":return pi(t.machineId)&&(t.at===null||pi(t.at))?{type:"removeBelt",playerId:e,machineId:t.machineId,at:t.at}:null;case"stopTraining":return{type:"stopTraining",playerId:e};case"lift":return pi(t.pos)?{type:"lift",playerId:e,pos:Xa(t.pos,0,1)}:null;case"stride":return pi(t.speed)?{type:"stride",playerId:e,speed:Xa(t.speed,0,cn.maxSpeed)}:null;case"fillMold":case"takeBricks":case"remove":case"startTraining":case"use":case"store":case"improve":case"assign":case"dismiss":return pi(t.machineId)?{type:t.type,playerId:e,machineId:t.machineId}:null;case"hire":return pi(t.machineId)&&pi(t.offerId)?{type:"hire",playerId:e,machineId:t.machineId,offerId:t.offerId}:null;case"blow":return t.machineId===null||pi(t.machineId)?{type:"blow",playerId:e,machineId:t.machineId}:null;case"placeBlock":return Number.isInteger(t.blockId)?{type:"placeBlock",playerId:e,blockId:t.blockId}:null;case"swapBlock":return Number.isInteger(t.blockId)?{type:"swapBlock",playerId:e,blockId:t.blockId}:null;case"buyUpgrade":return ja.includes(t.kind)?{type:"buyUpgrade",playerId:e,kind:t.kind}:null;case"build":return lA.includes(t.kind)&&pi(t.x)&&pi(t.z)&&pi(t.rot)?{type:"build",playerId:e,kind:t.kind,x:t.x,z:t.z,rot:t.rot}:null;default:return null}}const uA=.08,fA=12e3;class bl extends Error{constructor(e){super(e),this.reason=e}}class _0{constructor(e,t,i,s){this.link=e,this.game=t,this.player=t.players[i],this.names=new Map(s),e.onMessage=r=>this.receive(r),e.onClose=()=>this.end(),this.alive=setInterval(()=>{Date.now()-this.lastHeard>fA?this.end():this.send({t:"ping"})},2e3)}names;player;targets=new Map;timer=0;lastHeard=Date.now();alive;ended=!1;liftSince=0;onEnd=()=>{};static join(e,t,i=15e3){return new Promise((s,r)=>{const a=l=>{clearTimeout(o),e.onClose=()=>{},e.close(),r(new bl(l))},o=setTimeout(()=>a("network"),i);e.onClose=()=>a("lost"),e.onMessage=l=>{const c=l;if(c.t==="refused")return a(c.reason);if(c.t==="welcome")try{const h=new _0(e,dx(c.save),c.id,c.names);clearTimeout(o),s(h)}catch(h){console.error(h),a("version")}},e.send({t:"hello",protocol:px,name:t})})}send(e){this.ended||this.link.send(e)}position(){const{x:e,y:t,z:i,yaw:s,pitch:r}=this.player;return[e,t,i,s,r]}run(e){if(e.type==="blow"&&(this.player.blowing=e.machineId),e.type==="startTraining"||e.type==="lift"||e.type==="stride"||e.type==="stopTraining"){if(!c0(this.game,e))return!1;e.type==="startTraining"&&(this.liftSince=Date.now())}return e.type==="use"&&this.game.machines.some(t=>t.id===e.machineId&&t.kind==="flinger")&&D1(this.game,this.player),this.send({t:"cmd",pos:this.position(),cmd:e}),!0}receive(e){this.lastHeard=Date.now(),e.t==="bye"?this.end():e.t==="state"&&this.apply(e)}apply(e){const{game:t,player:i}=this;Object.assign(t,{time:e.time,shekel:e.shekel,gold:e.gold,pep:e.pep,upgrades:e.upgrades,star:e.star,stats:e.stats,finishedAt:e.finishedAt}),t.recent=new Array(e.rate).fill(e.time);const s=new Set;for(const[r,a,[o,l,c,h,u],f,d,p,x,{tempo:g,run:m,fine:_,...E}]of e.players){s.add(r),this.names.set(r,a);const M=t.players[r]??=vo(r);Object.assign(M,{clay:f,bricks:d,fine:_,...E}),M!==i?Object.assign(M,{x:o,y:l,z:c,yaw:h,pitch:u,training:p,lift:x,tempo:g,run:m}):Date.now()-this.liftSince>1500&&(x||(i.lift=null),m||(i.run=null)),M===i&&!i.lift&&(M.training=p),M===i&&!i.run&&(M.tempo=g)}for(const r of Object.keys(t.players))s.has(r)||r===i.id||(delete t.players[r],this.names.delete(r));for(const r of e.machines){const a=oA(r),o=t.machines.findIndex(c=>c.id===a.id),l=t.machines[o];a.kind==="belt"&&a.path.length===0&&l?.kind==="belt"&&(a.path=l.path),a.kind==="golem"&&(this.targets.set(a.id,{x:a.x,z:a.z}),o>=0&&(a.x=t.machines[o].x,a.z=t.machines[o].z)),o>=0&&a.id===i.ride&&Object.assign(a,{x:l.x,z:l.z,rot:l.rot}),o>=0?t.machines[o]=a:t.machines.push(a)}if(e.gone.length){t.machines=t.machines.filter(r=>!e.gone.includes(r.id));for(const r of e.gone)this.targets.delete(r)}for(const r of e.events){if(r.type==="place"){if(t.tower.placed[r.blockId])continue;t.tower.place(r.blockId,r.kind)}r.type==="swap"&&t.tower.swap(r.blockId,r.kind),!((r.type==="lift"||r.type==="strengthUp"||r.type==="stride"||r.type==="tempoUp")&&r.by===i.id)&&t.events.push(r)}}update(e){const t=Math.min(1,e*11);for(const i of this.game.machines){i.kind==="belt"&&f1(i,e);const s=i.kind==="golem"?this.targets.get(i.id):void 0;if(!s)continue;const r=i;r.x+=(s.x-r.x)*t,r.z+=(s.z-r.z)*t}this.timer+=e,!(this.timer<uA)&&(this.timer=0,this.send({t:"pos",pos:this.position()}))}end(){this.ended||(this.leave(),this.onEnd())}leave(){this.ended=!0,clearInterval(this.alive),this.link.close()}}const dA=.1,pA=20;class mA{constructor(e,t,i){this.game=e,this.names.set(t,xd(i))}names=new Map;guests=new Map;sent=new Map;sentPaths=new Map;events=[];timer=0;dirty=!1;nextPlayer=2;onJoin=()=>{};onLeave=()=>{};get guestCount(){return this.guests.size}accept(e){let t=null;e.onMessage=i=>{if(typeof i!="object"||i===null)return;const s=i;if(!t){s.t==="hello"&&(t=this.join(e,s));return}if(!this.guests.has(t.id)||(t.silent=0,s.t!=="pos"&&s.t!=="cmd"))return;const r=cA(s.pos),a=this.game.players[t.id];if(!r||([a.x,a.y,a.z,a.yaw,a.pitch]=r,s.t!=="cmd"))return;const o=hA(s.cmd,t.id);o&&(c0(this.game,o),this.dirty=!0)},e.onClose=()=>{t&&this.drop(t)}}join(e,t){const i=o=>(e.send({t:"refused",reason:o}),null);if(t.protocol!==px)return i("version");if(this.guests.size+1>=iA)return i("full");this.broadcast();const s=`p${this.nextPlayer++}`,r=xd(t.name);this.game.players[s]=vo(s),this.names.set(s,r);const a={id:s,link:e,silent:0};return this.guests.set(s,a),e.send({t:"welcome",id:s,save:fx(this.game),names:[...this.names]}),this.dirty=!0,this.onJoin(r),a}drop(e){if(!this.guests.delete(e.id))return;const t=this.names.get(e.id);this.names.delete(e.id),delete this.game.players[e.id],e.link.close(),this.dirty=!0,this.onLeave(t)}update(e,t){if(this.guests.size!==0){this.events.push(...t);for(const i of[...this.guests.values()])(i.silent+=e)>pA&&this.drop(i);this.timer+=e,(this.timer>=dA||this.dirty)&&this.broadcast()}}broadcast(){const{game:e,sent:t}=this;this.timer=0,this.dirty=!1;const i=[],s=new Set;for(const o of e.machines){if(s.add(o.id),o.kind==="belt"&&t.get(o.id)===String(o.rev))continue;const l=rA(o),c=o.kind==="belt"?String(o.rev):JSON.stringify(l);t.get(o.id)!==c&&(t.set(o.id,c),o.kind==="belt"&&(this.sentPaths.get(o.id)===o.pathRev&&(l[6]=""),this.sentPaths.set(o.id,o.pathRev)),i.push(l))}const r=[...t.keys()].filter(o=>!s.has(o));for(const o of r)t.delete(o),this.sentPaths.delete(o);const a={t:"state",time:e.time,shekel:e.shekel,gold:e.gold,pep:e.pep,upgrades:e.upgrades,star:e.star,stats:e.stats,finishedAt:e.finishedAt,rate:e.recent.length,machines:i,gone:r,events:this.events,players:Object.values(e.players).map(o=>[o.id,this.names.get(o.id)??"",[o.x,o.y,o.z,o.yaw,o.pitch],o.clay,o.bricks,o.training,o.lift,sA(o)])};this.events=[];for(const o of this.guests.values())o.link.send(a)}close(){for(const e of[...this.guests.values()])e.link.send({t:"bye"}),this.guests.delete(e.id),this.names.delete(e.id),delete this.game.players[e.id],setTimeout(()=>e.link.close(),300)}}const gA="modulepreload",xA=function(n,e){return new URL(n,e).href},Nm={},mx=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=a(t.map(h=>{if(h=xA(h,i),h in Nm)return;Nm[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const g=o[x];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":gA,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((x,g)=>{p.addEventListener("load",x),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},gx="babelturm-",Um="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",M0=6,vA={reliable:!0,serialization:"binary"},_A=()=>[...crypto.getRandomValues(new Uint8Array(M0))].map(n=>Um[n%Um.length]).join(""),xx=n=>n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,M0),vd=n=>n.length===M0;function vx(n){const e={send(t){n.open&&n.send(t)},close(){n.close()},onMessage:()=>{},onClose:()=>{}};return n.on("data",t=>e.onMessage(t)),n.on("close",()=>e.onClose()),n.on("error",()=>e.onClose()),e}async function MA(n){const{Peer:e}=await mx(async()=>{const{Peer:i}=await import("./bundler-DxzfjLKg.js");return{Peer:i}},[],import.meta.url),t=i=>new Promise((s,r)=>{const a=_A(),o=new e(gx+a);let l=!1,c=!1;const h=setTimeout(()=>{o.destroy(),r(new bl("network"))},15e3);o.on("open",()=>{l||(l=!0,clearTimeout(h),s({code:a,close(){c=!0,setTimeout(()=>o.destroy(),500)}}))}),o.on("connection",u=>{const f=vx(u);u.on("open",()=>n(f))}),o.on("disconnected",()=>{l&&!c&&setTimeout(()=>{!c&&!o.destroyed&&o.disconnected&&o.reconnect()},2e3)}),o.on("error",u=>{l||(clearTimeout(h),o.destroy(),u.type==="unavailable-id"&&i>0?t(i-1).then(s,r):r(new bl("network")))})});return t(3)}async function yA(n){const{Peer:e}=await mx(async()=>{const{Peer:t}=await import("./bundler-DxzfjLKg.js");return{Peer:t}},[],import.meta.url);return new Promise((t,i)=>{const s=new e;let r=!1;const a=l=>{r||(r=!0,clearTimeout(o),s.destroy(),i(new bl(l)))},o=setTimeout(()=>a("network"),2e4);s.on("error",l=>a(l.type==="peer-unavailable"?"missing":"network")),s.on("open",()=>{if(r)return;const l=s.connect(gx+n,vA),c=vx(l),h=c.close;c.close=()=>{h(),setTimeout(()=>s.destroy(),500)},l.on("open",()=>{r||(r=!0,clearTimeout(o),t(c))}),l.on("error",()=>a("network"))})})}function SA(n,e){const t=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), ${n})`],{type:"text/javascript"})),i=new Worker(t);URL.revokeObjectURL(t),i.onmessage=e}const y0=Array.from({length:8},(n,e)=>{const t=e/8*Math.PI*2;return[Math.cos(t)*Zt.radius,Math.sin(t)*Zt.radius]});function sf(n,e,t,i){const s=i+Zt.stepUp,r=i+Zt.height;return y0.some(([a,o])=>n.tower.blocked(e+a,t+o,s,r))}function bA(n,e){const t=e.ride===null?void 0:n.machines.find(s=>s.id===e.ride)?.kind,i=e.y<.5&&n.machines.some(s=>s.kind==="walkway"&&Cl(s,e.x,e.z)===0);return(1+Zt.speedPerLevel*n.upgrades.speed+cn.speedPerLevel*e.tempo.level+(n.time<e.boost.jar?Xs.jar.speed:0))*(1+Er(n,"procession"))*(i?tw.speed:1)*(t==="cart"?Jf.speed:1)}function wA(n,e){const t=n.fly;t.t=Math.min(1,t.t+e/ms.player);const[i,s,r]=t.from.map((a,o)=>a+(t.to[o]-a)*t.t);Object.assign(n,{x:i,y:s+Math.sin(t.t*Math.PI)*24,z:r,vy:0,grounded:!1}),t.t===1&&(n.fly=null,n.y=t.to[1]+.05)}function EA(n,e,t,i){let s=n.tower.ground(e,t,i,Zt.stepUp);for(const[r,a]of y0)s=Math.max(s,n.tower.ground(e+r,t+a,i,Zt.stepUp));return s}function TA(n,e,t){const i=e-n.x,s=t-n.z;if(ia(n.kind)){const c=io(n.kind)+Zt.radius,h=Math.hypot(i,s);return h<c&&h>1e-4?[n.x+i/h*c,n.z+s/h*c]:[e,t]}const[r,a]=Sr(n),o=Math.abs(i)-r/2,l=Math.abs(s)-a/2;if(o>=Zt.radius||l>=Zt.radius)return[e,t];if(o>0&&l>0){const c=Math.hypot(o,l),h=Zt.radius/c;return c<Zt.radius?[n.x+Math.sign(i)*(r/2+o*h),n.z+Math.sign(s)*(a/2+l*h)]:[e,t]}return o>l?[n.x+(Math.sign(i)||1)*(r/2+Zt.radius),t]:[e,n.z+(Math.sign(s)||1)*(a/2+Zt.radius)]}function AA(n,e,t,i){if(e.fly){wA(e,i);return}const s=(t.run?Zt.run:Zt.walk)*bA(n,e),r=Math.hypot(t.forward,t.right)||1,a=t.forward/r*s*i,o=t.right/r*s*i,l=Math.sin(e.yaw),c=Math.cos(e.yaw);let h=e.x-l*a+c*o,u=e.z-c*a-l*o;if(h=Math.max(-85,Math.min(tn.halfWidth,h)),u=Math.max(tn.minZ,Math.min(tn.waterZ+.8,u)),e.y<1)for(const d of n.machines)d.kind==="golem"||d.kind==="belt"||d.id===e.ride||ni(d.kind)&&gt[d.kind].flat||([h,u]=TA(d,h,u));sf(n,h,e.z,e.y)||(e.x=h),sf(n,e.x,u,e.y)||(e.z=u),sf(n,e.x,e.z,e.y)&&(e.y=Math.max(...y0.map(([d,p])=>n.tower.surface(e.x+d,e.z+p))),e.vy=0);const f=EA(n,e.x,e.z,e.y);t.jump&&e.grounded&&(e.vy=Zt.jump,e.grounded=!1),e.vy-=Zt.gravity*i,e.y+=e.vy*i,e.y<=f||e.grounded&&e.y-f<Zt.stepUp?(e.y=f,e.vy=0,e.grounded=!0):e.grounded=!1}let ol=Al.speed;function gr(n,e,t,i,s=ol){const r=e-n.x,a=t-n.z,o=Math.hypot(r,a),l=s*i;return o<=l?(n.x=e,n.z=t,!0):(n.x+=r/o*l,n.z+=a/o*l,n.rot=Math.atan2(r,a),!1)}function _d(n,e,t,i,s){const{params:r}=n.tower.blueprint,a=r.baseRadius+.8,o=e.z-r.z,l=i-r.z,c=Math.hypot(e.x,o),h=t-e.x,u=i-e.z,f=Math.max(0,Math.min(1,-(e.x*h+o*u)/(h*h+u*u||1)));if(Math.hypot(e.x+h*f,o+u*f)>=a-.3)return gr(e,t,i,s);if(c<a)return gr(e,e.x/(c||1)*(a+.1),o/(c||1)*(a+.1)+r.z,s),!1;const d=Math.sign(e.x*l-o*t)||1,p=Math.atan2(o,e.x)+d*.15;return gr(e,Math.cos(p)*(a+.1),Math.sin(p)*(a+.1)+r.z,s),!1}const S0=(n,e)=>to(n.tower.blueprint.params,e.x,e.z)<n.tower.blueprint.params.baseRadius;function rf(n,e){const{params:t}=n.tower.blueprint,i=S0(n,e);let s=null,r=1/0;const a=(o,l)=>{const c=i===(o.ramp!==null)?0:200,h=Math.hypot(o.x-e.x,o.z-e.z)+c+(l>0?0:1e3);h<r&&(r=h,s=o)};for(const o of n.machines)if(o.kind==="crate"||o.kind==="store")a({from:o,x:o.x,z:o.z,ramp:null,bricks:o.bricks},o.bricks);else if(o.kind==="belt"&&!mw(n,o)){const l=Ki(o),c=ti(o),h=l.y>.1?r1(t,n.tower.activeLayer,l.x,l.z,l.y+.3)?.s??null:null;a({from:o,x:l.x,z:l.z,ramp:h,bricks:td(o,c-nn.pickup,c)},td(o,c-nn.lookAhead,c))}return s}function RA(n,e){const t=Math.min(x1(e),n.bricks);if(n.from.kind!=="belt"){Xr(n.from,e,t);return}const i=ti(n.from);d1(n.from,i-nn.pickup,i,t,e)}function CA(n,e,t){if(e.job===null)return!1;const i=n.machines.find(r=>r.id===e.job);if(!i)return e.job=null,e.timer=0,!1;if(e.bricks>0&&!n.tower.finished)return!1;if(e.target=null,S0(n,e))return e.phase="return",!1;e.phase!=="fetch"&&(e.phase="fetch",e.timer=0),ol=L1(n)*v1(e);const s=y1(i,fa(n,i).indexOf(e));return Math.hypot(e.x-s.x,e.z-s.z)>.01&&!_d(n,e,s.x,s.z,t)?(e.timer=0,!0):(e.rot=i.rot+Math.PI,e.timer=1,!0)}function PA(n,e,t,i){const{tower:s}=n;ol=L1(n)*v1(e);const{params:r}=s.blueprint,a=Qd(r),o=e0(r,s.activeLayer);switch(e.phase){case"fetch":{if(s.finished)return;const l=rf(n,e);if(!l)return;const c=S0(n,e);if(c&&l.ramp===null){e.phase="return";return}if(!c&&l.ramp!==null){e.ramp=a,e.phase="approach";return}const h=e.id*2.4,u=l.from.kind==="belt"?1.3:io(l.from.kind)+.4,f=l.x+Math.cos(h)*u,d=l.z+Math.sin(h)*u;if(!(c?gr(e,f,d,i):_d(n,e,f,d,i))||(e.timer+=i,!(l.bricks>=x1(e)||l.bricks>0&&e.timer>Al.patience)))return;RA(l,e),e.timer=0,e.ramp=l.ramp??a,e.phase=l.ramp===null?"approach":"search";return}case"approach":{if(s.activeLayer===0){e.phase="search";return}const l=il(r,a),c=Kd(a),h=r.baseRadius+1,u={x:Math.cos(c)*h,z:Math.sin(c)*h+r.z};if(Math.hypot(e.x-u.x,e.z-u.z)>1.5&&to(r,e.x,e.z)>=r.baseRadius){_d(n,e,u.x,u.z,i);return}gr(e,l.x,l.z,i)&&(e.phase="climb");return}case"climb":{const l=e.bricks>0?o:rf(n,e)?.ramp??-1/0;if(e.ramp>=l){e.phase=e.bricks>0?"search":"fetch";return}const c=Math.max(.6,no(r,e.ramp));e.ramp=Math.min(l,e.ramp+ol*i/(Math.PI*2*c));const h=il(r,e.ramp);e.rot=Math.atan2(h.x-e.x,h.z-e.z),e.x=h.x,e.z=h.z;return}case"search":{if(s.finished||e.bricks===0){e.phase="return";return}if(e.ramp<o&&s.surface(e.x,e.z)<s.activeLayer*jt-1){const h=il(r,e.ramp);if(e.ramp<=a){e.phase="approach";return}gr(e,h.x,h.z,i)&&(e.phase="climb");return}const l=n.star?.blockId,c=s.nearestFree(e.x,e.z,1/0,h=>t.has(h)||h===l)??s.nearestFree(e.x,e.z,1/0,h=>t.has(h));if(!c)return;e.target=c.id,t.add(c.id),e.phase="deliver";return}case"deliver":{if(e.target===null||!s.canPlace(e.target)){Fm(e,t),e.phase="search";return}const l=s.blueprint.blocks[e.target];if(Math.hypot(l.x-e.x,l.z-e.z)>1){gr(e,l.x,l.z,i);return}e.timer=0,e.phase="place";return}case"place":{if(e.timer+=i,e.timer<Sw(e))return;e.timer=0;const l=kn(e);e.target!==null&&Ll(n,e.target,"golem",l)&&(Ui(e,l),n.stats.placedByGolems++),Fm(e,t),e.phase=e.bricks>0?"search":"return";return}case"return":{const l=to(r,e.x,e.z),c=r.baseRadius+1;if(l<c&&e.job===null&&e.bricks===0&&!s.finished&&(rf(n,e)?.ramp??null)!==null){e.timer=0,e.phase="fetch";return}if(l<c){const h=Math.atan2(e.z-r.z+.5,e.x);gr(e,Math.cos(h)*(c+.1),Math.sin(h)*(c+.1)+r.z,i,ol*1.3);return}e.phase=e.bricks>0?"approach":"fetch",e.ramp=a;return}}}function Fm(n,e){n.target!==null&&e.delete(n.target),n.target=null}const bh=1/30,Om=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function LA(n,e=bh){for(n.time+=e,n.star&&n.time>n.star.until&&(n.star=null);n.recent.length&&n.recent[0]<n.time-60;)n.recent.shift();const t=n.machines.filter(s=>s.kind==="mold");for(const s of t)if(!(s.clay<Ot.perMold)&&(s.dry+=e*Nw(n,s)/_i.dryTime,!(s.dry<1))){s.clay=0,s.dry=0,s.bricks=_i.bricks;for(const r of Object.values(n.players))r.blowing===s.id&&(r.blowing=null,n.stats.blown++);n.events.push({type:"moldReady",x:s.x,z:s.z})}const i=new Set;for(const s of n.machines)if(s.kind==="golem"&&s.target!==null&&i.add(s.target),Ml(s))for(const r of s.air)i.add(r.block);for(const s of Object.values(n.players)){if(s.ride===null)continue;const r=n.machines.find(a=>a.id===s.ride);if(!r){s.ride=null;continue}Object.assign(r,{x:s.x-Math.sin(s.yaw)*Jf.reach,z:s.z-Math.cos(s.yaw)*Jf.reach,rot:s.yaw})}Math.round(n.time/bh)%10===0&&Ww(n);for(const s of n.machines)if(s.kind==="hopper"){if(s.timer+=e*(1+_s(n,s)),s.timer<xl.interval)continue;s.timer=0;const r=n.machines.find(a=>Om(s,a)<=xl.radius&&a.kind!=="clayPile"&&wr(a)>0);r&&(r.clay+=Math.min(Ot.perMold,wr(r)))}else if(s.kind==="crate"){if(s.timer+=e*(1+_s(n,s)),s.timer<Za.interval||(s.timer=0,s.bricks>=Za.capacity))continue;for(const r of n.machines){const a=t0(r);if(!(!a||a.bricks===0||Om(s,r)>Za.radius)){Ui(a,kn(a)),fi(s,0);break}}}else s.kind==="belt"?gw(n,s,e):s.kind==="stall"?Ew(n,s):s.kind==="golem"?CA(n,s,e)||PA(n,s,i,e):Ml(s)&&Xw(n,s,e,i)}const Ec=n=>`${n*100}%`;class IA{root=document.createElement("div");cheer=document.createElement("div");parts={};constructor(){this.root.className="training",this.root.hidden=!0,this.root.innerHTML=`
      <div class="t-result" data-p="result"></div>
      <div class="panel t-box">
        <header><b data-p="combo"></b><b data-p="factor"></b></header>
        <div class="t-track" data-p="track"><i class="good" data-p="good"></i><i class="perfect" data-p="perfect"></i><i class="needle" data-p="needle"></i></div>
        <p>${ee.training.keys}</p>
        <footer><span data-p="level"></span><div class="bar"><i data-p="xp"></i></div></footer>
      </div>`,this.root.querySelectorAll("[data-p]").forEach(e=>{this.parts[e.dataset.p]=e}),this.cheer.className="t-cheer",this.cheer.setAttribute("role","status"),document.getElementById("ui").append(this.root,this.cheer)}set(e,t){const i=this.parts[e];i.textContent!==t&&(i.textContent=t)}zone(e,t,i){this.parts[e].style.left=Ec(t-i),this.parts[e].style.width=Ec(i*2)}update(e){const t=e.lift;if(this.root.hidden=!t,!t){this.set("result","");return}this.set("combo",t.combo>0?ee.training.combo(t.combo):ee.training.title),this.set("factor",ee.training.factor(w1(t.combo))),this.zone("good",t.target,pn.good),this.zone("perfect",t.target,pn.perfect),this.parts.needle.style.left=Ec(t.pos);const{level:i,xp:s}=e.training,r=ph(i);this.set("level",ee.training.level(i,s,r)),this.parts.xp.style.width=Ec(s/r)}replay(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}result(e,t){const i=this.parts.result;i.textContent=ee.training.result[e]+(t>0?` +${t}`:""),i.dataset.quality=e,this.replay(i,"show")}levelUp(e,t){this.cheer.innerHTML=`<b>${e}</b><span>${t}</span>`,this.replay(this.cheer,"show")}}class kA{root=document.createElement("div");parts={};constructor(){this.root.className="training treadmill",this.root.hidden=!0,this.root.innerHTML=`
      <div class="panel t-box">
        <header><b>${ee.treadmill.title}</b><b class="r-speed" data-p="speed"></b></header>
        <div class="t-track"><i class="r-zone"></i><i class="r-fill" data-p="fill"></i><i class="needle"></i></div>
        <div class="r-call"><b data-p="call"></b><b data-p="gain"></b></div>
        <p>${ee.treadmill.keys}</p>
        <footer><span data-p="level"></span><div class="bar"><i data-p="xp"></i></div></footer>
      </div>`,this.root.querySelectorAll("[data-p]").forEach(e=>{this.parts[e.dataset.p]=e}),this.root.style.setProperty("--fast",`${cn.fast/cn.maxSpeed*100}%`),document.getElementById("ui").append(this.root)}set(e,t){const i=this.parts[e];i.textContent!==t&&(i.textContent=t)}update(e,t){const i=t.run;if(this.root.hidden=!i,!i)return;const s=i.speed>=cn.fast,{level:r,xp:a}=t.tempo,o=mh(r);this.root.classList.toggle("fast",s),this.set("speed",ee.treadmill.speed(i.speed)),this.parts.fill.style.width=`${i.speed/cn.maxSpeed*100}%`,this.set("call",s?ee.treadmill.fast:ee.treadmill.slow),this.set("gain",ee.treadmill.gain(T1(e,s))),this.set("level",ee.treadmill.level(r,a,o)),this.parts.xp.style.width=`${a/o*100}%`}}const ar=(n,e="",t="")=>{const i=document.createElement(n);return i.className=e,i.textContent=t,i};function DA(n,e,t){const i=ar("div","sheet admin"),s=ar("header");s.append(ar("h1","",sn.title),ar("small","",sn.close)),i.append(s);const r=(c,...h)=>{const u=ar("div","row");u.append(...h),i.append(ar("h2","",c),u)},a=(c,h)=>{const u=ar("button","quiet",c);return u.onclick=h,u};r(sn.endless,...["money","gold","unlock"].map(c=>{const h=a(sn[c],()=>{n[c]=!n[c],h.setAttribute("aria-pressed",String(n[c])),t.change()});return h.setAttribute("aria-pressed",String(n[c])),h}));const o=[1,3,10].map(c=>{const h=a(`×${c}`,()=>{t.speed(c);for(const u of o)u.setAttribute("aria-pressed",String(u===h))});return h.setAttribute("aria-pressed",String(c===e)),h});r(sn.speed,...o),r(sn.tower,a(sn.layer,()=>t.layers(1)),a(sn.layers,()=>t.layers(5)),a(sn.up,()=>t.teleport(!0)),a(sn.down,()=>t.teleport(!1))),r(sn.hands,...sn.bricks.map((c,h)=>a(c,()=>t.hands(h))),a(sn.carved,()=>t.hands(7))),r(sn.factory,a(sn.buildAll,()=>t.buildAll()),a(sn.golems,()=>t.golems()),a(sn.supply,()=>t.supply()),a(sn.upgrades,()=>t.upgrades()));const l=ar("button","big",sn.play);return l.onclick=()=>t.close(),i.append(l),i}const NA={clay:["mold","fan","hopper"],haul:["crate"],belts:["belt"]},zm=n=>[...NA[n]??[],...po.filter(e=>gt[e].cat===n)],UA={recent:"table",clay:"mold",haul:"cart",belts:"belt",power:"gearbox",refine:"polishWheel",gold:"crucible",tower:"trebuchet",monuments:"chisel",rest:"drum",self:"bench"};let Bm="clay";const Xt=(n,e="",t="")=>{const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i};class FA{constructor(e,t,i,s,r,a){this.g=e,this.recent=t,this.icons=i,this.coins=s,this.buy=r;const o=Xt("div","shop-side"),l=Xt("div","shop-main"),c=Xt("div","shop-tabs"),h=Xt("button","quiet shop-close","✕");h.setAttribute("aria-label",ee.shopHint),h.onclick=a,Object.assign(this.search,{type:"text",placeholder:Xe.search,autocomplete:"off",spellcheck:!1}),this.search.setAttribute("aria-label",Xe.search),this.search.oninput=()=>this.show();for(const d of["recent",...Zp,"self"]){const p=Xt("button","shop-tab");p.append(this.icon(UA[d]),Xt("span","",nm[d]),Xt("small")),p.onclick=()=>{this.tab=Bm=d,this.search.value="",this.show()},this.tabs.set(d,p),c.append(p)}const u=Xt("header");u.append(Xt("h1","",ee.shop),Xt("small","",ee.shopHint)),o.append(h,this.search,c),l.append(u,this.title,this.grid),this.sheet.append(o,l),this.sheet.addEventListener("keydown",d=>{d.target===this.search&&d.code==="Escape"&&(d.stopPropagation(),this.search.blur(),this.sheet.focus())}),this.sheet.tabIndex=-1;const f=d=>{if(!this.sheet.isConnected){removeEventListener("keydown",f);return}d.code!=="KeyF"||d.target===this.search||d.metaKey||d.ctrlKey||(d.preventDefault(),this.search.focus())};addEventListener("keydown",f),this.show()}sheet=Xt("div","sheet shop");tabs=new Map;title=Xt("h2");grid=Xt("div","cards");search=Xt("input");cards=[];tab=Bm;icon(e){const t=this.icons.get(e),i=Xt("img");return i.alt="",t?i.src=t:i.hidden=!0,i}kinds(e){return e==="recent"?[...this.recent]:e==="self"?[...ja]:zm(e)}show(){const e=this.search.value.trim().toLowerCase(),t=[...Zp.flatMap(zm),...ja],i=e?t.filter(s=>`${Gs[s].name} ${Gs[s].text} ${s in $o?ad[$o[s]]:""}`.toLowerCase().includes(e)):this.kinds(this.tab);!e&&this.tab!=="recent"&&i.sort((s,r)=>zc(s)-zc(r)),this.title.textContent=e?`„${this.search.value.trim()}“`:nm[this.tab],this.cards=i.map(s=>{const r=Xt("button","card"),a=Xt("footer"),o=Xt("strong");o.innerHTML=`${this.coins}<i></i>`,a.append(o,Xt("small"));const l=Xt("div","card-head");this.icons.has(s)&&l.append(this.icon(s));const c=Xt("div");if(c.append(Xt("b","",Gs[s].name)),l.append(c),r.append(l),s in $o){const h=s,u=ua[h];c.append(Xt("em","task",ad[$o[h]]));const f=[B1[h],u&&Li.slots(u.slots,u.stat)].filter(Boolean).join(" · ");f&&r.append(Xt("small","flow",f))}return r.append(Xt("span","",Gs[s].text),a),r.onclick=()=>this.buy(s),{kind:s,e:r}}),this.grid.replaceChildren(...this.cards.map(s=>s.e)),i.length===0&&this.grid.append(Xt("p","",e?Xe.nothing:Xe.noRecent)),this.refresh(this.g)}refresh(e){this.g=e;const t=(s,r)=>{s.textContent!==r&&(s.textContent=r)},i=this.search.value.trim()!=="";for(const[s,r]of this.tabs)r.classList.toggle("on",!i&&s===this.tab),t(r.querySelector("small"),String(this.kinds(s).length));for(const{kind:s,e:r}of this.cards){const a=oo(e,s),o=l0(e,s);r.disabled=!o||a===null||e.shekel<a,r.classList.toggle("locked",!o),t(r.querySelector("strong i"),o?a===null?ee.soldOut:Dt(a):Xe.locked(Dt(zc(s)))),r.querySelector("strong svg").toggleAttribute("hidden",a===null||!o);const l=s in e.upgrades?U1(e,s):e.machines.filter(c=>c.kind===s).length;t(r.querySelector("footer small"),l?ee.owned(l):"")}}}const Mt=(n,e="",t="")=>{const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i},Gm=`<svg viewBox="0 0 34 34" aria-hidden="true" stroke="#3b2515" stroke-width="1.6">${[[17,24],[15.5,18],[18,12]].map(([n,e])=>`<path d="M${n-12} ${e}v4a12 5 0 0 0 24 0v-4z" fill="#c08d35"/><ellipse cx="${n}" cy="${e}" rx="12" ry="5" fill="#f0c964"/>`).join("")}<ellipse cx="18" cy="12" rx="4.5" ry="1.8" fill="#c08d35"/></svg>`,Hm=n=>{const e=Math.floor(n/60);return e>=60?`${Math.floor(e/60)} h ${e%60} min`:`${e} min`};class OA{constructor(e){this.cb=e,this.toasts.setAttribute("role","status"),this.fps.hidden=!0,this.hud.append(this.top,this.money,this.rate,this.gold,this.carry,this.cross,this.prompt,this.hint,this.fps,Mt("div","panel menukey",`<kbd>Q</kbd> ${ee.shop}`)),this.root.append(this.hud,this.toasts);for(let t=0;t<24;t++){const i=Mt("div","pop");i.hidden=!0,this.hud.append(i),this.pops.push({e:i,x:0,y:0,z:0,t:1})}}root=document.getElementById("ui");hud=Mt("div");top=Mt("div","top",'<div class="panel"><b></b> <span></span><div class="bar"><i></i></div></div><small></small><div class="bar thin"><i></i></div>');money=Mt("div","panel money",`${Gm}<b></b>`);rate=Mt("div","panel rate");gold=Mt("div","panel gold");carry=Mt("div","panel carry");cross=Mt("div","cross");prompt=Mt("div","prompt",'<div></div><small></small><div class="bar"><i></i></div>');hint=Mt("div","hint");toasts=Mt("div","toasts");fps=Mt("div","panel fps");pops=[];overlay=null;shop=null;recent=[];icons=()=>new Map;lastMoney=-1;endless=!1;backToMenu=null;redrawCoop=null;set(e,t){e.textContent!==t&&(e.textContent=t)}update(e,t,i,s,r=null){const{tower:a}=e,o=a.blueprint.blocks.length,l=a.layerSize(a.activeLayer),c=this.top.querySelectorAll("i");this.set(this.top.querySelector("b"),`${Dt(a.count)} / ${Dt(o)} ${ee.blocks}`),this.set(this.top.querySelector("span"),`· ${Math.floor(a.count/o*100)} %`),c[0].style.width=`${a.count/o*100}%`,this.set(this.top.querySelector("small"),a.finished?ee.layerDone(a.blueprint.layers,a.blueprint.layers*jt):ee.layer(a.activeLayer+1,a.blueprint.layers,a.activeCount,l,qd(a.activeLayer),a.activeLayer*jt)),c[1].style.width=`${l?a.activeCount/l*100:100}%`,this.endless?(this.lastMoney=-1,this.set(this.money.querySelector("b"),"∞")):e.shekel!==this.lastMoney&&(e.shekel>this.lastMoney&&this.lastMoney>=0&&!this.money.classList.contains("pulse")&&(this.money.classList.add("pulse"),setTimeout(()=>this.money.classList.remove("pulse"),190)),this.lastMoney=e.shekel,this.set(this.money.querySelector("b"),Dt(e.shekel))),this.set(this.rate,`${e.recent.length} ${ee.perMinute}`),this.gold.hidden=e.gold===0&&!e.machines.some(p=>p.kind==="sieve"||p.kind==="cradle"||p.kind==="coffer"||p.kind==="crucible"),this.set(this.gold,Xe.gold(Dt(e.gold),Dt(ps(e)))),this.set(this.carry,t.bricks>0||t.clay===0?`${ee.carrying}: ${t.bricks} / ${$s(e,t)}`:`${ee.clay}: ${gs(t.clay)} / ${gs(Qs(e))}`);const[h,u,f]=[...this.prompt.children];this.set(h,r?r.action:s?`${Gs[s].name}: ${ee.actions.build}`:i?.action??""),this.set(u,r?r.info:s?vT(s):i?.info??""),f.hidden=s!==null||i?.progress==null,f.firstChild.style.width=`${(i?.progress??0)*100}%`,this.cross.classList.toggle("on",!!i?.command||!!i?.canBlow);const d=this.currentHint(e,t);this.hint.hidden=!d||s!==null||t.lift!==null||t.run!==null,d&&this.set(this.hint,d),this.shop?.refresh(e)}currentHint(e,t){const i=e.stats,s=e.machines.some(r=>r.kind==="mold"&&r.bricks>0);return i.placedByHand===0?t.bricks>0?ee.hints.place:s?ee.hints.take:i.filled>0?ee.hints.blow:t.clay>=Qs(e)?ee.hints.fill:ee.hints.scoop:i.bought===0&&e.shekel>=oo(e,"mold")?ee.hints.buy:null}toast(e,t=!1){for(;this.toasts.children.length>2;)this.toasts.firstChild.remove();const i=Mt("div",t?"toast bad":"toast");i.textContent=e,i.addEventListener("animationend",()=>i.remove()),this.toasts.append(i)}pop(e,t,i,s,r=!1){const a=this.pops.reduce((o,l)=>l.t>o.t?l:o);Object.assign(a,{x:t,y:i,z:s,t:0}),a.e.textContent=e,a.e.style.fontSize=r?"40px":"20px"}updatePops(e,t){for(const i of this.pops){if(i.t>=1){i.e.hidden=!0;continue}i.t=Math.min(1,i.t+e/.9);const s=t(i.x,i.y+i.t*.9,i.z);i.e.hidden=!s,s&&(i.e.style.transform=`translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`,i.e.style.opacity=String(Math.min(1,(1-i.t)*2.5)))}}setFps(e){this.fps.hidden=!1,this.fps.textContent=e}setHud(e){this.hud.hidden=!e}close(){this.overlay?.remove(),this.overlay=null,this.shop=null,this.backToMenu=null,this.redrawCoop=null}open(e){this.close(),this.overlay=Mt("div","overlay"),this.overlay.append(e),this.root.append(this.overlay)}button(e,t,i="quiet"){const s=Mt("button",i);return s.textContent=e,s.onclick=t,s}slider(e,t,i,s,r){const a=Mt("label","",`<span>${e}</span>`),o=Mt("input");return Object.assign(o,{type:"range",min:String(i),max:String(s),step:"0.05"}),o.value=String(t),o.oninput=()=>r(Number(o.value)),a.append(o),a}showMenu(e,t){this.toasts.replaceChildren();const i=()=>{const{tower:l}=e,{layers:c}=l.blueprint,h=this.menuSheet(t,t.main?ee.title:ee.paused),u=ee.progress(Math.min(l.activeLayer+1,c),c,Dt(l.count),Hm(e.time));h.classList.toggle("free",t.main),h.append(Mt("p","",t.main&&!t.hasSave?ee.subtitle:u));const f=Mt("nav");if((t.hasSave||!t.main)&&f.append(this.button(ee.resume,()=>this.cb.play(),"big")),t.main){const d=this.button(ee.newGame,()=>{if(!t.hasSave)return this.cb.play();if(d.classList.contains("sure"))return this.cb.restart();d.classList.add("sure"),d.textContent=ee.newGameSure},t.hasSave?"quiet":"big");f.append(d)}f.append(this.button(ee.coop.title,r),this.button(ee.settings,a),this.button(ee.controls,o)),t.coop().role==="guest"?f.append(this.button(ee.coop.leave,()=>this.cb.leave())):t.main||f.append(this.button(ee.mainMenu,()=>this.cb.mainMenu())),t.main&&t.world&&f.append(this.button(t.world.text,t.world.go)),h.append(f),f.querySelector("button").focus()},s=(l,c)=>{const h=this.menuSheet(t,l),u=this.button(ee.back,i);h.append(c,u),this.backToMenu=i,u.focus()},r=()=>{s(ee.coop.title,this.coopPage(t.coop(),r)),this.redrawCoop=r},a=()=>{const l=Mt("div","settings");l.append(this.slider(ee.volume,t.volume,0,1,c=>{t.volume=c,this.cb.volume(c)}),this.slider(ee.look,t.look,.3,2.5,c=>{t.look=c,this.cb.look(c)})),s(ee.settings,l)},o=()=>s(ee.controls,Mt("div","keys",ee.keys.map(([l,c])=>`<kbd>${l}</kbd><span>${c}</span>`).join("")));i()}coopPage(e,t){const i=ee.coop,s=Mt("div","coop"),r=(d,p="")=>{const x=Mt("p",p);return x.textContent=d,x},a=(d,p,x)=>{const g=Mt("label","",`<span>${d}</span>`),m=Mt("input");return Object.assign(m,{type:"text",value:p,maxLength:x,autocomplete:"off",spellcheck:!1}),g.append(m),{wrap:g,input:m}};if(e.role!=="solo"){const d=Mt("ul");for(const p of e.players){const x=Mt("li");x.textContent=p,d.append(x)}if(e.role==="host"){const p=Mt("output","code");p.textContent=e.code;const x=(m,_)=>{const E=this.button(m,()=>void navigator.clipboard.writeText(_).then(()=>{E.textContent=i.copied},()=>{}));return E},g=Mt("div","row");g.append(x(i.copy,e.code)),e.link&&g.append(x(i.copyLink,e.link)),s.append(r(i.code),p,g)}else s.append(r(i.guestSave));if(s.append(Mt("h2","",i.players),d),e.role==="host"){const p=this.button(i.stop,()=>{if(e.players.length>1&&!p.classList.contains("sure")){p.classList.add("sure"),p.textContent=i.stopSure;return}this.cb.stopHosting(),t()});s.append(p)}return s}const o=a(i.name,e.name,16);o.input.placeholder=i.namePlaceholder,o.input.oninput=()=>this.cb.playerName(o.input.value);const l=r("","error");l.setAttribute("role","alert");const c=this.button(i.host,()=>{c.disabled=!0,c.textContent=i.opening,l.textContent="",this.cb.host().then(()=>{s.isConnected&&t()},()=>{c.disabled=!1,c.textContent=i.host,l.textContent=i.errors.network})},"big"),h=Mt("form","row"),u=a(i.codeLabel,"",12),f=this.button(i.join,()=>{});return f.disabled=!0,u.input.oninput=()=>{u.input.value=xx(u.input.value),f.disabled=!vd(u.input.value)},h.onsubmit=d=>{d.preventDefault(),vd(u.input.value)&&this.cb.join(u.input.value)},h.append(u.wrap,f),s.append(o.wrap,c,r(i.hostInfo,"small"),h,l),s}coopChanged(){this.redrawCoop?.()}showConnecting(e,t){this.setHud(!1);const i=Mt("div","sheet menu"),s=Mt("h1");s.textContent=ee.coop.connecting(e),i.append(s,this.button(ee.coop.cancel,t)),this.open(i)}menuSheet(e,t){const i=Mt("div","sheet menu",`<h1>${t}</h1>`);return this.open(i),this.overlay.classList.toggle("main",e.main),i}back(){this.backToMenu?.()}get typing(){return document.activeElement instanceof HTMLInputElement}remember(e){const t=this.recent.indexOf(e);t>=0&&this.recent.splice(t,1),this.recent.unshift(e),this.recent.length=Math.min(this.recent.length,6)}enableAdmin(){this.hud.append(Mt("div","panel adminkey",`<kbd>P</kbd> ${sn.key}`))}showAdmin(e,t,i){this.open(DA(e,t,i)),this.overlay.onclick=s=>{s.target===this.overlay&&i.close()}}showShop(e){const t=new FA(e,this.recent,this.icons(),Gm,i=>this.cb.buy(i),()=>this.cb.closeShop());this.open(t.sheet),this.shop=t,this.overlay.onclick=i=>{i.target===this.overlay&&this.cb.closeShop()}}showFinish(e,t){const i=[[ee.finish.time,Hm(e.finishedAt)],[ee.finish.byHand,Dt(e.stats.placedByHand)],[ee.finish.byGolems,Dt(e.stats.placedByGolems)],[ee.finish.byMachines,Dt(e.stats.placedByMachines)],[ee.finish.earned,Dt(e.stats.earned)],[ee.finish.stars,Dt(e.stats.stars)]],s=Mt("div","sheet",`<h1>${ee.finish.title}</h1><div class="stats">${i.map(([a,o])=>`<span>${a}</span><b>${o}</b>`).join("")}</div>`),r=Mt("nav");r.append(this.button(ee.finish.go,t,"big"),this.button(ee.mainMenu,()=>this.cb.mainMenu())),s.append(r),this.open(s),this.overlay.classList.add("side"),this.toasts.replaceChildren()}}const _x=new URLSearchParams(location.search),ll=_x.has("admin"),Mx="babel-admin",wh=ll?"babel-admin-save":"babel-save",yx="babel-volume",Sx="babel-look",Md="babel-start",bx="babel-name",Il="babel-join",b0="babel-left",zA=1.55,yd=_x.has("debug");let wx=!1;function BA(){const n=localStorage.getItem(wh);if(!n)return null;try{return dx(n)}catch(e){return console.error(e),localStorage.setItem(`${wh}-defekt`,n),wx=!0,null}}const Vm=xx(new URLSearchParams(location.hash.slice(1)).get("join")??"");location.hash&&history.replaceState(null,"",location.pathname+location.search);vd(Vm)&&sessionStorage.setItem(Il,Vm);function Sd(n){sessionStorage.removeItem(Il),n&&sessionStorage.setItem(b0,n),location.reload()}const af=sessionStorage.getItem(Il);let bd=sessionStorage.getItem(b0);sessionStorage.removeItem(b0);let Zs=null,qr=null,Xh=localStorage.getItem(bx)??"";const kt=new OA({play(){It.start(),$n("play")},closeShop:()=>$n("play"),volume(n){It.setVolume(n),localStorage.setItem(yx,String(n))},look(n){Rh=n,localStorage.setItem(Sx,String(n))},mainMenu:()=>$n("menu"),restart(){Ex=!0,localStorage.removeItem(wh),sessionStorage.setItem(Md,"1"),location.reload()},buy(n){ja.includes(n)?bn({type:"buyUpgrade",playerId:ue.id,kind:n}):(Pn={kind:n,rot:0},kt.remember(n),$n("play"))},playerName(n){Xh=n,localStorage.setItem(bx,n)},host:HA,stopHosting:Tx,join(n){hs(),sessionStorage.setItem(Il,n),location.reload()},leave:()=>Sd()});let En=null;if(af){kt.showConnecting(af,()=>Sd());try{En=await _0.join(await yA(af),xd(Xh)),En.onEnd=()=>Sd("lost")}catch(n){console.error(n),sessionStorage.removeItem(Il),bd=n instanceof bl?n.reason:"network"}}const GA=En?null:BA(),ze=En?.game??GA??_w(Date.now()|0),ue=En?.player??ze.players.p1;if(!En)for(const n of Object.keys(ze.players))n!==ue.id&&delete ze.players[n];ue.blowing=null;ue.lift=ue.run=null;const Di=ll&&!En?{money:!0,gold:!0,unlock:!0,...JSON.parse(localStorage.getItem(Mx)??"{}")}:null;Di&&(rd(ze,Di),kt.enableAdmin());let Ex=!1;const hs=()=>{!Ex&&!En&&localStorage.setItem(wh,fx(ze))};async function HA(){if(qr)return;const n=new mA(ze,ue.id,Xh);n.onJoin=e=>{kt.toast(ee.coop.joined(e)),kt.coopChanged()},n.onLeave=e=>{kt.toast(ee.coop.left(e)),kt.coopChanged()},qr=await MA(e=>n.accept(e)),Zs=n}function Tx(){Zs?.close(),qr?.close(),Zs=qr=null}function VA(){const n=["localhost","127.0.0.1","[::1]"].includes(location.hostname)||location.protocol==="file:";return{role:En?"guest":Zs?"host":"solo",name:Xh,code:qr?.code??"",link:qr&&!n?`${location.origin}${location.pathname}#join=${qr.code}`:null,players:[...(En??Zs)?.names.values()??[]]}}const Ax=document.getElementById("view"),pa=new Jg({canvas:Ax,powerPreference:"high-performance"});pa.setPixelRatio(Math.min(devicePixelRatio,1.5));pa.shadowMap.enabled=!0;pa.shadowMap.type=Yo;const Jt=new Ii(72,1,.05,1800);Jt.rotation.order="YXZ";const Rx=new $1(pa);function Cx(){pa.setSize(innerWidth,innerHeight,!1),Rx.resize(),Jt.aspect=innerWidth/innerHeight,Jt.updateProjectionMatrix()}addEventListener("resize",Cx);Cx();const Eh=new h3,wl=new UT(ze),Yr=new RT,Px=new BT,$h=new S3,Lx=new bT,ai=new R3,w0=new k3,Br=new U3,It=new CT;It.volume=Number(localStorage.getItem(yx)??.6);Eh.scene.add(wl.group,Yr.group,Px.group,$h.group,Lx.group,ai.group,w0.group,Jt);Jt.add(Br.group);$h.flocks.onTakeoff=n=>{if(xn==="menu"||xn==="finish")return;const e=1-Math.hypot(n.x-ue.x,ue.y,n.z-ue.z)/22;e>0&&It.flutter(e),ai.burst(n.x,.05,n.z,3,15389346,.5,.06)};const Gr=new et(Yr.geometry("mold"),new Wn({transparent:!0,opacity:.6})),Kr=new et(new kh(.985,1,64).rotateX(-Math.PI/2),new Wn({color:16777215,transparent:!0,opacity:.8}));Kr.position.y=.05;Eh.scene.add(Gr,Kr);const WA={fan:jf.radius,crate:Za.radius,hopper:xl.radius},XA=n=>ni(n)?gt[n].range:WA[n];kt.icons=()=>xT(n=>Yr.geometry(n));let xn="menu",Pn=null,Th=null,lo=1,Tc=0,Ac=0,wd=!1,Jc=0,Nr=null,Oa=0,Wm=0,Ah=!1,Rh=Number(localStorage.getItem(Sx)??1);const ht=new bE(Ax),Ns=new SE,bn=n=>En?En.run(n):c0(ze,n),Qc=new IA,$A=new kA,qo=()=>ue.lift??ue.run,ZA=En||!(ll||["localhost","127.0.0.1","[::1]"].includes(location.hostname))?void 0:{text:ll?sn.leave:sn.open,go(){const n=new URLSearchParams(location.search);ll?n.delete("admin"):n.set("admin",""),location.search=n.toString()}};function qA(){Di&&kt.showAdmin(Di,lo,{change(){!Di.money&&ze.shekel>1e8&&(ze.shekel=0),localStorage.setItem(Mx,JSON.stringify(Di))},speed(n){lo=n},layers:n=>eE(ze,n),hands:n=>tE(ze,ue,n),upgrades:()=>nE(ze),supply:()=>iE(ze),buildAll:()=>kt.toast(sn.built(sE(ze))),golems:()=>rE(ze,10),teleport(n){aE(ze,ue,n),$n("play")},close:()=>$n("play")})}function $n(n){xn=n,kt.close(),kt.setHud(n==="play"||n==="shop"||n==="admin"),n==="play"?ht.enable():ht.disable(),n!=="play"&&qo()&&bn({type:"stopTraining",playerId:ue.id}),n!=="play"&&ue.blowing!==null&&bn({type:"blow",playerId:ue.id,machineId:null}),(n==="menu"||n==="pause")&&(Pn=null,kt.showMenu(ze,{main:n==="menu",hasSave:ze.time>0,volume:It.volume,look:Rh,coop:VA,world:ZA}),hs()),n==="admin"&&(Pn=null,qA()),n==="shop"&&(Pn=null,kt.showShop(ze)),n==="finish"&&(Jc=0,kt.showFinish(ze,()=>$n("play")))}ht.onUnlock=()=>{xn==="play"&&$n("pause")};const us=new L,Rc=new L;function Xm(){const{x:n,y:e,z:t}=Jt.position;for(const i of[16762163,7325936,14707023,9421146])ai.burst(n+us.x*2.2,e-.1,t+us.z*2.2,14,i,1.7,.03,1)}function YA(){for(const n of ze.events)switch(n.type){case"scoop":n.by===ue.id&&(It.scoop(),Br.bump()),ai.burst(n.x,.1,n.z,5,8014380,.5,.08);break;case"fill":n.by===ue.id&&(It.fill(),Br.bump()),ai.burst(n.x,.4,n.z,7,8014380,.7,.08);break;case"take":n.by===ue.id&&(It.take(),Br.bump(.7));break;case"moldReady":ai.burst(n.x,.5,n.z,5,16774102,.7,.08,-.6);break;case"buy":It.buy(),ai.burst(n.x,.3,n.z,10,15257499,1.1,.13);break;case"hire":n.by===ue.id&&kt.toast(hr.hired(n.name));break;case"remove":It.remove(),ai.burst(n.x,.3,n.z,14,15257499,1.1,.15);break;case"place":{const e=ze.tower.blueprint.blocks[n.blockId],t=(e.layer+1)*jt,i=n.by===ue.id,s=Math.hypot(e.x-ue.x,t-ue.y,e.z-ue.z);wl.addBlock(n.blockId,n.star,n.kind),(i||s<30)&&ai.burst(e.x,t-.5,e.z,i?9:4,15389346,1.1,.12),(i||s<14)&&kt.pop(`+${n.value}`,e.x,t+.2,e.z,n.star),i?(Br.bump(.8),It.place(1)):s<25&&It.place(.35*(1-s/25)),n.star&&(It.star(),kt.toast(ee.toast.starHit(n.value)),ai.burst(e.x,t,e.z,40,16762163,1.8,.14));break}case"swap":{const e=ze.tower.blueprint.blocks[n.blockId];wl.recolor(n.blockId,n.kind),It.place(n.by===ue.id?1:.2),ai.burst(e.x,(e.layer+1)*jt,e.z,14,16767091,1.4,.12);break}case"throw":{w0.add(n.x,n.z,ze.tower.blueprint.blocks[n.blockId],n.kind,n.style);const e=Math.hypot(n.x-ue.x,n.z-ue.z);e<30&&n.style==="arc"&&It.whoosh(1-e/30);break}case"use":{const e=Xe.toast[n.kind],t=n.kind==="drum"||n.kind==="horn";t?(It.call(n.kind),ai.burst(n.x,1.4,n.z,16,16767091,2.2,.1,-.5)):n.by===ue.id&&It.take(),e&&(t||n.kind==="quay"||n.by===ue.id)&&kt.toast(e);break}case"monument":It.finish(),kt.toast(Xe.monumentDone(Gs[n.kind].name)),hs();break;case"layer":It.layer(),ai.layerWave((n.layer+1)*jt),kt.toast(ee.toast.layer(n.layer+1)),hs();break;case"star":It.star(),kt.toast(ee.toast.star);break;case"lift":if(n.by!==ue.id)break;It.lift(n.quality,n.combo),Qc.result(n.quality,n.xp);break;case"strengthUp":{if(n.by!==ue.id)break;It.layer(),Qc.levelUp(ee.training.levelUp,ee.training.levelUpText(n.level,$s(ze,ue))),Xm(),hs();break}case"stride":n.by===ue.id&&It.stride(n.fast);break;case"tempoUp":if(n.by!==ue.id)break;It.layer(),Qc.levelUp(ee.treadmill.levelUp,ee.treadmill.levelUpText(n.level,Math.round(n.level*cn.speedPerLevel*100))),Xm(),hs();break;case"finished":It.finish(),hs(),$n("finish");break}ze.events.length=0}function KA(n,e){Tc=Math.max(0,Tc-e);const t=ht.mouse.right&&n.canBlow&&n.machine?n.machine.id:null;t!==ue.blowing&&bn({type:"blow",playerId:ue.id,machineId:t});const i=ht.hit("KeyX");if(Ac=ht.keys.has("KeyX")?Ac-e:0,n.machine&&(i||n.machine.kind==="belt"&&ht.keys.has("KeyX")&&Ac<=0)){const a=n.machine.id,o=ht.keys.has("ShiftLeft")||ht.keys.has("ShiftRight");Ac=i?.35:.12,n.machine.kind!=="belt"?bn({type:"remove",playerId:ue.id,machineId:a}):(i||!o)&&bn({type:"removeBelt",playerId:ue.id,machineId:a,at:o?null:n.piece})}if(n.machine&&ht.hit("KeyC")&&!bn({type:"assign",playerId:ue.id,machineId:n.machine.id})&&It.deny(),n.machine&&ht.hit("KeyV")&&bn({type:"dismiss",playerId:ue.id,machineId:n.machine.id}),ht.hit("KeyU")&&n.machine&&n.improve&&bn({type:"improve",playerId:ue.id,machineId:n.machine.id}),ht.hit("KeyE")){const a=n.machine;a&&ue.bricks>0&&(a.kind==="crate"||a.kind==="store")?bn({type:"store",playerId:ue.id,machineId:a.id}):ue.ride!==null&&bn({type:"use",playerId:ue.id,machineId:ue.ride})}const s=ht.hit("Left");(n.command?.type==="hire"||n.command?.type==="use"&&n.action!==null&&Object.values(Xe.use).some(a=>n.action.startsWith(a)))&&!s||!n.command||!(s||ht.mouse.left)||Tc>0&&!s||bn(n.command)&&(Tc=n.command.type==="placeBlock"?.13:.32)}function JA(){if(ht.hit("Right")){bn({type:"stopTraining",playerId:ue.id});return}ht.hit("Space")&&(Ah=!0,bn({type:"lift",playerId:ue.id,pos:ue.lift.pos}))}function QA(){const n=ht.hit("Space");if(n&&(Ah=!0),n||ht.hit("Right")){bn({type:"stopTraining",playerId:ue.id});return}for(const e of["KeyW","KeyS","ArrowUp","ArrowDown"])ht.hit(e)&&ue.run&&bn({type:"stride",playerId:ue.id,speed:ue.run.speed})}function jA(n){if(ht.hit("Right")){Ns.drawing?Ns.cancel():Pn=null;return}const e=Ns.update(ze,ue.id,n,us,ht.hit("Left"),ht.mouse.left);e&&!bn(e)&&It.deny();const{path:t}=Ns;t&&(Th={at:{x:t[t.length-3],z:t[t.length-1]},find:Ns.drawing?"in":"out"})}function eR(n,e){ht.hit("KeyR")&&(n.rot=e1(n.rot+Math.PI/2));const t=Math.hypot(us.x,us.z)||1,i=gh(e,us,0,9)??{x:ue.x+us.x/t*6,z:ue.z+us.z/t*6},{ok:s,swap:r,...a}=z1(ze,n.kind,i.x,i.z,n.rot);wd=r!==null,Th={at:a,pose:{kind:n.kind,...a},ok:s},Gr.geometry=Yr.geometry(n.kind),Gr.position.set(a.x,.02,a.z),Gr.rotation.y=a.rot,Gr.material.color.set(s?10216298:16734789);const o=XA(n.kind);if(Kr.visible=!!o,o&&(Kr.position.set(a.x,.05,a.z),Kr.scale.setScalar(o)),ht.hit("Right")){Pn=null;return}if(!ht.hit("Left"))return;if(!s||!l0(ze,n.kind)||!bn({type:"build",playerId:ue.id,kind:n.kind,x:a.x,z:a.z,rot:n.rot})){It.deny();return}const l=oo(ze,n.kind);(l===null||ze.shekel<l)&&(Pn=null)}function tR(){ht.hit("KeyM")&&(ze.shekel+=1e4),ht.hit("KeyG")&&(ze.gold+=100),ht.hit("KeyT")&&(lo=lo===1?10:1),ht.hit("KeyL")&&!ze.tower.finished&&Ix()}function Ix(){const{layerStart:n}=ze.tower.blueprint,e=ze.tower.activeLayer;for(let t=n[e];t<n[e+1];t++)Ll(ze,t,"debug")}let $m=performance.now(),of=0,za=0,Zm=0,lf=0;const Go=[];let kx=performance.now();const nR=new Map;function Dx(n){requestAnimationFrame(Dx),kx=performance.now(),Nx(n)}function Nx(n){Ux(Math.max(0,Math.min(.1,(n-$m)/1e3))),$m=n}SA(50,()=>{const n=performance.now();(En||Zs)&&n-kx>200&&Nx(n)});function Ux(n){const e=performance.now();if(za+=n,Di&&(rd(ze,Di),kt.endless=Di.money),xn==="play"){const f=ht.look();qo()&&(f.x=f.y=0),ue.yaw-=f.x*.0022*Rh,ue.pitch=Math.max(-1.5,Math.min(1.5,ue.pitch-f.y*.0022*Rh)),ht.hit("KeyQ")&&(ue.run?bn({type:"stopTraining",playerId:ue.id}):Pn?Pn=null:$n("shop")),yd&&!En&&tR(),Di&&ht.hit("KeyP")&&$n("admin")}else xn==="shop"&&(ht.hit("KeyQ")&&!kt.typing||ht.hit("Escape"))||xn==="admin"&&(ht.hit("KeyP")||ht.hit("Escape"))?$n("play"):(xn==="menu"||xn==="pause")&&ht.hit("Escape")&&kt.back();const i=En!==null||(Zs?.guestCount??0)>0||xn!=="menu"&&xn!=="pause",s=ht.keys,r=(f,d,p,x)=>Number(s.has(f)||s.has(d))-Number(s.has(p)||s.has(x));s.has("Space")||(Ah=!1);const a={forward:r("KeyW","ArrowUp","KeyS","ArrowDown"),right:r("KeyD","ArrowRight","KeyA","ArrowLeft"),run:s.has("ShiftLeft")||s.has("ShiftRight"),jump:s.has("Space")&&!Ah},o=xn==="play"&&!qo()&&(a.forward!==0||a.right!==0);let l=null;Th=null,wd=!1;const c=ue.y;if(i){if(En)En.update(n);else for(of+=n*lo;of>=bh;of-=bh)LA(ze);for(const f of Object.values(ze.players))Pw(f,n),kw(f,n);qo()||AA(ze,ue,xn==="play"?a:{forward:0,right:0,run:!1,jump:!1},n)}if(Ba+=c-ue.y,ue.grounded||(Ba=Math.abs(ue.y-c)<.3?0:Ba),Ba=Math.max(-1,Math.min(1,Ba*Math.exp(-n*13))),xn==="finish"){Jc+=n;const f=Math.PI/2+Jc*.3;Jt.position.set(Math.cos(f)*235,110+Math.sin(Jc*.2)*15,Math.sin(f)*235+vi.z),Jt.lookAt(0,72,vi.z),Jt.rotateY(-.3)}else if(xn==="menu"){const f=Math.PI/2-.5+za*.03;Jt.position.set(Math.cos(f)*185,42,Math.sin(f)*185+vi.z),Jt.lookAt(0,68,vi.z),Jt.rotateY(.34*Math.min(1,Jt.aspect/1.6))}else{Jt.position.set(ue.x,ue.y+zA+Ba,ue.z),Jt.rotation.set(ue.pitch,ue.yaw,0);const f=qo(),d=ue.run?.speed??0;f&&(Nr=ze.machines.find(p=>p.id===f.machineId)??Nr),Oa=Math.max(0,Math.min(1,Oa+(f?n:-n)/(Nr?.kind==="bench"?W1:.35))),Wm+=d*n,Nr&&Oa>0&&(Nr.kind==="bench"?FE(Jt,Nr,Oa):iT(Jt,Nr,Oa,Wm,d))}Br.group.visible=ue.ride===null&&xn!=="finish"&&xn!=="menu"&&!Pn&&Oa===0,Jt.getWorldDirection(us),xn==="play"&&(ue.lift?JA():ue.run?QA():Pn?.kind==="belt"?jA(Jt.position):Pn?eR(Pn,Jt.position):(l=_E(ze,ue,Jt.position,us),KA(l,n)));const h=Pn?.kind==="belt";h||Ns.cancel(),Yr.belts.preview(h?Ns.path:null,Ns.ok),Lx.update(ze,Pn?Th:null,l?.machine??null),Gr.visible=Pn!==null&&!h,Kr.visible=Kr.visible&&Gr.visible;const u=ze.machines.find(f=>f.id===ue.blowing);if(ue.blowing!==null&&(lf-=n,lf<=0)){lf=.28,u&&u.kind!=="mold"?It.work():It.blow();const f=u;f&&ai.burst(f.x,.45,f.z,3,16777215,.8,.09,-1)}if(Zs?.update(n,ze.events),YA(),ht.endFrame(),Eh.update(za),wl.update(ze,n,za,l?.placeId??null,xn==="menu"||xn==="play"&&s.has("KeyB")),Yr.update(ze,n,za),Yr.belts.update(ze,Jt.position,za),Px.update(ze,ue.id,(En??Zs)?.names??nR,n),$h.update(ze,i||xn==="menu"?n:0),ai.update(n),w0.update(n),Br.update(ue,n,o,ue.clay/Qs(ze),ze.upgrades.bowl>0,ue.blowing!==null),document.hidden||Rx.render(Eh.scene,Jt),document.hidden||wl.afterRender(),Di&&rd(ze,Di),kt.update(ze,ue,l,Pn?.kind??null,h?Ns:Pn&&wd?{action:`${Gs[Pn.kind].name}: ${ee.actions.build}`,info:ee.info.hubSwap}:null),Qc.update(ue),$A.update(ze,ue),kt.updatePops(n,(f,d,p)=>(Rc.set(f,d,p).project(Jt),Rc.z>1?null:{x:(Rc.x*.5+.5)*innerWidth,y:(-Rc.y*.5+.5)*innerHeight})),i&&(Zm+=n)>10&&(Zm=0,hs()),yd){Go.push(n),Go.length>60&&Go.shift();const f=Go.length/Go.reduce((d,p)=>d+p,0);kt.setFps(`${f.toFixed(0)} FPS · ${(performance.now()-e).toFixed(1)} ms · ${pa.info.render.calls} Aufrufe
M: Geld · T: Tempo ×${lo} · L: Schicht füllen · G: Gold`)}}let Ba=0;addEventListener("pagehide",()=>{hs(),Tx()});document.addEventListener("visibilitychange",()=>{document.hidden&&hs()});yd&&Object.assign(window,{babel:{game:ze,player:ue,birds:$h,controls:ht,run:bn,tick:Ux,fillLayer:Ix,setMode:$n,renderer:pa,ui:kt,camera:Jt,reach:Zt.reach}});En?$n("pause"):sessionStorage.getItem(Md)?(sessionStorage.removeItem(Md),addEventListener("pointerdown",()=>It.start(),{once:!0}),$n("play")):$n("menu");bd&&kt.toast(ee.coop.errors[bd],!0);wx&&kt.toast(ee.toast.saveBroken,!0);requestAnimationFrame(Dx);
