var go=1001,el=1003,J=1006,au=1008,i=1009,a=1014,o=1015,s=1016,c=1023,l=1026,u=1027,d=1028,f=1030,p=2300,m=`srgb`,h=`srgb-linear`,g=`linear`,_=`srgb`,v=35048,y=`300 es`;function b(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var x={};function S(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function C(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function w(...e){e=C(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function T(...e){e=C(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function E(...e){let t=e.join(` `);t in x||(x[t]=!0,w(...e))}var D={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},O=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},k=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),A=Math.PI/180,j=180/Math.PI;function M(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(k[e&255]+k[e>>8&255]+k[e>>16&255]+k[e>>24&255]+`-`+k[t&255]+k[t>>8&255]+`-`+k[t>>16&15|64]+k[t>>24&255]+`-`+k[n&63|128]+k[n>>8&255]+`-`+k[n>>16&255]+k[n>>24&255]+k[r&255]+k[r>>8&255]+k[r>>16&255]+k[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function P(e,t,n){return(1-n)*e+n*t}function F(e){return 2**Math.floor(Math.log2(e))}function I(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ee(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=I(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function te(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=I(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:w(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return re.copy(this).projectOnVector(e),this.sub(re)}reflect(e){return this.sub(re.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},re=new R,z=new ne,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return E(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ie.makeScale(e,t)),this}rotate(e){return E(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ie.makeRotation(-e)),this}translate(e,t){return E(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ie.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ie=new B,ae=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oe=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),V=function(){let e={enabled:!0,workingColorSpace:h,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=se(e.r),e.g=se(e.g),e.b=se(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ce(e.r),e.g=ce(e.g),e.b=ce(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?g:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[h]:{primaries:t,whitePoint:r,transfer:g,toXYZ:ae,fromXYZ:oe,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:m},outputColorSpaceConfig:{drawingBufferColorSpace:m}},[m]:{primaries:t,whitePoint:r,transfer:_,toXYZ:ae,fromXYZ:oe,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:m}}}),e}();function se(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ce(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var le,ue=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{le===void 0&&(le=b(`canvas`)),le.width=e.width,le.height=e.height;let t=le.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=le}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=b(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=se(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(se(t[e]/255)*255):t[e]=se(t[e]);return{data:t,width:e.width,height:e.height}}return w(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},de=0,fe=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:de++}),this.uuid=M(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pe(r[t].image)):e.push(pe(r[t]))}else e=pe(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ue.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(w(`Texture: Unable to serialize Texture.`),{})}var me=0,he=new R,ge=class e extends O{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=go,a=go,o=J,s=au,l=c,u=i,d=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:me++}),this.uuid=M(),this.name=``,this.source=new fe(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(he).x}get height(){return this.source.getSize(he).y}get depth(){return this.source.getSize(he).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){w(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?w(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case go:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case go:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ge.DEFAULT_IMAGE=null,ge.DEFAULT_MAPPING=300,ge.DEFAULT_ANISOTROPY=1;var H=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=N(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_e=class extends O{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:J,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new H(0,0,e,t),this.scissorTest=!1,this.viewport=new H(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ge({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:J,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fe(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},et=class extends _e{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tt=class extends ge{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nt=class extends et{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new tt(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},rt=class extends ge{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/it.setFromMatrixColumn(e,0).length(),i=1/it.setFromMatrixColumn(e,1).length(),a=1/it.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ot,e,st)}lookAt(e,t,n){let r=this.elements;return ut.subVectors(e,t),ut.lengthSq()===0&&(ut.z=1),ut.normalize(),ct.crossVectors(n,ut),ct.lengthSq()===0&&(Math.abs(n.z)===1?ut.x+=1e-4:ut.z+=1e-4,ut.normalize(),ct.crossVectors(n,ut)),ct.normalize(),lt.crossVectors(ut,ct),r[0]=ct.x,r[4]=lt.x,r[8]=ut.x,r[1]=ct.y,r[5]=lt.y,r[9]=ut.y,r[2]=ct.z,r[6]=lt.z,r[10]=ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=it.set(r[0],r[1],r[2]).length(),o=it.set(r[4],r[5],r[6]).length(),s=it.set(r[8],r[9],r[10]).length();i<0&&(a=-a),at.copy(this);let c=1/a,l=1/o,u=1/s;return at.elements[0]*=c,at.elements[1]*=c,at.elements[2]*=c,at.elements[4]*=l,at.elements[5]*=l,at.elements[6]*=l,at.elements[8]*=u,at.elements[9]*=u,at.elements[10]*=u,t.setFromRotationMatrix(at),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},it=new R,at=new U,ot=new R(0,0,0),st=new R(1,1,1),ct=new R,lt=new R,ut=new R,W=new U,dt=new ne,ft=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:w(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return W.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dt.setFromEuler(this),this.setFromQuaternion(dt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ft.DEFAULT_ORDER=`XYZ`;var pt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},G=0,mt=new R,K=new ne,q=new U,ht=new R,gt=new R,_t=new R,en=new ne,tn=new R(1,0,0),nn=new R(0,1,0),rn=new R(0,0,1),an={type:`added`},on={type:`removed`},sn={type:`childadded`,child:null},cn={type:`childremoved`,child:null},ln=!0,un=!0,dn=class e extends O{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G++}),this.uuid=M(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new ft,r=new ne,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new B}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=ln,this.matrixWorldAutoUpdate=un,this.matrixWorldNeedsUpdate=!1,this.layers=new pt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return K.setFromAxisAngle(e,t),this.quaternion.multiply(K),this}rotateOnWorldAxis(e,t){return K.setFromAxisAngle(e,t),this.quaternion.premultiply(K),this}rotateX(e){return this.rotateOnAxis(tn,e)}rotateY(e){return this.rotateOnAxis(nn,e)}rotateZ(e){return this.rotateOnAxis(rn,e)}translateOnAxis(e,t){return mt.copy(e).applyQuaternion(this.quaternion),this.position.add(mt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tn,e)}translateY(e){return this.translateOnAxis(nn,e)}translateZ(e){return this.translateOnAxis(rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(q.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ht.copy(e):ht.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?q.lookAt(gt,ht,this.up):q.lookAt(ht,gt,this.up),this.quaternion.setFromRotationMatrix(q),r&&(q.extractRotation(r.matrixWorld),K.setFromRotationMatrix(q),this.quaternion.premultiply(K.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?T(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null):T(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),q.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),q.multiply(e.parent.matrixWorld)),e.applyMatrix4(q),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gt,e,_t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gt,en,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return E(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ln}static set DEFAULT_MATRIX_AUTO_UPDATE(e){E(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ln=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return E(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),un}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){E(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),un=e}};dn.DEFAULT_UP=new R(0,1,0);var fn=class extends dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pn={type:`move`},mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gn={h:0,s:0,l:0},_n={h:0,s:0,l:0};function er(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var tr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=m){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,V.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=V.workingColorSpace){return this.r=e,this.g=t,this.b=n,V.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=V.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=er(i,r,e+1/3),this.g=er(i,r,e),this.b=er(i,r,e-1/3)}return V.colorSpaceToWorking(this,r),this}setStyle(e,t=m){function n(t){t!==void 0&&parseFloat(t)<1&&w(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:w(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);w(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=m){let n=hn[e.toLowerCase()];return n===void 0?w(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=se(e.r),this.g=se(e.g),this.b=se(e.b),this}copyLinearToSRGB(e){return this.r=ce(e.r),this.g=ce(e.g),this.b=ce(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=m){return V.workingToColorSpace(nr.copy(this),e),Math.round(N(nr.r*255,0,255))*65536+Math.round(N(nr.g*255,0,255))*256+Math.round(N(nr.b*255,0,255))}getHexString(e=m){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=V.workingColorSpace){V.workingToColorSpace(nr.copy(this),t);let n=nr.r,r=nr.g,i=nr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=V.workingColorSpace){return V.workingToColorSpace(nr.copy(this),t),e.r=nr.r,e.g=nr.g,e.b=nr.b,e}getStyle(e=m){V.workingToColorSpace(nr.copy(this),e);let t=nr.r,n=nr.g,r=nr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(_n),gn.s===0&&(gn.h=_n.h),_n.s===0&&(_n.h=gn.h);let n=P(gn.h,_n.h,t),r=P(gn.s,_n.s,t),i=P(gn.l,_n.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nr=new tr;tr.NAMES=hn;var rr=class extends dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ft,this.environmentIntensity=1,this.environmentRotation=new ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=new R,ar=new R,or=new R,sr=new R,cr=new R,lr=new R,ur=new R,dr=new R,fr=new R,pr=new R,mr=new H,hr=new H,gr=new H,_r=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ir.subVectors(e,t),r.cross(ir);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ir.subVectors(r,t),ar.subVectors(n,t),or.subVectors(e,t);let a=ir.dot(ir),o=ir.dot(ar),s=ir.dot(or),c=ar.dot(ar),l=ar.dot(or),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sr)!==null&&sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sr.x),s.addScaledVector(a,sr.y),s.addScaledVector(o,sr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return mr.setScalar(0),hr.setScalar(0),gr.setScalar(0),mr.fromBufferAttribute(e,t),hr.fromBufferAttribute(e,n),gr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mr,i.x),a.addScaledVector(hr,i.y),a.addScaledVector(gr,i.z),a}static isFrontFacing(e,t,n,r){return ir.subVectors(n,t),ar.subVectors(e,t),ir.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ir.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),ir.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;cr.subVectors(r,n),lr.subVectors(i,n),dr.subVectors(e,n);let s=cr.dot(dr),c=lr.dot(dr);if(s<=0&&c<=0)return t.copy(n);fr.subVectors(e,r);let l=cr.dot(fr),u=lr.dot(fr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(cr,a);pr.subVectors(e,i);let f=cr.dot(pr),p=lr.dot(pr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(lr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ur.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ur,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(cr,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ni):ni.fromBufferAttribute(r,t),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ui),di.subVectors(this.max,ui),ii.subVectors(e.a,ui),ai.subVectors(e.b,ui),oi.subVectors(e.c,ui),!hi(mi,ii,ai,oi,di)))return!1;si.subVectors(ai,ii),ci.subVectors(oi,ai),li.subVectors(ii,oi);let t=[0,-si.z,si.y,0,-ci.z,ci.y,0,-li.z,li.y,si.z,0,-si.x,ci.z,0,-ci.x,li.z,0,-li.x,-si.y,si.x,0,-ci.y,ci.x,0,-li.y,li.x,0];return hi(t,ii,ai,oi,di)?(fi.crossVectors(si,ci),t=[fi.x,fi.y,fi.z],hi(t,ii,ai,oi,di)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new R,new R,new R,new R,new R,new R,new R,new R],ni=new R,ri=new ei,ii=new R,ai=new R,oi=new R,si=new R,ci=new R,li=new R,ui=new R,di=new R,fi=new R,pi=new R,mi=[1,0,0,0,1,0,0,0,1];function hi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pi.fromArray(e,a);let o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),s=t.dot(pi),c=n.dot(pi),l=r.dot(pi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gi=new R,_i=new L,ea=0,ta=class extends O{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=o,this.version=0,this._normalizationScale=e===void 0?void 0:I(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXY(t,_i.x,_i.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix3(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ee(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?te(e,this.array):Math.round(e*t)}},na=class extends ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ra=class extends ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ia=class extends ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},aa=new ei,oa=new R,sa=new R,ca=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?aa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(sa)),this.expandByPoint(oa.copy(e.center).sub(sa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},la=0,ua=new U,da=new dn,fa=new R,pa=new ei,ma=new ei,ha=new R,ga=new R,_a=new R,eo=class e extends O{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=M(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ra:na)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ua.makeRotationFromQuaternion(e),this.applyMatrix4(ua),this}rotateX(e){return ua.makeRotationX(e),this.applyMatrix4(ua),this}rotateY(e){return ua.makeRotationY(e),this.applyMatrix4(ua),this}rotateZ(e){return ua.makeRotationZ(e),this.applyMatrix4(ua),this}translate(e,t,n){return ua.makeTranslation(e,t,n),this.applyMatrix4(ua),this}scale(e,t,n){return ua.makeScale(e,t,n),this.applyMatrix4(ua),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ia(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&w(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)T(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pa.setFromBufferAttribute(n),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,pa.min),_a.addVectors(this.boundingBox.max,pa.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(pa.min),this.boundingBox.expandByPoint(pa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&T(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)T(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(pa.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ma.setFromBufferAttribute(n),this.morphTargetsRelative?(ga.addVectors(pa.min,ma.min),_a.addVectors(pa.max,ma.max),pa.expandByPoint(ga),pa.expandByPoint(_a)):(pa.expandByPoint(ma.min),pa.expandByPoint(ma.max))}pa.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ha.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ha));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ha.fromBufferAttribute(a,t),o&&(fa.fromBufferAttribute(e,t),ha.add(fa)),r=Math.max(r,n.distanceToSquared(ha))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&T(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){T(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ha.fromBufferAttribute(e,t),ha.normalize(),e.setXYZ(t,ha.x,ha.y,ha.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ta(a,r,i)}if(this.index===null)return w(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=M()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=no(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=no(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function no(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=M()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ro=new R,io=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:I(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix4(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyNormalMatrix(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.transformDirection(e),this.setXYZ(t,ro.x,ro.y,ro.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){S(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){S(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ee(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?te(e,this.data.array):Math.round(e*t)}},ao=new R,oo=new R,so=new B,co=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ao.subVectors(n,t).cross(oo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ao),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||so.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lo=0,uo=class extends O{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=M(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){w(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?w(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fo=new R,po=new R,mo=new R,ho=new R,e=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fo.copy(this.origin).addScaledVector(this.direction,t),fo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){po.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),ho.copy(this.origin).sub(po);let i=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=ho.dot(this.direction),s=-ho.dot(mo),c=ho.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(po).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;fo.subVectors(e.center,this.origin);let n=fo.dot(this.direction),r=fo.dot(fo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,L=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,z=R*ne-re*L,B=ee*re-te*R,ie=L*te-ne*ee;if(r){if(z<0||B<0||ie<0)return null}else if((z<0||B<0||ie<0)&&(z>0||B>0||ie>0))return null;let ae=z+B+ie;if(ae===0)return null;let oe=I*(z*D+B*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_o=class extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new tr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ft,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new U,ts=new e,ns=new ca,rs=new R,is=new R,as=new R,os=new R,ss=new R,cs=new R,ls=new R,us=new L,ds=new L,fs=new L,ps=new H,ms=new H,hs=new R,gs=new R,_s=class extends dn{constructor(e=new eo,t=new _o){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ec(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new R;_r.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new L().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new L().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new R().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};_r.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var tc=class extends ge{constructor(e=null,t=1,n=1,r,i,a,o,s,c=el,l=el,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nc=class extends ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rc=new ca,ic=new L(.5,.5),ac=new R,oc=class{constructor(e=new co,t=new co,n=new co,r=new co,i=new co,a=new co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rc)}intersectsSprite(e){return rc.center.set(0,0,0),rc.radius=.7071067811865476+ic.distanceTo(e.center),rc.applyMatrix4(e.matrixWorld),this.intersectsSphere(rc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ac.x=r.normal.x>0?e.max.x:e.min.x,ac.y=r.normal.y>0?e.max.y:e.min.y,ac.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sc=new U,cc=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new oc),n[e].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lc=class extends ge{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},uc=class extends lc{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=go,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dc=class extends ge{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends ge{constructor(e,t,n=a,r,i,o,s=el,c=el,u,d=l,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,i,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fe(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=a,n=301,r,i,o=el,s=el,c,u=l){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,i,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends ge{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends eo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ia(c,3)),this.setAttribute(`normal`,new ia(l,3)),this.setAttribute(`uv`,new ia(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends eo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ia(p,3)),this.setAttribute(`normal`,new ia(m,3)),this.setAttribute(`uv`,new ia(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function _c(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tl(i))i.isRenderTargetTexture?(w(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=_c(e[n]);for(let e in r)t[e]=r[e]}return t}function tl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:V.workingColorSpace}var rl={clone:_c,merge:t},il=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,al=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ol=class extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=il,this.fragmentShader=al,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_c(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new tr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends ol{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cl=class extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ul(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pl=class extends fl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ml=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hl=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends fl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tu(n,t,g,y,r);i[p]=_l(x,o,_,b,m)}return i}};function _l(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_l(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dl(e.settings)&&(n.settings={inTangents:ul(e.settings.inTangents,Array),outTangents:ul(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case p:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return w(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return p;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dl(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dl(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(T(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(T(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){T(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){T(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){T(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function iu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=2301;var n=class extends nu{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=p,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var ou=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`number`;var su=class extends fl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ne.slerpFlat(i,0,a,c-o,a,c,s);return i}},cu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};cu.prototype.ValueTypeName=`quaternion`,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends nu{constructor(e,t,n){super(e,t,n)}};lu.prototype.ValueTypeName=`string`,lu.prototype.ValueBufferType=Array,lu.prototype.DefaultInterpolation=p,lu.prototype.InterpolantFactoryMethodLinear=void 0,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`vector`;var du=new R,fu=new ne,pu=new R,mu=class extends dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(du,fu,pu),pu.x===1&&pu.y===1&&pu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,fu,pu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(du,fu,pu),pu.x===1&&pu.y===1&&pu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(du,fu,pu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hu=new R,gu=new L,_u=new L,ed=class extends mu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=j*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(A*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return j*2*Math.atan(Math.tan(A*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hu.x,hu.y).multiplyScalar(-e/hu.z),hu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hu.x,hu.y).multiplyScalar(-e/hu.z)}getViewSize(e,t){return this.getViewBounds(e,gu,_u),t.subVectors(_u,gu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(A*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends mu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends eo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},rd=-90,id=1,ad=class extends dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ed(rd,id,e,t);r.layers=this.layers,this.add(r);let i=new ed(rd,id,e,t);i.layers=this.layers,this.add(i);let a=new ed(rd,id,e,t);a.layers=this.layers,this.add(a);let o=new ed(rd,id,e,t);o.layers=this.layers,this.add(o);let s=new ed(rd,id,e,t);s.layers=this.layers,this.add(s);let c=new ed(rd,id,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},od=class extends ed{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),cd=`[^\\[\\]\\.:\\/]`,ld=`((?:WC+[\\/:])*)`.replace(`WC`,cd),ud=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cd),dd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cd),fd=RegExp(`^`+ld+`([^\\[\\]:\\/]+)?`+ud+dd+`$`),pd=[`material`,`materials`,`bones`,`map`],md=[`__proto__`,`constructor`,`prototype`],hd=class{constructor(e,t,n){let r=n||gd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sd,``)}static parseTrackName(e){let t=fd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){w(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(md.includes(r)||md.includes(n.objectIndex)||md.includes(i)||md.includes(a)){T(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){T(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){T(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){T(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){T(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){T(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){T(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){T(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){T(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){T(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){T(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){T(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gd.Composite=hd,gd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gd.prototype.GetterByBindingType=[gd.prototype._getValue_direct,gd.prototype._getValue_array,gd.prototype._getValue_arrayElement,gd.prototype._getValue_toArray],gd.prototype.SetterByBindingTypeAndVersioning=[[gd.prototype._setValue_direct,gd.prototype._setValue_direct_setNeedsUpdate,gd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_array,gd.prototype._setValue_array_setNeedsUpdate,gd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_arrayElement,gd.prototype._setValue_arrayElement_setNeedsUpdate,gd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_fromArray,gd.prototype._setValue_fromArray_setNeedsUpdate,gd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var _d=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),ef=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&w(`DataUtils.toHalfFloat(): Value out of range.`),e=N(e,-65504,65504),_d.floatView[0]=e;let t=_d.uint32View[0],n=t>>23&511;return _d.baseTable[n]+((t&8388607)>>_d.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return _d.uint32View[0]=_d.mantissaTable[_d.offsetTable[t]+(e&1023)]+_d.exponentTable[t],_d.floatView[0]}(e)}};function tf(e,t,n,r){let l=function(e){switch(e){case i:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case s:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case a:case 1013:case o:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case d:case 1029:return e*t/l.components*l.byteLength;case f:case 1031:return e*t*2/l.components*l.byteLength;case 1022:return e*t*3/l.components*l.byteLength;case c:case 1033:return e*t*4/l.components*l.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?w(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function nf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},af=class extends et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new ol({name:`CubemapFromEquirect`,uniforms:_c(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=J),new ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},of=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ad(1,10,null),this._boxMesh=new _s(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sf(e,t,n){return new af(e,{minFilter:au,generateMipmaps:t,type:s,colorSpace:h,depthBuffer:n})}function cf(e,t,n){return new ol({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function lf(e){return cf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function uf(e){return cf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var df=256,ff=256,pf=512,mf=class{constructor(e){this._cubeMapGenerator=new of(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(F(6/i),16),df),o=Math.min(2*a,ff),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sf(a,!1,!1),n.texture.minFilter=J);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(F(n),ff),pf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new tr(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tr(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tr(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new tr(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},hf={basic:{uniforms:t([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:t([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new tr(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:t([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new tr(0)},specular:{value:new tr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:t([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new tr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:t([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new tr(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:t([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:t([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:t([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:t([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:t([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:t([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:t([X.common,X.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:t([X.lights,X.fog,{color:{value:new tr(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};hf.physical={uniforms:t([hf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new tr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new tr(0)},specularColor:{value:new tr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var gf={r:0,b:0,g:0},_f=new U,ep=new B;ep.set(-1,0,0,0,1,0,0,0,1);function tp(e,t,n,r,i,a){let o=new tr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(gf,nl(e)),n.buffers.color.setClear(gf.r,gf.g,gf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new hc(1,1,1),new ol({name:`BackgroundCubeMaterial`,uniforms:_c(hf.backgroundCube.uniforms),vertexShader:hf.backgroundCube.vertexShader,fragmentShader:hf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ep),l.material.toneMapped=V.getTransfer(i.colorSpace)!==_,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new gc(2,2),new ol({name:`BackgroundMaterial`,uniforms:_c(hf.background.uniforms),vertexShader:hf.background.vertexShader,fragmentShader:hf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=V.getTransfer(i.colorSpace)!==_,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function np(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ip(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(w(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&w(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&w(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ap(e){let t=this,n=null,r=0,i=!1,a=!1,o=new co,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var op=256,sp=3,cp=20,lp=256,up=16,dp=3,fp=new R,pp=new tr,mp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new of(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pp));let h=new ad(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(op,F(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),n=Math.log2(e)-sp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`),this._integrationMaterial=cf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/up);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new af(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&E(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _p(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ra:na)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function em(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:T(`WebGLInfo: Unknown draw mode:`,r)}}}}function nm(e,t,n){let r=new WeakMap,i=new H;return{update:function(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,a=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new tt(g,m,h,d);_.type=o,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new L(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function rm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var im={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function am(e,t,n,r,i,a){let o=new et(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,d=null,f=new eo;f.setAttribute(`position`,new ia([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new ia([0,2,0,0,2,0],2));let p=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new _s(f,p),h=new td(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new et(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}),l=new et(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new fc(t,n),a===!0&&(d.format=u,d.type=1020)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},V.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=im[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var om=new ge,sm=new fc(1,1),cm=new pc(1),lm=new tt,um=new rt,dm=new dc,fm=[],pm=[],mm=new Float32Array(16),hm=new Float32Array(9),gm=new Float32Array(4);function _m(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fm[i];if(a===void 0&&(a=new Float32Array(i),fm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nh(e,t){let n=pm[t];n===void 0&&(n=new Int32Array(t),pm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2fv(this.addr,t),th(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eh(n,t))return;e.uniform3fv(this.addr,t),th(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4fv(this.addr,t),th(n,t)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;gm.set(r),e.uniformMatrix2fv(this.addr,!1,gm),th(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;hm.set(r),e.uniformMatrix3fv(this.addr,!1,hm),th(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;mm.set(r),e.uniformMatrix4fv(this.addr,!1,mm),th(n,r)}}function uh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2iv(this.addr,t),th(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3iv(this.addr,t),th(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4iv(this.addr,t),th(n,t)}}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2uiv(this.addr,t),th(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3uiv(this.addr,t),th(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4uiv(this.addr,t),th(n,t)}}function eg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?eg(sm):om,n.setTexture2D(t||a,i)}function ng(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||um,i)}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?eg(cm):dm,n.setTextureCube(t||a,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lm,i)}function ag(e,t){e.uniform1fv(this.addr,t)}function og(e,t){let n=_m(t,this.size,2);e.uniform2fv(this.addr,n)}function sg(e,t){let n=_m(t,this.size,3);e.uniform3fv(this.addr,n)}function cg(e,t){let n=_m(t,this.size,4);e.uniform4fv(this.addr,n)}function lg(e,t){let n=_m(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ug(e,t){let n=_m(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dg(e,t){let n=_m(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fg(e,t){e.uniform1iv(this.addr,t)}function pg(e,t){e.uniform2iv(this.addr,t)}function mg(e,t){e.uniform3iv(this.addr,t)}function hg(e,t){e.uniform4iv(this.addr,t)}function gg(e,t){e.uniform1uiv(this.addr,t)}function _g(e,t){e.uniform2uiv(this.addr,t)}function e_(e,t){e.uniform3uiv(this.addr,t)}function t_(e,t){e.uniform4uiv(this.addr,t)}function n_(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?eg(sm):om;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||um,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?eg(cm):dm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lm,a[e])}var o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rh;case 35664:return ih;case 35665:return ah;case 35666:return oh;case 35674:return sh;case 35675:return ch;case 35676:return lh;case 5124:case 35670:return uh;case 35667:case 35671:return dh;case 35668:case 35672:return fh;case 35669:case 35673:return ph;case 5125:return mh;case 36294:return hh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ig}}(t.type)}},s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ag;case 35664:return og;case 35665:return sg;case 35666:return cg;case 35674:return lg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return hg;case 5125:return gg;case 36294:return _g;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}(t.type)}},c_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l_=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,n){let r=e.name,i=r.length;for(l_.lastIndex=0;;){let a=l_.exec(r),o=l_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u_(n,l===void 0?new o_(s,e,t):new s_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c_(s),u_(n,e)),n=e}}}var f_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m_=37297,h_=0,g_=new B;function __(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t1=new R;function n1(e){return e!==``}function r1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function o1(e){return e.replace(a1,s1)}function s1(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o1(n)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l1(e){return e.replace(c1,u1)}function u1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p1={302:`ENVMAP_MODE_REFRACTION`},m1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n1).join(`
`)).length>0&&(h+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n1).join(`
`)).length>0&&(v+=`
`)):(h=[d1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n1).join(`
`),v=[d1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e1[t];return n===void 0?(w(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){V._getMatrix(g_,V.workingColorSpace,e);let t=`mat3( ${g_.elements.map(e=>e.toFixed(4))} )`;switch(V.getTransfer(e)){case g:return[t,`LinearTransferOETF`];case _:return[t,`sRGBTransferOETF`];default:return w(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(V.getLuminanceCoefficients(t1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t1.x.toFixed(4)}, ${t1.y.toFixed(4)}, ${t1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n1).join(`
`)),o=o1(o),o=r1(o,n),o=i1(o,n),s=o1(s),s=r1(s,n),s=i1(s,n),o=l1(o),s=l1(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+h+o,x=y+v+s,S=p_(i,i.VERTEX_SHADER,b),C=p_(i,i.FRAGMENT_SHADER,x);i.attachShader(m,S),i.attachShader(m,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,S,C);else{let e=__(i,S,`vertex`),n=__(i,C,`fragment`);T(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):w(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(C),D=new f_(i,m),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,m_)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=C,this}var g1=0,_1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}},e0=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function t0(e,t,n,r,i,a){let o=new pt,s=new _1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&w(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),S){let e=hf[S];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,F=m.isBatchedMesh===!0,I=!!i.map,ee=!!i.matcap,te=!!x,L=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,R=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,B=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,H=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,et=le&&!!i.diffuseRoughnessMap,tt=fe&&!!i.iridescenceMap,nt=fe&&!!i.iridescenceThicknessMap,rt=pe&&!!i.sheenColorMap,U=pe&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=me&&!!i.transmissionMap,ct=me&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,W=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(pt=e.toneMapping);let G=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:F,batchingColor:F&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:V.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:L,envMapMaxLod:L?G.length-1:null,envMapSize:L?G[0].width:null,aoMap:ne,lightMap:R,bumpMap:re,normalMap:z,displacementMap:B,emissiveMap:ie,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:H,clearcoatRoughnessMap:_e,diffuseRoughness:le,diffuseRoughnessMap:et,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:pe,sheenColorMap:rt,sheenRoughnessMap:U,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:me,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:W,alphaHash:dt,combine:i.combine,mapUv:I&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:B&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:H&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(I||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&V.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&V.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=hf[t];n=rl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r0),r.length>1&&r.sort(t||i0),i.length>1&&i.sort(t||i0)}}}function o0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a0,e.set(t,[i])):n>=r.length?(i=new a0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new tr};break;case`SpotLight`:n={position:new R,direction:new R,color:new tr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new tr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new tr,groundColor:new tr};break;case`RectAreaLight`:n={color:new tr,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var c0=0;function l0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u0(e){let t=new s0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d0(e){let t=new u0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d0(e),t.set(n,[a])):r>=i.length?(a=new d0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`,h0=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],g0=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],_0=new U,ev=new R,tv=new R;function nv(e,t,n){let r=new oc,i=new L,c=new L,u=new H,d=new cl,p=new ll,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new ol({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new eo;y.setAttribute(`position`,new ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _s(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,d){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(w(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){w(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),c.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(c.x=Math.floor(h/y.x),i.x=c.x*y.x,g.mapSize.x=c.x),i.y>h&&(c.y=Math.floor(h/y.y),i.y=c.y*y.y,g.mapSize.y=c.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){w(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new et(i.x,i.y,{format:f,type:s,minFilter:J,magFilter:J,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new fc(i.x,i.y,o),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=l,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=el,g.map.depthTexture.magFilter=el}else m.isPointLight?(g.map=new af(i.x),g.map.depthTexture=new pc(i.x,a)):(g.map=new et(i.x,i.y),g.map.depthTexture=new fc(i.x,i.y,a)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=l,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=J,g.map.depthTexture.magFilter=J):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=el,g.map.depthTexture.magFilter=el);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let x=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,d);let S=g.camera.layers.mask&0xfffffffe?g.camera.layers:d.layers;for(let t=0;t<x;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ev.setFromMatrixPosition(m.matrixWorld),e.position.copy(ev),tv.copy(e.position),tv.add(h0[t]),e.up.copy(g0[t]),e.lookAt(tv),e.updateMatrixWorld(),n.makeTranslation(-ev.x,-ev.y,-ev.z),_0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(_0,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);u.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),_.viewport(u)}r=g.getFrustum(t),E(n,d,i,m,S,this.type)}g.isPointLightShadow!==!0&&this.type===3&&C(g,d),g.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(p,m,g)};function C(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new et(i.x,i.y,{format:f,type:s}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:d,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rv(e,t){let n=new function(){let t=!1,n=new H,r=null,i=new H(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=D[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new tr(0,0,0),S=0,C=!1,w=null,E=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),L=new H().fromArray(ee),ne=new H().fromArray(te);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),V(!1),se(1),z(e.CULL_FACE),oe(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:T(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:T(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:T(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:T(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function V(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function ce(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),V(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:se,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:ce,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){T(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){T(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},F=null,I={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new tr(0,0,0),S=0,C=!1,w=null,E=null,O=null,k=null,A=null,L.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new L,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,_=new FinalizationRegistry(e=>h.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):b(`canvas`)}function x(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),w(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&w(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];w(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||w(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?g:V.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,w(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),_.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),_.unregister(t))}function N(e){F(e.target)}function P(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function I(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}let te=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)w(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)w(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function R(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=V.getPrimaries(V.workingColorSpace),r=o.colorSpace===``?null:V.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=he(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=O(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,T=d.__version===void 0||c===!0,E=l.dataReady,D=A(o,g),j;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=k(o.format===u,o.type),T){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,g.width,g.height);for(let t=0;t<6;t++){j=h[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?w(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,b&&T){j.length>0&&D++;let t=ge(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<j.length;r++){let i=j[r];b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let re={1e3:e.REPEAT,[go]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},z={[el]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[J]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[au]:e.LINEAR_MIPMAP_LINEAR},B={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&E(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=el,s=s!==1003&&s!==1006&&a.mipmaps.length>0?1004:el),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,z[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,z[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,B[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=V.getPrimaries(V.workingColorSpace),r=o.colorSpace===``?null:V.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=he(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=O(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=p.__version===void 0||l===!0,T=d.dataReady,E=A(o,r);if(o.isDepthTexture)g=k(o.format===u,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(T){if(o.layerUpdates.size>0){let r=tf(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else w(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?w(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,r.width,r.height,r.depth),T){if(o.layerUpdates.size>0){let t=tf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,E,g,r.width,r.height,r.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=ge(v[0]);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=O(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=O(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?R(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(V.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&w(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):T(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&w(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=R,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,P),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}h.clear(),f.clear()}}function av(e,t){return{convert:function(n,r=``){let i,a=V.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ov=`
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

}`,cv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ol({vertexShader:ov,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new gc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lv=class extends O{constructor(e,t){super();let n=this,r=null,o=1,s=null,d=`local-floor`,f=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new cv,x={},S=t.getContextAttributes(),C=null,T=null,E=[],D=[],O=new L,k=null,A=null,M=new ed;M.viewport=new H;let N=new ed;N.viewport=new H;let P=[M,N],F=new od,I=null,ee=null;function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,R);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}I=null,ee=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(C),_=null,g=null,h=null,r=null,T=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function R(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new mn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new mn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new mn,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&w(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){d=e,n.isPresenting===!0&&w(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||s},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if((r=m)!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,R),S.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,d=null;S.depth&&(d=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?u:l,s=S.stencil?1020:a);let f={colorFormat:t.RGBA8,depthFormat:d,scaleFactor:o};h=this.getBinding(),g=h.createProjectionLayer(f),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new et(g.textureWidth,g.textureHeight,{format:c,type:i,depthTexture:new fc(g.textureWidth,g.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new et(_.framebufferWidth,_.framebufferHeight,{format:c,type:i,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),p=null,s=await r.requestReferenceSpace(d),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),F.near=N.near=M.near=t,F.far=N.far=M.far=n,(I!==F.near||ee!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,ee=F.far),F.layers.mask=e.layers.mask|6,M.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;re(F,i);for(let e=0;e<a.length;e++)re(a[e],i);F.projectionMatrix.copy(M.projectionMatrix),F.projectionMatrixInverse.copy(M.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=j*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,F,i)},this.getCamera=function(){return F},this.getFoveation=function(){if(g!==null||_!==null)return f},this.setFoveation=function(e){f=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)},this.getCameraTexture=function(e){return x[e]};let z=null,B=new nf;B.setAnimationLoop(function(t,i){if(m=i.getViewerPose(p||s),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=P[n];o===void 0&&(o=new ed,o.layers.enable(n),o.viewport=new H,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new mc,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,p||s)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},uv=new U,dv=new B;dv.set(-1,0,0,0,1,0,0,0,1);function fv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function pv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?w(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):w(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hv=null,gv=class{constructor(e={}){let{canvas:t=function(){let e=b(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=i}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=c;let y=_,x=new Set([1033,1031,1029]),C=new Set([i,a,1012,1020,1017,1018]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ee=null,te=null,L=null;this._outputColorSpace=m;let ne=0,re=0,z=null,B=-1,ie=null,ae=new H,oe=new H,se=null,ce=new tr(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new H(0,0,ue,de),ge=new H(0,0,ue,de),_e=!1,tt=new oc,nt=new cc,rt=!1,it=!1,at=new U,ot=new R,st=new H,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return z===null?fe:1}let W=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,G,mt,K,q,ht,gt,_t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn;try{let e={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_n,!1),t.addEventListener(`webglcontextrestored`,er,!1),t.addEventListener(`webglcontextcreationerror`,nr,!1),W===null){let t=`webgl2`;if((W=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}hn()}catch(e){throw t.removeEventListener(`webglcontextlost`,_n,!1),t.removeEventListener(`webglcontextrestored`,er,!1),t.removeEventListener(`webglcontextcreationerror`,nr,!1),T(`WebGLRenderer: `+e.message),e}function hn(){ft=new gp(W),ft.init(),fn=new av(W,ft),pt=new ip(W,ft,e,fn),G=new rv(W,ft),pt.reversedDepthBuffer&&g&&G.buffers.depth.setReversed(!0),ee=W.createFramebuffer(),te=W.createFramebuffer(),L=W.createFramebuffer(),mt=new tm(W),K=new n0,q=new iv(W,ft,G,K,pt,fn,mt),ht=new hp(P),gt=new rf(W),pn=new np(W,gt),_t=new _p(W,gt,mt,pn),en=new rm(W,_t,gt,pn,mt),ln=new nm(W,pt,q),on=new ap(K),tn=new t0(P,ht,ft,pt,pn,on),nn=new fv(P,K),rn=new o0,an=new f0(ft),cn=new tp(P,ht,G,en,v,u),sn=new nv(P,en,pt),mn=new pv(W,mt,pt,G),un=new rp(W,ft,mt),dn=new em(W,ft,mt),mt.programs=tn.programs,P.capabilities=pt,P.extensions=ft,P.properties=K,P.renderLists=rn,P.shadowMap=sn,P.state=G,P.info=mt}y!==1009&&(N=new am(y,t.width,t.height,l,r,o));let gn=new lv(P,W);function _n(e){e.preventDefault(),S(`WebGLRenderer: Context Lost.`),F=!0}function er(){S(`WebGLRenderer: Context Restored.`),F=!1;let e=mt.autoReset,t=sn.enabled,n=sn.autoUpdate,r=sn.needsUpdate,i=sn.type;hn(),mt.autoReset=e,sn.enabled=t,sn.autoUpdate=n,sn.needsUpdate=r,sn.type=i}function nr(e){T(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rr(e){let t=e.target;t.removeEventListener(`dispose`,rr),function(e){(function(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){tn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tn.releaseShaderCache(e)})(e),K.remove(e)}(t)}function ir(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),rt===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hr(e,t,r),e.side=0,e.needsUpdate=!0,hr(e,t,r),e.side=2):hr(e,t,r)}this.xr=gn,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){gn.isPresenting?w(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)T(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){w(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),G.viewport(ae.copy(he).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),G.scissor(oe.copy(ge).multiplyScalar(ut()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){G.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=x.has(t)}if(e){let e=z.texture.type,t=C.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,W.clearBufferuiv(W.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,W.clearBufferiv(W.COLOR,0,D))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_n,!1),t.removeEventListener(`webglcontextrestored`,er,!1),t.removeEventListener(`webglcontextcreationerror`,nr,!1),N!==null&&N.dispose(),cn.dispose(),rn.dispose(),an.dispose(),q.dispose(),K.dispose(),ht.dispose(),en.dispose(),_t.dispose(),pn.dispose(),mn.dispose(),tn.dispose(),gn.dispose(),gn.removeEventListener(`sessionstart`,or),gn.removeEventListener(`sessionend`,sr),cr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),q.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:V.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=K.get(r),x=A.state.lights;if(rt===!0&&(it===!0||e!==ie)){let t=e===ie&&r.id===B;on.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===mr(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):hr(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(G.useProgram(w.program)&&(D=E=T=!0),r.id!==B&&(B=r.id,E=!0),T||ie!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(W,`projectionMatrix`,e.projectionMatrix),k.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(W,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(W,`sunShadowMap`,x.state.sunShadowMap,q),x.state.directionalShadowMap.length>0&&k.setValue(W,`directionalShadowMap`,x.state.directionalShadowMap,q),x.state.spotShadowMap.length>0&&k.setValue(W,`spotShadowMap`,x.state.spotShadowMap,q),x.state.pointShadowMap.length>0&&k.setValue(W,`pointShadowMap`,x.state.pointShadowMap,q)),i.isSkinnedMesh){k.setOptional(W,i,`bindMatrix`),k.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(W,`boneTexture`,e.boneTexture,q))}i.isBatchedMesh&&(k.setOptional(W,i,`batchingTexture`),k.setValue(W,`batchingTexture`,i._matricesTexture,q),k.setOptional(W,i,`batchingIdTexture`),k.setValue(W,`batchingIdTexture`,i._indirectTexture,q),k.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(W,`batchingColorTexture`,i._colorsTexture,q));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ln.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(hv===null&&(hv=new tc(mv,16,16,f,s),hv.name=`DFG_LUT`,hv.minFilter=J,hv.magFilter=J,hv.wrapS=go,hv.wrapT=go,hv.generateMipmaps=!1,hv.needsUpdate=!0),hv)),E){if(k.setValue(W,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&nn.refreshFogUniforms(j,a),nn.refreshMaterialUniforms(j,r,fe,de,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}f_.upload(W,gr(b),j,q)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f_.upload(W,gr(b),j,q),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(W,`center`,i.center),k.setValue(W,`modelViewMatrix`,i.modelViewMatrix),k.setValue(W,`normalMatrix`,i.normalMatrix),k.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mn.update(n,w),mn.bind(n,w)}}return w}(e,t,n,r,i);G.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,p=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;pn.setup(i,r,c,n,l);let _,v=un;if(l!==null&&(_=gt.get(l),(v=dn).setIndex(_)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(W.LINES)):v.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*ut()),i.isLineSegments?v.setMode(W.LINES):i.isLineLoop?v.setMode(W.LINE_LOOP):v.setMode(W.LINE_STRIP)}else i.isPoints?v.setMode(W.POINTS):i.isSprite&&v.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=an.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),it=this.localClippingEnabled,(rt=on.init(this.clippingPlanes,it))===!0&&on.setGlobalState(this.clippingPlanes,t),I!==null&&sn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ir(o,n,t,e),r.add(o)}else ir(i,n,t,e),r.add(i)}}),A=M.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ar=null;function or(){cr.stop()}function sr(){cr.start()}let cr=new nf;function lr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=en.update(e),a=e.material;a.visible&&k.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=en.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,st.z,s,t)}}else a.visible&&k.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)lr(i[e],t,n,r)}function ur(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),rt===!0&&on.setGlobalState(P.clippingPlanes,n),r&&G.viewport(ae.copy(r)),i.length>0&&fr(i,t,n),a.length>0&&fr(a,t,n),o.length>0&&fr(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function dr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new et(1,1,{generateMipmaps:!0,type:e?s:i,minFilter:au,samples:Math.max(4,pt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:V.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ae;a.setSize(c.z*P.transmissionResolutionScale,c.w*P.transmissionResolutionScale);let l=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ce),(le=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),lt&&cn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),rt===!0&&on.setGlobalState(P.clippingPlanes,r),fr(e,n,r),q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a))}P.setRenderTarget(l,u,d),P.setClearColor(ce,le),p!==void 0&&(r.viewport=p),P.toneMapping=f}function fr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pr(o,t,n,s,l,c)}}function pr(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function mr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function hr(e,t,n){t.isScene!==!0&&(t=ct);let r=K.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=tn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=tn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _r(e,s),d}else s.uniforms=tn.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=tn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),_r(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function gr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _r(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ei(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}cr.setAnimationLoop(function(e){ar&&ar(e)}),typeof self<`u`&&cr.setContext(self),this.setAnimationLoop=function(e){ar=e,gn.setAnimationLoop(e),e===null?cr.stop():cr.start()},gn.addEventListener(`sessionstart`,or),gn.addEventListener(`sessionend`,sr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){T(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=gn.enabled===!0&&gn.isPresenting===!0,r=N!==null&&(z===null||n)&&N.begin(P,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gn.enabled===!0&&gn.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(gn.cameraAutoUpdate===!0&&gn.updateCamera(t),t=gn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,z),A=an.get(e,M.length),A.init(t),A.state.textureUnits=q.getTextureUnits(),M.push(A),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,2e3,t.reversedDepth),it=this.localClippingEnabled,rt=on.init(this.clippingPlanes,it),k=rn.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,gn.enabled===!0&&gn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&lr(e,t,-1/0,P.sortObjects)}lr(e,t,0,P.sortObjects),k.finish(),I!==null&&I.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(pe,me),(lt=gn.enabled===!1||gn.isPresenting===!1||gn.hasDepthSensing()===!1)&&cn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&on.beginShadows();let i=A.state.shadowsArray;if(sn.render(i,e,t),rt===!0&&on.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dr(n,r,e,i[t]);lt&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ur(k,e,n,n.viewport)}}else r.length>0&&dr(n,r,e,t),lt&&cn.render(e),ur(k,e,t)}z!==null&&re===0&&(q.updateMultisampleRenderTarget(z),q.updateRenderTargetMipmap(z)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),pn.resetDefaultState(),B=-1,ie=null,M.pop(),M.length>0?(A=M[M.length-1],q.setTextureUnits(A.state.textureUnits),rt===!0&&on.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,G.viewport(ae),G.scissor(oe),G.setScissorTest(se),B=-1;return}if(o.__webglFramebuffer===void 0)q.setupRenderTarget(e);else if(o.__hasExternalTextures)q.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);q.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&q.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).round(),oe.copy(ge).multiplyScalar(fe).round(),se=_e;if(n!==0&&(r=ee),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(ae),G.scissor(oe),G.setScissorTest(se),i){let r=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=K.get(e.textures[r]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=K.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}B=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=ei(o);if(u.__formatReadable===!1){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){T(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{G.bindFramebuffer(W.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let f=ei(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,fn.convert(u),fn.convert(d),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),G.bindFramebuffer(W.READ_FRAMEBUFFER,o);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(p),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;q.setTexture2D(e,0),G.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(q.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(q.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(q.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,te),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,L);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&q.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?q.setTextureCube(e,0):e.isData3DTexture?q.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?q.setTexture2DArray(e,0):q.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){ne=0,re=0,z=null,G.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=V._getDrawingBufferColorSpace(e),t.unpackColorSpace=V._getUnpackColorSpace()}},Z={uCam:{value:new R},uTime:{value:0},uRes:{value:new L(1,1)},uExposure:{value:.5},uBounce:{value:1},uGrey:{value:0},uSun:{value:new R},uSunE:{value:new R},uSky:{value:null},uEnv:{value:null},uSkyLod:{value:0},uTer:{value:null},uTerH:{value:null},uTerRect:{value:new H},uLumpN:{value:null},uLumpS:{value:null},uLumpH:{value:null},uGrainC:{value:null},uGrainN:{value:null},uSh:{value:null},uShM0:{value:new U},uShM1:{value:new U},uShE0:{value:new R(1,1,1)},uShE1:{value:new R(1,1,1)},uShTaps:{value:16},uVol:{value:null},uVolN:{value:new R(1,1,1)},uVolTop:{value:18},uLm:{value:null},uLmRect:{value:new H(0,0,1,1)},uSimD:{value:null},uSimF:{value:null},uSimP:{value:null},uSimRect:{value:new H},uFoot:{value:null},uFootRect:{value:new H(0,0,1,1)},uShM2:{value:new U},uShE2:{value:new R(1,1,1)},uSkyC:{value:null},uGlow:{value:new R},uDrift:{value:0},uCloudSh:{value:.6},uFrame:{value:0},uHaze:{value:1},uGust:{value:1},uTrail:{value:[]},uClear:{value:new R},uRill:{value:[]},uShA:{value:[new H(0,.5,.5,.5),new H(.5,.5,.5,.5),new H(0,0,1,.5)]},uNz:{value:null},uCaus:{value:null},uRip:{value:null},uRip2:{value:null},uRipA:{value:null},uFoamT:{value:null},uPhase:{value:new L},uBoat:{value:new U},uBoat0:{value:new U},uBoatI:{value:new U},uBoatP:{value:new U},uBoatB:{value:new H(1e6,1e6,0,1)},uCut:{value:Array.from({length:54},()=>new L)}},_v=`
#ifdef LITE
uniform sampler2D uNz; float vn(vec2 p) { vec2 i = floor(p), f = p - i; return textureLod(uNz, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
#else
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + 1.), f.x), f.y); }
#endif`,ey=`
precision highp float; precision highp sampler3D; precision highp sampler2DArray;
#define PI 3.14159265
uniform vec3 uCam, uSun, uSunE; uniform float uTime, uExposure, uBounce, uGrey, uFrame, uCloudSh, uHaze, uGust; uniform vec2 uRes;
uniform sampler2D uTer; uniform vec4 uTerRect;
float sat(float x) { return clamp(x, 0., 1.); }
float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))) + uFrame * .61803399); }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${_v}
// cushions of moss: colour, and in w their height for the light
vec4 moss(vec3 p, float d) { float a = vn(p.xz * 17. + p.y * 13.), b = vn(p.zx * 52. + p.y * 47.), c = vn(p.xz * 190. + p.y * 170.), f = smoothstep(7., 1.5, d); float h = a * .45 + b * .35 + mix(.5, c, f) * .2; return vec4(mix(vec3(.030, .046, .010), vec3(.108, .156, .036), h * h * 1.5) * mix(vec3(1.), vec3(1.25, 1.05, .7), vn(p.xz * 3.1 + 5.)), h); }
vec4 ter(vec2 p) { return textureLod(uTer, (p - uTerRect.xy) * uTerRect.zw, 0.); }
// smooth (B-spline) terrain height from four bilinear reads
float terH(vec2 p) {
  vec2 n = vec2(textureSize(uTer, 0)), u = (p - uTerRect.xy) * uTerRect.zw * n - .5, i = floor(u), f = u - i, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - 3. * f + 3. * f2 - f3) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w2 = (1. + 3. * f + 3. * f2 - 3. * f3) / 6., w3 = f3 / 6., a = w0 + w1, b = w2 + w3;
  vec2 p0 = (i - .5 + w1 / a) / n + 0. / n, p1 = (i + 1.5 + w3 / b) / n;
  return (textureLod(uTer, vec2(p0.x, p0.y), 0.).r * a.x + textureLod(uTer, vec2(p1.x, p0.y), 0.).r * b.x) * a.y + (textureLod(uTer, vec2(p0.x, p1.y), 0.).r * a.x + textureLod(uTer, vec2(p1.x, p1.y), 0.).r * b.x) * b.y;
}
// how lumpy the sand is: smooth where waves reach, lumpy above
float lumpAmp(vec2 p, float s) { float e = s + 1.6 * (vn(p * .31) - .5) + .7 * (vn(p * 1.3 + 7.) - .5); return (smoothstep(6.6, 10.5, e) + .13 * smoothstep(2.2, 5., e) * vn(p * .8)) * (.55 + .5 * vn(p * .13 + 3.)) * (1. - .55 * smoothstep(24., 34., s)); }
float lumpMix(vec2 p) { return smoothstep(.35, .65, vn(p * .19 + 31.) * .7 + vn(p * .47 + 5.) * .3); }
// how wet the sand still is; warped and softened because the edge of a wash is never a clean line
float wetAt(sampler2D F, vec2 p, vec4 R) {
  p += (vec2(vn(p * 1.1), vn(p * 1.1 + 17.)) - .5) * 1.5 + (vec2(vn(p * 4.3 + 5.), vn(p * 4.3 + 31.)) - .5) * .5; vec2 u = (p - R.xy) * R.zw, a = vec2(.55, .2) * R.zw, b = vec2(-.2, .55) * R.zw;
  return (texture(F, u).b + texture(F, u + a).b + texture(F, u - a).b + texture(F, u + b).b + texture(F, u - b).b) * .2;
}
// shadows of drifting clouds, stretched along the ground by the low sun
float cloudSh(vec3 p) { vec2 h = normalize(uSun.xz); p -= uSun * (p.y / uSun.y) * .2; vec2 q = vec2(dot(p.xz, vec2(-h.y, h.x)) / 62., dot(p.xz, h) / 210.) + uTime * vec2(.011, .004); float m = vn(q) * .62 + vn(q * 2.3 + 11.) * .28 + vn(q * 5.1 + 3.) * .10; return 1. - uCloudSh * smoothstep(.50, .74, m); }
#define LUMP 8.192
const vec2 LOFF = vec2(3.37, 5.81);
`,ty=`
uniform highp sampler2D uSky, uSkyC; uniform sampler2DArray uEnv; uniform float uSkyLod, uDrift; uniform vec3 uGlow;
vec2 skyUV(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, asin(clamp(d.y, -1., 1.)) / PI); }
vec3 envR(vec3 d, float r) { // r: 0..1 roughness over the prefiltered levels
  vec2 u = skyUV(d); u.y += .5; float l = r < .2 ? r / .2 : r < .4 ? 1. + (r - .2) / .2 : r < .65 ? 2. + (r - .4) / .25 : 3. + (r - .65) / .35; l = min(l, 4.); float a = floor(l);
  return mix(textureLod(uEnv, vec3(u, a), 0.).rgb, textureLod(uEnv, vec3(u, min(a + 1., 4.)), 0.).rgb, l - a);
}
// clear air from the scattering model, times photographed clouds that drift around it, times a thin high layer that moves faster
vec3 skyHi(vec3 d, float lod) {
  vec2 u = skyUV(d); float e = max(d.y, .02); vec3 c = textureLod(uSkyC, vec2(u.x, clamp(u.y * 2., .002, .998)), 0.).rgb * textureLod(uSky, vec2(u.x + uDrift, min(1. - u.y * 2., .9996)), lod).rgb;
  vec2 q = d.xz / (e + .12); q = vec2(q.x * .8 + q.y * .6, q.y * .8 - q.x * .6) * vec2(.55, 1.9) + uTime * vec2(.0042, .0016); float f = vn(q * 1.7) * .5 + vn(q * 3.9 + 5.) * .27 + vn(q * 9.1 + 2.) * .15 + vn(q * 21.) * .08;
  float ca = smoothstep(.52, .86, f) * smoothstep(.05, .30, d.y) * .42; c += ca * mix(vec3(.30, .20, .20), vec3(1.25, .58, .30), pow(sat(dot(d, uSun) * .5 + .5), 2.)) * .75;
  float a = acos(clamp(dot(d, uSun), -1., 1.)) * 57.29578; return c + uGlow * exp(-a);
}
// haze: clear-air scattering everywhere plus a humid layer lying on the sea; what is far away fades to the sky behind it
vec3 haze(vec3 c, vec3 p) {
  vec3 v = p - uCam; float d = length(v), h0 = max(uCam.y, 0.), h1 = max(p.y, 0.), H = 26., dh = h1 - h0, hum = abs(dh) < .5 ? exp(-h0 / H) : H * (exp(-h0 / H) - exp(-h1 / H)) / dh; v /= d;
  vec3 T = exp(-d * (vec3(3.3e-4, 4.6e-4, 7.2e-4) + vec3(7.5e-4, 7.9e-4, 8.4e-4) * hum * uHaze));
  return c * T + envR(normalize(vec3(v.x, max(v.y, .012) + .018, v.z)), .14) * (1. - T);
}
void hazeTS(vec3 p, out vec3 T, out vec3 S) {
  vec3 v = p - uCam; float d = length(v), h0 = max(uCam.y, 0.), h1 = max(p.y, 0.), H = 26., dh = h1 - h0, hum = abs(dh) < .5 ? exp(-h0 / H) : H * (exp(-h0 / H) - exp(-h1 / H)) / dh; v /= d;
  T = exp(-d * (vec3(3.3e-4, 4.6e-4, 7.2e-4) + vec3(7.5e-4, 7.9e-4, 8.4e-4) * hum * uHaze)); vec2 u = skyUV(normalize(vec3(v.x, max(v.y, .012) + .018, v.z))); S = textureLod(uEnv, vec3(u.x, u.y + .5, 1.), 0.).rgb * (1. - T);
}
#ifdef VERT
#elif defined(LITE)
vec4 outC(vec3 c) { c = max(c * uExposure, 0.); return vec4(c / (1. + max(c.r, max(c.g, c.b))) * (1. + (ign(gl_FragCoord.xy + 9.) - .5) * vec3(.016, .016, .032)), 1.); } // the small colour format has few steps, so spread its rounding over time
#else
vec4 outC(vec3 c) { c = max(c * uExposure, 0.); return vec4(c / (1. + max(c.r, max(c.g, c.b))), 1.); }
#endif
`,ny=`
uniform highp sampler3D uVol; uniform vec3 uVolN; uniform float uVolTop; uniform highp sampler2DArray uLm; uniform vec4 uLmRect;
#ifdef BAKED
// light on a grid of points that follows the ground, stored for six directions; sky and bounced light are kept apart
vec3 volAt(vec2 q, float t, float f) { return textureLod(uVol, vec3(q, (f * uVolN.z + t) / (12. * uVolN.z)), 0.).rgb; }
vec3 volQ(vec3 p) { float h = max(p.y - max(ter(p.xz).r, 0.) - .15, 0.) / uVolTop; return vec3((p.xz - uLmRect.xy) * uLmRect.zw, clamp(sqrt(h) * (uVolN.z - 1.) + .5, .5, uVolN.z - .5)); }
vec3 volIrr(vec3 q, vec3 n, float o) { vec3 w = n * n; return volAt(q.xy, q.z, o + (n.x > 0. ? 0. : 1.)) * w.x + volAt(q.xy, q.z, o + (n.y > 0. ? 2. : 3.)) * w.y + volAt(q.xy, q.z, o + (n.z > 0. ? 4. : 5.)) * w.z; }
#ifdef LITE
vec3 ambient(vec3 p, vec3 n) { return volIrr(volQ(p), n, uBounce > .5 ? 0. : 6.); }
#else
vec3 ambient(vec3 p, vec3 n) { vec3 q = volQ(p); return volIrr(q, n, 0.) + volIrr(q, n, 6.) * uBounce; }
#endif
#ifdef LITE
#define SKY0 6.
#else
#define SKY0 0.
#endif
vec3 ambientRel(vec3 p, vec3 n) { vec3 q = volQ(p); return volIrr(q, n, SKY0) / max(volAt(q.xy, q.z, SKY0 + 2.), vec3(1e-3)); }
#else
vec3 ambient(vec3 p, vec3 n) { return envR(n, 1.) * PI * .9; }
#endif
`,ry=`
#ifdef LITE
uniform highp sampler2DShadow uSh;
#else
uniform highp sampler2D uSh;
#endif
uniform vec4 uShA[3]; uniform mat4 uShM0, uShM1, uShM2; uniform vec3 uShE0, uShE1, uShE2; uniform int uShTaps;
// the cascades share one texture; uShA says where each of them currently is
#ifndef SEARCH
#define SEARCH 7
#endif
#ifdef LITE
// light version: a few filtered taps in a fixed soft edge, turned every frame and averaged over time
#ifndef SHN
#define SHN 2
#endif
float shTap(vec4 A, vec3 s, vec3 E, int N, float rot, float bias) {
  float l = 0., R = bias * .9 - .003; for (int i = 0; i < SHN; i++) { float r = sqrt((float(i) + .5) / float(SHN)) * R, a = float(i) * (SHN == 2 ? 3.14159 : 2.39996) + rot; l += texture(uSh, vec3((s.xy + vec2(cos(a), sin(a)) * r / E.xy) * A.zw + A.xy, s.z - bias * 1.6 / E.z)); } return l / float(SHN);
}
#else
float shTap(vec4 A, vec3 s, vec3 E, int N, float rot, float bias) {
  float z = s.z - bias / E.z, b = 0., n = 0.;
  for (int i = 0; i < SEARCH; i++) { float r = sqrt((float(i) + .5) / float(SEARCH)) * .24, a = float(i) * 2.39996 + rot; float d = textureLod(uSh, (s.xy + vec2(cos(a), sin(a)) * r / E.xy) * A.zw + A.xy, 0.).r; if (d < z - .02 * r / E.z) { b += z - d; n++; } }
  if (n < .5) return 1.;
  float R = b / n * E.z * .0052 + .007, l = 0.;   // half-width of the penumbra from the real size of the sun
  for (int i = 0; i < N; i++) { float r = sqrt((float(i) + .5) / float(N)) * R, a = float(i) * 2.39996 + rot; float d = textureLod(uSh, (s.xy + vec2(cos(a), sin(a)) * r / E.xy) * A.zw + A.xy, 0.).r; l += smoothstep(-.03 - r * .6, .0, (d - z) * E.z); }
  return l / float(N);
}
#endif
float sunShadow(vec3 p, vec3 n, float rnd) {
  #ifdef SHADOWS
  // three cascades: 20 m, 68 m and 260 m wide
  p += n * .012; float rot = rnd * 6.2832; vec3 s = (uShM0 * vec4(p, 1.)).xyz * .5 + .5; vec3 e = abs(s - .5);
  float k = smoothstep(.43, .49, max(e.x, e.y)), a = 1.;
  if (k < 1.) a = shTap(uShA[0], s, uShE0, uShTaps, rot, .02);
  if (k > 0.) { s = (uShM1 * vec4(p, 1.)).xyz * .5 + .5; e = abs(s - .5); float k2 = smoothstep(.44, .49, max(e.x, e.y)), b = 1.; if (k2 < 1.) b = shTap(uShA[1], s, uShE1, uShTaps, rot, .035);
    if (k2 > 0.) { s = (uShM2 * vec4(p, 1.)).xyz * .5 + .5; e = abs(s - .5); float f = smoothstep(.46, .5, max(e.x, max(e.y, e.z))); b = mix(b, f < 1. ? mix(shTap(uShA[2], s, uShE2, uShTaps, rot, .08), 1., f) : 1., k2); } a = mix(a, b, k); }
  #ifndef NOCLOUD
  a *= cloudSh(p);
  #endif
  return a;
  #else
  return 1.;
  #endif
}
`,iy=[],ay={};function oy(e,t,n,r={}){let{uniforms:i={},defines:a={},...o}=r,s=new ol({name:e,glslVersion:y,uniforms:{...Z,...i},defines:{...ay,...a},vertexShader:t,fragmentShader:`out highp vec4 oCol;
`+n,...o});return iy.push(s),s}function sy(e,t){t?ay[e]=t===!0?``:t:delete ay[e];for(let n of iy)t?n.defines[e]=t===!0?``:t:delete n.defines[e],n.needsUpdate=!0}var cy=[`sky`,`boat_c`,`boat_n`,`bark_c`,`bark_n`,`rockA_c`,`rockA_n`,`rockB_c`,`rockB_n`,`scan_c`,`scan_n`,`hut_n`].map(e=>e+`.gct`),ly=`./assets/`,uy={"boat.json":[2131,[[`boat_json_0_023a3592.pack`,799,[[0,2131]],1,0]]],"huts.json":[383,[[`huts_json_0_8aec38a8.pack`,248,[[0,383]],1,0]]],"headland.json":[10,[[`headland_json_0_9625cddd.pack`,30,[[0,10]],1,0]]],"light.json":[118,[[`light_json_0_ad2d269b.pack`,111,[[0,118]],1,0]]],"plants.json":[26151,[[`plants_json_0_449c057b.pack`,8892,[[0,26151]],1,0]]],"sky.json":[229,[[`sky_json_0_27e0e9f9.pack`,172,[[0,229]],1,0]]],"world.json":[7064,[[`world_json_0_4c77779f.pack`,2729,[[0,7064]],1,0]]],"bark_n.gct":[2796496,[[`bark_n_gct_0_1f3eb866.pack`,619297,[[0,256],[2097408,699088]],16,0],[`bark_n_gct_1_fe784069.pack`,1871460,[[256,2097152]],16,1]]],"bark_c.gct":[2796564,[[`bark_c_gct_0_b8ebff6f.pack`,635915,[[0,324],[2097476,699088]],16,0],[`bark_c_gct_1_d86e12ae.pack`,1892150,[[324,2097152]],16,1]]],"lump_n.gct":[5592696,[[`lump_n_gct_0_e9d49fdf.pack`,1231042,[[0,264],[4194568,1398128]],16,0],[`lump_n_gct_1_1c345daa.pack`,3472132,[[264,4194304]],16,1]]],"rockB_n.gct":[5592692,[[`rockB_n_gct_0_15e06425.pack`,1283018,[[0,260],[4194564,1398128]],16,0],[`rockB_n_gct_1_39a33b64.pack`,3823408,[[260,4194304]],16,1]]],"rockA_n.gct":[5592692,[[`rockA_n_gct_0_cde18cdd.pack`,1264289,[[0,260],[4194564,1398128]],16,0],[`rockA_n_gct_1_0779b3f4.pack`,3779841,[[260,4194304]],16,1]]],"skyc.bin":[2097152,[[`skyc_bin_0_c24461fe.pack`,294662,[[0,2097152]],8,0]]],"litter_c.gct":[5592764,[[`litter_c_gct_0_d56908fd.pack`,1227493,[[0,332],[4194636,1398128]],16,0],[`litter_c_gct_1_7d25f6e0.pack`,3685144,[[332,4194304]],16,1]]],"grain_c.gct":[5592692,[[`grain_c_gct_0_2327423a.pack`,1200036,[[0,260],[4194564,1398128]],16,0],[`grain_c_gct_1_c3b566b7.pack`,3720829,[[260,4194304]],16,1]]],"rockA_c.gct":[5592760,[[`rockA_c_gct_0_6894896e.pack`,1222811,[[0,328],[4194632,1398128]],16,0],[`rockA_c_gct_1_ad8f4422.pack`,3588952,[[328,4194304]],16,1]]],"lump_s.gct":[5592696,[[`lump_s_gct_0_c37ff1c5.pack`,1141673,[[0,264],[4194568,1398128]],16,0],[`lump_s_gct_1_0996b829.pack`,3129550,[[264,4194304]],16,1]]],"grain_n.gct":[5592692,[[`grain_n_gct_0_b3343442.pack`,1100802,[[0,260],[4194564,1398128]],16,0],[`grain_n_gct_1_9490666c.pack`,3217646,[[260,4194304]],16,1]]],"huts.bin":[2515720,[[`huts_bin_0_fda739f8.pack`,877781,[[0,2515720]],2,0]]],"boat.bin":[2312388,[[`boat_bin_0_15d719bc.pack`,685247,[[0,2312388]],36,0]]],"rockB_c.gct":[5592764,[[`rockB_c_gct_0_1ac571e0.pack`,1159679,[[0,332],[4194636,1398128]],16,0],[`rockB_c_gct_1_90d942c4.pack`,3498293,[[332,4194304]],16,1]]],"hut_n.gct":[6990696,[[`hut_n_gct_0_4be4afcc.pack`,1583512,[[0,216],[5243096,1747600]],16,0],[`hut_n_gct_1_f2c01add.pack`,4261937,[[216,5242880]],16,1]]],"headland.bin":[1909600,[[`headland_bin_0_bffe12e5.pack`,1417725,[[0,1909600]],4,0]]],"env.bin":[5242880,[[`env_bin_0_2fd37d87.pack`,1406437,[[0,5242880]],8,0]]],"hut_c.gct":[6990696,[[`hut_c_gct_0_18d71d7e.pack`,1457666,[[0,216],[5243096,1747600]],16,0],[`hut_c_gct_1_37134d8b.pack`,4027045,[[216,5242880]],16,1]]],"foam.gct":[5592692,[[`foam_gct_0_c07770f4.pack`,1143162,[[0,260],[4194564,1398128]],16,0],[`foam_gct_1_d445fe6b.pack`,3358892,[[260,4194304]],16,1]]],"leaf_n.gct":[0xc00008,[[`leaf_n_gct_0_f1efbbc0.pack`,2340013,[[0,200],[9437384,3145536]],16,0],[`leaf_n_gct_1_1885c91e.pack`,6471399,[[200,9437184]],16,1]]],"lump_h.bin":[8388608,[[`lump_h_bin_0_38070e9e.pack`,5322043,[[0,8388608]],2,0]]],"terrain.bin":[9437184,[[`terrain_bin_0_a4055e1a.pack`,3401934,[[0,9437184]],4,0]]],"boat_n.gct":[19573568,[[`boat_n_gct_0_9831c7aa.pack`,3980513,[[0,224],[0xe000e0,4893280]],16,0],[`boat_n_gct_1_c51962c5.pack`,0xb3af53,[[224,0xe00000]],16,1]]],"leaf_c.gct":[0xc00008,[[`leaf_c_gct_0_705b84e2.pack`,2234116,[[0,200],[9437384,3145536]],16,0],[`leaf_c_gct_1_7319030f.pack`,5575640,[[200,9437184]],16,1]]],"boat_c.gct":[19573568,[[`boat_c_gct_0_683315db.pack`,3753599,[[0,224],[0xe000e0,4893280]],16,0],[`boat_c_gct_1_8e7da887.pack`,0xa69161,[[224,0xe00000]],16,1]]],"sky.gct":[22369964,[[`sky_gct_0_05dfe8b2.pack`,3289934,[[0,284],[16777500,5592464]],16,0],[`sky_gct_1_099334d2.pack`,9544121,[[284,16777216]],16,1]]],"light.bin":[0xfc3000,[[`light_bin_0_6b588851.pack`,0xb6917c,[[0,0xfc3000]],4,0]]],"scan_n.gct":[39146912,[[`scan_n_gct_0_7ac77be0.pack`,8581587,[[0,224],[29360352,9786560]],16,0],[`scan_n_gct_1_aa9b8a83.pack`,16950089,[[224,2e7]],16,1],[`scan_n_gct_2_395ffc62.pack`,7917735,[[20000224,9360128]],16,1]]],"plants.bin":[34765308,[[`plants_bin_0_c4264d2c.pack`,0xcbd3bb,[[0,2e7]],12,0],[`plants_bin_1_b38bed70.pack`,2595208,[[2e7,0xe14cfc]],4,0]]],"scan_c.gct":[39146912,[[`scan_c_gct_0_16377267.pack`,6947031,[[0,224],[29360352,9786560]],16,0],[`scan_c_gct_1_3fb9f0b1.pack`,0xbeff53,[[224,2e7]],16,1],[`scan_c_gct_2_684a8cb8.pack`,6659310,[[20000224,9360128]],16,1]]]},dy=new Map,fy=!1,py=()=>{};async function my([e,,t,n],r){for(let i=0;;i++){let a=0;try{let i=await fetch(ly+e);if(!i.ok)throw Error(`missing `+e);let o=new TransformStream({transform(e,t){a+=e.length,py(e.length),t.enqueue(e)}}),s=new Uint8Array(await new Response(i.body.pipeThrough(o).pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),c=Math.floor(s.length/n),l=t.length===1,u=l?r.subarray(t[0][0],t[0][0]+s.length):new Uint8Array(s.length);for(let e=0;e<n;e++)for(let t=0,r=e,i=e*c;t<c;t++,r+=n)u[r]=s[i+t];if(u.set(s.subarray(c*n),c*n),!l){let e=0;for(let[n,i]of t)r.set(u.subarray(e,e+i),n),e+=i}return}catch(e){if(py(-a),i===3)throw e;await new Promise(e=>setTimeout(e,700*2**i))}}}var hy=e=>uy[e][1].filter(t=>!(fy&&t[4]&&cy.includes(e)));async function gy(e){let t=new Uint8Array(uy[e][0]);return await Promise.all(hy(e).map(e=>my(e,t))),t.buffer}var _y=async e=>{if(uy){let t=dy.get(e)??gy(e);return dy.delete(e),t}let t=await fetch(ly+e);if(!t.ok)throw Error(`missing `+e);return t.arrayBuffer()},e2=async e=>JSON.parse(new TextDecoder().decode(await _y(e))),t2={bc7:36492,bc6h:36495,bc5:36285,bc4:36283},n2=[],r2=16,i2=()=>n2.map(e=>e[0]);function a2(e){r2=e;for(let[t,n]of n2){let r=Math.min(n,e);t.anisotropy!==r&&(t.anisotropy=r,t.needsUpdate=!0)}}async function o2(e,{aniso:t=16,wrap:n=1e3}={}){let r=fy&&cy.includes(e)?1:0,a=await _y(e),o=new DataView(a).getUint32(4,!0),c=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,o))),l=8+o,u=c.mips.map(([e,t,n])=>{let r=new Uint8Array(a,l,n);return l+=n,{data:r,width:e,height:t}}).slice(r),d=c.fmt===`bc6h`?s:i,f=c.depth?new uc(u,u[0].width,u[0].height,c.depth,t2[c.fmt],d):new lc(u,u[0].width,u[0].height,t2[c.fmt],c.fmt===`bc6h`?s:i);return f.wrapS=f.wrapT=n,f.minFilter=u.length>1?au:J,f.magFilter=J,f.anisotropy=Math.min(t,r2),n2.push([f,t]),c.srgb&&(f.colorSpace=m),f.userData=c,f.needsUpdate=!0,f}function s2(e,t,n,r,i,{filter:a=J,wrap:o=go,mips:s=!1}={}){let c=new tc(e,t,n,r,i);return c.magFilter=a,c.minFilter=s?au:a,c.wrapS=c.wrapT=o,c.generateMipmaps=s,c.needsUpdate=!0,c}async function c2(){let[e,t]=await Promise.all([_y(`terrain.bin`),e2(`world.json`)]),[n,r,i,a,l,u]=t.terrain,f=new Uint16Array(e),p=new Float32Array(a*a),m=new Uint16Array(a*a*4),h=ef.toHalfFloat;for(let e=0;e<a*a;e++)p[e]=l+f[2*e]/65535*(u-l);for(let e=0,t=0;e<a;e++)for(let n=0;n<a;n++,t++){let r=n?t-1:t,o=n<a-1?t+1:t,s=e?t-a:t,c=e<a-1?t+a:t;m[4*t]=h(p[t]),m[4*t+1]=h(f[2*t+1]/65535*256-128),m[4*t+2]=h((p[o]-p[r])/(2*i)),m[4*t+3]=h((p[c]-p[s])/(2*i))}let g=(e,t,o)=>{let s=Math.min(Math.max((t-n)/i,0),a-1.001),c=Math.min(Math.max((o-r)/i,0),a-1.001),l=s|0,u=c|0,d=s-l,f=c-u,p=u*a+l;return(e(p)*(1-d)+e(p+1)*d)*(1-f)+(e(p+a)*(1-d)+e(p+a+1)*d)*f};return{world:t,rect:new H(n-i/2,r-i/2,1/(a*i),1/(a*i)),heightTex:s2(p,a,a,d,o),terTex:s2(m,a,a,c,s),height:(e,t)=>g(e=>p[e],e,t),shore:(e,t)=>g(e=>f[2*e+1]/65535*256-128,e,t)}}var l2=`
in vec4 aLevel; uniform vec2 uGrid; flat out vec4 vFiner; float gCell;
vec2 gridXZ() {
  float s = aLevel.x, half_ = uGrid.x * .5; vec2 c = floor(uCam.xz / (2. * s)) * 2. * s, p = c + (position.xz + aLevel.zw) * s;
  vec2 d2 = abs(p - uCam.xz) / (half_ * s); float a = clamp((max(d2.x, d2.y) - .72) / .2, 0., 1.);
  gCell = s * (1. + a); if (aLevel.y < uGrid.y - .5) p -= fract(position.xz * .5) * 2. * s * a;
  float fs = s * .5; vec2 fc = floor(uCam.xz / (2. * fs)) * 2. * fs; vFiner = aLevel.y < .5 ? vec4(1e9, 1e9, 0., 0.) : vec4(fc, half_ * fs, 0.);
  return p;
}
bool gridHidden(vec2 p) { vec2 d = abs(p - vFiner.xy); return aLevel.y > .5 && max(d.x, d.y) < vFiner.z - aLevel.x * 6.; }
`,u2=`{ vec2 d_ = abs(vW.xz - vFiner.xy); float m_ = max(d_.x, d_.y); if (m_ < vFiner.z - 1.2 * fwidth(m_)) discard; }`;function d2(e,t,n,r,i){let a=function(e,t,n){let r=new nd,i=new Float32Array(243),a=new Uint32Array(384),o=0;for(let t=0;t<=e;t++)for(let n=0;n<=e;n++)i[o++]=n-e/2,i[o++]=0,i[o++]=t-e/2;o=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*9+n,i=r+1,s=r+e+1,c=s+1;a.set(n+t&1?[r,s,i,i,s,c]:[r,s,c,r,c,i],o),o+=6}r.setAttribute(`position`,new ta(i,3)),r.setIndex(new ta(a,1));let s=new Float32Array(4);for(let e=0;e<t;e++)s[4*e]=n*2**e,s[4*e+1]=e;return r.setAttribute(`aLevel`,new nc(s,4)),r.instanceCount=t,r}(8,1,1),o=new Float32Array(t*(e/8)**2*4),s=new nc(o,4);s.setUsage(v),a.setAttribute(`aLevel`,s),a.instanceCount=0;let c=[];for(let r=0;r<t;r++)for(let t=-e/2+4;t<e/2;t+=8)for(let i=-e/2+4;i<e/2;i+=8)(!r||Math.max(Math.abs(i),Math.abs(t))+4>e/4-6)&&c.push([n*2**r,r,i,t]);return a.userData.cull=(e,t,n,l)=>{let u=0;for(let[a,s,d,f]of c){let c=(Math.floor(e.x/(2*a))*2+d)*a,p=(Math.floor(e.z/(2*a))*2+f)*a,m=5.2*a,h=n,g=l;if(h===void 0){let e=r.height(c,p),t=.6+m*.7;h=e-t,g=e+t}let _=(h+g)/2,v=(g-h)/2,y=!0;for(let e=0;e<5&&y;e++){let n=t[e].normal;y=n.x*c+n.y*_+n.z*p+t[e].constant>-(Math.abs(n.x)*m+Math.abs(n.y)*v+Math.abs(n.z)*m)}y&&!i?.(c,p,m)&&(o[u*4]=a,o[u*4+1]=s,o[u*4+2]=d,o[u*4+3]=f,u++)}return a.instanceCount=u,s.clearUpdateRanges(),s.addUpdateRange(0,u*4),s.needsUpdate=!0,u},a}var f2=`
uniform sampler2D uLumpH, uFoot; uniform vec4 uFootRect;
float sandY(vec2 p, float cell) {
  float s = ter(p).g, a = lumpAmp(p, s), l = log2(max(cell / .004, 1.)), y = terH(p);
  a *= smoothstep(.7, .3, cell); if (a > .001) { float m = lumpMix(p); y += a * mix(textureLod(uLumpH, p / LUMP, l).r, textureLod(uLumpH, (p + LOFF) / LUMP, l).r, m); }
  vec2 f = (p - uFootRect.xy) * uFootRect.zw; if (cell < .2 && f.x > 0. && f.y > 0. && f.x < 1. && f.y < 1.) y += textureLod(uFoot, f, 0.).r * smoothstep(.2, .1, cell);
  return y;
}
`,p2=`uniform vec4 uTrail[TRAILS]; uniform vec3 uClear; float trailD(vec2 p) { float d = 1e9; for (int i = 0; i < TRAILS; i++) { vec2 a = uTrail[i].xy, e = uTrail[i].zw - a, q = p - a; d = min(d, length(q - e * clamp(dot(q, e) / dot(e, e), 0., 1.))); } return min(d, length(p - uClear.xy) - uClear.z + 1.); }
`,m2=ey+`uniform mat4 uLightVP; in vec2 aT; in vec4 aN, aD; out vec3 vW, vN, vL; out vec2 vT; flat out vec2 vK; out float vO; flat out float vR;
void main() {
  vL = position; vT = aT; vK = floor(aD.xz * 255. + .5); vO = aD.y; vR = aD.w; vN = mat3(modelMatrix) * aN.xyz; vW = (modelMatrix * vec4(position, 1.)).xyz;
  #ifdef STRAW
  vW += aN.w * uGust * vec3(.011, .004, .008) * (sin(uTime * 2.3 + vW.x * 1.9 + vW.z * 1.3) + .6 * sin(uTime * 5.1 + vR * 40.)); // the loose ends stir in the wind
  #endif
  #ifdef DEPTH
  gl_Position = uLightVP * vec4(vW, 1.);
  #else
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  #endif
}`,h2=ey+ty+ny+ry+`in vec3 vW, vN, vL; in vec2 vT; flat in vec2 vK; in float vO; flat in float vR; uniform sampler2DArray uBoatC, uBoatN, uHutC, uHutN;
#define IS(k) (abs(K - float(k)) < .5)
void main() {
  vec3 V = uCam - vW; float dist = length(V), K = vK.y, a = 1.; V /= dist; vec4 t; vec2 nm; bool own = vK.x > 9.5;
  if (own) { vec3 uv = vec3(vT, vK.x - 10.); t = texture(uHutC, uv); nm = texture(uHutN, uv).xy; } else { vec3 uv = vec3(vT, vK.x); t = texture(uBoatC, uv); nm = texture(uBoatN, uv).xy; } nm = nm * 2. - 1.;
  bool loose = IS(8), fur = IS(10);
  #ifdef STRAW
  if (loose) { a = (t.a - .5) / max(fwidth(t.a), 1e-3) + .5;
    #ifdef LITE
    if (a < max(ign(gl_FragCoord.xy), .02)) discard; a = 1.;
    #else
    if (a < .02) discard; a = min(a, 1.);
    #endif
  }
  float g0 = max(ter(vW.xz).r, .0), up = vW.y - g0;
  if (fur) { // one of several shells: what of the tufts reaches this far out; they thin out towards a ragged upper edge
    float top = .20 + .38 * vn(vL.xz * 9. + 3.) + .22 * vn(vec2(vL.x * 31. + vL.z * 27., vL.y * 9.)), cov = smoothstep(top, top - .22, up) * smoothstep(-.02, .5, vn(vec2(vL.x * 19. - vL.z * 23., vL.y * 7.)) + .5 * smoothstep(.3, .0, up)); a = t.a * cov - vR; a = (a + .02) / max(fwidth(a), .03) + .5;
    #ifdef LITE
    if (a < max(ign(gl_FragCoord.xy), .02)) discard; a = 1.;
    #else
    if (a < .02) discard; a = min(a, 1.);
    #endif
  }
  #endif
  vec3 q1 = dFdx(vW), q2 = dFdy(vW), N0 = normalize(vN), Ng = normalize(cross(q1, q2)); if (dot(Ng, V) < 0.) Ng = -Ng; if (!loose && !fur && dot(N0, Ng) < 0.) N0 = -N0;
  vec2 s1 = dFdx(vT), s2 = dFdy(vT); vec3 T = q1 * s2.y - q2 * s1.y, B = q2 * s1.x - q1 * s2.x; float il = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec3 N = normalize(N0 + (T * nm.x - B * nm.y) * il * (own ? .9 : 1.1));
  vec3 al = t.rgb; float ro = t.a, L = lum(al), ao = vO, n1 = vn(vL.xz * 1.9 + vL.y * 2.3 + vR * 7.), n2 = vn(vL.zy * vec2(11., 17.) + vL.x * 9.), n3 = vn(vL.zy * vec2(47., 61.) + vL.x * 41.), sun0 = smoothstep(-.2, .8, N0.y);
  #ifdef STRAW
  if (fur) { ro = .9; al = t.rgb * mix(vec3(.58, 1.08, .75), vec3(1.15, 1.55, .95), n1) * mix(.38, 1.45, vR); al = mix(al, al * vec3(1.5, 1.05, .6), smoothstep(.66, .9, n2) * .5); float wet = smoothstep(.16, .0, up); al *= 1. - .45 * wet; ro = mix(ro, .45, wet); }
  else { ro = .85; al *= mix(vec3(1.06, 1., .90), vec3(.74, .76, .78), smoothstep(.35, .8, n1 * .7 + .3 * sun0)) * mix(.84, 1.06, vR); al *= mix(.80, 1.1, n2); if (loose) al *= mix(.74, 1., smoothstep(.0, .45, vT.y)); if (IS(9)) { al *= vec3(.80, .70, .58); ao = mix(ao, 1., .16); } }
  #else
  float Dt = L / .115, g0 = max(ter(vW.xz).r, 0.), up = vW.y - g0; // timber: how light the grain is, 1 on average
  if (IS(0)) al = mix(al, L * vec3(1.05, .99, .91), .55) * 1.75 * mix(.62, 1.15, vR) * mix(vec3(.62, .58, .52), vec3(1.05), smoothstep(.25, .65, n1 * .6 + n2 * .4));        // silver-grey slats, rain-stained
  else if (IS(1) || IS(12)) { vec3 c0 = mix(vec3(.066, .041, .029), vec3(.118, .083, .061), smoothstep(.3, .8, n1 * .7 + n2 * .3)) * mix(.75, 1.25, vR); al = c0 * mix(Dt, Dt * Dt, .35); al = mix(al, t.rgb * vec3(.95, .98, 1.), .18 + .34 * smoothstep(.45, .8, n1) + .25 * sun0); ro = mix(ro, .62, .4); }  // dark red-brown timber, greyer where the sun and rain get at it
  else if (IS(2)) al = mix(al, L * vec3(1.10, .95, .78), .5) * 1.25 * mix(.55, 1.05, vR) * mix(.70, 1.08, n1) * mix(vec3(1.), vec3(1.14, 1.08, .98), smoothstep(.5, .0, abs(vL.x)) * .6);      // planks, paler where people walk
  else if (IS(3) || IS(4)) { // concrete under old cream paint: the paint is gone along the top edge, in patches, and near the sand
    float gone = 1., g1 = vW.y - ter(vW.xz).r; vec3 conc = t.g * vec3(.60, .565, .50) * mix(.72, 1.1, n1);
    if (IS(3)) { float sh_ = .09 + .75 * smoothstep(.47, .555, vL.y) + .35 * smoothstep(.16, .02, g1) + .12 * smoothstep(.55, .8, n1); 
      #ifdef LITE
      gone = smoothstep(.99 - sh_, 1.02 - sh_, t.b);
      #else
      gone = smoothstep(1. - sh_, 1.012 - sh_, t.b);
      #endif
       float rim = gone * smoothstep(1.06 - sh_, 1.0 - sh_, t.b);
      float run = vn(vec2(vT.x * 27., vL.y * 1.3)) * .6 + vn(vec2(vT.x * 72., vL.y * 2.1)) * .4; vec3 pt = t.r * vec3(1.20, 1.03, .76) * mix(.88, 1.06, n1); pt *= mix(vec3(1.), vec3(.56, .50, .40), smoothstep(.50, .80, run) * smoothstep(-.1, .5, vL.y) * .75); pt = mix(pt, pt * vec3(.50, .53, .36), smoothstep(.34, .04, g1 + .16 * (n2 - .5)) * smoothstep(.35, .7, n1) * .8); conc *= 1. - .35 * rim; al = mix(pt, conc, gone); }
    else al = conc * mix(.8, 1.1, n2);
    float sandy = IS(4) ? smoothstep(.50, .66, vn(vL.xz * 3.1) * .6 + n2 * .22 + t.b * .22 + .22 * smoothstep(.45, .12, length(vL.xz))) : smoothstep(.10, .0, g1 - .09 * vn(vL.xz * 4.) - .05 * t.b) + .25 * smoothstep(.22, .0, g1); al = mix(al, vec3(.50, .395, .285) * (.8 + .4 * n3), min(sandy, 1.) * .88); ro = mix(ro, .92, sandy); }
  else if (IS(5)) al = mix(vec3(.066, .048, .036), vec3(.112, .094, .075), n1) * mix(Dt, Dt * Dt, .3) * mix(.75, 1.25, vR);
  else if (IS(11)) al = al * vec3(.62, .46, .30) * (.7 + .5 * n1);                                                                                              // brown cord
  else al = al * vec3(1.9, 1.55, .32) * (.8 + .4 * n1);                                                                                                         // sun-bleached yellow rope
  // moss under the shells on the feet; where the sea reaches the posts: dark and wet, algae, barnacles
  if (IS(1) || IS(6) || IS(12)) { float bc_ = 1., y = vW.y, big = vn(vec2(vL.x * 9. + vL.z * 7., y * 4.)), damp = smoothstep(.62, .30, y + .16 * (big - .5)) * smoothstep(7., 5., ter(vW.xz).g), alg = damp * smoothstep(.40, .16, y + .18 * (big - .5) + .10 * (n3 - .5)), bc = smoothstep(.66, .80, vn(vec2(vL.x * 60. + vL.z * 47., y * 52.))) * smoothstep(.34, .22, y) * smoothstep(-.5, .05, y);
    al = mix(al, al * vec3(.52, .52, .50), damp); al = mix(al, mix(vec3(.012, .026, .008), vec3(.040, .074, .022), n3) * (.6 + 2. * L), alg * .8); float mo = IS(12) ? smoothstep(.50, .16, up + .26 * (big - .5) + .10 * (n3 - .5)) : 0.; if (mo > .01) { vec4 q = moss(vL * 1.4 + vR, dist); float k = smoothstep(.42, .60, mo + .25 * (q.w - .5)); al = mix(al, q.rgb * vec3(.50, .85, .72), k * .85); ro = mix(ro, .95, k); N = normalize(mix(N, N0 + (vec3(vn(vL.zy * 90.), vn(vL.xz * 90.), vn(vL.xy * 90.)) - .5) * .9, k * .8)); bc_ = 1. - k; } al = mix(al, vec3(.40, .38, .33) * (.5 + .7 * n3), bc * bc_ * .7 * damp); ro = mix(ro, .26, damp * .8); }
  #endif
  float rnd = ign(gl_FragCoord.xy), nl = dot(N, uSun); if (fur) nl = (nl + .35) / 1.35; float sh = sunShadow(vW, loose ? Ng * sign(dot(Ng, uSun)) : N0, rnd); vec3 am = ambient(vW + vec3(0., .2, 0.), N), sun = uSunE * sh;
  vec3 c = al / PI * (sun * max(nl, 0.) * (loose ? .55 + .45 * smoothstep(.3, .8, ao) : 1.) + am * ao + sun.r * al * .12 * (1. - ao) * ao * 2.);
  #ifdef STRAW
  if (loose) { float fw = sat(dot(-V, uSun)); c += pow(al, vec3(.85)) * vec3(1.05, .86, .52) / PI * uSunE * sh * (.10 + .55 * max(-nl, 0.)) * (1. + 2. * pow(fw, 6.)) * smoothstep(.2, .9, ao); } // light through the thin fringe
  #endif
  float r2 = ro * ro; r2 *= r2; vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), nv = max(dot(N, V), .05), D = r2 / (PI * pow(nh * nh * (r2 - 1.) + 1., 2.)), F = .04 + .96 * pow(1. - max(dot(H, V), 0.), 5.); c += sun * min(D * F / (4. * max(nv, .2) * max(nl, .2)), 20.) * max(nl, 0.);
  vec3 R = reflect(-V, N); c += envR(normalize(vec3(R.x, abs(R.y), R.z)), clamp(ro, .1, 1.)) * (.04 + .4 * pow(1. - nv, 5.) * (1. - ro)) * ao * (R.y > 0. ? 1. : .4);
  if (uGrey > .5) c = vec3(.4) * (.3 + .7 * ao) * (.5 + .5 * N.y); oCol = outC(haze(c, vW)); oCol.a = a;
}`,g2=`precision highp float; precision highp sampler2DArray; in vec2 vT; flat in vec2 vK; uniform sampler2DArray uHutC; void main() {
  #ifdef STRAW
  if (vK.y > 9.5) discard;
  if (vK.y > 7.5 && vK.y < 8.5 && texture(uHutC, vec3(vT, vK.x - 10.)).a < .45) discard;
  #endif
  oCol = vec4(1.); }`,_2=class{constructor(e){this.app=e,this.list=[],this.decks=[],this.solids=[]}async build(){let{app:e}=this,[t,n,r,i]=await Promise.all([_y(`huts.bin`),e2(`huts.json`),o2(`hut_c.gct`),o2(`hut_n.gct`)]),a=n.verts*28,o=e.boat.lod[0].material.uniforms;this.J=n;let s=([e,n,r,i])=>{let o=new nd,s=new to(new Float32Array(t,e*28,n*7),7),c=new to(new Int8Array(t,e*28,n*28),28),l=new to(new Uint8Array(t,e*28,n*28),28);o.setAttribute(`position`,new io(s,3,0)),o.setAttribute(`aT`,new io(s,2,3)),o.setAttribute(`aN`,new io(c,4,20,!0)),o.setAttribute(`aD`,new io(l,4,24,!0)),o.setIndex(new ta(Uint16Array.from(new Uint32Array(t,a+r*4,i)),1)),o.setDrawRange(0,i),o.instanceCount=1;let u=new ei,d=new R;for(let e=0;e<n;e++)u.expandByPoint(d.fromArray(s.array,e*7));return o.boundingSphere=u.getBoundingSphere(new ca),o},c={uBoatC:o.uBoatC,uBoatN:o.uBoatN,uHutC:{value:r},uHutN:{value:i}},l={...c,uLightVP:e.plants.lightVP},u={side:2},d={wood:[oy(`hut`,m2,h2,{uniforms:c}),oy(`dHut`,m2,g2,{uniforms:l,defines:{DEPTH:``},colorWrite:!1,...u})],straw:[oy(`straw`,m2,h2,{uniforms:c,defines:{STRAW:``,SEARCH:5},alphaToCoverage:!e.q.lite,...u}),oy(`dStraw`,m2,g2,{uniforms:l,defines:{DEPTH:``,STRAW:``},colorWrite:!1,...u})]},f={umbrella:s(n.umbrella),palapa:s(n.palapa),straw:s(n.straw)};for(let[t,r,i,a,o]of n.places){for(let n of t===`palapa`?[`palapa`,`straw`]:[`umbrella`]){let[t,s]=d[n===`straw`?`straw`:`wood`],c=(e,t)=>{let s=new _s(f[n],t);return s.position.set(r,i,a),s.rotation.y=o,s.updateMatrixWorld(),s.renderOrder=-4,e.add(s),s};c(e.scene,t);let l=c(e.plants.shadow,s);l.frustumCulled=!1,this.list.push(l)}t===`palapa`?this.decks.push({x:r,y:i,z:a,s:Math.sin(o),c:Math.cos(o)}):this.solids.push([r,a,n.plinth])}return this}cullShadow(e){let t=e.elements,n=this.v??=new R,r=Math.hypot(t[0],t[4],t[8]),i=Math.hypot(t[1],t[5],t[9]);for(let t of this.list){let a=t.geometry.boundingSphere;n.copy(a.center).applyMatrix4(t.matrixWorld).applyMatrix4(e),t.userData.off=Math.abs(n.x)>1+a.radius*r||Math.abs(n.y)>1+a.radius*i}}deck(e,t,n={}){let{hex:r,walk:i,end:a,drop:o}=this.J.deck,s=r*.8660254;n.d=1e9;for(let r of this.decks){let c=e-r.x,l=t-r.z;if(c*c+l*l>260)continue;let u=c*r.c-l*r.s,d=c*r.s+l*r.c,f=Math.abs(u),p=Math.abs(d),m=Math.min(Math.max(p,f*.8660254+p*.5)-s,Math.max(f-i,d-a,-d));m<n.d&&(n.d=m,n.v=d,n.y=r.y-o*Math.min(1,Math.max(0,(d-s)/(a-s))))}return n}},e4={1:{p:[9,13.5],yaw:50,pitch:-5,eye:1.68,name:`Opening`},2:{p:[2,9.1],yaw:28,pitch:-56,eye:1.62,name:`Sand`},3:{p:[6,3.4],yaw:62,pitch:-12,eye:.95,name:`Waterline`},4:{p:[-30,17.1],yaw:58,pitch:55,eye:1.6,name:`Under a palm`},5:{p:[45.2,8.6],yaw:-72,pitch:2,eye:1.6,name:`Boulders`},6:{p:[10,5.2],yaw:196,pitch:7,eye:1.68,name:`Jungle`},7:{p:[-4.6,33],yaw:34,pitch:1,eye:1.6,name:`Jungle path`},8:{p:[-60,17.5],yaw:150,pitch:-9,eye:1.55,name:`Cut bank`},9:{p:[-3.2,-7.6],yaw:12,pitch:-7,eye:1.68,name:`Boat`}},t4=23.6,n4=1.25,r4=.45,i4=.28,a4={},o4=new R,s4=e=>e*e*(3-2*e),c4=class{constructor(e,t,n){Object.assign(this,{camera:e,land:t,dom:n,yaw:0,pitch:0,keys:{},pos:new R,vel:new L,y:0,eye:1.68,dist:0,ph:0,sens:1,solids:[],onStep:null,steps:0,t:0,body:!1,shake:.15,b:{yaw:0,pitch:0,vy:0,vp:0,roll:0,vr:0,jolt:0,h:1.42,amp:0}}),this.segs=[];for(let e of t.world.trails)for(let t=0;t<e.length-1;t++)this.segs.push([...e[t],...e[t+1]]);addEventListener(`keydown`,e=>{/INPUT|SELECT/.test(e.target.tagName)||(this.keys[e.code]=!0,/^Arrow|Space/.test(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>{this.keys[e.code]=!1}),addEventListener(`blur`,()=>{this.keys={}}),addEventListener(`mousemove`,e=>{document.pointerLockElement!==n||Math.abs(e.movementX)>400||(this.yaw-=e.movementX*.0019*this.sens,this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch-e.movementY*.0019*this.sens)))})}view(e){let t=e4[e];this.stand(t.p[0],t.p[1],t.yaw,t.pitch,t.eye)}stand(e,t,n,r=0,i=1.68){this.ride=null,this.boat&&(this.boat.load=null);let a=-80;for(;this.land.shore(e,a)<t&&a<120;)a+=.02;if(this.pos.set(e,0,a),this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.eye=i,this.deck=!1,this.y=this.land.height(e,a),this.huts){let t=this.huts.deck(e,a,a4);t.d<0&&(this.deck=!0,this.y=t.y)}this.vel.set(0,0),this.settle(),this.place(0)}settle(){Object.assign(this.b,{yaw:this.yaw,pitch:this.pitch,vy:0,vp:0,roll:0,vr:0,jolt:0,amp:0}),this.cut=!0}path(e,t){let n=[1e9,e,t],r=this.land.world.clearing,i=Math.hypot(e-r[0],t-r[1])-r[2]+.6;if(i<0)return[i,e,t];n=[i,r[0],r[1]];for(let[r,i,a,o]of this.segs){let s=a-r,c=o-i,l=Math.max(0,Math.min(1,((e-r)*s+(t-i)*c)/(s*s+c*c))),u=r+s*l,d=i+c*l,f=Math.hypot(e-u,t-d)-n4;f<n[0]&&(n=[f,u,d])}return n}place(e){let[t,n]=this.tilt(),r=this.vel.length(),i=this.ph*Math.PI,a=this.camera,o=this.t+=e;if(!this.body){let e=Math.min(1,r/1.4)*(1+.2*Math.min(1,Math.max(0,(r-1.7)/2.4)));a.position.set(this.pos.x+Math.cos(this.yaw)*Math.sin(i)*.01*e,this.y+this.eye-Math.abs(Math.sin(i))*.022*e+.01*e,this.pos.z-Math.sin(this.yaw)*Math.sin(i)*.01*e),a.rotation.set(this.pitch+t,this.yaw,Math.sin(i)*.0016*e+n,`YXZ`);return}let s=this.b,c=this.shake,l=Math.min(1,Math.max(0,(r-1.7)/2.4));s.amp+=(Math.min(1,r/1.3)-s.amp)*(1-Math.exp(-e*6));for(let t=Math.max(1,Math.ceil(e/.008)),n=e/t;t-->0;)s.vy+=((this.yaw-s.yaw)*190-s.vy*19)*n,s.yaw+=s.vy*n,s.vp+=((this.pitch-s.pitch)*170-s.vp*19)*n,s.pitch+=s.vp*n,s.vr+=((-s.vy*.02-s.roll)*60-s.vr*9)*n,s.roll+=s.vr*n;let u=i/Math.PI-Math.floor(i/Math.PI),d=s.amp*(1+l*.6)*c,f=s.amp*(1+l*.6)*c,p=Math.exp(-u*5.5)*Math.sin(u*24)*d,m=Math.sin(o*1.31)*.5+Math.sin(o*2.17+1.3)*.3+Math.sin(o*5.3+.4)*.12,h=Math.sin(o*1.07+2.1)*.5+Math.sin(o*2.63)*.28+Math.sin(o*6.1+2)*.12,g=Math.sin(o*1.5),_=Math.sin(i),v=Math.min(1,c),y=this.yaw+(s.yaw-this.yaw)*v+(_*.0115*d+m*.0042*c),b=this.pitch+(s.pitch-this.pitch)*v+(-p*.012-Math.cos(2*i)*.0045*d+h*.0036*c+g*.0028*c),x=s.roll*c+_*.0135*d+m*.003*c+p*.004;s.h+=((this.eye<1.3?this.eye:1.42)-s.h)*Math.min(1,e*5+ +!e);let S=_*.026*d;a.position.set(this.pos.x+Math.cos(y)*S-Math.sin(y)*.11,this.y+s.h+g*.005*c-Math.abs(_)*.03*f+.015*f+p*.006,this.pos.z-Math.sin(y)*S-Math.cos(y)*.11),a.rotation.set(Math.max(-1.53,Math.min(1.53,b+t)),y,x+n,`YXZ`)}tilt(){let e=this.boat,t=this.ride;if(!e||!t)return[0,0];let n=e.M.elements,r=.55*(t.t<1?t.out?1-t.t:t.t:1),i=Math.sin(this.yaw),a=Math.cos(this.yaw);return[(n[4]*i+n[6]*a)*r,-(n[4]*a-n[6]*i)*r]}reach(){let e=this.boat;if(!e||this.ride)return!1;let t=e.toLocal(this.pos.x,this.pos.z,o4),n=e.half(Math.max(-2.4,Math.min(2.4,t.z)));return Math.hypot(Math.max(0,Math.abs(t.x)-n),Math.max(0,Math.abs(t.z)-2.5))<1.6}hint(){return this.ride?this.ride.t>=1&&!this.ride.out?`E  step off`:``:this.reach()?`E  climb aboard`:``}aboard(e=0,t=-1.3){this.ride={x:e,z:t,y:this.boat.floor(t),t:1},this.boat.load=this.ride,this.vel.set(0,0),this.carry(),this.cut=!0}hop(){let e=this.boat;if(e){if(this.ride){if(this.ride.t<1)return;let t=null;for(let n of[-1.9,this.ride.z])for(let r of[-1,1]){e.toWorld(r*(e.half(n)+.55),0,n,o4);let i=this.land.shore(o4.x,o4.z);i>-12.2&&(!t||i>t[2])&&(t=[o4.x,o4.z,i])}t||=(e.toWorld(0,0,-3.1,o4),[o4.x,o4.z]),this.ride={...this.ride,t:0,out:t,from:[this.pos.x,this.y,this.pos.z]},e.load=null,e.kick=.05}else if(this.reach()){let t=e.toLocal(this.pos.x,this.pos.z,o4),n=Math.max(-1.6,Math.min(1.1,t.z)),r=Math.max(-1,Math.min(1,t.x))*e.room(n)*.45;e.kick=Math.sign(t.x)*-.07,this.ride={x:r,z:n,y:e.floor(n),t:0,from:[this.pos.x,this.y,this.pos.z]}}else return;this.vel.set(0,0),this.onHop?.()}}carry(){let e=this.ride,t=this.boat;if(e){if(this.yaw+=t.turn,this.b.yaw+=t.turn,e.t<1){let n=s4(e.t);e.out?o4.set(e.out[0],this.land.height(e.out[0],e.out[1]),e.out[1]):t.toWorld(e.x,e.y,e.z,o4);let r=s4(Math.min(1,e.t*(e.out?1:1.5))),i=(e.out?.3:.22)*Math.sin(Math.PI*e.t);this.pos.x=e.from[0]+(o4.x-e.from[0])*n,this.pos.z=e.from[2]+(o4.z-e.from[2])*n,this.y=e.from[1]+(o4.y-e.from[1])*(e.out?Math.max(0,e.t*1.4-.4)**1.5:r)+i}else t.toWorld(e.x,e.y,e.z,o4),this.pos.x=o4.x,this.pos.z=o4.z,this.y=o4.y;this.place(0)}}sail(e){let t=this.ride,n=this.boat,r=this.keys,i=(r.KeyW||r.ArrowUp?1:0)-(r.KeyS||r.ArrowDown?1:0),a=(r.KeyD||r.ArrowRight?1:0)-(r.KeyA||r.ArrowLeft?1:0),o=Math.hypot(i,a)||1;if(t.t<1){if(t.t=Math.min(1,t.t+e/1.25),t.t<1)return;if(this.onHop?.(),t.out){this.ride=null;return}n.load=t,n.kick=.03*Math.sign(t.x||1);return}let s=r.ShiftLeft||r.ShiftRight?1.5:.95,c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=1-Math.exp(-e*7);this.vel.x+=((-c*i+l*a)/o*s-this.vel.x)*u,this.vel.y+=((-l*i-c*a)/o*s-this.vel.y)*u;let d=n.th+n.yaw,f=Math.cos(d),p=Math.sin(d),m=t.x,h=t.z;t.z=Math.max(-1.78,Math.min(1.62,t.z+(this.vel.x*p+this.vel.y*f)*e));let g=n.room(t.z);t.x=Math.max(-g,Math.min(g,t.x+(this.vel.x*f-this.vel.y*p)*e)),t.y+=(n.floor(t.z)-t.y)*(1-Math.exp(-e*7));let _=Math.hypot(t.x-m,t.z-h);this.dist+=_,this.ph+=_/.55,_<s*e*.2&&this.vel.multiplyScalar(Math.exp(-e*8));let v=Math.floor(this.ph);v!==this.steps&&_>0&&(this.steps=v,this.onBoard?.())}update(e){if(this.ride){this.eye+=(1.68-this.eye)*Math.min(1,e*4),this.sail(e),this.place(e);return}let t=this.keys,n=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0),r=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),i=Math.hypot(n,r)||1,a=this.land.shore(this.pos.x,this.pos.z),o=this.deck?0:Math.min(1,Math.max(0,-a/8)),s=(t.ShiftLeft||t.ShiftRight?4.4:1.55)*(1-.55*o);(n||r)&&(this.eye+=(1.68-this.eye)*Math.min(1,e*4));let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=(-c*n+l*r)/i*s,d=(-l*n-c*r)/i*s,f=1-Math.exp(-e*(this.body?6.5:9));this.vel.x+=(u-this.vel.x)*f,this.vel.y+=(d-this.vel.y)*f;let p=this.pos.x+this.vel.x*e,m=this.pos.z+this.vel.y*e;p=Math.max(-148,Math.min(60,p));for(let e=0;e<4;e++){let e=this.land.shore(p,m),t=this.boat?-10.5-1.6*s4(Math.min(1,Math.max(0,(7-Math.hypot(p-this.boat.at[0],m-this.boat.at[1]))/2.5))):-10.5,n=t4;if(e>t&&e<n)break;let r=(this.land.shore(p+.5,m)-this.land.shore(p-.5,m))/1,i=(this.land.shore(p,m+.5)-this.land.shore(p,m-.5))/1,a=r*r+i*i+1e-6;if(e>=n){let t=this.path(p,m);if(t[0]<=0)break;if(t[0]<e-n){let e=Math.hypot(p-t[1],m-t[2])||1,n=e-t[0];p=t[1]+(p-t[1])/e*n,m=t[2]+(m-t[2])/e*n;break}}let o=e<=t?t-e:n-e;p+=r/a*o,m+=i/a*o}for(let e=0;e<2;e++)for(let e of this.solids){let t=p-e[0],n=m-e[1],r=e[2]+.32;if(Math.abs(t)>r||Math.abs(n)>r)continue;let i=Math.hypot(t,n);i<r&&i>1e-4&&(p=e[0]+t/i*r,m=e[1]+n/i*r)}if(this.boat&&Math.hypot(p-this.boat.at[0],m-this.boat.at[1])<4.5){let e=this.boat,t=e.th+e.yaw,n=Math.cos(t),r=Math.sin(t),i=p-e.M.elements[12],a=m-e.M.elements[14],o=i*n-a*r,s=i*r+a*n,c=e.half(Math.max(-2.45,Math.min(2.45,s)))+.34-Math.abs(o),l=2.84-Math.abs(s);c>0&&l>0&&(c<l?o+=Math.sign(o||1)*c:s+=Math.sign(s)*l,p=e.M.elements[12]+o*n+s*r,m=e.M.elements[14]-o*r+s*n)}if(this.huts){for(let e=0;e<3;e++){let{d:e,y:t}=this.huts.deck(p,m,a4),n=this.deck?e+i4:e-i4;if((this.deck?n<=0:n>=0)||Math.abs(t-this.land.height(p,m))<r4&&a4.v>9.2)break;let r=(this.huts.deck(p+.02,m,a4).d-this.huts.deck(p-.02,m,a4).d)/.04,i=(this.huts.deck(p,m+.02,a4).d-this.huts.deck(p,m-.02,a4).d)/.04,a=r*r+i*i+1e-6;p-=r/a*n,m-=i/a*n}this.huts.deck(p,m,a4),this.deck=a4.d<0}let h=Math.hypot(p-this.pos.x,m-this.pos.z);this.pos.x=p,this.pos.z=m,this.dist+=h,e>0&&(this.ph+=h/(.68+.8*Math.min(1,Math.max(0,(h/e-1.55)/2.85)))),this.y+=((this.deck?a4.y:this.land.height(p,m))-this.y)*(1-Math.exp(-e*(14-7*Math.min(1,Math.max(0,(this.vel.length()-1.7)/2.4)))));let g=Math.floor(this.ph);g!==this.steps&&h>0&&(this.steps=g,this.deck?this.onBoard?.():this.onStep?.(p,m,this.yaw,Math.atan2(this.vel.x,this.vel.y),g&1)),this.place(e)}};async function l4(e){let[t,n]=await Promise.all([_y(`light.bin`),e2(`light.json`)]),r=0,i=(n,i,a,o)=>{let s=new Uint32Array(t,r,i*a*o);e&&n===rt&&function(e){let t=e.length/2,n=new Float32Array(3),r=(e,t)=>{let r=2**((e>>>27)-24);n[0]=(e&511)*r*t,n[1]=(e>>>9&511)*r*t,n[2]=(e>>>18&511)*r*t};for(let i=0;i<t;i++){let a=e[i],o=e[t+i];r(a,1);let s=n[0],c=n[1],l=n[2];r(o,1);let u=s+n[0],d=c+n[1],f=l+n[2],p=Math.max(u,d,f,1e-9),m=Math.max(-15,Math.floor(Math.log2(p))+1);Math.round(p/2**(m-9))>511&&m++;let h=2**(9-m);e[i]=(Math.round(u*h)|Math.round(d*h)<<9|Math.round(f*h)<<18|m+15<<27)>>>0,e[t+i]=a}}(s);let c=new n(s,i,a,o);return r+=i*a*o*4,Object.assign(c,{format:1022,type:35902,minFilter:J,magFilter:J,generateMipmaps:!1,needsUpdate:!0}),c},a=i(tt,...n.ground,2),o=i(tt,...n.rocks,2),[s,c,l]=n.vol,u=i(rt,s,c,l*12);Z.uLm.value=a,Z.uVol.value=u,Z.uVolN.value.set(s,c,l),Z.uVolTop.value=n.top;let d=n.rect;return Z.uLmRect.value.set(d[0],d[1],1/d[2],1/d[3]),{ground:a,rocks:o,vol:u}}var u4=class{constructor(e){this.app=e,this.vol=.7,this.on=!1,e.onStart=()=>this.start(),e.onFoot=(e,t)=>this.foot(e,t),e.updaters.push(e=>this.update(e))}start(){if(this.on){this.c.resume();return}let e=this.c=new AudioContext,t=e.sampleRate;this.on=!0,e.resume();let n=(n,r)=>{let i=e.createBuffer(1,t*n,t).getChannelData(0);r(i);let a=t*.5|0;for(let e=0;e<a;e++){let t=e/a;i[e]=i[e]*Math.sqrt(t)+i[i.length-a+e]*Math.sqrt(1-t)}let o=e.createBuffer(1,i.length-a,t);return o.copyToChannel(i.subarray(0,i.length-a),0),o};this.pink=n(9,e=>{let t=0,n=0,r=0;for(let i=0;i<e.length;i++){let a=Math.random()*2-1;t=.99765*t+a*.099046,n=.963*n+a*.2965164,r=.57*r+a*1.0526913,e[i]=(t+n+r+a*.1848)*.11}}),this.brown=n(11,e=>{let t=0;for(let n=0;n<e.length;n++)t=(t+.02*(Math.random()*2-1))/1.02,e[n]=t*3.2});let r=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},i=(t,n,r,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.connect(i),a},a=(t,n,r=1)=>{let i=e.createBufferSource();return i.buffer=t,i.loop=!0,i.playbackRate.value=r,i.connect(n),i.start(0,Math.random()*7),i};Object.assign(this,{g:r,f:i,loop:a});let o=e.createDynamicsCompressor();o.threshold.value=-9,o.ratio.value=5,o.connect(e.destination),this.master=r(0,o),this.master.gain.linearRampToValueAtTime(this.vol,e.currentTime+2.5);let s=e.createBuffer(2,t*1.6,t);for(let e=0;e<2;e++){let n=s.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*Math.exp(-e/t*5.5)*(e<t*.012?0:1)}this.rev=e.createConvolver(),this.rev.buffer=s,this.rev.connect(r(.55,this.master)),this.seaLP=i(`lowpass`,6e3,.3,this.master),this.sea=r(1,this.seaLP),this.roar=r(.1,this.sea),a(this.pink,i(`bandpass`,420,.35,this.roar),.8),this.rumble=r(.22,this.sea),a(this.brown,i(`lowpass`,170,.4,this.rumble),.9),this.fizz=r(0,this.master),a(this.pink,i(`highpass`,3400,.3,this.fizz),1.13),this.next=e.currentTime+.6,this.wg=r(.05,this.master),this.wf=i(`bandpass`,330,.5,this.wg),a(this.brown,this.wf,1.2),this.rustle=r(0,this.master),a(this.pink,i(`bandpass`,4600,.5,this.rustle),.9),this.bird=e.currentTime+3;let c=(e,r,i,a,o)=>n(6.5,n=>{for(let s=0;s<n.length;s++){let c=s/t,l=(c+o)%i,u=l<a/r?Math.max(0,Math.sin(Math.PI*l*r))**1.6:0;n[s]=u*(Math.sin(6.2832*e*c)+.3*Math.sin(6.2832*e*2.01*c))*.5}});this.ins=r(0,this.master);for(let[t,n,i,o,s,l]of[[4350,31,.84,7,-.6,.5],[3820,24,1.3,9,.7,.42],[5600,58,6,290,.15,.13]]){let u=e.createStereoPanner();u.pan.value=s,u.connect(this.ins),a(c(t,n,i,o,t%1),r(l,u))}}pan(e,t){let n=this.app.player,r=e-n.pos.x,i=t-n.pos.z,a=Math.hypot(r,i)||1;return Math.max(-1,Math.min(1,(r*Math.cos(n.yaw)-i*Math.sin(n.yaw))/a*Math.min(1,a/4)))}wave(e){let{c:t,g:n,f:r}=this,i=this.app.player,a=i.pos.x+(Math.random()-.5)*50,o=i.pos.z-this.app.land.shore(i.pos.x,i.pos.z)-4,s=t.createStereoPanner();s.pan.value=this.pan(a,o)*.75,s.connect(this.sea);let c=.55+Math.random()*.5,l=t.createBufferSource();l.buffer=this.pink,l.loop=!0,l.playbackRate.value=.75+Math.random()*.3;let u=n(0,s),d=r(`lowpass`,300,.2,u);l.connect(d),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(.1*c,e+1.3),u.gain.exponentialRampToValueAtTime(.46*c,e+1.9),u.gain.exponentialRampToValueAtTime(.17*c,e+3.3),u.gain.exponentialRampToValueAtTime(8e-4,e+8),d.frequency.setValueAtTime(260,e),d.frequency.exponentialRampToValueAtTime(700,e+1.3),d.frequency.exponentialRampToValueAtTime(5200,e+2.05),d.frequency.exponentialRampToValueAtTime(2300,e+4),d.frequency.exponentialRampToValueAtTime(5200,e+7.5),l.start(e,Math.random()*7),l.stop(e+8.1),l.onended=()=>s.disconnect()}chirp(e){let{c:t,g:n}=this,r=this.app.player,i=t.createStereoPanner(),a=Math.random()*6.28,o=Math.random(),s=.25+Math.random()*.5;i.pan.value=this.pan(r.pos.x+Math.cos(a)*30,r.pos.z+20+Math.sin(a)*12),i.connect(this.rev),i.connect(n(.25,this.master));let c=o<.4?3+(Math.random()*4|0):o<.75?2:1,l=o<.4?3100+Math.random()*900:o<.75?2100+Math.random()*400:1250;for(let r=0;r<c;r++){let a=t.createOscillator(),c=n(0,i),u=e+r*(o<.4?.135:.42)+Math.random()*.02,d=o<.4?.075:o<.75?.26:.55;a.frequency.setValueAtTime(l*(1.15-.05*r),u),a.frequency.exponentialRampToValueAtTime(l*(o<.4?.82:1.28),u+d*.6),a.frequency.exponentialRampToValueAtTime(l*.95,u+d);let f=t.createOscillator(),p=t.createGain();f.frequency.value=o<.4?38:24,p.gain.value=l*.022,f.connect(p).connect(a.frequency),c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(.05*s,u+d*.2),c.gain.exponentialRampToValueAtTime(5e-4,u+d),a.connect(c),a.start(u),a.stop(u+d+.02),f.start(u),f.stop(u+d+.02)}setTimeout(()=>i.disconnect(),6e3)}foot(e,t){if(!this.on)return;let{c:n,g:r,f:i}=this,a=n.currentTime,o=this.app.land.shore(e,t),s=o<5.5,c=o<.5,l=n.createBufferSource();l.buffer=this.pink;let u=r(0,this.master),d=i(c?`bandpass`:`lowpass`,c?1500:s?750:1500+Math.random()*500,c?.6:.3,u);l.connect(d);let f=c?.42:s?.16:.24;u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(c?.22:s?.13:.085,a+.03),u.gain.exponentialRampToValueAtTime(5e-4,a+f),l.start(a,Math.random()*7,f+.05),l.onended=()=>u.disconnect()}plank(e=0){if(!this.on)return;let{c:t,g:n,f:r}=this,i=t.currentTime,a=(e,a,o,s,c=0)=>{let l=t.createBufferSource();l.buffer=this.pink;let u=n(0,this.master),d=r(`bandpass`,e,a,u);l.connect(d),u.gain.setValueAtTime(0,i+c),u.gain.linearRampToValueAtTime(o,i+c+.006),u.gain.exponentialRampToValueAtTime(5e-4,i+c+s),l.start(i+c,Math.random()*7,s+.05),l.onended=()=>u.disconnect()},o=.92+Math.random()*.16;a(128*o,5,1.1,.2),a(310*o,3,.3,.1),a(1900,.8,.035,.05),e&&(a(1400,.6,.24,.55,.03),a(3800,.5,.07,.8,.12))}lap(e){let{c:t,g:n,f:r}=this,i=this.app.boat.at,a=this.app.player.pos,o=.16/(1+(Math.hypot(i[0]-a.x,i[1]-a.z)/3.2)**2)*(.5+Math.random()),s=t.createStereoPanner(),c=t.createBufferSource();s.pan.value=this.pan(...i)*.7,s.connect(this.master),c.buffer=this.pink;let l=n(0,s),u=r(`bandpass`,380+Math.random()*420,2.2,l);c.connect(u),u.frequency.setValueAtTime(u.frequency.value,e),u.frequency.exponentialRampToValueAtTime(u.frequency.value*1.9,e+.22),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(o,e+.035),l.gain.exponentialRampToValueAtTime(4e-4,e+.3+Math.random()*.2),c.start(e,Math.random()*7,.6),c.onended=()=>s.disconnect()}update(){if(!this.on)return;let{c:e,app:t}=this,n=e.currentTime,r=t.player,i=t.land.shore(r.pos.x,r.pos.z),a=Math.max(0,i+3),o=(e,t,r=.25)=>e.setTargetAtTime(t,n,r),s=1/(1+(a/13)**1.4);o(this.master.gain,this.vol*1.9,.4),o(this.sea.gain,.32+1*s),o(this.seaLP.frequency,1100+8e3*s),o(this.fizz.gain,.05*Math.exp(-Math.abs(i-1)/3.2)*(.7+.3*Math.sin(n*.9)));let c=t.U.uGust.value-.35,l=Math.min(1,Math.max(0,(i-6)/15));if(o(this.wg.gain,.1*(.5+c*.6)),o(this.wf.frequency,250+190*c),o(this.rustle.gain,.03*Math.max(0,c)*(.5*l+.9*Math.min(1,Math.max(0,(i-24)/10)))),o(this.ins.gain,.035*l*l+.045*Math.min(1,Math.max(0,(i-24)/10))),n>this.next&&(this.wave(n+.05),this.next=n+2.9+Math.random()*2.6),n>(this.lapAt??0)){let e=t.boat?.at;e&&Math.hypot(e[0]-r.pos.x,e[1]-r.pos.z)<16&&(this.lap(n+.03),Math.random()<.5&&this.lap(n+.25+Math.random()*.2)),this.lapAt=n+.7+Math.random()*1.5}n>this.bird&&(this.chirp(n+.05),this.bird=n+3.5+Math.random()*11)}},d4=`out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,f4=class{constructor(e){this.r=e,this.cam=new mu;let t=new eo;t.setAttribute(`position`,new ta(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new _s(t),this.mesh.frustumCulled=!1,this.scene=new rr,this.scene.add(this.mesh)}mat(e,t={},n={}){return new ol({glslVersion:y,vertexShader:d4,fragmentShader:`precision highp float; in vec2 vUv; layout(location=0) out highp vec4 oCol;
`+e,uniforms:{uNz:Z.uNz,...t},depthTest:!1,depthWrite:!1,...n,defines:{...this.lite?{LITE:``}:{},...n.defines}})}run(e,t,n=0){this.mesh.material=e,this.r.setRenderTarget(t,n),this.r.render(this.scene,this.cam)}},p4=`vec3 dec(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)), 1e-3); } vec3 enc(vec3 c) { return c / (1. + max(c.r, max(c.g, c.b))); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,m4=`float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${_v}
`,h4=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},g4=class{constructor(e,t,n){this.r=e,this.q=n,this.jit=new L,this.fs=t,this.lv=[],this.o={taa:!0,ao:.75,vol:1,blur:.3,ev:0,auto:!0,lens:0,grain:0,tex:0,ca:0,soft:0},this.n=0,this.cut=!0,this.VP=new U,this.prev=new U,this.inv=new U;let r=e=>({value:e??null}),i=()=>({value:new L});this.mVol=t.mat(m4+`uniform highp sampler2D tD; uniform sampler2D uTer; uniform vec4 uShA[3];
      #ifdef LITE
      uniform highp sampler2DShadow uSh;
      #else
      uniform highp sampler2D uSh;
      #endif
      uniform vec4 uTerRect; uniform mat4 uInv, uShM0, uShM1, uShM2; uniform vec3 uCam, uSun, uSunE; uniform float uFrame, uHaze, uTime, uCloudSh, uExposure, k;
      ${p4}
      float shade(vec3 p) { vec3 s = (uShM0 * vec4(p, 1.)).xyz * .5 + .5; vec3 e = abs(s - .5); vec4 A = uShA[0]; if (max(e.x, e.y) > .49) { s = (uShM1 * vec4(p, 1.)).xyz * .5 + .5; e = abs(s - .5); A = uShA[1]; if (max(e.x, e.y) > .49) { s = (uShM2 * vec4(p, 1.)).xyz * .5 + .5; e = abs(s - .5); A = uShA[2]; if (max(e.x, e.y) > .495) return 1.; } } 
      #ifdef LITE
      return texture(uSh, vec3(s.xy * A.zw + A.xy, s.z - .0004)); }
      #else
      return step(s.z, textureLod(uSh, s.xy * A.zw + A.xy, 0.).r + .0004); }
      #endif
      float cloud(vec3 p) { vec2 h = normalize(uSun.xz), q = vec2(dot(p.xz, vec2(-h.y, h.x)) / 62., dot(p.xz, h) / 210.) + uTime * vec2(.011, .004); return 1. - uCloudSh * smoothstep(.50, .74, vn(q) * .62 + vn(q * 2.3 + 11.) * .28 + .05); }
      void main() {
        vec2 dp = 1. / vec2(textureSize(tD, 0)), vu = (floor(gl_FragCoord.xy) * 2. + .5) * dp; float z = textureLod(tD, vu, 0.).r; vec4 a = uInv * vec4(vec3(vu, z) * 2. - 1., 1.); vec3 v = a.xyz / a.w - uCam; float L = length(v); v /= L; L = min(L, 110.);
        float mu = dot(v, uSun), g = .80, ph = mix(.0796, .0796 * (1. - g * g) / pow(1. + g * g - 2. * g * mu, 1.5), .62); float rnd = fract(ign(gl_FragCoord.xy) + uFrame * .61803399), t0 = 0., sum = 0., T = 1.;
        const int N = STEPS; for (int i = 0; i < N; i++) { float u1 = float(i + 1) / float(N), t1 = L * u1 * u1, dt = t1 - t0, t = t0 + dt * rnd; vec3 p = uCam + v * t; vec2 s = textureLod(uTer, (p.xz - uTerRect.xy) * uTerRect.zw, 0.).rg;
          float h = p.y - max(s.r, 0.), d = (.0016 + .0050 * smoothstep(17., 30., s.g) * smoothstep(120., 70., s.g)) * exp(-h / 11.) * (.65 + .7 * vn(p.xz * .22 + vec2(p.y * .3 - uTime * .07, uTime * .05))) * uHaze; float e = exp(-d * dt); sum += T * (1. - e) * shade(p) * cloud(p); T *= e; t0 = t1; }
        oCol = vec4(uSunE * ph * sum * k * uExposure * 2.2, 1. / max(1. - z, 1e-6)); }`,{tD:r(),uSh:Z.uSh,uShA:Z.uShA,uTer:Z.uTer,uTerRect:Z.uTerRect,uInv:r(this.inv),uShM0:Z.uShM0,uShM1:Z.uShM1,uShM2:Z.uShM2,uCam:Z.uCam,uSun:Z.uSun,uSunE:Z.uSunE,uFrame:Z.uFrame,uHaze:Z.uHaze,uTime:Z.uTime,uCloudSh:Z.uCloudSh,uExposure:Z.uExposure,k:r(1)},{defines:{STEPS:n.lite?10:26}}),this.mAO=t.mat(`uniform highp sampler2D tD; uniform mat4 uInv; uniform vec3 uCam; uniform vec2 px, nf; uniform float uFrame, proj; ${p4}
      vec3 P(vec2 u) { vec4 a = uInv * vec4(vec3(u, textureLod(tD, u, 0.).r) * 2. - 1., 1.); return a.xyz / a.w - uCam; }
      void main() {
        vec2 vu = (floor(gl_FragCoord.xy) * 2. + .5) * px; // one real texel, never the border between two
        float z = textureLod(tD, vu, 0.).r; if (z >= 1.) { oCol = vec4(1.); return; } vec3 p = P(vu); float d = length(p); if (d > 70.) { oCol = vec4(1.); return; }
        vec3 l = P(vu - vec2(px.x, 0)) - p, r = P(vu + vec2(px.x, 0)) - p, b = P(vu - vec2(0, px.y)) - p, t = P(vu + vec2(0, px.y)) - p; vec3 n = normalize(cross(dot(l, l) < dot(r, r) ? -l : r, dot(b, b) < dot(t, t) ? -b : t)); if (dot(n, p) > 0.) n = -n;
        float R = min(.25 + d * .035, 1.1), s = R / d * proj, rot = (ign(gl_FragCoord.xy) + uFrame * .61803399) * 6.2831853, o = 0.; const int N = AON;
        for (int i = 0; i < N; i++) { float q = (float(i) + .5) / float(N), a = float(i) * 2.39996 + rot; vec2 u = vu + vec2(cos(a), sin(a) * px.y / px.x) * s * q; vec3 v = P(u) - p; float vv = dot(v, v); o += max(dot(v, n) - .012 * d * .25 - .006, 0.) / (vv + .002 * d + .004) * smoothstep(R * R * 1.6, R * R * .2, vv) * R; }
        oCol = vec4(mix(clamp(1. - o * 2.1 / float(N), 0., 1.), 1., smoothstep(30., 70., d)), 0., 0., 1.); }`,{tD:r(),uInv:r(this.inv),uCam:Z.uCam,px:i(),nf:i(),uFrame:Z.uFrame,proj:r(1)},{defines:{AON:n.lite?7:12}});let a={uBoatI:Z.uBoatI,uBoatP:Z.uBoatP,uBoatB:Z.uBoatB};this.mTAA=t.mat(`uniform mat4 uBoatI, uBoatP; uniform vec4 uBoatB; vec4 was(vec4 w) { vec3 p = w.xyz / w.w; vec2 d = p.xz - uBoatB.xy; if (dot(d, d) > 10.) return vec4(p, 1.); vec3 q = (uBoatI * vec4(p, 1.)).xyz; if (q.y < -.05 || q.y > 1.25 || abs(q.z) > 2.9 || abs(q.x) > 1.02 - .9 * pow(max(q.z, 0.) / 2.75, 2.4)) return vec4(p, 1.); return uBoatP * vec4(q, 1.); }
uniform sampler2D t, tH, tV, tA; uniform highp sampler2D tD; uniform mat4 uInv, uPrev; uniform vec3 uCam; uniform vec2 px, hp; uniform float reset, ao, vol, nz; ${p4}
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); } vec3 cy(vec3 c) { float a = c.x - c.z; return vec3(a + c.y, c.x + c.z, a - c.y); }
      vec3 hist(vec2 u) { vec2 s = 1. / px, p = u * s, c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (c - 1.) * px, b = (c + w2 / w) * px, d = (c + 2.) * px;
        vec4 o = vec4(textureLod(tH, vec2(b.x, a.y), 0.).rgb, 1.) * w.x * w0.y + vec4(textureLod(tH, vec2(a.x, b.y), 0.).rgb, 1.) * w0.x * w.y + vec4(textureLod(tH, b, 0.).rgb, 1.) * w.x * w.y + vec4(textureLod(tH, vec2(d.x, b.y), 0.).rgb, 1.) * w3.x * w.y + vec4(textureLod(tH, vec2(b.x, d.y), 0.).rgb, 1.) * w.x * w3.y; return max(o.rgb / o.a, 0.); }
      float lz(float z) { return 1. / max(1. - z, 1e-6); }
      void main() {
        float z = textureLod(tD, vUv, 0.).r, zc = z; vec2 off = vec2(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2. - 1.; float q = textureLod(tD, vUv + o * px, 0.).r; if (q < zc) { zc = q; off = o * px; } }
        // half-resolution light and occlusion, weighted toward samples at the same depth
        vec2 h = vUv / hp - .5, f = fract(h), b = (floor(h) + .5) * hp; float l0 = lz(z), ws = 1e-4; vec3 V = vec3(0.); float A = 0.; for (int y = -1; y < 3; y++) for (int x = -1; x < 3; x++) { vec2 u = b + vec2(x, y) * hp, g = abs(vec2(x, y) - f) / 2.; float w = max(1. - g.x, 0.) * max(1. - g.y, 0.) / (1e-3 + abs(lz(textureLod(tD, u - .5 * px, 0.).r) / l0 - 1.)); V += textureLod(tV, u, 0.).rgb * w; A += textureLod(tA, u, 0.).r * w; ws += w; } V *= vol / ws; A = mix(1., A / ws, ao);
        #define S_(x, y) yc(enc(dec(min(textureLod(t, vUv + vec2(x, y) * px, 0.).rgb, vec3(.9995))) * A + V))
        vec3 c = S_(0, 0), m = c, m2 = c * c, q; for (int i = 0; i < 9; i++) if (i != 4) { q = S_(i % 3 - 1, i / 3 - 1); m += q; m2 += q * q; } m /= 9.; vec3 sd = sqrt(max(m2 / 9. - m * m, 0.));
        vec4 w = uInv * vec4(vec3(vUv + off, zc) * 2. - 1., 1.); vec4 pr = uPrev * was(w); vec2 pu = pr.xy / pr.w * .5 + .5 - off; if (reset > .5 || pu.x < 0. || pu.y < 0. || pu.x > 1. || pu.y > 1.) { oCol = vec4(max(cy(c), 0.), 1.); return; }
        vec3 o = yc(hist(pu)), e = sd * 1.25 + .0008, dv = o - m; float k = max(max(abs(dv.x) / e.x, abs(dv.y) / e.y), abs(dv.z) / e.z); if (k > 1.) o = m + dv / k; float mv = length((pu - vUv) / px);
        oCol = vec4(max(cy(mix(o, c, mix(.055, .20, clamp(mv * .05, 0., 1.)))), 0.), 1.); }`,{t:r(),tH:r(),tV:r(),tA:r(),tD:r(),uInv:r(this.inv),uPrev:r(this.prev),uCam:Z.uCam,px:i(),hp:i(),reset:r(1),ao:r(.7),vol:r(1),nz:r(0),...a}),n.lite&&(this.mMix=t.mat(`uniform sampler2D t, tV, tA; uniform highp sampler2D tD; uniform vec2 hp; uniform float ao, vol; ${p4}
      void main() { ivec2 i = ivec2(gl_FragCoord.xy); float z = texelFetch(tD, i, 0).r, l0 = 1. / max(1. - z, 1e-6), ws = 1e-4, A = 0.; vec3 V = vec3(0.); vec2 h = vUv / hp - .5, f = fract(h), b = floor(h) * hp; // four filtered reads cover 4 x 4 texels, which evens out the noise
        for (int i = 0; i < 4; i++) { vec2 g = vec2(i & 1, i >> 1), u = b + g * 2. * hp, k = mix(1. - f, 1. + f, g) * .5; vec4 v = textureLod(tV, u, 0.); float w = (k.x * k.y + .01) / (2e-3 + abs(v.a / l0 - 1.)); V += v.rgb * w; A += textureLod(tA, u, 0.).r * w; ws += w; }
        oCol = vec4(enc(dec(min(texelFetch(t, i, 0).rgb, vec3(.995))) * mix(1., A / ws, ao) + V * vol / ws), 1. - z); }`,{t:r(),tV:r(),tA:r(),tD:r(),hp:i(),ao:r(.7),vol:r(1)}),this.mTAA=t.mat(`uniform mat4 uBoatI, uBoatP; uniform vec4 uBoatB; vec4 was(vec4 w) { vec3 p = w.xyz / w.w; vec2 d = p.xz - uBoatB.xy; if (dot(d, d) > 10.) return vec4(p, 1.); vec3 q = (uBoatI * vec4(p, 1.)).xyz; if (q.y < -.05 || q.y > 1.25 || abs(q.z) > 2.9 || abs(q.x) > 1.02 - .9 * pow(max(q.z, 0.) / 2.75, 2.4)) return vec4(p, 1.); return uBoatP * vec4(q, 1.); }
uniform sampler2D t, tH; uniform mat4 uInv, uPrev; uniform vec2 px, ox, jit; uniform float reset;
      vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); } vec3 cy(vec3 c) { float a = c.x - c.z; return vec3(a + c.y, c.x + c.z, a - c.y); }
      vec4 hist(vec2 u) { vec2 s = 1. / ox, p = u * s, c = floor(p - .5) + .5, f = p - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (c - 1.) * ox, b = (c + w2 / w) * ox, d = (c + 2.) * ox;
        vec4 mid = textureLod(tH, b, 0.), o = vec4(textureLod(tH, vec2(b.x, a.y), 0.).rgb, 1.) * w.x * w0.y + vec4(textureLod(tH, vec2(a.x, b.y), 0.).rgb, 1.) * w0.x * w.y + vec4(mid.rgb, 1.) * w.x * w.y + vec4(textureLod(tH, vec2(d.x, b.y), 0.).rgb, 1.) * w3.x * w.y + vec4(textureLod(tH, vec2(b.x, d.y), 0.).rgb, 1.) * w.x * w3.y; return vec4(max(o.rgb / o.a, 0.), mid.a); }
      void main() {
        vec2 q = vUv / px - jit, c0 = floor(q) + .5, off = vec2(0.); vec3 m = vec3(0.), m2 = vec3(0.), c = vec3(0.); float cw = 0., mw = 0., near = .05, zc = -1.;
        for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), d = c0 + o - q; vec4 a = textureLod(t, (c0 + o) * px, 0.); vec3 s = yc(a.rgb); float r = dot(d, d), w = exp(-2.6 * r), g = exp(-.9 * r); m += s * g; m2 += s * s * g; mw += g; c += s * w; cw += w; near = max(near, w); if (a.a > zc) { zc = a.a; off = o; } }
        c /= cw; m /= mw; vec3 sd = sqrt(max(m2 / mw - m * m, 0.)); vec2 us = (c0 + off) * px; vec4 w = uInv * vec4(vec3(us, 1. - zc) * 2. - 1., 1.), pr = uPrev * was(w); vec2 ve = pr.xy / pr.w * .5 + .5 - us - jit * px, pu = vUv + ve; if (reset > .5 || pu.x < 0. || pu.y < 0. || pu.x > 1. || pu.y > 1.) { oCol = vec4(max(cy(c), 0.), near); return; }
        // the fourth channel counts how much has been gathered, so a new view settles at once and a still one gets very clean
        vec4 hs = hist(pu); vec3 o = yc(hs.rgb), e = sd * 1.5 + .0010, dv = o - m; float n = hs.a, k = max(max(abs(dv.x) / e.x, abs(dv.y) / e.y), abs(dv.z) / e.z); if (k > 1.) { o = m + dv / k; n *= mix(1., .75, clamp(k * .5 - .75, 0., 1.)); } n = min(n, mix(12., 3.5, clamp(length(ve / px) * .08, 0., 1.)));
        oCol = vec4(max(cy(mix(o, c, near / (n + near))), 0.), n + near); }`,{t:r(),tH:r(),uInv:r(this.inv),uPrev:r(this.prev),px:i(),ox:i(),jit:r(this.jit),reset:r(1),...a})),this.mBlur=t.mat(`uniform mat4 uBoatI, uBoatP; uniform vec4 uBoatB; vec4 was(vec4 w) { vec3 p = w.xyz / w.w; vec2 d = p.xz - uBoatB.xy; if (dot(d, d) > 10.) return vec4(p, 1.); vec3 q = (uBoatI * vec4(p, 1.)).xyz; if (q.y < -.05 || q.y > 1.25 || abs(q.z) > 2.9 || abs(q.x) > 1.02 - .9 * pow(max(q.z, 0.) / 2.75, 2.4)) return vec4(p, 1.); return uBoatP * vec4(q, 1.); }
uniform sampler2D t; uniform highp sampler2D tD; uniform mat4 uInv, uPrev; uniform vec2 px, jd; uniform float k, uFrame; ${p4}
      void main() { float z = textureLod(tD, vUv, 0.).r; vec4 w = uInv * vec4(vec3(vUv, z) * 2. - 1., 1.), p = uPrev * was(w); vec2 v = (vUv - (p.xy / p.w * .5 + .5) + jd) * k; float l = length(v / px); if (l < .6) { oCol = textureLod(t, vUv, 0.); return; } v *= min(1., 90. / l);
        vec3 c = vec3(0.); float r = ign(gl_FragCoord.xy + 3.1 * uFrame) - .5; for (int i = 0; i < BN; i++) c += dec(min(textureLod(t, vUv + v * ((float(i) + .5 + r) / float(BN) - .5), 0.).rgb, vec3(.97))); oCol = vec4(enc(c / float(BN)), 1.); }`,{t:r(),tD:r(),uInv:r(this.inv),uPrev:r(this.prev),px:i(),jd:i(),k:r(.3),uFrame:Z.uFrame,...a},{defines:{BN:n.lite?6:12}}),this.down=t.mat(p4+`uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o) { vec3 c = textureLod(t, vUv + o * px, 0.).rgb; if (first > .5) { c = min(dec(c), vec3(60.)); c /= 1. + max(c.r, max(c.g, c.b)) * .03; } return c; }
      void main() { vec3 c = s(vec2(0)) * .125 + (s(vec2(-1, -1)) + s(vec2(1, -1)) + s(vec2(-1, 1)) + s(vec2(1, 1))) * .125 + (s(vec2(-2, 0)) + s(vec2(2, 0)) + s(vec2(0, 2)) + s(vec2(0, -2))) * .0625 + (s(vec2(-2, -2)) + s(vec2(2, -2)) + s(vec2(-2, 2)) + s(vec2(2, 2))) * .03125; oCol = vec4(c, 1.); }`,{t:r(),px:i(),first:r(0)}),this.up=t.mat(`uniform sampler2D t; uniform vec2 px; uniform float k; vec3 s(vec2 o) { return textureLod(t, vUv + o * px, 0.).rgb; }
      void main() { vec3 c = s(vec2(0)) * 4. + (s(vec2(1, 0)) + s(vec2(-1, 0)) + s(vec2(0, 1)) + s(vec2(0, -1))) * 2. + s(vec2(1, 1)) + s(vec2(-1, 1)) + s(vec2(1, -1)) + s(vec2(-1, -1)); oCol = vec4(c / 16. * k, 1.); }`,{t:r(),px:i(),k:r(1)},{blending:5,blendSrc:201,blendDst:201,blendEquation:100}),this.mExp=t.mat(`uniform sampler2D t, tP; uniform float a; void main() { float s = 0., w = 0.; for (int y = 0; y < 8; y++) for (int x = 0; x < 12; x++) { vec2 u = (vec2(x, y) + .5) / vec2(12., 8.), q = u - vec2(.5, .44); float g = exp(-dot(q, q) * 5.); s += g * log2(max(dot(textureLod(t, u, 0.).rgb, vec3(.2126, .7152, .0722)), .004)); w += g; } float e = clamp(.235 / exp2(s / w), .5, 3.0); e = pow(e, .72); oCol = vec4(mix(textureLod(tP, vec2(.5), 0.).r, e, a), 0., 0., 1.); }`,{t:r(),tP:r(),a:r(1)}),this.ex=[0,1].map(()=>new et(1,1,{type:s,format:c,minFilter:el,magFilter:el,depthBuffer:!1})),this.final=t.mat(p4+m4+`uniform sampler2D t, b, tE; uniform vec2 px, out_; uniform float bloom, sharp, raw, bsum, ev, lens, grain, tex, ca, soft, seed, auto_;
      float lum_(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
      // filmic curve (ACES fit by S. Hill)
      vec3 film(vec3 c) { c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c; c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081); return mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c; }
      vec3 pick(vec2 u) { vec3 c0 = textureLod(t, u, 0.).rgb, n = textureLod(t, u + vec2(0, px.y), 0.).rgb, s = textureLod(t, u - vec2(0, px.y), 0.).rgb, e = textureLod(t, u + vec2(px.x, 0), 0.).rgb, w = textureLod(t, u - vec2(px.x, 0), 0.).rgb; if (soft > .01) return mix(c0, (n + s + e + w + c0) * .2, soft);
        vec3 mn = min(c0, min(min(n, s), min(e, w))), mx = max(c0, max(max(n, s), max(e, w))), a = sqrt(clamp(min(mn, 1. - mx) / max(mx, 1e-4), 0., 1.)) * -sharp; return clamp((c0 + (n + s + e + w) * a) / (1. + 4. * a), 0., .9995); }
      void main() {
        if (raw > .5) { oCol = vec4(pow(textureLod(t, vUv, 0.).rgb, vec3(1. / 2.2)), 1.); return; }
        // barrel distortion of a small wide lens; the corners of the picture stay in place
        vec2 as = vec2(out_.x / out_.y, 1.), q = (vUv - .5) * as; float r2 = dot(q, q), m2 = dot(as, as) * .25, k = (1. + lens * r2) / (1. + lens * m2); vec2 u = q * k / as + .5;
        vec3 c0 = pick(u); if (ca > .001) { vec2 o = (u - .5) * r2 * ca * .008; c0.r = textureLod(t, u + o, 0.).r; c0.b = textureLod(t, u - o, 0.).b; c0 = min(c0, vec3(.9995)); }
        // like the eye, every part of the picture adapts a little to its own brightness: shade opens up, the sky near the sun holds its colour
        // very bright light keeps part of its colour instead of burning out to white
        vec3 c = mix(dec(c0), textureLod(b, u, 0.).rgb / bsum, bloom); c *= mix(1., textureLod(tE, vec2(.5), 0.).r, auto_); { float lb = lum_(textureLod(b, u, 0.).rgb / bsum) * mix(1., textureLod(tE, vec2(.5), 0.).r, auto_); c *= clamp(pow(.20 / max(lb, .004), lb > .20 ? .25 : .27), .55, 1.9); } c *= exp2(ev); c *= 1. - (.34 + lens * .9) * r2 * .8;
        c *= vec3(1.36, 1.33, 1.28); { float mx = max(c.r, max(c.g, c.b)) + 1e-4; vec3 h = c / mx * film(vec3(mx)); c = mix(film(c), h, .34 * smoothstep(.35, 3., mx)); } float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.05); c = clamp(c, 0., 1.); c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); l = dot(c, vec3(.3, .6, .1));
        // sensor grain: stronger in the shadows, slightly coloured, two sizes; and the faint blockiness of a small recorder
        if (grain > .001) { vec2 g = gl_FragCoord.xy; vec3 n = vec3(h21(g + seed), h21(g + seed + 71.3), h21(g + seed + 137.7)) - .5; float n2 = vn(g * .55 + seed * 7.) - .5; c += (mix(vec3(dot(n, vec3(.333))) * 1.6, n, .35) + n2 * .6) * grain * .16 * mix(1.25, .45, sqrt(l)); }
        if (tex > .001) { vec2 g = gl_FragCoord.xy; float ln = sin(g.y * 3.14159 * .5) * .5, bl = h21(floor(g / 8.) + floor(seed)) - .5, sm = vn(u * vec2(9., 6.)) * .5 + vn(u * vec2(31., 23.) + 4.) * .5; c *= 1. + tex * (.022 * ln + .020 * bl * (1. - l)); c += tex * .05 * smoothstep(.56, .80, sm) * (.25 + l) * vec3(1., .96, .88); }
        oCol = vec4(c + (ign(gl_FragCoord.xy) - .5) / 255., 1.); }`,{t:r(),b:r(),tE:r(),px:i(),out_:{value:new L(16,9)},bloom:r(.055),sharp:r(.16),raw:r(0),bsum:r(1),ev:r(0),lens:r(0),grain:r(0),tex:r(0),ca:r(0),soft:r(0),seed:r(0),auto_:r(1)})}size(e,t,n,r,i,a){this.q.lite||(i=e,a=t);let o=this.q.lite&&this.ow===i&&this.oh===a;this.ow=i,this.oh=a,this.w=e,this.h_=t,[this.half,this.halfA,this.mixed,...o?[]:[...this.lv,...this.h??[],this.bl]].forEach(e=>e?.dispose());let l=(e,t,n=J)=>new et(e,t,{type:s,format:c,depthBuffer:!1,minFilter:n,magFilter:n});if(this.half=l(Math.ceil(e/2),Math.ceil(t/2)),this.halfA=l(Math.ceil(e/2),Math.ceil(t/2)),this.final.uniforms.out_.value.set(n,r),this.q.lite&&(this.mixed=l(e,t,el)),!o){this.lv=[],this.h=[l(i,a),l(i,a)],this.bl=l(i,a),this.cut=!0,e=i,t=a;for(let n=0;n<7;n++)e=Math.max(2,e>>1),t=Math.max(2,t>>1),this.lv.push(l(e,t))}}jitter(e,t,n){let r=this.n++%(this.q.lite?32:16),i=e.projectionMatrix.elements;Z.uFrame.value=this.o.taa?this.n%64:0,this.VP.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.jit.set(0,0),this.o.taa&&(this.jit.set(h4(r+1,2)-.5,h4(r+1,3)-.5),i[8]+=this.jit.x*2/t,i[9]+=this.jit.y*2/n),this.inv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}render(e,t=1/60,n){let{down:r,up:i,final:a,lv:o,r:s,fs:c,o:l,mVol:u,mAO:d,mTAA:f,mBlur:p,mExp:m}=this,h=e.width,g=e.height,_=e.depthTexture,{ow:v,oh:y}=this;s.autoClear=!1;let b=e.texture;if(u.uniforms.tD.value=_,u.uniforms.k.value=l.vol,l.vol>.01&&c.run(u,this.half),d.uniforms.tD.value=_,d.uniforms.px.value.set(1/h,1/g),d.uniforms.proj.value=.5/Math.tan(n.fov*Math.PI/360)*g/h,l.ao>.01&&c.run(d,this.halfA),this.q.lite){let e=this.mMix,t=e.uniforms,n=f.uniforms;t.t.value=b,t.tD.value=_,t.tV.value=this.half.texture,t.tA.value=this.halfA.texture,t.hp.value.set(1/this.half.width,1/this.half.height),t.ao.value=l.ao>.01?l.ao:0,t.vol.value=+(l.vol>.01),c.run(e,this.mixed),n.t.value=this.mixed.texture,n.tH.value=this.h[0].texture,n.px.value.set(1/h,1/g),n.ox.value.set(1/v,1/y),n.reset.value=this.cut||!l.taa?1:0,c.run(f,this.h[1]),this.h.reverse(),b=this.h[0].texture}else{let e=f.uniforms;e.t.value=b,e.tD.value=_,e.tV.value=this.half.texture,e.tA.value=this.halfA.texture,e.tH.value=this.h[0].texture,e.px.value.set(1/h,1/g),e.hp.value.set(1/this.half.width,1/this.half.height),e.reset.value=this.cut||!l.taa?1:0,e.ao.value=l.ao>.01?l.ao:0,e.vol.value=+(l.vol>.01),c.run(f,this.h[1]),this.h.reverse(),b=this.h[0].texture}if(l.blur>.01&&!this.cut){let e=p.uniforms;e.t.value=b,e.tD.value=_,e.px.value.set(1/v,1/y),this.q.lite&&e.jd.value.set(this.jit.x/h,this.jit.y/g),e.k.value=l.blur*Math.min(2,1/60/Math.max(t,.001)),c.run(p,this.bl),b=this.bl.texture}let x=b;for(let e=0;e<o.length;e++)r.uniforms.t.value=b,r.uniforms.first.value=+!e,r.uniforms.px.value.set(e?1/o[e-1].width:1/v,e?1/o[e-1].height:1/y),c.run(r,o[e]),b=o[e].texture;m.uniforms.t.value=o[5].texture,m.uniforms.tP.value=this.ex[0].texture,m.uniforms.a.value=this.cut?1:1-Math.exp(-t*(l.lens>0?2.4:1.3)),c.run(m,this.ex[1]),this.ex.reverse();let S=[.9,.9,.85,.8,.75,.7],C=1;for(let e=o.length-1;e>0;e--)i.uniforms.t.value=o[e].texture,i.uniforms.px.value.set(1/o[e].width,1/o[e].height),i.uniforms.k.value=S[e-1],c.run(i,o[e-1]);for(let e=o.length-2,t=1;e>=0;e--)t=1+S[e]*t,C=t;let w=a.uniforms;w.t.value=x,w.b.value=o[0].texture,w.tE.value=this.ex[0].texture,w.px.value.set(1/v,1/y),w.bsum.value=C,w.ev.value=l.ev,w.lens.value=l.lens,w.grain.value=l.grain,w.tex.value=l.tex,w.ca.value=l.ca,w.soft.value=l.soft,w.auto_.value=+!!l.auto,w.seed.value=this.n*17.31%997,c.run(a,null),this.prev.copy(this.VP),Z.uBoatP.value.copy(Z.uBoat.value),this.cut=!1}},_4=`
uniform float uSwT;
// long waves coming in from the open sea: (height, speed along +x, speed along +z)
vec3 swell(vec2 p) {
  const float C = 4.9; vec3 r = vec3(0.);
  #define SW(A, T, TH, PH) { vec2 d = vec2(sin(TH), cos(TH)); float w = 6.2831853 / T, f = dot(p, d) * w / C - w * uSwT + PH; float e = A * (cos(f) + .16 * cos(2. * f)); r += vec3(e, e * d * C); }
  SW(.105, 6.3, .07, 0.) SW(.075, 5.1, -.06, 1.7) SW(.055, 7.9, .14, 4.) SW(.03, 3.9, -.19, 2.2) // the same numbers stand in Line below
  return r;
}`,e3=9.81,t3=[[.105,6.3,.07,0],[.075,5.1,-.06,1.7],[.055,7.9,.14,4],[.03,3.9,-.19,2.2]],n3=(e,t,n)=>{let r=e.height(t,n);return r+Math.min(1,Math.max(0,(-r-.12)/.4))*Math.max(0,1-Math.max(0,-r-1.5))*.17*(Math.sin(t*.21+1.1*Math.sin(n*.13))*Math.sin(n*.24+t*.05)+.7*Math.sin(t*.53+n*.31+2))},r3=class{constructor(e,t,n=.25){let[,r]=e.world.sim,i=r;for(;e.height(t,i)<.8&&i<20;)i+=n;let a=this.n=Math.ceil((i-r)/n);Object.assign(this,{x:t,z0:r,dx:n,t:null});for(let e of[`b`,`h`,`q`,`e`,`u`,`se`,`sh`,`su`,`fm`,`fl`,`fr`,`k`])this[e]=new Float64Array(a+1);for(let i=0;i<a;i++){let a=this.b[i]=n3(e,t,r+(i+.5)*n),o=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};this.h[i]=Math.max(0,-a),this.k[i]=o(7,0,(i+.5)*n)*o(-.4,-1.3,a)}}to(e){for((this.t===null||e-this.t>40||e<this.t)&&(this.t=e-32);this.t+.01<=e;)this.step(.01)}step(e){let{n:t,dx:n,b:r,h:i,q:a,e:o,u:s,se:c,sh:l,su:u,fm:d,fl:f,fr:p,k:m}=this,h=(e,t)=>e*t<=0?0:Math.abs(e)<Math.abs(t)?e:t,g=(e,t,n)=>h(h(1.3*(t-e),1.3*(n-t)),.5*(n-e))*.5;this.t+=e;for(let e=0;e<t;e++){let t=i[e],n=t*t*t*t;o[e]=t+r[e],s[e]=1.41421356*t*a[e]/Math.sqrt(n+Math.max(n,1e-7))}for(let e=1;e<t-1;e++)c[e]=g(o[e-1],o[e],o[e+1]),l[e]=g(i[e-1],i[e],i[e+1]),u[e]=g(s[e-1],s[e],s[e+1]);for(let e=1;e<t;e++){let t=o[e-1]+c[e-1],n=i[e-1]+l[e-1],r=s[e-1]+u[e-1],a=o[e]-c[e],m=i[e]-l[e],h=s[e]-u[e],g=Math.max(t-n,a-m),_=Math.max(0,t-g),v=Math.max(0,a-g),y=Math.sqrt(e3*_),b=Math.sqrt(e3*v),x=Math.min(r-y,h-b,0),S=Math.max(r+y,h+b,0),C=0,w=0;if(S-x>1e-5){let e=1/(S-x);C=(S*_*r-x*v*h+x*S*(v-_))*e,w=(S*(_*r*r+.5*e3*_*_)-x*(v*h*h+.5*e3*v*v)+x*S*(v*h-_*r))*e}d[e]=C,f[e]=w+.5*e3*(n*n-_*_),p[e]=w+.5*e3*(m*m-v*v)}for(let r=1;r<t-1;r++){let t=i[r]-l[r],s=i[r]+l[r],u=-.5*e3*(t+s)*(o[r]+c[r]-s-(o[r]-c[r]-t)),m=Math.max(0,i[r]+e/n*(d[r]-d[r+1])),h=a[r]+e/n*(p[r]-f[r+1]+u),g=m**4,_=1.41421356*m*h/Math.sqrt(g+Math.max(g,1e-7));_=Math.max(-6,Math.min(6,_)),h=_*m/(1+e*e3*45e-5*Math.abs(_)/Math.max(m,.002)**1.3333),m<2e-4&&(h=0),i[r]=m,a[r]=h}for(let o=0;o<t&&(m[o]>0||o<2);o++){let t=this.z0+(o+.5)*n,s=0,c=0;for(let[e,n,r,i]of t3){let a=Math.cos(r),o=6.2831853/n,l=(this.x*Math.sin(r)+t*a)*o/4.9-o*this.t+i,u=e*(Math.cos(l)+.16*Math.cos(2*l));s+=u,c+=u*a*4.9}let l=1-(1-m[o]*.97)**(e*60);i[o]+=(Math.max(s-r[o],0)-i[o])*l,a[o]+=(c-a[o])*l}}at(e){let t=Math.max(1,Math.min(this.n-3,(e-this.z0)/this.dx-.5)),n=Math.floor(t),r=t-n,i=e=>(this.h[e-1]+this.b[e-1]+2*(this.h[e]+this.b[e])+this.h[e+1]+this.b[e+1])/4;return i(n)*(1-r)+i(n+1)*r}},i3=class{constructor(e,t){let{fs:n,q:r}=e,[i,a,l,u]=t.world.sim,d=Math.round(l/r.simCell/4)*4,f=Math.round(u/r.simCell/4)*4;Object.assign(this,{fs:n,nx:d,nz:f,dx:l/d,acc:0,t:0});let p=(e,t=el)=>new et(d,f,{type:e,format:c,minFilter:t,magFilter:t,depthBuffer:!1});this.Q=[p(o),p(o)],this.F=[p(s,J),p(s,J)],this.P=[p(s,J),p(s,J)],this.D=p(s,J);let m=new Float32Array(d*f*4),h=this.dx;for(let e=0,n=0;e<f;e++)for(let r=0;r<d;r++,n+=4){let o=i+(r+.5)*h,s=a+(e+.5)*h,c=n3(t,o,s);for(let[e,n,r,i,a,l,u]of t.world.boulders){let t=o-e,d=s-r;if(t*t+d*d>40)continue;let f=Math.cos(u),p=Math.sin(u),m=(t*f-d*p)/i,h=(t*p+d*f)/l,g=1-m*m-h*h;g>0&&(c=Math.max(c,n+a*Math.sqrt(g)*.95))}m[n+3]=c,m[n]=Math.max(0,-c)}this.init=new tc(m,d,f,c,o),this.init.needsUpdate=!0;let g=r.lite?(h/.16).toFixed(3):`1.`,_=`uniform sampler2D tQ; uniform vec4 uBox; uniform float dt, dx; const float G = ${e3};
      vec2 vel(vec4 q) { float h = q.x, h4 = h * h * h * h; return 1.41421356 * h * q.yz / sqrt(h4 + max(h4, 1e-7)); }
`,v={value:new H(i,a,l,u)};this.mInit=n.mat(`uniform sampler2D t; void main() { oCol = texelFetch(t, ivec2(gl_FragCoord.xy), 0); }`,{t:{value:this.init}}),this.mStep=n.mat(_+_4+`
      float mm(float a, float b) { return a * b <= 0. ? 0. : (abs(a) < abs(b) ? a : b); }
      float lim(float l, float c, float r) { return mm(mm(1.3 * (c - l), 1.3 * (r - c)), .5 * (r - l)); }
      vec4 pr(ivec2 p) { vec4 q = texelFetch(tQ, clamp(p, ivec2(0), textureSize(tQ, 0) - 1), 0); return vec4(q.x + q.w, q.x, vel(q)); } // surface, depth, u, v
      vec4 slope(vec4 l, vec4 c, vec4 r) { return vec4(lim(l.x, c.x, r.x), lim(l.y, c.y, r.y), lim(l.z, c.z, r.z), lim(l.w, c.w, r.w)) * .5; }
      // flux through a face; n = component index of the face normal. xyz = mass, normal and tangential momentum; w unused
      vec3 hll(vec4 L, vec4 R, bool X, out float hl, out float hr) {
        float b = max(L.x - L.y, R.x - R.y); hl = max(0., L.x - b); hr = max(0., R.x - b); float ul = X ? L.z : L.w, ur = X ? R.z : R.w, vl = X ? L.w : L.z, vr = X ? R.w : R.z, cl = sqrt(G * hl), cr = sqrt(G * hr);
        float sl = min(min(ul - cl, ur - cr), 0.), sr = max(max(ul + cl, ur + cr), 0.); if (sr - sl < 1e-5) return vec3(0.);
        vec2 fl = vec2(hl * ul, hl * ul * ul + .5 * G * hl * hl), fr = vec2(hr * ur, hr * ur * ur + .5 * G * hr * hr); vec2 f = (sr * fl - sl * fr + sl * sr * (vec2(hr, hr * ur) - vec2(hl, hl * ul))) / (sr - sl);
        return vec3(f, f.x > 0. ? f.x * vl : f.x * vr);
      }
      void main() {
        ivec2 i = ivec2(gl_FragCoord.xy); vec4 q = texelFetch(tQ, i, 0); vec4 c = vec4(q.x + q.w, q.x, vel(q)); vec3 d = vec3(0.);
        for (int a = 0; a < 2; a++) {
          bool X = a == 0; ivec2 e = X ? ivec2(1, 0) : ivec2(0, 1); vec4 l2 = pr(i - 2 * e), l = pr(i - e), r = pr(i + e), r2 = pr(i + 2 * e);
          vec4 sc = slope(l, c, r), cm = c - sc, cp = c + sc, lp = l + slope(l2, l, c), rm = r - slope(c, r, r2); float h1, h2, h3, h4;
          vec3 fw = hll(lp, cm, X, h1, h2), fe = hll(cp, rm, X, h3, h4); float pw = .5 * G * (cm.y * cm.y - h2 * h2), pe = .5 * G * (cp.y * cp.y - h3 * h3), src = -.5 * G * (cm.y + cp.y) * ((cp.x - cp.y) - (cm.x - cm.y));
          vec3 dd = (fw - fe) + vec3(0., pw - pe + src, 0.); d += X ? dd : dd.xzy;
        }
        vec3 n = q.xyz + dt / dx * d; n.x = max(n.x, 0.); float h = n.x;
        vec2 u = vel(vec4(n, 0.)); float sp = length(u); if (sp > 6.) u *= 6. / sp;
        n.yz = u * h / (1. + dt * G * .00045 * sp / pow(max(h, .002), 1.3333));
        if (q.w > -.03) n.x = max(0., n.x - dt * .0016 * smoothstep(-.03, .25, q.w)); if (n.x < 2e-4) n.yz = vec2(0.);
        // open boundaries: pull toward the incoming swell, which also lets outgoing waves leave
        vec2 p = uBox.xy + gl_FragCoord.xy * dx, e = vec2(min(p.x - uBox.x, uBox.x + uBox.z - p.x), p.y - uBox.y); float k = max(smoothstep(7., 0., e.y), smoothstep(6., 0., e.x) * .8) * smoothstep(-.4, -1.3, q.w);
        if (k > 0.) { vec3 s = swell(p); float H = max(s.x - q.w, 0.); n = mix(n, vec3(H, s.yz), 1. - pow(1. - k * .97, dt * 60.)); }
        oCol = vec4(n, q.w);
      }`,{tQ:{value:null},uBox:v,dt:{value:0},dx:{value:h},uSwT:{value:0}}),this.mFoam=n.mat(_+`uniform sampler2D tF;
      void main() {
        ivec2 i = ivec2(gl_FragCoord.xy), n = textureSize(tQ, 0) - 1; vec4 q = texelFetch(tQ, i, 0); vec2 u = vel(q); vec4 o = texelFetch(tF, i, 0), a = texture(tF, vUv - u * dt / uBox.zw);
        #define Q_(x, y) texelFetch(tQ, clamp(i + ivec2(x, y), ivec2(0), n), 0)
        vec4 e = Q_(1, 0), w = Q_(-1, 0), s = Q_(0, 1), t = Q_(0, -1); float h = q.x, conv = max(0., -(vel(e).x - vel(w).x + vel(s).y - vel(t).y) / (2. * dx));
        vec2 g = vec2(h < .01 ? 0. : (e.x + e.w - w.x - w.w), h < .01 ? 0. : (s.x + s.w - t.x - t.w)) / (2. * dx); float steep = length(g);
        float ck = conv * ${g}, src = smoothstep(.55, 1.9, ck) * smoothstep(.006, .035, h) * smoothstep(.05, .16, steep * ${g} + .25 * ck * step(h, .12)); // a breaking front spreads over the same number of cells whatever their size
        float R = a.r + src * dt * 7.; R = min(R, 1.15) * exp(-dt / mix(.9, 1.5, smoothstep(.05, .4, h)));
        float tau = h < .0015 ? 2.2 : mix(3.0, 5.6, smoothstep(.01, .12, h)); float L = max(a.g * (1. + min(conv, 2.) * dt * .5), R * .92); L = min(L, 1.) * exp(-dt / tau);
        float W = h > .0016 ? min(1., o.b + dt * 9.) : max(0., o.b - dt / 46.);
        if (q.w > 1.2) { R = 0.; L = 0.; } oCol = vec4(R, L, W, mix(o.a, conv, .2));
      }`,{tQ:{value:null},tF:{value:null},uBox:v,dt:{value:0},dx:{value:h}}),this.mPat=n.mat(_+`uniform sampler2D tP; uniform vec2 keep; void main() { vec2 u = vel(texelFetch(tQ, ivec2(gl_FragCoord.xy), 0)); vec4 a = texture(tP, vUv - u * dt / uBox.zw); oCol = (a - vec4(u, u) * dt) * keep.xxyy; }`,{tQ:{value:null},tP:{value:null},keep:{value:new L(1,1)},uBox:v,dt:{value:0},dx:{value:h}}),this.mD=n.mat(_+`#define Q_(x, y) texelFetch(tQ, clamp(i + ivec2(x, y), ivec2(0), n), 0)
void main() {
        ivec2 i = ivec2(gl_FragCoord.xy), n = textureSize(tQ, 0) - 1; vec4 q = texelFetch(tQ, i, 0); float e0 = q.x + q.w, s = 0., k = 0.; bool dry = q.x < .0008;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec4 a = Q_(x, y); if (a.x > .0008) { float w = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); s += (a.x + a.w) * w; k += w; } }
        float eta = k > 0. ? (dry ? min(s / k, e0) : s / k) : e0; vec4 E = Q_(1, 0), W = Q_(-1, 0), S = Q_(0, 1), T = Q_(0, -1);
        #define ET(a) (a.x > .0008 ? a.x + a.w : eta)
        vec2 g = vec2(ET(E) - ET(W), ET(S) - ET(T)) / (2. * dx); oCol = vec4(eta, clamp(g, -1.2, 1.2), dry ? 0. : q.x); }`,{tQ:{value:null},uBox:v,dt:{value:0},dx:{value:h}});for(let e of this.Q)n.run(this.mInit,e);for(let e of[...this.F,...this.P])n.r.setRenderTarget(e),n.r.setClearColor(0,0),n.r.clear();Z.uSimRect.value.set(i,a,1/l,1/u),this.h=r.lite?h*.036:Math.min(1/180,h*.036)}step(e){let{fs:t,mStep:n,mFoam:r,mPat:i,mD:a,Q:o,F:s,P:c}=this;e=Math.min(e,.05),this.acc+=e;let l=0;for(;this.acc>=this.h&&l<10;)this.acc-=this.h,this.t+=this.h,l++,n.uniforms.tQ.value=o[0].texture,n.uniforms.dt.value=this.h,n.uniforms.uSwT.value=this.t,t.run(n,o[1]),o.reverse();if(l){let e=l*this.h;r.uniforms.tQ.value=o[0].texture,r.uniforms.tF.value=s[0].texture,r.uniforms.dt.value=e,t.run(r,s[1]),s.reverse();let n=this.t/6.5%1,u=(this.t/6.5+.5)%1;i.uniforms.keep.value.set(n<(this.pa??0)?0:1,u<(this.pb??0)?0:1),this.pa=n,this.pb=u,Z.uPhase.value.set(1-Math.abs(2*n-1),1-Math.abs(2*u-1)),i.uniforms.tQ.value=o[0].texture,i.uniforms.tP.value=c[0].texture,i.uniforms.dt.value=e,t.run(i,c[1]),c.reverse(),a.uniforms.tQ.value=o[0].texture,t.run(a,this.D)}Z.uSimD.value=this.D.texture,Z.uSimF.value=s[0].texture,Z.uSimP.value=c[0].texture,Z.uSwT.value=this.t}};Z.uSwT={value:0};var a3=48,o3=class{constructor(e){let{fs:t}=e,n=this.lite=e.q.lite,r=n?384:512;this.fs=t;let i=7,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=(e,n,r,i,o)=>{let l=[],u=0;for(let t=0;t<a3;t++){let i=n*(r/n)**((t+a())/a3),o=-.45+(a()+a()+a()-1.5)*1.5,s=Math.round(Math.sin(o)*i*e/(2*Math.PI)),c=Math.round(Math.cos(o)*i*e/(2*Math.PI));if(!s&&!c){t--;continue}let d=Math.hypot(s,c)*2*Math.PI/e,f=Math.sqrt(9.81*d+74e-6*d**3),p=(.5+a())*Math.max(.15,Math.cos((o- -.45)*.8))**1.5*Math.exp(-((i/r)**4)*.6);u+=p*p/2,l.push([s,c,f,p,a()*6.283,d])}let d=Math.sqrt(i/u),f=[],p=[];for(let e of l)f.push(new H(e[0],e[1],e[2],e[4])),p.push(new L(e[3]*d,e[5]));return{rt:new et(o,o,{type:s,format:c,minFilter:au,magFilter:J,wrapS:1e3,wrapT:1e3,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),m:t.mat(`uniform vec4 A[${a3}]; uniform vec2 B[${a3}]; uniform float t; void main() { vec2 s = vec2(0.); float h = 0.; for (int i = 0; i < ${a3}; i++) { vec4 a = A[i]; float f = 6.2831853 * dot(a.xy, vUv) - a.z * t + a.w; vec2 d = normalize(a.xy); float c = cos(f); s += d * c * B[i].x; h += sin(f) * B[i].x / B[i].y; } oCol = vec4(s, h, dot(s, s)); }`,{A:{value:f},B:{value:p},t:{value:0}})}};if(this.a=o(7.3,2.6,62,.0068,r),this.b=o(41,.38,4.2,.0042,r),Z.uRip.value=this.a.rt.texture,Z.uRip2.value=this.b.rt.texture,e.q.hq){this.c=o(1.9,34,250,.0026,r);let e=this.ab=new nt(r,r,2,{type:s,format:c,minFilter:au,magFilter:J,wrapS:1e3,wrapT:1e3,generateMipmaps:!0,depthBuffer:!1,anisotropy:8});Z.uRipA.value=e.texture,this.b.rt.dispose(),this.c.rt.dispose(),Z.uRip2.value=null}let l=n?110:200,u=new Float32Array((l+1)**2*3),d=new Uint32Array(l*l*6),f=0;for(let e=0;e<=l;e++)for(let t=0;t<=l;t++)u[f++]=t/l,u[f++]=e/l,u[f++]=0;f=0;for(let e=0;e<l;e++)for(let t=0;t<l;t++){let n=e*(l+1)+t;d.set([n,n+1,n+l+1,n+1,n+l+2,n+l+1],f),f+=6}let p=new nd;p.setAttribute(`position`,new ta(u,3)),p.setIndex(new ta(d,1)),p.setAttribute(`off`,new nc(new Float32Array([0,0,1,0,-1,0,0,1,0,-1]),2)),p.instanceCount=5,this.caus=new et(512,512,{type:s,format:c,minFilter:au,magFilter:J,wrapS:1e3,wrapT:1e3,generateMipmaps:!0,depthBuffer:!1});let m=new ol({glslVersion:y,uniforms:{t:{value:this.a.rt.texture},uSun:Z.uSun},depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`in vec2 off; uniform sampler2D t; uniform vec3 uSun; out vec2 a, b; void main() { vec2 s = textureLod(t, position.xy, 1.5).xy; vec3 n = normalize(vec3(-s.x, 1., -s.y)), r = refract(-uSun, n, .752), r0 = refract(-uSun, vec3(0, 1, 0), .752); vec2 d = (r.xz / -r.y - r0.xz / -r0.y) * .55 / 7.3; a = position.xy * 512.; b = (position.xy + d) * 512.; gl_Position = vec4((position.xy + d + off) * 2. - 1., 0., 1.); }`,fragmentShader:`precision highp float; in vec2 a, b; out vec4 o; void main() { vec2 ax = dFdx(a), ay = dFdy(a); float k = abs(ax.x * ay.y - ax.y * ay.x); o = vec4(vec3(min(k, 7.)), 1.); }`});this.cs=new rr;let h=new _s(p,m);h.frustumCulled=!1,this.cs.add(h),Z.uCaus.value=this.caus.texture,this.n=0}update(e){let{fs:t,a:n,b:r}=this,i=this.lite&&this.n>2?this.n%2:2;if(i&&(n.m.uniforms.t.value=e,t.run(n.m,n.rt)),this.c)for(let[n,i]of[this.c,r].entries())i.m.uniforms.t.value=e,t.run(i.m,this.ab,1-n);else i!==1&&(r.m.uniforms.t.value=e,t.run(r.m,r.rt));this.n++%2==0&&(t.r.setRenderTarget(this.caus),t.r.setClearColor(0,0),t.r.clear(),t.r.render(this.cs,t.cam))}},s3=400,c3=class{constructor(e){this.app=e,this.list=[];let t=e.q.foot;this.size=22,this.rt=new et(t,t,{type:s,format:c,minFilter:J,magFilter:J,depthBuffer:!1});let n=new nd;n.setAttribute(`position`,new ta(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new nc(new Float32Array(2640),4),this.B=new nc(new Float32Array(1980),3),n.setAttribute(`a`,this.A),n.setAttribute(`b`,this.B),this.g=n;let r=new ol({glslVersion:y,uniforms:{r:Z.uFootRect},depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,side:2,vertexShader:`in vec4 a; in vec3 b; uniform vec4 r; out vec2 q; out vec3 k; void main() { int t = int(b.z + .5); q = position.xy * (t == 0 ? vec2(.16, .25) : t == 1 ? vec2(.055, .07) : t == 2 ? vec2(.10, .035) : t == 3 ? vec2(.62, .30) : t == 4 ? vec2(.30) : vec2(.85)); k = b; float c = cos(a.z), s = sin(a.z); vec2 o = vec2(q.x * c - q.y * s, -q.x * s - q.y * c); gl_Position = vec4((a.xy + o - r.xy) * r.zw * 2. - 1., 0., 1.); }`,fragmentShader:`precision highp float; in vec2 q; in vec3 k; float h1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.547); } float seg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, d = p - a; return length(d - e * clamp(dot(d, e) / dot(e, e), 0., 1.)); } out vec4 o; float e(vec2 p, vec2 c, vec2 r) { return length((p - c) / r); } float sm(float a, float b) { float h = clamp(.5 + .5 * (b - a) / .35, 0., 1.); return mix(b, a, h) - .35 * h * (1. - h); }
        void main() { vec2 p = vec2(q.x * k.x, q.y); int ty = int(k.z + .5);
          if (ty > 0) { float h = 0.;
            if (ty == 1) { float d = min(min(seg(p, vec2(0.), vec2(0., .052)), seg(p, vec2(0.), vec2(.030, .040))), min(seg(p, vec2(0.), vec2(-.030, .040)), seg(p, vec2(0.), vec2(.003, -.020)))); h = -.011 * smoothstep(.0105, .003, d) + .0028 * exp(-pow((d - .015) / .005, 2.)); }
            else if (ty == 2) { for (int i = 0; i < 6; i++) { float f = float(i), sd = f < 3. ? -1. : 1.; vec2 c = vec2(sd * (.040 + .013 * mod(f, 3.)), (mod(f, 3.) - 1.) * .019 + .004 * sd); h -= .010 * smoothstep(.0095, .003, length(p - c)); } }
            else if (ty == 3) { float sd = sign(p.x), ax = abs(p.x); vec2 c = vec2(ax - .36, p.y + .35 * (ax - .36)); h = -.056 * smoothstep(1.15, .4, length(c / vec2(.19, .085))) + .030 * exp(-pow((length((c + vec2(0., .10)) / vec2(.20, .09)) - .2) / .5, 2.)) - .016 * smoothstep(.26, .16, ax) - .010 * smoothstep(.022, .006, abs(p.x + .01 * sin(p.y * 20.))); }
            else if (ty == 4) { float l = length(p); h = -.095 * smoothstep(.036, .018, l) + .006 * exp(-pow((l - .05) / .018, 2.)); vec2 g = floor(p / .021), f = fract(p / .021) - .5; float r = h1(g + 7.), ang = smoothstep(.1, .8, dot(normalize(p + 1e-5), vec2(0., 1.))); if (r < ang * smoothstep(.29, .07, l) * 1.3) h += .0075 * smoothstep(.40, .12, length(f - .25 * (vec2(h1(g), h1(g + 3.)) - .5))); }
            else { float l = length(p * vec2(1., .9)) + .05 * sin(atan(p.y, p.x) * 5.); h = -.085 * smoothstep(.46, .12, l) + .060 * exp(-pow((l - .58) / .12, 2.)); }
            o = vec4(h * k.y * smoothstep(1., .9, max(abs(q.x / (ty == 1 ? .055 : ty == 2 ? .10 : ty == 3 ? .62 : ty == 4 ? .30 : .85)), abs(q.y / (ty == 1 ? .07 : ty == 2 ? .035 : ty == 3 ? .30 : ty == 4 ? .30 : .85)))), 0., 0., 1.); return; }
          float d = sm(sm(e(p, vec2(.004, -.085), vec2(.036, .046)), e(p, vec2(.004, .05), vec2(.049, .052))), e(p, vec2(.014, -.02), vec2(.028, .07))); float t = 9.; for (int i = 0; i < 5; i++) { float f = float(i); t = min(t, e(p, vec2(-.030 + f * .0165, .122 - f * f * .0028), vec2(i == 0 ? .0145 : .0095, i == 0 ? .019 : .013))); }
          float in_ = smoothstep(1.08, .55, d) * .026 + smoothstep(1.1, .5, t) * .018, rim = exp(-pow((min(d, t) - 1.32) / .26, 2.)) * .0062; rim *= 1. + .8 * smoothstep(-.02, -.14, p.y); o = vec4((rim * smoothstep(1., .9, length(q / vec2(.16, .25))) - in_) * k.y, 0., 0., 1.); }`});this.scene=new rr;let i=new _s(n,r);i.frustumCulled=!1,this.scene.add(i),this.dirty=!0,Z.uFoot.value=this.rt.texture}wild(){let e=9173,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=this.app.land,r=(e,t)=>{let r=-80;for(;n.shore(e,r)<t&&r<120;)r+=.05;return r},i=[],a=(e,a,o,s,c,l,u,d)=>{let f=r(e,a);for(let r=0;r<s;r++){o+=(t()-.5)*d,e-=Math.sin(o)*c,f-=Math.cos(o)*c;let a=n.shore(e,f);if(a<4.6||a>24)break;let s=(r&1?1:-1)*l;i.push([e+Math.cos(o)*s,f-Math.sin(o)*s,o+(u===1?(t()-.5)*.3:0),r&1?1:-1,u===1?.85:.8,u])}return[e,f,o]};for(let[e,n,r,i]of[[9,7.2,1.2,70],[-14,8.5,-1.3,60],[30,6.5,1.5,60],[-46,9,1,70],[-84,7.4,-1.6,70],[-120,8,1.3,60],[3.4,9.6,.2,34]])a(e,n,r,i,.145+t()*.03,.022,1,.5);for(let[e,t,n,r]of[[5.5,9.2,2.6,46],[14,11,.9,40],[-27,12,-2,44],[-58,10.5,.5,50],[41,10,-2.2,40],[-99,11,2,44]]){let o=a(e,t,n,r,.055,0,2,.35);i.push([o[0],o[1],o[2],1,1,4])}{let[e,t,n]=a(-37.5,4.8,Math.PI,42,.36,0,3,.05);i.push([e-Math.sin(n)*.6,t-Math.cos(n)*.6,n,1,1,5])}return i}add(e,t,n,r){let i=Math.cos(n),a=Math.sin(n),o=r?.1:-.1;this.list.push({x:e+i*o,z:t-a*o,yaw:n+(r?-.1:.1),m:r?1:-1,k:1}),this.list.length>s3&&this.list.shift(),this.dirty=!0}update(e){let{app:t,rt:n,size:r}=this;r/n.width;let i=Math.round(t.camera.position.x/2)*2,a=Math.round(t.camera.position.z/2)*2,o=Z.uFootRect.value,s=i-r/2,c=a-r/2;(o.x!==s||o.y!==c||o.z!==1/r)&&(o.set(s,c,1/r,1/r),this.dirty=!0);for(let n of this.list){n.s??=t.land.shore(n.x,n.z);let r=n.s<1?1.2:n.s<3.2?.16:n.s<5?.035:0;r&&(n.k*=Math.exp(-e*r),this.dirty=!0)}if(this.list.length&&this.list[0].k<.02&&this.list.shift(),!this.dirty)return;this.dirty=!1,this.W??=this.wild(),this.list.forEach((e,t)=>{this.A.setXYZW(t,e.x,e.z,e.yaw,0),this.B.setXYZ(t,e.m,e.k*(e.s<7?.6:1),0)});let l=this.list.length;for(let e of this.W)l<660&&Math.abs(e[0]-i)<r/2+1&&Math.abs(e[1]-a)<r/2+1&&(this.A.setXYZW(l,e[0],e[1],e[2],0),this.B.setXYZ(l++,e[3],e[4],e[5]));this.A.needsUpdate=this.B.needsUpdate=!0,this.g.instanceCount=l,t.r.setRenderTarget(n),t.r.setClearColor(0,0),t.r.clear(),l&&t.r.render(this.scene,t.fs.cam)}},l3={x:-5,s:-13.2,yaw:-27},u3=ey+`uniform mat4 uBoat, uBoat0, uLightVP; in vec2 aT, aS; in vec4 aN, aD; out vec3 vW, vN, vL; out vec2 vT, vS; flat out vec2 vK; out float vO;
void main() {
  vec3 n = aN.xyz; float w = aD.z; vL = position; vT = aT; vS = aS; vK = vec2(floor(aD.x * 255. + .5), floor(aD.w * 255. + .5)); vO = aD.y;
  vW = mix((uBoat0 * vec4(position, 1.)).xyz, (uBoat * vec4(position, 1.)).xyz, w); vN = mat3(uBoat) * n; if (w < .5) vN = mat3(uBoat0) * n;
  #ifdef DEPTH
  gl_Position = uLightVP * vec4(vW, 1.);
  #else
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  #endif
}`,d3=ey+ty+ny+ry+`in vec3 vW, vN, vL; in vec2 vT, vS; flat in vec2 vK; in float vO; uniform sampler2DArray uBoatC, uBoatN; uniform vec3 uLoad;
void main() {
  vec3 V = uCam - vW; float dist = length(V); V /= dist; vec3 uv = vec3(vT, vK.x), N0 = normalize(vN), N = N0; float K = vK.y; vec2 gx = dFdx(vT), gy = dFdy(vT); bool plank = K > .5 && K < 1.5; vec4 t; vec2 nm;
  if (plank) { // a long plank is pieced together from different stretches of the scan, so that no patch of bare wood comes twice
    float a = vT.x - .5 * h21(vec2(floor(vT.y * 9. + vK.x * 3.), 4.)), i = floor(a), k = smoothstep(.72 + .2 * vn(vT * vec2(9., 40.)), .97, a - i); vec3 A = uv, B_ = uv; float ra = h21(vec2(i, 3.7 + vK.x)), rb = h21(vec2(i + 1., 3.7 + vK.x)); A.x += ra * 7.; B_.x += rb * 7.; if (vK.x > 2.5) { A.y += ra * .58; B_.y += rb * .58; }
    t = mix(textureGrad(uBoatC, A, gx, gy), textureGrad(uBoatC, B_, gx, gy), k); nm = mix(textureGrad(uBoatN, A, gx, gy).xy, textureGrad(uBoatN, B_, gx, gy).xy, k); }
  else { t = texture(uBoatC, uv); nm = texture(uBoatN, uv).xy; } nm = nm * 2. - 1.; vec3 al = t.rgb; float ro = t.a, L = lum(al), y = vL.y - WL;
  bool outer = K > .5 && K < 1.5 || K > 5.5 && K < 6.5 || vK.x > 3.5 && vK.x < 4.5 && K < .5 && y < .1 && abs(vL.x) < .06, inner = K > 1.5 && K < 2.5, rope = K > 2.5 && K < 3.5, metal = K > 3.5 && K < 4.5, endg = K > 4.5 && K < 5.5, post = K > 6.5 && K < 7.5;
  vec3 q1 = dFdx(vW), q2 = dFdy(vW); vec2 s1 = gx, s2 = gy; vec3 T = q1 * s2.y - q2 * s1.y, B = q2 * s1.x - q1 * s2.x; float il = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); N = normalize(N + (T * nm.x - B * nm.y) * il * (rope ? 1. : endg ? .2 : 1.1));
  float n1 = vn(vL.zy * vec2(2.3, 5.) + vL.x * 3.), n2 = vn(vL.zy * vec2(11., 17.) + vL.x * 9.), n3 = vn(vL.zy * vec2(47., 61.) + vL.x * 41.);
  if (outer) {
    // the lower hull carries old oxide-red bottom paint, worn through where the scan shows bare wood
    float worn = smoothstep(.02, .0, al.b - al.r * .8), line = y - .062 - .010 * (n2 - .5); vec3 red = vec3(.235, .070, .042) * (.45 + 2.3 * L) * (.8 + .4 * n1); al = mix(al, mix(red, al * .8, worn * .6), smoothstep(.004, -.004, line));
    // rain and salt run down from the rail
    float st = vn(vec2(vL.z * 21., vL.y * 1.3)) * .6 + vn(vec2(vL.z * 57., vL.y * 2.1)) * .4; al *= mix(vec3(1.), vec3(.60, .56, .48), smoothstep(.50, .80, st) * .55 * smoothstep(0., .12, y)); al = mix(al, vec3(.46, .44, .40), .30 * smoothstep(.55, .8, n1 * .6 + n3 * .4) * smoothstep(.20, .06, y) * smoothstep(.02, .06, y));
  }
  // nails through every plank at every rib, each with its rust
  if (dist < 11. && (K > .5 && K < 2.5)) { float a = (vS.x - RIB0) / RIBD, da = (fract(a + .5) - .5) * RIBD, dc = (vS.y - .13) * .15, r = length(vec2(da, dc)), px = dist * 1.3 / uRes.y, id = h21(vec2(floor(a + .5), floor(vL.y * 9.))); float hd = smoothstep(.0052 + px, .0042 - px * .5, r), run = smoothstep(.007 + px, .001, abs(da + .004 * (n3 - .5))) * smoothstep(.006, -.002, dc) * (.25 + .75 * id); al = mix(al, al * vec3(.58, .34, .20), run * .8); al = mix(al, vec3(.10, .050, .026) * (.6 + .8 * n3), hd * .92); ro = mix(ro, .7, hd); }
  if (endg) al *= vec3(.62, .57, .50) * (.75 + .5 * vn(vec2(length(vL.xy - floor(vL.xy * 4.) / 4.) * 150., 1.)));
  if (rope) al *= .85 + .3 * n1; if (metal) ro = clamp(ro * .8, .3, .9);
  if (!outer && !rope && !metal && !post && vK.x < 4.5) al *= mix(vec3(.56, .51, .43), vec3(1.05, 1.02, .96), smoothstep(.10, .62, vO + .25 * (n1 - .5))) * (.86 + .28 * n2);  // dirt stays in the corners
  // wet and overgrown where the sea reaches; a little water stands in the bilge
  float reach = post ? .30 : .05, damp = K > 7.5 ? 0. : smoothstep(reach + .07 + .05 * n1, reach - .02, y) * (outer || post || rope ? 1. : 0.), bil = inner || vK.x == 2. && y < -.08 ? smoothstep(.03, -.10, y + .05 * (n1 - .5)) : 0., weed = (outer || post || rope ? 1. : 0.) * smoothstep(reach - .03, reach - .13, y + .09 * (n2 - .5)) * (post ? 1. : .8);
  al = mix(al, mix(vec3(.040, .052, .020), vec3(.105, .115, .038), n3) * (.5 + 1.6 * L), weed * smoothstep(.25, .62, n1 * .5 + n2 * .5 + (post ? .25 : .05))); if (post) { float bc = smoothstep(.62, .80, vn(vec2(atan(vL.x + 1.35, vL.z + 3.55) * 7., vL.y * 34.))) * smoothstep(.16, .02, y) * smoothstep(-.7, -.1, y); al = mix(al, vec3(.42, .40, .35) * (.5 + .7 * n3), bc * .8); }
  // algae: a green belt along the waterline with threads hanging from its ragged upper edge; moss: cushions in the seams between the planks, in corners that stay damp, on the shaded side and on the post
  if (!metal && vK.x < 5.5) {
    float big = vn(vL.zy * vec2(1.7, 3.3) + vL.x * 2. + 5.), thread = vn(vec2(vL.z * 46. + vL.x * 31., vL.y * 5.)), belt = outer || post || rope ? smoothstep(.38, .62, smoothstep(reach + .09, reach - .07, y + .15 * (big - .5) + .10 * (thread - .5)) + .5 * (n3 - .5) + .35 * (n2 - .5)) : 0.;
    al = mix(al, mix(vec3(.007, .019, .007), vec3(.030, .068, .020), thread * .6 + n3 * .4) * (.6 + .9 * L), belt * .86); damp = max(damp, belt * .7);
    float seam = plank || inner ? max(smoothstep(.16, .02, vS.y), smoothstep(.90, .99, vS.y)) : 0., shd = smoothstep(.3, -.4, dot(N0, uSun)), m = big * .55 + n1 * .25 + n2 * .2 - .12;
    if (outer) m += .24 * seam + .16 * smoothstep(.34, .06, y) + .07 * shd; else if (post) m += .18 * shd + .22 * smoothstep(.80, .93, vL.y) + .05; else if (rope) m += .02; else m += .22 * smoothstep(.55, .18, vO) + .16 * seam - .03;
    if (m > .42) { vec4 q = moss(vL * 1.6 + 3., dist); float k = smoothstep(.50, .60, m + .16 * (q.w - .5)); al = mix(al, q.rgb, k * .92); ro = mix(ro, .95, k); N = normalize(mix(N, N0 + (vec3(vn(vL.zy * 90.), vn(vL.xz * 90.), vn(vL.xy * 90.)) - .5) * .9 * smoothstep(9., 1.5, dist), k * .85)); damp *= 1. - .5 * k; }
  }
  al = mix(al, al * vec3(.46, .46, .45), max(damp, bil * .8)); ro = mix(ro, .24, max(damp * .9, bil * .85));
  float nl = dot(N, uSun), sh = sunShadow(vW, N0, ign(gl_FragCoord.xy)), ao = vO; vec3 am = ambient(vW + vec3(0., .25, 0.), N), sun = uSunE * sh;
  vec3 c = al / PI * (sun * max(nl, 0.) + am * mix(ao, 1., .12) * mix(1., ao, .25) + sun.r * al * .10 * (1. - ao) * ao * 2.);
  // the low sun also comes up off the water, broken into moving bands of light
  if (outer || post) { vec3 S2 = vec3(uSun.x, -uSun.y, uSun.z); float nl2 = max(dot(N, S2), 0.); if (nl2 > 0. && y > -.05) { vec2 w = vec2(vL.z * 2.2 + vL.x * 1.6, y * 7.) + .8 * vec2(vn(vec2(vL.z * 1.5, uTime * .5)), vn(vec2(vL.z * 1.9 + 9., uTime * .43))); float a = abs(vn(w + vec2(uTime * .35, -uTime * .6)) - .5), b = abs(vn(w * 1.7 - vec2(uTime * .45, uTime * .5) + 7.) - .5); float g = pow(1. - sat(a * 3.2), 4.) + .7 * pow(1. - sat(b * 3.2), 4.); c += al / PI * uSunE * nl2 * g * .42 * sh * smoothstep(1.1, .05, y); } }
  float r2 = ro * ro; r2 *= r2; vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), nv = max(dot(N, V), .05), D = r2 / (PI * pow(nh * nh * (r2 - 1.) + 1., 2.)), f0 = metal ? .22 : .04, F = f0 + (1. - f0) * pow(1. - max(dot(H, V), 0.), 5.); c += sun * min(D * F / (4. * max(nv, .2) * max(nl, .2)), 30.) * max(nl, 0.);
  vec3 R = reflect(-V, N); c += envR(normalize(vec3(R.x, abs(R.y), R.z)), clamp(ro, .1, 1.)) * (f0 + .5 * pow(1. - nv, 5.) * (1. - ro)) * ao * (R.y > 0. ? 1. : .4);
  if (uGrey > .5) c = vec3(.4) * (.3 + .7 * ao) * (.5 + .5 * N.y); oCol = outC(haze(c, vW));
}`,f3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},p3=class{constructor(e){this.app=e,this.M=Z.uBoat.value,this.h=0,this.p=0,this.r=0,this.vh=this.vp=this.vr=0,this.sea=[0,0,0],this.load=null,this.kick=0;let{land:t}=e,n=-80;for(;t.shore(l3.x,n)<l3.s;)n+=.02;this.at=[l3.x,n],this.th=Math.PI+l3.yaw*Math.PI/180,this.yaw=0,this.e=new ft(0,0,0,`YXZ`)}async build(){let{app:e}=this,{q:t}=e,[n,r,i,a]=await Promise.all([_y(`boat.bin`),e2(`boat.json`),o2(`boat_c.gct`),o2(`boat_n.gct`)]),o=r.verts*36;this.J=r,Z.uCut.value=r.cut.flatMap(e=>[new H(...e.slice(0,4)),new H(...e.slice(4))]),Z.uBoatB.value.set(...this.at,r.cutz[0],r.cutz[1]-r.cutz[0]),this.pose(0),Z.uBoat0.value.copy(this.M);let s=([e,t,r,i])=>{let a=new nd,s=new to(new Float32Array(n,e*36,t*9),9),c=new to(new Int8Array(n,e*36,t*36),36),l=new to(new Uint8Array(n,e*36,t*36),36),u=new io(s,3,0);return a.setAttribute(`position`,u),a.setAttribute(`aT`,new io(s,2,3)),a.setAttribute(`aN`,new io(c,4,20,!0)),a.setAttribute(`aD`,new io(l,4,24,!0)),a.setAttribute(`aS`,new io(s,2,7)),a.setIndex(new ta(Uint16Array.from(new Uint32Array(n,o+r*4,i)),1)),a.setDrawRange(0,i),a.instanceCount=1,a},c={WL:r.wl.toFixed(3),RIB0:r.ribs[0].toFixed(4),RIBD:r.ribs[1].toFixed(4)},l=oy(`boat`,u3,d3,{uniforms:{uBoatC:{value:i},uBoatN:{value:a}},defines:c}),u=oy(`dBoat`,u3,`void main() { oCol = vec4(1.); }`,{uniforms:{uLightVP:e.plants.lightVP},defines:{DEPTH:``},colorWrite:!1,side:2}),d=(e,t,n,r)=>{let i=new _s(e,t);return i.frustumCulled=!1,i.userData.c=r,n.add(i),i};this.lod=r.lods.map(t=>d(s(t),l,e.scene)),this.sh=[0,1,2].map(t=>d(this.lod[1].geometry,u,e.plants.shadow,t)),this.lod.forEach(e=>{e.renderOrder=-4}),this.line=new r3(e.land,this.at[0]);let f=Math.cos(this.th),p=Math.sin(this.th);this.probe=[];for(let e=0;e<9;e++)for(let t of[-1,0,1]){let n=-2.3+e*.575,r=t*.8*this.half(n);this.probe.push([r,n,.2+Math.abs(r),this.at[1]-r*p+n*f])}return this.sum=this.probe.reduce((e,[t,n,r])=>[e[0]+r,e[1]+r*n*n,e[2]+r*t*t],[0,0,0]),e.updaters.push(e=>this.step(e)),e.pre.push(()=>this.show()),this}show(){let e=this.app.camera.position,t=Math.hypot(e.x-this.at[0],e.z-this.at[1]),n=t<13?0:1;this.lod[n].visible=!0,this.lod[1-n].visible=!1,this.sh[0].geometry=this.lod[t<9?0:1].geometry}step(e){if(e>0){this.line.to(this.app.sim.t);let e=this.probe.map(e=>this.line.at(e[3])*.88),[t,n,r]=this.sum,i=e.reduce((e,t,n)=>e+t*this.probe[n][2],0)/t,a=0,o=0;e.forEach((e,t)=>{let[s,c,l]=this.probe[t];a+=(e-i)*c*l/n,o+=(e-i)*s*l/r}),this.sea=[i,a,o]}let[t,n,r]=this.sea,i=this.load,a=this.app.time,o=t-.045-(i?.02:0),s=-n*.8+(i?i.z*.011:0)+.004*Math.sin(a*1.7),c=r*.7-(i?i.x*.085:0)+.01*Math.sin(a*2.45)+.006*Math.sin(a*1.53+1)+this.kick;this.kick*=Math.exp(-e*3);for(let t=Math.max(1,Math.ceil(e/.01)),n=Math.min(e,.25)/t;t-->0;)this.vh+=((o-this.h)*14-this.vh*7)*n,this.h+=this.vh*n,this.vp+=((s-this.p)*9-this.vp*5.5)*n,this.p+=this.vp*n,this.vr+=((c-this.r)*12-this.vr*5)*n,this.r+=this.vr*n;this.pose(a)}pose(e){let t=e?.03*Math.sin(e*.31)+.018*Math.sin(e*.17+2):0,n=t-this.yaw;this.yaw=t,this.turn=n,this.e.set(this.p,this.th+t,this.r),this.M.makeRotationFromEuler(this.e);let r=this.J.wl,i=this.M.elements;i[12]=this.at[0]-i[4]*r+(e?.05*Math.sin(e*.23):0),i[13]=this.h-i[5]*r,i[14]=this.at[1]-i[6]*r+(e?.06*Math.sin(e*.19+1):0),Z.uBoatI.value.copy(this.M).invert(),Z.uBoatB.value.x=i[12],Z.uBoatB.value.y=i[14]}toWorld(e,t,n,r){return r.set(e,t,n).applyMatrix4(this.M)}toLocal(e,t,n){return n.set(e,this.h,t).applyMatrix4(Z.uBoatI.value)}half(e){let{cut:t,cutz:n}=this.J,r=(e-n[0])/(n[1]-n[0])*(t.length-1),i=Math.floor(r);return i<0||i>=t.length-1?0:t[i][4]+(t[i+1][4]-t[i][4])*(r-i)+.06}room(e){let t=this.J.walk,n=0;for(;n<t.length-2&&t[n+1][0]<e;)n++;let r=Math.min(1,Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0])));return Math.max(.05,t[n][1]+(t[n+1][1]-t[n][1])*r)}floor(e){let t=this.J.floor;for(let[n,r,i]of this.J.seats)t=Math.max(t,this.J.floor+(i-this.J.floor)*f3(r/2+.2,r/2+.02,Math.abs(e-n)));return t}},m3=`
uniform sampler2D uSimD, uSimF, uSimP; uniform vec4 uSimRect;
vec4 simD(vec2 u) { // B-spline filtering hides the simulation grid
  vec2 n = vec2(textureSize(uSimD, 0)), t = u * n - .5, i = floor(t), f = t - i, f2 = f * f, f3 = f2 * f, w0 = (1. - 3. * f + 3. * f2 - f3) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, p = (i - .5 + w1 / a) / n, q = (i + 1.5 + w3 / b) / n;
  return (textureLod(uSimD, p, 0.) * a.x + textureLod(uSimD, vec2(q.x, p.y), 0.) * b.x) * a.y + (textureLod(uSimD, vec2(p.x, q.y), 0.) * a.x + textureLod(uSimD, q, 0.) * b.x) * b.y;
}
float churn(vec2 p) { float a = vn(p * 2.6 + vec2(uTime * .9, -uTime * .7)), b = vn(p * 6.3 - vec2(uTime * 1.3, uTime)), c = vn(p * 15. + uTime * 1.9); return (1. - abs(2. * a - 1.)) * .5 + (1. - abs(2. * b - 1.)) * .33 + c * .17; }
float simIn(vec2 u) { vec2 e = min(u, 1. - u) / uSimRect.zw; return smoothstep(.5, 6., min(min(e.x, u.y / uSimRect.w), (1. - u.y) / uSimRect.w + 5.)); }
`,h3=class{constructor(e,t,n=14){let r=new Map,i=[];this.of=new Uint16Array(e.length/9);for(let a of t)for(let t=0,o=a.off*9;t<a.cnt;t++,o+=9){let s=e[o],c=e[o+1],l=e[o+2],u=a.R*e[o+3]+.3,d=Math.floor(s/n)+`,`+Math.floor(l/n),f=r.get(d);f===void 0&&(r.set(d,f=i.length),i.push([1e9,1e9,1e9,-1e9,-1e9,-1e9])),this.of[a.off+t]=f;let p=i[f];p[0]=Math.min(p[0],s-u),p[1]=Math.min(p[1],c-u),p[2]=Math.min(p[2],l-u),p[3]=Math.max(p[3],s+u),p[4]=Math.max(p[4],c+u),p[5]=Math.max(p[5],l+u)}this.n=i.length,this.B=new Float64Array(i.length*6),i.forEach((e,t)=>{for(let n=0;n<3;n++)this.B[t*6+n]=(e[n]+e[n+3])/2,this.B[t*6+3+n]=(e[n+3]-e[n])/2}),this.see=new Uint8Array(i.length)}look(e){let{B:t,see:n,n:r}=this;for(let i=0,a=0;i<r;i++,a+=6){let r=t[a],o=t[a+1],s=t[a+2],c=t[a+3],l=t[a+4],u=t[a+5],d=2;for(let t=0;t<20;t+=4){let n=e[t]*r+e[t+1]*o+e[t+2]*s+e[t+3],i=Math.abs(e[t])*c+Math.abs(e[t+1])*l+Math.abs(e[t+2])*u;if(n<-i){d=0;break}n<i&&(d=1)}n[i]=d}return n}},g3=new R,_3=new R,e6=new R;function t6(e,t,n=new Float64Array(20)){e.matrixWorld.extractBasis(g3,_3,e6),e6.negate();let r=e.fov*Math.PI/360,i=Math.atan(Math.tan(r)*e.aspect),a=e.position,o=(e,t,r,i)=>{let o=Math.cos(t),s=Math.sin(t),c=e6.x*s-i*r.x*o,l=e6.y*s-i*r.y*o,u=e6.z*s-i*r.z*o;n[e]=c,n[e+1]=l,n[e+2]=u,n[e+3]=-(c*a.x+l*a.y+u*a.z)},s=Math.min(1.54,i+t),c=Math.min(1.54,r+t);return o(0,s,g3,1),o(4,s,g3,-1),o(8,c,_3,1),o(12,c,_3,-1),n[16]=e6.x,n[17]=e6.y,n[18]=e6.z,n[19]=-(e6.x*a.x+e6.y*a.y+e6.z*a.z)+.5,n}var n6=2*Math.PI,r6=`float fadeOf(float a) { float k = floor(a / 6.28318531); return k < .5 ? 0. : k < 16.5 ? k / 16. : (16. - k) / 16.; }`,i6=`#define DISSOLVE(f) if (f != 0.) { float n_ = ign(gl_FragCoord.xy + 23.); if (f > 0. ? n_ >= f : n_ < -f) discard; }`,a6=class{constructor(e,t=.5){let n=e.length/9;this.time=t,this.cur=new Uint8Array(n),this.old=new Uint8Array(n),this.at=new Float32Array(n).fill(-99),this.seen=new Uint32Array(n),this.frame=1,this.x=this.z=1e9,this.now=0,this.in=this.out=0;for(let t=4;t<e.length;t+=9)e[t]=Math.min(n6-.001,Math.max(.001,(e[t]%n6+n6)%n6))}begin(e,t,n){(n||Math.hypot(e.x-this.x,e.z-this.z)>3||t<this.now)&&this.frame++,this.frame++,this.x=e.x,this.z=e.z,this.now=t}pick(e,t,n,r){let i=this.seen[e]===this.frame-1;if(this.seen[e]=this.frame,this.in=this.out=0,!i)return this.cur[e]=t,this.at[e]=-99,t;let a=(this.now-this.at[e])/this.time;return a>=1&&t!==this.cur[e]&&r(t>this.cur[e]?n/1.03:n*1.03)!==this.cur[e]&&(this.old[e]=this.cur[e],this.cur[e]=t,this.at[e]=this.now,a=0),a<1&&(this.in=1+Math.min(14,Math.floor(a*15)),this.out=this.in+16),this.cur[e]}},o6=/^(shell|coral|pebble|nut|twig|dead|log|vine|grass|husk|sprout|fallen|seedling|reed|lily|x_(grass|weed|shrub|bark_deb|dry|lambis|namaqualand_stones|stone|periwinkle|pine|single|fern|calathea|anthurium))/,s6=/^(shell|coral|pebble|twig|dead|seedling|x_(shrub|bark_deb|lambis|namaqualand_stones|stone|weed))/,c6=`
#ifdef BILL
#define aB aA
#else
#define aB (aA * 255.)
#endif
in vec4 aN; in vec2 aT; in vec4 aA; in vec4 iA; in vec4 iB; uniform mat4 uLightVP;
vec3 rotI(vec3 p) { float c = cos(iB.x), s = sin(iB.x); p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); c = cos(iB.y); s = sin(iB.y); p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); c = cos(iB.z); s = sin(iB.z); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
// Wind works in three steps, each riding on the one before: gusts cross the beach as a moving field and lean the trunks, branches and fronds swing from them, leaves flutter at the ends.
const vec2 WD = vec2(.42, .907);
float gust(vec2 p) { vec2 q = p - WD * uTime * 5.5; return uGust * (.28 + .95 * smoothstep(.25, .85, vn(q / 31.) * .7 + vn(q / 11. + 9.) * .3)); }
vec2 trunkSway(vec2 p, float k) { float g = gust(p), a = uTime * .95 + p.x * .21 + p.y * .17; return (WD * (.16 * g * g + .055 * g * sin(a)) + vec2(-WD.y, WD.x) * .035 * g * sin(a * .71 + 1.3)) * k; }
vec3 wind(vec3 w, vec3 o, float sway, float flut, float size, vec3 n) {
  #ifdef TRUNK
  w.xz += trunkSway(w.xz, sway); return w;
  #endif
  float g = gust(o.xz), ph = iB.w * 40. + o.x * 1.7 + o.z * 2.1, up = smoothstep(2., 6.5, o.y - ter(o.xz).r); if (up > 0.) w.xz += trunkSway(o.xz, up);
  float a = (.060 * g * g + .045 * sin(uTime * (1.15 + .3 * fract(ph)) + ph) * g + .016 * sin(uTime * 2.7 + ph * 1.7)) * sway * size, b = .030 * g * sin(uTime * 1.63 + ph * 2.3) * sway * size; w.xz += WD * a + vec2(-WD.y, WD.x) * b; w.y -= abs(a) * .35 - .35 * b;
  float fp = dot(w, vec3(4.1, 3.3, 5.2)) + ph; w += n * (sin(uTime * (5. + fract(ph) * 3.) + fp) + .5 * sin(uTime * 11.3 + fp * 2.1)) * flut * .0125 * g * g * min(size, 1.6); return w;
}
`,l6=ey+f2+c6+`
#ifdef SCAN
#define UVS 4.
#else
#define UVS 32.
#endif
out vec3 vW, vN; out vec2 vT; flat out float vLay; out vec4 vX; flat out float vFd; ${r6}
void main() {
  vFd = fadeOf(iB.x); vec3 o = iA.xyz; vN = rotI(aN.xyz); vec3 p = rotI(position * iA.w);
  #ifdef GROUND
    float e = max(iA.w * .4, .05); float l = log2(.03 / .004); vec2 g = vec2(sandY(o.xz + vec2(e, 0), .03) - sandY(o.xz - vec2(e, 0), .03), sandY(o.xz + vec2(0, e), .03) - sandY(o.xz - vec2(0, e), .03)) / (2. * e); o.y += sandY(o.xz, .03) - terH(o.xz); p.y += dot(p.xz, clamp(g, -.6, .6));
  #endif
  vW = o + p;
  #ifdef DRAPE
    vW.y = p.y + o.y - sandY(o.xz, .03) + sandY(vW.xz, .03) - dot(p.xz, clamp(g, -.6, .6));
  #endif
  float fl = aB.z / 255.; vW = wind(vW, o, aB.y / 255., fl, iA.w, vN); vT = aT * UVS; vLay = floor(aB.x + .5); vX = vec4(iB.w, aB.w / 255., aN.w * .5 + .5, fl);
  #ifdef DEPTH
    gl_Position = uLightVP * vec4(vW, 1.);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  #endif
}`,u6=`
#ifdef SCAN
#define CUT(l) (l < 7.5)
#else
#define CUT(l) ((l > 3.5 && l < 27.5) || l > 31.5)
#endif
`,d6=u6+`precision highp float; precision highp sampler2DArray; in vec2 vT; flat in float vLay; uniform sampler2DArray uLeafC; void main() { if (CUT(vLay) && texture(uLeafC, vec3(vT, vLay)).a < .45) discard; oCol = vec4(1.); }`,f6=u6+ey+ty+ny+ry+`
in vec3 vW, vN; in vec2 vT; flat in float vLay; in vec4 vX; flat in float vFd; uniform sampler2DArray uLeafC, uLeafN;
${i6}
void main() {
  vec4 t = texture(uLeafC, vec3(vT, vLay)); DISSOLVE(vFd) float a = t.a; if (CUT(vLay)) { a = (a - .5) / max(fwidth(a), 1e-3) + .5; if (a < .02) discard; } else a = 1.;
  vec3 V = uCam - vW; float dist = length(V); V /= dist; vec3 N = normalize(vN); 
  #ifdef SCAN
  const bool card = false; bool leaf = vLay < 7.5;
  #else
  bool card = vLay > 23.5 && vLay < 27.5; bool leaf = vLay < 17.5 || card || vLay > 31.5;
  #endif
 
  vec3 q1 = dFdx(vW), q2 = dFdy(vW); vec2 s1 = dFdx(vT), s2 = dFdy(vT); vec3 Ng = normalize(cross(q1, q2)); if (dot(Ng, V) < 0.) Ng = -Ng;
  if (!card && dot(N, Ng) < 0.) N = -N;
  vec3 T = q1 * s2.y - q2 * s1.y, B = q2 * s1.x - q1 * s2.x; float il = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec2 nm = texture(uLeafN, vec3(vT, vLay)).xy * 2. - 1.; N = normalize(N + (T * nm.x - B * nm.y) * il * (card ? .8 : .55));
  vec3 al = t.rgb; float tint = vX.x + (vX.y - .5) * .9;
  float rs = .7;
  #ifdef SCAN
  if (leaf) al *= mix(vec3(.62, .68, .58), vec3(1., .92, .66), sat(tint));
  else {
    float L = lum(al), rocky = step(16.5, vLay) * step(vLay, 24.5); vec4 G = ter(vW.xz); float up = vW.y - G.r;
    al = mix(al, L * vec3(1.13, .985, .84), vLay < 8.5 ? 0. : vLay > 16.5 && vLay < 20.5 ? .82 : vLay < 12.5 ? .78 : vLay > 24.5 && vLay < 25.5 ? .1 : .5); if (vLay > 16.5 && vLay < 22.5) al *= 1.25;
    al *= .82 + .36 * vn(vW.xz * 1.7 + vW.y * 1.3);
    float damp = smoothstep(6.5, 2.5, G.g) * smoothstep(.75, .1, vW.y + .3 * vn(vW.xz * 2.) - .2), shade = smoothstep(21., 30., G.g), n = vn(vW.xz * 2.3 + vW.y * 1.7) * .6 + vn(vW.xz * 9. + vW.y * 7.) * .4;
    al = mix(al, mix(vec3(.060, .082, .022), vec3(.120, .135, .035), n) * (.4 + 3. * L), rocky * smoothstep(.42, .66, n + .18 * N.y) * max(shade * smoothstep(-.1, .5, N.y), .75 * smoothstep(.5, .1, vW.y) * smoothstep(6., 2., G.g))); { float some = rocky * smoothstep(.45, .55, h21(vec2(floor(vX.x * 509.), 3.))), m = some * smoothstep(.40, .58, n + .22 * N.y + .2 * smoothstep(.25, .0, up) - .04); if (m > .01) { vec4 q = moss(vW, dist); al = mix(al, q.rgb, smoothstep(.2, .6, m + .3 * (q.w - .5)) * .9); } }
    al = mix(al, al * vec3(.38, .39, .37), damp * .9); al = mix(al, vec3(.50, .42, .33) * .9, smoothstep(.045, .0, up - .05 * vn(vW.xz * 13.)) * smoothstep(4., 7., G.g) * (1. - shade) * .6); rs = mix(.68 - .25 * vn(vW.xz * 31. + vW.y * 27.) * rocky, .22, damp);
  }
  #else
  if (vLay < 3.5) { al = pow(al, vec3(.9)) * vec3(.82, .78, .62); al = mix(al, al * vec3(1.9, 1.45, .75) + vec3(.02, .014, 0.), sat(tint * .9 - .1)); al = mix(al, vec3(.20, .125, .055) * (.5 + lum(t.rgb) * 4.), smoothstep(.86, 1., 1. - vT.y + tint * .25) * .75); if (vX.x < .16) al = vec3(.25, .17, .09) * (.5 + lum(t.rgb) * 4.); }
  else if (vLay < 13.5 || card) al *= mix(vec3(.30, .34, .32), vec3(.56, .50, .36), sat(tint));
  else if (vLay > 32.5 && vLay < 34.5) al *= mix(vec3(.34, .38, .34), vec3(.62, .56, .40), sat(tint)); else if (vLay > 31.5) al *= mix(vec3(.72, .76, .70), vec3(1.25, 1.12, .80), sat(tint)); else if (vLay < 17.5) al *= .9; else if (vLay < 23.5) al *= .86; else if (vLay < 29.5 || vLay > 30.5) al *= .55 + .9 * vX.x; else if (vX.y < .33) { float g = lum(texture(uLeafC, vec3(vT * vec2(1.5, .42), 30.)).rgb), m = smoothstep(.45, .75, vn(vec2(vT.x * 4., vW.y * .7) + vW.xz * .6) + .3 * smoothstep(3., 0., vW.y - ter(vW.xz).r) - .05); al = mix(vec3(.19, .155, .118), vec3(.27, .245, .20), vn(vec2(vT.x * 6., vW.y * .5) + vX.x * 9.)) * (.35 + 2.4 * g); al = mix(al, vec3(.070, .092, .028) * (.5 + 2. * g), m * .8); } else { float g = lum(texture(uLeafC, vec3(vT * vec2(1.7, .09), 30.)).rgb), g2 = lum(texture(uLeafC, vec3(vT * vec2(4.3, .21) + .3, 30.)).rgb), ck = smoothstep(.10, .03, abs(fract(vT.x * 9. + .35 * vn(vT * vec2(9., 2.))) - .5) * vn(vT * vec2(11., 1.3)) * 2.); al = mix(vec3(.34, .30, .255), vec3(.20, .165, .13), vX.x * .6) * (.35 + 1.3 * g + .9 * g2) * mix(1., .42, ck); }
  #endif
  float ao = vX.z, rnd = ign(gl_FragCoord.xy); float nl = dot(N, uSun), sh = sunShadow(vW, Ng * (leaf ? sign(dot(Ng, uSun)) : 1.), rnd); 
  float self = card ? smoothstep(.15, .75, ao) : 1.;
  #ifndef SCAN
  bool nutL = vLay > 30.5 && vLay < 31.5; if (nutL) { self = smoothstep(.06, .5, ao); if (ao < .1) { al = vec3(.050, .068, .020); ao = .34; self = 0.; } }
  #endif
  vec3 Nb = card ? normalize(N + V * .2) : N;
  vec3 am = ambient(vW, Nb), c = al / PI * (uSunE * max(nl, 0.) * sh * self + am * ao * (card ? 1. : mix(ao, 1., .5)));
  if (leaf) { vec3 tr = pow(max(al, vec3(.002)), vec3(.82)) * vec3(1.05, .95, .34); if (vLay > 13.5 && vLay < 17.5) tr *= .5; float bl = card ? sat(.25 - nl * .9) : max(-nl, 0.) * .85 + .15 * sat(.4 - nl), fw = sat(dot(-V, uSun)); bl *= 1. + 1.5 * pow(fw, 5.); tr *= mix(1.22, .72, smoothstep(.9, 1.5, lum(t.rgb) / max(lum(textureLod(uLeafC, vec3(vT, vLay), 5.).rgb), .01))); c += tr / PI * (uSunE * bl * sh * self + ambient(vW, -Nb) * .6 * ao * ao); }
  // waxy shine
  vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), nv = max(dot(N, V), .05), r = leaf ? (card ? .55 : .36 + .14 * vX.x) : rs, r2 = r * r * r * r, D = r2 / (PI * pow(nh * nh * (r2 - 1.) + 1., 2.)), F = .04 + .96 * pow(1. - max(dot(H, V), 0.), 5.); c += uSunE * sh * self * D * F * max(nl, 0.) / (4. * max(nv, .25) * max(nl, .25));
  if (leaf) { vec3 R = reflect(-V, N); c += am / PI * .9 * (.035 + .5 * pow(1. - nv, 5.)) * ao * ao * (R.y > 0. ? 1. : .35); }
  if (uGrey > .5) c = vec3(.4) * (.3 + .7 * ao) * (.5 + .5 * N.y); oCol = outC(haze(c, vW)); oCol.a = a;
}`,p6=ey+ty+ny+ry+`
in vec3 vW, vN; in vec2 vT; flat in float vLay; in vec4 vX; uniform sampler2D uBarkC, uBarkN;
void main() {
  vec3 V = uCam - vW; float dist = length(V); V /= dist; vec2 uv = vec2(vT.x + .13 * vn(vec2(vT.y * .9, vW.x * .1)), vT.y * .5 * 2.); vec4 t = texture(uBarkC, uv); vec2 nm = texture(uBarkN, uv).xy * 2. - 1.; vec3 N = normalize(vN), T = normalize(cross(vec3(0, 1, 0), N)), B = cross(N, T); N = normalize(N + T * nm.x * 1.2 + B * nm.y * 1.5);
  vec3 al = t.rgb * vec3(.80, .74, .66); al *= mix(.62, 1.15, vn(vec2(vT.x * 5., vW.y * 1.1) + vW.xz)); al = mix(al, vec3(.13, .15, .07), .45 * smoothstep(.55, .85, vn(vW.xz * 3. + vW.y * .8))); al *= mix(.45, 1., smoothstep(0., .9, vX.z * 2. - .9 + t.a * .6));
  float nl = dot(N, uSun), sh = sunShadow(vW, normalize(vN), ign(gl_FragCoord.xy)); vec3 c = al / PI * (uSunE * max(nl, 0.) * sh + ambient(vW, N) * vX.z * mix(.6, 1., t.a)); vec3 H = normalize(V + uSun); c += uSunE * sh * .02 * pow(max(dot(N, H), 0.), 18.) * max(nl, 0.);
  if (uGrey > .5) c = vec3(.4) * (.6 + .4 * N.y); oCol = outC(haze(c, vW));
}`,m6=`float crack(vec3 p) { vec2 q = vec2(dot(p.xz, vec2(.83, .55)) + p.y * .22, p.y - dot(p.xz, vec2(-.55, .83)) * .35); float a = abs(vn(q * vec2(.55, .23) + 7.) - .5) + .012 * vn(p.xz * 6. + p.y * 5.), b = abs(vn(q * vec2(.21, .75) + 31.) - .5) + .014 * vn(p.zx * 7. + p.y * 4.); return -.045 * smoothstep(.030, .004, a) - .030 * smoothstep(.022, .003, b); }`,h6=ey+`in vec4 aN; in vec4 iA; in vec4 iC; uniform mat4 uLightVP; in vec2 aT; out vec3 vW, vN; out float vO; out vec2 vL; uniform sampler2D uRockA, uRockB;
${m6}
void main() { vL = vec2(aT.x * 32. / 6., (iA.w + aT.y * 32.) / ROCKS); float c = cos(iC.w), s = sin(iC.w); vec3 p = position * iC.xyz, n = normalize(aN.xyz / iC.xyz); p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); vN = vec3(c * n.x + s * n.z, n.y, c * n.z - s * n.x); vW = iA.xyz + p; vO = aN.w * .5 + .5;
  #if !defined(LITE) || !defined(DEPTH)
  { vec3 w = pow(abs(vN), vec3(5.)); w /= w.x + w.y + w.z; vec3 q = vW / 2.3 + .2, r = vW / 1.25; float h = textureLod(uRockA, q.zy, 4.).a * w.x + textureLod(uRockA, q.xz, 4.).a * w.y + textureLod(uRockA, q.xy, 4.).a * w.z, h2 = lum(textureLod(uRockB, r.zy, 4.).rgb) * w.x + lum(textureLod(uRockB, r.xz, 4.).rgb) * w.y + lum(textureLod(uRockB, r.xy, 4.).rgb) * w.z; vW += vN * ((h - .6) * .09 + (h2 - .125) * .35 + .05 * (vn(vW.xz * 1.9 + vW.y * 1.3) - .5) + crack(vW) * .9); }
  #endif
  #ifdef DEPTH
  gl_Position = uLightVP * vec4(vW, 1.);
  #else
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  #endif
}`,g6=ey+ty+ny+ry+`
in vec3 vW, vN; in float vO; in vec2 vL; uniform highp sampler2DArray uLmR; uniform sampler2D uRockA, uRockAN, uRockB, uRockBN;
#ifdef LITE
vec3 gX, gY; float pk, gK;
vec4 tri(sampler2D t, vec3 p, vec3 w) { float k = gK; return pk < w.x ? textureGrad(t, p.zy, gX.zy * k, gY.zy * k) : pk < w.x + w.y ? textureGrad(t, p.xz, gX.xz * k, gY.xz * k) : textureGrad(t, p.xy, gX.xy * k, gY.xy * k); }
vec3 triN(sampler2D t, vec3 p, vec3 w) { vec2 a = tri(t, p, w).xy * 2. - 1.; return pk < w.x ? vec3(0., a.yx) : pk < w.x + w.y ? vec3(a.x, 0., a.y) : vec3(a, 0.); }
#else
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z; }
vec3 triN(sampler2D t, vec3 p, vec3 w) { vec2 a = texture(t, p.zy).xy * 2. - 1., b = texture(t, p.xz).xy * 2. - 1., c = texture(t, p.xy).xy * 2. - 1.; return vec3(0., a.yx) * w.x + vec3(b.x, 0., b.y) * w.y + vec3(c.xy, 0.) * w.z; }
#endif
${m6}
void main() {
  vec3 V = uCam - vW; float dist = length(V); V /= dist; vec3 N0 = normalize(vN), w = pow(abs(N0), vec3(5.)); w /= w.x + w.y + w.z;
  #ifdef LITE
  gX = dFdx(vW); gY = dFdy(vW); pk = ign(gl_FragCoord.xy + 31.); gK = 1. / 2.3; vec4 a = tri(uRockA, vW / 2.3 + .2, w); vec3 na = triN(uRockAN, vW / 2.3 + .2, w); gK = 1. / 1.25; vec4 b = tri(uRockB, vW / 1.25, w), f = vec4(.125); vec3 nb = triN(uRockBN, vW / 1.25, w), nf = vec3(0.); if (dist < 12.) { gK = 1. / .37; f = tri(uRockB, vW / .37 + .4, w); nf = triN(uRockBN, vW / .37 + .4, w); }
  #else
  vec4 a = tri(uRockA, vW / 2.3 + .2, w), b = tri(uRockB, vW / 1.25, w), f = tri(uRockB, vW / .37 + .4, w); vec3 na = triN(uRockAN, vW / 2.3 + .2, w), nb = triN(uRockBN, vW / 1.25, w), nf = triN(uRockBN, vW / .37 + .4, w);
  #endif
  float ck = crack(vW); vec3 dpx = dFdx(vW), dpy = dFdy(vW), r1 = cross(dpy, N0), r2_ = cross(N0, dpx); float dt_ = dot(dpx, r1), mh = ck + .012 * vn(vW.xz * 7. + vW.y * 5.5) + .005 * vn(vW.xz * 23. + vW.y * 19.); vec3 gb = (dFdx(mh) * r1 + dFdy(mh) * r2_) * sign(dt_) / max(abs(dt_), 1e-7); N0 = normalize(N0 - clamp(gb, -2., 2.) * smoothstep(40., 8., dist)); vec3 N = normalize(N0 + na * .9 + nb * 1.25 + nf * .9 * smoothstep(14., 2., dist));
  // pinkish granite, dark rain streaks running down, pale lichen on top, wet dark foot
  float la = lum(a.rgb) / .33, lb = lum(b.rgb) / .125; vec3 al = vec3(.330, .288, .258) * (.25 + .75 * la) * mix(1., lb, .95) * mix(1., lum(f.rgb) / .125, .7 * smoothstep(16., 3., dist)) * (1. + .5 * smoothstep(5., 1., dist) * (vn(vW.xz * 190. + vW.y * 130.) - .5));
  // crystals, weathered pits and a few long joints
  float near_ = smoothstep(7., 1.5, dist), cr = h21(floor(vW.xz * 260.) + floor(vW.y * 260.) * 17.); al *= 1. + near_ * (cr > .93 ? .55 : cr < .10 ? -.45 : 0.); al *= mix(1., .55, smoothstep(.62, .30, lum(f.rgb) / .125) * smoothstep(20., 4., dist));
  al *= mix(1., .32, smoothstep(.006, .034, -ck)); al *= mix(vec3(1.), mix(vec3(1.16, .96, .82), vec3(.86, .97, 1.06), vn(vW.xz * .8 + vW.y * .5)), .6); // mineral patches: iron-stained and grey
  float mo = 0., some = 0.; { float n = vn(vW.xz * 2.1 + vW.y * 1.9) * .55 + vn(vW.xz * 8. + vW.y * 6.) * .3 + b.a * .2, G = ter(vW.xz).r, shd = smoothstep(.2, -.5, dot(N0, uSun)), low = smoothstep(2.4, .2, vW.y - G), m = smoothstep(.50, .70, n + .22 * low - .1) * (shd * (.35 + .65 * low) + smoothstep(.01, .04, -ck) * .5); al = mix(al, mix(vec3(.062, .080, .024), vec3(.135, .140, .045), vn(vW.xz * 31. + vW.y * 23.)) * (.5 + .6 * la), sat(m) * .85);
    // about half of the boulders carry thick moss: cushions on their shoulders, in cracks and round the foot
    some = smoothstep(.40, .55, h21(vec2(floor(vL.y * ROCKS), 7.3))); mo = some * smoothstep(.50, .62, n + .16 * low + .10 * b.a + .6 * smoothstep(.01, .04, -ck) - .06) * sat(.55 * shd + .95 * smoothstep(.10, .70, N0.y) + .55 * low); }
  if (mo > .01) { vec4 q = moss(vW, dist); mo = smoothstep(.25, .6, mo + .35 * (q.w - .5)); }
  float th = dot(vW.xz, vec2(.83, .55)), st = vn(vec2(th * 3.1, vW.y * .22)) * .6 + vn(vec2(th * 9.3 + 4., vW.y * .35)) * .4; al *= mix(1., .30, smoothstep(.48, .74, st) * smoothstep(-.3, .5, N0.y + .5) * .9); al = mix(al, vec3(.40, .38, .31), .5 * smoothstep(.62, .85, vn(vW.xz * 2.6 + vW.y) * .7 + a.a * .3) * smoothstep(.1, .8, N0.y));
  vec4 T = ter(vW.xz); float line = .46 + .30 * vn(vW.xz * 1.9) + .12 * vn(vW.xz * 7.), sea = smoothstep(7., 3., T.g), wet = smoothstep(line + .22, line - .05, vW.y) * sea; al = mix(al, al * vec3(.34, .36, .33), wet * .92); al = mix(al, vec3(.045, .058, .026), .55 * smoothstep(.15, -.2, vW.y) * sea); float sandy = smoothstep(.05 + .3 * vn(vW.xz * 4.), .0, vW.y - T.r) * smoothstep(3., 6., T.g); al = mix(al, vec3(.50, .42, .33), sandy * .55);
  if (mo > .01) { vec4 q = moss(vW, dist); al = mix(al, q.rgb * mix(1., .55, wet), mo * (1. - .7 * sandy)); N = normalize(mix(N, N0 + (vec3(vn(vW.zy * 52.), vn(vW.xz * 52.), vn(vW.xy * 52.)) - .5) * .9 * smoothstep(12., 2., dist), mo * .85)); }
  // algae where the sea keeps the stone wet: a ragged green belt with threads hanging down from it
  float alg = sea * smoothstep(line + .40, line - .05, vW.y + .5 * (vn(vW.xz * 2.7 + 3.) - .5) + .22 * (vn(vec2(dot(vW.xz, vec2(9., 7.)), vW.y * 1.5)) - .5)) * (.45 + .55 * some); if (alg > .01) { float g = vn(vec2(dot(vW.xz, vec2(41., 33.)), vW.y * 6.)); al = mix(al, mix(vec3(.016, .034, .008), vec3(.070, .118, .024), g) * (.55 + .5 * la), alg * .88); }
  // the coarser shadow map of Performance mode draws stripes on rock that the sun grazes: look the shadow up a little above the surface there
  #ifdef LITE
  float c0 = dot(N0, uSun); vec3 sp = vW + N0 * .09 * sqrt(max(1. - c0 * c0, 0.));
  #else
  vec3 sp = vW;
  #endif
  float nl = dot(N, uSun), sh = sunShadow(sp, N0, ign(gl_FragCoord.xy)), ao = mix(.7, 1., a.a) * mix(.6, 1., b.a); float dn = N.y - N0.y; vec3 am = texture(uLmR, vec3(vL, 0.)).rgb * (1. + .6 * dn) + texture(uLmR, vec3(vL, 1.)).rgb * (1. - .5 * dn) * uBounce; vec3 c = al / PI * (uSunE * max(nl, 0.) * sh + am * ao);
  float r = mix(.50 + .34 * lb * .8 * b.a - .12 * step(.93, cr) * near_, .16, wet), r2 = r * r * r * r; vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), nv = max(dot(N, V), .05), D = r2 / (PI * pow(nh * nh * (r2 - 1.) + 1., 2.)), F = .04 + .96 * pow(1. - max(dot(H, V), 0.), 5.); c += uSunE * sh * min(D * F / (4. * max(nv, .2) * max(nl, .2)), 30.) * max(nl, 0.); vec3 R = reflect(-V, N); c += envR(normalize(vec3(R.x, abs(R.y), R.z)), .25) * (.03 + .6 * pow(1. - nv, 5.)) * wet * ao * sat(am.b * .45 - .15);
  if (uGrey > .5) c = vec3(.45) * (.4 + .6 * max(dot(N, normalize(vec3(-.6, .6, -.4))), 0.)); oCol = outC(haze(c, vW));
}`,_6=ey+ty+ny+`in vec3 vW, vN; in float vO; void main() { vec3 N = normalize(vN); float n = vn(vW.xz * .09) , m = vn(vW.xz * .33 + vW.y * .2); vec3 al = mix(vec3(.030, .046, .016), vec3(.075, .085, .028), n * .6 + m * .5); float rock = smoothstep(7., 2.5, vW.y + 4. * m); al = mix(al, vec3(.20, .165, .13), rock); N = normalize(N + .5 * (vec3(m, vn(vW.zx * .4), vn(vW.xz * .5 + 9.)) - .5)); vec3 c = al / PI * (uSunE * max(dot(N, uSun) * .9 + .08, 0.) * vO + envR(N, 1.) * PI * .9 * vO); oCol = outC(haze(c, vW)); }`;function eb(e,t,n,r=1,i=1){let[a,o]=n,s=new Float32Array(t),c=new to(s,7),l={position:new io(c,3,0),hN:new io(c,3,3),hO:new io(c,1,6)},u=oy(`hill`,ey+`in vec3 hN; in float hO; out vec3 vW, vN; out float vO; void main() { vW = position; vN = hN; vO = hO; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,_6,{side:2}),d=[],f=[];for(let e=0;e<a-1;e+=r)d.push(e);d.push(a-1);for(let e=0;e<o-1;e+=r)f.push(e);f.push(o-1);let p=Math.ceil((d.length-1)/i);for(let t=0;t<d.length-1;t+=p){let n=Math.min(t+p,d.length-1),r=new Uint32Array((n-t)*(f.length-1)*6),o=new ei,c=new R,m=0;for(let e=0;e<f.length-1;e++)for(let i=t;i<n;i++){let t=f[e]*a,n=f[e+1]*a;r.set([t+d[i],t+d[i+1],n+d[i],t+d[i+1],n+d[i+1],n+d[i]],m),m+=6}for(let e of r)o.expandByPoint(c.fromArray(s,e*7));let h=new eo;for(let e in l)h.setAttribute(e,l[e]);h.setIndex(new ta(r,1)),h.boundingSphere=o.getBoundingSphere(new ca);let g=new _s(h,u);g.frustumCulled=i>1,e.add(g)}}function tb(e,t){let n=new Float32Array(e),r=new Uint16Array(e),i=new Uint8Array(e),a=new Map;return e=>{let o=a.get(e);if(o)return o;let[s,c,l,u]=e,d=new Float32Array(c*3),f=new Int8Array(c*4),p=new Uint16Array(c*2),m=new Uint8Array(c*4);for(let e=0;e<c;e++){let t=s+e;d.set(n.subarray(t*6,t*6+3),e*3);for(let n=0;n<4;n++)f[e*4+n]=i[t*24+12+n],m[e*4+n]=i[t*24+20+n];p[e*2]=r[t*12+8],p[e*2+1]=r[t*12+9]}return a.set(e,o={position:new ta(d,3),aN:new ta(f,4,!0),aT:new ta(p,2,!0),aA:new ta(m,4,!0),index:new ta(c<65536?Uint16Array.from(t.subarray(l,l+u)):t.slice(l,l+u),1)}),o}}function nb(e,t,n){let r=[],i=new Float32Array(n);for(let n of e){let e=/^canopy/.test(n.n)?.55:/^x_(tree_stump|dead_tree|dead_quiver|boulder|namaqualand_boulder|rock_moss|root_cluster)/.test(n.n)?0:-1;if(e<0)continue;let a=e,o=e;if(!e){let[e,t]=n.lods[n.lods.length-1];for(let n=e;n<e+t;n++)a=Math.max(a,Math.abs(i[n*6])),o=Math.max(o,Math.abs(i[n*6+2]))}n.n.includes(`quiver`)&&(a=i.length&&n.R);for(let e=0,i=n.off*9;e<n.cnt;e++,i+=9){let e=t[i+3],s=t[i+4],c=Math.max(a,o)*e,l=Math.min(Math.min(a,o)*e,c)*.8,u=Math.max(1,Math.ceil(c/l));if(!(l<.16||n.n.includes(`quiver`)))for(let e=0;e<u;e++){let n=u>1?(e/(u-1)*2-1)*(c-l):0,d=a>=o?n:0,f=a>=o?0:n;r.push([t[i]+Math.cos(s)*d+Math.sin(s)*f,t[i+2]+Math.cos(s)*f-Math.sin(s)*d,l])}}}return r}async function rb(e){let{scene:t,land:n,q:r}=e,[i,a,o,s,c,l,u,d,f,p,m,h,g,_]=await Promise.all([_y(`plants.bin`),e2(`plants.json`),o2(`leaf_c.gct`),o2(`leaf_n.gct`),o2(`bark_c.gct`),o2(`bark_n.gct`),o2(`rockA_c.gct`),o2(`rockA_n.gct`),o2(`rockB_c.gct`),o2(`rockB_n.gct`),_y(`headland.bin`),e2(`headland.json`),o2(`scan_c.gct`),o2(`scan_n.gct`)]),y=a.verts*24,b=a.idx*4,x=i.slice(0,y);{let e=new Uint8Array(x),t=new Int8Array(x);for(let n=15;n<y;n+=24)t[n]=Math.round(e[n]/255*254-127)}let S=new Uint32Array(i.slice(y,y+b)),C=new Float32Array(i.slice(y+b)),w=tb(x,S),T={uLeafC:{value:o},uLeafN:{value:s},uLightVP:{value:new U}},E={side:2},D={uShTaps:{value:Math.max(4,Math.round(r.taps*.35))}},O=oy(`leaf`,l6,f6,{uniforms:{...T,...D},alphaToCoverage:!0,defines:{SEARCH:5},...E}),k=oy(`leafG`,l6,f6,{uniforms:{...T,...D},alphaToCoverage:!0,defines:{GROUND:``,SEARCH:5},...E}),A=oy(`dLeaf`,l6,d6,{uniforms:T,defines:{DEPTH:``},...E}),j=oy(`dLeafG`,l6,d6,{uniforms:T,defines:{DEPTH:``,GROUND:``},...E}),M={...T,uLeafC:{value:g},uLeafN:{value:_}},N=e=>[oy(`scan`,l6,f6,{uniforms:{...M,...D},alphaToCoverage:!0,defines:{SCAN:``,SEARCH:5,...e},...E}),oy(`dScan`,l6,d6,{uniforms:M,defines:{SCAN:``,DEPTH:``,...e},...E})],P=N({}),F=N({GROUND:``}),I=oy(`dTrunk`,l6,d6,{uniforms:T,defines:{DEPTH:``,TRUNK:``},...E}),ee={GROUND:``,DRAPE:``},te=oy(`leafD`,l6,f6,{uniforms:{...T,...D},alphaToCoverage:!0,defines:{...ee,SEARCH:5},...E}),L=oy(`dLeafD`,l6,d6,{uniforms:T,defines:{...ee,DEPTH:``},...E}),ne=oy(`bark`,l6,p6,{defines:{TRUNK:``},uniforms:{...T,uBarkC:{value:c},uBarkN:{value:l}}}),re=oy(`rock`,h6,g6,{uniforms:{...T,uRockA:{value:u},uRockAN:{value:d},uRockB:{value:f},uRockBN:{value:p},uLmR:{value:e.light.rocks}},defines:{ROCKS:n.world.boulders.length.toFixed(1)}}),z=oy(`dRock`,h6,`void main() { oCol = vec4(1.); }`,{uniforms:{...T,uRockA:{value:u},uRockB:{value:f}},defines:{DEPTH:``,ROCKS:`25.`},side:2}),B=new rr,ie=(e,t,n)=>{let r=new nd,{index:i,...a}=w(e);for(let e in a)r.setAttribute(e,a[e]);r.setIndex(i);let o=new nc(new Float32Array(t*4),4),s=new nc(new Float32Array(t*4),4);return o.setUsage(v),s.setUsage(v),r.setAttribute(`iA`,o),r.setAttribute(n?`iC`:`iB`,s),r.instanceCount=0,{g:r,a:o,b:s}},ae=(e,t,n)=>{let r=new _s(e.g,t);return r.frustumCulled=!1,n.add(r),e.o=r,r},oe=[];for(let[e,[n,i]]of Object.entries(a.scatter)){let o=/^vine/.test(e)||/^twig/.test(e)?a.far[e]:[],s=[...a.mesh[e],...o],c=o6.test(e),l=/^(vine|fallen)/.test(e),u=e.startsWith(`x_`),d=u?c?F:P:l?[te,L]:[c?k:O,c?j:A],f={X:u,n:e,off:n,cnt:i,lods:s,R:s[0][4],small:s6.test(e),d:/^vine/.test(e)?[24,75]:/^twig/.test(e)?[14,999]:/^frond/.test(e)?[13*r.veg,40*r.veg]:/^(tree|canopy)/.test(e)?[26*r.veg,62*r.veg,105*r.veg]:e===`fallen`?[9*r.veg,26*r.veg]:u?[s[0][4]*9*r.veg,999]:/^(naupaka|hibiscus|seagrape|bigleaf)/.test(e)?[10*r.veg,34*r.veg]:[11*r.veg,999],main:s.map(e=>ie(e,i)),sh:[0,1,2].map(()=>s.map(e=>ie(e,i)))};f.main.forEach((e,n)=>{ae(e,d[0],t).renderOrder=n-3}),f.sh.forEach((e,t)=>e.forEach(e=>{ae(e,d[1],B),e.o.userData.c=t})),oe.push(f)}let V=new oc,se=new U;new ca;let ce=new R,le=(e,t,n=0,r=1)=>{let i=e.g.instanceCount++;e.a.array.set(C.subarray(t,t+4),i*4),e.a.array[i*4+3]*=r,e.b.array[i*4]=C[t+4]+n*n6,e.b.array[i*4+1]=C[t+5],e.b.array[i*4+2]=C[t+6],e.b.array[i*4+3]=C[t+7]},ue=e=>{let t=e.g.instanceCount;if(e.o.visible=t>0,t)for(let n of[e.a,e.b])n.clearUpdateRanges(),n.addUpdateRange(0,t*4),n.needsUpdate=!0},de=new h3(C,oe),fe=de.of,pe=new Float64Array(20),me=new a6(C),he=t=>{ce.copy(t.position),V.setFromProjectionMatrix(se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let e=0;e<5;e++){let t=V.planes[e];pe[e*4]=t.normal.x,pe[e*4+1]=t.normal.y,pe[e*4+2]=t.normal.z,pe[e*4+3]=t.constant}let n=de.look(pe),i=e.tiles(ce,V.planes);me.begin(ce,e.time,e.post?.cut);for(let e of oe){e.main.forEach(e=>{e.g.instanceCount=0});let t=(e.small?.0016:.0034)/r.veg,a=e.lods.length-1,o=1,s=t=>Math.min(t<e.d[0]*Math.max(1,o*.8)?0:t<e.d[1]*Math.max(1,o*.6)?1:t<(e.d[2]??1e9)?2:3,a);for(let r=0,a=e.off*9;r<e.cnt;r++,a+=9){let c=n[fe[e.off+r]];if(!c)continue;o=C[a+3];let l=C[a],u=C[a+1],d=C[a+2],f=Math.hypot(l-ce.x,u-ce.y,d-ce.z),p=e.R*o,m=-(p+.3);if(p<t*f)continue;if(c<2){let e=!0;for(let t=0;t<20&&e;t+=4)e=pe[t]*l+pe[t+1]*u+pe[t+2]*d+pe[t+3]>=m;if(!e)continue}let h=me.pick(e.off+r,s(f),f,s),g=(p/(t*f)-1)*50;if(i+=e.lods[h][3]/3,me.in){let t=me.old[e.off+r];le(e.main[h],a,me.in),le(e.main[t],a,me.out),i+=e.lods[t][3]/3}else le(e.main[h],a,g<15?1+Math.floor(g):0)}e.main.forEach(ue)}for(let e of tt){let t=Math.min(...e.near.map(e=>Math.hypot(e[0]-ce.x,e[1]-ce.z)));e.hi.visible=t<34,e.lo.visible=!e.hi.visible,e.sh[0].userData.off=e.hi.visible,e.sh[1].userData.off=!e.hi.visible}e.tris=i},ge=[.05,.34,.85],H=(e,t,n)=>{let r=Z.uSun.value,i=[0,1,2,3,4].map(e=>n[e*4]*r.x+n[e*4+1]*r.y+n[e*4+2]*r.z),a=t.elements,o=Math.hypot(a[0],a[4],a[8]),s=Math.hypot(a[1],a[5],a[9]);for(let t of oe){let c=t.sh[e],l=(t.n.startsWith(`vine`)?1:t.lods.length)-1;if(c.forEach(e=>{e.g.instanceCount=0}),!(e&&(t.small||/^vine/.test(t.n))||e>1&&t.n===`crown`))for(let u=0,d=t.off*9;u<t.cnt;u++,d+=9){let u=C[d+3],f=t.R*u;if(f<ge[e])continue;let p=C[d],m=C[d+1],h=C[d+2],g=a[0]*p+a[4]*m+a[8]*h+a[12];if(Math.abs(g)>1+f*o)continue;let _=a[1]*p+a[5]*m+a[9]*h+a[13];if(Math.abs(_)>1+f*s)continue;let v=a[2]*p+a[6]*m+a[10]*h+a[14];if(Math.abs(v)>1.05)continue;let y=Math.hypot(p-ce.x,h-ce.z),b=Math.min(1,t.small?(12-y)/4:1,f<.6?(45-y)/12:1);if(!(b<=.05)){{let e=Math.max(0,m+f+2.5)/r.y,t=!1;for(let r=0;r<5&&!t;r++){let a=n[r*4]*p+n[r*4+1]*m+n[r*4+2]*h+n[r*4+3]+f+.5;t=a<0&&a-e*i[r]<0}if(t)continue}le(c[e||y>24?l:Math.min(1,l)],d,0,b)}}c.forEach(ue)}},_e=ie(a.mesh.trunks[0],1);_e.a.array.set([0,0,0,1]),_e.b.array.set([0,0,0,.5]),_e.g.instanceCount=1,ae(_e,ne,t);let et=new _s(_e.g,I);et.frustumCulled=!1,B.add(et);let tt=[];for(let e=0;e<6;e++){let r=n.world.boulders.filter(t=>t[7]===e);if(!r.length)continue;let i=t=>{let i=ie(a.mesh[`rock`+e][t],r.length,!0);return r.forEach((e,t)=>{i.a.array.set([e[0],e[1],e[2],n.world.boulders.indexOf(e)],t*4),i.b.array.set([e[3],e[4],e[5],e[6]],t*4)}),i.g.instanceCount=r.length,i},o=ae(i(0),re,t),s=ae(i(1),re,t),c=r.map(e=>[e[0],e[2]]);tt.push({hi:o,lo:s,near:c});for(let e of[0,1,2]){let t=i(1);ae(t,z,B),t.o.userData.c=e}let l=i(0);ae(l,z,B),l.o.userData.c=0,tt[tt.length-1].sh=[B.children[B.children.length-4],l.o]}return eb(t,m,h,1,12),{swap:me,solids:nb(oe,C,x),shadow:B,cull:he,cullShadow:H,lightVP:T.uLightVP,kinds:oe,inst:C}}var ib=c6.replace(`iB.w * 40.`,`fract(iB.w) * 40.`),ab=`#define VERT
`,ob=`
out vec3 vTr, vIn; out float vCl;
void litAir(vec3 w) { hazeTS(w, vTr, vIn); vCl = cloudSh(w); }
`,sb=ab+ey+ty+ny+f2+ib+ob+`
#ifdef SCAN
#define UVS 4.
#else
#define UVS 32.
#endif
out vec3 vW, vN, vAm, vBk; out vec2 vT; flat out float vLay; out vec4 vX; flat out float vFd; ${r6}
void main() {
  vFd = fadeOf(iB.x); vec3 o = iA.xyz; vN = rotI(aN.xyz); vec3 p = rotI(position * iA.w); float tint = iB.w;
  #if defined(GROUND) && !defined(DRAPE)
    float k = floor(iB.w); tint = iB.w - k; vec2 g = (vec2(mod(k, 128.), floor(k / 128.)) - 63.5) * (.6 / 63.5); p.y += dot(p.xz, g); vec2 f = (o.xz - uFootRect.xy) * uFootRect.zw; if (f.x > 0. && f.y > 0. && f.x < 1. && f.y < 1.) o.y += textureLod(uFoot, f, 0.).r;
  #endif
  vW = o + p;
  #ifdef DRAPE
    vW.y = p.y + o.y - terH(o.xz) + sandY(vW.xz, .03);
  #endif
  float fl = aB.z / 255.; if (aB.y + aB.z > 0.) vW = wind(vW, o, aB.y / 255., fl, iA.w, vN); vT = aT * UVS; vLay = floor(aB.x + .5); vX = vec4(tint, aB.w / 255., aN.w * .5 + .5, fl);
  #ifdef DEPTH
    gl_Position = uLightVP * vec4(vW, 1.);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
    #ifndef BAKE
    vec3 q = volQ(vW), n = normalize(vN); float s = uBounce > .5 ? 0. : 6.; vAm = volIrr(q, n, s); vBk = volIrr(q, -n, s); litAir(vW);
    #endif
  #endif
}`,cb=u6+`precision highp float; precision highp sampler2DArray; in vec2 vT; flat in float vLay; uniform sampler2DArray uLeafC; void main() { if (CUT(vLay) && texture(uLeafC, vec3(vT, vLay)).a < .45) discard; oCol = vec4(1.); }`,lb=u6+`#define NOCLOUD
`+ey+ty+ry+`
in vec3 vW, vN, vAm, vBk, vTr, vIn; in vec2 vT; flat in float vLay; in vec4 vX; in float vCl; flat in float vFd; uniform sampler2DArray uLeafC, uLeafN; float bl_;
${i6}
 
vec3 surface(vec4 t, float tint, vec3 N, out float rs) {
  vec3 al = t.rgb; rs = .7;
  #ifdef SCAN
  if (vLay < 7.5) al *= mix(vec3(.62, .68, .58), vec3(1., .92, .66), sat(tint));
  else {
    float L = lum(al), rocky = step(16.5, vLay) * step(vLay, 24.5); vec4 G = ter(vW.xz); float up = vW.y - G.r;
    al = mix(al, L * vec3(1.13, .985, .84), vLay < 8.5 ? 0. : vLay > 16.5 && vLay < 20.5 ? .82 : vLay < 12.5 ? .78 : vLay > 24.5 && vLay < 25.5 ? .1 : .5); if (vLay > 16.5 && vLay < 22.5) al *= 1.25;
    al *= .82 + .36 * vn(vW.xz * 1.7 + vW.y * 1.3);
    float damp = smoothstep(6.5, 2.5, G.g) * smoothstep(.75, .1, vW.y + .3 * vn(vW.xz * 2.) - .2), shade = smoothstep(21., 30., G.g), n = vn(vW.xz * 2.3 + vW.y * 1.7) * .6 + vn(vW.xz * 9. + vW.y * 7.) * .4;
    if (rocky > .5) al = mix(al, mix(vec3(.060, .082, .022), vec3(.120, .135, .035), n) * (.4 + 3. * L), smoothstep(.42, .66, n + .18 * N.y) * max(shade * smoothstep(-.1, .5, N.y), .75 * smoothstep(.5, .1, vW.y) * smoothstep(6., 2., G.g))); if (rocky > .5 && h21(vec2(floor(vX.x * 509.), 3.)) > .5) { float m = smoothstep(.40, .58, n + .22 * N.y + .2 * smoothstep(.25, .0, up) - .04); if (m > .01) { vec4 q = moss(vW, 6.); al = mix(al, q.rgb, smoothstep(.2, .6, m + .3 * (q.w - .5)) * .9); } }
    al = mix(al, al * vec3(.38, .39, .37), damp * .9); al = mix(al, vec3(.50, .42, .33) * .9, smoothstep(.045, .0, up - .05 * vn(vW.xz * 13.)) * smoothstep(4., 7., G.g) * (1. - shade) * .6); rs = mix(.68 - .12 * rocky, .22, damp);
  }
  #else
  if (vLay < 3.5) { al = pow(al, vec3(.9)) * vec3(.82, .78, .62); al = mix(al, al * vec3(1.9, 1.45, .75) + vec3(.02, .014, 0.), sat(tint * .9 - .1)); float l = .5 + lum(t.rgb) * 4.; al = mix(al, vec3(.20, .125, .055) * l, smoothstep(.86, 1., 1. - vT.y + tint * .25) * .75); if (vX.x < .16) al = vec3(.25, .17, .09) * l; }
  else if (vLay < 13.5 || (vLay > 23.5 && vLay < 27.5)) al *= mix(vec3(.30, .34, .32), vec3(.56, .50, .36), sat(tint));
  else if (vLay > 32.5 && vLay < 34.5) al *= mix(vec3(.34, .38, .34), vec3(.62, .56, .40), sat(tint)); else if (vLay > 31.5) al *= mix(vec3(.72, .76, .70), vec3(1.25, 1.12, .80), sat(tint)); else if (vLay < 17.5) al *= .9; else if (vLay < 23.5) al *= .86; else if (vLay < 29.5 || vLay > 30.5) al *= .55 + .9 * vX.x;
  else if (vX.y < .33) { float g = lum(textureLod(uLeafC, vec3(vT * vec2(1.5, .42), 30.), bl_).rgb), m = smoothstep(.45, .75, vn(vec2(vT.x * 4., vW.y * .7) + vW.xz * .6) + .3 * smoothstep(3., 0., vW.y - ter(vW.xz).r) - .05); al = mix(vec3(.19, .155, .118), vec3(.27, .245, .20), vn(vec2(vT.x * 6., vW.y * .5) + vX.x * 9.)) * (.35 + 2.4 * g); al = mix(al, vec3(.070, .092, .028) * (.5 + 2. * g), m * .8); }
  else { float g = lum(textureLod(uLeafC, vec3(vT * vec2(1.7, .09), 30.), bl_).rgb), g2 = lum(textureLod(uLeafC, vec3(vT * vec2(4.3, .21) + .3, 30.), bl_).rgb), ck = smoothstep(.10, .03, abs(fract(vT.x * 9. + .35 * vn(vT * vec2(9., 2.))) - .5) * vn(vT * vec2(11., 1.3)) * 2.); al = mix(vec3(.34, .30, .255), vec3(.20, .165, .13), vX.x * .6) * (.35 + 1.3 * g + .9 * g2) * mix(1., .42, ck); }
  #endif
  return al;
}

#ifdef BAKE
uniform float uWhat, uHalf; uniform vec3 uToEye;
#endif
void main() {
  vec4 t = texture(uLeafC, vec3(vT, vLay)); float rnd = ign(gl_FragCoord.xy); vec3 V = uCam - vW; float dist = length(V); V /= dist;
  #ifdef BAKE
  if (CUT(vLay) && t.a < .45) discard; V = uToEye;
  #else
  DISSOLVE(vFd)
  if (CUT(vLay)) { float a = (t.a - .5) / max(fwidth(t.a), 1e-3) + .5; if (a < max(rnd, .02)) discard; } // soft edges come from averaging over time
  #endif
  #ifdef SCAN
  const bool card = false; bool leaf = vLay < 7.5;
  #else
  bool card = vLay > 23.5 && vLay < 27.5; bool leaf = vLay < 17.5 || card || vLay > 31.5;
  #endif
  vec3 N = normalize(vN), q1 = dFdx(vW), q2 = dFdy(vW), Ng = normalize(cross(q1, q2)); vec2 s1 = dFdx(vT), s2 = dFdy(vT); bl_ = log2(max(max(length(s1), length(s2)) * 512., 1.)); if (dot(Ng, V) < 0.) Ng = -Ng; vec3 am = vAm, bk = vBk;
  if (!card && dot(N, Ng) < 0.) { N = -N; am = vBk; bk = vAm; }
  #ifdef NMAP
  { vec3 T = q1 * s2.y - q2 * s1.y, B = q2 * s1.x - q1 * s2.x; float il = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec2 nm = texture(uLeafN, vec3(vT, vLay)).xy * 2. - 1.; N = normalize(N + (T * nm.x - B * nm.y) * il * (card ? .8 : .55)); }
  #endif
  float rs, tint = vX.x + (vX.y - .5) * .9, ao = vX.z; vec3 al = surface(t, tint, N, rs);
  #ifndef SCAN
  bool nutL = vLay > 30.5 && vLay < 31.5; if (nutL && ao < .1) { al = vec3(.050, .068, .020); ao = .34; }
  #endif
  #ifdef BAKE
  oCol = uWhat < .5 ? vec4(sqrt(clamp(al * 2., 0., 1.)), 1.) : vec4(vec3(dot(N, cross(vec3(0., 1., 0.), uToEye)), N.y, dot(vW, uToEye) / uHalf) * .5 + .5, ao); // for upright pictures the third channel is how far in front of the middle of the plant this leaf is if (abs(uToEye.y) > .5 && uWhat > .5) oCol.rgb = vec3(N.z, N.x, N.y) * .5 + .5;
  #else
  float nl = dot(N, uSun), self = card ? smoothstep(.15, .75, ao) : 1.;
  #ifndef SCAN
  if (nutL) self = smoothstep(.06, .5, vX.z) * step(.1, vX.z);
  #endif
  float sh = sunShadow(vW, Ng * (leaf ? sign(dot(Ng, uSun)) : 1.), rnd) * vCl * self;
  vec3 c = al / PI * (uSunE * max(nl, 0.) * sh + am * ao * (card ? 1. : mix(ao, 1., .5)));
  if (leaf) { vec3 tr = pow(max(al, vec3(.002)), vec3(.82)) * vec3(1.05, .95, .34);
    #ifndef SCAN
    if (vLay > 13.5 && vLay < 17.5) tr *= .5;
    #endif
    float bl = card ? sat(.25 - nl * .9) : max(-nl, 0.) * .85 + .15 * sat(.4 - nl), fw = sat(dot(-V, uSun)); bl *= 1. + 1.5 * pow(fw, 5.); c += tr / PI * (uSunE * bl * sh + bk * .6 * ao * ao); }
  vec3 H = normalize(V + uSun); float nh = max(dot(N, H), 0.), nv = max(dot(N, V), .05), r = leaf ? (card ? .55 : .36 + .14 * vX.x) : rs, r2 = r * r * r * r, D = r2 / (PI * pow(nh * nh * (r2 - 1.) + 1., 2.)), F = .04 + .96 * pow(1. - max(dot(H, V), 0.), 5.); c += uSunE * sh * D * F * max(nl, 0.) / (4. * max(nv, .25) * max(nl, .25));
  if (leaf) { vec3 R = reflect(-V, N); c += am / PI * .9 * (.035 + .5 * pow(1. - nv, 5.)) * ao * ao * (R.y > 0. ? 1. : .35); }
  if (uGrey > .5) c = vec3(.4) * (.3 + .7 * ao) * (.5 + .5 * N.y); oCol = outC(c * vTr + vIn);
  #endif
}`,ub=ab+ey+ty+ny+ib+ob+`
out vec3 vW, vN, vAm, vBk, vUp; out vec2 vT; flat out vec4 vK; flat out vec3 vR, vD; flat out float vTint, vFd; out float vF; ${r6}
void main() {
  vFd = fadeOf(iB.x); vec3 o = iA.xyz; vTint = fract(iB.w); vT = aT * 32.;
  #ifdef BILL
    #ifdef DEPTH
    vec2 e = uSun.xz;
    #else
    vec2 e = uCam.xz - o.xz;
    #endif
    vD = normalize(vec3(e.x, 0., e.y)); vR = vec3(vD.z, 0., -vD.x); float az = (atan(vD.x, vD.z) - iB.x) / (2. * PI); vK = vec4(aB.x, aB.y, fract(az) * aB.y, aB.z * iA.w); vN = vD;
    vW = o + (vR * position.x + vec3(0., position.y, 0.)) * iA.w; float sw = aB.w / 255.;
    #if defined(SWAY)
    vW = wind(vW, o, sw * vT.y, 0., iA.w, vD);
    #endif
  #else
    vN = rotI(aN.xyz); vW = o + rotI(position * iA.w); vW = wind(vW, o, aB.y / 255., 0., iA.w, vN); vK = vec4(aB.x, 1., 0., 0.); vD = vR = vec3(0.);
  #endif
  vF = vT.y;
  #ifdef DEPTH
    gl_Position = uLightVP * vec4(vW, 1.);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); vec3 q = volQ(vW), n = normalize(vN); float s = uBounce > .5 ? 0. : 6.; vAm = volIrr(q, n, s); vBk = volIrr(q, -n, s); vUp = volAt(q.xy, q.z, s + 2.); litAir(vW);
  #endif
}`,db=`float layer(float rnd) { float f = fract(vK.z); return vK.x + mod(floor(vK.z) + step(rnd, smoothstep(.46, .54, f)), vK.y); }`,fb=`precision highp float; precision highp sampler2DArray; in vec2 vT; flat in vec4 vK; uniform sampler2DArray uCardC; ${db} void main() { float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (texture(uCardC, vec3(vT, layer(.5))).a < .25 + .4 * n) discard; oCol = vec4(1.); }`,pb=`#define NOCLOUD
#define SHN 2
`+ey+ty+ry+`
in vec3 vW, vN, vAm, vBk, vUp, vTr, vIn; in vec2 vT; flat in vec4 vK; flat in vec3 vR, vD; flat in float vTint, vFd; in float vF, vCl; uniform sampler2DArray uCardC, uCardN; ${db}
${i6}
void main() {
  DISSOLVE(vFd)
  float rnd = ign(gl_FragCoord.xy), l = layer(fract(rnd * 3.7 + .21)); vec4 t = texture(uCardC, vec3(vT, l));
  #ifdef BILL
  float a = (t.a - .5) / clamp(fwidth(t.a) * 1.6, .5, 1.) + .5;
  #else
  float a = t.a * 1.1; // leaflets thinner than a pixel stay see-through instead of closing up
  #endif
  if (a < max(rnd, .02)) discard;
  float ia = 1. / max(t.a, .02); vec4 m = texture(uCardN, vec3(vT, l)) * ia; vec3 al = t.rgb * ia, n = m.xyz * 2. - 1., V = normalize(uCam - vW), N, am, bk; al = al * al * .5 * mix(vec3(.70, .81, .94), vec3(1.30, 1.19, 1.06), vTint); float ao = min(m.w, 1.), self = 1.;
  #ifdef BILL
    self = .8; // leaves shading their neighbours, too small for the shadow map
    bool tree = vK.w < 0.; float dep = n.z * abs(vK.w); n.z = sqrt(max(1. - dot(n.xy, n.xy), .02)); N = normalize(vR * n.x + vec3(0., n.y, 0.) + vD * n.z); vec3 w = n * n; am = vAm * (w.z + w.x) + (n.y > 0. ? vUp : vAm * .6) * w.y; bk = vBk; vec3 sp = vW + vD * dep + uSun * .35; if (tree) { self *= smoothstep(.15, .75, ao); N = normalize(N + V * .2); }
  #else
    vec3 q1 = dFdx(vW), q2 = dFdy(vW), G = normalize(vN), Ng = normalize(cross(q1, q2)); if (dot(Ng, V) < 0.) Ng = -Ng; vec2 s1 = dFdx(vT), s2 = dFdy(vT); float d = s1.x * s2.y - s2.x * s1.y; vec3 X = normalize((q1 * s2.y - q2 * s1.y) * sign(d) + 1e-9), Y = normalize((q2 * s1.x - q1 * s2.x) * sign(d) + 1e-9); // X across the frond, Y along it
    N = normalize(G * n.z + X * n.x + Y * n.y); am = vAm; bk = vBk; if (dot(G, Ng) < 0.) { am = vBk; bk = vAm; N = -N; } bool tree = false; vec3 sp = vW + Ng * sign(dot(Ng, uSun)) * .03;
  #endif
  float nl = dot(N, uSun), sh = sunShadow(sp, N, fract(rnd + .5)) * vCl * self, bl = tree ? sat(.25 - nl * .9) : max(-nl, 0.) * .85 + .15 * sat(.4 - nl), fw = sat(dot(-V, uSun)); bl *= 1. + 1.5 * pow(fw, 5.);
  vec3 c = al / PI * (uSunE * max(nl, 0.) * sh + am * ao * (tree ? 1. : mix(ao, 1., .5))) + pow(max(al, vec3(.002)), vec3(.82)) * vec3(1.05, .95, .34) / PI * (uSunE * bl * sh + bk * .6 * ao * ao);
  float nv = max(dot(N, V), .05); c += am / PI * .9 * (.035 + .5 * pow(1. - nv, 5.)) * ao * ao * .8; vec3 H = normalize(V + uSun); c += uSunE * sh * .035 * pow(max(dot(N, H), 0.), 14.) * step(0., nl);
  if (uGrey > .5) c = vec3(.4) * (.3 + .7 * ao) * (.5 + .5 * N.y); oCol = outC(c * vTr + vIn);
}`,mb=[[/^frond/,{at:[[0,3],[1,9],[2,20]],strip:!0}],[/^fallen/,{at:[[0,3],[1,9],[2,999]]}],[/^tree/,{at:[[1,15]],sides:6,set:2,pic:1,tree:1,sway:.2}],[/^canopy/,{at:[[1,14]],sides:6,set:2,pic:1,tree:1,sway:.2}],[/^(naupaka|hibiscus|seagrape|bigleaf)/,{at:[[0,2.4],[`far0`,6.5]],sides:4,set:1,sway:.3}],[/^fan0/,{at:[[0,2.5],[1,8]],sides:4,set:1,sway:.4}],[/^fan/,{at:[[0,3],[1,13]],sides:6,set:1,sway:.2}],[/^banana/,{at:[[0,6],[1,17]],sides:6,set:1,sway:.5}],[/^x_pachira/,{at:[[0,2.2],[1,6]],sides:4,set:1,sway:.3}],[/^x_(grass_medium)/,{at:[[0,1.4],[1,4]],sides:3,sway:.6}],[/^x_(fern|anthurium|calathea|periwinkle|weed)/,{at:[[0,1.8],[1,6]],sides:3,sway:.3}],[/^reed/,{at:[[0,3.5],[1,9]],sides:3,sway:.8}],[/^grass/,{at:[[0,5],[`far0`,999]]}],[/^vine/,{at:[[0,3.5],[`far0`,9],[`far1`,999]],max:42}],[/^twig/,{at:[[0,3.5],[`far0`,999]]}],[/^crown/,{at:[[0,13]],sides:4}],[/^(lily|hang|loop|climber)/,{at:[[0,6],[1,999]]}],[/^nut/,{at:[[0,6],[`far0`,999]]}]],hb=[128,256,512],gb=[.06,.5,1.1];async function _b(e){let{scene:t,land:n,q:r,r:i,fs:a}=e,[s,l,u,d,f,p,m,h,g,_,y,b,x,S]=await Promise.all([_y(`plants.bin`),e2(`plants.json`),o2(`leaf_c.gct`),o2(`leaf_n.gct`),o2(`bark_c.gct`),o2(`bark_n.gct`),o2(`rockA_c.gct`),o2(`rockA_n.gct`),o2(`rockB_c.gct`),o2(`rockB_n.gct`),_y(`headland.bin`),e2(`headland.json`),o2(`scan_c.gct`),o2(`scan_n.gct`)]),C=l.verts*24,w=l.idx*4,T=s.slice(0,C),E=new Uint32Array(s.slice(C,C+w)),D=new Float32Array(T),O=new Float32Array(s.slice(C+w));{let e=new Uint8Array(T),t=new Int8Array(T);for(let n=15;n<C;n+=24)t[n]=Math.round(e[n]/255*254-127)}let k=Object.entries(l.scatter).map(([e,[t,n]])=>({n:e,off:t,cnt:n,lods:l.mesh[e],R:l.mesh[e][0][4]})),A=nb(k,O,T);{let e={},t=[],n=new Map;for(let r of k){let i=r.n.startsWith(`x_`)&&!/trunk|root|stump|rock|boulder/.test(r.n)?r.n.replace(/_(small|mid|large|tall)?_?[a-z0-9]+$/,``):r.n,a=e[i]??=[],o=O.slice(r.off*9,(r.off+r.cnt)*9);if(a.length<3)a.push(r),t.push(r),n.set(r,[o]);else{let e=a[(a.n=(a.n??0)+1)%3],t=r.R/e.R;for(let e=3;e<o.length;e+=9)o[e]*=t;n.get(e).push(o)}}let r=0,i=new Float32Array(O.length);for(let e of t){e.off=r/9;for(let t of n.get(e))i.set(t,r),r+=t.length;e.cnt=r/9-e.off}O=i,k=t}{let e=O.length/9,t=Math.ceil(e/256),n=new Float32Array(256*t*4);for(let t=0;t<e;t++)n[t*4]=O[t*9],n[t*4+1]=O[t*9+2],n[t*4+2]=Math.max(O[t*9+3]*.4,.05);let r=new tc(n,256,t,c,o);r.needsUpdate=!0;let s=a.mat(ey.replace(`precision highp float;`,``)+f2+`uniform sampler2D tP; void main() { vec3 o = texelFetch(tP, ivec2(gl_FragCoord.xy), 0).xyz; float e = o.z; oCol = vec4(sandY(o.xy, .03) - terH(o.xy), vec2(sandY(o.xy + vec2(e, 0), .03) - sandY(o.xy - vec2(e, 0), .03), sandY(o.xy + vec2(0, e), .03) - sandY(o.xy - vec2(0, e), .03)) / (2. * e), 1.); }`,{...Z,tP:{value:r},uFootRect:{value:new H(1e6,1e6,1,1)}}),l=new et(256,t,{type:o,format:c,depthBuffer:!1,minFilter:el,magFilter:el});a.run(s,l),i.readRenderTargetPixels(l,0,0,256,t,n);for(let e=7;e<O.length;e+=9)O[e]=Math.min(.998,Math.max(.001,O[e]));let u=e=>Math.round(Math.max(-.6,Math.min(.6,e))*63.5/.6+63.5);for(let e of k)if(e.ground=o6.test(e.n),e.ground&&!/^vine|^fallen/.test(e.n))for(let t=e.off;t<e.off+e.cnt;t++)O[t*9+1]+=n[t*4],O[t*9+7]+=u(n[t*4+1])+128*u(n[t*4+2]);l.dispose(),r.dispose(),s.dispose()}let j=hb.map(e=>({size:e,n:0,jobs:[]})),M=e=>mb.find(([t])=>t.test(e))?.[1]??null,N=([e,t])=>{let n=0,r=1e9,i=-1e9;for(let a=e;a<e+t;a++)n=Math.max(n,Math.hypot(D[a*6],D[a*6+2])),r=Math.min(r,D[a*6+1]),i=Math.max(i,D[a*6+1]);return[n*1.02,r-.01,i+.01]},P=[];for(let e of k){let t=e.p=M(e.n)??{at:[[0,e.R*5],[1,999]]};if(t.strip){let[t,n]=l.far[e.n],r=j[1];r.jobs.push({K:e,mesh:t,l:r.n,flat:n.slice(5)});let i=new Uint8Array(T);for(let e=n[0];e<n[0]+n[1];e++)i[e*24+20]=r.n;r.n++}if(t.sides){let n=j[t.set??0],r=e.lods[Math.min(t.pic??0,e.lods.length-1)],i=N(r);n.jobs.push({K:e,mesh:r,l:n.n,b:i,sides:t.sides}),e.card={set:t.set??0,at:P.length},P.push({b:i,l:n.n,sides:t.sides,tree:t.tree??0,sway:t.sway??0}),n.n+=t.sides}}let F={uLeafC:{value:u},uLeafN:{value:d},uLightVP:{value:new U}},I={...F,uLeafC:{value:x},uLeafN:{value:S}},ee={side:2},te=tb(T,E),L=(e,t,n=`iB`)=>{let r=new nc(new Float32Array(t*4),4),i=new nc(new Float32Array(t*4),4);return r.setUsage(v),i.setUsage(v),e.setAttribute(`iA`,r),e.setAttribute(n,i),e.instanceCount=0,{g:e,a:r,b:i}},ne=(e,t,n)=>{let r=new nd,{index:i,...a}=te(e);for(let e in a)r.setAttribute(e,a[e]);return r.setIndex(i),L(r,t,n)};{let t=new et(1024,1024,{minFilter:J,magFilter:J}),n=new rr,r=new td(-1,1,1,-1,0,200),o={uWhat:{value:0},uHalf:{value:1},uToEye:{value:new R(0,0,1)}},s={BAKE:``,NMAP:``},c={uTime:{value:0},uGust:{value:0},uFrame:{value:0}},l=[oy(`bake`,sb,lb,{uniforms:{...F,...o,...c},defines:s,...ee}),oy(`bakeS`,sb,lb,{uniforms:{...I,...o,...c},defines:{...s,SCAN:``},...ee})],u=a.mat(`uniform sampler2D t; uniform float n; void main() { vec4 s = vec4(0.); vec2 b = floor(gl_FragCoord.xy) * n; int k = int(n); for (int y = 0; y < k; y += 2) for (int x = 0; x < k; x += 2) s += textureLod(t, (b + vec2(x, y) + 1.) / 1024., 0.); oCol = s / (n * n * .25); }`,{t:{value:t.texture},n:{value:4}}),d=new tr;i.getClearColor(d);let f=i.getClearAlpha();i.setClearColor(0,0);for(let e of j){let s=()=>new nt(e.size,e.size,e.n,{depthBuffer:!1,minFilter:au,magFilter:J,generateMipmaps:!1,anisotropy:2});e.c=s(),e.m=s(),u.uniforms.n.value=1024/e.size;for(let s of e.jobs){let c=ne(s.mesh,1);c.a.array.set([0,0,0,1]),c.g.instanceCount=1;let d=new _s(c.g,l[+!!s.K.n.startsWith(`x_`)]);d.frustumCulled=!1,n.add(d);for(let l=0;l<(s.sides??1);l++){if(c.b.array.set([s.sides?-l/s.sides*2*Math.PI:0,0,0,.5]),c.b.needsUpdate=!0,s.flat){let[e,t]=s.flat;Object.assign(r,{left:0,right:2*e,top:0,bottom:-t}),r.left=-e,r.right=e,r.top=t,r.bottom=0,r.position.set(0,50,0),r.up.set(1,0,0),r.lookAt(0,0,0),o.uToEye.value.set(0,1,0)}else{let[e,t,n]=s.b;o.uHalf.value=e,r.left=-e,r.right=e,r.top=n,r.bottom=t,r.position.set(0,0,100),r.up.set(0,1,0),r.lookAt(0,0,0),o.uToEye.value.set(0,0,1)}r.updateProjectionMatrix(),r.updateMatrixWorld();for(let c of[0,1])o.uWhat.value=c,i.setRenderTarget(t),i.clear(!0,!0,!1),i.render(n,r),a.mesh.material=u,i.setRenderTarget(c?e.m:e.c,s.l+l),i.render(a.scene,a.cam)}n.remove(d),c.g.dispose()}for(let t of[e.c,e.m]){let e=i.getContext();i.state.activeTexture(e.TEXTURE0),i.state.bindTexture(e.TEXTURE_2D_ARRAY,i.properties.get(t.texture).__webglTexture),e.generateMipmap(e.TEXTURE_2D_ARRAY)}}i.setClearColor(d,f),i.setRenderTarget(null),t.dispose(),l.forEach(e=>e.dispose()),e.cards=j}let re=new Float32Array(P.length*12),z=new Float32Array(P.length*8),B=new Float32Array(P.length*16),ie=new Uint16Array(P.length*6);P.forEach((e,t)=>{let[n,r,i]=e.b;[[-n,r,0,0],[n,r,1,0],[n,i,1,1],[-n,i,0,1]].forEach(([n,r,i,a],o)=>{re.set([n,r,0],(t*4+o)*3),z.set([i/32,a/32],(t*4+o)*2),B.set([e.l,e.sides,e.tree?-e.b[0]:e.b[0],e.sway*255],(t*4+o)*4)}),ie.set([0,1,2,0,2,3].map(e=>e+t*4),t*6)});let ae={position:new ta(re,3),aT:new ta(z,2),aA:new ta(B,4),aN:new ta(new Float32Array(P.length*16),4)},oe=new ta(ie,1),V=(e,t)=>{let n=new nd;for(let e in ae)n.setAttribute(e,ae[e]);return n.setIndex(oe),n.setDrawRange(e*6,6),L(n,t)},se={},ce=(e,t,n,r)=>se[`m${e}${t}${n}${r}`]??=oy(e?`scan`:`leaf`,sb,lb,{uniforms:e?I:F,defines:{...e&&{SCAN:``},...t&&{GROUND:``},...n&&{DRAPE:``},...r&&{NMAP:``}},...ee}),le=(e,t,n)=>se[`d${e}${t}${n}`]??=oy(`dLeaf`,sb,cb,{uniforms:e?I:F,defines:{DEPTH:``,...e&&{SCAN:``},...t&&{GROUND:``},...n&&{DRAPE:``}},colorWrite:!1,...ee}),ue=(e,t)=>se[`c${e}${t}`]??=oy(`card`,ub,pb,{uniforms:{...F,uCardC:{value:j[e].c.texture},uCardN:{value:j[e].m.texture}},defines:{...t&&{BILL:``,SWAY:``}},...ee}),de=(e,t)=>se[`cd${e}${t}`]??=oy(`dCard`,ub,fb,{uniforms:{...F,uCardC:{value:j[e].c.texture}},defines:{DEPTH:``,...t&&{BILL:``,SWAY:``}},colorWrite:!1,...ee}),fe=new rr,pe=(e,t,n,r=0)=>{let i=new _s(e.g,t);return i.frustumCulled=!1,i.renderOrder=r,n.add(i),e.o=i,e};for(let e of k){let n=+e.n.startsWith(`x_`),r=+e.ground,i=+/^(vine|fallen)/.test(e.n),a=e.lods.length-1,o=t=>typeof t==`string`?l.far[e.n][+t[3]]:e.lods[Math.min(t,a)];e.small=s6.test(e.n),e.lv=[];let s=new Set;for(let[a,c]of e.p.at){let l=o(a);s.has(l)?e.lv[e.lv.length-1].d=c:(s.add(l),e.lv.push({d:c,tris:l[3]/3,e:pe(ne(l,e.cnt),ce(n,r,i,+(n||e.lv.length<1)),t,e.lv.length-4)}))}e.p.strip&&e.lv.push({d:1e9,tris:24,e:pe(ne(l.far[e.n][1],e.cnt),ue(1,0),t,1)}),e.card&&e.lv.push({d:1e9,tris:2,e:pe(V(e.card.at,e.cnt),ue(e.card.set,1),t,2)}),e.lv[e.lv.length-1].d=1e9,e.sh=[0,1,2].map(t=>{let a=e.p.strip?pe(ne(l.far[e.n][1],e.cnt),de(1,0),fe):e.card&&e.n!==`crown`?pe(V(e.card.at,e.cnt),de(e.card.set,1),fe):pe(ne(o(e.p.at[e.p.at.length-1][0]),e.cnt),le(n,r,i),fe);return a.o.userData.c=t,a}),e.main=e.lv.map(e=>e.e)}for(let e of k)e.sh=e.sh.map(e=>[e]);let me=new oc,he=new U,ge=new R,_e=(e,t,n=0,r=1)=>{let i=e.g.instanceCount++*4,a=e.a.array,o=e.b.array;a[i]=O[t],a[i+1]=O[t+1],a[i+2]=O[t+2],a[i+3]=O[t+3]*r,o[i]=O[t+4]+n*n6,o[i+1]=O[t+5],o[i+2]=O[t+6],o[i+3]=O[t+7]},tt=e=>{let t=e.g.instanceCount;if(e.o.visible=t>0,t)for(let n of[e.a,e.b])n.clearUpdateRanges(),n.addUpdateRange(0,t*4),n.needsUpdate=!0},rt=new Float64Array(20),it=new h3(O,k),at=it.of,ot=new a6(O),st=t=>{let n=e.lod??1;ge.copy(t.position),me.setFromProjectionMatrix(he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let r=0;for(let e=0;e<5;e++){let t=me.planes[e];rt[e*4]=t.normal.x,rt[e*4+1]=t.normal.y,rt[e*4+2]=t.normal.z,rt[e*4+3]=t.constant}let i=it.look(rt);ot.begin(ge,e.time,e.post?.cut);for(let e of k){for(let t of e.lv)t.e.g.instanceCount=0;let t=e.small?.0047:.0088,a=e.R,o=e.lv,s=Math.min(a/t,e.p.max??1e9),c=s**2,l=e=>{let t=0;for(;e>o[t].d;)t++;return t};for(let t=0,u=e.off*9;t<e.cnt;t++,u+=9){let d=i[at[e.off+t]];if(!d)continue;let f=O[u+3],p=O[u],m=O[u+1],h=O[u+2],g=p-ge.x,_=m-ge.y,v=h-ge.z,y=g*g+_*_+v*v;if(y>c*f*f)continue;let b=-(a*f+.3),x=!0;if(d<2)for(let e=0;e<20&&x;e+=4)x=rt[e]*p+rt[e+1]*m+rt[e+2]*h+rt[e+3]>b;if(!x)continue;let S=Math.sqrt(y)/(Math.max(.6,Math.min(f,1.6))*n),C=ot.pick(e.off+t,l(S),S,l),w=(s*f/Math.sqrt(y)-1)*50;if(r+=o[C].tris,ot.in){let n=ot.old[e.off+t];_e(o[C].e,u,ot.in),_e(o[n].e,u,ot.out),r+=o[n].tris}else _e(o[C].e,u,w<15?1+Math.floor(w):0)}for(let e of o)tt(e.e)}for(let e of ht){for(let t of e.lv)t.g.instanceCount=0;for(let t of e.L){let n=Math.hypot(t[0]-ge.x,t[2]-ge.z),r=Math.max(t[3],t[4],t[5])*1.2,i=!0;for(let e=0;e<20&&i;e+=4)i=rt[e]*t[0]+rt[e+1]*t[1]+rt[e+2]*t[2]+rt[e+3]>-r;i&&gt(e.lv[n-r<5?0:n<40?1:2],t)}e.lv.forEach(tt)}pt(),r+=e.tiles?.(ge,me.planes)??0,e.tris=r},ct=(e,t)=>{let n=t.elements,r=Math.hypot(n[0],n[4],n[8]),i=Math.hypot(n[1],n[5],n[9]);for(let t of k){let a=t.sh[e][0];if(a.g.instanceCount=0,!(e&&(t.small||t.ground||t.n===`crown`||/^(vine|hang|loop|climber)/.test(t.n))))for(let o=0,s=t.off*9;o<t.cnt;o++,s+=9){let o=t.R*O[s+3];if(o<gb[e])continue;let c=O[s],l=O[s+1],u=O[s+2],d=n[0]*c+n[4]*l+n[8]*u+n[12];if(Math.abs(d)>1+o*r)continue;let f=n[1]*c+n[5]*l+n[9]*u+n[13];if(Math.abs(f)>1+o*i)continue;let p=n[2]*c+n[6]*l+n[10]*u+n[14];if(Math.abs(p)>1.05)continue;let m=Math.hypot(c-ge.x,u-ge.z),h=Math.min(1,t.small?(9-m)/3:1,o<.6?(26-m)/7:1);h>.05&&_e(a,s,0,h)}tt(a)}},lt=oy(`bark`,e8,`#define SHN 3
`+p6,{defines:{TRUNK:``},uniforms:{...F,uBarkC:{value:f},uBarkN:{value:p}}}),ut=oy(`dTrunk`,e8,`void main() { oCol = vec4(1.); }`,{defines:{TRUNK:``,DEPTH:``},uniforms:F,colorWrite:!1,...ee}),W=e=>(e.a.array.set([0,0,0,1]),e.b.array.set([0,0,0,.5]),e.g.instanceCount=1,e);W(pe(ne(l.far.trunks[0],1),ut,fe));let dt=[l.mesh.trunks[0],l.far.trunks[0]].map(e=>{let n=W(pe(ne(e,1),lt,t,-5));return n.all=n.g.index.array,n.g.setIndex(new ta(n.all.slice(),1).setUsage(v)),n}),ft=null,pt=()=>{let t=l.trunk.map(t=>Math.hypot(t[0]-ge.x,t[1]-ge.z)<15*(e.lod??1)),n=t.map(Number).join(``);n!==ft&&(ft=n,dt.forEach((e,n)=>{let r=e.g.index,i=0;l.trunk.forEach((a,o)=>{if(t[o]!==(n===0))return;let s=a[2+2*n],c=a[3+2*n];r.array.set(e.all.subarray(s,s+c),i),i+=c}),e.g.setDrawRange(0,i),r.clearUpdateRanges(),r.addUpdateRange(0,i),r.needsUpdate=!0,e.o.visible=i>0}))},G={...F,uRockA:{value:m},uRockAN:{value:h},uRockB:{value:g},uRockBN:{value:_},uLmR:{value:e.light.rocks}},mt={ROCKS:n.world.boulders.length.toFixed(1)},K=oy(`rock`,h6,`#define SHN 3
`+g6,{uniforms:G,defines:mt}),q=oy(`dRock`,h6,`void main() { oCol = vec4(1.); }`,{uniforms:G,defines:{...mt,DEPTH:``},colorWrite:!1,...ee}),ht=[],gt=(e,t)=>{let n=e.g.instanceCount++*4;e.a.array.set([t[0],t[1],t[2],t.i],n),e.b.array.set([t[3],t[4],t[5],t[6]],n)};n.world.boulders.forEach((e,t)=>{e.i=t});for(let e=0;e<6;e++){let r=n.world.boulders.filter(t=>t[7]===e);if(!r.length)continue;let i=[...l.mesh[`rock`+e],l.far[`rock`+e][0]];ht.push({L:r,lv:i.map(e=>pe(ne(e,r.length,`iC`),K,t,-6))});for(let e of[0,1,2]){let t=pe(ne(i[e?2:1],r.length,`iC`),q,fe);r.forEach(e=>gt(t,e)),t.o.userData.c=e,tt(t)}}return eb(t,y,b,2,12),{swap:ot,solids:A,shadow:fe,cull:st,cullShadow:ct,lightVP:F.uLightVP,kinds:k,inst:O}}var e8=ey+ib+`out vec3 vW, vN; out vec2 vT; flat out float vLay; out vec4 vX;
void main() { vW = iA.xyz + position; vN = aN.xyz; vW = wind(vW, iA.xyz, aB.y / 255., 0., 1., vN); vT = aT * 32.; vLay = 0.; vX = vec4(iB.w, aB.w / 255., aN.w * .5 + .5, 0.);
  #ifdef DEPTH
  gl_Position = uLightVP * vec4(vW, 1.);
  #else
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  #endif
}`,t8=[0,1,0,2],n8=.24,r8=class{constructor(e,t){let{q:n}=e,r=n.sh1,i=r/2,o=this.W=n.slice?2*r:r;this.app=e,this.p=t,this.n=0,this.w=r,this.job=null,this.k=0;let s=new fc(o,r,a),c=this.rt=new et(o,r,{format:d,depthTexture:s,minFilter:el,magFilter:el});s.minFilter=s.magFilter=el,n.lite&&(s.compareFunction=515,s.minFilter=s.magFilter=J),c.scissorTest=!0,Z.uSh.value=s,this.c=[{at:[0,i,i,i],hw:10,lo:-4,hi:13,dep:150,m:Z.uShM0,e:Z.uShE0},{at:[i,i,i,i],hw:34,lo:-8,hi:24,dep:220,m:Z.uShM1,e:Z.uShE1},{at:[0,0,r,i],hw:130,lo:-18,hi:52,dep:340,m:Z.uShM2,e:Z.uShE2}],this.c.forEach((e,t)=>{e.i=t,e.side=0,e.next=new U,e.e.value.set(e.hw*2,e.hi-e.lo,e.dep*2),e.cam=new td(-e.hw,e.hw,e.hi,e.lo,0,e.dep*2),this.show(e)}),this.R=new R(0,1,0).cross(Z.uSun.value).normalize(),this.Up=Z.uSun.value.clone().cross(this.R).normalize(),this.o=new R,this.last=new R(1e9,0,0)}show(e){let[t,n,r,i]=e.at;Z.uShA.value[e.i].set((t+e.side*this.w)/this.W,n/this.w,r/this.W,i/this.w)}start(e,t){let{app:n,p:r}=this,i=n.r,a=Z.uSun.value,o=e.i,s=n.camera.position,c=n.camera.getWorldDirection(this.o),l=e.hw*[.45,.5,.25][o],u=new R(s.x+c.x*l,0,s.z+c.z*l);e.look=(e.look??new R).copy(c),e.fov=n.camera.fov;let d=u.dot(this.R),f=u.dot(this.Up),p=u.dot(a),m=e.hw*2/e.at[2]*8,h=(e.hi-e.lo)/e.at[3]*8;d=Math.round(d/m)*m,f=Math.round(f/h)*h,e.cam.position.copy(this.R).multiplyScalar(d).addScaledVector(this.Up,f).addScaledVector(a,Math.round(p/4)*4+e.dep*.9),e.cam.up.copy(this.Up),e.cam.lookAt(this.o.copy(e.cam.position).sub(a)),e.cam.updateMatrixWorld(),e.next.multiplyMatrices(e.cam.projectionMatrix,e.cam.matrixWorldInverse),r.cullShadow(o,e.next,t6(n.camera,n8,this.P??=new Float64Array(20))),n.huts?.cullShadow(e.next);let g=r.shadow.children.filter(e=>(e.userData.c===void 0||e.userData.c===o)&&!e.userData.off&&e.geometry.instanceCount>0);this.job={c:e,side:t,list:g,at:0},this.aim(),i.clear(!0,!0,!1)}aim(){let{c:e,side:t}=this.job,[n,r,i,a]=e.at,o=this.app.r;this.rt.viewport.set(n+t*this.w,r,i,a),this.rt.scissor.copy(this.rt.viewport),o.setRenderTarget(this.rt)}run(e){let t=this.job,{p:n,app:r}=this;for(let e of n.shadow.children)e.visible=!1;n.lightVP.value.copy(t.c.next);let i=0;for(;t.at<t.list.length&&i<e;){let e=t.list[t.at++],n=e.geometry;e.visible=!0,i+=n.instanceCount*Math.min(n.drawRange.count,n.index.count)/3+1200}return i&&(this.aim(),r.r.render(n.shadow,t.c.cam)),t.at<t.list.length?!1:(t.c.m.value.copy(t.c.next),t.c.side=t.side,this.show(t.c),this.job=null,!0)}update(){let{app:e,c:t}=this,n=e.q;this.n++;let r=this.last.distanceToSquared(e.camera.position)>9||this.n<=2;if(this.last.copy(e.camera.position),n.slice){if(r){for(let e of t)this.start(e,e.side),this.run(1e12);return}if(!this.job){let e=t[t8[this.k++%4]];this.start(e,1-e.side)}this.run(n.slice);return}let i=e.camera.getWorldDirection(this.v??=new R);for(let n of t)!r&&n.i!==t8[this.n%4]&&n.fov===e.camera.fov&&i.dot(n.look)>Math.cos(n8*.8)||(this.start(n,0),this.run(1e12))}},i8={Performance:{lite:!0,gridN:80,sandLevels:8,waterLevels:12,grid0:.08,msaa:0,maxScale:.6,minScale:.42,out:208e4,goal:17.7,aniso:4,sh1:2048,slice:9e4,taps:2,simCell:.28,ssr:12,foot:1024,veg:.5},Low:{gridN:128,sandLevels:8,waterLevels:12,grid0:.05,msaa:2,maxScale:.75,sh0:1024,sh1:2048,taps:6,simCell:.26,ssr:12,foot:1024,veg:.5},Medium:{gridN:192,sandLevels:8,waterLevels:12,grid0:.036,msaa:4,maxScale:1,sh0:1536,sh1:3072,taps:9,simCell:.2,ssr:20,foot:1536,veg:.8},High:{gridN:256,sandLevels:8,waterLevels:12,grid0:.028,msaa:4,maxScale:1,sh0:2048,sh1:4096,taps:13,simCell:.16,ssr:28,foot:2048,veg:1,hq:!0}},a8=e=>document.querySelector(e),o8=new URLSearchParams(location.search),s8=a8(`#c`),c8=!1,l8=e=>{let t=a8(`#err`);t.style.display=`grid`,c8||(t.textContent=e),c8=!0,window.__loading?.away()};addEventListener(`error`,e=>{window.__ready||l8(`The beach could not start: `+e.message)}),matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches&&l8(`This beach is made for a computer with a mouse and a keyboard. Please open the link there.`),addEventListener(`unhandledrejection`,e=>l8(`The beach could not load: `+(e.reason?.message||e.reason)));var u8=(e,t)=>{try{if(t===void 0)return localStorage.getItem(`cove.`+e);localStorage.setItem(`cove.`+e,t)}catch{return null}},d8=new gv({canvas:s8,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});d8.autoClear=!1,d8.info.autoReset=!1,d8.outputColorSpace=h,d8.toneMapping=0;var f8=d8.getContext(),p8=f8.getExtension(`WEBGL_debug_renderer_info`),m8=p8?f8.getParameter(p8.UNMASKED_RENDERER_WEBGL):f8.getParameter(f8.RENDERER),h8=/Intel(?!.*Arc\(TM\) [AB]\d)|Radeon\(TM\) (Graphics|Vega|\d{3}M)|Radeon (Graphics|Vega \d+ Graphics|\d{3}M)|Adreno|SwiftShader|Basic Render/i.test(m8),g8=o8.has(`q`)?o8.get(`q`)===`Performance`:(u8(`perf`)??(h8?`1`:`0`))===`1`,_8=o8.get(`q`)||u8(`q`)||`High`,ex=g8?i8.Performance:i8[_8]||i8.High;f8.getExtension(`EXT_texture_compression_bptc`)&&f8.getExtension(`EXT_texture_compression_rgtc`)&&f8.getExtension(`OES_texture_float_linear`)&&f8.getExtension(`EXT_color_buffer_float`)||l8(`This browser or graphics chip cannot show the beach. Please try Chrome, Edge or Firefox on a desktop or laptop computer. Graphics chip: `+m8);var tx=new rr,nx=new rr,rx=new ed(50,1,.08,14e3);tx.matrixWorldAutoUpdate=!0,g8&&sy(`LITE`,!0),a2(ex.aniso??16);var ix=new f4(d8);ix.lite=ex.lite;var ax=new g4(d8,ix,ex);ex.lite&&function(e){let t=new et(256,256,{format:d,minFilter:J,magFilter:J,wrapS:1e3,wrapT:1e3,depthBuffer:!1});e.run(e.mat(`float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } void main() { vec2 i = floor(gl_FragCoord.xy); i -= 256. * step(128., i); oCol = vec4(h21(i)); }`),t),Z.uNz.value=t.texture}(ix);var ox=null,sx=null,cx=+o8.get(`scale`)||ex.maxScale,lx=0,ux=0;function dx(){lx=innerWidth,ux=innerHeight;let e=Math.min(devicePixelRatio,1.5,Math.sqrt((a5.weak?11e5:ex.out??1e9)/(lx*ux))),t=Math.max(2,Math.round(lx*e)),n=Math.max(2,Math.round(ux*e));d8.setSize(t,n,!1),rx.aspect=lx/ux,fx(),hx()}var Q={fov:74,body:!0,bfov:100,blur:.3,ev:0,auto:!0,grain:.35,tex:.35,lens:.35,shake:.15,rays:1,aniso:ex.aniso??16};function fx(){let e=(Q.body?Q.bfov:Q.fov)*Math.PI/180;rx.fov=Math.min(100,2*Math.atan(Math.tan(e/2)/(16/9))*180/Math.PI),rx.updateProjectionMatrix(),Z.uSkyLod.value=px()}var px=()=>Math.max(0,Math.log2((Z.uSky.value?.image.width??8192)/360/(Math.max(2,d8.domElement.height*cx)/rx.fov)));function mx(){let e=ax.o;if(Object.assign(e,{blur:Q.blur,ev:Q.ev,auto:Q.auto,vol:Q.rays,lens:Q.body?Q.lens:0,grain:Q.body?Q.grain:0,tex:Q.body?Q.tex:0,ca:+!!Q.body,soft:Q.body?.28:0}),$.player){let e=$.player;e.body!==Q.body&&(e.body=Q.body,e.settle()),e.shake=Q.shake}fx(),ax.cut=!0}function hx(){let e=d8.domElement.width,t=d8.domElement.height,n=Math.max(2,Math.round(e*cx)),r=Math.max(2,Math.round(t*cx));for(let e of[ox,sx])e?.depthTexture.dispose(),e?.dispose();let i=()=>new et(n,r,{type:ex.lite?35899:s,format:ex.lite?1022:c,samples:ex.msaa,depthTexture:new fc(n,r,o),minFilter:J,magFilter:J});ox=i(),(sx=ex.msaa?null:i())&&(d8.initRenderTarget(ox),d8.initRenderTarget(sx)),ax.size(n,r,lx,ux,e,t),Z.uSkyLod.value=px(),Z.uRes.value.set(n,r)}var $={post:ax,S:Q,apply:mx,scale:()=>cx,r:d8,gl:f8,scene:tx,water:nx,camera:rx,U:Z,q:ex,fs:ix,rt:()=>ox,opaque:()=>sx??ox,time:0,updaters:[],pre:[],caps:{gpuName:m8}},gx=async e=>{if((window.__marks??=[]).push([e,Date.now()]),!window.__loading||o8.has(`ui0`)||document.hidden)return 0;let t=performance.now(),n=f8.fenceSync(f8.SYNC_GPU_COMMANDS_COMPLETE,0);f8.flush();do await new Promise(e=>setTimeout(e,4));while(!document.hidden&&f8.clientWaitSync(n,0,0)===f8.TIMEOUT_EXPIRED);return f8.deleteSync(n),performance.now()-t},_x=async()=>{for(let e of i2())d8.initTexture(e),await gx(`upload`)};async function e5(){await gx(`compile`);let e=sx??ox;d8.setRenderTarget(e),await Promise.all([tx,nx,$.plants.shadow].map(e=>d8.compileAsync(e,rx))),await gx(`draw`);for(let e of[tx,nx,$.plants.shadow])e.traverse(e=>{e.isMesh&&(e.visible=!0,e.geometry.instanceCount===0&&(e.geometry.instanceCount=1))});let t=async(e,t,n,r)=>{let i=[],a=n;window.__loading&&!o8.has(`ui0`)&&(n=2),e.traverse(e=>{e.isMesh&&i.push(e)});for(let e of i)e.visible=!1;for(let o=0;o<i.length;){let s=i.slice(o,o+n);o+=n;for(let e of s)e.visible=!0;d8.setRenderTarget(t),d8.render(e,rx);for(let e of s)e.visible=!1;let c=await gx(r+` `+s[0].material.name);n=c<14?Math.min(a,n*2):c>30?Math.max(1,n>>1):n}for(let e of i)e.visible=!0};rx.updateMatrixWorld(),await t($.plants.shadow,$.shadows.rt,64,`first shadow`),d8.setRenderTarget(e),d8.clear(!0,!0,!1),await t(tx,e,64,`first scene`),await t(nx,ox,1,`first water`);for(let e=0;e<3;e++)$.frame(1e-6),await gx(`first frame`);ax.n=0,ax.cut=!0}var t5=(e,t)=>{let n=e=>d8.properties.get(e).__webglFramebuffer,r=d8.state;r.bindFramebuffer(f8.READ_FRAMEBUFFER,n(e)),r.bindFramebuffer(f8.DRAW_FRAMEBUFFER,n(t)),f8.disable(f8.SCISSOR_TEST),f8.blitFramebuffer(0,0,e.width,e.height,0,0,t.width,t.height,f8.COLOR_BUFFER_BIT|f8.DEPTH_BUFFER_BIT,f8.NEAREST),r.bindFramebuffer(f8.READ_FRAMEBUFFER,null),r.bindFramebuffer(f8.DRAW_FRAMEBUFFER,null)};$.frame=e=>{$.time+=e,Z.uTime.value=$.time;for(let t of $.updaters)t(e);rx.updateMatrixWorld(),Z.uDrift.value=$.time*13e-5,Z.uGust.value=.88+.26*Math.sin($.time*.37)+.18*Math.sin($.time*.83+1.1),rx.updateProjectionMatrix(),ax.cut||=$.player.cut,$.player.cut=!1,Z.uCam.value.copy(rx.position),d8.info.reset();for(let t of $.pre)t(e);ax.jitter(rx,ox.width,ox.height),$.skyM.material.uniforms.uInvVP.value.copy(ax.inv);let t=sx??ox;d8.setRenderTarget(t),d8.clear(!0,!0,!1),d8.render(tx,rx);let n=t;$.seaSeen!==!1&&(sx&&t5(sx,ox),n=ox,d8.setRenderTarget(ox),d8.render(nx,rx)),ax.render(n,e,rx)};var n5=0,r5=[];function i5(e){requestAnimationFrame(i5);let t=Math.min((e-n5)/1e3,.1);n5=e,t<=0||(r5.push(t*1e3),r5.length>240&&r5.shift(),$.player.update(t),$.frame(t),function(e,t){if(!a5.on||document.hidden||t>90&&!g8)return;if(e<a5.hold){a5.n=a5.sum=0;return}if(a5.n++,a5.sum+=t,a5.n<40)return;let n=a5.sum/a5.n;a5.n=a5.sum=0,a5.next||=e+a5.wait;let r=t=>{cx=t,hx(),a5.hold=e+700},i=ex.goal??17.6,a=ex.minScale??.5;n>i&&cx>a?(e-a5.up<5e3&&(a5.wait=Math.min(a5.wait*2,12e4)),a5.next=e+a5.wait,r(Math.max(a,cx*Math.max(.8,Math.min(.94,Math.sqrt((i-1.6)/n)))))):g8&&!a5.weak&&n>i*1.2?(a5.weak=!0,$.lod=.65,dx(),a5.hold=e+1500):n<i-.5&&cx<ex.maxScale&&e>a5.next&&(a5.up=e,a5.next=e+a5.wait,r(Math.min(ex.maxScale,cx*1.15)))}(e,t*1e3))}var a5={on:!o8.has(`scale`)&&u8(`adapt`)!==`0`,n:0,sum:0,hold:3e3,next:0,wait:3500,up:0,weak:!1};c8||async function(){let e=a8(`#msg`),t=e=>(e/1e6).toFixed(0),n=(t,n)=>{e.textContent=t,window.__loading?.progress(t,n)};(function(e,t){if(fy=e,!uy)return;let n=0,r=Object.keys(uy).flatMap(hy).reduce((e,t)=>e+t[1],0);py=e=>t(n+=e,r);for(let e in uy)dy.set(e,gy(e))})(g8,(e,r)=>{e<r?n(`Loading the beach… ${t(e)} of ${t(r)} MB`,.85*e/r):n(`Setting up the scene…`,.9)});let[r,i,a,l,u,f,p,m,h,g,_,v]=await Promise.all([c2(),e2(`sky.json`),o2(`sky.gct`,{aniso:1}),_y(`env.bin`),o2(`lump_n.gct`,{aniso:16}),o2(`lump_s.gct`,{aniso:16}),_y(`lump_h.bin`),o2(`grain_c.gct`),o2(`grain_n.gct`),o2(`litter_c.gct`),o2(`foam.gct`),_y(`skyc.bin`)]);a.wrapT=go;let[y,b,x]=i.env,S=new tt(new Uint16Array(l),y,b,x);Object.assign(S,{type:s,format:c,minFilter:J,magFilter:J,wrapS:1e3,needsUpdate:!0}),Z.uSun.value.fromArray(i.sunDir),Z.uSunE.value.fromArray(i.sunE),Z.uSky.value=a,Z.uSkyC.value=s2(new Uint16Array(v),...i.clear,c,s),Z.uSkyC.value.wrapS=1e3,Z.uGlow.value.fromArray(i.glow).multiply(new R(.6,.5,.36));{let e=r.world,t=[];for(let n of e.trails)for(let e=0;e<n.length-1;e+=2)t.push(new H(...n[e],...n[Math.min(e+2,n.length-1)]));Z.uTrail.value=t,sy(`TRAILS`,t.length),Z.uClear.value.fromArray(e.clearing),Z.uRill.value=e.rills.map(e=>new L(...e))}Z.uEnv.value=S,Z.uTer.value=r.terTex,Z.uTerH.value=r.heightTex,Z.uTerRect.value.copy(r.rect),Z.uLumpN.value=u,Z.uLumpS.value=f,Z.uLumpH.value=s2(new Uint16Array(p),2048,2048,d,s,{wrap:1e3,mips:!0}),Z.uGrainC.value=m,Z.uGrainN.value=h,Object.assign($,{land:r});let C=function(){let e=new eo;e.setAttribute(`position`,new ta(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new _s(e,oy(`sky`,ey+`uniform mat4 uInvVP; out vec3 vD; void main() { gl_Position = vec4(position.xy, 1., 1.); vec4 a = uInvVP * vec4(position.xy, 1., 1.); vD = a.xyz / a.w - uCam; }`,ey+ty+`in vec3 vD; void main() {
      vec3 d = normalize(vD); vec3 c = d.y > 0. ? skyHi(d, uSkyLod) : envR(vec3(d.x, .012, d.z), .1);
      float a = acos(clamp(dot(d, uSun), -1., 1.)) * 57.29578, r = a / .2665; if (r < 1.1) { float mu = sqrt(max(1. - r * r, 0.)); c += uSunE * 60. * (.4 + .6 * mu) * smoothstep(1.06, .94, r) * vec3(1., .86, .72); }
      if (uGrey > .5) c = vec3(.6); oCol = outC(c); }`,{uniforms:{uInvVP:{value:new U}},depthFunc:3,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=50,t}(),w=function(e,t){let n=oy(`sand`,(e.lite?`#define VERT
`:``)+ey+l2+f2+(e.lite?ty+p2:``)+`out vec3 vW;
  #ifdef LITE
  out vec4 vL0; out vec3 vTr, vIn;
  #endif
  void main() { vec2 p = gridXZ(); vW = vec3(p.x, sandY(p, gCell), p.y);
  #ifdef LITE
  float s = ter(p).g; vL0 = vec4(lumpAmp(p, s), lumpMix(p), s > 15. ? trailD(p) : 9., cloudSh(vW)); hazeTS(vW, vTr, vIn);
  #endif
  gl_Position = gridHidden(p) ? vec4(uintBitsToFloat(0x7fc00000u)) : projectionMatrix * viewMatrix * vec4(vW, 1.); }`,(e.lite?`#define NOCLOUD
#define SHN 3
`:``)+ey+ty+ny+ry+`
  in vec3 vW; flat in vec4 vFiner; uniform sampler2D uLumpN, uLumpS, uGrainC, uGrainN, uFoot, uSimD, uSimF, uCaus, uLitC, uLitN; uniform vec4 uFootRect, uSimRect; uniform vec2 uRill[3];
  #ifdef LITE
  in vec4 vL0; in vec3 vTr, vIn;
  #endif
  ${p2}
  float gLod; float grainH(vec2 p, float gm) { return mix(textureLod(uGrainN, p / 1.6, gLod).b, textureLod(uGrainN, mat2(.8, .6, -.6, .8) * p / 1.27 + .37, gLod).b, gm); }
  void main() {
    ${u2}
    vec2 p = vW.xz; vec4 T = ter(p); float s = T.g, dist = length(vW - uCam); vec3 V = (uCam - vW) / dist;
    #ifdef LITE
    // one of the two blended layers per pixel, averaged over time
    float rn0 = ign(gl_FragCoord.xy + 17.), a = vL0.x; bool l1 = rn0 < vL0.y; vec2 uo = l1 ? LOFF : vec2(0.), u0 = (p + uo) / LUMP, dx = dFdx(p) / LUMP, dy = dFdy(p) / LUMP, ln = textureGrad(uLumpN, u0, dx, dy).rg * 2. - 1., ls = textureGrad(uLumpS, u0, dx, dy).rg;
    float px = max(length(dx), length(dy)) * LUMP, mic = 1., gm = smoothstep(.3, .7, vn(p * .83)); const mat2 GM = mat2(.8, .6, -.6, .8); bool g1_ = fract(rn0 * 7.13) < gm; vec2 gu = g1_ ? GM * p / 1.27 + .37 : p / 1.6, gx = g1_ ? GM * dFdx(p) / 1.27 : dFdx(p) / 1.6, gy = g1_ ? GM * dFdy(p) / 1.27 : dFdy(p) / 1.6;
    vec4 gc = px < .09 ? textureGrad(uGrainC, gu, gx, gy) : vec4(.5); vec2 gn = vec2(0.); if (px < .02) { gn = textureGrad(uGrainN, gu, gx, gy).rg - .5; if (g1_) gn = gn * GM; }
    #else
    float a = lumpAmp(p, s), mx = lumpMix(p); vec2 u0 = p / LUMP, u1 = (p + LOFF) / LUMP, dx = dFdx(u0), dy = dFdy(u0);
    vec2 ln = mix(textureGrad(uLumpN, u0, dx, dy).rg, textureGrad(uLumpN, u1, dx, dy).rg, mx) * 2. - 1.;
    vec2 ls = mix(textureGrad(uLumpS, u0, dx, dy).rg, textureGrad(uLumpS, u1, dx, dy).rg, mx);
    float px = max(length(dx), length(dy)) * LUMP;             // ground covered by one pixel, metres
    // fine grain, two rotated layers so the scan never lines up with itself
    vec2 g0 = p / 1.6, g1 = mat2(.8, .6, -.6, .8) * p / 1.27 + .37; float gm = smoothstep(.3, .7, vn(p * .83));
    // near the camera the grains get real depth: the view ray is followed down through 9 mm of relief
    float pomK = smoothstep(.0042, .0016, px) * smoothstep(.04, .2, V.y), mic = 1.; vec2 po = vec2(0.);
    if (pomK > .01) { gLod = max(log2(px / 1.6 * float(textureSize(uGrainN, 0).x)), 0.); const float Hm = .009; vec2 st = -V.xz / max(V.y, .22) * Hm * pomK / 10.; float r = 1., hh = grainH(p, gm), ph = hh; for (int i = 0; i < 10 && hh < r; i++) { ph = hh - r; r -= .1; po += st; hh = grainH(p + po, gm); } float d1 = hh - r; if (d1 > 0. && ph < 0.) po -= st * d1 / (d1 - ph); hh = grainH(p + po, gm); vec2 sd_ = normalize(uSun.xz); float bl = 0.; for (int i = 1; i < 5; i++) { float q = .0022 * float(i * i); bl = max(bl, (grainH(p + po + sd_ * q, gm) - hh) * Hm / q); } mic = mix(1., 1. - .55 * smoothstep(.10, .42, bl), pomK); vec2 pg = p + po; g0 = pg / 1.6; g1 = mat2(.8, .6, -.6, .8) * pg / 1.27 + .37; }
    vec2 gx = dFdx(p / 1.6), gy = dFdy(p / 1.6), hx = mat2(.8, .6, -.6, .8) * dFdx(p / 1.27), hy = mat2(.8, .6, -.6, .8) * dFdy(p / 1.27); vec4 gc = mix(textureGrad(uGrainC, g0, gx, gy), textureGrad(uGrainC, g1, hx, hy), gm); vec2 gn = mix(textureGrad(uGrainN, g0, gx, gy).rg - .5, (textureGrad(uGrainN, g1, hx, hy).rg - .5) * mat2(.8, .6, -.6, .8), gm);
    #endif
    // ---- water state
    vec2 su = (p - uSimRect.xy) * uSimRect.zw; float inSim = step(0., su.x) * step(0., su.y) * step(su.x, 1.) * step(su.y, 1.);
    vec4 D = texture(uSimD, su);
    float depth = inSim > .5 ? max(D.r - vW.y, 0.) * step(.0005, D.a) : max(-vW.y, 0.);
    float damp = 1. - smoothstep(5.2, 7.4, s + 1.5 * (vn(p * .45) - .5) + .6 * (vn(p * 2.1) - .5)); // moist sand below the last high wash
    
    #ifdef LITE
    float wb = s < 12. ? wetAt(uSimF, p, uSimRect) : 0.;
    #else
    float wb = wetAt(uSimF, p, uSimRect);
    #endif
    float wet = max(inSim * max(wb, step(.0016, D.a)), damp * .62); if (inSim < .5) wet = max(wet, 1. - smoothstep(1., 4., s)); wet = max(wet, sat(depth * 60.));
    // little channels where rain water seeps out of the beach
    float rl = 0.; if (s > 1. && s < 24.) for (int i = 0; i < 3; i++) { vec2 q = uRill[i]; float d = abs(p.x - (q.x + 1.1 * sin(s * .42 + q.y) + .45 * sin(s * 1.15 + 2. * q.y))) / (.26 + .035 * max(20. - s, 0.)); rl = max(rl, smoothstep(1.25, .35, d + .35 * (vn(p * 5.) - .5)) * smoothstep(23., 17., s)); } wet = max(wet, rl * .82);
    
    #ifdef LITE
    #define trailD(p) vL0.z
    #endif
    float td = s > 17. ? trailD(p) + .7 * (vn(p * 1.1) - .5) + .3 * (vn(p * 4.1 + 3.) - .5) : 9., path_ = smoothstep(1.15, .25, td) * smoothstep(20., 27., s), edge_ = smoothstep(2.6, 1., td) * smoothstep(21., 27., s);
    // ---- surface direction
    vec2 foot = vec2(0.); float fh = 0.; vec2 fu = (p - uFootRect.xy) * uFootRect.zw; bool inF = all(greaterThan(fu, vec2(.003))) && all(lessThan(fu, vec2(.997)));
    float fvis = 1.;
    if (inF) { vec2 e = 1. / vec2(textureSize(uFoot, 0)); fh = texture(uFoot, fu).r; foot = vec2(texture(uFoot, fu + vec2(e.x, 0)).r - texture(uFoot, fu - vec2(e.x, 0)).r, texture(uFoot, fu + vec2(0, e.y)).r - texture(uFoot, fu - vec2(0, e.y)).r) * .5 / (e / uFootRect.zw);
      if (px < .05) { vec2 h = normalize(uSun.xz); float t = -1.; for (int i = 1; i < FV; i++) { float r = .018 * float(i) * (1. + .12 * float(i)) * 8. / float(FV - 1); t = max(t, (texture(uFoot, fu + h * r * uFootRect.zw).r - fh) / r); } fvis = smoothstep(.17, .11, t); } }
    vec2 rip = vec2(0.); float under = sat(depth * 4.);
    if (s < 0.) { float w = p.y * 21. + 3.2 * vn(p * .9) + 2.2 * vn(p * 2.3 + 4.); rip = vec2(.12 * cos(w * .5 + p.x), cos(w)) * .16 * under * smoothstep(.14, .02, px); }
    // ripples blown into the dry sand, in patches
    float rk = smoothstep(.40, .68, vn(p * .17 + 20.) * .75 + vn(p * .6 + 4.) * .25) * smoothstep(8., 12., s) * smoothstep(25., 21., s) * (1. - sat(rl * 2.)) * smoothstep(.045, .012, px) * sat(1. + fh * 60.);
    if (rk > .01) { vec2 wd = vec2(.42, .907); float x = dot(p, wd) * 66. + 5.5 * vn(p * 1.15 + 2.) + 2.6 * vn(p * 3.3 + 8.), am = .75 + .5 * vn(p * 2.1); rip += (wd + .25 * vec2(-wd.y, wd.x) * (vn(p * 1.9) - .5)) * (cos(x) + .38 * cos(2. * x + .7)) * .19 * rk * am; }
    float gk = mix(.55, .30, wet) * smoothstep(.02, .002, px);
    vec2 gr = T.ba + ln * a + gn * gk + foot + rip; vec3 N = normalize(vec3(-gr.x, 1., -gr.y));
    // ---- sunlight with the baked horizon of every lump
    vec2 sh = normalize(uSun.xz); float slopeS = dot(T.ba, sh); // ground rising toward the sun hides it sooner
    float hor = (ls.r - .1) * .7 * a, soft = .018 + min(px * .9, .12); float lv = mix(1., smoothstep(-soft, soft, uSun.y / length(uSun.xz) - slopeS - hor), sat(a * 20.)) * fvis * mic;
    float rnd = ign(gl_FragCoord.xy), shd = sunShadow(vW, N, rnd);
    #ifdef LITE
    shd *= vL0.w;
    #endif
    float  nl = dot(N, uSun), nv = max(dot(N, V), .02);
    float rough = .55 + .3 * smoothstep(.01, .2, px) * a, r2 = rough * rough, A = 1. - .5 * r2 / (r2 + .33), B = .45 * r2 / (r2 + .09);
    float lit = max(nl, 0.); vec3 tl = uSun - N * nl, tv = V - N * nv; float cp = max(dot(normalize(tl), normalize(tv)), 0.); lit *= A + B * cp * sqrt((1. - nl * nl) * (1. - nv * nv)) / max(max(nl, nv), .05);
    // ---- colour
    vec3 dry = vec3(.60, .505, .395) * mix(vec3(1.), gc.rgb * 2., smoothstep(.06, .004, px) * .9 + .1); dry *= .90 + .2 * vn(p * .21 + 9.) + .07 * (vn(p * 3.1) - .5);
    vec3 wetC = vec3(.232, .190, .146) * mix(1., gc.a * 2., .8) * (.88 + .24 * vn(p * .37 + 2.));
    float sw = s + 1.1 * vn(p * .35 + 5.) + .35 * vn(p * 1.1); float ln_ = smoothstep(.93, 1., 1. - abs(fract(sw * .85) - .5) * 2. * .6 - .35 * vn(p * 2.3)) * smoothstep(1.2, 2.5, s) * smoothstep(8., 6.5, s); wetC *= 1. - .22 * ln_; dry *= 1. - .12 * ln_;
    vec3 al = mix(dry, wetC, sat(wet * 1.12));
    float fl = smoothstep(23., 30., s + 5. * (vn(p * .23 + 8.) - .5) + 3. * (vn(p * .6) - .5) + 1.6 * (vn(p * 2.3) - .5)); fl *= 1. - .78 * path_; al = mix(al, al * mix(vec3(.80, .74, .66), vec3(.50, .42, .34), smoothstep(26., 36., s)) * (.86 + .28 * vn(p * 2.9)), max(path_, .6 * fl)); al *= 1. - .22 * edge_ * (1. - path_); // leaf litter under the trees
    if (fl > 0.) { vec3 lc = texture(uLitC, p / 2.1).rgb; vec3 l2 = texture(uLitC, mat2(.6, .8, -.8, .6) * p / 2.7).rgb; lc = mix(lc, l2, smoothstep(.35, .65, vn(p * .7))); lc = mix(vec3(lum(lc)) * vec3(1.12, .98, .80), lc, .45); al = mix(al, lc * .8, fl * smoothstep(.25, .6, lum(lc) * 2.2 + fl * .6)); }
    al = mix(al, vec3(.035, .045, .016), smoothstep(36., 52., s));
    float ao = mix(1., ls.g, a) * sat(1. + fh * 7.) * mix(1., mic, .35);
    // ---- light
    vec3 sky, bnc;
    #ifdef BAKED
      vec2 lu = (p - uLmRect.xy) * uLmRect.zw; sky = texture(uLm, vec3(lu, 0.)).rgb; bnc = texture(uLm, vec3(lu, 1.)).rgb; sky *= mix(vec3(1.), ambientRel(vW + vec3(0, .6, 0), N), .8);
    #else
      sky = envR(N, 1.) * PI * .9; bnc = vec3(0.);
    #endif
    bnc += al * (uSunE * uSun.y * shd + sky) * (1. - ao) * .85; // light passed around inside the hollows
    vec3 direct = uSunE * lit * lv * shd;
    if (depth > 0.) { // light that came through the surface
      vec3 ext = vec3(.40, .062, .046); float c = textureLod(uCaus, p / 7.3 + vec2(.1, .07) * uTime * .0, clamp(3.2 - depth * 3., 0., 3.)).r; c = mix(1., c, smoothstep(.0, .22, depth) * exp(-depth * .35));
      vec3 dw = uSunE * uSun.y * .66 * c * exp(-ext * depth / .74) * (.75 + .5 * sat(N.y)) * shd; direct = mix(direct, dw, sat(depth * 30.)); sky *= mix(vec3(1.), exp(-ext * depth * 1.2) * .93, sat(depth * 20.));
    }
    vec3 c = al / PI * (direct + (sky + bnc * uBounce) * ao);
    if (uGrey > .5) c = vec3(.45) * (.25 + .75 * max(dot(N, normalize(vec3(-.6, .6, -.4))), 0.)) * (s < 0. ? vec3(.7, .8, 1.) : vec3(1.));
    #ifdef LITE
    oCol = outC(c * vTr + vIn);
    #else
    oCol = outC(haze(c, vW));
    #endif
  }`,{defines:{FV:e.lite?5:9},uniforms:{uLitC:{value:null},uLitN:{value:null}}}),r=new _s(d2(e.gridN,e.sandLevels,e.grid0,t.land,(e,n,r)=>Math.hypot(e-t.camera.position.x,n-t.camera.position.z)-r*1.5>35&&Math.max(t.land.height(e-r,n-r),t.land.height(e+r,n-r),t.land.height(e-r,n+r),t.land.height(e+r,n+r))<-3.5),n);return n.uniforms.uGrid={value:new L(e.gridN,e.sandLevels)},r.frustumCulled=!1,r}(ex,$);w.material.uniforms.uLitC.value=g,tx.add(w,C);let T=new c4(rx,r,s8);Object.assign($,{land:r,player:T,skyM:C,sand:w});for(let e of r.world.boulders)T.solids.push([e[0],e[2],Math.max(e[3],e[5])*.86]);for(let e of r.world.palms)T.solids.push([e[0],e[1],.22]);Z.uFoamT.value=_;let E=new i3($,r),D=new o3($),O=new c3($),k=function(e,t){let n=oy(`water`,ey+l2+f2+_4+m3+`uniform sampler2D uRip; out vec3 vW;
#ifdef HQ
out vec3 vLean; uniform sampler2DArray uRipA; vec4 rip2L(vec2 u, float l) { return textureLod(uRipA, vec3(u, 0.), l); }
#else
uniform sampler2D uRip2; vec4 rip2L(vec2 u, float l) { return textureLod(uRip2, u, l); }
#endif
  // open water: every wave also carries the surface to and fro, which pinches the crests and flattens the troughs
  vec3 gerst(vec2 p) {
    vec3 r = vec3(0.);
    #define GW(A, T, TH, PH, Q) { float w = 6.2831853 / T, k = w * w / 9.81; vec2 d = vec2(sin(TH), cos(TH)); float f = dot(p, d) * k - w * uTime + PH; r += vec3(-d * (Q * A * sin(f)), A * cos(f)); }
    GW(.060, 3.1, .42, .3, .95) GW(.042, 2.5, -.50, 1.1, .95) GW(.030, 2.05, .16, 4.4, .9) GW(.022, 1.7, .85, 2.9, .9) GW(.016, 1.4, -.24, 5.2, .9)
    return r;
  }
  void main() {
    vec2 p = gridXZ(), u = (p - uSimRect.xy) * uSimRect.zw; float k = simIn(u), r = length(p - uCam.xz), y = 0.; vec4 T = ter(p); float land_ = T.r;
    float far = smoothstep(420., 90., r); if (k < 1.) y = swell(p).x * far * smoothstep(.1, -1.4, land_);
    vec3 gw = vec3(0.); if (k < 1. && gCell < 3.) { gw = gerst(p) * (1. - k) * smoothstep(3., .8, gCell) * smoothstep(-.6, -2.5, land_); y += gw.z; }
    float h = max(-land_, 0.); if (k > 0.) { vec4 D = simD(u); y = mix(y, D.x, k); h = mix(h, D.w, k); }
    float l = max(log2(gCell / .0143), 0.), rk = smoothstep(.05, .6, h); y += (textureLod(uRip, p / 7.3, l).z * .8 + rip2L(p / 41., max(l - 2.5, 0.)).z) * rk * smoothstep(300., 40., r);
    if (k > 0. && gCell < .5) { float fr = textureLod(uSimF, u, 0.).r; y += k * smoothstep(.15, .9, fr) * (churn(p) - .42) * .17 * smoothstep(.02, .22, h) * smoothstep(.5, .15, gCell); }
    vec2 ln = vec2(0.);
    #ifdef HQ
    { // a wave about to break leans forward; z keeps how much, for the light
      float a = k * LEAN * smoothstep(.08, .45, y) * smoothstep(.12, .5, h) * smoothstep(60., 30., r); vec2 d = normalize(T.ba + vec2(0., 1e-4)); ln = d * a * y; vLean = vec3(ln + gw.xy, a); }
    #endif
    float sy = land_ > -.8 && r < 260. ? sandY(p, gCell) : -50.; y = max(y, sy + .003 + r * .0011);
    y -= r * r / 1.27e7; vW = vec3(p.x + gw.x + ln.x, y, p.y + gw.y + ln.y); gl_Position = gridHidden(p) || (T.g > 16. && r < 300.) ? vec4(uintBitsToFloat(0x7fc00000u)) : projectionMatrix * viewMatrix * vec4(vW, 1.);
  }`,ey+ty+ny+ry+_4+m3+`
  in vec3 vW; flat in vec4 vFiner; uniform sampler2D uRip, uFoamT, uLumpH, uOpaque, uTrees; uniform highp sampler2D uDepth; uniform mat4 uVP, uInvVP2; uniform vec2 uPhase, uNF;
  uniform samplerCube uCube; uniform vec3 uAmbW;
  #ifdef HQ
  in vec3 vLean; uniform sampler2DArray uRipA; vec4 rip2(vec2 u) { return texture(uRipA, vec3(u, 0.)); }
  // glints: small facets that happen to mirror the sun for a moment. pr: how likely that is here. Each cell of the surface draws a new lot every half second or so
  float glint1(vec2 q, float l, float pr) { q = q / exp2(l) + l * 7.3; vec2 i = floor(q), f = fract(q) - .5; float a = h21(i), b = h21(i.yx + 31.7), t = uTime * (1.3 + 1.6 * b) + a * 9.; return step(h21(i + floor(t) * vec2(1.37, 2.11) + 5.), pr) * sin(PI * fract(t)) * smoothstep(.25, .04, dot(f, f)); }
  float glints(vec2 p, float w, float pr) { float l = log2(w), f = floor(l); return mix(glint1(p, f, pr), glint1(mat2(.8, .6, -.6, .8) * p, f + 1., pr), smoothstep(.3, .7, l - f)); }
  #else
  uniform sampler2D uRip2; vec4 rip2(vec2 u) { return texture(uRip2, u); }
  #endif
  uniform mat4 uBoatI; uniform vec4 uBoatB; uniform vec4 uCut[CUTN * 2];
#define CU(i, a) uCut[(i) * 2 + (a) / 4][(a) & 3]
bool inHull(vec3 p) { vec2 d = p.xz - uBoatB.xy; if (dot(d, d) > 9.) return false; vec3 q = (uBoatI * vec4(p, 1.)).xyz; float s = (q.z - uBoatB.z) / uBoatB.w * float(CUTN - 1); if (s < 0. || s >= float(CUTN - 1)) return false; if (q.y <= 0.) return false; int i = int(s); float k = min(7. * sqrt(q.y * 2.), 6.999); int a = int(k); return abs(q.x) < mix(mix(CU(i, a), CU(i, a + 1), k - float(a)), mix(CU(i + 1, a), CU(i + 1, a + 1), k - float(a)), s - float(i)); }
  #ifdef HQ
  #define FOAM vec3(.90, .91, .90)
  #else
  #define FOAM vec3(.74, .76, .76)
  #endif
  vec3 dec(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)), 1e-3) / uExposure; }
  float linZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }
  vec3 wpos(vec2 uv, float d) { vec4 a = uInvVP2 * vec4(vec3(uv, d) * 2. - 1., 1.); return a.xyz / a.w; }
  vec3 mirror(vec3 o, vec3 d, float rough, float rnd) {
    d.y = max(d.y, .012); d = normalize(d); vec3 miss = skyHi(d, max(uSkyLod, log2(1303. * max(rough, 1e-4) * .9)));
    #ifdef CUBE
      vec4 cb = textureLod(uCube, vec3(-d.x, d.y, d.z), clamp(log2(rough * 200.), 0., 6.)); miss = mix(cb.rgb / max(cb.a, .001) * 0. + cb.rgb, miss, cb.a);
    #endif
    float t = .12 + .1 * rnd, pt = 0.; vec3 c = miss; 
    #ifdef LITE
    t = max(.14, distance(o, uCam) * .02) * pow(SSR_G, rnd); // fewer, longer steps that still reach the palms; the gaps are filled in over several frames
    #endif
    for (int i = 0; i < SSR_N; i++) {
      vec3 s = o + d * t; vec4 cp = uVP * vec4(s, 1.); if (cp.w < .05) break; vec2 uv = cp.xy / cp.w * .5 + .5; if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) break;
      float z = textureLod(uDepth, uv, 0.).r, sz = linZ(z), df = cp.w - sz;
      if (z < 1. && df > 0. && df < (t - pt) * 1.6 + .25) {
        float a = pt, b = t; for (int j = 0; j < 5; j++) { float mm_ = (a + b) * .5; cp = uVP * vec4(o + d * mm_, 1.); uv = cp.xy / cp.w * .5 + .5; if (cp.w > linZ(textureLod(uDepth, uv, 0.).r)) b = mm_; else a = mm_; }
        vec2 e = smoothstep(vec2(0.), vec2(.06), uv) * smoothstep(vec2(1.), vec2(.94), uv); return mix(miss, min(dec(textureLod(uOpaque, uv, 0.).rgb), vec3(12.)), e.x * e.y);
      }
      pt = t; t = t * SSR_G + .05;
    }
    return c;
  }
  void main() {
    #ifdef HQ
    ${u2.replace(`vW.xz`,`(vW.xz - vLean.xy)`)}
    #else
    ${u2}
    #endif
    if (inHull(vW)) discard;
    vec2 p = vW.xz;
    #ifdef HQ
    p -= vLean.xy;
    #endif
    vec3 V = uCam - vW; float dist = length(V); V /= dist; vec2 suv = gl_FragCoord.xy / uRes; float rnd = ign(gl_FragCoord.xy);
    vec2 u = (p - uSimRect.xy) * uSimRect.zw; float k = simIn(u); vec4 T = ter(p), D = vec4(0.), F = vec4(0.); vec2 gr = vec2(0.); float h = max(-T.r, 0.);
    if (k < 1.) { vec3 a = swell(p), b = swell(p + vec2(.4, 0)), c = swell(p + vec2(0, .4)); gr = vec2(b.x - a.x, c.x - a.x) / .4 * smoothstep(420., 90., dist) * smoothstep(.1, -1.4, T.r); }
    if (k > 0.) { D = simD(u); F = texture(uSimF, u); gr = mix(gr, D.yz, k); h = mix(h, D.w, k); F.rg *= k; }
    #ifdef HQ
    gr /= max(1. + vLean.z * dot(gr, normalize(T.ba + vec2(0., 1e-4))), .35);
    #endif
    // ---- where there is standing water, and where only a wet film
    float n1 = vn(p * 9.) * .6 + vn(p * 23.) * .4; float wat = smoothstep(.0006, .0045, h + (n1 - .5) * .0045 * smoothstep(0., .004, h));
    float wb = wetAt(uSimF, p, uSimRect); float sheen = k * smoothstep(.46, 1.02, wb + (vn(p * 5.) - .5) * .14); if (k < .01) sheen = wat;
    if (wat < .004 && sheen < .01) discard;
    // ---- ripples; their mips carry the roughness of what is too small to see
    float calm = smoothstep(.03, .5, h) * (1. - .6 * sat(F.r)) * mix(.75, 1.25, vn(p * .045 + uTime * .02)); vec2 q0 = p / 7.3, q1 = mat2(.829, .559, -.559, .829) * p / 41.;
    vec4 r0 = texture(uRip, q0), r1 = rip2(q1); vec2 sl = (r0.xy + (r1.xy * mat2(.829, .559, -.559, .829))) * calm; float var = max(r0.w - dot(r0.xy, r0.xy), 0.) + max(r1.w - dot(r1.xy, r1.xy), 0.); var = var * .5 * calm * calm + 2.5e-5;
    #ifdef HQ
    { // gusts ruffle the sea in patches; between them it lies smooth
      vec2 g = p - uTime * vec2(.35, .8); float cat = smoothstep(.34, .68, vn(g * vec2(.030, .055)) * .6 + vn(g * vec2(.11, .17) + 9.) * .4); vec4 r2 = texture(uRipA, vec3(mat2(.94, .34, -.34, .94) * p / 1.9, 1.)); float c3 = calm * mix(.35, 1.25, cat); sl = sl * mix(.72, 1.18, cat) + (mat2(.94, -.34, .34, .94) * r2.xy) * c3; var = var * mix(.6, 1.35, cat) + max(r2.w - dot(r2.xy, r2.xy), 0.) * .5 * c3 * c3; }
    #endif
    float fpx = dist * 1.05 / uRes.y / max(V.y, .03); var += .0016 * smoothstep(.02, .6, fpx) * calm;
    // turbulence behind a breaking wave
    vec2 tb = vec2(0.); float ch = .5, roll = smoothstep(.12, .8, F.r) * smoothstep(.02, .2, h); if (roll > .01) { ch = churn(p); tb = (vec2(churn(p + vec2(.035, 0)), churn(p + vec2(0, .035))) - ch) / .035 * .15 * roll * smoothstep(.5, .06, fpx); }
    vec3 N = normalize(vec3(-gr.x - sl.x - tb.x * .5, 1., -gr.y - sl.y - tb.y * .5)); float nv = dot(N, V);
    vec2 gn = (vec2(texture(uLumpH, p * 1.9).r, texture(uLumpH, p * 1.9 + .37).r) - .0) * (.3 + 1. * (1. - sheen)) * smoothstep(.02, .002, fpx); vec3 Ns = normalize(vec3(-T.b - gn.x, 1., -T.a - gn.y)); // the sand under the film
    float fv = mix(.00016 + .012 * (1. - sheen) * (1. - sheen), var, wat); N = normalize(mix(Ns, N, wat)); if (nv < .03) N = normalize(N + V * (.03 - nv)); nv = max(dot(N, V), .02);
    float sig = sqrt(fv), Fr = .02 + .98 * pow(1. - nv, 5. * exp(-2.69 * sig)) / (1. + 22.7 * pow(sig, 1.5));
    // ---- what lies under the surface
    float z0 = textureLod(uDepth, suv, 0.).r; vec3 bp = wpos(suv, z0); float th = min(length(bp - vW), 60.); vec2 ruv = suv + N.xz * vec2(1., -1.) * 0.;
    vec3 vn_ = (viewMatrix * vec4(N - vec3(0, 1, 0), 0.)).xyz; ruv = suv + vn_.xy * .32 * min(h, 1.2) / max(dist * .35, 1.) * wat; float z1 = textureLod(uDepth, ruv, 0.).r; if (linZ(z1) < dist * .97 - .1) ruv = suv; else { bp = wpos(ruv, z1); th = min(length(bp - vW), 60.); }
    if (k > .5 && h < .5) th = min(th, h / max(V.y, .12) * 2.2);
    vec3 under = dec(textureLod(uOpaque, ruv, 0.).rgb), ext = vec3(.40, .062, .046); vec3 Tr = exp(-ext * th * 1.05); float shd = sunShadow(vW + vec3(0, .05, 0), vec3(0, 1, 0), rnd);
    #ifdef LITE
      vec3 amb = uAmbW;
    #elif defined(BAKED)
      vec3 amb = ambient(vW + vec3(0., .5, 0.), vec3(0, 1, 0));
    #else
      vec3 amb = ambient(vW, vec3(0, 1, 0));
    #endif
    vec3 lightIn = amb * .9 + uSunE * uSun.y * .62 * shd; vec3 deep = vec3(.0036, .0205, .0232) * lightIn * (1. + 1.2 * smoothstep(-1., -3.5, T.r) * vec3(-.1, .0, .35));
    // sunlight glowing through a thin crest
    float crest = smoothstep(.10, .42, vW.y) * smoothstep(.02, .3, length(gr)), back = pow(sat(dot(-V, normalize(uSun + vec3(0, -.1, 0))) * .5 + .5), 5.); deep += vec3(.016, .050, .030) * uSunE * .42 * crest * back * shd * wat;
    #ifdef HQ
    { // foam throws shadows on the sand; breaking waves mix in bubbles and stir up sand
      float dp = clamp(vW.y - bp.y, 0., 2.); vec2 qs = bp.xz + normalize(uSun.xz) * 1.12 * dp, us = (qs - uSimRect.xy) * uSimRect.zw; if (k > .5 && dp > .03 && dp < 1.9) { vec2 wa = clamp(texture(uSimP, us).xy, -2.5, 2.5); float dn = pow(texture(uSimF, us).g, 1.35) * .85, fa = textureLod(uFoamT, (qs + wa) / 3., 1.5 + dp * 2.5).r; under *= 1. - .62 * shd * smoothstep(1. - dn - .15, 1. - dn + .30, fa) * smoothstep(.03, .2, dp) * smoothstep(1.9, .8, dp); }
      vec3 bub = vec3(.86, 1., .97) * (1.1 * smoothstep(.15, 1., F.r) + .10 * F.g * F.g) * smoothstep(.03, .25, h), sed = vec3(1., .70, .40) * smoothstep(1.5, .15, h) * (.01 + .10 * F.g + .22 * F.r) * smoothstep(.02, .12, h) * (.6 + .8 * vn(p * .7 + uTime * .05)), sc = bub + sed, e2 = ext + sc; Tr *= exp(-sc * th * .8); deep += lightIn * sc / e2 * .065 * (1. - exp(-e2 * th)) / max(1. - exp(-(ext + .06) * th * 1.3), vec3(.02));
      // the low sun shining through the wave towards us
      float s1 = pow(sat(dot(-V, uSun)), 4.) * pow(.5 - .5 * dot(uSun, N), 2.) * smoothstep(.02, .38, vW.y); deep += uSunE * shd * vec3(.022, .085, .046) * s1 * wat * 1.5; }
    #endif
    vec3 body = under * Tr + deep * (1. - exp(-(ext + .06) * th * 1.3));
    // ---- reflection and sun glitter
    vec3 Nr = N;
    #ifdef HQ
    { float hv = length(V.xz); Nr = normalize(N + vec3(V.x, 0., V.z) / hv * min(fv * hv / max(nv, .02), .95 * sig) * wat); }
    #endif
    vec3 R = reflect(-V, Nr); R.y = abs(R.y) + sig * .25; vec3 refl = mirror(vW + N * .01, R, sig, rnd);
    vec3 H = normalize(V + uSun); vec2 hs = -H.xz / max(H.y, .02) - (-N.xz / max(N.y, .05)); float s2 = max(fv, 2.2e-5) * 2.; float fh = .02 + .98 * pow(1. - sat(dot(H, V)), 5.);
    float g = exp(-dot(hs, hs) / s2) / (PI * s2) * fh / (4. * pow(max(H.y, .2), 4.) * max(nv, .07)); 
    #ifdef HQ
    { float pr = .16 * exp(-dot(hs, hs) / (2. * (.009 + fv))) * smoothstep(.05, .30, h) * smoothstep(90., 30., dist) * (1. - .8 * sat(F.r)); if (pr > .0005) g += 42. * fh * glints(p, max(sqrt(fpx * dist * 1.05 / uRes.y) * 2.4, .007), pr); }
    #endif
    vec3 glit = uSunE * min(g, 900.) * shd;
    vec3 wc = mix(body, refl, Fr) + glit; float fw = sheen * (1. - wat); vec3 fc = under * (1. - Fr * fw) + refl * Fr * fw + glit * fw * .8; vec3 c = mix(fc, wc, wat);
    // ---- foam, carried by the flow in two overlapping phases
    float den = max(pow(F.g, 1.35) * .80 * (.72 + .56 * vn(p * .9 + 3.)), F.r * 1.02); if (den > .012) {
      vec4 P = texture(uSimP, u); vec2 wa = clamp(P.xy, -2.5, 2.5), wb = clamp(P.zw, -2.5, 2.5); float w = uPhase.x / max(uPhase.x + uPhase.y, 1e-3); w = smoothstep(.2, .8, w);
      vec2 p0 = p;
      #ifdef HQ
      vec2 p = p0 + (vec2(vn(p0 * 2.3 + 3.), vn(p0 * 2.3 + 19.)) - .5) * .22 + (vec2(vn(p0 * 7.1), vn(p0 * 7.1 + 9.)) - .5) * .05;
      #endif
      vec3 fa = texture(uFoamT, (p + wa) / 3.).rgb, fb = texture(uFoamT, (p + wb) / 3. + .43).rgb; float f2 = texture(uFoamT, mat2(.6, .8, -.8, .6) * (p + (w > .5 ? wa : wb)) / 1.21).r;
      float soft = .10 + .25 * smoothstep(.01, .3, fpx), t0 = 1. - den * (.86 + .28 * f2);
      vec2 core = smoothstep(vec2(t0 - .05), vec2(t0 + .22 + soft), vec2(fa.r, fb.g)), film = smoothstep(vec2(t0 - .34), vec2(t0 + .12), vec2(fa.r, fb.g));
      float a = mix(core.y, core.x, w), fm = mix(film.y, film.x, w) * smoothstep(.06, .5, den), bub = mix(fb.b, fa.b, w); a = mix(a, den * .85, smoothstep(.3, 1.2, fpx)); a *= smoothstep(0., .06, den);
      vec2 rel = vec2(0.);
      #ifdef HQ
      { // old foam tears apart; what is left has a thickness that catches the low sun
        vec2 m = w > .5 ? wa : wb; float br = smoothstep(.30, .62, vn((p0 + m) * 2.7) * .55 + vn((p0 + m) * 8.9) * .45 + den * .35); a *= mix(mix(.25, 1., br), 1., max(roll, smoothstep(.45, .8, den))) * mix(1., .55 + .6 * bub, smoothstep(.01, .002, fpx) * .8);
        float e = max(.007, fpx * 1.5), f0 = mix(fb.g, fa.r, w); rel = (vec2(mix(texture(uFoamT, (p + vec2(e, 0) + wb) / 3. + .43).g, texture(uFoamT, (p + vec2(e, 0) + wa) / 3.).r, w), mix(texture(uFoamT, (p + vec2(0, e) + wb) / 3. + .43).g, texture(uFoamT, (p + vec2(0, e) + wa) / 3.).r, w)) - f0) / e * .020 * smoothstep(.03, .004, fpx); rel = clamp(rel, -.9, .9); }
      #endif
      float nearB = smoothstep(.02, .003, fpx), cover = max(a * mix(.80, .97, roll), fm * .26 * mix(1., .35 + .9 * bub * bub, nearB));
      vec3 fn = normalize(vec3(-gr.x * .9 - tb.x * 1.6 - rel.x, 1., -gr.y * .9 - tb.y * 1.6 - rel.y)); float crev = mix(1., .42 + .75 * ch, roll), lit = sat(dot(fn, uSun) * .9 + .05), thru = back * .22 * (1. - .6 * roll);
      vec3 fl_ = (amb * (.55 + .45 * sat(fn.y)) * crev + uSunE * (lit + thru) * shd) / PI; fl_ *= FOAM * mix(1., .72 + .36 * bub, nearB) * (.84 + .16 * a);
      c = mix(c, fl_, cover * max(wat, smoothstep(.35, .9, sheen) * .7));
    }
    c = haze(c, vW); if (uGrey > .5) c = vec3(.35, .42, .5); oCol = outC(c);
  }`,{defines:{...e.hq?{HQ:``,LEAN:`.9`}:{},CUTN:27,SSR_N:e.ssr,SSR_G:e.lite?`1.62`:e.ssr>20?`1.27`:e.ssr>12?`1.42`:`1.75`},uniforms:{uOpaque:{value:null},uDepth:{value:null},uVP:{value:new U},uInvVP2:{value:new U},uNF:{value:new L},uCube:{value:null},uAmbW:{value:new R}},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),r=new _s(d2(e.gridN,e.waterLevels,e.grid0,t.land,(e,n,r)=>t.land.shore(e,n)-r*1.5>12&&Math.hypot(e-t.camera.position.x,n-t.camera.position.z)+r*1.5<300),n);return n.uniforms.uGrid={value:new L(e.gridN,e.waterLevels)},r.frustumCulled=!1,r.onBeforeRender=()=>{let e=t.camera,r=n.uniforms,i=t.opaque();r.uOpaque.value=i.texture,r.uDepth.value=i.depthTexture,r.uVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.uInvVP2.value.copy(r.uVP.value).invert(),r.uNF.value.set(e.near,e.far),n.uniformsNeedUpdate=!0},r}(ex,$);nx.add(k);{let e=function(e){let t=Math.round(4200*e.veg),n=new nd,r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=e;n.setAttribute(`position`,new ta(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`aId`,new nc(r,1)),n.instanceCount=t;let i=new _s(n,oy(`spray`,ey+`in float aId; uniform sampler2D uSimD, uSimF; uniform vec4 uSimRect; out vec2 vQ; out vec3 vW; flat out float vK, vM;
  float h1(float n) { return fract(sin(n * 12.9898) * 43758.547); }
  void main() {
    float mist = step(.82, h1(aId + .5)), life = mix(.55, 1.5, mist) * (.8 + .4 * h1(aId + 9.1)), t = uTime / life + h1(aId + 3.3), c = floor(t), a = fract(t), e = aId * 1.37 + c * 17.13;
    vec2 p = vec2(uCam.x + (h1(e) - .5) * 64., uCam.z); float ts = mix(-15., 1., h1(e + 1.7)); for (int i = 0; i < 4; i++) p.y += ts - ter(p).g;
    vec2 u = (p - uSimRect.xy) * uSimRect.zw; float f = textureLod(uSimF, u, 0.).r, k = smoothstep(.45, .95, f) * step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.); float age = a * life;
    vec3 v = vec3((h1(e + 2.1) - .5) * .9, .5 + 1.5 * h1(e + 4.7) * h1(e + 6.1) * 1.5, .9 + .9 * h1(e + 5.3)); if (mist > .5) v = vec3(.25, .22, .9); vW = vec3(p.x, textureLod(uSimD, u, 0.).r + .03, p.y) + v * age - vec3(0., mist > .5 ? 0. : 4.9 * age * age, 0.);
    float r = mist > .5 ? .07 + .22 * a : .0022 + .0045 * h1(e + 8.) * h1(e + 8.8), d = length(vW - uCam), mn = d * 1.1 / uRes.y * .75; vK = k * (mist > .5 ? .085 * sin(PI * a) : smoothstep(1., .8, a) * .85 * min(r / mn, 1.)) * smoothstep(.6, 1.6, d); r = max(r, mist > .5 ? 0. : mn); vQ = position.xy; vM = mist;
    vec4 q = viewMatrix * vec4(vW, 1.); q.xy += position.xy * r; gl_Position = k < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * q;
  }`,ey+ty+`in vec2 vQ; in vec3 vW; flat in float vK, vM; void main() { float l = dot(vQ, vQ); if (l > 1.) discard; float mu = dot(normalize(vW - uCam), uSun); vec3 c = envR(vec3(0., 1., 0.), 1.) * .75 + uSunE * (.05 + .55 * pow(sat(mu * .5 + .5), 12.)); oCol = outC(haze(c, vW)); oCol.a = vK * (vM > .5 ? (1. - l) * (1. - l) : smoothstep(1., .4, l)); }`,{transparent:!0,depthWrite:!1}));return i.frustumCulled=!1,i}(ex);e.renderOrder=5,nx.add(e)}T.onStep=(e,t,n,r,i)=>{O.add(e,t,r+Math.PI,i),$.onFoot?.(e,t)},T.onBoard=()=>$.sound.plank(),T.onHop=()=>$.sound.plank(1),Object.assign($,{sim:E,rip:D,feet:O,warm:e=>{$.time+=e,E.step(e)}}),await gx(`sim`);for(let e=0;e<(+o8.get(`warm`)||560);e++)E.step(.05),e%28==27&&await gx(`sim`);if($.pre.push(e=>{E.step(e),D.update($.time),O.update(e)}),await gx(`light`),Z.uShTaps.value=ex.taps,$.light=await l4(ex.lite),await _x(),g8){let e=ix.mat(ey.replace(`precision highp float;`,``)+ny+`void main() { oCol = vec4(ambient(vec3(0., .6, -25.), vec3(0., 1., 0.)), 1.); }`,Z,{defines:{BAKED:``}}),t=new et(1,1,{type:o,depthBuffer:!1}),n=new Float32Array(4);ix.run(e,t),d8.readRenderTargetPixels(t,0,0,1,1,n),k.material.uniforms.uAmbW.value.fromArray(n),t.dispose(),e.dispose()}$.tiles=(e,t)=>{let n=w.geometry.userData.cull(e,t),r=k.geometry.userData.cull(e,t,-1.6,2.4);return $.seaSeen=r>0,(n+r)*128};let A=await(g8?_b:rb)($);T.solids.push(...A.solids),sy(`SHADOWS`,!0),sy(`BAKED`,!0);let j=new r8($,A);Object.assign($,{plants:A,shadows:j}),$.boat=T.boat=await new p3($).build(),$.huts=T.huts=await new _2($).build(),T.solids.push(...$.huts.solids),$.updaters.push(()=>T.carry()),$.pre.push(()=>{A.cull(rx),j.update()}),await _x(),await gx(`sound`),$.sound=new u4($),await gx(`ui`),o8.has(`grey`)&&(Z.uGrey.value=1),dx(),addEventListener(`resize`,dx),T.view(+o8.get(`view`)||1),function(){let e=()=>{a8(`#start`).classList.add(`hide`),o8.has(`ui0`)||(a8(`#panel`).classList.remove(`hide`),a8(`#keys`).classList.remove(`hide`)),s8.requestPointerLock?.()?.catch?.(()=>{}),$.onStart?.()};a8(`#start`).onclick=()=>{a8(`#go`).disabled||e()},s8.onclick=()=>s8.requestPointerLock?.()?.catch?.(()=>{}),o8.has(`ui0`)&&a8(`#start`).classList.add(`hide`);let t=()=>{let e=new URL(location);e.searchParams.delete(`q`),location.href=e};a8(`#q`).value=g8?u8(`q`)||`High`:_8,a8(`#q`).disabled=g8,a8(`#q`).parentElement.classList.toggle(`off`,g8),a8(`#q`).onchange=e=>{u8(`q`,e.target.value),u8(`perf`,`0`),t()},a8(`#perf`).checked=g8,a8(`#perf`).onchange=e=>{u8(`perf`,e.target.checked?`1`:`0`),t()};let n=a8(`#adapt`);n.checked=a5.on,n.onchange=()=>{a5.on=n.checked,u8(`adapt`,n.checked?`1`:`0`),!a5.on&&cx!==ex.maxScale&&(cx=ex.maxScale,hx())};let r=()=>u8(`cam2`,JSON.stringify(Q));if(!o8.has(`ui0`))try{let e=JSON.parse(u8(`cam`)||`{}`);u8(`cam2`)||(delete e.body,delete e.shake,delete e.aniso),Object.assign(Q,e,JSON.parse(u8(`cam2`)||`{}`))}catch{}o8.has(`body`)&&(Q.body=o8.get(`body`)!==`0`);let i={fov:e=>e+`°`,bfov:e=>e+`°`,ev:e=>(e>0?`+`:``)+(+e).toFixed(1)+` EV`},a=()=>{for(let e in Q){let t=a8(`#s_`+e);if(t){if(t.type===`checkbox`)t.checked=Q[e];else{t.value=Q[e];let n=t.parentElement.querySelector(`output`);n&&(n.textContent=(i[e]??(e=>Math.round(e*100)+`%`))(Q[e]))}}}a8(`#bodyset`).classList.toggle(`off`,!Q.body),a8(`#s_fov`).parentElement.hidden=Q.body};for(let e in Q){let t=a8(`#s_`+e);t&&t.addEventListener(t.type===`range`?`input`:`change`,()=>{Q[e]=t.type===`checkbox`?t.checked:+t.value,e===`aniso`&&a2(Q.aniso);let n=ax.cut;mx(),/body|fov/.test(e)||(ax.cut=n),a(),r()})}a8(`#reset`).onclick=()=>{Object.assign(Q,{fov:74,bfov:100,blur:.3,ev:0,auto:!0,grain:.35,tex:.35,lens:.35,shake:.15,rays:1,aniso:ex.aniso??16}),a2(Q.aniso),mx(),a(),r()},a2(Q.aniso),a(),$.sync=a;let o=a8(`#vol`);o.value=u8(`vol`)??.7,$.sound.vol=+o.value,o.oninput=()=>{$.sound.vol=+o.value,u8(`vol`,o.value)},a8(`#sens`).value=u8(`sens`)??1,$.player.sens=+a8(`#sens`).value,a8(`#sens`).onchange=e=>u8(`sens`,e.target.value),a8(`#sens`).oninput=e=>{$.player.sens=+e.target.value},addEventListener(`keydown`,e=>{if(!(e.target.tagName===`SELECT`||e.repeat)){if(e.code===`KeyB`&&(Q.body=!Q.body,mx(),a(),r()),e.code===`KeyH`)for(let e of[`#panel`,`#keys`])a8(e).classList.toggle(`hide`);e.code===`KeyG`&&(Z.uBounce.value=Z.uBounce.value>.5?0:1),e.code===`KeyE`&&$.player.hop(),/^Digit[1-9]$/.test(e.code)&&$.player.view(+e.code[5])}});let s=a8(`#hint`),c=``;$.updaters.push(()=>{let e=o8.has(`ui0`)||!a8(`#start`).classList.contains(`hide`)?``:$.player.hint();e!==c&&(c=e,e&&(s.textContent=e),s.classList.toggle(`hide`,!e))}),setInterval(()=>{if(a8(`#panel`).classList.contains(`hide`)||r5.length<30)return;let e=[...r5].sort((e,t)=>t-e),t=e.reduce((e,t)=>e+t)/e.length;a8(`#stats`).textContent=`${(1e3/t).toFixed(0)} FPS · ${t.toFixed(1)} ms
worst 1%: ${e[Math.floor(e.length*.01)].toFixed(1)} ms
${ox.width}×${ox.height}${g8?` → ${d8.domElement.width}×${d8.domElement.height}`:``}`},500)}(),mx(),await e5(),window.__app=$,window.__ready=!0,e.textContent=`A small cove with the sun almost on the water. Best with headphones.`,a8(`#go`).disabled=!1,window.__loading?.done(),o8.has(`manual`)||requestAnimationFrame(i5)}();