(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=`attached`,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,ee=1020,k=35902,A=35899,te=1021,j=1022,ne=1023,re=1026,ie=1027,ae=1028,oe=1029,se=1030,ce=1031,le=1033,ue=33776,de=33777,M=33778,fe=33779,pe=35840,me=35841,he=35842,ge=35843,_e=36196,ve=37492,ye=37496,be=37488,xe=37489,Se=37490,Ce=37491,we=37808,Te=37809,Ee=37810,De=37811,Oe=37812,ke=37813,Ae=37814,je=37815,Me=37816,Ne=37817,Pe=37818,Fe=37819,Ie=37820,N=37821,Le=36492,Re=36494,ze=36495,P=36283,Be=36284,Ve=36285,He=36286,Ue=2300,We=2301,Ge=2302,Ke=2303,qe=2400,Je=2401,Ye=2402,Xe=2500,Ze=3200,Qe=`srgb`,$e=`srgb-linear`,et=`linear`,tt=`srgb`,nt=7680,rt=35044,it=35048,at=2e3;function ot(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function st(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lt(){let e=ct(`canvas`);return e.style.display=`block`,e}var ut={};function dt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ft(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pt(...e){let t=e.join(` `);t in ut||(ut[t]=!0,F(...e))}function mt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ht={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_t=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vt=1234567,yt=Math.PI/180,bt=180/Math.PI;function xt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_t[e&255]+_t[e>>8&255]+_t[e>>16&255]+_t[e>>24&255]+`-`+_t[t&255]+_t[t>>8&255]+`-`+_t[t>>16&15|64]+_t[t>>24&255]+`-`+_t[n&63|128]+_t[n>>8&255]+`-`+_t[n>>16&255]+_t[n>>24&255]+_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]).toLowerCase()}function St(e,t,n){return Math.max(t,Math.min(n,e))}function Ct(e,t){return(e%t+t)%t}function wt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Tt(e,t,n){return e===t?0:(n-e)/(t-e)}function Et(e,t,n){return(1-n)*e+n*t}function Dt(e,t,n,r){return Et(e,t,1-Math.exp(-n*r))}function Ot(e,t=1){return t-Math.abs(Ct(e,t*2)-t)}function kt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function At(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function jt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Mt(e,t){return e+Math.random()*(t-e)}function Nt(e){return e*(.5-Math.random())}function Pt(e){e!==void 0&&(vt=e);let t=vt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ft(e){return e*yt}function It(e){return e*bt}function Lt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Rt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function zt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Bt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Vt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ht(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ut(e,t){if(t.constructor===Float32Array)return e;let n=Vt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Wt={DEG2RAD:yt,RAD2DEG:bt,generateUUID:xt,clamp:St,euclideanModulo:Ct,mapLinear:wt,inverseLerp:Tt,lerp:Et,damp:Dt,pingpong:Ot,smoothstep:kt,smootherstep:At,randInt:jt,randFloat:Mt,randFloatSpread:Nt,seededRandom:Pt,degToRad:Ft,radToDeg:It,isPowerOfTwo:Lt,ceilPowerOfTwo:Rt,floorPowerOfTwo:zt,setQuaternionFromProperEuler:Bt,normalize:Ut,denormalize:Ht};o=Symbol.iterator;var L=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=L,e.prototype.isVector2=!0;var Gt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var R=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kt.copy(this).projectOnVector(e),this.sub(Kt)}reflect(e){return this.sub(Kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=R,t.prototype.isVector3=!0;var Kt=new R,qt=new Gt,z=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Jt.makeScale(e,t)),this}rotate(e){return pt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Jt.makeRotation(-e)),this}translate(e,t){return pt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=z,n.prototype.isMatrix3=!0;var Jt=new z,Yt=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xt=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zt(){let e={enabled:!0,workingColorSpace:$e,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=$t(e.r),e.g=$t(e.g),e.b=$t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=en(e.r),e.g=en(e.g),e.b=en(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?et:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[$e]:{primaries:t,whitePoint:r,transfer:et,toXYZ:Yt,fromXYZ:Xt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:Yt,fromXYZ:Xt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),e}var Qt=Zt();function $t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function en(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tn,nn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tn===void 0&&(tn=ct(`canvas`)),tn.width=e.width,tn.height=e.height;let t=tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=$t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor($t(t[e]/255)*255):t[e]=$t(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rn=0,an=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rn++}),this.uuid=xt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(on(r[t].image)):e.push(on(r[t]))}else e=on(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function on(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var sn=0,cn=new R,ln=class e extends gt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=ne,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=xt(),this.name=``,this.source=new an(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cn).x}get height(){return this.source.getSize(cn).y}get depth(){return this.source.getSize(cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null,ln.DEFAULT_MAPPING=300,ln.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var un=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=un,r.prototype.isVector4=!0;var dn=class extends gt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new un(0,0,e,t),this.scissorTest=!1,this.viewport=new un(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ln({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new an(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fn=class extends dn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pn=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mn=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},B=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hn.setFromMatrixColumn(e,0).length(),i=1/hn.setFromMatrixColumn(e,1).length(),a=1/hn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_n,e,vn)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yn.crossVectors(n,xn),yn.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yn.crossVectors(n,xn)),yn.normalize(),bn.crossVectors(xn,yn),r[0]=yn.x,r[4]=bn.x,r[8]=xn.x,r[1]=yn.y,r[5]=bn.y,r[9]=xn.y,r[2]=yn.z,r[6]=bn.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hn.set(r[0],r[1],r[2]).length(),o=hn.set(r[4],r[5],r[6]).length(),s=hn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gn.copy(this);let c=1/a,l=1/o,u=1/s;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=l,gn.elements[5]*=l,gn.elements[6]*=l,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=B,i.prototype.isMatrix4=!0;var hn=new R,gn=new B,_n=new R(0,0,0),vn=new R(1,1,1),yn=new R,bn=new R,xn=new R,Sn=new B,Cn=new Gt,wn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-St(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cn.setFromEuler(this),this.setFromQuaternion(Cn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER=`XYZ`;var Tn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},En=0,Dn=new R,On=new Gt,kn=new B,An=new R,jn=new R,Mn=new R,Nn=new Gt,Pn=new R(1,0,0),Fn=new R(0,1,0),In=new R(0,0,1),Ln={type:`added`},Rn={type:`removed`},zn={type:`childadded`,child:null},Bn={type:`childremoved`,child:null},Vn=class e extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=xt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new wn,r=new Gt,i=new R(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new z}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis(Pn,e)}rotateY(e){return this.rotateOnAxis(Fn,e)}rotateZ(e){return this.rotateOnAxis(In,e)}translateOnAxis(e,t){return Dn.copy(e).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pn,e)}translateY(e){return this.translateOnAxis(Fn,e)}translateZ(e){return this.translateOnAxis(In,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?An.copy(e):An.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(jn,An,this.up):kn.lookAt(An,jn,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),On.setFromRotationMatrix(kn),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rn),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ln),zn.child=e,this.dispatchEvent(zn),zn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,e,Mn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Vn.DEFAULT_UP=new R(0,1,0),Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Un={type:`move`},Wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Kn={h:0,s:0,l:0},qn={h:0,s:0,l:0};function Jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qt.workingColorSpace){if(e=Ct(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Jn(i,r,e+1/3),this.g=Jn(i,r,e),this.b=Jn(i,r,e-1/3)}return Qt.colorSpaceToWorking(this,r),this}setStyle(e,t=Qe){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=Gn[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$t(e.r),this.g=$t(e.g),this.b=$t(e.b),this}copyLinearToSRGB(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return Qt.workingToColorSpace(Yn.copy(this),e),Math.round(St(Yn.r*255,0,255))*65536+Math.round(St(Yn.g*255,0,255))*256+Math.round(St(Yn.b*255,0,255))}getHexString(e=Qe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,r=Yn.g,i=Yn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Qt.workingColorSpace){return Qt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=Qe){Qt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,r=Yn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(qn);let n=Et(Kn.h,qn.h,t),r=Et(Kn.s,qn.s,t),i=Et(Kn.l,qn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new V;V.NAMES=Gn;var Xn=class extends Vn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new R,Qn=new R,$n=new R,er=new R,tr=new R,nr=new R,rr=new R,ir=new R,ar=new R,or=new R,sr=new un,cr=new un,lr=new un,ur=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zn.subVectors(e,t),r.cross(Zn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Zn.subVectors(r,t),Qn.subVectors(n,t),$n.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Qn),s=Zn.dot($n),c=Qn.dot(Qn),l=Qn.dot($n),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,er)!==null&&er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,er)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,er.x),s.addScaledVector(a,er.y),s.addScaledVector(o,er.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sr.setScalar(0),cr.setScalar(0),lr.setScalar(0),sr.fromBufferAttribute(e,t),cr.fromBufferAttribute(e,n),lr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sr,i.x),a.addScaledVector(cr,i.y),a.addScaledVector(lr,i.z),a}static isFrontFacing(e,t,n,r){return Zn.subVectors(n,t),Qn.subVectors(e,t),Zn.cross(Qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Zn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tr.subVectors(r,n),nr.subVectors(i,n),ir.subVectors(e,n);let s=tr.dot(ir),c=nr.dot(ir);if(s<=0&&c<=0)return t.copy(n);ar.subVectors(e,r);let l=tr.dot(ar),u=nr.dot(ar);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tr,a);or.subVectors(e,i);let f=tr.dot(or),p=nr.dot(or);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pr):pr.fromBufferAttribute(r,t),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Sr.subVectors(this.max,xr),hr.subVectors(e.a,xr),gr.subVectors(e.b,xr),_r.subVectors(e.c,xr),vr.subVectors(gr,hr),yr.subVectors(_r,gr),br.subVectors(hr,_r);let t=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-br.z,br.y,vr.z,0,-vr.x,yr.z,0,-yr.x,br.z,0,-br.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-br.y,br.x,0];return!Tr(t,hr,gr,_r,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Tr(t,hr,gr,_r,Sr))?!1:(Cr.crossVectors(vr,yr),t=[Cr.x,Cr.y,Cr.z],Tr(t,hr,gr,_r,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new R,new R,new R,new R,new R,new R,new R,new R],pr=new R,mr=new dr,hr=new R,gr=new R,_r=new R,vr=new R,yr=new R,br=new R,xr=new R,Sr=new R,Cr=new R,wr=new R;function Tr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wr.fromArray(e,a);let o=i.x*Math.abs(wr.x)+i.y*Math.abs(wr.y)+i.z*Math.abs(wr.z),s=t.dot(wr),c=n.dot(wr),l=r.dot(wr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Er=new R,Dr=new L,Or=0,kr=class extends gt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rt,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:Vt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.array):Math.round(e*t)}},Ar=class extends kr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends kr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},H=class extends kr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mr=new dr,Nr=new R,Pr=new R,Fr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Nr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Pr)),this.expandByPoint(Nr.copy(e.center).sub(Pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ir=0,Lr=new B,Rr=new Vn,zr=new R,Br=new dr,Vr=new dr,Hr=new R,Ur=class e extends gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ir++}),this.uuid=xt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ot(e)?jr:Ar)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Lr.makeRotationFromQuaternion(e),this.applyMatrix4(Lr),this}rotateX(e){return Lr.makeRotationX(e),this.applyMatrix4(Lr),this}rotateY(e){return Lr.makeRotationY(e),this.applyMatrix4(Lr),this}rotateZ(e){return Lr.makeRotationZ(e),this.applyMatrix4(Lr),this}translate(e,t,n){return Lr.makeTranslation(e,t,n),this.applyMatrix4(Lr),this}scale(e,t,n){return Lr.makeScale(e,t,n),this.applyMatrix4(Lr),this}lookAt(e){return Rr.lookAt(e),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new H(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,Br.min),this.boundingBox.expandByPoint(Hr),Hr.addVectors(this.boundingBox.max,Br.max),this.boundingBox.expandByPoint(Hr)):(this.boundingBox.expandByPoint(Br.min),this.boundingBox.expandByPoint(Br.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(Br.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vr.setFromBufferAttribute(n),this.morphTargetsRelative?(Hr.addVectors(Br.min,Vr.min),Br.expandByPoint(Hr),Hr.addVectors(Br.max,Vr.max),Br.expandByPoint(Hr)):(Br.expandByPoint(Vr.min),Br.expandByPoint(Vr.max))}Br.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Hr.fromBufferAttribute(a,t),o&&(zr.fromBufferAttribute(e,t),Hr.add(zr)),r=Math.max(r,n.distanceToSquared(Hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new kr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new kr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hr.fromBufferAttribute(e,t),Hr.normalize(),e.setXYZ(t,Hr.x,Hr.y,Hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new kr(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=rt,this.updateRanges=[],this.version=0,this.uuid=xt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=xt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Kr=new R,qr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Vt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix4(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyNormalMatrix(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.transformDirection(e),this.setXYZ(t,Kr.x,Kr.y,Kr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new kr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ht(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ut(e,this.data.array):Math.round(e*t)}},Jr=new R,Yr=new R,Xr=new z,Zr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jr.subVectors(n,t).cross(Yr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Jr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xr.getNormalMatrix(e),r=this.coplanarPoint(Jr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qr=0,$r=class extends gt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qr++}),this.uuid=xt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nt,this.stencilZFail=nt,this.stencilZPass=nt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends $r{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ti,ni=new R,ri=new R,ii=new R,ai=new L,oi=new L,si=new B,ci=new R,li=new R,ui=new R,di=new L,fi=new L,pi=new L,mi=class extends Vn{constructor(e=new ei){if(super(),this.isSprite=!0,this.type=`Sprite`,ti===void 0){ti=new Ur;let e=new Wr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ti.setIndex([0,1,2,0,2,3]),ti.setAttribute(`position`,new qr(e,3,0,!1)),ti.setAttribute(`uv`,new qr(e,2,3,!1))}this.geometry=ti,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ri.setFromMatrixScale(this.matrixWorld),si.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ii.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ri.multiplyScalar(-ii.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hi(ci.set(-.5,-.5,0),ii,a,ri,r,i),hi(li.set(.5,-.5,0),ii,a,ri,r,i),hi(ui.set(.5,.5,0),ii,a,ri,r,i),di.set(0,0),fi.set(1,0),pi.set(1,1);let o=e.ray.intersectTriangle(ci,li,ui,!1,ni);if(o===null&&(hi(li.set(-.5,.5,0),ii,a,ri,r,i),fi.set(0,1),o=e.ray.intersectTriangle(ci,ui,li,!1,ni),o===null))return;let s=e.ray.origin.distanceTo(ni);s<e.near||s>e.far||t.push({distance:s,point:ni.clone(),uv:ur.getInterpolation(ni,ci,li,ui,di,fi,pi,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function hi(e,t,n,r,i,a){ai.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?oi.copy(ai):(oi.x=a*ai.x-i*ai.y,oi.y=i*ai.x+a*ai.y),e.copy(t),e.x+=oi.x,e.y+=oi.y,e.applyMatrix4(si)}var gi=new R,_i=new R,vi=new R,yi=new R,bi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_i.copy(e).add(t).multiplyScalar(.5),vi.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(_i);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vi),o=yi.dot(this.direction),s=-yi.dot(vi),c=yi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_i).addScaledVector(vi,d),f}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),r=gi.dot(gi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let ne=S/w,re=C/w,ie=1/w,ae=T-ne*D,oe=E-re*D,se=O-ne*k,ce=ee-re*k,le=A-ne*j,ue=te-re*j,de=le*ce-ue*se,M=ae*ue-oe*le,fe=se*oe-ce*ae;if(r){if(de<0||M<0||fe<0)return null}else if((de<0||M<0||fe<0)&&(de>0||M>0||fe>0))return null;let pe=de+M+fe;if(pe===0)return null;let me=ie*(de*D+M*k+fe*j);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Si=new B,Ci=new bi,wi=new Fr,Ti=new R,Ei=new R,Di=new R,Oi=new R,ki=new R,Ai=new R,ji=new R,Mi=new R,Ni=class extends Vn{constructor(e=new Ur,t=new xi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ai.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ki.fromBufferAttribute(s,e),a?Ai.addScaledVector(ki,r):Ai.addScaledVector(ki.sub(t),r))}t.add(Ai)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere),wi.applyMatrix4(i),Ci.copy(e.ray).recast(e.near),wi.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(wi,Ti)===null||Ci.origin.distanceToSquared(Ti)>(e.far-e.near)**2)||(Si.copy(i).invert(),Ci.copy(e.ray).applyMatrix4(Si),(n.boundingBox===null||Ci.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Fi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Fi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Fi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Fi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Pi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Mi.copy(s),Mi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Mi);return l<n.near||l>n.far?null:{distance:l,point:Mi.clone(),object:e}}function Fi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ei),e.getVertexPosition(c,Di),e.getVertexPosition(l,Oi);let u=Pi(e,t,n,r,Ei,Di,Oi,ji);if(u){let e=new R;ur.getBarycoord(ji,Ei,Di,Oi,e),i&&(u.uv=ur.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=ur.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=ur.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};ur.getNormal(Ei,Di,Oi,t.normal),u.face=t,u.barycoord=e}return u}var Ii=new un,Li=new un,Ri=new un,zi=new un,Bi=new B,Vi=new R,Hi=new Fr,Ui=new B,Wi=new bi,Gi=class extends Ni{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=l,this.bindMatrix=new B,this.bindMatrixInverse=new B,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Vi),this.boundingBox.expandByPoint(Vi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Vi),this.boundingSphere.expandByPoint(Vi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(r),e.ray.intersectsSphere(Hi)!==!1&&(Ui.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ui),(this.boundingBox===null||Wi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Wi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new un,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Li.fromBufferAttribute(r.attributes.skinIndex,e),Ri.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ii.copy(t),t.set(0,0,0,0)):(Ii.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ii.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ri.getComponent(e);if(r!==0){let i=Li.getComponent(e);Bi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(zi.copy(Ii).applyMatrix4(Bi),r)}}return t.isVector4&&(t.w=Ii.w),t.applyMatrix4(this.bindMatrixInverse)}},Ki=class extends Vn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},qi=class extends ln{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ji=new B,Yi=new B,Xi=class e{constructor(e=[],t=[]){this.uuid=xt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new B)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new B;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Yi;Ji.multiplyMatrices(i,t[r]),Ji.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qi(t,e,e,ne,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new Ki),this.bones.push(i),this.boneInverses.push(new B().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Zi=class extends kr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new B,$i=new B,ea=[],ta=new dr,na=new B,ra=new Ni,ia=new Fr,aa=class extends Ni{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,na)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),ta.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(ta)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),ia.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Qi),$i.multiplyMatrices(n,Qi),ra.matrixWorld=$i,ra.raycast(e,ea);for(let e=0,n=ea.length;e<n;e++){let n=ea[e];n.instanceId=i,n.object=this,t.push(n)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(r*this.count),r,this.count,ae,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oa=new Fr,sa=new L(.5,.5),ca=new R,la=class{constructor(e=new Zr,t=new Zr,n=new Zr,r=new Zr,i=new Zr,a=new Zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=at,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){return oa.center.set(0,0,0),oa.radius=.7071067811865476+sa.distanceTo(e.center),oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ca.x=r.normal.x>0?e.max.x:e.min.x,ca.y=r.normal.y>0?e.max.y:e.min.y,ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ua=new B,da=class e{constructor(){this.coordinateSystem=at,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ua.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new la),n[e].setFromProjectionMatrix(ua,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new la),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fa=class extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pa=new R,ma=new R,ha=new B,ga=new bi,_a=new Fr,va=new R,ya=new R,ba=class extends Vn{constructor(e=new Ur,t=new fa){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pa.fromBufferAttribute(t,e-1),ma.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pa.distanceTo(ma);e.setAttribute(`lineDistance`,new H(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),_a.radius+=i,e.ray.intersectsSphere(_a)===!1)return;ha.copy(r).invert(),ga.copy(e.ray).applyMatrix4(ha);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xa(this,e,ga,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xa(this,e,ga,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xa(this,e,ga,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xa(this,e,ga,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xa(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pa.fromBufferAttribute(s,i),ma.fromBufferAttribute(s,a),n.distanceSqToSegment(pa,ma,va,ya)>r)return;va.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(va);if(!(c<t.near||c>t.far))return{distance:c,point:ya.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Sa=new R,Ca=new R,wa=class extends ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Sa.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Sa.distanceTo(Ca);e.setAttribute(`lineDistance`,new H(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ta=class extends ba{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ea=class extends $r{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Da=new B,Oa=new bi,ka=new Fr,Aa=new R,ja=class extends Vn{constructor(e=new Ur,t=new Ea){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ka.radius+=i,e.ray.intersectsSphere(ka)===!1)return;Da.copy(r).invert(),Oa.copy(e.ray).applyMatrix4(Da);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Aa.fromBufferAttribute(l,n),Ma(Aa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Aa.fromBufferAttribute(l,a),Ma(Aa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ma(e,t,n,r,i,a,o){let s=Oa.distanceSqToPoint(e);if(s<n){let n=new R;Oa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Na=class extends ln{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends ln{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends ln{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=re,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new an(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Fa{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=re){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ra=class e extends Ur{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},za=class e extends Ur{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`normal`,new H(o,3)),this.setAttribute(`uv`,new H(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ba=class e extends Ur{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function _(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class e extends Ba{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class e extends Ur{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new H(i,3)),this.setAttribute(`normal`,new H(i.slice(),3)),this.setAttribute(`uv`,new H(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ua=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new R);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new B;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(St(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(St(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends Ua{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ga=class extends Wa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ka(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var qa=new R,Ja=new R,Ya=new Ka,Xa=new Ka,Za=new Ka,Qa=class extends Ua{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ja.subVectors(r[0],r[1]).add(r[0]),c=Ja);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(qa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=qa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ya.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Xa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Za.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ya.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Xa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Za.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ya.calc(s),Xa.calc(s),Za.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $a(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function eo(e,t){let n=1-e;return n*n*t}function to(e,t){return 2*(1-e)*e*t}function no(e,t){return e*e*t}function ro(e,t,n,r){return eo(e,t)+to(e,n)+no(e,r)}function io(e,t){let n=1-e;return n*n*n*t}function ao(e,t){let n=1-e;return 3*n*n*e*t}function oo(e,t){return 3*(1-e)*e*e*t}function so(e,t){return e*e*e*t}function co(e,t,n,r,i){return io(e,t)+ao(e,n)+oo(e,r)+so(e,i)}var lo=class extends Ua{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(co(e,r.x,i.x,a.x,o.x),co(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Ua{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(co(e,r.x,i.x,a.x,o.x),co(e,r.y,i.y,a.y,o.y),co(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Ua{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Ua{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Ua{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ro(e,r.x,i.x,a.x),ro(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Ua{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ro(e,r.x,i.x,a.x),ro(e,r.y,i.y,a.y),ro(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Ua{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set($a(o,s.x,c.x,l.x,u.x),$a(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Qa,CubicBezierCurve:lo,CubicBezierCurve3:uo,EllipseCurve:Wa,LineCurve:fo,LineCurve3:po,QuadraticBezierCurve:mo,QuadraticBezierCurve3:ho,SplineCurve:go}),vo=class extends Ua{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _o[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _o[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},yo=class extends vo{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new mo(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new lo(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new go([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Wa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bo=class extends yo{constructor(e){super(e),this.uuid=xt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new yo().fromJSON(n))}return this}};function xo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=So(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ko(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wo(a,o,n,s,c,l,0),o}function So(e,t,n,r,i){let a;if(i===$o(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Xo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Xo(i/r|0,e[i],e[i+1],a);return a&&Ho(a,a.next)&&(Zo(a),a=a.next),a}function Co(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Ho(n,n.next)||Vo(n.prev,n,n.next)===0)){if(Zo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Po(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Eo(e,r,i,a):To(e))t.push(c.i,e.i,l.i),Zo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Do(Co(e),t),wo(e,t,n,r,i,a,2)):o===2&&Oo(e,t,n,r,i,a):wo(Co(e),t,n,r,i,a,1);break}}}function To(e){let t=e.prev,n=e,r=e.next;if(Vo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&zo(i,s,a,c,o,l,m.x,m.y)&&Vo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Eo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Vo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Io(p,m,t,n,r),v=Io(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&zo(s,u,c,d,l,f,y.x,y.y)&&Vo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&zo(s,u,c,d,l,f,b.x,b.y)&&Vo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&zo(s,u,c,d,l,f,y.x,y.y)&&Vo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&zo(s,u,c,d,l,f,b.x,b.y)&&Vo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Do(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ho(r,i)&&Uo(r,n,n.next,i)&&qo(r,i)&&qo(i,r)&&(t.push(r.i,n.i,i.i),Zo(n),Zo(n.next),n=e=i),n=n.next}while(n!==e);return Co(n)}function Oo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Bo(o,e)){let s=Yo(o,e);o=Co(o,o.next),s=Co(s,s.next),wo(o,t,n,r,i,a,0),wo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ko(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=So(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Lo(o))}i.sort(Ao);for(let e=0;e<i.length;e++)n=jo(i[e],n);return n}function Ao(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function jo(e,t){let n=Mo(e,t);if(!n)return t;let r=Yo(n,e);return Co(r,r.next),Co(n,n.next)}function Mo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ho(e,n))return n;do{if(Ho(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ro(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);qo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&No(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function No(e,t){return Vo(e.prev,e,t.prev)<0&&Vo(t.next,e,e.next)<0}function Po(e,t,n,r){let i=e;do i.z===0&&(i.z=Io(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Fo(i)}function Fo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Io(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Lo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ro(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function zo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ro(e,t,n,r,i,a,o,s)}function Bo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ko(e,t)&&(qo(e,t)&&qo(t,e)&&Jo(e,t)&&(Vo(e.prev,e,t.prev)||Vo(e,t.prev,t))||Ho(e,t)&&Vo(e.prev,e,e.next)>0&&Vo(t.prev,t,t.next)>0)}function Vo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ho(e,t){return e.x===t.x&&e.y===t.y}function Uo(e,t,n,r){let i=Go(Vo(e,t,n)),a=Go(Vo(e,t,r)),o=Go(Vo(n,r,e)),s=Go(Vo(n,r,t));return!!(i!==a&&o!==s||i===0&&Wo(e,n,t)||a===0&&Wo(e,r,t)||o===0&&Wo(n,e,r)||s===0&&Wo(n,t,r))}function Wo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Go(e){return e>0?1:e<0?-1:0}function Ko(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Uo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function qo(e,t){return Vo(e.prev,e,e.next)<0?Vo(e,t,e.next)>=0&&Vo(e,e.prev,t)>=0:Vo(e,t,e.prev)<0||Vo(e,e.next,t)<0}function Jo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Yo(e,t){let n=Qo(e.i,e.x,e.y),r=Qo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Xo(e,t,n,r){let i=Qo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Zo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $o(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var es=class{static triangulate(e,t,n=2){return xo(e,t,n)}},ts=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ns(e),rs(n,e);let a=e.length;t.forEach(ns);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rs(n,t[e]);let o=es.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ns(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var is=class e extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},as=class e extends Ha{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},os=class e extends Ur{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ss=class e extends Ur{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new H(s,3)),this.setAttribute(`normal`,new H(c,3)),this.setAttribute(`uv`,new H(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cs=class e extends Ur{constructor(e=new bo([new L(0,.5),new L(-.5,-.5),new L(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new H(r,3)),this.setAttribute(`normal`,new H(i,3)),this.setAttribute(`uv`,new H(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ts.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ts.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ts.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ls(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ls(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var us=class e extends Ur{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ds=class e extends Ur{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fs=class e extends Ur{constructor(e=new ho(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,s=new R,c=new L,l=new R,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ps(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hs(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ms(e){let t={};for(let n=0;n<e.length;n++){let r=ps(e[n]);for(let e in r)t[e]=r[e]}return t}function hs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _s(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var vs={clone:ps,merge:ms},ys=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xs=class extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ys,this.fragmentShader=bs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=gs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new un().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new B().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ss=class extends xs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cs=class extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ws=class extends Cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ts=class extends $r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new V(0xffffff),this.specular=new V(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Es=class extends $r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ds=class extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Os=class extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function As(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function js(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Ms(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ns(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fs=class extends Ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qe,endingEnd:qe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Je:i=e,o=2*t-n;break;case Ye:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Je:a=e,s=2*n-t;break;case Ye:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Is=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ls=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rs=class extends Ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Vs(n,t,g,y,r);i[p]=zs(x,o,_,b,m)}return i}};function zs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Bs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Vs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=zs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Bs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Hs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),As(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ue:t=this.InterpolantFactoryMethodDiscrete;break;case We:t=this.InterpolantFactoryMethodLinear;break;case Ge:t=this.InterpolantFactoryMethodSmooth;break;case Ke:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ue;case this.InterpolantFactoryMethodLinear:return We;case this.InterpolantFactoryMethodSmooth:return Ge;case this.InterpolantFactoryMethodBezier:return Ke}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;As(this.settings)&&(Us(this.settings.inTangents,e),Us(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;As(this.settings)&&(Ws(this.settings.inTangents,e),Ws(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&st(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ge,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,As(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Us(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ws(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Hs.prototype.ValueTypeName=``,Hs.prototype.TimeBufferType=Float32Array,Hs.prototype.ValueBufferType=Float32Array,Hs.prototype.DefaultInterpolation=We;var Gs=class extends Hs{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName=`bool`,Gs.prototype.ValueBufferType=Array,Gs.prototype.DefaultInterpolation=Ue,Gs.prototype.InterpolantFactoryMethodLinear=void 0,Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};Ks.prototype.ValueTypeName=`color`;var qs=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};qs.prototype.ValueTypeName=`number`;var Js=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Gt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ys=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Js(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName=`quaternion`,Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Hs{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName=`string`,Xs.prototype.ValueBufferType=Array,Xs.prototype.DefaultInterpolation=Ue,Xs.prototype.InterpolantFactoryMethodLinear=void 0,Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};Zs.prototype.ValueTypeName=`vector`;var Qs=class{constructor(e=``,t=-1,n=[],r=Xe){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=xt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ec(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Hs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=js(o);o=Ms(o,1,c),s=Ms(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new qs(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $s(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return qs;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Zs;case`color`:return Ks;case`quaternion`:return Ys;case`bool`:case`boolean`:return Gs;case`string`:return Xs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ec(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=$s(e.type);if(e.times===void 0){let t=[],n=[];Ns(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),As(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Float32Array),outTangents:ks(e.settings.outTangents,Float32Array)}),n}var tc={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(nc(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!nc(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function nc(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rc=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ic=class{constructor(e){this.manager=e===void 0?rc:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ac={},oc=class extends Error{constructor(e,t){super(e),this.response=t}},sc=class extends ic{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=tc.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ac[e]!==void 0){ac[e].push({onLoad:t,onProgress:n,onError:r});return}ac[e]=[],ac[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ac[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new oc(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{tc.add(`file:${e}`,t);let n=ac[e];delete ac[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ac[e];if(n===void 0)throw this.manager.itemError(e),t;delete ac[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cc=new WeakMap,lc=class extends ic{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cc.get(a);e===void 0&&(e=[],cc.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ct(`img`);function s(){l(),t&&t(this);let n=cc.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cc.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),tc.remove(`image:${e}`);let n=cc.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cc.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tc.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uc=class extends ic{constructor(e){super(e)}load(e,t,n,r){let i=new ln,a=new lc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},dc=class extends Vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fc=class extends dc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pc=new B,mc=new R,hc=new R,gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new B,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mc.setFromMatrixPosition(e.matrixWorld),t.position.copy(mc),hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_c=new R,vc=new Gt,yc=new R,bc=class extends Vn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=at,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,vc,yc),yc.x===1&&yc.y===1&&yc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,yc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_c,vc,yc),yc.x===1&&yc.y===1&&yc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,yc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xc=new R,Sc=new L,Cc=new L,wc=class extends bc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bt*2*Math.atan(Math.tan(yt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xc.x,xc.y).multiplyScalar(-e/xc.z),xc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xc.x,xc.y).multiplyScalar(-e/xc.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,Cc),t.subVectors(Cc,Sc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tc=class extends gc{constructor(){super(new wc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ec=class extends dc{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dc=class extends gc{constructor(){super(new wc(90,1,.5,500)),this.isPointLightShadow=!0}},Oc=class extends dc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kc=class extends bc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends gc{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jc=class extends dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Mc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Nc=class extends Ur{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pc=new WeakMap,Fc=class extends ic{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tc.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Pc.has(a)===!0?(r&&r(Pc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return tc.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Pc.set(s,t),tc.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});tc.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ic=-90,Lc=1,Rc=class extends Vn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wc(Ic,Lc,e,t);r.layers=this.layers,this.add(r);let i=new wc(Ic,Lc,e,t);i.layers=this.layers,this.add(i);let a=new wc(Ic,Lc,e,t);a.layers=this.layers,this.add(a);let o=new wc(Ic,Lc,e,t);o.layers=this.layers,this.add(o);let s=new wc(Ic,Lc,e,t);s.layers=this.layers,this.add(s);let c=new wc(Ic,Lc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zc=class extends wc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Bc=`\\[\\]\\.:\\/`,Vc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Hc=`[^\\[\\]\\.:\\/]`,Uc=`[^`+Bc.replace(`\\.`,``)+`]`,Wc=`((?:WC+[\\/:])*)`.replace(`WC`,Hc),Gc=`(WCOD+)?`.replace(`WCOD`,Uc),Kc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Hc),qc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Hc),Jc=RegExp(`^`+Wc+Gc+Kc+qc+`$`),Yc=[`material`,`materials`,`bones`,`map`],Xc=class{constructor(e,t,n){let r=n||Zc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Vc,``)}static parseTrackName(e){let t=Jc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Yc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zc.Composite=Xc,Zc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Zc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Zc.prototype.GetterByBindingType=[Zc.prototype._getValue_direct,Zc.prototype._getValue_array,Zc.prototype._getValue_arrayElement,Zc.prototype._getValue_toArray],Zc.prototype.SetterByBindingTypeAndVersioning=[[Zc.prototype._setValue_direct,Zc.prototype._setValue_direct_setNeedsUpdate,Zc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zc.prototype._setValue_array,Zc.prototype._setValue_array_setNeedsUpdate,Zc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zc.prototype._setValue_arrayElement,Zc.prototype._setValue_arrayElement_setNeedsUpdate,Zc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zc.prototype._setValue_fromArray,Zc.prototype._setValue_fromArray_setNeedsUpdate,Zc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function Qc(e,t,n,r){let i=$c(r);switch(n){case te:return e*t;case ae:case oe:return e*t/i.components*i.byteLength;case se:case ce:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case ne:case le:return e*t*4/i.components*i.byteLength;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:case ge:return Math.max(e,16)*Math.max(t,8)/4;case pe:case he:return Math.max(e,8)*Math.max(t,8)/2;case _e:case ve:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case Se:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ie:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case N:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Le:case Re:case ze:return Math.ceil(e/4)*Math.ceil(t/4)*16;case P:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function $c(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function el(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var nl={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},rl={basic:{uniforms:ms([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:nl.meshbasic_vert,fragmentShader:nl.meshbasic_frag},lambert:{uniforms:ms([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:nl.meshlambert_vert,fragmentShader:nl.meshlambert_frag},phong:{uniforms:ms([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nl.meshphong_vert,fragmentShader:nl.meshphong_frag},standard:{uniforms:ms([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nl.meshphysical_vert,fragmentShader:nl.meshphysical_frag},toon:{uniforms:ms([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:nl.meshtoon_vert,fragmentShader:nl.meshtoon_frag},matcap:{uniforms:ms([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:nl.meshmatcap_vert,fragmentShader:nl.meshmatcap_frag},points:{uniforms:ms([U.points,U.fog]),vertexShader:nl.points_vert,fragmentShader:nl.points_frag},dashed:{uniforms:ms([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nl.linedashed_vert,fragmentShader:nl.linedashed_frag},depth:{uniforms:ms([U.common,U.displacementmap]),vertexShader:nl.depth_vert,fragmentShader:nl.depth_frag},normal:{uniforms:ms([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:nl.meshnormal_vert,fragmentShader:nl.meshnormal_frag},sprite:{uniforms:ms([U.sprite,U.fog]),vertexShader:nl.sprite_vert,fragmentShader:nl.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nl.background_vert,fragmentShader:nl.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:nl.backgroundCube_vert,fragmentShader:nl.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nl.cube_vert,fragmentShader:nl.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nl.equirect_vert,fragmentShader:nl.equirect_frag},distance:{uniforms:ms([U.common,U.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nl.distance_vert,fragmentShader:nl.distance_frag},shadow:{uniforms:ms([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:nl.shadow_vert,fragmentShader:nl.shadow_frag}};rl.physical={uniforms:ms([rl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:nl.meshphysical_vert,fragmentShader:nl.meshphysical_frag};var il={r:0,b:0,g:0},al=new B,ol=new z;ol.set(-1,0,0,0,1,0,0,0,1);function sl(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ni(new Ra(1,1,1),new xs({name:`BackgroundCubeMaterial`,uniforms:ps(rl.backgroundCube.uniforms),vertexShader:rl.backgroundCube.vertexShader,fragmentShader:rl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(al.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ol),l.material.toneMapped=Qt.getTransfer(i.colorSpace)!==tt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ni(new os(2,2),new xs({name:`BackgroundMaterial`,uniforms:ps(rl.background.uniforms),vertexShader:rl.background.vertexShader,fragmentShader:rl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(i.colorSpace)!==tt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(il,_s(e)),n.buffers.color.setClear(il.r,il.g,il.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function cl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ll(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ul(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(F(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function dl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Zr,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fl=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ra(5,5,5),i=new xs({name:`CubemapFromEquirect`,uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ni(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new Rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pl=256,ml=3,hl=20,gl=256,_l=16,vl=3,yl=new R,bl=new V,xl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rc(1,10,null),this._boxMesh=new Ni(new Ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bl));let h=new Rc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pl,zt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sl(e,!1,!1),n=Math.log2(e)-ml;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wl(),this._integrationMaterial=Tl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_l);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=El());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Sl(e,t,n){return new fl(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:$e,depthBuffer:n})}function Cl(e,t,n){return new xs({name:e,uniforms:t,vertexShader:nl.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wl(){return Cl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gl}u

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
	`)}function Tl(){return Cl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_l}},`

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
	`)}function El(){return Cl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hl}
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
	`)}function Dl(){return Cl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ol(){return Cl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new xl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new xl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Al(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function jl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?jr:Ar)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ml(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Nl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Pl(e,t,n){let r=new WeakMap,i=new un;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pn(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new L(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Fl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Il={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ll(e,t,n,r,i,a){let o=new fn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ur;u.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new H([0,2,0,0,2,0],2));let d=new Ss({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ni(u,d),p=new kc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fn(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new fn(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Fa(t,n),a===!0&&(l.format=ie,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Qt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Il[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Rl=new ln,zl=new Fa(1,1),Bl=new Ia(1),Vl=new pn,Hl=new mn,Ul=new Na,Wl=[],Gl=[],Kl=new Float32Array(16),ql=new Float32Array(9),Jl=new Float32Array(4);function Yl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Wl[i];if(a===void 0&&(a=new Float32Array(i),Wl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Xl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Zl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ql(e,t){let n=Gl[t];n===void 0&&(n=new Int32Array(t),Gl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function $l(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xl(n,t))return;e.uniform2fv(this.addr,t),Zl(n,t)}}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Xl(n,t))return;e.uniform3fv(this.addr,t),Zl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xl(n,t))return;e.uniform4fv(this.addr,t),Zl(n,t)}}function ru(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Zl(n,t)}else{if(Xl(n,r))return;Jl.set(r),e.uniformMatrix2fv(this.addr,!1,Jl),Zl(n,r)}}function iu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Zl(n,t)}else{if(Xl(n,r))return;ql.set(r),e.uniformMatrix3fv(this.addr,!1,ql),Zl(n,r)}}function au(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Xl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Zl(n,t)}else{if(Xl(n,r))return;Kl.set(r),e.uniformMatrix4fv(this.addr,!1,Kl),Zl(n,r)}}function ou(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xl(n,t))return;e.uniform2iv(this.addr,t),Zl(n,t)}}function cu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xl(n,t))return;e.uniform3iv(this.addr,t),Zl(n,t)}}function lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xl(n,t))return;e.uniform4iv(this.addr,t),Zl(n,t)}}function uu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xl(n,t))return;e.uniform2uiv(this.addr,t),Zl(n,t)}}function fu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xl(n,t))return;e.uniform3uiv(this.addr,t),Zl(n,t)}}function pu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xl(n,t))return;e.uniform4uiv(this.addr,t),Zl(n,t)}}function mu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?mu(zl):Rl,n.setTexture2D(t||a,i)}function gu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Hl,i)}function _u(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?mu(Bl):Ul,n.setTextureCube(t||a,i)}function vu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Vl,i)}function yu(e){switch(e){case 5126:return $l;case 35664:return eu;case 35665:return tu;case 35666:return nu;case 35674:return ru;case 35675:return iu;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return su;case 35668:case 35672:return cu;case 35669:case 35673:return lu;case 5125:return uu;case 36294:return du;case 36295:return fu;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return hu;case 35679:case 36299:case 36307:return gu;case 35680:case 36300:case 36308:case 36293:return _u;case 36289:case 36303:case 36311:case 36292:return vu}}function bu(e,t){e.uniform1fv(this.addr,t)}function xu(e,t){let n=Yl(t,this.size,2);e.uniform2fv(this.addr,n)}function Su(e,t){let n=Yl(t,this.size,3);e.uniform3fv(this.addr,n)}function Cu(e,t){let n=Yl(t,this.size,4);e.uniform4fv(this.addr,n)}function wu(e,t){let n=Yl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tu(e,t){let n=Yl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eu(e,t){let n=Yl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Du(e,t){e.uniform1iv(this.addr,t)}function Ou(e,t){e.uniform2iv(this.addr,t)}function ku(e,t){e.uniform3iv(this.addr,t)}function Au(e,t){e.uniform4iv(this.addr,t)}function ju(e,t){e.uniform1uiv(this.addr,t)}function Mu(e,t){e.uniform2uiv(this.addr,t)}function Nu(e,t){e.uniform3uiv(this.addr,t)}function Pu(e,t){e.uniform4uiv(this.addr,t)}function Fu(e,t,n){let r=this.cache,i=t.length,a=Ql(n,i);Xl(r,a)||(e.uniform1iv(this.addr,a),Zl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?mu(zl):Rl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Iu(e,t,n){let r=this.cache,i=t.length,a=Ql(n,i);Xl(r,a)||(e.uniform1iv(this.addr,a),Zl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Hl,a[e])}function Lu(e,t,n){let r=this.cache,i=t.length,a=Ql(n,i);Xl(r,a)||(e.uniform1iv(this.addr,a),Zl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?mu(Bl):Ul;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ru(e,t,n){let r=this.cache,i=t.length,a=Ql(n,i);Xl(r,a)||(e.uniform1iv(this.addr,a),Zl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Vl,a[e])}function zu(e){switch(e){case 5126:return bu;case 35664:return xu;case 35665:return Su;case 35666:return Cu;case 35674:return wu;case 35675:return Tu;case 35676:return Eu;case 5124:case 35670:return Du;case 35667:case 35671:return Ou;case 35668:case 35672:return ku;case 35669:case 35673:return Au;case 5125:return ju;case 36294:return Mu;case 36295:return Nu;case 36296:return Pu;case 35678:case 36198:case 36298:case 36306:case 35682:return Fu;case 35679:case 36299:case 36307:return Iu;case 35680:case 36300:case 36308:case 36293:return Lu;case 36289:case 36303:case 36311:case 36292:return Ru}}var Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yu(t.type)}},Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zu(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function Wu(e,t){e.seq.push(t),e.map[t.id]=t}function Gu(e,t,n){let r=e.name,i=r.length;for(Uu.lastIndex=0;;){let a=Uu.exec(r),o=Uu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Wu(n,l===void 0?new Bu(s,e,t):new Vu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Hu(s),Wu(n,e)),n=e}}}var Ku=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Gu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function qu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ju=37297,Yu=0;function Xu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Zu=new z;function Qu(e){Qt._getMatrix(Zu,Qt.workingColorSpace,e);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(e)){case et:return[t,`LinearTransferOETF`];case tt:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function $u(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Xu(e.getShaderSource(t),r)}return i}function ed(e,t){let n=Qu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var td={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function nd(e,t){let n=td[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var rd=new R;function id(){return Qt.getLuminanceCoefficients(rd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rd.x.toFixed(4)}, ${rd.y.toFixed(4)}, ${rd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ad(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cd).join(`
`)}function od(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cd(e){return e!==``}function ld(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dd=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(e){return e.replace(dd,pd)}function pd(e,t){let n=nl[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fd(n)}var md=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(e){return e.replace(md,gd)}function gd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _d(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function yd(e){return vd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var bd={302:`ENVMAP_MODE_REFRACTION`};function xd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:bd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Sd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Sd[e.combine]||`ENVMAP_BLENDING_NONE`}function wd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=yd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=xd(n),d=Cd(n),f=ad(n),p=od(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cd).join(`
`),g.length>0&&(g+=`
`)):(h=[_d(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cd).join(`
`),g=[_d(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:nl.tonemapping_pars_fragment,n.toneMapping===0?``:nd(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,nl.colorspace_pars_fragment,ed(`linearToOutputTexel`,n.outputColorSpace),id(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cd).join(`
`)),o=fd(o),o=ld(o,n),o=ud(o,n),s=fd(s),s=ld(s,n),s=ud(s,n),o=hd(o),s=hd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=qu(i,i.VERTEX_SHADER,v),x=qu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=$u(i,b,`vertex`),n=$u(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ku(i,m),w=sd(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ju)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Td=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dd(e),t.set(e,n)),n}},Dd=class{constructor(e){this.id=Td++,this.code=e,this.usedTimes=0}};function Od(e){return e===1030||e===37490||e===36285}function kd(e,t,n,r,i,a){let o=new Tn,s=new Ed,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=rl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!b,ae=ie&&b.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,M=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,ke=ye&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=be&&!!i.transmissionMap,Pe=be&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,N=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=e.toneMapping);let P=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?P.length-1:null,envMapSize:ae?P[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&Od(i.normalMap.format),metalnessMap:M,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:be,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:N,alphaHash:Le,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:M&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&p(i.sheenRoughnessMap.channel),specularMapUv:Ae&&p(i.specularMap.channel),specularColorMapUv:je&&p(i.specularColorMap.channel),specularIntensityMapUv:Me&&p(i.specularIntensityMap.channel),transmissionMapUv:Ne&&p(i.transmissionMap.channel),thicknessMapUv:Pe&&p(i.thicknessMap.channel),alphaMapUv:Ie&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(le||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||Ie),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Qt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=rl[t];n=vs.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new wd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ad(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function jd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Md(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||jd),r.length>1&&r.sort(t||Md),i.length>1&&i.sort(t||Md)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Pd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Nd,e.set(t,[i])):n>=r.length?(i=new Nd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Fd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new V};break;case`SpotLight`:n={position:new R,direction:new R,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function Id(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ld=0;function Rd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function zd(e){let t=new Fd,n=Id(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new B,o=new B;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Rd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ld++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Bd(e){let t=new zd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Vd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Bd(e),t.set(n,[a])):r>=i.length?(a=new Bd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ud=`uniform sampler2D shadow_pass;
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
}`,Wd=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Gd=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Kd=new B,qd=new R,Jd=new R;function Yd(e,t,n){let r=new la,i=new L,a=new L,o=new un,s=new Ds,c=new Os,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:Hd,fragmentShader:Ud}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new Ur;h.setAttribute(`position`,new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ni(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){F(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fn(i.x,i.y,{format:se,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Fa(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=re,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new fl(i.x),d.map.depthTexture=new Ia(i.x,w)):(d.map=new fn(i.x,i.y),d.map.depthTexture=new Fa(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=re,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),qd.setFromMatrixPosition(l.matrixWorld),e.position.copy(qd),Jd.copy(e.position),Jd.add(Wd[t]),e.up.copy(Gd[t]),e.lookAt(Jd),e.updateMatrixWorld(),n.makeTranslation(-qd.x,-qd.y,-qd.z),Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new fn(i.x,i.y,{format:se,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Xd(e,t){function n(){let t=!1,n=new un,r=null,i=new un(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ht[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=ne>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new un().fromArray(oe),le=new un().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),M(e.CULL_FACE),ve(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(M(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(M(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==ee&&(j&&e.lineWidth(t),ee=t)}function Ce(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?M(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+te-1),ie!==t&&(e.activeTexture(t),ie=t)}function Ee(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+te-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function N(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function P(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function Be(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ve(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:N,pixelStorei:Re,getParameter:Le,updateUBOMapping:Be,uniformBlockBinding:Ve,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ze,viewport:P,reset:He}}function Zd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ct(`canvas`)}function D(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?et:Qt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){se(e.target)}function oe(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,ae),re(e),le(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),re(e),de(e)}function le(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ue(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ue(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function de(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let M=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,i){let a=r.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},ge={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&F(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=fe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ue(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Qt.getPrimaries(Qt.workingColorSpace),r=o.colorSpace===``?null:Qt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Me(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ve(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=te(o.format===ie,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&xe(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Qc(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Qc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ne(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Qt.getPrimaries(Qt.workingColorSpace),r=o.colorSpace===``?null:Qt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=A(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h);ve(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=te(o.format===ie,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=A(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ke(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=A(o.internalFormat,c,l,o.normalized,o.colorSpace);Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?me(i.depthTexture,0):pe(i.depthTexture,0);let u=c.__webglTexture,d=ke(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Oe=[];function ke(e){return Math.min(i.maxSamples,e.samples)}function Ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function je(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Qt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=me,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,oe),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ve(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ve(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&De(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Oe.length=0,Oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}C.clear(),b.clear()}}function Qd(e,t){function n(n,r=``){let i,a=Qt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var $d=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ef=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xs({vertexShader:$d,fragmentShader:ef,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ni(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends gt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new tf,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new L,T=null,E=null,D=new wc;D.viewport=new un;let O=new wc;O.viewport=new un;let k=[D,O],A=new zc,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Wn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Wn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Wn,x[e]=t),t.getHandSpace()};function ae(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}te=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,M.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ie:re,a=_.stencil?ee:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fn(d.textureWidth,d.textureHeight,{format:ne,type:y,depthTexture:new Fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fn(f.framebufferWidth,f.framebufferHeight,{format:ne,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),M.setContext(r),M.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new wc,o.layers.enable(n),o.viewport=new un,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new La,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let M=new el;M.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},rf=new B,af=new z;af.set(-1,0,0,0,1,0,0,0,1);function of(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_s(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(rf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(af),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var cf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lf=null;function uf(){return lf===null&&(lf=new qi(cf,16,16,se,E),lf.name=`DFG_LUT`,lf.minFilter=g,lf.magFilter=g,lf.wrapS=d,lf.wrapT=d,lf.generateMipmaps=!1,lf.needsUpdate=!0),lf}var df=class{constructor(e={}){let{canvas:t=lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([le,ce,oe]),g=new Set([y,w,S,ee,D,O]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},C=null,T=null,k=[],A=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ne=!1,re=null,ie=null,ae=null,se=null;this._outputColorSpace=Qe;let ue=0,de=0,M=null,fe=-1,pe=null,me=new un,he=new un,ge=null,_e=new V(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new un(0,0,ye,be),Te=new un(0,0,ye,be),Ee=!1,De=new la,Oe=new da,ke=!1,Ae=!1,je=new B,Me=new R,Ne=new un,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return M===null?xe:1}let N=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,P,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,$e,et,tt,nt,rt,it,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),N===null){let t=`webgl2`;if(N=Le(t,e),N===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),I(`WebGLRenderer: `+e.message),e}function ct(){Re=new Al(N),Re.init(),it=new Qd(N,Re),ze=new ul(N,Re,e,it),P=new Xd(N,Re),ze.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),ie=N.createFramebuffer(),ae=N.createFramebuffer(),se=N.createFramebuffer(),Be=new Nl(N),Ve=new Ad,He=new Zd(N,Re,P,Ve,ze,it,Be),Ue=new kl(j),We=new tl(N),ot=new cl(N,We),Ge=new jl(N,We,Be,ot),Ke=new Fl(N,Ge,We,ot,Be),tt=new Pl(N,ze,He),Ze=new dl(Ve),qe=new kd(j,Ue,Re,ze,ot,Ze),Je=new of(j,Ve),Ye=new Pd,Xe=new Vd(Re),et=new sl(j,Ue,P,Ke,p,s),$e=new Yd(j,Ke,ze),st=new sf(N,Be,ze,P),nt=new ll(N,Re,Be),rt=new Ml(N,Re,Be),Be.programs=qe.programs,j.capabilities=ze,j.extensions=Re,j.properties=Ve,j.renderLists=Ye,j.shadowMap=$e,j.state=P,j.info=Be}m!==1009&&(te=new Ll(m,t.width,t.height,o,r,i));let ut=new nf(j,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ut.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,N.clearBufferiv(N.COLOR,0,b))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),et.dispose(),Ye.dispose(),Xe.dispose(),He.dispose(),Ve.dispose(),Ue.dispose(),Ke.dispose(),Ge.dispose(),ot.dispose(),st.dispose(),qe.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,St),ut.removeEventListener(`sessionend`,Ct),wt.stop()};function ft(e){e.preventDefault(),dt(`WebGLRenderer: Context Lost.`),ne=!0}function pt(){dt(`WebGLRenderer: Context Restored.`),ne=!1;let e=Be.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ct(),Be.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ht(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),Ve.remove(e)}function vt(e){let t=Ve.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=We.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=Ve.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),ke===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),T=Xe.get(n),T.init(t),A.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),re!==null&&re.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,ke=Ze.init(this.clippingPlanes,Ae),ke===!0&&Ze.setGlobalState(this.clippingPlanes,t),re!==null&&$e.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),T=A.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ve.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new el;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ut.setAnimationLoop(e),e===null?wt.stop():wt.start()},ut.addEventListener(`sessionstart`,St),ut.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=te!==null&&(M===null||n)&&te.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),T=Xe.get(e,A.length),T.init(t),T.state.textureUnits=He.getTextureUnits(),A.push(T),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(je,at,t.reversedDepth),Ae=this.localClippingEnabled,ke=Ze.init(this.clippingPlanes,Ae),C=Ye.get(e,k.length),C.init(),k.push(C),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,j.sortObjects)}Tt(e,t,0,j.sortObjects),C.finish(),re!==null&&re.updateLights(T.state.lightsArray),j.sortObjects===!0&&C.sort(Se,Ce),Fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Fe&&et.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Ze.beginShadows();let i=T.state.shadowsArray;if($e.render(i,e,t),ke===!0&&Ze.endShadows(),(r&&te.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Dt(n,r,e,i[t]);Fe&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(C,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Fe&&et.render(e),Et(C,e,t)}M!==null&&de===0&&(He.updateMultisampleRenderTarget(M),He.updateRenderTargetMipmap(M)),r&&te.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ot.resetDefaultState(),fe=-1,pe=null,A.pop(),A.length>0?(T=A[A.length-1],He.setTextureUnits(T.state.textureUnits),ke===!0&&Ze.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,k.pop(),C=k.length>0?k[k.length-1]:null,re!==null&&re.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=Ke.update(e),a=e.material;a.visible&&C.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&C.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),ke===!0&&Ze.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new fn(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ve=j.getClearAlpha(),ve<1&&j.setClearColor(0xffffff,.5),j.clear(),Fe&&et.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),ke===!0&&Ze.setGlobalState(j.clippingPlanes,r),Ot(e,n,r),He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Pe);let r=Ve.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=qe.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,j),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Ve.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ku.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Ve.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Pe),He.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Qt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ve.get(r),y=T.state.lights;if(ke===!0&&(Ae===!0||e!==pe)){let t=e===pe&&r.id===fe;Ze.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?Mt(r,t,i,s,h):jt(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),ee=v.uniforms;if(P.useProgram(C.program)&&(w=!0,E=!0,D=!0),r.id!==fe&&(fe=r.id,E=!0),w||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,y.state.sunShadowMap,He),y.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,He),y.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,y.state.spotShadowMap,He),y.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,y.state.pointShadowMap,He)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,He))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,He),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,He),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,He));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=uf()),E){if(O.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&It(ee,D),a&&r.fog===!0&&Je.refreshFogUniforms(ee,a),Je.refreshMaterialUniforms(ee,r,xe,be,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}Ku.upload(N,Nt(v),ee,He)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ku.upload(N,Nt(v),ee,He),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,C),st.bind(n,C)}}return C}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=Ve.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ve.get(e.texture).__webglTexture=t,Ve.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ve.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=Ve.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)He.setupRenderTarget(e);else if(o.__hasExternalTextures)He.rebindTextures(e,Ve.get(e.texture).__webglTexture,Ve.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ve.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);He.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ve.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&He.useMultisampledRTT(e)===!1?Ve.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=ie),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=Ve.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ve.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ve.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function Rt(e){let t=Ve.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=M===null?null:Ve.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:Ve.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mt(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;He.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(He.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(He.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(He.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ve.get(e),r=Ve.get(t),h=Ve.get(n.__renderTarget),g=Ve.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ve.has(e)){let n=Ve.get(e),r=Ve.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ae),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){Ve.get(e).__webglFramebuffer===void 0&&He.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?He.setTextureCube(e,0):e.isData3DTexture?He.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?He.setTexture2DArray(e,0):He.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,M=null,P.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return at}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}},ff={uTime:{value:0},uFogColor:{value:new V(0xc9d6e3)},uSunFogColor:{value:new V(0xffd9a0)},uSunDir:{value:new R(.5,.35,.3).normalize()},uFogDensity:{value:28e-5},uFogBase:{value:0},uFogFalloff:{value:.0011},uShrines:{value:Array.from({length:16},()=>new un(0,0,0,0))},uRestoreAll:{value:0},uGreyTint:{value:new V(.93,.96,1.03)}},pf=`
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uSunFogColor;
uniform vec3 uSunDir;
uniform float uFogDensity;
uniform float uFogBase;
uniform float uFogFalloff;
uniform vec4 uShrines[16];
uniform float uRestoreAll;
uniform vec3 uGreyTint;
varying vec3 vRWorld;
varying vec3 vRNormal;

// x: colour amount 0..1, y: golden edge glow
vec2 restoreAt(vec2 p) {
  float amt = uRestoreAll;
  float edge = 0.0;
  for (int i = 0; i < 16; i++) {
    vec4 s = uShrines[i];
    if (s.z <= 0.0) continue;
    float d = distance(p, s.xy);
    amt = max(amt, 1.0 - smoothstep(s.z - 160.0, s.z, d));
    // A bright band rides the edge while the wave is still growing (w = 1 while growing).
    edge = max(edge, s.w * (1.0 - smoothstep(0.0, 22.0, abs(d - s.z + 30.0))));
  }
  return vec2(amt, edge);
}

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 applyWorld(vec3 c) {
  vec2 r = restoreAt(vRWorld.xz);
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 grey = vec3(lum) * uGreyTint;
  c = mix(grey, c, max(r.x, 0.55)); // the unlit world is muted, never dead grey
  c += vec3(1.0, 0.72, 0.3) * r.y * 0.14 * (1.0 - smoothstep(600.0, 2500.0, distance(vRWorld, cameraPosition)));
  // Height fog with sun scatter; the colour matches the sky's horizon.
  vec3 toP = vRWorld - cameraPosition;
  float dist = length(toP);
  float avgH = max(0.0, 0.5 * (vRWorld.y + cameraPosition.y) - uFogBase);
  float dens = uFogDensity * exp(-avgH * uFogFalloff);
  float f = 1.0 - exp(-dist * dens);
  float sunAmt = pow(max(dot(toP / max(dist, 1e-3), uSunDir), 0.0), 6.0);
  vec3 fogC = mix(uFogColor, uSunFogColor, sunAmt * 0.8);
  return mix(c, fogC, clamp(f, 0.0, 1.0));
}
`,mf=`
  #ifdef USE_INSTANCING
  {
    vec2 ip = instanceMatrix[3].xz;
    float ph = uTime * 1.25 + ip.x * 0.05 + ip.y * 0.04;
    float bend = max(position.y, 0.0) * 0.022;
    transformed.x += sin(ph) * bend;
    transformed.z += cos(ph * 0.8) * bend * 0.6;
  }
  #endif
`,hf={uTerTex:{value:null}},gf=`
uniform highp sampler2DArray uTerTex;
vec3 gTerN = vec3(0.0);
vec4 terS(vec2 p, float layer, float far) {
  #ifdef TERRAIN_LOW
  return texture(uTerTex, vec3(p * 0.06, layer));
  #endif
  vec4 a = texture(uTerTex, vec3(p * 0.16, layer));
  vec4 b = texture(uTerTex, vec3(p * 0.021 + 0.37, layer));
  return mix(a, b, 0.3 + 0.7 * far);
}
`,_f=`
  {
    vec3 wp = vRWorld;
    vec3 wn = normalize(vRNormal);
    float dist = distance(wp, cameraPosition);
    float far = smoothstep(60.0, 420.0, dist);
    float fade = 1.0 - smoothstep(1400.0, 3600.0, dist);
    float slope = 1.0 - wn.y;
    // Macro variation: two very large, rotated lookups.
    float m1 = texture(uTerTex, vec3(mat2(0.8, -0.6, 0.6, 0.8) * wp.xz / 1100.0, 3.0)).b;
    float m2 = texture(uTerTex, vec3(wp.xz / 310.0 + 0.5, 0.0)).b;
    float m3 = texture(uTerTex, vec3(mat2(0.6, 0.8, -0.8, 0.6) * wp.xz / 85.0, 2.0)).b;
    // Snow, decided per pixel so its edge never follows triangles.
    float wy = wp.y + (m1 - 0.5) * 420.0 + (vnoise(wp.xz * 0.05) - 0.5) * 110.0;
    float north = smoothstep(-6600.0, -7600.0, wp.z);
    float line = mix(1550.0, 1180.0, north);
    float up = clamp(wn.y, 0.0, 1.0);
    float wSnow = smoothstep(line - 110.0, line + 150.0, wy) * smoothstep(0.3, 0.62, up + (m2 - 0.5) * 0.25);
    // High faces stay plastered white even where steep, as on Machapuchare and the Annapurnas.
    wSnow = max(wSnow, smoothstep(line + 450.0, line + 900.0, wy) * smoothstep(0.08, 0.32, up + (m3 - 0.5) * 0.3));
    // The middle hills are green and forested: below ~900 m only steeper slopes show soil and rock.
    float lowg = (1.0 - smoothstep(650.0, 1050.0, wp.y)) * 0.11;
    float wRock = smoothstep(0.3 + lowg, 0.52 + lowg, slope + (m2 - 0.5) * 0.18);
    wRock = max(wRock, smoothstep(950.0, 1250.0, wp.y + (m1 - 0.5) * 300.0) * 0.75);
    float wSoil = smoothstep(0.16 + lowg, 0.3 + lowg, slope + (m1 - 0.5) * 0.2) * 0.85;
    float wGrass = 1.0;
    vec4 w = vec4(wGrass * (1.0 - wSoil) * (1.0 - wRock), wSoil * (1.0 - wRock), wRock, 0.0);
    w = mix(w, vec4(0.0, 0.0, 0.0, 1.0), wSnow);
    // Sample only the layers present here (usually two). Grass and soil from above, rock biplanar.
    vec4 nil = vec4(0.5, 0.5, 0.0, 0.5);
    vec4 sg = w.x > 0.001 ? terS(wp.xz, 0.0, far) : nil;
    vec4 so = w.y > 0.001 ? terS(wp.xz, 2.0, far) : nil;
    vec4 sn = w.w > 0.001 ? terS(wp.xz * 0.5, 3.0, far) : nil;
    vec4 sr = nil;
    if (w.z > 0.001) {
      vec2 sideUV = abs(wn.x) > abs(wn.z) ? wp.zy : wp.xy;
      #ifdef TERRAIN_LOW
      sr = terS(mix(sideUV, wp.xz, step(0.6, up)) * 0.6, 1.0, far);
      #else
      float tw = smoothstep(0.45, 0.8, up);
      sr = tw < 0.999 ? terS(sideUV * 0.6, 1.0, far) : nil;
      if (tw > 0.001) sr = mix(sr, terS(wp.xz * 0.6, 1.0, far), tw);
      #endif
    }
    // Height blending: the layer whose height is higher wins at the seam.
    vec4 hgt = vec4(sg.b, so.b, sr.b, sn.b) * 0.5;
    vec4 v = w + hgt;
    float mx = max(max(v.x, v.y), max(v.z, v.w)) - 0.22;
    w = max(v - mx, 0.0) * step(0.001, w);
    w /= max(w.x + w.y + w.z + w.w, 1e-4);

    vec3 base = diffuseColor.rgb;
    vec3 cG = base * (0.5 + 1.15 * sg.a);
    vec3 cO = mix(base, vec3(0.20, 0.13, 0.075), 0.55 - lowg * 3.2) * (0.55 + 0.95 * so.a);
    vec3 cR = mix(vec3(0.16, 0.15, 0.145), base * 0.8, 0.28 + lowg * 3.0) * (0.45 + 1.2 * sr.a);
    vec3 cS = mix(vec3(0.62, 0.7, 0.86), vec3(0.93, 0.96, 1.0), smoothstep(0.55, 0.9, up)) * (0.86 + 0.3 * sn.a);
    vec3 c = cG * w.x + cO * w.y + cR * w.z + cS * w.w;
    // Macro variation at the scales you see from the air: lush dark patches, dry golden ones, worn ground.
    float lush = smoothstep(0.3, 0.7, m2 * 0.6 + m3 * 0.4);
    vec3 tint = mix(vec3(0.62, 0.78, 0.5), vec3(1.25, 1.1, 0.72), lush);
    tint = mix(tint, vec3(1.0), 0.35 + 0.3 * m1);
    c *= mix(vec3(1.0), tint, (1.0 - w.w) * (1.0 - 0.6 * w.z)) * (0.8 + 0.4 * m3);
    diffuseColor.rgb = mix(base * (0.88 + 0.24 * m2), c, fade);
    vec2 dn = (sg.rg * w.x + so.rg * w.y + sr.rg * w.z + sn.rg * w.w) * 2.0 - 1.0;
    gTerN = vec3(dn.x, 0.0, dn.y) * (1.4 + 1.0 * w.z) * fade;
  }
`,vf=`
  normal = normalize(normal + (viewMatrix * vec4(gTerN, 0.0)).xyz);
`;function yf(e,{wind:t=!1,keyExtra:n=``,extraVert:r=``,extraVertHead:i=``,detail:a=!1,fragHead:o=``,mapFrag:s=``}={}){return e.fog=!1,e.onBeforeCompile=e=>{Object.assign(e.uniforms,ff),a&&Object.assign(e.uniforms,hf),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+pf+i).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(t?mf:``)+r).replace(`#include <project_vertex>`,`#include <project_vertex>
        {
          vec4 rwp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
          rwp = instanceMatrix * rwp;
          #endif
          vRWorld = (modelMatrix * rwp).xyz;
          vRNormal = normalize(mat3(modelMatrix) * objectNormal);
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+pf+(a?gf:``)+o).replace(`#include <map_fragment>`,s||`#include <map_fragment>`).replace(`#include <color_fragment>`,`#include <color_fragment>
`+(a?_f:``)).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+(a?vf:``)).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = applyWorld(gl_FragColor.rgb);
#include <tonemapping_fragment>`)},e.customProgramCacheKey=()=>`world`+(t?`W`:``)+n,e}var bf;function xf(){if(bf)return bf;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),bf=new Pa(e),bf.colorSpace=Qe,bf}var Sf={low:{budget:9e5,aa:!1,label:`Low`},auto:{budget:21e5,aa:!0,label:`Auto`},high:{budget:37e5,aa:!0,label:`High`}},Cf=class{constructor(e,t=`auto`){this.renderer=e,this.tierName=t,this.scale=1,this.minScale=.6,this.frames=[],this.windowT=0,this.badWindows=0,this.goodTime=0,this.cooldown=3,this.enabled=!0,this.log=[]}get tier(){return Sf[this.tierName]||Sf.auto}apply(e,t){let n=window.devicePixelRatio||1,r=e*t,i=Math.min(n,Math.sqrt(this.tier.budget/r));i*=this.scale,i=Math.max(.35,i),Math.abs(this.renderer.getPixelRatio()-i)>.001&&this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.pr=i}sample(e,t,n){if(!this.enabled||(this.frames.push(e),this.windowT+=e,this.cooldown-=e/1e3,this.windowT<2e3))return;let r=this.frames.sort((e,t)=>e-t),i=r[Math.floor(r.length*.5)],a=r[Math.floor(r.length*.9)];this.frames.length=0,this.windowT=0,this.cooldown>0||(i>20||a>28?(this.badWindows++,this.goodTime=0,this.badWindows>=2&&this.scale>this.minScale&&(this.scale=Math.max(this.minScale,this.scale-.1),this.badWindows=0,this.cooldown=6,this.apply(t,n),this.log.push({t:performance.now(),scale:this.scale,med:i,p90:a,why:`slow`}))):(this.badWindows=0,i<12.5?this.goodTime+=2:this.goodTime=0,this.goodTime>=20&&this.scale<1&&(this.scale=Math.min(1,this.scale+.1),this.goodTime=0,this.cooldown=10,this.apply(t,n),this.log.push({t:performance.now(),scale:this.scale,med:i,p90:a,why:`headroom`}))))}},wf=.5*(Math.sqrt(3)-1),Tf=(3-Math.sqrt(3))/6,Ef=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);function Df(e=1337){let t=new Uint8Array(512),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;let r=e>>>0;for(let e=255;e>0;e--){r=r*1664525+0x3c6ef35f>>>0;let t=r%(e+1),i=n[e];n[e]=n[t],n[t]=i}for(let e=0;e<512;e++)t[e]=n[e&255];return function(e,n){let r=(e+n)*wf,i=Math.floor(e+r),a=Math.floor(n+r),o=(i+a)*Tf,s=e-(i-o),c=n-(a-o),l=+(s>c),u=1-l,d=s-l+Tf,f=c-u+Tf,p=s-1+2*Tf,m=c-1+2*Tf,h=i&255,g=a&255,_=0,v=.5-s*s-c*c;if(v>0){let e=(t[h+t[g]]&7)<<1;v*=v,_+=v*v*(Ef[e]*s+Ef[e+1]*c)}if(v=.5-d*d-f*f,v>0){let e=(t[h+l+t[g+u]]&7)<<1;v*=v,_+=v*v*(Ef[e]*d+Ef[e+1]*f)}if(v=.5-p*p-m*m,v>0){let e=(t[h+1+t[g+1]]&7)<<1;v*=v,_+=v*v*(Ef[e]*p+Ef[e+1]*m)}return 70*_}}function Of(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var W={minX:-1600,maxX:1600,minZ:-10400,maxZ:400,chunk:800,seg:64},kf=[{id:`terai`,name:`The Lowlands`,nepali:`Chapter I`,sub:`Chitwan jungle and Lumbini`,z0:400,z1:-2400},{id:`valley`,name:`Kathmandu Valley`,nepali:`Chapter II`,sub:`The valley of temples`,z0:-2400,z1:-4600},{id:`hills`,name:`The Middle Hills`,nepali:`Chapter III`,sub:`Over the ridges to Pokhara`,z0:-4600,z1:-7e3},{id:`himal`,name:`The Himalaya`,nepali:`Chapter IV`,sub:`Beneath the Annapurnas`,z0:-7e3,z1:-10400}];function Af(e){return e>-2400?0:e>-4600?1:e>-7e3?2:3}var jf={x:520,z:-3450,rx:700,rz:620,floor:292,rim:470},Mf={x:-470,z:-6260,rx:520,rz:400,floor:212,rim:380},Nf=[jf,Mf],G={x:-640,z:-6290,r:270,level:207},K={sauraha:{x:260,z:-760},lumbini:{x:-1180,z:-420},devghat:{x:-200,z:-2150},ktm:{x:300,z:-3480},swayambhu:{x:100,z:-3600},pashupati:{x:715,z:-3560},boudha:{x:880,z:-3700},patan:{x:480,z:-3170},bhaktapur:{x:990,z:-3260},gorkha:{x:430,z:-4980},manakamana:{x:280,z:-5500},bandipur:{x:-260,z:-5120},pokhara:{x:-250,z:-6320},peacePagoda:{x:-660,z:-5930},sarangkot:{x:-600,z:-6720},ghandruk:{x:-1e3,z:-7700}},Pf=[[580,-3620,26,150],[420,-3900,18,150],[140,-3300,16,140],[820,-3420,18,140],[700,-3120,14,120],[300,-3720,16,120],[640,-3330,16,120]],Ff=[[750,-4450,10],[-700,-5300,10],[120,-6050,9],[-1050,-6e3,8],[650,-6350,9],[-300,-4750,8]],If=e=>Math.sqrt(e*260/Math.PI)+22;[(K.ktm.x+40,K.ktm.z+30),(K.patan.x,K.patan.z,If(34)+30),(K.bhaktapur.x,K.bhaktapur.z,If(36)+30),(K.pashupati.x+40,K.pashupati.z,If(10)+45),(K.boudha.x,K.boudha.z),(K.pokhara.x,K.pokhara.z,If(46)),(K.bandipur.x,K.bandipur.z),...Pf.map(([e,t,n])=>[e,t,If(n)+20]),...Ff.map(([e,t,n])=>[e,t,If(n)])];var Lf=[{x:-1150,z:-8900,r:900,h:1400},{x:-1050,z:-10150,r:1100,h:1500},{x:150,z:-1e4,r:1e3,h:1400},{x:850,z:-9300,r:950,h:1300}],Rf=[{x:100,z:-3600,r:140,h:70},{x:-660,z:-5930,r:200,h:120},{x:-600,z:-6740,r:240,h:230},{x:280,z:-5500,r:260,h:170},{x:430,z:-4980,r:240,h:160},{x:-260,z:-5120,r:220,h:110}],zf={x:-560,z:-9550,h:2750},Bf=[{name:`Narayani`,hw0:40,hw1:64,pts:[[-60,-2700,120],[-140,-2400,70],[-80,-2120,26],[-260,-1810,14],[-230,-1500,7],[-480,-1200,4],[-420,-900,3],[-700,-550,2],[-650,-260,2],[-920,80,1],[-1060,440,1]]},{name:`Bagmati`,hw0:13,hw1:22,pts:[[720,-4050,290],[700,-3720,288],[610,-3460,287],[410,-3290,286],[240,-3060,284],[185,-2860,250],[110,-2600,130],[40,-2380,50],[-170,-2110,25]]},{name:`Seti`,hw0:14,hw1:24,pts:[[-320,-7100,262],[-390,-6800,235],[-250,-6500,214],[-300,-6200,202],[-120,-5900,190],[-180,-5600,182],[40,-5300,160],[130,-5e3,150],[340,-4560,128]]}];function Vf(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}var Hf=5,Uf=Bf.map((e,t)=>{let n=e.pts,r=[];for(let e=0;e<n.length-1;e++){let t=n[Math.max(0,e-1)],i=n[e],a=n[e+1],o=n[Math.min(n.length-1,e+2)];for(let e=0;e<40;e++){let n=e/40;r.push([Vf(t[0],i[0],a[0],o[0],n),Vf(t[1],i[1],a[1],o[1],n),Vf(t[2],i[2],a[2],o[2],n)])}}r.push(n[n.length-1]);let i=n[0][1],a=n[n.length-1][1],o=Math.floor((a-i)/Hf)+1,s=new Float32Array(o),c=new Float32Array(o),l=0;for(let e=0;e<o;e++){let t=i+e*Hf;for(;l<r.length-2&&r[l+1][1]<t;)l++;let n=r[l],a=r[l+1],o=a[1]===n[1]?0:Math.min(1,Math.max(0,(t-n[1])/(a[1]-n[1])));s[e]=n[0]+(a[0]-n[0])*o,c[e]=n[2]+(a[2]-n[2])*o}let u=t*2.17,d=new Float32Array(o);for(let t=0;t<o;t++){let n=i+t*Hf,r=(n-i)/(a-i);s[t]+=Math.sin(n*.0024+u)*54+Math.sin(n*.0068+u*1.9)*20+Math.sin(n*.015+u*2.7)*6;let o=e.hw0+(e.hw1-e.hw0)*r;d[t]=o*(.9+.1*Math.sin(n*.0031+u)+.045*Math.sin(n*.013+u*2.3))}return{name:e.name,z0:i,z1:a,n:o,xs:s,bed:c,widths:d}}),Wf={x:0,bed:0,hw:0,end:0};function Gf(e,t,n=Wf){if(t<e.z0||t>e.z1)return null;let r=(t-e.z0)/Hf,i=Math.min(e.n-2,Math.floor(r)),a=r-i;return n.x=e.xs[i]+(e.xs[i+1]-e.xs[i])*a,n.bed=e.bed[i]+(e.bed[i+1]-e.bed[i])*a,n.hw=e.widths[i]+(e.widths[i+1]-e.widths[i])*a,n.end=Math.min(t-e.z0,e.z1-t),n}var Kf={d:1/0,bed:0,hw:0,x:0,end:0,k:-1},qf={x:0,bed:0,hw:0,end:0};function Jf(e,t){Kf.d=1/0,Kf.k=-1;for(let n=0;n<Uf.length;n++){let r=Gf(Uf[n],t,qf);if(!r)continue;let i=Math.abs(e-r.x);i<Kf.d&&(Kf.d=i,Kf.bed=r.bed,Kf.hw=r.hw,Kf.x=r.x,Kf.end=r.end,Kf.k=n)}return Kf}Uf[0].z0;function Yf(e,t,n=0){let r=Jf(e,t);if(r.d<r.hw+n)return!0;let i=e-G.x,a=t-G.z;return i*i+a*a<(G.r+n)*(G.r+n)}function Xf(e,t,n){let r=(t-e.x)/e.rx,i=(n-e.z)/e.rz;return Math.sqrt(r*r+i*i)}var Zf=Df(11),Qf=Df(23);Df(47);function $f(e,t,n){let r=(n-e)/(t-e);return r=r<0?0:r>1?1:r,r*r*(3-2*r)}function ep(e,t,n){let r=.5,i=1,a=0;for(let o=0;o<n;o++)a+=r*Zf(e*i,t*i),i*=2.03,r*=.5;return a}function tp(e,t){let n=e/t,r=$f(.15,.85,n-Math.floor(n));return(Math.floor(n)+r*.35)*t}function np(e,t,n){let r=.5,i=1,a=0;for(let o=0;o<n;o++){let n=1-Math.abs(Qf(e*i,t*i));a+=n*Math.sqrt(n)*r,i*=2.05,r*=.48}return a}function rp(e,t){let n=1-$f(-1900,-2700,t),r=$f(-6900,-7700,t),i=(1-n)*(1-r),a=0;if(n>0){let r=6+5*ep(e*.002,t*.002,3);r+=170*$f(-1300,-2300,t)*(.55+.45*(ep(e*.0018,t*.0018,4)*.5+.5)),a+=n*r}if(i>0){let n=250+230*ep(e*.001,t*.001,5)+110*np(e*8e-4+3,t*8e-4,3);n+=170*$f(-2e3,-2350,t)*(1-$f(-2500,-2900,t));let r=tp(n,9),o=.75*$f(140,220,n)*(1-$f(520,620,n));n+=(r-n)*o;for(let r of Nf){let i=Xf(r,e,t);if(i>2.3)continue;let a=r.rim+170*ep(e*.0011+7,t*.0011,4)+110*np(e*9e-4,t*9e-4+5,3),o=r.floor+5*ep(e*.004,t*.004,2),s=o+(Math.max(a,n)-o)*$f(.8,1.45,i);n=s+(n-s)*$f(1.45,2.3,i)}a+=i*n}if(r>0){let n=$f(-7e3,-9300,t),i=560+600*n+(240+700*n)*np(e*55e-5,t*55e-5+9,3)+35*ep(e*.0025,t*.0025,2);for(let n of Lf){let r=e-n.x,a=t-n.z,o=Math.sqrt(r*r+a*a);o<n.r&&(i+=n.h*(1-o/n.r)**1.7*(.85+.15*np(e*.002,t*.002,2)))}let o=e-zf.x,s=t-zf.z,c=Math.sqrt((o-85)*(o-85)+s*s),l=Math.sqrt((o+70)*(o+70)+(s+60)*(s+60)),u=c<1500?(1-c/1500)**1.9:0,d=l<1400?(1-l/1400)**1.95*.93:0;i+=(zf.h-500)*Math.max(u,d),a+=r*i}let o=Math.abs(e),s=1060+330*n;e>0&&(s+=340*$f(-2300,-2700,t)*(1-$f(-4200,-4700,t)));let c=$f(s,1590,o);if(c>0){let n=$f(0,-9e3,t);a+=c*(260+700*n)*(.65+.35*(ep(e*.0016,t*.0016,4)+.5))}a+=$f(250,400,t)*160;for(let n of Rf){let r=e-n.x,i=t-n.z,o=r*r+i*i;if(o<n.r*n.r){let e=1-Math.sqrt(o)/n.r;a+=n.h*e*e*(3-2*e)}}return a}var ip=[[300,-800,14],[K.lumbini.x+40,K.lumbini.z-160,18],[-410,-2110,20],[K.swayambhu.x,K.swayambhu.z,18],[K.gorkha.x,K.gorkha.z,20],[K.manakamana.x,K.manakamana.z,20],[K.ghandruk.x,K.ghandruk.z,18],[-150,-8250,13],[-950,-8750,13]].map(([e,t,n])=>({x:e,z:t,r:n,h:rp(e,t)}));function q(e,t){let n=rp(e,t);for(let r=0;r<ip.length;r++){let i=ip[r],a=e-i.x,o=t-i.z,s=a*a+o*o,c=i.r+55;if(s>c*c)continue;let l=1-$f(i.r,c,Math.sqrt(s));n+=(i.h-n)*l}for(let r=0;r<Uf.length;r++){let i=Gf(Uf[r],t,qf);if(!i)continue;let a=Math.abs(e-i.x),o=i.hw*4.2;if(a>o)continue;let s=$f(0,300,i.end);if(s<=0)continue;let c=i.bed-5,l=$f(i.hw*.72,o,a),u=c+(n-c)*l*l;n+=(Math.min(n,u)-n)*s}{let r=e-G.x,i=t-G.z,a=Math.sqrt(r*r+i*i);if(a<G.r*2.2){let e=G.level-22*(1-a/G.r*(a/G.r)),t=$f(G.r*.85,G.r*2.2,a),r=a<G.r?e:G.level+4,i=r+(n-r)*t;i<n&&(n=i),a<50&&(n=Math.max(n,G.level+6-a/50*(a/50)*12))}}return n}function ap(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function op(e){return[ap((e>>16&255)/255),ap((e>>8&255)/255),ap((e&255)/255)]}op(7645242),op(0xb4ca58),op(0xe3c12c),op(8368192),op(0xcdb88d),op(4155946),op(9269077),op(0xa4603c),op(0xa9c43e),op(0xd6c84a),op(5208622),op(0xa86a52),op(0xa8c246),op(9082456),op(8090220),op(5919824),op(0xf2f5fa),op(0xd8e2f0);function sp(e,t,n=4){let r=q(e+n,t)-q(e-n,t),i=q(e,t+n)-q(e,t-n),a=Math.sqrt(r*r+i*i)/(2*n);return a/Math.sqrt(1+a*a)}var cp=class{constructor(e){this.scene=e,this.group=new Hn,this.group.name=`terrain`,e.add(this.group),this.material=yf(new Es({vertexColors:!0}),{detail:!0,keyExtra:`terrain`}),this.material.defines={},this.indices=[1,2,4].map(e=>this.makeIndex(e)),this.chunks=[],this.count=0}setLow(e){`TERRAIN_LOW`in this.material.defines!==e&&(e?this.material.defines.TERRAIN_LOW=``:delete this.material.defines.TERRAIN_LOW,this.material.needsUpdate=!0)}setLayers({data:e,size:t,layers:n},r){let i=new pn(e,t,t,n);i.format=ne,i.wrapS=i.wrapT=u,i.magFilter=g,i.minFilter=v,i.generateMipmaps=!0,i.anisotropy=1,i.needsUpdate=!0,hf.uTerTex.value=i}makeIndex(e){let t=W.seg,n=t+1,r=n*n,i=[];for(let r=0;r<t;r+=e)for(let a=0;a<t;a+=e){let t=r*n+a,o=t+e,s=t+e*n,c=s+e;i.push(t,o,s,o,c,s)}let a=r,o=r+n,s=r+2*n,c=r+3*n;for(let r=0;r<t;r+=e){i.push(r,a+r,r+e,r+e,a+r,a+r+e);let s=t*n+r;i.push(s,s+e,o+r,s+e,o+r+e,o+r)}for(let r=0;r<t;r+=e){let a=r*n,o=(r+e)*n;i.push(a,o,s+r,o,s+r+e,s+r);let l=r*n+t,u=(r+e)*n+t;i.push(l,c+r,u,u,c+r,c+r+e)}return new kr(new Uint16Array(i),1)}update(e){for(let t=0;t<this.chunks.length;t++){let n=this.chunks[t],r=n.userData.cx-e.x,i=n.userData.cz-e.z,a=Math.sqrt(r*r+i*i),o=n.userData.lod,s=o;a<1500?s=0:a>1700&&a<3600?s=1:a>3900&&(s=2),o===1&&a<1500&&(s=0),s!==o&&(n.userData.lod=s,n.geometry.setIndex(this.indices[s]))}}addChunk(e){let t=new Ur;t.setIndex(this.indices[2]),t.setAttribute(`position`,new kr(e.pos,3)),t.setAttribute(`normal`,new kr(e.nrm,3)),t.setAttribute(`color`,new kr(e.col,3));let n=W.minX+e.cx*W.chunk,r=W.maxZ-e.cz*W.chunk;t.boundingBox=new dr(new R(n,e.minY,r-W.chunk),new R(n+W.chunk,e.maxY,r)),t.boundingSphere=t.boundingBox.getBoundingSphere(new Fr);let i=new Ni(t,this.material);i.matrixAutoUpdate=!1,i.updateMatrix(),i.userData.cx=n+W.chunk/2,i.userData.cz=r-W.chunk/2,i.userData.lod=2,this.chunks.push(i),this.group.add(i),this.count++}};function lp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ur;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=up(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=up(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function up(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new kr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function dp(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function fp(e,t){let n=e.index?e.toNonIndexed():e,r=new V(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new kr(a,3)),n.deleteAttribute(`uv`),n}function pp(e,t,n,r,i=1,a=1,o=1){return e.scale(i,a,o),e.translate(t,n,r),e}function mp(e,t,n,r,i,a,o,s,c=1){let l=new is(e,c),u=l.attributes.position,d=new Float32Array(u.count*3),f=new Float32Array(u.count*3),p=new V(s),m=p.clone().offsetHSL(.02,.05,.12),h=p.clone().offsetHSL(0,0,-.1),g=new V;for(let t=0;t<u.count;t++){let n=u.getX(t),r=u.getY(t),i=u.getZ(t),a=Math.hypot(n,r,i)||1;d[t*3]=n/a,d[t*3+1]=r/a,d[t*3+2]=i/a;let o=r/e*.5+.5;g.copy(h).lerp(p,Math.min(1,o*2)).lerp(m,Math.max(0,o*2-1)),f[t*3]=g.r,f[t*3+1]=g.g,f[t*3+2]=g.b}return l.setAttribute(`normal`,new kr(d,3)),l.scale(i,a,o),l.translate(t,n,r),l.setAttribute(`color`,new kr(f,3)),l.deleteAttribute(`uv`),l}function hp(){return lp([fp(pp(new Ba(.6,1,8,6,1,!0),0,4,0),6965810),mp(5,0,10.5,0,1.15,.85,1.15,5934126),mp(3.8,2.8,12.2,1,1.1,.85,1.1,6789178,0),mp(3.6,-2.6,11.8,-1.3,1.1,.85,1.1,5210152,0)])}function gp(){let e=[fp(pp(new Ba(.45,.75,4,5,1,!0),0,2,0),5980468),mp(3.4,0,5.8,0,1.2,.85,1.2,4878384),mp(2.5,2.1,7,.6,1,1,1,5601844,0),mp(2.4,-1.9,6.8,-.8,1,1,1,4549164,0)];for(let t of[[3,7,1.6],[-2.8,7.4,-.4],[.4,8.6,.3],[1.2,6.2,-3],[-1.5,6,2.7],[3.4,5.6,-.8],[-3.2,5.8,-1.9],[.2,7.6,2.6]])e.push(fp(pp(new as(.75,0),t[0],t[1],t[2]),0xe0344a));return lp(e)}function _p(){let e=[fp(pp(new Ba(.35,.6,4,5,1,!0),0,2,0),4863272)];return[[4.2,5,3.4],[3.5,4.6,6.6],[2.7,4.2,9.4],[1.8,3.8,12]].forEach(([t,n,r],i)=>e.push(fp(pp(new Va(t,n,8,1,!1),0,r,0),[3103284,3498552,3893820,4354626][i]))),lp(e)}function vp(){return lp([mp(1.6,0,1,0,1.2,.8,1.2,8034878,0),mp(1.2,1.3,.8,.5,1,1,1,9086534,0),mp(1.1,-1.1,.7,-.6,1,1,1,7311160,0)])}function yp(){return lp([fp(pp(new Ba(.6,1,8,3,1,!0),0,4,0),6965810),mp(5.6,0,11.2,0,1.3,.85,1.3,5934126,0)])}function bp(){return lp([mp(3.6,0,6.4,0,1.25,.9,1.25,4878384,0),fp(pp(new as(1.5,0),.8,8.2,.6),0xd83448)])}function xp(){return fp(pp(new Va(4,13,6,1,!0),0,8,0),3033650)}var Sp=[[[.85,1,.85],[1.15,1.1,.9]],[[.9,.9,.9],[1.15,1.05,1.1]],[[.85,.95,.95],[1.05,1.1,1.05]],[[.9,.95,.8],[1.2,1.15,.85]]],Cp=200,wp=600,Tp=2700,Ep=1100,Dp=class{constructor(e){this.scene=e,this.near=[hp(),gp(),_p(),vp()],this.far=[yp(),bp(),xp(),null],this.rangeU={value:Tp},this.material=yf(new Es({vertexColors:!0}),{wind:!0,keyExtra:`veg`,extraVertHead:`
uniform float uVegRange;
`,extraVert:`
        #ifdef USE_INSTANCING
        { float dd = distance(cameraPosition.xz, instanceMatrix[3].xz);
          transformed *= 1.0 - smoothstep(uVegRange - 450.0, uVegRange, dd); }
        #endif`});let t=this.material.onBeforeCompile;this.material.onBeforeCompile=e=>{t(e),e.uniforms.uVegRange=this.rangeU},this.species=[],this.last=new R(1e9,0,0),this.lastYaw=0,this.refreshT=0}build(e){let t=new B,n=new Gt,r=new R,i=new R,a=new R(0,1,0);new V;let o=Math.ceil((W.maxX-W.minX)/Cp),s=Math.ceil((W.maxZ-W.minZ)/Cp);e.species.forEach((e,c)=>{let l=e.length/6,u=new Float32Array(l*16),d=new Float32Array(l*3),f=new Float32Array(l*2),[p,m]=Sp[c],h=new Int32Array(o*s+1),g=new Int32Array(l);for(let t=0;t<l;t++){let n=t*6,r=Math.min(s-1,Math.floor((W.maxZ-e[n+2])/Cp))*o+Math.min(o-1,Math.floor((e[n]-W.minX)/Cp));g[t]=r,h[r+1]++}for(let e=0;e<o*s;e++)h[e+1]+=h[e];let _=new Int32Array(l),v=h.slice();for(let e=0;e<l;e++)_[v[g[e]]++]=e;for(let o=0;o<l;o++){let s=_[o]*6;i.set(e[s],e[s+1],e[s+2]);let c=e[s+3];r.set(c,c*(.9+e[s+5]*.25),c),n.setFromAxisAngle(a,e[s+4]),t.compose(i,n,r),t.toArray(u,o*16);let l=e[s+5];d[o*3]=p[0]+(m[0]-p[0])*l,d[o*3+1]=p[1]+(m[1]-p[1])*l,d[o*3+2]=p[2]+(m[2]-p[2])*l,f[o*2]=e[s],f[o*2+1]=e[s+2]}let y=e=>{if(!e)return null;let t=new aa(e,this.material,l);return t.count=0,t.frustumCulled=!1,t.instanceMatrix.setUsage(it),t.instanceColor=new Zi(new Float32Array(l*3),3),t.instanceColor.setUsage(it),t.matrixAutoUpdate=!1,this.scene.add(t),t};this.species.push({sp:c,n:l,mats:u,cols:d,xz:f,start:h,gx:o,gz:s,near:y(this.near[c]),far:y(this.far[c])})}),this.ready=!0}update(e,t){if(!this.ready)return;let n=-Math.sin(this._yaw(t)),r=-Math.cos(this._yaw(t)),i=this._yaw(t),a=this.last.distanceToSquared(e),o=Math.abs(i-this.lastYaw);if(o>Math.PI&&(o=Math.PI*2-o),this.refreshT+=1/60,a<2025&&o<.17&&this.refreshT<1.5)return;this.last.copy(e),this.lastYaw=i,this.refreshT=0;let s=2*Math.atan(Math.tan(Wt.degToRad(t.fov)/2)*t.aspect),c=Math.cos(Math.min(Math.PI*.95,s/2+.45)),l=wp*wp,u=Tp*Tp,d=Ep*Ep;for(let t of this.species){let{gx:i,gz:a,start:o,xz:s,mats:f,cols:p}=t,m=t.near,h=t.far,g=m.instanceMatrix.array,_=m.instanceColor.array,v=h?h.instanceMatrix.array:null,y=h?h.instanceColor.array:null,b=0,x=0,S=t.sp===3?Ep:Tp,C=Math.max(0,Math.floor((e.x-S-W.minX)/Cp)),w=Math.min(i-1,Math.floor((e.x+S-W.minX)/Cp)),T=Math.max(0,Math.floor((W.maxZ-(e.z+S))/Cp)),E=Math.min(a-1,Math.floor((W.maxZ-(e.z-S))/Cp));for(let a=T;a<=E;a++)for(let m=C;m<=w;m++){let S=a*i+m;for(let i=o[S],a=o[S+1];i<a;i++){let a=s[i*2]-e.x,o=s[i*2+1]-e.z,m=a*a+o*o;if(!(m>u)){if(m>25600){let e=1/Math.sqrt(m);if((a*n+o*r)*e<c)continue}m<l?(g.set(f.subarray(i*16,i*16+16),b*16),_[b*3]=p[i*3],_[b*3+1]=p[i*3+1],_[b*3+2]=p[i*3+2],b++):h&&!(t.sp===3&&m>d)&&(v.set(f.subarray(i*16,i*16+16),x*16),y[x*3]=p[i*3],y[x*3+1]=p[i*3+1],y[x*3+2]=p[i*3+2],x++)}}}this._commit(m,b),h&&this._commit(h,x)}}_commit(e,t){e.count=t;let n=e.instanceMatrix,r=e.instanceColor;n.clearUpdateRanges(),r.clearUpdateRanges(),t>0&&(n.addUpdateRange(0,t*16),r.addUpdateRange(0,t*3)),n.needsUpdate=!0,r.needsUpdate=!0}_yaw(e){let t=e.matrixWorld.elements;return Math.atan2(t[8],t[10])}},Op=`
  varying vec2 coord;
  void main() {
    coord = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xyz, 1.0);
  }`,kp=`
  precision highp float;
  uniform sampler2D tInput;
  uniform vec2 center;
  uniform float radius;
  uniform float strength;
  uniform float poolWidth;
  uniform float poolLength;
  varying vec2 coord;
  const float PI = 3.141592653589793;
  void main() {
    vec4 info = texture2D(tInput, coord);
    vec2 physicalDiff = (coord - (center * 0.5 + 0.5)) * 2.0 * vec2(poolWidth, poolLength);
    float physRadius = radius * 2.0 * poolLength;
    float drop = max(0.0, 1.0 - length(physicalDiff) / physRadius);
    drop = 0.5 - cos(drop * PI) * 0.5;
    info.r += drop * strength;
    gl_FragColor = info;
  }`,Ap=`
  precision highp float;
  uniform sampler2D tInput;
  uniform vec2 delta;
  uniform float poolWidth;
  uniform float poolLength;
  varying vec2 coord;
  void main() {
    vec4 info = texture2D(tInput, coord);
    vec2 dx = vec2(delta.x, 0.0), dy = vec2(0.0, delta.y);
    float d2hDx = texture2D(tInput, coord + dx).r + texture2D(tInput, coord - dx).r - 2.0 * info.r;
    float d2hDz = texture2D(tInput, coord + dy).r + texture2D(tInput, coord - dy).r - 2.0 * info.r;
    float stability = min(1.0, min(poolWidth * poolWidth, poolLength * poolLength));
    info.g += 0.5 * stability * (d2hDx / (poolWidth * poolWidth) + d2hDz / (poolLength * poolLength));
    info.g *= 0.995;
    info.r += info.g;
    gl_FragColor = info;
  }`,jp=`
  precision highp float;
  uniform sampler2D tInput;
  uniform float poolWidth;
  uniform float poolLength;
  uniform vec2 delta;
  varying vec2 coord;
  void main() {
    vec4 info = texture2D(tInput, coord);
    vec3 dx = vec3(delta.x * 2.0 * poolWidth, texture2D(tInput, coord + vec2(delta.x, 0.0)).r - info.r, 0.0);
    vec3 dz = vec3(0.0, texture2D(tInput, coord + vec2(0.0, delta.y)).r - info.r, delta.y * 2.0 * poolLength);
    info.ba = normalize(cross(dz, dx)).xz;
    gl_FragColor = info;
  }`,Mp=class{constructor(e){if(this.renderer=e,this.size=256,this.accumulator=0,this.dropTimer=.6,this.enabled=this._supportsRenderTargets(),!this.enabled)return;let t={type:e.capabilities.isWebGL2&&e.extensions.has(`EXT_color_buffer_float`)&&e.extensions.has(`OES_texture_float_linear`)?T:E,minFilter:p,magFilter:p,format:ne,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.read=new fn(this.size,this.size,t),this.write=new fn(this.size,this.size,t),this.read.texture.colorSpace=``,this.write.texture.colorSpace=``,this.camera=new kc(-1,1,1,-1,0,1),this.scene=new Xn,this.materials={drop:this._material(kp,{center:{value:new L},radius:{value:.025},strength:{value:.01},poolWidth:{value:1},poolLength:{value:1}}),step:this._material(Ap,{delta:{value:new L(1/this.size,1/this.size)},poolWidth:{value:1},poolLength:{value:1}}),normal:this._material(jp,{delta:{value:new L(1/this.size,1/this.size)},poolWidth:{value:1},poolLength:{value:1}})},this.quad=new Ni(new os(2,2),this.materials.drop),this.scene.add(this.quad),this._clearTargets()}_supportsRenderTargets(){let e=this.renderer.extensions;return e.has(`EXT_color_buffer_float`)||e.has(`EXT_color_buffer_half_float`)}_material(e,t){return new xs({uniforms:{tInput:{value:null},...t},vertexShader:Op,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}_clearTargets(){let e=this.renderer.getRenderTarget(),t=this.renderer.getClearColor(new V),n=this.renderer.getClearAlpha();this.renderer.setClearColor(0,0);for(let e of[this.read,this.write])this.renderer.setRenderTarget(e),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(e),this.renderer.setClearColor(t,n)}_pass(e){let t=this.renderer.getRenderTarget();e.uniforms.tInput.value=this.read.texture,this.quad.material=e,this.renderer.setRenderTarget(this.write),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(t),[this.read,this.write]=[this.write,this.read]}addDrop(e,t,n=.025,r=.01){if(!this.enabled)return;let i=this.materials.drop;i.uniforms.center.value.set(e*2-1,t*2-1),i.uniforms.radius.value=n,i.uniforms.strength.value=r,this._pass(i)}stepSimulation(){this.enabled&&this._pass(this.materials.step)}updateNormals(){this.enabled&&this._pass(this.materials.normal)}update(e,t){if(!this.enabled||!t)return;this.accumulator=Math.min(this.accumulator+e,.1),this.dropTimer-=e,this.dropTimer<=0&&(this.dropTimer=1.1+Math.random()*1.4,this.addDrop(.12+Math.random()*.76,.12+Math.random()*.76,.018+Math.random()*.014,Math.random()<.5?-.01:.01));let n=1/30;this.accumulator<n||(this.accumulator%=n,this.stepSimulation(),this.stepSimulation(),this.updateNormals())}get texture(){return this.enabled?this.read.texture:null}dispose(){this.read?.dispose(),this.write?.dispose(),this.quad?.geometry.dispose(),this.materials&&Object.values(this.materials).forEach(e=>e.dispose())}},Np={uZenith:{value:new V(5083094)},uHorizon:{value:new V(0xe3e6e6)},uSunColor:{value:new V(0xffe0b0)},uSkySat:{value:.3}},Pp=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Fp(){let e=new xs({uniforms:{...ff,...Np},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww; // at the far plane
      }`,fragmentShader:`
      uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunColor; uniform vec3 uSunDir;
      uniform vec3 uFogColor; uniform float uSkySat;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, uHorizon * 0.92, smoothstep(0.0, -0.08, h));
        float s = max(dot(d, uSunDir), 0.0);
        col += uSunColor * (pow(s, 5.0) * 0.32 + pow(s, 60.0) * 0.9 + pow(s, 600.0) * 2.5);
        col += uSunColor * smoothstep(0.99955, 0.9998, s) * 10.0;
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(lum) * vec3(0.95, 0.97, 1.02), col, uSkySat);
        gl_FragColor = vec4(col, 1.0);
        ${Pp}
      }`,depthWrite:!1,side:1}),t=new Ni(new us(1e3,32,16),e);return t.frustumCulled=!1,t.renderOrder=-10,t.name=`sky`,t}function Ip(){let e=Df(5),t=new Hn;t.name=`backdrop`;let n=[{r:9500,base:-300,lo:500,hi:1400,north:2400,haze:.55,seed:0},{r:15500,base:-300,lo:600,hi:1100,north:6400,haze:.42,seed:10}],r=new xs({uniforms:{...ff,...Np,uHaze:{value:.5}},vertexShader:`
      attribute float aSnow;
      varying float vSnow; varying vec3 vN; varying float vH;
      void main() {
        vSnow = aSnow; vN = normal; vH = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uHaze; uniform float uSkySat;
      varying float vSnow; varying vec3 vN; varying float vH;
      void main() {
        vec3 n = normalize(vN);
        float l = max(dot(n, uSunDir), 0.0);
        vec3 rock = vec3(0.16, 0.17, 0.2);
        vec3 snow = vec3(0.92, 0.95, 1.0);
        vec3 base = mix(rock, snow, vSnow);
        vec3 lit = base * (0.45 * mix(uZenith, vec3(1.0), 0.4) + 1.3 * l * uSunColor);
        float haze = uHaze + (1.0 - uHaze) * (1.0 - smoothstep(-200.0, 3500.0, vH)) * 0.6;
        vec3 col = mix(lit, uHorizon, clamp(haze, 0.0, 0.95));
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(lum), col, uSkySat);
        gl_FragColor = vec4(col, 1.0);
        ${Pp}
      }`});for(let i of n){let n=[],a=[],o=[];for(let t=0;t<=512;t++){let r=t/512*Math.PI*2,o=Math.sin(r),s=-Math.cos(r),c=Math.max(0,s<0?-s:0)**1.6,l=1-Math.abs(e(t*.028+i.seed,i.seed)),u=Math.sqrt(l)*.6+(e(t*.011+i.seed,7)*.5+.5)*.4,d=e(t*.09+i.seed,3.3)*.5+.5,f=i.lo+(i.hi-i.lo)*u+c*i.north*(.45+.55*u)*(.7+.3*d),p=Math.atan2(o,-s);f+=c*i.north*.35*Math.exp(-(((p-.25)/.16)**2)),f+=c*i.north*.28*Math.exp(-(((p+.42)/.14)**2));for(let e=0;e<=7;e++){let t=e/7,r=i.base+(f-i.base)*t**1.25,l=i.r+(1-t)*1800*(1+u);n.push(o*l,r,-5e3+s*l);let d=1400+1200*(1-c);a.push(r>d?Math.min(1,(r-d)/500):0)}}for(let e=0;e<512;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+1,i=n+7+1,a=i+1;o.push(n,i,r,r,i,a)}let s=new Ur;s.setAttribute(`position`,new H(n,3)),s.setAttribute(`aSnow`,new H(a,1)),s.setIndex(o),s.computeVertexNormals();let c=new Ni(s,r.clone());c.material.uniforms={...ff,...Np,uHaze:{value:i.haze}},c.material.side=2,c.frustumCulled=!1,c.renderOrder=-5,c.matrixAutoUpdate=!1,t.add(c)}return t}var Lp=`
  ${pf}
  attribute float aFlow; attribute float aBank;
  varying vec2 vUv2; varying vec2 vWaterUv; varying float vBank;
  void main() {
    vUv2 = vec2(position.x * 0.02, aFlow);
    vWaterUv = uv;
    vBank = aBank;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vRWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,Rp=`
  ${pf}
  uniform vec3 uZenith; uniform vec3 uSunColor; uniform vec3 uDeep; uniform float uFlowSpeed;
  uniform sampler2D uWaveMap; uniform float uUseWave;
  varying vec2 vUv2; varying vec2 vWaterUv; varying float vBank;
  void main() {
    vec2 p = vRWorld.xz;
    float t = uTime;
    float fl = vUv2.y * 0.08 - t * uFlowSpeed;
    // Layered directional swells and fine cross-ripples. Analytic derivatives give
    // the surface a moving normal without adding vertices or a large texture fetch.
    float a = dot(p, vec2(0.016, 0.011)) + t * (0.62 + uFlowSpeed) + fl * 0.7;
    float b = dot(p, vec2(-0.031, 0.022)) - t * 0.88 + fl * 0.42;
    float c = dot(p, vec2(0.092, 0.071)) + t * 1.9 - fl * 0.3;
    float d = dot(p, vec2(-0.16, 0.21)) - t * 2.7 + fl * 0.16;
    vec2 grad = vec2(0.055 * cos(a) * 0.016, 0.055 * cos(a) * 0.011)
      + vec2(0.024 * cos(b) * -0.031, 0.024 * cos(b) * 0.022)
      + vec2(0.008 * cos(c) * 0.092, 0.008 * cos(c) * 0.071)
      + vec2(0.0035 * cos(d) * -0.16, 0.0035 * cos(d) * 0.21);
    vec4 wave = texture2D(uWaveMap, vWaterUv);
    vec2 simNormal = wave.ba * uUseWave * 0.72;
    float waveHeight = wave.r * uUseWave;
    vec3 n = normalize(vec3(-grad.x * 28.0 + simNormal.x, 1.0, -grad.y * 28.0 + simNormal.y));
    vec3 v = normalize(cameraPosition - vRWorld);
    float ndv = max(dot(n, v), 0.0);
    float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
    vec3 refl = mix(uFogColor, uZenith, 0.48);
    vec3 col = mix(uDeep, refl, clamp(fres * 0.92, 0.0, 1.0));
    vec3 h = normalize(uSunDir + v);
    float sparkle = max(dot(n, h), 0.0);
    col += uSunColor * (pow(sparkle, 190.0) * 5.2 + pow(sparkle, 34.0) * 0.16);
    float rippleLight = 0.5 + 0.5 * sin(c + sin(d * 0.35) * 1.7 + waveHeight * 35.0);
    col += vec3(0.012, 0.045, 0.052) * rippleLight * (0.35 + fres * 0.45);
    float edge = abs(vBank);
    float softBank = 1.0 - smoothstep(0.82, 1.0, edge);
    float shallows = smoothstep(0.58, 0.88, edge) * softBank;
    col += vec3(0.025, 0.075, 0.07) * shallows * (0.35 + rippleLight * 0.45);
    gl_FragColor = vec4(applyWorld(col), 0.97 * softBank);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function zp(e){let t=new Hn;t.name=`water`;let n={...ff,...Np},r=new Mp(e),i=new qi(new Uint8Array([0,0,0,0]),1,1,ne);i.needsUpdate=!0;let a=r.texture||i,o=(e,t=!1)=>new xs({uniforms:{...n,uDeep:{value:new V(2054755)},uFlowSpeed:{value:e},uWaveMap:{value:a},uUseWave:{value:t&&r.enabled?1:0}},vertexShader:Lp,fragmentShader:Rp,transparent:!0,depthWrite:!1}),s=null;{let e=[],n=[],r=[],i=[],a=0,s={x:0,bed:0,hw:0,end:0},c={x:0,bed:0,hw:0,end:0};for(let t of Uf){let o=0;for(let l=t.z0+60;l<=t.z1;l+=12,o++){Gf(t,l,s),Gf(t,Math.min(t.z1,l+6),c);let u=c.x-s.x,d=Math.max(.001,Math.min(t.z1,l+6)-l),f=Math.hypot(u,d),p=d/f,m=-u/f,h=s.hw*1.18,g=s.bed-.5;if(e.push(s.x-p*h,g,l-m*h,s.x+p*h,g,l+m*h),n.push(-l,-l),r.push(-1,1),o>0){let e=a+(o-1)*2;i.push(e,e+2,e+1,e+1,e+2,e+3)}}a+=o*2}let l=new Ur;l.setAttribute(`position`,new H(e,3)),l.setAttribute(`aFlow`,new H(n,1)),l.setAttribute(`aBank`,new H(r,1)),l.setIndex(i),l.computeBoundingSphere();let u=new Ni(l,o(.35));u.renderOrder=2,t.add(u)}{let e=new za(G.r*1.1,64);e.rotateX(-Math.PI/2),e.translate(G.x,G.level,G.z),e.setAttribute(`aFlow`,new H(new Float32Array(e.attributes.position.count),1));let n=new Float32Array(e.attributes.position.count);for(let t=0;t<n.length;t++){let r=e.attributes.position.getX(t)-G.x,i=e.attributes.position.getZ(t)-G.z;n[t]=Math.hypot(r,i)/(G.r*1.1)}e.setAttribute(`aBank`,new H(n,1));let r=new Ni(e,o(0,!0));s=r.material,r.renderOrder=2,t.add(r)}return t.userData.updateSimulation=(e,t)=>{r.update(e,t),r.enabled&&s&&(s.uniforms.uWaveMap.value=r.texture)},t.userData.waterSimulation=r,t.userData.disposeSimulation=()=>{r.dispose(),i.dispose()},t}var Bp={tDepth:{value:null},uRes:{value:new L(1,1)},uNF:{value:new L(1,1e3)}},Vp=null,Hp=()=>Vp||(Vp=Up());function Up(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=Of(77);for(let e=0;e<26;e++){let e=40+n()*176,r=50+n()*50-Math.sin((e-40)/176*Math.PI)*26,i=18+n()*30*Math.sin((e-40)/176*Math.PI+.3),a=t.createRadialGradient(e,r,0,e,r,i);a.addColorStop(0,`rgba(255,255,255,0.55)`),a.addColorStop(.6,`rgba(255,255,255,0.3)`),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.beginPath(),t.arc(e,r,i,0,Math.PI*2),t.fill()}let r=new Pa(e);return r.colorSpace=Qe,r}function Wp(){let e=Of(31),t=[];for(let n=0;n<260;n++){let n=W.minX-800+e()*(W.maxX-W.minX+1600),r=W.maxZ+300-e()*(W.maxZ-W.minZ+1500),i=Math.max(0,q(Math.max(W.minX,Math.min(W.maxX,n)),Math.max(W.minZ,Math.min(W.maxZ,r)))),a=Math.max(i+150,(r<-7e3?1700:700)+e()*700),o=120+e()*220,s=3+Math.floor(e()*4);for(let i=0;i<s;i++)t.push(n+(e()-.5)*o*1.6,a+(e()-.3)*o*.25,r+(e()-.5)*o*.8,o*(.6+e()*.5))}for(let n=0;n<160;n++){let n=W.minX+e()*(W.maxX-W.minX),r=-7600-e()*2900,i=q(n,r),a=980+e()*60;i>a+40||t.push(n,a,r,180+e()*160)}return Kp(t,{name:`clouds`})}function Gp(){let e=Of(911),t=[];for(let[n,r]of[[jf,34],[Mf,12]])for(let i=0;i<r*3&&r>0;i++){let r=e()*Math.PI*2,i=.3+Math.sqrt(e())*.7,a=n.x+Math.cos(r)*n.rx*i,o=n.z+Math.sin(r)*n.rz*i,s=140+e()*160;if(!(q(a,o)>n.floor+18||Math.hypot(a-G.x,o-G.z)<G.r)){if(t.length/4>=(n===jf?34:46))break;t.push(a,Math.max(q(a,o),n.floor)+10+e()*30,o,s)}}let n={x:0,bed:0,hw:0,end:0};for(let r of Uf)for(let i=r.z0+200;i<r.z1-100;i+=140){Gf(r,i,n);let a=n.x+(e()-.5)*n.hw*3;t.push(a,n.bed+12+e()*16,i+(e()-.5)*60,120+e()*120)}return Kp(t,{name:`mist`,aspect:.3,alpha:.24,near:[90,380],drift:.8,far:[3200,5200]})}function Kp(e,{name:t,aspect:n=.8,alpha:r=.9,near:i=[40,260],far:a=[5500,8e3],drift:o=3}={}){let s=e.length/4,c=new Nc,l=new os(1,1);c.index=l.index,c.attributes.position=l.attributes.position,c.attributes.uv=l.attributes.uv,c.setAttribute(`aCloud`,new Zi(new Float32Array(e),4)),c.instanceCount=s;let u=new Ni(c,new xs({uniforms:{...ff,...Np,...Bp,uTex:{value:Hp()},uPuff:{value:new un(n,r,o,0)},uNear:{value:new un(i[0],i[1],a[0],a[1])}},vertexShader:`
      ${pf}
      attribute vec4 aCloud;
      uniform vec4 uPuff; uniform vec4 uNear;
      varying vec2 vUv; varying float vFade; varying float vShade;
      void main() {
        vUv = uv;
        vec3 c = aCloud.xyz;
        c.x += uTime * uPuff.z;
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = c + right * position.x * aCloud.w * 1.6 + up * position.y * aCloud.w * uPuff.x;
        vRWorld = wp;
        float d = distance(cameraPosition, c);
        vFade = smoothstep(uNear.x, uNear.y, d) * (1.0 - smoothstep(uNear.z, uNear.w, d)) * uPuff.y;
        vShade = clamp(position.y + 0.6, 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,fragmentShader:`
      ${pf}
      uniform sampler2D uTex; uniform vec3 uSunColor; uniform vec3 uZenith; uniform float uSkySat;
      uniform sampler2D tDepth; uniform vec2 uRes; uniform vec2 uNF;
      float linD(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNF.x * uNF.y) / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
      varying vec2 vUv; varying float vFade; varying float vShade;
      void main() {
        float a = min(1.0, texture2D(uTex, vUv).a * 1.25) * vFade;
        float gap = linD(texture2D(tDepth, gl_FragCoord.xy / uRes).r) - linD(gl_FragCoord.z);
        a *= smoothstep(0.0, 35.0, gap);
        if (a < 0.01) discard;
        vec3 col = mix(mix(uFogColor, uZenith, 0.25) * 0.85, vec3(1.0) + uSunColor * 0.25, vShade);
        // Clouds dissolve into the haze at range.
        vec3 toP = vRWorld - cameraPosition;
        float f = 1.0 - exp(-length(toP) * uFogDensity * 0.6);
        col = mix(col, uFogColor, f);
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(lum), col, max(uSkySat, 0.6));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}));return u.frustumCulled=!1,u.renderOrder=5,u.name=t,u}function qp(e){let t=new Map,n=new Map,r=e.clone();return Jp(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Jp(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Jp(e.children[r],t.children[r],n)}var Yp=class extends ic{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new nm(e)}),this.register(function(e){return new rm(e)}),this.register(function(e){return new im(e)}),this.register(function(e){return new pm(e)}),this.register(function(e){return new mm(e)}),this.register(function(e){return new hm(e)}),this.register(function(e){return new om(e)}),this.register(function(e){return new sm(e)}),this.register(function(e){return new cm(e)}),this.register(function(e){return new lm(e)}),this.register(function(e){return new tm(e)}),this.register(function(e){return new um(e)}),this.register(function(e){return new am(e)}),this.register(function(e){return new fm(e)}),this.register(function(e){return new dm(e)}),this.register(function(e){return new $p(e)}),this.register(function(e){return new gm(e,Qp.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new gm(e,Qp.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _m(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Mc.extractUrlBase(e);a=Mc.resolveURL(t,this.path)}else a=Mc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new sc(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===vm){try{a[Qp.KHR_BINARY_GLTF]=new xm(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Qp.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new qm(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Qp.KHR_MATERIALS_UNLIT:a[t]=new em;break;case Qp.KHR_DRACO_MESH_COMPRESSION:a[t]=new Sm(i,this.dracoLoader);break;case Qp.KHR_TEXTURE_TRANSFORM:a[t]=new Cm;break;case Qp.KHR_MESH_QUANTIZATION:a[t]=new wm;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Xp(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Zp(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Qp={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},$p=class{constructor(e){this.parser=e,this.name=Qp.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new V(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],$e);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new jc(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Oc(s),o.distance=c;break;case`spot`:o=new Ec(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),zm(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},em=class{constructor(){this.name=Qp.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,n){let r=[];e.color=new V(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],$e),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Qe))}return Promise.all(r)}},tm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},nm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new L(e,e)}return Promise.all(r)}},rm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},im=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},am=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},om=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],$e)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Qe)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},sm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},cm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(i[0],i[1],i[2],$e),Promise.all(r)}},lm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_IOR}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},um=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(i[0],i[1],i[2],$e),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Qe)),Promise.all(r)}},dm=class{constructor(e){this.parser=e,this.name=Qp.EXT_MATERIALS_BUMP}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},fm=class{constructor(e){this.parser=e,this.name=Qp.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zp(this.parser,e,this.name)===null?null:ws}extendMaterialParams(e,t){let n=Zp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},pm=class{constructor(e){this.parser=e,this.name=Qp.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},mm=class{constructor(e){this.parser=e,this.name=Qp.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},hm=class{constructor(e){this.parser=e,this.name=Qp.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gm=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_m=class{constructor(e){this.name=Qp.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Om.TRIANGLES&&e.mode!==Om.TRIANGLE_STRIP&&e.mode!==Om.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new B,n=new R,a=new Gt,s=new R(1,1,1),c=new aa(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Zi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Ur,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Zi(t.array,t.itemSize,t.normalized))}Vn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},vm=`glTF`,ym=12,bm={JSON:0x4e4f534a,BIN:5130562},xm=class{constructor(e){this.name=Qp.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ym),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vm)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-ym,i=new DataView(e,ym),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===bm.JSON){let r=new Uint8Array(e,ym+a,t);this.content=n.decode(r)}else if(r===bm.BIN){let n=ym+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Sm=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Qp.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Nm[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Nm[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=km[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,$e,n)})})}},Cm=class{constructor(){this.name=Qp.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wm=class{constructor(){this.name=Qp.KHR_MESH_QUANTIZATION}},Tm=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Em=new Gt,Dm=class extends Tm{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Em.fromArray(i).normalize().toArray(i),i}},Om={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},km={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:p,9729:g,9984:m,9985:_,9986:h,9987:v},jm={33071:d,33648:f,10497:u},Mm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nm={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Pm={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Fm={CUBICSPLINE:void 0,LINEAR:We,STEP:Ue},Im={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Lm(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Cs({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Rm(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function zm(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Bm(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Vm(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Hm(e){let t,n=e.extensions&&e.extensions[Qp.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Um(n.attributes):e.indices+`:`+Um(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Um(e.targets[n]);return t}function Um(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Wm(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Gm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Km=new B,qm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new uc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Rm(i,a,r),zm(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qp.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Mc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Mm[r.type],t=km[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new kr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Mm[r.type],o=km[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Wr(f,u/s),t.cache.add(n,c)),p=new qr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new kr(f,a,d);if(r.sparse!==void 0){let t=Mm.SCALAR,n=km[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new kr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Am[n.magFilter]||1006,t.minFilter=Am[n.minFilter]||1008,t.wrapS=jm[n.wrapS]||1e3,t.wrapT=jm[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ln(e);t.needsUpdate=!0,n(t)}),t.load(Mc.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),zm(e,a),e.userData.mimeType=a.mimeType||Gm(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Qp.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Qp.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Qp.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ea,$r.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new fa,$r.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Cs}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Qp.KHR_MATERIALS_UNLIT]){let e=r[Qp.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new V(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],$e),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Qe)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Im.OPAQUE;if(l===Im.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Im.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new L(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==xi){let e=i.emissiveFactor;o.emissive=new V().setRGB(e[0],e[1],e[2],$e)}return i.emissiveTexture!==void 0&&a!==xi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Qe)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),zm(n,i),t.associations.set(n,{materials:e}),i.extensions&&Rm(r,n,i),n})}createUniqueName(e){let t=Zc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Qp.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Ym(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Hm(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Qp.KHR_DRACO_MESH_COMPRESSION]?i(o):Ym(new Ur,o,t),o.mode===Om.TRIANGLE_STRIP?e=e.then(e=>dp(e,1)):o.mode===Om.TRIANGLE_FAN&&(e=e.then(e=>dp(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Lm(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Om.TRIANGLES||u.mode===Om.TRIANGLE_STRIP||u.mode===Om.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Gi(l,f):new Ni(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Om.LINES)d=new wa(l,f);else if(u.mode===Om.LINE_STRIP)d=new ba(l,f);else if(u.mode===Om.LINE_LOOP)d=new Ta(l,f);else if(u.mode===Om.POINTS)d=new ja(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Vm(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),zm(d,i),u.extensions&&Rm(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Rm(r,c[0],i),c[0];let l=new Hn;i.extensions&&Rm(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new wc(Wt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new kc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zm(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new B;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Xi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Qs(i,void 0,l);return zm(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Km)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new R().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ki:t.length>1?new Hn:t.length===1?t[0]:new Vn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),zm(o,i),i.extensions&&Rm(n,o,i),i.matrix!==void 0){let e=new B;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Hn;n.name&&(i.name=r.createUniqueName(n.name)),zm(i,n),n.extensions&&Rm(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(qp(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof $r||e instanceof ln)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Pm[i.path]===Pm.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Pm[i.path]){case Pm.weights:l=qs;break;case Pm.rotation:l=Ys;break;case Pm.translation:case Pm.scale:l=Zs;break;default:l=n.itemSize===1?qs:Zs}let u=r.interpolation===void 0?We:Fm[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Pm[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Wm(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ys?Dm:Tm)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Jm(e,t,n){let r=t.attributes,i=new dr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new R(t[0],t[1],t[2]),new R(a[0],a[1],a[2])),e.normalized){let t=Wm(km[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new R,t=new R;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Wm(km[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Fr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Ym(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Nm[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Qt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),zm(e,t),Jm(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Bm(e,t.targets,n)})}var Xm=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})(),Zm=`data:model/gltf-binary;base64,Z2xURgIAAADccAAAEBMAAEpTT057ImFzc2V0Ijp7InZlcnNpb24iOiIyLjAiLCJnZW5lcmF0b3IiOiJnbHRmcGFjayAxLjMifSwiZXh0ZW5zaW9uc1VzZWQiOlsiS0hSX21lc2hfcXVhbnRpemF0aW9uIiwiRVhUX21lc2hvcHRfY29tcHJlc3Npb24iXSwiZXh0ZW5zaW9uc1JlcXVpcmVkIjpbIktIUl9tZXNoX3F1YW50aXphdGlvbiIsIkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIl0sImJ1ZmZlcnMiOlt7ImJ5dGVMZW5ndGgiOjIzOTg0fSx7ImJ5dGVMZW5ndGgiOjc4MjQ4LCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImZhbGxiYWNrIjp0cnVlfX19XSwiYnVmZmVyVmlld3MiOlt7ImJ1ZmZlciI6MSwiYnl0ZU9mZnNldCI6MCwiYnl0ZUxlbmd0aCI6OTM5MiwiYnl0ZVN0cmlkZSI6NCwidGFyZ2V0IjozNDk2MiwiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjAsImJ5dGVMZW5ndGgiOjM4NTYsImJ5dGVTdHJpZGUiOjQsIm1vZGUiOiJBVFRSSUJVVEVTIiwiY291bnQiOjIzNDh9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjkzOTIsImJ5dGVMZW5ndGgiOjE4Nzg0LCJieXRlU3RyaWRlIjo4LCJ0YXJnZXQiOjM0OTYyLCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6Mzg1NiwiYnl0ZUxlbmd0aCI6ODYyNSwiYnl0ZVN0cmlkZSI6OCwibW9kZSI6IkFUVFJJQlVURVMiLCJjb3VudCI6MjM0OH19fSx7ImJ1ZmZlciI6MSwiYnl0ZU9mZnNldCI6MjgxNzYsImJ5dGVMZW5ndGgiOjkzOTIsImJ5dGVTdHJpZGUiOjQsInRhcmdldCI6MzQ5NjIsImV4dGVuc2lvbnMiOnsiRVhUX21lc2hvcHRfY29tcHJlc3Npb24iOnsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoxMjQ4NCwiYnl0ZUxlbmd0aCI6NDA3MCwiYnl0ZVN0cmlkZSI6NCwibW9kZSI6IkFUVFJJQlVURVMiLCJmaWx0ZXIiOiJPQ1RBSEVEUkFMIiwiY291bnQiOjIzNDh9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjM3NTY4LCJieXRlTGVuZ3RoIjo5MzkyLCJieXRlU3RyaWRlIjo0LCJ0YXJnZXQiOjM0OTYyLCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MTY1NTYsImJ5dGVMZW5ndGgiOjExNzAsImJ5dGVTdHJpZGUiOjQsIm1vZGUiOiJBVFRSSUJVVEVTIiwiY291bnQiOjIzNDh9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjQ2OTYwLCJieXRlTGVuZ3RoIjo5MzkyLCJieXRlU3RyaWRlIjo0LCJ0YXJnZXQiOjM0OTYyLCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MTc3MjgsImJ5dGVMZW5ndGgiOjIwMzcsImJ5dGVTdHJpZGUiOjQsIm1vZGUiOiJBVFRSSUJVVEVTIiwiY291bnQiOjIzNDh9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjU2MzUyLCJieXRlTGVuZ3RoIjoyMTAwMCwidGFyZ2V0IjozNDk2MywiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjE5NzY4LCJieXRlTGVuZ3RoIjozNjAzLCJieXRlU3RyaWRlIjoyLCJtb2RlIjoiVFJJQU5HTEVTIiwiY291bnQiOjEwNTAwfX19LHsiYnVmZmVyIjoxLCJieXRlT2Zmc2V0Ijo3NzM1MiwiYnl0ZUxlbmd0aCI6ODk2LCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MjMzNzIsImJ5dGVMZW5ndGgiOjYwOSwiYnl0ZVN0cmlkZSI6NjQsIm1vZGUiOiJBVFRSSUJVVEVTIiwiY291bnQiOjE0fX19XSwiYWNjZXNzb3JzIjpbeyJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjowLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6MjM0OCwidHlwZSI6IlZFQzQiLCJub3JtYWxpemVkIjp0cnVlfSx7ImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoyMzQ4LCJ0eXBlIjoiVkVDMyIsIm1pbiI6WzAsMCwwXSwibWF4IjpbMTYzODMsNTUxNywxMDU4NV19LHsiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6MCwiY29tcG9uZW50VHlwZSI6NTEyMCwiY291bnQiOjIzNDgsInR5cGUiOiJWRUMzIiwibm9ybWFsaXplZCI6dHJ1ZX0seyJidWZmZXJWaWV3IjozLCJieXRlT2Zmc2V0IjowLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6MjM0OCwidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjQsImJ5dGVPZmZzZXQiOjAsImNvbXBvbmVudFR5cGUiOjUxMjEsImNvdW50IjoyMzQ4LCJ0eXBlIjoiVkVDNCIsIm5vcm1hbGl6ZWQiOnRydWV9LHsiYnVmZmVyVmlldyI6NSwiYnl0ZU9mZnNldCI6MCwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjEwNTAwLCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJieXRlT2Zmc2V0IjowLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTQsInR5cGUiOiJNQVQ0In1dLCJtYXRlcmlhbHMiOlt7Im5hbWUiOiJkYW5waGUiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjgwMDAwMDAxMiwwLjgwMDAwMDAxMiwwLjgwMDAwMDAxMiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC41fSwiZG91YmxlU2lkZWQiOnRydWV9XSwibWVzaGVzIjpbeyJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IkNPTE9SXzAiOjAsIlBPU0lUSU9OIjoxLCJOT1JNQUwiOjIsIkpPSU5UU18wIjozLCJXRUlHSFRTXzAiOjR9LCJpbmRpY2VzIjo1LCJtYXRlcmlhbCI6MH1dfV0sInNraW5zIjpbeyJuYW1lIjoicmlnIiwiam9pbnRzIjpbMTQsMiwxLDUsMyw0LDgsNyw2LDksMTIsMTEsMTAsMTNdLCJpbnZlcnNlQmluZE1hdHJpY2VzIjo2fV0sIm5vZGVzIjpbeyJtZXNoIjowLCJza2luIjowLCJ0cmFuc2xhdGlvbiI6Wy0xLjkxMTQzNTg0LC0wLjQ2OTk5OTk5OSwtMS4xOTAwMDAwNl0sInNjYWxlIjpbMC4wMDAyMzMzNDM4MTcsMC4wMDAyMzMzNDM4MTcsMC4wMDAyMzMzNDM4MTddfSx7Im5hbWUiOiJoZWFkIiwidHJhbnNsYXRpb24iOlswLDAuMjc3ODQ4ODk5LC0xLjQ5MDExNjEyZS0wOF0sInJvdGF0aW9uIjpbLTAuMDczNzE3MDI3OSwwLDAsMC45OTcyNzkyMjddLCJzY2FsZSI6WzEsMC45OTk5OTk4ODEsMC45OTk5OTk4ODFdfSx7Im5hbWUiOiJuZWNrIiwidHJhbnNsYXRpb24iOlswLDAuNTYwMDAwMDAyLDAuMDUwMDAwMDAwN10sInJvdGF0aW9uIjpbMC4yNjA5Nzk5MjEsMCwwLDAuOTY1MzQ0MjVdLCJzY2FsZSI6WzEsMC45OTk5OTk5NCwxXSwiY2hpbGRyZW4iOlsxXX0seyJuYW1lIjoidGFpbEwiLCJ0cmFuc2xhdGlvbiI6WzAsNS45NjA0NjQ0OGUtMDgsMF0sInJvdGF0aW9uIjpbMCwwLDAuMDk4NTM3NjE2NCwwLjk5NTEzMzM0XX0seyJuYW1lIjoidGFpbFIiLCJ0cmFuc2xhdGlvbiI6WzAsNS45NjA0NjQ0OGUtMDgsMF0sInJvdGF0aW9uIjpbMCwwLC0wLjA5ODUzNzYxNjQsMC45OTUxMzMzNF19LHsibmFtZSI6InRhaWwiLCJ0cmFuc2xhdGlvbiI6WzAsLTAuMzAwMDAwMDEyLDAuMDY5OTk5OTkyOF0sInJvdGF0aW9uIjpbMCwwLC0xLDBdLCJjaGlsZHJlbiI6WzMsNF19LHsibmFtZSI6ImhhbmRMIiwidHJhbnNsYXRpb24iOlswLDAuMzUxMjgzMjIyLDEuNDkwMTE2MTJlLTA4XSwicm90YXRpb24iOlswLDAsLTAuMTIxNzc3MjgxLDAuOTkyNTU3NDY2XSwic2NhbGUiOlswLjk5OTk5OTk0LDEuMDAwMDAwMTIsMV19LHsibmFtZSI6ImZvcmVMIiwidHJhbnNsYXRpb24iOlstMy43MjUyOTAzZS0wOSwwLjQwMTEyMzUyNCwwXSwicm90YXRpb24iOlswLDAsMC4wMDUzMjI2ODY0LDAuOTk5OTg1ODc0XSwic2NhbGUiOlswLjk5OTk5OTk0LDEsMV0sImNoaWxkcmVuIjpbNl19LHsibmFtZSI6ImFybUwiLCJ0cmFuc2xhdGlvbiI6WzAuMjAwMDAwMDAzLDAuNDM5OTk5OTk4LDAuMTMwMDAwMDFdLCJyb3RhdGlvbiI6WzAsMCwtMC42ODAxNTA3NDcsMC43MzMwNzIyODFdLCJjaGlsZHJlbiI6WzddfSx7Im5hbWUiOiJsZWdMIiwidHJhbnNsYXRpb24iOlswLjEwOTk5OTk5OSwwLjI0MDAwMDAxLC0wLjE1MDAwMDAwNl0sInJvdGF0aW9uIjpbLTAuNzI2NDUzNzIyLDAsMCwwLjY4NzIxNTM4OF19LHsibmFtZSI6ImhhbmRSIiwidHJhbnNsYXRpb24iOlswLDAuMzUxMjgzMjIyLDEuNDkwMTE2MTJlLTA4XSwicm90YXRpb24iOlswLDAsMC4xMjE3NzcyODEsMC45OTI1NTc0NjZdLCJzY2FsZSI6WzAuOTk5OTk5OTQsMS4wMDAwMDAxMiwxXX0seyJuYW1lIjoiZm9yZVIiLCJ0cmFuc2xhdGlvbiI6WzMuNzI1MjkwM2UtMDksMC40MDExMjM1MjQsMF0sInJvdGF0aW9uIjpbMCwwLC0wLjAwNTMyMjY4NjQsMC45OTk5ODU4NzRdLCJzY2FsZSI6WzAuOTk5OTk5OTQsMSwxXSwiY2hpbGRyZW4iOlsxMF19LHsibmFtZSI6ImFybVIiLCJ0cmFuc2xhdGlvbiI6Wy0wLjIwMDAwMDAwMywwLjQzOTk5OTk5OCwwLjEzMDAwMDAxXSwicm90YXRpb24iOlswLDAsMC42ODAxNTA3NDcsMC43MzMwNzIyODFdLCJjaGlsZHJlbiI6WzExXX0seyJuYW1lIjoibGVnUiIsInRyYW5zbGF0aW9uIjpbLTAuMTA5OTk5OTk5LDAuMjQwMDAwMDEsLTAuMTUwMDAwMDA2XSwicm90YXRpb24iOlstMC43MjY0NTM3MjIsMCwwLDAuNjg3MjE1Mzg4XX0seyJuYW1lIjoicm9vdCIsInRyYW5zbGF0aW9uIjpbMCwwLjA1MDAwMDAwMDcsMC4yMDAwMDAwMDNdLCJyb3RhdGlvbiI6Wy0wLjcwNzEwNjc2OSwwLDAsMC43MDcxMDY3NjldLCJjaGlsZHJlbiI6WzIsNSw4LDksMTIsMTNdfSx7Im5hbWUiOiJkYW5waGUiLCJjaGlsZHJlbiI6WzBdfSx7Im5hbWUiOiJyaWciLCJjaGlsZHJlbiI6WzE1LDE0XX1dLCJzY2VuZXMiOlt7Im5hbWUiOiJTY2VuZSIsIm5vZGVzIjpbMTZdfV0sInNjZW5lIjowfSAgILBdAABCSU4AoFVWX1UMzwA8O6mqPCUmDMPA/Dupqjw7qdcA/A//2Ko8O6nnZbGqwP/87zw7qRIdDKo8JzORmU///7MAAAw8KB4VZ/AACQAWIQAAAAkAAPAAIiEADGxnCwMACAQ8KB5SAjORCQQMqjwAAAA7qRKgsaqp1///AAAPeo3hLQMJBwD//AAICgQu4o4MM//AAJATHwUDCQcAP/wACAoEBiAUMAPwADkDCQcAD8AACAoElVZWVQzPADwJFxgKBwgMw8D8CRcYCgkX0wD8D//UGAoJF+NjtxigAJ//L6BwfxccHRgTFQiGPxABAAQT8AAJAAQHAAAACQAA8AAIBwT/EAQIhuB/FBMTa8D//xgKCRccnLcYF9P/30AAD3iJ3ysFAwL7/AAEBizgig4z99AAlBMdBQUDAL78AAQGBh4UMAH0ADcFAwAvgAAEBlUCXVUMzwAYJnBvJQzDwPwmcG8lJnCsAPwP/6tvJSZwpDVtb8D//E8lJnAYEQVvJSJeb1+wAQYnAABLJwk7/A8GNAUnCyJeBhgFbyUAAAAmcBhWbW9wrP//wAAHQkt5GRdNMwUD//wABjROGBp6TAgz//AAxwkRAxdNMwUA//wABjROGAQSCjAD/AAfF00zBQA/wAAGNE4YVVVVVQAAADwzNAAAAAyQAMAA/I+keuIADwDgIyQ3PP/vA6kFGCgbiwsEDxDwAA8AHi0EAwAAAA8EAwAA8AAuLT/vz+AQkosLBHQFGChuMAAPwzYjveKQ///AABSRqO82NatxDwP//AAQcqw2NfCnDzv/8ABHFiYINa1zCwD//QAMdK42ByUVMAP8AEY3rXELAD/AAAxyrjhVVVVVAAD8AAMJBwAD8AAICgQwAD8ACgUPCQAA/AAKEAYwAD8ABAURCwAA/AAMEgYwAD9ABAURDQAC/AAOEgYwAD/AihtNOQ0AA/wADjpOHDAAP8CGL4FlHwAD/AAgZoIwMAA/wAoxg2cjAAP8ACRohDIwAD/ADS1/ZR8AA/wAIGaALlVVVVUAAH0ABQMAC+AABAYAAB9ABQMAAvgABAYAAB9ABQMAAvgABAYgAB9ABwMAAvgABAgwAD/AQgsjGQcAA/wACBokDDAAP8BAFTsvDwAD/AAQMDwWMAA/wA8TMykPAAP8ABAqNBQwAD/ARQcZEwUAA/wABhQaCFVVVVogAP8AGU01AwAP8AAENk4aMAA/wAoZUzcFAAP8AAY4VBowAD/ABhtTOQcAA/wACDpUHBAAP8AbTzkJAAP8AAo6UBwwAD/AQw8vIwcAA/wACCQwEDAAP8BBBRENAwAD/AAEDhIGCwAAAAPXMAAAAAAEjkAAADAAHwATAwMAAPgABARVVVVVAAD/ADetcwkAD/AACnSuOAAAP8A5qXMLAAP8AAx0qjoAAD/AN6dzDwAD/AAQdKg4AAA/wDefdRUAA/wAFnagOAAAP8A3mXMdAAP8AB50mjgAAD/AN5NzIwAD/AAkdJQ4AAA/wDePcycAA/wAKHSQOAAAP8A1k3UjAAP8ACR2lDZVFVVVMAD/wAMLK3dnFwAD/wAYaHgsDDAA/8B7G2EZDwsAA/8ADBAaYhwwADAArwMAAAwABDAAAAADIAEAAAAAAIAAAQAAAAAAgAABAAAAAACAABAAAAAAAAhVVVWlMAA/wBsDDQkDAAP8AAQKDgQwAP/ANgsvCwcFAAP/AAYIDDAMMAD8AEoZaRsAAD8AHGoaMB/8ABYDBx9pGQAAP/gaaiAIBDA//AAwAxUZI0kTAAA//BRKJBoWBDA//AAMCRkdGy0LAAA//AwuHB4aCgD//AAHDxcXGSMJAAA//wokGhgYEAgPFb3f/5AAABMPFxkAAAAACv/+7BoYEFVVVaUwABAABwAACAAwAH0AEgsDAAC+AAQMMAD8ABwHHwcAAD8ACCAIMB/8ABQFBwsfBwAAP/gIIAwIBjA//AAuAxMbExUFAAA//AYWFBwUBDA//AAMCxcbEQ0DAAA//AQOEhwYDAH//AAFDxcVDQkDAAA//wQKDhYYEAYvFZ/ZdzAAABMPAAAAAASIrvoQVVVVVQAA/8ANM4t5GwAD/wAceow0DgAA/8AzxS8hFwAD/wAYIjDGNAAA/AA77TkAAD8AOu48AAD8ADntOwAAPwA87joAAPwAPes5AAA/ADrsPgAA/ABJ3zkAAD8AOuBKAAD8AGPJNQAAPwA2ymQAA/wAHXuVMwAAP8A0lnweEQQRRBAAAAAMAAAATAwAAABBAAwAAA0AAMAADgAAAMANAAAADAQaBBFEb/z29dkAAAArExUXAAAAAK5vX78YFhT8AAAAETElDAAAADIADAAAeQAAwAB6AAAAwHkAAAAMpBoEEURv2JBRMwAAACsAAAAARCYKfvwAAAALDxYMAAAAlQAMAABcAADAAFsAAADAXAAAAAw0FQQRRA//9AAnKFkefyNLNQAC//82TCSAHVonKPwAAAAZ7M8MAAAAZgAMAABlAADAAGYAAADAZQAAAAQAAAAAAAAAAAAAAAAAAAAAAFVVVQwEBAcIBgEBAcAGQEBwEAYQHAQEBgcBAQEGwEBAcAYGEBAcBAYEBwEBBgEACAAQAgAEAIABACAAQAgAqqoBAPBQMFBQUF97IgUDBQUFBfBQIjBQUFBfBQMFIgUFBfBQMFBQIlBfBQMFBQUFIvBQMFBQUF8FIiIDBQUFBfBQMCJQUFBfBQMFBSIzAAAABQUAVVVVDMzMz9gnKScpJyf0MzMzzCcpJyknJ/QnzMzzMyknKScn9CcpJzM8zMwpJyf0JyknKc8zMzMnJ/QnKScpJyfMzMzz9CcpJyknJ/QnMzM8zCknKScn9CcpzM8zMycpJyf0JyknKTMMTEwnJwMDA3MTExwSAwMDEsTExzEDAwMSAzExzEwDAxIDAwBVVVUMzMzPMSEhISEhIcwzMzPMISEhISEhzCHMzPMzISEhISHMISEhMzzMzCEhIcwhISEhzzMzMyEhzCEhISEhIczMzPPMISEhISEhzCEzMzzMISEhISHMISHMzzMzISEhIcwhISEhM8zMzCEhMjEzMTMx8zMzPDPNMTMxMzEzzczMzzMxMzEzMTPNMTMzM8zMMTMxM80xMzGVqmpVABACAAQAgAEAIADMEgMQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMD4DAQMDcEADQ0NDQ2OFg2OBYVMAAADAAPAQQECQEBwEAGQHAQEAYcBAQHBgYBAQHABpCqfqoAAADMCgZgYG8GBgYG8BcXYGBgbwYGBgYX8GBgYG8GBgYXFwbwYGBgbwYGFxcGBvBgYGBvBhcXBgYG8GBgYG8XPAARAAASERIREhESERIVEBsQGxIVECEGFQQeCgYAAAAADAA+Mw8FCwYJBQUFBfBgkFAcUFBfBgkFBQUcBfBgkFBQUF8cHAYJBQUFBfBgHFVVfVVMcxMTAxIDAwMcxMTHEgMDAxIxMTHMAwMDnhrM8zM8GhoaZxoaGhpnzM8zMxoaGhpnGhoaGszM8zNnGhoaGmcaGho8zM8zGmcaGhoaZxoaM8zM8xoaZxoaGhpnGjM8zM8aGhpnGhoaGsEAEgAAERIREhESERIRGBEeER4RGBEkBRgDHwsFAAAAAAwAPzMSBgxSKFEzM8zMJyknJ8woUSfM8zMzKScnzChRJyknPMzMzyfMKFEnKScnzDMzM8woUScpJyfMKBUAQFXM8zMzMzEzzTEzMTMxPMzMzzPNMTMxMzEzzTMzM0AxMzEzMTMAAAMzUyJDMzPMzCEhISGqIkMhzPMzMyEhIaoiQyEhITzMzM8hqiJDISEhIaozMzPMIkMhISEhqiJVVaWqQEBwEAYQHAQEBgcBAQEGwEBAQAYCAAQAgAEAIABACAAQAgAEAIABACAAQAgAAA4EBQMDoEBQMDoEBQMDoEBQMDoEBQMDoEBQMDoEBQMDoEBQMDoEBQMDoEBQMDqqAJCqkFBQUF8GCQUcBQUF8GCQUFAcUF8GCQUFBQUc8GCQUFBQUAAcADMzPBAFDAYGEVDAYG8FDAYGEfBQwGBvBQwGEREG8FDAYG8FDBERBgbwUMBgbwUREQwGBvBQwGBvERFVqlpVzMzzM1EnKScnzChRJzM8zMwpJyfMKFEnKc8zMzMnJ8woUScpJyfMzMzzzChRJyknJwMEBQMBAwHgQFAwEDAeBAUDAQMB4EBQMBAwHgQFAwEDAeBAUDAQMB4EBQMBAwHgQFAwTHMzPAO4GTQaGk3MzzMzGTQaGk0ZNBoazMzzM00ZNBoaTRk0GjzMzzMaTRk0GhpNGTQzzMzzGhpNGTQaGk0ZMzzMzzQaGk0ZNBoaTVVVFQDMzPMzQyEhISGqIkMhMzzMzCEhIaoiQyEhzzMzMyEhqiJDISEhIczMzMOqIkMhISEhMjMzPMxlMTMxM/8yZczPMzMxMzEz/zJlMTMzzMzMMTP/MmUxMzHzMzM8M/8yZTEzMTP/zMzPMzJlMTMxM/8yZTMzzMwxMzEz/zJlMczQAAAzMTNqVVUBBAUDAzAwqaQDQ0NDQ0NAQUFHERIxAAAwCsAAzPsNZ/AAMzxFvA1nRbwADM8ADWdFvAMzwAANZ0W8zPAAMw1nRbwNZzMAAzNFvA1nRcAAzPC8DWdFvAAzPAANZ0W8DM8AAw1nRbwNMwAAAGdFbVVVATMzzP8FDAYGKhIhIiEPABAPEA8QDxAPEA8KDwYRBvz/TGXEAADwEQ8iEg/AAEwFCx0V8AATPA8oFQ8oAATPABUPKAEzwAAVDyhM8AATFQ8oFTMAATMPKBUPwABM8CgVDygAEzwAFQ8oBM8AARUPKDPAAAAVDzxtVVUBMzPM/xk0GhqvESQjJBIAERIREhESERIREgsSBRIF/f9bVrUAAPAUEiMRD8AARAYMU3AAERwGBgAERwAGARHAAAZEcAARBhMAAREGwABEcAYGABEcAAYERwABBhHAAAA4QFVVAQDAAMxOBSnwADM8G0wFKRtMAAzPAAUpG0wDM8AABSkbTMzwADMFKRtMBSkzAAMzG0wFKRvAAMzwTAUpG0wAMzwABSkbTAzPAAMFKRtMBTMAAAApGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhhoE/6D/////AF44kIrT21siOjx6UWNhUQ5hG5CU2dMGWphDk41VJN3T0d315cmfYRCYzv/ZwKbS65MLyPOxfVZonOitI9jdlV8daJzorTfI87F9j6bS65NDmM7/2enlyZ9hQ1JwiqDeUUU3ITsAAAAA1FJGOCInUW+Jn/bmyqBiD5fN/9q/pdHslAzH9LJ+VWeb564k196WYB5nm+euOMf0sn6QpdGhO+ng8bNtJSZutPLXrZODgZOt1/K0biYlbbPx2K6UgoSUrrem5NGBKyyC0uOldVNDQVN1pePSgiwrgdHkpnZUQkRUW06CxumNLzCO6sWBTSUVEyVNgcXqjjAvjenGgk4mFFVVVVUgBAgQAAAAQigQCIRAoBQKkUCgRAiRAAkAQAAABCAESIBQKAVigFCARAAiiogAEVFEQCKiqIARVEVAAqiqgAFV/////wADiBumKqmRYRcYTnOjpHRtUpwcxA8p05dTCzKKzOM+FhU9ZbWPbVErVFxwjKVXST0xLSgiHhrLJhAACScLIUNp3bJ4RiIbQ2mp+dO/3opOCXOr9n6hR83EcAiT2bAcSwOb5IIan+mWBRoDm+SCKJPZsBx8R83EcDBzq/Z+wL/eik4wQ2mp+dyyeEYiKAshQ2nYJhAACR4oIh4avldJvO2Fht//6tzS1N7236trIyRsrOD13dPR2+n/4LaIVB4dU4eI4erEqpSIiJSw5NmJLS6K2uOvk4eHk6nD6eKoaCQjZ3DB+sKUdF5MTFZ4sP+hNTai/693VUtLXXOTwfnCeChVVVVVAIQAAACBACAAEACQAAAABAAABCABSgAUiARIgBSgAWIABgCEIAAAAgRERAAiIiIAZFFREIioogABFUVEIqKogN//HxEAAMAAMgAxv4QQD4OUMjGThIPAADIAADG/lA+DwDIxAAD//88yMb+EEJPAMjEyMb+EEJPAMjEAMjG/hBCTwDIxADIxv4QQk8AyMQAyMb+EEJPAMjEAMjG/hBCTwDIxADIxv4QQk8AyMQAyMb+EEJPAMjEAMjG/hBCTwDIxADIxv4QQk8AyMQAyMb+EEJPAMjEAMjG/hBCTwDIxADIxMjEwAAAAmzAAAADwMAAAAKZVVRURBEoAAARCgFQAqAVKgFSoBUqAVKgFSoBUqAVKgFSoBUqAVKgFSoBUpRAAAAAwAAAAAzAAAAADAAAAAAAAAAD/////FhsONm6085cxMpj0s201DQYIDTVts/SYMjGX87RuNg4HAA4HL2ex+Jg0M5f3smgwCA0LCDBosveXMzSY+LFnLwcMABU7c7nylDIxk/G6dDwWAAIWPHS68ZMxMpTyuXM7FQEfNVeLz+KMMC+L4dCMWDYgIjZYjNDhiy8wjOLPi1c1IU9hgbHtzH4qKX3L7rKCYlBSYoKy7st9KSp+zO2xgWFRhZex2/CybiYlbbHv3LKYhoiYstzvsW0lJm6y8Nuxl4e7x+H8zppeIB9dmc374si8vsji+82ZXR8gXprO/OHHveXx+tq0hFIcG1GDs9n58ubo8vnZs4NRGxxShLTa+lVVVVURUQiosqIEVATOKIEUAwR1FEIoA6qogRVRVEIqiqIARVFRAIqKoIEFUVBCCoqIABFRRAAiiiCBBFEQQgiKCAAQUQQAIP////8nSIHR5KZ2UjooIjBSkOSvPT6w449RLyEnOVF1pePSgiwuLYXX2pxqRCoYFCBEgty1P0C224FDHxMXKUNpm9nYhlotg9XgnnBKMCAeKE6O4rE7PLLhjU0nHR8vSW+d39aEXCl9y/CyhGJKPDxKbKr6ozc4pPmpa0k7O0lhg7HvzH5eJXG599CohnRqanqe1OWNMTKO5tOdeWlpc4Wnz/i6cnYhZaPb9MyyopqgrtL/wXcpKnjC/9Gtn5mhscvz3KRmpB1ZkcPt8NjKxszc/NujZSEiZqTc+9vLxcnX7+7EklrYGVGBsdX19ujm7P7lv49XHyBYkMDm/evl5/X21rKCVVVVVQBFVUQCKqoggRFVURiKqoiBEVVRAIqqiIEFUVQYKoqggEUVFAAoqKIAQUUUACiiggAREUQAIoiIIQRERAAiIiARERERMAAAAIwwAAAAljAAAAC8MAAAANowAAAA+jAAAADHMAAAAGswAAAANREREREQAAAAMAAAAAMwAAAAAxAAAAAwAAAAAxAAAAAQAAAAEAAAAAAAAAAAAAAA//////Hn//bixqJ6ShgXSXmhxeH1//314cWheUkXGEp6osbi9v726tq+mnRIGBdHc5m92en18+nZvZlzRxcYSHSavtrq9Pbq2L6cdEYYF0Vzm73X6fXz6de9m3NFFxhGdJy+2Or08urWvJpyRhgXRXGZu9Xp8e/p1buZcUUXGEZymrzW6vDk2MiwkGxCFhVBa4+vx9fj4dfHr49rQRUWQmyQsMjY4si+sJp+XjoUEzldfZmvvcfFva+ZfV05ExQ6Xn6asL7GpJqQfmhMMBAPL0tnfY+Zo6GZj31nSy8PEDBMaH6QmqJ6cm5aUjIqBgUpMVFZbXF5d3FtWVExKQUGKjJSWm5VVVVViIgAERBEACIIiAAREEQAIgiIABEQRAAiCIgAERBEACIIggBBEEEAggiAAAEQQAACCCAABBAQAAgICAAQEAQAIP////9S8xlJe6PH5ff8+v/t1a+DUxscVISw1u7/+fv45sikfErfF0l1n8Hb8fn99efNqX9PGRpQgKrO6Pb++vLcwqB2Sv0XR3Wdv9vv9/v148upfU0bHE5+qszk9vz48NzAnnZIohdFc5m91en19e3fxaN7SxkaTHykxuDu9vbq1r6adEYOF0Fpj6/J2eHj3c21lW9DFxhEcJa2zt7k4trKsJBqQm0TOV1/mbG/x8e/s5uBXzkVFjpggpy0wMjIwLKagF46vQ0xTWl/k5+lpZ+Tf2lNMQ8QMk5qgJSgpqaglIBqTjLpBSk1VV1zdX99d3NdUzUrBQYsNlRedHh+gHZ0XlY2VVVVVYAQREQAIiIIIQEREAAIiICAEEREACIiCAAERBBCCCIgAAQREAAIiCAABEEEACCCIABAQQEAgIICEAEBAAAAgIARERERMAAAAC0wAAAAOTAAAABJMAAAAEkwAAAALzAAAAAQMAAAAHgwAAAA+hEREQEwAAAAAxAAAAAQAAAAEAAAABAAAAAQAAAAEAAAAAAAAAAAAAAA/////3IkO18ZXQ5NMC9ODV4aYDxUVjxgGl4NTi8wTQ5dGV87VQAAezm2fjrbVE46twB7OdxTV2/2+G9w9/VBUlHHxVFSxgB+NDN9ezM0ZAkKGBoKCRk/AFpAmVc/CgBnAJ5Yl5haNgBoAF2ZsmwAa7GvawBsGJiaXgBdmZddAGg2WFo2ADVZVzWOxgBIuyxIYz0uLEgAdCscQC9zcy0udHQwL3NHGxxISBwbR0MAsLZANZCYP1ePZ0ZrJp5amYNsslg2AGgmJV2XmV0AaDZaWDaNjwlAWgAAmF4mJWc1QBiKAHQrHGMARysALBs/AEAcKwAsSAAASBwQcwBILC5ZR3QuajNUVVVFIAAAAEIQYAiQQCAQAgQACByEAAAEIAGAQAIBAAgECAAYAAAYAAAAwQgHBACQgAAQCAQgAABAAAAkKP9XVf0qy1EOZRlnPVlXQWMdYQxPMjFQC2IeZEJYWj5oGmYNUjNshYc/djU/+hXOGJ8qXhjPFT3uYF/t62FiMbi4TEu3t0s5NHp6NDN5eVcYGgoJGf8z8zMXCS84np2enZ6dnjDDAACdntYwAAMA1p4APz/zOOpmZWYoJ2VmMzMAA2VmZX9lAAPzwydd1tWdnv/PPPCdNzie1tWdntbVnfwAwD+e1taeODedngCd1dUA1taeAJ3VFoAAZgAAKCdlf2UAZoBmAGV/ZScoZmUAZoBmAGV/ZQBmgMQyVUQEVQBAAQAACAAgGQAEAIABAIEIAAAAIAAAAAABAAAIAAAAAQIBIAAQIBAAIBAoev3/3w/e3t7e3t7ebd7e3t7e3t7eDS1lAIYAhYaFhoWGhYaFhvwADACFhoiGDAAMAIiGAADz1DqxY+mxt7r9vVI4eGTslblDvf20cdSO1HN0043TQWRj/r78Y2T7vUOWODeVuZU5OpZcvEokMzRWAACKMyJMOTNVAIk5OoqKOjmJiRAkVlYiIVVVVnhPdECyls93svJe/bzTpVI4eOnTIuyVuUMXGPxjZPu9/ZU5OpZcXrmvONxQs/4YF0OWsELWADo0/88Dz1Z5elUzNFZWNDNVeExtVYo6SyE0iVUjD4onFVVVVUUGZmZmZmZmZkhJmZmQAAQABAAAAA2SYCAKBAgRCIBEIIEGBgAAAAGAAAAAQISAYgYEAQgGAgAQIMgDAAAACAAAAAAAAAAA///3/6kyeKl4q6s0NDPfNDQzqzQzMQjd3uAX7u7tbKupqh0jJCIBM38yTn9Mf38yNDOzNDQzfzIxMxTf4N4D7uzreqmrrBcjJCLhM1MyIlMiVVU0MjGJNDQzVTQzMx7d3uAO7uzriqupqg8hIiQ+MykyBykJKSs0NDNdNDIxKzQzMSjf4N4i7uzrmqmrrAcjJCKjMzzD//M0MzEyNDMxMjQzNDMxMt3e4DTs7u2sq6mqACEiJHwzKjRdKl0sKjQ0MwcyNDMsMjEzPt3e4Ebs7u28q6mqCCEiJGUxVDSHVIdWVjI0MyI0NDNWNDMzSt/g3lrs7u3MqausECMkIrozgDSzgFVVVVFJkAAEACEAAAwABAAEAAGAYGGIAAAGBkAhCQAIAAAAAAGAYAAJJACQkkAhCQAgAAAAAAAhAACYGYBgYAQA/////zgzaTgDNgcxMjR7NDMzhzI0M4ng3t2U7e7ub6mqrEkhISL8Mlgxi1gjWBYxMjRbNDMzZzQyMYHe4N+k7e7uYausrEMhISJQMngxq3hDeDgzNDI7NDMxSTQ0M3ng3t2y7e7uVausrD0hISJZMpgxy5hjmFgzNDIbNDMxKTQ0M3Hg3t2+7e7uSausrDchISL/Mrgx67iDuHgzNDQEMjEzBzI0M2ne4N/M7e7uP6usqjEhISJeMpgxy5hjmFgzNDIbNDMxKTQ0M3Hg3t2+7e7uSausrDchISL/Mngxq3hDeDgzNDI7NDMxSTQ0M3ng3t2y7e7uVausrD0hISJZMlgxi1hVVVVVhmgICAYCQCAMhmgICQgAmBmADIZoCSAIAJgYAAyGCW2IGgYEAkAgDAvWbAgIBAQAAkmADIZtiAsEGgYCQCAMhmgLIAgAmBgADIYJ/////8wUtczfyscUExVHFRYUDBMTFOhXWVr6bW5uaERDQ6IMDg2lE7wUpbrPvNkWFRNZExQUARMVFuRXWVr0bW5uZEZFQ6AODg1XE6oUlay/qucUExVnFRYUExMTFOJZV1jwbW5sYERDQ5wODg0FE5wUhZqvnPkWFRN5ExQUIRUTFN5ZV1jobW5uVkZFQ5oODg1SE4oWd4yfjPYUExWHFRYUMxMTFNhZV1jebW5uTkZFQ5YODg39E5wUhZqvnPkWFRN5ExQUIRUTFN5ZV1jobW5uVkZFQ5oODg2oE6oUlay/qucUExVnFRYUExMTFOJZV1jwbW5sYERDQ5wODg1QE7wUpbpVVVVVAAgJiAAAIAAMAAgABwgIYAJIDYAABwgICQgAAAyGB2AICAAJgAAMB4ZgCAgAACAADIZgCAcIAAmAAA2AAAUICAkIAAAMAAUAAAAAAAAAAP////+zgoA0MjFMNDQzgDQzMVLd3uBs7O7t3KupqhghIiQnMao03ardrKo0NDN4NDQzrDIxM17f4N5+7u7t6qmrrB4hIiSswtZvvPr5+uTBQEIhs8Tgb8T67/ruwUpCF+3E6G3M/Of6+MFSRA/awvRv1vzf/P/BXEQFosL8bd781fz3wWREBGzC+2vk/s/+779sRgo4wPNp7P/H/+u7ckYUBMDrZ/L9wf3ju3hKGiu84Wf6+7373bd+SiRdvNtl//m399e3hkwoahw4ms0olSiXLO/Y2TIZqvKninWMd5DF133DV+Gri/pd+l/+pXknOplxP3eNUYtTiY0XLMHfBTBvDVENVaqqqggAAAAhCQAsA4ZgAAgBgGAAAAQDQ0NDQyIiVlZWVjIEA0NDQ0MiIDZWVlQSAiNFY0NDIEA0NDQ0MiIDZWVlYyAiNDQ0NDIEA0NlZWMgIDZWVjQyMkNBQ2NjSSI2NjY2ErIhY2FBY08kFg82FjYU8EFhYRH/VVVVI1gWMTI0WzQzM2c0MjGB3uDfpO3u7mGrrKxDISEiUDI4M2k4AzYHMTI0ezQzM4cyNDOJ4N7dlO3u7m+pqqxJIfzMzM8hIrk6IgUzWXOKMzMzzDoiBzFZc4g8zMzzMyIHMVlziDwgBTM8zMwxWXOIPCAFMc8zMzNZdYo8IAUxWXXMzMzzijwgBTNXdYo6MzM8zCIFM1lzijoizM8zMwcxWXOIPCIHMTPMwMxZc6FSMDdp8zAzPImIUjA5Z4mIzEzPM1IwN2eLilAyEzPMxDdpiYpQMlUBVFFoCAgAmBmADAmGaAgIBgJAIAwAAAATAAAAYAAAGAAABgAAAYAAAAAABgAAAYAA//3//8+82RYVE1kTFBQBExUW5FdZWvRtbm5kRkVDoA4ODQEVzBS1zN/KxxQTFUcVFhQMExMU6FdZWvptbm5oRENDogz8zMzPDg1hdHZ0dHR22wtsEloUWhRcEl4OZq8TYCRCKD4oQiZEHlqDH1Y2KDwkPCY6LixKUytMSA5QClAMTBY8PCU3QlgJZBFkDV4ASi4IQThqI3greClyGVoeOkssfD2KRYxDhDFoEmpXIo5ZoGGeW5ZJeAKaYRiecbJ7sneqYYYNseCeMfcK6gzqCOVRHniifDKQfGp8bHimCh/qbkaIENwb3BfYKFppJUQBzHXVpdOj2Vmax6siX/3+mcybVVVVlQgACAhgAkgMBwAICYgAACAADIiMiw4EDSIjIsgEDYiMtyIEDQQirMiIDwSPKiIiBA/KKIiyDQ0ooiyKDSKLIigNisqiKg23ioqtEQQRsiMraAQED0FAICLRBBQCAAAAAAAAAAD///f/UQmBUHpe2lqkc3Zddl14gby6R5Cu5YX6d/p3/I3X7qNI9HOng52Dn4Gra+19YsJTHFM/YmeOZNBXLlctYFlYZNxXPFcfXksiZOxZSlkPXD0RZPhZVlkDXDFDZv1ZYlkIXCVxZPFZblkSXhudYuVXdlccXg/LZN1VflUkYAXzYtNThlMsYgLmYMtPjE8wZgjwzzMzMz9Afz8/Pz8/PwA/AD8AAEA/QEBAQEBAQEBAQD9Afz8/Pz8/P39v1sLd+vn65MFAQh9/b+DE8fr8+trBNkIpT23oxPr88vrQwSxEMx9v9MLo/Oj8xsEiRD0ObfzC1vze/L7BGkRHOmv7wqqqqqphYU8kFhYWFhUW8kBAYWFgTxkZBAYEBgQE8iM5QyEEIDQ0MiIjQyEiIDQ0MiIjQyEgQDQ0MiIlZWMgQDQ0MiIlZWMgIjQ0MiIDZUEvH0A4BAQEAgQEBAQANDMzEzMzQ4REJE8wQCc0NDQyBSIlZWVDIDBANDQ0MgMCJWVlQQAyIlQ0NDIDBFVVfVXM8zAzN2mJilAwN2k8zAzPiYpQMDdpiYgzAzPMUjA3aYnGcMzzMzwSZ8O8bhJnw5rMzzMzcBJnw7xuEmfDzMzzM5pwEmfDvG4SZzzMzzPDmnASZ8O8bhIzzMzzZ8OacBJnw7xuMzzMzxJnw5pwEmfDaAs9DBU6RTpDOEM2QTY/Mj0yOy45LrEG1QDcBggGBgYG/AADMwgG8Cs5XDMzzMwFM1lzxDlcB8zzMzMxWXPEO14HMVk8zMzPc8Q7XAUxWXPEMzMzzDtcBTFZdcY7VVVRAABgAAAYAABAIAAQwAQAYAAYAAYAAYAAYAAYAAYAAYAAYAAYAAYAASAABAAAAP/////OnePKzKcKz9tscTpxOnWM6lIhAKrJJV1dW1thB/w56AASxb9b9VnzX5/+zzlAMHWKc4BhRtUwIFlmWV5LMp0iED0+PTwzGlkSACMaIRgdBg8EEQULBwsFD0AJIRQxFC8QJZQXMy5XMFMmO+opQ0p9Snc8Ucc3VWalZp1WaX1FaYDLgsFqfz1TeZrxmuWCl6PTR+ZQWu9qu3p/jEWeF66UwK7Q/eI6QN5Si9B1MxZkptz2wvcMuXMnJGTfkwBzAOoAdAB0AHQAdmkRawzgE4ITghF+DXQ/I18U2ieOJ5AliB14FzVVINA7nDucOZQrdhRHSyzGT6pPqEueO3g8V0E4qVVVpSK23YgNBAQgkQQUEhQUFRBDQSFDQTBBQUFJAgICAnCIiyIiB8iIsiIHBwyIIyIFBQjIiLIFByIsiIsHCSEGZmJ3Z3QABgQEA4hBgxMGBCMixMgECwTIsTIjBAsEBAKwMkAgIEFLAwYCAgIEsRAAAAAAAAAAAP/////E/tT+sr8ORk9mafPAsv/I/6i7BEZZkGfrwKD9vv2euwVKY7pn4byQ+7b7krcPSm3kZdu8gPmq94i3GUxzqJo4HEcoRihELBPYAkzyqhmcip+Mo5Dx16mqq+FXh/pq+mj+Inmi7T9xmVKNk4uVic8XE4cwBd/LDW4Nagk8UMk1pFraJnaNdo94sbyKD+WukMv6hPqC/GrXFSNz9Ehkg1mDWYFla6VRU8Jil1MyYgaWV9BksVcmYAXAV9xky1caXhHoWexk5VkOXB3vWfhk/VkCXCnJWf1m6lkJXDWlWfFk1FkVXkGFV+VivlchXk1jVd1kqFUtYFlFU9NilFM5YmMpqmqqqgNDQ0MgMCJWVlQyAyIDQ0NDIDBANFZUMiMCJWVDQyI0IxIyMjCjIhMjIwEKEiMwEBAwwUJTAQMBdzVVXRAEBRJCcRERET8EKRQDERMD8ECQMBZQMD8yIDQSEzoCI0MhMiA0EAMCI0MhMiA0EAMEA0MgUiJUMgMEA0MgUiJUMgMiA0MgVVVVVczM8zNcBTFZdcY7XAUzPMzMM1d1xDlcBTPPMzMzWXPEOVwHMVlzzMzM88Q7XgcxWXNPUTAzPMyCN2mJ2lGCDM8zEzlnidpRgjczzMTMZ4vaT4I3afMxMzyJ2k+CN2mJ2swMzzNPgDdpidpPgAMzzMA3aYnaUYLM8zM8N2mJyW+CZ8PVzM8zM22AZ8P1b4Jnw8zM8zPVbYBnw/Vvgmc8zM8zw9VtgGfD9W+CM8zM82fD1W2AZ8P1bzM8zM+CZ8PVbYBnw/VUUFVVABgAAAYAAAGAAABgAYAAAGAAABgAAAYAABCEgAQwABgEAAYAAYAAYAAYAAYAAYAAYAAYAAb/////vGO2Y7RdqEl4aGk3QrR3xHfAcbJZeJZ7K0yoidCLzIO6Z3rCjSFYnp/cndiVxHd67p0XYpSx6LHkqc6FeJoynd9eCf8L/gfQUjM3MXuhXHude5931wkVJodFbSjbY9tj16VZD+jLAkM91k/UUdqZmS0Y/mAh15ppnGuet8lpSdzQCVhyqXKtdv/pw0HKqQCjXuhc5mKS+8I0xhEAMFxUWlJgAf0uP3YvPxB0VWIb31ofLwJaR0wZqT4PIQs+NTQZayQAERkiJx4XIwYSAycIGQYVKBMiCjUTCw8Vdi00GEUvAiUVxklEKldJDjsV72VWOGdlHlUTrX9qRnmBKmkVcaWqalXIiLU3BgkGBCIsTdwLBgQEICsBBhQUFAKwEEBBQUFJEQgUFBYU0TJhYUFhTTEmFBY2FNESY2NhQUswJDYUFBSTEmNBQUEnMCQ0FDYyMwIjQUNDISMEICJwTIsTIgQFBMTIsTIFBAUELEyDEwUEAwQmxMmxAwQDMixMiwQFBAUAAAAAAAAAAPf///9Py2CAT0Vmbe9AAD8AgD8/8zMzM0BAQEBAQEBAQABAAAA/QD8/Pz8/Pz8/QEBAQEBANEqyUhEpKikODnfmcdd09Q6AdcJ1pDsUrguplpEn67WjtcN1oIBm0a4hT1nhEeExn9Fe3ry+VGUy+3z7XLlFSqUCwtZtuvr5+uTBQEIhAPe+q2XP+4P7pbm2SlwUrjtPc+Ep4Uuf617El5YkJzW1ELUPdamA5fF0dA4XdSp1DjuFrqH3SrJSFSkqKQ4Oe+Zzodgn0KcnSmhnaFrSgoHRDr54d73thxxVT6YbcBiHAFUzigBWMocbVRduHDo+dwBDM3gARArYJ9CnJ0poqqqqVTAiVBDzBAdEIDMDAwMBAwMDAwBDREQkRDMxM/IRJUUhASAKIDIyMjIQhBNFQyMhBkAyNFQ0MGIDQ0VDQyIiVlZWVBAAIjQ2VjQyNANjZWNDR0I2VjY0EnIjY2NjQSkiFlhWdsAEAAQHkCSUmJACGGYQAMAEBa9VVfUAbwCCAGcAwyoLPgzx2N32AP3+/Pv29fDv6uni4dzb1v//z8/KzKz71dDPqyIjLtvb8PDw8PCwWS8tIxPzMzM8CegvLSMTCwnozMzPMy8tIxMLCegvLTMzzMwjEwsJ6C8tI8zzMzMTCwnoLy0jEwszMzMzCXAvLSMTCwnMzMzzcC8tIxMLCXAvMzM8zC0jEwsJcC8tzM8zMyMTCwlwLy0jEzPM//wLCbGmpaalpqWmsQMADP+qVVZVVlVWAFUAVlVWVVYAVQBWVVZVVgBVAFZVVlVHAKYApaalplVQAUEAAYABJmZmZmYAAAAAwAAAAwAAhAAAIBAAAhAAAADEmZwHBwAAxJkK/3///5l6VIuZNoEV2eVI1G3iKMD4k1dNawh7Zo3CneuvH78cz5DhOS60HD2+hUUGUpYrQQxYlqsMdZF5Zc07zU2pqRUAY71LB4VLYUtzK71KLF/2EXa3QJtAp1jfskoppiD09dLj0uvg7uFeSFJEhbqXxJn/8zMzwI+scWT/WlpaWloAWgAMURCGY5htmmmQVXINraVF89DRwNHG3+zig+z1pXUBPxs/D1cqsfzKvu4I2Uz5TOssn0l24HZ+elLOKM46qpYWFShq0OO9I3cKAaKYRbS0RV0+o6E+ZIdIVhVqIHMVhydWWgOO41qHSFYVaiBzFXfHRPy3z4ymatDjvSN3CpaqVmkBBAICcBBDQjmZCYIDiUVABAAg8kFBYUFhHE8kFhQWFhTwExNBYWFAQE8EFhUWFhYW8EBAQBdAQE8EBAQEBhcEDwQEBAQEBBnKqqryFwQXqqM96gQEFQQqq3ioEwSq0pBgIwAAAAAAMENDQDBDQ0AwQ0PIflKQBAQDAAAAAAAAAAAfZ2ha0oKB0Q7AdnW/64kcVU2kG3IYiQBVMYgAVjSJG1P/8/MAF2wcOj53QzN4RBUCBIGECYEgCXZAYAAEHfwDAAylprGqVVZVVlVWAFUAVlVWVVYAVQD/zP8AVlVWVVZVVlVWVQGcAAAABz8BophFtLRFXT6joT5kh0hWFWogcxWHJ1ZaA47jWodIVhVqIHMVd8dE/LfPjAAAAAApYAAADANDQ0AwQ0NAMENDQCAUMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/H6MKCx4AAAAAAKCvqvr/ABQCEgARFRMGDg4WCxcXCwMLDBIWFREPBxYVDwgODhT//zE7L4RPUxgYFBIWEn+fxG9V3//2DyYSFRM4Eo9zv/+kTzNdFxMfJA//Yk8wO/xALxUWDw8REBPQAA8gJHsVMB9ATB9RP0QRFQ9ur5M/hM//9SMVFBQ3EX9m7/+zX2TOFBYeJRARBxMRExUcFhQQEhIWGBgWEhIQFBYcFRMRExEVFRkZFRUFFRMVFRkgGBYSFBQYHBwYFBQSFhggGRUVExUVFx0dFwUXFRUXGR0kGhYUFhYaIiIaFhYUFhokHRkXFRUXGx+fqvr/AA0SDwAQECEhERIWNUtMNikYIBASEQ8RGykGDiAUEhD/H/4xEhEPEQ0XHyoKFZ3/YA8ANfAAHxwdGQ8QRl8wLzGMHxcPT1RLNY+vVkshEik1j/92ajWP/xgQMxgcKVZMNY//VE4xEhwhjP8wLxBG8AAcFxgYDwA1b2APAf8kHBgYEhEEFRkdJSEVEQ0LCw0NDg4MDA4SFiImHhoWFBIUFBMTEQgVFxkfJyMXEQ0NDQ0REg4ODg4SGCQoIBoYFhQWGhkVCBUXFxsfKSUZEQ8PDxMVFhQQEBASGiYqIBwYGBYaHgAAAAAAAAAA/////x8DGxcXFxsdJSgeGBYWGB4oKB4YFhYYHiglHRsXFxcbIwAkHhoaGh4iLisbFxcVGyEtNSEbFRcXGysuIh4aGhoeJCQeHBocHiIqJRkTExETFx2RFxMRExMZJSoiHhwaHB4kJCAcHBweIiYhFxEPDw0RFc0RDQ8PERchJiIeHBwcICQkHh4cHh4iJB8VDw0NDQ0P7w0NDQ0PFR8kIh4eHB4eJCQcHh4gHiAkHRUPCw0LCw3+CwsNCw8VHSQgHiAeHhwkIhwcHiAiICQdEw8NCwsLDfoLCwsNDxMdJCAiIB4cHCIgGhocIiQiJh0VDw0NCwsP+wsLDQ0PFR0mIiQiHBr/////HQYZFxcXGyErJxsVERETGR0eGhQSEhYcKCwiHBgYGBoiBCEbFxcXGSE1KxsXFRUZIS8wIhoWFhgcLDYiGhgYGBwgIRkXFRUVGV8lGxUTFRcbJygcGBYUFhwmYBoWFhYYGiIhGRUVExMTfyMXFRMRFxkfIBoYEhQWGCSAFBQUFhYaHCEXExMREQ8RpRcTERMTFxscGBQUEhQYphIQEhIUFBgSGxUREQ8NDQ2zFxMRERMVGRoWFBISFBi0Dg4OEBISFgoXEw8PDQ0JC7UXExERExMZGhQUEhIUGLYMCg4OEBAUCBURDQ8PDQsLnRsTExMTFRkaFhQUFBQcngwMDhAQDgAAAAAAAAAA/////xogHhwYGhwkKighFRENDQ0PD+MPDQ0NERUhKCokHBoYHB4gGhgYGiAoMiMXEw8PDxETwxEPDw8TFyMyKCAaGBgaICIcGBgaHCYyIxkVEQ8RExmlExEPERUZIzImHBoYGBwiJiAaGhweICghGxUTEREVG5cVERETFRshKCAeHBoaIEYgHBgYGBgeJCEbFRMTExUZlRUTExMVGyEkHhgYGBgciBgUFBIUFhogHxkVExMTFRmdFRMTExUZHyAaFhQSFBTKEBAQEBAUFhobFRUTERMRFb0RExETFRUbGhYUEBAQEPUKDAoODBAQFBURDw8NDQ0L9A0NDQ8PERUUEBAMDgr///+vEg4VDw8NERETD3MfFxUVFRcbHBgWFhYYIHQQFBISDhAQGBURDxEPExsbSSMbFxUXGR8gGhgWGBwkShwcFBASEBImGRURERMVGyM5IxsXFxkbISIcGhgYHCQ6JBwWFBISFj4jGRcVFRcZHU8fGRcXFxsjJBwYGBgaIFAeGhgWFhgaPCUbGRUVFRUbeRkVFRUXGyEiHBgWFhYaehwWFhYWGhwmHxkVExMRFRehExMRFRUZISIaFhYSFBSiGBYSFBQWGiAZFxERDxEP1w8NDw8RExkdHhoUEhAQDhDYEBIQEhL///29v3m73xgaExEP4hH///7MqPzs7xEXGBIS4RAAAAAAAAAAAP7////P+vL1vk8/nyEXEw8UFhqBERoJFgMUBA4LBQ8CEwoXEDLPXARVwQNtAHYCngl2AXgAAmlL22l+gIABgGFD82GAfgB+flU78FV+CnM42To4c3MAViI+H/I9PBJRHFZIY2RIIBJAGzljikwoAAAEAChMJmRkOhwDH7QDHDYgSEggEgEhzQF6xE8YoEiMeU1YJEwAcCMuTgwPaAxYcHBYDF//Ei5MTC4Si5ZoAEw+AdBgPXdnUUMAYFZIY3FMikggEkBEQwMftAMcJALOIgJ5ZwQcSAAAZDo4NzUfHCY6ABBHEQVzi0cASBJNAE4uIwAkTAAATC4JbwBMJFg7F2ALOzDf////EgYDEwQVChcQgBUKFQQTBQ0OBhQDFgkWfw8YCRYDFAT/vs7ODgQDZWRlab9vbr4AAmxgX2u5b3AGTNhcW9dLYQRgQOZYV+U/CTzwXFvvO1cbAEgcY0gcBBIkHEEhYB8dAhE2HANIAAAoTIqJSycASCAfAxw6ZGM5G0ACIiEBEiBIRx9oAABLIyRMeU0LSBhPD0gSTVh0cFgMDxALV29MLhIXGBEtSwADifIbIGdkG0d6JNRLa0EhYEgAZx0CETaIODpkYzkbUiBIRx9oeTs+Ij9nRwREREACPUf9A28kLXoASyPkIy5ObE4RR1NHi3RQNxFaZFAXR197S3DEM9wAAAAAAAAAAP////8RErEbkTUH1MgpiJ9Cww7qSYTk4ZNSM2fC7HyDlZYFYWRsNDYTIMcVjUEH2tYzfpVM0QroP37g3Y9KJ2e08oCDk5IDYWRsLj4TMOENiVEF5OhDcolY4QbmN3jg24tCF22q+ISHjY4DYWRqLEITPvUFi10F8PhTaH9o8wTgLXLe14k8B3Wy7oaHi4wBY2ZmKEoTNvUAiWsF/PxVXnVu+wDeJWre14M0CHu84IqJiZIHZWZmKqIUV+8Gj2sE+PBsT2h/8wPcci3e2TyJGrJ11o6Lh4gCZ2ZmKqIUY+kOlVkG6OR4P1iJ6wXaeDfg2UKLJqptzJKNh4gEa2pkLqAUceUW/////w7FYw0QGQYXjM7GwdWjb7THhGNuk8xc5OBxwIN2vDV1YWg36grRVwkUGQYdgNbQy92VbZ65iGVwl8Jg5vB5un92wjl3YWY/+AbfRwkYEwYncuDc1+WJaYitjmdym7hm6P+Ftnt2yj95Y2ZF+wTrPQccDQYxZOzo5e97ZXShkml0naxq7PWJsHl40EN9YWRN7QDqEQkgAwY9Pu/t7u15YWCVlmt2n6Bu8vGLrHV20j+BYWJX7QTcBQcqHABjMuHt8OZRZWSRonmCq55u9uuTrnd6zkN7Y2Jd6wbSBgk0HgJxKNXh5thHaWiNroeOt5xq/+edsHV8xD93ZWRl6QrGEAkAAAAAAAAAAP+lVqqbQQbW2oQzTJXjCdp+P+LbSo8itGfCmJODhgRtbGQyoBJ74xydLwLI1I4pQp/dDdyESeLbUpMcwme6npWDhAZt/ADMz2xkdQoOCgYnADMzwAsNCQMoALDQkF8BAAssDQkF8AAQsPAsD5BfAAELDwkFLg/ATMzwLgsPCwMuEzM8BAsRCQUwzM8RMw0PCQUyDQ8LBfAQMNDwsDoRXwEFDQ8JBfA6ETowUNDwsD8BBw84DQ8JA/AQcLAPNv9lValAIgB/HsfZ3sw/bWyHupeawZhg7+WjsHWAuDlzZWJt5Q6+GA1OJAGLGL3R1sI7b3CDyKemy5RY3+OtsnWErjVv/MzAA2di6gULAxYzMADMAwsFGAWwUAAgDwULBRYgDMzIFgULBQMzMgIWBQsFzMwIMxYFDQMWBTMCDMwNAxYFDcgLMzIDFAUNAyDMzMwWAw8DBgQsBQ0DCAQCgDDQMIBgJgULAQgGAiBQkBAAAAAAAAAAAGpVfWrwkD8DBwsNBw82A/AwcLCwcD8yMAMHCQsFA/AgGMzyMzwUJBJLFCQSSQzPIzMUJBJJEiQSwMzwM0cSJBJHEyM8DM8TEUwVJRFQFTPEzPEnE1QXJxNYMzzMzxkpE1wDGykTLgAXAwYYFRYTFhMWXBceGSYdKB8eJUoEBgQPEQcDsQMBXKv/AAnMBggWhwoOCgbwAADAJ+CgTwAADA4KJwbwECDA4KBvKSsCMzPADBAKBi1qValVgGBBAwsACAgCMDCQAKBgJQMHAAoGAvDwFhPMMzIsFwQoExcozIszIBMZKhMZzMAzMCwTGTAVGSzMizMwFRswFxkgzMwzMhcbBDIZMyzMyBsEMhkdBgQBMBEDIjpfFr/Uv8ml+1ZmFhgZIgI1V4z/Bg8iJREwAMzMAxIEDwUAMzMCEgYRBQzMyAMQBhEFEDMyAMwGEQUQBgAAAAAAAAAApapaVYzM8CMMEAoGLQwzPAjMEAwELQwSoG8AAg4PCgYvEPAQQODwwG8BLxA3Bg4PDAbwEIASN+DwoG8DCg4PEjUQDATwEKDg8KA1EE8BCgwPCgTwMxAxMMDA4IBPAwwtDAwIBPAwwKArzPIzPAwGBBkVIxFKjM8DMxUjEUoTIxHIzPAzSBMjEUgRIzwMzwMRSBQkEksWM8TM8SYSTRgoFFEzPEzPGigUVRwqFFdVqlpVzICzMxEFEAYTAwIMzMAQBhMDgzMyAhAGEwPMzIgzDgYTAxIEDwMGBAJgYPATEzCAQCQEDwMIEQYCAGDwEIBgESMGDwEIBgRQD0DwAICAJwQNDwAKBgKQQLAAzKMzDAoGFCsEFMyLMyIUKxQULczIMzAWFC0YFC0MzAszGhYvGhYxIszIMxgYMRoYMwzMyzMEGBo1BBgAAAAAAAAAAKlWlf4zM/z/AyAqFBEDFzw9PAwNzc/vuNbT/A+/EZ6fH3/G8iLxLigVchcfN/AQEDAwEENADAABAwMBAKAETEMBAwozAcBEAwMKxDAREQMIAwIjIA0EwIzAsAsEBAsiMgwIBAtAQCANAgIEBAIA/1/R9vr/0aStG3cS160KMQlQEbCynQwUFkAxOSUMLgAiDBsAMzVqEzwbQzorDygARBsLAF+RpAWtDQEbBmoVVf4PDwYCQDDNxBo3EycnJwYqL6MYCy2vhPU0RFEVD1/ABEAECgcwEBAIBABAQgABAIAEAgAQAIAAQDAEAQEMBAYEAwARBAAA+pPy8vf546RRTxckrE0HVL8nEPpIFwpXJgxuiTQAIFMeADZpZhdSgQgMJl8kAEhrQAAs8goJA6QCUQIAAAAAAAAAAB93ChLXrQoxCVARsLKdDBQWQDE5JQwuACIMGwAzNWoTPP/z8wAbQzorDyhEGwtfH08HFwkkrE0HVL8nEPpIFwpXJgxuiTQAIFMeADZpZhdS//PzAIEIDCZfJEhrQCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAT38AAACgVVUFAADMAAAFBgDDADAFBgUAMAMDBgUGADAwAwUGBQMAMDAGBQYDAwAwBQYFMAMDAAYFBjAwAwMFBgUGADAwAwUGBQMAMDwGBQYFpaoKAADMAAAGBQDDADwGBQYFAABlAAAGUGUAAAZQZQAABlBlAAAGUGUAAAZQZQAABlBlAAAGUGUAAAZQZQAABlBlAAAGUGUAAAZQZQAABlBlZQAAAAAAAAAAAAAAASAAAAAAABABIAAAABAAAAAAAAAAAAAAAAABAAAgAAAAEBEAADAAAAAEEAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEpRBQA8C8vLy8sMALy8vLwAAAAAAJmZkIZmYAAAAAmZkIZmZmGAABgAAAYAqbpqDwAAMwwLDAsAy8vLywAAAAAAAAAADt7e3t7QDhvLy8vCABvt7e3twAsMvLy8sAAAABAPEA8QDxAPAAAQAA8ODe3t7fAQL///EA8QDxAP//Eh3/7e0AAQDxAQDw8d7e0AAADxEBDe0AAAAA4NAAAAzAAODQAAAAAAAAAAkFRVRwAAAM8PDAvLAAwAvLy8AAmZIGZgAAAAAAmZCGZgAAMPzwIAIAwLDAAAAQQ/yCPMCwwLDA8UExQTFBMUExQTABQAABMUExTwAAAAExSQmZkhlaqqVQA8AAAODQ8AAAAODQAAAMwMCwDLywDLy8sAAAAAAA7e3tDgG8vL4Qvt7eGwDLy8sA//EA8Q//APHe3t8B0PEA8QEP//8dAO3tAAEA8QDxAAAAAMCwAODQAAAAAA7QywAAAAyw7QAP8UEwA/MP8UExQTFBMUE/AAAAAUEwPD//wWFRYVFhUWFRYV7P/mPhQVFBMUExQVFAAAAAAAAAAAUQVQVSZgAAAAAJmZISZmGGAAABgAAAYAAD8PAxcUExQTFA/wAAATFBMUAAAJCZIGYAAAAAAJCZISYHdVUVUAFRYVFhUUExQAEwAUABMU/AAD/xMUExgXGBcYFxgXABgAFwAWFRYVFhUWAhI//+8XGBcYFxgXFhcWn8AP5xUWFRYVFhUAA/sAFhUWFwAMwAAWFQMwAAAWFTwAAA8WFRYVAAMwwxQTFBMP8AAAFBMUEzw/zj8WFRYVFhUUFRQT48v8wxQVFBUWFRQTFPw8P84TFBMYFxgXGBcWz+Pj/BcWFRYXFhcYFxYAAAAAAAAAAFVpVUEAAPMzFxQTFBPAIAIAFAAAEEIIwPwAEQQDBDAwAAwDBAMABDQ0AAMAAENDQ0MAAAQ0wAAAAAMAAmQAAJmZACZmBAgAAQCAAMz/8AcSERIREhESAADM/xEaGRoZGpVqqgLDwAAAFRYVADMDMBQTFhUAAPPDFhUUExTw/wCpZDAFZRMWFQAKAwBWVlZQoANJowAFCCA0NDQ0kIIRIcAzmZkECQgpAAgjQ0EAAHCCMhISEgcIASeBIQBQgBBWVlYFAIAQBWVlAAAAAAAAAAAAAAAAAAAB8AAAABkaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAKDV/w8AHM/Dw7nAv7oYFRYV/MPz/BYXucC/vBYXucASAP8/zxG/uhgVu8ASEb+6GAAVu8ASABG/uhgAFbvAEgARv7oYABW7wBIAEb+6GAAVu8ASABG/uhgAFbvAEgARv7oYABW7wBIAEb+6GAAVu8ASABG/uhgAFbvAEgARv7oYABW7wBIAEb+6GAAVu8ASABG/uhgAFbvAEgARv8AS1f8PACzPw8O6v8C5FxYVFvzD8/wVGLq/wLsVGLq/EQD/P88SwLkXFry/ERLAuRcAFry/EQASwLkXABa8vxEAEsC5FwAWvL8RABLAuRcAFry/EQASwLkXABa8vxEAEsC5FwAWvL8RABLAuRcAFry/EQASwLkXABa8vxEAEsC5FwAWvL8RABLAuRcAFry/EQASwLkXABa8vxEAEsC/EQAAAAAAAAAAAAAQETAAAAAhMAAAAM0wAAAA0gAAEBEwAAAAIjAAAADOMAAAANEAAAAAAAAAABERAAAwAAAAHjAAAABVMAAAAB8wAAAAdhERAAAwAAAAHTAAAABWMAAAACAwAAAAdQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3/dXAAATh2I6ISIhIissX16fA6YA5ebBwsfI3+DPxgoAAAA/wAP/BQYDBCMkQ0RPUE1OKywAANkwqnV2Z2hlZo2MmTPAEIGCdXaJiq2u+drz//wADBQ/QEVGMzQbHAAFBg8QFRYHCAAAU43iycqjpI+Qra51KgBKGx4fIDk6aWrTtAmdyI+QsbIPEAAAAD//AA9xF4q9vgUGy3r8AAPwUicozaYoAAD8AG9kDADf91cAABSIYTkiISIhLCtgXaAEpQDm5cLByMfg39DFCQAAAD/AA/8GBQQDJCNEQ1BPTk0sKwAA2i+pdnVoZ2ZljouaNL8PgoF2dYqJrq362fP//AALE0A/RkU0MxwbAAYFEA8WFQgHAABUjuHKyaSjkI+urXYpAEkcHSAfOjlqadSzCp7HkI+ysRAPAAAAP/8AD3IYib69BgXMefwAA/BRKCfOpScAAPwAcGMLAAAAAAAAAADV7dXbADwAACUmBgAAAAAAAH/nQKrHyOPkCcPOAI+Qe3yTDoYAP/w/2A0OFRYHCBMUDxADzyKysbLf4Eej4gqbnJ+g//AP//VgBWvNelQdHhkaDAECAACxBqyXmLGyaY3yBv/8P8CLjKWm89gcDxAFBswDMDNtbrO06+wAAA886+yztG1ubW4AALO0AOvsADlhiBQhIiEiKypdQUPmAKUbwsfI//+aAAVjQADf4M/QA8P//CMkQ0RPUE1OKyypL9oAdXZnaGVkiw0agg+/1e3V2wA8AAAmJQkAAAAAAAC/6D+pyMfk4wrEzQCQj3x7lA2FAD/8P+QODRYVCAcUExAPBNAhsbKx4N9IpOEJnJugn//wD//2UAZcznlTHh0aGQsCAQAAsgWrmJeysWqO8QX//D/AjIumpfTXGxAPBgXMAzAzbm20s+zrAAAPPOzrtLNubW5tAAC0swDs6wA6YocTIiEiISwpXkJE5QCmHMHIx///qQAGVDAA4N/QzwPD//wkI0RDUE9OTSwrqjDZAHZ1aGdmY4wOGYEQwAAAAAAAAAAA91XR7Vp2iYqtrvn6Hx9AABMxRjP8AAP/NBscBQYPEBUWBwgA4Y5UAMnKo6SPkK04WBxJACwgOTppatPUH2+Qx//AD/+eh7IPEL2+iRhsBgAD/wAnKFF5zAAPwAAnpc4D8AAAC2NwPAAABiUmAA/v/6k/6MfI49qFkADNUnyTlIV4DgAAFRYHCAA8PY//ExQPELEh0ASxst+YU5wJ4Uygzc5TNh4AABn1YAVgC8Eg9RqrsgCXmLFIIYwF8VKm8/QbDPdV0e1ZdYqJrq36+SAgPwAUMkU0/AAD/zMcGwYFEA8WFQgHAOKNUwDKyaSjkI+uN1cbSgArHzo5amnU0yBwj8j/wA//nYixEA++vYoXawUAA/8AKCdSessAD8AAKKbNA/AAAAxkbzwAAAkmJQAP3/+qQOfIx+TZho8AzlF7lJOGdw0AABYVCAcAPD5P/xQTEA+yIs8DsrHgl1SbCuJLn87NVDUdAAAa9lAGUAyyEPYZrLEAmJeyRyKLBvJRpfTzHAsAAAAAAAAAANV//wHDwDMPEAUGbW5tbvAzAzBtbrO06+wAAPPD6+yztLO0AOvsAACBgnNRiCYPKAkKAAAAWU7RFBa0mZp5ei8wACEHdzhl0O3c2aBXpAAbNzoLLQIlFQ8jJegAWSkYEVat//MzM9TvyJdOdI1jTjAqAEoAAACDKiMSaa7J8L+YSXQAUzgJDDcBORZJJEnoACkIRzeiz77bop9IpAALTW8T3rO0mZp5SjAAAIFDUlwlPv8AAAAnKAkK1X//AcPAMw8PBgVubW5t8DMDMG5ttLPs6wAA88Ps67SztLMA7OsAAIKBdFKHJRAnCgkAAABaTdITFbOamXp5MC8AIgh4N2bP7tvan1ijABw4OQwuASYWECQm5wBaKhcSVa7/8zMz0/DHmE1zjmRNLykASQAAAIQpJBFqrcrvwJdKcwBUNwoLOAI6FUojSucAKgdIOKHQvdyhoEejAAxOcBTdtLOamXpJLwAAgkRRWyY9/wAAACgnCgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9AsAAAAAAOHwEAAAAAYQAAAACRAIMBAUBQAQGCADMBAQHA8AHSAFEAAIEAoQDzABMBAWABgAEBsAHwAfAB0AEB0AHwAQHg4AAAUQCBALEA8wEBUAFwAQGgsAAAMQBRAHEAkwEBQAFgAQGQ8AAAQQBhAIEAowEBQAFgAQGQoAAAMQBRAHEAkwEBQAFgAQGQ8AAAQQBhAIEAowEBQAFgAQGQoAAAMQBRAHEAkwEBQAFgAQGQ8AAAQQBhAIEAowEBQAFgAQGQoAAAMQBRAHEAkwEBQAFgAQGQ8AAAQQBhAIEAowEBQAFgAQGQoAAAMQBRAHEAkwEBQAFgAQGQ8AAAQQBhAIEAowEBQAFgAQGQoAHwADFBAGEAgQCjAQFAAWDhguAAQ+AB4gCBkQAAwQDxANEA8QDRAPEA0QDxANEA8QDRAPEA0QDxANEA8QDRAPEA0QDxANEA8QDRAPEA0QDRANEA0QDRAPEA4eEAAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOHhAADhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDh4QAA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4eEBAWABkAHAAfAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdDwAQHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHg4AEB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4OABAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeDgAQHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHg4AEB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4OABAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeDgAQHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHg4AEB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4OABAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeDgAQHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHg4AEB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4OABAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeDgAQHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHg4AEB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4OAAUQAAkbEAAPHRAADR0QAA0dEAANHRAADR0QAA0dEAANHRAADR0QAA0dEAANHRAADR0QAA0dEAANHRAADR0QDzABNgkKDw0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0N8AAAEAAQABAAEAAQABAPHhAADhAPEA8QDxAPEA8QDx4QAA4QDhAOEA4QDhAOEA4eEAAOEA4QDhAOEA4QDhAOHhAQFgAZABwAHwAdAB0AGwrwEBAQFSAQFwAAAzAQGwAAAzAQHwAQHwAeIAUQCBkQEBMAFgAWAB4AHwAfAB4AHwAeDwAQHgAeAB4AHgAeAB4AHgAeAB4OABAeAB4AHgAeAB4AHgAeAB4AHg4ABRcZGx8dHR0V8CAAAAMwEBQgAAQQEBMgAAgQDDATIA8fEAAPEA8QDhAPEA4QDxAOHhAADhAOEA4QDhAOEA4QDh4QFQcJCw8NA/AgEAAwEBUgAAUUEAAIEAswEBQAFgAAAxAFMBAUABwAEB8AHQAfABAdAB8AHgAfAB4gAAcQChAPEA0wFQYHABoAGiADEBATAB8OAB4OAB4OAB4AHgAfDgAFPzARDgAeDg4OBh7wEAAwAAIwEBcAGQAAAAQQBhAIEBATABUAFwAZIAMQBTATAAADEAkaEA8QDzAVBgAYAB8AHw8ABRYQCBoZHxID8AAAEAAQBhUQEBQAFwAZAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXA/AAABAAEAYVEBAUABcAGQMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwPwAAAQABAGFRAQFAAXABkDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcD8AAAEAAQBhUQEBQAFwAZAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXA/AAABAAEAYVEBAUABcAGQMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwPwAAAQABAGFRAQFAAXABkDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcD8AAAEAAQBhUQEBQAFwAZAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXA/AAABAAEAYVEBAUABcAGQMAAAMQBRAHExAQEwAVABcDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwPwAAAQABAGFRAQFAAXABkDAAADEAUQBxMQEBMAFQAXAwAAAxAFEAcTEBATABUAFwMAAAMQBRAHExAQEwAVABcD8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEPAAEAAQABDwABAAEAAQ8AAQABAAEPAAEAAQABDwABAAEAAQ8AAQABAAEPAAEAAQABDwABAAEAAQ8AAQABAAEPAAEAAQABDwADAQABAAEAAQABAAEAAQABAAECAABzAAAAocEA8QDxAPEA8QDxAPEA4QEAAwFwAaAB8AHQAdAB0AHQ3wAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQABAAEPAAQAAQABAAEAAQ8ABAABAAEAAQABDwAEAAEAAQ8ABAABAAEPAAQAAQABDwAEAAEAAQ8ABAABAAEPAAQAAQABDwAEAAEAAQ8ABAABAAEPAAQAAQABDwAEAAEAAQ8ABAABAAEPAAQFAgEAAAEAAQABAAEAAQABAAEAAQABAgAAcwAAAKHBAPEA8QDxAPEA8QDx8fEBYAGQAcAB8AHQAdDfAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEADwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAQABAAEAAQABDwABAAEAAQABAAEPAAEAAQABAAEAAQ8AAAEAAQABAIFxAACBAHEAYQBRQQEBMAFQAXABkE8BAQABAAFwXwEBAAEAAXBfAQEAAQABcF8BAQABAAFwXwAAAQABAAEAgXEAAIEAcQBhAFFBAQEwAVABcAGQTwEBAAEAAXBfAQEAAQABcF8BAQABAAFwXwEBAAEAAXBQwQDh0QLCsAAAAAGuYBERERERERERERERGCAjZANkA0RAQEBAQEBAYeBAQGBg4IGAMGCAYGBCAJFgoQDRQIFgMeERME+goDAwMDAzbiBQMDAwMFCQg4AHaHVmd4qYZliWiYAWkAAACgAQDP//DFFowDKK+MAygBAM//8IDwdewaj3XsGgEAz//wCUYq5rQ8Kua0AQMM/PD//P39A/39AQDP//AudtNMG6TTTBsBAM//8B0aa1nKA2tZygEAzPzwfmgD4eYD4QEA/Dwwj//9jnJxAAAAATMAAAD//wAAAAAAAAABAAAAMP8BPwA8MJ30VaCfoAE/ADww21iEmpmaAT8APDATgZbo5+gBMwD8MHBv/3KOjQE/ADww1PEe4eLhAT8APDCnV//29fYBPwA8MEEgIjU2NQEAADww/Pv8AAAAAQA8APD/////AQDP//AudtFMHaTRTB0BAM//8B0aa1nKA2tZygEAzPzwfmgD4eYD4QEA/DwwcP/9cY2OAT/H//DW8RzHiiqvA4oqrwMAp1f/gADwdezvenXs7wAAAwBBICIJAEYq5n5yKuZ+AAABAwzc0P/8/f/9AT8APDCd9FWgn6ABPwA8MNtYhJqZmgE/ADwwE4GW6OfoATMAPDBwb42OjQAAAAABAP//8F4bNe//cEbPm1sBAP//8FejmqCVO8J4G7EBAP//8F2Q/waUTqAHbMYBAyx8MP/+BP7/AwAebeMyDWkNCyS3dP+7AAADADTkS4cqJC2Rrx55h+QAAAMAVpWOVLu8MkS+jmPDmgAAAROYOBD9/AE/DDwwZC/WUqKhogE/DDwwB39guGZlZgE/DDwwyBGRHt7d3gEAADww////AAAAAMGtdDkAAACAAAAAAAAAAIAAAACAAAAAAMGtdDkAAAAAAAAAAMGtdLkAAAAAAAAAgO6p9L+G67E/uB4FvwAAgD8AAAA=`;function Qm(){let e=new Ts({vertexColors:!0,shininess:60,specular:5592405,side:2});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <tonemapping_fragment>`,`{
        float irid = 0.0;
        #if defined( USE_COLOR_ALPHA )
          irid = vColor.a;
        #endif
        vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
        float ndv = abs(dot(n, normalize(vViewPosition)));
        float rim = 1.0 - ndv;
        // Thin-film style hue: green face-on -> blue -> violet at grazing angles.
        vec3 film = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + rim * 0.9 + 0.35));
        film = mix(film, vec3(0.3, 0.8, 0.7), 0.35);
        // Multiply so dark feathers stay dark; a thin sheen rides the grazing edge.
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * film * 2.2, irid * (0.25 + 0.5 * rim));
        gl_FragColor.rgb += film * irid * pow(rim, 3.0) * 0.18;
      }
      #include <tonemapping_fragment>`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
gl_FragColor.a = 1.0;`)},e.customProgramCacheKey=()=>`danphe-irid`,e}var $m={arm:1.45,fore:-2.75,hand:2.85,drop:-.25,foreDrop:.3},eh=[`root`,`neck`,`head`,`tail`,`tailL`,`tailR`,`armL`,`foreL`,`handL`,`armR`,`foreR`,`handR`,`legL`,`legR`],th={x:new R(1,0,0),y:new R(0,1,0),z:new R(0,0,1)};function nh(e=Zm){let t=new Hn;t.name=`danphe`,t.scale.setScalar(1.7);let n=Qm(),r={ready:!1,bones:{},rest:{},axes:{}},i=new Gt,a=new Gt,o=new Yp;o.setMeshoptDecoder(Xm);let s=Uint8Array.from(atob(e.slice(e.indexOf(`,`)+1)),e=>e.charCodeAt(0)),c=new Promise(e=>{o.parse(s.buffer,``,i=>{let a=i.scene;a.traverse(e=>{e.isMesh&&(e.material=n,e.frustumCulled=!1),e.isBone&&eh.includes(e.name)&&(r.bones[e.name]=e)}),t.add(a),t.updateMatrixWorld(!0);let o=new Gt;t.getWorldQuaternion(o).invert();for(let e of eh){let t=r.bones[e];if(!t)continue;r.rest[e]=t.quaternion.clone();let n=new Gt;t.parent.getWorldQuaternion(n),n.premultiply(o).invert(),r.axes[e]={x:th.x.clone().applyQuaternion(n),y:th.y.clone().applyQuaternion(n),z:th.z.clone().applyQuaternion(n)}}r.ready=!0,e()},t=>{console.error(`[danphe] bird model failed to load`,t),e()})});function l(e,t,n,o){let s=r.bones[e];if(!s)return;let c=r.axes[e];i.setFromAxisAngle(c.z,o),a.setFromAxisAngle(c.y,n),i.premultiply(a),a.setFromAxisAngle(c.x,t),i.premultiply(a),s.quaternion.copy(r.rest[e]).premultiply(i)}return{root:t,ready:c,material:n,pose(e,t,n,i,a={}){if(!r.ready)return;let o=a.perch||0,s=a.spread||0,c=e-.35*Math.cos(e),u=Math.sin(c)*t,d=Math.sin(c-.55)*t,f=Math.sin(c-1.1)*t,p=Math.max(0,Math.cos(c))*t,m=(.1+.03*Math.sin(e*.35))*(1-o),h=n*(1-o),g=(m+u*.75)*(1-o)-h*.2+o*$m.drop,_=(d*.35-.02)*(1-o)+o*$m.foreDrop,v=(f*.5-.05+t*.08*Math.cos(e))*(1-o),y=h*.75+o*$m.arm+p*.12,b=h*.45+o*$m.fore+p*.35,x=h*.85+o*$m.hand+p*.4,S=-u*.12*(1-o);l(`armL`,S,-y,g),l(`armR`,S,y,-g),l(`foreL`,0,-b,_),l(`foreR`,0,b,-_),l(`handL`,S*1.5,-x,v),l(`handR`,S*1.5,x,-v);let C=Math.min(1,s+o*.2);l(`tail`,-.06+u*.1+n*.1-o*.25,-i*.3,i*.25),l(`tailL`,0,C*.45,0),l(`tailR`,0,-C*.45,0);let w=-1.5*(1-o);l(`legL`,w,0,0),l(`legR`,w,0,0),l(`neck`,-u*.05+o*.25,0,0),l(`head`,u*.02-o*.15,0,-i*.45)}}}function rh(e,t,n){let r=q(e,t),i=!1,a=e-G.x,o=t-G.z;a*a+o*o<G.r*G.r*1.4&&r<G.level&&(r=G.level,i=!0);let s=Jf(e,t);if(s.d<s.hw*.9&&s.end>150){let e=s.bed-.5;r<e&&(r=e,i=!0)}return n.h=r,n.water=i,n}var ih={h:0,water:!1},ah={h:0,water:!1},oh=class{constructor(){this.pos=new R(0,70,150),this.yaw=0,this.pitch=0,this.bank=0,this.speed=26,this.vyBoost=0,this.sx=0,this.sy=0,this.stamina=3,this.maxStamina=3,this.flapCooldown=0,this.flapAnim=0,this.flapPhase=0,this.fold=0,this.sinceFlap=10,this.ceiling=400,this.inThermal=0,this.overCeiling=0,this.groundDist=100,this.onWater=!1,this.events=[],this.forward=new R(0,0,-1),this.boundsTimer=0,this.swoopCharge=0,this.swoopT=0,this.wasDiving=!1,this.skim=0,this.power=0,this.flapHold=0,this.flapWas=!1,this.wasPowered=!1}update(e,t,n,r=!1){let i=this.events;i.length=0;let a=.0042*t.sensitivity;this.sx+=t.mdx*a,this.sy+=(t.invertY?t.mdy:-t.mdy)*a;let o=Math.exp(-e*1.9);this.sx*=o,this.sy*=o;let s=0,c=0;t.down(`KeyA`,`ArrowLeft`)&&--s,t.down(`KeyD`,`ArrowRight`)&&(s+=1),t.down(`KeyW`,`ArrowUp`)&&(c+=1),t.down(`KeyS`,`ArrowDown`)&&--c,this.sx=Wt.clamp(this.sx+s*e*4,-1,1),this.sy=Wt.clamp(this.sy+c*e*4,-1,1),r&&(this.sx=0,this.sy=0);let l=!r&&t.dive;if(this.fold+=(+!!l-this.fold)*(1-Math.exp(-e*6)),l&&this.speed>30?this.swoopCharge=Math.min(1,this.swoopCharge+e*(this.speed-20)/30):l||(this.swoopCharge=Math.max(0,this.swoopCharge-e*.8)),this.swoopT=Math.max(0,this.swoopT-e),this.wasDiving&&!l&&this.swoopCharge>.2){let e=this.swoopCharge;this.vyBoost+=8+14*e,this.speed=Math.min(95,this.speed+10*e),this.swoopT=1.2,this.swoopPower=e,this.stamina=Math.min(this.maxStamina,this.stamina+(e>.7?1:.5)),this.swoopCharge=0,i.push(`swoop`)}this.wasDiving=l;let u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),f=Math.max(20,this.speed*1.1);rh(this.pos.x+u*f,this.pos.z+d*f,ah),rh(this.pos.x,this.pos.z,ih);let p=this.pos.y-ah.h,m=this.sy*.7;this.swoopT>0&&(m=Math.max(m,.55*Math.min(1,this.swoopT*2))),l&&(m=Math.min(m,-.85)),this.speed<14&&(m=Math.min(m,-.35)),p<18&&(m=Math.max(m,.25+(18-p)*.03)),this.pitch+=(m-this.pitch)*(1-Math.exp(-e*2.6));let h=0,g=Math.abs(this.pos.x)-1300,_=W.minZ+450-this.pos.z,v=this.pos.z-(W.maxZ-120);if(g>0||_>0||v>0){let t=-this.pos.x*.3,n=(W.minZ+W.maxZ)*.5-this.pos.z,r=Math.atan2(-t,-n)-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),h=Wt.clamp(r,-1,1)*1.4,this.boundsTimer+=e,this.boundsTimer>.3&&(i.push(`bounds`),this.boundsTimer=-4)}if(this.gateZ!=null){let t=this.gateZ+160-this.pos.z;if(t>0){let n=Math.PI-this.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),h=Wt.clamp(n,-1,1)*1.8*Math.min(1,t/90),this.gateTimer=(this.gateTimer||0)+e,this.gateTimer>.3&&(i.push(`gate`),this.gateTimer=-5)}this.pos.z<this.gateZ-15&&(this.pos.z=this.gateZ-15)}let y=Wt.clamp(this.sx*.9-h*.3,-1,1);this.bank+=(y-this.bank)*(1-Math.exp(-e*4)),this.yaw+=(-this.sx*1.15*(.6+.4*Math.min(1,this.speed/30))+h)*e,this.skim=this.groundDist<14&&this.speed>30&&!l?Math.min(1,this.skim+e*3):Math.max(0,this.skim-e*2);let b=(.0058-this.fold*.0038)*(1-this.skim*.45),x=3.9208*(1-this.fold);this.speed+=(-13*Math.sin(this.pitch)-b*this.speed*this.speed+x)*e,this.speed=Wt.clamp(this.speed,9,95);let S=!r&&t.flap;this.flapHold=S?(this.flapHold||0)+e:0;let C=S&&this.flapHold>.28&&this.stamina>.05&&!l;if(this.power+=(+!!C-this.power)*(1-Math.exp(-e*(C?4:3))),this.power>.02){let t=this.power;this.speed<62&&(this.speed+=(62-this.speed)*(1-Math.exp(-e*1.4))*t),this.pitch>0&&(this.speed+=13*Math.sin(this.pitch)*.85*t*e);let n=(this.overCeiling>0?1:16)*t;this.vyBoost+=(n-this.vyBoost)*(1-Math.exp(-e*3))*(this.vyBoost<n),C&&(this.stamina=Math.max(0,this.stamina-.42*e),this.sinceFlap=0),this.flapAnim=Math.max(this.flapAnim,.55*t),C&&!this.wasPowered&&i.push(`power`)}this.wasPowered=C,this.flapCooldown-=e,this.sinceFlap+=e;let w=S&&!this.flapWas;this.flapWas=S,w&&this.flapCooldown<=0&&this.stamina>=1&&(--this.stamina,this.flapCooldown=.42,this.sinceFlap=0,this.speed=Math.min(this.speed+4.5,60),this.vyBoost+=this.overCeiling>0?1.5:7.5,this.flapAnim=1,i.push(`flap`));let T=this.inThermal>.1?1.4:this.skim>.5?.9:this.sinceFlap>.9?.4:0;this.stamina=Math.min(this.maxStamina,this.stamina+T*e),this.inThermal=0;for(let e=0;e<n.length;e++){let t=n[e],r=this.pos.x-t.x,i=this.pos.z-t.z,a=r*r+i*i;if(a<t.r*t.r&&this.pos.y<t.top){let e=1-Math.sqrt(a)/t.r,n=Math.min(1,e*1.8);n>this.inThermal&&(this.inThermal=n,this.thermalLift=t.lift||16)}}let E=this.inThermal*(this.thermalLift||16)*(this.overCeiling>0?.2:1);this.vyBoost*=Math.exp(-e*2.2);let D=1.3+Math.max(0,18-this.speed)*.35;this.overCeiling=Math.max(0,this.pos.y-this.ceiling),D+=this.overCeiling*.12;let O=Math.cos(this.pitch),ee=Math.sin(this.pitch),k=this.speed*ee-D+this.vyBoost+E;this.pos.x+=u*this.speed*O*e,this.pos.z+=d*this.speed*O*e,this.pos.y+=k*e,rh(this.pos.x,this.pos.z,ih);let A=ih.h+(ih.water?1.6:2.4);this.groundDist=this.pos.y-ih.h,this.onWater=ih.water&&this.groundDist<6,this.pos.y<A&&(this.pos.y=A,ih.water?((k<-3||Math.random()<e*4)&&i.push(`splash`),this.pitch=Math.max(this.pitch,.05)):((k<-4||this.pitch<-.15)&&(i.push(`bump`),this.speed*=.72,this.vyBoost=Math.max(this.vyBoost,6)),this.pitch=Math.max(this.pitch,.3))),this.pos.y>5e3&&(this.pos.y=5e3),this.flapAnim=Math.max(0,this.flapAnim-e*1.6);let te=.18+this.flapAnim*.85+this.inThermal*.05;this.flapPhase+=e*(6+this.flapAnim*9)*(1-this.fold*.8),this.wingBeat=te*(1-this.fold),this.forward.set(u*O,ee,d*O)}},sh=class{constructor(e){this.canvas=e,this.touchMode=matchMedia(`(pointer: coarse)`).matches,this.keys=new Set,this.mdx=0,this.mdy=0,this.flapHeld=!1,this.diveHeld=!1,this.locked=!1,this.sensitivity=1,this.invertY=!1,this._pressed=new Set,this.touchActive=!1,this.touchPoints=new Map,this.touchPointer=null,this.touchFlap=!1,this.touchDive=!1,this.touchMoved=!1,this.touchHoldT=0,this.tapFlapT=0,addEventListener(`keydown`,e=>{[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&this.locked!==null&&!(e.target&&e.target.closest&&e.target.closest(`.overlay, #title:not(.hidden)`))&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this._pressed.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.flapHeld=!1,this.diveHeld=!1}),addEventListener(`mousemove`,e=>{this.locked&&(this.mdx+=e.movementX,this.mdy+=e.movementY)}),e.style.touchAction=`none`,e.addEventListener(`pointerdown`,e=>this._touchDown(e)),e.addEventListener(`pointermove`,e=>this._touchMove(e)),e.addEventListener(`pointerup`,e=>this._touchUp(e,!1)),e.addEventListener(`pointercancel`,e=>this._touchUp(e,!0)),e.addEventListener(`mousedown`,e=>{this.locked&&(e.button===0&&(this.flapHeld=!0),e.button===2&&(this.diveHeld=!0),e.button===1&&(this._pressed.add(`Mouse1`),e.preventDefault()))}),addEventListener(`mouseup`,e=>{e.button===0&&(this.flapHeld=!1),e.button===2&&(this.diveHeld=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{let t=this.locked;this.locked=document.pointerLockElement===e,t&&!this.locked&&(this.flapHeld=!1,this.diveHeld=!1,this.onUnlock&&this.onUnlock())})}lock(){if(!this.touchMode)try{let e=this.canvas.requestPointerLock({unadjustedMovement:!1});e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}showTouch(e){this.touchActive=this.touchMode&&e,e||(this.touchFlap=!1,this.touchDive=!1,this.touchPoints.clear(),this.touchPointer=null,this.touchHoldT=0,this.tapFlapT=0)}_touchDown(e){if(this.touchMode&&this.touchActive&&e.pointerType===`touch`){e.preventDefault(),this.touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,at:performance.now()});try{this.canvas.setPointerCapture(e.pointerId)}catch{}this.touchPointer===null?(this.touchPointer=e.pointerId,this.touchMoved=!1,this.touchHoldT=0):this.tapFlapT=Math.max(this.tapFlapT,.16)}}_touchMove(e){let t=this.touchPoints.get(e.pointerId);e.pointerType===`touch`&&t&&(e.preventDefault(),t.x=e.clientX,t.y=e.clientY,e.pointerId===this.touchPointer&&Math.hypot(t.x-t.sx,t.y-t.sy)>14&&(this.touchMoved=!0,this.touchFlap=!1))}_touchUp(e,t){let n=this.touchPoints.get(e.pointerId);n&&(this.touchPoints.delete(e.pointerId),e.pointerId===this.touchPointer&&(this.touchPointer=null,this.touchFlap=!1,this.touchHoldT=0,!t&&!this.touchMoved&&performance.now()-n.at<320&&(this.tapFlapT=Math.max(this.tapFlapT,.16))))}get extraFingers(){return this.touchPoints.size-(this.touchPointer===null?0:1)}update(e){if(this.tapFlapT=Math.max(0,this.tapFlapT-e),!this.touchActive)return;let t=this.touchPoints.get(this.touchPointer);if(!t)return;this.touchMoved||(this.touchHoldT+=e,this.touchHoldT>.09&&(this.touchFlap=!0));let n=t.x-t.sx,r=t.y-t.sy,i=Math.hypot(n,r);if(i>10){let t=12*e*(i-10)/i;this.mdx+=n*t,this.mdy+=r*t}}pressKey(e){this._pressed.add(e)}down(...e){for(let t of e)if(this.keys.has(t))return!0;return!1}pressed(e){return this._pressed.has(e)}endFrame(){this.mdx=0,this.mdy=0,this._pressed.clear()}get middle(){return this._pressed.has(`Mouse1`)}get flap(){return this.flapHeld||this.touchFlap||this.extraFingers>0||this.tapFlapT>0||this.down(`Space`)}get dive(){return this.diveHeld||this.touchDive||this.down(`ShiftLeft`,`ShiftRight`)}},ch=`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M12 2c4 3 5 9 1 16l-1 4-1-4C7 11 8 5 12 2z" fill="currentColor"/><path d="M12 5v15" stroke="#00000055" stroke-width="1"/></svg>`,lh=`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="1.5" fill="#fbf1dc" stroke="#8a5a2a" stroke-width="1.4"/><path d="M3.5 6.8 12 13l8.5-6.2" fill="none" stroke="#8a5a2a" stroke-width="1.4"/><circle cx="12" cy="13" r="2.2" fill="#c0392b"/></svg>`,uh=`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M12 3c2 3 3 5 0 8-3-3-2-5 0-8z" fill="#ffc15a"/><path d="M4 14h16c-1 4-4 6-8 6s-7-2-8-6z" fill="currentColor"/></svg>`,dh=[{name:`Chitwan`,at:.04},{name:`Kathmandu`,at:.36},{name:`Pokhara`,at:.66},{name:`Machapuchare`,at:.97}],fh=[-800,-3480,-6300,-9550],ph={steer:`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4 12h16M12 4v16" stroke="#ffd27a" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#fff"><animate attributeName="cx" values="12;16;12;8;12" dur="2s" repeatCount="indefinite"/></circle></svg>`,flap:`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 14 3 8M12 14l9-6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><animateTransform attributeName="transform" type="scale" values="1 1;1 -0.4;1 1" dur=".6s" additive="sum" repeatCount="indefinite"/></path></svg>`,ring:`<svg viewBox="0 0 24 24" width="100%" height="100%"><ellipse cx="12" cy="12" rx="6" ry="8" fill="none" stroke="#ffb347" stroke-width="2.2"/><circle cx="2" cy="12" r="2" fill="#fff"><animate attributeName="cx" values="0;24" dur="1.4s" repeatCount="indefinite"/></circle></svg>`,swoop:`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 3 Q10 22 21 8" fill="none" stroke="#9ff3dc" stroke-width="2.2" stroke-dasharray="4 3"/><circle r="2.2" fill="#fff"><animateMotion dur="1.5s" repeatCount="indefinite" path="M3 3 Q10 22 21 8"/></circle></svg>`,thermal:`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 22c-6 0-6-4 0-4s6-4 0-4-6-4 0-4 6-4 0-4" fill="none" stroke="#ffd27a" stroke-width="2"/></svg>`,shine:`<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="4" fill="#ffd27a"/><circle cx="12" cy="12" r="6" fill="none" stroke="#ff8fd0" stroke-width="1.6"><animate attributeName="r" values="5;11" dur="1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1s" repeatCount="indefinite"/></circle></svg>`,letter:lh},mh=`
#ui { position: fixed; inset: 0; pointer-events: none; font-family: 'Mukta', system-ui, sans-serif; color: #fff8ec; }
#ui .tr { position: absolute; right: calc(var(--u) * 2.4); top: calc(var(--u) * 2); text-align: right; text-shadow: 0 1px 6px rgba(0,0,0,.45); }
#ui .count { font-size: calc(var(--u) * 1.8); font-weight: 600; letter-spacing: .08em; display: flex; align-items: center; gap: .3em; justify-content: flex-end; }
#ui .count.f { color: #7ff0c0; } #ui .count.s { color: #ffd27a; font-size: calc(var(--u) * 1.5); margin-top: .2em; }
#ui .count span { color: #fff8ec; }
#ui .alt { position: absolute; left: calc(var(--u) * 2.4); bottom: calc(var(--u) * 2.2); font-size: calc(var(--u) * 1.1); letter-spacing: .2em; text-transform: uppercase; opacity: .7; text-shadow: 0 1px 4px rgba(0,0,0,.5); letter-spacing: .05em; }
#ui .alt b { font-weight: 600; }
#ui .stam { position: absolute; left: 50%; bottom: calc(var(--u) * 2.4); transform: translateX(-50%); display: flex; gap: calc(var(--u) * .6); }
#ui .pip { width: calc(var(--u) * 3.2); height: 3px; background: rgba(255,255,255,.22); overflow: hidden; }
#ui .pip i { display: block; height: 100%; width: 0; background: #fff8ec; }
#ui .region { position: absolute; left: 0; right: 0; top: 16vh; text-align: center; opacity: 0; transition: opacity 1.2s ease; text-shadow: 0 2px 16px rgba(0,0,0,.5); }
#ui .region.show { opacity: 1; }
#ui .region .np { font-size: calc(var(--u) * 1.05); font-weight: 600; letter-spacing: .3em; text-transform: uppercase; color: #ffd27a; }
#ui .region .en { font-family: 'Marcellus', Georgia, serif; font-size: calc(var(--u) * 3.6); letter-spacing: .12em; text-transform: uppercase; margin: .15em 0; }
#ui .region .sb { font-size: calc(var(--u) * 1.05); letter-spacing: .24em; text-transform: uppercase; opacity: .75; }
#ui .toast { position: absolute; left: 0; right: 0; bottom: 16vh; text-align: center; font-size: calc(var(--u) * 1.5); letter-spacing: .04em; opacity: 0; transition: opacity .4s ease; text-shadow: 0 1px 8px rgba(0,0,0,.6); }
#ui .toast.show { opacity: 1; }
#ui .marker { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; color: #ffd27a; font-size: calc(var(--u) * 1.3); text-shadow: 0 1px 4px rgba(0,0,0,.7); will-change: transform; }
#ui .marker .ic { font-size: calc(var(--u) * 2.4); filter: drop-shadow(0 0 6px rgba(255,190,90,.8)); }
#ui .marker .arrow { width: 0; height: 0; border-left: calc(var(--u) * .8) solid transparent; border-right: calc(var(--u) * .8) solid transparent; border-bottom: calc(var(--u) * 1.3) solid #ffd27a; margin-bottom: 2px; display: none; }
#ui .marker.edge .arrow { display: block; }
#ui .frost { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(200,225,255,0) 45%, rgba(220,236,255,.75) 100%); opacity: 0; }
#ui .flash { position: absolute; inset: 0; background: radial-gradient(circle at center, rgba(255,226,160,.55), rgba(255,200,120,0) 70%); opacity: 0; transition: opacity 1.4s ease; }
#ui .flash.on { opacity: 1; transition: opacity .08s ease; }
#ui .obj { position: absolute; left: calc(var(--u) * 2.4); top: calc(var(--u) * 2.2); max-width: calc(var(--u) * 30); padding-left: calc(var(--u) * 1.2); border-left: 1px solid rgba(255,210,122,.6); text-shadow: 0 1px 5px rgba(0,0,0,.6); }
#ui .obj .ch { font-size: calc(var(--u) * 1.0); font-weight: 600; letter-spacing: .32em; text-transform: uppercase; color: #ffd27a; }
#ui .obj .gl { font-size: calc(var(--u) * 1.5); line-height: 1.3; margin-top: .3em; }
#ui .obj .dots { display: flex; gap: calc(var(--u) * .6); margin-top: calc(var(--u) * .7); }
#ui .obj .dots i { width: calc(var(--u) * .7); height: calc(var(--u) * .7); transform: rotate(45deg); border: 1px solid rgba(255,210,122,.8); }
#ui .obj .dots i.on { background: #ffc24a; }
#ui .obj .hint { display: none; }
#ui .route { position: absolute; left: 50%; top: calc(var(--u) * 1.6); transform: translateX(-50%); width: calc(var(--u) * 46); text-shadow: 0 1px 5px rgba(0,0,0,.6); }
#ui .route .ln { position: absolute; left: 0; right: 0; top: calc(var(--u) * .45); height: 1px; background: rgba(255,255,255,.35); }
#ui .route .ln i { display: block; height: 100%; width: 0; background: #ffd27a; }
#ui .route .st { position: absolute; top: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; font-size: calc(var(--u) * .9); letter-spacing: .22em; text-transform: uppercase; white-space: nowrap; opacity: .85; }
#ui .route .st b { width: calc(var(--u) * .8); height: calc(var(--u) * .8); transform: rotate(45deg); border: 1px solid rgba(255,210,122,.9); background: rgba(10,14,24,.4); margin-bottom: .5em; }
#ui .route .st.on b { background: #ffc24a; }
#ui .route .st.home b { border-color: #ff8f7a; }
#ui .route .me { position: absolute; top: calc(var(--u) * -.25); width: calc(var(--u) * 1.2); height: calc(var(--u) * 1.2); transform: translateX(-50%); background: #fff8ec; clip-path: polygon(50% 0, 100% 100%, 50% 75%, 0 100%); }
#ui .tut { position: absolute; left: 50%; bottom: calc(var(--u) * 8.2); transform: translate(-50%, 10px); display: flex; align-items: center; gap: calc(var(--u) * .8); padding: calc(var(--u) * .5) calc(var(--u) * 1); background: none; font-size: calc(var(--u) * 1.3); letter-spacing: .16em; text-transform: uppercase; text-shadow: 0 1px 6px rgba(0,0,0,.6); opacity: 0; transition: opacity .4s ease, transform .4s ease; white-space: nowrap; }
#ui .tut.show { opacity: 1; transform: translate(-50%, 0); }
#ui .tut kbd { font-family: inherit; font-size: calc(var(--u) * 1.15); font-weight: 600; letter-spacing: .1em; padding: .15em .6em; border-radius: 3px; border: 1px solid rgba(255,248,236,.8); background: none; color: #fff8ec; animation: tutkey 1.1s ease-in-out infinite; }
#ui .tut .ic { width: calc(var(--u) * 2.4); height: calc(var(--u) * 2.4); }
@keyframes tutkey { 0%, 60%, 100% { opacity: 1; } 30% { opacity: .55; } }
#ui .tut.done { color: #9ff3c0; }
#ui .shine { position: absolute; left: calc(50% + var(--u) * 6.2); bottom: calc(var(--u) * 2.0); width: calc(var(--u) * 2.2); height: calc(var(--u) * 2.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: calc(var(--u) * 1.05); font-weight: 600; color: #3b2412; background: conic-gradient(#ffd27a var(--p, 100%), rgba(255,255,255,.18) 0); box-shadow: 0 0 0 1px rgba(255,255,255,.3) inset; }
#ui .shine.ready { box-shadow: 0 0 10px #ffd27a, 0 0 0 1px #fff inset; }
#ui .chain { position: absolute; left: 50%; top: 58%; transform: translateX(-50%); font-size: calc(var(--u) * 1.4); font-weight: 600; letter-spacing: .3em; text-transform: uppercase; color: #ffd27a; text-shadow: 0 1px 6px rgba(0,0,0,.6); opacity: 0; transition: opacity .3s ease; }
#ui .chain.show { opacity: 1; }
#ui .card { position: absolute; left: 0; right: 0; top: 30vh; text-align: center; opacity: 0; transition: opacity 1s ease; text-shadow: 0 2px 16px rgba(0,0,0,.55); }
#ui .card.show { opacity: 1; }
#ui .card .k { font-size: calc(var(--u) * 1.5); letter-spacing: .35em; text-transform: uppercase; color: #ffd27a; }
#ui .card .t { font-family: 'Marcellus', Georgia, serif; font-size: calc(var(--u) * 3.6); letter-spacing: .12em; text-transform: uppercase; margin: .2em 0; }
#ui .card .stars { font-size: calc(var(--u) * 2.8); letter-spacing: .4em; color: #ffc24a; }
#ui .card .stars .off { color: rgba(255,255,255,.25); text-shadow: none; }
#ui .card .st { font-size: calc(var(--u) * 1.2); letter-spacing: .2em; text-transform: uppercase; opacity: .8; margin-top: .6em; }
#ui .light { position: absolute; left: 50%; bottom: calc(var(--u) * 4.6); transform: translateX(-50%); display: flex; align-items: center; gap: calc(var(--u) * .7); }
#ui .light svg { font-size: calc(var(--u) * 1.6); }
#ui .light .bar { width: calc(var(--u) * 20); height: 3px; background: rgba(255,255,255,.2); overflow: hidden; }
#ui .light .bar i { display: block; height: 100%; width: 100%; background: #ffc24a; transform-origin: left; }
#ui .light.low .bar i { background: linear-gradient(90deg, #ff3b2a, #ff8a4a); }
#ui .light.low svg { animation: lowpulse .6s ease-in-out infinite alternate; }
@keyframes lowpulse { from { opacity: 1; } to { opacity: .35; } }
#ui .warn { position: absolute; left: 0; top: 0; width: calc(var(--u) * 6); height: calc(var(--u) * 6); margin: calc(var(--u) * -3) 0 0 calc(var(--u) * -3); display: none; }
#ui .warn.on { display: block; animation: lowpulse .25s ease-in-out infinite alternate; }
#ui .warn i { position: absolute; inset: 0; clip-path: polygon(50% 0, 100% 100%, 50% 72%, 0 100%); background: #ff4a3a; filter: drop-shadow(0 0 8px #ff2a1a); }
#ui .hurt { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(255,40,20,0) 50%, rgba(200,20,10,.6) 100%); opacity: 0; transition: opacity .9s ease; }
#ui .hurt.on { opacity: 1; transition: opacity .05s ease; }
#ui .dark { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(5,8,20,0) 35%, rgba(5,8,20,.85) 100%); opacity: 0; }
#ui .fade { position: absolute; inset: 0; background: #05070f; opacity: 0; transition: opacity 1s ease; display: flex; align-items: center; justify-content: center; font-family: 'Marcellus', Georgia, serif; font-size: calc(var(--u) * 3); color: #ffd27a; }
#ui .fade.on { opacity: 1; }
#ui .fps { position: absolute; left: calc(var(--u) * 1); top: calc(var(--u) * 1); font: 600 12px ui-monospace, monospace; color: #8f8; opacity: .8; }
#ui .fps.warn { color: #fd6; }
.overlay { position: fixed; inset: 0; display: flex; align-items: center; justify-content: flex-start; padding-left: 8vw; background: linear-gradient(90deg, rgba(6,9,18,.82) 0%, rgba(6,9,18,.55) 45%, rgba(6,9,18,.15) 100%); pointer-events: auto; z-index: 40; }
body:has(.overlay) .letter, body:has(.overlay) #ui .region, body:has(.overlay) #ui .tut { opacity: 0 !important; transition: none; }
.panel { min-width: calc(var(--u) * 40); max-width: min(90vw, calc(var(--u) * 62)); background: none; border: 0; padding: 0; }
.panel h2 { font-family: 'Marcellus', Georgia, serif; font-weight: 400; font-size: calc(var(--u) * 3.6); margin: 0 0 calc(var(--u) * 2.4); letter-spacing: .18em; text-transform: uppercase; }
.panel .col { display: flex; flex-direction: column; gap: calc(var(--u) * .3); align-items: flex-start; }
.panel .btn { min-width: 0; }

.row { display: flex; justify-content: space-between; align-items: center; gap: calc(var(--u) * 4); font-size: calc(var(--u) * 1.15); letter-spacing: .16em; text-transform: uppercase; min-width: calc(var(--u) * 30); padding: calc(var(--u) * .7) 0; border-bottom: 1px solid rgba(255,255,255,.1); }
.row select, .row input[type=range] { font: inherit; font-size: calc(var(--u) * 1.2); accent-color: #ffd27a; }
.row select:focus, .row input:focus { outline: none; }
.row input[type=range] { width: calc(var(--u) * 11); }
.row input[type=checkbox] { appearance: none; -webkit-appearance: none; width: calc(var(--u) * 2.6); height: calc(var(--u) * 1.3); border: 1px solid rgba(255,248,236,.5); border-radius: 99px; position: relative; cursor: pointer; margin: 0; transition: background .2s, border-color .2s; }
.row input[type=checkbox]::after { content: ''; position: absolute; top: 50%; left: 2px; width: calc(var(--u) * .9); height: calc(var(--u) * .9); border-radius: 50%; background: #fff8ec; transform: translateY(-50%); transition: left .2s; }
.row input[type=checkbox]:checked { background: rgba(255,210,122,.35); border-color: #ffd27a; }
.row input[type=checkbox]:checked::after { left: calc(100% - var(--u) * .9 - 2px); background: #ffd27a; }
.row select { cursor: pointer; letter-spacing: .1em; text-transform: uppercase; background: none; color: #fff8ec; border: 0; border-bottom: 1px solid rgba(255,210,122,.6); border-radius: 0; padding: 2px 4px; }
.row select option { background: #1a1e2e; }
.keys { font-size: calc(var(--u) * 1.3); letter-spacing: .06em; min-width: calc(var(--u) * 26); }
.keys div { display: flex; justify-content: space-between; gap: 3em; padding: .55em 0; border-bottom: 1px solid rgba(255,248,236,.12); }
.keys span { opacity: .6; text-transform: uppercase; font-size: .85em; letter-spacing: .16em; }
.keys b { font-weight: 600; }
.lead { font-size: calc(var(--u) * 1.5); opacity: .8; margin-bottom: 2.4vh; }
.ending { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 7vh; text-align: center; pointer-events: none; text-shadow: 0 2px 20px rgba(0,0,0,.55); opacity: 0; transition: opacity 2.5s ease; }
.ending.show { opacity: 1; }
.ending .np { font-size: calc(var(--u) * 1.2); font-weight: 600; letter-spacing: .5em; text-transform: uppercase; color: #ffd27a; }
.ending .en { font-family: 'Marcellus', Georgia, serif; font-size: calc(var(--u) * 4); letter-spacing: .16em; text-transform: uppercase; margin: calc(var(--u) * 1) 0; }
.ending .sb { font-size: calc(var(--u) * 1.45); max-width: 56ch; opacity: .88; line-height: 1.6; }
.ending .cr { margin-top: calc(var(--u) * 3); font-size: calc(var(--u) * 1.3); opacity: .75; letter-spacing: .1em; }

/* Shared ink, glass and brass treatment for pause, settings, and the flight HUD. */
#ui .tr { top: calc(var(--u) * 2.1); right: calc(var(--u) * 2.2); padding: calc(var(--u) * .8) calc(var(--u) * 1.1); min-width: calc(var(--u) * 13); border: 1px solid rgba(255,248,236,.17); border-radius: 4px; background: linear-gradient(145deg, rgba(14,25,36,.70), rgba(14,25,36,.34)); box-shadow: 0 8px 28px rgba(5,10,18,.16); backdrop-filter: blur(8px); }
#ui .count { font-size: calc(var(--u) * 1.45); letter-spacing: .045em; }
#ui .count.s { font-size: calc(var(--u) * 1.2); }
#ui .alt { bottom: calc(var(--u) * 2.6); padding: .45em .75em; border: 1px solid rgba(255,248,236,.14); border-radius: 3px; background: rgba(14,25,36,.43); backdrop-filter: blur(6px); font-size: calc(var(--u) * .95); letter-spacing: .1em; }
#ui .stam { bottom: calc(var(--u) * 2.8); gap: calc(var(--u) * .45); padding: calc(var(--u) * .9) calc(var(--u) * 1.1); border: 1px solid rgba(255,248,236,.14); border-radius: 4px; background: rgba(14,25,36,.42); backdrop-filter: blur(6px); }
#ui .pip { width: calc(var(--u) * 2.6); height: 4px; border-radius: 3px; }
#ui .pip i { border-radius: inherit; background: linear-gradient(90deg, #ead29c, #fff6df); }
#ui .route { top: calc(var(--u) * 1.7); width: min(calc(var(--u) * 46), 48vw); padding-top: calc(var(--u) * .25); }
#ui .route .ln { top: calc(var(--u) * .56); height: 2px; background: rgba(255,248,236,.24); }
#ui .route .ln i { background: linear-gradient(90deg, #f2c36e, #fff1c6); box-shadow: 0 0 10px rgba(244,200,121,.38); }
#ui .route .st { font-size: max(8px, calc(var(--u) * .72)); letter-spacing: .13em; color: rgba(255,248,236,.8); }
#ui .route .st b { width: calc(var(--u) * .68); height: calc(var(--u) * .68); border-radius: 1px; border-color: rgba(244,200,121,.75); }
#ui .route .st.on { color: #fff4d8; }
#ui .route .st.on b { box-shadow: 0 0 11px rgba(244,200,121,.55); }
#ui .obj { top: calc(var(--u) * 2.2); left: calc(var(--u) * 2.2); max-width: calc(var(--u) * 29); padding: calc(var(--u) * 1) calc(var(--u) * 1.2); border: 1px solid rgba(255,248,236,.15); border-left: 2px solid rgba(244,200,121,.88); border-radius: 3px; background: linear-gradient(100deg, rgba(14,25,36,.70), rgba(14,25,36,.30)); box-shadow: 0 8px 26px rgba(5,10,18,.14); backdrop-filter: blur(7px); }
#ui .obj .ch { font-size: calc(var(--u) * .78); letter-spacing: .2em; color: #f4c879; }
#ui .obj .gl { font-size: calc(var(--u) * 1.25); line-height: 1.3; }
#ui .obj .dots { margin-top: calc(var(--u) * .8); }
#ui .obj .dots i { width: calc(var(--u) * .62); height: calc(var(--u) * .62); border-color: rgba(244,200,121,.8); border-radius: 1px; }
#ui .obj .dots i.on { background: #f4c879; box-shadow: 0 0 8px rgba(244,200,121,.48); }
#ui .light { bottom: calc(var(--u) * 4.8); padding: calc(var(--u) * .6) calc(var(--u) * 1); border: 1px solid rgba(255,248,236,.14); border-radius: 99px; background: rgba(14,25,36,.47); backdrop-filter: blur(7px); }
#ui .light .bar { height: 4px; border-radius: 99px; }
#ui .light .bar i { border-radius: inherit; background: linear-gradient(90deg, #e6a650, #ffe4a0); }
#ui .shine { bottom: calc(var(--u) * 2.1); border: 2px solid rgba(255,248,236,.7); box-shadow: 0 5px 18px rgba(8,14,20,.3); }
#ui .marker .d { padding: .1em .45em; border-radius: 99px; background: rgba(14,25,36,.65); font-size: .75em; letter-spacing: .08em; backdrop-filter: blur(5px); }
#ui .tut { padding: calc(var(--u) * .6) calc(var(--u) * 1.15); border: 1px solid rgba(255,248,236,.19); border-radius: 99px; background: rgba(14,25,36,.62); box-shadow: 0 5px 22px rgba(5,10,18,.16); backdrop-filter: blur(7px); letter-spacing: .1em; }
#ui .tut kbd { border-color: rgba(244,200,121,.72); background: rgba(244,200,121,.12); color: #fff5df; border-radius: 4px; }
.overlay { justify-content: flex-start; padding: 5vh 8vw; background: radial-gradient(ellipse at 18% 50%, rgba(7,13,21,.77), rgba(7,13,21,.48) 52%, rgba(7,13,21,.16) 100%); backdrop-filter: blur(3px); }
.panel { min-width: min(calc(var(--u) * 34), 86vw); max-width: min(90vw, calc(var(--u) * 52)); padding: calc(var(--u) * 3.2) calc(var(--u) * 3.5); border: 1px solid rgba(255,248,236,.18); border-radius: 8px; background: linear-gradient(145deg, rgba(19,31,42,.91), rgba(15,23,32,.82)); box-shadow: 0 24px 80px rgba(0,0,0,.32), inset 0 1px rgba(255,255,255,.05); backdrop-filter: blur(16px); }
.panel h2 { margin-bottom: calc(var(--u) * 2); padding-bottom: calc(var(--u) * 1.2); border-bottom: 1px solid rgba(244,200,121,.38); font-size: calc(var(--u) * 2.8); letter-spacing: .12em; color: #fff6e6; }
.panel .btn { min-height: 2.2em; font-size: calc(var(--u) * 1.25); letter-spacing: .12em; }
.panel .btn::before { height: 2px; opacity: .55; }
.row { min-width: 0; gap: calc(var(--u) * 2); padding: calc(var(--u) * .8) 0; border-color: rgba(255,248,236,.1); font-size: calc(var(--u) * .95); letter-spacing: .1em; }
.row select { font-size: calc(var(--u) * 1.05); }
.keys { min-width: 0; font-size: calc(var(--u) * 1.05); }
.keys div { padding: .7em 0; border-color: rgba(255,248,236,.1); }
.keys b { color: #f4d59b; }
.lead { margin-bottom: 1.5vh; font-size: calc(var(--u) * 1.15); }
.ending { background: linear-gradient(0deg, rgba(8,14,22,.76), rgba(8,14,22,0) 72%); padding: 0 7vw 9vh; }
.ending .en { color: #fff4db; }
.ending .sb { max-width: 60ch; }
/* Touch buttons: only built in touch mode. Thumb-sized, clear of notches. */
#ui .tb { position: absolute; pointer-events: auto; touch-action: none; display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; border: 1px solid rgba(255,248,236,.35); background: rgba(14,25,36,.55); color: #fff8ec; font: 600 13px 'Mukta', system-ui, sans-serif; letter-spacing: .08em; -webkit-tap-highlight-color: transparent; }
/* Backdrop blur is costly on phone GPUs. */
body.touch * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
#ui.off .tb, #ui.off .shine { pointer-events: none !important; }
#ui .tb:active, #ui .tb.on { background: rgba(244,200,121,.45); }
#ui .tb.pause { top: calc(env(safe-area-inset-top) + 12px); left: calc(env(safe-area-inset-left) + 12px); width: 40px; height: 40px; }
#ui .tb.map { top: calc(env(safe-area-inset-top) + 12px); left: calc(env(safe-area-inset-left) + 60px); width: 40px; height: 40px; }
#ui .tb.dive { right: calc(env(safe-area-inset-right) + 20px); bottom: calc(env(safe-area-inset-bottom) + 20px); width: 76px; height: 76px; font-size: 14px; }
body.touch #ui .shine { pointer-events: auto; touch-action: none; left: auto; right: calc(env(safe-area-inset-right) + 108px); bottom: calc(env(safe-area-inset-bottom) + 28px); width: 56px; height: 56px; font-size: 16px; -webkit-tap-highlight-color: transparent; }
body.touch #ui .obj { left: calc(env(safe-area-inset-left) + 12px); }
@media (min-width: 761px) and (min-height: 561px) { body.touch #ui .obj { top: calc(env(safe-area-inset-top) + 64px); } }
body.touch #ui .tr { right: calc(env(safe-area-inset-right) + 12px); }
body.touch #ui .alt, body.touch #ui .stam { left: calc(env(safe-area-inset-left) + 12px); }
@media (max-width: 760px), (max-height: 560px) {
  #ui .route { width: 42vw; top: 2vh; }
  #ui .route .st { letter-spacing: .04em; }
  #ui .obj { top: auto; bottom: calc(var(--u) * 6.5); max-width: 42vw; }
  #ui .obj .gl { font-size: max(12px, calc(var(--u) * 1.15)); }
  #ui .tr { top: calc(var(--u) * 1); right: calc(var(--u) * 1); }
  .overlay { justify-content: center; padding: 4vh 5vw; }
  .panel { min-width: 0; width: min(100%, 540px); max-height: 88vh; overflow: auto; padding: 24px; }
  .panel h2 { font-size: 26px; }
  .row, .keys { font-size: 14px; }
  .panel .btn { font-size: 16px; }
}
@media (max-width: 460px) {
  #ui .route { top: auto; bottom: 1.4vh; width: 56vw; right: 2vw; left: auto; transform: none; }
  #ui .route .st { font-size: 7px; }
  #ui .route .st:nth-of-type(3), #ui .route .st:nth-of-type(4) { display: none; }
  #ui .obj { left: 2vw; bottom: 8vh; max-width: 54vw; }
  #ui .alt { bottom: 2vh; left: 2vw; }
  #ui .stam { bottom: 2vh; }
  #ui .light { bottom: 6vh; }
}
`,hh=class{constructor(e){let t=document.createElement(`style`);t.textContent=mh,document.head.appendChild(t),this.root=e,this.touchMode=matchMedia(`(pointer: coarse)`).matches,document.body.classList.toggle(`touch`,this.touchMode),e.innerHTML=`
      <div class="frost"></div><div class="flash"></div>
      <div class="tr"><div class="count f">${ch}<span id="hf">0</span></div><div class="count s">${uh}<span id="hs">0 / 12</span></div></div>
      <div class="alt">Alt <b id="ha">0</b> m <span style="opacity:.6">/ <b id="hc">0</b></span></div>
      <div class="stam" id="stam"></div>
      <div class="region"><div class="np dev"></div><div class="en"></div><div class="sb"></div></div>
      <div class="toast"></div>
      <div class="marker"><div class="arrow"></div><div class="ic">${uh}</div><div class="d"></div></div>
      <div class="obj"><div class="ch"></div><div class="gl"></div><div class="dots"></div><div class="hint"></div></div>
      <div class="route"><div class="ln"><i></i></div>${dh.map((e,t)=>`<div class="st${t===3?` home`:``}" style="left:${e.at*100}%"><b></b>${e.name}</div>`).join(``)}<div class="me"></div></div>
      <div class="tut"><span class="ic"></span><span class="ks"></span><span class="lb"></span></div>
      <div class="shine" title="Shine (E)">E</div>
      <div class="chain"></div>
      <div class="card"><div class="k"></div><div class="t"></div><div class="stars"></div><div class="st"></div></div>
      <div class="light"><svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M12 2c3 4 5 7 5 11a5 5 0 0 1-10 0c0-2 1-4 2-5 0 2 1 3 2 3-1-3 0-6 1-9z" fill="#ffb347"/></svg><div class="bar"><i></i></div></div>
      <div class="warn"><i></i></div><div class="hurt"></div><div class="dark"></div><div class="fade"><span>The light fades…</span></div>
      <div class="fps gone"></div>
      ${this.touchMode?`<button class="tb pause" aria-label="Pause">II</button><button class="tb map" aria-label="Map">Map</button><button class="tb dive" aria-label="Dive">Dive</button>`:``}`,this.el={f:e.querySelector(`#hf`),s:e.querySelector(`#hs`),a:e.querySelector(`#ha`),c:e.querySelector(`#hc`),stam:e.querySelector(`#stam`),region:e.querySelector(`.region`),toast:e.querySelector(`.toast`),marker:e.querySelector(`.marker`),markerD:e.querySelector(`.marker .d`),frost:e.querySelector(`.frost`),obj:e.querySelector(`.obj`),chain:e.querySelector(`.chain`),card:e.querySelector(`.card`),light:e.querySelector(`.light`),lightBar:e.querySelector(`.light .bar i`),warn:e.querySelector(`.warn`),hurt:e.querySelector(`.hurt`),dark:e.querySelector(`.dark`),fade:e.querySelector(`.fade`),routeMe:e.querySelector(`.route .me`),routeLn:e.querySelector(`.route .ln i`),routeSt:[...e.querySelectorAll(`.route .st`)],tut:e.querySelector(`.tut`),tutIc:e.querySelector(`.tut .ic`),tutKs:e.querySelector(`.tut .ks`),tutLb:e.querySelector(`.tut .lb`),shine:e.querySelector(`.shine`),pauseBtn:e.querySelector(`.tb.pause`),mapBtn:e.querySelector(`.tb.map`),diveBtn:e.querySelector(`.tb.dive`),flash:e.querySelector(`.flash`),fps:e.querySelector(`.fps`),arrow:e.querySelector(`.marker .arrow`)},this.cache={},this.pips=[],this.toastT=0,this.regionT=0,this.visible=!0}set(e,t,n){this.cache[e]!==n&&(this.cache[e]=n,t.textContent=n)}style(e,t,n,r){this.cache[e]!==r&&(this.cache[e]=r,t.style[n]=r)}show(e){this.visible!==e&&(this.visible=e,this.root.style.opacity=e?`1`:`0`,this.root.classList.toggle(`off`,!e))}setStamina(e,t){let n=Math.floor(t);if(this.pips.length!==n){this.el.stam.innerHTML=``,this.pips=[];for(let e=0;e<n;e++){let e=document.createElement(`div`);e.className=`pip`;let t=document.createElement(`i`);e.appendChild(t),this.el.stam.appendChild(e),this.pips.push(t)}this.cache.pipw=[]}for(let t=0;t<n;t++){let n=Math.max(0,Math.min(1,e-t)),r=Math.round(n*20)*5+`%`;this.cache.pipw[t]!==r&&(this.cache.pipw[t]=r,this.pips[t].style.width=r)}}route(e,t){let n=dh[0].at;if(e<=fh[0]){let t=0;for(;t<2&&e<fh[t+1];)t++;let r=Math.min(1,(fh[t]-e)/(fh[t]-fh[t+1]));n=dh[t].at+(dh[t+1].at-dh[t].at)*r}let r=(n*100).toFixed(1)+`%`;this.style(`rme`,this.el.routeMe,`left`,r),this.style(`rln`,this.el.routeLn,`width`,r),this.cache.rdone!==t&&(this.cache.rdone=t,this.el.routeSt.forEach((e,n)=>e.classList.toggle(`on`,n<t)))}prompt(e,t=!1){let n=e?e.id+(t?`+`:``):``;if(this.cache.tut===n)return;if(this.cache.tut=n,!e){this.el.tut.classList.remove(`show`);return}this.el.tutIc.innerHTML=ph[e.icon]||``;let r=this.touchMode?[...new Set(e.keys.map(e=>({Mouse:`Drag`,"W A S D":`Drag`,Space:`Tap`,"Hold Space":`Hold a 2nd finger`,Shift:`Hold Dive`,E:`Tap E`})[e]||e))]:e.keys;this.el.tutKs.innerHTML=r.map(e=>`<kbd>${e}</kbd>`).join(` `),this.el.tutLb.textContent=t?`✓ `+e.label:e.label,this.el.tut.classList.toggle(`done`,t),this.el.tut.classList.add(`show`)}setShine(e){let t=Math.round(e*20)*5;this.cache.shp!==t&&(this.cache.shp=t,this.el.shine.style.setProperty(`--p`,t+`%`)),this.cache.shr!==t>=100&&(this.cache.shr=t>=100,this.el.shine.classList.toggle(`ready`,t>=100))}toast(e,t=3){this.el.toast.textContent=e,this.el.toast.classList.add(`show`),this.toastT=t}region(e){this.cardT>0||(this.el.region.querySelector(`.np`).textContent=e.nepali,this.el.region.querySelector(`.en`).textContent=e.name,this.el.region.querySelector(`.sb`).textContent=e.sub,this.el.region.classList.add(`show`),this.regionT=4.5)}objective(e,t,n,r,i){let a=this.el.obj;this.set(`oc`,a.querySelector(`.ch`),e),this.set(`og`,a.querySelector(`.gl`),t),this.set(`oh`,a.querySelector(`.hint`),i);let o=n+`/`+r;this.cache.od!==o&&(this.cache.od=o,a.querySelector(`.dots`).innerHTML=Array.from({length:r},(e,t)=>`<i class="${t<n?`on`:``}"></i>`).join(``))}chain(e){e>=2&&(this.set(`ch`,this.el.chain,`Wind chain ×${e}`),this.el.chain.classList.add(`show`),this.chainT=1.6)}card(e,t,n,r,i=7){let a=this.el.card;a.querySelector(`.k`).textContent=e,a.querySelector(`.t`).textContent=t,a.querySelector(`.stars`).innerHTML=[0,1,2].map(e=>`<span class="${e<n?``:`off`}">★</span>`).join(``),a.querySelector(`.st`).textContent=r,a.classList.add(`show`),this.cardT=i,this.el.region.classList.remove(`show`),this.regionT=0}setLight(e,t){this.style(`lv`,this.el.light,`display`,t?`none`:`flex`),this.style(`lb`,this.el.lightBar,`transform`,`scaleX(${(Math.round(e)/100).toFixed(2)})`);let n=e<25;this.cache.low!==n&&(this.cache.low=n,this.el.light.classList.toggle(`low`,n)),this.style(`dk`,this.el.dark,`opacity`,t?`0`:Math.max(0,(35-e)/35).toFixed(2))}warnAt(e,t,n,r){this.cache.wo!==r&&(this.cache.wo=r,this.el.warn.classList.toggle(`on`,r)),r&&this.style(`wt`,this.el.warn,`transform`,`translate(${e.toFixed(0)}px, ${t.toFixed(0)}px) rotate(${n.toFixed(2)}rad)`)}hurt(){let e=this.el.hurt;e.classList.add(`on`),setTimeout(()=>e.classList.remove(`on`),140)}fade(e){this.el.fade.classList.toggle(`on`,e)}flash(){let e=this.el.flash;e.classList.add(`on`),setTimeout(()=>e.classList.remove(`on`),120)}update(e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&this.el.toast.classList.remove(`show`)),this.chainT>0&&(this.chainT-=e,this.chainT<=0&&this.el.chain.classList.remove(`show`)),this.cardT>0&&(this.cardT-=e,this.cardT<=0&&this.el.card.classList.remove(`show`)),this.regionT>0&&(this.regionT-=e,this.regionT<=0&&this.el.region.classList.remove(`show`))}markerKind(e){this.cache.mk!==e&&(this.cache.mk=e,this.el.marker.querySelector(`.ic`).innerHTML=e===`letter`?lh:uh)}marker(e,t,n,r,i,a){let o=this.el.marker;if(this.style(`mv`,o,`display`,a?`flex`:`none`),!a)return;let s=`translate(${e.toFixed(0)}px, ${t.toFixed(0)}px) translate(-50%, -50%)`;this.style(`mt`,o,`transform`,s),this.cache.edge!==r&&(this.cache.edge=r,o.classList.toggle(`edge`,r)),r&&this.style(`ma`,this.el.arrow,`transform`,`rotate(${i.toFixed(2)}rad)`),this.set(`md`,this.el.markerD,n<1e3?`${Math.round(n)} m`:`${(n/1e3).toFixed(1)} km`)}},gh=class{constructor(e){this.o=e,this.stack=[],this.layer=document.createElement(`div`),document.body.appendChild(this.layer)}isTop(){return this.stack.length<=1}_show(e,t){this.layer.innerHTML=`<div class="overlay"><div class="panel">${e}</div></div>`;let n=this.layer.querySelector(`.panel`);t(n),n.querySelectorAll(`.btn`).forEach(e=>e.addEventListener(`mouseenter`,()=>this.o.audio.ui()));let r=n.querySelector(`.btn, select, input`);r&&r.focus()}close(){this.layer.innerHTML=``,this.stack.length=0}back(){this.stack.pop();let e=this.stack.pop();e?e():this.close()}pause(){this.stack.push(()=>this.pause()),this._show(`<h2>Paused</h2><div class="col">
      <button class="btn" data-a="resume">Resume</button>
      <button class="btn" data-a="settings">Settings</button>
      <button class="btn" data-a="controls">Controls</button>
      <button class="btn" data-a="title">Title screen</button>
      <button class="btn" data-a="restart">New journey</button></div>`,e=>{e.querySelector(`[data-a=resume]`).onclick=()=>this.o.onResume(),e.querySelector(`[data-a=settings]`).onclick=()=>this.settings(),e.querySelector(`[data-a=controls]`).onclick=()=>this.controls(),e.querySelector(`[data-a=title]`).onclick=()=>this.o.onTitle();let t=e.querySelector(`[data-a=restart]`);t.onclick=()=>{if(t.dataset.armed)return this.o.onRestart();t.dataset.armed=`1`,t.textContent=`Confirm: erase progress`}})}settings(){let e=this.o.settings;this.stack.push(()=>this.settings()),this._show(`<h2>Settings</h2>
      <div class="row"><span>Graphics</span><select id="q"><option value="low">Low</option><option value="auto">Balanced</option><option value="high">High</option></select></div>
      <div class="row"><span>Calm mode</span><input id="calm" type="checkbox"></div>
      <div class="row"><span>Sensitivity</span><input id="sens" type="range" min="0.3" max="2.5" step="0.1"></div>
      <div class="row"><span>Invert Y</span><input id="inv" type="checkbox"></div>
      <div class="row"><span>Volume</span><input id="mv" type="range" min="0" max="1" step="0.05"></div>
      <div class="row"><span>Music</span><input id="mu" type="range" min="0" max="1" step="0.05"></div>
      <div class="row"><span>Effects</span><input id="fx" type="range" min="0" max="1" step="0.05"></div>
      <div class="row"><span>Show FPS</span><input id="fps" type="checkbox"></div>
      <div class="col" style="margin-top:2vh"><button class="btn" data-a="back">Back</button></div>`,t=>{let n=t.querySelector(`#q`),r=t.querySelector(`#sens`),i=t.querySelector(`#inv`),a=t.querySelector(`#mv`),o=t.querySelector(`#mu`),s=t.querySelector(`#fx`),c=t.querySelector(`#fps`),l=t.querySelector(`#calm`);n.value=e.quality,r.value=e.sensitivity,i.checked=e.invertY,a.value=e.master,o.value=e.music,s.value=e.sfx,c.checked=e.showFps,l.checked=!!e.calm;let u=()=>{Object.assign(e,{quality:n.value,sensitivity:+r.value,invertY:i.checked,master:+a.value,music:+o.value,sfx:+s.value,showFps:c.checked,calm:l.checked}),this.o.onSettings(e)};for(let e of[n,r,i,a,o,s,c,l])e.addEventListener(`input`,u);t.querySelector(`[data-a=back]`).onclick=()=>this.back()})}controls(){this.stack.push(()=>this.controls());let e=this.o.touchMode?`
      <div><span>Steer</span><b>Drag anywhere, hold to keep turning</b></div>
      <div><span>Flap</span><b>Tap</b></div>
      <div><span>Climb</span><b>Hold a still finger, or a second finger</b></div>
      <div><span>Dive / swoop</span><b>Hold Dive, let go to swoop</b></div>
      <div><span>Shine</span><b>E button</b></div>
      <div><span>Map / pause</span><b>Buttons top left</b></div>`:`
      <div><span>Steer</span><b>Mouse · WASD</b></div>
      <div><span>Flap</span><b>Space · Click</b></div>
      <div><span>Climb</span><b>Hold Space</b></div>
      <div><span>Dive</span><b>Shift · Right click</b></div>
      <div><span>Shine</span><b>E</b></div>
      <div><span>Map</span><b>M</b></div>
      <div><span>Pause</span><b>Esc</b></div>`;this._show(`<h2>Controls</h2><div class="keys">${e}</div>
      <div class="col" style="margin-top:2vh"><button class="btn" data-a="back">Back</button></div>`,e=>{e.querySelector(`[data-a=back]`).onclick=()=>this.back()})}ending(e){let t=document.createElement(`div`);t.className=`ending`,t.innerHTML=`<div class="en">Home at last</div>
      <div class="sb">Her mother was waiting beneath the fishtail peak, just as every messenger said. From the jungles of Chitwan, through Kathmandu and Pokhara, to the snows of the Annapurnas, every lamp burns again, lit by the little bird who found her way home.</div>
      <div class="cr">Danphe: Wings Over Nepal · made for OpenGame Game Jam #1</div>`,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add(`show`)),setTimeout(()=>{t.classList.remove(`show`),setTimeout(()=>t.remove(),2600),this._show(`<h2>Fly on</h2><div class="lead">Nepal is yours to explore.</div><div class="col">
        <button class="btn" data-a="go">Keep flying</button><button class="btn" data-a="title">Title screen</button></div>`,t=>{t.querySelector(`[data-a=go]`).onclick=()=>{this.close(),e()},t.querySelector(`[data-a=title]`).onclick=()=>this.o.onTitle()})},22e3)}},_h=[0,2,4,7,9],vh=class{constructor(){this.ctx=null,this.musicVol=.8,this.sfxVol=1,this.master=.9,this.chain=0,this.chainT=0}start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.out=t.createGain(),this.out.gain.value=this.master;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=3,this.out.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=this.musicVol*.55,this.music.connect(this.out),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.out),this.amb=t.createGain(),this.amb.gain.value=.7,this.amb.connect(this.out),this.verb=t.createConvolver(),this.verb.buffer=this._impulse(3.2,2.4),this.verbIn=t.createGain(),this.verbIn.gain.value=.5,this.verbIn.connect(this.verb).connect(this.out),this.noiseBuf=this._noise(2),this._wind(),this._drone(),this.nextNote=t.currentTime+2.5,this.nextAmb=t.currentTime+1,this.region=0,this.drumUntil=0,this.nextBeat=0,this.beatI=0}_impulse(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*e),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<r;e++)n[e]=(Math.random()*2-1)*(1-e/r)**t}return i}_noise(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=Math.random()*2-1;return r}_wind(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0,this.windF=e.createBiquadFilter(),this.windF.type=`bandpass`,this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=e.createGain(),this.windG.gain.value=0,t.connect(this.windF).connect(this.windG).connect(this.amb),t.start();let n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0,n.playbackRate.value=.7,this.whF=e.createBiquadFilter(),this.whF.type=`bandpass`,this.whF.frequency.value=1800,this.whF.Q.value=8,this.whG=e.createGain(),this.whG.gain.value=0,n.connect(this.whF).connect(this.whG).connect(this.amb),n.start()}_drone(){let e=this.ctx;this.root=146.83,this.droneG=e.createGain(),this.droneG.gain.value=0;let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=900,this.droneG.connect(t).connect(this.music),t.connect(this.verbIn);for(let[t,n,r]of[[.5,-3,.5],[.75,2,.35],[1,0,.3],[1.5,4,.12]]){let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=this.root*t,i.detune.value=n;let a=e.createGain();a.gain.value=r*.12,i.connect(a).connect(this.droneG),i.start()}}setVolumes(e,t,n){if(this.master=e,this.musicVol=t,this.sfxVol=n,!this.ctx)return;let r=this.ctx.currentTime;this.out.gain.setTargetAtTime(e,r,.05),this.music.gain.setTargetAtTime(t*.55,r,.05),this.sfx.gain.setTargetAtTime(n,r,.05)}update(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=n?t.speed:18;this.windG.gain.setTargetAtTime(.03+Math.min(.32,i*i*6e-5)+(this.region===3?.06:0),r,.2),this.windF.frequency.setTargetAtTime(260+i*14,r,.2);let a=n?Math.max(0,(t.speed-45)/45)*t.fold:0;if(this.whG.gain.setTargetAtTime(a*.09,r,.15),this.whF.frequency.setTargetAtTime(1400+t.speed*18,r,.15),this.droneG.gain.setTargetAtTime(.9,r,2.5),r>this.nextNote&&this._phrase(r),r>this.nextAmb&&this._ambience(r),r<this.drumUntil)for(;this.nextBeat<r+.1;)this._beat(this.nextBeat,this.beatI++),this.nextBeat+=.24;this.chainT>0&&(this.chainT-=e,this.chainT<=0&&(this.chain=0))}_flute(e,t,n,r=.12){let i=this.ctx,a=i.createOscillator();a.type=`sine`,a.frequency.value=t;let o=i.createOscillator();o.type=`triangle`,o.frequency.value=t*2;let s=i.createOscillator();s.frequency.value=5.2;let c=i.createGain();c.gain.value=0,s.connect(c),c.connect(a.frequency),c.connect(o.frequency),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(t*.012,e+n*.6);let l=i.createGain();l.gain.value=0;let u=i.createGain();u.gain.value=.12,a.connect(l),o.connect(u).connect(l);let d=i.createBufferSource();d.buffer=this.noiseBuf;let f=i.createBiquadFilter();f.type=`bandpass`,f.frequency.value=t*2,f.Q.value=3;let p=i.createGain();p.gain.value=.25,d.connect(f).connect(p).connect(l),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.09),l.gain.setValueAtTime(r,e+n*.7),l.gain.exponentialRampToValueAtTime(8e-4,e+n+.25),l.connect(this.music),l.connect(this.verbIn),a.start(e),o.start(e),s.start(e),d.start(e,Math.random());let m=e+n+.3;a.stop(m),o.stop(m),s.stop(m),d.stop(m)}_phrase(e){let t=3+Math.floor(Math.random()*5),n=Math.floor(Math.random()*5)+5,r=e;for(let e=0;e<t;e++){n+=Math.random()<.5?-1:1,Math.random()<.2&&(n+=Math.random()<.5?-2:2),n=Math.max(3,Math.min(11,n)),e===t-1&&(n=Math.random()<.6?5:7);let i=Math.floor(n/5),a=_h[n%5]+12*i,o=this.root*2**(a/12),s=e===t-1?1.6+Math.random():.35+Math.random()*.5;this._flute(r,o,s),r+=s+(Math.random()<.2?.2:.04)}this.nextNote=r+4+Math.random()*7}_ambience(e){let t=this.ctx;if(this.region===0||this.region===2){let n=2+Math.floor(Math.random()*4),r=2400+Math.random()*2200;for(let i=0;i<n;i++){let n=e+i*(.08+Math.random()*.06),a=t.createOscillator();a.type=`sine`,a.frequency.setValueAtTime(r,n),a.frequency.exponentialRampToValueAtTime(r*(.7+Math.random()*.8),n+.07);let o=t.createGain();o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.025,n+.01),o.gain.exponentialRampToValueAtTime(5e-4,n+.09);let s=t.createStereoPanner();s.pan.value=Math.random()*1.6-.8,a.connect(o).connect(s).connect(this.amb),a.start(n),a.stop(n+.12)}this.nextAmb=e+1.5+Math.random()*4}else this.region===1?(this.bell(e,.035,520+Math.random()*300),this.nextAmb=e+5+Math.random()*7):this.nextAmb=e+6}bell(e,t=.1,n=880){let r=this.ctx;for(let[i,a,o]of[[1,1,2.2],[2.76,.45,1.2],[5.4,.25,.6],[8.9,.1,.3]]){let s=r.createOscillator();s.type=`sine`,s.frequency.value=n*i;let c=r.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(t*a,e+.005),c.gain.exponentialRampToValueAtTime(1e-4,e+o),s.connect(c),c.connect(this.sfx),c.connect(this.verbIn),s.start(e),s.stop(e+o+.05)}}bowl(e,t=.22,n=220){let r=this.ctx;for(let[i,a,o,s]of[[1,1,7,1.3],[2.72,.6,5,2.1],[5.15,.3,3,3.3],[8.2,.12,1.8,0]]){let c=r.createOscillator();c.type=`sine`,c.frequency.value=n*i;let l=r.createOscillator();l.type=`sine`,l.frequency.value=n*i+s;let u=r.createGain();u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(t*a*.5,e+.02),u.gain.exponentialRampToValueAtTime(1e-4,e+o),c.connect(u),l.connect(u),u.connect(this.sfx),u.connect(this.verbIn),c.start(e),l.start(e),c.stop(e+o),l.stop(e+o)}}_beat(e,t){let n=`D.tD.tD.t.Dtt.t`[t%15],r=this.ctx;if(n===`D`){let t=r.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(70,e+.25);let n=r.createGain();n.gain.setValueAtTime(.35,e),n.gain.exponentialRampToValueAtTime(.001,e+.4),t.connect(n).connect(this.music),t.start(e),t.stop(e+.45)}else if(n===`t`){let t=r.createBufferSource();t.buffer=this.noiseBuf;let n=r.createBiquadFilter();n.type=`bandpass`,n.frequency.value=900,n.Q.value=1.5;let i=r.createGain();i.gain.setValueAtTime(.25,e),i.gain.exponentialRampToValueAtTime(.001,e+.12);let a=r.createOscillator();a.frequency.value=420;let o=r.createGain();o.gain.setValueAtTime(.12,e),o.gain.exponentialRampToValueAtTime(.001,e+.1),t.connect(n).connect(i).connect(this.music),a.connect(o).connect(this.music),t.start(e,Math.random()),t.stop(e+.15),a.start(e),a.stop(e+.12)}}flap(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(1200,t),r.frequency.exponentialRampToValueAtTime(300,t+.25);let i=e.createGain();i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.32,t+.04),i.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(r).connect(i).connect(this.sfx),n.start(t,Math.random()),n.stop(t+.32)}feather(){if(!this.ctx)return;let e=this.ctx.currentTime,t=5+this.chain%8,n=_h[t%5]+12*Math.floor(t/5);this.bell(e,.11,this.root*2*2**(n/12)),this.chain++,this.chainT=4}ring(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=3+Math.min(e,12),r=_h[n%5]+12*Math.floor(n/5),i=this.root*2**(r/12);this.bell(t,.09,i),this.bell(t+.07,.05,i*1.5);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;let o=this.ctx.createBiquadFilter();o.type=`bandpass`,o.Q.value=.8,o.frequency.setValueAtTime(600,t),o.frequency.exponentialRampToValueAtTime(2400,t+.35);let s=this.ctx.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.16,t+.05),s.gain.exponentialRampToValueAtTime(.001,t+.5),a.connect(o).connect(s).connect(this.sfx),a.start(t,Math.random()),a.stop(t+.52)}swoop(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuf;let i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=1.2,i.frequency.setValueAtTime(300,n),i.frequency.exponentialRampToValueAtTime(1800+1400*e,n+.5);let a=t.createGain();a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.3,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+.7),r.connect(i).connect(a).connect(this.sfx),r.start(n,Math.random()),r.stop(n+.72)}shine(){if(!this.ctx)return;let e=this.ctx.currentTime;[0,2,4,7].forEach((t,n)=>{let r=_h[t%5]+12*Math.floor(t/5);this.bell(e+n*.07,.08,this.root*2*2**(r/12))})}screech(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime;for(let[n,r]of[[0,2900],[.32,2600]]){let i=e.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(r,t+n),i.frequency.exponentialRampToValueAtTime(1300,t+n+.45);let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=2200,a.Q.value=3;let o=e.createGain();o.gain.setValueAtTime(0,t+n),o.gain.linearRampToValueAtTime(.09,t+n+.04),o.gain.exponentialRampToValueAtTime(.001,t+n+.5),i.connect(a).connect(o).connect(this.sfx),i.start(t+n),i.stop(t+n+.52)}}gust(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type=`bandpass`,r.Q.value=.6,r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(1400,t+1.2),r.frequency.exponentialRampToValueAtTime(400,t+3);let i=e.createGain();i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.3,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+3.2),n.connect(r).connect(i).connect(this.sfx),n.start(t,Math.random()),n.stop(t+3.3)}hurt(){if(!this.ctx)return;let e=this.ctx.currentTime;this.bump(),this.bell(e+.02,.06,this.root*1.06),this.bell(e+.02,.06,this.root)}fadeOut(){this.ctx&&this.bowl(this.ctx.currentTime,.25,this.root*.5)}shrine(e=!1){if(!this.ctx)return;let t=this.ctx.currentTime;this.bowl(t,e?.32:.24,this.root*.75),this.bowl(t+.6,.12,this.root*1.5),this.drumUntil=t+(e?14:7.7),this.nextBeat=Math.max(this.nextBeat,t+.9),this.beatI=0;let n=t+1.2;for(let t of e?[5,6,7,8,9,10]:[5,7,9,10]){let e=_h[t%5]+12*Math.floor(t/5);this._flute(n,this.root*2**(e/12),.42,.14),n+=.42}this.nextNote=Math.max(this.nextNote,n+3)}bump(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(45,t+.2);let r=e.createGain();r.gain.setValueAtTime(.4,t),r.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(r).connect(this.sfx),n.start(t),n.stop(t+.32)}splash(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=1500;let i=e.createGain();i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.35),n.connect(r).connect(i).connect(this.sfx),n.start(t,Math.random()),n.stop(t+.4)}ui(){this.ctx&&this.bell(this.ctx.currentTime,.04,1320)}};function yh(e,t,n=30){let r=-1e9;for(let i=-n;i<=n;i+=n/2)for(let a=-n;a<=n;a+=n/2)r=Math.max(r,q(e+i,t+a));return r}function bh(){let e=[zf.x,zf.z,-1];for(let t=zf.x-600;t<=zf.x+600;t+=20)for(let n=zf.z-500;n<=zf.z+500;n+=20){let r=q(t,n);r>e[2]&&(e=[t,n,r])}return e}var xh={chaitya:{s:4.2,top:9},pagoda:{s:2.6,top:36},stupa:{s:5.5,top:76},"stupa-small":{s:4,top:22}},Sh=[{name:`Sauraha chaitya, Chitwan`,x:300,z:-800,kind:`chaitya`},{name:`Peace stupa, Lumbini`,x:K.lumbini.x+40,z:K.lumbini.z-160,kind:`stupa-small`},{name:`Devghat, where rivers meet`,x:-410,z:-2110,kind:`pagoda`},{name:`Swayambhunath`,x:K.swayambhu.x,z:K.swayambhu.z,kind:`stupa-small`},{name:`Kathmandu Durbar Square`,x:K.ktm.x,z:K.ktm.z,kind:`pagoda`},{name:`Boudhanath`,x:K.boudha.x,z:K.boudha.z,kind:`stupa`},{name:`Gorkha Durbar`,x:K.gorkha.x,z:K.gorkha.z,kind:`pagoda`},{name:`Manakamana`,x:K.manakamana.x,z:K.manakamana.z,kind:`pagoda`},{name:`Tal Barahi, Phewa Lake`,x:G.x,z:G.z,kind:`pagoda`},{name:`Ghandruk gompa`,x:K.ghandruk.x,z:K.ghandruk.z,kind:`gompa`},{name:`Glacier lake`,x:-150,z:-8250,kind:`chorten`},{name:`Sanctuary gate`,x:-950,z:-8750,kind:`chorten`}];function Ch(){let e=Of(2026),t=Sh.map((e,t)=>{let n=yh(e.x,e.z),r=xh[e.kind]?xh[e.kind].top:{gompa:14,chorten:9}[e.kind];return{...e,id:t,region:Af(e.z),ground:n,ringY:n+r+16,radius:950}}),[n,r,i]=bh(),a={name:`The summit`,x:n,z:r,kind:`summit`,id:12,region:3,ground:i,ringY:i+30,radius:2e4,final:!0},o=[],s=(e,t,n,r=45)=>o.push({x:e,z:t,r,base:q(e,t),top:q(e,t)+n,lift:14+n/110});s(-100,-150,380),s(-600,-650,420),s(-700,-1550,480),s(-80,-2800,620),s(560,-3300,650),s(150,-3950,650),s(650,-4400,700),s(420,-5300,750),s(-250,-5900,800),s(-430,-6680,900),s(-780,-7300,1300),s(-600,-8e3,1500),s(-450,-8600,1900,55),s(-1e3,-9150,2100,60),s(n-160,r+260,Math.max(600,4500-q(n-160,r+260)),70);let c=[],l=[{x:0,z:100},...t.map(e=>({x:e.x,z:e.z})),{x:n,z:r}];for(let t=0;t<l.length-1;t++){let n=l[t],r=l[t+1],i=(n.x+r.x)/2+(e()-.5)*700,a=(n.z+r.z)/2+(e()-.5)*300,o=t===l.length-2?4:6;for(let e=0;e<o;e++){let s=.18+e/(o-1)*.64,l=(1-s)*(1-s)*n.x+2*(1-s)*s*i+s*s*r.x,u=(1-s)*(1-s)*n.z+2*(1-s)*s*a+s*s*r.z,d=Math.max(yh(l,u,20),0);c.push({x:l,z:u,y:d+28+Math.sin(e*1.3+t)*12})}}for(let e of o)for(let t=0;t<3;t++){let n=t*2.1;c.push({x:e.x+Math.cos(n)*e.r*.5,z:e.z+Math.sin(n)*e.r*.5,y:e.base+60+(e.top-e.base-60)*((t+1)/3.4)})}return c.forEach((e,t)=>{e.id=t,e.region=Af(e.z)}),{shrines:t,summit:a,thermals:o,feathers:c}}function wh(e,t,n){if(n)return 5200;let r=430+e*24+t*120;return t>=9?Math.max(r,4800):r}var Th=[2285706,0xff8a3a,5930495,0xb46bff,3133664];function Eh(){let e=new bo;e.moveTo(0,-1.6),e.bezierCurveTo(.55,-.9,.7,.6,.12,1.7),e.quadraticCurveTo(0,1.9,-.12,1.7),e.bezierCurveTo(-.7,.6,-.55,-.9,0,-1.6);let t=new cs(e,6),n=new os(.09,3.4);n.translate(0,-.1,.01);let r=t.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++){let n=(t.attributes.position.getY(e)+1.6)/3.4;i[e*3]=.55+.45*n,i[e*3+1]=.55+.45*n,i[e*3+2]=.55+.45*n}t.setAttribute(`color`,new kr(i,3));let a=new Float32Array(n.attributes.position.count*3).fill(1.6);n.setAttribute(`color`,new kr(a,3)),t.deleteAttribute(`uv`),n.deleteAttribute(`uv`);let o=new Ur,s=[...t.attributes.position.array,...n.attributes.position.array],c=[...t.attributes.normal.array,...n.attributes.normal.array],l=[...i,...a],u=[...t.index.array,...Array.from(n.index.array,e=>e+r)];return o.setAttribute(`position`,new H(s,3)),o.setAttribute(`normal`,new H(c,3)),o.setAttribute(`color`,new H(l,3)),o.setIndex(u),o.scale(1.5,1.5,1.5),o}var Dh=class{constructor(e,t){this.list=t,this.collected=new Uint8Array(t.length);let n=new xi({vertexColors:!0,side:2,fog:!1});n.onBeforeCompile=e=>{e.uniforms.uTime=ff.uTime,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float ph = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.07;
          float a = uTime * 2.2 + ph;
          float ca = cos(a), sa = sin(a);
          transformed = vec3(ca * transformed.x + sa * transformed.z, transformed.y, -sa * transformed.x + ca * transformed.z);
          transformed.y += sin(uTime * 1.7 + ph) * 0.8;
        }`)},n.customProgramCacheKey=()=>`feather`,this.mesh=new aa(Eh(),n,t.length);let r=new B,i=new V;t.forEach((e,t)=>{r.makeTranslation(e.x,e.y,e.z),this.mesh.setMatrixAt(t,r),i.setHex(Th[t%Th.length]).multiplyScalar(1.6),this.mesh.setColorAt(t,i)}),this.mesh.frustumCulled=!1,this.mesh.name=`feathers`,e.add(this.mesh);let a=new Ur,o=new Float32Array(t.length*3),s=new Float32Array(t.length*3);t.forEach((e,t)=>{o[t*3]=e.x,o[t*3+1]=e.y,o[t*3+2]=e.z,i.setHex(Th[t%Th.length]),s[t*3]=i.r,s[t*3+1]=i.g,s[t*3+2]=i.b}),a.setAttribute(`position`,new kr(o,3)),a.setAttribute(`color`,new kr(s,3)),this.haloPos=a.attributes.position;let c=new xs({uniforms:{uTex:{value:xf()},uTime:ff.uTime,uScale:{value:600}},vertexShader:`
        uniform float uTime; uniform float uScale;
        varying vec3 vC; varying float vA;
        void main() {
          vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float d = -mv.z;
          gl_PointSize = clamp(uScale * 14.0 / max(d, 1.0), 2.0, 160.0) * (0.85 + 0.15 * sin(uTime * 3.0 + position.x));
          vA = (1.0 - smoothstep(900.0, 1800.0, d));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; varying vec3 vC; varying float vA;
        void main() { float a = texture2D(uTex, gl_PointCoord).a * vA; gl_FragColor = vec4(vC * a * 1.4, 1.0); }`,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2});this.halo=new ja(a,c),this.halo.frustumCulled=!1,this.halo.renderOrder=6,e.add(this.halo)}setPointScale(e){this.halo.material.uniforms.uScale.value=e}markCollected(e){if(this.collected[e])return;this.collected[e]=1;let t=new B().makeScale(0,0,0);this.mesh.setMatrixAt(e,t),this.mesh.instanceMatrix.needsUpdate=!0,this.haloPos.setY(e,-99999),this.haloPos.needsUpdate=!0}check(e,t=8){let n=t*t;for(let t=0;t<this.list.length;t++){if(this.collected[t])continue;let r=this.list[t],i=r.x-e.x,a=(r.y-e.y)*.6,o=r.z-e.z;if(i*i+a*a+o*o<n)return t}return-1}color(e){return Th[e%Th.length]}};function Oh(e,t){let n=new V(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new kr(i,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function kh(e,t,n,r,i,a,o){let s=new Ra(e,t,n);return s.translate(r,i+t/2,a),Oh(s,o)}function Ah(e,t,n,r,i,a,o,s=12){let c=new Ba(e,t,n,s);return c.translate(r,i+n/2,a),Oh(c,o)}function jh(e,t,n,r,i,a=1){let o=new us(e,16,8,0,Math.PI*2,0,Math.PI/2);return o.scale(1,a,1),o.translate(t,n,r),Oh(o,i)}function Mh(e,t,n,r,i,a){let o=new Va(e*.72,t,4,1);return o.rotateY(Math.PI/4),o.translate(n,r+t/2,i),Oh(o,a)}var Nh=0xece6d8,Ph=0xa8a196,Fh=0xe0a83a,Ih=0xa4553a,Lh=5977124,Rh=8003362,zh=1842216,Bh=0xc8763a,Vh=7236198;function Hh(e=1,t=!1){let n=t?Ph:Nh;return[kh(6*e,1.2*e,6*e,0,0,0,t?9406589:n),kh(4.6*e,+e,4.6*e,0,1.2*e,0,n),jh(2.2*e,0,2.2*e,0,n,.9),kh(1.3*e,1.1*e,1.3*e,0,4.1*e,0,Fh),Ah(.1*e,.75*e,3.2*e,0,5.2*e,0,Fh,8),Ah(.55*e,.55*e,.15*e,0,8.3*e,0,Fh,8)]}function Uh(e=1){let t=[kh(16*e,1.5*e,16*e,0,0,0,Ih),kh(13*e,1.5*e,13*e,0,1.5*e,0,Ih),kh(9*e,6*e,9*e,0,3*e,0,Ih)],n=9*e,r=14*e;for(let i=0;i<3;i++)t.push(Mh(r,3.2*e,0,n,0,i===2?Fh:Lh)),i<2&&t.push(kh(r*.5,3.4*e,r*.5,0,n+1.8*e,0,Ih)),n+=5.2*e,r*=.7;return t.push(Ah(.1*e,.6*e,3*e,0,n-2.4*e,0,Fh,8)),t}function Wh(e=1){let t=[kh(70*e,3*e,70*e,0,0,0,Nh),kh(58*e,3*e,58*e,0,3*e,0,Nh),kh(46*e,3*e,46*e,0,6*e,0,Nh),Ah(24*e,24*e,2*e,0,9*e,0,Nh,24),jh(23.5*e,0,11*e,0,Nh,.62),kh(8*e,6*e,8*e,0,24.5*e,0,Fh)];for(let n=0;n<4;n++){let r=n*Math.PI/2,i=Math.sin(r),a=Math.cos(r),o=Math.cos(r),s=-Math.sin(r);for(let n of[-1,1]){let c=new us(1,8,6);c.scale(1.25*e,.55*e,.25*e),c.rotateY(r),c.translate(i*4.05*e+o*n*1.8*e,27.6*e,a*4.05*e+s*n*1.8*e),t.push(Oh(c,zh));let l=new Ra(2.6*e,.3*e,.2*e);l.rotateY(r),l.translate(i*4.08*e+o*n*1.8*e,28.8*e,a*4.08*e+s*n*1.8*e),t.push(Oh(l,zh))}let c=new Ra(.4*e,1.6*e,.2*e);c.rotateY(r),c.translate(i*4.08*e,26.1*e,a*4.08*e),t.push(Oh(c,zh))}for(let n=0;n<13;n++){let r=(3.6-n*.22)*e;t.push(Ah(r,r,.75*e,0,(30.5+n*.8)*e,0,Fh,4))}return t.push(Ah(2.2*e,2.6*e,.6*e,0,41*e,0,Fh,10)),t.push(Ah(.05*e,.6*e,3.5*e,0,41.6*e,0,Fh,8)),t}function Gh(e=1){return[kh(26*e,2*e,18*e,0,0,0,Ph),kh(22*e,10*e,14*e,0,2*e,0,Nh),kh(22.4*e,1.6*e,14.4*e,0,12*e,0,Rh),kh(23*e,.5*e,15*e,0,13.6*e,0,Lh),kh(10*e,3.5*e,7*e,0,14.1*e,0,Nh),Mh(11*e,3*e,0,17.6*e,0,Fh),kh(2*e,2.5*e,.3*e,-6*e,6*e,7.05*e,zh),kh(2*e,2.5*e,.3*e,0,6*e,7.05*e,zh),kh(2*e,2.5*e,.3*e,6*e,6*e,7.05*e,zh),kh(3*e,4.5*e,.3*e,0,2*e,7.05*e,Rh)]}function Kh(e=1){return[kh(7*e,2*e,7*e,0,0,0,Vh),kh(5*e,2*e,5*e,0,2*e,0,Nh),jh(2.4*e,0,4*e,0,Nh,1.1),kh(1.2*e,+e,1.2*e,0,6.4*e,0,Bh),Ah(.1*e,.6*e,2.8*e,0,7.4*e,0,Fh,8)]}function qh(e=1){let t=[];for(let n=0;n<6;n++)t.push(kh((3-n*.4)*e,.9*e,(2.6-n*.35)*e,n%2*.2,n*.85*e,0,n%2?Vh:Ph));return t}function Jh(e,t,n,r,i=0){for(let a of e)a.rotateY(i),a.translate(t,n,r);return e}var Yh=11,Xh=12;function Zh(e){if(xh[e.kind])return[];switch(e.kind){case`pagoda`:return Uh(1);case`stupa`:return Wh(1);case`stupa-small`:return Wh(.45);case`gompa`:return Gh(1);case`chorten`:return Kh(1.2);case`summit`:return qh(1.5);default:return Hh(1.1,e.region>=3)}}function Qh(){let e=[new ds(Yh,.75,8,56),new ds(9.3,.22,5,56)];for(let t=0;t<Xh;t++){let n=t/Xh*Math.PI*2,r=new us(.85,8,5,0,Math.PI*2,Math.PI*.45,Math.PI*.55);r.scale(1,.7,1),r.rotateX(Math.PI/2),r.translate(Math.cos(n)*11.2,Math.sin(n)*11.2,.55),e.push(r);let i=new us(.42,6,4),a=(t+.5)/Xh*Math.PI*2;i.translate(Math.cos(a)*9.3,Math.sin(a)*9.3,0),e.push(i)}for(let t of e)t.deleteAttribute(`uv`);return lp(e.map(e=>e.index?e.toNonIndexed():e))}var $h=class{constructor(e,t){this.list=t,this.lit=new Uint8Array(t.length),this.wave=t.map(()=>({r:0,target:0,growing:0}));let n=[];for(let e of t){let t=Zh(e);Jh(t,e.x,e.ground-.6,e.z,e.id*1.7%Math.PI),n.push(...t)}let r=lp(n.length?n:[new Ur]);this.structures=new Ni(r,yf(new Es({vertexColors:!0}))),this.structures.matrixAutoUpdate=!1,this.structures.name=`shrine-structures`,e.add(this.structures);let i=new Es({color:0xffffff,emissive:6961152});i.onBeforeCompile=e=>{e.uniforms.uTime=ff.uTime,e.vertexShader=`
      uniform float uTime;
      // The ring always turns to face the bird (never edge-on) and slowly spins about its own axis.
      vec3 ringRot(vec3 v, vec3 c) {
        float sp = uTime * 0.35 + c.x * 0.01; float cs = cos(sp), sn = sin(sp);
        v = vec3(cs * v.x - sn * v.y, sn * v.x + cs * v.y, v.z);
        float yaw = atan(cameraPosition.x - c.x, cameraPosition.z - c.z); float cy = cos(yaw), sy = sin(yaw);
        return vec3(cy * v.x + sy * v.z, v.y, -sy * v.x + cy * v.z);
      }
    `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        objectNormal = ringRot(objectNormal, instanceMatrix[3].xyz);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed = ringRot(transformed, instanceMatrix[3].xyz);`)},i.customProgramCacheKey=()=>`ring2`,this.rings=new aa(Qh(),i,t.length);let a=new B,o=new V;t.forEach((e,t)=>{a.makeTranslation(e.x,e.ringY,e.z),this.rings.setMatrixAt(t,a),this.rings.setColorAt(t,o.setRGB(1,.62,.16))}),this.rings.frustumCulled=!1,e.add(this.rings);let s=t.length*Xh,c=new Float32Array(s*3),l=new Float32Array(s),u=new Float32Array(s);t.forEach((e,t)=>{for(let n=0;n<Xh;n++){let r=t*Xh+n;c[r*3]=e.x,c[r*3+1]=e.ringY,c[r*3+2]=e.z,l[r]=n/Xh*Math.PI*2}});let d=new Ur;d.setAttribute(`position`,new kr(c,3)),d.setAttribute(`aAng`,new kr(l,1)),d.setAttribute(`aLit`,new kr(u,1)),this.flameLit=d.attributes.aLit,this.flames=new ja(d,new xs({uniforms:{uTime:ff.uTime,uTex:{value:xf()},uScale:{value:600}},vertexShader:`
        uniform float uTime; uniform float uScale; attribute float aAng; attribute float aLit;
        varying float vLit; varying float vFlick;
        void main() {
          float sp = uTime * 0.35 + position.x * 0.01;
          vec3 local = vec3(cos(aAng + sp) * ${11.2.toFixed(1)}, sin(aAng + sp) * ${11.2.toFixed(1)}, 0.9);
          float yaw = atan(cameraPosition.x - position.x, cameraPosition.z - position.z); float cy = cos(yaw), sy = sin(yaw);
          local = vec3(cy * local.x + sy * local.z, local.y, -sy * local.x + cy * local.z);
          vec4 mv = modelViewMatrix * vec4(position + local, 1.0);
          vLit = aLit;
          vFlick = 0.8 + 0.2 * sin(uTime * 13.0 + aAng * 7.0);
          gl_PointSize = clamp(uScale * (22.0 + 40.0 * aLit) / max(-mv.z, 1.0), 1.5, 120.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; varying float vLit; varying float vFlick;
        void main() {
          float a = texture2D(uTex, gl_PointCoord).a;
          vec3 col = mix(vec3(0.9, 0.5, 0.16) * (0.5 + 0.5 * vFlick), vec3(1.6, 0.85, 0.3) * vFlick, vLit);
          gl_FragColor = vec4(col * a, 1.0);
        }`,transparent:!0,depthWrite:!1,blending:2})),this.flames.frustumCulled=!1,this.flames.renderOrder=7,e.add(this.flames);let f=new os(1,1,1,24);f.translate(0,.5,0);let p=new Nc;p.index=f.index,p.attributes.position=f.attributes.position,p.attributes.uv=f.attributes.uv;let m=new Float32Array(t.length*4);t.forEach((e,t)=>{m[t*4]=e.x,m[t*4+1]=e.ringY+Yh+1.5,m[t*4+2]=e.z,m[t*4+3]=1}),p.setAttribute(`aB`,new Zi(m,4)),p.instanceCount=t.length,this.beaconAttr=p.attributes.aB,this.beacons=new Ni(p,new xs({uniforms:{uTime:ff.uTime,uVis:{value:1}},vertexShader:`
        attribute vec4 aB; varying vec2 vUv; varying float vOn; varying float vNear;
        void main() {
          vUv = uv; vOn = aB.w;
          float dc = distance(cameraPosition.xz, aB.xz);
          vNear = smoothstep(30.0, 160.0, dc);
          vec3 side = normalize(vec3(cameraPosition.z - aB.z, 0.0, -(cameraPosition.x - aB.x)) + 1e-4);
          float w = 30.0 + dc * 0.015;
          vec3 wp = aB.xyz + side * position.x * w + vec3(0.0, position.y * 900.0, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,fragmentShader:`
        uniform float uTime; uniform float uVis; varying vec2 vUv; varying float vOn; varying float vNear;
        void main() {
          float x = (vUv.x - 0.5) * 2.0, y = vUv.y;
          float core = exp(-x * x * 26.0), glow = exp(-x * x * 3.5);
          float bands = 0.75 + 0.25 * sin(y * 46.0 - uTime * 2.6) * sin(y * 13.0 - uTime * 1.1 + 1.7);
          float v = smoothstep(0.0, 0.025, y) * pow(1.0 - y, 2.2);
          float a = (core * 0.55 + glow * 0.45 * bands) * v * uVis * vOn * vNear;
          vec3 col = mix(vec3(1.0, 0.5, 0.1), vec3(1.0, 0.8, 0.45), core);
          gl_FragColor = vec4(col * a, 1.0);
        }`,transparent:!0,depthWrite:!1,side:2,blending:2})),this.beacons.frustumCulled=!1,this.beacons.renderOrder=8,e.add(this.beacons);let h=t.length*28,g=new Float32Array(h*3),_=new Float32Array(h*2);t.forEach((e,t)=>{for(let n=0;n<28;n++){let r=t*28+n;g.set([e.x,e.ringY,e.z],r*3),_[r*2]=n/28,_[r*2+1]=t}});let v=new Ur;v.setAttribute(`position`,new kr(g,3)),v.setAttribute(`aD`,new kr(_,2)),this.sparks=new ja(v,new xs({uniforms:{uTime:ff.uTime,uTex:{value:xf()},uScale:this.flames.material.uniforms.uScale,uOn:{value:new Float32Array(16).fill(1)}},vertexShader:`
        uniform float uTime; uniform float uScale; uniform float uOn[16]; attribute vec2 aD; varying float vA;
        void main() {
          float f = fract(aD.x + uTime * 0.07);
          float ang = aD.x * 37.0 + uTime * 0.8;
          float r = 3.0 + 6.0 * f;
          vec3 p = position + vec3(cos(ang) * r, ${13 .toFixed(1)} + f * 160.0, sin(ang) * r);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          int idx = int(aD.y + 0.5);
          float on = 0.0; for (int i = 0; i < 16; i++) if (i == idx) on = uOn[i];
          vA = on * sin(f * 3.14159) * (1.0 - smoothstep(1400.0, 2200.0, -mv.z));
          gl_PointSize = clamp(uScale * 30.0 / max(-mv.z, 1.0), 1.0, 30.0) * on;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; varying float vA;
        void main() { float a = texture2D(uTex, gl_PointCoord).a * vA; gl_FragColor = vec4(vec3(1.0, 0.78, 0.4) * a, 1.0); }`,transparent:!0,depthWrite:!1,blending:2})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=8,e.add(this.sparks)}setPointScale(e){this.flames.material.uniforms.uScale.value=e}setVisible(e,t){this.beaconAttr.setW(e,t&&!this.lit[e]?1:0),this.beaconAttr.needsUpdate=!0,this.sparks.material.uniforms.uOn.value[e]=t&&!this.lit[e]?1:0;let n=new B,r=this.list[e];t?n.makeTranslation(r.x,r.ringY,r.z):n.makeScale(0,0,0),this.rings.setMatrixAt(e,n),this.rings.instanceMatrix.needsUpdate=!0,this.hidden=this.hidden||new Set,t?this.hidden.delete(e):this.hidden.add(e)}light(e,t=!1){if(this.lit[e])return;this.lit[e]=1;for(let t=0;t<Xh;t++)this.flameLit.setX(e*Xh+t,1);this.flameLit.needsUpdate=!0,this.beaconAttr.setW(e,0),this.beaconAttr.needsUpdate=!0,this.sparks.material.uniforms.uOn.value[e]=0,this.rings.setColorAt(e,new V(1.5,1,.35)),this.rings.instanceColor.needsUpdate=!0;let n=this.wave[e];n.target=this.list[e].radius,t?n.r=n.target:n.growing=1}expand(e,t,n=!1){let r=this.wave[e];r.target=Math.max(r.target,t),n?r.r=r.target:r.growing=1}check(e){for(let t=0;t<this.list.length;t++){if(this.lit[t]||this.hidden&&this.hidden.has(t))continue;let n=this.list[t],r=n.x-e.x,i=n.ringY-e.y,a=n.z-e.z;if(r*r+i*i+a*a<196)return t}return-1}update(e){for(let t=0;t<this.list.length;t++){let n=this.wave[t],r=this.list[t];n.r<n.target&&(n.r=Math.min(n.target,n.r+e*(120+n.r*.9)),n.r>=n.target&&(n.growing=0));let i=ff.uShrines.value[t],a=n.growing&&n.r<n.target?1:0;(i.x!==r.x||i.y!==r.z||i.z!==n.r||i.w!==a)&&i.set(r.x,r.z,n.r,a)}}},eg=new URL(`heritage-atlas-DQfkIys5.jpg`,import.meta.url).href,tg=(e,t,n=2,r={})=>({tile:e,tint:new V(t),tex:n,...r}),J={brick:tg(0,0xffffff,2.4),roof:tg(1,0xffffff,2.6),stone:tg(2,0xffffff,2.6),plaza:tg(3,0xffffff,3.2),plaster:tg(4,0xffffff,3),gold:tg(5,0xffffff,1.6),goldRoof:tg(5,0xffe2a0,1.8),dome:tg(6,0xffffff,0,{ru:6,rv:1}),eyes:tg(7,0xffffff,0,{ru:1,rv:1}),window:tg(8,0xffffff,0,{ru:1,rv:1}),thatch:tg(9,0xffffff,2.2),wood:tg(10,0xd8b38a,1.4),darkWood:tg(10,6964786,1.4),plank:tg(10,0xf0cc98,1.2),bamboo:tg(9,0xe8d0a0,1.2),bark:tg(11,0xffffff,1.6),hide:tg(12,0xffffff,1.4),hideFold:tg(12,9078144,1),horn:tg(13,2762274),eye:tg(13,1052688),white:tg(13,0xffffff),rock:tg(14,0xffffff,4),mossy:tg(14,0xb8c8a0,3),cable:tg(13,3814448),pot:tg(1,0xd08060,1),glow:tg(13,0xffb050),leaf:tg(13,5208626),leafDark:tg(13,3496488),rhodoRed:tg(13,0xc8283a),rhodoPink:tg(13,0xe882a8),palm:tg(13,6130228)},ng=e=>tg(15,e,0,{ru:1,rv:1}),rg=(e,t)=>({...e,tint:new V(t)}),ig=new R,ag=new R,og=new z,sg=class{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.T=[],this.F=[],this.m=new B,this.stack=[],this.flutter=0}push(e=0,t=0,n=0,r=0,i=1,a=0,o=0){this.stack.push(this.m.clone());let s=new Gt().setFromEuler(new wn(a,r,o,`YXZ`)),c=typeof i==`number`?new R(i,i,i):new R(...i);return this.m.multiply(new B().compose(new R(e,t,n),s,c)),this}pop(){return this.m=this.stack.pop(),this}get vertexCount(){return this.P.length/3}add(e,t,n=[1,1],r=null){let i=e.index?e.toNonIndexed():e;i.attributes.normal||i.computeVertexNormals();let a=r?this.m.clone().multiply(r):this.m;og.getNormalMatrix(a);let o=i.attributes.position,s=i.attributes.normal,c=i.attributes.uv,l=t.tint;for(let e=0;e<o.count;e++)ig.fromBufferAttribute(o,e).applyMatrix4(a),ag.fromBufferAttribute(s,e).applyMatrix3(og).normalize(),this.P.push(ig.x,ig.y,ig.z),this.N.push(ag.x,ag.y,ag.z),this.UV.push(c?c.getX(e)*n[0]:0,c?c.getY(e)*n[1]:0),this.C.push(l.r,l.g,l.b),this.T.push(t.tile),this.F.push(this.flutter);return i!==e&&i.dispose(),this}_rep(e,t,n){if(e.ru)return[e.ru,e.rv];let r=e.tex||1;return[Math.max(t/r,.25),Math.max(n/r,.25)]}box(e,t,n,r,i=0,a=0,o=0,s=0,c=0,l=0){let u=new Ra(e,t,n),d=u.attributes.uv,f=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++){let[t,n]=r.ru?[1,1]:f[e],[i,a]=this._rep(r,t,n);for(let t=0;t<4;t++){let n=e*4+t;d.setXY(n,d.getX(n)*i,d.getY(n)*a)}}let p=new B().compose(new R(i,a,o),new Gt().setFromEuler(new wn(s,c,l,`YXZ`)),new R(1,1,1));return this.add(u,r,[1,1],p),u.dispose(),this}cyl(e,t,n,r,i,a=0,o=0,s=0,c=0,l=0,u=0){let d=new Ba(e/2,t/2,n,r,1,!1),f=Math.PI*Math.max(e,t),[p,m]=this._rep(i,f,n),h=new B().compose(new R(a,o,s),new Gt().setFromEuler(new wn(c,l,u,`YXZ`)),new R(1,1,1));return this.add(d,i,[p,m],h),d.dispose(),this}sphere(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1,l=1){let u=e/2,d=new us(u,Math.max(6,t),Math.max(4,Math.round(t/2)),0,Math.PI*2,0,Math.PI*o),[f,p]=this._rep(n,Math.PI*e,Math.PI*u*o),m=new B().compose(new R(r,i,a),new Gt,new R(s,c,l));return this.add(d,n,[f,p],m),d.dispose(),this}plane(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0,l=!0){let u=new os(e,t);u.rotateY(Math.PI);let[d,f]=this._rep(n,e,t),p=new B().compose(new R(r,i,a),new Gt().setFromEuler(new wn(o,s,c,`YXZ`)),new R(1,1,1));return this.add(u,n,[d,f],p),l&&(u.rotateY(Math.PI),this.add(u,n,[d,f],p)),u.dispose(),this}tube(e,t,n,r,i=null){if(e.length<2)return this;if(!i){let i=new fs(new Qa(e,!1,`centripetal`),Math.max(1,e.length-1),t,n,!1),a=0;for(let t=1;t<e.length;t++)a+=e[t].distanceTo(e[t-1]);return this.add(i,r,this._rep(r,2*Math.PI*t,a).reverse()),i.dispose(),this}for(let t=0;t<e.length-1;t++){let a=e[t],o=e[t+1],s=a.distanceTo(o),c=new Ba(i(t+1),i(t),s,n);c.translate(0,s/2,0);let l=new Gt().setFromUnitVectors(new R(0,1,0),ig.copy(o).sub(a).normalize());this.add(c,r,[1,1],new B().compose(a.clone(),l,new R(1,1,1))),c.dispose()}return this}loft(e,t,n=!0){let r=e[0].length,i=[],a=[],o=(e,t,n)=>{i.push(e.x,e.y,e.z),a.push(t,n)};for(let t=0;t<e.length-1;t++)for(let n=0;n<r;n++){let i=(n+1)%r,a=e[t][n],s=e[t][i],c=e[t+1][n],l=e[t+1][i],u=n/r,d=(n+1)/r,f=t/(e.length-1),p=(t+1)/(e.length-1);o(a,u,f),o(c,u,p),o(s,d,f),o(s,d,f),o(c,u,p),o(l,d,p)}if(n)for(let[t,n]of[[0,!0],[e.length-1,!1]]){let i=e[t],a=i.reduce((e,t)=>e.add(t),new R).multiplyScalar(1/r);for(let e=0;e<r;e++){let t=i[e],s=i[(e+1)%r];n?(o(a,.5,.5),o(s,0,0),o(t,1,0)):(o(a,.5,.5),o(t,0,0),o(s,1,0))}}let s=new Ur;return s.setAttribute(`position`,new H(i,3)),s.setAttribute(`uv`,new H(a,2)),s.computeVertexNormals(),this.add(s,t,[2,2]),s.dispose(),this}pagodaRoof(e,t,n,r,i,a,o,s=0,c=5){let l=[],u=[],d=(o,c,l)=>{let u=(1-l)**1.38,d=n+(e-n)*u,f=r+(t-r)*u,p=Math.max(0,Math.hypot(o,c)-.85)*a*(1-l)*Math.min(e,t)*.45;return[o*d*.5,l*i+p+s,c*f*.5]},f=[(e,t)=>d(-1+e*2,-1,t),(e,t)=>d(1,-1+e*2,t),(e,t)=>d(1-e*2,1,t),(e,t)=>d(-1,1-e*2,t)],p=Math.hypot(i,(e-n)/2),[m,h]=this._rep(o,e,p);for(let e of f)for(let t=0;t<c;t++)for(let n=0;n<c;n++){let r=[[n,t],[n,t+1],[n+1,t],[n+1,t],[n,t+1],[n+1,t+1]];for(let[t,n]of r)l.push(...e(t/c,n/c)),u.push(t/c*m,(1-n/c)*h)}let g=l.length;for(let e=0;e<g;e+=9){l.push(l[e],l[e+1]-.14,l[e+2],l[e+6],l[e+7]-.14,l[e+8],l[e+3],l[e+4]-.14,l[e+5]);let t=e/3*2;u.push(u[t],u[t+1],u[t+4],u[t+5],u[t+2],u[t+3])}let _=new Ur;return _.setAttribute(`position`,new H(l,3)),_.setAttribute(`uv`,new H(u,2)),_.computeVertexNormals(),this.add(_,o),_.dispose(),n>.3&&r>.3&&this.box(n,.08,r,o,0,s+i,0),this}geometry(){let e=new Ur;return e.setAttribute(`position`,new H(this.P,3)),e.setAttribute(`normal`,new H(this.N,3)),e.setAttribute(`uv`,new H(this.UV,2)),e.setAttribute(`color`,new H(this.C,3)),e.setAttribute(`aTile`,new H(this.T,1)),this.F.some(e=>e>0)&&e.setAttribute(`aFlut`,new H(this.F,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},cg=null;function lg(){return cg||(cg=new uc().load(eg),cg.colorSpace=Qe,cg.wrapS=cg.wrapT=d,cg.anisotropy=2,cg)}var ug=`
  {
    vec2 cuv = fract(vMapUv);
    float tile = floor(vTile + 0.5);
    vec2 cell = vec2(mod(tile, 4.0), 3.0 - floor(tile / 4.0));
    vec2 auv = (cell + 0.025 + cuv * 0.95) * 0.25;
    vec2 gx = dFdx(vMapUv) * 0.2375, gy = dFdy(vMapUv) * 0.2375;
    vec4 sampledDiffuseColor = textureGrad(map, auv, gx, gy);
    diffuseColor *= sampledDiffuseColor;
  }`;function dg({flutter:e=!1}={}){return yf(new Es({vertexColors:!0,map:lg(),side:e?2:0}),{keyExtra:e?`atlasF`:`atlas`,extraVertHead:`
attribute float aTile; varying float vTile;
`+(e?`attribute float aFlut;
`:``),extraVert:`vTile = aTile;
`+(e?`
      { float w = aFlut; float ph = uTime * 4.2 + position.x * 0.7 + position.z * 0.5;
        transformed.x += w * (0.45 + 0.35 * sin(ph));
        transformed.z += w * 0.35 * cos(ph * 1.3);
        transformed.y += w * 0.18 * sin(ph * 0.7); }`:``),fragHead:`
varying float vTile;
`,mapFrag:ug})}var fg=(e,t,n)=>new R(e,t,n),pg=[2976708,0xf6f4ec,0xd13d2e,3313490,0xebb834];function mg(e,t=J.plaster){e.box(1.5,.35,1.5,t,0,.175,0),e.box(1.15,.55,1.15,t,0,.62,0),e.box(1.3,.14,1.3,t,0,.94,0),e.sphere(.92,12,t,0,.98,0,.62),e.box(.32,.24,.32,J.gold,0,1.46,0),e.cyl(0,.36,.55,8,J.gold,0,1.85,0)}function hg(e,t,n,r,i,a=.42,o=0){let s=t.clone().lerp(n,.5);s.y-=r;let c=e=>{let r=1-e;return fg(r*r*t.x+2*r*e*s.x+e*e*n.x,r*r*t.y+2*r*e*s.y+e*e*n.y,r*r*t.z+2*r*e*s.z+e*e*n.z)};if(!e.lod){let t=[];for(let e=0;e<=10;e++)t.push(c(e/10));e.tube(t,a/.42*.03,3,J.cable)}let l=Math.atan2(n.x-t.x,n.z-t.z)+Math.PI/2;for(let t=1;t<i;t++){let n=c(t/i);e.flutter=1,e.plane(a*.8,a,ng(pg[(t+o)%5]),n.x,n.y-a*.55,n.z,0,l,0,!1),e.flutter=0}}function gg(e,t=null){e.box(16.5,3,16.5,J.stone,0,-1.45,0);for(let t of[{w:14.8,h:.9,y:.45},{w:12.2,h:.85,y:1.32},{w:9.8,h:.78,y:2.13}])e.box(t.w,t.h,t.w,J.plaster,0,t.y,0),e.box(t.w+.24,.12,t.w+.24,J.stone,0,t.y+t.h*.5,0);if(!e.lod){for(let t=0;t<4;t++){e.push(0,0,0,t*Math.PI/2);for(let t=0;t<8;t++)e.box(2.3,.32,.52,J.stone,0,.16+t*.3,-7.6+t*.38);for(let t of[-1.25,1.25])e.box(.24,1,3.2,J.plaster,t,1.15,-6.3,-.65);e.pop()}for(let t of[-5.4,5.4])for(let n of[-5.4,5.4])e.push(t,.9,n,0,.92),mg(e),e.pop()}e.sphere(9.3,e.lod?16:32,J.dome,0,2.45,0,.56,1,.96,1),e.cyl(9.56,9.76,.38,e.lod?16:32,J.plaster,0,2.66,0),e.box(2.32,1.55,2.32,J.gold,0,7.45,0);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.plane(2.34,1.54,J.eyes,Math.sin(n)*1.18,7.45,-Math.cos(n)*1.18,0,-n,0,!1)}e.box(2.68,.24,2.68,J.gold,0,8.28,0);for(let t=0;t<13;t+=e.lod?2:1){let n=2.48*(1-t/12*.62);e.cyl(n*.92,n,e.lod?.55:.28,e.lod?8:16,J.gold,0,8.52+t*.265,0)}if(e.cyl(1.9,2.3,.26,20,J.gold,0,12.1,0),e.cyl(0,.64,1.35,12,J.gold,0,12.88,0),e.sphere(.48,10,J.gold,0,13.55,0),t&&!e.lod)for(let n=0;n<8;n++){let r=n/8*Math.PI*2+Math.PI/8,i=Math.cos(r)*8.4,a=Math.sin(r)*8.4;e.cyl(.12,.18,3.2,6,J.darkWood,i,2.4,a),t.m.copy(e.m),hg(t,fg(Math.cos(r)*.5,11.75,Math.sin(r)*.5),fg(i,3.9,a),1.85,20,.42,n)}}function _g(e,{tiers:t=3,goldRoof:n=!1,plinthSteps:r=4,baseWidth:i=6.2}={}){let a=n?J.goldRoof:J.roof;e.box(i+3.4,3.2,i+3.4,J.stone,0,-1.6,0);let o=0;for(let t=0;t<r;t++){let n=i+2.8-t*.82,r=.56;e.box(n,r,n,J.brick,0,o+r*.5,0),e.box(n+.14,.1,n+.14,J.stone,0,o+r,0),o+=r}if(!e.lod){let t=n?4:2,a=r*2;for(let n=0;n<t;n++){e.push(0,0,0,n*Math.PI/2);for(let t=0;t<a;t++)e.box(1.85,.28,.42,J.stone,0,.14+o/a*t,-(i*.5+1.55-t*.22));if(n===0)for(let t of[-1.25,1.25])e.box(.55,.55,.55,J.stone,t,.28,-(i*.5+1.7)),e.sphere(.6,8,J.stone,t,.72,-(i*.5+1.7));e.pop()}}let s=i*.72;for(let n=0;n<t;n++){let t=s*.74**n,r=n===0?2.55:1.75*.88**(n-1);if(e.box(t,r,t,J.brick,0,o+r*.5,0),n===0&&!e.lod){let n=t*.5+.52;for(let i=0;i<4;i++){e.push(0,0,0,i*Math.PI/2);for(let t=0;t<4;t++)e.box(.22,r,.22,J.darkWood,-n+t/3*n*2,o+r*.5,-n);e.box(n*2+.3,.26,.28,J.darkWood,0,o+r-.14,-n),e.box(1.35,1.85,.16,J.darkWood,0,o+.92,-(t*.5+.05)),e.plane(.95,1.45,J.glow,0,o+.85,-(t*.5+.15),0,0,0,!1),e.pop()}}let i=t*(n===0?1.82:1.76),c=t*.72,l=1.48*.88**n;if(!e.lod)for(let i=0;i<4;i++){e.push(0,0,0,i*Math.PI/2);let a=n===0?4:3;for(let n=0;n<a;n++)e.box(.11,1.25,.14,J.darkWood,((n+.5)/a-.5)*t*.85,o+r-.32,-(t*.5+.45),-.62);e.pop()}if(e.pagodaRoof(i,i,c,c,l,.28,a,o+r-.28,e.lod?2:5),!e.lod)for(let t of[-1,1])for(let n of[-1,1])e.cyl(0,.22,.24,6,J.gold,t*i*.48,o+r-.18,n*i*.48);o+=r+l*.58}return e.cyl(.9,1.3,.45,12,J.gold,0,o+.48,0),e.cyl(0,.72,1.45,12,J.gold,0,o+1.4,0),e.sphere(.4,10,J.gold,0,o+2.15,0),o+2.4}function vg(e,{width:t=5.4,depth:n=4.2,stories:r=3,whiteUpper:i=!1,hasBalcony:a=!0,hasAwning:o=!1,awningColor:s=0xe2cca3}={}){let c=2.05,l=r*c;e.box(t+.36,3.6,n+.36,J.stone,0,-1.75,0),e.box(t+.24,.24,n+.24,J.stone,0,.12,0);for(let a=0;a<r;a++){let o=i&&a>=r-1?J.plaster:J.brick;e.box(t,c,n,o,0,a*c+c*.5,0),e.box(t+.18,.14,n+.18,J.darkWood,0,(a+1)*c,0)}if(e.lod)for(let i=1;i<r;i++)e.plane(t*.7,1,{...J.window,ru:3,rv:1},0,i*c+c*.52,-(n*.5+.03),0,0,0,!1);else{let i=Math.max(5,Math.floor(t*1.45));for(let r=0;r<i;r++)e.box(.12,.14,n+.85,J.darkWood,-t*.46+r/(i-1)*t*.92,l-.12,0);e.box(1.15,1.65,.24,J.darkWood,0,.85,-(n*.5+.05)),e.box(1.65,.2,.36,J.darkWood,0,1.72,-(n*.5+.12));for(let r of[-t*.35,-t*.14,t*.14,t*.35])e.box(.2,1.9,.28,J.darkWood,r,c*.5,-(n*.5+.12));for(let i=1;i<r;i++){let o=i*c+c*.52;if(a&&i===r-1){let r=t*.74;e.box(r,1.32,.68,J.darkWood,0,o-.05,-(n*.5+.32)),e.box(r+.34,.16,.88,J.darkWood,0,o-.74,-(n*.5+.38)),e.box(r+.38,.18,.92,J.darkWood,0,o+.66,-(n*.5+.4)),e.plane(r-.22,1.02,{...J.window,ru:3,rv:1},0,o,-(n*.5+.67),0,0,0,!1);for(let t of[-r*.18,r*.18])e.box(.11,1.15,.16,J.darkWood,t,o,-(n*.5+.68));for(let t of[-r*.32,r*.32])e.cyl(.22,.16,.22,7,J.pot,t,o-.56,-(n*.5+.72))}else for(let r of[-1,1])for(let i of[-t*.24,t*.24])e.box(1.16,1.08,.22,J.darkWood,i,o,r*(n*.5+.08)),e.box(1.4,.13,.36,J.darkWood,i,o-.56,r*(n*.5+.14)),e.box(1.48,.15,.38,J.darkWood,i,o+.58,r*(n*.5+.15)),e.plane(.88,.82,J.window,i,o,r*(n*.5+.2),0,r>0?Math.PI:0,0,!1)}}if(e.pagodaRoof(t+1.45,n+1.45,t*.55,.25,1.65,.09,J.roof,l-.05,e.lod?1:4),e.box(t*.58,.22,.32,J.darkWood,0,l+1.61,0),o&&!e.lod){let r=t*.52,i=-(n*.5+.95);e.box(r,.06,1.65,{...J.white,tint:new V(s)},t*.15,2.05,i,-.28);for(let n of[t*.15-r*.45,t*.15+r*.45])e.cyl(.1,.1,1.9,6,J.darkWood,n,.95,i-.72);e.box(r*.85,.72,.78,J.wood,t*.15,.36,i-.15),[0xe08b2c,0xcc422d,8235068].forEach((n,r)=>e.cyl(.48,.36,.22,8,{...J.white,tint:new V(n)},t*.15+(r-1)*.62,.82,i-.18))}return l+1.8}function yg(e,t,n=0){let r=1.15,i=3.1;for(let r of[0,t]){let t=r?n:0;e.box(2.9499999999999997,2.8,1.3,J.stone,0,t-1.2,r);for(let n of[-1,1])e.box(.28,i,.28,J.darkWood,n*1.165,t+i*.5-.1,r);e.box(2.8,.22,.24,J.darkWood,0,t+i-.35,r)}let a=Math.floor(t*(e.lod?.5:2.2));for(let i=0;i<=a;i++){let o=i/a;e.box(2.05,.18,e.lod?t/a+.05:.38,J.plank,0,-Math.sin(o*Math.PI)*r+n*o,o*t)}for(let i of[-1,1]){let a=i*1.145,o=[],s=[];for(let e=0;e<=16;e++){let i=e/16,c=Math.sin(i*Math.PI);o.push(fg(a,2.75-c*1.9+n*i,i*t)),s.push(fg(a,1.05-c*r+n*i,i*t))}if(e.tube(o,.055,4,J.cable),!e.lod){e.tube(s,.035,3,J.cable);for(let i=1;i<14;i++){let o=i/14,s=Math.sin(o*Math.PI),c=2.75-s*1.9+n*o,l=-s*r+n*o,u=Math.max(.4,c-l);e.cyl(.045,.045,u,3,J.cable,a,l+u*.5,o*t)}}}}function bg(e){let t=1.65,n=3.8;for(let r of[-1.71,0,n*.45])for(let n of[-3.2*.45,3.2*.45])e.cyl(.22,.26,3.25,6,J.darkWood,r,t*.5-.8,n);if(e.box(4.3,.18,4.300000000000001,J.wood,0,t,-.3),e.box(3.5,2,2.8000000000000003,J.bamboo,0,2.7,.15),e.box(.85,1.45,.12,J.darkWood,0,2.4299999999999997,-1.28),e.push(0,0,-.1),e.pagodaRoof(5.3,5,n*.58,.25,1.9,.04,J.thatch,3.55,e.lod?1:3),e.pop(),!e.lod){for(let n of[-.32,.32])e.cyl(.09,.09,2.1,5,J.darkWood,n,t*.48,-2.7,.45);for(let t=0;t<5;t++)e.cyl(.07,.07,.68,5,J.wood,0,.25+t*.34,-(2.98-t*.15),0,0,Math.PI/2);e.box(.75,.62,.75,J.wood,n*.55,.31,-.96)}}function xg(e,t){let n=1.25,r=.88;for(let i of[-1,1])for(let a of[-1,1])e.tube([fg(i*n,-.8,a*n),fg(i*r,t,a*r)],.1,5,J.darkWood);if(!e.lod)for(let r of[.35,.68]){let i=t*r,a=n+-.37*r;for(let t=0;t<4;t++){let n=t*Math.PI/2;e.box(a*2,.1,.1,J.wood,Math.sin(n)*a,i,Math.cos(n)*a,0,n)}}e.box(2.3,.18,2.3,J.wood,0,t,0);for(let n of[-1.05,1.05])for(let r of[-1.05,1.05])e.box(.11,1.85,.11,J.darkWood,n,t+.92,r);if(!e.lod)for(let n=0;n<4;n++){let r=n*Math.PI/2;e.box(2.2,.09,.09,J.darkWood,Math.sin(r)*1.05,t+.9,Math.cos(r)*1.05,0,r)}e.cyl(0,3.8,1.25,4,J.thatch,0,t+2.35,0,0,Math.PI/4)}function Sg(e){e.box(5.2,1.8,5.2,J.stone,0,-.3,0),e.box(4.4,.7,4.4,J.plaster,0,.95,0),e.box(3.4,.65,3.4,J.plaster,0,1.6,0),e.sphere(2.9,18,J.plaster,0,1.92,0,.56),e.box(.85,.6,.85,J.gold,0,3.5,0),e.cyl(0,.9,1.75,10,J.gold,0,4.65,0)}function Cg(e){e.cyl(.16,.26,1.6,6,J.stone,0,.8,0),e.box(.34,.38,.34,J.glow,0,1.78,0),e.cyl(0,.68,.26,4,J.darkWood,0,2.08,0,0,Math.PI/4)}function wg(e){e.box(2.8,.9,2.8,J.stone,0,.45,0);for(let t of[-1.05,1.05])for(let n of[-1.05,1.05])e.box(.18,1.9,.18,J.darkWood,t,1.85,n);e.sphere(.95,10,J.stone,0,1.45,0,1,.95,1.35,.85),e.pagodaRoof(3.4,3.4,.6,.6,1.15,.22,J.roof,2.7,e.lod?2:4),e.cyl(0,.32,.55,8,J.gold,0,4.05,0)}function Tg(e,t,n,r){let i=Math.max(5,Math.round(t*(e.lod?1:3.4)));for(let a=0;a<i;a++){let o=a/i;e.box(n,t/i+.18,r/i+.2,J.stone,0,o*t+t/i*.5,-(.5-o)*r)}for(let i of[-n*.5-.2,n*.5+.2])e.box(.36,t+.9,r+.4,J.stone,i,t*.5,0)}function Eg(e,t,n,r,i,a){let o=new is(n*.55,1),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=1+.18*Math.sin(s.getX(e)*5.1+s.getZ(e)*3.7)*Math.cos(s.getY(e)*4.3);s.setXYZ(e,s.getX(e)*t,s.getY(e)*t*.82,s.getZ(e)*t)}o.computeVertexNormals();let c=o.attributes.normal;for(let e=0;e<c.count;e++)Dg.set(s.getX(e),s.getY(e)+n*.35,s.getZ(e)).normalize(),c.setXYZ(e,Dg.x,Dg.y,Dg.z);e.add(o,t,[1,1],new B().makeTranslation(r,i,a)),o.dispose()}var Dg=new R;function Og(e){e.cyl(1.3,2.3,3.8,10,J.bark,0,1.85,0),[[-2.2,4.1,-.7,3.6],[2.3,4.3,.5,3.8],[.1,5.2,-.1,4.2],[-.6,4.2,2,3.3],[1,4,-2.1,3.2],[-2.8,3.6,1.3,2.8],[2.7,3.7,-1.4,2.9]].forEach(([t,n,r,i],a)=>{if(Eg(e,a%2?J.leaf:J.leafDark,i*1.25,t,n+.9,r),!e.lod)for(let o=0;o<3;o++){let s=a*1.6+o*2.1;e.cyl(.07,.11,3.6,4,J.bark,t+Math.cos(s)*i*.34,n-1.5,r+Math.sin(s)*i*.34)}})}function kg(e,t,n){let r=n?.75:2.1;n||e.cyl(.28,.48,2.1,6,J.bark,0,1,0);let i=t?J.rhodoPink:J.rhodoRed;Eg(e,i,2.6,0,r+.55,0),Eg(e,J.leafDark,2,-.85,r+.2,.45),Eg(e,i,2,.85,r+.3,-.35)}function Ag(e){let t=0,n=0;for(let r=0;r<7;r++)e.cyl(.72-r*.06,.84-r*.06,.9,6,J.bark,t,n+.44,0,0,0,-.075*(r+1)),t+=Math.sin(.075*(r+1))*.88,n+=Math.cos(.075*(r+1))*.88;let r=rg(J.white,7122488),i=rg(J.white,9225290);if(e.sphere(1.3,8,rg(J.white,5937200),t,n+.1,0),!e.lod)for(let r=0;r<3;r++)e.sphere(.42,6,rg(J.white,8016424),t+Math.cos(r*2.1)*.4,n-.35,Math.sin(r*2.1)*.4);for(let a=0;a<9;a++)e.push(t,n+.2,0,a/9*Math.PI*2+a%2*.2),e.box(.95,.12,1.6,r,0,.24,.76,-.3),e.box(.8,.1,1.8,i,0,-.1,2.2,.7),e.pop()}function jg(e){let t=[[-1.48,1.24,.14,.16,0],[-1.34,1.32,.44,.42,.06],[-1.08,1.38,.68,.64,.12],[-.78,1.36,.74,.72,.08],[-.32,1.3,.84,.8,.02],[.24,1.34,.82,.82,.08],[.68,1.44,.76,.84,.18],[.98,1.38,.62,.68,.12],[1.22,1.3,.44,.48,.04]],n=e.lod?8:16,r=t.map(([e,t,r,i,a])=>{let o=[];for(let s=0;s<n;s++){let c=s/n*Math.PI*2,l=Math.cos(c),u=Math.sin(c);o.push(fg(e,t+l*i+(l>0?a*l:0),u*r*(l>0?.92:1.04)))}return o});if(e.loft(r,J.hide),!e.lod)for(let[t,n,r,i]of[[.86,1.34,.66,.66],[.36,1.32,.81,.82],[-.64,1.32,.74,.75]]){let a=new ds(r,.045,4,18);a.rotateY(Math.PI/2),a.scale(1,1.04,i/r),e.add(a,J.hideFold,[1,1],new B().makeTranslation(t,n,0)),a.dispose()}e.push(1.12,1.28,0);let i=[[0,.04,.42,.44],[.24,.02,.4,.42],[.52,-.1,.33,.34],[.82,-.22,.25,.26],[1.06,-.32,.2,.2],[1.18,-.38,.11,.12]],a=e.lod?6:12;if(e.loft(i.map(([e,t,n,r])=>{let i=[];for(let o=0;o<a;o++){let s=o/a*Math.PI*2;i.push(fg(e,t+Math.cos(s)*r,Math.sin(s)*n))}return i}),J.hide),e.tube([fg(.84,-.02,0),fg(.92,.18,0),fg(.91,.38,0),fg(.86,.56,0)],.1,6,J.horn,e=>[.115,.085,.05,.015][e]??.01),!e.lod)for(let t of[-1,1])e.cyl(.14,.08,.34,6,J.hideFold,.12,.42,t*.28,t*.38,0,-.18),e.sphere(.09,6,J.eye,.48,-.04,t*.32);e.pop();for(let t of[{x:.64,z:-.44,f:1},{x:.64,z:.44,f:1},{x:-.84,z:-.44,f:0},{x:-.84,z:.44,f:0}])e.cyl(.46,.34,.68,e.lod?6:10,J.hide,t.x,.82,t.z,0,0,t.f?.08:-.14),e.cyl(.32,.3,.56,e.lod?6:10,J.hideFold,t.x+(t.f?.04:-.05),.34,t.z),e.lod||e.cyl(.32,.38,.14,8,J.horn,t.x+(t.f?.05:-.04),.07,t.z);e.lod||e.cyl(.08,.04,.58,5,J.hideFold,-1.52,.96,0,0,0,.26)}function Mg(e){e.box(4.2,4.6,2.4,J.mossy,0,0,0),e.box(.65,.45,1.9,J.stone,.4,.8,-1.4,0,-.2)}function Ng(e){if(e.box(17,1.6,13,J.brick,0,.3,0),e.box(14,5.2,10.5,J.plaster,0,3.7,0),e.box(14.6,.4,11.1,J.white,0,6.4,0),e.box(4.6,3.2,4.6,J.plaster,0,8.2,0),e.cyl(0,3.4,3.2,4,J.plaster,0,11.4,0,0,Math.PI/4),e.cyl(.12,.5,1.6,8,J.gold,0,13.6,0),!e.lod)for(let t of[-4.5,0,4.5])e.box(1.4,2.4,.2,J.darkWood,t,2.3,-5.3)}function Pg(e){e.box(2.4,.5,2.4,J.stone,0,.25,0),e.cyl(.62,.8,7.5,10,J.stone,0,4.2,0),e.cyl(1,.7,.6,10,J.stone,0,8.2,0)}function Fg(e,t,n){e.box(t+1.6,.6,n+1.6,J.stone,0,.1,0),e.box(t,.3,n,rg(J.white,4161420),0,.3,0)}function Ig(e){if(e.box(8.5,1.6,8.5,J.stone,0,.8,0),e.box(7,3.2,7,J.stone,0,3.2,0),!e.lod)for(let[t,n]of[[-3.2,-3.2],[3.2,-3.2],[-3.2,3.2],[3.2,3.2]])e.box(1.4,2.4,1.4,J.stone,t,6,n),e.cyl(0,1.3,1.3,4,J.stone,t,7.8,n,0,Math.PI/4);e.box(5.2,2.6,5.2,J.stone,0,6.1,0);for(let t=0;t<4;t++)e.box(4.4-t*.9,1.4,4.4-t*.9,J.stone,0,8.1+t*1.4,0);e.cyl(0,1.6,3.4,8,J.stone,0,15.2,0),e.cyl(.1,.45,1.8,8,J.gold,0,17.6,0)}function Lg(e,{width:t=5.6,depth:n=4.4}={}){let r=3.25,i=2.25,a=.42,o=rg(J.stone,0xa4a9ad),s=rg(J.stone,7568e3),c=rg(J.darkWood,7754811);e.box(t+.65,.58,n+.65,J.stone,0,-.18,0),e.box(t,r,n,J.stone,0,r*.5,0);let l=new Ur;l.setAttribute(`position`,new H([-t/2,r,-n/2-.015,0,5.5,-n/2-.015,t/2,r,-n/2-.015,-t/2,r,n/2+.015,t/2,r,n/2+.015,0,5.5,n/2+.015],3)),l.setAttribute(`uv`,new H([0,0,.5,1,1,0,0,0,1,0,.5,1],2)),l.computeVertexNormals(),e.add(l,J.stone,[1,1]),l.dispose();for(let i of[-t/2+.12,t/2-.12])for(let t of[-n/2+.12,n/2-.12])e.box(.18,r,.18,c,i,r/2,t);if(e.box(t+.18,.18,n+.18,c,0,.18,0),e.box(t+.18,.2,n+.18,c,0,3.13,0),!e.lod){let r=-n/2-.13;e.box(1.12,2.12,.16,c,0,1.12,r),e.box(.78,1.76,.06,rg(J.wood,0xb38a61),0,1.03,r-.1),e.box(1.34,.18,.22,c,0,2.25,r-.04);for(let n of[-t*.27,t*.27]){let t=r-.03;e.box(1.02,1,.12,c,n,2.05,t),e.plane(.76,.72,J.window,n,2.05,t-.08,0,0,0,!1),e.box(1.13,.12,.14,c,n,2.62,t),e.box(1.13,.12,.14,c,n,1.48,t),e.box(.12,1,.14,c,n-.5,2.05,t),e.box(.12,1,.14,c,n+.5,2.05,t)}for(let n of[-1,1]){let r=n>0?-Math.PI/2:Math.PI/2;e.box(.96,.86,.12,c,n*(t/2+.04),2.1,.35,0,r),e.plane(.72,.62,J.window,n*(t/2+.12),2.1,.35,0,r,0,!1)}}let u=t/2+a,d=Math.hypot(u,i),f=Math.atan2(i,u);for(let t of[-1,1]){let r=t*u/2;if(e.box(d,.22,n+a*2,o,r,4.375,0,0,0,-t*f),!e.lod)for(let i of[-n*.28,0,n*.28])e.box(d-.18,.045,.055,s,r,4.505,i,0,0,-t*f)}e.box(.26,.18,n+a*2+.12,s,0,5.58,0),e.lod||(e.box(.48,1.35,.48,J.stone,-t*.28,4.645,n*.16),e.box(.66,.16,.66,s,-t*.28,5.385,n*.16))}function Rg(e,t,n,r=4){let i=[];for(let a=0;a<=r;a++){let o=a/r,s=t[0]+(n[0]-t[0])*o,c=t[1]+(n[1]-t[1])*o,l=t[2]+(n[2]-t[2])*o;e.box(.8,12,.8,J.cable,s,c+6,l),e.box(4,.4,.6,J.cable,s,c+12,l),i.push(new R(s,c+12,l))}if(e.tube(i,.25,3,J.cable),!e.lod)for(let r of[.3,.72]){let i=t[0]+(n[0]-t[0])*r,a=t[1]+(n[1]-t[1])*r+9.5,o=t[2]+(n[2]-t[2])*r;e.box(2.2,2,2.6,rg(J.white,r<.5?0xd23a2a:0xe0a020),i,a,o)}}var zg=[0xeaa7b2,0xa8d8c0,0x9ec5e6,0xf2e3b4,0xf2c766,0xe9966a,0xf3f0e8,0xcab9e2,0xb9d672,0xf0d0a0],Bg=[0xc8382e,3104680,3836490,0xe0b030,0xd8602a],Vg=rg(J.white,3359312),Hg=rg(J.white,1908514),Ug=rg(J.white,8423052),Wg=rg(J.plaster,0xf4f2ec);function Gg(e,{width:t=4.8,depth:n=4.4,stories:r=3,paint:i=0,shop:a=!1,unfinished:o=!1,tin:s=!1,mumty:c=!1,balcony:l=!1,sign:u=0}={}){let d=1.55,f=r*d,p=rg(J.plaster,zg[i%zg.length]),m=-n*.5;e.box(t+.2,3,n+.2,J.stone,0,-1.5,0);let h=o?r-1:r;e.box(t,h*d,n,p,0,h*d*.5,0),o&&e.box(t*.96,d,n*.96,J.brick,0,f-d*.5,0);for(let r=1;r<=h;r++)e.box(t+.22,.12,n+.22,Wg,0,r*d,0);let g=Math.max(2,Math.round(t/1.55));for(let n=+!!a;n<r;n++){let r=n*d+d*.55;for(let n=0;n<g;n++){let i=-t*.5+(n+.5)*(t/g);e.plane(.78,.82,Vg,i,r,m-.02,0,0,0,!1),e.lod||e.plane(.78,.82,Vg,i,r,-m+.02,0,Math.PI,0,!1)}}if(!e.lod){if(a?(e.plane(t*.78,1.05,Ug,0,.55,m-.03,0,0,0,!1),e.box(t*.86,.32,.08,rg(J.white,Bg[u%Bg.length]),0,1.3,m-.06)):e.plane(.75,1.15,rg(J.darkWood,5913130),t*.3,.58,m-.03,0,0,0,!1),l&&r>1){let n=t*.62;e.box(n,.1,.75,Wg,0,1.6,m-.37),e.box(n,.5,.05,Wg,0,1.87,m-.72)}if(o)for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(.06,.8,.06,J.cable,r*t*.46,f+.4,i*n*.46)}if(s)return e.pagodaRoof(t+.7,n+.7,t*.92,.2,1.1,.02,rg(J.white,[0x9a3b30,5074834,7305826][i%3]),f,1),f+1.1;if(!o){if(e.lod)e.box(t+.22,.4,n+.22,p,0,f+.2,0);else{for(let r of[-1,1])e.box(.12,.45,n,p,r*(t*.5-.06),f+.22,0);for(let r of[-1,1])e.box(t,.45,.12,p,0,f+.22,r*(n*.5-.06))}c&&e.box(1.5,1.4,1.6,p,t*.5-.9,f+.7,n*.5-.95)}return e.cyl(.9,.9,1,e.lod?6:8,Hg,-t*.5+.7,f+.5,-n*.5+.8),f+1}var Kg=[0xc8382e,3108792,0xe0a020,3836490,9060256,0xe86a30,0xf2eee4,2775690],qg=[0xc88a5e,0xb57a50,0xd8a074];function Jg(e,t,{kid:n=!1}={}){let r=n?.62:.85,i=rg(J.white,Kg[Math.floor(t()*8)]),a=rg(J.white,qg[Math.floor(t()*3)]),o=rg(J.white,t()<.5?3814704:Kg[Math.floor(t()*8)]);if(e.push(0,0,0,0,r),e.box(.3,.5,.2,o,0,.25,0),e.box(.38,.42,.24,i,0,.7,0),!e.lod)for(let t of[-1,1])e.box(.1,.38,.12,i,t*.24,.72,0,0,0,t*.12);e.sphere(.3,6,a,0,1.06,0),t()<.45?e.box(.24,.13,.24,rg(J.white,[6957658,0xe8e0c8,2771594][Math.floor(t()*3)]),0,1.24,0):e.sphere(.31,6,rg(J.white,1906708),0,1.1,.02,.6),e.pop()}function Yg(e,t){let n=rg(J.white,[0xf0ece2,9067066,0xd8c8a8][Math.floor(t()*3)]);e.box(.5,.42,1.1,n,0,.62,0),e.box(.3,.3,.38,n,0,.8,.66);for(let[t,r]of[[-.18,-.4],[.18,-.4],[-.18,.4],[.18,.4]])e.box(.1,.42,.1,n,t,.21,r);if(!e.lod)for(let t of[-1,1])e.box(.05,.16,.05,J.horn,t*.12,1,.7,0,0,t*.5)}function Xg(e,t){let n=rg(J.white,[0xc8904a,3813416,0xe8d8b8][Math.floor(t()*3)]);e.box(.22,.2,.5,n,0,.3,0),e.box(.18,.18,.2,n,0,.42,.3);for(let[t,r]of[[-.07,-.18],[.07,-.18],[-.07,.18],[.07,.18]])e.box(.06,.22,.06,n,t,.11,r)}function Zg(e,t,n=6){let r=rg(J.white,9080992);for(let i=0;i<n;i++)e.box(.12,.1,.2,r,(t()-.5)*2.4,.05,(t()-.5)*2.4,0,t()*6,0)}function Qg(e,t){e.cyl(.32,.24,.3,6,J.pot,0,.15,0),e.sphere(.36,5,rg(J.white,t()<.6?0xf09a1a:0xe8c020),0,.38,0)}function $g(e){for(let t of[-1,1])e.box(.55,2.6,.55,J.plaster,t*1.25,1.3,0);e.box(3.1,.9,.7,J.plaster,0,3,0),e.box(3.3,.12,.8,rg(J.white,0xc8382e),0,2.56,0);for(let t of[-1,1])e.plane(1.5,.62,J.eyes,0,3,t*.36,0,t>0?Math.PI:0,0,!1);e.pagodaRoof(3.6,1.3,1.4,.2,.75,.06,J.goldRoof,3.45,e.lod?1:3),e.lod||e.cyl(0,.22,.5,6,J.gold,0,4.4,0)}function e_(e){if(e.box(2.2,3.2,2,J.stone,0,-.6,0),e.box(2,1.4,1.8,J.plank,0,1.7,0),e.pagodaRoof(2.6,2.4,1.6,.2,.8,.02,rg(J.white,9071178),2.4,1),e.cyl(1.7,1.7,.25,e.lod?6:10,J.darkWood,1.35,.6,0,0,0,Math.PI/2),!e.lod)for(let t=0;t<4;t++)e.box(.1,1.9,.3,J.wood,1.35,.6,0,t*.785,0,0)}function t_(e,t,n,r,i){let a=rg(J.white,[0xe8402a,0xf0c020,2788048,0xe060a0][Math.floor(t()*4)]);e.plane(1.4,1.4,a,n,r,i,0,Math.atan2(n,i),Math.PI/4),e.lod||e.tube([fg(0,.9,0),fg(n*.5,r*.42,i*.5),fg(n,r-.7,i)],.025,3,J.cable)}var n_=2.4,r_=2.6,i_=2.3,a_=700,o_=[[-8.6,6.8,.25,5.2,4,3,0,1,1,0xe8d4ac],[4.2,7.4,-.22,5.6,4.2,3,0,1,1,0xd9a473],[8.8,1.5,-.35,5,3.8,2,1,1,0],[6.2,-7.2,-.15,4.8,3.8,3,0,0,0],[-11.5,13.5,.48,5,4,2,0,1,1,0xe2c99b],[-6.8,18.8,.18,5.4,4,3,0,1,1,0xebd9b4],[1.8,18.2,-.18,4.6,3.8,2,0,1,1,0xcfa172],[-14.2,2.8,.55,4.4,3.6,2,0,0,0],[-2.2,-15.2,.1,5.2,3.8,3,1,1,0],[4.4,-16.2,-.15,4.6,3.6,2,0,0,0],[38.8,12.2,-.58,5.6,4,3,1,1,0],[42.8,19.2,-.72,5.4,4,3,0,1,1,0xe4cea3],[35.8,5.5,-.45,4.8,3.8,2,1,0,0],[45.2,27,-.85,5.2,4,2,0,1,0],[34.5,-14.5,-.4,3.8,3.2,2,1,0,0],[25.5,-34.5,-.2,3.4,2.8,1,1,0,0],[49.5,-26.5,-.6,3.6,3,1,1,0,0],[-24.5,12.5,.72,4.2,3.4,2,1,0,0],[-21,24.5,.45,4.5,3.6,2,1,0,0]],s_=[[-.5,-4.5,13.5,13.5,.16],[-3.2,9.5,15,10.5,.12],[-1.5,20.5,15.5,9.5,.1],[29.5,21,16,15.5,-.32]],c_=[[5.8,23.2,1.15],[20.6,26.8,1.1],[24.4,29.8,1.25],[27.6,31.2,1],[-5.2,12.8,.95],[2.5,12.5,.9]],l_=[[-6.2,-2.5],[4.5,-2],[-4.5,11.8],[2.5,13.5],[-4.8,22.8],[4.2,20.5],[22.2,22.2],[35,17.5],[-11,-5],[28,28.5]],u_=[[38.5,32.5,0,1.35,1],[42,30.2,0,1.5,1],[35,34.5,0,1.2,1],[45.2,33.8,1,1.4,1],[31.5,34,0,1.1,1],[34.5,-6.5,0,1.25,0],[48,-1.5,0,1.35,0],[43.2,2.5,1,1.15,0],[-18.5,22.5,1,1.38,0],[-12.5,27.5,0,1.25,0],[-16.5,29.5,1,1.15,1],[-8.5,28.5,0,1.1,1]],d_=class{constructor(e,t){this.scene=e,this.rnd=Of(7331),this.clusters=[],this.mat=dg(),this.flagMat=dg({flutter:!0}),this.shrines=t,this.taken=[];for(let e of t)xh[e.kind]&&this.taken.push([e.x,e.z,e.kind===`stupa`?60:28]);this._shrineStructures(),this._terai(),this._valley(),this._pahad(),this._himal();let n=0,r=0;for(let e of this.clusters)n+=e.near.geometry.attributes.position.count,r+=e.far?e.far.geometry.attributes.position.count:0;this.stats={clusters:this.clusters.length,nearVerts:n,farVerts:r}}_free(e,t,n){for(let[r,i,a]of this.taken)if((r-e)**2+(i-t)**2<(a+n)**2)return!1;return!Yf(e,t,30+n)}_ground(e,t,n){let r=1e9;for(let i=-n;i<=n;i+=n)for(let a=-n;a<=n;a+=n)r=Math.min(r,q(e+i,t+a));return r}_cluster(e,t,n,r,i,{flags:a=!1}={}){let o=new sg,s=new sg;s.lod=!0;let c=a?new sg:null,l=this.taken.slice();i(o,c);let u=this.taken;this.taken=l,i(s,null),this.taken=u;let d=(t,n,r)=>{if(!t.vertexCount)return null;let i=new Ni(t.geometry(),n);return i.matrixAutoUpdate=!1,i.name=`heritage-${e}-${r}`,this.scene.add(i),i},f={name:e,x:t,z:n,r,near:d(o,this.mat,`near`),far:d(s,this.mat,`far`),flags:c?d(c,this.flagMat,`flags`):null};return f.near?(f.far&&(f.far.visible=!1),this.clusters.push(f),f):(console.warn(`heritage: empty cluster`,e),f.far&&this.scene.remove(f.far),f)}_shrineStructures(){for(let e of this.shrines){let t=xh[e.kind];if(!t)continue;let n=e.id*1.7%Math.PI;this._cluster(`shrine-`+e.id,e.x,e.z,80,(r,i)=>{let a=e.ground-.6,o={pagoda:13.5,chaitya:8,"stupa-small":14,stupa:46}[e.kind]||12,s=a-this._ground(e.x,e.z,o+3);if(s>.8){r.push(e.x,a,e.z,n,1);let t=s+2.5;if(r.box(2*(o+2.5),t,2*(o+2.5),J.stone,0,-.25-t/2,0),r.box(2*(o+2.9),.5,2*(o+2.9),J.brick,0,-.5,0),s>5){let e=-s*.45,t=s*.55+2.5;r.box(2*(o+7.5),t,2*(o+7.5),J.stone,0,e-t/2,0),r.box(2*(o+7.9),.5,2*(o+7.9),J.brick,0,e-.2,0)}if(s>14){let e=-s*.75,t=s*.25+2.5;r.box(2*(o+12.5),t,2*(o+12.5),J.stone,0,e-t/2,0)}r.pop()}if(r.push(e.x,a,e.z,n,t.s),e.kind===`chaitya`?mg(r,e.region>=3?p_():void 0):e.kind===`pagoda`?_g(r,{tiers:3,plinthSteps:4,baseWidth:6.4,goldRoof:/Manakamana|Devghat/.test(e.name)}):e.kind===`stupa`?gg(r,i):e.kind===`stupa-small`&&Sg(r),r.pop(),e.kind===`chaitya`&&!r.lod){r.push(e.x+22,q(e.x+22,e.z+8)-.4,e.z+8,n,2.4),wg(r),r.pop();for(let t=0;t<4;t++){let i=n+t*1.57+.78,a=e.x+Math.cos(i)*15,o=e.z+Math.sin(i)*15;r.push(a,q(a,o)-.2,o,0,2.4),Cg(r),r.pop()}}},{flags:e.kind===`stupa`})}}_scatter(e,t,n,r,i,a,o,{minD:s=18,slope:c=.4,foot:l=14,face:u=null}={}){let d=0;for(let f=0;f<i*10&&d<i;f++){let i=t()*6.283,f=s+Math.sqrt(t())*(a-s),p=n+Math.cos(i)*f,m=r+Math.sin(i)*f;if(!this._free(p,m,l)||sp(p,m,6)>c)continue;let h=u?Math.atan2(u[0]-p,u[1]-m)+Math.PI:Math.round(t()*4)*1.5708+(t()-.5)*.3;o(e,p,this._ground(p,m,7),m,h,t),e.lod||this.taken.push([p,m,l]),d++}}_newari(e,t,n,r,i,a,o=.3){e.push(t,n,r,i,n_),vg(e,{width:4.4+a()*1.3,depth:3.7+a()*.5,stories:2+Math.floor(a()*2),whiteUpper:a()<o,hasBalcony:a()<.65,hasAwning:a()<.25,awningColor:[0xe8d4ac,0xd9a473,0xcfa172][Math.floor(a()*3)]}),e.pop()}_town(e,t,n,r,i,a=.3,o=null,s={}){this._cluster(e,t,n,i+20,(c,l)=>{o&&o(c,l);let u=Of(e.length*977+Math.round(t*3+n));this._streets(c,u,t,n,r,i,{white:a,core:s.minD??24,...s,fk:l})},{flags:!!s.flags})}_streets(e,t,n,r,i,a,{angle:o=null,core:s=24,slope:c=.4,modern:l=.6,old:u=0,white:d=.3,stories:f=[2,4],tin:p=0,shop:m=.45,build:h=null,fk:g=null}={}){let _=o??t()*Math.PI,v=Math.sin(_),y=Math.cos(_),b=Math.cos(_),x=-Math.sin(_),S=n_,C=4.5,w=4.4*S,T=30.12+4,E=Math.ceil(a/T),D=[];for(let e=-E;e<=E;e++)for(let i of[-1,1])for(let o=-a;o<a;){let a=4.2+t()*1.4,s=o+a*S/2;o+=a*S+.6+t()*1.6;let c=Math.round(s/66)*66;if(Math.abs(s-c)<a*S/2+5)continue;let l=e*T+i*9.780000000000001;D.push({x:n+v*s+b*l,z:r+y*s+x*l,w:a,j:e,c:s,rot:Math.atan2(i*b,i*x),r:t()})}for(let e of D)e.d=Math.hypot(e.x-n,e.z-r)+e.r*5;D.sort((e,t)=>e.d-t.d);let O=[],ee=new Map;for(let t of D){if(O.length>=i)break;let o=Math.hypot(t.x-n,t.z-r);if(o<s||o>a||!this._free(t.x,t.z,8)||sp(t.x,t.z,6)>c)continue;let _=this._ground(t.x,t.z,6),v=Of(Math.round(t.x*7+t.z*13)),y=f[0]+Math.floor(v()*(f[1]-f[0]+1));e.push(t.x,_,t.z,t.rot,S);let b=0,x=!1;if(h)h(e,v);else if(o<u?v()<.85:v()>l)vg(e,{width:t.w,depth:3.8+v()*.4,stories:Math.min(3,Math.max(2,y)),whiteUpper:v()<d,hasBalcony:v()<.65,hasAwning:v()<.25,awningColor:[0xe8d4ac,0xd9a473,0xcfa172][Math.floor(v()*3)]});else{let n={width:t.w,depth:4+v()*.5,stories:y,paint:Math.floor(v()*10),shop:v()<m,unfinished:v()<.14,tin:v()<p,mumty:v()<.4,balcony:v()<.5,sign:Math.floor(v()*5)};b=Gg(e,n)-1,x=!n.unfinished&&!n.tin}if(!e.lod){if(v()<.6)for(let n of[-1,1])e.push(n*t.w*.32,0,-2.4,0,.9),Qg(e,v),e.pop();x&&v()<.16&&(e.push(t.w*.2,b,.4,v()*6),Jg(e,v,{kid:!0}),t_(e,v,3+v()*4,9+v()*5,4+v()*4),e.pop())}if(e.pop(),!e.lod){let n=-Math.sin(t.rot),r=-Math.cos(t.rot);if(v()<.5){let i=(v()-.5)*t.w*S,a=6.78+v()*3.5,o=t.x+n*a+r*i*.8,s=t.z+r*a-n*i*.8;e.push(o,q(o,s)-.05,s,v()*6.28,S),Jg(e,v,{kid:v()<.25}),e.pop()}if(g&&v()<.28){let e=t.x+w/2*n,i=t.z+w/2*r,a=e+n*C*2,o=i+r*C*2,s=_+4.2*S;hg(g,new R(e,s,i),new R(a,s+(v()-.5)*2,o),1.6,9,1,Math.floor(v()*5))}}O.push(t);let T=ee.get(t.j)||[1e9,-1e9];ee.set(t.j,[Math.min(T[0],t.c),Math.max(T[1],t.c)])}if(!e.lod)for(let[t,[i,a]]of ee)for(let o=i-6;o<=a+6;o+=7){let i=n+v*o+b*t*T,a=r+y*o+x*t*T;Math.hypot(i-n,a-r)<s*.8||Yf(i,a,12)||(e.push(i,q(i,a)-.15,a,_,1),e.box(C*2-1,.6,8.6,J.plaza,0,0,0),e.pop())}if(!e.lod&&O.length){let t=Of(Math.round(n*3-r));for(let i=0;i<3;i++){let a=t()*6.283,o=Math.max(10,s*.55)+t()*8,c=n+Math.cos(a)*o,l=r+Math.sin(a)*o;Yf(c,l,8)||(e.push(c,q(c,l)-.05,l,t()*6.28,S),i===0?Zg(e,t,8):i===1?Yg(e,t):Xg(e,t),e.pop())}}if(!e.lod)for(let e of O)this.taken.push([e.x,e.z,6]);return O.length}_put(e,t,n,r,i,a,o=-.3){e.push(t,q(t,n)+o,n,r,i),a(e),e.pop()}_bridge(e,t,n){let r=Gf(t,n,{x:0,bed:0,hw:0,end:0}),i=r.x,a=r.bed-.5,o=2.6,s=i-r.hw,c=i+r.hw;for(;q(s,n)<a+4&&s>i-260;)s-=4;for(;q(c,n)<a+4&&c<i+260;)c+=4;let l=q(s,n)+.6,u=q(c,n)+.6;this.taken.push([i,n,30]),this._cluster(e,i,n,(c-s)/2+40,e=>{e.push(s,l,n,Math.PI/2,o),yg(e,(c-s)/o,(u-l)/o),e.pop(),e.push(s-3.5,q(s-3.5,n)-.2,n,Math.PI/2,o),$g(e),e.pop();let r=n+34,i=Gf(t,r,{x:0,bed:0,hw:0,end:0}),a=i.x-i.hw-3;e.push(a,Math.max(q(a,r),i.bed)-.2,r,0,o),e_(e),e.pop()})}_shrine(e){return this.shrines.find(t=>t.name===e)}_terai(){[[420,-620],[120,-1150],[-420,-330],[-900,-1e3],[-60,-1750],[700,-1350],[-1250,-1500]].forEach(([e,t],n)=>{this._cluster(`terai-`+n,e,t,160,r=>{let i=Of(100+n);this._scatter(r,i,e,t,7,135,(e,t,n,r,i)=>{e.push(t,n,r,i,r_),bg(e),e.pop()},{minD:25,slope:.35});for(let n=0;n<2;n++){let n=i()*6.283,a=e+Math.cos(n)*120,o=t+Math.sin(n)*120;this._free(a,o,6)&&(r.push(a,q(a,o),o,i()*6.28,r_),xg(r,5.4+i()*1.2),r.pop())}n===0&&this._put(r,e-60,t+40,.4,3.6,Og);for(let n=0;n<6;n++){let n=i()*6.283,a=60+i()*90,o=e+Math.cos(n)*a,s=t+Math.sin(n)*a;this._free(o,s,4)&&(r.push(o,q(o,s)-.3,s,i()*6.28,3+i()*1.2),Ag(r),r.pop())}})});let e=Uf[0];for(let t=0;t<5;t++){let n=-380-t*260,r=t%2?1:-1,i=Gf(e,n,{x:0,bed:0,hw:0,end:0});this._cluster(`rhino-`+t,i.x+r*i.hw*.7,n,40,t=>{for(let i=0;i<2;i++){let a=n+i*14,o=Gf(e,a,{x:0,bed:0,hw:0,end:0}),s=o.x+r*(o.hw*.55+i*9),c=Math.max(o.bed-.5-.55*i_,q(s,a)-.2);t.push(s,c,a,(i?.35:-.42)+(r>0?Math.PI:0),i_*(i?.86:1)),jg(t),t.pop()}})}{let e=K.lumbini;this.taken.push([e.x,e.z,70]),this._cluster(`lumbini`,e.x,e.z-60,170,t=>{this._put(t,e.x,e.z,0,2.4,Ng,-.6),t.push(e.x+2,q(e.x,e.z+45),e.z+45,0,2.4),Fg(t,22,9),t.pop(),this._put(t,e.x+38,e.z-8,0,2.4,Pg,-.2);let n=Of(55);for(let r=0;r<10;r++){let r=e.x-50+n()*100,i=e.z-20-n()*30;Math.abs(r-e.x)<22||(t.push(r,q(r,i)-.2,i,0,2.4),t.box(3+n()*4,.9,1.2,J.brick,0,.3,0),t.pop())}this._put(t,e.x-90,e.z-110,.3,2.3,e=>_g(e,{tiers:3,goldRoof:!0,plinthSteps:3,baseWidth:6}),-.4),this._put(t,e.x+110,e.z-120,-.2,2.3,e=>_g(e,{tiers:2,plinthSteps:3,baseWidth:6.4}),-.4);for(let n=0;n<6;n++)this._put(t,e.x-40+n*16,e.z+80,0,2.2,e=>mg(e),-.1);for(let n=0;n<8;n++){let r=n*.8,i=e.x+Math.cos(r)*150,a=e.z-60+Math.sin(r)*120;this._free(i,a,4)&&this._put(t,i,a,r,3,Ag)}})}{let e=this._shrine(`Devghat, where rivers meet`);e&&this._cluster(`devghat`,e.x,e.z,120,t=>{let n=Of(61),r=Jf(e.x,e.z),i=r.x-Math.sign(r.x-e.x)*(r.hw+6);t.push(i,q(i,e.z)-1,e.z,Math.sign(e.x-r.x)*Math.PI/2,2.4),Tg(t,4,9,10),t.pop(),this._streets(t,n,e.x,e.z,10,110,{core:30,modern:.5,white:.6,stories:[2,3]})})}}_valley(){let e=this._shrine(`Kathmandu Durbar Square`);if(e){let t=e.x,n=e.z,r=(e,r)=>[t+(e- -.5)*3,n+(r- -4.5)*3];this._cluster(`durbar`,t+40,n+30,200,t=>{let n=e.ground-.4;for(let[e,i,a,o,s]of s_){let[c,l]=r(e,i);t.push(c,n,l,s,3),t.box(a,1.2,o,f_(),0,-.4,0),t.pop()}for(let[e,n,i,a,o]of[[29.5,21,.32,{tiers:2,goldRoof:!0,plinthSteps:4,baseWidth:6.6},1.06],[10.5,-15.5,.2,{tiers:2,plinthSteps:2,baseWidth:4.8},.92],[-7.5,-24.5,-.1,{tiers:4,plinthSteps:2,baseWidth:4.9},.88]]){let[s,c]=r(e,n);t.push(s,q(s,c)-.5,c,i,3*o),_g(t,a),t.pop()}for(let[e,n,i,a,o,s,c,l,u,d]of o_){let[f,p]=r(e,n);t.push(f,q(f,p)-.3,p,i,3),vg(t,{width:a,depth:o,stories:s,whiteUpper:!!c,hasBalcony:!!l,hasAwning:!!u,awningColor:d||0xe2cca3}),t.pop()}for(let[e,n,i]of c_){let[a,o]=r(e,n);t.push(a,q(a,o)-.1,o,0,3*i),mg(t),t.pop()}if(!t.lod)for(let[e,n]of l_){let[i,a]=r(e,n);t.push(i,q(i,a)-.1,a,0,3),Cg(t),t.pop()}{let[e,n]=r(-8.6,-2.5);t.push(e,q(e,n)-.2,n,-.3,3),wg(t),t.pop()}{let[e,n]=r(11.6,-11.8);t.push(e,q(e,n)+1,n,-.35,3),Mg(t),t.pop()}for(let[e,n,i,a,o]of u_){let[s,c]=r(e,n);t.push(s,q(s,c)-.2,c,e*.7,3*a*.55),kg(t,!!i,!!o),t.pop()}}),this.taken.push([t+40,n+30,190])}let t=this.shrines.find(e=>e.kind===`stupa`);t&&(this._cluster(`boudha-ring`,t.x,t.z,120,e=>{for(let n=0;n<26;n++){let r=n/26*Math.PI*2,i=t.x+Math.cos(r)*88,a=t.z+Math.sin(r)*88;e.push(i,this._ground(i,a,6),a,-r-Math.PI/2,n_),vg(e,{width:5,depth:3.8,stories:2+ +(n%3==0),whiteUpper:n%2==0,hasBalcony:n%3!=1,hasAwning:n%4==0,awningColor:[0xe8d4ac,0xd9a473,0xcfa172][n%3]}),e.pop()}}),this.taken.push([t.x,t.z,105]));{let e=K.patan;this.taken.push([e.x,e.z,40]),this._town(`patan`,e.x,e.z,34,150,.2,t=>{t.push(e.x,q(e.x,e.z)-.4,e.z,0,2.6),t.box(26,1.2,14,J.plaza,0,-.4,0),t.pop(),this._put(t,e.x-14,e.z,0,2.6,Ig,-.4),this._put(t,e.x+16,e.z-4,.1,2.5,e=>_g(e,{tiers:3,plinthSteps:3,baseWidth:5.6}),-.4),this._put(t,e.x+2,e.z+20,0,2.4,e=>_g(e,{tiers:2,goldRoof:!0,plinthSteps:2,baseWidth:5}),-.4)},{minD:36,old:75,modern:.55,flags:!0})}{let e=K.bhaktapur;this.taken.push([e.x,e.z,34]),this._town(`bhaktapur`,e.x,e.z,36,160,.15,t=>{t.push(e.x,q(e.x,e.z)-.4,e.z,0,2.6),t.box(22,1.2,22,J.plaza,0,-.4,0),t.pop(),this._put(t,e.x,e.z,.2,2.7,e=>_g(e,{tiers:5,plinthSteps:5,baseWidth:6.2}),-.4),this._put(t,e.x+30,e.z+12,-.2,2.4,e=>_g(e,{tiers:2,plinthSteps:2,baseWidth:5.6}),-.4)},{minD:34,old:90,modern:.4,flags:!0})}{let e=K.pashupati;this.taken.push([e.x,e.z,30]),this._town(`pashupati`,e.x+40,e.z,10,120,.5,t=>{this._put(t,e.x,e.z,0,2.6,e=>_g(e,{tiers:2,goldRoof:!0,plinthSteps:3,baseWidth:6.4}),-.4);let n=Jf(e.x,e.z),r=n.x+n.hw+5;t.push(r,q(r,e.z)-1,e.z,-Math.PI/2,2.2),Tg(t,3,14,7),t.pop();for(let n=0;n<8;n++)this._put(t,r+18,e.z-42+n*12,0,2,e=>mg(e),-.1)},{minD:50,modern:.6})}{let e=this._shrine(`Swayambhunath`);e&&this._cluster(`swayambhu`,e.x,e.z,140,(t,n)=>{let r=t.lod?14:44;for(let n=0;n<r;n++){let i=e.x+120-n/(r-1)*95,a=q(i,e.z);t.push(i,a-.6,e.z,0,1),t.box(110/r+.6,1.4,7,J.stone,0,0,0),t.pop()}for(let n=0;n<8;n++){let r=n*.785+.4,i=e.x+Math.cos(r)*34,a=e.z+Math.sin(r)*34;this._put(t,i,a,0,2.4,e=>mg(e),-.1)}if(n)for(let t=0;t<4;t++){let r=t*1.57;hg(n,new R(e.x,e.ground+26,e.z),new R(e.x+Math.cos(r)*40,q(e.x+Math.cos(r)*40,e.z+Math.sin(r)*40)+3,e.z+Math.sin(r)*40),3,14,1.2,t)}let i=Of(73);this._streets(t,i,e.x,e.z,14,170,{core:85,slope:.35,modern:.75})},{flags:!0})}let n=Pf;for(let[e,t]of n)this.taken.push([e,t,22]);this._cluster(`valley-towns`,520,-3520,520,(e,t)=>{n.forEach(([n,r,i,a],o)=>{this._put(e,n,r,o,2.2,e=>_g(e,{tiers:2,plinthSteps:3,baseWidth:5.2}),-.4);let s=Of(300+o);this._streets(e,s,n,r,i,a,{core:22,slope:.35,modern:.8,stories:[2,5],old:40,fk:t})})},{flags:!0}),this._bridge(`bridge-chobhar`,Uf[1],-2880),this._bridge(`bridge-narayani`,Uf[0],-2500)}_pahad(){let e=Uf[2];[-5e3,-5650,-6080].forEach((t,n)=>this._bridge(`bridge-`+n,e,t));{let e=this._shrine(`Gorkha Durbar`);e&&this._town(`gorkha`,e.x,e.z,14,150,.5,t=>{for(let[n,r,i]of[[-26,6,0],[26,6,0],[0,28,1.57]]){let a=e.x+n,o=e.z+r;t.push(a,this._ground(a,o,8),o,i,n_*1.1),vg(t,{width:8,depth:4.2,stories:3,whiteUpper:!1,hasBalcony:!0}),t.pop(),t.lod||this.taken.push([a,o,16])}},{minD:45,slope:.45,modern:.55,tin:.3,stories:[2,3]})}{let e=this._shrine(`Manakamana`);e&&this._town(`manakamana`,e.x,e.z,9,110,.6,t=>{let n=e.x-200,r=e.z+50,i=e.x-30,a=e.z+10;Rg(t,[n,q(n,r),r],[i,q(i,a),a],4)},{minD:35,slope:.45,modern:.65,tin:.4,stories:[2,3]})}{let e=K.bandipur;this._cluster(`bandipur`,e.x,e.z,140,t=>{let n=Of(91);for(let r=0;r<9;r++)for(let i of[-1,1]){let a=e.x-72+r*18,o=e.z+i*15;t.push(a,this._ground(a,o,7),o,i>0?Math.PI:0,n_),vg(t,{width:5.4,depth:4,stories:3,whiteUpper:n()<.5,hasBalcony:!0,hasAwning:n()<.4,awningColor:0xe2cca3}),t.pop()}t.push(e.x,this._ground(e.x,e.z,8)-.4,e.z,0,2.4),t.box(70,.8,8,J.plaza,0,-.2,0),t.pop(),this._put(t,e.x+95,e.z,0,2.2,e=>_g(e,{tiers:2,plinthSteps:3,baseWidth:5}),-.4)}),this.taken.push([e.x,e.z,110])}{let e=K.pokhara;this._town(`pokhara`,e.x,e.z,46,230,.75,null,{minD:20,slope:.35,modern:.92,stories:[2,5],shop:.6,flags:!0}),this._town(`lakeside`,G.x+G.r+70,G.z+140,16,100,.8,null,{slope:.35,modern:.95,stories:[3,5],shop:.8});let t=K.peacePagoda;this.taken.push([t.x,t.z,40]),this._cluster(`peace-pagoda`,t.x,t.z,60,e=>this._put(e,t.x,t.z,0,6.5,Sg,-.6)),this._town(`sarangkot`,K.sarangkot.x,K.sarangkot.z,9,110,.6,null,{slope:.5,modern:.7,tin:.5,stories:[1,3]})}Ff.forEach(([e,t,n],r)=>{this._town(`pahad-`+r,e,t,n,150,.7,n=>{let i=Of(240+r);for(let r=0;r<4;r++){let r=i()*6.283,a=50+i()*110,o=e+Math.cos(r)*a,s=t+Math.sin(r)*a;this._free(o,s,6)&&(n.push(o,q(o,s)-.2,s,i()*6.28,1.8),kg(n,i()<.4,i()<.4),n.pop())}},{slope:.45,modern:.55,tin:.6,stories:[1,3],shop:.2,flags:r<3})})}_himal(){[[K.ghandruk.x,K.ghandruk.z,16,170,45],[-720,-7430,8,120,15],[200,-7600,6,110,15]].forEach(([e,t,n,r,i],a)=>{this.taken.push([e,t,i-5]),this._cluster(`gurung-`+a,e,t,r+20,o=>{let s=Of(400+a);this._streets(o,s,e,t,n,r,{core:i,slope:.55,build:(e,t)=>Lg(e,{width:5+t()*1.4,depth:4+t()*.6})})})});let e=[[-450,-7350],[-150,-7750],[-300,-8450],[-700,-8150],[150,-8050],[-1250,-8050]];this._cluster(`himal`,-400,-7900,900,t=>{for(let[n,r]of e)t.push(n,this._ground(n,r,8)-.3,r,0,3),Sg(t),t.pop()})}update(e){for(let t of this.clusters){let n=Math.hypot(e.position.x-t.x,e.position.z-t.z)-t.r,r=n<a_,i=n<(t.r<60?1500:2600);t.near.visible!==r&&(t.near.visible=r),t.far&&t.far.visible!==(!r&&i)&&(t.far.visible=!r&&i),t.flags&&(t.flags.visible=n<1800)}}};function f_(){return J.plaza}function p_(){return J.stone}var m_={title:`The storm`,text:`A monsoon storm swept little Danphe far from her nest beneath the fishtail peak, Machapuchare. Since she left, the land has lost its colour. Somewhere far to the north, her mother is calling. Fly home.`},h_=[{chapter:0,who:`Old Gaida, the rhino`,where:`in the Narayani river`,place:`rhino-0`,dy:24,text:`"Your mother called down the river at dawn," rumbles the old rhino. "She flew north-east, to the valley of temples. Light the lamps of Chitwan and Lumbini first, so she can see you coming."`},{chapter:1,who:`The pigeons of Boudha`,where:`around the great stupa`,place:`stupa`,dy:58,text:`The pigeons coo as one. "Your mother circled the great stupa three times for you. Then she flew west, over the hills to the lake at Pokhara. Light the valley's temples and follow her."`},{chapter:2,who:`Maya, the bridge keeper`,where:`at the hanging bridge on the Seti`,place:`bridge-1`,dy:40,text:`Maya waves from the swaying bridge. "She rested by Phewa Lake, where the fishtail peak shines in the water. Your nest is straight north of it, little one. Keep climbing."`},{chapter:3,who:`Pemba, the yak herder`,where:`at the white stupa`,place:`himal-stupa`,dy:30,text:`Pemba points his stick at the fishtail peak. "Your nest is just below the summit, in the sanctuary of the Annapurnas. Your mother has not left it since the storm. Go on, she is waiting."`}],g_=`
.letter{position:fixed;right:calc(var(--u)*3);bottom:14vh;transform:translate(14px,0);width:min(calc(var(--u)*30),46vw);padding:calc(var(--u)*.4) 0 calc(var(--u)*.4) calc(var(--u)*1.6);
  border-left:1px solid rgba(255,210,122,.7);color:#fff8ec;text-shadow:0 1px 6px rgba(0,0,0,.65);
  font-family:Mukta,sans-serif;opacity:0;transition:opacity .6s,transform .6s;pointer-events:none;z-index:30}
.letter.show{opacity:1;transform:translate(0,0)}
.letter .k{font-size:calc(var(--u)*1.0);font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:#ffd27a;margin-bottom:.8vh}
.letter .w{font-family:Marcellus,Georgia,serif;font-size:calc(var(--u)*2.1);letter-spacing:.08em;margin-bottom:.8vh}
.letter .x{font-size:calc(var(--u)*1.4);line-height:1.55;opacity:.92}
.letter .seal{display:none}
`;function __(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,8,64,64,64);n.addColorStop(0,`rgba(255,220,140,0.9)`),n.addColorStop(.5,`rgba(255,190,90,0.35)`),n.addColorStop(1,`rgba(255,170,60,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle=`#fbf1dc`,t.strokeStyle=`#8a5a2a`,t.lineWidth=3,t.beginPath(),t.rect(30,42,68,46),t.fill(),t.stroke(),t.beginPath(),t.moveTo(30,42),t.lineTo(64,70),t.lineTo(98,42),t.stroke(),t.fillStyle=`#c0392b`,t.beginPath(),t.arc(64,70,8,0,Math.PI*2),t.fill();let r=new Pa(e);return r.colorSpace=Qe,r}var v_=class{constructor(e,t,n,r){this.hud=t;{let e=document.createElement(`style`);e.textContent=g_,document.head.appendChild(e)}this.el=document.createElement(`div`),this.el.className=`letter`,this.el.innerHTML=`<div class="seal"></div><div class="k"></div><div class="w"></div><div class="x"></div>`,document.body.appendChild(this.el),this.letterT=0;let i=r.shrines.find(e=>e.kind===`stupa`);this.spots=h_.map(e=>{let t,r;if(e.place===`stupa`)t=i.x+70,r=i.z+70;else if(e.place===`himal-stupa`)t=-450,r=-7350;else{let i=n.clusters.find(t=>t.name===e.place);t=i.x,r=i.z}return new R(t,q(t,r)+e.dy,r)});let a=new ei({map:__(),transparent:!0,depthWrite:!1,fog:!1});this.sprites=this.spots.map(t=>{let n=new mi(a);return n.scale.setScalar(16),n.position.copy(t),n.visible=!1,n.renderOrder=7,e.add(n),n});let o=r.summit,s=o.x+26,c=o.z+18,l=-1e9;for(let e=50;e<=420;e+=30)for(let t=0;t<6.28;t+=.3){let n=o.x+Math.cos(t)*e,r=o.z+Math.sin(t)*e,i=sp(n,r,6);if(i>.4)continue;let a=q(n,r)-i*400+(r>o.z?60:0);a>l&&(l=a,s=n,c=r)}this.nest=new Hn,this.nest.position.set(s,q(s,c)+.6,c);let u=new Es({color:7031342}),d=new Ni(new ds(2.2,.75,6,14),u);d.rotation.x=Math.PI/2,this.nest.add(d);let f=new Ni(new za(2,12),u);f.rotation.x=-Math.PI/2,f.position.y=-.3,this.nest.add(f),this.family=[{b:nh(),s:1.15,x:-.6,z:.2,ry:.6},{b:nh(),s:.5,x:1,z:-.7,ry:-.8},{b:nh(),s:.45,x:1.2,z:.9,ry:2.2}];for(let e of this.family)e.b.root.scale.setScalar(1.7*e.s),e.b.root.position.set(e.x,.6*e.s,e.z),e.b.root.rotation.y=e.ry,this.nest.add(e.b.root);this.nest.visible=!1,e.add(this.nest),this.t=0}target(e,t){let n=h_.findIndex(t=>t.chapter===e);return n<0||t.includes(n)?null:{i:n,p:this.spots[n],L:h_[n]}}goal(e,t){let n=this.target(e,t);return n?`Find ${n.L.who.replace(/^The /,`the `)} ${n.L.where}. They have a message from her mother.`:null}update(e,t,n,r,i){this.t+=e,this.letterT>0&&(this.letterT-=e,this.letterT<=0&&this.el.classList.remove(`show`));let a=this.target(n,r);return this.sprites.forEach((e,t)=>{let n=!!a&&a.i===t;if(e.visible!==n&&(e.visible=n),n){e.position.y=this.spots[t].y+Math.sin(this.t*1.6)*2.5;let n=i.distanceTo(e.position);e.scale.setScalar(Math.max(16,n*.035))}}),(this.nest.visible||i.distanceTo(this.nest.position)<1500)&&(this.nest.visible=!0,this.family.forEach((e,t)=>e.b.pose(this.t*2+t,0,0,0,{perch:1,spread:.2+.2*Math.sin(this.t*.5+t)}))),!a||!t?-1:t.distanceTo(this.spots[a.i])<45?a.i:-1}show(e){let t=h_[e];this.el.querySelector(`.k`).textContent=`A message from Mother`,this.el.querySelector(`.w`).textContent=t.who,this.el.querySelector(`.x`).textContent=t.text,this.el.classList.add(`show`),this.letterT=11}intro(){this.el.querySelector(`.k`).textContent=m_.title,this.el.querySelector(`.w`).textContent=`Danphe`,this.el.querySelector(`.x`).textContent=m_.text,this.el.classList.add(`show`),this.letterT=9}hide(){this.letterT=0,this.el.classList.remove(`show`)}},y_=class{constructor(e,t){let n=Of(5),r=t.length*90,i=new Float32Array(r*3),a=new Float32Array(r*4);t.forEach((e,t)=>{for(let r=0;r<90;r++){let o=t*90+r;i[o*3]=e.x,i[o*3+1]=e.base,i[o*3+2]=e.z,a[o*4]=n()*Math.PI*2,a[o*4+1]=Math.sqrt(n())*e.r*.9,a[o*4+2]=n(),a[o*4+3]=e.top-e.base}});let o=new Ur;o.setAttribute(`position`,new kr(i,3)),o.setAttribute(`aD`,new kr(a,4)),this.points=new ja(o,new xs({uniforms:{uTime:ff.uTime,uTex:{value:xf()},uScale:{value:600}},vertexShader:`
        uniform float uTime; uniform float uScale; attribute vec4 aD; varying float vA;
        void main() {
          float f = fract(aD.z + uTime * 0.035);
          float ang = aD.x + uTime * 0.6 + f * 6.0;
          vec3 p = position + vec3(cos(ang) * aD.y, f * aD.w, sin(ang) * aD.y);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = sin(f * 3.14159) * (1.0 - smoothstep(1200.0, 2600.0, -mv.z));
          gl_PointSize = clamp(uScale * 2.4 / max(-mv.z, 1.0), 1.0, 40.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; varying float vA;
        void main() { float a = texture2D(uTex, gl_PointCoord).a * vA * 0.7; gl_FragColor = vec4(vec3(1.0, 0.93, 0.8) * a, 1.0); }`,transparent:!0,depthWrite:!1,blending:2})),this.points.frustumCulled=!1,this.points.renderOrder=6,e.add(this.points),this.burstN=48;let s=new Float32Array(this.burstN*3),c=new Float32Array(this.burstN*4),l=new Ur;l.setAttribute(`position`,new kr(s,3)),l.setAttribute(`aV`,new kr(c,4)),this.burst=new ja(l,new xs({uniforms:{uTime:ff.uTime,uTex:{value:xf()},uScale:{value:600},uStart:{value:-10}},vertexShader:`
        uniform float uTime; uniform float uScale; uniform float uStart; attribute vec4 aV; varying float vA;
        void main() {
          float t = uTime - uStart;
          vec3 p = position + aV.xyz * t * (1.0 - t * 0.4);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = max(0.0, 1.0 - t / 0.9);
          gl_PointSize = clamp(uScale * 1.6 / max(-mv.z, 1.0), 1.0, 30.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; varying float vA;
        void main() { float a = texture2D(uTex, gl_PointCoord).a * vA; gl_FragColor = vec4(vec3(1.2, 1.0, 0.6) * a, 1.0); }`,transparent:!0,depthWrite:!1,blending:2})),this.burst.frustumCulled=!1,this.burst.renderOrder=7,e.add(this.burst),this.rnd=n}setPointScale(e){this.points.material.uniforms.uScale.value=e,this.burst.material.uniforms.uScale.value=e}sparkle(e){let t=this.burst.geometry.attributes.position,n=this.burst.geometry.attributes.aV;for(let r=0;r<this.burstN;r++){t.setXYZ(r,e.x,e.y,e.z);let i=this.rnd()*Math.PI*2,a=this.rnd()*2-1,o=6+this.rnd()*10;n.setXYZW(r,Math.cos(i)*Math.sqrt(1-a*a)*o,a*o,Math.sin(i)*Math.sqrt(1-a*a)*o,0)}t.needsUpdate=!0,n.needsUpdate=!0,this.burst.material.uniforms.uStart.value=ff.uTime.value}update(){}},b_=Of(404);function x_(e,t){if(Yf(e,t,30))return!1;let n=e-G.x,r=t-G.z;if(n*n+r*r<(G.r+30)**2)return!1;for(let n of Sh)if((n.x-e)**2+(n.z-t)**2<2025)return!1;return sp(e,t,5)<.42}function S_(){let e=(e,t,n,r,i,a,o=2761760)=>{let s=new Ra(e,t,n);return s.translate(r,i,a),Oh(s,o)};return[e(1.4,1.3,2.4,0,1.5,0),e(1.5,.5,2.5,0,.9,0),e(.8,.8,.9,0,1.6,-1.5),e(.3,.9,.3,.5,.45,-.8),e(.3,.9,.3,-.5,.45,-.8),e(.3,.9,.3,.5,.45,.8),e(.3,.9,.3,-.5,.45,.8),e(1.4,.12,.12,0,2,-1.6,0xe8e0d0)]}function C_(e){let t=new Ra(1.6,.6,6);t.translate(0,.3,0);let n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getZ(e);Math.abs(t)>2.9&&n.setX(e,n.getX(e)*.3)}return t.computeVertexNormals(),[Oh(t,e)]}var w_=[3104720,0xf2f2ee,0xd8302c,3119688,0xf2c41c];function T_(e,t,n,r){let i=e.distanceTo(t),a=Math.max(4,Math.floor(i/1.6)),o=[],s=[],c=[],l=[],u=new V;for(let r=0;r<a;r++){let i=(r+.15)/a,d=(r+.85)/a,f=new R().lerpVectors(e,t,i);f.y-=n*4*i*(1-i);let p=new R().lerpVectors(e,t,d);p.y-=n*4*d*(1-d);let m=1.3;u.setHex(w_[r%5]);let h=[f,p,new R(p.x,p.y-m,p.z),new R(f.x,f.y-m,f.z)];for(let t of[0,1,2,0,2,3])o.push(h[t].x,h[t].y,h[t].z),s.push(u.r,u.g,u.b),c.push(0,.6,.8),l.push(+(t>=2),r*.7+e.x*.01)}let d=new Ur;d.setAttribute(`position`,new H(o,3)),d.setAttribute(`color`,new H(s,3)),d.setAttribute(`normal`,new H(c,3)),d.setAttribute(`aFlut`,new H(l,2)),r.push(d)}function E_(e,t,n,r,i){let a=new Ba(.16,.22,n-t,5,1,!0).toNonIndexed();a.translate(e,(t+n)/2,r);let o=a.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([.32,.2,.12],e*3);a.setAttribute(`color`,new kr(s,3)),a.setAttribute(`aFlut`,new kr(new Float32Array(o*2),2)),a.deleteAttribute(`uv`),i.push(a)}var D_=class{constructor(e){this.scene=e;let t=[],n=[0xd8302c,3104720,0xf2c41c,3119688,0xe06a20];for(let e=0;e<9;e++){let r=b_()*6.28,i=90+b_()*(G.r-130);t.push(...Jh(C_(n[e%5]),G.x+Math.cos(r)*i,G.level-.1,G.z+Math.sin(r)*i,b_()*6.28))}for(let[e,n]of[[-520,-7420],[-80,-7820],[-380,-8520],[-760,-8250],[-1180,-8130],[-620,-7900]])t.push(...Jh(Kh(1),e,q(e,n)-.3,n,b_()));for(let e=0;e<16;e++){let e=-1250+b_()*1500,n=-7200-b_()*1300;q(e,n)>1300||!x_(e,n)||t.push(...Jh(S_(),e,q(e,n),n,b_()*6.28))}let r=lp(t);this.statics=new Ni(r,yf(new Es({vertexColors:!0}))),this.statics.matrixAutoUpdate=!1,this.statics.name=`props`,e.add(this.statics);let i=[],a=(e,t,n)=>new R(e,t,n);for(let e of Sh){if(e.kind===`stupa`)continue;let t=yh(e.x,e.z),n=xh[e.kind]?xh[e.kind].top-(e.kind===`pagoda`?1:3):{gompa:18,chorten:10}[e.kind],r={"stupa-small":36,pagoda:42,gompa:32,chaitya:24}[e.kind]||22,o=t+n;for(let t=0;t<6;t++){let n=t/6*Math.PI*2+.3,s=r,c,l,u,d;for(let t=0;t<4&&(c=e.x+Math.cos(n)*s,l=e.z+Math.sin(n)*s,u=q(c,l),d=Math.max(u+5,o-s*.9),!(d-u<10));t++,s*=.75);T_(a(e.x,o,e.z),a(c,d,l),1+s*.03,i),E_(c,u-1,d+.4,l,i)}}for(let[e,t,n,r]of[[-1060,-8740,-840,-8800],[-260,-8230,-60,-8290],[-560,-7640,-430,-7560],[-720,-6690,-500,-6760],[40,-3560,160,-3640],[960,-3680,1060,-3760]])T_(a(e,q(e,t)+6,t),a(n,q(n,r)+6,r),9,i);let o=lp(i),s=yf(new Es({vertexColors:!0,side:2}),{keyExtra:`flag`,extraVertHead:`
attribute vec2 aFlut;
`,extraVert:`
        { float w = aFlut.x; float ph = uTime * 4.0 + aFlut.y;
          transformed.x += w * (0.55 + 0.35 * sin(ph)) ;
          transformed.z += w * 0.35 * cos(ph * 1.3);
          transformed.y += w * 0.25 * sin(ph * 0.7); }`});this.flags=new Ni(o,s),this.flags.matrixAutoUpdate=!1,this.flags.name=`prayer-flags`,e.add(this.flags),this.fx=[this._field(0x9dff6a,900,[-1100,1100],[200,-2300],[2,30],`firefly`),this._field(0xffa040,500,[-200,1300],[-2900,-4100],[295,700],`lantern`),this._field(0xff5a7a,700,[-1100,800],[-4700,-6900],[150,600],`petal`),this._field(0xdff0ff,600,[-1400,600],[-7100,-9800],[900,2600],`snow`)],this.fx.forEach(t=>{t.visible=!1,e.add(t)}),this.splashT=-10}_field(e,t,[n,r],[i,a],[o,s],c){let l=Of(t+n),u=new Float32Array(t*3),d=new Float32Array(t);for(let e=0;e<t;e++){let t=n+l()*(r-n),f=i+l()*(a-i),p=c===`firefly`||c===`lantern`?q(t,f):0;u[e*3]=t,u[e*3+1]=p+o+l()*(s-o),u[e*3+2]=f,d[e]=l()*100}let f=new Ur;f.setAttribute(`position`,new kr(u,3)),f.setAttribute(`aPh`,new kr(d,1));let p=new V(e),m={firefly:`p += vec3(sin(t*0.7+aPh)*4.0, sin(t*1.3+aPh*2.0)*2.0, cos(t*0.6+aPh)*4.0); a = 0.5 + 0.5 * sin(t * 3.0 + aPh * 5.0);`,petal:`p += vec3(sin(t*0.5+aPh)*20.0 + t*6.0, -mod(t*4.0 + aPh*10.0, 300.0), cos(t*0.4+aPh)*20.0); a = 0.9;`,lantern:`p.y += mod(t*3.0 + aPh*12.0, 900.0); p.x += sin(t*0.2+aPh)*12.0; a = 1.0 - smoothstep(600.0, 900.0, mod(t*3.0 + aPh*12.0, 900.0));`,snow:`p += vec3(t*5.0 + sin(t+aPh)*6.0, -mod(t*6.0 + aPh*20.0, 1700.0), cos(t*0.5+aPh)*6.0); a = 0.7;`}[c],h={firefly:1.2,petal:1.4,lantern:3.4,snow:1}[c],g=new ja(f,new xs({uniforms:{uTime:ff.uTime,uTex:{value:xf()},uScale:{value:600},uC:{value:p}},vertexShader:`
        uniform float uTime; uniform float uScale; attribute float aPh; varying float vA;
        void main() {
          float t = uTime; vec3 p = position; float a = 1.0;
          ${m}
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = a * (1.0 - smoothstep(1500.0, 2600.0, -mv.z));
          gl_PointSize = clamp(uScale * ${h.toFixed(1)} / max(-mv.z, 1.0), 1.0, 40.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform vec3 uC; varying float vA;
        void main() { float a = texture2D(uTex, gl_PointCoord).a * vA; gl_FragColor = vec4(uC * a * 1.5, 1.0); }`,transparent:!0,depthWrite:!1,blending:2}));return g.frustumCulled=!1,g.renderOrder=6,g.userData.cz=(i+a)/2,g.userData.half=Math.abs(a-i)/2,g}setPointScale(e){for(let t of this.fx)t.material.uniforms.uScale.value=e}celebrate(e){this.fx[e].userData.on=!0}splash(){}update(e,t){for(let e of this.fx){let n=e.userData.on&&Math.abs(t.z-e.userData.cz)<e.userData.half+2e3;e.visible!==n&&(e.visible=n)}}};function O_(){let e=new Ur,t=[0,0,-1.2,.35,0,.6,-.35,0,.6,0,.05,-.2,2.2,0,.3,0,.05,.6,0,.05,-.2,0,.05,.6,-2.2,0,.3,0,0,.5,.5,0,1.6,-.5,0,1.6],n=[];for(let e of[[.1,.55,.4],[.2,.25,.75],[.2,.25,.75],[.75,.32,.1]])for(let t=0;t<3;t++)n.push(...e);return e.setAttribute(`position`,new H(t,3)),e.setAttribute(`color`,new H(n,3)),e.setAttribute(`aWing`,new H([0,0,0,0,1,0,0,0,-1,0,0,0].flatMap(e=>[e]).slice(0,12),1)),e}var k_=class{constructor(e){this.max=12;let t=O_(),n=new Float32Array(12);n[4]=1,n[8]=-1,t.setAttribute(`aWing`,new kr(n,1));let r=new xi({vertexColors:!0,side:2});r.onBeforeCompile=e=>{e.uniforms.uTime={value:0},this.timeU=e.uniforms.uTime,e.vertexShader=`uniform float uTime; attribute float aWing;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        { float ph = uTime * 9.0 + float(gl_InstanceID) * 1.7; transformed.y += abs(aWing) * sin(ph) * 1.1; }`)},this.mesh=new aa(t,r,this.max),this.mesh.count=0,this.mesh.frustumCulled=!1,e.add(this.mesh),this.count=0,this.pos=Array.from({length:this.max},()=>new R(0,-9999,0)),this.offs=Array.from({length:this.max},(e,t)=>{let n=Math.floor(t/2)+1;return new R((t%2?1:-1)*(7+n*5),1.5+n*.6,-6-n*6)}),this.m=new B,this.q=new Gt,this.e=new wn(0,0,0,`YXZ`),this.s=new R(1.3,1.3,1.3),this.t=new R}setCount(e){this.count=Math.min(this.max,e),this.mesh.count=this.count}update(e,t,n){if(this.timeU&&(this.timeU.value=n),!this.count)return;let r=Math.cos(t.yaw),i=Math.sin(t.yaw);for(let a=0;a<this.count;a++){let o=this.offs[a],s=Math.sin(n*.7+a*1.3)*2,c=o.x+s,l=o.z;this.t.set(t.pos.x+c*r+l*i,t.pos.y+o.y+Math.sin(n*1.1+a)*1.2,t.pos.z-c*i+l*r);let u=this.pos[a];u.y<-9e3&&(u.copy(this.t).y+=80),u.lerp(this.t,1-Math.exp(-e*(1.6+a*.07))),this.e.set(t.pitch*.8,t.yaw,-t.bank*.8),this.q.setFromEuler(this.e),this.m.compose(u,this.q,this.s),this.mesh.setMatrixAt(a,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}},A_=`danphe.save`,j_=`danphe.settings`,M_={quality:matchMedia(`(pointer: coarse)`).matches?`low`:`auto`,sensitivity:1,invertY:!1,master:.9,music:.8,sfx:1,showFps:!1,calm:!1},N_={load(){try{let e=JSON.parse(localStorage.getItem(A_)||`null`);if(e&&Array.isArray(e.feathers)&&Array.isArray(e.shrines))return e}catch{}return{feathers:[],shrines:[],finished:!1,pos:null}},store(e){try{localStorage.setItem(A_,JSON.stringify(e))}catch{}},clear(){try{localStorage.removeItem(A_)}catch{}},loadSettings(){try{return{...M_,...JSON.parse(localStorage.getItem(j_)||`{}`)}}catch{return{...M_}}},saveSettings(e){try{localStorage.setItem(j_,JSON.stringify(e))}catch{}}},P_=new R,F_=new R,I_=new B,L_=new Gt,R_=new R(1,1,1),z_=new R(0,1,0),B_=new R(0,0,-1);function V_(){let e=[],t=[],n=[],r=[.22,.14,.08],i=[.1,.07,.05],a=[.75,.68,.55],o=(r,i,a,o,s=[0,0,0])=>{e.push(...r,...i,...a);for(let e=0;e<3;e++)t.push(...o),n.push(s[e])};o([0,.1,-1.6],[.45,0,.2],[-.45,0,.2],r),o([0,.15,-1.9],[.25,.05,-1.3],[-.25,.05,-1.3],a),o([0,-.1,0],[.45,0,.2],[-.45,0,.2],i);for(let e of[1,-1])o([0,.05,-.7],[e*1.8,0,-.6],[0,.05,.3],r,[0,e,0]),o([e*1.8,0,-.6],[e*3.4,-.1,-.2],[0,.05,.3],r,[e,2*e,0]),o([e*3.4,-.1,-.2],[e*3,-.1,.5],[e*1.6,0,.6],i,[2*e,2*e,e]),o([e*1.6,0,.6],[0,.05,.3],[e*3.4,-.1,-.2],r,[e,0,2*e]);o([0,0,.2],[.7,0,1.5],[-.7,0,1.5],i);let s=new Ur;return s.setAttribute(`position`,new H(e,3)),s.setAttribute(`color`,new H(t,3)),s.setAttribute(`aWing`,new H(n.map(e=>e*.5),1)),s.computeVertexNormals(),s}var H_=class{constructor(e,t){let n=Of(5150);this.list=[];for(let[e,r]of Object.entries({2:4,3:3,4:2})){let i=t.route.filter(t=>t.chapter===+e);for(let t=0;t<r&&i.length;t++){let a=i[Math.floor((t+.5)/r*i.length)],o=new R(a.x+(n()-.5)*120,a.y+55+n()*30,a.z+(n()-.5)*120);this.list.push({chapter:+e,home:o,pos:o.clone(),vel:new R,ang:n()*6.28,state:`patrol`,t:0,cool:3+n()*4,target:new R})}}let r=new Es({vertexColors:!0,side:2});this.uTime={value:0},r.onBeforeCompile=e=>{e.uniforms.uTime=this.uTime,e.vertexShader=`uniform float uTime; attribute float aWing;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        { float ph = uTime * 5.0 + float(gl_InstanceID) * 2.1; transformed.y += abs(aWing) * sin(ph) * 0.9; }`)},this.mesh=new aa(V_(),r,this.list.length),this.mesh.frustumCulled=!1,this.mesh.count=this.list.length,e.add(this.mesh),this.maxChapter=0}setUnlocked(e){this.maxChapter=e}update(e,t,n,r){this.uTime.value=t;let i=null,a=null;for(let t=0;t<this.list.length;t++){let o=this.list[t],s=o.chapter<=this.maxChapter;o.t+=e,o.cool-=e;let c=o.pos.distanceTo(n);o.state===`patrol`?(o.ang+=e*.45,o.target.set(o.home.x+Math.cos(o.ang)*70,o.home.y+Math.sin(o.ang*2)*8,o.home.z+Math.sin(o.ang)*70),P_.subVectors(o.target,o.pos).multiplyScalar(1.5),o.vel.lerp(P_,1-Math.exp(-e*2)),s&&r&&o.cool<=0&&c<230&&(o.state=`warn`,o.t=0)):o.state===`warn`?(o.vel.multiplyScalar(Math.exp(-e*3)),o.vel.y+=e*12,a=o,o.t>1.3&&(o.state=`dive`,o.t=0)):o.state===`dive`?(P_.subVectors(n,o.pos).normalize().multiplyScalar(62),o.vel.lerp(P_,1-Math.exp(-e*(o.t<1.2?2.4:.6))),a=o,c<5.5?(i=o,o.state=`return`,o.t=0,o.cool=9):(o.t>3.5||o.t>1&&F_.subVectors(n,o.pos).dot(o.vel)<0)&&(o.state=`return`,o.t=0,o.cool=6)):(P_.subVectors(o.home,o.pos),o.vel.lerp(P_.normalize().multiplyScalar(26),1-Math.exp(-e*1.5)),o.pos.distanceTo(o.home)<40&&(o.state=`patrol`)),o.pos.addScaledVector(o.vel,e);let l=q(o.pos.x,o.pos.z)+12;o.pos.y<l&&(o.pos.y=l,o.vel.y=Math.max(0,o.vel.y)),o.vel.lengthSq()>.01&&(P_.copy(o.vel).normalize(),L_.setFromUnitVectors(B_,P_)),I_.compose(o.pos,L_,s?F_.set(2.4,2.4,2.4):F_.set(0,0,0)),this.mesh.setMatrixAt(t,I_)}return this.mesh.instanceMatrix.needsUpdate=!0,{hit:i,warn:a}}},U_=class{constructor(e,t){let n=Of(911),r=t.route.filter(e=>e.chapter===1);this.list=[];for(let e=2;e<r.length-1;e+=3){let t=r[e],i=Math.hypot(t.tx,t.tz),a=-t.tz/i,o=t.tx/i,s=n()<.5?1:-1,c=t.x+a*55*s,l=t.z+o*55*s,u=new R(c,q(c,l)+6,l),d=new R(t.x-a*40*s+t.tx/i*20,t.y+25+n()*25,t.z-o*40*s+t.tz/i*20);this.list.push({a:u,b:d,cut:!1,fall:0,col:new V().setHSL(n(),.75,.55)})}let i=this.list.length;this.strings=new aa(new Ba(.22,.22,1,4,1,!0),new xi({color:0xf4efe6}),i);let a=new Ur;a.setAttribute(`position`,new H([0,3.2,0,2.2,0,0,0,-3.2,0,0,3.2,0,0,-3.2,0,-2.2,0,0],3)),a.computeVertexNormals(),this.kites=new aa(a,new xi({side:2}),i),this.list.forEach((e,t)=>this.kites.setColorAt(t,e.col)),this.strings.frustumCulled=this.kites.frustumCulled=!1,e.add(this.strings,this.kites),this.visible=!1,this.setVisible(!1)}setVisible(e){this.visible=e,this.strings.visible=this.kites.visible=e}update(e,t,n,r){if(!this.visible)return null;let i=null;return this.list.forEach((a,o)=>{let s=Math.sin(t*.9+o)*3,c=a.b.x+s,l=a.b.y+Math.sin(t*1.3+o*2)*2-a.fall*30,u=a.b.z;a.cut&&(a.fall=Math.min(1,a.fall+e*.3)),P_.set(c,l,u),F_.subVectors(P_,a.a);let d=F_.length();if(L_.setFromUnitVectors(z_,F_.clone().normalize()),I_.compose(F_.multiplyScalar(.5).add(a.a),L_,a.cut?R_.clone().set(0,0,0):R_.clone().set(1,d,1)),this.strings.setMatrixAt(o,I_),L_.setFromAxisAngle(z_,t*.5+o),I_.compose(P_,L_,a.fall>=1?R_.clone().set(0,0,0):R_),this.kites.setMatrixAt(o,I_),!a.cut&&r){let e=F_.subVectors(P_,a.a),t=new R().subVectors(n,a.a),r=Wt.clamp(t.dot(e)/e.lengthSq(),0,1);t.sub(e.multiplyScalar(r)).length()<3.2&&(a.cut=!0,i=a)}}),this.strings.instanceMatrix.needsUpdate=!0,this.kites.instanceMatrix.needsUpdate=!0,i}},W_=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,G_=`
  uniform sampler2D tColor, tDepth; uniform vec2 uTexel; uniform float uNear, uFar, uInk, uWidth;
  uniform vec3 uInkCol;
  varying vec2 vUv;
  float lin(float d) { float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
  float D(vec2 o) { return lin(texture2D(tDepth, vUv + o * uTexel * uWidth).r); }
  void main() {
    vec4 c = texture2D(tColor, vUv);
    float raw = texture2D(tDepth, vUv).r;
    float dc = lin(raw);
    float dl = D(vec2(-1.0, 0.0)), dr = D(vec2(1.0, 0.0)), du = D(vec2(0.0, 1.0)), dd = D(vec2(0.0, -1.0));
    float jump = max(max(abs(dl - dc), abs(dr - dc)), max(abs(du - dc), abs(dd - dc))) / dc;
    float crease = (abs(dl + dr - 2.0 * dc) + abs(du + dd - 2.0 * dc)) / dc;
    float e = smoothstep(0.035, 0.09, jump) + smoothstep(0.025, 0.06, crease) * 0.4;
    // Lines thin out with distance so far hills stay soft and painterly.
    e = clamp(e, 0.0, 1.0) * uInk * (1.0 - smoothstep(220.0, 1500.0, dc) * 0.85);
    if (raw > 0.99999) e = 0.0; // sky
    vec3 col = mix(c.rgb, uInkCol * (0.25 + 0.35 * c.rgb), e);
    gl_FragColor = vec4(col, 1.0);
    gl_FragDepth = raw;
  }`,K_=`
  uniform sampler2D tColor; uniform vec2 uTexel;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 col = texture2D(tColor, vUv).rgb;
    // Storybook grade: richer colour, warm shadows, a creamy tint.
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(l), col, 1.18);
    col += vec3(0.018, 0.009, 0.0) * (1.0 - l);
    col *= vec3(1.03, 1.0, 0.94);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float g = hash(floor(vUv / uTexel * 0.5)) - 0.5;
    gl_FragColor.rgb += g * 0.022;
    vec2 v = vUv - 0.5; gl_FragColor.rgb *= 1.0 - dot(v, v) * 0.4;
  }`,q_=class{constructor(e,t=0){this.renderer=e;let n={type:E,depthBuffer:!0};this.rtA=new fn(4,4,{...n,samples:t}),this.rtA.depthTexture=new Fa(4,4,w),this.rtB=new fn(4,4,n),this.ink=new xs({vertexShader:W_,fragmentShader:G_,depthTest:!0,depthFunc:1,depthWrite:!0,uniforms:{tColor:{value:this.rtA.texture},tDepth:{value:this.rtA.depthTexture},uTexel:{value:new L},uNear:{value:1},uFar:{value:1e3},uInk:{value:1},uWidth:{value:1},uInkCol:{value:new V(2757642)}}}),this.final=new xs({vertexShader:W_,fragmentShader:K_,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:this.rtB.texture},uTexel:{value:new L}}}),this.quad=new Ni(new os(2,2),this.ink),this.quad.frustumCulled=!1,this.scene=new Xn,this.scene.add(this.quad),this.cam=new kc(-1,1,1,-1,0,1),this._sz=new L}sort(e){e.traverse(e=>{if(e.isLight){e.layers.enableAll();return}let t=e.material;t&&((Array.isArray(t)?t.some(e=>e.transparent):t.transparent)?e.layers.set(1):e.layers.mask===2&&e.layers.set(0))})}render(e,t){let n=this.renderer;n.getDrawingBufferSize(this._sz),(this._sz.x!==this.rtA.width||this._sz.y!==this.rtA.height)&&(this.rtA.setSize(this._sz.x,this._sz.y),this.rtB.setSize(this._sz.x,this._sz.y),this.ink.uniforms.uTexel.value.set(1/this._sz.x,1/this._sz.y),this.final.uniforms.uTexel.value.set(1/this._sz.x,1/this._sz.y),this.ink.uniforms.uWidth.value=Math.max(1,this._sz.y/900)),this.ink.uniforms.uNear.value=t.near,this.ink.uniforms.uFar.value=t.far;let r=n.autoClear;t.layers.set(0),n.setRenderTarget(this.rtA),n.render(e,t),this.quad.material=this.ink,n.setRenderTarget(this.rtB),n.render(this.scene,this.cam),n.autoClear=!1,t.layers.set(1);let i=e.background;e.background=null,n.render(e,t),e.background=i,n.autoClear=r,t.layers.set(0),this.quad.material=this.final,n.setRenderTarget(null),n.render(this.scene,this.cam)}},J_=[{n:`I`,region:0,goal:`Light the three shrines of Chitwan and Lumbini`},{n:`II`,region:1,goal:`Light the three temples of the Kathmandu Valley`},{n:`III`,region:2,goal:`Light the three temples of the hills, on to Pokhara`},{n:`IV`,region:3,goal:`Light the three shrines below the Annapurnas`},{n:`V`,region:3,title:`The Summit`,nepali:`Chapter V`,goal:`Ride the thermals and light the summit lamp`}],Y_=[-2400,-4600,-7e3],X_=7.5,Z_=[[88.12,27.88],[88.04,27.45],[88.17,26.81],[88.06,26.41],[87.23,26.4],[86.02,26.63],[85.25,26.73],[84.68,27.23],[83.3,27.36],[82,27.93],[81.06,28.42],[80.09,28.79],[80.48,29.73],[81.11,30.18],[81.53,30.42],[82.33,30.12],[83.34,29.46],[83.9,29.32],[84.23,28.84],[85.01,28.64],[85.82,28.2],[86.95,27.97]],Q_=[[`Chitwan`,84.49,27.58,-800],[`Kathmandu`,85.32,27.71,-3480],[`Pokhara`,83.99,28.21,-6300],[`Machapuchare`,83.95,28.49,-9550]],$_=[[`Lumbini`,83.28,27.47],[`Everest`,86.93,27.99]],e1=[[K.sauraha.x,K.sauraha.z+120,`Chitwan`],[K.lumbini.x,K.lumbini.z,`Lumbini`],[K.ktm.x,K.ktm.z,`Kathmandu`],[K.patan.x,K.patan.z,`Patan`],[K.bhaktapur.x-130,K.bhaktapur.z+90,`Bhaktapur`],[K.gorkha.x,K.gorkha.z,`Gorkha`],[K.bandipur.x,K.bandipur.z,`Bandipur`],[K.pokhara.x,K.pokhara.z,`Pokhara`],[-560,-9550,`Machapuchare`],[-1050,-10150,`Annapurna I`]];function t1(e,t,n){let r=-1e9;for(let i=-n;i<=n;i+=n)for(let a=-n;a<=n;a+=n)r=Math.max(r,q(e+i,t+a));return Math.max(r,0)}var n1=class{constructor(e,t){let n=Of(77),r=[...t.shrines,t.summit],i=[],a={x:0,z:120,ringY:55};r.forEach((e,t)=>{let r=t<12?Math.floor(t/3):4,o=e.x-a.x,s=e.z-a.z,c=Math.hypot(o,s),l=(n()-.5)*.5*c,u=(a.x+e.x)/2+-s/c*l,d=(a.z+e.z)/2+o/c*l,f=Math.max(3,Math.floor(c/105)),p=a.ringY;for(let n=1;n<f;n++){let o=n/f;if(o*c<70||(1-o)*c<90)continue;let s=(1-o)*(1-o)*a.x+2*(1-o)*o*u+o*o*e.x,l=(1-o)*(1-o)*a.z+2*(1-o)*o*d+o*o*e.z,m=a.ringY+(e.ringY-a.ringY)*o*o*(3-2*o);m=Math.max(m,t1(s,l,30)+34),m=Math.min(m,p+140),p=m;let h=2*(1-o)*(u-a.x)+2*o*(e.x-u),g=2*(1-o)*(d-a.z)+2*o*(e.z-d);i.push({x:s,y:m,z:l,tx:h,tz:g,chapter:r,leg:t,state:1,rearm:0})}a=e});for(let e=0;e<2;e++)for(let e=1;e<i.length-1;e++){let t=i[e-1],n=i[e],r=i[e+1];t.leg===n.leg&&r.leg===n.leg&&(n.y=Math.max(t1(n.x,n.z,30)+34,(t.y+n.y*2+r.y)/4))}this.route=i,this.rings=[];let o=this.cap=40,s=new ds(X_,.75,8,48),c=new Float32Array(o),l=new Float32Array(o);for(let e=0;e<o;e++)l[e]=e;this.stateAttr=new Zi(c,1),s.setAttribute(`aState`,this.stateAttr),s.setAttribute(`aIdx`,new Zi(l,1)),this.kindAttr=new Zi(new Float32Array(o),1),s.setAttribute(`aKind`,this.kindAttr),this.uTime={value:0},this.uNext={value:0};let u=new xs({uniforms:{uTime:this.uTime,uNext:this.uNext},vertexShader:`
        uniform float uTime; uniform float uNext; attribute float aState; attribute float aIdx; attribute float aKind;
        varying vec2 vUv; varying float vNext; varying vec3 vN; varying float vKind;
        void main() {
          vUv = uv; vKind = aKind;
          vNext = 1.0 - step(0.5, abs(aIdx - uNext));
          vec4 wc = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float d = distance(cameraPosition, wc.xyz);
          float s = aState > 0.5 && aState < 1.5 ? 1.0 : 0.0;
          s *= 1.0 - smoothstep(1100.0, 1900.0, d);
          s *= 1.0 + vNext * (0.12 + 0.06 * sin(uTime * 5.0));
          // A gentle sway so the trail feels alive.
          vec3 p = position * s;
          p.y += sin(uTime * 1.6 + aIdx * 0.9) * 0.6 * s;
          vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform float uTime; varying vec2 vUv; varying float vNext; varying vec3 vN; varying float vKind;
        void main() {
          // Beads of marigold along the ring: orange and yellow, each rounded by its own shading.
          float k = vUv.x * 40.0;
          float bead = fract(k), id = floor(k);
          float round = 1.0 - pow(abs(bead - 0.5) * 2.0, 2.0);
          vec3 orange = vec3(1.0, 0.42, 0.06), yellow = vec3(1.0, 0.78, 0.12);
          vec3 col = mix(orange, yellow, step(0.5, fract(id * 0.5)));
          float light = 0.55 + 0.45 * max(dot(vN, normalize(vec3(0.3, 1.0, 0.2))), 0.0);
          col *= (0.6 + 0.4 * round) * light;
          // A golden thread every tenth bead, and a warm glow on the next ring.
          col = mix(col, vec3(1.0, 0.9, 0.55), step(0.9, fract(id * 0.1)) * 0.6);
          col += vNext * vec3(0.35, 0.22, 0.05) * (0.6 + 0.4 * sin(uTime * 5.0));
          // Flight-school rings: small, cream white with a gold band every few beads.
          vec3 cream = vec3(1.0, 0.97, 0.9) * (0.75 + 0.25 * round) * light;
          cream = mix(cream, vec3(1.0, 0.72, 0.2), step(0.8, fract(id * 0.125)));
          cream += vNext * vec3(0.25, 0.2, 0.08) * (0.6 + 0.4 * sin(uTime * 5.0));
          col = mix(col, cream, vKind);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new aa(s,u,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh),this.chain=0,this.lastPass=-99,this.best=[0,0,0,0,0],this.t=0}setUnlocked(e){this.maxChapter=e}guide(e,t,n){let r=Of(Math.round(t.x*7+t.z)),i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a),s=[];if(o>160){let c=(r()-.5)*.3*o,l=(e.x+t.x)/2+-a/o*c,u=(e.z+t.z)/2+i/o*c,d=Math.min(this.cap,Math.max(3,Math.floor(o/95))),f=e.y;for(let r=1;r<d;r++){let i=r/d;if(i*o<60||(1-i)*o<80)continue;let a=(1-i)*(1-i)*e.x+2*(1-i)*i*l+i*i*t.x,c=(1-i)*(1-i)*e.z+2*(1-i)*i*u+i*i*t.z,p=e.y+(t.y-e.y)*i*i*(3-2*i);p=Math.max(p,t1(a,c,30)+34),p=Math.min(p,f+140),f=p;let m=2*(1-i)*(l-e.x)+2*i*(t.x-l),h=2*(1-i)*(u-e.z)+2*i*(t.z-u);s.push({x:a,y:p,z:c,tx:m,tz:h,chapter:n,state:1,rearm:0})}}for(let e=1;e<s.length-1;e++)s[e].y=Math.max(t1(s[e].x,s[e].z,30)+34,(s[e-1].y+s[e].y*2+s[e+1].y)/4);this.rings=s;let c=new B,l=new Gt,u=new R(0,0,1),d=new R,f=new R(1,1,1),p=new R,m=this.stateAttr.array;for(let e=0;e<this.cap;e++){let t=s[e];t&&(d.set(t.tx,0,t.tz).normalize(),l.setFromUnitVectors(u,d),c.compose(p.set(t.x,t.y,t.z),l,f),this.mesh.setMatrixAt(e,c)),m[e]=+!!t}this.kindAttr.array.fill(0),this.kindAttr.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0,this.stateAttr.needsUpdate=!0,this.next=0}lay(e,t=0){this.rings=e.map(e=>({...e,chapter:t,state:1,rearm:0}));let n=new B,r=new Gt,i=new R(0,0,1),a=new R,o=new R,s=new R,c=this.stateAttr.array,l=this.kindAttr.array;for(let e=0;e<this.cap;e++){let t=this.rings[e];if(t){a.set(t.tx,0,t.tz).normalize(),r.setFromUnitVectors(i,a);let c=(t.rad||7.5)/X_;n.compose(s.set(t.x,t.y,t.z),r,o.set(c,c,c)),this.mesh.setMatrixAt(e,n)}c[e]=+!!t,l[e]=t&&t.kind?1:0}this.mesh.instanceMatrix.needsUpdate=!0,this.stateAttr.needsUpdate=!0,this.kindAttr.needsUpdate=!0}clear(){this.rings=[],this.stateAttr.array.fill(0),this.stateAttr.needsUpdate=!0}offTrail(e){let t=1/0;for(let n of this.rings)n.state===1&&(t=Math.min(t,Math.hypot(e.x-n.x,e.z-n.z)));return t}count(e){return this.route.filter(t=>t.chapter===e).length}update(e,t){this.t+=e,this.uTime.value=this.t;let n=null,r=!1,i=this.stateAttr.array;for(let e=0;e<this.rings.length;e++){let a=this.rings[e];if(a.state===2)continue;let o=t.x-a.x,s=t.y-a.y,c=t.z-a.z,l=(a.rad||7.5)+1.8,u=Math.hypot(a.tx,a.tz)||1;(o*a.tx+c*a.tz)/u>14&&o*o+c*c<25600?(a.state=2,a.missed=!0,i[e]=2,r=!0):o*o+s*s+c*c<l*l&&(a.state=2,i[e]=2,r=!0,this.chain=this.t-this.lastPass<6?this.chain+1:1,this.lastPass=this.t,this.best[a.chapter]=Math.max(this.best[a.chapter],this.chain),n=a)}r&&(this.stateAttr.needsUpdate=!0);let a=-1;for(let e=0;e<this.rings.length;e++)if(this.rings[e].state!==2){a=e;break}return this.uNext.value=a,this.t-this.lastPass>6&&(this.chain=0),n}},r1=class{constructor(e){this.u={uTime:{value:0}},this.meshes=Y_.map(t=>{let n=new Ni(new os(W.maxX-W.minX+400,4600,1,1),new xs({uniforms:{uTime:this.u.uTime,uOpen:{value:0},uZ:{value:t}},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform float uOpen; varying vec3 vW;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
          float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
          void main(){
            vec2 p = vec2(vW.x, vW.y) * 0.004;
            float a = n(p + vec2(uTime*0.05, -uTime*0.11)) * 0.6 + n(p*2.7 + vec2(-uTime*0.09, -uTime*0.2)) * 0.4;
            float d = distance(cameraPosition, vW);
            float near = smoothstep(15.0, 220.0, d);
            float far = 1.0 - smoothstep(2600.0, 4200.0, d);
            float top = 1.0 - smoothstep(1800.0, 4200.0, vW.y);
            float alpha = (0.1 + 0.36 * a) * top * far * (1.0 - uOpen) * mix(0.35, 1.0, near);
            vec3 c = mix(vec3(0.86, 0.9, 1.0), vec3(1.0, 0.86, 0.6), a);
            gl_FragColor = vec4(c, alpha);
          }`}));return n.position.set(0,2e3,t),n.frustumCulled=!1,n.renderOrder=3,n.visible=!1,e.add(n),n}),this.open=[!1,!1,!1],this.fade=[0,0,0]}setOpen(e,t){this.open[e]=t}firstClosed(){for(let e=0;e<Y_.length;e++)if(!this.open[e])return e;return-1}update(e,t){this.u.uTime.value=t;let n=this.firstClosed();this.meshes.forEach((t,r)=>{this.open[r]&&(this.fade[r]=Math.min(1,this.fade[r]+e/4)),t.material.uniforms.uOpen.value=this.fade[r],t.visible=r===n||this.open[r]&&this.fade[r]<1})}},i1=class{constructor(){this.el=document.createElement(`div`),this.el.className=`jmap gone`,this.el.innerHTML=`<div class="scroll"><div class="mh"><div class="np">यात्रा घरतर्फ</div><div class="en">The Journey Home</div></div>
      <canvas></canvas><div class="mk">M or Esc to close</div></div>`,document.body.appendChild(this.el),this.canvas=this.el.querySelector(`canvas`),this.relief=null}setHeights(e){this.heights=e}buildRelief(){let{data:e,w:t,hgt:n}=this.heights,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createImageData(t,n);for(let r=0;r<n;r++)for(let i=0;i<t;i++){let o=r*t+i,s=e[o],c=e[r*t+Math.min(t-1,i+1)]-e[r*t+Math.max(0,i-1)],l=e[Math.min(n-1,r+1)*t+i]-e[Math.max(0,r-1)*t+i],u=Math.max(.35,Math.min(1.25,.9-c*.006+l*.004)),d,f,p;if(s<2)d=120,f=160,p=175;else if(s>1350)d=236,f=236,p=232;else if(s>900)d=168,f=150,p=128;else{let e=Math.min(1,s/900);d=150+40*e,f=160+10*e,p=110+10*e}let m=o*4;a.data[m]=d*u,a.data[m+1]=f*u,a.data[m+2]=p*u,a.data[m+3]=255}i.putImageData(a,0,0),this.relief=r}open(e){if(!this.heights)return!1;this.relief||this.buildRelief(),this.el.classList.remove(`gone`);let t=this.canvas,n=Math.round(innerHeight*.8),r=Math.round(n*(W.maxX-W.minX)/(W.maxZ-W.minZ)),i=Math.round(Math.min(n*.95,innerWidth*.8-r-40)),a=r+i,o=Math.min(2,devicePixelRatio||1);t.width=a*o,t.height=n*o,t.style.width=a+`px`,t.style.height=n+`px`;let s=t.getContext(`2d`);s.setTransform(o,0,0,o,0,0);let c=e=>(e-W.minX)/(W.maxX-W.minX)*r,l=e=>(W.maxZ-e)/(W.maxZ-W.minZ)*n;s.imageSmoothingEnabled=!0,s.filter=`sepia(0.25) saturate(1.2) contrast(1.15)`,s.drawImage(this.relief,0,0,r,n),s.filter=`none`,Y_.forEach((t,n)=>{e.gatesOpen[n]||(s.fillStyle=`rgba(232,222,200,0.6)`,s.fillRect(0,0,r,l(t)),s.setLineDash([6,5]),s.strokeStyle=`rgba(120,90,50,0.9)`,s.lineWidth=2,s.beginPath(),s.moveTo(0,l(t)),s.lineTo(r,l(t)),s.stroke(),s.setLineDash([]))}),s.strokeStyle=`rgba(60,110,160,0.85)`;for(let e of Uf){s.lineWidth=e.hw1>40?3:1.6,s.beginPath();for(let t=0;t<e.n;t+=8){let n=c(e.xs[t]),r=l(e.z0+t*5);t===0?s.moveTo(n,r):s.lineTo(n,r)}s.stroke()}s.fillStyle=`rgba(70,130,170,0.9)`,s.beginPath(),s.arc(c(G.x),l(G.z),G.r/(W.maxX-W.minX)*r,0,Math.PI*2),s.fill(),s.font=`italic ${Math.round(n*.017)}px Mukta, sans-serif`,s.fillStyle=`rgba(60,35,15,0.8)`,s.textAlign=`left`;for(let[e,t,n]of e1)s.beginPath(),s.arc(c(e),l(t),2,0,Math.PI*2),s.fill(),s.fillText(n,c(e)+5,l(t)+1);s.textAlign=`left`,s.textBaseline=`middle`,kf.forEach(e=>{let t=(e.z0+e.z1)/2;s.font=`600 ${Math.round(n*.022)}px Mukta, sans-serif`,s.fillStyle=`rgba(60,35,15,0.85)`,s.save(),s.translate(6,l(t)),s.rotate(-Math.PI/2),s.textAlign=`center`,s.fillText(e.name.toUpperCase(),0,0),s.restore()});for(let t of e.shrines){let e=c(t.x),n=l(t.z);(!t.final||t.visible)&&(s.beginPath(),s.arc(e,n,t.final?7:5.5,0,Math.PI*2),s.fillStyle=t.lit?`#ffc24a`:`rgba(80,70,60,0.85)`,s.shadowColor=t.lit?`rgba(255,190,80,0.9)`:`transparent`,s.shadowBlur=t.lit?10:0,s.fill(),s.shadowBlur=0,s.lineWidth=1.5,s.strokeStyle=`#3b2412`,s.stroke())}this.drawNepal(s,r,i,n,e);let u=e.player;return s.save(),s.translate(c(u.x),l(u.z)),s.rotate(-u.yaw),s.beginPath(),s.moveTo(0,-9),s.lineTo(6,7),s.lineTo(0,3),s.lineTo(-6,7),s.closePath(),s.fillStyle=`#d8344a`,s.strokeStyle=`#fff`,s.lineWidth=1.5,s.fill(),s.stroke(),s.restore(),!0}drawNepal(e,t,n,r,i){if(n<120)return;e.save(),e.fillStyle=`rgba(120,80,40,0.08)`,e.fillRect(t+8,0,n-8,r);let a=n*.06,o=(n-a*2)/8.5,s=o*1.12,c=r*.42,l=e=>t+a+(e-79.9)*o,u=e=>c-(e-28.4)*s;e.textAlign=`center`,e.font=`${Math.round(r*.04)}px Marcellus, Georgia, serif`,e.fillStyle=`#9c3d16`,e.fillText(`NEPAL`,t+n/2,u(30.6)-r*.02),e.beginPath(),Z_.forEach(([t,n],r)=>r?e.lineTo(l(t),u(n)):e.moveTo(l(t),u(n))),e.closePath(),e.fillStyle=`rgba(214,190,140,0.9)`,e.fill(),e.lineWidth=2,e.strokeStyle=`#7a4a22`,e.stroke(),e.fillStyle=`rgba(255,255,255,0.85)`,e.strokeStyle=`rgba(90,70,60,0.7)`,e.lineWidth=1;let d=[...Z_.slice(11),Z_[0]];for(let t=81;t<88;t+=.5){let n=0;for(;n<d.length-2&&d[n+1][0]<t;)n++;let i=d[n],a=d[n+1],o=Math.max(0,Math.min(1,(t-i[0])/(a[0]-i[0]||1))),s=i[1]+(a[1]-i[1])*o-.32,c=r*.012;e.beginPath(),e.moveTo(l(t)-c,u(s)),e.lineTo(l(t),u(s)-c*1.6),e.lineTo(l(t)+c,u(s)),e.closePath(),e.fill(),e.stroke()}let f=i.done||0;for(let t=0;t<Q_.length-1;t++){let n=Q_[t],r=Q_[t+1];e.setLineDash(t<f?[]:[5,4]),e.lineWidth=t<f?3:2,e.strokeStyle=t<f?`#e08a1e`:`rgba(90,50,20,0.8)`,e.beginPath(),e.moveTo(l(n[1]),u(n[2])),e.lineTo(l(r[1]),u(r[2])),e.stroke()}e.setLineDash([]),e.font=`${Math.round(r*.022)}px Mukta, sans-serif`;for(let[t,n,i]of $_)e.fillStyle=`rgba(60,35,15,0.7)`,e.beginPath(),e.arc(l(n),u(i),2.5,0,6.3),e.fill(),e.fillText(t,l(n),u(i)+r*.03);Q_.forEach(([t,n,i],a)=>{e.beginPath(),e.arc(l(n),u(i),a===3?6:5,0,6.3),e.fillStyle=a<f?`#ffc24a`:a===3?`#ff8f7a`:`#fff4dc`,e.fill(),e.lineWidth=1.5,e.strokeStyle=`#3b2412`,e.stroke(),e.fillStyle=`#3b2412`,e.fillText(t,l(n),u(i)+(a===3?-r*.02:r*.032))});let p=i.player.z,m=0;for(;m<2&&p<Q_[m+1][3];)m++;let h=Q_[m],g=Q_[m+1],_=Math.max(0,Math.min(1,(h[3]-p)/(h[3]-g[3]))),v=l(h[1]+(g[1]-h[1])*_),y=u(h[2]+(g[2]-h[2])*_);e.beginPath(),e.arc(v,y,7,0,6.3),e.fillStyle=`#d8344a`,e.fill(),e.lineWidth=2,e.strokeStyle=`#fff`,e.stroke(),e.font=`italic ${Math.round(r*.024)}px Mukta, sans-serif`,e.fillStyle=`rgba(60,35,15,0.85)`,e.fillText(`Fly home: Chitwan to Machapuchare`,t+n/2,r*.86),e.restore()}close(){this.el.classList.add(`gone`)}},a1=`
.jmap { position: fixed; inset: 0; z-index: 45; display: flex; align-items: center; justify-content: center; padding: 3vh 3vw; background: radial-gradient(ellipse at center, rgba(10,18,27,.64), rgba(6,10,16,.84)); backdrop-filter: blur(8px); pointer-events: auto; }
.jmap .scroll { max-width: 96vw; max-height: 94vh; overflow: auto; background: linear-gradient(145deg, #f1e5cc, #dfc79e); border: 1px solid rgba(255,246,222,.8); border-radius: 8px; padding: calc(var(--u)*1.7) calc(var(--u)*2.4) calc(var(--u)*1.2); box-shadow: 0 2vh 7vh rgba(0,0,0,.48), inset 0 0 0 1px rgba(139,89,41,.36), inset 0 0 22px rgba(146,105,54,.13); display: flex; flex-direction: column; align-items: center; color: #3b2412; }
.jmap .mh { position: relative; text-align: center; margin-bottom: calc(var(--u)*1.1); }
.jmap .np { color: #a64d28; font-size: calc(var(--u)*.85); font-weight: 600; letter-spacing: .24em; line-height: 1.3; }
.jmap .en { font-family: 'Marcellus', Georgia, serif; font-size: calc(var(--u)*2.25); letter-spacing: .09em; }
.jmap canvas { max-width: 88vw; height: auto; border-radius: 3px; box-shadow: 0 8px 24px rgba(71,48,25,.18), 0 0 0 1px rgba(83,52,25,.45); }
.jmap .mk { align-self: flex-end; font-size: max(10px, calc(var(--u)*.82)); letter-spacing: .12em; text-transform: uppercase; color: #775438; margin-top: calc(var(--u)*.8); }
@media (max-width: 700px), (max-height: 560px) {
  .jmap { padding: 2vh 2vw; }
  .jmap .scroll { max-width: 98vw; padding: 14px; }
  .jmap .en { font-size: 22px; }
}
`,o1=document.getElementById(`game`),s1=N_.loadSettings(),c1=new df({canvas:o1,antialias:!1,powerPreference:`high-performance`,stencil:!1});c1.outputColorSpace=Qe,c1.toneMapping=4,c1.toneMappingExposure=1.05,c1.setClearColor(0x9fb8d0);var l1=new Cf(c1,s1.quality);c1.info.autoReset=!1;var u1=0,d1=new q_(c1,s1.quality===`low`?0:s1.quality===`high`?4:2),f1=new Xn;f1.matrixWorldAutoUpdate=!0;var Y=new wc(62,innerWidth/innerHeight,1.5,34e3),p1=new fc(0xbfd4ff,7035456,1.1),m1=new jc(0xffe2b8,2.6);f1.add(p1,m1,m1.target);var h1=Fp();f1.add(h1),f1.add(Ip());var g1=new cp(f1),_1=new Dp(f1),v1=zp(c1);f1.add(v1);var y1=Wp();f1.add(y1);var b1=Gp();f1.add(b1);var x1=Ch(),S1=[...x1.shrines,x1.summit],C1=new Dh(f1,x1.feathers),w1=new $h(f1,S1),T1=new y_(f1,x1.thermals),E1=new n1(f1,x1);g1.setLow(s1.quality===`low`);var D1=new r1(f1),O1=new H_(f1,E1),k1=new U_(f1,E1),A1=new i1;{let e=document.createElement(`style`);e.textContent=a1,document.head.appendChild(e)}var j1=new D_(f1),M1=new d_(f1,x1.shrines),N1=nh();f1.add(N1.root);var P1=new k_(f1),X=new oh,F1=new sh(o1),Z=new hh(document.getElementById(`ui`)),I1=new v_(f1,Z,M1,x1);Z.show(!1);var L1=new vh,R1=[{zen:5218256,hor:0xf4e6c4,sun:0xffd9a0,fog:16e-5,hemiS:0xd6e6ff,hemiG:8021056},{zen:4890828,hor:0xf2e8cf,sun:0xffe2b4,fog:14e-5,hemiS:0xd0e2ff,hemiG:7629382},{zen:5085384,hor:0xf5e2c2,sun:0xffd29c,fog:15e-5,hemiS:0xe0dcff,hemiG:8019010},{zen:4164808,hor:0xe8eef0,sun:0xfff0d8,fog:9e-5,hemiS:0xd0e2ff,hemiG:5922928}].map(e=>({zen:new V(e.zen),hor:new V(e.hor),sun:new V(e.sun),fog:e.fog,hemiS:new V(e.hemiS),hemiG:new V(e.hemiG)})),z1=[-2400,-4800,-7e3],B1=new R(.78,.34,.22).normalize();ff.uSunDir.value.copy(B1);var V1=[0,0,0,0];function H1(e){V1.fill(0);let t=Af(e);V1[t]=1;for(let t=0;t<3;t++){let n=(e-z1[t])/700;if(Math.abs(n)<.5){let e=.5-n,r=e*e*(3-2*e);V1.fill(0),V1[t]=1-r,V1[t+1]=r}}let n=Np.uZenith.value.setRGB(0,0,0),r=Np.uHorizon.value.setRGB(0,0,0),i=Np.uSunColor.value.setRGB(0,0,0),a=0;p1.color.setRGB(0,0,0),p1.groundColor.setRGB(0,0,0);for(let e=0;e<4;e++){let t=V1[e];if(!t)continue;let o=R1[e];n.r+=o.zen.r*t,n.g+=o.zen.g*t,n.b+=o.zen.b*t,r.r+=o.hor.r*t,r.g+=o.hor.g*t,r.b+=o.hor.b*t,i.r+=o.sun.r*t,i.g+=o.sun.g*t,i.b+=o.sun.b*t,p1.color.r+=o.hemiS.r*t,p1.color.g+=o.hemiS.g*t,p1.color.b+=o.hemiS.b*t,p1.groundColor.r+=o.hemiG.r*t,p1.groundColor.g+=o.hemiG.g*t,p1.groundColor.b+=o.hemiG.b*t,a+=o.fog*t}let o=Q.skySat,s=r.r*.2126+r.g*.7152+r.b*.0722;ff.uFogColor.value.setRGB(s*.95+(r.r-s*.95)*o,s*.98+(r.g-s*.98)*o,s*1.04+(r.b-s*1.04)*o),ff.uSunFogColor.value.copy(i).lerp(ff.uFogColor.value,.3+.4*(1-o)),ff.uFogDensity.value=a,m1.color.copy(i)}var Q={skySat:.72,state:`loading`,ready:!1,regionIdx:-1,feathersGot:0,shrinesLit:0,regionDone:[!1,!1,!1,!1],chT:[0,0,0,0,0],light:100,fades:0,checkpoint:null,fadeT:0,gustT:9,gustPhase:0,gustDir:1,hurtCool:0,allLit:!1,finished:!1,endingT:0,time:0,ceilingWarned:!1,shake:0,titleT:0};function U1(e){let t=0;for(let n of x1.shrines)n.region===e&&w1.lit[n.id]&&t++;return t}function W1(e){return x1.shrines.filter(t=>t.region===e).length}function G1(e,t){for(let t of e.feathers)t<x1.feathers.length&&C1.markCollected(t);Q.feathersGot=e.feathers.length;for(let n of e.shrines)n<S1.length&&w1.light(n,t);Q.shrinesLit=e.shrines.filter(e=>e<12).length;for(let e=0;e<4;e++)U1(e)===W1(e)&&c0(e,t);Q.allLit=Q.shrinesLit>=12,w1.setVisible(12,Q.allLit),Q.finished=!!e.finished,Q.finished&&(ff.uRestoreAll.value=1),e.chT&&(Q.chT=e.chT.slice()),J1()}function K1(e){return e<12?Math.floor(e/3):4}function q1(){for(let e=0;e<4;e++)if(!Q.regionDone[e])return e;return 4}function J1(){for(let e=0;e<Y_.length;e++)D1.setOpen(e,Q.regionDone[e]);let e=D1.firstClosed();X.gateZ=e>=0?Y_[e]:null,E1.setUnlocked(q1()),O1.setUnlocked(q1()),k1.setVisible(q1()>=1)}var Y1=[0,.6,1,1.2,0],X1=[`From here on your light fades away from lit lamps. Rings and lamps keep it bright. Mind the kite strings over the valley!`,`Hawks hunt over the hills. When one screams, turn hard!`,`Mountain gusts sweep the Himal. Wind rings are optional guides; light the lamps to open the route. Watch for the arrows and lean into the wind.`];function Z1(e,t){s1.calm||Q.hurtCool>0||(Q.hurtCool=1.2,Q.light=Math.max(0,Q.light-e),Z.hurt(),L1.hurt(),Q.shake=1,t&&Z.toast(t,2.5))}function Q1(e,t,n,r){Q.checkpoint={x:e,y:t,z:n,yaw:r}}function $1(e,t){let n=null,r=1e12;for(let i=0;i<S1.length;i++){if(w1.lit[i]||K1(i)!==q1())continue;let a=S1[i],o=(a.x-e)**2+(a.z-t)**2;o<r&&(r=o,n=a)}return n?Math.atan2(-(n.x-e),-(n.z-t)):0}function e0(){Q.state=`fade`,Q.fadeT=0,Q.fades++,Z.fade(!0),L1.fadeOut()}function t0(){let e=Q.checkpoint||{x:0,y:70,z:150,yaw:0};X.pos.set(e.x,e.y,e.z),X.yaw=$1(e.x,e.z),X.pitch=0,X.speed=28,X.bank=0,X.stamina=X.maxStamina,u0.set(X.pos.x-Math.sin(X.yaw)*-16,X.pos.y+6,X.pos.z-Math.cos(X.yaw)*-16),d0.copy(X.pos),Q.light=100,Q.gustPhase=0,Q.gustT=8,Z.fade(!1),Q.state=`play`,Z.toast(`Back at the last lamp. Follow the rings to keep your light burning.`,4),L0=null}var n0=new R;function r0(e){n0.copy(e).project(Y);let t=innerWidth,n=innerHeight,r=Math.min(t,n)*.08,i=(n0.x*.5+.5)*t,a=(-n0.y*.5+.5)*n,o=n0.z>1,s=i-t/2,c=a-n/2;if(o&&(s=-s,c=-c),o||i<r||i>t-r||a<r||a>n-r){let e=Math.min((t/2-r)/Math.abs(s||.001),(n/2-r)/Math.abs(c||.001));i=t/2+s*e,a=n/2+c*e}else a-=Math.min(t,n)*.05;return{x:i,y:a,angle:Math.atan2(c,s)+Math.PI/2}}function i0(e){let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,`0`)}`}function a0(e){let t=J_[e].region,n=x1.feathers.filter(e=>e.region===t),r=n.filter(e=>C1.collected&&C1.collected[e.id]).length,i=Math.max(4,Math.round(E1.count(e)*.25)),a=1;return(e===4||r>=Math.ceil(n.length*.6))&&a++,E1.best[e]>=i&&a++,{stars:a,stats:`${i0(Q.chT[e])} · ${e===4?``:`feathers ${r}/${n.length} · `}best wind chain ${E1.best[e]}/${i}`}}function o0(e){return e===4?J_[4].title:kf[J_[e].region].name}function s0(e){let{stars:t,stats:n}=a0(e);$.stars=$.stars||[],$.stars[e]=Math.max($.stars[e]||0,t),Z.card(`Chapter ${J_[e].n} complete`,o0(e),t,n,8)}function c0(e,t){if(!Q.regionDone[e]){Q.regionDone[e]=!0;for(let n of x1.shrines)n.region===e&&w1.expand(n.id,1900,t);P1.setCount(Q.regionDone.filter(Boolean).length*3),j1.celebrate(e,t),t||(s0(e),J1(),e<3?(setTimeout(()=>Z.toast(`The mist lifts. The way to ${y0(e+1)} is open.`,5),8500),setTimeout(()=>Z.toast(X1[e],7),14e3)):setTimeout(()=>Z.toast(`A light burns on the summit. The mountain is calling.`,6),8500))}}var $=N_.load();Array.isArray($.letters)||($.letters=[]);function l0(){N_.clear(),location.reload()}var u0=new R(0,90,220),d0=new R(0,70,100),f0=new R,p0=new R;new Gt;var m0=new wn(0,0,0,`YXZ`),h0=62;function g0(){m0.set(X.pitch,X.yaw,-X.bank*.9,`YXZ`),N1.root.position.copy(X.pos),N1.root.quaternion.setFromEuler(m0);let e=Math.min(1,Math.max(0,(30-X.speed)/18)+Math.abs(X.bank)*.6);N1.pose(X.flapPhase,X.wingBeat,X.fold,X.bank,{perch:Q.perch||0,spread:e})}function _0(e){let t=11+X.speed*.06,n=-Math.sin(X.yaw),r=-Math.cos(X.yaw);f0.set(X.pos.x-n*t,X.pos.y+4.6-Math.sin(X.pitch)*t*.6,X.pos.z-r*t);let i=1-Math.exp(-e*4.5);u0.lerp(f0,i);let a=v0(u0.x,u0.z)+3;u0.y<a&&(u0.y=a),p0.set(X.pos.x+n*8,X.pos.y+1+Math.sin(X.pitch)*6,X.pos.z+r*8),d0.lerp(p0,1-Math.exp(-e*8)),Y.position.copy(u0),Q.shake>0&&(Y.position.x+=(Math.random()-.5)*Q.shake*.8,Y.position.y+=(Math.random()-.5)*Q.shake*.8,Q.shake=Math.max(0,Q.shake-e*3)),Y.up.set(Math.sin(X.bank)*.18,1,0).normalize(),Y.lookAt(d0);let o=60+Math.min(18,Math.max(0,X.speed-26)*.35);h0+=(o-h0)*(1-Math.exp(-e*3)),Math.abs(Y.fov-h0)>.01&&(Y.fov=h0,Y.updateProjectionMatrix())}function v0(e,t){return q(e,t)}var y0=e=>kf[e].name.replace(/^The /,`the `),b0=[{a:[-260,75,60],b:[-120,85,-420],l:[260,30,-1e3]},{a:[-980,430,-2880],b:[-820,390,-3120],l:[-420,200,-3500]},{a:[-120,470,-5280],b:[60,440,-5520],l:[-380,300,-5760]},{a:[620,2350,-7550],b:[420,2650,-8050],l:[-40,3100,-9650]}],x0=13,S0=new R,C0=new R,w0=new R,T0=new R;function E0(e){Q.titleT+=e;let t=Math.floor(Q.titleT/x0)%b0.length,n=Q.titleT%x0/x0,r=b0[t];S0.fromArray(r.a),C0.fromArray(r.b),w0.fromArray(r.l);let i=n*n*(3-2*n)*.6+n*.4;Y.position.lerpVectors(S0,C0,i),Y.up.set(0,1,0),Y.lookAt(w0),Y.fov!==55&&(Y.fov=55,Y.updateProjectionMatrix()),T0.subVectors(w0,Y.position).normalize(),X.pos.copy(Y.position).addScaledVector(T0,17),X.pos.x+=-T0.z*4.5,X.pos.z+=T0.x*4.5,X.pos.y-=2.6-Math.sin(Q.titleT*.7)*.6,X.yaw=Math.atan2(-T0.x,-T0.z),X.pitch=-.04,X.bank=Math.sin(Q.titleT*.3)*.15,X.speed=24;let a=Q.titleT%7<1.4;X.flapPhase+=e*(a?11:5),X.wingBeat=a?.9:.18,X.fold=0,g0(),ff.uRestoreAll.value=1}var D0=new R;function O0(e){return!e||e.ch!==q1()?!1:e.kind===`letter`?!$.letters.includes(e.i):!w1.lit[e.i]&&!(w1.hidden&&w1.hidden.has(e.i))}function k0(){if(Q.state!==`play`||Q.finished)return null;if(O0(Q.goal))return Q.goal;let e=q1(),t=I1.target(e,$.letters);if(t)return Q.goal={kind:`letter`,i:t.i,ch:e,key:`L`+t.i,x:t.p.x,y:t.p.y,z:t.p.z};let n=-1,r=1e12;for(let t=0;t<S1.length;t++){if(w1.lit[t]||w1.hidden&&w1.hidden.has(t)||K1(t)!==e)continue;let i=S1[t],a=(i.x-X.pos.x)**2+(i.z-X.pos.z)**2;a<r&&(r=a,n=t)}if(n<0)return Q.goal=null;let i=S1[n];return Q.goal={kind:`lamp`,i:n,ch:e,key:`S`+n,x:i.x,y:i.ringY,z:i.z}}var A0=[{id:`steer`,keys:[`Mouse`,`W A S D`],label:`Steer`,icon:`steer`},{id:`flap`,keys:[`Space`],label:`Flap`,icon:`flap`},{id:`power`,keys:[`Hold Space`],label:`Hold to speed up and climb`,icon:`flap`},{id:`rings`,keys:[],label:`Fly through the rings`,icon:`ring`},{id:`swoop`,keys:[`Shift`],label:`Dive, let go to swoop`,icon:`swoop`},{id:`shine`,keys:[`E`],label:`Shine`,icon:`shine`}],j0={id:`thermal`,keys:[],label:`Circle to rise`,icon:`thermal`},M0={steerT:0,flaps:0,ringsN:0,doneT:0,last:null,thermalShown:!1,done(e){return($.tut||[]).includes(e)},did(e){$.tut||($.tut=[]),this.done(e)||($.tut.push(e),N_.store($),this.last&&this.last.id===e&&(this.doneT=1.2))},update(e){if((Math.abs(X.sx)>.25||Math.abs(X.sy)>.25)&&(this.steerT+=e,this.steerT>.8&&this.did(`steer`)),X.events.includes(`flap`)&&++this.flaps>=2&&this.did(`flap`),B0){if(B0.tick>0){B0.tick-=e,Z.prompt(z0[Math.max(0,B0.cur-1)].p,!0);return}this.last=z0[B0.cur].p,Z.prompt(this.last);return}if(this.doneT>0){this.doneT-=e,Z.prompt(this.last,!0),this.doneT<=0&&(this.last=null);return}if(X.inThermal>.2&&!this.done(`thermal`)){this.thermalT=(this.thermalT||0)+e,this.last=j0,Z.prompt(j0),this.thermalT>4&&this.did(`thermal`);return}let t=null;for(let e of A0)if(!this.done(e.id)){if(e.id===`swoop`&&!$.letters.length||e.id===`shine`&&!this.done(`swoop`))break;t=e;break}this.last=t,Z.prompt(t)}},N0=6,P0=(()=>{let e=new Ni(new ss(.82,1,48),new xi({color:0xffd27a,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}));return e.visible=!1,e.renderOrder=3,f1.add(e),e})();function F0(){if(!(Q.shineCd>0)){Q.shineCd=N0,Q.shineT=0,L1.shine(),Z.flash(),M0.did(`shine`);for(let e of O1.list)(e.state===`warn`||e.state===`dive`)&&e.pos.distanceTo(X.pos)<220&&(e.state=`return`,e.t=0,e.cool=10);for(let e of k1.list)!e.cut&&e.b.distanceTo(X.pos)<90&&(e.cut=!0);for(let e=0;e<12;e++){let e=C1.check(X.pos,70);if(e<0)break;q0(e)}U0(0,!0)}}function I0(e){if(Q.shineCd=Math.max(0,(Q.shineCd||0)-e),Z.setShine(1-Q.shineCd/N0),Q.shineT==null)return;Q.shineT+=e;let t=Q.shineT/.9;t>=1?(P0.visible=!1,Q.shineT=null):(P0.visible=!0,P0.position.copy(X.pos),P0.quaternion.copy(Y.quaternion),P0.scale.setScalar(4+t*70),P0.material.color.setHSL(t*1.5%1,.9,.6),P0.material.opacity=(1-t)*.9)}var L0=null,R0=0,z0=[{n:6,lat:[0,0,9,18,18,9],dy:0,p:{id:`steer`,keys:[`Mouse`,`W A S D`],label:`Steer through the rings`,icon:`steer`}},{n:3,dy:7,p:{id:`flap`,keys:[`Space`],label:`Tap to flap and rise`,icon:`flap`}},{n:4,dy:15,p:{id:`power`,keys:[`Hold Space`],label:`Hold to speed up and climb`,icon:`flap`}},{n:4,dy:-22,p:{id:`swoop`,keys:[`Shift`],label:`Dive, let go to swoop`,icon:`swoop`}},{n:3,dy:0,p:{id:`rings`,keys:[],label:`Follow the rings to the rhino`,icon:`ring`}}],B0=null;function V0(e){let t=X.pos.x,n=X.pos.z,r=e.x-t,i=e.z-n,a=Math.hypot(r,i),o=r/a,s=i/a,c=-s,l=o,u=[],d=[],f=X.pos.y,p=0,m=0,h=Math.min(44,(a-120)/20);z0.forEach((e,r)=>{for(let i=0;i<e.n;i++,p++){let a=50+p*h;e.lat&&(m=e.lat[i]),f+=e.dy;let g=t+o*a+c*m,_=n+s*a+l*m,v=Math.max(f,q(g,_)+22);f=v,u.push({x:g,y:v,z:_,tx:o,tz:s,rad:5,kind:1}),d.push(r)}}),E1.lay(u,0),B0={sec:d,cur:0,tick:0},L0=null}function H0(e){if(!B0)return;let t=E1.rings.findIndex(e=>e.state!==2);if(t<0){B0=null,$.tut.includes(`school`)||($.tut.push(`school`),N_.store($)),U0(0,!0);return}let n=B0.sec[t];n!==B0.cur&&(M0.did(z0[B0.cur].p.id),B0.cur=n,B0.tick=1)}function U0(e,t=!1){if(B0)return;let n=k0();if(!n){L0&&(E1.clear(),L0=null);return}let r=Math.hypot(n.x-X.pos.x,n.z-X.pos.z);R0=E1.offTrail(X.pos)>420&&r>350?R0+e:0,(t||n.key!==L0||R0>4)&&(L0=n.key,R0=0,E1.guide({x:X.pos.x,y:X.pos.y,z:X.pos.z},n,n.ch))}function W0(){let e=k0();Z.markerKind(e&&e.kind===`letter`?`letter`:`lamp`),e?G0(e.x,e.y,e.z):Z.marker(0,0,0,!1,0,!1)}function G0(e,t,n){D0.set(e,t,n);let r=D0.distanceTo(X.pos);D0.project(Y);let i=innerWidth,a=innerHeight,o=(D0.x*.5+.5)*i,s=(-D0.y*.5+.5)*a,c=D0.z>1,l=Math.min(i,a)*.06,u=c||o<l||o>i-l||s<l||s>a-l,d=0;if(u){let e=o-i/2,t=s-a/2;c&&(e=-e,t=-t,Math.abs(t)<1&&Math.abs(e)<1&&(t=1));let n=Math.min((i/2-l)/Math.abs(e||.001),(a/2-l)/Math.abs(t||.001));o=i/2+e*n,s=a/2+t*n,d=Math.atan2(t,e)+Math.PI/2}Z.marker(o,s,r,u,d,!0)}function K0(e){$.letters.push(e),N_.store($),I1.show(e),L1.feather(),setTimeout(()=>L1.feather(),180),Q.light=Math.min(100,Q.light+30)}function q0(e){Q.light=Math.min(100,Q.light+5),C1.markCollected(e),Q.feathersGot++,$.feathers.push(e),N_.store($),L1.feather(),T1.sparkle&&T1.sparkle(X.pos),Q.feathersGot===1&&Z.toast(`A Danphe feather! Each one lets your wings carry you higher.`,4.5)}function J0(e){w1.light(e);{let t=S1[e];Q1(t.x,t.ringY+25,t.z,0),Q.light=100}$.shrines.push(e),e<12&&Q.shrinesLit++,Z.flash(),Q.shake=.6;let t=S1[e];if(t.final){s0(4),Y0(),N_.store($);return}let n=t.region,r=U1(n),i=W1(n);r===i?(c0(n,!1),L1.shrine(!0),Z.toast(`${kf[n].name} is whole again. New companions join your flight.`,4)):(L1.shrine(!1),Z.toast(`${t.name} lit. ${i-r} more in ${y0(n)}.`,3.5)),Q.shrinesLit>=12&&!Q.allLit&&(Q.allLit=!0,w1.setVisible(12,!0)),N_.store($)}function Y0(){I1.hide(),Q.state=`ending`,Q.endingT=0,$.finished=!0,L1.shrine(!0),Z.show(!1),F1.showTouch(!1),F1.unlock(),X0.ending(()=>{Q.state=`play`,Q.perch=0,Z.show(!0),F1.showTouch(!0),F1.lock()})}var X0=new gh({settings:s1,audio:L1,quality:l1,touchMode:F1.touchMode,onSettings(e){N_.saveSettings(e),F1.sensitivity=e.sensitivity,F1.invertY=e.invertY,L1.setVolumes(e.master,e.music,e.sfx),l1.tierName!==e.quality&&(l1.tierName=e.quality,l1.scale=1,dv()),g1.setLow(e.quality===`low`),document.querySelector(`#ui .fps`).classList.toggle(`gone`,!e.showFps)},onResume(){$0()},onRestart(){l0()},onTitle(){location.reload()}});F1.sensitivity=s1.sensitivity,F1.invertY=s1.invertY,document.querySelector(`#ui .fps`).classList.toggle(`gone`,!s1.showFps);function Z0(){if(Q.state!==`play`){if(document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),L1.start(),L1.setVolumes(s1.master,s1.music,s1.sfx),document.getElementById(`title`).classList.add(`hidden`),document.getElementById(`credits`).classList.add(`gone`),Q.state=`play`,Z.show(!0),F1.showTouch(!0),F1.lock(),$.pos?(X.pos.set($.pos[0],$.pos[1],$.pos[2]),X.yaw=$.pos[3]||0):(X.pos.set(0,70,150),X.yaw=0),X.gateZ!=null&&X.pos.z<X.gateZ+100&&(X.pos.z=X.gateZ+250),X.pitch=0,X.speed=28,X.bank=0,X.sx=0,X.sy=0,!Q.checkpoint){let e=$.shrines.filter(e=>e<12&&K1(e)===q1());if(e.length){let t=S1[e[e.length-1]];Q1(t.x,t.ringY+25,t.z,0)}else q1()>0&&q1()<4?Q1(0,320,Y_[q1()-1]-150,0):Q1(X.pos.x,X.pos.y,X.pos.z,X.yaw)}if(Q.light=100,u0.set(X.pos.x,X.pos.y+6,X.pos.z+16),d0.copy(X.pos),Q.regionIdx=-1,Q.introT=0,B0=null,!$.shrines.length&&!$.feathers.length&&!$.letters.length){if($.tut||($.tut=[]),!$.tut.includes(`school`)){let e=I1.target(0,$.letters);e&&(X.pos.set(0,70,150),X.yaw=Math.atan2(-+e.p.x,-(e.p.z-150)),X.speed=32,u0.set(X.pos.x+Math.sin(X.yaw)*16,X.pos.y+6,X.pos.z+Math.cos(X.yaw)*16),V0({x:e.p.x,z:e.p.z}))}I1.intro()}else Z.toast($.finished?`Welcome home. Nepal is in full colour.`:`Mother is still calling. Keep flying north, little one.`,5)}}function Q0(){Q.state===`play`&&(Q.state=`pause`,F1.showTouch(!1),F1.unlock(),X0.pause())}function $0(){Q.state===`pause`&&(Q.state=`play`,F1.showTouch(!0),X0.close(),F1.lock())}F1.onUnlock=()=>{Q.state===`play`&&Q0()},o1.addEventListener(`click`,()=>{!F1.touchMode&&Q.state===`play`&&!F1.locked&&F1.lock()});function ev(){Q.state===`play`&&(I1.hide(),A1.open({gatesOpen:Y_.map((e,t)=>Q.regionDone[t]),shrines:S1.map((e,t)=>({x:e.x,z:e.z,lit:!!w1.lit[t],final:!!e.final,visible:!(w1.hidden&&w1.hidden.has(t))})),player:{x:X.pos.x,z:X.pos.z,yaw:X.yaw},done:Q.regionDone.slice(0,3).filter(Boolean).length+ +!!Q.finished})&&(Q.state=`map`,F1.showTouch(!1),F1.unlock()))}function tv(){Q.state===`map`&&(A1.close(),Q.state=`play`,F1.showTouch(!0),F1.lock())}if(A1.el.addEventListener(`click`,tv),F1.touchMode){let e=(e,t)=>e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),t()});e(Z.el.pauseBtn,Q0),e(Z.el.mapBtn,ev),e(Z.el.shine,()=>F1.pressKey(`KeyE`));let t=e=>{F1.touchDive=e&&F1.touchActive,Z.el.diveBtn.classList.toggle(`on`,F1.touchDive)};e(Z.el.diveBtn,()=>t(!0));for(let e of[`pointerup`,`pointercancel`,`pointerleave`])Z.el.diveBtn.addEventListener(e,()=>t(!1))}addEventListener(`keydown`,e=>{e.code===`KeyM`||e.code===`Tab`?(e.preventDefault(),Q.state===`play`?ev():Q.state===`map`&&tv()):Q.state===`map`&&e.code===`Escape`?tv():(e.code===`Escape`||e.code===`KeyP`)&&(Q.state===`play`?Q0():Q.state===`pause`&&X0.isTop()&&$0())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Q0()});var nv=document.getElementById(`play`),rv=document.getElementById(`newgame`);nv.addEventListener(`click`,()=>{F1.touchMode&&document.documentElement.requestFullscreen?.({navigationUI:`hide`})?.catch(()=>{}),L1.start(),L1.ui(),Z0()}),rv.addEventListener(`click`,()=>{iv()&&l0()});function iv(){return rv.dataset.armed?!0:(rv.dataset.armed=`1`,rv.textContent=`Erase progress?`,setTimeout(()=>{delete rv.dataset.armed,rv.textContent=`New journey`},3e3),!1)}for(let e of[nv,rv])e.addEventListener(`mouseenter`,()=>L1.ui());var av=document.querySelector(`#loadbar i`),ov=document.getElementById(`loadtxt`),sv=new Worker(new URL(new URL(`worker-Cct8Shsp.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),cv=0,lv=1;sv.onmessage=e=>{let t=e.data;if(t.type===`map`)A1.setHeights(t.map);else if(t.type===`tex`)g1.setLayers(t.tex,c1);else if(t.type===`chunk`){g1.addChunk(t.chunk),cv=t.done,lv=t.total;let e=Math.round(cv/lv*100);av.style.width=e+`%`}else t.type===`veg`?_1.build(t.veg):t.type===`done`&&(sv.terminate(),N1.ready.then(uv))},sv.postMessage({type:`build`,px:0,pz:-200});function uv(){G1($,!0);let e=j1.fx.filter(e=>!e.visible);e.forEach(e=>e.visible=!0);let t=P1.mesh.count;P1.mesh.count=1,d1.sort(f1),c1.compile(f1,Y),e.forEach(e=>e.visible=!1),P1.mesh.count=t,Q.ready=!0,Q.state=`title`,Q.skySat=1,ov.textContent=$.shrines.length||$.feathers.length?`${$.shrines.filter(e=>e<12).length} of 12 shrines lit · ${$.feathers.length} feathers`:``,nv.disabled=!1,nv.textContent=$.shrines.length||$.feathers.length?`Continue`:`Begin`,($.shrines.length||$.feathers.length)&&rv.classList.remove(`gone`),nv.focus(),setTimeout(()=>document.getElementById(`still`).classList.add(`hidden`),250),document.getElementById(`loadbar`).classList.add(`gone`)}function dv(){let e=innerWidth,t=innerHeight;Y.aspect=e/t,Y.updateProjectionMatrix(),l1.apply(e,t);let n=c1.getDrawingBufferSize(fv).y/(2*Math.tan(Wt.degToRad(Y.fov)/2));C1.setPointScale(n*.05),w1.setPointScale(n*.05),T1.setPointScale(n*.05),j1.setPointScale(n*.05)}var fv=new L;addEventListener(`resize`,dv),dv();var pv=performance.now(),mv=0,hv=0,gv=0,_v={frames:[],record:!1},vv=0;function yv(){let e=performance.now(),t=Math.max(0,(e-pv)/1e3);pv=e;let n=Math.min(t,.05),r=t*1e3;_v.record&&_v.frames.push(r),(Q.state===`play`||Q.state===`title`||Q.state===`ending`)&&l1.sample(r,innerWidth,innerHeight),Q.time+=n,F1.update(n);let i=Q.state===`play`&&Math.abs(X.pos.x-G.x)<1600&&Math.abs(X.pos.z-G.z)<1900;if(v1.userData.updateSimulation(n,i),ff.uTime.value=Q.time,Q.introT!==void 0&&Q.introT<4){Q.introT+=n;let e=+!!Q.finished;ff.uRestoreAll.value=e+(1-e)*Math.max(0,1-Q.introT/3.5)}if(Q.state===`play`){X.ceiling=wh(Q.feathersGot,Q.shrinesLit,Q.allLit||Q.finished),X.maxStamina=Math.min(8,3+Math.floor(Q.feathersGot/15)),X.update(n,F1,x1.thermals);for(let e of X.events)if(e===`flap`)L1.flap();else if(e===`power`)L1.swoop(.35),M0.did(`power`);else if(e===`swoop`)L1.swoop(X.swoopPower),Q.shake=.35,M0.did(`swoop`);else if(e===`bump`)L1.bump(),Q.shake=.8,Q.hurtCool<=0&&!s1.calm&&Y1[q1()]>0&&(Q.light=Math.max(0,Q.light-8),Q.hurtCool=.8,Z.hurt());else if(e===`splash`)L1.splash(),j1.splash(X.pos);else if(e===`bounds`)Z.toast(`Strong mountain winds turn you back.`,2.5);else if(e===`gate`){let e=q1();Z.toast(`The mist will not part yet. Light the shrines of ${y0(J_[e].region)} first.`,3.5)}g0(),_0(n),U0(n),(F1.pressed(`KeyE`)||F1.pressed(`KeyF`)||F1.middle)&&F0(),I0(n);let e=E1.update(n,X.pos);H0(n),M0.update(n),e&&(X.speed=Math.min(X.speed+10,78),X.stamina=Math.min(X.maxStamina,X.stamina+.4),L1.ring(E1.chain),++M0.ringsN>=2&&M0.did(`rings`),Z.chain(E1.chain),T1.sparkle&&T1.sparkle(X.pos)),e&&(Q.light=Math.min(100,Q.light+14));let t=q1();t===4&&Q.finished||(Q.chT[t]+=n),Q.hurtCool-=n;let r=!1;for(let e=0;e<S1.length;e++){if(!w1.lit[e])continue;let t=S1[e];if((t.x-X.pos.x)**2+(t.z-X.pos.z)**2<176400){r=!0;break}}s1.calm||Q.finished||Y1[t]===0?Q.light=100:r?Q.light=Math.min(100,Q.light+12*n):Q.light-=Y1[t]*(X.overCeiling>0?2:1)*n;let i=O1.update(n,performance.now()/1e3,X.pos,!s1.calm);if(i.warn&&i.warn.state===`warn`&&!i.warn.screamed&&(i.warn.screamed=!0,L1.screech()),i.warn&&i.warn.state!==`warn`&&(i.warn.screamed=!1),i.hit&&Z1(26,`A hawk strikes! Your light flickers.`),i.warn){let e=r0(i.warn.pos);Z.warnAt(e.x,e.y,e.angle,!0)}if(k1.update(n,performance.now()/1e3,X.pos,!0)&&Z1(18,`Tangled in a kite string!`),!s1.calm&&t>=3&&X.pos.z<-7e3){if(Q.gustT-=n,Q.gustPhase===0&&Q.gustT<=0)Q.gustPhase=1,Q.gustT=1.4,Q.gustDir=Math.random()<.5?-1:1,L1.gust(),Z.toast(Q.gustDir>0?`Gust from the left!`:`Gust from the right!`,1.6);else if(Q.gustPhase===1&&Q.gustT<=0)Q.gustPhase=2,Q.gustT=2.6;else if(Q.gustPhase===2){let e=Math.cos(X.yaw),t=-Math.sin(X.yaw);X.pos.x+=e*Q.gustDir*17*n,X.pos.z+=t*Q.gustDir*17*n,X.pos.y-=3*n,Q.gustT<=0&&(Q.gustPhase=0,Q.gustT=7+Math.random()*6)}Q.gustPhase===1&&Z.warnAt(Q.gustDir>0?innerWidth*.1:innerWidth*.9,innerHeight*.5,Q.gustDir>0?-Math.PI/2:Math.PI/2,!0)}else Q.gustPhase=0;!i.warn&&Q.gustPhase!==1&&Z.warnAt(0,0,0,!1),Z.setLight(Math.max(0,Q.light),s1.calm||Q.finished||Y1[t]===0),Q.light<=0&&e0();{let e=J_[t],n=t===4?+!!w1.lit[12]:U1(e.region),r=t===4?1:W1(e.region),i=t===4?`Chapter ${e.n} · ${e.title}`:`Chapter ${e.n} · ${kf[e.region].name}`,a=Q.finished?`Nepal is whole again. Fly free. (M: map)`:`Follow the rings · M: map`,o=!Q.finished&&t<4?I1.goal(t,$.letters):null;Z.objective(i,Q.finished?`Free flight`:o||e.goal,Q.finished?r:n,r,a)}Z.route(X.pos.z,Q.regionDone.slice(0,3).filter(Boolean).length+ +!!Q.finished);{let e=I1.update(n,X.pos,t,$.letters,Y.position);e>=0&&K0(e)}let a=C1.check(X.pos,11);a>=0&&q0(a);let o=w1.check(X.pos);o>=0&&J0(o);let s=Af(X.pos.z);s!==Q.regionIdx&&(Q.regionIdx=s,Z.region(kf[s]),L1.region=s),X.overCeiling>20&&!Q.ceilingWarned&&(Q.ceilingWarned=!0,Z.toast(`The air grows thin. Gather more feathers to fly higher.`,4)),X.overCeiling<1&&Q.ceilingWarned&&Math.random()<.002&&(Q.ceilingWarned=!1),Z.set(`f`,Z.el.f,String(Q.feathersGot)),Z.set(`s`,Z.el.s,`${Q.shrinesLit} / 12`),Z.set(`a`,Z.el.a,String(Math.max(0,Math.round(X.pos.y)))),Z.set(`c`,Z.el.c,String(Math.round(X.ceiling))),Z.setStamina(X.stamina,X.maxStamina),Z.style(`fr`,Z.el.frost,`opacity`,Math.min(1,X.overCeiling/120).toFixed(2)),vv+=n,vv>5&&(vv=0,$.chT=Q.chT.map(e=>Math.round(e)),$.pos=[Math.round(X.pos.x),Math.round(X.pos.y),Math.round(X.pos.z),+X.yaw.toFixed(2)],N_.store($))}else if(Q.state===`fade`)Q.fadeT+=n,Q.fadeT>2.2&&t0();else if(Q.state===`photo`)Y.position.copy(bv.p),Y.up.set(0,1,0),Y.lookAt(bv.l),Y.fov!==60&&(Y.fov=60,Y.updateProjectionMatrix());else if(Q.state===`title`||Q.state===`loading`)E0(n);else if(Q.state===`ending`){Q.endingT+=n,ff.uRestoreAll.value=Math.min(1,Q.endingT/9);let e=x1.summit,t=I1.nest.position;if(I1.update(n,null,-1,$.letters,Y.position),Q.endingT<10){let e=Math.min(1,Q.endingT/3);X.pos.lerp(f0.set(t.x-.4,t.y+.9,t.z-1.6),.04+e*.1);{let e=Math.exp(-n*6);X.pitch*=e,X.bank*=e}X.wingBeat=.5*(1-e),X.fold=0,Q.perch=Math.min(1,Math.max(0,(Q.endingT-1.5)/2.5)),X.speed=12;let r=.6+Q.endingT*.05,i=t.x+Math.cos(r)*12,a=t.z+Math.sin(r)*12;Y.position.set(i,Math.max(t.y+4+Q.endingT*.3,q(i,a)+3),a),Y.up.set(0,1,0),Y.lookAt(t.x,t.y-3.2,t.z)}else{Q.perch=1;let n=Q.endingT-10,r=n*.08+.6,i=13+Math.min(1,n/6)**2*420;Y.position.set(t.x+Math.cos(r)*i,t.y+5+Math.min(1,n/6)*(e.ringY+120-t.y),t.z+Math.sin(r)*i),Y.up.set(0,1,0),Y.lookAt(t.x,t.y+Math.min(1,n/6)*(e.ringY-60-t.y),t.z)}X.flapPhase+=n*5,g0()}let a=Y.position.z;H1(Q.state===`play`?X.pos.z:a);let o=Af(a),s=.72+.28*Math.max(ff.uRestoreAll.value,U1(o)/W1(o));if(Q.skySat+=(s-Q.skySat)*(1-Math.exp(-n*.8)),Np.uSkySat.value=Q.skySat,ff.uGreyTint.value.setRGB(.93,.96,1.03),b1.visible=l1.tierName!==`low`&&l1.scale>.75,m1.position.copy(Y.position).addScaledVector(B1,1e3),m1.target.position.copy(Y.position),h1.position.copy(Y.position),h1.scale.setScalar(2e4),w1.beacons.material.uniforms.uVis.value=Q.state===`title`||Q.state===`loading`?0:1,w1.update(n),T1.update(n,Y.position),D1.update(n,performance.now()/1e3),P1.update(n,X,Q.time),j1.update(n,Y.position),M1.update(Y),_1.update(Y.position,Y),g1.update(Y.position),L1.update(n,X,Q.state===`play`),Z.update(n),W0(),(u1-=t)<0&&(u1=1,d1.sort(f1)),c1.info.reset(),Bp.tDepth.value=d1.rtA.depthTexture,Bp.uNF.value.set(Y.near,Y.far),c1.getDrawingBufferSize(Bp.uRes.value),d1.render(f1,Y),F1.endFrame(),mv+=r,hv++,gv+=t,gv>.5){let e=Math.round(1e3/(mv/hv)),t=Z.el.fps;Z.set(`fps`,t,`${e} fps · ${(l1.pr||1).toFixed(2)}x · ${c1.info.render.calls} draws`),t.classList.toggle(`warn`,e<50),mv=0,hv=0,gv=0}}c1.setAnimationLoop(yv);var bv={p:new R,l:new R};window.__danphe={get school(){return B0},heritage:M1,story:I1,hawks:O1,kites:k1,damage:Z1,terrain:g1,TERRAIN_U:hf,bird:N1,rings:E1,gates:D1,jmap:A1,openMap:ev,hud:Z,scene:f1,game:Q,flight:X,quality:l1,renderer:c1,perf:_v,content:x1,shrines:w1,feathers:C1,camera:Y,startPlay:Z0,onShrine:J0,onFeather:q0,get save(){return $},view(e,t,n,r,i,a){bv.p.set(e,t,n),bv.l.set(r,i,a),Q.state=`photo`,Z.show(!1)}};