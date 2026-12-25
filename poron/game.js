"use strict";(()=>{var rp=Object.defineProperty;var yu=(i,t)=>{for(var e in t)rp(i,e,{get:t[e],enumerable:!0})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ju=0,oh=1,$u=2;var ah=1,sc=2,$n=3,mi=0,tn=1,an=2,vi=0,rs=1,Eo=2,ch=3,lh=4,Ku=5,ki=100,Qu=101,ju=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,Ea=204,Aa=205,af=206,cf=207,lf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,rc=0,oc=1,ac=2,os=3,cc=4,lc=5,hc=6,uc=7,fc=0,gf=1,_f=2,Mi=0,xf=1,yf=2,vf=3,Mf=4,bf=5,Sf=6,wf=7;var hh=300,ps=301,ms=302,dc=303,pc=304,Ao=306,Ca=1e3,zi=1001,Ra=1002,yn=1003,Tf=1004;var Co=1005;var Nn=1006,mc=1007;var qi=1008;var Bn=1009,uh=1010,fh=1011,pr=1012,gc=1013,Yi=1014,On=1015,mr=1016,_c=1017,xc=1018,gr=1020,dh=35902,ph=35899,mh=1021,gh=1022,Rn=1023,nr=1026,_r=1027,yc=1028,vc=1029,_h=1030,Mc=1031;var bc=1033,Ro=33776,Io=33777,Po=33778,Do=33779,Sc=35840,wc=35841,Tc=35842,Ec=35843,Ac=36196,Cc=37492,Rc=37496,Ic=37808,Pc=37809,Dc=37810,Lc=37811,Uc=37812,Nc=37813,Fc=37814,Bc=37815,Oc=37816,zc=37817,kc=37818,Vc=37819,Hc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Jc=36285,$c=36286;var Wr=2300,Ia=2301,Ta=2302,Zl=2400,Jl=2401,$l=2402;var Ef=3200,Af=3201;var xh=0,Cf=1,bi="",pn="srgb",as="srgb-linear",Xr="linear",be="srgb";var is=7680;var Kl=519,Rf=512,If=513,Pf=514,yh=515,Df=516,Lf=517,Uf=518,Nf=519,Pa=35044;var vh="300 es",Un=2e3,qr=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,Da=180/Math.PI;function di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function op(i,t){return(i%t+t)%t}function Ml(i,t,e){return(1-e)*i+e*t}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let I=Math.sqrt(T),R=Math.atan2(I,p*b);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}let M=a*b;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+v*M,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new N,vu=new Fn,ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],T=s[4],M=s[7],I=s[2],R=s[5],F=s[8];return r[0]=o*v+a*b+c*I,r[3]=o*m+a*T+c*R,r[6]=o*p+a*M+c*F,r[1]=l*v+h*b+u*I,r[4]=l*m+h*T+u*R,r[7]=l*p+h*M+u*F,r[2]=d*v+f*b+g*I,r[5]=d*m+f*T+g*R,r[8]=d*p+f*M+g*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sl.makeScale(t,e)),this}rotate(t){return this.premultiply(Sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new ie;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Yr("canvas");return i.style.display="block",i}var Mu={};function ir(i){i in Mu||(Mu[i]=!0,console.warn(i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var pe=ap();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Yr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Tl=new N,mn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Nn,o=qi,a=Rn,c=Bn,l=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=di(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ca:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ca:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=hh;mn.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(f+1)/2,I=(p+1)/2,R=(h+d)/4,F=(u+v)/4,B=(g+m)/4;return T>M&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=F/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=B/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=F/r,s=B/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new mn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),jo.subVectors(this.max,Dr),zs.subVectors(t.a,Dr),ks.subVectors(t.b,Dr),Vs.subVectors(t.c,Dr),Li.subVectors(ks,zs),Ui.subVectors(Vs,ks),ji.subVectors(zs,Vs);let e=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return!El(e,zs,ks,Vs,jo)||(e=[1,0,0,0,1,0,0,0,1],!El(e,zs,ks,Vs,jo))?!1:(ta.crossVectors(Li,Ui),e=[ta.x,ta.y,ta.z],El(e,zs,ks,Vs,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],Pn=new N,Qo=new Zn,zs=new N,ks=new N,Vs=new N,Li=new N,Ui=new N,ji=new N,Dr=new N,jo=new N,ta=new N,ts=new N;function El(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hp=new Zn,Lr=new N,Al=new N,_i=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Al)),this.expandByPoint(Lr.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new N,Cl=new N,ea=new N,Ni=new N,Rl=new N,na=new N,Il=new N,Jr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cl.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=Ni.dot(this.direction),c=-Ni.dot(ea),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(ea,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Rl.subVectors(e,t),na.subVectors(n,t),Il.crossVectors(Rl,na);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(na.crossVectors(Ni,na));if(c<0)return null;let l=a*this.direction.dot(Rl.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(Il);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,fp)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Fi.crossVectors(n,Mn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Fi.crossVectors(n,Mn)),Fi.normalize(),ia.crossVectors(Mn,Fi),s[0]=Fi.x,s[4]=ia.x,s[8]=Mn.x,s[1]=Fi.y,s[5]=ia.y,s[9]=Mn.y,s[2]=Fi.z,s[6]=ia.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],T=n[7],M=n[11],I=n[15],R=s[0],F=s[4],B=s[8],S=s[12],w=s[1],x=s[5],P=s[9],H=s[13],G=s[2],$=s[6],Z=s[10],at=s[14],Y=s[3],xt=s[7],Ct=s[11],Mt=s[15];return r[0]=o*R+a*w+c*G+l*Y,r[4]=o*F+a*x+c*$+l*xt,r[8]=o*B+a*P+c*Z+l*Ct,r[12]=o*S+a*H+c*at+l*Mt,r[1]=h*R+u*w+d*G+f*Y,r[5]=h*F+u*x+d*$+f*xt,r[9]=h*B+u*P+d*Z+f*Ct,r[13]=h*S+u*H+d*at+f*Mt,r[2]=g*R+v*w+m*G+p*Y,r[6]=g*F+v*x+m*$+p*xt,r[10]=g*B+v*P+m*Z+p*Ct,r[14]=g*S+v*H+m*at+p*Mt,r[3]=b*R+T*w+M*G+I*Y,r[7]=b*F+T*x+M*$+I*xt,r[11]=b*B+T*P+M*Z+I*Ct,r[15]=b*S+T*H+M*at+I*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,T=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,M=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,I=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,R=e*b+n*T+s*M+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=b*F,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*F,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*F,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*F,t[4]=T*F,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*F,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*F,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*F,t[8]=M*F,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*F,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*F,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*F,t[12]=I*F,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*F,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*F,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,b=c*l,T=c*h,M=c*u,I=n.x,R=n.y,F=n.z;return s[0]=(1-(v+p))*I,s[1]=(f+M)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+T)*F,s[9]=(m-b)*F,s[10]=(1-(d+v))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let l=1/r,h=1/o,u=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Un)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===qr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new N,Dn=new Se,up=new N(0,0,0),fp=new N(1,1,1),Fi=new N,ia=new N,Mn=new N,wu=new Se,Tu=new Fn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,Eu=new N,Gs=new Fn,li=new Se,sa=new N,Ur=new N,pp=new N,mp=new Fn,Au=new N(1,0,0),Cu=new N(0,1,0),Ru=new N(0,0,1),Iu={type:"added"},gp={type:"removed"},Ws={type:"childadded",child:null},Pl={type:"childremoved",child:null},Ve=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new gn,n=new Fn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ie}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ur,sa,this.up):li.lookAt(sa,Ur,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(li),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new N(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new N,hi=new N,Dl=new N,ui=new N,Xs=new N,qs=new N,Pu=new N,Ll=new N,Ul=new N,Nl=new N,Fl=new ke,Bl=new ke,Ol=new ke,fi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),hi.subVectors(n,e),Dl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(hi),c=Ln.dot(Dl),l=hi.dot(hi),h=hi.dot(Dl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fl.setScalar(0),Bl.setScalar(0),Ol.setScalar(0),Fl.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),hi.subVectors(t,e),Ln.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Ln.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),Ll.subVectors(t,n);let c=Xs.dot(Ll),l=qs.dot(Ll);if(c<=0&&l<=0)return e.copy(n);Ul.subVectors(t,s);let h=Xs.dot(Ul),u=qs.dot(Ul);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xs,o);Nl.subVectors(t,r);let f=Xs.dot(Nl),g=qs.dot(Nl);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(qs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Pu,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=op(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return pe.workingToColorSpace(sn.copy(this),t),Math.round(le(sn.r*255,0,255))*65536+Math.round(le(sn.g*255,0,255))*256+Math.round(le(sn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=pn){pe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(ra);let n=Ml(Bi.h,ra.h,e),s=Ml(Bi.s,ra.s,e),r=Ml(Bi.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new qt;qt.NAMES=Of;var _p=0,Jn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=di(),this.name="",this.type="Material",this.blending=rs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Aa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wn=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new N,oa=new pt,xp=0,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}};var Kr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=0,Cn=new Se,kl=new Ve,Ys=new N,bn=new Zn,Nr=new Zn,Ke=new N,He=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Qr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(bn.min,Nr.min),bn.expandByPoint(Ke),Ke.addVectors(bn.max,Nr.max),bn.expandByPoint(Ke)):(bn.expandByPoint(Nr.min),bn.expandByPoint(Nr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(t,l),Ke.add(Ys)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new N,c[B]=new N;let l=new N,h=new N,u=new N,d=new pt,f=new pt,g=new pt,v=new N,m=new N;function p(B,S,w){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,B),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let x=1/(f.x*g.y-g.x*f.y);isFinite(x)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(x),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(x),a[B].add(v),a[S].add(v),a[w].add(v),c[B].add(m),c[S].add(m),c[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let B=0,S=b.length;B<S;++B){let w=b[B],x=w.start,P=w.count;for(let H=x,G=x+P;H<G;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new N,M=new N,I=new N,R=new N;function F(B){I.fromBufferAttribute(s,B),R.copy(I);let S=a[B];T.copy(S),T.sub(I.multiplyScalar(I.dot(S))).normalize(),M.crossVectors(R,S);let x=M.dot(c[B])<0?-1:1;o.setXYZW(B,T.x,T.y,T.z,x)}for(let B=0,S=b.length;B<S;++B){let w=b[B],x=w.start,P=w.count;for(let H=x,G=x+P;H<G;H+=3)F(t.getX(H+0)),F(t.getX(H+1)),F(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Se,es=new Jr,aa=new _i,Lu=new N,ca=new N,la=new N,ha=new N,Vl=new N,ua=new N,Uu=new N,fa=new N,Ne=class extends Ve{constructor(t=new He,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Vl.fromBufferAttribute(u,t),o?ua.addScaledVector(Vl,h):ua.addScaledVector(Vl.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(aa.containsPoint(es.origin)===!1&&(es.intersectSphere(aa,Lu)===null||es.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),es.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,I=T;M<I;M+=3){let R=a.getX(M),F=a.getX(M+1),B=a.getX(M+2);s=da(this,p,t,n,l,h,u,R,F,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=da(this,o,t,n,l,h,u,b,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,I=T;M<I;M+=3){let R=M,F=M+1,B=M+2;s=da(this,p,t,n,l,h,u,R,F,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,T=m+1,M=m+2;s=da(this,o,t,n,l,h,u,b,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fa);return l<e.near||l>e.far?null:{distance:l,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ca),i.getVertexPosition(c,la),i.getVertexPosition(l,ha);let h=vp(i,t,e,n,ca,la,ha,Uu);if(h){let u=new N;fi.getBarycoord(Uu,ca,la,ha,u),s&&(h.uv=fi.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};fi.getNormal(ca,la,ha,d.normal),h.face=d,h.barycoord=u}return h}var Vi=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(v,m,p,b,T,M,I,R,F,B,S){let w=M/F,x=I/B,P=M/2,H=I/2,G=R/2,$=F+1,Z=B+1,at=0,Y=0,xt=new N;for(let Ct=0;Ct<Z;Ct++){let Mt=Ct*x-H;for(let ee=0;ee<$;ee++){let he=ee*w-P;xt[v]=he*b,xt[m]=Mt*T,xt[p]=G,l.push(xt.x,xt.y,xt.z),xt[v]=0,xt[m]=0,xt[p]=R>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(ee/F),u.push(1-Ct/B),at+=1}}for(let Ct=0;Ct<B;Ct++)for(let Mt=0;Mt<F;Mt++){let ee=d+Mt+$*Ct,he=d+Mt+$*(Ct+1),ge=d+(Mt+1)+$*(Ct+1),ce=d+(Mt+1)+$*Ct;c.push(ee,he,ce),c.push(he,ge,ce),Y+=6}a.addGroup(f,Y,S),f+=Y,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var zf={clone:gs,merge:cn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new N,Nu=new pt,Fu=new pt,rn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Fu),e.subVectors(Fu,Nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,Fa=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new rn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new rn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new rn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let c=new rn(Zs,Js,t,e);c.layers=this.layers,this.add(c);let l=new rn(Zs,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},to=class extends mn{constructor(t=[],e=ps,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:vi});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Nn),new Fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Sn=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},no=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new N,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Fr=new N,Ks=new N,Qs=new N,js=new pt,Br=new pt,kf=new Se,pa=new N,Or=new N,ma=new N,Bu=new pt,Hl=new pt,Ou=new pt,so=class extends Ve{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new or(n,3,0,!1)),$s.setAttribute("uv",new or(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),kf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ga(pa.set(-.5,-.5,0),Qs,o,Ks,s,r),ga(Or.set(.5,-.5,0),Qs,o,Ks,s,r),ga(ma.set(.5,.5,0),Qs,o,Ks,s,r),Bu.set(0,0),Hl.set(1,0),Ou.set(1,1);let a=t.ray.intersectTriangle(pa,Or,ma,!1,Fr);if(a===null&&(ga(Or.set(-.5,.5,0),Qs,o,Ks,s,r),Hl.set(0,1),a=t.ray.intersectTriangle(pa,ma,Or,!1,Fr),a===null))return;let c=t.ray.origin.distanceTo(Fr);c<t.near||c>t.far||e.push({distance:c,point:Fr.clone(),uv:fi.getInterpolation(Fr,pa,Or,ma,Bu,Hl,Ou,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ga(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*js.x-s*js.y,Br.y=s*js.x+r*js.y):Br.copy(js),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(kf)}var Oa=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=yn,h=yn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Se,zu=new Se,_a=[],ku=new Zn,Tp=new Se,zr=new Ne,kr=new _i,xi=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),ku.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),kr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),zu.multiplyMatrices(n,tr),zr.matrixWorld=zu,zr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=r,c.object=this,e.push(c)}_a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,yc,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new N,Ep=new N,Ap=new ie,Xn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gl.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new _i,Cp=new pt(.5,.5),xa=new N,lr=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],T=r[13],M=r[14],I=r[15];if(s[0].setComponents(l-o,f-h,p-g,I-b).normalize(),s[1].setComponents(l+o,f+h,p+g,I+b).normalize(),s[2].setComponents(l+a,f+u,p+v,I+T).normalize(),s[3].setComponents(l-a,f-u,p-v,I-T).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,I-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,I-M).normalize(),e===Un)s[5].setComponents(l+c,f+d,p+m,I+M).normalize();else if(e===qr)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Cp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hr=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new Se,Ql=new Jr,ya=new _i,va=new N,ro=class extends Ve{constructor(t=new He,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Vu.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);va.fromBufferAttribute(u,m),Hu(va,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)va.fromBufferAttribute(u,g),Hu(va,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,t,e,n,s,r,o){let a=Ql.distanceSqToPoint(i);if(a<e){let c=new N;Ql.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cs=class extends mn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},oo=class extends mn{constructor(t,e,n=Yi,s,r,o,a=yn,c=yn,l,h=nr,u=1){if(h!==nr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ao=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},co=class i extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,v=s+1,m=new N,p=new N;for(let b=0;b<=g;b++){let T=0,M=0,I=0,R=0;if(b<=n){let S=b/n,w=S*Math.PI/2;M=-h-t*Math.cos(w),I=t*Math.sin(w),R=-t*Math.cos(w),T=S*u}else if(b<=n+r){let S=(b-n)/r;M=-h+S*e,I=t,R=0,T=u+S*d}else{let S=(b-n-r)/n,w=S*Math.PI/2;M=h+t*Math.sin(w),I=t*Math.cos(w),R=t*Math.sin(w),T=u+d+S*u}let F=Math.max(0,Math.min(1,T/f)),B=0;b===0?B=.5/s:b===g&&(B=-.5/s);for(let S=0;S<=s;S++){let w=S/s,x=w*Math.PI*2,P=Math.sin(x),H=Math.cos(x);p.x=-I*H,p.y=M,p.z=I*P,a.push(p.x,p.y,p.z),m.set(-I*H,R,I*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+B,F)}if(b>0){let S=(b-1)*v;for(let w=0;w<s;w++){let x=S+w,P=S+w+1,H=b*v+w,G=b*v+w+1;o.push(x,P,H),o.push(P,G,H)}}}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Hi=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function b(){let M=new N,I=new N,R=0,F=(e-t)/n;for(let B=0;B<=r;B++){let S=[],w=B/r,x=w*(e-t)+t;for(let P=0;P<=s;P++){let H=P/s,G=H*c+a,$=Math.sin(G),Z=Math.cos(G);I.x=x*$,I.y=-w*n+m,I.z=x*Z,u.push(I.x,I.y,I.z),M.set($,F,Z).normalize(),d.push(M.x,M.y,M.z),f.push(H,1-w),S.push(g++)}v.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){let w=v[S][B],x=v[S+1][B],P=v[S+1][B+1],H=v[S][B+1];(t>0||S!==0)&&(h.push(w,x,H),R+=3),(e>0||S!==r-1)&&(h.push(x,P,H),R+=3)}l.addGroup(p,R,0),p+=R}function T(M){let I=g,R=new pt,F=new N,B=0,S=M===!0?t:e,w=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let x=g;for(let P=0;P<=s;P++){let G=P/s*c+a,$=Math.cos(G),Z=Math.sin(G);F.x=S*Z,F.y=m*w,F.z=S*$,u.push(F.x,F.y,F.z),d.push(0,w,0),R.x=$*.5+.5,R.y=Z*.5*w+.5,f.push(R.x,R.y),g++}for(let P=0;P<s;P++){let H=I+P,G=x+P;M===!0?h.push(G,G+1,H):h.push(G+1,G,H),B+=3}l.addGroup(p,B,M===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ls=class i extends Hi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new N,M=new N,I=new N;for(let R=0;R<e.length;R+=3)f(e[R+0],T),f(e[R+1],M),f(e[R+2],I),c(T,M,I,b)}function c(b,T,M,I){let R=I+1,F=[];for(let B=0;B<=R;B++){F[B]=[];let S=b.clone().lerp(M,B/R),w=T.clone().lerp(M,B/R),x=R-B;for(let P=0;P<=x;P++)P===0&&B===R?F[B][P]=S:F[B][P]=S.clone().lerp(w,P/x)}for(let B=0;B<R;B++)for(let S=0;S<2*(R-B)-1;S++){let w=Math.floor(S/2);S%2===0?(d(F[B][w+1]),d(F[B+1][w]),d(F[B][w])):(d(F[B][w+1]),d(F[B+1][w+1]),d(F[B+1][w]))}}function l(b){let T=new N;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(b),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let b=new N;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let M=m(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;o.push(M,1-I)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let T=o[b+0],M=o[b+2],I=o[b+4],R=Math.max(T,M,I),F=Math.min(T,M,I);R>.9&&F<.1&&(T<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,T){let M=b*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){let b=new N,T=new N,M=new N,I=new N,R=new pt,F=new pt,B=new pt;for(let S=0,w=0;S<r.length;S+=9,w+=6){b.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),R.set(o[w+0],o[w+1]),F.set(o[w+2],o[w+3]),B.set(o[w+4],o[w+5]),I.copy(b).add(T).add(M).divideScalar(3);let x=m(I);v(R,w+0,b,x),v(F,w+2,T,x),v(B,w+4,M,x)}}function v(b,T,M,I){I<0&&b.x===1&&(o[T]=b.x-1),M.x===0&&M.z===0&&(o[T]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ma=new N,Wl=new Sh,Xl=new Sh,ql=new Sh,Va=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),l=Ma);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Xl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),ql.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ql.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Rp(i,t){let e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function Hr(i,t,e,n){return Rp(i,t)+Ip(i,e)+Pp(i,n)}function Dp(i,t){let e=1-i;return e*e*e*t}function Lp(i,t){let e=1-i;return 3*e*e*i*t}function Up(i,t){return 3*(1-i)*i*i*t}function Np(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return Dp(i,t)+Lp(i,e)+Up(i,n)+Np(i,s)}var lo=class extends Tn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends Tn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Tn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Tn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Tn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Tn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y),Hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,c.x,l.x,h.x,u.x),Gu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:Va,CubicBezierCurve:lo,CubicBezierCurve3:Ha,EllipseCurve:ur,LineCurve:ho,LineCurve3:Ga,QuadraticBezierCurve:uo,QuadraticBezierCurve3:Wa,SplineCurve:fo}),Xa=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this}},po=class extends Xa{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ho(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new uo(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new lo(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ur(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends po{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new po().fromJSON(s))}return this}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Vp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return mo(r,o,e,a,c,l,0),o}function Vf(i,t,e,n,s){let r;if(s===Qp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wu(o/n|0,i[o],i[o+1],r);return r&&dr(r,r.next)&&(_o(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||ze(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Op(i,n,s,r):Bp(i)){t.push(c.i,i.i,l.i),_o(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zp(hs(i),t),mo(i,t,e,n,s,r,2)):o===2&&kp(i,t,e,n,s,r):mo(hs(i),t,e,n,s,r,1);break}}}function Bp(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vr(s,a,r,c,o,l,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Op(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),p=th(f,g,t,e,n),b=th(v,m,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=b;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&Vr(a,h,c,u,l,d,T.x,T.y)&&ze(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Vr(a,h,c,u,l,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&Vr(a,h,c,u,l,d,T.x,T.y)&&ze(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Vr(a,h,c,u,l,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!dr(n,s)&&Gf(n,e,e.next,s)&&go(n,s)&&go(s,n)&&(t.push(n.i,e.i,s.i),_o(e),_o(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function kp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let c=Wf(o,a);o=hs(o,o.next),c=hs(c,c.next),mo(o,t,e,n,s,r,0),mo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Vf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zp(l))}s.sort(Hp);for(let r=0;r<s.length;r++)e=Gp(s[r],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gp(i,t){let e=Wp(i,t);if(!e)return t;let n=Wf(e,i);return hs(n,n.next),hs(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(dr(i,e))return e;do{if(dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Hf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);go(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xp(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Hf(i,t,e,n,s,r,o,a)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(go(i,t)&&go(t,i)&&Kp(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||dr(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function dr(i,t){return i.x===t.x&&i.y===t.y}function Gf(i,t,e,n){let s=Sa(ze(i,t,e)),r=Sa(ze(i,t,n)),o=Sa(ze(e,n,i)),a=Sa(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function go(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wf(i,t){let e=eh(i.i,i.x,i.y),n=eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wu(i,t,e,n){let s=eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nh=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xu(t),qu(n,t);let o=t.length;e.forEach(Xu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,qu(n,e[c]);let a=nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xo=class i extends He{constructor(t=new fr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:jp,T,M=!1,I,R,F,B;p&&(T=p.getSpacedPoints(h),M=!0,d=!1,I=p.computeFrenetFrames(h,!1),R=new N,F=new N,B=new N),d||(m=0,f=0,g=0,v=0);let S=a.extractPoints(l),w=S.shape,x=S.holes;if(!ss.isClockWise(w)){w=w.reverse();for(let st=0,Q=x.length;st<Q;st++){let et=x[st];ss.isClockWise(et)&&(x[st]=et.reverse())}}function H(st){let et=10000000000000001e-36,tt=st[0];for(let yt=1;yt<=st.length;yt++){let ct=yt%st.length,vt=st[ct],K=vt.x-tt.x,$t=vt.y-tt.y,C=K*K+$t*$t,y=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(tt.x),Math.abs(tt.y)),V=et*y*y;if(C<=V){st.splice(ct,1),yt--;continue}tt=vt}}H(w),x.forEach(H);let G=x.length,$=w;for(let st=0;st<G;st++){let Q=x[st];w=w.concat(Q)}function Z(st,Q,et){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(Q,et)}let at=w.length;function Y(st,Q,et){let tt,yt,ct,vt=st.x-Q.x,K=st.y-Q.y,$t=et.x-st.x,C=et.y-st.y,y=vt*vt+K*K,V=vt*C-K*$t;if(Math.abs(V)>Number.EPSILON){let q=Math.sqrt(y),rt=Math.sqrt($t*$t+C*C),J=Q.x-K/q,Ot=Q.y+vt/q,mt=et.x-C/rt,Nt=et.y+$t/rt,zt=((mt-J)*C-(Nt-Ot)*$t)/(vt*C-K*$t);tt=J+vt*zt-st.x,yt=Ot+K*zt-st.y;let ht=tt*tt+yt*yt;if(ht<=2)return new pt(tt,yt);ct=Math.sqrt(ht/2)}else{let q=!1;vt>Number.EPSILON?$t>Number.EPSILON&&(q=!0):vt<-Number.EPSILON?$t<-Number.EPSILON&&(q=!0):Math.sign(K)===Math.sign(C)&&(q=!0),q?(tt=-K,yt=vt,ct=Math.sqrt(y)):(tt=vt,yt=K,ct=Math.sqrt(y/2))}return new pt(tt/ct,yt/ct)}let xt=[];for(let st=0,Q=$.length,et=Q-1,tt=st+1;st<Q;st++,et++,tt++)et===Q&&(et=0),tt===Q&&(tt=0),xt[st]=Y($[st],$[et],$[tt]);let Ct=[],Mt,ee=xt.concat();for(let st=0,Q=G;st<Q;st++){let et=x[st];Mt=[];for(let tt=0,yt=et.length,ct=yt-1,vt=tt+1;tt<yt;tt++,ct++,vt++)ct===yt&&(ct=0),vt===yt&&(vt=0),Mt[tt]=Y(et[tt],et[ct],et[vt]);Ct.push(Mt),ee=ee.concat(Mt)}let he;if(m===0)he=ss.triangulateShape($,x);else{let st=[],Q=[];for(let et=0;et<m;et++){let tt=et/m,yt=f*Math.cos(tt*Math.PI/2),ct=g*Math.sin(tt*Math.PI/2)+v;for(let vt=0,K=$.length;vt<K;vt++){let $t=Z($[vt],xt[vt],ct);Ht($t.x,$t.y,-yt),tt===0&&st.push($t)}for(let vt=0,K=G;vt<K;vt++){let $t=x[vt];Mt=Ct[vt];let C=[];for(let y=0,V=$t.length;y<V;y++){let q=Z($t[y],Mt[y],ct);Ht(q.x,q.y,-yt),tt===0&&C.push(q)}tt===0&&Q.push(C)}}he=ss.triangulateShape(st,Q)}let ge=he.length,ce=g+v;for(let st=0;st<at;st++){let Q=d?Z(w[st],ee[st],ce):w[st];M?(F.copy(I.normals[0]).multiplyScalar(Q.x),R.copy(I.binormals[0]).multiplyScalar(Q.y),B.copy(T[0]).add(F).add(R),Ht(B.x,B.y,B.z)):Ht(Q.x,Q.y,0)}for(let st=1;st<=h;st++)for(let Q=0;Q<at;Q++){let et=d?Z(w[Q],ee[Q],ce):w[Q];M?(F.copy(I.normals[st]).multiplyScalar(et.x),R.copy(I.binormals[st]).multiplyScalar(et.y),B.copy(T[st]).add(F).add(R),Ht(B.x,B.y,B.z)):Ht(et.x,et.y,u/h*st)}for(let st=m-1;st>=0;st--){let Q=st/m,et=f*Math.cos(Q*Math.PI/2),tt=g*Math.sin(Q*Math.PI/2)+v;for(let yt=0,ct=$.length;yt<ct;yt++){let vt=Z($[yt],xt[yt],tt);Ht(vt.x,vt.y,u+et)}for(let yt=0,ct=x.length;yt<ct;yt++){let vt=x[yt];Mt=Ct[yt];for(let K=0,$t=vt.length;K<$t;K++){let C=Z(vt[K],Mt[K],tt);M?Ht(C.x,C.y+T[h-1].y,T[h-1].x+et):Ht(C.x,C.y,u+et)}}}j(),ot();function j(){let st=s.length/3;if(d){let Q=0,et=at*Q;for(let tt=0;tt<ge;tt++){let yt=he[tt];Bt(yt[2]+et,yt[1]+et,yt[0]+et)}Q=h+m*2,et=at*Q;for(let tt=0;tt<ge;tt++){let yt=he[tt];Bt(yt[0]+et,yt[1]+et,yt[2]+et)}}else{for(let Q=0;Q<ge;Q++){let et=he[Q];Bt(et[2],et[1],et[0])}for(let Q=0;Q<ge;Q++){let et=he[Q];Bt(et[0]+at*h,et[1]+at*h,et[2]+at*h)}}n.addGroup(st,s.length/3-st,0)}function ot(){let st=s.length/3,Q=0;Pt($,Q),Q+=$.length;for(let et=0,tt=x.length;et<tt;et++){let yt=x[et];Pt(yt,Q),Q+=yt.length}n.addGroup(st,s.length/3-st,1)}function Pt(st,Q){let et=st.length;for(;--et>=0;){let tt=et,yt=et-1;yt<0&&(yt=st.length-1);for(let ct=0,vt=h+m*2;ct<vt;ct++){let K=at*ct,$t=at*(ct+1),C=Q+tt+K,y=Q+yt+K,V=Q+yt+$t,q=Q+tt+$t;se(C,y,V,q)}}}function Ht(st,Q,et){c.push(st),c.push(Q),c.push(et)}function Bt(st,Q,et){Te(st),Te(Q),Te(et);let tt=s.length/3,yt=b.generateTopUV(n,s,tt-3,tt-2,tt-1);L(yt[0]),L(yt[1]),L(yt[2])}function se(st,Q,et,tt){Te(st),Te(Q),Te(tt),Te(Q),Te(et),Te(tt);let yt=s.length/3,ct=b.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function Te(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,t.options)}},jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(d,1-g),new pt(v,1-p)]:[new pt(a,1-c),new pt(h,1-u),new pt(f,1-g),new pt(m,1-p)]}};function tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},yo=class i extends He{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,d=new pt,f=new N,g=new N,v=new N,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=e;b++){let T=n+b*h*s,M=Math.sin(T),I=Math.cos(T);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*I,o.push(u.x,u.y,u.z),d.x=b/e,d.y=R/(t.length-1),a.push(d.x,d.y);let F=c[3*R+0]*M,B=c[3*R+1],S=c[3*R+0]*I;l.push(F,B,S)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){let M=T+b*t.length,I=M,R=M+t.length,F=M+t.length+1,B=M+1;r.push(I,R,B),r.push(F,B,R)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fs=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let T=0;T<l;T++){let M=T*u-r;g.push(M,-b,0),v.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let T=b+l*p,M=b+l*(p+1),I=b+1+l*(p+1),R=b+1+l*p;f.push(T,M,R),f.push(M,I,R)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gi=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,d=new N,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],T=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+M,1-T),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let T=h[p][b+1],M=h[p][b],I=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&f.push(T,M,R),(p!==n-1||c<Math.PI)&&f.push(M,I,R)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vo=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var yi=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qa=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Za=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,a=2*e-n;break;case $l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:o=t,c=2*n-e;break;case $l:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+b*o[l+I]+T*o[c+I]+M*o[u+I];return r}},Ja=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},$a=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&em(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ia;var Wi=class extends En{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var Qa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var ja=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends En{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Wr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xf=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},So=class extends bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yl=new Se,Yu=new N,Zu=new N,ih=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wo=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends ih{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wh="\\[\\]\\.:\\/",nm=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",im="[^"+wh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",Th),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),cm=new RegExp("^"+sm+rm+om+am+"$"),lm=["material","materials","bones","map"],rh=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=rh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);function Eh(i,t,e,n){let s=hm(n);switch(e){case mh:return i*t;case yc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(i){switch(i){case Bn:case uh:return{byteLength:1,components:1};case pr:case fh:case mr:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case Yi:case gc:case On:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:gm,alphahash_pars_fragment:_m,alphamap_fragment:xm,alphamap_pars_fragment:ym,alphatest_fragment:vm,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Sm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Bm,color_vertex:Om,common:zm,cube_uv_reflection_fragment:km,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:Km,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Sg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:c0,transmission_fragment:l0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:_0,backgroundCube_frag:x0,cube_vert:y0,cube_frag:v0,depth_vert:M0,depth_frag:b0,distanceRGBA_vert:S0,distanceRGBA_frag:w0,equirect_vert:T0,equirect_frag:E0,linedashed_vert:A0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:D0,meshmatcap_vert:L0,meshmatcap_frag:U0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:B0,meshphong_frag:O0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:V0,meshtoon_frag:H0,points_vert:G0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},At={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Kn={basic:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new qt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new qt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:cn([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:cn([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:cn([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:cn([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:cn([At.lights,At.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Kn.physical={uniforms:cn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Kc={r:0,b:0,g:0},_s=new gn,J0=new Se;function $0(i,t,e,n,s,r,o){let a=new qt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function v(T){let M=!1,I=g(T);I===null?p(a,c):I&&I.isColor&&(p(I,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let I=g(M);I&&(I.isCubeTexture||I.mapping===Ao)?(h===void 0&&(h=new Ne(new Vi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:gs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,F,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(M.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(_s)),h.material.toneMapped=pe.getTransfer(I.colorSpace)!==be,(u!==I||d!==I.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Ne(new fs(2,2),new on({name:"BackgroundMaterial",uniforms:gs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pe.getTransfer(I.colorSpace)!==be,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,M){T.getRGB(Kc,bh(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:m,dispose:b}}function K0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,x,P,H,G){let $=!1,Z=u(H,P,x);r!==Z&&(r=Z,l(r.object)),$=f(w,H,P,G),$&&g(w,H,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(w,x,P,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,x,P){let H=P.wireframe===!0,G=n[w.id];G===void 0&&(G={},n[w.id]=G);let $=G[x.id];$===void 0&&($={},G[x.id]=$);let Z=$[H];return Z===void 0&&(Z=d(c()),$[H]=Z),Z}function d(w){let x=[],P=[],H=[];for(let G=0;G<e;G++)x[G]=0,P[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:P,attributeDivisors:H,object:w,attributes:{},index:null}}function f(w,x,P,H){let G=r.attributes,$=x.attributes,Z=0,at=P.getAttributes();for(let Y in at)if(at[Y].location>=0){let Ct=G[Y],Mt=$[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),Ct===void 0||Ct.attribute!==Mt||Mt&&Ct.data!==Mt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==H}function g(w,x,P,H){let G={},$=x.attributes,Z=0,at=P.getAttributes();for(let Y in at)if(at[Y].location>=0){let Ct=$[Y];Ct===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor));let Mt={};Mt.attribute=Ct,Ct&&Ct.data&&(Mt.data=Ct.data),G[Y]=Mt,Z++}r.attributes=G,r.attributesNum=Z,r.index=H}function v(){let w=r.newAttributes;for(let x=0,P=w.length;x<P;x++)w[x]=0}function m(w){p(w,0)}function p(w,x){let P=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;P[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),G[w]!==x&&(i.vertexAttribDivisor(w,x),G[w]=x)}function b(){let w=r.newAttributes,x=r.enabledAttributes;for(let P=0,H=x.length;P<H;P++)x[P]!==w[P]&&(i.disableVertexAttribArray(P),x[P]=0)}function T(w,x,P,H,G,$,Z){Z===!0?i.vertexAttribIPointer(w,x,P,G,$):i.vertexAttribPointer(w,x,P,H,G,$)}function M(w,x,P,H){v();let G=H.attributes,$=P.getAttributes(),Z=x.defaultAttributeValues;for(let at in $){let Y=$[at];if(Y.location>=0){let xt=G[at];if(xt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){let Ct=xt.normalized,Mt=xt.itemSize,ee=t.get(xt);if(ee===void 0)continue;let he=ee.buffer,ge=ee.type,ce=ee.bytesPerElement,j=ge===i.INT||ge===i.UNSIGNED_INT||xt.gpuType===gc;if(xt.isInterleavedBufferAttribute){let ot=xt.data,Pt=ot.stride,Ht=xt.offset;if(ot.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Y.locationSize;Bt++)p(Y.location+Bt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Bt=0;Bt<Y.locationSize;Bt++)T(Y.location+Bt,Mt/Y.locationSize,ge,Ct,Pt*ce,(Ht+Mt/Y.locationSize*Bt)*ce,j)}else{if(xt.isInstancedBufferAttribute){for(let ot=0;ot<Y.locationSize;ot++)p(Y.location+ot,xt.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ot=0;ot<Y.locationSize;ot++)m(Y.location+ot);i.bindBuffer(i.ARRAY_BUFFER,he);for(let ot=0;ot<Y.locationSize;ot++)T(Y.location+ot,Mt/Y.locationSize,ge,Ct,Mt*ce,Mt/Y.locationSize*ot*ce,j)}}else if(Z!==void 0){let Ct=Z[at];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(Y.location,Ct);break;case 3:i.vertexAttrib3fv(Y.location,Ct);break;case 4:i.vertexAttrib4fv(Y.location,Ct);break;default:i.vertexAttrib1fv(Y.location,Ct)}}}}b()}function I(){B();for(let w in n){let x=n[w];for(let P in x){let H=x[P];for(let G in H)h(H[G].object),delete H[G];delete x[P]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let x=n[w.id];for(let P in x){let H=x[P];for(let G in H)h(H[G].object),delete H[G];delete x[P]}delete n[w.id]}function F(w){for(let x in n){let P=n[x];if(P[w.id]===void 0)continue;let H=P[w.id];for(let G in H)h(H[G].object),delete H[G];delete P[w.id]}}function B(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Q0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function j0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Rn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let B=F===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Bn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==On&&!B)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:I,maxSamples:R}}function t_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,T=b*4,M=p.clippingState||null;c.value=M,M=h(g,d,T,f);for(let I=0;I!==T;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==v;++T,M+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function e_(i){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=ps:a===pc&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===pc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ba(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var yr=4,qf=[.125,.215,.35,.446,.526,.582],vs=20,Ah=new wo,Yf=new qt,Ch=null,Rh=0,Ih=0,Ph=!1,ys=(1+Math.sqrt(5))/2,xr=1/ys,Zf=[new N(-ys,xr,0),new N(ys,xr,0),new N(-xr,0,ys),new N(xr,0,ys),new N(0,ys,-xr),new N(0,ys,xr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],n_=new N,tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=n_}=r;Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Rh,Ih),this._renderer.xr.enabled=Ph,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:mr,format:Rn,colorSpace:as,depthBuffer:!1},s=Jf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(r)),this._blurMaterial=s_(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Ah)}_sceneToCubeUV(t,e,n,s,r){let c=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Yf),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new wn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ne(new Vi,v),p=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(Yf),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let I=this._cubeSize;Qc(s,M*I,T>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$f());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ah)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zf[(s-r-1)%Zf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],b=0;for(let F=0;F<vs;++F){let B=F/v,S=Math.exp(-B*B/2);p.push(S),F===0?b+=S:F<m&&(b+=2*S)}for(let F=0;F<p.length;F++)p[F]=p[F]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let M=this._sizeLods[s],I=3*M*(s>T-yr?s-T+yr:0),R=4*(this._cubeSize-M);Qc(e,I,R,3*M,2*M),c.setRenderTarget(e),c.render(u,Ah)}};function i_(i){let t=[],e=[],n=[],s=i,r=i-yr+1+qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-yr?c=qf[o-i+yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),T=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){let F=R%3*2/3-1,B=R>2?0:-1,S=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];b.set(S,v*g*R),T.set(d,m*g*R);let w=[R,R,R,R,R,R];M.set(w,p*g*R)}let I=new He;I.setAttribute("position",new Ge(b,v)),I.setAttribute("uv",new Ge(T,m)),I.setAttribute("faceIndex",new Ge(M,p)),t.push(I),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jf(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s_(i,t,e){let n=new Float32Array(vs),s=new N(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function $f(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Kf(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function r_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===dc||c===pc,h=c===ps||c===ms;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new tl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new tl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let T=0,M=b.length;T<M;T+=3){let I=b[T+0],R=b[T+1],F=b[T+2];d.push(I,R,R,F,F,I)}}else if(g!==void 0){let b=g.array;v=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){let I=T+0,R=T+1,F=T+2;d.push(I,R,R,F,F,I)}}else return;let m=new(Mh(d)?Qr:Kr)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function c_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h_(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=a.attributes.position.count*T,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*I*4*u),F=new Zr(R,M,I,u);F.type=On,F.needsUpdate=!0;let B=T*4;for(let w=0;w<u;w++){let x=m[w],P=p[w],H=b[w],G=M*I*4*w;for(let $=0;$<x.count;$++){let Z=$*B;f===!0&&(s.fromBufferAttribute(x,$),R[G+Z+0]=s.x,R[G+Z+1]=s.y,R[G+Z+2]=s.z,R[G+Z+3]=0),g===!0&&(s.fromBufferAttribute(P,$),R[G+Z+4]=s.x,R[G+Z+5]=s.y,R[G+Z+6]=s.z,R[G+Z+7]=0),v===!0&&(s.fromBufferAttribute(H,$),R[G+Z+8]=s.x,R[G+Z+9]=s.y,R[G+Z+10]=s.z,R[G+Z+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:F,size:new pt(M,I)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var gd=new mn,Qf=new oo(1,1),_d=new Zr,xd=new Na,yd=new to,jf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Je(e,n)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Je(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Je(e,n)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qf.compareFunction=yh,r=Qf):r=gd,e.setTexture2D(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yd,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function P_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,t){i.uniform1fv(this.addr,t)}function L_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function N_(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function V_(i,t){i.uniform3iv(this.addr,t)}function H_(i,t){i.uniform4iv(this.addr,t)}function G_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function q_(i,t){i.uniform4uiv(this.addr,t)}function Y_(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gd,r[o])}function Z_(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yd,r[o])}function $_(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function K_(i){switch(i){case 5126:return D_;case 35664:return L_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return B_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return $_}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P_(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function Q_(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sd(e,l===void 0?new Lh(a,i,t):new Uh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Nh(a),sd(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j_=37297,tx=0;function ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new ie;function nx(i){pe._getMatrix(od,pe.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ex(i.getShaderSource(t),a)}else return r}function ix(i,t){let e=nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(i,t){let e;switch(t){case xf:e="Linear";break;case yf:e="Reinhard";break;case vf:e="Cineon";break;case Mf:e="ACESFilmic";break;case Sf:e="AgX";break;case wf:e="Neutral";break;case bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new N;function rx(){pe.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lo(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(lx,ux)}var hx=new Map;function ux(i,t){let e=ae[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(fx,dx)}function dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function _x(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fc:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function xx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=px(e),l=mx(e),h=gx(e),u=_x(e),d=xx(e),f=ox(e),g=ax(r),v=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Mi?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Fh(o),o=cd(o,e),o=ld(o,e),a=Fh(a),a=cd(a,e),a=ld(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+m+o,M=b+p+a,I=rd(s,s.VERTEX_SHADER,T),R=rd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,I),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(x){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(I)||"",G=s.getShaderInfoLog(R)||"",$=P.trim(),Z=H.trim(),at=G.trim(),Y=!0,xt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,R);else{let Ct=ad(s,I,"vertex"),Mt=ad(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+$+`
`+Ct+`
`+Mt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Z===""||at==="")&&(xt=!1);xt&&(x.diagnostics={runnable:Y,programLog:$,vertexShader:{log:Z,prefix:m},fragmentShader:{log:at,prefix:p}})}s.deleteShader(I),s.deleteShader(R),B=new vr(s,v),S=cx(s,v)}let B;this.getUniforms=function(){return B===void 0&&F(this),B};let S;this.getAttributes=function(){return S===void 0&&F(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,j_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}var vx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}};function Mx(i,t,e,n,s,r,o){let a=new $r,c=new Bh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,x,P,H){let G=P.fog,$=H.geometry,Z=S.isMeshStandardMaterial?P.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),Y=at&&at.mapping===Ao?at.image.height:null,xt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=Ct!==void 0?Ct.length:0,ee=0;$.morphAttributes.position!==void 0&&(ee=1),$.morphAttributes.normal!==void 0&&(ee=2),$.morphAttributes.color!==void 0&&(ee=3);let he,ge,ce,j;if(xt){let de=Kn[xt];he=de.vertexShader,ge=de.fragmentShader}else he=S.vertexShader,ge=S.fragmentShader,c.update(S),ce=c.getVertexShaderID(S),j=c.getFragmentShaderID(S);let ot=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,Bt=H.isBatchedMesh===!0,se=!!S.map,Te=!!S.matcap,L=!!at,st=!!S.aoMap,Q=!!S.lightMap,et=!!S.bumpMap,tt=!!S.normalMap,yt=!!S.displacementMap,ct=!!S.emissiveMap,vt=!!S.metalnessMap,K=!!S.roughnessMap,$t=S.anisotropy>0,C=S.clearcoat>0,y=S.dispersion>0,V=S.iridescence>0,q=S.sheen>0,rt=S.transmission>0,J=$t&&!!S.anisotropyMap,Ot=C&&!!S.clearcoatMap,mt=C&&!!S.clearcoatNormalMap,Nt=C&&!!S.clearcoatRoughnessMap,zt=V&&!!S.iridescenceMap,ht=V&&!!S.iridescenceThicknessMap,bt=q&&!!S.sheenColorMap,Zt=q&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,Et=!!S.specularColorMap,jt=!!S.specularIntensityMap,O=rt&&!!S.transmissionMap,dt=rt&&!!S.thicknessMap,_t=!!S.gradientMap,Lt=!!S.alphaMap,ut=S.alphaTest>0,nt=!!S.alphaHash,wt=!!S.extensions,te=Mi;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ee={shaderID:xt,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:ge,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:Te,envMap:L,envMapMode:L&&at.mapping,envMapCubeUVHeight:Y,aoMap:st,lightMap:Q,bumpMap:et,normalMap:tt,displacementMap:d&&yt,emissiveMap:ct,normalMapObjectSpace:tt&&S.normalMapType===Cf,normalMapTangentSpace:tt&&S.normalMapType===xh,metalnessMap:vt,roughnessMap:K,anisotropy:$t,anisotropyMap:J,clearcoat:C,clearcoatMap:Ot,clearcoatNormalMap:mt,clearcoatRoughnessMap:Nt,dispersion:y,iridescence:V,iridescenceMap:zt,iridescenceThicknessMap:ht,sheen:q,sheenColorMap:bt,sheenRoughnessMap:Zt,specularMap:Dt,specularColorMap:Et,specularIntensityMap:jt,transmission:rt,transmissionMap:O,thicknessMap:dt,gradientMap:_t,opaque:S.transparent===!1&&S.blending===rs&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:ut,alphaHash:nt,combine:S.combine,mapUv:se&&v(S.map.channel),aoMapUv:st&&v(S.aoMap.channel),lightMapUv:Q&&v(S.lightMap.channel),bumpMapUv:et&&v(S.bumpMap.channel),normalMapUv:tt&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:ct&&v(S.emissiveMap.channel),metalnessMapUv:vt&&v(S.metalnessMap.channel),roughnessMapUv:K&&v(S.roughnessMap.channel),anisotropyMapUv:J&&v(S.anisotropyMap.channel),clearcoatMapUv:Ot&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&v(S.sheenRoughnessMap.channel),specularMapUv:Dt&&v(S.specularMap.channel),specularColorMapUv:Et&&v(S.specularColorMap.channel),specularIntensityMapUv:jt&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:Lt&&v(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(tt||$t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(se||Lt),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let x in S.defines)w.push(x),w.push(S.defines[x]);return S.isRawShaderMaterial===!1&&(b(w,S),T(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function T(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let w=g[S.type],x;if(w){let P=Kn[w];x=zf.clone(P.uniforms)}else x=S.uniforms;return x}function I(S,w){let x;for(let P=0,H=h.length;P<H;P++){let G=h[P];if(G.cacheKey===w){x=G,++x.usedTimes;break}}return x===void 0&&(x=new yx(i,w,S,r),h.push(x)),x}function R(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function F(S){c.remove(S)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:F,programs:h,dispose:B}}function bx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Sx),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function wx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ax=0;function Cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){let t=new Tx,e=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Se,o=new Se;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,T=0,M=0,I=0,R=0,F=0;l.sort(Cx);for(let S=0,w=l.length;S<w;S++){let x=l[S],P=x.color,H=x.intensity,G=x.distance,$=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=P.r*H,u+=P.g*H,d+=P.b*H;else if(x.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(x.sh.coefficients[Z],H);F++}else if(x.isDirectionalLight){let Z=t.get(x);if(Z.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let at=x.shadow,Y=e.get(x);Y.shadowIntensity=at.intensity,Y.shadowBias=at.bias,Y.shadowNormalBias=at.normalBias,Y.shadowRadius=at.radius,Y.shadowMapSize=at.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=x.shadow.matrix,b++}n.directional[f]=Z,f++}else if(x.isSpotLight){let Z=t.get(x);Z.position.setFromMatrixPosition(x.matrixWorld),Z.color.copy(P).multiplyScalar(H),Z.distance=G,Z.coneCos=Math.cos(x.angle),Z.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),Z.decay=x.decay,n.spot[v]=Z;let at=x.shadow;if(x.map&&(n.spotLightMap[I]=x.map,I++,at.updateMatrices(x),x.castShadow&&R++),n.spotLightMatrix[v]=at.matrix,x.castShadow){let Y=e.get(x);Y.shadowIntensity=at.intensity,Y.shadowBias=at.bias,Y.shadowNormalBias=at.normalBias,Y.shadowRadius=at.radius,Y.shadowMapSize=at.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=$,M++}v++}else if(x.isRectAreaLight){let Z=t.get(x);Z.color.copy(P).multiplyScalar(H),Z.halfWidth.set(x.width*.5,0,0),Z.halfHeight.set(0,x.height*.5,0),n.rectArea[m]=Z,m++}else if(x.isPointLight){let Z=t.get(x);if(Z.color.copy(x.color).multiplyScalar(x.intensity),Z.distance=x.distance,Z.decay=x.decay,x.castShadow){let at=x.shadow,Y=e.get(x);Y.shadowIntensity=at.intensity,Y.shadowBias=at.bias,Y.shadowNormalBias=at.normalBias,Y.shadowRadius=at.radius,Y.shadowMapSize=at.mapSize,Y.shadowCameraNear=at.camera.near,Y.shadowCameraFar=at.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=x.shadow.matrix,T++}n.point[g]=Z,g++}else if(x.isHemisphereLight){let Z=t.get(x);Z.skyColor.copy(x.color).multiplyScalar(H),Z.groundColor.copy(x.groundColor).multiplyScalar(H),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==b||B.numPointShadows!==T||B.numSpotShadows!==M||B.numSpotMaps!==I||B.numLightProbes!==F)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=F,B.directionalLength=f,B.pointLength=g,B.spotLength=v,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=b,B.numPointShadows=T,B.numSpotShadows=M,B.numSpotMaps=I,B.numLightProbes=F,n.version=Ax++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let T=l[p];if(T.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(T.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function pd(i){let t=new Rx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ix(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pd(i),t.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,t,e){let n=new lr,s=new pt,r=new pt,o=new ke,a=new qa({depthPacking:Af}),c=new Ya,l={},h=e.maxTextureSize,u={[mi]:tn,[tn]:mi,[an]:an},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Px,fragmentShader:Dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(R,F,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),P=i.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let H=p!==$n&&this.type===$n,G=p===$n&&this.type!==$n;for(let $=0,Z=R.length;$<Z;$++){let at=R[$],Y=at.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let xt=Y.getFrameExtents();if(s.multiply(xt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,Y.mapSize.y=r.y)),Y.map===null||H===!0||G===!0){let Mt=this.type!==$n?{minFilter:yn,magFilter:yn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Yn(s.x,s.y,Mt),Y.map.texture.name=at.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Ct=Y.getViewportCount();for(let Mt=0;Mt<Ct;Mt++){let ee=Y.getViewport(Mt);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),P.viewport(o),Y.updateMatrices(at,Mt),n=Y.getFrustum(),M(F,B,Y.camera,at,this.type)}Y.isPointLightShadow!==!0&&this.type===$n&&b(Y,B),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,x)};function b(R,F){let B=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Yn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(F,null,B,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(F,null,B,f,v,null)}function T(R,F,B,S){let w=null,x=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(x!==void 0)w=x;else if(w=B.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let P=w.uuid,H=F.uuid,G=l[P];G===void 0&&(G={},l[P]=G);let $=G[H];$===void 0&&($=w.clone(),G[H]=$,F.addEventListener("dispose",I)),w=$}if(w.visible=F.visible,w.wireframe=F.wireframe,S===$n?w.side=F.shadowSide!==null?F.shadowSide:F.side:w.side=F.shadowSide!==null?F.shadowSide:u[F.side],w.alphaMap=F.alphaMap,w.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,w.map=F.map,w.clipShadows=F.clipShadows,w.clippingPlanes=F.clippingPlanes,w.clipIntersection=F.clipIntersection,w.displacementMap=F.displacementMap,w.displacementScale=F.displacementScale,w.displacementBias=F.displacementBias,w.wireframeLinewidth=F.wireframeLinewidth,w.linewidth=F.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=B}return w}function M(R,F,B,S,w){if(R.visible===!1)return;if(R.layers.test(F.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===$n)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let H=t.update(R),G=R.material;if(Array.isArray(G)){let $=H.groups;for(let Z=0,at=$.length;Z<at;Z++){let Y=$[Z],xt=G[Y.materialIndex];if(xt&&xt.visible){let Ct=T(R,xt,S,w);R.onBeforeShadow(i,R,F,B,H,Ct,Y),i.renderBufferDirect(B,null,H,Ct,R,Y),R.onAfterShadow(i,R,F,B,H,Ct,Y)}}}else if(G.visible){let $=T(R,G,S,w);R.onBeforeShadow(i,R,F,B,H,$,null),i.renderBufferDirect(B,null,H,$,R,null),R.onAfterShadow(i,R,F,B,H,$,null)}}let P=R.children;for(let H=0,G=P.length;H<G;H++)M(P[H],F,B,S,w)}function I(R){R.target.removeEventListener("dispose",I);for(let B in l){let S=l[B],w=R.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Ux={[rc]:oc,[ac]:hc,[cc]:uc,[os]:lc,[oc]:rc,[hc]:ac,[uc]:cc,[lc]:os};function Nx(i,t){function e(){let O=!1,dt=new ke,_t=null,Lt=new ke(0,0,0,0);return{setMask:function(ut){_t!==ut&&!O&&(i.colorMask(ut,ut,ut,ut),_t=ut)},setLocked:function(ut){O=ut},setClear:function(ut,nt,wt,te,Ee){Ee===!0&&(ut*=te,nt*=te,wt*=te),dt.set(ut,nt,wt,te),Lt.equals(dt)===!1&&(i.clearColor(ut,nt,wt,te),Lt.copy(dt))},reset:function(){O=!1,_t=null,Lt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,_t=null,Lt=null,ut=null;return{setReversed:function(nt){if(dt!==nt){let wt=t.get("EXT_clip_control");nt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;let te=ut;ut=null,this.setClear(te)}},getReversed:function(){return dt},setTest:function(nt){nt?ot(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(nt){_t!==nt&&!O&&(i.depthMask(nt),_t=nt)},setFunc:function(nt){if(dt&&(nt=Ux[nt]),Lt!==nt){switch(nt){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){ut!==nt&&(dt&&(nt=1-nt),i.clearDepth(nt),ut=nt)},reset:function(){O=!1,_t=null,Lt=null,ut=null,dt=!1}}}function s(){let O=!1,dt=null,_t=null,Lt=null,ut=null,nt=null,wt=null,te=null,Ee=null;return{setTest:function(de){O||(de?ot(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(de){dt!==de&&!O&&(i.stencilMask(de),dt=de)},setFunc:function(de,ln,hn){(_t!==de||Lt!==ln||ut!==hn)&&(i.stencilFunc(de,ln,hn),_t=de,Lt=ln,ut=hn)},setOp:function(de,ln,hn){(nt!==de||wt!==ln||te!==hn)&&(i.stencilOp(de,ln,hn),nt=de,wt=ln,te=hn)},setLocked:function(de){O=de},setClear:function(de){Ee!==de&&(i.clearStencil(de),Ee=de)},reset:function(){O=!1,dt=null,_t=null,Lt=null,ut=null,nt=null,wt=null,te=null,Ee=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,T=null,M=null,I=null,R=null,F=new qt(0,0,0),B=0,S=!1,w=null,x=null,P=null,H=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=at>=1):Y.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=at>=2);let xt=null,Ct={},Mt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),he=new ke().fromArray(Mt),ge=new ke().fromArray(ee);function ce(O,dt,_t,Lt){let ut=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<_t;wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(dt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return nt}let j={};j[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(os),et(!1),tt(oh),ot(i.CULL_FACE),st(vi);function ot(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Pt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ht(O,dt){return u[O]!==dt?(i.bindFramebuffer(O,dt),u[O]=dt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Bt(O,dt){let _t=f,Lt=!1;if(O){_t=d.get(dt),_t===void 0&&(_t=[],d.set(dt,_t));let ut=O.textures;if(_t.length!==ut.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,wt=ut.length;nt<wt;nt++)_t[nt]=i.COLOR_ATTACHMENT0+nt;_t.length=ut.length,Lt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(_t)}function se(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Te={[ki]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};Te[tf]=i.MIN,Te[ef]=i.MAX;let L={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function st(O,dt,_t,Lt,ut,nt,wt,te,Ee,de){if(O===vi){v===!0&&(Pt(i.BLEND),v=!1);return}if(v===!1&&(ot(i.BLEND),v=!0),O!==Ku){if(O!==m||de!==S){if((p!==ki||M!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,M=ki),de)switch(O){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,T=null,I=null,R=null,F.set(0,0,0),B=0,m=O,S=de}return}ut=ut||dt,nt=nt||_t,wt=wt||Lt,(dt!==p||ut!==M)&&(i.blendEquationSeparate(Te[dt],Te[ut]),p=dt,M=ut),(_t!==b||Lt!==T||nt!==I||wt!==R)&&(i.blendFuncSeparate(L[_t],L[Lt],L[nt],L[wt]),b=_t,T=Lt,I=nt,R=wt),(te.equals(F)===!1||Ee!==B)&&(i.blendColor(te.r,te.g,te.b,Ee),F.copy(te),B=Ee),m=O,S=!1}function Q(O,dt){O.side===an?Pt(i.CULL_FACE):ot(i.CULL_FACE);let _t=O.side===tn;dt&&(_t=!_t),et(_t),O.blending===rs&&O.transparent===!1?st(vi):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Lt=O.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function tt(O){O!==Ju?(ot(i.CULL_FACE),O!==x&&(O===oh?i.cullFace(i.BACK):O===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),x=O}function yt(O){O!==P&&(Z&&i.lineWidth(O),P=O)}function ct(O,dt,_t){O?(ot(i.POLYGON_OFFSET_FILL),(H!==dt||G!==_t)&&(i.polygonOffset(dt,_t),H=dt,G=_t)):Pt(i.POLYGON_OFFSET_FILL)}function vt(O){O?ot(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function K(O){O===void 0&&(O=i.TEXTURE0+$-1),xt!==O&&(i.activeTexture(O),xt=O)}function $t(O,dt,_t){_t===void 0&&(xt===null?_t=i.TEXTURE0+$-1:_t=xt);let Lt=Ct[_t];Lt===void 0&&(Lt={type:void 0,texture:void 0},Ct[_t]=Lt),(Lt.type!==O||Lt.texture!==dt)&&(xt!==_t&&(i.activeTexture(_t),xt=_t),i.bindTexture(O,dt||j[O]),Lt.type=O,Lt.texture=dt)}function C(){let O=Ct[xt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(O){he.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function Zt(O){ge.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ge.copy(O))}function Dt(O,dt){let _t=l.get(dt);_t===void 0&&(_t=new WeakMap,l.set(dt,_t));let Lt=_t.get(O);Lt===void 0&&(Lt=i.getUniformBlockIndex(dt,O.name),_t.set(O,Lt))}function Et(O,dt){let Lt=l.get(dt).get(O);c.get(dt)!==Lt&&(i.uniformBlockBinding(dt,Lt,O.__bindingPointIndex),c.set(dt,Lt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,Ct={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,T=null,M=null,I=null,R=null,F=new qt(0,0,0),B=0,S=!1,w=null,x=null,P=null,H=null,G=null,he.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Pt,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:se,setBlending:st,setMaterial:Q,setFlipSided:et,setCullFace:tt,setLineWidth:yt,setPolygonOffset:ct,setScissorTest:vt,activeTexture:K,bindTexture:$t,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:zt,texImage3D:ht,updateUBOMapping:Dt,uniformBlockBinding:Et,texStorage2D:mt,texStorage3D:Nt,texSubImage2D:q,texSubImage3D:rt,compressedTexSubImage2D:J,compressedTexSubImage3D:Ot,scissor:bt,viewport:Zt,reset:jt}}function Fx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Yr("canvas")}function v(C,y,V){let q=1,rt=$t(C);if((rt.width>V||rt.height>V)&&(q=V/Math.max(rt.width,rt.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(q*rt.width),Ot=Math.floor(q*rt.height);u===void 0&&(u=g(J,Ot));let mt=y?g(J,Ot):u;return mt.width=J,mt.height=Ot,mt.getContext("2d").drawImage(C,0,0,J,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+Ot+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,y,V,q,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=y;if(y===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),y===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let Ot=rt?Xr:pe.getTransfer(q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Ot===be?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(C,y){let V;return C?y===null||y===Yi||y===gr?V=i.DEPTH24_STENCIL8:y===On?V=i.DEPTH32F_STENCIL8:y===pr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===gr?V=i.DEPTH_COMPONENT24:y===On?V=i.DEPTH_COMPONENT32F:y===pr&&(V=i.DEPTH_COMPONENT16),V}function I(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Nn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function R(C){let y=C.target;y.removeEventListener("dispose",R),B(y),y.isVideoTexture&&h.delete(y)}function F(C){let y=C.target;y.removeEventListener("dispose",F),w(y)}function B(C){let y=n.get(C);if(y.__webglInit===void 0)return;let V=C.source,q=d.get(V);if(q){let rt=q[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(C),Object.keys(q).length===0&&d.delete(V)}n.remove(C)}function S(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let V=C.source,q=d.get(V);delete q[y.__cacheKey],o.memory.textures--}function w(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let rt=0;rt<y.__webglFramebuffer[q].length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[q][rt]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=C.textures;for(let q=0,rt=V.length;q<rt;q++){let J=n.get(V[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(C)}let x=0;function P(){x=0}function H(){let C=x;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),x+=1,C}function G(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function $(C,y){let V=n.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function Z(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){j(V,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function at(C,y){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){j(V,C,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Y(C,y){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ot(V,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let xt={[Ca]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},Ct={[yn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Mt={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[If]:i.LESS,[yh]:i.LEQUAL,[Pf]:i.EQUAL,[Uf]:i.GEQUAL,[Df]:i.GREATER,[Lf]:i.NOTEQUAL};function ee(C,y){if(y.type===On&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Nn||y.magFilter===mc||y.magFilter===Co||y.magFilter===qi||y.minFilter===Nn||y.minFilter===mc||y.minFilter===Co||y.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,xt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,xt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,xt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ct[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ct[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yn||y.minFilter!==Co&&y.minFilter!==qi||y.type===On&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function he(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",R));let q=y.source,rt=d.get(q);rt===void 0&&(rt={},d.set(q,rt));let J=G(y);if(J!==C.__cacheKey){rt[J]===void 0&&(rt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[J].usedTimes++;let Ot=rt[C.__cacheKey];Ot!==void 0&&(rt[C.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(y)),C.__cacheKey=J,C.__webglTexture=rt[J].texture}return V}function ge(C,y,V){return Math.floor(Math.floor(C/V)/y)}function ce(C,y,V,q){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,q,y.data);else{J.sort((ht,bt)=>ht.start-bt.start);let Ot=0;for(let ht=1;ht<J.length;ht++){let bt=J[Ot],Zt=J[ht],Dt=bt.start+bt.count,Et=ge(Zt.start,y.width,4),jt=ge(bt.start,y.width,4);Zt.start<=Dt+1&&Et===jt&&ge(Zt.start+Zt.count-1,y.width,4)===Et?bt.count=Math.max(bt.count,Zt.start+Zt.count-bt.start):(++Ot,J[Ot]=Zt)}J.length=Ot+1;let mt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ht=0,bt=J.length;ht<bt;ht++){let Zt=J[ht],Dt=Math.floor(Zt.start/4),Et=Math.ceil(Zt.count/4),jt=Dt%y.width,O=Math.floor(Dt/y.width),dt=Et,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,jt,O,dt,_t,V,q,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function j(C,y,V){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);let rt=he(C,y),J=y.source;e.bindTexture(q,C.__webglTexture,i.TEXTURE0+V);let Ot=n.get(J);if(J.version!==Ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let mt=pe.getPrimaries(pe.workingColorSpace),Nt=y.colorSpace===bi?null:pe.getPrimaries(y.colorSpace),zt=y.colorSpace===bi||mt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ht=v(y.image,!1,s.maxTextureSize);ht=K(y,ht);let bt=r.convert(y.format,y.colorSpace),Zt=r.convert(y.type),Dt=T(y.internalFormat,bt,Zt,y.colorSpace,y.isVideoTexture);ee(q,y);let Et,jt=y.mipmaps,O=y.isVideoTexture!==!0,dt=Ot.__version===void 0||rt===!0,_t=J.dataReady,Lt=I(y,ht);if(y.isDepthTexture)Dt=M(y.format===_r,y.type),dt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Dt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ht.width,ht.height,0,bt,Zt,null));else if(y.isDataTexture)if(jt.length>0){O&&dt&&e.texStorage2D(i.TEXTURE_2D,Lt,Dt,jt[0].width,jt[0].height);for(let ut=0,nt=jt.length;ut<nt;ut++)Et=jt[ut],O?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et.width,Et.height,bt,Zt,Et.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,Et.width,Et.height,0,bt,Zt,Et.data);y.generateMipmaps=!1}else O?(dt&&e.texStorage2D(i.TEXTURE_2D,Lt,Dt,ht.width,ht.height),_t&&ce(y,ht,bt,Zt)):e.texImage2D(i.TEXTURE_2D,0,Dt,ht.width,ht.height,0,bt,Zt,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Dt,jt[0].width,jt[0].height,ht.depth);for(let ut=0,nt=jt.length;ut<nt;ut++)if(Et=jt[ut],y.format!==Rn)if(bt!==null)if(O){if(_t)if(y.layerUpdates.size>0){let wt=Eh(Et.width,Et.height,y.format,y.type);for(let te of y.layerUpdates){let Ee=Et.data.subarray(te*wt/Et.data.BYTES_PER_ELEMENT,(te+1)*wt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,te,Et.width,Et.height,1,bt,Ee)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Et.width,Et.height,ht.depth,bt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,Et.width,Et.height,ht.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Et.width,Et.height,ht.depth,bt,Zt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Dt,Et.width,Et.height,ht.depth,0,bt,Zt,Et.data)}else{O&&dt&&e.texStorage2D(i.TEXTURE_2D,Lt,Dt,jt[0].width,jt[0].height);for(let ut=0,nt=jt.length;ut<nt;ut++)Et=jt[ut],y.format!==Rn?bt!==null?O?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Et.width,Et.height,bt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Dt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et.width,Et.height,bt,Zt,Et.data):e.texImage2D(i.TEXTURE_2D,ut,Dt,Et.width,Et.height,0,bt,Zt,Et.data)}else if(y.isDataArrayTexture)if(O){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Dt,ht.width,ht.height,ht.depth),_t)if(y.layerUpdates.size>0){let ut=Eh(ht.width,ht.height,y.format,y.type);for(let nt of y.layerUpdates){let wt=ht.data.subarray(nt*ut/ht.data.BYTES_PER_ELEMENT,(nt+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,bt,Zt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Zt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ht.width,ht.height,ht.depth,0,bt,Zt,ht.data);else if(y.isData3DTexture)O?(dt&&e.texStorage3D(i.TEXTURE_3D,Lt,Dt,ht.width,ht.height,ht.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Zt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ht.width,ht.height,ht.depth,0,bt,Zt,ht.data);else if(y.isFramebufferTexture){if(dt)if(O)e.texStorage2D(i.TEXTURE_2D,Lt,Dt,ht.width,ht.height);else{let ut=ht.width,nt=ht.height;for(let wt=0;wt<Lt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Dt,ut,nt,0,bt,Zt,null),ut>>=1,nt>>=1}}else if(jt.length>0){if(O&&dt){let ut=$t(jt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Dt,ut.width,ut.height)}for(let ut=0,nt=jt.length;ut<nt;ut++)Et=jt[ut],O?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt,Zt,Et):e.texImage2D(i.TEXTURE_2D,ut,Dt,bt,Zt,Et);y.generateMipmaps=!1}else if(O){if(dt){let ut=$t(ht);e.texStorage2D(i.TEXTURE_2D,Lt,Dt,ut.width,ut.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Zt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Dt,bt,Zt,ht);m(y)&&p(q),Ot.__version=J.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ot(C,y,V){if(y.image.length!==6)return;let q=he(C,y),rt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let J=n.get(rt);if(rt.version!==J.__version||q===!0){e.activeTexture(i.TEXTURE0+V);let Ot=pe.getPrimaries(pe.workingColorSpace),mt=y.colorSpace===bi?null:pe.getPrimaries(y.colorSpace),Nt=y.colorSpace===bi||Ot===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let zt=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!zt&&!ht?bt[nt]=v(y.image[nt],!0,s.maxCubemapSize):bt[nt]=ht?y.image[nt].image:y.image[nt],bt[nt]=K(y,bt[nt]);let Zt=bt[0],Dt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),jt=T(y.internalFormat,Dt,Et,y.colorSpace),O=y.isVideoTexture!==!0,dt=J.__version===void 0||q===!0,_t=rt.dataReady,Lt=I(y,Zt);ee(i.TEXTURE_CUBE_MAP,y);let ut;if(zt){O&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,jt,Zt.width,Zt.height);for(let nt=0;nt<6;nt++){ut=bt[nt].mipmaps;for(let wt=0;wt<ut.length;wt++){let te=ut[wt];y.format!==Rn?Dt!==null?O?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,te.width,te.height,Dt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,jt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,te.width,te.height,Dt,Et,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,jt,te.width,te.height,0,Dt,Et,te.data)}}}else{if(ut=y.mipmaps,O&&dt){ut.length>0&&Lt++;let nt=$t(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,Dt,Et,bt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,bt[nt].width,bt[nt].height,0,Dt,Et,bt[nt].data);for(let wt=0;wt<ut.length;wt++){let Ee=ut[wt].image[nt].image;O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Ee.width,Ee.height,Dt,Et,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,jt,Ee.width,Ee.height,0,Dt,Et,Ee.data)}}else{O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Dt,Et,bt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Dt,Et,bt[nt]);for(let wt=0;wt<ut.length;wt++){let te=ut[wt];O?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Dt,Et,te.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,jt,Dt,Et,te.image[nt])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),J.__version=rt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Pt(C,y,V,q,rt,J){let Ot=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Nt=T(V.internalFormat,Ot,mt,V.colorSpace),zt=n.get(y),ht=n.get(V);if(ht.__renderTarget=y,!zt.__hasExternalTextures){let bt=Math.max(1,y.width>>J),Zt=Math.max(1,y.height>>J);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,Nt,bt,Zt,y.depth,0,Ot,mt,null):e.texImage2D(rt,J,Nt,bt,Zt,0,Ot,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,rt,ht.__webglTexture,0,yt(y)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,rt,ht.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(C,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let q=y.depthTexture,rt=q&&q.isDepthTexture?q.type:null,J=M(y.stencilBuffer,rt),Ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=yt(y);ct(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,C)}else{let q=y.textures;for(let rt=0;rt<q.length;rt++){let J=q[rt],Ot=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),Nt=T(J.internalFormat,Ot,mt,J.colorSpace),zt=yt(y);V&&ct(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Nt,y.width,y.height):ct(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let rt=q.__webglTexture,J=yt(y);if(y.depthTexture.format===nr)ct(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(y.depthTexture.format===_r)ct(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function se(C){let y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",rt)};q.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=C.texture.mipmaps;q&&q.length>0?Bt(y.__webglFramebuffer[0],C):Bt(y.__webglFramebuffer,C)}else if(V){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),Ht(y.__webglDepthbuffer[q],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ht(y.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(C,y,V){let q=n.get(C);y!==void 0&&Pt(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&se(C)}function L(C){let y=C.texture,V=n.get(C),q=n.get(y);C.addEventListener("dispose",F);let rt=C.textures,J=C.isWebGLCubeRenderTarget===!0,Ot=rt.length>1;if(Ot||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let Nt=0;Nt<y.mipmaps.length;Nt++)V.__webglFramebuffer[mt][Nt]=i.createFramebuffer()}else V.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<y.mipmaps.length;mt++)V.__webglFramebuffer[mt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let mt=0,Nt=rt.length;mt<Nt;mt++){let zt=n.get(rt[mt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ct(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<rt.length;mt++){let Nt=rt[mt];V.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);let zt=r.convert(Nt.format,Nt.colorSpace),ht=r.convert(Nt.type),bt=T(Nt.internalFormat,zt,ht,Nt.colorSpace,C.isXRRenderTarget===!0),Zt=yt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,bt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ee(i.TEXTURE_CUBE_MAP,y);for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Nt=0;Nt<y.mipmaps.length;Nt++)Pt(V.__webglFramebuffer[mt][Nt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Nt);else Pt(V.__webglFramebuffer[mt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let mt=0,Nt=rt.length;mt<Nt;mt++){let zt=rt[mt],ht=n.get(zt),bt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(bt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),ee(bt,zt),Pt(V.__webglFramebuffer,C,zt,i.COLOR_ATTACHMENT0+mt,bt,0),m(zt)&&p(bt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,q.__webglTexture),ee(mt,y),y.mipmaps&&y.mipmaps.length>0)for(let Nt=0;Nt<y.mipmaps.length;Nt++)Pt(V.__webglFramebuffer[Nt],C,y,i.COLOR_ATTACHMENT0,mt,Nt);else Pt(V.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,mt,0);m(y)&&p(mt),e.unbindTexture()}C.depthBuffer&&se(C)}function st(C){let y=C.textures;for(let V=0,q=y.length;V<q;V++){let rt=y[V];if(m(rt)){let J=b(C),Ot=n.get(rt).__webglTexture;e.bindTexture(J,Ot),p(J),e.unbindTexture()}}}let Q=[],et=[];function tt(C){if(C.samples>0){if(ct(C)===!1){let y=C.textures,V=C.width,q=C.height,rt=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(C),mt=y.length>1;if(mt)for(let zt=0;zt<y.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Nt=C.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let zt=0;zt<y.length;zt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let ht=n.get(y[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,rt,i.NEAREST),c===!0&&(Q.length=0,et.length=0,Q.push(i.COLOR_ATTACHMENT0+zt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(J),et.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let zt=0;zt<y.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let ht=n.get(y[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function yt(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(C){let y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function K(C,y){let V=C.colorSpace,q=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==as&&V!==bi&&(pe.getTransfer(V)===be?(q!==Rn||rt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=P,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=at,this.setTextureCube=Y,this.rebindTextures=Te,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ct}function Bx(i,t){function e(n,s=bi){let r,o=pe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===mr)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Rn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Ro||n===Io||n===Po||n===Do)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===wc||n===Tc||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Cc||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Cc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===zc||n===kc||n===Vc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Ox,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new zh,p={},b=e.getContextAttributes(),T=null,M=null,I=[],R=[],F=new pt,B=null,S=new rn;S.viewport=new ke;let w=new rn;w.viewport=new ke;let x=[S,w],P=new ic,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=I[j];return ot===void 0&&(ot=new rr,I[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=I[j];return ot===void 0&&(ot=new rr,I[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=I[j];return ot===void 0&&(ot=new rr,I[j]=ot),ot.getHandSpace()};function $(j){let ot=R.indexOf(j.inputSource);if(ot===-1)return;let Pt=I[ot];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,l||o),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",at);for(let j=0;j<I.length;j++){let ot=R[j];ot!==null&&(R[j]=null,I[j].disconnect(ot))}H=null,G=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",at),b.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ht=null,Bt=null;b.depth&&(Bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=b.stencil?_r:nr,Ht=b.stencil?gr:Yi);let se={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(se),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Yn(d.textureWidth,d.textureHeight,{format:Rn,type:Bn,depthTexture:new oo(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(j){for(let ot=0;ot<j.removed.length;ot++){let Pt=j.removed[ot],Ht=R.indexOf(Pt);Ht>=0&&(R[Ht]=null,I[Ht].disconnect(Pt))}for(let ot=0;ot<j.added.length;ot++){let Pt=j.added[ot],Ht=R.indexOf(Pt);if(Ht===-1){for(let se=0;se<I.length;se++)if(se>=R.length){R.push(Pt),Ht=se;break}else if(R[se]===null){R[se]=Pt,Ht=se;break}if(Ht===-1)break}let Bt=I[Ht];Bt&&Bt.connect(Pt)}}let Y=new N,xt=new N;function Ct(j,ot,Pt){Y.setFromMatrixPosition(ot.matrixWorld),xt.setFromMatrixPosition(Pt.matrixWorld);let Ht=Y.distanceTo(xt),Bt=ot.projectionMatrix.elements,se=Pt.projectionMatrix.elements,Te=Bt[14]/(Bt[10]-1),L=Bt[14]/(Bt[10]+1),st=(Bt[9]+1)/Bt[5],Q=(Bt[9]-1)/Bt[5],et=(Bt[8]-1)/Bt[0],tt=(se[8]+1)/se[0],yt=Te*et,ct=Te*tt,vt=Ht/(-et+tt),K=vt*-et;if(ot.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(K),j.translateZ(vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Bt[10]===-1)j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let $t=Te+vt,C=L+vt,y=yt-K,V=ct+(Ht-K),q=st*L/C*$t,rt=Q*L/C*$t;j.projectionMatrix.makePerspective(y,V,q,rt,$t,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Mt(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ot=j.near,Pt=j.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),P.near=w.near=S.near=ot,P.far=w.far=S.far=Pt,(H!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,G=P.far),P.layers.mask=j.layers.mask|6,S.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let Ht=j.parent,Bt=P.cameras;Mt(P,Ht);for(let se=0;se<Bt.length;se++)Mt(Bt[se],Ht);Bt.length===2?Ct(P,S,w):P.projectionMatrix.copy(S.projectionMatrix),ee(j,P,Ht)};function ee(j,ot,Pt){Pt===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Da*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let he=null;function ge(j,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ht=!1;Pt.length!==P.cameras.length&&(P.cameras.length=0,Ht=!0);for(let L=0;L<Pt.length;L++){let st=Pt[L],Q=null;if(f!==null)Q=f.getViewport(st);else{let tt=u.getViewSubImage(d,st);Q=tt.viewport,L===0&&(t.setRenderTargetTextures(M,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(M))}let et=x[L];et===void 0&&(et=new rn,et.layers.enable(L),et.viewport=new ke,x[L]=et),et.matrix.fromArray(st.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(st.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ht===!0&&P.cameras.push(et)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(Pt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Bt&&Bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Pt.length;L++){let st=Pt[L].camera;if(st){let Q=p[st];Q||(Q=new ao,p[st]=Q);let et=u.getCameraImage(st);Q.sourceTexture=et}}}}for(let Pt=0;Pt<I.length;Pt++){let Ht=R[Pt],Bt=I[Pt];Ht!==null&&Bt!==void 0&&Bt.update(Ht,ot,l||o)}he&&he(j,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let ce=new md;ce.setAnimationLoop(ge),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},xs=new gn,kx=new Se;function Vx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,xs.copy(M),xs.x*=-1,xs.y*=-1,xs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(xs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let M=T.program;n.uniformBlockBinding(b,M)}function l(b,T){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(b,I);let R=t.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){let T=u();b.__bindingPointIndex=T;let M=i.createBuffer(),I=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let T=s[b.id],M=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,F=M.length;R<F;R++){let B=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,w=B.length;S<w;S++){let x=B[S];if(f(x,R,S,I)===!0){let P=x.__offset,H=Array.isArray(x.value)?x.value:[x.value],G=0;for(let $=0;$<H.length;$++){let Z=H[$],at=v(Z);typeof Z=="number"||typeof Z=="boolean"?(x.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,P+G,x.__data)):Z.isMatrix3?(x.__data[0]=Z.elements[0],x.__data[1]=Z.elements[1],x.__data[2]=Z.elements[2],x.__data[3]=0,x.__data[4]=Z.elements[3],x.__data[5]=Z.elements[4],x.__data[6]=Z.elements[5],x.__data[7]=0,x.__data[8]=Z.elements[6],x.__data[9]=Z.elements[7],x.__data[10]=Z.elements[8],x.__data[11]=0):(Z.toArray(x.__data,G),G+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,T,M,I){let R=b.value,F=T+"_"+M;if(I[F]===void 0)return typeof R=="number"||typeof R=="boolean"?I[F]=R:I[F]=R.clone(),!0;{let B=I[F];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return I[F]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function g(b){let T=b.uniforms,M=0,I=16;for(let F=0,B=T.length;F<B;F++){let S=Array.isArray(T[F])?T[F]:[T[F]];for(let w=0,x=S.length;w<x;w++){let P=S[w],H=Array.isArray(P.value)?P.value:[P.value];for(let G=0,$=H.length;G<$;G++){let Z=H[G],at=v(Z),Y=M%I,xt=Y%at.boundary,Ct=Y+xt;M+=xt,Ct!==0&&I-Ct<at.storage&&(M+=I-Ct),P.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=at.storage}}}let R=M%I;return R>0&&(M+=I-R),b.__size=M,b.__cache={},this}function v(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=pn;let R=0,F=0,B=null,S=-1,w=null,x=new ke,P=new ke,H=null,G=new qt(0),$=0,Z=e.width,at=e.height,Y=1,xt=null,Ct=null,Mt=new ke(0,0,Z,at),ee=new ke(0,0,Z,at),he=!1,ge=new lr,ce=!1,j=!1,ot=new Se,Pt=new N,Ht=new ke,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Te(){return B===null?Y:1}let L=n;function st(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let z="webgl2";if(L=st(z,E),L===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Q,et,tt,yt,ct,vt,K,$t,C,y,V,q,rt,J,Ot,mt,Nt,zt,ht,bt,Zt,Dt,Et,jt;function O(){Q=new o_(L),Q.init(),Dt=new Bx(L,Q),et=new j0(L,Q,t,Dt),tt=new Nx(L,Q),et.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),yt=new l_(L),ct=new bx,vt=new Fx(L,Q,tt,ct,et,Dt,yt),K=new e_(M),$t=new r_(M),C=new mm(L),Et=new K0(L,C),y=new a_(L,C,yt,Et),V=new u_(L,y,C,yt),ht=new h_(L,et,vt),mt=new t_(ct),q=new Mx(M,K,$t,Q,et,Et,mt),rt=new Vx(M,ct),J=new wx,Ot=new Ix(Q),zt=new $0(M,K,$t,tt,V,f,c),Nt=new Lx(M,V,et),jt=new Hx(L,yt,et,tt),bt=new Q0(L,Q,yt),Zt=new c_(L,Q,yt),yt.programs=q.programs,M.capabilities=et,M.extensions=Q,M.properties=ct,M.renderLists=J,M.shadowMap=Nt,M.state=tt,M.info=yt}O();let dt=new kh(M,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(Z,at,!1))},this.getSize=function(E){return E.set(Z,at)},this.setSize=function(E,z,W=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,at=z,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Z*Y,at*Y).floor()},this.setDrawingBufferSize=function(E,z,W){Z=E,at=z,Y=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(Mt)},this.setViewport=function(E,z,W,X){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,z,W,X),tt.viewport(x.copy(Mt).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,z,W,X){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,z,W,X),tt.scissor(P.copy(ee).multiplyScalar(Y).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){tt.setScissorTest(he=E)},this.setOpaqueSort=function(E){xt=E},this.setTransparentSort=function(E){Ct=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let X=0;if(E){let k=!1;if(B!==null){let ft=B.texture.format;k=ft===bc||ft===Mc||ft===vc}if(k){let ft=B.texture.type,Tt=ft===Bn||ft===Yi||ft===pr||ft===gr||ft===_c||ft===xc,Ft=zt.getClearColor(),It=zt.getClearAlpha(),Vt=Ft.r,Kt=Ft.g,Wt=Ft.b;Tt?(g[0]=Vt,g[1]=Kt,g[2]=Wt,g[3]=It,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Vt,v[1]=Kt,v[2]=Wt,v[3]=It,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),zt.dispose(),J.dispose(),Ot.dispose(),ct.dispose(),K.dispose(),$t.dispose(),V.dispose(),Et.dispose(),jt.dispose(),q.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",hn),dt.removeEventListener("sessionend",Ri),oi.stop()};function _t(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let E=yt.autoReset,z=Nt.enabled,W=Nt.autoUpdate,X=Nt.needsUpdate,k=Nt.type;O(),yt.autoReset=E,Nt.enabled=z,Nt.autoUpdate=W,Nt.needsUpdate=X,Nt.type=k}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){let z=E.target;z.removeEventListener("dispose",nt),wt(z)}function wt(E){te(E),ct.remove(E)}function te(E){let z=ct.get(E).programs;z!==void 0&&(z.forEach(function(W){q.releaseProgram(W)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,X,k,ft){z===null&&(z=Bt);let Tt=k.isMesh&&k.matrixWorld.determinant()<0,Ft=Yo(E,z,W,X,k);tt.setMaterial(X,Tt);let It=W.index,Vt=1;if(X.wireframe===!0){if(It=y.getWireframeAttribute(W),It===void 0)return;Vt=2}let Kt=W.drawRange,Wt=W.attributes.position,re=Kt.start*Vt,_e=(Kt.start+Kt.count)*Vt;ft!==null&&(re=Math.max(re,ft.start*Vt),_e=Math.min(_e,(ft.start+ft.count)*Vt)),It!==null?(re=Math.max(re,0),_e=Math.min(_e,It.count)):Wt!=null&&(re=Math.max(re,0),_e=Math.min(_e,Wt.count));let ve=_e-re;if(ve<0||ve===1/0)return;Et.setup(k,X,Ft,W,It);let Ae,xe=bt;if(It!==null&&(Ae=C.get(It),xe=Zt,xe.setIndex(Ae)),k.isMesh)X.wireframe===!0?(tt.setLineWidth(X.wireframeLinewidth*Te()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(k.isLine){let Xt=X.linewidth;Xt===void 0&&(Xt=1),tt.setLineWidth(Xt*Te()),k.isLineSegments?xe.setMode(L.LINES):k.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else k.isPoints?xe.setMode(L.POINTS):k.isSprite&&xe.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Xt=k._multiDrawStarts,De=k._multiDrawCounts,ue=k._multiDrawCount,Qe=It?C.get(It).bytesPerElement:1,Gn=ct.get(X).currentProgram.getUniforms();for(let je=0;je<ue;je++)Gn.setValue(L,"_gl_DrawID",je),xe.render(Xt[je]/Qe,De[je])}else if(k.isInstancedMesh)xe.renderInstances(re,ve,k.count);else if(W.isInstancedBufferGeometry){let Xt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Xt);xe.renderInstances(re,ve,De)}else xe.render(re,ve)};function Ee(E,z,W){E.transparent===!0&&E.side===an&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,fn(E,z,W),E.side=mi,E.needsUpdate=!0,fn(E,z,W),E.side=an):fn(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),p=Ot.get(W),p.init(z),T.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==W&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let Ft=ft[Tt];Ee(Ft,W,k),X.add(Ft)}else Ee(ft,W,k),X.add(ft)}),p=T.pop(),X},this.compileAsync=function(E,z,W=null){let X=this.compile(E,z,W);return new Promise(k=>{function ft(){if(X.forEach(function(Tt){ct.get(Tt).currentProgram.isReady()&&X.delete(Tt)}),X.size===0){k(E);return}setTimeout(ft,10)}Q.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let de=null;function ln(E){de&&de(E)}function hn(){oi.stop()}function Ri(){oi.start()}let oi=new md;oi.setAnimationLoop(ln),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){de=E,dt.setAnimationLoop(E),E===null?oi.stop():oi.start()},dt.addEventListener("sessionstart",hn),dt.addEventListener("sessionend",Ri),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,z,B),p=Ot.get(E,T.length),p.init(z),T.push(p),ot.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ge.setFromProjectionMatrix(ot,Un,z.reversedDepth),j=this.localClippingEnabled,ce=mt.init(this.clippingPlanes,j),m=J.get(E,b.length),m.init(),b.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ft=M.xr.getDepthSensingMesh();ft!==null&&Qi(ft,z,-1/0,M.sortObjects)}Qi(E,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(xt,Ct),se=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,se&&zt.addToRenderList(m,E),this.info.render.frame++,ce===!0&&mt.beginShadows();let W=p.state.shadowsArray;Nt.render(W,E,z),ce===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ft=z.cameras;if(k.length>0)for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++){let It=ft[Tt];Pr(X,k,E,It)}se&&zt.render(E);for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++){let It=ft[Tt];un(m,E,It,It.viewport)}}else k.length>0&&Pr(X,k,E,z),se&&zt.render(E),un(m,E,z);B!==null&&F===0&&(vt.updateMultisampleRenderTarget(B),vt.updateRenderTargetMipmap(B)),E.isScene===!0&&E.onAfterRender(M,E,z),Et.resetDefaultState(),S=-1,w=null,T.pop(),T.length>0?(p=T[T.length-1],ce===!0&&mt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Qi(E,z,W,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ge.intersectsSprite(E)){X&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);let Tt=V.update(E),Ft=E.material;Ft.visible&&m.push(E,Tt,Ft,W,Ht.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ge.intersectsObject(E))){let Tt=V.update(E),Ft=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ht.copy(Tt.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Ft)){let It=Tt.groups;for(let Vt=0,Kt=It.length;Vt<Kt;Vt++){let Wt=It[Vt],re=Ft[Wt.materialIndex];re&&re.visible&&m.push(E,Tt,re,W,Ht.z,Wt)}}else Ft.visible&&m.push(E,Tt,Ft,W,Ht.z,null)}}let ft=E.children;for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++)Qi(ft[Tt],z,W,X)}function un(E,z,W,X){let k=E.opaque,ft=E.transmissive,Tt=E.transparent;p.setupLightsView(W),ce===!0&&mt.setGlobalState(M.clippingPlanes,W),X&&tt.viewport(x.copy(X)),k.length>0&&ye(k,z,W),ft.length>0&&ye(ft,z,W),Tt.length>0&&ye(Tt,z,W),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Pr(E,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Yn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?mr:Bn,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ft=p.state.transmissionRenderTarget[X.id],Tt=X.viewport||x;ft.setSize(Tt.z*M.transmissionResolutionScale,Tt.w*M.transmissionResolutionScale);let Ft=M.getRenderTarget(),It=M.getActiveCubeFace(),Vt=M.getActiveMipmapLevel();M.setRenderTarget(ft),M.getClearColor(G),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),se&&zt.render(W);let Kt=M.toneMapping;M.toneMapping=Mi;let Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ce===!0&&mt.setGlobalState(M.clippingPlanes,X),ye(E,W,X),vt.updateMultisampleRenderTarget(ft),vt.updateRenderTargetMipmap(ft),Q.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let _e=0,ve=z.length;_e<ve;_e++){let Ae=z[_e],xe=Ae.object,Xt=Ae.geometry,De=Ae.material,ue=Ae.group;if(De.side===an&&xe.layers.test(X.layers)){let Qe=De.side;De.side=tn,De.needsUpdate=!0,Xo(xe,W,X,Xt,De,ue),De.side=Qe,De.needsUpdate=!0,re=!0}}re===!0&&(vt.updateMultisampleRenderTarget(ft),vt.updateRenderTargetMipmap(ft))}M.setRenderTarget(Ft,It,Vt),M.setClearColor(G,$),Wt!==void 0&&(X.viewport=Wt),M.toneMapping=Kt}function ye(E,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ft=E.length;k<ft;k++){let Tt=E[k],Ft=Tt.object,It=Tt.geometry,Vt=Tt.group,Kt=Tt.material;Kt.allowOverride===!0&&X!==null&&(Kt=X),Ft.layers.test(W.layers)&&Xo(Ft,z,W,It,Kt,Vt)}}function Xo(E,z,W,X,k,ft){E.onBeforeRender(M,z,W,X,k,ft),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(M,z,W,X,E,ft),k.transparent===!0&&k.side===an&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,M.renderBufferDirect(W,z,X,k,E,ft),k.side=mi,k.needsUpdate=!0,M.renderBufferDirect(W,z,X,k,E,ft),k.side=an):M.renderBufferDirect(W,z,X,k,E,ft),E.onAfterRender(M,z,W,X,k,ft)}function fn(E,z,W){z.isScene!==!0&&(z=Bt);let X=ct.get(E),k=p.state.lights,ft=p.state.shadowsArray,Tt=k.state.version,Ft=q.getParameters(E,k.state,ft,z,W),It=q.getProgramCacheKey(Ft),Vt=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?$t:K).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",nt),Vt=new Map,X.programs=Vt);let Kt=Vt.get(It);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Tt)return qo(E,Ft),Kt}else Ft.uniforms=q.getUniforms(E),E.onBeforeCompile(Ft,M),Kt=q.acquireProgram(Ft,It),Vt.set(It,Kt),X.uniforms=Ft.uniforms;let Wt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=mt.uniform),qo(E,Ft),X.needsLights=Zo(E),X.lightsStateVersion=Tt,X.needsLights&&(Wt.ambientLightColor.value=k.state.ambient,Wt.lightProbe.value=k.state.probe,Wt.directionalLights.value=k.state.directional,Wt.directionalLightShadows.value=k.state.directionalShadow,Wt.spotLights.value=k.state.spot,Wt.spotLightShadows.value=k.state.spotShadow,Wt.rectAreaLights.value=k.state.rectArea,Wt.ltc_1.value=k.state.rectAreaLTC1,Wt.ltc_2.value=k.state.rectAreaLTC2,Wt.pointLights.value=k.state.point,Wt.pointLightShadows.value=k.state.pointShadow,Wt.hemisphereLights.value=k.state.hemi,Wt.directionalShadowMap.value=k.state.directionalShadowMap,Wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Wt.spotShadowMap.value=k.state.spotShadowMap,Wt.spotLightMatrix.value=k.state.spotLightMatrix,Wt.spotLightMap.value=k.state.spotLightMap,Wt.pointShadowMap.value=k.state.pointShadowMap,Wt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Kt,X.uniformsList=null,Kt}function Ii(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=vr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function qo(E,z){let W=ct.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Yo(E,z,W,X,k){z.isScene!==!0&&(z=Bt),vt.resetTextureUnits();let ft=z.fog,Tt=X.isMeshStandardMaterial?z.environment:null,Ft=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:as,It=(X.isMeshStandardMaterial?$t:K).get(X.envMap||Tt),Vt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Wt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color,ve=Mi;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ve=M.toneMapping);let Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=Ae!==void 0?Ae.length:0,Xt=ct.get(X),De=p.state.lights;if(ce===!0&&(j===!0||E!==w)){let U=E===w&&X.id===S;mt.setState(X,E,U)}let ue=!1;X.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==De.state.version||Xt.outputColorSpace!==Ft||k.isBatchedMesh&&Xt.batching===!1||!k.isBatchedMesh&&Xt.batching===!0||k.isBatchedMesh&&Xt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Xt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Xt.instancing===!1||!k.isInstancedMesh&&Xt.instancing===!0||k.isSkinnedMesh&&Xt.skinning===!1||!k.isSkinnedMesh&&Xt.skinning===!0||k.isInstancedMesh&&Xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Xt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Xt.instancingMorph===!1&&k.morphTexture!==null||Xt.envMap!==It||X.fog===!0&&Xt.fog!==ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==Vt||Xt.vertexTangents!==Kt||Xt.morphTargets!==Wt||Xt.morphNormals!==re||Xt.morphColors!==_e||Xt.toneMapping!==ve||Xt.morphTargetsCount!==xe)&&(ue=!0):(ue=!0,Xt.__version=X.version);let Qe=Xt.currentProgram;ue===!0&&(Qe=fn(X,z,k));let Gn=!1,je=!1,Pi=!1,_=Qe.getUniforms(),A=Xt.uniforms;if(tt.useProgram(Qe.program)&&(Gn=!0,je=!0,Pi=!0),X.id!==S&&(S=X.id,je=!0),Gn||w!==E){tt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_.setValue(L,"projectionMatrix",E.projectionMatrix),_.setValue(L,"viewMatrix",E.matrixWorldInverse);let it=_.map.cameraPosition;it!==void 0&&it.setValue(L,Pt.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&_.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,je=!0,Pi=!0)}if(k.isSkinnedMesh){_.setOptional(L,k,"bindMatrix"),_.setOptional(L,k,"bindMatrixInverse");let U=k.skeleton;U&&(U.boneTexture===null&&U.computeBoneTexture(),_.setValue(L,"boneTexture",U.boneTexture,vt))}k.isBatchedMesh&&(_.setOptional(L,k,"batchingTexture"),_.setValue(L,"batchingTexture",k._matricesTexture,vt),_.setOptional(L,k,"batchingIdTexture"),_.setValue(L,"batchingIdTexture",k._indirectTexture,vt),_.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&_.setValue(L,"batchingColorTexture",k._colorsTexture,vt));let D=W.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&ht.update(k,W,Qe),(je||Xt.receiveShadow!==k.receiveShadow)&&(Xt.receiveShadow=k.receiveShadow,_.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(A.envMap.value=It,A.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(A.envMapIntensity.value=z.environmentIntensity),je&&(_.setValue(L,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&yl(A,Pi),ft&&X.fog===!0&&rt.refreshFogUniforms(A,ft),rt.refreshMaterialUniforms(A,X,Y,at,p.state.transmissionRenderTarget[E.id]),vr.upload(L,Ii(Xt),A,vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(vr.upload(L,Ii(Xt),A,vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_.setValue(L,"center",k.center),_.setValue(L,"modelViewMatrix",k.modelViewMatrix),_.setValue(L,"normalMatrix",k.normalMatrix),_.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let U=X.uniformsGroups;for(let it=0,lt=U.length;it<lt;it++){let gt=U[it];jt.update(gt,Qe),jt.bind(gt,Qe)}}return Qe}function yl(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Zo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,z,W){let X=ct.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ct.get(E.texture).__webglTexture=z,ct.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let W=ct.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let Jo=L.createFramebuffer();this.setRenderTarget=function(E,z=0,W=0){B=E,R=z,F=W;let X=!0,k=null,ft=!1,Tt=!1;if(E){let It=ct.get(E);if(It.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(It.__webglFramebuffer===void 0)vt.setupRenderTarget(E);else if(It.__hasExternalTextures)vt.rebindTextures(E,ct.get(E.texture).__webglTexture,ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(It.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Tt=!0);let Kt=ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?k=Kt[z][W]:k=Kt[z],ft=!0):E.samples>0&&vt.useMultisampledRTT(E)===!1?k=ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?k=Kt[W]:k=Kt,x.copy(E.viewport),P.copy(E.scissor),H=E.scissorTest}else x.copy(Mt).multiplyScalar(Y).floor(),P.copy(ee).multiplyScalar(Y).floor(),H=he;if(W!==0&&(k=Jo),tt.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&tt.drawBuffers(E,k),tt.viewport(x),tt.scissor(P),tt.setScissorTest(H),ft){let It=ct.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,W)}else if(Tt){let It=z;for(let Vt=0;Vt<E.textures.length;Vt++){let Kt=ct.get(E.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,Kt.__webglTexture,W,It)}}else if(E!==null&&W!==0){let It=ct.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,z,W,X,k,ft,Tt,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){tt.bindFramebuffer(L.FRAMEBUFFER,It);try{let Vt=E.textures[Ft],Kt=Vt.format,Wt=Vt.type;if(!et.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&W>=0&&W<=E.height-k&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(z,W,X,k,Dt.convert(Kt),Dt.convert(Wt),ft))}finally{let Vt=B!==null?ct.get(B).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,X,k,ft,Tt,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It)if(z>=0&&z<=E.width-X&&W>=0&&W<=E.height-k){tt.bindFramebuffer(L.FRAMEBUFFER,It);let Vt=E.textures[Ft],Kt=Vt.format,Wt=Vt.type;if(!et.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(z,W,X,k,Dt.convert(Kt),Dt.convert(Wt),0);let _e=B!==null?ct.get(B).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,_e);let ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Bf(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(re),L.deleteSync(ve),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){let X=Math.pow(2,-W),k=Math.floor(E.image.width*X),ft=Math.floor(E.image.height*X),Tt=z!==null?z.x:0,Ft=z!==null?z.y:0;vt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Tt,Ft,k,ft),tt.unbindTexture()};let $o=L.createFramebuffer(),Ko=L.createFramebuffer();this.copyTextureToTexture=function(E,z,W=null,X=null,k=0,ft=null){ft===null&&(k!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=k,k=0):ft=0);let Tt,Ft,It,Vt,Kt,Wt,re,_e,ve,Ae=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(W!==null)Tt=W.max.x-W.min.x,Ft=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Vt=W.min.x,Kt=W.min.y,Wt=W.isBox3?W.min.z:0;else{let D=Math.pow(2,-k);Tt=Math.floor(Ae.width*D),Ft=Math.floor(Ae.height*D),E.isDataArrayTexture?It=Ae.depth:E.isData3DTexture?It=Math.floor(Ae.depth*D):It=1,Vt=0,Kt=0,Wt=0}X!==null?(re=X.x,_e=X.y,ve=X.z):(re=0,_e=0,ve=0);let xe=Dt.convert(z.format),Xt=Dt.convert(z.type),De;z.isData3DTexture?(vt.setTexture3D(z,0),De=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(vt.setTexture2DArray(z,0),De=L.TEXTURE_2D_ARRAY):(vt.setTexture2D(z,0),De=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ue=L.getParameter(L.UNPACK_ROW_LENGTH),Qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gn=L.getParameter(L.UNPACK_SKIP_PIXELS),je=L.getParameter(L.UNPACK_SKIP_ROWS),Pi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let _=E.isDataArrayTexture||E.isData3DTexture,A=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let D=ct.get(E),U=ct.get(z),it=ct.get(D.__renderTarget),lt=ct.get(U.__renderTarget);tt.bindFramebuffer(L.READ_FRAMEBUFFER,it.__webglFramebuffer),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let gt=0;gt<It;gt++)_&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(E).__webglTexture,k,Wt+gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,ft,ve+gt)),L.blitFramebuffer(Vt,Kt,Tt,Ft,re,_e,Tt,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||ct.has(E)){let D=ct.get(E),U=ct.get(z);tt.bindFramebuffer(L.READ_FRAMEBUFFER,$o),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ko);for(let it=0;it<It;it++)_?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,D.__webglTexture,k,Wt+it):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,D.__webglTexture,k),A?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,U.__webglTexture,ft,ve+it):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,U.__webglTexture,ft),k!==0?L.blitFramebuffer(Vt,Kt,Tt,Ft,re,_e,Tt,Ft,L.COLOR_BUFFER_BIT,L.NEAREST):A?L.copyTexSubImage3D(De,ft,re,_e,ve+it,Vt,Kt,Tt,Ft):L.copyTexSubImage2D(De,ft,re,_e,Vt,Kt,Tt,Ft);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else A?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(De,ft,re,_e,ve,Tt,Ft,It,xe,Xt,Ae.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(De,ft,re,_e,ve,Tt,Ft,It,xe,Ae.data):L.texSubImage3D(De,ft,re,_e,ve,Tt,Ft,It,xe,Xt,Ae):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ft,re,_e,Tt,Ft,xe,Xt,Ae.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ft,re,_e,Ae.width,Ae.height,xe,Ae.data):L.texSubImage2D(L.TEXTURE_2D,ft,re,_e,Tt,Ft,xe,Xt,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gn),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pi),ft===0&&z.generateMipmaps&&L.generateMipmap(De),tt.unbindTexture()},this.initRenderTarget=function(E){ct.get(E).__webglFramebuffer===void 0&&vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?vt.setTextureCube(E,0):E.isData3DTexture?vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?vt.setTexture2DArray(E,0):vt.setTexture2D(E,0),tt.unbindTexture()},this.resetState=function(){R=0,F=0,B=null,tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Md(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new He,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function vd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var bd=new Se,Gx=new Fn,Wx=new gn,Xx=new N,Sd=new N,wd=new qt,Td=new qt,Uo=new qt,St=class{constructor(){this.parts=[]}add(t,e,n=[0,0,0],s={}){t.index&&(t=(s.flat||!t.attributes.normal,t.toNonIndexed()));let r=s.s??1;bd.compose(Xx.set(...n),Gx.setFromEuler(Wx.set(...s.r??[0,0,0])),Array.isArray(r)?Sd.set(...r):Sd.set(r,r,r)),s.flat&&t.computeVertexNormals();let o=t.attributes.position,a=o.count,c=new Float32Array(a*3);wd.set(e),s.to!==void 0&&Td.set(s.to),t.computeBoundingBox();let l=t.boundingBox.min.y,h=t.boundingBox.max.y;for(let u=0;u<a;u++)Uo.copy(wd),s.to!==void 0&&Uo.lerp(Td,(o.getY(u)-l)/(h-l||1)),c[u*3]=Uo.r,c[u*3+1]=Uo.g,c[u*3+2]=Uo.b;t.setAttribute("color",new Ge(c,3));for(let u of Object.keys(t.attributes))["position","normal","color"].includes(u)||t.deleteAttribute(u);return t.applyMatrix4(bd),this.parts.push(t),this}box(t,e,n,s,r,o){return this.add(new Vi(t,e,n),s,r,o)}sph(t,e,n,s={}){return this.add(new Gi(t,s.n??14,s.m??10),e,n,s)}ico(t,e,n,s={}){return this.add(new us(t,s.d??0),e,n,{flat:!0,...s})}cyl(t,e,n,s,r,o={}){return this.add(new Hi(t,e,n,o.n??12,1,o.open??!1),s,r,o)}cone(t,e,n,s,r={}){return this.add(new ls(t,e,r.n??10),n,s,r)}tor(t,e,n,s,r={}){return this.add(new vo(t,e,r.m??6,r.n??16,r.arc??Math.PI*2),n,s,r)}lathe(t,e,n,s={}){return this.add(new yo(t.map(r=>new pt(r[0],r[1])),s.n??14),e,n,s)}cap(t,e,n,s,r={}){return this.add(new co(t,e,4,r.n??10),n,s,r)}star(t,e,n,s,r){let o=new fr;for(let c=0;c<10;c++){let l=c/10*Math.PI*2+Math.PI/2,h=c%2?t*.5:t;o[c?"lineTo":"moveTo"](Math.cos(l)*h,Math.sin(l)*h)}let a=new xo(o,{depth:e,bevelEnabled:!1});return a.translate(0,0,-e/2),this.add(a,n,s,r)}geo(){return Md(this.parts)}mesh(t=Ms,e=!0){let n=new Ne(this.geo(),t);return n.castShadow=e,n.receiveShadow=e,n}},Ms=new yi({vertexColors:!0,side:an}),Zi=new wn({vertexColors:!0}),Gh=new yi({vertexColors:!0});Gh.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
   float dd=length(vViewPosition); if(dd<9.0){ vec2 q=mod(gl_FragCoord.xy,4.0); float th=fract(dot(floor(q),vec2(0.25,0.4375))+0.1); if(th>smoothstep(4.0,9.0,dd)+0.02) discard; }`)};var Hh=7,Le=(i=0,t=1)=>(Hh=Hh*1664525+1013904223>>>0,i+(t-i)*Hh/4294967296),Qn=(i,t,e)=>Math.min(e,Math.max(t,i)),qe=(i,t,e)=>i+(t-i)*e,br=(i,t,e)=>{let n=Qn((e-i)/(t-i),0,1);return n*n*(3-2*n)},bs=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e};var Ss="#2a2440";function Ji(i,t,e,n,s=.075){for(let r of[-1,1])i.sph(s,Ss,[r*t,e,n],{s:[1,1.35,.6],n:10,m:8}).sph(s*.36,"#ffffff",[r*t+s*.3,e+s*.5,n+s*.5],{n:6,m:5});return i}function Si(i,t,e,n,s="#ff9d94",r=.08){for(let o of[-1,1])i.sph(r,s,[o*t,e,n],{s:[1.1,.7,.4],n:8,m:6});return i}function jn(i,t=1){let e=new Sn,n=new Sn;e.add(n);let s={inner:n};for(let[r,[o,a,c]]of Object.entries(i)){let l=o instanceof St?o.mesh():o;l.position.set(...a),(c?s[c]:n).add(l),s[r]=l}return n.scale.setScalar(t),e.userData={P:s,t:Math.random()*9,walk:0,hop:0,hopV:0,wave:0,s:t},e}function Wh(i,t,e=0,n=!1){let s=i.userData,r=s.P;s.t+=t,s.walk+=t*(4+e*10);let o=Math.sin(s.walk)*.8*e,a=Math.sin(s.t*2.2);if(r.legL&&(r.legL.rotation.x=n?.5:o,r.legR.rotation.x=n?-.4:-o),r.armL&&(r.armL.rotation.x=n?-2.2:-o,r.armR.rotation.x=n?-2.2:o,r.armL.rotation.z=-.18-a*.03,r.armR.rotation.z=.18+a*.03,s.wave>0&&(s.wave-=t,r.armR.rotation.x=-2.7,r.armR.rotation.z=.3+Math.sin(s.t*12)*.35)),r.head&&(r.head.rotation.z=Math.sin(s.t*1.3)*.035,r.head.rotation.x=s.nod?Math.sin(s.t*9)*.12:0),r.eyes&&(r.eyes.scale.y=s.sleep?.12:s.t%3.7<.12?.1:1),r.scarf&&(r.scarf.rotation.x=.25+e*.8+Math.sin(s.t*8)*.12*(e+.2)),r.tail&&(r.tail.rotation.x=Math.sin(s.t*3)*.12),r.wingL){let l=s.flap?Math.sin(s.t*22)*.9:Math.sin(s.t*2)*.05;r.wingL.rotation.z=-l,r.wingR.rotation.z=l}(s.hopV||s.hop>0)&&(s.hop+=s.hopV*t,s.hopV-=20*t,s.hop<=0&&(s.hop=0,s.hopV=0));let c=e?Math.abs(Math.sin(s.walk))*.09*e:0;r.inner.position.y=c+s.hop+(s.dance?Math.abs(Math.sin(s.t*4.7))*.28:0),r.inner.rotation.z=s.dance?Math.sin(s.t*4.7)*.1:0,r.inner.scale.set(s.s*(1-a*.008),s.s*(1+a*.012),s.s*(1-a*.008))}var Ie=(i,t=6)=>{i.userData.hopV=t};function Ed(){let i="#ffdcc0",t="#2f8f95",e="#fff3da",n="#ff7b54",s=new St().lathe([[0,0],[.4,0],[.43,.1],[.3,.62],[.2,.74],[0,.76]],e,[0,.3,0]).tor(.42,.035,n,[0,.38,0],{r:[Math.PI/2,0,0]}).sph(.045,n,[0,.72,.31],{n:8,m:6}).sph(.045,n,[0,.56,.36],{n:8,m:6}).tor(.23,.085,n,[0,1.02,0],{r:[Math.PI/2,0,0]}).cyl(.2,.2,.3,"#8a4f3d",[0,.72,-.36],{r:[Math.PI/2,0,0]}).tor(.2,.03,"#ffd166",[0,.72,-.51],{}).lathe([[.04,0],[.06,.3],[.13,.48],[.34,.62],[.37,.62]],"#ffc94d",[.12,.85,-.4],{r:[-.5,0,-.35],n:12}),r=new St().sph(.42,i,[0,.32,0],{s:[1,.94,.96]}).sph(.455,t,[0,.38,-.05],{s:[1.02,.95,1],n:16,m:12}).sph(.33,i,[0,.27,.17],{s:[1.12,.85,.84]}).cone(.11,.34,t,[.05,.84,0],{r:[.2,0,-.5]}).cone(.08,.26,t,[-.09,.82,0],{r:[.1,0,.45]}).sph(.13,t,[-.38,.18,0],{s:[.7,1.3,1]}).sph(.13,t,[.38,.18,0],{s:[.7,1.3,1]}).tor(.45,.03,"#ffc94d",[0,.4,0],{arc:Math.PI,n:14}).sph(.12,n,[-.45,.36,0],{s:[.6,1,1]}).sph(.12,n,[.45,.36,0],{s:[.6,1,1]}).tor(.07,.018,"#b5524a",[0,.18,.44],{arc:Math.PI,r:[0,0,Math.PI],n:8,m:4});Si(r,.24,.2,.39);let o=()=>new St().cap(.085,.26,e,[0,-.17,0]).sph(.09,i,[0,-.38,0],{n:8,m:6}),a=()=>new St().cyl(.09,.09,.26,"#46507a",[0,-.12,0],{n:8}).sph(.13,"#a4493d",[0,-.27,.05],{s:[1,.75,1.4],n:10,m:7}),c=jn({body:[s,[0,0,0]],head:[r,[0,1.02,0]],eyes:[Ji(new St,.15,0,0),[0,.3,.425],"head"],armL:[o(),[-.32,.98,0]],armR:[o(),[.32,.98,0]],legL:[a(),[-.15,.36,0]],legR:[a(),[.15,.36,0]],scarf:[new St().box(.16,.5,.04,n,[0,-.25,0]).box(.17,.08,.045,"#ffd166",[0,-.44,0]),[-.2,1.04,-.18]]},1.05),l=new St().star(.26,.09,"#ffe27a",[0,.98,.1]).tor(.24,.05,"#ffd166",[0,.74,0],{r:[Math.PI/2,0,0]}).mesh();return l.visible=!1,c.userData.P.head.add(l),c.userData.P.hat=l,c}function Ad(){let i="#ffd9bd",t="#7c6bc4",e=new St().lathe([[0,0],[.55,0],[.56,.12],[.36,.72],[.2,.86],[0,.88]],t,[0,.1,0],{to:"#a694e0"}).box(.5,.5,.06,"#fff4e0",[0,.45,.42],{r:[-.28,0,0]}).tor(.24,.08,"#ffd9e6",[0,.95,0],{r:[Math.PI/2,0,0]}),n=new St().sph(.4,i,[0,.3,0]).sph(.43,"#e9e6f2",[0,.38,-.07]).sph(.3,i,[0,.24,.17],{s:[1.12,.85,.8]}).sph(.2,"#e9e6f2",[0,.85,-.05]).cyl(.02,.02,.5,"#ffc94d",[0,.84,-.05],{r:[0,0,1.2],n:6}).sph(.05,"#ff7b54",[.24,.93,-.05]).tor(.11,.015,"#c98b2b",[-.15,.27,.42],{n:14,m:4}).tor(.11,.015,"#c98b2b",[.15,.27,.42],{n:14,m:4}).tor(.08,.018,"#b5524a",[0,.15,.4],{arc:Math.PI,r:[0,0,Math.PI],n:8,m:4});Si(n,.25,.16,.36);let s=()=>new St().cap(.09,.25,t,[0,-.16,0]).sph(.09,i,[0,-.36,0],{n:8,m:6});return jn({body:[e,[0,0,0]],head:[n,[0,.92,0]],eyes:[Ji(new St,.15,0,0,.055),[0,.27,.4],"head"],armL:[s(),[-.33,.86,.05]],armR:[s(),[.33,.86,.05]]},1.15)}function Cd(){let i="#fffaf0",t="#f0503c",e=new St().sph(.55,i,[0,.75,0],{s:[.9,.95,1.1]}).cone(.14,.5,"#2f6db5",[0,1.1,-.62],{r:[-.9,0,0]}).cone(.14,.6,"#ff9d3b",[-.12,.95,-.66],{r:[-1.2,0,.2]}).cone(.14,.6,"#3aa57c",[.12,.95,-.66],{r:[-1.2,0,-.2]}).box(.5,.12,.1,"#ffc94d",[0,.9,.5],{r:[0,0,.5]}),n=new St().sph(.32,i,[0,.15,0]).cone(.11,.26,"#ffb02e",[0,.12,.4],{r:[Math.PI/2,0,0],n:6}).sph(.09,t,[0,-.05,.33],{s:[.7,1.4,.7]}).cyl(.3,.27,.16,"#34406e",[0,.42,0]).cyl(.36,.36,.04,"#28325a",[0,.35,.1]).star(.09,.04,"#ffd166",[0,.43,.3]).sph(.09,t,[0,.55,.05]).sph(.1,t,[0,.55,-.1]),s=()=>new St().cyl(.035,.035,.3,"#ffb02e",[0,-.12,0],{n:6}).box(.18,.04,.24,"#ffb02e",[0,-.26,.05]),r=o=>new St().sph(.3,"#f1e6d2",[o*.06,-.12,0],{s:[.3,.8,1]});return jn({body:[e,[0,0,0]],head:[n,[0,1.35,.22]],eyes:[Ji(new St,.15,0,0,.05),[0,.2,.28],"head"],legL:[s(),[-.18,.28,0]],legR:[s(),[.18,.28,0]],wingL:[r(-1),[-.5,.9,0]],wingR:[r(1),[.5,.9,0]]},1.05)}function Rd(){let i="#fff6ea",t="#6d5a6e",e=new St;e.sph(.5,i,[0,.8,0]);for(let a=0;a<16;a++){let c=a*2.4,l=1-(a+.5)/8,h=Math.sqrt(1-l*l);e.sph(.23,i,[Math.cos(c)*h*.45,.8+l*.42,Math.sin(c)*h*.45],{n:8,m:6})}e.box(.62,.5,.08,"#5fa8d3",[0,.72,.62],{r:[-.05,0,0]});let n=new St().sph(.32,t,[0,.15,.05],{s:[.95,1.05,1]}).sph(.13,t,[-.38,.2,0],{s:[1.5,.7,.6],r:[0,0,.4]}).sph(.13,t,[.38,.2,0],{s:[1.5,.7,.6],r:[0,0,-.4]});for(let[a,c,l]of[[0,.48,0],[-.2,.42,0],[.2,.42,0],[0,.42,.16]])n.sph(.17,i,[a,c,l],{n:8,m:6});let s=new St;for(let a of[-1,1])s.sph(.085,"#fff",[a*.13,0,0],{n:10,m:8}).sph(.05,Ss,[a*.13,0,.06],{n:8,m:6});Si(n,.2,.07,.33,"#e58f9a",.06);let r=()=>new St().cap(.08,.2,t,[0,-.14,0]),o=()=>new St().cyl(.09,.1,.3,t,[0,-.12,0],{n:8});return jn({body:[e,[0,0,0]],head:[n,[0,1.25,.28]],eyes:[s,[0,.2,.33],"head"],armL:[r(),[-.52,.9,.15]],armR:[r(),[.52,.9,.15]],legL:[o(),[-.2,.28,0]],legR:[o(),[.2,.28,0]]},1.15)}function Id(){let i="#d9824a",t="#ffe6c8",e=new St().sph(.38,i,[0,.55,0],{s:[.95,1.15,.9]}).sph(.29,t,[0,.5,.14],{s:[.9,1.1,.8]}).cone(.14,.2,"#3a8f6b",[0,.86,.3],{r:[Math.PI,0,0]}),n=new St().sph(.36,i,[0,.2,0],{s:[1.1,.95,1]}).sph(.2,t,[0,.1,.23],{s:[1.3,.8,.8]}).sph(.05,Ss,[0,.17,.4],{n:8,m:6});for(let a of[-1,1])n.cone(.12,.3,i,[a*.23,.55,0],{r:[0,0,-a*.25]}).tor(.115,.016,"#5b3a86",[a*.16,.26,.35],{n:14,m:4});Si(n,.29,.1,.27);let s=new St().sph(.3,i,[0,.15,-.15]).sph(.36,"#e39a62",[0,.55,-.3]).sph(.28,t,[0,.95,-.2]),r=()=>new St().cap(.065,.18,i,[0,-.13,0]),o=()=>new St().sph(.13,i,[0,-.12,.08],{s:[1,.6,1.6]});return jn({body:[e,[0,0,0]],head:[n,[0,.92,.05]],eyes:[Ji(new St,.16,0,0,.06),[0,.26,.34],"head"],tail:[s,[0,.35,-.25]],armL:[r(),[-.33,.75,.1]],armR:[r(),[.33,.75,.1]],legL:[o(),[-.18,.18,0]],legR:[o(),[.18,.18,0]]},1.15)}function sl(i){let t=new St().lathe([[0,0],[.3,0],[.34,.15],[.26,.6],[0,.62]],"#fff1dc",[0,.12,0]),e=new St().lathe([[0,.42],[.3,.36],[.52,.16],[.56,0],[.4,-.05],[0,-.03]],i,[0,0,0],{n:18});for(let r=0;r<6;r++){let o=r*1.05+.3;e.sph(.085,"#fffaf0",[Math.cos(o)*.42,.22,Math.sin(o)*.42],{s:[1,.6,1],n:8,m:6})}Si(t,.19,.4,.26,"#ff9d94",.06),t.tor(.05,.015,"#b5524a",[0,.4,.29],{arc:Math.PI,r:[0,0,Math.PI],n:8,m:4});let n=()=>new St().cap(.05,.14,"#fff1dc",[0,-.1,0]).cyl(.02,.02,.4,"#a4704a",[0,-.2,.15],{r:[1.3,0,0],n:5}),s=()=>new St().sph(.11,"#c98d62",[0,-.05,.04],{s:[1,.7,1.3],n:8,m:6});return jn({body:[t,[0,0,0]],head:[e,[0,.74,0]],eyes:[Ji(new St,.12,0,0,.05),[0,.56,.27]],armL:[n(),[-.28,.5,.05]],armR:[n(),[.28,.5,.05]],legL:[s(),[-.13,.12,0]],legR:[s(),[.13,.12,0]]},1.1)}function Pd(){let i="#9a6a4f",t="#e8c9a4",e=new St().sph(.95,i,[0,1.15,0],{s:[1,1.1,.95]}).sph(.72,t,[0,1.02,.5],{s:[.92,1,.75],n:20,m:14}),n=new St().sph(.62,i,[0,.35,0],{s:[1.08,.95,1]}).sph(.27,t,[0,.2,.5],{s:[1.2,.85,.8]}).sph(.09,Ss,[0,.3,.73],{s:[1.4,1,1]}).cone(.42,.75,"#4f77c4",[.1,1,-.05],{r:[0,0,-.25],to:"#7fa2e6"}).sph(.14,"#fff6ea",[.22,1.4,-.05]).tor(.42,.09,"#fff6ea",[0,.7,-.03],{r:[Math.PI/2,0,0]});for(let o of[-1,1])n.sph(.19,i,[o*.5,.8,0],{n:10,m:8}).sph(.11,t,[o*.5,.8,.12],{n:8,m:6});Si(n,.4,.18,.47,"#ff9d94",.1);let s=()=>new St().cap(.22,.5,i,[0,-.35,0]),r=()=>new St().cap(.25,.25,i,[0,-.15,0]).sph(.17,t,[0,-.35,.2],{s:[1,1,.5]});return jn({body:[e,[0,0,0]],head:[n,[0,2.05,.1]],eyes:[Ji(new St,.22,0,0,.075),[0,.43,.57],"head"],armL:[s(),[-.95,1.65,.1]],armR:[s(),[.95,1.65,.1]],legL:[r(),[-.45,.5,.1]],legR:[r(),[.45,.5,.1]]},1.35)}function Dd(){let i="#f2765b",t="#f7f3ff",e="#4d6fc9",n=new St().sph(.62,t,[0,.85,-.25],{s:[1,.85,1]}).tor(.5,.05,e,[0,.95,-.25],{r:[Math.PI/2,0,0],n:20}).cyl(.3,.34,.1,e,[0,1.38,-.25]).sph(.1,"#ffd166",[0,1.49,-.25]).cyl(.07,.13,.6,t,[.72,1,-.25],{r:[0,0,-.8]}).tor(.25,.055,e,[-.68,.9,-.25],{n:14}).sph(.4,i,[0,.5,.25],{s:[1.1,.8,.9]});for(let o of[-1,1])for(let a=0;a<3;a++)n.cap(.05,.35,i,[o*(.45+a*.03),.22,.3-a*.25],{r:[0,0,o*.7],n:6});for(let o of[-1,1])n.cyl(.035,.035,.35,i,[o*.16,.9,.42],{n:6});Si(n,.27,.52,.57),n.box(.4,.07,.05,"#fff",[0,.42,.6],{r:[0,0,0]}).sph(.12,"#fff",[-.12,.43,.6],{s:[1.3,.6,.5]}).sph(.12,"#fff",[.12,.43,.6],{s:[1.3,.6,.5]});let s=new St;for(let o of[-1,1])s.sph(.12,"#fff",[o*.16,0,0]).sph(.065,Ss,[o*.16,0,.08],{n:8,m:6});let r=()=>new St().cap(.06,.2,i,[0,-.12,0]).sph(.19,i,[0,-.36,.05],{s:[1,1.2,.7]}).cone(.09,.26,"#fff0e0",[0,-.6,.05],{r:[Math.PI,0,0]});return jn({body:[n,[0,0,0]],eyes:[s,[0,1.1,.42]],armL:[r(),[-.45,.62,.5]],armR:[r(),[.45,.62,.5]]},1.15)}function Ld(){let i="#ffffff",t=new St().sph(.4,i,[0,.6,0],{s:[.85,.85,1.25]}).cone(.16,.4,"#8fa3bd",[0,.65,-.6],{r:[-1.7,0,0]}).tor(.2,.06,"#ff7bac",[0,.85,.28],{r:[1.1,0,0]}).cone(.1,.2,"#ff7bac",[-.13,.76,.5],{r:[0,0,-1.4],n:6}).cone(.1,.2,"#ff7bac",[.13,.76,.5],{r:[0,0,1.4],n:6}),e=new St().sph(.29,i,[0,.12,0]).cone(.08,.3,"#ffb02e",[0,.06,.38],{r:[Math.PI/2,0,0],n:6});Si(e,.18,.02,.22,"#ff9d94",.055);let n=r=>new St().sph(.35,"#9db2cc",[r*.1,-.08,-.08],{s:[.35,.55,1.3]}),s=()=>new St().cyl(.03,.03,.26,"#ffb02e",[0,-.12,0],{n:5}).box(.16,.03,.2,"#ffb02e",[0,-.25,.04]);return jn({body:[t,[0,0,0]],head:[e,[0,1,.28]],eyes:[Ji(new St,.13,0,0,.05),[0,.17,.24],"head"],wingL:[n(-1),[-.33,.72,0]],wingR:[n(1),[.33,.72,0]],legL:[s(),[-.13,.27,0]],legR:[s(),[.13,.27,0]]},1.15)}function Ud(){let i="#f4f1ff",t="#cfd2ff",e=new St().sph(.55,i,[0,.62,0],{to:"#ffffff"});for(let r=0;r<22;r++){let o=r*2.4,a=1-(r+.5)/11,c=Math.sqrt(1-a*a),l=Math.sin(o)*c;l>.55&&Math.abs(Math.cos(o)*c)<.6&&a>-.4&&a<.6||e.sph(.2,r%3?i:t,[Math.cos(o)*c*.47,.62+a*.45,l*.47],{n:8,m:6})}Si(e,.3,.55,.48,"#ffb3c8",.08),e.sph(.035,Ss,[0,.54,.56],{n:6,m:5}),e.cone(.07,.42,t,[0,1.25,0],{r:[0,0,.4]}).sph(.1,"#ffe27a",[-.17,1.43,0]);let n=()=>new St().sph(.12,t,[0,-.08,0],{s:[.8,1.3,.8],n:8,m:6}),s=()=>new St().sph(.12,t,[0,-.04,.05],{s:[1,.7,1.3],n:8,m:6});return jn({body:[e,[0,0,0]],eyes:[Ji(new St,.17,0,0,.075),[0,.68,.53]],armL:[n(),[-.52,.62,.15]],armR:[n(),[.52,.62,.15]],legL:[s(),[-.2,.12,0]],legR:[s(),[.2,.12,0]]},1)}function Nd(i,t,e){let n="#5a83c9",s="#e8effc",r=new Sn,o=new St().sph(1,n,[0,0,0],{s:[e,t,i],n:26,m:18,to:"#79a4e2"}).sph(1,s,[0,-.45,.5],{s:[e*.93,t*.93,i*.96],n:22,m:14});for(let l of[-1,1])o.sph(1,"#4a70b4",[l*e*.95,-t*.1,i*.25],{s:[2.6,.35,1.4],r:[0,l*.4,-l*.35]}).sph(.36,Ss,[l*e*.64,t*.55,i*.56],{n:10,m:8}).sph(.13,"#fff",[l*e*.69,t*.55+.16,i*.57],{n:8,m:6}).sph(.45,"#ff9fae",[l*e*.68,t*.4,i*.59],{s:[.5,.6,1]});r.add(o.mesh());let a=new St().sph(1,n,[0,0,0],{s:[1.1,.9,2.4]});for(let l of[-1,1])a.sph(1,"#4a70b4",[l*1.7,.3,-2.2],{s:[2,.3,1],r:[0,l*.5,0]});let c=a.mesh();return c.position.set(0,.4,-i*.97),r.add(c),r.userData={tail:c,t:0},r}var ol,Qt,ws,rl,No,Fo,al,Yx,Bd=!1,Ye={},ti={},Od=!1;var cl=0,Ts=0,Sr={tempo:88,tr:0,lead:"box"},Fd=[[67,-1,64,67,72,-1,-1,-1],[71,-1,69,67,64,-1,-1,-1],[69,-1,65,69,74,-1,72,-1],[71,-1,-1,-1,67,-1,-1,0],[72,-1,67,72,76,-1,-1,-1],[74,-1,72,71,69,-1,-1,-1],[65,-1,69,72,71,-1,74,-1],[72,-1,-1,-1,-1,-1,0,0],[76,-1,74,72,69,-1,-1,-1],[74,-1,72,71,67,-1,-1,-1],[72,-1,69,65,69,-1,72,-1],[71,-1,69,71,74,-1,-1,0],[76,-1,74,72,69,-1,72,-1],[79,-1,76,-1,74,-1,72,-1],[77,-1,76,74,71,-1,74,-1],[72,-1,-1,-1,-1,-1,0,0]],Zx=[[48,64,67,72],[52,64,67,71],[50,65,69,72],[43,62,67,71],[48,64,67,72],[53,65,69,72],[50,65,69,74],[48,64,67,72],[45,64,69,72],[52,64,67,71],[53,65,69,72],[43,62,67,71],[45,64,69,72],[52,64,67,72],[43,65,67,71],[48,64,67,72]],ei=i=>440*2**((i-69)/12);function wr(){if(!Qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Qt=new i}catch{return}ws=Qt.createGain(),ws.gain.value=Od?0:.8,rl=Qt.createDynamicsCompressor(),ws.connect(rl),rl.connect(Qt.destination),ol=Qt.createAnalyser(),ol.fftSize=2048,rl.connect(ol),No=Qt.createGain(),No.gain.value=.55,Fo=Qt.createGain(),Fo.gain.value=.8,No.connect(ws),Fo.connect(ws);let t=Qt.createDelay(1);t.delayTime.value=.27;let e=Qt.createGain();e.gain.value=.28;let n=Qt.createGain();n.gain.value=.25,No.connect(t),t.connect(e),e.connect(t),t.connect(n),n.connect(ws),al=Qt.createBuffer(1,Qt.sampleRate,Qt.sampleRate);let s=al.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;for(let r of["box","pad","flute","drum","bass","harp","choir"])Ye[r]=Qt.createGain(),Ye[r].gain.value=0,Ye[r].connect(No);for(let[r,o,a]of[["wind",500,.13],["sea",320,.1]]){let c=Qt.createBufferSource();c.buffer=al,c.loop=!0;let l=Qt.createBiquadFilter();l.type="lowpass",l.frequency.value=o;let h=Qt.createGain();h.gain.value=.5;let u=Qt.createOscillator(),d=Qt.createGain();u.frequency.value=a,d.gain.value=.4,u.connect(d),d.connect(h.gain),u.start(),Ye[r]=Qt.createGain(),Ye[r].gain.value=0,c.connect(l),l.connect(h),h.connect(Ye[r]),Ye[r].connect(Fo),c.start()}Vd(1),Ts=Qt.currentTime+.15,Yx=setInterval(Kx,60)}Qt.state!=="running"&&Qt.resume?.().catch(()=>{}),Bd=!0}var zd=i=>{Qt&&(i?Qt.suspend?.().catch(()=>{}):Qt.resume?.().catch(()=>{}))},kd=i=>{Od=i,Qt&&ws.gain.setTargetAtTime(i?0:.8,Qt.currentTime,.05)};function Vd(i=.6){if(Qt)for(let t in Ye)Ye[t].gain.setTargetAtTime(ti[t]??0,Qt.currentTime,i)}function ni(i,t){ti=i,Vd(t)}function ll(i){Sr={...Sr,...i}}function Xh(){cl=0,Qt&&(Ts=Qt.currentTime+.1)}function Hd(i,t,e,n,s){i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(8e-4,t+e+s)}function Fe(i,t,e,n,s,r,o,a=0){let c=Qt.createOscillator(),l=Qt.createGain();return c.type=i,c.frequency.setValueAtTime(t,e),c.detune.value=a,Hd(l,e,n,s,r),c.connect(l),l.connect(o),c.start(e),c.stop(e+n+r+.05),c}function wi(i,t,e,n,s,r,o=1){let a=Qt.createBufferSource(),c=Qt.createBiquadFilter(),l=Qt.createGain();return a.buffer=al,c.type=n,c.frequency.setValueAtTime(s,i),c.Q.value=o,Hd(l,i,.004,e,t),a.connect(c),c.connect(l),l.connect(r),a.start(i,Math.random()*.5),a.stop(i+t+.1),c}function Jx(i,t,e=.8){Fe("sine",130,i,.003,e,.25,t).frequency.exponentialRampToValueAtTime(48,i+.13)}function $x(i,t,e,n,s){let r=ei(t);i==="marimba"?(Fe("sine",r,e,.004,.34,.4,s),Fe("sine",r*4,e,.002,.07,.1,s)):(Fe("sine",r,e,.004,.26,1.1,s),Fe("sine",r*3.01,e,.002,.06,.35,s))}function Kx(){if(!Qt||Qt.state!=="running")return;Ts<Qt.currentTime-.5&&(Ts=Qt.currentTime+.05);let i=60/Sr.tempo/2;for(;Ts<Qt.currentTime+.25;){let t=(cl>>3)%16,e=cl%8,n=Ts+(e%2&&Sr.swing?i*.22:0),s=Zx[t],r=Sr.tr,o=Fd[t][e],a=1;for(;e+a<8&&Fd[t][e+a]===-1;)a++;if(o>0){if($x(Sr.lead,o+r+12,n,a,Ye.box),(ti.flute??0)>0){let c=Fe("triangle",ei(o+r),n,.06,.2,i*a+.12,Ye.flute),l=Qt.createOscillator(),h=Qt.createGain();l.frequency.value=5.2,h.gain.value=3,l.connect(h),h.connect(c.frequency),l.start(n),l.stop(n+i*a+.3)}if((ti.choir??0)>0)for(let c of[-7,7])Fe("triangle",ei(o+r+12),n,.09,.06,i*a+.3,Ye.choir,c)}if(e===0){if((ti.pad??0)>0)for(let c of s.slice(1))Fe("triangle",ei(c+r-12),n,.5,.055,i*8,Ye.pad);if((ti.choir??0)>0)for(let c of s.slice(1))Fe("sawtooth",ei(c+r),n,.4,.012,i*8,Ye.choir)}if((ti.harp??0)>0){let c=[1,2,3,2,1,3,2,3][e];Fe("sine",ei(s[c]+r+(e>3?12:0)),n,.005,.11,.7,Ye.harp)}(ti.bass??0)>0&&(e===0||e===3||e===4)&&Fe("triangle",ei(s[0]+r-(e===3?0:12)+(s[0]<45?12:0)),n,.01,.3,.4,Ye.bass),(ti.drum??0)>0&&((e===0||e===4||e===5)&&Jx(n,Ye.drum,e===5?.3:.6),(e===2||e===6)&&wi(n,.13,.22,"bandpass",1500,Ye.drum,.8),wi(n,.035,e%2?.1:.05,"highpass",7e3,Ye.drum),t%4===3&&e>5&&Fe("sine",220+e*30,n,.003,.25,.15,Ye.drum)),cl++,Ts+=i}}function Jt(i,t=0){if(!Qt||Qt.state!=="running")return;let e=Qt.currentTime+.005,n=Fo,s=(r,o,a="sine",c=.2,l=.3)=>r.forEach((h,u)=>Fe(a,ei(h),e+u*o,.005,c,l,n));({talk:()=>Fe("triangle",300*t*(1+Math.random()*.16),e,.005,.07,.06,n),tap:()=>Fe("sine",660,e,.003,.12,.08,n),pick:()=>s([76,81,88],.06,"sine",.22,.35),bell:()=>{s([88,95,100,107],.07,"sine",.17,.9)},jump:()=>{Fe("sine",300,e,.01,.13,.16,n).frequency.exponentialRampToValueAtTime(620,e+.14)},step:()=>wi(e,.05,.05,"lowpass",t?1400:700,n),splash:()=>wi(e,.2,.09,"bandpass",1200,n),turn:()=>{wi(e,.16,.2,"bandpass",600,n,3),Fe("square",180,e,.003,.05,.08,n)},ok:()=>s([72,76,79],.08,"triangle",.2,.3),no:()=>s([64,60],.13,"triangle",.16,.2),fan:()=>{s([60,64,67,72,76,79,84],.09,"triangle",.2,.5),s([48,55,60],.2,"triangle",.2,1.4),Fe("sine",ei(84),e+.65,.01,.25,1.5,n)},drum:()=>{let r=[110,165,247][t];Fe("sine",r*1.7,e,.003,.6,.35,n).frequency.exponentialRampToValueAtTime(r,e+.06),wi(e,.05,.15,"bandpass",900,n)},crow:()=>{[[620,760,.18],[760,700,.18],[700,980,.3],[980,520,.9]].reduce((r,[o,a,c])=>(Fe("sawtooth",o,r,.02,.16,c,n).frequency.linearRampToValueAtTime(a,r+c),Fe("square",o/2,r,.02,.05,c,n),r+c*.85),e)},whale:()=>{for(let[r,o,a]of[[0,150,270],[1.1,270,180],[2,210,330]])Fe("sine",o,e+r,.3,.32,1.5,n).frequency.linearRampToValueAtTime(a,e+r+1),Fe("triangle",o*2,e+r,.3,.05,1.3,n)},whoosh:()=>{let r=wi(e,1.1,.35,"bandpass",300,n);r.frequency.linearRampToValueAtTime(1600,e+.5),r.frequency.linearRampToValueAtTime(400,e+1.1)},boom:()=>{Fe("sine",90,e,.005,.35,.5,n).frequency.exponentialRampToValueAtTime(35,e+.4),wi(e+.02,.7,.13,"highpass",2600,n)},snore:()=>{wi(e,1,.2,"lowpass",260,n).frequency.linearRampToValueAtTime(700,e+.6)},star:()=>{[96,100,103,108].forEach((r,o)=>Fe("sine",ei(r),e+o*.05+Math.random()*.05,.003,.05,.8,n))},card:()=>s([60,67,72,79],.13,"sine",.15,1.2)})[i]?.()}var Gd=()=>({peak:()=>{let i=new Float32Array(2048);return ol.getFloatTimeDomainData(i),Math.max(...i.map(Math.abs))},unlocked:Bd,state:Qt?.state,want:ti});var cu={};yu(cu,{$:()=>Rt,NAMES:()=>eu,advance:()=>iu,ask:()=>Cs,bigButton:()=>$i,card:()=>au,cred:()=>kn,input:()=>we,isTalking:()=>ty,press:()=>ru,readInput:()=>tu,resetInput:()=>As,say:()=>$e,show:()=>Pe,tap:()=>zn,tickTalk:()=>su,toast:()=>ii,waitDrum:()=>ou});var Rt=i=>document.getElementById(i),Pe=(i,t)=>Rt(i).classList.toggle("hide",!t),we={x:0,y:0,yaw:0,pitch:0,act:0,jump:0,drag:0,locked:!1},In={},Bo=null,Tr=null,qh=0,Yh=0,Zh=0,Jh=0,Es=null,$h=Rt("stick"),jx=Rt("knob"),ul=Rt("c"),Xd=(i,t)=>{jx.style.transform=`translate(${i}px,${t}px)`},fl=0,dl=0;function qd(i){let e=i.clientX-Zh,n=i.clientY-Jh,s=Math.hypot(e,n);s>56&&(e*=56/s,n*=56/s),Xd(e,n);let r=Math.min(1,s/56),o=r<.14?0:r;fl=s?e/Math.min(s,56)*o:0,dl=s?n/Math.min(s,56)*o:0,s<=56&&s&&(fl=e/s*o,dl=n/s*o)}function Yd(){Bo=null,fl=dl=0,Xd(0,0),$h.style.transform=""}ul.addEventListener("pointerdown",i=>{i.preventDefault();try{ul.setPointerCapture(i.pointerId)}catch{}if(i.clientX<innerWidth*.45&&Bo===null&&i.pointerType!=="mouse"){Bo=i.pointerId;let t=$h.getBoundingClientRect();Es=[t.left+t.width/2,t.top+t.height/2];let e=Math.hypot(i.clientX-Es[0],i.clientY-Es[1])<t.width*.62;Zh=e?Es[0]:i.clientX,Jh=e?Es[1]:i.clientY,$h.style.transform=`translate(${Zh-Es[0]}px,${Jh-Es[1]}px)`,qd(i)}else Tr===null&&(Tr=i.pointerId,qh=i.clientX,Yh=i.clientY)});ul.addEventListener("pointermove",i=>{i.pointerId===Bo?qd(i):i.pointerId===Tr&&(we.yaw-=(i.clientX-qh)*.0055,we.pitch+=(i.clientY-Yh)*.004,qh=i.clientX,Yh=i.clientY,we.drag=1.6)});for(let i of["pointerup","pointercancel","lostpointercapture"])ul.addEventListener(i,t=>{t.pointerId===Bo&&Yd(),t.pointerId===Tr&&(Tr=null)});function As(){Yd(),Tr=null;for(let i in In)In[i]=!1;we.act=we.jump=0,we.x=we.y=0}for(let[i,t]of[["aB","act"],["jB","jump"]])Rt(i).addEventListener("pointerdown",e=>{e.preventDefault(),we[t]=.18});function tu(){let i=fl,t=dl;(In.KeyA||In.ArrowLeft)&&(i-=1),(In.KeyD||In.ArrowRight)&&(i+=1),(In.KeyW||In.ArrowUp)&&(t-=1),(In.KeyS||In.ArrowDown)&&(t+=1);let e=Math.hypot(i,t);e>1&&(i/=e,t/=e),we.x=i,we.y=t}addEventListener("keydown",i=>{if(wr(),["Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat)return;In[i.code]=!0;let t=e=>!Rt(e).classList.contains("hide");if(t("conf")){i.code==="Escape"&&Rt("n").click();return}if(t("title")){(i.code==="Enter"||i.code==="Space")&&Rt("tn").querySelector("button")?.click();return}if(i.code==="Escape"&&t("hud")){t("menu")?Rt("m1").click():Rt("menuB").click();return}if(!t("menu")){if(t("talk")){let e=Rt("ch").children;if(e.length){let n=+i.key-1;if(e[n])e[n].click();else if(["ArrowRight","ArrowLeft","KeyA","KeyD"].includes(i.code)){let s=[...e].indexOf(document.activeElement);e[(s+(/Right|KeyD/.test(i.code)?1:e.length-1)+(s<0&&!/Right|KeyD/.test(i.code)?1:0))%e.length].focus()}else["Enter","Space","KeyE"].includes(i.code)&&([...e].includes(document.activeElement)?document.activeElement:e[0]).click()}else["Enter","Space","KeyE"].includes(i.code)&&iu();return}if(t("drum")){let e={Digit1:0,Digit2:1,Digit3:2,ArrowLeft:0,ArrowUp:1,ArrowDown:1,ArrowRight:2}[i.code];e!==void 0&&ru(e);return}if(t("show")){["Enter","Space","KeyE"].includes(i.code)&&Rt("sb").click();return}i.code==="Space"&&(we.jump=.18),(i.code==="Enter"||i.code==="KeyE")&&(we.act=.18)}});addEventListener("keyup",i=>{In[i.code]=!1});addEventListener("blur",()=>As());for(let i of["touchstart","touchmove"])document.addEventListener(i,t=>{(i==="touchmove"||t.touches.length>1||!t.target.closest("button"))&&t.preventDefault()},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend","dblclick","contextmenu","selectstart","dragstart"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});for(let i of["pointerup","touchend","click"])addEventListener(i,wr,!0);function zn(i,t){let e=0,n=()=>{let s=performance.now();s-e<250||(e=s,wr(),Jt("tap"),t())};i.addEventListener("pointerup",s=>{s.stopPropagation(),s.pointerType!=="mouse"&&n()}),i.addEventListener("click",s=>{s.stopPropagation(),n()})}var oe=null,eu={P:["ポロン",1.6,"#2f8f95"],H:["ハルばあ",1.1,"#7c6bc4"],R:["コッケ隊長",1.4,"#e8503c"],M:["メエさん",.9,"#4a8fbd"],K:["くるみ先生",2,"#c26a33"],D:["ドン",1.9,"#e04848"],T:["トコ",2.2,"#cf8f14"],N:["パン",2.5,"#3f7fd0"],B:["ごろり",.55,"#8a5a40"],G:["ガンさん",.75,"#de5f44"],S:["シロップ",2,"#e0609a"],W:["モモーン",.4,"#4a73b8"],X:["シン",2.1,"#7f7ad0"],_:["",0,"#888"],O:["きのこたち",2.2,"#cf8f14"],A:["みんな",1.5,"#ff7b54"]};function $e(i,t){return new Promise(e=>{oe={lines:i,i:-1,res:e,onLine:t},Pe("talk",!0),Rt("ch").innerHTML="",nu()})}function nu(){if(oe.i++,oe.i>=oe.lines.length){let n=oe.res,s=oe.choice;oe=null,s||Pe("talk",!1),n();return}let[i,t]=oe.lines[oe.i],e=eu[i];Rt("who").textContent=e[0],Rt("who").style.background=e[2],Pe("who",!!e[0]),oe.t=t,oe.n=0,oe.blip=0,Rt("tx").textContent="",Rt("nx").style.visibility="hidden",oe.onLine?.(i,oe.i)}var Wd=0;function iu(){if(!oe||oe.choice)return;let i=performance.now();i-Wd<90||(Wd=i,oe.n<oe.t.length?(oe.n=oe.t.length,Zd()):(Jt("tap"),nu()))}var Zd=()=>{Rt("tx").textContent=oe.t.slice(0,oe.n|0),oe.n>=oe.t.length&&(Rt("nx").style.visibility=oe.choice?"hidden":"visible")};Rt("talk").addEventListener("pointerdown",i=>{i.target.closest("#ch")||(i.preventDefault(),iu())});function su(i){if(Qh>0&&(Qh-=i)<=0&&Rt("toast").classList.remove("on"),jh>0&&(jh-=i)<=0&&Rt("card").classList.remove("on"),!(!oe||oe.n>=oe.t.length)){if(oe.n=Math.min(oe.t.length,oe.n+i*34),(oe.n|0)-oe.blip>=3){oe.blip=oe.n|0;let t=eu[oe.lines[oe.i][0]][1];t&&Jt("talk",t)}Zd()}}function Cs(i,t,e){return new Promise(n=>{oe={lines:[[i,t]],i:-1,choice:!0,res:()=>{}},Pe("talk",!0),Rt("ch").innerHTML="",nu(),e.forEach((s,r)=>{let o=document.createElement("button");o.className="big",o.textContent=s,zn(o,()=>{oe?.choice&&(oe=null,Rt("ch").innerHTML="",Pe("talk",!1),n(r))}),Rt("ch").append(o)})})}var hl=null,ru=i=>{if(hl){let t=hl;hl=null,t(i)}};[0,1,2].forEach(i=>Rt("d"+i).addEventListener("pointerdown",t=>{t.preventDefault(),ru(i)}));var ou=()=>new Promise(i=>{hl=i});function $i(i){return new Promise(t=>{Pe("show",!0),Rt("sb").textContent=i,Kh=()=>{Pe("show",!1),t()}})}var Kh=null;zn(Rt("sb"),()=>{let i=Kh;Kh=null,i?.()});var Qh=0,jh=0;function ii(i){Rt("toast").textContent=i,Rt("toast").classList.add("on"),Qh=2.6}var au=(i,t)=>{Rt("c1").textContent=i,Rt("c2").textContent=t,Rt("card").classList.add("on"),Jt("card"),jh=3.1},kn=i=>{let t=Rt("cred");i?(t.textContent=i,t.classList.add("on")):t.classList.remove("on")},ty=()=>!!oe;var mu={};yu(mu,{ISL:()=>xn,S:()=>Fs,W:()=>Gt,beam:()=>An,bell:()=>Wo,bigDrums:()=>Cr,bridges:()=>We,col:()=>Ti,decks:()=>Us,fans:()=>Ei,ground:()=>ri,hemi:()=>ko,islandAt:()=>ny,lamp:()=>Bs,lampPts:()=>jd,land:()=>kt,mill:()=>Qd,mist:()=>Ki,mistCol:()=>hu,night:()=>hy,pathD:()=>pl,scene:()=>Be,setBridge:()=>Ns,setTime:()=>Ai,sky:()=>xl,solid:()=>Oe,spin:()=>Hn,starPts:()=>Vo,stones:()=>_l,sun:()=>en,timeName:()=>Ir,updateWorld:()=>pu,windows:()=>tp});var xn=[{id:"A",x:0,z:62,r:37,h:2.2,s:1},{id:"B",x:-68,z:0,r:37,h:2.4,s:2.3},{id:"C",x:0,z:-66,r:37,h:1.7,s:4.1},{id:"D",x:66,z:0,r:37,h:2,s:5.5}],Ds=2,_n=116,Vn=Ds*_n/2;function ey(i,t){let e=-6;for(let n of xn){let s=i-n.x,r=t-n.z,o=Math.hypot(s,r),a=Math.atan2(r,s),c=o/(n.r*(1+.05*Math.sin(a*3+n.s)+.03*Math.sin(a*7+n.s*2)));if(c>1.6)continue;let l=1-br(n.id==="C"?.55:.74,n.id==="C"?1.2:1.1,c),h=qe(-6,n.h,l)+.16*Math.sin(i*.33+n.s)*Math.cos(t*.29)*l;n.id==="D"&&(h+=9.5*(1-br(8,29,o))),e=Math.max(e,h)}return e}var Ar=new Float32Array((_n+1)*(_n+1));for(let i=0;i<=_n;i++)for(let t=0;t<=_n;t++)Ar[i*(_n+1)+t]=ey(t*Ds-Vn,i*Ds-Vn);function kt(i,t){let e=(i+Vn)/Ds,n=(t+Vn)/Ds,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=_n||r>=_n)return-6;let o=e-s,a=n-r,c=Ar[r*(_n+1)+s],l=Ar[r*(_n+1)+s+1],h=Ar[(r+1)*(_n+1)+s],u=Ar[(r+1)*(_n+1)+s+1];return o+a<=1?c+(l-c)*o+(h-c)*a:u+(h-u)*(1-o)+(l-u)*(1-a)}var ny=(i,t)=>{let e=0,n=1e9;return xn.forEach((s,r)=>{let o=Math.hypot(i-s.x,t-s.z);o<n&&(n=o,e=r)}),n<34?e:-1},Be=new no;Be.fog=new eo("#cfeaf2",60,260);var Ti=[],Us=[],Hn=[],$d=(i,t,e,n=0,s=0)=>(i.position.set(t,kt(t,e)+n,e),i.rotation.y=s,Be.add(i),i);function Oe(i,t,e,n,s={}){let r={x:i,z:t,r:e,top:kt(i,t)+n,bot:kt(i,t)-1,on:!0,stand:!1,cam:n>2.2&&e>.9,...s};return Ti.push(r),r}var Gt={spawn:[1,74],grandma:[4,69],rooster:[-15,66],fans:[[-12,43],[3,43],[3,53]],mill:[17,53],sheep:[12.4,56.5],squirrel:[-53,13],drum:[-68,-3],bear:null,logs:[[-88,9],[-77,-21],[-49,-11]],crab:[-13,-54],light:[2,-86],shells:[[21,-72],[-21,-72],[-5,-45],[17,-53]],whaleDock:null,stones:[[59,-21],[85,-9],[66,22]],top:[66,0],sundial:[-7,72]},We={};function Jd(i,t,e){let n=12;for(;kt(i.x+t*n,i.z+e*n)>1.05&&n<40;)n+=.25;return n-=2,[i.x+t*n,i.z+e*n]}function gl(i,t,e,n){let s=xn[t],r=xn[e],o=Math.hypot(r.x-s.x,r.z-s.z),a=(r.x-s.x)/o,c=(r.z-s.z)/o,l=Jd(s,a,c),h=Jd(r,-a,-c),u=Math.hypot(h[0]-l[0],h[1]-l[1]),d=kt(...l)+.1,f=kt(...h)+.1,g={name:i,a:t,b:e,p:l,q:h,dx:a,dz:c,len:u,on:!1,prog:0,kind:n};We[i]=g;let v=n==="star"?3:1.1,m=n==="whale"?2:1.75;if(n==="whale"){let p=u/2*1.3,b=4.8,T=Math.min(d,f)-b*.64+.1,M=5;g.whale=Nd(p,b,M),g.dock=[(l[0]+h[0])/2,T,(l[1]+h[1])/2],g.sa=p,Be.add(g.whale),g.top=(I,R)=>T+b*Math.sqrt(Math.max(0,1-(I/p)**2-(R/M)**2))}else{g.top=I=>{let R=Qn(I/u+.5,0,1);return qe(d,f,R)+v*Math.sin(R*Math.PI)};let p=Math.round(u/.8),b=new St;n==="star"?b.box(3.4,.16,.66,"#fff3b0",[0,-.08,0]).star(.3,.1,"#ffd84f",[0,.02,0],{r:[Math.PI/2,0,0]}):b.box(3.6,.16,.7,"#c98f5a",[0,-.08,0]).box(.14,.8,.14,"#8a5a3c",[-1.75,.35,0]).box(.14,.8,.14,"#8a5a3c",[1.75,.35,0]).box(.12,.1,.85,"#e6b67c",[-1.75,.75,0]).box(.12,.1,.85,"#e6b67c",[1.75,.75,0]);let T=new xi(b.geo(),n==="star"?Zi:Ms,p),M=new Ve;g.n=p,g.mesh=T,T.castShadow=T.receiveShadow=n!=="star",T.frustumCulled=!1;for(let I=0;I<p;I++){let R=(I+.5)/p;M.position.set(qe(l[0],h[0],R),g.top((R-.5)*u),qe(l[1],h[1],R)),M.rotation.set(0,Math.atan2(a,c),0),M.updateMatrix(),T.setMatrixAt(I,M.matrix)}T.count=0,Be.add(T)}return g.hw=m,Us.push(g),g}gl("AB",0,1);gl("BC",1,2);gl("CD",2,3,"whale");gl("DA",3,0,"star");function Ns(i,t){let e=We[i];e.prog=t,e.on=t>=1,e.mesh&&(e.mesh.count=Math.floor(e.n*t),e.mesh.visible=t>0)}{let i=We.BC;Gt.bear=[i.p[0]-i.dx*2.2,i.p[1]-i.dz*2.2];let t=We.CD;Gt.whaleDock=[t.p[0]-t.dx*3,t.p[1]-t.dz*3]}function ri(i,t,e){let n=kt(i,t);for(let s of Us)if(s.on){let r=i-(s.p[0]+s.q[0])/2,o=t-(s.p[1]+s.q[1])/2,a=r*s.dx+o*s.dz,c=r*-s.dz+o*s.dx;if(Math.abs(a)<=s.len/2+.6&&Math.abs(c)<=s.hw){let l=s.top(a,c);l>n&&l<=e+.75&&(n=l)}}for(let s of Ti)s.on&&s.stand&&s.top>n&&s.top<=e+.35&&Math.hypot(i-s.x,t-s.z)<s.r+.15&&(n=s.top);return n}var Kd=[[[1,76],[2,66],[1,57],[-12,47],We.AB.p],[[1,57],[13,56]],[[1,66],[-14,67]],[We.AB.q,[-53,12],[-68,1],Gt.bear],[We.BC.q,[-13,-52],[0,-60],[2,-80]],[[0,-60],We.CD.p],[We.CD.q,[59,-22],[80,-14],[84,-2],[80,14],[66,21],[54,12],[57,2],[66,0]],[[66,21],We.DA.p],[We.DA.q,[16,60],[3,58]]];function pl(i,t){let e=99;for(let n of Kd)for(let s=0;s+1<n.length;s++){let[r,o]=n[s],[a,c]=n[s+1],l=a-r,h=c-o,u=Qn(((i-r)*l+(t-o)*h)/(l*l+h*h),0,1);e=Math.min(e,Math.hypot(i-r-l*u,t-o-h*u))}return e}{let i=[],t=[],e=new qt,n={A:["#9bdc6b","#8bd160"],B:["#7cc264","#6db45b"],C:["#ffe6ae","#fbdc9c"],D:["#8fd3a4","#80c79a"]},s=(f,g,v)=>{let m=(f[1]+g[1]+v[1])/3;if(Math.max(f[1],g[1],v[1])<-3.2)return;let p=(f[0]+g[0]+v[0])/3,b=(f[2]+g[2]+v[2])/3,T=0,M=1e9;for(let I of xn){let R=Math.hypot(p-I.x,b-I.z);R<M&&(M=R,T=I.id)}e.set(n[T][Le()>.5?1:0]),m<1.05&&e.set(Le()>.5?"#ffe9b8":"#fbe0a6"),m<0&&e.lerp(new qt("#7fd3d6"),.4),e.offsetHSL(0,0,Le(-.012,.012)),i.push(...f,...g,...v);for(let I=0;I<3;I++)t.push(e.r,e.g,e.b)},r=(f,g)=>[f*Ds-Vn,Ar[g*(_n+1)+f],g*Ds-Vn];for(let f=0;f<_n;f++)for(let g=0;g<_n;g++){let v=r(g,f),m=r(g+1,f),p=r(g,f+1),b=r(g+1,f+1);s(v,p,m),s(m,p,b)}let o=new He;o.setAttribute("position",new fe(i,3)),o.setAttribute("color",new fe(t,3)),o.computeVertexNormals();let a=document.createElement("canvas");a.width=a.height=1024;let c=a.getContext("2d"),l=1024/(Vn*2);c.fillStyle="#000",c.fillRect(0,0,1024,1024),c.lineCap=c.lineJoin="round",c.strokeStyle="#fff",c.lineWidth=3*l,c.filter="none";for(let f of Kd){let g=f.map(v=>[(v[0]+Vn)*l,(v[1]+Vn)*l]);c.beginPath(),c.moveTo(...g[0]);for(let v=1;v<g.length-1;v++)c.quadraticCurveTo(...g[v],(g[v][0]+g[v+1][0])/2,(g[v][1]+g[v+1][1])/2);c.lineTo(...g.at(-1)),c.stroke()}let h=new cs(a);h.flipY=!1;let u=new yi({vertexColors:!0});u.onBeforeCompile=f=>{f.uniforms.pm={value:h},f.vertexShader=`varying vec3 gp;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gp=position;`),f.fragmentShader=`uniform sampler2D pm;varying vec3 gp;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   {vec2 q=gp.xz+vec2(sin(gp.z*1.7),sin(gp.x*1.9))*.16;float a=texture2D(pm,(q+${Vn.toFixed(1)})/${(Vn*2).toFixed(1)}).r;float e=smoothstep(.45,.55,a);vec3 pc=gp.x>30.?vec3(.66,.6,.85):vec3(.9,.72,.42);diffuseColor.rgb=mix(diffuseColor.rgb,pc,e*smoothstep(.6,1.,gp.y));}`)};let d=new Ne(o,u);d.receiveShadow=!0,Be.add(d)}var me=new St,Ls=new St;function Go(i,t,e,n,s,r,o){let a=kt(i,t),c=(l,h,u,d)=>{let f=Math.cos(o),g=Math.sin(o);return[i+h*f+d*g,a+u,t-h*g+d*f]};if(me.cyl(e,e*1.04,3,n,[i,a+1.3,t],{n:18}).cyl(e*1.1,e*1.12,.35,"#e9d3b2",[i,a+.1,t],{n:18}),r==="drum"){me.cyl(e*1.12,e*1.12,.35,s,[i,a+2.9,t],{n:18}).cyl(e*1.02,e*1.05,.2,"#fff8e8",[i,a+3.12,t],{n:18});for(let l=0;l<12;l++){let h=l/12*6.283;me.cyl(.05,.05,2.6,"#ffffff",[i+Math.cos(h)*e*1.03,a+1.5,t+Math.sin(h)*e*1.03],{r:[0,0,l%2?.28:-.28],n:5})}}else r==="bell"?me.lathe([[e*1.35,0],[e*1.2,.5],[e*.8,1.2],[e*.62,2.4],[e*.3,3],[0,3.1]],s,[i,a+2.6,t],{n:20,to:"#fff1b8"}).sph(.35,"#ffd166",[i,a+5.9,t]):(me.cone(e*1.35,2.6,s,[i,a+4.05,t],{n:18}),me.lathe([[.12,0],[.14,1],[.25,1.6],[.7,2.1],[.74,2.1]],"#ffc94d",c(0,e*.55,4,0),{r:[0,0,-.35],n:12}));me.box(1.15,1.9,.3,"#8d5a44",c(0,0,.95,e),{r:[0,o,0]}).cyl(.58,.58,.3,"#8d5a44",c(0,0,1.9,e),{r:[Math.PI/2,o,0],n:16}).sph(.08,"#ffd166",c(0,.35,1,e+.2));for(let l of[-1,1]){let h=o+l*.95,u=[i+Math.sin(h)*e*1,a+1.8,t+Math.cos(h)*e*1];me.cyl(.52,.52,.16,"#fff8e8",u,{r:[Math.PI/2,0,-h].map((d,f)=>f===1?0:d)&&[Math.PI/2,h,0],n:14}),Ls.cyl(.38,.38,.2,"#fff0a8",u,{r:[Math.PI/2,h,0],n:14})}Oe(i,t,e*1.1,6)}gn.DEFAULT_ORDER;Go(11,76,3.1,"#fff1d8","#f2836b","bell",-2.4);Go(-11,79,2.6,"#ffe3d6","#5fa8d3","horn",2.6);Go(-22,57,2.5,"#fff6dc","#e86f8d","drum",1.7);Go(23,66,2.6,"#e4f3ff","#7c6bc4","horn",-1.8);Go(-24,74,2.3,"#fdebc8","#f7b538","drum",2.2);{let[i,t]=[-3,60],e=kt(i,t);me.cyl(2.2,2.3,.8,"#d8dced",[i,e+.3,t],{n:20}).cyl(.35,.5,2,"#eef0fa",[i,e+1.2,t]).lathe([[0,0],[.9,.35],[1,.5]],"#d8dced",[i,e+1.9,t]),Ls.cyl(1.9,1.9,.1,"#8fe3f0",[i,e+.7,t],{n:20}),Oe(i,t,2.3,.85,{cam:!1})}{let[i,t]=Gt.sundial,e=kt(i,t);me.cyl(.9,1,.9,"#e6e2f2",[i,e+.4,t],{n:16}).cone(.12,.8,"#ffc94d",[i,e+1.2,t],{r:[.5,0,0]}),Oe(i,t,1,.95,{cam:!1})}{let[i,t]=Gt.mill,e=kt(i,t);me.lathe([[2.7,0],[2.5,1],[1.9,5.5],[1.8,6.2]],"#fff6e6",[i,e-.2,t],{n:18}).cone(2.3,2,"#e8604c",[i,e+7,t],{n:18}).box(1.2,2,.3,"#8d5a44",[i-2.4,e+1,t+.6],{r:[0,-1.4,0]}),Ls.cyl(.45,.45,.2,"#fff0a8",[i-2.13,e+3.4,t],{r:[0,0,Math.PI/2+.1],n:14}),Oe(i,t,2.7,8)}var Qd=(()=>{let i=new St().sph(.4,"#ffd166",[0,0,0]);for(let s=0;s<4;s++){let r=s*Math.PI/2;i.box(.16,4.6,.16,"#8d5a44",[Math.sin(r)*2.3,Math.cos(r)*2.3,0],{r:[0,0,-r]}).box(1.15,3.2,.06,s%2?"#fff":"#ffd9c7",[Math.sin(r)*2.9+Math.cos(r)*.6,Math.cos(r)*2.9-Math.sin(r)*.6,0],{r:[0,0,-r]})}let t=i.mesh(),[e,n]=Gt.mill;return t.position.set(e-2.6,kt(e,n)+5.6,n),t.rotation.order="YXZ",t.rotation.y=-Math.PI/2,Be.add(t),t})(),Fs={mill:0};Hn.push(i=>{Qd.rotation.z+=i*Fs.mill*1.4});var Ei=Gt.fans.map(([i,t],e)=>{let n=new Sn,s=["#ff7b54","#4fb8c4","#f5b82e"][e];$d(n,i,t),n.add(new St().cyl(.7,.9,.5,"#d8dced",[0,.2,0]).cyl(.12,.15,2,"#8a5a3c",[0,1.3,0]).mesh());let r=new St().cap(.32,.7,s,[0,0,0],{r:[Math.PI/2,0,0]}).box(.08,.7,.6,s,[0,.1,-.95]).cone(.28,.55,"#fff",[0,.62,.35],{r:[Math.PI/2,0,0]}).cyl(.09,.09,.7,"#fff",[0,.62,-.2],{r:[Math.PI/2,0,0]}).mesh();r.position.y=2.4,n.add(r);let o=new St;for(let l=0;l<5;l++){let h=l*1.2566;o.sph(.42,l%2?"#fff":s,[Math.sin(h)*.55,Math.cos(h)*.55,0],{s:[.55,1.2,.14],r:[0,0,-h]})}let a=o.sph(.14,"#ffd166",[0,0,.06]).mesh();a.position.z=.85,r.add(a);let c={g:n,top:r,blade:a,dir:0,blow:0};return Oe(i,t,.95,3,{cam:!1}),Hn.push(l=>{a.rotation.z+=l*(c.blow?9:.4);let h=(c.dir*Math.PI/2-r.rotation.y)%(Math.PI*2);h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),r.rotation.y+=h*Math.min(1,l*9)}),c});{let[i,t]=Gt.rooster,e=kt(i,t);me.cyl(1.5,1.7,1.1,"#ffd77a",[i,e+.5,t],{n:14}).tor(1.6,.07,"#c98f5a",[i,e+.6,t],{r:[Math.PI/2,0,0],n:20}),Oe(i,t,1.6,1.05,{stand:!0,cam:!1})}for(let[i,t,e,n]of[[14,81,.9,1.7],[15.6,82.5,1.7,1.6],[-27,66,.9,1.7],[-88,-8,.9,1.7]]){let s=kt(i,t);me.box(n,e,n,"#d89f63",[i,s+e/2,t]).box(n+.08,.14,n+.08,"#a4704a",[i,s+e-.1,t]).box(n+.08,.14,n+.08,"#a4704a",[i,s+.12,t]),Oe(i,t,n*.56,e,{stand:!0,cam:!1})}var Cr=[[-3.6,-1.6,1.5,"#ef5d5d"],[0,-3.4,1.8,"#f7b538"],[3.6,-1.6,1.3,"#4f8fe0"]].map(([i,t,e,n])=>{let s=Gt.drum[0]+i,r=Gt.drum[1]+t,o=new St().cyl(e*.45,e*.62,1,"#fff1dc",[0,.4,0]).lathe([[0,1.05],[e*.8,1.05],[e,.9],[e*1.02,.7],[e*.5,.55]],n,[0,.2,0],{n:22}).cyl(e*.72,e*.72,.06,"#fff8ea",[0,1.27,0],{n:22}).tor(e*.74,.06,"#ffd166",[0,1.27,0],{r:[Math.PI/2,0,0],n:24}).mesh();return $d(o,s,r),Oe(s,r,e,1.28,{stand:!0,cam:!1}),o.userData.k=0,Hn.push(a=>{o.userData.k*=Math.exp(-a*7),o.scale.set(1+o.userData.k*.15,1-o.userData.k*.3,1+o.userData.k*.15)}),o});{let[i,t]=Gt.logs[0],e=kt(i,t);me.cyl(1,1,3.4,"#a4704a",[i,e+.8,t-1.6],{r:[0,0,Math.PI/2],n:12}).cyl(.8,.8,3.45,"#f0cf9e",[i,e+.8,t-1.6],{r:[0,0,Math.PI/2],n:12});for(let n of[-1.1,0,1.1])Oe(i+n,t-1.6,.9,1.8,{cam:!1})}{let[i,t]=Gt.logs[1],e=kt(i,t);me.ico(1.7,"#a9afc4",[i,e+.6,t-1.8],{d:1,s:[1.2,.9,.9]}),Oe(i,t-1.8,1.7,2,{cam:!1})}{let[i,t]=Gt.logs[2],e=kt(i,t);for(let[n,s,r]of[[1.6,0,1],[1.2,1.1,.8],[1.3,-1.1,.85]])me.ico(r,"#58ab5c",[i+n,e+.5,t+s],{d:1,to:"#8fd66f"});Oe(i+1.6,t,1.2,1.6,{cam:!1})}var An=new Ne(new ls(3.4,60,20,1,!0),new wn({color:"#fff3b8",transparent:!0,opacity:.2,side:an,depthWrite:!1,fog:!1}));{let[i,t]=Gt.light,e=kt(i,t);me.cyl(3,3.5,1,"#c9c4d4",[i,e+.2,t],{n:16});for(let n=0;n<5;n++)me.cyl(2.05-n*.17,2.2-n*.17,1.7,n%2?"#fffaf0":"#ef6f61",[i,e+1.5+n*1.7,t],{n:18});me.cyl(1.9,1.5,.4,"#fffaf0",[i,e+9.4,t],{n:18}).cone(1.6,1.4,"#ef6f61",[i,e+12,t],{n:18}).box(1.1,1.9,.3,"#8d5a44",[i,e+1.6,t+2.15]);for(let n=0;n<6;n++)me.cyl(.06,.06,1.8,"#fffaf0",[i+Math.cos(n*1.047)*1.2,e+10.4,t+Math.sin(n*1.047)*1.2],{n:5});Oe(i,t,3.2,12),An.geometry.translate(0,-30,0),An.geometry.rotateX(-Math.PI/2),An.position.set(i,e+10.4,t),An.visible=!1,Be.add(An)}var Bs=new St().sph(.65,"#fff6c4",[0,0,0]).mesh(Zi,!1);Bs.position.set(Gt.light[0],kt(...Gt.light)+10.4,Gt.light[1]);Bs.visible=!1;Be.add(Bs);for(let[i,t,e,n]of[[17.2,-69.5,.9,1.3],[19,-70.6,1.7,1.2],[21,-72,2.6,1.5]])me.cyl(n*.92,n*1.12,e+1,"#b9a9b8",[i,kt(i,t)+e/2-.5,t],{n:9,flat:!0,to:"#dccbd2"}),Oe(i,t,n,e,{stand:!0,cam:!1});function Rr(i,t,e=1){let n=kt(i,t);for(let r=0;r<5;r++)me.cyl(.2-r*.015,.25-r*.015,1,r%2?"#c0895a":"#a9744a",[i+r*r*.05,n+.5+r*.92,t],{r:[0,0,-r*.07],n:8});let s=[];for(let r=0;r<7;r++){let o=r*.9;me.cone(.42,2.6,"#4fae5e",[i+.9+Math.cos(o)*1.05,n+4.85,t+Math.sin(o)*1.05],{r:[0,-o,-Math.PI/2-.35],s:[1,1,1],n:4,to:"#86d46f"})}me.sph(.22,"#8a5a3c",[i+.7,n+4.4,t+.25]).sph(.22,"#8a5a3c",[i+1,n+4.4,t-.2]),Oe(i,t,.4,5,{cam:!1})}Rr(...Gt.shells[1]);Rr(-24,-62);Rr(12,-47);Rr(-10,-88);Rr(24,-60);Rr(-19,-84);{let[i,t]=Gt.shells[3],e=kt(i,t);me.cyl(.16,.2,1.5,"#a4704a",[i,e+.7,t]).cyl(.4,.4,.12,"#c98f5a",[i,e+1.45,t]),Oe(i,t,.4,1.5,{cam:!1})}for(let[i,t,e,n]of[[6,-52,.3,"#ff8a7a"],[-3,-72,-.4,"#6fb7e8"]]){let s=kt(i,t);me.cyl(.05,.05,2.8,"#fff",[i,s+1.4,t],{n:6}).cone(1.7,.7,n,[i,s+2.7,t],{n:8,flat:!0}).box(.9,.16,2,"#fff8ea",[i+1.1,s+.3,t],{r:[0,e,0]}),Oe(i,t,.25,2.5,{cam:!1})}var _l=Gt.stones.map(([i,t],e)=>{let n=["#8be8c8","#ff9d7a","#7ec8ff"][e],s=kt(i,t);me.cyl(1.1,1.3,.4,"#b9b3da",[i,s+.1,t],{n:9,flat:!0}).cyl(.5,.75,1.9,"#cfc9ea",[i,s+1.2,t],{n:7,flat:!0}),Oe(i,t,1.15,2.4,{cam:!1});let r=new St().star(.55,.22,n,[0,0,0]).mesh(Zi,!1);r.position.set(i,s+2.8,t);let o=new St().star(.5,.2,"#7d78a0",[0,0,0]).mesh();return o.position.copy(r.position),Be.add(r,o),Hn.push(a=>{r.rotation.y+=a,o.rotation.y+=a*.2}),{set on(a){r.visible=a,o.visible=!a}}}),Ki=new Ne(new Gi(9.4,28,16),new wn({color:"#d9d4ff",transparent:!0,opacity:.5,depthWrite:!1}));Ki.position.set(66,kt(66,0)-.5,0);Be.add(Ki);var hu=Oe(66,0,9.4,12,{cam:!1});{let[i,t]=Gt.top,e=kt(i,t);me.cyl(5.6,5.9,.5,"#e9e4fa",[i,e-.1,t],{n:26}).tor(5.5,.12,"#ffd166",[i,e+.16,t],{r:[Math.PI/2,0,0],n:40}),Oe(i,t,5.7,.17,{stand:!0,cam:!1});for(let s of[-1,1])me.cyl(.25,.35,6,"#fffaf0",[i+s*3,e+3,t-5],{n:10}).sph(.4,"#ffd166",[i+s*3,e+6.2,t-5]);me.tor(3,.22,"#fffaf0",[i,e+6,t-5],{arc:Math.PI,n:24});for(let s of[-1,1])Oe(i+s*3,t-5,.5,6,{cam:!1});let n=["#ff9db0","#ffe27a","#8be8c8","#8ecbff","#d9b0ff"];for(let s=0;s<=14;s++){let r=s/14*Math.PI;Ls.sph(.17,n[s%5],[i+Math.cos(r)*3.3,e+6+Math.sin(r)*3.3,t-4.8],{n:8,m:6})}for(let s=0;s<26;s++){let r=s/26*6.283;Ls.sph(.13,n[s%5],[i+Math.cos(r)*5.75,e+.2,t+Math.sin(r)*5.75],{n:8,m:6})}}var Wo=new St().lathe([[1.25,0],[1.1,.3],[.75,1],[.62,1.7],[.3,2.1],[0,2.15]],"#ffd166",[0,-2.1,0],{n:22,to:"#fff0b0"}).sph(.25,"#c98b2b",[0,-2.1,0]).star(.3,.1,"#ff7b54",[0,-1.1,.85]).mesh();Wo.position.set(66,kt(66,0)+8.6,-5);Be.add(Wo);var jd=[];for(let[i,t]of[[5,63],[-9,63],[-6,50],[9,50],[-3,76],[18,60],[-57,11],[-70,9],[-75,3],[-9,-58],[5,-62],[8,-78],[13,-50],[55,-18],[70,-21],[88,-4],[82,12],[70,25],[58,18],[50,8]]){let e=kt(i,t);me.cyl(.07,.1,2.4,"#5d5478",[i,e+1.2,t],{n:7}).tor(.3,.05,"#5d5478",[i+.3,e+2.4,t],{arc:Math.PI,n:10}).cone(.26,.2,"#5d5478",[i+.6,e+2.35,t],{n:8}),Ls.sph(.2,"#fff0a8",[i+.6,e+2.15,t],{n:8,m:6}),Oe(i,t,.2,2.5,{cam:!1}),jd.push([i+.6,e+2.15,t])}var iy=[[1,74,5],[4,69,3],[-15,66,4],...Gt.fans.map(i=>[...i,3]),[17,53,6],[12.4,56.5,3],[-53,13,3],[-68,-3,8],[...Gt.bear,5],...Gt.logs.map(i=>[...i,4]),[14,81,4],[-88,-8,4],[66,0,13],...Gt.stones.map(i=>[...i,3.5]),[-7,72,3],[-3,60,4],[-27,66,3]],sy=(i,t,e)=>pl(i,t)>e&&!iy.some(n=>Math.hypot(i-n[0],t-n[1])<n[2])&&!Ti.some(n=>Math.hypot(i-n.x,t-n.z)<n.r+1.5),ry=(i,t,e)=>{let n=new St;if(e===0)n.ico(1.5,i,[0,3.1,0],{d:1,to:t}).ico(1.05,i,[.9,2.5,.3],{d:1,to:t}).ico(1,i,[-.8,2.6,-.4],{d:1,to:t});else if(e===1)for(let s=0;s<3;s++)n.cone(1.6-s*.38,1.7,i,[0,2+s*1.05,0],{n:8,flat:!0,to:t});else n.lathe([[0,0],[1,.3],[1.25,1.2],[.8,2.3],[0,2.9]],i,[0,1.5,0],{n:9,flat:!0,to:t});return n},oy=()=>new St().cyl(.2,.32,2.2,"#9a6a4b",[0,1,0],{n:7}).geo(),Ho=[];function uu(i,t,e,n,s,r){let o=0,a=0;for(;o<t&&a++<t*30;){let c=Le(0,6.283),l=Le(e,n),h=xn[i].x+Math.cos(c)*l,u=xn[i].z+Math.sin(c)*l;kt(h,u)<1.2||!sy(h,u,s)||Ho.some(d=>Math.hypot(d[0]-h,d[1]-u)<r)||(Ho.push([h,u,i,Le(.8,1.35),Le(0,6)]),o++)}}uu(0,16,20,33,3,4);uu(1,62,9,34,2.8,3.6);uu(3,16,19,33,3,4);var si=new Ve;function zo(i,t,e,n=!0){let s=new xi(i,t,e.length);return e.forEach(([r,o,,a,c],l)=>{si.position.set(r,kt(r,o)-.05,o),si.rotation.set(0,c,0),si.scale.setScalar(a),si.updateMatrix(),s.setMatrixAt(l,si.matrix)}),s.castShadow=n,s.receiveShadow=!0,s.frustumCulled=!1,Be.add(s),s}zo(oy(),Ms,Ho);Ho.forEach(i=>Oe(i[0],i[1],.5*i[3],3,{cam:!1}));var ay=[["#5fbf5f","#a5e07a",0],["#3f9a63","#7fce78",1],["#e98a4c","#ffd070",0],["#4fb39a","#9fe6c0",2],["#b98be0","#efc7ff",2],["#f08fb4","#ffd0e0",0]];ay.forEach((i,t)=>{let e=Ho.filter((n,s)=>{let r={0:[0,5,0,3],1:[0,1,2,3,1],3:[3,4,4]}[n[2]];return r[s%r.length]===t});e.length&&zo(ry(...i).geo(),Gh,e)});{let i=[],t=[[],[],[]];for(let s=0;s<1900;s++){let r=xn[Math.floor(Le(0,4))%4],o=Le(0,6.283),a=Math.sqrt(Le())*35,c=r.x+Math.cos(o)*a,l=r.z+Math.sin(o)*a;kt(c,l)<1.1||pl(c,l)<1.7||Ti.some(h=>h.r>1&&Math.hypot(c-h.x,l-h.z)<h.r+.2)||r.id==="C"&&Le()>.1||(Le()>.3?i:t[Math.floor(Le(0,3))%3]).push([c,l,0,Le(.7,1.3),Le(0,6)])}let e=new St;for(let s=0;s<4;s++)e.cone(.07,.5,"#58b04f",[Math.cos(s*1.6)*.12,.2,Math.sin(s*1.6)*.12],{n:3,r:[Math.sin(s*1.6)*.35,0,-Math.cos(s*1.6)*.35],to:"#b8ec7c"});zo(e.geo(),Ms,i,!1),["#ff8fa8","#fff6e0","#ffcf4a"].forEach((s,r)=>{let o=new St().cyl(.02,.02,.4,"#5cab52",[0,.2,0],{n:4}).sph(.07,r===2?"#ff9d3b":"#ffd54f",[0,.44,0],{n:6,m:5});for(let a=0;a<5;a++)o.sph(.09,s,[Math.cos(a*1.257)*.12,.42,Math.sin(a*1.257)*.12],{s:[1,.4,1],n:6,m:4});zo(o.geo(),Ms,t[r],!1)});let n=[];for(let s=0;s<90;s++){let r=xn[s%4],o=Le(0,6.283),a=Le(31,39),c=r.x+Math.cos(o)*a,l=r.z+Math.sin(o)*a;kt(c,l)>-2&&kt(c,l)<.6&&pl(c,l)>3.5&&n.push([c,l,0,Le(.5,1.4),Le(0,6)])}zo(new St().ico(.8,"#b7b3c8",[0,.1,0],{s:[1.2,.8,1],to:"#dddbe8"}).geo(),Ms,n),n.forEach(s=>Oe(s[0],s[1],.75*s[3],1,{cam:!1}))}Be.add(me.mesh());var tp=Ls.mesh(Zi,!1);Be.add(tp);var en=new To("#fff",2);en.castShadow=!0;en.shadow.mapSize.set(1536,1536);Object.assign(en.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:130});en.shadow.bias=-6e-4;en.shadow.normalBias=.05;Be.add(en,en.target);var ko=new So("#fff","#8a8",1);Be.add(ko);var Is={top:{value:new qt},bot:{value:new qt},sd:{value:new N},sc:{value:new qt}},xl=new Ne(new Gi(400,24,14),new on({side:tn,depthWrite:!1,fog:!1,uniforms:Is,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,bot,sd,sc;varying vec3 p;void main(){vec3 n=normalize(p);float d=max(dot(n,sd),0.);vec3 c=mix(bot,top,smoothstep(-.02,.6,n.y));c+=sc*(pow(d,8.)*.22+pow(d,60.)*.3)+vec3(1.)*smoothstep(.9975,.9985,d)*.9;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));xl.renderOrder=-1;Be.add(xl);var ep=[],cy=700;for(let i=0;i<cy;i++){let t=Le(0,6.283),e=Le(.05,1),n=Math.sqrt(1-e*e);ep.push(Math.cos(t)*n*380,e*380,Math.sin(t)*n*380)}var Vo=new ro(new He().setAttribute("position",new fe(ep,3)),new hr({color:"#fff",size:2.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));Be.add(Vo);var lu=new yi({color:"#fff",emissive:"#99a",emissiveIntensity:.4,fog:!1}),np=new St;for(let[i,t,e]of[[0,0,6],[6,-1,4.5],[-6,-1,4.6],[2.5,2.6,4.4],[-10,-2,3],[10.5,-2,3]])np.sph(e,"#fff",[i,t,0],{s:[1,.75,.8],n:12,m:8});var ml=new xi(np.geo(),lu,14);ml.frustumCulled=!1;var ly=[...Array(14)].map(()=>[Le(0,6.283),Le(130,240),Le(42,80),Le(.7,1.6)]);Be.add(ml);var Oo={t:{value:0},deep:{value:new qt},sh:{value:new qt},fogC:{value:new qt},sd:Is.sd,sc:Is.sc};{let i=new fs(620,620,200,200).rotateX(-Math.PI/2),t=i.attributes.position,e=new Float32Array(t.count);for(let s=0;s<t.count;s++)e[s]=kt(t.getX(s),t.getZ(s));i.setAttribute("d",new Ge(e,1));let n=new Ne(i,new on({uniforms:Oo,transparent:!0,vertexShader:"attribute float d;uniform float t;varying float vd;varying vec3 w;void main(){vd=d;vec3 p=position;p.y+=sin(p.x*.25+t)*.09+sin(p.z*.31+t*1.3)*.09-.08;w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`uniform vec3 deep,sh,fogC,sd,sc;uniform float t;varying float vd;varying vec3 w;
   void main(){float k=smoothstep(-5.6,-.2,vd);vec3 c=mix(deep,sh,k);float wob=sin(w.x*.7+t)*.25+sin(w.z*.8-t*.8)*.25;float f=smoothstep(.82,.95,sin((vd+wob*.35)*3.2+t*1.1))*smoothstep(-2.6,-.4,vd);c=mix(c,vec3(1.),f*.55+smoothstep(-.35,.0,vd+wob*.1)*.5);
   vec2 q=w.xz*.55;float g=sin(q.x*1.7+t*.9+sin(q.y*1.3))*sin(q.y*1.9-t*.7+sin(q.x*.9));c+=smoothstep(.86,.95,g)*mix(.05,.2,sc.r);
   vec3 v=normalize(cameraPosition-w);vec3 r=reflect(-v,normalize(vec3(sin(w.x*.8+t)*.07,1.,sin(w.z*.9+t)*.07)));c+=sc*pow(max(dot(r,sd),0.),40.)*.7;
   float dist=length(cameraPosition-w);c=mix(c,fogC,smoothstep(70.,280.,dist));gl_FragColor=vec4(c,mix(.93,.72,k));
#include <colorspace_fragment>
}`}));Be.add(n)}var fu={morning:["#6fbfe8","#ffeccf","#fff0d0",2.3,[.55,.6,.55],"#dff1ff","#b9c99a",1.5,"#2f9fc4","#8fe8dc",0],noon:["#4aa8ec","#d9f3ff","#fffaf0",2.7,[.3,.9,.35],"#e4f4ff","#a9c98a",1.55,"#2290cc","#86ecdc",0],gold:["#7fb8dc","#ffe3a6","#ffe0a0",2.7,[-.6,.55,.4],"#fff0d0","#b5b07a",1.45,"#3a9dba","#a0e6cb",0],sunset:["#7a74c9","#ffae7d","#ffb27a",2.5,[-.75,.32,-.5],"#ffd3c4","#a88a9a",1.45,"#5a6fc0","#ffc2a8",.12],dusk:["#33407f","#d98fa8","#d9b4e8",1.5,[-.6,.5,-.3],"#b9b4ee","#6d6a94",1.6,"#35508f","#8fa6d8",.6],night:["#141b4d","#4a5aa8","#b9c8ff",1.4,[.35,.75,.4],"#98a4ee","#525a8e",1.7,"#1c2f72","#5b82cc",1],dawn:["#6aa0e0","#ffd0c0","#ffe2c4",2.4,[.7,.45,.3],"#ffe9ea","#b7bfa0",1.5,"#3f97c8","#a5e8e0",.1]},Rs=i=>new qt(i),du=i=>({c:[Rs(i[0]),Rs(i[1]),Rs(i[2]),Rs(i[5]),Rs(i[6]),Rs(i[8]),Rs(i[9])],n:[i[3],i[7],i[10]],d:new N(...i[4]).normalize()}),Re=du(fu.morning),Ps=du(fu.morning),Ir="morning";function Ai(i,t){Ir=i,Ps=du(fu[i]),t&&(Ps.c.forEach((e,n)=>Re.c[n].copy(e)),Re.n=[...Ps.n],Re.d.copy(Ps.d))}var Er=0;function pu(i,t,e,n){Er+=i;let s=1-Math.exp(-i*.8);Re.c.forEach((a,c)=>a.lerp(Ps.c[c],s)),Re.n=Re.n.map((a,c)=>qe(a,Ps.n[c],s)),Re.d.lerp(Ps.d,s).normalize(),Is.top.value.copy(Re.c[0]),Is.bot.value.copy(Re.c[1]),Is.sc.value.copy(Re.c[2]).multiplyScalar(Re.n[2]>.5?.5:1),Is.sd.value.copy(Re.d),Be.fog.color.copy(Re.c[1]),Oo.fogC.value.copy(Re.c[1]),en.color.copy(Re.c[2]),en.intensity=Re.n[0],ko.color.copy(Re.c[3]),ko.groundColor.copy(Re.c[4]),ko.intensity=Re.n[1]*1.35,Oo.deep.value.copy(Re.c[5]),Oo.sh.value.copy(Re.c[6]),Oo.t.value=Er,Vo.material.opacity=Re.n[2]*(.85+Math.sin(Er*2)*.1),Vo.rotation.y=Er*.004,lu.color.copy(Re.c[1]).lerp(new qt("#fff"),.5*(1-Re.n[2])),lu.emissive.copy(Re.c[0]).lerp(Re.c[1],.7);let r=52/1536,o=kt(t,e);en.target.position.set(Math.round(t/r)*r,Math.max(0,o),Math.round(e/r)*r),en.position.copy(en.target.position).addScaledVector(Re.d,65),xl.position.copy(n.position),Vo.position.copy(n.position),ly.forEach(([a,c,l,h],u)=>{let d=a+Er*.004;si.position.set(Math.cos(d)*c,l,Math.sin(d)*c),si.rotation.set(0,-d+Math.PI/2,0),si.scale.setScalar(h),si.updateMatrix(),ml.setMatrixAt(u,si.matrix)}),ml.instanceMatrix.needsUpdate=!0;for(let a of Hn)a(i);An.rotation.set(-.09,An.visible?An.rotation.y+i*.22:0,0,"YXZ"),Ki.scale.setScalar(1+Math.sin(Er*.9)*.012)}var hy=()=>Re.n[2];var _u;try{_u=uy()}catch{_u=null}function uy(){let t=document.createElement("canvas").getContext("webgl2");if(!t)throw 0;return t.getExtension("WEBGL_lose_context")?.loseContext(),!0}var ip=location.hash==="#test",gu="poron-save-1",sp=i=>{Rt("err").innerHTML="";let t=document.createElement("div");t.style.whiteSpace="pre-line",t.textContent=i,Rt("err").append(t),Pe("err",!0)},Ci;try{if(!_u)throw 0;Ci=new el({canvas:Rt("c"),antialias:!0,powerPreference:"high-performance"})}catch{sp(`ごめんなさい、このがめんでは 3Dを ひょうじできません。

「WebGL」という きのうが つかえないようです。
ブラウザを 新しくするか、ほかの ブラウザや 端末で
ためしてみてください。`)}Ci&&fy();function fy(){let i=Math.min(devicePixelRatio||1,2);Ci.shadowMap.enabled=!0,Ci.shadowMap.type=sc;let t=Be,e=new rn(50,1,.2,700),n=()=>{let _=innerWidth,A=innerHeight;Ci.setPixelRatio(i),Ci.setSize(_,A,!1),e.aspect=_/A,e.fov=_/A<1?64:50,e.updateProjectionMatrix();let D=A>_&&navigator.maxTouchPoints>0;Pe("rot",D),s=D,D&&As()},s=!1;addEventListener("resize",n),addEventListener("orientationchange",()=>setTimeout(n,250)),n(),Rt("c").addEventListener("webglcontextlost",_=>{_.preventDefault(),sp(`がめんの ひょうじが とまりました。
すこし まっても なおらないときは、ページを よみこみなおしてください。
(きろくは のこっています)`)}),Rt("c").addEventListener("webglcontextrestored",()=>Pe("err",!1));let r=()=>({step:0,got:[],bells:[],fans:[2,3,2],pos:[...Gt.spawn],hat:!1}),o=r(),a=()=>{try{let _=JSON.parse(localStorage.getItem(gu));if(_&&Number.isInteger(_.step)&&_.step>=0&&_.step<=18)return{...r(),..._}}catch{}return null},c=()=>{if(d==="play"){!f&&Number.isFinite(x.p.x)&&(o.pos=[+x.p.x.toFixed(1),+x.p.z.toFixed(1)]);try{localStorage.setItem(gu,JSON.stringify(o))}catch{}}},l=_=>o.got.includes(_),h=_=>{l(_)||o.got.push(_)},u=_=>o.got.filter(A=>A.startsWith(_)).length,d="title",f=!1,g=!1,v=0,m=0,p=[],b=_=>new Promise((A,D)=>p.push({t:v+_,r:A})),T=900,M=new xi(new us(.5,0),new wn,T),I=[...Array(T)].map(()=>({l:0,m:1,p:new N,v:new N,g:0,s:1})),R=new Ve,F=new qt,B=0;M.frustumCulled=!1;for(let _=0;_<T;_++)M.setColorAt(_,F);t.add(M);function S(_,A,D,U,it=12,lt={}){for(let gt=0;gt<it;gt++){let Ut=I[B];M.setColorAt(B,F.set(Array.isArray(U)?U[gt%U.length]:U)),B=(B+1)%T;let Yt=Math.random()*6.28,ne=Math.random()*2-1,Me=Math.sqrt(1-ne*ne),vn=(lt.v??3)*(lt.even?1:.4+Math.random()*.6);Ut.p.set(_,A,D),Ut.v.set(Math.cos(Yt)*Me*vn,ne*vn+(lt.up??2),Math.sin(Yt)*Me*vn),lt.dir&&(Ut.v.set(...lt.dir),Ut.p.x+=(Math.random()-.5)*1,Ut.p.y+=(Math.random()-.5)*.9,Ut.p.z+=(Math.random()-.5)*1),Ut.l=Ut.m=(lt.l??.8)*(.7+Math.random()*.5),Ut.g=lt.g??6,Ut.s=lt.s??.22}M.instanceColor.needsUpdate=!0}function w(_){I.forEach((A,D)=>{A.l>0?(A.l-=_,A.v.y-=A.g*_,A.p.addScaledVector(A.v,_),R.position.copy(A.p),R.rotation.set(v*3,D,0),R.scale.setScalar(Math.max(0,A.s*Math.min(1,A.l/A.m*1.6)))):R.scale.setScalar(0),R.updateMatrix(),M.setMatrixAt(D,R.matrix)}),M.instanceMatrix.needsUpdate=!0}let x={g:Ed(),p:new N(1,3,74),vy:0,yaw:Math.PI,air:!1,coy:0,sp:0,foot:0};t.add(x.g);let P={},H=(_,A)=>{P[_]={k:_,g:A,x:0,z:0,yaw:0,ty:0,y:0,to:null},t.add(A)};H("H",Ad()),H("R",Cd()),H("M",Rd()),H("K",Id()),H("D",sl("#ef5d5d")),H("T",sl("#f7b538")),H("N",sl("#4f8fe0")),H("B",Pd()),H("G",Dd()),H("S",Ld()),H("X",Ud());let G=(_,A,D,U=0,it=null)=>{let lt=P[_];lt.x=A,lt.z=D,lt.yaw=lt.ty=U,lt.fy=it,lt.to=null,lt.g.visible=!0,lt.y=it??ri(A,D,kt(A,D)+1.4),lt.g.position.set(A,lt.y,D),lt.g.rotation.y=U},$=(_,A,D,U=5)=>new Promise(it=>{P[_].to={x:A,z:D,sp:U,r:it}}),Z={};for(let _ in P)Z[_]={x:0,z:0,r:{B:2.3,H:.75}[_]??.65,top:0,bot:0,on:!0,stand:!1,cam:!1},Ti.push(Z[_]);let at=(_,A,D)=>{let U=P[_];U.ty=Math.atan2(A-U.x,D-U.z)},Y=[[-71.5,0],[-68,1.2],[-64.5,0]];function xt(){let _=o.step,A=_>=18;G("H",...Gt.grandma,-.54),G("R",...Gt.rooster,1.2),G("M",...Gt.sheep,-1),_>=7?G("K",-61,3,-2.4):G("K",...Gt.squirrel,1.2),["D","T","N"].forEach((Ut,Yt)=>{if(l("m"+Yt)||_>6)G(Ut,...Y[Yt],0);else{let[ne,Me]=Gt.logs[Yt];G(Ut,Yt===2?ne+3.1:ne,Yt===2?Me+.9:Me-3.6,Yt===2?1.6:Math.PI)}});let D=We.BC,[U,it]=Gt.bear;_<8?G("B",U,it,Math.atan2(-D.dx,-D.dz)):G("B",U-D.dz*5,it+D.dx*5,Math.atan2(-D.dx,-D.dz)-.5),P.B.g.userData.sleep=_<8,G("G",...Gt.crab,-.8);let[lt,gt]=Gt.shells[3];G("S",lt,gt,0,kt(lt,gt)+1.5),_===16||_===17?G("X",66,-1.5,0):A?G("X",1.4,67.4,-.9):P.X.g.visible=!1,Ns("AB",_>=4?1:0),Ns("BC",1),We.BC.on=_>=8,Ns("DA",_>=18?1:0),We.CD.on=_>=14,Fs.mill=_>=4?1:0,Bs.visible=_>=13,An.visible=_>=13&&_<18,Ki.visible=hu.on=_<16,_l.forEach((Ut,Yt)=>{Ut.on=l("s"+Yt)||_>15}),Ei.forEach((Ut,Yt)=>{Ut.dir=_>=4?[1,0,1][Yt]:o.fans[Yt]}),he(),x.g.userData.P.hat.visible=o.hat,Ai(_<5?"morning":_<7?"noon":_<9?"gold":_<13?"sunset":_<14?"dusk":"night"),Ct(),L()}function Ct(){let _=o.step,A={box:.5};_>=2&&(A.wind=.1),_>=4&&Object.assign(A,{flute:.5,pad:.7,wind:.22}),_>=8&&Object.assign(A,{drum:.6,bass:.55}),_>=13&&Object.assign(A,{harp:.8,sea:.3}),_>=18&&(A.choir=.5),_>=14&&_<17&&(A.drum=0,A.flute=.3),ni(A,1),ll(_<5?{tempo:88,tr:0,lead:"box",swing:!1}:_<9?{tempo:108,tr:5,lead:"marimba",swing:!0}:_<14?{tempo:80,tr:-3,lead:"box",swing:!1}:_<18?{tempo:70,tr:0,lead:"box",swing:!1}:{tempo:92,tr:0,lead:"box",swing:!1})}let Mt=_=>{o.step=_,xt(),Rt("goal").classList.remove("pop"),Rt("goal").offsetWidth,Rt("goal").classList.add("pop")},ee=[[0,1],[1,0],[0,-1],[-1,0]];function he(){let _=Ei;return _[0].blow=1,_[1].blow=+(_[0].dir===1),_[2].blow=+(_[1].blow&&_[1].dir===0),_[2].blow&&_[2].dir===1}let ge=()=>new St().sph(.24,"#fff",[0,0,0],{s:[1.2,.9,.9]}).box(.08,.9,.08,"#fff",[.24,.45,0]).box(.36,.12,.08,"#fff",[.4,.85,0],{r:[0,0,-.5]}).geo(),ce=[],j=(_,A,D,U,it,lt)=>{let gt=lt??ri(A,D,kt(A,D)+2.8);U.position.set(A,gt+.9,D),t.add(U),ce.push({id:_,x:A,z:D,y:gt,m:U,cond:it})};[[-20,72],[9,82],[-7,51],[22,60],[-21,50]].forEach(([_,A],D)=>{let U=new Ne(ge(),new wn({color:["#ff6f91","#ffb02e","#3fc1a5","#5b9df0","#b57bea"][D]}));U.scale.setScalar(1.2),j("g"+D,_,A,U,()=>o.step===1)});let ot=()=>{let _=new St;for(let A=-2;A<=2;A++)_.cap(.11,.5,A%2?"#d8f4ff":"#ffd9ec",[A*.13,.1-Math.abs(A)*.05,0],{r:[0,0,-A*.28]});return _.sph(.12,"#fff",[0,-.25,0]).mesh(Zi,!1)};{let[_,A]=Gt.shells[0];j("h0",_,A,ot(),()=>o.step===11)}let Pt=()=>new St().lathe([[.34,0],[.3,.08],[.2,.32],[.12,.46],[0,.5]],"#ffc93c",[0,-.2,0],{to:"#fff0a0"}).sph(.09,"#c98b2b",[0,-.22,0]).tor(.09,.03,"#c98b2b",[0,.33,0],{n:10}).mesh(Zi,!1),Ht=[[-27,66],[15.6,82.5],[23,47],[-88,-8],[-68,-6.4],[-70,27],[-9,-91],[25,-78],[-27,-56],[89,14],[66,-27],[66,-9.2]];Ht.forEach(([_,A],D)=>j("b"+D,_,A,Pt(),()=>d==="play"));let Bt=_=>{if(S(_.x,_.y+1,_.z,["#fff3b0","#ffd166","#fff"],16),_.id[0]==="b"){o.bells.push(_.id),Jt("bell"),ii(o.bells.length===12?"すずが ぜんぶ そろった! ハルばあに 見せよう":`わすれものの すず! ${o.bells.length}/12`),L(),c();return}Jt("pick"),h(_.id),L(),_.id[0]==="g"?(Ie(x.g,3),u("g")===5&&(Mt(2),ii("音のつぶが そろった!"))):(ii("かがみ貝を みつけた!"),se()),c()},se=()=>{L(),u("h")===4&&Mt(12),c()},Te=["おばあちゃんと 話そう",()=>`村にちらばった 音のつぶを あつめよう ${u("g")}/5`,"コッケ隊長に 音を とどけよう",()=>l("sheep")?"かざぐるまの 向きをかえて 風車へ 風をおくろう":"風車の メエさんと 話そう","橋をわたって どんぐり森へ 行こう","くるみ先生と 話そう",()=>`かくれんぼ中の きのこを さがそう ${u("m")}/3`,"たいこ広場で くるみ先生と 話そう","ごろりと 話そう","橋をわたって 夕やけ浜へ 行こう","ガンさんと 話そう",()=>`かがみ貝を さがそう ${u("h")}/4`,"とうだいに かがみ貝を つけよう","くじらの モモーンと 話そう","モモーンの せなかを わたって 星のおかへ",()=>`なぞなぞ石に こたえよう ${u("s")-(l("sheep")?1:0)}/3`,"おかの てっぺんへ 行こう","シンと 話して コンサートを はじめよう",()=>o.bells.length<12?"じゆうに さんぽしよう (すずは みつかったかな?)":o.hat?"じゆうに さんぽしよう":"ハルばあに すずを 見せよう"],L=()=>{let _=Te[o.step];Rt("gt").textContent=typeof _=="function"?_():_,Rt("bn").textContent=`${o.bells.length}/12`},st=_=>_.reduce((A,D)=>!A||Math.hypot(D[0]-x.p.x,D[1]-x.p.z)<Math.hypot(A[0]-x.p.x,A[1]-x.p.z)?D:A,null),Q=_=>[P[_].x,P[_].z],et=_=>{let A=xn[_];return[A.x,A.z]};function tt(){switch(o.step){case 0:return Q("H");case 1:return st(ce.filter(_=>_.id[0]==="g"&&!l(_.id)).map(_=>[_.x,_.z]));case 2:return Q("R");case 3:{if(!l("sheep"))return Q("M");let _=Ei;return _[0].dir!==1?Gt.fans[0]:_[1].dir!==0?Gt.fans[1]:Gt.fans[2]}case 4:return et(1);case 5:return Q("K");case 6:return st(["D","T","N"].filter((_,A)=>!l("m"+A)).map(Q));case 7:return Q("K");case 8:return Q("B");case 9:return et(2);case 10:return Q("G");case 11:return st(Gt.shells.filter((_,A)=>!l("h"+A)));case 12:return[Gt.light[0],Gt.light[1]+3.6];case 13:return Gt.whaleDock;case 14:return et(3);case 15:return st(Gt.stones.filter((_,A)=>!l("s"+A)));case 16:case 17:return Q("X");case 18:return o.bells.length===12&&!o.hat?Q("H"):null}}function yt(){for(let _ of Us)if(_.on){let A=x.p.x-(_.p[0]+_.q[0])/2,D=x.p.z-(_.p[1]+_.q[1])/2;if(Math.abs(A*_.dx+D*_.dz)<_.len/2&&Math.abs(D*_.dx-A*_.dz)<2.2)return _}return null}let ct=(_,A)=>{let D=0,U=1e9;return xn.forEach((it,lt)=>{let gt=Math.hypot(_-it.x,A-it.z);gt<U&&(U=gt,D=lt)}),D};function vt(_){if(!_)return null;let A=ct(..._),D=yt(),U={},it=[A];for(U[A]=0;it.length;){let gt=it.shift();for(let Ut of Us)if(Ut.on)for(let[Yt,ne]of[[Ut.a,Ut.b],[Ut.b,Ut.a]])Yt===gt&&U[ne]===void 0&&(U[ne]=U[gt]+1,it.push(ne))}if(D){let gt=(U[D.a]??9)<(U[D.b]??9)?[D.p,-1]:[D.q,1];return[gt[0][0]+D.dx*gt[1]*3,gt[0][1]+D.dz*gt[1]*3]}let lt=ct(x.p.x,x.p.z);if(lt===A)return _;for(let gt of Us)if(gt.on){for(let[Ut,Yt,ne,Me]of[[gt.a,gt.b,gt.p,gt.q],[gt.b,gt.a,gt.q,gt.p]])if(Ut===lt&&U[Yt]===U[lt]-1)return Math.hypot(ne[0]-x.p.x,ne[1]-x.p.z)<2.2?Me:ne}return _}let K={yaw:Math.PI,pitch:.36,dist:9.5,pos:new N(1,8,90),look:new N(1,3,74),shot:null,shake:0,cd:9.5},$t=new N,C=new N,y=(_,A,D=2.2,U)=>{K.shot={p:new N(..._),l:new N(...A),k:D},U&&(K.pos.copy(K.shot.p),K.look.copy(K.shot.l))},V=()=>{K.shot=null,K.yaw=x.yaw};function q(_,A){let D=1,U=A.x-_.x,it=A.z-_.z,lt=Math.hypot(U,it)||1;for(let gt of Ti)if(gt.cam&&gt.on){let Ut=_.x-gt.x,Yt=_.z-gt.z,ne=lt*lt,Me=2*(Ut*U+Yt*it),vn=Ut*Ut+Yt*Yt-(gt.r+.5)**2;if(vn<=0)continue;let Di=Me*Me-4*ne*vn;if(Di<0)continue;let Wn=(-Me-Math.sqrt(Di))/(2*ne);Wn>0&&Wn<D&&qe(_.y,A.y,Wn)<gt.top+.6&&(D=Wn)}for(let gt=.15;gt<=1;gt+=.1)if(qe(_.y,A.y,gt)<kt(qe(_.x,A.x,gt),qe(_.z,A.z,gt))+.35){D=Math.min(D,gt-.05);break}return Qn(D,.16,1)}function rt(_){let A=x.p,D=(A.x+_.x)/2,U=(A.z+_.z)/2,it=Math.atan2(_.x-A.x,_.z-A.z),lt=_.k==="B"?1.5:1,gt=(5.6+Math.hypot(_.x-A.x,_.z-A.z)*.4)*lt,Ut=Math.max(A.y,_.y)+.9*lt,Yt=null;for(let vn of[-1.15,1.15,-2,2,-.6,.6,2.9]){let Di=new N(D-Math.sin(it+vn)*gt,Ut+1.5,U-Math.cos(it+vn)*gt),Wn=q(new N(D,Ut,U),Di),xu=Wn-Math.abs(Math.abs(vn)-1.15)*.1-Math.abs(bs(K.yaw,it+vn))*.04;(!Yt||xu>Yt.sc)&&(Yt={sc:xu,p:Di,f:Wn})}let ne=new N(D,Ut-.55,U),Me=ne.clone().lerp(Yt.p,Yt.f);Me.y=Math.max(Me.y,kt(Me.x,Me.z)+.8),K.shot={p:Me,l:ne,k:4}}function J(_){if(K.shot){let A=1-Math.exp(-_*K.shot.k);if(K.pos.lerp(K.shot.p,A),K.look.lerp(K.shot.l,A),K.shot.orbit){K.shot.a+=_*K.shot.sp;let D=K.shot.orbit;K.shot.p.set(D[0]+Math.sin(K.shot.a)*D[3],D[1]+D[4],D[2]+Math.cos(K.shot.a)*D[3])}}else{if(K.yaw+=we.yaw,K.pitch=Qn(K.pitch+we.pitch,-.12,1.15),we.drag=Math.max(0,we.drag-_),!we.drag&&d==="play"){let it=x.sp>.5,lt=bs(K.yaw,x.yaw);K.yaw+=Qn(lt,-1.6,1.6)*(1-Math.exp(-_*(it?Math.abs(lt)>2.5?.15:.75:.55))),K.pitch=qe(K.pitch,.36,1-Math.exp(-_*.7))}C.set(x.p.x,x.gy+(x.p.y-x.gy)*.5+1.55,x.p.z);let A=Math.cos(K.pitch);$t.set(C.x-Math.sin(K.yaw)*A*K.dist,C.y+Math.sin(K.pitch)*K.dist+.3,C.z-Math.cos(K.yaw)*A*K.dist);let D=q(C,$t);K.cd=D*K.dist<K.cd?qe(K.cd,D*K.dist,1-Math.exp(-_*18)):qe(K.cd,D*K.dist,1-Math.exp(-_*2.5)),$t.sub(C).setLength(Math.max(1.5,K.cd)).add(C);let U=1-Math.exp(-_*12);K.pos.lerp($t,U),K.look.lerp(C,U)}we.yaw=we.pitch=0,K.pos.y=Math.max(K.pos.y,kt(K.pos.x,K.pos.z)+.45,.5),e.position.copy(K.pos),K.shake>0&&(K.shake-=_,e.position.x+=Math.sin(v*70)*K.shake*.16,e.position.y+=Math.cos(v*83)*K.shake*.16),e.lookAt(K.look)}let Ot=new N(1,3,74);function mt(_,A){return ri(_,A,x.p.y+.1)<-.5}function Nt(_,A){for(let D=0;D<3;D++)for(let U of Ti){if(!U.on)continue;let it=_-U.x,lt=A-U.z,gt=U.r+.38;if(it>gt||it<-gt||lt>gt||lt<-gt)continue;let Ut=Math.hypot(it,lt);if(Ut>=gt||U.stand&&x.p.y>=U.top-.36||!U.stand&&x.p.y>U.top)continue;let Yt=Ut||.01;_=U.x+it/Yt*gt,A=U.z+(Ut?lt/Yt:1)*gt}return[_,A]}function zt(_){let A=0,D=0,U=d==="play"&&!f&&!g;if(U){let Ut=K.yaw,Yt=-we.y,ne=we.x;A=Math.sin(Ut)*Yt-Math.cos(Ut)*ne,D=Math.cos(Ut)*Yt+Math.sin(Ut)*ne}let it=Math.min(1,Math.hypot(A,D));if(x.sp=qe(x.sp,it*7.2,1-Math.exp(-_*11)),it>.05&&(x.yaw+=bs(x.yaw,Math.atan2(A,D))*(1-Math.exp(-_*13))),x.sp>.05&&(it>.05||x.air)){let Ut=Math.hypot(A,D)||1,Yt=A/Ut*x.sp*_,ne=D/Ut*x.sp*_;for(let[Me,vn]of[[Yt,ne],[Yt,0],[0,ne]]){let[Di,Wn]=Nt(x.p.x+Me,x.p.z+vn);if(!mt(Di,Wn)){x.p.x=Di,x.p.z=Wn;break}}}else{let[Ut,Yt]=Nt(x.p.x,x.p.z);mt(Ut,Yt)||(x.p.x=Ut,x.p.z=Yt)}let lt=ri(x.p.x,x.p.z,x.p.y);if(x.gy=lt,we.jump-=_,x.coy-=_,x.air||(x.coy=.12),U&&we.jump>0&&x.coy>0&&(x.vy=8.6,x.air=!0,x.coy=0,we.jump=0,Jt("jump"),S(x.p.x,x.p.y+.1,x.p.z,"#fff6e0",5,{v:1.5,up:.5,s:.16})),x.air||x.p.y>lt+.35){if(x.air=!0,x.vy-=22*_,x.p.y+=x.vy*_,x.vy<=0&&x.p.y<=lt){x.p.y=lt,x.air=!1;let Ut=x.vy;x.vy=0,Ut<-3&&!f&&Cr.forEach((Yt,ne)=>{Math.abs(lt-Yt.position.y-1.28)<.1&&Math.hypot(Yt.position.x-x.p.x,Yt.position.z-x.p.z)<2&&(x.vy=12.5,x.air=!0,Yt.userData.k=1,o.step>=8?Jt("drum",ne):Jt("jump"),S(x.p.x,lt+.2,x.p.z,["#ef5d5d","#f7b538","#4f8fe0"][ne],8))}),S(x.p.x,lt+.1,x.p.z,"#fff6e0",5,{v:1.6,up:.4,s:.16})}}else x.p.y=qe(x.p.y,lt,1-Math.exp(-_*22)),x.vy=0;!x.air&&lt>-.3&&Ot.copy(x.p),(!Number.isFinite(x.p.x+x.p.y+x.p.z)||x.p.y<-3)&&(x.p.copy(Ot),x.p.y+=1,x.vy=0);let gt=x.sp/7.2;!x.air&&gt>.2&&(x.foot+=_*(4+gt*10),x.foot>Math.PI&&(x.foot=0,lt<.02?(Jt("splash"),S(x.p.x,.1,x.p.z,"#d8f7ff",5,{v:1.4,up:1.4,s:.14})):o.step>=2&&Jt("step",!!yt()))),x.g.position.copy(x.p),x.g.rotation.y=x.yaw,Wh(x.g,_,gt,x.air)}function ht(_){for(let A in P){let D=P[A],U=0;if(D.to){let gt=D.to.x-D.x,Ut=D.to.z-D.z,Yt=Math.hypot(gt,Ut),ne=D.to.sp*_;if(U=Math.min(1,D.to.sp/6),Yt<=ne){D.x=D.to.x,D.z=D.to.z;let Me=D.to.r;D.to=null,Me()}else D.x+=gt/Yt*ne,D.z+=Ut/Yt*ne,D.ty=Math.atan2(gt,Ut);D.y=ri(D.x,D.z,D.y+.6),D.fy=null}D.yaw+=bs(D.yaw,D.ty)*(1-Math.exp(-_*9));let it=Z[A];if(it.x=D.x,it.z=D.z,it.on=D.g.visible&&!D.to&&A!=="R"&&A!=="S",it.bot=D.y,it.top=D.y+3,!(Math.hypot(D.x-x.p.x,D.z-x.p.z)<75)&&D.g.visible&&!f){D.g.position.y=-50;continue}D.g.visible&&(D.g.position.set(D.x,D.y,D.z),D.g.rotation.y=D.yaw,Wh(D.g,_,U))}}let bt=We.CD.whale,Zt=0,Dt=0;function Et(_){Zt+=_;let A=We.CD,D=A.dock;Dt=Qn(Dt+(o.step>=13?_/5:-1),0,1),o.step>=14&&(Dt=1);let U=br(0,1,Dt),it=Zt*.1,lt=Math.cos(it)*9,gt=Math.sin(it)*9;bt.position.set(qe(lt,D[0],U),qe(-1.4+Math.sin(Zt*.8)*.25,D[1],U),qe(gt,D[2],U));let Ut=Math.atan2(-Math.sin(it),Math.cos(it)),Yt=Math.atan2(-A.dx,-A.dz);bt.rotation.y=Ut+bs(Ut,Yt)*U,bt.scale.setScalar(qe(.6,1,U)),bt.userData.tail.rotation.x=Math.sin(Zt*1.2)*.2,o.step>=13&&Math.random()<_*.5&&jt()}let jt=(_=14)=>{let A=new N(Math.sin(bt.rotation.y),0,Math.cos(bt.rotation.y));S(bt.position.x+A.x*5,bt.position.y+4.6*bt.scale.x,bt.position.z+A.z*5,["#dff8ff","#ffffff","#aee9ff"],_,{v:1.6,up:8,g:11,l:1.2,s:.3})},O={B:4.6,R:3.4,S:3},dt=[],_t=(_,A,D,U,it,lt,gt=2)=>dt.push({x:_,z:A,r:D,label:U,cond:it,fn:lt,y:gt});Gt.fans.forEach(([_,A],D)=>_t(_,A,2.6,"まわす",()=>o.step===3&&l("sheep"),async()=>{o.fans[D]=(o.fans[D]+1)%4,Ei[D].dir=o.fans[D],Jt("turn");let U=he();L(),c(),U?await yl():(D===0&&Ei[0].dir===1||D===1&&Ei[2].blow)&&(Jt("ok"),ii("風が つぎへ とどいた!"))},4));{let[_,A]=Gt.shells[1];_t(_,A,2.4,"ゆらす",()=>o.step===11&&!l("h1"),()=>un(async()=>{Ie(x.g,4),K.shake=.5,Jt("turn"),await b(.5),S(_+.8,kt(_,A)+4.6,A,["#86d46f","#d8f4ff"],14),await b(.6),Ie(x.g,5),await $e([["P","いたっ! 頭に 貝が おちてきた!"],["P","…でも、みつけた。かがみ貝だ!"]]),h("h1"),Jt("pick"),se()}))}{let[_,A]=Gt.shells[2],D=new St().sph(.8,"#f3cf8e",[0,0,0],{s:[1,.4,1],to:"#ffe9b8"}).mesh();D.position.set(_,kt(_,A),A),t.add(D),Hn.push(U=>{D.visible=o.step>=10&&!l("h2")&&o.step<12,D.visible&&o.step===11&&Math.random()<U*3&&S(_,D.position.y+.3,A,"#fff6b0",1,{v:.6,up:1.6,g:0,s:.15})}),_t(_,A,2.2,"ほる",()=>o.step===11&&!l("h2"),()=>un(async()=>{for(let U=0;U<3;U++)Jt("step",1),Jt("turn"),Ie(x.g,3),S(_,kt(_,A)+.4,A,"#ffe3a6",10,{v:2.5,up:3}),await b(.4);h("h2"),Jt("pick"),S(_,kt(_,A)+1,A,"#d8f4ff",14),ii("すなの中から かがみ貝が でてきた!"),se()}),1.4)}_t(Gt.light[0],Gt.light[1]+3,3,"つける",()=>o.step===12,()=>W(),3),_t(...Gt.whaleDock,3.4,"はなす",()=>o.step===13||o.step===14||o.step>=18,()=>X(),2.4),_t(...Gt.sundial,2.2,"まわす",()=>o.step===18,()=>{let _=["night","dawn","noon","gold","sunset","dusk"];Ai(_[(_.indexOf(Ir)+1)%_.length]),Jt("fan"),ii("空の色が かわるよ")},2);let Lt=[[`木の葉が おどって、風車が まわる。
ふいているのは だあれ?`,0],[`おなかに ドンと ひびく音。
ねぼすけも とびおきる 音は なあに?`,1],[`行ったり 来たり、ザザーン。
海の うたごえは なあに?`,2]],ut=["石が「うーん、それは ちょっと ちがうなあ」と 言った。","石が「おしい! …ごめん、うそ。ぜんぜん おしくない」と 言った。","石が「もういちど 耳を すましてごらん」と 言った。"];Gt.stones.forEach(([_,A],D)=>_t(_,A,2.8,"こたえる",()=>o.step===15&&!l("s"+D),()=>un(async()=>{for(K.shot=null;;){let U=await Cs("_",Lt[D][0],["かぜの音","たいこの音","なみの音"]);if(U===Lt[D][1])break;Jt("no"),await $e([["_",ut[U]]])}Jt(["whoosh","drum","whale"][D],0),await b(.4),h("s"+D),_l[D].on=!0,Jt("fan"),S(_,kt(_,A)+2.8,A,["#8be8c8","#ffd166","#fff"],30,{v:5}),L(),nt()===3?await k():ii("石に 星の あかりが ともった!")}),3.6));let nt=()=>[0,1,2].filter(_=>l("s"+_)).length,wt=null,te=()=>{let _=[];if(f)return _;for(let A in P){let D=P[A];D.g.visible&&!D.to&&!(A==="X"&&o.step<16)&&_.push({x:D.x,z:D.z,r:O[A]??2.7,label:"はなす",k:A,y:D.y-kt(D.x,D.z)+{B:4.8,H:2.7,T:2,D:2,N:2,X:2.1,S:2.2}[A]||2.6,npc:!0})}for(let A of dt)A.cond()&&_.push(A);return _};function Ee(){wt=null;let _=1e9,A=tt();for(let U of te()){let it=Math.hypot(U.x-x.p.x,U.z-x.p.z),lt=it-(A&&Math.hypot(A[0]-U.x,A[1]-U.z)<1?1.5:0);it<U.r&&lt<_&&(_=lt,wt=U)}Rt("aB").classList.toggle("can",!!wt);let D=wt?.label??"しらべる";Rt("aB").textContent!==D&&(Rt("aB").textContent=D)}let de=(_,A)=>{let D=document.createElement("canvas");D.width=D.height=128;let U=D.getContext("2d");if(U.fillStyle=A,U.beginPath(),U.arc(64,54,48,0,7),U.fill(),U.beginPath(),U.moveTo(44,90),U.lineTo(64,124),U.lineTo(84,90),U.fill(),U.fillStyle="#fff",_==="!")U.beginPath(),U.roundRect?U.roundRect(56,20,16,40,8):U.rect(56,20,16,40),U.fill(),U.beginPath(),U.arc(64,76,9,0,7),U.fill();else for(let gt of[-1,0,1])U.beginPath(),U.arc(64+gt*24,54,8.5,0,7),U.fill();let it=new cs(D);it.colorSpace=pn;let lt=new so(new ar({map:it,depthTest:!1,fog:!1}));return lt.scale.setScalar(1),lt.renderOrder=9,t.add(lt),lt.visible=!1,lt},ln=de("!","#ff7b54"),hn=de(".","#4fa9b8"),Ri=new Ne(new Hi(.9,.9,9,16,1,!0).translate(0,4.5,0),new on({transparent:!0,depthWrite:!1,side:an,blending:Eo,uniforms:{o:{value:0}},vertexShader:"varying float h;void main(){h=position.y/9.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float o;void main(){gl_FragColor=vec4(1.,.85,.4,pow(1.-h,1.6)*o);}"}));t.add(Ri);function oi(_){let A=d==="play"&&!f,D=A?tt():null;ln.visible=hn.visible=!1;let U=null;if(D&&(U=te().find(lt=>Math.hypot(lt.x-D[0],lt.z-D[1])<.8),U)){ln.visible=!0,ln.position.set(U.x,kt(U.x,U.z)+U.y+.5+Math.sin(v*4)*.13,U.z);let lt=ln.position.distanceTo(e.position);ln.scale.setScalar(Qn(lt*.075,.75,2.2))}A&&wt&&wt!==U&&!(U&&wt.k&&wt.k===U.k)&&(hn.visible=!0,hn.position.set(wt.x,kt(wt.x,wt.z)+wt.y+.4+Math.sin(v*4)*.1,wt.z),hn.scale.setScalar(.8));let it=vt(D);if(Rt("arrow").style.display=it?"":"none",Rt("goal").style.paddingLeft=it?"":"24px",it){let lt=bs(Math.atan2(e.getWorldDirection($t).x,$t.z),Math.atan2(it[0]-x.p.x,it[1]-x.p.z));Rt("arrow").firstElementChild.style.transform=`rotate(${(-lt*180/Math.PI).toFixed(0)}deg)`;let gt=Math.hypot(it[0]-x.p.x,it[1]-x.p.z);Ri.position.set(it[0],Math.max(0,ri(it[0],it[1],9)),it[1]),Ri.material.uniforms.o.value=(.24+Math.sin(v*2.4)*.06)*br(3,9,gt),Ri.visible=gt>3}else Ri.visible=!1}let Qi=0;async function un(_){if(f)return;f=!0,wt=null;let A=m;As(),Pe("hud",!1);try{await _()}catch(D){console.error(D)}A===m&&(f=!1,Qi&&(Qi=0,x.vy=19,x.air=!0,Ie(P.B.g,3),Jt("jump"),Jt("fan"),S(x.p.x,x.p.y+.5,x.p.z,["#ffd166","#fff","#ff9db0"],26,{v:6})),V(),Pe("hud",d==="play"),L(),c())}let Pr=_=>{for(let A in P)P[A].g.userData.nod=A===_;if(x.g.userData.nod=_==="P",_==="O")for(let A of"DTN")P[A].g.userData.nod=!0},ye=async _=>{await $e(_,A=>{Pr(A),P[A]&&Math.random()<.5&&!P[A].g.userData.sleep&&Ie(P[A].g,3)}),Pr(null)};function Xo(_){let A=P[_];x.yaw=Math.atan2(A.x-x.p.x,A.z-x.p.z),!A.g.userData.sleep&&!(o.step===6&&"DTN".includes(_))&&at(_,x.p.x,x.p.z),rt(A)}let fn=async _=>{Rt("fade").classList.toggle("on",_),await b(.55)},Ii=(_,A)=>au(_,A),qo=_=>un(async()=>{Xo(_),await(Yo[_]?.()??ye(Kt[_]()))}),Yo={H:()=>{if(o.step===0)return(async()=>{await ye([["H","おはよう、ポロン。…おや、気づいたかい? けさは 鳥の声も、足音も しないんだよ。"],["P","ほんとだ! ふんすいも だんまり。島の 音が ぜんぶ きえちゃった!"],["H","こまったねえ。今夜は 年に一度の「星まつり」。わたしが「星のうた」を えんそうする、さいごの年なのに。"],["P","さいごの…? そんなの、ぜったい きかせてもらわなくちゃ!"]]),Ie(x.g,6),Jt("fan"),S(x.p.x,x.p.y+1.4,x.p.z,["#ffd166","#fff"],20),await ye([["P","まかせて! ぼくは「音なおし屋」の 見習いだもん。この ラッパかばんで、音を とりもどす!"],["H","たのもしいねえ。まずは 村に おちている「音のつぶ」を ひろっておいで。声の 出なくなった コッケ隊長を たすけてあげて。"],["H","ひとつ おぼえておおき。よい うたにはね、「おやすみ」が いるんだよ。"],["P","おやすみ…? ねちゃうの? よくわかんないけど、行ってきます!"]]),Mt(1)})();if(o.step===18&&o.bells.length===12&&!o.hat)return(async()=>{await ye([["H","まあ! 島の みんなの「わすれものの すず」を ぜんぶ 見つけたのかい!"],["H","おまえは もう、見習いじゃないね。りっぱな「音なおし屋」だよ。これを かぶっておくれ。"]]),o.hat=!0,x.g.userData.P.hat.visible=!0,Jt("fan"),Ie(x.g,7),S(x.p.x,x.p.y+2.4,x.p.z,["#ffe27a","#ff9db0","#9fe8ff","#fff"],50,{v:6}),await b(.7),await ye([["P","わあっ、星の ぼうし! ピッカピカだ!"],["_","「星のぼうし」を もらった! すべての おまけを クリア! おめでとう!"]])})()},R:()=>{if(o.step===2)return(async()=>{await ye([["R","……! …………!! (コッケ隊長は、ものすごい顔で 口を パクパクしている)"],["P","隊長、いま 音を とどけるね。ラッパかばん、オープン!"]]);for(let _=0;_<5;_++)S(x.p.x,x.p.y+1.6,x.p.z,["#ff6f91","#ffb02e","#3fc1a5","#5b9df0"],5,{v:3,up:4}),Jt("pick"),await b(.22);y([P.R.x+3,P.R.y+1.2,P.R.z+1.6],[P.R.x,P.R.y+1.1,P.R.z],6),P.R.g.userData.flap=!0,await b(.7),Jt("crow"),K.shake=1.4,Ie(P.R.g,8),Ie(x.g,9);for(let _ of["H","M"])Ie(P[_].g,8);S(P.R.x,P.R.y+2,P.R.z,["#fff","#ffd166"],30,{v:7}),await b(1.7),P.R.g.userData.flap=!1,rt(P.R),await ye([["R","コケコッコーーー!! 出た! 声が 出たぞー! きこえるかーー!!"],["P","き、きこえすぎて 耳が キーン…。"],["R","すまん! けさから ためていた ぶんだ! ところで ゆうべ、白くて ふわふわの だれかが、風車の ほうへ 走っていったぞ。"],["R","それから 風車も とまった。あれが まわらないと、森への 橋が 出ない。メエさんに 話を きくのだ!"]]),Mt(3)})()},M:()=>{if(o.step===3&&!l("sheep"))return(async()=>{await ye([["M","メエ…。風の音が きえたら、風車が しょんぼりしちゃってねえ。パンの 粉が ひけないのよ。"],["P","あっちに かざぐるまが 3つ あるね。"],["M","ええ、「風の リレー」よ。赤い かざぐるまは、いつでも 風を 出すの。"],["M","赤から 青、青から 黄色、黄色から 風車へ。風が とどくように、くるっと 向きを かえてくれる?"]]),h("sheep"),L()})()},K:()=>{if(o.step===5)return(async()=>{await ye([["K","しーっ! …って、言わなくても しずかなのよね。わたしは 森の おんがく先生、くるみよ。"],["P","ポロンです。浜へ 行きたいんだけど、橋の 前に なにか 大きいものが…"],["K","くまの ごろりよ。あの子は「たいこの音」でしか おきないの。なのに、たいこ名人の きのこ3きょうだいが かくれちゃって!"],["K","音が 出ないのが はずかしいんですって。かわいいでしょ? ドン・トコ・パンを さがしてきて。おしりが 出てると 思うわ。"]]),Mt(6)})();if(o.step===7)return z()},B:()=>{if(o.step===8)return(async()=>{await ye([["B","ふわあ…。よく ねたあ。…ぼく、3日ぶりに おきたよ。"],["P","3日も! おなか すかない?"],["B","ゆめの中で 12回 食べたから へいき。…あ、ゆうべね、白い ふわふわの子が ぼくの おなかで ポヨンポヨン してたよ。"],["B","でもね、その子「いいなあ、みんな 音が あって」って 言って、しょんぼり 浜へ 行ったんだ。"],["P","…その子が、音を もっていったのかな。どうしてだろう。行ってみるよ!"]]),Mt(9)})();if(o.step>8)return(async()=>{await Cs("B",Vt(["おきてるよ。…おなか、ポヨンポヨン していく?","ふわあ…。おなか、あいてるよ。とんでく?"]),["ポヨンする!","またね"])===0&&(P.B.g.userData.nod=!1,Qi=1)})()},G:()=>{if(o.step===10)return(async()=>{await ye([["G","とまれい! わしは やどかり船長 ガンさん。せなかの りっぱな おうちに ひれふすがよい!"],["P","それ…ティーポットだよね?"],["G","ちがう! …いや、ちがわない。雨の日は あったかい お茶の かおりが するのだ。いいだろう。"],["G","それより 見ろ、くじらの モモーンが まいごに なっておる。なみの音と、とうだいの 光が きえたせいじゃ。"],["G","光を なおすには「かがみ貝」が 4まい いる。岩の上、ヤシの木、すなの中。それと、かもめの シロップが もっておる。"]]),Mt(11)})()},S:()=>{if(o.step===11&&!l("h3"))return(async()=>{for(await ye([["S","この キラキラの 貝? だーめ。…でも、すてきに ほめてくれたら、考えなくも なくってよ。"]]);;){let _=await Cs("S","さあ、わたしを ほめてごらんなさい!",["ピンクの スカーフが にあってる!","フライドポテト すきそう!","とっても とりだね!"]);if(_===0)break;Jt("no"),Ie(P.S.g,5),await ye([["S",_===1?"だいすきよ!! …でも それ、ほめてないわよね? もういちど!":"…そうね、とりよ。はい、もういちど!"]])}Jt("ok"),P.S.g.userData.flap=!0,Ie(P.S.g,8),await b(.6),P.S.g.userData.flap=!1,await ye([["S","きゃー! わかってるじゃない! もう、貝でも なんでも もっていきなさい!"]]),h("h3"),Jt("pick"),se()})()},X:()=>{if(o.step===16)return ft();if(o.step===17)return Ft()}};["D","T","N"].forEach((_,A)=>{Yo[_]=()=>{if(o.step===6&&!l("m"+A))return(async()=>{Jt("ok"),at(_,x.p.x,x.p.z),Ie(P[_].g,8),await ye([[["P","みーつけた! おしり、まる見えだよ。"],[_,"ひゃあ! かんぺきに かくれてたのに! …ドンです。たいこ、また たたけるかなあ。"]],[["P","みーつけた! 岩の うしろだ!"],[_,"みつかっちゃった! トコだよ。石の まねを してたの。…にてた?"]],[["P","みーつけた! しげみが くすくす 笑ってたよ。"],[_,"えへへ、パンだよ! じっとするの、いちばん にがてなんだ!"]]][A]),h("m"+A),S(P[_].x,P[_].y+.8,P[_].z,"#fff6e0",18),u("m")===3?(G(_,...Y[A],0),Mt(7),ii("3きょうだいが そろった! たいこ広場へ")):(G(_,...Y[A],0),L())})();if(o.step>=8)return E(_)}});async function yl(){await un(async()=>{let[_,A]=Gt.mill;await b(.5),y([_-11,9,A+9],[_-1,6,A],2.4),await b(1),Jt("whoosh"),Fs.mill=.3,await b(.8),Fs.mill=1.6,Jt("fan"),Ie(P.M.g,8),S(_-3,7,A,["#fff","#d8fff4","#ffd166"],50,{v:7}),o.step=4,Ct(),await b(1.6),Fs.mill=1,await $e([["_","島に「かぜの音」が もどってきた!"],["M","メエエエ! まわった、まわった! 今夜は おまつり用の パンを たーんと やくわよ!"]]);let D=We.AB;y([D.p[0]+9,7,D.p[1]+10],[(D.p[0]+D.q[0])/2,1.5,(D.p[1]+D.q[1])/2],2.6),await b(.9);for(let U=0;U<=30;U++)Ns("AB",U/30),U%3===0&&Jt("tap"),await b(.045);G("X",D.p[0]+D.dx,D.p[1]+D.dz,Math.atan2(-D.dx,-D.dz)),Ie(P.X.g,6),await b(.9),await $e([["X","……!"],["P","あっ、白い ふわふわ! まってー!"]]),await Promise.race([$("X",D.q[0]+D.dx*5,D.q[1]+D.dz*5,10),b(3.5)]),P.X.g.visible=!1,P.X.to=null,Mt(4)})}let Zo=["D","T","N"];function Jo(){let[_,A]=Gt.drum;x.p.set(_,kt(_,A+3),A+3.4),x.yaw=Math.PI,y([_,kt(_,A)+5.2,A+10.5],[_,kt(_,A)+1,A-1],3),Zo.forEach((D,U)=>{let it=Cr[U].position;P[D].x=it.x,P[D].z=it.z,P[D].y=it.y+1.3,P[D].ty=0})}let $o=_=>{Jt("drum",_),Cr[_].userData.k=1,Ie(P[Zo[_]].g,4),Rt("d"+_).classList.add("lit"),setTimeout(()=>Rt("d"+_).classList.remove("lit"),230);let A=Cr[_].position;S(A.x,A.y+1.5,A.z,["#ef5d5d","#f7b538","#4f8fe0"][_],7)};async function Ko(_,A){let D=0,U=0,it=A===1/0,lt=[];for(;U<A;){let gt=ne=>{let Me;do Me=Math.floor(Math.random()*3);while(ne.length>1&&ne.at(-1)===Me&&ne.at(-2)===Me);ne.push(Me)},Ut=it?lt:[];it&&!U&&gt(Ut);do gt(Ut);while(!it&&Ut.length<U+2);ip&&(window.__q=Ut),Rt("drum").classList.add("wait"),Rt("dt").textContent=it?`よーく 見てね (${Ut.length}こ)`:`よーく 見てね (${U+1}/4)`,await b(.9);for(let ne of Ut)_(ne),await b(D>1?.75:it?Math.max(.34,.56-U*.02):.55);Rt("drum").classList.remove("wait"),Rt("dt").textContent="まねして たたこう!";let Yt=!0;for(let ne of Ut){let Me=await ou();if(_(Me),Me!==ne){Yt=!1;break}}if(Rt("drum").classList.add("wait"),await b(.35),Yt)U++,Jt("ok"),Rt("dt").textContent=["いいね!","そのちょうし!","すごい!","かんぺき!!"][Math.min(3,U-1)],Ie(x.g,6);else if(D++,Jt("no"),Rt("dt").textContent=it?`おしまい! ${U}回 せいこう!`:"おしい! もういちど やってみよう",it)return await b(1.6),U;await b(1)}return U}async function E(_){if(await Cs(_,`「たいこ チャレンジ」、やってみる? どこまで つづくかな! (さいこう ${o.best??0}回)`,["やる!","またこんど"])!==0)return;await fn(!0),Jo(),await fn(!1),Pe("drum",!0);let A=await Ko($o,1/0);Pe("drum",!1);let D=A>(o.best??0);D&&(o.best=A,Jt("fan"),S(x.p.x,x.p.y+2,x.p.z,["#ef5d5d","#f7b538","#4f8fe0","#fff"],40,{v:6})),await ye([[_,D?`${A}回! しんきろくだよ! やったー!`:`${A}回! たのしかったね。また やろう!`]]),await fn(!0),xt(),x.p.set(-65,kt(-65,5),5),K.shot=null,await fn(!1)}async function z(){await ye([["K","そろったわね! 音のない たいこを めざめさせるには、みんなで リズムを あわせるの。"],["K","先生たちが たたいた じゅんばんを、よーく 見て、まねしてね。"],["O","ドン! トコ! パン! よろしくー!"]]);let[_,A]=Gt.drum;Jo(),await b(1),Pe("drum",!0);let D=$o;await Ko(D,4),Pe("drum",!1),Jt("fan"),o.step=8,o.step=7;for(let lt=0;lt<8;lt++)D([0,1,0,2,0,1,2,2][lt]),await b(.17);let U=P.B,it=We.BC;y([U.x-it.dx*9+it.dz*4,U.y+4.5,U.z-it.dz*9-it.dx*4],[U.x,U.y+2,U.z],3),await b(1),await $e([["B","むにゃ…。あと 5ふん…。"],["O","ドンドコドンドコ パンパンパーン!!!"]]),K.shake=1;for(let lt of[0,1,2])Jt("drum",lt);U.g.userData.sleep=!1,Ie(U.g,9),await b(.9),await $e([["B","はいっ! おきてます! さいしょから おきてました!"],["_","島に「たいこの音」が もどってきた!"]]),await fn(!0),Mt(8),x.p.set(_+3,kt(_+3,A+5),A+5),K.shot=null,await fn(!1)}async function W(){await un(async()=>{let[_,A]=Gt.light,D=kt(_,A)+10.4;await $e([["P","かがみ貝を 4まい、ここに つけて…っと。ひかれー!"]]),y([_+8,D+1,A+15],[_,D-1,A],2.5),await b(1.3),Bs.visible=!0,Jt("fan"),S(_,D,A,["#fff6c4","#ffd166"],40,{v:7}),await b(.8),o.step=13,Ai("dusk"),An.visible=!0,y([_+12,D+8,A-14],[0,2,0],1.5),await b(2),Jt("whale"),jt(30),Ct(),await b(2.6),await $e([["W","モオオ〜〜〜ン…! みえたよ〜。ひかりが〜 みえたよ〜。"],["_","島に「なみの音」が もどってきた!"]]),Mt(13),Dt=.55})}async function X(){if(o.step!==13)return un(async()=>{Jt("whale"),await $e([["W",o.step>=18?"いい うた だったね〜。 せなかは〜 いつでも かすよ〜。":"せなかを〜 どうぞ〜。 くすぐったく ないからね〜。 …ふふっ。 ちょっとだけ くすぐったい。"]])});await un(async()=>{let _=We.CD,A=_.dock;Dt=Math.max(Dt,.6),x.yaw=Math.atan2(_.dx,_.dz),y([_.p[0]-_.dx*9+_.dz*8,6,_.p[1]-_.dz*9-_.dx*8],[A[0]-_.dx*6,2,A[2]-_.dz*6],2.4),Jt("whale"),jt(24),await b(1),await ye([["W","ありがとう〜 ちいさな 音なおし屋さん〜。 おうちが わかったよ〜。"],["P","よかった! ねえ、白い ふわふわの子を 見なかった?"],["W","シンだね〜。 星のおかの てっぺんで〜 ゆうべ ひとりで ないていたよ〜。 音を たくさん だっこして〜。"],["P","…ないてたの? 音を たくさん もってるのに?"],["W","あいに いくなら〜 せなかを わたって〜。 おおきな せなかが〜 じまんだよ〜。"]]),Ai("night"),Mt(14)})}async function k(){await $e([["_","3つの 星あかりが かさなって、てっぺんの もやが すうっと はれていく…。"]]),y([84,21,20],[66,12,0],2),await b(1);for(let _=0;_<30;_++)Ki.material.opacity=.5*(1-_/30),await b(.05);Mt(16),Ki.material.opacity=.5,await b(.5),await $e([["P","…いた。あの子が、シン。"]])}async function ft(){await ye([["X","こ、こないで! …ぼくが そばにいると、みんなの 音が きえちゃうんだ。"],["X","ぼくは シン。「しーん」っていう しずけさの子。だから いつも、おまつりは とおくから 見てるだけ。"],["P","それで、音を あつめたの?"],["X","音を いっぱい もってたら、ぼくも なかまに いれてもらえると 思ったんだ。…でも だっこしても、音は ちっとも 鳴らなかった。"]]);let _=await Cs("P","(シンに なんて 言おう?)",["いっしょに コンサートに 出よう!","さびしかったんだね。"]);await ye(_?[["P","さびしかったんだね。…おしえてくれて、ありがとう。"],["X","……うん。ぐすん。"],["P","ねえ シン。いっしょに コンサートに 出ようよ!"]]:[["X","えっ? で、でも ぼくが いたら、うたが とまっちゃうよ?"]]),P.H.g.visible=!0,await ye([["P","おばあちゃんが 言ってたんだ。「よい うたには、おやすみが いる」って。やっと わかった!"],["P","音と 音の あいだに「しーん」が あるから、つぎの 音が ドキドキするんだ。それは、シンにしか できないんだよ。"],["X","ぼくの…「しーん」が、うたの なか?"],["X","……でたい。ぼくも、みんなと うたいたい!"],["P","きまり! じゃあ、みんなを よぼう!"]]),Ie(P.X.g,8),Jt("fan"),S(P.X.x,P.X.y+1.4,P.X.z,["#ff6f91","#ffb02e","#3fc1a5","#5b9df0","#fff"],60,{v:8,l:1.4}),await b(1.2),Mt(17),await Ft()}let Tt=()=>{let _=Math.atan2(66-K.pos.x,-K.pos.z)+(Math.random()-.5)*1.1,A=20+Math.random()*16,D=[["#ff6f91","#ffd1dc"],["#ffd166","#fff3b0"],["#7ee0c5","#e0fff5"],["#7ab8ff","#e0efff"],["#d29bff","#f3e4ff"]][Math.floor(Math.random()*5)],U=66+Math.sin(_)*A,it=21+Math.random()*10,lt=Math.cos(_)*A;S(U,it,lt,D,90,{v:10,up:1,g:3.5,l:1.8,s:.85,even:!0}),S(U,it,lt,[D[1],"#fff"],40,{v:5,up:1,g:3,l:1.5,s:.6,even:!0}),Jt("boom")};async function Ft(){await fn(!0),Ai("night",!0),Ns("DA",1),An.visible=!0;let _=ri(66,0,20);x.p.set(65,_,2.4),x.yaw=0,x.air=!1;let A={H:[66,-1.6],R:[62.6,0],M:[63.6,-2.4],K:[68.6,-2.2],D:[69.2,.2],T:[70.2,1.6],N:[61.8,1.7],B:[71.6,-4.6],G:[60.6,-3.6],S:[64.6,-3.6],X:[67.1,2.4]};for(let U in A)G(U,...A[U],0);ni({},.3),y([66,_+4.2,14.5],[66,_+1.5,0],2,!0),await b(.4),await fn(!1),Ii("さいごの 章","星まつりの コンサート"),await b(3.9),await ye([["H","まあ…! 橋が 星で できているよ。みんなで 走ってきたのさ。"],["P","おばあちゃん、しょうかいするね。きょうの とくべつゲスト、シンだよ!"],["X","あ、あの…音を とって、ごめんなさい!"],["R","あやまる声が 小さーい! …だが、ゆるーす!! いっしょに やるぞ!"],["H","さあ、ポロン。今夜の しきしゃは おまえだよ。「星のうた」、はじめておくれ。"]]),Xh(),ll({tempo:84,tr:0,lead:"box",swing:!1}),ni({box:.8},.3),P.H.g.userData.dance=!0,x.g.userData.wave=2,y([62,_+3,10],[66,_+1.5,-1],1),await b(4.5),await $i("かぜを よぶ!"),x.g.userData.wave=1.5,Jt("whoosh"),ni({box:.8,flute:.7,pad:.8,wind:.2},.4);for(let U of"RM")P[U].g.userData.dance=!0,Ie(P[U].g,6);P.R.g.userData.flap=!0,y([58,_+3,6],[64,_+1.6,-1.5],1.2);for(let U=0;U<12;U++)S(56,_+2+Math.random()*3,-2+Math.random()*5,["#fff","#b8f5e2"],5,{dir:[9,.4,0],g:0,l:2,s:.2}),await b(.4);await $i("たいこを よぶ!"),x.g.userData.wave=1.5,K.shake=.4;for(let U of[0,1,2])Jt("drum",U);ni({box:.8,flute:.7,pad:.8,drum:.75,bass:.6,wind:.1},.2);for(let U of"DTNKB")P[U].g.userData.dance=!0,Ie(P[U].g,6);y([74.5,_+3,7],[69,_+1.7,-1],1.2);for(let U=0;U<10;U++)S(69,_+1.6,1,["#ef5d5d","#f7b538","#4f8fe0"],8,{v:5,up:5}),await b(.5);await $i("なみを よぶ!"),x.g.userData.wave=1.5,Jt("whale"),ni({box:.8,flute:.7,pad:.8,drum:.75,bass:.7,harp:1,sea:.25},.3);for(let U of"GS")P[U].g.userData.dance=!0,Ie(P[U].g,6);P.S.g.userData.flap=!0,y([80,_+9,12],[56,_-1,-8],1);for(let U=0;U<9;U++)jt(20),S(60+U*1.4,_+.6,4,["#9fe3ff","#fff"],8,{v:3,up:6}),await b(.55);y([66.6,_+2,8.6],[66.4,_+1.1,2],1.6),await ye([["X","ポロン…ぼくの ばん、いつ?"],["P","いまだよ。いちばん だいじな ところ。"]]),await $i("しーっ…"),ni({},.08);for(let U in P)P[U].g.userData.dance=!1,P[U].g.userData.flap=!1;Ie(P.X.g,5),y([66,_+1.4,13],[66,_+6,-2],.7),await b(1),kn("………………");for(let U=0;U<16;U++){let it=Math.random()*30-15;S(66+it,_+16+Math.random()*5,-16-Math.random()*10,["#fff","#fff3b0"],5,{dir:[-7,-5,0],g:0,l:1.5,s:.3}),U%3===0&&Jt("star"),U===8&&kn("こんなに きれいな「しーん」は、はじめて。"),await b(.35)}kn(""),await b(.6),await $i("せーの!"),Xh(),ll({tempo:96,tr:0}),ni({box:.8,flute:.8,pad:.9,drum:.85,bass:.75,harp:1,choir:1},.05),K.shake=.5;for(let U in P)P[U].g.userData.dance=!0,Ie(P[U].g,8);x.g.userData.dance=!0,P.R.g.userData.flap=P.S.g.userData.flap=!0,K.shot={p:K.pos.clone(),l:new N(66,_+4.2,0),k:1.3,orbit:[66,_,0,17,3],a:0,sp:.17},Hn.push(It);let D=["その夜、島の 音は ひとつ のこらず 鳴りひびいた。",`かぜが うたい、たいこが おどり、
なみが 手を たたいた。`,`そして 音と 音の あいだには、
やさしい「しーん」が あった。`,`しゅつえん
ポロン  ハルばあ  シン`,`コッケ隊長  メエさん  くるみ先生
ドン・トコ・パン`,`ごろり  ガンさん
シロップ  モモーン`,`おはなし・音楽・え・プログラム
ぜんぶ 手づくり`,`そして、音を とりもどしてくれた
あなた`];Tt();for(let U of D){kn(U);for(let it=0;it<6;it++)await b(.77),Tt(),it===4&&kn("")}kn(""),K.shot={p:new N(66,_+3,9.5),l:new N(66,_+1.6,0),k:1.2},await b(1.6),await ye([["H","ポロン、シン。いままでで いちばんの「星のうた」だったよ。ありがとう。"],["P","おばあちゃん、来年は?"],["H","ふふ。来年からは…おまえたち ふたりの ばんさ。わたしは とくとう席で きくとしよう。"],["X","…ポロン。らいねんも、ぼくの「しーん」、あるかな。"],["P","あたりまえだよ! ともだちだもん!"]]);for(let U=0;U<5;U++)Tt(),await b(.3);kn(`ポロンと きえた音の島
おしまい`),await b(3),await $i("島を さんぽする"),kn(""),await fn(!0),Hn.splice(Hn.indexOf(It),1);for(let U in P)P[U].g.userData.dance=P[U].g.userData.flap=!1;x.g.userData.dance=!1,o.done=!0,x.p.set(-3,kt(-3,71),71),x.yaw=2.2,Mt(18),K.shot=null,await fn(!1),await $e([["_","クリア おめでとう! これからは 島を じゆうに 歩けるよ。"],["_","村の「日時計」を まわすと、空の色が かわる。かくれた すずも さがしてみてね!"]])}let It=()=>{Wo.rotation.x=Math.sin(v*4.8)*.22},Vt=_=>_[Math.floor(Math.random()*_.length)],Kt={H:()=>o.step===18?[["H","シンはね、毎日 お茶を のみに くるんだよ。しずかで おちつくねえ。"]]:[["H",Vt(["むりは しないでね。こまったら、上に出ている やじるしを 見るんだよ。","ゆうべから だれかが ないているような 気がしてねえ…。","どこかに「わすれものの すず」が かくれているらしいよ。ぜんぶで 12こ だとか。"])]],R:()=>o.step<2?[["R","……! ……!! (口を パクパクしている。「音のつぶを たのむ」と 言っているようだ)"]]:[["R",Vt(["見はりは まかせろ! コケッ!","わしの 声か? あれでも ひかえめだ!","朝いちばんの しごとは、みんなの 耳を おこすことだ!"])]],M:()=>o.step<3?[["M","メエ…。風車が とまって、パンが やけないのよ…。"]]:o.step===3?[["M","赤から 青、青から 黄色、黄色から 風車よ。はねの ついている ほうへ 風が ふくわ。"]]:[["M",Vt(["おまつりパンは、もちろん ひつじの かたち。","いい 風ねえ。毛が ふくらんじゃう。"])]],K:()=>o.step===6?[["K","丸太の うしろ、岩の うしろ、しげみの かげ。3人とも かくれるのが とっても へたよ。"]]:[["K",Vt(["たいこは 心ぞうの 音に にているの。だから みんな すきなのね。","木のみは 一日 100こまで。…きょうは もう 98こ。"])]],D:()=>[["D","ドンドン! おなかから たたくんだよ!"]],T:()=>[["T","トコトコ! とくいわざは 石の まね!"]],N:()=>[["N","パン! …食べる ほうじゃ ないよ!"]],B:()=>o.step<8?[["B","すぴー……むにゃ……はちみつは…のみもの……。"],["P","ぜんぜん おきない…。"]]:[["B",Vt(["おきてるよ。目を とじてるだけ。","おなか、ポヨンポヨン していく?"])]],G:()=>o.step===11?[["G","岩の上は ジャンプ、すなは ほる、ヤシの木は ゆらす! シロップは…ほめる!"]]:[["G",Vt(["この ポット、ふたも あくのだぞ。…見せないが!","つぎの おうちは コーヒーカップも いいな。"])]],S:()=>[["S",Vt(["このスカーフ? ひろったんじゃなくて、えらばれたのよ。","きょうも わたし、かわいいわ。"])]],X:()=>[["X",Vt(["…しーん。えへへ、いまの じょうずだった?","きのう、くまさんの おなかで ポヨンポヨン したよ。","しずかな 夜は、星の 音が きこえるんだよ。","ともだちって、だまってても たのしいんだね。"])]]};function Wt(){if(f||yt())return;let _=ct(x.p.x,x.p.z);Math.hypot(x.p.x-xn[_].x,x.p.z-xn[_].z)<34&&(o.step===4&&_===1&&un(async()=>{Mt(5),Ii("第2章","ねぼすけの森"),await b(3.6),await $e([["P","わあ、大きな 木! …でも、やっぱり しずかだなあ。"]])}),o.step===9&&_===2&&un(async()=>{Mt(10),Ii("第3章","なみだの くじら"),await b(3.6),await $e([["P","空が まっかだ! …あれ? 海なのに、なみの 音が しない。"]])}),o.step===14&&_===3&&un(async()=>{Mt(15),Ii("さいごの 章","星のおか"),await b(3.6),await $e([["P","しずかな おか…。てっぺんに もやが かかってる。"],["P","光る 石が 3つ あるみたい。しらべてみよう。"]])}))}function re(_){wr(),m++,o=_??r(),d="play",f=!1,g=!1,p.length=0,K.shot=null,Dt=o.step>=14?1:0,x.p.set(o.pos[0],0,o.pos[1]),x.p.y=ri(o.pos[0],o.pos[1],30),x.p.y<-.4&&x.p.set(1,kt(1,74),74),x.vy=0,x.air=!1,x.yaw=Math.PI,K.yaw=Math.PI,K.pitch=.36,x.g.userData.dance=!1,Pe("title",!1),Pe("hud",!0),xt(),Ai(Ir,!0),c(),_||un(async()=>{y([-16,12,100],[3,3,60],1.2,!0),K.shot.p.set(-6,5.5,85),K.shot.l.set(1,3,72),Ii("第1章","風の とまった村"),await b(3.4),y([3.4,4,80],[1,3.2,74],3),x.yaw=.4,await b(.8),Ie(x.g,5),await $e([["P","ふわあ、よく ねた! きょうは まちにまった 星まつり!"],["P","…あれ? なんだか へん。耳が おやすみしてる みたいに しずかだ。"]]),x.yaw=Math.PI-.3})}function _e(){c(),m++,d="title",f=!1,g=!1;for(let U of["hud","talk","drum","show","menu"])Pe(U,!1);kn(""),Rt("fade").classList.remove("on"),Pe("title",!0);let _=a(),A=Rt("tn");A.innerHTML="";let D=(U,it,lt)=>{let gt=document.createElement("button");gt.className=it,gt.textContent=U,zn(gt,lt),A.append(gt)};_?(D("つづきから","big",()=>re(a())),D("はじめから","big sub",()=>Pe("conf",!0))):D("はじめる","big",()=>re(null)),o=_??r(),xt(),Ai(_?Ir:"morning",!0),x.p.set(1,kt(1,74),74),x.yaw=.2,x.g.userData.wave=9e9,K.shot={p:new N(6,6,84),l:new N(1,3.6,72),k:2,orbit:[1,2.4,72,10.5,2.1],a:.35,sp:0},K.pos.set(5,5,84),K.look.copy(K.shot.l),ni({box:.6,pad:.5},1)}zn(Rt("y"),()=>{Pe("conf",!1);try{localStorage.removeItem(gu)}catch{}re(null)}),zn(Rt("n"),()=>Pe("conf",!1)),zn(Rt("menuB"),()=>{f||(g=!0,As(),Pe("menu",!0))}),zn(Rt("m1"),()=>{g=!1,Pe("menu",!1)}),zn(Rt("m3"),_e);let ve=!1;try{ve=localStorage.getItem("poron-mute")==="1"}catch{}let Ae=()=>{kd(ve),Rt("m2").textContent="おと: "+(ve?"オフ":"オン");try{localStorage.setItem("poron-mute",ve?"1":"0")}catch{}};zn(Rt("m2"),()=>{ve=!ve,Ae()}),Ae(),document.addEventListener("visibilitychange",()=>{zd(document.hidden),document.hidden&&(c(),As())}),addEventListener("pagehide",c);let xe=0,Xt=0;function De(_){if(!(g||s)){v+=_,tu(),su(_);for(let A=p.length-1;A>=0;A--)p[A].t<=v&&p.splice(A,1)[0].r();d==="play"&&!f&&(x.g.userData.wave=Math.min(x.g.userData.wave,0)),zt(_),ht(_),Et(_),pu(_,x.p.x,x.p.z,e);for(let A of ce){let D=A.cond()&&!(A.id[0]==="b"?o.bells.includes(A.id):l(A.id));if(A.m.visible=D,!D)continue;A.m.rotation.y+=_*2;let U=A.id[0]==="g"?Math.abs(Math.sin(v*3+A.x))*.7:Math.sin(v*2+A.x)*.1;A.m.position.y=A.y+.85+U,d==="play"&&!f&&Math.hypot(A.x-x.p.x,A.z-x.p.z)<1.45&&Math.abs(A.y-x.p.y)<1.5&&Bt(A)}if(d==="play"&&!f&&(Wt(),Ee(),we.act-=_,we.act>0&&wt)){we.act=0;let A=wt;A.npc?qo(A.k):(x.yaw=Math.atan2(A.x-x.p.x,A.z-x.p.z),A.fn())}Xt-=_,Xt<0&&(Xt=.09,(o.step===3&&l("sheep")||o.step>=4)&&Ei.forEach((A,D)=>{if(A.blow&&Math.hypot(A.g.position.x-x.p.x,A.g.position.z-x.p.z)<45){let U=ee[A.dir];S(A.g.position.x+U[0],A.g.position.y+2.3,A.g.position.z+U[1],"#ffffff",1,{dir:[U[0]*10,0,U[1]*10],g:0,l:1.15,s:.2})}})),o.step>=2&&Math.random()<_*12&&Math.hypot(x.p.x+3,x.p.z-60)<50&&S(-3,kt(-3,60)+2.5,60,["#dff8ff","#aee9ff"],2,{v:1.3,up:3.4,g:9,l:.8,s:.17}),w(_),J(_),oi(_),xe+=_,xe>5&&(xe=0,!f&&!x.air&&c())}}let ue=0,Qe=0,Gn=0,je=0;function Pi(_){if(requestAnimationFrame(Pi),window.__hold)return;let A=Math.min(.25,(_-ue)/1e3||.016);ue=_;let D=Math.min(A,.1);for(;D>0;){let U=Math.min(D,.034);De(U),D-=U}if(Ci.render(t,e),Qe+=A,++Gn===90){let U=Qe/Gn;Qe=Gn=0,U>.0235?++je>=2&&(je=0,i>1?(i=Math.max(1,i-.25),n()):(en.shadow.mapSize.x>1024||U>.034)&&U>.034&&en.castShadow&&(en.castShadow=!1)):je=0}}ip&&(window.__t={get s(){return o},hero:x,N:P,W:mu,view:K,target:tt,wayTo:vt,update:De,items:ce,BELLS:Ht,start:re,get busy(){return f},get mode(){return d},get near(){return wt},render:()=>Ci.render(t,e),info:Ci.info,audio:Gd,U:cu,blocked:mt,push:Nt,setRatio:_=>{i=_,n()}}),_e(),requestAnimationFrame(Pi)}})();
